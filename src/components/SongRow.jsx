import { Pause, Play } from 'lucide-react'
import { formatSongDuration } from '../utils/formatDuration'
import { Button } from './Button'
import { TrackArtwork } from './TrackArtwork'

/**
 * Clean hairline-separated track row shared across Listen, Catalogue, and Playlist Detail.
 */
export function SongRow({
  song,
  index,
  showTrackNumber = false,
  isActiveTrack = false,
  isPlaying = false,
  onPlay,
  actions,
  wrapActionsOnMobile = false,
}) {
  return (
    <div
      className={`group flex ${
        wrapActionsOnMobile ? 'flex-wrap sm:flex-nowrap' : ''
      } items-center gap-2.5 px-2 py-2.5 transition-colors min-w-0 sm:gap-3.5 sm:px-3 ${
        isActiveTrack ? 'bg-surface' : 'hover:bg-surface/65'
      }`}
    >
      {showTrackNumber && typeof index === 'number' && (
        <span
          className={`hidden w-6 shrink-0 text-right font-mono text-xs tabular-nums sm:inline-block ${
            isActiveTrack ? 'text-accent font-medium' : 'text-muted'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      <TrackArtwork song={song} size="sm" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 min-w-0">
          <p
            className={`truncate text-sm font-medium ${
              isActiveTrack ? 'text-accent' : 'text-bone'
            }`}
          >
            {song.title}
          </p>
          {isActiveTrack && isPlaying && (
            <span className="flex shrink-0 items-end gap-0.5 h-3" aria-hidden="true">
              <span className="w-0.5 h-full bg-accent level-bar" />
              <span className="w-0.5 h-full bg-accent level-bar level-bar-2" />
              <span className="w-0.5 h-full bg-accent level-bar level-bar-3" />
            </span>
          )}
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted min-w-0">
          <span className="truncate">{song.artist}</span>
          <span aria-hidden="true" className="shrink-0 opacity-50">
            ·
          </span>
          <span className="shrink-0 truncate">{song.genre}</span>
        </div>
      </div>

      <div
        className={`flex shrink-0 items-center gap-1.5 sm:gap-2.5 ${
          wrapActionsOnMobile ? 'ml-auto' : ''
        }`}
      >
        <span className="font-mono text-xs text-muted tabular-nums">
          {formatSongDuration(song.duration)}
        </span>

        <Button
          variant={isActiveTrack ? 'primary' : 'ghost'}
          size="icon-sm"
          onClick={() => onPlay?.(song)}
          aria-label={isActiveTrack && isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
          title={isActiveTrack && isPlaying ? 'Pause' : 'Play'}
          className={isActiveTrack ? '' : 'text-bone/80 hover:text-bone'}
        >
          {isActiveTrack && isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" aria-hidden="true" />
          )}
        </Button>

        {!wrapActionsOnMobile && actions}
      </div>

      {wrapActionsOnMobile && actions && (
        <div className="flex w-full items-center justify-end gap-1 pt-1 sm:w-auto sm:pt-0">
          {actions}
        </div>
      )}
    </div>
  )
}
