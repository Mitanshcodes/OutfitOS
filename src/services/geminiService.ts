const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string
      }>
    }
  }>
}

class GeminiService {
  async generateText(prompt: string): Promise<string> {
    const response = await fetch(`${ENDPOINT}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    })

    if (!response.ok) {
      throw new Error('Gemini API request failed')
    }

    const data: GeminiResponse = await response.json()
    return data.candidates[0]?.content?.parts[0]?.text || ''
  }

  async analyzeClothing(imageBase64: string): Promise<any> {
    const prompt = `Analyze this clothing item and return ONLY a JSON object with these exact fields:
{
  "category": "tops/bottoms/dresses/outerwear/shoes/accessories",
  "color": "primary color name",
  "pattern": "solid/striped/floral/geometric/other",
  "material": "cotton/denim/leather/synthetic/wool/other",
  "seasons": ["spring", "summer", "fall", "winter"]
}
Do not include any other text.`

    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent'
    
    const response = await fetch(`${endpoint}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: imageBase64
              }
            }
          ]
        }]
      })
    })

    if (!response.ok) {
      throw new Error('Image analysis failed')
    }

    const data: GeminiResponse = await response.json()
    const text = data.candidates[0]?.content?.parts[0]?.text || '{}'
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    const jsonStr = jsonMatch ? jsonMatch[0] : text
    
    return JSON.parse(jsonStr)
  }

  async generateOutfitRecommendations(wardrobeItems: any[]): Promise<string> {
    const itemsDesc = wardrobeItems.map(item => 
      `${item.category_type} (${item.color_primary}, ${item.pattern_type})`
    ).join(', ')

    const prompt = `Based on these wardrobe items: ${itemsDesc}

Generate 3 creative outfit combinations. For each outfit:
- List which items to combine
- Explain why it works
- Suggest occasion

Format as a clear, numbered list.`

    return await this.generateText(prompt)
  }

  async generateVirtualTryOn(userImageBase64: string, clothingDesc: string): Promise<string> {
    const prompt = `Describe how this clothing item (${clothingDesc}) would look on this person. Include:
- Fit expectations
- Style compatibility  
- Suggested styling tips
- Color harmony with skin tone

Be specific and helpful.`

    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent'
    
    const response = await fetch(`${endpoint}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: userImageBase64
              }
            }
          ]
        }]
      })
    })

    if (!response.ok) {
      throw new Error('Virtual try-on failed')
    }

    const data: GeminiResponse = await response.json()
    return data.candidates[0]?.content?.parts[0]?.text || 'Analysis not available'
  }
}

export const geminiService = new GeminiService()
