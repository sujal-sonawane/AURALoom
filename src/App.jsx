import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { PlayerBar } from './components/PlayerBar'
import { PlaylistDetail } from './components/PlaylistDetail'
import { PlaylistPanel } from './components/PlaylistPanel'
import { SongLibrary } from './components/SongLibrary'
import { AddToPlaylistModal } from './components/modals/AddToPlaylistModal'
import { DeletePlaylistModal } from './components/modals/DeletePlaylistModal'
import { PlaylistFormModal } from './components/modals/PlaylistFormModal'
import { Button } from './components/ui/Button'
import { usePlayer } from './hooks/usePlayer'
import { usePlaylists } from './hooks/usePlaylists'
import { useSongs } from './hooks/useSongs'
import { extractGenres, filterSongs, getPlaylistDetails } from './utils/playlistUtils'

function KadenceBrandMark() {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundImage: 'linear-gradient(135deg, #ff6b4a, #ff3b5c)',
        }}
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-black ring-2 ring-white/80" />
      </div>
      <div className="flex items-baseline gap-2 min-w-0">
        <h1 className="truncate font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
          Kadence
        </h1>
        <span className="hidden text-[11px] font-medium uppercase tracking-widest text-zinc-500 sm:inline">
          Studio
        </span>
      </div>
    </div>
  )
}

