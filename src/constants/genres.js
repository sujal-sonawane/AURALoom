const GENRE_STYLE_MAP = {
  Synthwave: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25',
  'Indie Pop': 'bg-sky-500/15 text-sky-300 border-sky-500/25',
  'Lo-Fi': 'bg-amber-500/15 text-amber-300 border-amber-500/25',
  Electronic: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
  Jazz: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25',
}

const DEFAULT_GENRE_STYLE = 'bg-slate-700/40 text-slate-300 border-slate-600/40'

/**
 * Return Tailwind badge classes for a given music genre.
 */
export function getGenreStyle(genre) {
  return GENRE_STYLE_MAP[genre] || DEFAULT_GENRE_STYLE
}
