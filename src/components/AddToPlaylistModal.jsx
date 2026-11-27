import { useState } from 'react'
import { Check, ListMusic, Plus } from 'lucide-react'
import { formatSongDuration } from '../utils/formatDuration'
import {
  MAX_PLAYLIST_NAME_LENGTH,
  getPlaylistStats,
  hasSongInPlaylist,
  validatePlaylistName,
} from '../utils/playlistUtils'
import { Button } from './Button'
import { Input } from './Input'
import { Modal } from './Modal'
import { PlaylistCollage } from './TrackArtwork'

function AddToPlaylistBody({
  song,
  playlists,
  songsById,
  onClose,
  onAddSongToPlaylist,
  onCreatePlaylistWithSong,
}) {
  const [newName, setNewName] = useState('')
  const [error, setError] = useState('')

  const handleCreateAndAdd = (event) => {
    event.preventDefault()
    const validationError = validatePlaylistName(newName, playlists)
    if (validationError) {
      setError(validationError)
      return
    }

    const result = onCreatePlaylistWithSong(newName, song.id)
    if (result && !result.ok) {
      setError(result.error || 'Could not create playlist.')
      return
    }

    setNewName('')
    setError('')
    onClose()
  }

  return (
    <div className="space-y-4">
      {playlists.length > 0 ? (
        <div className="max-h-60 divide-y divide-hairline overflow-y-auto border-y border-hairline aural-scrollbar">
          {playlists.map((playlist) => {
            const alreadyInPlaylist = hasSongInPlaylist(playlist, song.id)
            const { songs } = getPlaylistStats(playlist, songsById)

            return (
              <button
                key={playlist.id}
                type="button"
                disabled={alreadyInPlaylist}
                onClick={() => onAddSongToPlaylist(playlist.id, song.id)}
                className={`flex w-full items-center justify-between gap-3 px-2 py-2.5 text-left transition-colors ${
                  alreadyInPlaylist
                    ? 'opacity-65 cursor-not-allowed'
                    : 'hover:bg-surface-raised cursor-pointer'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <PlaylistCollage songs={songs} size="xs" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-bone">{playlist.name}</p>
                    <p className="text-xs text-muted">
                      {playlist.songIds.length}{' '}
                      {playlist.songIds.length === 1 ? 'song' : 'songs'}
                    </p>
                  </div>
                </div>

                {alreadyInPlaylist ? (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Added
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-hairline px-2.5 py-1 text-xs font-medium text-bone">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add
                  </span>
                )}
              </button>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-lg border border-hairline bg-ink/50 p-4 text-center">
          <ListMusic className="mb-2 h-5 w-5 text-muted" aria-hidden="true" />
          <p className="text-xs font-medium text-bone">No playlists yet</p>
          <p className="mt-0.5 text-xs text-muted">
            Create your first playlist below to save &ldquo;{song.title}&rdquo;.
          </p>
        </div>
      )}

      <form onSubmit={handleCreateAndAdd} className="pt-1" noValidate>
        <div className="flex items-start gap-2">
          <Input
            id="quick-create-playlist-input"
            label={playlists.length === 0 ? 'Create playlist' : 'Or create a new playlist'}
            placeholder="e.g. Late Hours"
            value={newName}
            onChange={(event) => {
              setNewName(event.target.value)
              if (error) setError('')
            }}
            error={error}
            maxLength={MAX_PLAYLIST_NAME_LENGTH}
          />
          <Button type="submit" variant="primary" size="md" className="mt-[22px]">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Create
          </Button>
        </div>
      </form>
    </div>
  )
}

/**
 * Modal chooser for adding a song to any playlist while blocking duplicates.
 */
export function AddToPlaylistModal({
  song,
  playlists,
  songsById = {},
  onClose,
  onAddSongToPlaylist,
  onCreatePlaylistWithSong,
}) {
  return (
    <Modal
      isOpen={Boolean(song)}
      onClose={onClose}
      title="Add to playlist"
      description={
        song
          ? `${song.title} · ${song.artist} (${formatSongDuration(song.duration)})`
          : undefined
      }
      footer={
        <Button variant="secondary" onClick={onClose}>
          Done
        </Button>
      }
    >
      {song && (
        <AddToPlaylistBody
          key={song.id}
          song={song}
          playlists={playlists}
          songsById={songsById}
          onClose={onClose}
          onAddSongToPlaylist={onAddSongToPlaylist}
          onCreatePlaylistWithSong={onCreatePlaylistWithSong}
        />
      )}
    </Modal>
  )
}
