const GENRE_THEMES = {
  Synthwave: [
    { from: '#7c1fa2', to: '#ff4f79', accent: '#ffd166', hero: 'rgba(168, 42, 168, 0.42)' },
    { from: '#4f1d96', to: '#ec4899', accent: '#67e8f9', hero: 'rgba(139, 44, 200, 0.4)' },
    { from: '#881337', to: '#c026d3', accent: '#fde047', hero: 'rgba(176, 30, 120, 0.4)' },
  ],
  'Indie Pop': [
    { from: '#0284c7', to: '#fb7185', accent: '#fef08a', hero: 'rgba(20, 130, 190, 0.38)' },
    { from: '#0f766e', to: '#38bdf8', accent: '#fde68a', hero: 'rgba(15, 130, 135, 0.38)' },
    { from: '#e11d48', to: '#fb923c', accent: '#ffffff', hero: 'rgba(215, 58, 73, 0.38)' },
  ],
  'Lo-Fi': [
    { from: '#92400e', to: '#f59e0b', accent: '#fef3c7', hero: 'rgba(180, 105, 25, 0.4)' },
    { from: '#57534e', to: '#d97706', accent: '#fde68a', hero: 'rgba(145, 95, 35, 0.38)' },
    { from: '#78350f', to: '#fb7185', accent: '#ffedd5', hero: 'rgba(155, 70, 50, 0.4)' },
  ],
  Electronic: [
    { from: '#0e7490', to: '#22d3ee', accent: '#ecfeff', hero: 'rgba(14, 145, 175, 0.38)' },
    { from: '#1d4ed8', to: '#06b6d4', accent: '#a5f3fc', hero: 'rgba(30, 95, 210, 0.4)' },
    { from: '#312e81', to: '#14b8a6', accent: '#99f6e4', hero: 'rgba(45, 110, 165, 0.4)' },
  ],
  Jazz: [
    { from: '#9a3412', to: '#ea580c', accent: '#fed7aa', hero: 'rgba(190, 82, 24, 0.42)' },
    { from: '#1e293b', to: '#c2410c', accent: '#fdba74', hero: 'rgba(150, 62, 22, 0.4)' },
    { from: '#7c2d12', to: '#eab308', accent: '#fef9c3', hero: 'rgba(165, 95, 18, 0.4)' },
  ],
}

const FALLBACK_THEME = {
  from: '#ff5a36',
  to: '#9f1239',
  accent: '#ffe4e6',
  hero: 'rgba(255, 90, 54, 0.34)',
}

function hashString(input) {
  let hash = 0
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

/**
 * Resolve deterministic cover art palette and pattern index for a song.
 */
export function getSongArtTheme(song) {
  if (!song) {
    return { ...FALLBACK_THEME, pattern: 0 }
  }

  const options = GENRE_THEMES[song.genre]
  const seed = hashString(`${song.id}-${song.title}`)

  if (!options || options.length === 0) {
    return { ...FALLBACK_THEME, pattern: seed % 4 }
  }

  return {
    ...options[seed % options.length],
    pattern: seed % 4,
  }
}

/**
 * Compute ambient hero header tint for a playlist based on its leading track.
 */
export function getPlaylistHeroGradient(songs) {
  const leadSong = songs?.[0]
  if (!leadSong) {
    return 'linear-gradient(180deg, rgba(255, 90, 54, 0.22) 0%, rgba(18, 18, 21, 0) 100%)'
  }

  const theme = getSongArtTheme(leadSong)
  return `linear-gradient(180deg, ${theme.hero} 0%, rgba(18, 18, 21, 0.85) 68%, rgba(18, 18, 21, 0) 100%)`
}
