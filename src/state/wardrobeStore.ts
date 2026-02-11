import { create } from 'zustand'
import { ClothingEntry } from '../infrastructure/database'

interface WardrobeStore {
  items: ClothingEntry[]
  isLoading: boolean
  filterCategory: string
  filterSeason: string
  setItems: (items: ClothingEntry[]) => void
  addItem: (item: ClothingEntry) => void
  removeItem: (itemId: string) => void
  setLoading: (status: boolean) => void
  setFilterCategory: (category: string) => void
  setFilterSeason: (season: string) => void
  getFilteredItems: () => ClothingEntry[]
}

export const useWardrobeStore = create<WardrobeStore>((set, get) => ({
  items: [],
  isLoading: false,
  filterCategory: 'all',
  filterSeason: 'all',
  
  setItems: (items) => set({ items }),
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (itemId) => set((state) => ({
    items: state.items.filter(item => item.id !== itemId)
  })),
  setLoading: (status) => set({ isLoading: status }),
  setFilterCategory: (category) => set({ filterCategory: category }),
  setFilterSeason: (season) => set({ filterSeason: season }),
  
  getFilteredItems: () => {
    const { items, filterCategory, filterSeason } = get()
    return items.filter(item => {
      const categoryMatch = filterCategory === 'all' || item.category_type === filterCategory
      const seasonMatch = filterSeason === 'all' || item.season_tags.includes(filterSeason)
      return categoryMatch && seasonMatch
    })
  },
}))
