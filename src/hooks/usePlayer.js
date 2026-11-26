import { useCallback, useEffect, useMemo, useState } from 'react'

/**
 * Manage simulated Now Playing state, track queue resolution, and playback progress timer.
 */
export function usePlayer({ songsById, playlists, fallbackQueueIds }) {
  const [playback, setPlayback] = useState({
    songId: null,
    isPlaying: false,
    elapsed: 0,
  })

  const [queueSource, setQueueSource] = useState({
    type: 'library',
    songIds: [],
    label: 'Song Library',
  })

  const effectiveQueue = useMemo(() => {
    if (queueSource.type === 'playlist') {
      const playlist = playlists.find((item) => item.id === queueSource.playlistId)
      if (playlist && playlist.songIds.length > 0) {
        return {
          songIds: playlist.songIds.filter((id) => Boolean(songsById[id])),
          label: playlist.name,
        }
      }
    }

    const customIds = (queueSource.songIds || []).filter((id) => Boolean(songsById[id]))
    if (customIds.length > 0) {
      return {
        songIds: customIds,
        label: queueSource.label || 'Song Library',
      }
    }

    const fallback = (fallbackQueueIds || []).filter((id) => Boolean(songsById[id]))
    return {
      songIds: fallback,
      label: 'Song Library',
    }
  }, [queueSource, playlists, songsById, fallbackQueueIds])

  const currentSong = playback.songId ? songsById[playback.songId] || null : null

  const playSong = useCallback((songId, nextSource) => {
    if (nextSource) {
      setQueueSource(nextSource)
    }

    setPlayback((prev) => {
      if (prev.songId === songId) {
        return { ...prev, isPlaying: !prev.isPlaying }
      }
      return { songId, isPlaying: true, elapsed: 0 }
    })
  }, [])

  const playNext = useCallback(() => {
    const queue = effectiveQueue.songIds
    if (queue.length === 0) return

    setPlayback((prev) => {
      const currentIndex = queue.indexOf(prev.songId)
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % queue.length
      return {
        songId: queue[nextIndex],
        isPlaying: true,
        elapsed: 0,
      }
    })
  }, [effectiveQueue.songIds])

  const playPrevious = useCallback(() => {
    const queue = effectiveQueue.songIds
    if (queue.length === 0) return

    setPlayback((prev) => {
      const currentIndex = queue.indexOf(prev.songId)
      const prevIndex =
        currentIndex === -1 ? 0 : (currentIndex - 1 + queue.length) % queue.length
      return {
        songId: queue[prevIndex],
        isPlaying: true,
        elapsed: 0,
      }
    })
  }, [effectiveQueue.songIds])

  const togglePlay = useCallback(() => {
    setPlayback((prev) => {
      if (prev.songId && songsById[prev.songId]) {
        return { ...prev, isPlaying: !prev.isPlaying }
      }
      const firstId = effectiveQueue.songIds[0]
      if (!firstId) return prev
      return { songId: firstId, isPlaying: true, elapsed: 0 }
    })
  }, [songsById, effectiveQueue.songIds])

  // Simulated 1-second playback ticker with automatic next-track advancement
  useEffect(() => {
    if (!playback.isPlaying || !currentSong) return undefined

    const timer = window.setInterval(() => {
      setPlayback((prev) => {
        if (!prev.isPlaying || !prev.songId) return prev
        const activeSong = songsById[prev.songId]
        if (!activeSong) return { songId: null, isPlaying: false, elapsed: 0 }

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
          songId: queue[nextIndex],
          isPlaying: true,
          elapsed: 0,
        }
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [playback.isPlaying, currentSong, songsById, effectiveQueue.songIds])

  return {
    currentSong,
    currentSongId: playback.songId,
    isPlaying: playback.isPlaying,
    elapsedSeconds: playback.elapsed,
    hasQueue: effectiveQueue.songIds.length > 0,
    queueLabel: effectiveQueue.label,
    playSong,
    togglePlay,
    playNext,
    playPrevious,
  }
}
