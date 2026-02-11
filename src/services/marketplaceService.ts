interface CarousellSearchResult {
  id: string
  title: string
  price: string
  image: string
  url: string
}

class MarketplaceService {
  async searchCarousell(query: string): Promise<CarousellSearchResult[]> {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const mockResults: CarousellSearchResult[] = [
      {
        id: '1',
        title: `${query} - Brand New`,
        price: '$25',
        image: 'https://via.placeholder.com/300x400?text=Item+1',
        url: 'https://carousell.com/item1'
      },
      {
        id: '2',
        title: `Vintage ${query}`,
        price: '$18',
        image: 'https://via.placeholder.com/300x400?text=Item+2',
        url: 'https://carousell.com/item2'
      },
      {
        id: '3',
        title: `${query} Collection`,
        price: '$30',
        image: 'https://via.placeholder.com/300x400?text=Item+3',
        url: 'https://carousell.com/item3'
      },
      {
        id: '4',
        title: `Designer ${query}`,
        price: '$45',
        image: 'https://via.placeholder.com/300x400?text=Item+4',
        url: 'https://carousell.com/item4'
      }
    ]
    
    return mockResults
  }

  async searchMultiplePlatforms(query: string) {
    const carousellResults = await this.searchCarousell(query)
    
    return carousellResults.map(item => ({
      id: item.id,
      title: item.title,
      price: item.price,
      imageUrl: item.image,
      source: 'Carousell',
      link: item.url
    }))
  }
}

export const marketplaceService = new MarketplaceService()
