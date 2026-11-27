import { AlertTriangle } from 'lucide-react'
import { Button } from './Button'
import { Modal } from './Modal'

/**
 * Confirmation modal required before deleting a playlist.
 */
export function ConfirmDeleteModal({ playlist, songCount = 0, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(playlist)}
      onClose={onClose}
      title="Delete playlist"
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
            Delete playlist
          </Button>
        </>
      }
    >
      {playlist && (
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/15 text-rose-300">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 text-sm text-[#F5F2EC]">
            <p>
              Are you sure you want to delete{' '}
              <span className="font-semibold">&ldquo;{playlist.name}&rdquo;</span>?
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#A8AAB5]">
              {songCount === 0
                ? 'This playlist is currently empty.'
                : `This removes ${songCount} ${
                    songCount === 1 ? 'track' : 'tracks'
                  } from this playlist. Your Song Library remains untouched.`}
            </p>
          </div>
        </div>
      )}
    </Modal>
  )
}
