import axios from 'axios'

/**
 * Fetch the song catalog from public/songs.json via Axios.
 */
export async function fetchSongs() {
  const response = await axios.get('/songs.json')

  if (!Array.isArray(response.data)) {
    throw new Error('Invalid song library format received from server.')
  }

  return response.data.map((song) => ({
    id: String(song.id),
    title: String(song.title),
    artist: String(song.artist),
    genre: String(song.genre),
    duration: Number(song.duration) || 0,
  }))
}
