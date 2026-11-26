import { ListMusic, Plus } from 'lucide-react'
import { getPlaylistDetails } from '../utils/playlistUtils'
import { PlaylistCard } from './PlaylistCard'
import { Button } from './ui/Button'
import { EmptyState } from './ui/EmptyState'

/**
 * Playlists collection panel: vertical sidebar on desktop, responsive strip/grid on tablet & mobile.
 */
export function PlaylistPanel({
  playlists,
  songsById,
  activePlaylistId,
  onSelectPlaylist,
  onOpenCreate,
  onOpenRename,
  onOpenDelete,
}) {
  return (
    <section
      aria-label="Playlists"
      className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5 sm:p-4 min-w-0"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="text-sm font-semibold tracking-tight text-slate-100">Playlists</h2>
          <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300 tabular-nums">
            {playlists.length}
          </span>
        </div>
        <Button variant="subtle" size="xs" onClick={onOpenCreate}>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          New
        </Button>
      </div>

      {playlists.length === 0 ? (
        <EmptyState
          compact
          icon={ListMusic}
          title="No playlists yet"
          description="Create a playlist to collect and sequence your favorite songs."
          action={
            <Button variant="primary" size="sm" onClick={onOpenCreate}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Create Playlist
            </Button>
          }
        />
      ) : (
        <div className="flex gap-2.5 overflow-x-auto pb-1 custom-scrollbar md:flex-col md:overflow-x-visible md:overflow-y-auto md:max-h-[calc(100vh-230px)] md:pr-1 md:pb-0">
          {playlists.map((playlist) => {
            const { songCount, totalSeconds } = getPlaylistDetails(playlist, songsById)
            return (
              <div key={playlist.id} className="w-[248px] shrink-0 md:w-full">
                <PlaylistCard
                  playlist={playlist}
                  songCount={songCount}
                  totalSeconds={totalSeconds}
                  isActive={playlist.id === activePlaylistId}
                  onSelect={onSelectPlaylist}
                  onRename={onOpenRename}
                  onDelete={onOpenDelete}
                />
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
