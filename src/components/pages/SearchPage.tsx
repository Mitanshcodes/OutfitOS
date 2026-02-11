import { useState } from 'react'
import { useMarketStore } from '../../state/marketStore'
import { marketplaceService } from '../../services/marketplaceService'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Input from '../shared/Input'
import Loader from '../shared/Loader'

export default function SearchPage() {
  const { searchResults, isSearching, searchQuery, setResults, setSearching, setQuery } = useMarketStore()
  const [inputValue, setInputValue] = useState('')

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    setQuery(inputValue)
    setSearching(true)

    try {
      const results = await marketplaceService.searchMultiplePlatforms(inputValue)
      setResults(results)
    } catch (error) {
      console.error('Search failed:', error)
      alert('Search failed. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Marketplace Search</h1>

      <Card className="mb-8">
        <form onSubmit={handleSearch} className="flex gap-4">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search for clothing items..."
            className="flex-1"
          />
          <Button type="submit" isLoading={isSearching}>
            Search
          </Button>
        </form>
      </Card>

      {isSearching ? (
        <Loader text="Searching marketplaces..." />
      ) : searchResults.length > 0 ? (
        <>
          <p className="text-gray-400 mb-6">
            Found {searchResults.length} results for "{searchQuery}"
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {searchResults.map((item) => (
              <Card key={item.id} className="p-0 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <p className="font-bold text-white text-sm line-clamp-2 mb-2">
                    {item.title}
                  </p>
                  <p className="text-highlight font-bold text-lg mb-2">
                    {item.price}
                  </p>
                  <p className="text-xs text-gray-500 mb-3">
                    Source: {item.source}
                  </p>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button className="w-full py-2 text-sm">
                      View Item
                    </Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </>
      ) : searchQuery ? (
        <Card className="text-center py-12">
          <p className="text-gray-400 text-xl">No results found for "{searchQuery}"</p>
          <p className="text-gray-500 mt-2">Try a different search term</p>
        </Card>
      ) : (
        <Card className="text-center py-12">
          <p className="text-gray-400 text-xl mb-2">Start searching!</p>
          <p className="text-gray-500">
            Find secondhand clothing items across multiple platforms
          </p>
        </Card>
      )}
    </div>
  )
}
