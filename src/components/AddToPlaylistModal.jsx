import { useState } from 'react'
import { Check, ListMusic, Plus } from 'lucide-react'
import { formatSongDuration } from '../utils/formatDuration'
import { hasSongInPlaylist, validatePlaylistName } from '../utils/playlistUtils'
import { Button } from './Button'
import { Input } from './Input'
import { Modal } from './Modal'
import { TrackArtwork } from './TrackArtwork'

function AddToPlaylistBody({
  song,
  playlists,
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
        <div className="max-h-56 space-y-2 overflow-y-auto pr-1 aural-scrollbar">
          {playlists.map((playlist) => {
            const alreadyInPlaylist = hasSongInPlaylist(playlist, song.id)

            return (
              <button
                key={playlist.id}
                type="button"
                disabled={alreadyInPlaylist}
                onClick={() => onAddSongToPlaylist(playlist.id, song.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  alreadyInPlaylist
                    ? 'border-[#A8D5C2]/30 bg-[#A8D5C2]/10 text-[#F5F2EC] cursor-not-allowed'
                    : 'border-[rgba(245,242,236,0.10)] bg-[#232632] text-[#F5F2EC] hover:border-[#FF765E]/50 cursor-pointer'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <TrackArtwork seed={`${playlist.id}-${playlist.name}`} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{playlist.name}</p>
                    <p className="text-xs text-[#A8AAB5]">
                      {playlist.songIds.length}{' '}
                      {playlist.songIds.length === 1 ? 'song' : 'songs'}
                    </p>
                  </div>
                </div>

                {alreadyInPlaylist ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#A8D5C2]/20 px-2.5 py-1 text-xs font-semibold text-[#A8D5C2]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Added
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[rgba(245,242,236,0.12)] bg-[#191B23] px-2.5 py-1 text-xs font-medium text-[#F5F2EC]">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add
                  </span>
                )}
              </button>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-xl border border-[rgba(245,242,236,0.10)] bg-[#232632]/70 p-4 text-center">
          <ListMusic className="mb-2 h-5 w-5 text-[#B8A6FF]" aria-hidden="true" />
          <p className="text-xs font-medium text-[#F5F2EC]">No playlists yet</p>
          <p className="mt-0.5 text-xs text-[#A8AAB5]">
            Create your first playlist below to save &ldquo;{song.title}&rdquo;.
          </p>
        </div>
      )}

      <form
        onSubmit={handleCreateAndAdd}
        className="border-t border-[rgba(245,242,236,0.08)] pt-3.5"
        noValidate
      >
        <div className="flex items-start gap-2">
          <Input
            id="quick-create-playlist-input"
            label={playlists.length === 0 ? 'Create playlist' : 'Or create a new playlist'}
            placeholder="e.g. Midnight Signal"
            value={newName}
            onChange={(event) => {
              setNewName(event.target.value)
              if (error) setError('')
            }}
            error={error}
            maxLength={60}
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
          onClose={onClose}
          onAddSongToPlaylist={onAddSongToPlaylist}
          onCreatePlaylistWithSong={onCreatePlaylistWithSong}
        />
      )}
    </Modal>
  )
}
