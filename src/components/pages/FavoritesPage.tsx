import { useEffect, useState } from 'react'
import { useAuthStore } from '../../state/authStore'
import { useWardrobeStore } from '../../state/wardrobeStore'
import { useFavoriteStore } from '../../state/favoriteStore'
import { favoriteService } from '../../services/favoriteService'
import Card from '../shared/Card'
import Loader from '../shared/Loader'
import Button from '../shared/Button'

export default function FavoritesPage() {
  const { currentUser } = useAuthStore()
  const { items } = useWardrobeStore()
  const { favoriteIds, setFavorites, removeFavorite } = useFavoriteStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (currentUser) {
      loadFavorites()
    }
  }, [currentUser])

  const loadFavorites = async () => {
    if (!currentUser) return

    setIsLoading(true)
    try {
      const favorites = await favoriteService.getUserFavorites(currentUser.id)
      setFavorites(favorites.map(f => f.item_id))
    } catch (error) {
      console.error('Failed to load favorites:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemove = async (itemId: string) => {
    try {
      removeFavorite(itemId)
    } catch (error) {
      console.error('Failed to remove favorite:', error)
    }
  }

  const favoriteItems = items.filter(item => favoriteIds.has(item.id))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">My Favorites</h1>

      {isLoading ? (
        <Loader text="Loading favorites..." />
      ) : favoriteItems.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-400 text-xl mb-4">No favorites yet</p>
          <p className="text-gray-500">Start adding items to your favorites!</p>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteItems.map((item) => (
            <Card key={item.id} className="p-0 overflow-hidden">
              <img
                src={item.image_path}
                alt={item.category_type}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <p className="font-bold text-white capitalize">{item.category_type}</p>
                <p className="text-sm text-gray-400 capitalize">
                  {item.color_primary} • {item.pattern_type}
                </p>
                <Button
                  variant="secondary"
                  onClick={() => handleRemove(item.id)}
                  className="w-full mt-4 py-2 text-sm"
                >
                  Remove from Favorites
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
