import { useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Clock3,
  ListMusic,
  Pencil,
  Play,
  Plus,
  Trash2,
  X,
} from 'lucide-react'
import { getPlaylistHeroGradient } from '../utils/artwork'
import { formatPlaylistSummary } from '../utils/formatters'
import { getPlaylistDetails } from '../utils/playlistUtils'
import { SongRow } from './SongRow'
import { PlaylistCover } from './TrackArtwork'
import { Button } from './ui/Button'
import { EmptyState } from './ui/EmptyState'

/**
 * Spotify-style active playlist showcase with gradient hero banner, mosaic cover, and tracklist.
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
        className="flex flex-col justify-center rounded-xl bg-[#121215] p-4 sm:p-6 min-w-0 lg:h-[calc(100vh-144px)]"
      >
        <EmptyState
          icon={ListMusic}
          title="No playlist selected"
          description="Create a playlist to curate tracks, sequence the running order, and see total duration."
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
  const heroGradient = getPlaylistHeroGradient(songs)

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
      className="flex flex-col overflow-hidden rounded-xl bg-[#121215] min-w-0 lg:h-[calc(100vh-144px)]"
    >
      {/* Dynamic Atmospheric Playlist Hero Banner */}
      <div
        className="px-4 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5"
        style={{ backgroundImage: heroGradient }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-5">
          <PlaylistCover songs={songs} size="hero" className="mx-auto sm:mx-0" />

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
              Playlist
            </p>
            <h2 className="mt-1 truncate font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl xl:text-4xl">
              {playlist.name}
            </h2>
            <p className="mt-1.5 text-xs font-medium text-zinc-200/90 tabular-nums sm:text-sm">
              {summary}
            </p>
          </div>
        </div>

        {/* Action Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Button
              variant="brand"
              size="icon-lg"
              disabled={songs.length === 0}
              onClick={() => onPlayPlaylist(playlist, songs)}
              aria-label={`Play ${playlist.name}`}
              title={`Play ${playlist.name}`}
              className="hover:scale-105"
            >
              <Play className="h-5 w-5 translate-x-[1px] fill-current" aria-hidden="true" />
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => onRenamePlaylist(playlist)}
              aria-label={`Rename ${playlist.name}`}
              title="Rename playlist"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Rename
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onDeletePlaylist(playlist)}
              aria-label={`Delete ${playlist.name}`}
              title="Delete playlist"
              className="h-8 w-8 text-zinc-300 hover:bg-rose-500/20 hover:text-rose-300"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {songs.length > 1 && (
            <span className="hidden text-[11px] text-zinc-400 sm:inline">
              Drag rows or use arrows to reorder
            </span>
          )}
        </div>
      </div>

      {/* Tracklist Body */}
      <div className="flex flex-1 flex-col min-h-0 px-2 pb-4 sm:px-4">
        {songs.length === 0 ? (
          <div className="px-2 pt-2">
            <EmptyState
              icon={ListMusic}
              title="This playlist is empty"
              description="Add tracks from the Song Library to start building this playlist."
              action={
                onBrowseLibrary ? (
                  <Button variant="primary" size="sm" onClick={onBrowseLibrary} className="lg:hidden">
                    Browse Song Library
                  </Button>
                ) : null
              }
            />
          </div>
        ) : (
          <>
            {/* Minimal Table Header */}
            <div
              className="mb-1.5 hidden shrink-0 items-center justify-between border-b border-white/[0.07] px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 md:flex"
              aria-hidden="true"
            >
              <div className="flex items-center gap-3">
                <span className="w-4" />
                <span className="w-5 text-center">#</span>
                <span>Title</span>
              </div>
              <div className="flex items-center gap-3 pr-25">
                <Clock3 className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="flex-1 space-y-0.5 lg:overflow-y-auto lg:pr-1 custom-scrollbar">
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
                        className="hover:bg-rose-500/15 hover:text-rose-300"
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
      </div>
    </section>
  )
}
