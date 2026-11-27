import { GripVertical, Pause, Play } from 'lucide-react'
import { getGenreStyle } from '../constants/genres'
import { formatDuration } from '../utils/formatters'
import { TrackArtwork } from './TrackArtwork'

/**
 * Reusable Spotify-style borderless track row shared across SongLibrary and PlaylistDetail.
 */
export function SongRow({
  song,
  index,
  showTrackNumber = false,
  isActiveTrack = false,
  isPlaying = false,
  onPlay,
  actions,
  showDragHandle = false,
  draggable = false,
  isDragging = false,
  isDragOver = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}) {
  const genreBadge = getGenreStyle(song.genre)

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`group flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors min-w-0 sm:gap-3 sm:px-3 ${
        isActiveTrack ? 'bg-white/[0.09]' : 'hover:bg-white/[0.06]'
      } ${isDragOver ? 'ring-1 ring-[#ff6e4a] bg-[#ff5a36]/12' : ''} ${
        isDragging ? 'opacity-45' : ''
      }`}
    >
      {showDragHandle && (
        <span
          className="hidden md:inline-flex shrink-0 cursor-grab active:cursor-grabbing text-zinc-600 group-hover:text-zinc-400"
          title="Drag to reorder"
          aria-hidden="true"
        >
          <GripVertical className="h-4 w-4" />
        </span>
      )}

      {showTrackNumber && typeof index === 'number' && (
        <span
          className={`hidden w-5 shrink-0 text-center font-mono text-xs tabular-nums md:inline-block ${
            isActiveTrack ? 'text-[#ff7654] font-semibold' : 'text-zinc-500'
          }`}
        >
          {index + 1}
        </span>
      )}

      {/* Cover artwork with interactive Play/Pause overlay */}
      <button
        type="button"
        onClick={() => onPlay?.(song)}
        aria-label={isActiveTrack && isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
        className="group/play relative h-10 w-10 shrink-0 rounded-md overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6e4a]"
      >
        <TrackArtwork song={song} size="sm" />
        <span
          className={`absolute inset-0 flex items-center justify-center transition-opacity ${
            isActiveTrack
              ? 'bg-black/55 opacity-100'
              : 'bg-black/55 opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
          }`}
        >
          {isActiveTrack && isPlaying ? (
            <>
              <span className="flex items-end gap-0.5 h-3.5 group-hover/play:hidden" aria-hidden="true">
                <span className="w-0.5 h-full rounded-full bg-[#ff6e4a] eq-bar" />
                <span className="w-0.5 h-full rounded-full bg-[#ff6e4a] eq-bar eq-bar-delay-1" />
                <span className="w-0.5 h-full rounded-full bg-[#ff6e4a] eq-bar eq-bar-delay-2" />
              </span>
              <Pause className="hidden h-4 w-4 text-white fill-current group-hover/play:block" aria-hidden="true" />
            </>
          ) : (
            <Play className="h-4 w-4 text-white fill-current translate-x-[1px]" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* Track Title, Artist & Genre */}
      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm font-medium ${
            isActiveTrack ? 'text-[#ff7654]' : 'text-white'
          }`}
        >
          {song.title}
        </p>
        <div className="mt-0.5 flex items-center gap-2 min-w-0">
          <span className="truncate text-xs text-zinc-400">{song.artist}</span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium leading-none ${genreBadge}`}
          >
            {song.genre}
          </span>
        </div>
      </div>

      {/* Duration & Row Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="font-mono text-xs text-zinc-400 tabular-nums">
          {formatDuration(song.duration)}
        </span>
        {actions}
      </div>
    </div>
  )
}
