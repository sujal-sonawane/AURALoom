import { Disc3, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { formatSongDuration } from '../utils/formatDuration'
import { Button } from './Button'
import { TrackArtwork } from './TrackArtwork'

/**
 * Persistent three-zone simulated player dock with quiet preview-mode disclosure.
 */
export function PlayerBar({
  currentSong,
  isPlaying,
  elapsedSeconds,
  hasQueue,
  queueLabel,
  onTogglePlay,
  onPrevious,
  onNext,
}) {
  const duration = currentSong?.duration || 0
  const progressPercent =
    duration > 0 ? Math.min(100, Math.round((elapsedSeconds / duration) * 100)) : 0

  return (
    <footer
      aria-label="Now Playing"
      className="border-t border-hairline bg-surface"
    >
      {/* Mobile hairline progress */}
      <div className="h-0.5 w-full bg-surface-raised md:hidden" aria-hidden="true">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-3">
        {/* Left: Track identity */}
        <div className="flex min-w-0 flex-1 items-center gap-3 md:w-[30%] md:flex-none">
          {currentSong ? (
            <TrackArtwork song={currentSong} size="sm" />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface-raised text-muted">
              <Disc3 className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
          )}

          {currentSong ? (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-bone">{currentSong.title}</p>
              <p className="truncate text-xs text-muted">{currentSong.artist}</p>
            </div>
          ) : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-bone">Nothing playing</p>
              <p className="truncate text-xs text-muted">Select a track to preview</p>
            </div>
          )}
        </div>

        {/* Center: Transport & progress bar */}
        <div className="flex shrink-0 flex-col items-center gap-1.5 md:flex-1 md:max-w-[460px]">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onPrevious}
              disabled={!hasQueue}
              aria-label="Previous track"
              title="Previous track"
            >
              <SkipBack className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              variant="primary"
              size="icon"
              onClick={onTogglePlay}
              disabled={!currentSong && !hasQueue}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[0.5px] fill-current" aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onNext}
              disabled={!hasQueue}
              aria-label="Next track"
              title="Next track"
            >
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="hidden w-full items-center gap-2.5 md:flex">
            <span className="w-10 text-right font-mono text-[11px] text-muted tabular-nums">
              {currentSong ? formatSongDuration(elapsedSeconds) : '00:00'}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-raised">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="w-10 font-mono text-[11px] text-muted tabular-nums">
              {currentSong ? formatSongDuration(currentSong.duration) : '00:00'}
            </span>
          </div>
        </div>

        {/* Right: Active queue & quiet preview disclosure */}
        <div className="hidden md:flex md:w-[30%] flex-col items-end justify-center min-w-0 text-right">
          {currentSong && queueLabel && (
            <p className="max-w-full truncate text-xs text-bone/90">{queueLabel}</p>
          )}
          <p
            className="text-[11px] text-muted"
            title="Simulated playback timer; audio files are not included in this catalogue."
          >
            Preview mode
          </p>
        </div>
      </div>
    </footer>
  )
}
