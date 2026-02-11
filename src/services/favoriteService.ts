import { dbClient, FavoriteItem } from '../infrastructure/database'

class FavoriteService {
  async getUserFavorites(userId: string): Promise<FavoriteItem[]> {
    const { data, error } = await dbClient
      .from('favorites')
      .select('*')
      .eq('user_id', userId)

    if (error) throw error
    return data || []
  }

  async addToFavorites(userId: string, itemId: string, itemType: string): Promise<void> {
    const { error } = await dbClient
      .from('favorites')
      .insert({
        user_id: userId,
        item_id: itemId,
        item_type: itemType
      })

    if (error) throw error
  }

  async removeFromFavorites(favoriteId: string): Promise<void> {
    const { error } = await dbClient
      .from('favorites')
      .delete()
      .eq('id', favoriteId)

    if (error) throw error
  }
}

export const favoriteService = new FavoriteService()
