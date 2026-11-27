# How to Explain This Project (Technical Review Walkthrough)

This guide summarizes the key design choices and business rules in **AURALoom** for the technical review call.

## 1. Why load `public/songs.json` through Axios?
- Separating catalogue fetching into `src/services/songService.js` (`axios.get('/songs.json')`) keeps HTTP transport and payload validation outside UI components.
- Placing `songs.json` in `public/` lets Vite serve it as a static asset at `/songs.json` in both development and production builds, while still exercising real async loading, error handling, and retry flows.

## 2. Why do playlists store `songIds` instead of full song objects?
- Each playlist persists `{ id, name, songIds, createdAt, updatedAt }` in `localStorage` (`auraloom:playlists:v1`).
- Storing only `songIds` prevents stale or duplicated track metadata inside `localStorage`. Song titles, artists, genres, and durations are always derived on render from `songsById` via `getPlaylistStats(playlist, songsById)`.

## 3. How do playlist uniqueness and duplicate-song checks work?
- **Playlist name validation (`validatePlaylistName`)**: Trims leading/trailing whitespace, rejects empty names, enforces a 50-character limit, and checks `playlist.name.trim().toLowerCase()` against all existing playlists except `excludePlaylistId` (so renaming a playlist to its own name or casing still works).
- **Duplicate song prevention (`hasSongInPlaylist` & `addSongToPlaylistRecord`)**: Both the `AddToPlaylistModal` UI (disabling the row and showing `"Added"`) and the state updater (`playlist.songIds.includes(songId)`) block adding the same song twice to the same playlist, while still allowing the same track across different playlists.

## 4. How is total duration calculated and formatted?
- `getPlaylistStats(playlist, songsOrMap)` maps `playlist.songIds` to catalogue song objects and sums `song.duration` (in seconds).
- `formatSongDuration(seconds)` renders `mm:ss` (e.g., `03:34`).
- `formatPlaylistDuration(totalSeconds)` formats rounded minutes (`32 min`), `< 1 min` for short totals, and hour rollups (`1 hr 12 min`) for longer playlists.

## 5. How is the simulated player queue chosen?
- `MusicContext` separates playback state (`playback: { songId, isPlaying, elapsed }`) from `localStorage` persistence.
- Playing from `ListenView` or `LibraryView` sets `queueSource` to the currently visible track list (`type: 'library'`).
- Playing from `PlaylistDetailView` sets `queueSource` to `{ type: 'playlist', playlistId }`. Because `effectiveQueue` resolves `playlist.songIds` dynamically, reordering or removing songs in that playlist updates Next/Previous traversal automatically.

## 6. How is `localStorage` safely read and written?
- `useLocalStorage` wraps `window.localStorage.getItem`, `JSON.parse`, and `setItem` in `try/catch`.
- `sanitizeStoredPlaylists` verifies the parsed value is an array of valid playlist objects and deduplicates `songIds`, so malformed JSON or private-browsing storage restrictions never crash the app.

## 7. How does responsive layout adapt across 375 px, 768 px, and 1440 px?
- **Desktop (`1440 px`, `lg:`)**: Full left `Sidebar` with navigation and quick playlist list + constrained main canvas (`max-w-5xl`) + persistent bottom `PlayerBar`.
- **Tablet (`768 px`, `md:`)**: `Sidebar` collapses into a compact `80 px` icon-and-label rail (`md:w-20`), giving `LibraryView` and `PlaylistDetailView` generous width.
- **Mobile (`375 px`, `< 768 px`)**: Compact `TopBar` + stacked controls + a unified fixed bottom dock stacking `PlayerBar` directly above `MobileNav` so neither overlaps content (`pb-40` on `<main>`), with `min-w-0` and `truncate` preventing horizontal overflow.
