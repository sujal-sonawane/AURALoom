import { ListMusic, Plus } from 'lucide-react'
import { useMusic } from '../hooks/useMusic'
import { getPlaylistStats } from '../utils/playlistUtils'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PlaylistCard } from '../components/PlaylistCard'

/**
 * Curated playlists grid anchored by 2x2 cover collages.
 */
export function PlaylistsView() {
  const {
    playlists,
    songsById,
    selectedPlaylistId,
    openPlaylist,
    openCreatePlaylistModal,
    openRenamePlaylistModal,
    openDeletePlaylistModal,
  } = useMusic()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-bone sm:text-3xl">
            Your playlists
          </h1>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Personal track collections saved automatically in your browser.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={openCreatePlaylistModal}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create playlist
        </Button>
      </div>

      {playlists.length === 0 ? (
        <EmptyState
          icon={ListMusic}
          title="No playlists yet"
          description="Create a playlist to collect tracks from the catalogue and arrange their order."
          action={
            <Button variant="primary" size="md" onClick={openCreatePlaylistModal}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Create playlist
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.map((playlist) => {
            const { songs, songCount, totalSeconds } = getPlaylistStats(playlist, songsById)
            return (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                songs={songs}
                songCount={songCount}
                totalSeconds={totalSeconds}
                isSelected={playlist.id === selectedPlaylistId}
                onOpen={openPlaylist}
                onRename={openRenamePlaylistModal}
                onDelete={openDeletePlaylistModal}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
