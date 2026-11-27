import { AlertCircle, Check, ListPlus, Plus, RefreshCw, Search, SearchX } from 'lucide-react'
import { SongRow } from './SongRow'
import { Button } from './ui/Button'
import { EmptyState } from './ui/EmptyState'
import { Input } from './ui/Input'

function LibrarySkeleton() {
  return (
    <div className="space-y-1.5 px-1" aria-label="Loading songs" role="status">
      {Array.from({ length: 7 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-lg px-2 py-2 animate-pulse"
        >
          <div className="h-10 w-10 shrink-0 rounded-md bg-white/10" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="h-3.5 w-2/5 rounded bg-white/10" />
            <div className="h-3 w-1/3 rounded bg-white/[0.06]" />
          </div>
          <div className="h-3.5 w-10 rounded bg-white/10" />
          <div className="h-7 w-7 rounded-full bg-white/10" />
        </div>
      ))}
    </div>
  )
}

/**
 * Spotify-style searchable catalog with genre pills and circular 1-click playlist actions.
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
      className="flex flex-col rounded-xl bg-[#121215] p-3.5 sm:p-5 min-w-0 lg:h-[calc(100vh-144px)]"
    >
      <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-extrabold tracking-tight text-white">
            Song Library
          </h2>
          <p className="text-xs text-zinc-400">
            {activePlaylist
              ? `Add tracks directly to ${activePlaylist.name}`
              : 'Browse catalog & pick a playlist'}
          </p>
        </div>
        {!isLoading && !error && (
          <span className="rounded-full bg-white/[0.07] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300 tabular-nums">
            {hasActiveFilters
              ? `${filteredSongs.length} of ${songs.length}`
              : `${songs.length} tracks`}
          </span>
        )}
      </div>

      {/* Search & Filter Chips */}
      <div className="mb-4 space-y-3">
        <Input
          id="library-search"
          shape="full"
          leftIcon={Search}
          placeholder="Search songs, artists, or genres..."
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
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6e4a] ${
                    selected
                      ? 'bg-white text-black font-semibold'
                      : 'bg-white/[0.08] text-zinc-200 hover:bg-white/[0.15]'
                  }`}
                >
                  {genre}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Song Rows */}
      <div className="flex-1 space-y-0.5 md:max-h-[calc(100vh-375px)] md:overflow-y-auto md:pr-1 lg:max-h-none custom-scrollbar">
        {isLoading ? (
          <LibrarySkeleton />
        ) : error ? (
          <EmptyState
            variant="error"
            icon={AlertCircle}
            title="Failed to load song library"
            description={error}
            action={
              <Button variant="primary" size="sm" onClick={onRetry}>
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
                ? 'Try another search query or clear your genre filter.'
                : 'No songs are currently in the library.'
            }
            action={
              hasActiveFilters ? (
                <Button variant="primary" size="sm" onClick={onResetFilters}>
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
                        <button
                          type="button"
                          disabled
                          title={`Already in ${activePlaylist.name}`}
                          aria-label={`${song.title} is already in ${activePlaylist.name}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff5a36] text-black opacity-90 cursor-default"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onQuickAdd(song)}
                          title={`Add to ${activePlaylist.name}`}
                          aria-label={`Add ${song.title} to ${activePlaylist.name}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-500/70 text-zinc-200 transition-all hover:scale-105 hover:border-white hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6e4a]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ))}

                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onOpenAddToModal(song)}
                      title="Add to any playlist"
                      aria-label={`Add ${song.title} to a playlist`}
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
