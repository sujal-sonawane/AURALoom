import { Pencil, Trash2 } from 'lucide-react'
import { formatPlaylistSummary } from '../utils/formatDuration'
import { Button } from './Button'
import { PlaylistCollage } from './TrackArtwork'

/**
 * Editorial playlist tile anchored by a 2x2 collage of its first four tracks.
 */
export function PlaylistCard({
  playlist,
  songs = [],
  songCount,
  totalSeconds,
  isSelected = false,
  onOpen,
  onRename,
  onDelete,
}) {
  const summary = formatPlaylistSummary(songCount, totalSeconds)

  return (
    <article className="group flex flex-col gap-3 min-w-0">
      <button
        type="button"
        onClick={() => onOpen(playlist.id)}
        className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
      >
        <PlaylistCollage
          songs={songs}
          size="square"
          className={`transition-transform duration-200 group-hover:opacity-95 ${
            isSelected ? 'ring-2 ring-accent ring-offset-2 ring-offset-ink' : ''
          }`}
        />
      </button>

      <div className="flex items-start justify-between gap-2 min-w-0">
        <button
          type="button"
          onClick={() => onOpen(playlist.id)}
          className="min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          <h3
            className={`truncate text-sm font-semibold transition-colors ${
              isSelected ? 'text-accent' : 'text-bone group-hover:text-accent'
            }`}
          >
            {playlist.name}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted tabular-nums">{summary}</p>
        </button>

        <div className="flex shrink-0 items-center gap-0.5">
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
