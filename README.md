# Kadence — Music & Playlist Studio

A Spotify-inspired Music Playlist Manager web application built with **React**, **Tailwind CSS**, **Axios**, and **`localStorage`** persistence, featuring custom brand styling, dynamic cover artwork, and playlist mosaics.

## Features

- **Song Library**: Fetches 15 curated tracks from `public/songs.json` via Axios, displaying title, artist, genre badge, and `mm:ss` duration with live search (title, artist, genre) and genre chip filtering.
- **Playlist CRUD & Validation**: Create, rename, and delete playlists (with confirmation modal). Enforces required, length-bounded, and case-insensitively unique playlist names.
- **Add & Remove Songs (No Duplicates)**: Quick-add songs directly to the active playlist or choose any playlist via the `Add to Playlist` picker modal. Duplicate additions are blocked both in the UI and state layer.
- **Track Reordering**: Reorder songs inside any playlist using accessible Move Up / Move Down buttons or desktop drag-and-drop.
- **Playlist Details**: Live song count and rounded total duration summary (e.g., `"8 songs · 32 min"`).
- **Now Playing Bar**: Persistent bottom player with Play/Pause, Next, Previous, live queue context (`Song Library` or active playlist), and simulated second-by-second playback progress with automatic track advancement.
- **UI States & Persistence**: Loading skeleton, fetch error retry state, empty playlist state, no-results filter state, and automatic `localStorage` persistence across page reloads.
- **Responsive Design**: Tailored layouts for mobile (`375px`), tablet (`768px`), and desktop (`1440px`) without horizontal overflow.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Axios** (`public/songs.json`)
- **Lucide React** (icons)
- **Vitest** + **React Testing Library** (unit & integration tests)

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Run unit & integration tests
npm test

# 4. Run linter
npm run lint

# 5. Create production build
npm run build
```

## Project Structure

```text
public/
  songs.json                 # Mock catalog (15 songs across 5 genres)
src/
  components/
    ui/
      Button.jsx             # Reusable button variants and sizes
      Input.jsx              # Labeled input with icon, clear, and error display
      Modal.jsx              # Accessible dialog with Escape & backdrop close
      EmptyState.jsx         # Shared empty, no-results, and error placeholder
    modals/
      PlaylistFormModal.jsx  # Create / rename playlist modal with validation
      DeletePlaylistModal.jsx# Delete confirmation modal
      AddToPlaylistModal.jsx # Pick any playlist or quick-create with a song
    PlaylistCard.jsx         # Spotify-style playlist row with cover mosaic & actions
    PlaylistPanel.jsx        # Responsive playlists sidebar / mobile strip
    PlaylistDetail.jsx       # Gradient hero banner, cover mosaic, and tracklist table
    SongRow.jsx              # Shared borderless track row used in Library & PlaylistDetail
    SongLibrary.jsx          # Search, genre chips, loading/error/no-results, catalog
    TrackArtwork.jsx         # Deterministic track art & 2x2 playlist mosaic covers
    PlayerBar.jsx            # Persistent bottom 3-zone Now Playing bar
  constants/
    genres.js                # Genre tonal badge styles
  hooks/
    useSongs.js              # Axios catalog fetching, loading/error/retry
    usePlaylists.js          # Playlist state & localStorage synchronization
    usePlayer.js             # Simulated playback & queue navigation
  services/
    songsApi.js              # Axios API helper for /songs.json
  utils/
    artwork.js               # Deterministic track cover palettes & hero gradients
    formatters.js            # mm:ss and "X songs · Y min" formatters
    playlistUtils.js         # Validation, filtering, stats, and pure list helpers
    storage.js               # Safe localStorage read/write helpers
```

## Assumptions Made

1. **No Real Audio Playback**: As specified, the Now Playing bar simulates playback using a 1-second timer based on each track's `duration` in seconds, advancing automatically to the next track in the active queue when complete.
2. **Starter Playlist on First Visit**: On a completely clean browser (`localStorage` key missing), a single starter playlist (`"Late Night Focus"`) is seeded so the playlist workspace is immediately inspectable. Deleting all playlists saves `[]` to `localStorage`, so empty state persists across refreshes.
3. **Case-Insensitive Unique Playlist Names**: Names are trimmed and checked case-insensitively (e.g., `"Chill"` and `"chill"` are treated as duplicates) to prevent confusing near-duplicate playlists.
4. **Total Duration Rounding**: Playlist totals format as `"0 songs · 0 min"`, `"< 1 min"` when under 60 seconds, and rounded whole minutes (`"8 songs · 32 min"`) otherwise.

## What I Would Improve Next

- **Real Audio Preview & Scrubbing**: Connect the `PlayerBar` to HTML5 `<audio>` streams with an interactive seek slider and volume control.
- **Undo / Toast Feedback**: Add non-intrusive toast notifications with an Undo action when removing a song or deleting a playlist.
- **Keyboard Shortcuts**: Support `Space` for Play/Pause and arrow keys for track switching when focus is outside inputs.
- **Touch Drag-and-Drop / Pointer Reordering**: Add touch-friendly pointer drag reordering alongside the existing Move Up / Move Down buttons on mobile screens.
- **Backend Sync & Sharing**: Replace `localStorage` with a REST/GraphQL backend API and shareable playlist links.
