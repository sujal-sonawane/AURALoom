import { Disc3, Headphones, ListMusic, Plus } from 'lucide-react'
import { useMusic } from '../hooks/useMusic'
import { formatPlaylistSummary } from '../utils/formatDuration'
import { getPlaylistStats } from '../utils/playlistUtils'
import { BrandLogo } from './BrandLogo'
import { Button } from './Button'

const NAV_ITEMS = [
  { id: 'listen', label: 'Listen', icon: Headphones },
  { id: 'library', label: 'Catalogue', icon: Disc3 },
  { id: 'playlists', label: 'Playlists', icon: ListMusic },
]

/**
 * Calm editorial navigation sidebar (collapsed rail on tablet, full rail on desktop).
 */
export function Sidebar() {
  const {
    activeView,
    navigateTo,
    playlists,
    songsById,
    selectedPlaylistId,
    openPlaylist,
    openCreatePlaylistModal,
  } = useMusic()

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:flex md:w-20 lg:w-60 shrink-0 flex-col border-r border-hairline bg-ink"
    >
      {/* Brand header */}
      <div className="flex items-center justify-center border-b border-hairline px-3 py-5 lg:justify-start lg:px-5">
        <div className="lg:hidden">
          <BrandLogo compact />
        </div>
        <div className="hidden lg:block min-w-0">
          <BrandLogo showTagline />
        </div>
      </div>

      {/* Primary navigation */}
      <nav className="space-y-0.5 p-2.5 lg:px-3 lg:py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isCurrent =
            activeView === item.id ||
            (item.id === 'playlists' && activeView === 'playlist-detail')

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`flex w-full flex-col items-center justify-center gap-1 py-2.5 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-left border-l-2 ${
                isCurrent
                  ? 'border-accent text-bone bg-surface/65'
                  : 'border-transparent text-muted hover:text-bone hover:bg-surface/35'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${isCurrent ? 'text-accent' : ''}`}
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium lg:text-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* New playlist button */}
      <div className="px-2.5 pb-4 lg:px-4">
        <Button
          variant="secondary"
          size="md"
          onClick={openCreatePlaylistModal}
          aria-label="Create playlist"
          className="w-full px-0 lg:px-3.5"
        >
          <Plus className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="hidden lg:inline">New playlist</span>
        </Button>
      </div>

      {/* Desktop Playlist Shortcuts */}
      <div className="hidden lg:flex flex-1 flex-col min-h-0 border-t border-hairline px-4 py-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Your playlists
          </span>
          <span className="font-mono text-[11px] text-muted tabular-nums">
            {playlists.length}
          </span>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto pr-1 aural-scrollbar">
          {playlists.length === 0 ? (
            <p className="py-1 text-xs leading-relaxed text-muted/80">
              No playlists saved yet.
            </p>
          ) : (
            playlists.map((playlist) => {
              const { songCount, totalSeconds } = getPlaylistStats(playlist, songsById)
              const isSelected =
                activeView === 'playlist-detail' && selectedPlaylistId === playlist.id

              return (
                <button
                  key={playlist.id}
                  type="button"
                  onClick={() => openPlaylist(playlist.id)}
                  className={`flex w-full flex-col rounded-md px-2 py-1.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? 'bg-surface text-accent'
                      : 'text-bone hover:bg-surface/55'
                  }`}
                >
                  <span className="truncate text-xs font-medium">{playlist.name}</span>
                  <span className="truncate text-[11px] text-muted tabular-nums">
                    {formatPlaylistSummary(songCount, totalSeconds)}
                  </span>
                </button>
              )
            })
          )}
        </div>
      </div>
    </aside>
  )
}
