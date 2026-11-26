/**
 * Format duration in seconds to mm:ss (e.g. 224 -> "03:44").
 */
export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00'
  }

  const wholeSeconds = Math.floor(seconds)
  const mins = Math.floor(wholeSeconds / 60)
  const secs = wholeSeconds % 60

  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

/**
 * Format playlist summary string (e.g. "8 songs · 32 min").
 */
export function formatPlaylistSummary(songCount, totalSeconds) {
  const countLabel = `${songCount} ${songCount === 1 ? 'song' : 'songs'}`

  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0 || songCount === 0) {
    return `${countLabel} · 0 min`
  }

  if (totalSeconds < 60) {
    return `${countLabel} · < 1 min`
  }

  const minutes = Math.round(totalSeconds / 60)
  return `${countLabel} · ${minutes} min`
}
