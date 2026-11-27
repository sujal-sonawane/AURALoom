import axios from 'axios'

/**
 * Fetch the song catalogue from public/songs.json via Axios and normalize valid entries.
 */
export async function getSongs() {
  const response = await axios.get('/songs.json')

  if (!Array.isArray(response.data)) {
    throw new Error('Unexpected catalogue format received from /songs.json.')
  }

  return response.data
    .filter(
      (item) =>
        item &&
        item.id !== undefined &&
        typeof item.title === 'string' &&
        typeof item.artist === 'string' &&
        typeof item.genre === 'string',
    )
    .map((item) => ({
      id: String(item.id),
      title: item.title.trim(),
      artist: item.artist.trim(),
      genre: item.genre.trim(),
      duration:
        Number.isFinite(Number(item.duration)) && Number(item.duration) > 0
          ? Math.floor(Number(item.duration))
          : 0,
      coverArt:
        typeof item.coverArt === 'string' && item.coverArt.trim()
          ? item.coverArt.trim()
          : null,
    }))
}
