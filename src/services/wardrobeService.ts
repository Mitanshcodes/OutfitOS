import { dbClient, ClothingEntry } from '../infrastructure/database'

class WardrobeService {
  async fetchUserWardrobe(userId: string): Promise<ClothingEntry[]> {
    const { data, error } = await dbClient
      .from('wardrobe_items')
      .select('*')
      .eq('owner_id', userId)
      .order('uploaded_at', { ascending: false })

    if (error) throw error
    return data || []
  }

  async addWardrobeItem(itemData: Omit<ClothingEntry, 'id' | 'uploaded_at'>): Promise<ClothingEntry> {
    const { data, error } = await dbClient
      .from('wardrobe_items')
      .insert(itemData)
      .select()
      .single()

    if (error) throw error
    return data
  }

  async deleteWardrobeItem(itemId: string): Promise<void> {
    const { error } = await dbClient
      .from('wardrobe_items')
      .delete()
      .eq('id', itemId)

    if (error) throw error
  }

  async updateWardrobeItem(itemId: string, updates: Partial<ClothingEntry>): Promise<void> {
    const { error } = await dbClient
      .from('wardrobe_items')
      .update(updates)
      .eq('id', itemId)

    if (error) throw error
  }
}

export const wardrobeService = new WardrobeService()
