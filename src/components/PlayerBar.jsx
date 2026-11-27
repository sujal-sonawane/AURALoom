import { Disc3, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { formatSongDuration } from '../utils/formatDuration'
import { Button } from './Button'
import { TrackArtwork } from './TrackArtwork'

/**
 * Persistent simulated Now Playing bar with track info, transport controls, and demo notice.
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
      className="border-t border-[rgba(245,242,236,0.10)] bg-[#191B23]"
    >
      {/* Progress hairline */}
      <div className="h-0.5 w-full bg-[#232632]" aria-hidden="true">
        <div
          className="h-full bg-[#FF765E] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-3">
        {/* Track Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3 md:w-[34%] md:flex-none">
          {currentSong ? (
            <TrackArtwork seed={`${currentSong.id}-${currentSong.title}`} size="sm" />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(245,242,236,0.10)] bg-[#232632] text-[#A8AAB5]">
              <Disc3 className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
          )}

          {currentSong ? (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#F5F2EC]">{currentSong.title}</p>
              <p className="truncate text-xs text-[#A8AAB5]">
                {currentSong.artist}
                {queueLabel ? ` · ${queueLabel}` : ''}
              </p>
            </div>
          ) : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#F5F2EC]">No track selected</p>
              <p className="truncate text-xs text-[#A8AAB5]">Choose any song to preview</p>
            </div>
          )}
        </div>

        {/* Transport Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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

        {/* Timestamp & Simulated Player Disclosure */}
        <div className="hidden md:flex md:w-[34%] items-center justify-end gap-3 min-w-0">
          {currentSong && (
            <span className="font-mono text-xs text-[#A8AAB5] tabular-nums">
              {formatSongDuration(elapsedSeconds)} / {formatSongDuration(currentSong.duration)}
            </span>
          )}
          <span className="shrink-0 rounded-md border border-[rgba(245,242,236,0.10)] bg-[#232632] px-2 py-1 text-[11px] font-medium text-[#A8AAB5]">
            Demo player
          </span>
        </div>
      </div>
    </footer>
  )
}
