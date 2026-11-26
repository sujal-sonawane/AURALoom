export const PLAYLISTS_STORAGE_KEY = 'pulsedeck.playlists.v1'
export const ACTIVE_PLAYLIST_STORAGE_KEY = 'pulsedeck.activePlaylistId.v1'

const STARTER_PLAYLISTS = [
  {
    id: 'starter-late-night-focus',
    name: 'Late Night Focus',
    songIds: ['song-01', 'song-07', 'song-13'],
    createdAt: 1700000000000,
  },
]

function isValidPlaylistRecord(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    Array.isArray(item.songIds)
  )
}

/**
 * Load playlists from localStorage. Seeds a starter playlist only on first-ever visit.
 */
export function loadPlaylists() {
  try {
    const raw = window.localStorage.getItem(PLAYLISTS_STORAGE_KEY)
    if (raw === null) {
      window.localStorage.setItem(PLAYLISTS_STORAGE_KEY, JSON.stringify(STARTER_PLAYLISTS))
      return STARTER_PLAYLISTS
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter(isValidPlaylistRecord).map((playlist) => ({
      ...playlist,
      songIds: Array.from(new Set(playlist.songIds.filter((id) => typeof id === 'string'))),
    }))
  } catch {
    return []
  }
}

/**
 * Persist playlists array to localStorage.
 */
export function savePlaylists(playlists) {
  try {
    window.localStorage.setItem(PLAYLISTS_STORAGE_KEY, JSON.stringify(playlists))
  } catch {
    // Ignore storage quota or private-mode restrictions safely
  }
}

/**
 * Load last selected playlist ID, falling back to the first available playlist.
 */
export function loadActivePlaylistId(playlists) {
  try {
    const savedId = window.localStorage.getItem(ACTIVE_PLAYLIST_STORAGE_KEY)
    if (savedId && playlists.some((playlist) => playlist.id === savedId)) {
      return savedId
    }
  } catch {
    // Ignore read errors
  }

  return playlists[0]?.id ?? null
}

/**
 * Persist active playlist ID to localStorage.
 */
export function saveActivePlaylistId(playlistId) {
  try {
    if (playlistId) {
      window.localStorage.setItem(ACTIVE_PLAYLIST_STORAGE_KEY, playlistId)
    } else {
      window.localStorage.removeItem(ACTIVE_PLAYLIST_STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors
  }
}
