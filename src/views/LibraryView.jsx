import { AlertCircle, Clock3, ListPlus, RefreshCw, Search, SearchX } from 'lucide-react'
import { useMusic } from '../hooks/useMusic'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { GenreFilter } from '../components/GenreFilter'
import { Input } from '../components/Input'
import { SongRow } from '../components/SongRow'

function LibrarySkeleton() {
  return (
    <div className="divide-y divide-hairline border-y border-hairline" role="status" aria-label="Loading tracks">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="flex items-center gap-3.5 px-3 py-3 animate-pulse">
          <div className="h-11 w-11 shrink-0 rounded-md bg-surface-raised" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="h-3.5 w-2/5 rounded bg-surface-raised" />
            <div className="h-3 w-1/4 rounded bg-surface" />
          </div>
          <div className="h-3.5 w-10 rounded bg-surface-raised" />
          <div className="h-8 w-16 rounded-md bg-surface-raised" />
        </div>
      ))}
    </div>
  )
}

/**
 * Hairline-separated record catalogue view with unified search and genre toolbar.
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
    queueSource,
    playSongFromLibrary,
  } = useMusic()

  const hasFilters = Boolean(searchQuery.trim()) || selectedGenre !== 'All genres'
  const visibleIds = filteredSongs.map((song) => song.id)
  const queueLabel =
    selectedGenre === 'All genres' ? 'Catalogue' : `${selectedGenre} · Catalogue`

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-bone sm:text-3xl">Catalogue</h1>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Explore every release and add tracks to your playlists.
          </p>
        </div>

        {!isLoading && !loadError && (
          <span className="font-mono text-xs text-muted tabular-nums">
            {hasFilters ? `${filteredSongs.length} of ${songs.length}` : `${songs.length} tracks`}
          </span>
        )}
      </div>

      {/* Unified Search & Genre Toolbar */}
      <div className="space-y-3 border-b border-hairline pb-5">
        <Input
          id="song-library-search"
          leftIcon={Search}
          placeholder="Search by title, artist, or genre..."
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

      {/* Track List */}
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
          title="No tracks match your filters"
          description={
            hasFilters
              ? 'Try another search query or reset the active genre filter.'
              : 'No tracks were found in the catalogue.'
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
        <div>
          <div
            className="hidden items-center justify-between border-b border-hairline px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted sm:flex"
            aria-hidden="true"
          >
            <div className="flex items-center gap-3.5">
              <span className="w-6 text-right">#</span>
              <span>Track</span>
            </div>
            <div className="flex items-center gap-3 pr-24">
              <Clock3 className="h-3.5 w-3.5" />
            </div>
          </div>

          <div className="divide-y divide-hairline border-b border-hairline">
            {filteredSongs.map((song, index) => {
              const playlistMembershipCount = playlists.filter((playlist) =>
                playlist.songIds.includes(song.id),
              ).length

              return (
                <SongRow
                  key={song.id}
                  song={song}
                  index={index}
                  showTrackNumber
                  isActiveTrack={currentSongId === song.id}
                  isPlaying={
                    isPlaying &&
                    queueSource.type === 'library' &&
                    queueSource.label === queueLabel
                  }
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
        </div>
      )}
    </div>
  )
}
