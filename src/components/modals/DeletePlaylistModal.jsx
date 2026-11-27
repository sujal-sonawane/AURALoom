import { AlertTriangle } from 'lucide-react'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

/**
 * Confirmation modal before permanently deleting a playlist.
 */
export function DeletePlaylistModal({ playlist, songCount = 0, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(playlist)}
      onClose={onClose}
      title="Delete Playlist"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="danger-solid"
            onClick={() => {
              if (playlist) {
                onConfirm(playlist.id)
              }
              onClose()
            }}
          >
            Delete Playlist
          </Button>
        </>
      }
    >
      {playlist && (
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-300">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 text-sm text-zinc-300">
            <p>
              Delete{' '}
              <span className="font-semibold text-white">&ldquo;{playlist.name}&rdquo;</span> from
              your playlists?
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {songCount === 0
                ? 'This playlist has no songs.'
                : `This removes ${songCount} ${
                    songCount === 1 ? 'song' : 'songs'
                  } from this playlist. Your library songs remain untouched.`}
            </p>
          </div>
        </div>
      )}
    </Modal>
  )
}