export function App() {
  const { songs, songsById, isLoading, error, retry } = useSongs()
  const {
    playlists,
    activePlaylistId,
    activePlaylist,
    setActivePlaylistId,
    createNewPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSong,
    removeSong,
    reorderSong,
  } = usePlaylists()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [mobileTab, setMobileTab] = useState('library')

  const [playlistModal, setPlaylistModal] = useState({
    isOpen: false,
    mode: 'create',
    playlist: null,
  })
  const [playlistToDelete, setPlaylistToDelete] = useState(null)
  const [songForModal, setSongForModal] = useState(null)

  const genres = useMemo(() => extractGenres(songs), [songs])
  const filteredSongs = useMemo(
    () => filterSongs(songs, searchQuery, selectedGenre),
    [songs, searchQuery, selectedGenre],
  )

  const fallbackQueueIds = useMemo(() => songs.map((song) => song.id), [songs])
  const player = usePlayer({ songsById, playlists, fallbackQueueIds })

  const activePlaylistStats = useMemo(
    () => getPlaylistDetails(activePlaylist, songsById),
    [activePlaylist, songsById],
  )

  const deleteTargetCount = useMemo(
    () => getPlaylistDetails(playlistToDelete, songsById).songCount,
    [playlistToDelete, songsById],
  )

  const handleOpenCreateModal = () => {
    setPlaylistModal({ isOpen: true, mode: 'create', playlist: null })
  }

  const handleOpenRenameModal = (playlist) => {
    setPlaylistModal({ isOpen: true, mode: 'rename', playlist })
  }

  const handleSubmitPlaylistForm = (name) => {
    if (playlistModal.mode === 'rename' && playlistModal.playlist) {
      return renamePlaylist(playlistModal.playlist.id, name)
    }
    return createNewPlaylist(name)
  }

  const handlePlayFromLibrary = (song) => {
    const queueIds =
      filteredSongs.length > 0 ? filteredSongs.map((item) => item.id) : fallbackQueueIds
    player.playSong(song.id, {
      type: 'library',
      songIds: queueIds,
      label: selectedGenre === 'All' ? 'Song Library' : `${selectedGenre} Library`,
    })
  }

  const handlePlayFromPlaylist = (song, playlist) => {
    player.playSong(song.id, {
      type: 'playlist',
      playlistId: playlist.id,
    })
  }

  const handlePlayPlaylist = (playlist, playlistSongs) => {
    const firstSong = playlistSongs[0]
    if (!firstSong) return
    player.playSong(firstSong.id, {
      type: 'playlist',
      playlistId: playlist.id,
    })
  }

  const handleQuickAddToActive = (song) => {
    if (!activePlaylist) {
      setSongForModal(song)
      return
    }
    addSong(activePlaylist.id, song.id)
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white">
      {/* Global Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-black/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-3 py-3 sm:px-5">
          <KadenceBrandMark />

          <Button variant="primary" size="sm" onClick={handleOpenCreateModal}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Playlist</span>
          </Button>
        </div>
      </header>

      {/* Spotify-inspired Multi-Panel Studio Canvas */}
      <main className="mx-auto max-w-[1600px] px-2 pt-1 pb-28 sm:px-3 sm:pb-24">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[276px_minmax(0,1fr)] lg:items-start">
          {/* Left Rail: Playlists Library */}
          <PlaylistPanel
            playlists={playlists}
            songsById={songsById}
            activePlaylistId={activePlaylistId}
            onSelectPlaylist={(id) => {
              setActivePlaylistId(id)
              setMobileTab('playlist')
            }}
            onOpenCreate={handleOpenCreateModal}
            onOpenRename={handleOpenRenameModal}
            onOpenDelete={setPlaylistToDelete}
          />

          <div className="min-w-0 space-y-2">
            {/* Mobile & Tablet Switcher (< 1024px) */}
            <div
              className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#121215] p-1.5 lg:hidden"
              role="tablist"
              aria-label="Workspace sections"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'library'}
                onClick={() => setMobileTab('library')}
                className={`rounded-full px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mobileTab === 'library'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Library ({songs.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'playlist'}
                onClick={() => setMobileTab('playlist')}
                className={`truncate rounded-full px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mobileTab === 'playlist'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {activePlaylist
                  ? `${activePlaylist.name} (${activePlaylistStats.songCount})`
                  : 'Playlist (0)'}
              </button>
            </div>

            {/* Center Stage (Active Playlist Hero + Tracks) & Right Catalog (Song Library) */}
            <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div
                className={
                  mobileTab === 'playlist'
                    ? 'block min-w-0 lg:order-1'
                    : 'hidden lg:block lg:order-1 min-w-0'
                }
              >
                <PlaylistDetail
                  playlist={activePlaylist}
                  songsById={songsById}
                  currentSongId={player.currentSongId}
                  isPlaying={player.isPlaying}
                  onPlaySong={handlePlayFromPlaylist}
                  onPlayPlaylist={handlePlayPlaylist}
                  onRemoveSong={removeSong}
                  onReorderSong={reorderSong}
                  onRenamePlaylist={handleOpenRenameModal}
                  onDeletePlaylist={setPlaylistToDelete}
                  onOpenCreatePlaylist={handleOpenCreateModal}
                  onBrowseLibrary={() => setMobileTab('library')}
                />
              </div>

              <div
                className={
                  mobileTab === 'library'
                    ? 'block min-w-0 lg:order-2'
                    : 'hidden lg:block lg:order-2 min-w-0'
                }
              >
                <SongLibrary
                  songs={songs}
                  filteredSongs={filteredSongs}
                  genres={genres}
                  searchQuery={searchQuery}
                  selectedGenre={selectedGenre}
                  onSearchChange={setSearchQuery}
                  onGenreChange={setSelectedGenre}
                  onResetFilters={() => {
                    setSearchQuery('')
                    setSelectedGenre('All')
                  }}
                  isLoading={isLoading}
                  error={error}
                  onRetry={retry}
                  activePlaylist={activePlaylist}
                  currentSongId={player.currentSongId}
                  isPlaying={player.isPlaying}
                  onPlaySong={handlePlayFromLibrary}
                  onQuickAdd={handleQuickAddToActive}
                  onOpenAddToModal={setSongForModal}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Now Playing Bar */}
      <PlayerBar
        currentSong={player.currentSong}
        isPlaying={player.isPlaying}
        elapsedSeconds={player.elapsedSeconds}
        hasQueue={player.hasQueue}
        queueLabel={player.queueLabel}
        onTogglePlay={player.togglePlay}
        onPrevious={player.playPrevious}
        onNext={player.playNext}
      />

      {/* Modals */}
      <PlaylistFormModal
        isOpen={playlistModal.isOpen}
        mode={playlistModal.mode}
        initialName={playlistModal.playlist?.name || ''}
        playlistId={playlistModal.playlist?.id || null}
        existingPlaylists={playlists}
        onClose={() => setPlaylistModal({ isOpen: false, mode: 'create', playlist: null })}
        onSubmit={handleSubmitPlaylistForm}
      />

      <DeletePlaylistModal
        playlist={playlistToDelete}
        songCount={deleteTargetCount}
        onClose={() => setPlaylistToDelete(null)}
        onConfirm={deletePlaylist}
      />

      <AddToPlaylistModal
        song={songForModal}
        playlists={playlists}
        onClose={() => setSongForModal(null)}
        onAddSongToPlaylist={addSong}
        onCreatePlaylistWithSong={(name, songId) => createNewPlaylist(name, [songId])}
      />
    </div>
  )
}

export default App
