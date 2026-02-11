import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './state/authStore'
import { authManager } from './infrastructure/authentication'
import Navigation from './components/layout/Navigation'
import HomePage from './components/pages/HomePage'
import LoginPage from './components/pages/LoginPage'
import SignupPage from './components/pages/SignupPage'
import WardrobePage from './components/pages/WardrobePage'
import SearchPage from './components/pages/SearchPage'
import VirtualTryOnPage from './components/pages/VirtualTryOnPage'
import FavoritesPage from './components/pages/FavoritesPage'
import ProfilePage from './components/pages/ProfilePage'

export default function Application() {
  const { currentUser, setUser } = useAuthStore()

  useEffect(() => {
    authManager.getCurrentUser().then(user => {
      setUser(user)
    })

    const { data: { subscription } } = authManager.onAuthChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [setUser])

  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    if (!currentUser) {
      return <Navigate to="/login" replace />
    }
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-primary">
      {currentUser && <Navigation />}
      
      <Routes>
        <Route path="/login" element={
          currentUser ? <Navigate to="/" replace /> : <LoginPage />
        } />
        <Route path="/signup" element={
          currentUser ? <Navigate to="/" replace /> : <SignupPage />
        } />
        
        <Route path="/" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />
        <Route path="/wardrobe" element={
          <ProtectedRoute>
            <WardrobePage />
          </ProtectedRoute>
        } />
        <Route path="/search" element={
          <ProtectedRoute>
            <SearchPage />
          </ProtectedRoute>
        } />
        <Route path="/tryon" element={
          <ProtectedRoute>
            <VirtualTryOnPage />
          </ProtectedRoute>
        } />
        <Route path="/favorites" element={
          <ProtectedRoute>
            <FavoritesPage />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}
