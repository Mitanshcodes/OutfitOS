import { createClient } from '@supabase/supabase-js'

const supaUrl = import.meta.env.VITE_SUPABASE_URL
const supaKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supaUrl || !supaKey) {
  throw new Error('Missing Supabase configuration')
}

export const dbClient = createClient(supaUrl, supaKey)

export interface ClothingEntry {
  id: string
  owner_id: string
  image_path: string
  category_type: string
  color_primary: string
  pattern_type: string
  fabric_material: string
  season_tags: string[]
  uploaded_at: string
}

export interface UserProfile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  created_at: string
}

export interface FavoriteItem {
  id: string
  user_id: string
  item_id: string
  item_type: string
  added_at: string
}
