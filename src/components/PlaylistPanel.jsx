import { Library, Plus } from 'lucide-react'
import { getPlaylistDetails } from '../utils/playlistUtils'
import { PlaylistCard } from './PlaylistCard'
import { Button } from './ui/Button'
import { EmptyState } from './ui/EmptyState'

/**
 * Spotify-style "Your Playlists" sidebar on tablet/desktop and sleek strip on mobile.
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
      className="flex flex-col rounded-xl bg-[#121215] p-3 sm:p-4 min-w-0 lg:h-[calc(100vh-144px)]"
    >
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <Library className="h-4.5 w-4.5 shrink-0 text-zinc-300" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold tracking-tight text-white">
            Your Playlists
          </h2>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-300 tabular-nums">
            {playlists.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onOpenCreate}
          aria-label="Create playlist"
          title="Create playlist"
          className="text-zinc-300 hover:bg-white/10 hover:text-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      {playlists.length === 0 ? (
        <EmptyState
          compact
          icon={Library}
          title="No playlists yet"
          description="Create your first playlist to start organizing tracks."
          action={
            <Button variant="primary" size="sm" onClick={onOpenCreate}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Create Playlist
            </Button>
          }
        />
      ) : (
        <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar md:flex-col md:gap-1 md:overflow-x-visible md:overflow-y-auto md:max-h-[calc(100vh-220px)] lg:flex-1 lg:max-h-none md:pr-0.5 md:pb-0">
          {playlists.map((playlist) => {
            const { songs, songCount, totalSeconds } = getPlaylistDetails(playlist, songsById)
            return (
              <div
                key={playlist.id}
                className={
                  playlists.length === 1 ? 'w-full' : 'w-[248px] shrink-0 md:w-full'
                }
              >
                <PlaylistCard
                  playlist={playlist}
                  songs={songs}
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
