import { create } from 'zustand'

interface FavoriteStore {
  favoriteIds: Set<string>
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  setFavorites: (ids: string[]) => void
}

export const useFavoriteStore = create<FavoriteStore>((set, get) => ({
  favoriteIds: new Set(),
  
  addFavorite: (id) => set((state) => ({
    favoriteIds: new Set([...state.favoriteIds, id])
  })),
  
  removeFavorite: (id) => set((state) => {
    const newSet = new Set(state.favoriteIds)
    newSet.delete(id)
    return { favoriteIds: newSet }
  }),
  
  isFavorite: (id) => get().favoriteIds.has(id),
  
  setFavorites: (ids) => set({ favoriteIds: new Set(ids) }),
}))
