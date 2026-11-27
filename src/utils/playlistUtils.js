export const PLAYLISTS_STORAGE_KEY = 'auraloom:playlists:v1'

export const MAX_PLAYLIST_NAME_LENGTH = 50

export function generatePlaylistId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `pl_${crypto.randomUUID()}`
  }
  return `pl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

/**
 * Validate a playlist name: required after trimming, bounded, and case-insensitively unique.
 */
export function validatePlaylistName(rawName, existingPlaylists, excludePlaylistId = null) {
  const trimmed = String(rawName ?? '').trim()

  if (!trimmed) {
    return 'Playlist name is required.'
  }

  if (trimmed.length > MAX_PLAYLIST_NAME_LENGTH) {
    return `Playlist name must be ${MAX_PLAYLIST_NAME_LENGTH} characters or fewer.`
  }

  const normalized = trimmed.toLowerCase()
  const duplicate = existingPlaylists.some(
    (playlist) =>
      playlist.id !== excludePlaylistId && playlist.name.trim().toLowerCase() === normalized,
  )

  if (duplicate) {
    return 'A playlist with this name already exists.'
  }

  return ''
}

/**
 * Check whether a song ID is already inside a playlist.
 */
export function hasSongInPlaylist(playlist, songId) {
  return Boolean(playlist && songId && playlist.songIds.includes(songId))
}

/**
 * Create an immutable playlist record with ISO-8601 timestamps.
 */
export function createPlaylistRecord(name, initialSongIds = []) {
  const now = new Date().toISOString()
  return {
    id: generatePlaylistId(),
    name: name.trim(),
    songIds: Array.from(new Set(initialSongIds.filter((id) => typeof id === 'string'))),
    createdAt: now,
    updatedAt: now,
  }
}

/**
 * Rename a playlist immutably while keeping its songs intact.
 */
export function renamePlaylistRecord(playlist, nextName) {
  return {
    ...playlist,
    name: nextName.trim(),
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Add a song ID to a playlist without duplicates.
 */
export function addSongToPlaylistRecord(playlist, songId) {
  if (!playlist || !songId || playlist.songIds.includes(songId)) {
    return playlist
  }

  return {
    ...playlist,
    songIds: [...playlist.songIds, songId],
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Remove a song ID from a playlist immutably.
 */
export function removeSongFromPlaylistRecord(playlist, songId) {
  if (!playlist || !songId) {
    return playlist
  }

  return {
    ...playlist,
    songIds: playlist.songIds.filter((id) => id !== songId),
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Reorder a song within a playlist immutably and refresh updatedAt.
 */
export function reorderPlaylistSongsRecord(playlist, fromIndex, toIndex) {
  if (!playlist) return playlist

  const total = playlist.songIds.length
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= total ||
    toIndex >= total
  ) {
    return playlist
  }

  const nextSongIds = [...playlist.songIds]
  const [moved] = nextSongIds.splice(fromIndex, 1)
  nextSongIds.splice(toIndex, 0, moved)

  return {
    ...playlist,
    songIds: nextSongIds,
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Resolve playlist tracks, song count, and total duration from the loaded catalogue.
 */
export function getPlaylistStats(playlist, songsOrMap) {
  if (!playlist) {
    return { songs: [], songCount: 0, totalSeconds: 0 }
  }

  const songsById = Array.isArray(songsOrMap)
    ? songsOrMap.reduce((acc, song) => {
        acc[song.id] = song
        return acc
      }, {})
    : songsOrMap || {}

  const resolvedSongs = playlist.songIds.map((id) => songsById[id]).filter(Boolean)
  const totalSeconds = resolvedSongs.reduce((sum, song) => sum + (song.duration || 0), 0)

  return {
    songs: resolvedSongs,
    songCount: resolvedSongs.length,
    totalSeconds,
  }
}

/**
 * Extract unique sorted genres prefixed with "All genres".
 */
export function extractGenres(songs) {
  const unique = Array.from(new Set(songs.map((song) => song.genre).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  )
  return ['All genres', ...unique]
}

/**
 * Filter songs by search term (title, artist, genre) and selected genre.
 */
export function filterSongs(songs, searchQuery, selectedGenre) {
  const query = String(searchQuery ?? '').trim().toLowerCase()

  return songs.filter((song) => {
    const matchesGenre =
      !selectedGenre || selectedGenre === 'All genres' || song.genre === selectedGenre
    if (!matchesGenre) return false

    if (!query) return true

    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.genre.toLowerCase().includes(query)
    )
  })
}
