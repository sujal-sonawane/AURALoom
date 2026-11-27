import { useMemo } from 'react'
import { AddToPlaylistModal } from './components/AddToPlaylistModal'
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal'
import { MobileNav } from './components/MobileNav'
import { PlayerBar } from './components/PlayerBar'
import { PlaylistFormModal } from './components/PlaylistFormModal'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { MusicProvider } from './context/MusicContext'
import { useMusic } from './hooks/useMusic'
import { getPlaylistStats } from './utils/playlistUtils'
import { LibraryView } from './views/LibraryView'
import { ListenView } from './views/ListenView'
import { PlaylistDetailView } from './views/PlaylistDetailView'
import { PlaylistsView } from './views/PlaylistsView'

function AppShell() {
  const {
    activeView,
    playlists,
    songsById,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSongToPlaylist,
    playlistModal,
    closePlaylistModal,
    deleteTargetPlaylist,
    closeDeletePlaylistModal,
    addModalSong,
    closeAddToPlaylistModal,
    currentSong,
    isPlaying,
    elapsedSeconds,
    hasQueue,
    queueLabel,
    togglePlay,
    playPrevious,
    playNext,
  } = useMusic()

  const deleteTargetCount = useMemo(
    () => getPlaylistStats(deleteTargetPlaylist, songsById).songCount,
    [deleteTargetPlaylist, songsById],
  )

  const handlePlaylistFormSubmit = (name) => {
    if (playlistModal.mode === 'rename' && playlistModal.playlist) {
      return renamePlaylist(playlistModal.playlist.id, name)
    }
    return createPlaylist(name)
  }

  return (
    <div className="min-h-screen flex flex-col bg-ink text-bone">
      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <div className="flex flex-1 flex-col min-w-0">
          <TopBar />

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-40 sm:px-6 md:px-10 md:py-8 md:pb-28">
            {activeView === 'listen' && <ListenView />}
            {activeView === 'library' && <LibraryView />}
            {activeView === 'playlists' && <PlaylistsView />}
            {activeView === 'playlist-detail' && <PlaylistDetailView />}
          </main>
        </div>
      </div>

      {/* Unified bottom dock keeps PlayerBar and MobileNav cleanly stacked */}
      <div className="fixed inset-x-0 bottom-0 z-40">
        <PlayerBar
          currentSong={currentSong}
          isPlaying={isPlaying}
          elapsedSeconds={elapsedSeconds}
          hasQueue={hasQueue}
          queueLabel={queueLabel}
          onTogglePlay={togglePlay}
          onPrevious={playPrevious}
          onNext={playNext}
        />
        <MobileNav />
      </div>

      {/* Shared Modals */}
      <PlaylistFormModal
        isOpen={playlistModal.isOpen}
        mode={playlistModal.mode}
        initialName={playlistModal.playlist?.name || ''}
        playlistId={playlistModal.playlist?.id || null}
        existingPlaylists={playlists}
        onClose={closePlaylistModal}
        onSubmit={handlePlaylistFormSubmit}
      />

      <ConfirmDeleteModal
        playlist={deleteTargetPlaylist}
        songCount={deleteTargetCount}
        onClose={closeDeletePlaylistModal}
        onConfirm={deletePlaylist}
      />

      <AddToPlaylistModal
        song={addModalSong}
        playlists={playlists}
        songsById={songsById}
        onClose={closeAddToPlaylistModal}
        onAddSongToPlaylist={addSongToPlaylist}
        onCreatePlaylistWithSong={(name, songId) => createPlaylist(name, [songId])}
      />
    </div>
  )
}

export function App() {
  return (
    <MusicProvider>
      <AppShell />
    </MusicProvider>
  )
}

export default App
