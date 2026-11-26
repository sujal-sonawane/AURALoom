import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchSongs } from '../services/songsApi'

/**
 * Load songs from public/songs.json via Axios with loading, error, and retry support.
 */
export function useSongs() {
  const [songs, setSongs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    fetchSongs()
      .then((data) => {
        if (!active) return
        setSongs(data)
        setError('')
      })
      .catch((err) => {
        if (!active) return
        setError(err?.message || 'Unable to load the song library. Please try again.')
      })
      .finally(() => {
        if (active) {
          setIsLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const retry = useCallback(async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await fetchSongs()
      setSongs(data)
    } catch (err) {
      setError(err?.message || 'Unable to load the song library. Please try again.')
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

  return {
    songs,
    songsById,
    isLoading,
    error,
    retry,
  }
}
