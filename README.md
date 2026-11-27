# AURALoom — Music Playlist Manager

> **Find your next frequency.**

AURALoom is a responsive Music Playlist Manager built as an independent studio-style web application using **React**, **Tailwind CSS**, **Axios**, and **`localStorage`**. Browse a curated 14-track catalogue, filter by genre or search query, weave tracks into personal playlists, reorder songs, and preview tracks with a simulated Now Playing bar.

## Features

- **Listen / Overview (`ListenView`)**: Editorial hero (*"Your sound, woven your way."*), curated genre mood cards with original CSS gradient & SVG loom-thread artwork, and a **Freshly woven** preview of recent tracks.
- **Song Library (`LibraryView`)**: Loads 14 tracks from `public/songs.json` via Axios, displaying title, artist, genre badge, and `mm:ss` duration with combined case-insensitive search (title, artist, genre) and dynamic genre chip filtering (`All genres` + loaded genres).
- **Your Playlists & Playlist Detail (`PlaylistsView`, `PlaylistDetailView`)**: Create, rename, and delete playlists (with confirmation modal). Enforces trimmed, required, and case-insensitively unique playlist names.
- **Add, Remove & Reorder Tracks**: Add songs via the playlist chooser modal (`AddToPlaylistModal`) with duplicate-addition blocking, remove tracks from a playlist without affecting the global library, and reorder tracks with accessible **Move up** / **Move down** buttons (disabling boundary actions).
- **Live Playlist Statistics**: Automatically calculates song count and readable total duration (`0 songs · 0 min`, `8 songs · 32 min`, `1 hr 12 min`).
- **Simulated Now Playing (`PlayerBar`)**: Persistent bottom demo player with Play/Pause, Next, Previous, queue awareness (active library filter results or ordered playlist tracks), and 1-second progress simulation.
- **UI & Resilience States**: Loading skeleton, Axios fetch error + Retry, empty playlists state, empty playlist detail state, no-results filter reset state, and safe recovery from malformed `localStorage` JSON.
- **Responsive Design**: Tailored layouts for mobile (`375 px`), tablet (`768 px` collapsed rail), and desktop (`1440 px` full sidebar) with zero horizontal scroll.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Axios** (`src/services/songService.js` fetching `/songs.json`)
- **localStorage** (`auraloom:playlists:v1`)
- **Lucide React** (UI icons)
- **Vitest** + **React Testing Library** (unit & integration tests)

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run unit and integration tests
npm test

# 4. Run linter
npm run lint

# 5. Build for production
npm run build

# 6. Preview the production build locally
npm run preview
```

## Architecture Notes

- **Axios Data Loading (`src/services/songService.js`)**: `getSongs()` calls `axios.get('/songs.json')` on app mount inside `MusicProvider`, normalizes valid song records, and exposes loading/error/retry states.
- **Normalized Playlist Storage (`localStorage`)**: Playlists are persisted under `auraloom:playlists:v1` as `{ id, name, songIds, createdAt, updatedAt }` via `useLocalStorage` wrapped in `try/catch`. Only `songIds` are stored so song metadata and playlist duration totals always derive from the loaded catalogue without data duplication.
- **Shared State (`src/context/MusicContext.jsx` & `src/hooks/useMusic.js`)**: Keeps catalogue fetching, playlist persistence, filter state, modals, and simulated playback separated while remaining straightforward to explain.
- **Reusable Components (`src/components/`)**:
  - `Button`, `Input`, `Modal`, `EmptyState`, `GenreFilter`
  - `SongRow` (shared across Listen, Library, and Playlist Detail)
  - `PlaylistCard` (used in Playlists grid)
  - `PlayerBar` (persistent simulated player docked above `MobileNav` on mobile)
  - `TrackArtwork` (original CSS gradients + SVG waveform/loom motifs)
  - `Sidebar`, `TopBar`, `MobileNav`, `PlaylistFormModal`, `ConfirmDeleteModal`, `AddToPlaylistModal`

## Simulated Player Behavior & Assumptions

1. **No Real Audio Streaming**: Playback is simulated with a 1-second interval timer against each song's `duration` in seconds and clearly labeled `Demo player` in `PlayerBar`. No `<audio>` element, backend, or authentication is used.
2. **Queue Resolution**: Clicking Play in `ListenView` or `LibraryView` queues the currently visible track list; clicking Play or `Play all` inside a playlist queues that playlist's ordered `songIds`. Reordering or removing songs updates the live queue order immediately.
3. **Empty Initial State**: On a fresh browser session, `auraloom:playlists:v1` initializes to `[]` so the user immediately sees the empty-state guidance and can weave their first playlist.
4. **Case-Insensitive Uniqueness**: Playlist names are trimmed and validated case-insensitively (`Late Night` and `late night` are treated as duplicates; renaming a playlist to its own current name is allowed).

## What Could Be Improved Next

- **Real Audio Integration**: Connect `PlayerBar` to HTML5 `<audio>` preview URLs with an interactive seek slider and volume control.
- **Drag-and-Drop Reordering**: Add pointer/keyboard drag-and-drop alongside the existing Move up / Move down controls.
- **Undo Notifications**: Show a brief toast with an Undo action after removing a track or deleting a playlist.
- **Keyboard Shortcuts**: Bind `Space` for Play/Pause and arrow keys for Next/Previous when focus is outside text inputs.

## Repository & Deployment Status

- **GitHub Repository**: Not pushed to a remote yet (`git remote` not configured in this local workspace).
- **Live Deployment**: Not deployed yet. See manual deployment steps below.

### Manual Deployment (Vercel / Netlify)

1. Push the repository to GitHub (`git remote add origin <your-github-repo-url> && git push -u origin main`).
2. Import the repository into **Vercel** or **Netlify**:
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
3. Verify the deployed live URL loads `/songs.json` and persists playlists across refreshes.

See [CODE_WALKTHROUGH.md](./CODE_WALKTHROUGH.md) for a concise technical review-call explanation guide.
