# OutfitOS - The OS for your Closet

A comprehensive digital wardrobe management system with AI-powered features.

## 🌟 Features

- **📱 Digital Wardrobe Cataloging**: Upload and organize your entire wardrobe with automatic AI categorization
- **✨ AI Virtual Try-On**: Get intelligent styling advice and fit analysis for clothing items
- **🔍 Unified Marketplace Search**: Find secondhand clothing across multiple platforms in one place
- **💡 Personalized Recommendations**: AI-generated outfit combinations based on your wardrobe
- **❤️ Smart Favorites**: Save and organize items you love
- **📊 Wardrobe Analytics**: Track your fashion choices and sustainability impact

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

```bash
npm install
npm run dev
```

## 🏗️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **AI**: Google Gemini Pro API
- **Build Tool**: Vite with SWC

## 📦 Project Structure

```
OutfitOS/
├── src/
│   ├── components/       # React components
│   ├── infrastructure/   # Core services (DB, Auth, Storage)
│   ├── services/        # Business logic
│   ├── state/           # State management stores
│   └── utilities/       # Helper functions
├── public/              # Static assets
└── supabase-setup.sql   # Database schema
```

## 🔑 Environment Setup

Create `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## 🎯 Core Features Explained

### Digital Wardrobe
Upload photos of your clothing items. AI automatically detects:
- Category (tops, bottoms, dresses, etc.)
- Primary color
- Pattern type
- Fabric material
- Suitable seasons

### Virtual Try-On
Upload your photo and describe a clothing item to get:
- Fit expectations
- Style compatibility analysis
- Personalized styling tips
- Color harmony suggestions

### Marketplace Search
Search multiple secondhand platforms simultaneously:
- Carousell integration (expandable to more platforms)
- Price comparison
- Direct links to listings

### AI Recommendations
Generate outfit combinations using:
- Your existing wardrobe items
- Current season
- Style preferences
- Occasion suggestions

## 🔒 Security

- Row Level Security on all database tables
- User-scoped data access
- Secure image upload with user directory isolation
- Supabase Auth for authentication

## 🛠️ Development

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📱 Usage

1. **Sign Up**: Create your account
2. **Add Items**: Upload photos of your clothing
3. **Explore**: Browse your digital wardrobe
4. **Get Ideas**: Generate outfit recommendations
5. **Try On**: Use virtual try-on for new items
6. **Search**: Find secondhand items to expand your wardrobe

## 🌍 Sustainability

OutfitOS promotes sustainable fashion by:
- Helping you maximize use of existing wardrobe
- Facilitating secondhand shopping
- Reducing impulse purchases through virtual try-on
- Tracking wardrobe value and usage

## 📄 License

MIT License

## 🤝 Contributing

This is a complete implementation. For modifications, ensure you maintain:
- Type safety with TypeScript
- Component modularity
- Service layer separation
- State management patterns

## 🎨 Design Philosophy

OutfitOS is built with:
- **Clean Architecture**: Separation of concerns across layers
- **Type Safety**: Full TypeScript implementation
- **Modern React**: Hooks, functional components
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized builds with Vite + SWC

---

Built with ❤️ for sustainable and smart fashion management
