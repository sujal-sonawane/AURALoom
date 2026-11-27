import { Pencil, Trash2 } from 'lucide-react'
import { formatPlaylistSummary } from '../utils/formatters'
import { PlaylistCover } from './TrackArtwork'
import { Button } from './ui/Button'

/**
 * Spotify-style borderless playlist row with 2x2 mosaic artwork, track count summary, and edit actions.
 */
export function PlaylistCard({
  playlist,
  songs = [],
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
      className={`group flex items-center justify-between gap-2 rounded-lg transition-colors min-w-0 ${
        compact ? 'p-1.5' : 'p-2'
      } ${isActive ? 'bg-white/[0.11]' : 'hover:bg-white/[0.06]'}`}
    >
      <button
        type="button"
        onClick={() => onSelect(playlist.id)}
        aria-pressed={isActive}
        className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6e4a] rounded-md"
      >
        <PlaylistCover songs={songs} size="md" />
        <div className="min-w-0 flex-1">
          <p
            className={`truncate text-sm font-semibold ${
              isActive ? 'text-[#ff7654]' : 'text-white'
            }`}
          >
            {playlist.name}
          </p>
          <p className="truncate text-xs text-zinc-400 tabular-nums">
            Playlist · {summary}
          </p>
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-0.5 opacity-80 transition-opacity group-hover:opacity-100">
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
          className="hover:text-rose-300 hover:bg-rose-500/15"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
