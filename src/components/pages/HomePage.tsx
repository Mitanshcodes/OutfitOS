import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../state/authStore'
import { useWardrobeStore } from '../../state/wardrobeStore'
import Card from '../shared/Card'
import Button from '../shared/Button'

export default function HomePage() {
  const navigate = useNavigate()
  const { currentUser } = useAuthStore()
  const { items } = useWardrobeStore()

  const features = [
    {
      icon: '👔',
      title: 'Digital Wardrobe',
      description: 'Catalog and organize all your clothing items',
      action: () => navigate('/wardrobe'),
      color: 'bg-blue-600'
    },
    {
      icon: '🔍',
      title: 'Marketplace Search',
      description: 'Find secondhand items across multiple platforms',
      action: () => navigate('/search'),
      color: 'bg-green-600'
    },
    {
      icon: '✨',
      title: 'Virtual Try-On',
      description: 'See how items look on you with AI',
      action: () => navigate('/tryon'),
      color: 'bg-purple-600'
    },
    {
      icon: '💡',
      title: 'Smart Recommendations',
      description: 'Get personalized outfit suggestions',
      action: () => navigate('/wardrobe'),
      color: 'bg-orange-600'
    }
  ]

  const stats = [
    { label: 'Items in Wardrobe', value: items.length },
    { label: 'Outfits Created', value: '12' },
    { label: 'Money Saved', value: '$320' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to OutfitOS
        </h1>
        <p className="text-xl text-gray-400">
          The Operating System for Your Closet
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <p className="text-4xl font-bold text-highlight mb-2">{stat.value}</p>
            <p className="text-gray-400">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-6">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} onClick={feature.action} className="hover:scale-105">
              <div className="flex items-start gap-4">
                <div className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {currentUser && (
        <Card className="bg-gradient-to-r from-highlight to-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to upgrade your wardrobe?
              </h3>
              <p className="text-gray-200">
                Start by adding your first clothing item!
              </p>
            </div>
            <Button onClick={() => navigate('/wardrobe')} className="bg-white text-highlight hover:bg-gray-100">
              Get Started
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
