import { ArrowDown, ArrowLeft, ArrowUp, ListMusic, Pencil, Play, Trash2, X } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import { formatPlaylistSummary } from '../utils/formatDuration'
import { getPlaylistStats } from '../utils/playlistUtils'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { SongRow } from '../components/SongRow'
import { TrackArtwork } from '../components/TrackArtwork'

/**
 * Playlist detail screen with rename/delete/play-all controls and accessible up/down reordering.
 */
export function PlaylistDetailView() {
  const {
    selectedPlaylist,
    songsById,
    navigateTo,
    openRenamePlaylistModal,
    openDeletePlaylistModal,
    playPlaylist,
    playSongFromPlaylist,
    currentSongId,
    isPlaying,
    removeSongFromPlaylist,
    moveSongUp,
    moveSongDown,
  } = useMusic()

  if (!selectedPlaylist) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" size="sm" onClick={() => navigateTo('playlists')}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to playlists
        </Button>

        <EmptyState
          icon={ListMusic}
          title="Playlist not found"
          description="Select or create a playlist to view and arrange its tracks."
          action={
            <Button variant="primary" size="sm" onClick={() => navigateTo('playlists')}>
              Go to Your Playlists
            </Button>
          }
        />
      </div>
    )
  }

  const { songs, songCount, totalSeconds } = getPlaylistStats(selectedPlaylist, songsById)
  const summary = formatPlaylistSummary(songCount, totalSeconds)

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" size="sm" onClick={() => navigateTo('playlists')}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All playlists
        </Button>
      </div>

      {/* Playlist Header */}
      <section className="rounded-2xl border border-[rgba(245,242,236,0.10)] bg-[#191B23] p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <TrackArtwork
            seed={`${selectedPlaylist.id}-${selectedPlaylist.name}`}
            size="hero"
            className="mx-auto sm:mx-0"
          />

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B8A6FF]">
              Playlist
            </p>
            <h1 className="mt-1 truncate font-editorial text-2xl font-bold text-[#F5F2EC] sm:text-3xl">
              {selectedPlaylist.name}
            </h1>
            <p className="mt-1.5 text-sm text-[#A8AAB5] tabular-nums">{summary}</p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <Button
                variant="primary"
                size="md"
                disabled={songs.length === 0}
                onClick={() => playPlaylist(selectedPlaylist)}
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Play all
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => openRenamePlaylistModal(selectedPlaylist)}
                aria-label={`Rename ${selectedPlaylist.name}`}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Rename
              </Button>
              <Button
                variant="danger"
                size="md"
                onClick={() => openDeletePlaylistModal(selectedPlaylist)}
                aria-label={`Delete ${selectedPlaylist.name}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ordered Tracks */}
      {songs.length === 0 ? (
        <EmptyState
          icon={ListMusic}
          title="Make room for a new mood."
          description="This playlist has no tracks yet. Browse the Song Library to weave songs into this collection."
          action={
            <Button variant="primary" size="md" onClick={() => navigateTo('library')}>
              Browse Song Library
            </Button>
          }
        />
      ) : (
        <section aria-label="Playlist tracks" className="space-y-2">
          {songs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              index={index}
              showTrackNumber
              isActiveTrack={currentSongId === song.id}
              isPlaying={isPlaying}
              onPlay={(selected) => playSongFromPlaylist(selected.id, selectedPlaylist.id)}
              actions={
                <div className="flex items-center gap-0.5">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={index === 0}
                    onClick={() => moveSongUp(selectedPlaylist.id, index)}
                    aria-label={`Move ${song.title} up`}
                    title="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={index === songs.length - 1}
                    onClick={() => moveSongDown(selectedPlaylist.id, index)}
                    aria-label={`Move ${song.title} down`}
                    title="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => removeSongFromPlaylist(selectedPlaylist.id, song.id)}
                    aria-label={`Remove ${song.title} from ${selectedPlaylist.name}`}
                    title="Remove from playlist"
                    className="hover:bg-rose-500/15 hover:text-rose-300"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              }
            />
          ))}
        </section>
      )}
    </div>
  )
}
