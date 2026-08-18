# 🎬 Bvse's Whimsical Cinema

> A personal cinema archive transformed into a whimsical, scrapbook-inspired interactive web experience.

**Live Demo:** https://bvse-whimsical-cinema.vercel.app  
**Repository:** https://github.com/doganutku/bvse-whimsical-cinema

---

## About the Project

**Bvse's Whimsical Cinema** is a personal film archive designed around the idea of a handmade cinematic scrapbook.

The project combines a curated collection of 20 favorite films with a 1,981-film Letterboxd watchlist, turning what would normally be a database-style interface into a personal editorial archive.

The visual direction is inspired by vintage film archives, handwritten notes, Polaroid photographs, scrapbook pages, washi tape, ribbons, stamps, and personal cinema diaries.

The project was designed and developed with a strong focus on:

- Editorial storytelling
- Interaction design
- Responsive layouts
- Accessibility
- Deterministic client-side interactions
- Local asset reliability
- Production deployment

---

## ✨ Features

### 🎞️ Curated Favorites

A dedicated collection of **20 personally curated films**, including:

- High-resolution local poster artwork
- Original titles
- Release years
- Directors
- Genres
- Countries
- Runtime and film metadata
- Personal curator notes
- IMDb ratings
- Detailed film dossiers

All 20 favorite posters are stored locally to ensure reliable rendering without runtime poster dependencies.

### 📚 Letterboxd Watchlist

A searchable archive containing **1,981 films** from the personal Letterboxd watchlist.

Features include:

- Live title and year search
- Matched / unmatched filtering
- Release-year filtering
- A–Z and Z–A sorting
- Newest / oldest sorting
- Deterministic random sorting
- Progressive rendering
- Poster fallbacks
- Film detail modals

Archive status:

| Category | Count |
|---|---:|
| Total films | 1,981 |
| TMDB matched | 1,846 |
| Awaiting match | 135 |
| Curated favorites | 20 |

---

## 🔮 Oracle of Cinema

The **Oracle of Cinema** turns random film discovery into a small cinematic ritual.

Instead of simply selecting a random record, the interface:

1. Initiates a short discovery animation.
2. Selects a film from the watchlist.
3. Avoids immediately repeating the previous selection.
4. Reveals a whimsical oracle phrase.
5. Allows the user to open the selected film's dossier.
6. Allows another film to be drawn.

The interaction also respects `prefers-reduced-motion`.

---

## 🎨 Visual Direction

The application uses a custom scrapbook-inspired visual system.

### Semantic Palette

| Color | Hex | Purpose |
|---|---|---|
| Tangerine | `#F08C21` | Primary actions & discovery |
| Butter | `#F2D88F` | Watchlist & archive highlights |
| Blush | `#E36888` | Favorites & personal notes |
| Sea | `#6698CC` | Unmatched / discovery states |
| Matcha | `#B4B534` | Verified catalog matches |

The interface combines:

- Polaroid-style film cards
- Washi tape
- Handwritten annotations
- Vintage serif typography
- Monospace metadata
- Scrapbook stickers
- Curator notes
- Editorial spacing
- Warm dark archive backgrounds

---

## 📱 Responsive Design

The interface was designed and tested across desktop, tablet, and mobile layouts.

Supported small-screen layouts include:

- 320px
- 360px
- 375px
- 390px
- 430px

Mobile-specific improvements include:

- Compact sticky navigation
- Two-column archive statistics
- Vertical film spotlight layout
- Responsive favorite film cards
- Full-width mobile actions
- Minimum 44px touch targets
- Zero horizontal overflow

---

## ♿ Accessibility

Accessibility was considered throughout the interaction system.

Implemented behaviors include:

- Keyboard navigation
- Enter / Space activation
- Escape-to-close modals
- Visible focus states
- ARIA dialog attributes
- `aria-live` feedback for Oracle interactions
- Explicit labels for controls
- Reduced-motion support
- WCAG AA-oriented contrast choices

---

## 🧩 Technical Highlights

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Motion

### Backend / Runtime

- Node.js
- Express
- TSX
- dotenv

### External Services

- TMDB API for matched watchlist metadata and artwork
- Google GenAI integration retained from the original AI Studio project structure

### Deployment

- GitHub
- Vercel

The production application is deployed as a Vite-based web application.

---

## 🗂️ Project Structure

```text
src/
├── components/
│   ├── home/
│   │   ├── ArchiveScrapbookStats.tsx
│   │   ├── CuratorNoteCard.tsx
│   │   ├── FavoritesScrapbookGrid.tsx
│   │   ├── FeaturedMovieScrapbook.tsx
│   │   ├── LetterboxdArchiveNote.tsx
│   │   ├── OracleResultCard.tsx
│   │   └── WatchlistPreviewSection.tsx
│   ├── MovieCard.tsx
│   ├── MovieDetailModal.tsx
│   ├── MoviePoster.tsx
│   ├── Navbar.tsx
│   ├── WatchlistCard.tsx
│   └── WhimsicalDoodles.tsx
│
├── data/
│   ├── movies.ts
│   ├── posterSelections.ts
│   └── watchlist.ts
│
├── pages/
│   ├── HomePage.tsx
│   ├── CollectionPage.tsx
│   ├── PosterInspectionPage.tsx
│   └── WatchlistPage.tsx
│
├── lib/
│   └── tmdb.ts
│
└── types/
    ├── movie.ts
    └── tmdb.ts

public/
└── posters/
    ├── 1.jpg
    ├── 2.jpg
    └── ... 20.jpg
```
---

## 🔗 Navigation & Deep Linking

The application supports hash-based navigation for:
#home
#collection
#favorites
#watchlist

Individual film deep links are also supported:
#movie-1
#movie-2
...
#movie-20

#watch-001
#watch-007
#watch-228

Browser Back / Forward navigation is synchronized with modal state.

---

## ⚡ Performance

The watchlist uses progressive rendering and memoized data pipelines to keep the interface responsive while handling nearly 2,000 film records.

Performance considerations include:

Progressive batch rendering
IntersectionObserver
Lazy image loading
Async image decoding
Memoized filtering
Stable sorting
Deterministic randomization
Lifecycle cleanup for timers and observers

---

## 🛡️ Data & Asset Reliability

The 20 curated poster assets are stored locally in:

/public/posters/

The poster restoration workflow includes binary validation and JPEG header verification to prevent corrupted image assets from entering the production build.

All 20 posters were verified successfully before deployment.

---

## 🧪 Validation

Before production deployment, the project was validated through:

TypeScript compilation
Production Vite build
Navigation testing
Deep-link testing
Modal lifecycle testing
Responsive viewport testing
Keyboard accessibility testing
Poster integrity validation
Watchlist filtering and sorting tests
Oracle interaction testing

Production deployment was subsequently verified on desktop and mobile.

---

## 🚀 Running Locally

### Prerequisites
Node.js 18+
### Installation
npm install
### Development
npm run dev
### Production Build
npm run build
### TypeScript Check
npm run lint

## 🔐 Environment Variables

Create a local environment file when required by the application:

TMDB_API_READ_ACCESS_TOKEN=your_tmdb_token
GEMINI_API_KEY=your_gemini_key
APP_URL=http://localhost:3000

Never commit real API keys to GitHub.

Use environment variables provided by your deployment platform for production secrets.

---

## 📌 Project Status

Production Ready

The current version is deployed and publicly accessible.

Live application:

https://bvse-whimsical-cinema.vercel.app

---

## 👤 Author

Doğan Utku Özyiğit

Built as a personal cinema archive and an exploration of frontend development, interaction design, visual storytelling, and AI-assisted development workflows.




