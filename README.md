# AURALoom — Music Playlist Manager

> **Independent sound. Carefully selected.**

AURALoom is an editorial music catalogue and playlist manager built with **React**, **Tailwind CSS**, **Axios**, and **`localStorage`**. Browse releases with distinct label artwork, search and filter the catalogue, curate playlists with 2×2 cover collages, reorder tracks, and preview tracks using a simulated player.

## Features

- **Listen (`ListenView`)**: Asymmetric editorial feature release, curated *AURALoom selects* showcase, and horizontal genre index.
- **Catalogue (`LibraryView`)**: Loads 14 tracks from `public/songs.json` via Axios, rendered as a clean hairline-separated track list with combined search (title, artist, genre), dynamic genre tabs (`All genres` + catalogue genres), loading skeleton, error retry, and no-results reset state.
- **Your Playlists & Detail (`PlaylistsView`, `PlaylistDetailView`)**: Create, rename, and delete playlists (with confirmation modal), displaying live 2×2 cover collages built from the first four tracks in each playlist alongside track count and runtime summaries (`8 songs · 32 min`, `1 hr 12 min`).
- **Add, Remove & Reorder**: Add tracks via `AddToPlaylistModal` with duplicate blocking, remove tracks without affecting the global catalogue, and reorder with accessible **Move up** / **Move down** buttons.
- **Simulated Player (`PlayerBar`)**: Three-zone persistent bottom dock (`track identity` · `transport + progress` · `queue source + Preview mode` disclosure). Playback is simulated with a 1-second timer against each track's `duration` in seconds; there is no real audio streaming.
- **Resilience & Responsive Layout**: Handles malformed `localStorage` JSON safely and adapts across mobile (`375 px`), tablet (`768 px` collapsed rail), and desktop (`1440 px` full sidebar) without horizontal scrolling.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with design tokens in `src/index.css`
- **Axios** (`src/services/songService.js` fetching `/songs.json`)
- **localStorage** (`auraloom:playlists:v1`)
- **Lucide React**
- **Vitest** + **React Testing Library**

## Local Artwork Assets (`public/artwork/`)

Each track in `public/songs.json` references a unified `640×640` WebP single cover (`55–90 KB` each, `~1.06 MB` total across all 14 tracks) under `public/artwork/`:
- Styled as one cohesive AURALoom record-label sleeve family (`AL—01` through `AL—14`) with unified warm 35mm film grading, subtle inset frame, and understated catalog typography.
- Playlist covers dynamically render a 2×2 collage from the first four tracks' `coverArt` images (with per-cell fallback handling if an image fails to load).

## How to Run Locally

```bash
# 1. Install dependencies (use npm ci on a clean checkout)
npm install

# 2. Start development server
npm run dev

# 3. Run unit & integration tests
npm test

# 4. Run linter
npm run lint

# 5. Build for production
npm run build
```

## Architecture & State Notes

- **Axios Loader (`src/services/songService.js`)**: `getSongs()` fetches `/songs.json` via Axios and normalizes `id`, `title`, `artist`, `genre`, `duration`, and optional `coverArt`.
- **Normalized Persistence (`src/hooks/useLocalStorage.js`, `src/context/MusicContext.jsx`)**: Persists `{ id, name, songIds, createdAt, updatedAt }` under `auraloom:playlists:v1` with `try/catch` and schema sanitization. All track details and runtime totals derive from `songsById`.
- **Context-Aware Queue Playback**: Switching a playing track from a playlist queue to the catalogue queue updates `queueSource` cleanly without accidentally pausing playback; clicking the same track again in the same queue context toggles pause.
- **Pure State Updates**: `addSongToPlaylist` and all helpers in `src/utils/playlistUtils.js` perform pure, immutable operations without mutating variables inside React state updaters.

## Assumptions and trade-offs

- **Mock Catalogue (`public/songs.json`)**: The 14-track catalogue is static mock data fetched via Axios from `public/songs.json` to satisfy the client-only assignment scope.
- **Simulated Playback (`Preview mode`)**: No audio files, streaming URLs, or backend media services are included. `PlayerBar` uses a 1-second JavaScript interval timer to simulate track progress and queue advancement.
- **Browser-Local Persistence**: Playlists are saved solely in browser `localStorage` (`auraloom:playlists:v1`) and do not sync across devices, browsers, or user accounts.
- **Button-Based Reordering**: Accessible **Move up** and **Move down** controls (with disabled boundary states) were chosen over drag-and-drop so reordering works consistently across keyboard, desktop, and mobile touch devices.

## What I Would Improve Next

- **Real Audio Integration**: Connect `PlayerBar` to HTML5 `<audio>` preview URLs with interactive scrubbing and volume controls.
- **Drag-and-Drop Reordering**: Add optional pointer drag-and-drop alongside the existing Move up / Move down controls.
- **Undo Notifications**: Show a brief toast with an Undo action after song removal or playlist deletion.
- **Backend API Sync**: Replace `localStorage` with authenticated server persistence and shareable playlist links.

## Repository & Deployment

- **GitHub Repository**: Local Git history only (`origin` remote not configured yet).
- **Live Deployment**: Not deployed yet. Push to GitHub and deploy `dist/` on Vercel or Netlify (`npm run build`, output directory `dist`).

See [CODE_WALKTHROUGH.md](./CODE_WALKTHROUGH.md) for technical review-call notes.
