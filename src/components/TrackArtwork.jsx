import { useState } from 'react'
import { Disc3 } from 'lucide-react'

const SIZE_CLASSES = {
  xs: 'h-9 w-9 rounded',
  sm: 'h-11 w-11 rounded-md',
  md: 'h-14 w-14 rounded-md',
  lg: 'h-20 w-20 rounded-md',
  square: 'w-full aspect-square rounded-lg',
  hero: 'h-32 w-32 sm:h-44 sm:w-44 rounded-lg',
}

/**
 * Renders the local cover image for a track with a minimal sleeve fallback if unavailable.
 */
export function TrackArtwork({ song, size = 'sm', className = '', alt }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm
  const src = song?.coverArt
  const showImage = Boolean(src) && failedSrc !== src

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-surface-raised border border-hairline select-none ${sizeClass} ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? (song ? `${song.title} cover art` : 'Release artwork')}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-surface text-muted">
          <Disc3 className="h-1/3 w-1/3" aria-hidden="true" />
        </div>
      )}
    </div>
  )
}

/**
 * Builds a 2x2 cover collage from the first four tracks in a playlist.
 * Includes per-cell fallback handling if any cover image fails to load.
 */
export function PlaylistCollage({ songs = [], size = 'square', className = '' }) {
  const [failedSources, setFailedSources] = useState({})
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.square
  const coverSongs = songs.slice(0, 4)

  if (coverSongs.length === 0) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-surface-raised border border-hairline ${sizeClass} ${className}`}
        aria-hidden="true"
      >
        <div className="flex h-1/2 w-1/2 items-center justify-center rounded-full border border-hairline-strong">
          <div className="h-2.5 w-2.5 rounded-full bg-accent/80" />
        </div>
      </div>
    )
  }

  if (coverSongs.length === 1) {
    return (
      <TrackArtwork
        song={coverSongs[0]}
        size={size}
        className={className}
        alt={`${coverSongs[0].title} cover art`}
      />
    )
  }

  return (
    <div
      className={`grid shrink-0 grid-cols-2 grid-rows-2 gap-[1px] overflow-hidden bg-ink border border-hairline ${sizeClass} ${className}`}
      aria-label="Playlist cover collage"
    >
      {Array.from({ length: 4 }).map((_, index) => {
        const track = coverSongs[index]
        const src = track?.coverArt
        const canRenderImage = Boolean(src) && !failedSources[src]

        if (!canRenderImage) {
          return (
            <div
              key={`fallback-cell-${track?.id || 'empty'}-${index}`}
              className="flex items-center justify-center bg-surface text-muted"
              aria-hidden="true"
            >
              {track ? (
                <Disc3 className="h-1/3 w-1/3 opacity-70" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
              )}
            </div>
          )
        }

        return (
          <img
            key={`${track.id}-${index}`}
            src={src}
            alt=""
            loading="lazy"
            onError={() => setFailedSources((prev) => ({ ...prev, [src]: true }))}
            className="h-full w-full object-cover"
          />
        )
      })}
    </div>
  )
}
