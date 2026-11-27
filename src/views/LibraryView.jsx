import { AlertCircle, ListPlus, RefreshCw, Search, SearchX } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { GenreFilter } from '../components/GenreFilter'
import { Input } from '../components/Input'
import { SongRow } from '../components/SongRow'

function LibrarySkeleton() {
  return (
    <div className="space-y-2" role="status" aria-label="Loading songs">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-xl border border-[rgba(245,242,236,0.08)] bg-[#191B23] px-4 py-3 animate-pulse"
        >
          <div className="h-10 w-10 shrink-0 rounded-lg bg-[#232632]" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="h-3.5 w-2/5 rounded bg-[#232632]" />
            <div className="h-3 w-1/4 rounded bg-[#232632]" />
          </div>
          <div className="h-3.5 w-10 rounded bg-[#232632]" />
          <div className="h-8 w-16 rounded-lg bg-[#232632]" />
        </div>
      ))}
    </div>
  )
}

/**
 * Searchable and genre-filterable Song Library view loaded from public/songs.json.
 */
export function LibraryView() {
  const {
    songs,
    filteredSongs,
    genres,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    resetFilters,
    isLoading,
    loadError,
    retryLoadSongs,
    playlists,
    openAddToPlaylistModal,
    currentSongId,
    isPlaying,
    playSongFromLibrary,
  } = useMusic()

  const hasFilters = Boolean(searchQuery.trim()) || selectedGenre !== 'All genres'
  const visibleIds = filteredSongs.map((song) => song.id)
  const queueLabel =
    selectedGenre === 'All genres' ? 'Song Library' : `${selectedGenre} · Library`

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-editorial text-2xl font-bold text-[#F5F2EC] sm:text-3xl">
            Song Library
          </h1>
          <p className="mt-1 text-xs text-[#A8AAB5] sm:text-sm">
            Search the full studio catalogue by title, artist, or genre.
          </p>
        </div>

        {!isLoading && !loadError && (
          <span className="rounded-lg border border-[rgba(245,242,236,0.10)] bg-[#191B23] px-3 py-1 font-mono text-xs text-[#A8AAB5] tabular-nums">
            {hasFilters ? `${filteredSongs.length} of ${songs.length}` : `${songs.length} tracks`}
          </span>
        )}
      </div>

      {/* Search & Genre Filters */}
      <div className="space-y-3 rounded-2xl border border-[rgba(245,242,236,0.10)] bg-[#191B23]/70 p-3.5 sm:p-4">
        <Input
          id="song-library-search"
          leftIcon={Search}
          placeholder="Search title, artist, or genre..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          onClear={() => setSearchQuery('')}
          aria-label="Search songs"
        />

        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />
      </div>

      {/* Catalogue States */}
      {isLoading ? (
        <LibrarySkeleton />
      ) : loadError ? (
        <EmptyState
          variant="error"
          icon={AlertCircle}
          title="Could not load song library"
          description={loadError}
          action={
            <Button variant="primary" size="sm" onClick={retryLoadSongs}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </Button>
          }
        />
      ) : filteredSongs.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Nothing in this frequency yet."
          description={
            hasFilters
              ? 'No songs matched your current search and genre combination.'
              : 'The song catalogue appears to be empty.'
          }
          action={
            hasFilters ? (
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                Reset filters
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="space-y-2">
          {filteredSongs.map((song) => {
            const playlistMembershipCount = playlists.filter((playlist) =>
              playlist.songIds.includes(song.id),
            ).length

            return (
              <SongRow
                key={song.id}
                song={song}
                isActiveTrack={currentSongId === song.id}
                isPlaying={isPlaying}
                onPlay={(selected) => playSongFromLibrary(selected.id, visibleIds, queueLabel)}
                actions={
                  <Button
                    variant={playlistMembershipCount > 0 ? 'subtle' : 'secondary'}
                    size="sm"
                    onClick={() => openAddToPlaylistModal(song)}
                    aria-label={`Add ${song.title} to playlist`}
                    title="Choose a playlist"
                  >
                    <ListPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {playlistMembershipCount > 0 ? `In ${playlistMembershipCount}` : 'Add'}
                    </span>
                  </Button>
                }
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
