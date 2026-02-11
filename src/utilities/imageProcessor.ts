interface CompressOptions {
  maxWidth: number
  maxHeight: number
  quality: number
}

export async function compressImage(file: File, options: CompressOptions): Promise<File> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target?.result as string
      
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height
        
        if (width > height) {
          if (width > options.maxWidth) {
            height *= options.maxWidth / width
            width = options.maxWidth
          }
        } else {
          if (height > options.maxHeight) {
            width *= options.maxHeight / height
            height = options.maxHeight
          }
        }
        
        canvas.width = width
        canvas.height = height
        
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(img, 0, 0, width, height)
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressed = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now()
              })
              resolve(compressed)
            } else {
              reject(new Error('Compression failed'))
            }
          },
          'image/jpeg',
          options.quality
        )
      }
      
      img.onerror = reject
    }
    
    reader.onerror = reject
  })
}

export function validateImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/png', 'image/jpg']
  const maxSize = 10 * 1024 * 1024
  
  return validTypes.includes(file.type) && file.size <= maxSize
}
