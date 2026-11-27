const GENRE_STYLE_MAP = {
  Synthwave: 'text-fuchsia-300 bg-fuchsia-500/12',
  'Indie Pop': 'text-sky-300 bg-sky-500/12',
  'Lo-Fi': 'text-amber-300 bg-amber-500/12',
  Electronic: 'text-cyan-300 bg-cyan-500/12',
  Jazz: 'text-orange-300 bg-orange-500/12',
}

const DEFAULT_GENRE_STYLE = 'text-zinc-300 bg-white/10'

/**
 * Return subtle tonal badge classes for a music genre.
 */
export function getGenreStyle(genre) {
  return GENRE_STYLE_MAP[genre] || DEFAULT_GENRE_STYLE
}
