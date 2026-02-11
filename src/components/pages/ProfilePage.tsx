import { useEffect, useState } from 'react'
import { useAuthStore } from '../../state/authStore'
import { useWardrobeStore } from '../../state/wardrobeStore'
import { dbClient } from '../../infrastructure/database'
import Card from '../shared/Card'
import Loader from '../shared/Loader'

export default function ProfilePage() {
  const { currentUser } = useAuthStore()
  const { items } = useWardrobeStore()
  const [profile, setProfile] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (currentUser) {
      loadProfile()
    }
  }, [currentUser])

  const loadProfile = async () => {
    if (!currentUser) return

    setIsLoading(true)
    try {
      const { data, error } = await dbClient
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .single()

      if (error) throw error
      setProfile(data)
    } catch (error) {
      console.error('Failed to load profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Loader text="Loading profile..." />
      </div>
    )
  }

  const categories = items.reduce((acc, item) => {
    acc[item.category_type] = (acc[item.category_type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const colors = items.reduce((acc, item) => {
    acc[item.color_primary] = (acc[item.color_primary] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0]
  const topColor = Object.entries(colors).sort((a, b) => b[1] - a[1])[0]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">My Profile</h1>

      <Card className="mb-8">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-highlight rounded-full flex items-center justify-center text-4xl">
            👤
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-2">
              {profile?.full_name || 'User'}
            </h2>
            <p className="text-gray-400">{currentUser?.email}</p>
            <p className="text-sm text-gray-500 mt-2">
              Member since {new Date(profile?.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <h3 className="text-xl font-bold text-white mb-4">Wardrobe Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Items</span>
              <span className="text-white font-bold">{items.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Most Common Category</span>
              <span className="text-white font-bold capitalize">
                {topCategory ? topCategory[0] : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Favorite Color</span>
              <span className="text-white font-bold capitalize">
                {topColor ? topColor[0] : 'N/A'}
              </span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-white mb-4">Category Breakdown</h3>
          <div className="space-y-2">
            {Object.entries(categories).map(([category, count]) => (
              <div key={category} className="flex items-center gap-3">
                <span className="text-gray-400 capitalize flex-1">{category}</span>
                <div className="flex-1 bg-primary rounded-full h-2">
                  <div
                    className="bg-highlight h-2 rounded-full"
                    style={{ width: `${(count / items.length) * 100}%` }}
                  />
                </div>
                <span className="text-white font-bold w-8 text-right">{count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-purple-600 to-highlight">
        <h3 className="text-2xl font-bold text-white mb-2">
          Sustainability Impact
        </h3>
        <p className="text-gray-200 mb-4">
          By digitizing and organizing your wardrobe, you're making more conscious fashion choices!
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white">{items.length}</p>
            <p className="text-sm text-gray-200">Items Tracked</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white">~$320</p>
            <p className="text-sm text-gray-200">Est. Value</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white">12</p>
            <p className="text-sm text-gray-200">Outfits Created</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
