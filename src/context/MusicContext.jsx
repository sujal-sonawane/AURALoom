import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { MusicContext } from '../hooks/useMusic'
import { getSongs } from '../services/songService'
import {
  PLAYLISTS_STORAGE_KEY,
  addSongToPlaylistRecord,
  createPlaylistRecord,
  extractGenres,
  filterSongs,
  removeSongFromPlaylistRecord,
  renamePlaylistRecord,
  reorderPlaylistSongsRecord,
  validatePlaylistName,
} from '../utils/playlistUtils'

function sanitizeStoredPlaylists(parsed) {
  if (!Array.isArray(parsed)) {
    return []
  }

  return parsed
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Array.isArray(item.songIds),
    )
    .map((playlist) => ({
      ...playlist,
      name: playlist.name.trim() || 'Untitled Mix',
      songIds: Array.from(new Set(playlist.songIds.filter((id) => typeof id === 'string'))),
      createdAt: playlist.createdAt || new Date().toISOString(),
      updatedAt: playlist.updatedAt || new Date().toISOString(),
    }))
}

/**
 * Shared state provider for song catalogue, playlists, navigation, modals, and preview player.
 */
export function MusicProvider({ children }) {
  // Catalogue loading via Axios
  const [songs, setSongs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true

    getSongs()
      .then((data) => {
        if (!active) return
        setSongs(data)
        setLoadError('')
      })
      .catch((err) => {
        if (!active) return
        setLoadError(err?.message || 'Could not load tracks from /songs.json.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const retryLoadSongs = useCallback(async () => {
    setIsLoading(true)
    setLoadError('')
    try {
      const data = await getSongs()
      setSongs(data)
    } catch (err) {
      setLoadError(err?.message || 'Could not load tracks from /songs.json.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const songsById = useMemo(() => {
    const map = {}
    for (const song of songs) {
      map[song.id] = song
    }
    return map
  }, [songs])

  // Persisted playlists (localStorage)
  const [playlists, setPlaylists] = useLocalStorage(
    PLAYLISTS_STORAGE_KEY,
    [],
    sanitizeStoredPlaylists,
  )

  // Library filters
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All genres')

  const genres = useMemo(() => extractGenres(songs), [songs])
  const filteredSongs = useMemo(
    () => filterSongs(songs, searchQuery, selectedGenre),
    [songs, searchQuery, selectedGenre],
  )

  const resetFilters = useCallback(() => {
    setSearchQuery('')
    setSelectedGenre('All genres')
  }, [])

  // Client-side navigation
  const [activeView, setActiveView] = useState('listen')
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null)

  const resolvedPlaylistId = useMemo(() => {
    if (selectedPlaylistId && playlists.some((item) => item.id === selectedPlaylistId)) {
      return selectedPlaylistId
    }
    return playlists[0]?.id ?? null
  }, [playlists, selectedPlaylistId])

  const selectedPlaylist = useMemo(
    () => playlists.find((item) => item.id === resolvedPlaylistId) || null,
    [playlists, resolvedPlaylistId],
  )

  const navigateTo = useCallback((view, options = {}) => {
    setActiveView(view)
    if (options.genre) {
      setSelectedGenre(options.genre)
    }
  }, [])

  const openPlaylist = useCallback((playlistId) => {
    setSelectedPlaylistId(playlistId)
    setActiveView('playlist-detail')
  }, [])

  // Playlist CRUD
  const createPlaylist = useCallback(
    (name, initialSongIds = []) => {
      const error = validatePlaylistName(name, playlists)
      if (error) {
        return { ok: false, error }
      }

      const created = createPlaylistRecord(name, initialSongIds)
      setPlaylists((prev) => [...prev, created])
      setSelectedPlaylistId(created.id)
      return { ok: true, playlist: created }
    },
    [playlists, setPlaylists],
  )

  const renamePlaylist = useCallback(
    (playlistId, nextName) => {
      const error = validatePlaylistName(nextName, playlists, playlistId)
      if (error) {
        return { ok: false, error }
      }

      setPlaylists((prev) =>
        prev.map((playlist) =>
          playlist.id === playlistId ? renamePlaylistRecord(playlist, nextName) : playlist,
        ),
      )
      return { ok: true }
    },
    [playlists, setPlaylists],
  )

  const deletePlaylist = useCallback(
    (playlistId) => {
      setPlaylists((prev) => prev.filter((playlist) => playlist.id !== playlistId))
      if (activeView === 'playlist-detail' && resolvedPlaylistId === playlistId) {
        setActiveView('playlists')
      }
    },
    [activeView, resolvedPlaylistId, setPlaylists],
  )

  const addSongToPlaylist = useCallback(
    (playlistId, songId) => {
      const target = playlists.find((playlist) => playlist.id === playlistId)
      if (!target || target.songIds.includes(songId)) {
        return false
      }

      setPlaylists((prev) =>
        prev.map((playlist) =>
          playlist.id === playlistId ? addSongToPlaylistRecord(playlist, songId) : playlist,
        ),
      )
      return true
    },
    [playlists, setPlaylists],
  )

  const removeSongFromPlaylist = useCallback(
    (playlistId, songId) => {
      setPlaylists((prev) =>
        prev.map((playlist) =>
          playlist.id === playlistId ? removeSongFromPlaylistRecord(playlist, songId) : playlist,
        ),
      )
    },
    [setPlaylists],
  )

  const moveSongUp = useCallback(
    (playlistId, index) => {
      if (index <= 0) return
      setPlaylists((prev) =>
        prev.map((playlist) =>
          playlist.id === playlistId
            ? reorderPlaylistSongsRecord(playlist, index, index - 1)
            : playlist,
        ),
      )
    },
    [setPlaylists],
  )

  const moveSongDown = useCallback(
    (playlistId, index) => {
      setPlaylists((prev) =>
        prev.map((playlist) =>
          playlist.id === playlistId
            ? reorderPlaylistSongsRecord(playlist, index, index + 1)
            : playlist,
        ),
      )
    },
    [setPlaylists],
  )

  // Simulated preview player state (kept separate from playlist persistence)
  const [playerState, setPlayerState] = useState({
    songId: null,
    isPlaying: false,
    elapsed: 0,
    queueSource: {
      type: 'library',
      songIds: [],
      label: 'Catalogue',
    },
  })

  const fallbackQueueIds = useMemo(() => songs.map((song) => song.id), [songs])

  const effectiveQueue = useMemo(() => {
    const { queueSource } = playerState

    if (queueSource.type === 'playlist') {
      const targetPlaylist = playlists.find((item) => item.id === queueSource.playlistId)
      if (targetPlaylist && targetPlaylist.songIds.length > 0) {
        return {
          songIds: targetPlaylist.songIds.filter((id) => Boolean(songsById[id])),
          label: targetPlaylist.name,
        }
      }
    }

    const validCustomIds = (queueSource.songIds || []).filter((id) => Boolean(songsById[id]))
    if (validCustomIds.length > 0) {
      return {
        songIds: validCustomIds,
        label: queueSource.label || 'Catalogue',
      }
    }

    return {
      songIds: fallbackQueueIds,
      label: 'Catalogue',
    }
  }, [playerState, playlists, songsById, fallbackQueueIds])

  const currentSong = playerState.songId ? songsById[playerState.songId] || null : null

  const playSongFromLibrary = useCallback(
    (songId, resultSongIds = null, label = 'Catalogue') => {
      const queueIds =
        Array.isArray(resultSongIds) && resultSongIds.length > 0
          ? resultSongIds
          : fallbackQueueIds

      setPlayerState((prev) => {
        const isSameContext =
          prev.queueSource.type === 'library' && prev.queueSource.label === label

        if (prev.songId === songId && isSameContext) {
          return { ...prev, isPlaying: !prev.isPlaying }
        }

        return {
          songId,
          isPlaying: true,
          elapsed: prev.songId === songId ? prev.elapsed : 0,
          queueSource: {
            type: 'library',
            songIds: queueIds,
            label,
          },
        }
      })
    },
    [fallbackQueueIds],
  )

  const playSongFromPlaylist = useCallback((songId, playlistId) => {
    setPlayerState((prev) => {
      const isSameContext =
        prev.queueSource.type === 'playlist' && prev.queueSource.playlistId === playlistId

      if (prev.songId === songId && isSameContext) {
        return { ...prev, isPlaying: !prev.isPlaying }
      }

      return {
        songId,
        isPlaying: true,
        elapsed: prev.songId === songId ? prev.elapsed : 0,
        queueSource: {
          type: 'playlist',
          playlistId,
        },
      }
    })
  }, [])

  const playPlaylist = useCallback((playlist) => {
    const firstId = playlist?.songIds?.[0]
    if (!firstId) return

    setPlayerState({
      songId: firstId,
      isPlaying: true,
      elapsed: 0,
      queueSource: {
        type: 'playlist',
        playlistId: playlist.id,
      },
    })
  }, [])

  const togglePlay = useCallback(() => {
    setPlayerState((prev) => {
      if (prev.songId && songsById[prev.songId]) {
        return { ...prev, isPlaying: !prev.isPlaying }
      }
      const firstId = effectiveQueue.songIds[0]
      if (!firstId) return prev
      return { ...prev, songId: firstId, isPlaying: true, elapsed: 0 }
    })
  }, [songsById, effectiveQueue.songIds])

  const playNext = useCallback(() => {
    const queue = effectiveQueue.songIds
    if (queue.length === 0) return

    setPlayerState((prev) => {
      const currentIndex = queue.indexOf(prev.songId)
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % queue.length
      return {
        ...prev,
        songId: queue[nextIndex],
        isPlaying: true,
        elapsed: 0,
      }
    })
  }, [effectiveQueue.songIds])

  const playPrevious = useCallback(() => {
    const queue = effectiveQueue.songIds
    if (queue.length === 0) return

    setPlayerState((prev) => {
      const currentIndex = queue.indexOf(prev.songId)
      const prevIndex =
        currentIndex === -1 ? 0 : (currentIndex - 1 + queue.length) % queue.length
      return {
        ...prev,
        songId: queue[prevIndex],
        isPlaying: true,
        elapsed: 0,
      }
    })
  }, [effectiveQueue.songIds])

  useEffect(() => {
    if (!playerState.isPlaying || !currentSong) return undefined

    const timer = window.setInterval(() => {
      setPlayerState((prev) => {
        if (!prev.isPlaying || !prev.songId) return prev
        const activeSong = songsById[prev.songId]
        if (!activeSong) {
          return { ...prev, songId: null, isPlaying: false, elapsed: 0 }
        }

        const nextElapsed = prev.elapsed + 1
        if (nextElapsed < activeSong.duration) {
          return { ...prev, elapsed: nextElapsed }
        }

        const queue = effectiveQueue.songIds
        if (queue.length === 0) {
          return { ...prev, isPlaying: false, elapsed: 0 }
        }

        const currentIndex = queue.indexOf(prev.songId)
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % queue.length
        return {
          ...prev,
          songId: queue[nextIndex],
          isPlaying: true,
          elapsed: 0,
        }
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [playerState.isPlaying, currentSong, songsById, effectiveQueue.songIds])

  // Modals state
  const [playlistModal, setPlaylistModal] = useState({
    isOpen: false,
    mode: 'create',
    playlist: null,
  })
  const [deleteTargetPlaylist, setDeleteTargetPlaylist] = useState(null)
  const [addModalSong, setAddModalSong] = useState(null)

  const openCreatePlaylistModal = useCallback(() => {
    setPlaylistModal({ isOpen: true, mode: 'create', playlist: null })
  }, [])

  const openRenamePlaylistModal = useCallback((playlist) => {
    setPlaylistModal({ isOpen: true, mode: 'rename', playlist })
  }, [])

  const closePlaylistModal = useCallback(() => {
    setPlaylistModal({ isOpen: false, mode: 'create', playlist: null })
  }, [])

  const value = {
    songs,
    songsById,
    isLoading,
    loadError,
    retryLoadSongs,
    playlists,
    selectedPlaylistId: resolvedPlaylistId,
    selectedPlaylist,
    activeView,
    navigateTo,
    openPlaylist,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    genres,
    filteredSongs,
    resetFilters,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
    moveSongUp,
    moveSongDown,
    currentSong,
    currentSongId: playerState.songId,
    isPlaying: playerState.isPlaying,
    elapsedSeconds: playerState.elapsed,
    queueSource: playerState.queueSource,
    hasQueue: effectiveQueue.songIds.length > 0,
    queueLabel: effectiveQueue.label,
    playSongFromLibrary,
    playSongFromPlaylist,
    playPlaylist,
    togglePlay,
    playNext,
    playPrevious,
    playlistModal,
    openCreatePlaylistModal,
    openRenamePlaylistModal,
    closePlaylistModal,
    deleteTargetPlaylist,
    openDeletePlaylistModal: setDeleteTargetPlaylist,
    closeDeletePlaylistModal: () => setDeleteTargetPlaylist(null),
    addModalSong,
    openAddToPlaylistModal: setAddModalSong,
    closeAddToPlaylistModal: () => setAddModalSong(null),
  }

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}
