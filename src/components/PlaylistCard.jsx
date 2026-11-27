import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react'
import { formatPlaylistSummary } from '../utils/formatDuration'
import { Button } from './Button'
import { TrackArtwork } from './TrackArtwork'

/**
 * Reusable playlist card displaying woven artwork, title, track count, total duration, and actions.
 */
export function PlaylistCard({
  playlist,
  songCount,
  totalSeconds,
  isSelected = false,
  onOpen,
  onRename,
  onDelete,
}) {
  const summary = formatPlaylistSummary(songCount, totalSeconds)

  return (
    <article
      className={`group flex flex-col justify-between gap-3 rounded-2xl border p-4 transition-colors min-w-0 ${
        isSelected
          ? 'border-[#FF765E]/50 bg-[#232632]'
          : 'border-[rgba(245,242,236,0.10)] bg-[#191B23] hover:border-[rgba(245,242,236,0.22)]'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(playlist.id)}
        className="flex items-start gap-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E] rounded-xl min-w-0"
      >
        <TrackArtwork seed={`${playlist.id}-${playlist.name}`} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-editorial text-base font-semibold text-[#F5F2EC] group-hover:text-[#FF765E] transition-colors">
              {playlist.name}
            </h3>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[#A8AAB5] opacity-70 group-hover:opacity-100 group-hover:text-[#FF765E]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-1 text-xs text-[#A8AAB5] tabular-nums">{summary}</p>
        </div>
      </button>

      <div className="flex items-center justify-between gap-2 border-t border-[rgba(245,242,236,0.08)] pt-3">
        <Button variant="ghost" size="xs" onClick={() => onOpen(playlist.id)}>
          Open playlist
        </Button>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onRename(playlist)}
            aria-label={`Rename ${playlist.name}`}
            title="Rename playlist"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onDelete(playlist)}
            aria-label={`Delete ${playlist.name}`}
            title="Delete playlist"
            className="hover:bg-rose-500/15 hover:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  )
}
