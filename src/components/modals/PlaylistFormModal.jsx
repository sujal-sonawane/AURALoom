import { useEffect, useRef, useState } from 'react'
import { validatePlaylistName } from '../../utils/playlistUtils'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'

function PlaylistFormBody({
  initialName,
  playlistId,
  existingPlaylists,
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState(initialName)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
      inputRef.current?.select()
    }, 10)
    return () => window.clearTimeout(timer)
  }, [])

  const handleChange = (event) => {
    const nextValue = event.target.value
    setName(nextValue)
    if (error) {
      setError(validatePlaylistName(nextValue, existingPlaylists, playlistId))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationError = validatePlaylistName(name, existingPlaylists, playlistId)
    if (validationError) {
      setError(validationError)
      return
    }

    const result = onSubmit(name)
    if (result && !result.ok) {
      setError(result.error || 'Could not save playlist.')
      return
    }

    onClose()
  }

  return (
    <form id="playlist-form" onSubmit={handleSubmit} noValidate>
      <Input
        ref={inputRef}
        id="playlist-name-input"
        label="Playlist Name"
        placeholder="e.g. Weekend Roadtrip"
        value={name}
        onChange={handleChange}
        onClear={() => {
          setName('')
          setError('')
        }}
        error={error}
        maxLength={60}
      />
    </form>
  )
}

/**
 * Modal dialog for creating a new playlist or renaming an existing one.
 */
export function PlaylistFormModal({
  isOpen,
  mode = 'create',
  initialName = '',
  playlistId = null,
  existingPlaylists = [],
  onClose,
  onSubmit,
}) {
  const isRename = mode === 'rename'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isRename ? 'Rename Playlist' : 'Create New Playlist'}
      description={
        isRename
          ? 'Choose a unique name for this playlist.'
          : 'Playlist names are required and must be unique.'
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" form="playlist-form">
            {isRename ? 'Save Name' : 'Create Playlist'}
          </Button>
        </>
      }
    >
      {isOpen && (
        <PlaylistFormBody
          key={`${mode}-${playlistId || 'new'}`}
          initialName={initialName}
          playlistId={playlistId}
          existingPlaylists={existingPlaylists}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  )
}
