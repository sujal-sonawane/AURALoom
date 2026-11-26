import { useMemo, useState } from 'react'
import { AudioWaveform, Plus } from 'lucide-react'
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

  // Modal state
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
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 text-slate-100">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-3 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-300">
              <AudioWaveform className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold tracking-tight text-slate-100 sm:text-lg">
                PulseDeck
              </h1>
              <p className="hidden text-xs text-slate-400 sm:block">
                Music Playlist Manager
              </p>
            </div>
          </div>

          <Button variant="primary" size="sm" onClick={handleOpenCreateModal}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Playlist</span>
          </Button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="mx-auto max-w-[1440px] px-3 pt-4 pb-28 sm:px-6 sm:pt-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[250px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)] lg:items-start lg:gap-5">
          {/* Playlists Sidebar (tablet & desktop) / Top strip (mobile) */}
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

          <div className="min-w-0 space-y-3">
            {/* Mobile & Tablet View Switcher (< 1024px) */}
            <div
              className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1 lg:hidden"
              role="tablist"
              aria-label="Workspace sections"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'library'}
                onClick={() => setMobileTab('library')}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mobileTab === 'library'
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Library ({songs.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === 'playlist'}
                onClick={() => setMobileTab('playlist')}
                className={`truncate rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mobileTab === 'playlist'
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {activePlaylist
                  ? `${activePlaylist.name} (${activePlaylistStats.songCount})`
                  : 'Playlist (0)'}
              </button>
            </div>

            {/* Library + Active Playlist 2-column split on Desktop */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
              <div className={mobileTab === 'library' ? 'block min-w-0' : 'hidden lg:block min-w-0'}>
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

              <div
                className={mobileTab === 'playlist' ? 'block min-w-0' : 'hidden lg:block min-w-0'}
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
            </div>
          </div>
        </div>
      </main>

      {/* Persistent Now Playing Bar */}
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
