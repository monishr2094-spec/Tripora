# Tripora – Your AI Travel Guide

**Explore More, Stress Less.**

A modern, responsive AI travel guide web app built with React for hackathon and student project demonstrations. Features an AI chatbot, trip planner, destination explorer, maps, restaurants, hotels, favorites, and travel tips — all powered by realistic Chennai demo data.

## Features

- **Home** – Hero section with call-to-action buttons
- **AI Chat** – Travel chatbot with suggested questions and loading animation (mock AI, API-ready)
- **Explore Destinations** – Search, browse attractions, restaurants, hotels, and activities
- **Plan My Trip** – Personalized itinerary generator based on preferences
- **Maps & Directions** – Map preview with location pins (Google Maps / OpenStreetMap ready)
- **Favorites** – Save places, restaurants, hotels, and trips (localStorage)
- **Travel Tips** – Useful Chennai travel information cards

## Tech Stack

- React 18 + Vite
- React Router
- Lucide React icons
- CSS (no framework — custom design system)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

### Install & Run

```bash
cd Projects/tripora
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

## Future Integrations

Copy `.env.example` to `.env` and add your keys:

| Service | Env Variables |
|---------|---------------|
| AI Chatbot | `VITE_AI_API_URL`, `VITE_AI_API_KEY` |
| Google Maps | `VITE_MAPS_API_KEY`, `VITE_MAPS_PROVIDER=google` |
| Supabase / Firebase | `VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY` |

Service stubs live in `src/services/`:

- `aiService.js` – AI chat API
- `mapsService.js` – Maps & directions
- `databaseService.js` – Favorites & trips persistence

## Demo Data

Chennai sample data includes Marina Beach, Kapaleeshwarar Temple, Fort St. George, Government Museum, San Thome Basilica, Guindy National Park, restaurants, hotels, activities, and travel tips.

## Project Structure

```
src/
├── components/   # Navbar, Footer, Cards, Map, etc.
├── context/      # Favorites & Trip state
├── data/         # Mock data
├── pages/        # Route pages
├── services/     # API-ready service layer
├── App.jsx
└── main.jsx
```

## License

Built for demo and educational purposes.
