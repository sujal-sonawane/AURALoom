import { ArrowRight, Compass, ListPlus, Plus } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { SongRow } from '../components/SongRow'
import { TrackArtwork } from '../components/TrackArtwork'

const MOOD_CARDS = [
  {
    genre: 'Indie Pop',
    subtitle: 'Sunlit synths & bright vocals',
    seed: 'mood-indie-pop',
  },
  {
    genre: 'Electronic',
    subtitle: 'Kinetic beats & midnight pulse',
    seed: 'mood-electronic',
  },
  {
    genre: 'Lo-fi',
    subtitle: 'Warm tape grain & quiet focus',
    seed: 'mood-lofi',
  },
  {
    genre: 'Jazz',
    subtitle: 'Velvet brass & unhurried grooves',
    seed: 'mood-jazz',
  },
]

/**
 * Listen / Overview landing screen featuring AURALoom editorial hero, mood tiles, and recent tracks.
 */
export function ListenView() {
  const {
    songs,
    isLoading,
    loadError,
    retryLoadSongs,
    navigateTo,
    openCreatePlaylistModal,
    openAddToPlaylistModal,
    currentSongId,
    isPlaying,
    playSongFromLibrary,
  } = useMusic()

  const recentSongs = songs.slice(0, 5)
  const recentIds = recentSongs.map((song) => song.id)

  return (
    <div className="space-y-8">
      {/* Editorial Header & Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[rgba(245,242,236,0.10)] bg-[#191B23] p-5 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8A6FF]">
              AURALoom Studio · Find your next frequency.
            </p>
            <h1 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#F5F2EC] sm:text-4xl">
              Your sound, woven your way.
            </h1>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A8AAB5]">
              Explore independent tracks, filter by texture and genre, and weave personal playlists
              built for a single mood or moment.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="primary" size="md" onClick={openCreatePlaylistModal}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Create playlist
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigateTo('library', { genre: 'All genres' })}
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Browse library
              </Button>
            </div>
          </div>

          {/* Original Woven Thread Illustration */}
          <div
            className="hidden md:flex h-44 items-center justify-center rounded-2xl border border-[rgba(245,242,236,0.10)] bg-[#101116] p-4"
            aria-hidden="true"
          >
            <svg viewBox="0 0 180 140" className="h-full w-full" fill="none">
              <path
                d="M12 96 C44 36, 76 118, 108 58 S148 82, 168 42"
                stroke="#FF765E"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M12 72 C48 112, 82 28, 114 78 S148 38, 168 68"
                stroke="#B8A6FF"
                strokeWidth="2.5"
                strokeOpacity="0.85"
                strokeLinecap="round"
              />
              <path
                d="M12 52 C42 74, 78 60, 108 98 S144 62, 168 92"
                stroke="#A8D5C2"
                strokeWidth="2"
                strokeOpacity="0.7"
                strokeLinecap="round"
              />
              <circle cx="108" cy="58" r="4.5" fill="#F5F2EC" />
              <circle cx="62" cy="68" r="3.5" fill="#FF765E" />
            </svg>
          </div>
        </div>
      </section>

      {/* Curated Frequencies / Mood Tiles */}
      <section aria-labelledby="mood-heading" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 id="mood-heading" className="font-editorial text-xl font-semibold text-[#F5F2EC]">
              Frequencies by genre
            </h2>
            <p className="text-xs text-[#A8AAB5]">Jump straight into a curated sound palette.</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateTo('library', { genre: 'All genres' })}
          >
            All genres
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MOOD_CARDS.map((card) => (
            <button
              key={card.genre}
              type="button"
              onClick={() => navigateTo('library', { genre: card.genre })}
              className="group flex items-center gap-3.5 rounded-2xl border border-[rgba(245,242,236,0.10)] bg-[#191B23] p-3.5 text-left transition-colors hover:border-[#FF765E]/45 hover:bg-[#232632] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E]"
            >
              <TrackArtwork seed={card.seed} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#F5F2EC] group-hover:text-[#FF765E] transition-colors">
                  {card.genre}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#A8AAB5]">{card.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Freshly Woven Tracks */}
      <section aria-labelledby="freshly-woven-heading" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2
              id="freshly-woven-heading"
              className="font-editorial text-xl font-semibold text-[#F5F2EC]"
            >
              Freshly woven
            </h2>
            <p className="text-xs text-[#A8AAB5]">
              Recent arrivals from the AURALoom studio catalogue.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigateTo('library')}
          >
            Open Song Library
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-2" role="status" aria-label="Loading tracks">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-16 rounded-xl border border-[rgba(245,242,236,0.08)] bg-[#191B23] animate-pulse"
              />
            ))}
          </div>
        ) : loadError ? (
          <EmptyState
            variant="error"
            title="Could not load tracks"
            description={loadError}
            action={
              <Button variant="primary" size="sm" onClick={retryLoadSongs}>
                Retry
              </Button>
            }
          />
        ) : (
          <div className="space-y-2">
            {recentSongs.map((song) => (
              <SongRow
                key={song.id}
                song={song}
                isActiveTrack={currentSongId === song.id}
                isPlaying={isPlaying}
                onPlay={(selected) => playSongFromLibrary(selected.id, recentIds, 'Freshly woven')}
                actions={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openAddToPlaylistModal(song)}
                    aria-label={`Add ${song.title} to playlist`}
                  >
                    <ListPlus className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Add</span>
                  </Button>
                }
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
