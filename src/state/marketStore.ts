import { create } from 'zustand'

interface MarketplaceItem {
  id: string
  title: string
  price: string
  imageUrl: string
  source: string
  link: string
}

interface MarketStore {
  searchResults: MarketplaceItem[]
  isSearching: boolean
  searchQuery: string
  setResults: (results: MarketplaceItem[]) => void
  setSearching: (status: boolean) => void
  setQuery: (query: string) => void
  clearResults: () => void
}

export const useMarketStore = create<MarketStore>((set) => ({
  searchResults: [],
  isSearching: false,
  searchQuery: '',
  
  setResults: (results) => set({ searchResults: results }),
  setSearching: (status) => set({ isSearching: status }),
  setQuery: (query) => set({ searchQuery: query }),
  clearResults: () => set({ searchResults: [], searchQuery: '' }),
}))
