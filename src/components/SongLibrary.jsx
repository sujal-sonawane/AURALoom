import { AlertCircle, Check, ListPlus, Music, Plus, RefreshCw, Search, SearchX } from 'lucide-react'
import { SongRow } from './SongRow'
import { Button } from './ui/Button'
import { EmptyState } from './ui/EmptyState'
import { Input } from './ui/Input'

function LibrarySkeleton() {
  return (
    <div className="space-y-2.5" aria-label="Loading songs" role="status">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2.5 animate-pulse"
        >
          <div className="h-9 w-9 shrink-0 rounded-lg bg-slate-800" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="h-3.5 w-2/5 rounded bg-slate-800" />
            <div className="h-3 w-1/3 rounded bg-slate-800/70" />
          </div>
          <div className="h-3.5 w-10 rounded bg-slate-800" />
          <div className="h-7 w-16 rounded-lg bg-slate-800" />
        </div>
      ))}
    </div>
  )
}

/**
 * Searchable, genre-filterable catalog loaded from public/songs.json via Axios.
 */
export function SongLibrary({
  songs,
  filteredSongs,
  genres,
  searchQuery,
  selectedGenre,
  onSearchChange,
  onGenreChange,
  onResetFilters,
  isLoading,
  error,
  onRetry,
  activePlaylist,
  currentSongId,
  isPlaying,
  onPlaySong,
  onQuickAdd,
  onOpenAddToModal,
}) {
  const hasActiveFilters = Boolean(searchQuery.trim()) || selectedGenre !== 'All'

  return (
    <section
      aria-label="Song Library"
      className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5 sm:p-4 min-w-0"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Music className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <h2 className="text-sm font-semibold tracking-tight text-slate-100">Song Library</h2>
        </div>
        {!isLoading && !error && (
          <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-slate-300 tabular-nums">
            {hasActiveFilters
              ? `${filteredSongs.length} of ${songs.length}`
              : `${songs.length} tracks`}
          </span>
        )}
      </div>

      {/* Search & Genre Filters */}
      <div className="mb-3.5 space-y-2.5">
        <Input
          id="library-search"
          leftIcon={Search}
          placeholder="Search title, artist, or genre..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          onClear={() => onSearchChange('')}
          aria-label="Search songs"
        />

        {genres.length > 1 && (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by genre">
            {genres.map((genre) => {
              const selected = selectedGenre === genre
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => onGenreChange(genre)}
                  aria-pressed={selected}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    selected
                      ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                      : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {genre}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Library Body */}
      <div className="flex-1 space-y-2 md:max-h-[calc(100vh-355px)] md:overflow-y-auto md:pr-1 lg:max-h-[calc(100vh-335px)] custom-scrollbar">
        {isLoading ? (
          <LibrarySkeleton />
        ) : error ? (
          <EmptyState
            variant="error"
            icon={AlertCircle}
            title="Failed to load song library"
            description={error}
            action={
              <Button variant="secondary" size="sm" onClick={onRetry}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Try Again
              </Button>
            }
          />
        ) : filteredSongs.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matching songs"
            description={
              hasActiveFilters
                ? 'No tracks matched your search or genre filter.'
                : 'No songs were found in the library.'
            }
            action={
              hasActiveFilters ? (
                <Button variant="secondary" size="sm" onClick={onResetFilters}>
                  Reset Filters
                </Button>
              ) : null
            }
          />
        ) : (
          filteredSongs.map((song) => {
            const inActivePlaylist = Boolean(
              activePlaylist && activePlaylist.songIds.includes(song.id),
            )

            return (
              <SongRow
                key={song.id}
                song={song}
                isActiveTrack={currentSongId === song.id}
                isPlaying={isPlaying}
                onPlay={onPlaySong}
                actions={
                  <div className="flex items-center gap-1">
                    {activePlaylist &&
                      (inActivePlaylist ? (
                        <Button
                          variant="subtle"
                          size="xs"
                          disabled
                          title={`Already in ${activePlaylist.name}`}
                          aria-label={`${song.title} is already in ${activePlaylist.name}`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Added</span>
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          size="xs"
                          onClick={() => onQuickAdd(song)}
                          title={`Add to ${activePlaylist.name}`}
                          aria-label={`Add ${song.title} to ${activePlaylist.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Add</span>
                        </Button>
                      ))}

                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onOpenAddToModal(song)}
                      title="Choose playlist"
                      aria-label={`Add ${song.title} to a playlist`}
                      className="text-slate-400 hover:text-slate-100"
                    >
                      <ListPlus className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                }
              />
            )
          })
        )}
      </div>
    </section>
  )
}
