import { getArtworkConfig } from '../utils/artwork'

const SIZE_CLASSES = {
  sm: 'h-10 w-10 rounded-lg',
  md: 'h-12 w-12 rounded-xl',
  lg: 'h-16 w-16 rounded-xl',
  hero: 'h-24 w-24 sm:h-32 sm:w-32 rounded-2xl',
}

function LoomMotif({ motif, threadColor }) {
  if (motif === 0) {
    return (
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-55" aria-hidden="true">
        <path
          d="M-4 38 C14 18, 30 48, 48 26 S66 36, 70 28"
          stroke={threadColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-4 48 C16 28, 32 56, 52 34 S68 42, 72 36"
          stroke={threadColor}
          strokeWidth="1.5"
          strokeOpacity="0.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    )
  }

  if (motif === 1) {
    return (
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-55" aria-hidden="true">
        <circle cx="32" cy="32" r="18" stroke={threadColor} strokeWidth="2" strokeOpacity="0.65" fill="none" />
        <circle cx="32" cy="32" r="9" stroke={threadColor} strokeWidth="2" strokeOpacity="0.9" fill="none" />
        <line x1="12" y1="52" x2="52" y2="12" stroke={threadColor} strokeWidth="1.5" strokeOpacity="0.45" />
      </svg>
    )
  }

  if (motif === 2) {
    return (
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-55" aria-hidden="true">
        <line x1="18" y1="44" x2="18" y2="26" stroke={threadColor} strokeWidth="3" strokeLinecap="round" />
        <line x1="27" y1="48" x2="27" y2="18" stroke={threadColor} strokeWidth="3" strokeLinecap="round" />
        <line x1="36" y1="42" x2="36" y2="22" stroke={threadColor} strokeWidth="3" strokeLinecap="round" />
        <line x1="45" y1="46" x2="45" y2="30" stroke={threadColor} strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full opacity-55" aria-hidden="true">
      <path d="M8 22 H56" stroke={threadColor} strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M8 32 H56" stroke={threadColor} strokeWidth="2" strokeOpacity="0.8" />
      <path d="M8 42 H56" stroke={threadColor} strokeWidth="1.5" strokeOpacity="0.5" />
      <circle cx="24" cy="32" r="5" fill={threadColor} fillOpacity="0.7" />
      <circle cx="42" cy="22" r="3.5" fill={threadColor} fillOpacity="0.6" />
    </svg>
  )
}

/**
 * Original CSS gradient + loom-thread/waveform artwork block for songs, moods, and playlists.
 */
export function TrackArtwork({ seed, size = 'md', className = '', label }) {
  const config = getArtworkConfig(seed)
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[rgba(245,242,236,0.12)] select-none ${sizeClass} ${className}`}
      style={{
        backgroundColor: config.base,
        backgroundImage: `linear-gradient(${config.angle}deg, ${config.top}55 0%, ${config.base} 52%, ${config.bottom} 100%)`,
      }}
      aria-hidden={label ? undefined : true}
    >
      <LoomMotif motif={config.motif} threadColor={config.thread} />
      {label && (
        <span className="absolute bottom-2 left-2.5 right-2.5 truncate text-[11px] font-semibold tracking-wide text-[#F5F2EC]/90">
          {label}
        </span>
      )}
    </div>
  )
}
