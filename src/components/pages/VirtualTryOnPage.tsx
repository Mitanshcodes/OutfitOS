import { useState } from 'react'
import { geminiService } from '../../services/geminiService'
import { compressImage, validateImageFile } from '../../utilities/imageProcessor'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Loader from '../shared/Loader'

export default function VirtualTryOnPage() {
  const [userImage, setUserImage] = useState<File | null>(null)
  const [userPreview, setUserPreview] = useState<string>('')
  const [clothingDesc, setClothingDesc] = useState('')
  const [result, setResult] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!validateImageFile(file)) {
      alert('Please select a valid image file (JPEG, PNG) under 10MB')
      return
    }

    setUserImage(file)
    const reader = new FileReader()
    reader.onloadend = () => {
      setUserPreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleTryOn = async () => {
    if (!userImage || !clothingDesc.trim()) {
      alert('Please upload your photo and describe the clothing item')
      return
    }

    setIsProcessing(true)
    setResult('')

    try {
      const compressed = await compressImage(userImage, {
        maxWidth: 1024,
        maxHeight: 1024,
        quality: 0.8
      })

      const reader = new FileReader()
      reader.readAsDataURL(compressed)
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1]
        
        try {
          const analysis = await geminiService.generateVirtualTryOn(base64, clothingDesc)
          setResult(analysis)
        } catch (error) {
          console.error('Virtual try-on failed:', error)
          setResult('Failed to generate virtual try-on. Please try again.')
        } finally {
          setIsProcessing(false)
        }
      }
    } catch (error) {
      console.error('Processing failed:', error)
      setIsProcessing(false)
      alert('Failed to process image')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Virtual Try-On</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h2 className="text-2xl font-bold text-white mb-4">Your Photo</h2>
          {!userPreview ? (
            <div className="border-2 border-dashed border-accent rounded-lg p-12 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
                id="user-photo-upload"
              />
              <label htmlFor="user-photo-upload" className="cursor-pointer">
                <p className="text-gray-400 mb-4">Upload your photo</p>
                <Button type="button">Choose Photo</Button>
              </label>
            </div>
          ) : (
            <div>
              <img src={userPreview} alt="Your photo" className="w-full rounded-lg mb-4" />
              <Button
                onClick={() => {
                  setUserImage(null)
                  setUserPreview('')
                }}
                variant="secondary"
                className="w-full"
              >
                Change Photo
              </Button>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-white mb-4">Clothing Description</h2>
          <textarea
            value={clothingDesc}
            onChange={(e) => setClothingDesc(e.target.value)}
            placeholder="Describe the clothing item you want to try on... (e.g., 'Blue denim jacket with silver buttons')"
            className="w-full h-48 px-4 py-3 bg-primary text-white rounded-lg border border-accent focus:border-highlight focus:outline-none resize-none"
          />
          <Button
            onClick={handleTryOn}
            isLoading={isProcessing}
            className="w-full mt-4"
            disabled={!userImage || !clothingDesc.trim()}
          >
            Generate Try-On Analysis
          </Button>
        </Card>
      </div>

      {(isProcessing || result) && (
        <Card className="mt-8">
          <h2 className="text-2xl font-bold text-white mb-4">Analysis Result</h2>
          {isProcessing ? (
            <Loader text="Analyzing fit and style compatibility..." />
          ) : (
            <div className="prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-gray-300 font-sans">{result}</pre>
            </div>
          )}
        </Card>
      )}

      <Card className="mt-8 bg-blue-900 bg-opacity-30">
        <h3 className="text-lg font-bold text-white mb-2">💡 Tips for Best Results</h3>
        <ul className="text-gray-300 space-y-1 text-sm">
          <li>• Use a well-lit, clear photo of yourself</li>
          <li>• Wear form-fitting clothes for accurate analysis</li>
          <li>• Describe the clothing item in detail</li>
          <li>• Include color, style, and material information</li>
        </ul>
      </Card>
    </div>
  )
}
