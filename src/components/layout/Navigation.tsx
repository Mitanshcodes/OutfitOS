import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../state/authStore'

export default function Navigation() {
  const location = useLocation()
  const { currentUser, performLogout } = useAuthStore()

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/wardrobe', label: 'Wardrobe', icon: '👔' },
    { path: '/search', label: 'Search', icon: '🔍' },
    { path: '/tryon', label: 'Try-On', icon: '✨' },
    { path: '/favorites', label: 'Favorites', icon: '❤️' },
    { path: '/profile', label: 'Profile', icon: '👤' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="bg-secondary border-b border-accent sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-3xl">👗</span>
            <h1 className="text-xl font-bold text-white">OutfitOS</h1>
          </div>

          {currentUser && (
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-highlight text-white'
                      : 'text-gray-300 hover:bg-accent'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              ))}
              <button
                onClick={performLogout}
                className="text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-accent transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
