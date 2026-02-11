import { create } from 'zustand'
import { User } from '@supabase/supabase-js'
import { authManager } from '../infrastructure/authentication'

interface AuthStore {
  currentUser: User | null
  isAuthenticating: boolean
  setUser: (user: User | null) => void
  setAuthenticating: (status: boolean) => void
  performLogin: (email: string, password: string) => Promise<void>
  performLogout: () => Promise<void>
  performSignup: (email: string, password: string, fullName: string) => Promise<void>
}

export const useAuthStore = create<AuthStore>((set) => ({
  currentUser: null,
  isAuthenticating: false,
  
  setUser: (user) => set({ currentUser: user }),
  setAuthenticating: (status) => set({ isAuthenticating: status }),
  
  performLogin: async (email, password) => {
    set({ isAuthenticating: true })
    try {
      const data = await authManager.loginUser(email, password)
      set({ currentUser: data.user })
    } finally {
      set({ isAuthenticating: false })
    }
  },
  
  performLogout: async () => {
    await authManager.logoutUser()
    set({ currentUser: null })
  },
  
  performSignup: async (email, password, fullName) => {
    set({ isAuthenticating: true })
    try {
      const data = await authManager.registerUser(email, password, fullName)
      set({ currentUser: data.user })
    } finally {
      set({ isAuthenticating: false })
    }
  },
}))
