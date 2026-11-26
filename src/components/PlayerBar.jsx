import { Disc3, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { getGenreStyle } from '../constants/genres'
import { formatDuration } from '../utils/formatters'
import { Button } from './ui/Button'

/**
 * Persistent bottom Now Playing bar with simulated playback progress and transport controls.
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/90 bg-slate-950/95 backdrop-blur-md"
    >
      {/* Top hairline progress track */}
      <div className="h-1 w-full bg-slate-800/90" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-3 py-2.5 sm:px-6 sm:py-3">
        {/* Track Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              currentSong
                ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-800 bg-slate-900 text-slate-500'
            }`}
          >
            <Disc3
              className={`h-5 w-5 ${isPlaying ? 'animate-spin' : ''}`}
              style={isPlaying ? { animationDuration: '4s' } : undefined}
              aria-hidden="true"
            />
          </div>

          {currentSong ? (
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 min-w-0">
                <p className="truncate text-sm font-semibold text-slate-100">{currentSong.title}</p>
                <span
                  className={`hidden sm:inline-flex shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none ${getGenreStyle(
                    currentSong.genre,
                  )}`}
                >
                  {currentSong.genre}
                </span>
              </div>
              <p className="truncate text-xs text-slate-400">
                {currentSong.artist}
                {queueLabel ? ` · ${queueLabel}` : ''}
              </p>
            </div>
          ) : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-300">Nothing playing</p>
              <p className="truncate text-xs text-slate-500">
                Select any track to preview playback
              </p>
            </div>
          )}
        </div>

        {/* Transport Controls & Progress Timestamp */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {currentSong && (
            <div className="hidden md:flex items-center gap-2 font-mono text-xs text-slate-400 tabular-nums">
              <span>{formatDuration(elapsedSeconds)}</span>
              <span className="text-slate-600">/</span>
              <span>{formatDuration(currentSong.duration)}</span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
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
              className="h-10 w-10 rounded-full"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] fill-current" aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onNext}
              disabled={!hasQueue}
              aria-label="Next track"
              title="Next track"
            >
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
