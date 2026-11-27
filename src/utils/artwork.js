const AURALOOM_PALETTES = [
  { base: '#251E2E', top: '#FF765E', bottom: '#2B243D', thread: '#F5F2EC' },
  { base: '#1B2430', top: '#B8A6FF', bottom: '#232632', thread: '#A8D5C2' },
  { base: '#1E2726', top: '#A8D5C2', bottom: '#191B23', thread: '#FF765E' },
  { base: '#2B2027', top: '#FF765E', bottom: '#B8A6FF', thread: '#F5F2EC' },
  { base: '#1E202D', top: '#B8A6FF', bottom: '#FF765E', thread: '#F5F2EC' },
  { base: '#1B2524', top: '#A8D5C2', bottom: '#2B3040', thread: '#F5F2EC' },
]

function hashText(value) {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

/**
 * Generate an original deterministic CSS gradient and loom-thread motif seed for a track or playlist.
 */
export function getArtworkConfig(seedText = 'auraloom') {
  const hash = hashText(String(seedText))
  const palette = AURALOOM_PALETTES[hash % AURALOOM_PALETTES.length]
  return {
    ...palette,
    motif: hash % 4,
    angle: 125 + (hash % 5) * 15,
  }
}
