/**
 * Format track duration in seconds to mm:ss (e.g. 214 -> "03:34").
 */
export function formatSongDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00'
  }

  const wholeSeconds = Math.floor(seconds)
  const mins = Math.floor(wholeSeconds / 60)
  const secs = wholeSeconds % 60

  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

/**
 * Format total playlist duration into a readable string (e.g. "32 min" or "1 hr 12 min").
 */
export function formatPlaylistDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    return '0 min'
  }

  if (totalSeconds < 60) {
    return '< 1 min'
  }

  const totalMinutes = Math.round(totalSeconds / 60)
  if (totalMinutes < 60) {
    return `${totalMinutes} min`
  }

  const hours = Math.floor(totalMinutes / 60)
  const remainingMinutes = totalMinutes % 60
  return remainingMinutes > 0 ? `${hours} hr ${remainingMinutes} min` : `${hours} hr`
}

/**
 * Format playlist stats summary (e.g. "8 songs · 32 min").
 */
export function formatPlaylistSummary(songCount, totalSeconds) {
  const countLabel = `${songCount} ${songCount === 1 ? 'song' : 'songs'}`
  if (songCount === 0) {
    return `${countLabel} · 0 min`
  }
  return `${countLabel} · ${formatPlaylistDuration(totalSeconds)}`
}
