import { useState } from 'react'
import { Check, ListMusic, Plus } from 'lucide-react'
import { formatDuration } from '../../utils/formatters'
import { validatePlaylistName } from '../../utils/playlistUtils'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'

function AddToPlaylistBody({
  song,
  playlists,
  onClose,
  onAddSongToPlaylist,
  onCreatePlaylistWithSong,
}) {
  const [newName, setNewName] = useState('')
  const [error, setError] = useState('')

  const handleQuickCreate = (event) => {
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
        <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1 custom-scrollbar">
          {playlists.map((playlist) => {
            const alreadyAdded = playlist.songIds.includes(song.id)
            return (
              <button
                key={playlist.id}
                type="button"
                disabled={alreadyAdded}
                onClick={() => onAddSongToPlaylist(playlist.id, song.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  alreadyAdded
                    ? 'bg-[#ff5a36]/15 text-[#ff8469] cursor-default'
                    : 'bg-white/[0.04] text-white hover:bg-white/[0.09] cursor-pointer'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ListMusic className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{playlist.name}</p>
                    <p className="text-xs text-zinc-400">
                      {playlist.songIds.length}{' '}
                      {playlist.songIds.length === 1 ? 'song' : 'songs'}
                    </p>
                  </div>
                </div>

                {alreadyAdded ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ff5a36] px-2.5 py-0.5 text-[11px] font-semibold text-black">
                    <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
                    Added
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add
                  </span>
                )}
              </button>
            )
          })}
        </div>
      ) : (
        <p className="rounded-xl bg-white/[0.04] p-3.5 text-center text-xs text-zinc-400">
          No playlists yet. Create one below to add this song.
        </p>
      )}

      <form onSubmit={handleQuickCreate} className="border-t border-white/[0.08] pt-3.5" noValidate>
        <div className="flex items-start gap-2">
          <Input
            id="quick-create-playlist"
            placeholder="Or create new playlist..."
            value={newName}
            onChange={(event) => {
              setNewName(event.target.value)
              if (error) setError('')
            }}
            error={error}
            maxLength={60}
          />
          <Button type="submit" variant="primary" size="md" className="mt-[1px]">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Create
          </Button>
        </div>
      </form>
    </div>
  )
}

/**
 * Modal picker allowing the user to add a song to any playlist (without duplicates)
 * or create a brand new playlist with that song right away.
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
      title="Add to Playlist"
      description={
        song ? `${song.title} · ${song.artist} (${formatDuration(song.duration)})` : undefined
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
