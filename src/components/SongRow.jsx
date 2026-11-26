import { GripVertical, Pause, Play } from 'lucide-react'
import { getGenreStyle } from '../constants/genres'
import { formatDuration } from '../utils/formatters'

/**
 * Reusable song row shared across both SongLibrary and PlaylistDetail.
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
      className={`group flex items-center gap-2.5 rounded-xl border px-2.5 py-2.5 transition-colors min-w-0 sm:gap-3 sm:px-3 ${
        isActiveTrack
          ? 'border-emerald-500/40 bg-emerald-500/10'
          : 'border-slate-800/80 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/65'
      } ${isDragOver ? 'ring-2 ring-emerald-400/75 bg-emerald-500/15' : ''} ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      {showDragHandle && (
        <span
          className="hidden sm:inline-flex shrink-0 cursor-grab active:cursor-grabbing text-slate-500 hover:text-slate-300"
          title="Drag to reorder"
          aria-hidden="true"
        >
          <GripVertical className="h-4 w-4" />
        </span>
      )}

      <button
        type="button"
        onClick={() => onPlay?.(song)}
        aria-label={isActiveTrack && isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
        className={`group/play relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
          isActiveTrack
            ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
            : 'border-slate-700/80 bg-slate-800/80 text-slate-300 hover:border-emerald-500/50 hover:text-emerald-300'
        }`}
      >
        {isActiveTrack && isPlaying ? (
          <>
            <span className="flex items-end gap-0.5 h-3.5 group-hover/play:hidden" aria-hidden="true">
              <span className="w-0.5 h-full rounded-full bg-emerald-400 eq-bar" />
              <span className="w-0.5 h-full rounded-full bg-emerald-400 eq-bar eq-bar-delay-1" />
              <span className="w-0.5 h-full rounded-full bg-emerald-400 eq-bar eq-bar-delay-2" />
            </span>
            <Pause className="hidden h-4 w-4 group-hover/play:block" aria-hidden="true" />
          </>
        ) : (
          <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
        )}
      </button>

      {showTrackNumber && typeof index === 'number' && (
        <span className="hidden w-5 shrink-0 text-right font-mono text-xs text-slate-500 tabular-nums sm:inline-block">
          {index + 1}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm font-medium ${
            isActiveTrack ? 'text-emerald-200' : 'text-slate-100'
          }`}
        >
          {song.title}
        </p>
        <div className="mt-0.5 flex items-center gap-2 min-w-0">
          <span className="truncate text-xs text-slate-400">{song.artist}</span>
          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none ${genreBadge}`}
          >
            {song.genre}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <span className="font-mono text-xs text-slate-400 tabular-nums">
          {formatDuration(song.duration)}
        </span>
        {actions}
      </div>
    </div>
  )
}
