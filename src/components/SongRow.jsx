import { Pause, Play } from 'lucide-react'
import { getGenreStyle } from '../constants/genres'
import { formatSongDuration } from '../utils/formatDuration'
import { Button } from './Button'
import { TrackArtwork } from './TrackArtwork'

/**
 * Reusable song row shared across Listen, Song Library, and Playlist Detail views.
 */
export function SongRow({
  song,
  index,
  showTrackNumber = false,
  isActiveTrack = false,
  isPlaying = false,
  onPlay,
  actions,
}) {
  const genreBadge = getGenreStyle(song.genre)

  return (
    <div
      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors min-w-0 sm:gap-3.5 sm:px-4 ${
        isActiveTrack
          ? 'border-[#FF765E]/40 bg-[#232632]'
          : 'border-[rgba(245,242,236,0.08)] bg-[#191B23] hover:border-[rgba(245,242,236,0.16)] hover:bg-[#232632]/75'
      }`}
    >
      {showTrackNumber && typeof index === 'number' && (
        <span
          className={`hidden w-5 shrink-0 text-center font-mono text-xs tabular-nums sm:inline-block ${
            isActiveTrack ? 'text-[#FF765E] font-semibold' : 'text-[#A8AAB5]'
          }`}
        >
          {index + 1}
        </span>
      )}

      <TrackArtwork seed={`${song.id}-${song.title}`} size="sm" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 min-w-0">
          <p
            className={`truncate text-sm font-semibold ${
              isActiveTrack ? 'text-[#FF765E]' : 'text-[#F5F2EC]'
            }`}
          >
            {song.title}
          </p>
          {isActiveTrack && isPlaying && (
            <span className="flex shrink-0 items-end gap-0.5 h-3" aria-hidden="true">
              <span className="w-0.5 h-full rounded-full bg-[#FF765E] freq-bar" />
              <span className="w-0.5 h-full rounded-full bg-[#B8A6FF] freq-bar freq-bar-2" />
              <span className="w-0.5 h-full rounded-full bg-[#A8D5C2] freq-bar freq-bar-3" />
            </span>
          )}
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          <span className="truncate text-xs text-[#A8AAB5]">{song.artist}</span>
          <span
            className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-medium leading-none ${genreBadge}`}
          >
            {song.genre}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        <span className="font-mono text-xs text-[#A8AAB5] tabular-nums">
          {formatSongDuration(song.duration)}
        </span>

        <Button
          variant={isActiveTrack ? 'primary' : 'secondary'}
          size="icon-sm"
          onClick={() => onPlay?.(song)}
          aria-label={isActiveTrack && isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
          title={isActiveTrack && isPlaying ? 'Pause' : 'Play'}
        >
          {isActiveTrack && isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" aria-hidden="true" />
          )}
        </Button>

        {actions}
      </div>
    </div>
  )
}
