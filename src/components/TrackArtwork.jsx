import { Disc3 } from 'lucide-react'
import { getSongArtTheme } from '../utils/artwork'

const SIZE_MAP = {
  xs: 'h-9 w-9 rounded-md',
  sm: 'h-10 w-10 rounded-md',
  md: 'h-12 w-12 rounded-lg',
  lg: 'h-14 w-14 rounded-lg',
  hero: 'h-28 w-28 sm:h-36 sm:w-36 rounded-xl shadow-2xl shadow-black/70',
}

function CoverPattern({ pattern, accent }) {
  if (pattern === 0) {
    return (
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true">
        <circle cx="48" cy="18" r="20" fill={accent} fillOpacity="0.32" />
        <circle cx="18" cy="48" r="14" stroke={accent} strokeWidth="2.5" strokeOpacity="0.55" fill="none" />
      </svg>
    )
  }

  if (pattern === 1) {
    return (
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true">
        <path d="M0 44 Q18 28 34 40 T64 30 L64 64 L0 64 Z" fill={accent} fillOpacity="0.28" />
        <circle cx="20" cy="20" r="8" fill={accent} fillOpacity="0.45" />
      </svg>
    )
  }

  if (pattern === 2) {
    return (
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true">
        <circle cx="32" cy="32" r="22" stroke={accent} strokeWidth="2" strokeOpacity="0.45" fill="none" />
        <circle cx="32" cy="32" r="13" stroke={accent} strokeWidth="2" strokeOpacity="0.6" fill="none" />
        <circle cx="32" cy="32" r="4" fill={accent} fillOpacity="0.7" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true">
      <rect x="10" y="10" width="22" height="22" rx="6" fill={accent} fillOpacity="0.3" />
      <rect x="32" y="32" width="22" height="22" rx="6" fill={accent} fillOpacity="0.45" />
    </svg>
  )
}

/**
 * Deterministic album-style cover artwork rendered for individual tracks.
 */
export function TrackArtwork({ song, size = 'sm', className = '' }) {
  const theme = getSongArtTheme(song)
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.sm

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-zinc-900 select-none ${sizeClass} ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
      }}
      aria-hidden="true"
    >
      <CoverPattern pattern={theme.pattern} accent={theme.accent} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10" />
    </div>
  )
}

/**
 * Spotify-style playlist cover: 2x2 mosaic when 4+ songs exist, single art when 1-3,
 * or minimal vinyl sleeve when empty.
 */
export function PlaylistCover({ songs = [], size = 'md', className = '' }) {
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md

  if (songs.length === 0) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-zinc-800/90 text-zinc-400 ${sizeClass} ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/40" />
        <Disc3 className={size === 'hero' ? 'h-12 w-12 text-zinc-500' : 'h-5 w-5 text-zinc-400'} />
      </div>
    )
  }

  if (songs.length < 4) {
    return <TrackArtwork song={songs[0]} size={size} className={className} />
  }

  return (
    <div
      className={`grid shrink-0 grid-cols-2 grid-rows-2 overflow-hidden bg-zinc-900 ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {songs.slice(0, 4).map((song) => {
        const theme = getSongArtTheme(song)
        return (
          <div
            key={song.id}
            className="relative overflow-hidden"
            style={{
              backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
            }}
          >
            <CoverPattern pattern={theme.pattern} accent={theme.accent} />
          </div>
        )
      })}
    </div>
  )
}
