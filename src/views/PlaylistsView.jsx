import { ListMusic, Plus } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import { getPlaylistStats } from '../utils/playlistUtils'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PlaylistCard } from '../components/PlaylistCard'

/**
 * Your Playlists overview grid with Create Playlist CTA and empty state.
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
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-editorial text-2xl font-bold text-[#F5F2EC] sm:text-3xl">
            Your Playlists
          </h1>
          <p className="mt-1 text-xs text-[#A8AAB5] sm:text-sm">
            Organize tracks into personal sets saved automatically in your browser.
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
          title="Make room for a new mood."
          description="You haven't created any playlists yet. Start one now and weave tracks from the Song Library."
          action={
            <Button variant="primary" size="md" onClick={openCreatePlaylistModal}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Create playlist
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {playlists.map((playlist) => {
            const { songCount, totalSeconds } = getPlaylistStats(playlist, songsById)
            return (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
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
