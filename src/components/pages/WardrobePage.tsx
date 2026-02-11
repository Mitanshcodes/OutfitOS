import { useState, useEffect } from 'react'
import { useAuthStore } from '../../state/authStore'
import { useWardrobeStore } from '../../state/wardrobeStore'
import { wardrobeService } from '../../services/wardrobeService'
import { storageManager } from '../../infrastructure/storage'
import { geminiService } from '../../services/geminiService'
import { compressImage, validateImageFile } from '../../utilities/imageProcessor'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Loader from '../shared/Loader'
import Modal from '../shared/Modal'

export default function WardrobePage() {
  const { currentUser } = useAuthStore()
  const { items, setItems, addItem, removeItem, setLoading, isLoading, getFilteredItems, filterCategory, filterSeason, setFilterCategory, setFilterSeason } = useWardrobeStore()
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadFile, setUploadFile] = useState<File | null>(null)
  const [uploadPreview, setUploadPreview] = useState<string>('')
  const [isUploading, setIsUploading] = useState(false)
  const [recommendations, setRecommendations] = useState<string>('')
  const [showRecommendations, setShowRecommendations] = useState(false)
  const [isGeneratingRecs, setIsGeneratingRecs] = useState(false)

  useEffect(() => {
    if (currentUser) {
      loadWardrobe()
    }
  }, [currentUser])

  const loadWardrobe = async () => {
    if (!currentUser) return
    
    setLoading(true)
    try {
      const data = await wardrobeService.fetchUserWardrobe(currentUser.id)
      setItems(data)
    } catch (error) {
      console.error('Failed to load wardrobe:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!validateImageFile(file)) {
      alert('Please select a valid image file (JPEG, PNG) under 10MB')
      return
    }

    setUploadFile(file)
    const reader = new FileReader()
    reader.onloadend = () => {
      setUploadPreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleUpload = async () => {
    if (!uploadFile || !currentUser) return

    setIsUploading(true)
    try {
      const compressed = await compressImage(uploadFile, {
        maxWidth: 1200,
        maxHeight: 1200,
        quality: 0.8
      })

      const imageUrl = await storageManager.uploadImage(compressed, currentUser.id)

      const reader = new FileReader()
      reader.readAsDataURL(compressed)
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1]
        
        try {
          const analysis = await geminiService.analyzeClothing(base64)
          
          const newItem = await wardrobeService.addWardrobeItem({
            owner_id: currentUser.id,
            image_path: imageUrl,
            category_type: analysis.category || 'other',
            color_primary: analysis.color || 'unknown',
            pattern_type: analysis.pattern || 'solid',
            fabric_material: analysis.material || 'unknown',
            season_tags: analysis.seasons || []
          })

          addItem(newItem)
          setShowUploadModal(false)
          setUploadFile(null)
          setUploadPreview('')
        } catch (error) {
          console.error('Analysis failed:', error)
          alert('Failed to analyze image')
        }
      }
    } catch (error) {
      console.error('Upload failed:', error)
      alert('Failed to upload image')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDelete = async (itemId: string) => {
    if (!confirm('Delete this item?')) return

    try {
      await wardrobeService.deleteWardrobeItem(itemId)
      removeItem(itemId)
    } catch (error) {
      console.error('Delete failed:', error)
      alert('Failed to delete item')
    }
  }

  const generateRecommendations = async () => {
    if (items.length === 0) {
      alert('Add some items to your wardrobe first!')
      return
    }

    setIsGeneratingRecs(true)
    setShowRecommendations(true)
    try {
      const recs = await geminiService.generateOutfitRecommendations(items)
      setRecommendations(recs)
    } catch (error) {
      console.error('Failed to generate recommendations:', error)
      setRecommendations('Failed to generate recommendations. Please try again.')
    } finally {
      setIsGeneratingRecs(false)
    }
  }

  const filteredItems = getFilteredItems()

  const categories = ['all', 'tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'accessories']
  const seasons = ['all', 'spring', 'summer', 'fall', 'winter']

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-white">My Wardrobe</h1>
        <div className="flex gap-4">
          <Button onClick={generateRecommendations}>
            Get Outfit Ideas
          </Button>
          <Button onClick={() => setShowUploadModal(true)}>
            + Add Item
          </Button>
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2 bg-secondary text-white rounded-lg border border-accent"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>

        <select
          value={filterSeason}
          onChange={(e) => setFilterSeason(e.target.value)}
          className="px-4 py-2 bg-secondary text-white rounded-lg border border-accent"
        >
          {seasons.map(season => (
            <option key={season} value={season}>{season.charAt(0).toUpperCase() + season.slice(1)}</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <Loader text="Loading your wardrobe..." />
      ) : filteredItems.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-400 text-xl mb-4">Your wardrobe is empty</p>
          <Button onClick={() => setShowUploadModal(true)}>Add Your First Item</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="p-0 overflow-hidden">
              <img
                src={item.image_path}
                alt={item.category_type}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="font-bold text-white capitalize">{item.category_type}</p>
                <p className="text-sm text-gray-400 capitalize">{item.color_primary} • {item.pattern_type}</p>
                <p className="text-xs text-gray-500 mt-1">{item.season_tags.join(', ')}</p>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(item.id)}
                  className="w-full mt-4 py-2 text-sm"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={showUploadModal}
        onClose={() => {
          setShowUploadModal(false)
          setUploadFile(null)
          setUploadPreview('')
        }}
        title="Add New Item"
      >
        <div className="space-y-4">
          {!uploadPreview ? (
            <div className="border-2 border-dashed border-accent rounded-lg p-12 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <p className="text-gray-400 mb-4">Click to select an image</p>
                <Button type="button">Choose File</Button>
              </label>
            </div>
          ) : (
            <>
              <img src={uploadPreview} alt="Preview" className="w-full rounded-lg" />
              <div className="flex gap-4">
                <Button
                  onClick={() => {
                    setUploadFile(null)
                    setUploadPreview('')
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  Change Image
                </Button>
                <Button
                  onClick={handleUpload}
                  isLoading={isUploading}
                  className="flex-1"
                >
                  Upload & Analyze
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>

      <Modal
        isOpen={showRecommendations}
        onClose={() => setShowRecommendations(false)}
        title="Outfit Recommendations"
      >
        {isGeneratingRecs ? (
          <Loader text="Generating personalized recommendations..." />
        ) : (
          <div className="prose prose-invert max-w-none">
            <pre className="whitespace-pre-wrap text-gray-300 font-sans">{recommendations}</pre>
          </div>
        )}
      </Modal>
    </div>
  )
}
