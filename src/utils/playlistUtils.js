const MAX_PLAYLIST_NAME_LENGTH = 50

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `pl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

/**
 * Validate a playlist name: required, length-bounded, and case-insensitively unique.
 * Returns an error message string, or an empty string if valid.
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
 * Build a new playlist entity.
 */
export function createPlaylist(name, initialSongIds = []) {
  return {
    id: generateId(),
    name: name.trim(),
    songIds: Array.from(new Set(initialSongIds)),
    createdAt: Date.now(),
  }
}

/**
 * Add a song ID to a playlist without allowing duplicates.
 */
export function addSongToPlaylist(playlist, songId) {
  if (!playlist || !songId || playlist.songIds.includes(songId)) {
    return playlist
  }

  return {
    ...playlist,
    songIds: [...playlist.songIds, songId],
  }
}

/**
 * Remove a song ID from a playlist.
 */
export function removeSongFromPlaylist(playlist, songId) {
  if (!playlist || !songId) {
    return playlist
  }

  return {
    ...playlist,
    songIds: playlist.songIds.filter((id) => id !== songId),
  }
}

/**
 * Move a song inside a playlist from one index to another.
 */
export function reorderPlaylistSongs(playlist, fromIndex, toIndex) {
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

  const updated = [...playlist.songIds]
  const [moved] = updated.splice(fromIndex, 1)
  updated.splice(toIndex, 0, moved)

  return {
    ...playlist,
    songIds: updated,
  }
}

/**
 * Resolve a playlist's ordered song objects, count, and total duration in seconds.
 */
export function getPlaylistDetails(playlist, songsById) {
  if (!playlist) {
    return { songs: [], songCount: 0, totalSeconds: 0 }
  }

  const songs = playlist.songIds.map((id) => songsById[id]).filter(Boolean)
  const totalSeconds = songs.reduce((sum, song) => sum + (song.duration || 0), 0)

  return {
    songs,
    songCount: songs.length,
    totalSeconds,
  }
}

/**
 * Extract unique sorted genres prefixed with "All".
 */
export function extractGenres(songs) {
  const unique = Array.from(new Set(songs.map((song) => song.genre).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  )
  return ['All', ...unique]
}

/**
 * Filter songs by search query (title, artist, genre) and selected genre.
 */
export function filterSongs(songs, searchQuery, selectedGenre) {
  const query = String(searchQuery ?? '').trim().toLowerCase()

  return songs.filter((song) => {
    const matchesGenre = !selectedGenre || selectedGenre === 'All' || song.genre === selectedGenre
    if (!matchesGenre) return false

    if (!query) return true

    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.genre.toLowerCase().includes(query)
    )
  })
}
