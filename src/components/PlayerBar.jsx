import { Disc3, Pause, Play, Radio, SkipBack, SkipForward } from 'lucide-react'
import { formatDuration } from '../utils/formatters'
import { TrackArtwork } from './TrackArtwork'
import { Button } from './ui/Button'

/**
 * Persistent Spotify-inspired bottom Now Playing bar with cover art, centered transport, and progress bar.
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
      className="fixed inset-x-0 bottom-0 z-40 bg-black/95 border-t border-white/[0.08] backdrop-blur-lg"
    >
      {/* Mobile-only top hairline progress indicator */}
      <div className="h-0.5 w-full bg-white/10 md:hidden" aria-hidden="true">
        <div
          className="h-full bg-[#ff6e4a] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-3 py-2.5 sm:px-5 sm:py-3">
        {/* Left: Current Track Artwork & Metadata */}
        <div className="flex min-w-0 flex-1 items-center gap-3 md:w-[30%] md:flex-none">
          {currentSong ? (
            <TrackArtwork song={currentSong} size="md" className="shadow-md shadow-black/60" />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1c1c21] text-zinc-500">
              <Disc3 className="h-5 w-5" aria-hidden="true" />
            </div>
          )}

          {currentSong ? (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">{currentSong.title}</p>
              <p className="truncate text-xs text-zinc-400">{currentSong.artist}</p>
            </div>
          ) : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-300">Nothing playing</p>
              <p className="truncate text-xs text-zinc-500">Select a track to start</p>
            </div>
          )}
        </div>

        {/* Center: Transport Controls + Progress Bar */}
        <div className="flex shrink-0 flex-col items-center gap-1.5 md:flex-1 md:max-w-[520px]">
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onPrevious}
              disabled={!hasQueue}
              aria-label="Previous track"
              title="Previous track"
              className="h-8 w-8 text-zinc-300 hover:text-white"
            >
              <SkipBack className="h-4 w-4 fill-current" aria-hidden="true" />
            </Button>

            <Button
              variant="primary"
              size="icon"
              onClick={onTogglePlay}
              disabled={!currentSong && !hasQueue}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause' : 'Play'}
              className="h-9 w-9 rounded-full hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] fill-current" aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onNext}
              disabled={!hasQueue}
              aria-label="Next track"
              title="Next track"
              className="h-8 w-8 text-zinc-300 hover:text-white"
            >
              <SkipForward className="h-4 w-4 fill-current" aria-hidden="true" />
            </Button>
          </div>

          <div className="hidden w-full items-center gap-2.5 md:flex">
            <span className="w-10 text-right font-mono text-[11px] text-zinc-400 tabular-nums">
              {currentSong ? formatDuration(elapsedSeconds) : '00:00'}
            </span>
            <div className="group relative h-1 flex-1 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-white transition-all duration-300 group-hover:bg-[#ff6e4a]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="w-10 font-mono text-[11px] text-zinc-400 tabular-nums">
              {currentSong ? formatDuration(currentSong.duration) : '00:00'}
            </span>
          </div>
        </div>

        {/* Right: Active Queue Status */}
        <div className="hidden md:flex md:w-[30%] items-center justify-end gap-2.5 min-w-0">
          {currentSong && (
            <div className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-zinc-300 min-w-0">
              <Radio
                className={`h-3.5 w-3.5 shrink-0 ${isPlaying ? 'text-[#ff6e4a]' : 'text-zinc-400'}`}
                aria-hidden="true"
              />
              <span className="truncate">{queueLabel || 'Song Library'}</span>
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
