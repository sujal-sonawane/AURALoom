import { useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ListMusic,
  Pencil,
  Play,
  Plus,
  Trash2,
  X,
} from 'lucide-react'
import { formatPlaylistSummary } from '../utils/formatters'
import { getPlaylistDetails } from '../utils/playlistUtils'
import { SongRow } from './SongRow'
import { Button } from './ui/Button'
import { EmptyState } from './ui/EmptyState'

/**
 * Active playlist workspace showing track counts, duration summary, reorder controls, and songs.
 */
export function PlaylistDetail({
  playlist,
  songsById,
  currentSongId,
  isPlaying,
  onPlaySong,
  onPlayPlaylist,
  onRemoveSong,
  onReorderSong,
  onRenamePlaylist,
  onDeletePlaylist,
  onOpenCreatePlaylist,
  onBrowseLibrary,
}) {
  const [draggedIndex, setDraggedIndex] = useState(null)
  const [dragOverIndex, setDragOverIndex] = useState(null)

  if (!playlist) {
    return (
      <section
        aria-label="Playlist Details"
        className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5 sm:p-4 min-w-0"
      >
        <EmptyState
          icon={ListMusic}
          title="No playlist selected"
          description="Create a playlist to group tracks, reorder playback sequence, and track total runtime."
          action={
            <Button variant="primary" size="sm" onClick={onOpenCreatePlaylist}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Create Playlist
            </Button>
          }
        />
      </section>
    )
  }

  const { songs, songCount, totalSeconds } = getPlaylistDetails(playlist, songsById)
  const summary = formatPlaylistSummary(songCount, totalSeconds)

  const handleDragStart = (event, index) => {
    setDraggedIndex(index)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
  }

  const handleDragOver = (event, index) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) {
      setDragOverIndex(index)
    }
  }

  const handleDrop = (event, targetIndex) => {
    event.preventDefault()
    const sourceIndex =
      draggedIndex !== null ? draggedIndex : Number(event.dataTransfer.getData('text/plain'))

    if (Number.isInteger(sourceIndex) && sourceIndex !== targetIndex) {
      onReorderSong(playlist.id, sourceIndex, targetIndex)
    }

    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <section
      aria-label="Active Playlist Details"
      className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5 sm:p-4 min-w-0"
    >
      {/* Playlist Header */}
      <div className="mb-3.5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3.5">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            Active Playlist
          </p>
          <h2 className="mt-0.5 truncate text-base font-bold text-slate-100 sm:text-lg">
            {playlist.name}
          </h2>
          <p className="mt-0.5 text-xs text-slate-400 tabular-nums">{summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <Button
            variant="primary"
            size="sm"
            disabled={songs.length === 0}
            onClick={() => onPlayPlaylist(playlist, songs)}
            aria-label={`Play ${playlist.name}`}
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            Play
          </Button>
          <Button
            variant="secondary"
            size="icon-sm"
            onClick={() => onRenamePlaylist(playlist)}
            aria-label={`Rename ${playlist.name}`}
            title="Rename playlist"
            className="h-8 w-8"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button
            variant="danger"
            size="icon-sm"
            onClick={() => onDeletePlaylist(playlist)}
            aria-label={`Delete ${playlist.name}`}
            title="Delete playlist"
            className="h-8 w-8"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Track List */}
      {songs.length === 0 ? (
        <EmptyState
          icon={ListMusic}
          title="This playlist is empty"
          description="Use the + Add button on any song in the library to build this playlist."
          action={
            onBrowseLibrary ? (
              <Button variant="secondary" size="sm" onClick={onBrowseLibrary} className="lg:hidden">
                Browse Song Library
              </Button>
            ) : null
          }
        />
      ) : (
        <>
          <p className="mb-2 hidden text-[11px] text-slate-500 sm:block">
            Drag rows or use the arrow buttons to reorder tracks.
          </p>
          <div className="flex-1 space-y-2 md:max-h-[calc(100vh-355px)] md:overflow-y-auto md:pr-1 lg:max-h-[calc(100vh-335px)] custom-scrollbar">
            {songs.map((song, index) => (
              <SongRow
                key={song.id}
                song={song}
                index={index}
                showTrackNumber
                showDragHandle
                draggable
                isDragging={draggedIndex === index}
                isDragOver={dragOverIndex === index && draggedIndex !== index}
                onDragStart={(event) => handleDragStart(event, index)}
                onDragOver={(event) => handleDragOver(event, index)}
                onDrop={(event) => handleDrop(event, index)}
                onDragEnd={handleDragEnd}
                isActiveTrack={currentSongId === song.id}
                isPlaying={isPlaying}
                onPlay={(selectedSong) => onPlaySong(selectedSong, playlist)}
                actions={
                  <div className="flex items-center gap-0.5">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      disabled={index === 0}
                      onClick={() => onReorderSong(playlist.id, index, index - 1)}
                      aria-label={`Move ${song.title} up`}
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      disabled={index === songs.length - 1}
                      onClick={() => onReorderSong(playlist.id, index, index + 1)}
                      aria-label={`Move ${song.title} down`}
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onRemoveSong(playlist.id, song.id)}
                      aria-label={`Remove ${song.title} from ${playlist.name}`}
                      title="Remove from playlist"
                      className="text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                }
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
