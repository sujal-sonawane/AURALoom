# How to Explain This Project (Technical Review Walkthrough)

Key architecture and business rules in **AURALoom** for the technical review call:

1. **Axios Catalogue Loading (`src/services/songService.js`)**: `getSongs()` calls `axios.get('/songs.json')` inside `MusicProvider`, normalizing track metadata and `coverArt` paths while exposing loading, error, and retry states.
2. **Local Cover Artwork & 2×2 Playlist Collages (`src/components/TrackArtwork.jsx`)**: Each track uses its local `public/artwork/` asset via `<img>` with a minimal sleeve fallback on image error. `PlaylistCollage` reads the playlist's first four resolved tracks to assemble a live 2×2 collage that updates immediately when songs are added, removed, or reordered.
3. **Normalized `localStorage` Persistence (`auraloom:playlists:v1`)**: Playlists store `{ id, name, songIds, createdAt, updatedAt }`. Track titles, artwork, and runtime totals derive from `songsById` via `getPlaylistStats(playlist, songsById)`, preventing stale duplicated track metadata. `useLocalStorage` wraps JSON parsing in `try/catch` and recovers to `[]` if stored JSON is malformed.
4. **Validation & Duplicate Prevention (`src/utils/playlistUtils.js`)**:
   - `validatePlaylistName` trims whitespace, requires a non-empty name (<= 50 chars), and checks case-insensitive uniqueness while allowing a playlist to keep its own name on rename.
   - `addSongToPlaylist` validates membership before dispatching a pure, immutable `setPlaylists` update; `AddToPlaylistModal` disables already-added rows (`Added`).
5. **Duration Formatting (`src/utils/formatDuration.js`)**: `formatSongDuration` outputs `mm:ss`, and `formatPlaylistDuration` / `formatPlaylistSummary` format totals such as `8 songs · 32 min` or `1 hr 12 min`.
6. **Context-Aware Preview Player (`src/context/MusicContext.jsx`)**: `playerState` stores `{ songId, isPlaying, elapsed, queueSource }` atomically. Selecting the currently playing song from a *different* queue source (e.g., Playlist vs. Catalogue) switches `queueSource` cleanly without pausing; clicking the same song again in the *same* context toggles play/pause. `PlayerBar` is clearly marked `Preview mode` because there are no real audio URLs.
7. **Responsive Layout**: Desktop (`1440 px`) displays the editorial `Sidebar`; tablet (`768 px`) collapses `Sidebar` to an `80 px` icon rail; mobile (`375 px`) uses `TopBar` + a unified bottom dock stacking `PlayerBar` above `MobileNav` with `pb-40` content clearance.
