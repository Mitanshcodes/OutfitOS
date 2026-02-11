# OutfitOS Setup Guide

## Project Overview
OutfitOS is a complete digital wardrobe management system with AI-powered features including virtual try-on, outfit recommendations, and unified secondhand marketplace search.

## Prerequisites
- Node.js 18+ and npm
- Supabase account
- Google Gemini API key

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Supabase

1. Create a new Supabase project at https://supabase.com
2. Run the SQL script in `supabase-setup.sql` in your Supabase SQL Editor
3. Enable Storage and create a public bucket named `wardrobe-images`
4. Copy your project URL and anon key

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

Get your Gemini API key from: https://makersuite.google.com/app/apikey

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at http://localhost:5173

### 5. Build for Production

```bash
npm run build
npm run preview
```

## Features

- **Digital Wardrobe**: Upload and catalog clothing items with AI-powered analysis
- **Smart Search**: Search secondhand marketplaces for clothing items
- **Virtual Try-On**: Get AI-powered styling advice and fit analysis
- **Outfit Recommendations**: AI-generated outfit combinations from your wardrobe
- **Favorites**: Save and organize your favorite items
- **Analytics**: Track wardrobe composition and sustainability impact

## Tech Stack

- React 18 + TypeScript
- Vite (Build tool)
- Tailwind CSS (Styling)
- Zustand (State management)
- Supabase (Backend, Auth, Storage)
- Google Gemini Pro (AI features)

## Project Structure

```
src/
├── components/
│   ├── layout/        # Navigation components
│   ├── pages/         # Page components
│   └── shared/        # Reusable UI components
├── infrastructure/    # Core services (DB, Auth, Storage)
├── services/         # Business logic services
├── state/            # Zustand stores
├── utilities/        # Helper functions
├── Application.tsx   # Main app with routing
└── main.tsx         # Entry point
```

## Architecture Highlights

This implementation uses a completely different architecture from traditional approaches:

- **Service Layer Pattern**: Business logic separated into dedicated service classes
- **Zustand State Management**: Lightweight, hook-based state instead of Context API
- **Infrastructure Abstraction**: Database and auth operations isolated in infrastructure layer
- **Component Composition**: Shared components with consistent prop interfaces
- **Type Safety**: Full TypeScript coverage with strict mode enabled

## Database Schema

- `profiles`: User profile information
- `wardrobe_items`: Clothing catalog with AI-analyzed attributes
- `favorites`: User's favorited items
- Storage bucket: `wardrobe-images` for user uploads

## Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Image uploads scoped to user directories
- Authentication handled by Supabase Auth

## Development Notes

- Hot module reloading enabled
- SWC for fast TypeScript compilation
- ESLint configured for code quality
- Tailwind CSS for rapid UI development

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check Node.js version: `node --version` (should be 18+)

### Supabase Connection Issues
- Verify environment variables are set correctly
- Check Supabase project is active
- Ensure RLS policies are created

### Image Upload Issues
- Verify storage bucket `wardrobe-images` exists
- Check bucket is set to public
- Ensure storage policies are configured

## License

MIT
