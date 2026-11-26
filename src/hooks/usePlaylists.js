import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  addSongToPlaylist,
  createPlaylist,
  removeSongFromPlaylist,
  reorderPlaylistSongs,
  validatePlaylistName,
} from '../utils/playlistUtils'
import {
  loadActivePlaylistId,
  loadPlaylists,
  saveActivePlaylistId,
  savePlaylists,
} from '../utils/storage'

/**
 * Manage playlists, active selection, CRUD operations, and localStorage persistence.
 */
export function usePlaylists() {
  const [playlists, setPlaylists] = useState(() => loadPlaylists())
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(() =>
    loadActivePlaylistId(playlists),
  )

  const activePlaylistId = useMemo(() => {
    if (selectedPlaylistId && playlists.some((playlist) => playlist.id === selectedPlaylistId)) {
      return selectedPlaylistId
    }
    return playlists[0]?.id ?? null
  }, [playlists, selectedPlaylistId])

  useEffect(() => {
    savePlaylists(playlists)
  }, [playlists])

  useEffect(() => {
    saveActivePlaylistId(activePlaylistId)
  }, [activePlaylistId])

  const activePlaylist = useMemo(
    () => playlists.find((playlist) => playlist.id === activePlaylistId) || null,
    [playlists, activePlaylistId],
  )

  const createNewPlaylist = useCallback(
    (name, initialSongIds = []) => {
      const error = validatePlaylistName(name, playlists)
      if (error) {
        return { ok: false, error }
      }

      const created = createPlaylist(name, initialSongIds)
      setPlaylists((prev) => [...prev, created])
      setSelectedPlaylistId(created.id)
      return { ok: true, playlist: created }
    },
    [playlists],
  )

  const renamePlaylist = useCallback(
    (playlistId, nextName) => {
      const error = validatePlaylistName(nextName, playlists, playlistId)
      if (error) {
        return { ok: false, error }
      }

      const trimmed = nextName.trim()
      setPlaylists((prev) =>
        prev.map((playlist) =>
          playlist.id === playlistId ? { ...playlist, name: trimmed } : playlist,
        ),
      )
      return { ok: true }
    },
    [playlists],
  )

  const deletePlaylist = useCallback((playlistId) => {
    setPlaylists((prev) => prev.filter((playlist) => playlist.id !== playlistId))
  }, [])

  const addSong = useCallback((playlistId, songId) => {
    let added = false
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id !== playlistId) return playlist
        if (playlist.songIds.includes(songId)) return playlist
        added = true
        return addSongToPlaylist(playlist, songId)
      }),
    )
    return added
  }, [])

  const removeSong = useCallback((playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === playlistId ? removeSongFromPlaylist(playlist, songId) : playlist,
      ),
    )
  }, [])

  const reorderSong = useCallback((playlistId, fromIndex, toIndex) => {
    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === playlistId
          ? reorderPlaylistSongs(playlist, fromIndex, toIndex)
          : playlist,
      ),
    )
  }, [])

  return {
    playlists,
    activePlaylistId,
    activePlaylist,
    setActivePlaylistId: setSelectedPlaylistId,
    createNewPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSong,
    removeSong,
    reorderSong,
  }
}
