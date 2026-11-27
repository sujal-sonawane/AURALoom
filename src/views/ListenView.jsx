import { ArrowRight, ListPlus, Pause, Play, Plus, RefreshCw } from 'lucide-react'
import { useMusic } from '../hooks/useMusic'
import { formatSongDuration } from '../utils/formatDuration'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { TrackArtwork } from '../components/TrackArtwork'

const CURATED_IDS = ['s01', 's09', 's06', 's10']

/**
 * Asymmetric, image-led independent label home view.
 */
export function ListenView() {
  const {
    songs,
    genres,
    isLoading,
    loadError,
    retryLoadSongs,
    navigateTo,
    openCreatePlaylistModal,
    openAddToPlaylistModal,
    currentSongId,
    isPlaying,
    queueSource,
    playSongFromLibrary,
  } = useMusic()

  const featuredSong = songs.find((song) => song.id === 's03') || songs[0] || null

  const curatedSongs = CURATED_IDS.map((id) => songs.find((song) => song.id === id)).filter(Boolean)
  const selects = curatedSongs.length > 0 ? curatedSongs : songs.slice(0, 4)
  const selectIds = selects.map((song) => song.id)

  const browseGenres = genres.filter((genre) => genre !== 'All genres')
  const isFeaturedActive = Boolean(
    featuredSong &&
      currentSongId === featuredSong.id &&
      queueSource.type === 'library' &&
      queueSource.label === 'Catalogue',
  )

  return (
    <div className="space-y-12">
      {/* Editorial Asymmetric Hero */}
      <section className="border-b border-hairline pb-10">
        {isLoading ? (
          <div
            role="status"
            aria-label="Loading tracks"
            className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_300px] animate-pulse"
          >
            <div className="space-y-4 py-4">
              <div className="h-3 w-40 rounded bg-surface-raised" />
              <div className="h-12 w-3/4 rounded bg-surface-raised" />
              <div className="h-4 w-2/3 rounded bg-surface-raised" />
              <div className="flex gap-3 pt-4">
                <div className="h-10 w-32 rounded-lg bg-surface-raised" />
                <div className="h-10 w-40 rounded-lg bg-surface-raised" />
              </div>
            </div>
            <div className="aspect-square w-full max-w-[300px] rounded-lg bg-surface-raised" />
          </div>
        ) : loadError ? (
          <EmptyState
            variant="error"
            title="Could not load tracks"
            description={loadError}
            action={
              <Button variant="primary" size="sm" onClick={retryLoadSongs}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Featured release · AURALoom 01
              </p>
              <h1 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-bone leading-[1.08] sm:text-5xl">
                Sound for the in-between hours.
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
                Independent singles and late-night studio cuts selected for unhurried listening.
                Build personal sets from the catalogue without algorithmic noise.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {featuredSong && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() =>
                      playSongFromLibrary(
                        featuredSong.id,
                        songs.map((item) => item.id),
                        'Catalogue',
                      )
                    }
                  >
                    {isFeaturedActive && isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                        Pause featured
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        Listen now
                      </>
                    )}
                  </Button>
                )}

                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigateTo('library', { genre: 'All genres' })}
                >
                  Explore the catalogue
                </Button>

                <Button variant="ghost" size="md" onClick={openCreatePlaylistModal}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Create playlist
                </Button>
              </div>
            </div>

            {featuredSong && (
              <div className="w-full max-w-[340px] md:ml-auto">
                <TrackArtwork
                  song={featuredSong}
                  size="square"
                  className="shadow-2xl shadow-black/50"
                />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-bone">
                      {featuredSong.title}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {featuredSong.artist} · {featuredSong.genre} ·{' '}
                      <span className="font-mono tabular-nums">
                        {formatSongDuration(featuredSong.duration)}
                      </span>
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => openAddToPlaylistModal(featuredSong)}
                    aria-label={`Add ${featuredSong.title} to playlist`}
                    title="Add to playlist"
                  >
                    <ListPlus className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Curated Label Picks */}
      {!isLoading && !loadError && selects.length > 0 && (
        <section aria-labelledby="selects-heading" className="space-y-5">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h2 id="selects-heading" className="text-lg font-semibold tracking-tight text-bone">
                AURALoom selects
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Four standout releases from the current catalogue.
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateTo('library', { genre: 'All genres' })}
            >
              Full catalogue
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {selects.map((song) => {
              const isActive = currentSongId === song.id
              const isPlayingInSelects =
                isActive &&
                isPlaying &&
                queueSource.type === 'library' &&
                queueSource.label === 'AURALoom selects'
              return (
                <article key={song.id} className="group flex flex-col gap-2.5 min-w-0">
                  <div className="relative overflow-hidden rounded-lg">
                    <TrackArtwork song={song} size="square" />
                    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                      <Button
                        variant={isActive ? 'primary' : 'secondary'}
                        size="icon-sm"
                        onClick={() =>
                          playSongFromLibrary(song.id, selectIds, 'AURALoom selects')
                        }
                        aria-label={
                          isPlayingInSelects ? `Pause ${song.title}` : `Play ${song.title}`
                        }
                        className="shadow-md shadow-black/50"
                      >
                        {isPlayingInSelects ? (
                          <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        ) : (
                          <Play
                            className="h-3.5 w-3.5 translate-x-[0.5px] fill-current"
                            aria-hidden="true"
                          />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-medium ${
                          isActive ? 'text-accent' : 'text-bone'
                        }`}
                      >
                        {song.title}
                      </p>
                      <p className="truncate text-xs text-muted">{song.artist}</p>
                      <p className="mt-0.5 text-[11px] text-muted/80">
                        {song.genre} ·{' '}
                        <span className="font-mono tabular-nums">
                          {formatSongDuration(song.duration)}
                        </span>
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => openAddToPlaylistModal(song)}
                      aria-label={`Add ${song.title} to playlist`}
                      title="Add to playlist"
                    >
                      <ListPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      {/* Horizontal Editorial Genre Strip */}
      {!isLoading && !loadError && browseGenres.length > 0 && (
        <section
          aria-labelledby="genre-index-heading"
          className="border-t border-hairline pt-8 space-y-4"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="genre-index-heading" className="text-sm font-semibold text-bone">
              Explore by genre
            </h2>
            <span className="font-mono text-xs text-muted">{browseGenres.length} genres</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {browseGenres.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => navigateTo('library', { genre })}
                className="rounded-md border border-hairline bg-transparent px-3.5 py-2 text-xs font-medium text-bone transition-colors hover:border-accent hover:text-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {genre}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
