import { dbClient } from './database'

class StorageManager {
  private bucketName = 'wardrobe-images'

  async uploadImage(file: File, userId: string): Promise<string> {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}/${Date.now()}.${fileExt}`

    const { data, error } = await dbClient.storage
      .from(this.bucketName)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) throw error

    const { data: { publicUrl } } = dbClient.storage
      .from(this.bucketName)
      .getPublicUrl(data.path)

    return publicUrl
  }

  async removeImage(imagePath: string) {
    const pathParts = imagePath.split(`${this.bucketName}/`)
    const filePath = pathParts[pathParts.length - 1]

    const { error } = await dbClient.storage
      .from(this.bucketName)
      .remove([filePath])

    if (error) throw error
  }

  getImageUrl(path: string): string {
    const { data } = dbClient.storage
      .from(this.bucketName)
      .getPublicUrl(path)

    return data.publicUrl
  }
}

export const storageManager = new StorageManager()
