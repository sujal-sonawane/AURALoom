import { ListMusic, Pencil, Trash2 } from 'lucide-react'
import { formatPlaylistSummary } from '../utils/formatters'
import { Button } from './ui/Button'

/**
 * Reusable playlist card displaying playlist metadata, selection state, and edit/delete controls.
 */
export function PlaylistCard({
  playlist,
  songCount,
  totalSeconds,
  isActive,
  onSelect,
  onRename,
  onDelete,
  compact = false,
}) {
  const summary = formatPlaylistSummary(songCount, totalSeconds)

  return (
    <div
      className={`group flex items-center justify-between gap-2 rounded-xl border transition-colors min-w-0 ${
        compact ? 'px-2.5 py-2' : 'px-3 py-2.5'
      } ${
        isActive
          ? 'border-emerald-500/50 bg-emerald-500/12 shadow-xs shadow-emerald-950/30'
          : 'border-slate-800/80 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/60'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(playlist.id)}
        aria-pressed={isActive}
        className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-lg"
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
            isActive
              ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-300'
              : 'border-slate-700/80 bg-slate-800 text-slate-400 group-hover:text-slate-200'
          }`}
        >
          <ListMusic className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p
            className={`truncate text-sm font-medium ${
              isActive ? 'text-emerald-100' : 'text-slate-100'
            }`}
          >
            {playlist.name}
          </p>
          <p className="truncate text-xs text-slate-400 tabular-nums">{summary}</p>
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-0.5">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onRename(playlist)}
          aria-label={`Rename ${playlist.name}`}
          title="Rename playlist"
          className="text-slate-400 hover:text-slate-100"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onDelete(playlist)}
          aria-label={`Delete ${playlist.name}`}
          title="Delete playlist"
          className="text-slate-400 hover:text-rose-300 hover:bg-rose-500/15"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
