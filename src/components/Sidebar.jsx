import { Disc3, Headphones, Library, ListMusic, Plus } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import { formatPlaylistSummary } from '../utils/formatDuration'
import { getPlaylistStats } from '../utils/playlistUtils'
import { BrandLogo } from './BrandLogo'
import { Button } from './Button'

const NAV_ITEMS = [
  { id: 'listen', label: 'Listen', icon: Headphones },
  { id: 'library', label: 'Song Library', shortLabel: 'Library', icon: Disc3 },
  { id: 'playlists', label: 'Your Playlists', shortLabel: 'Playlists', icon: ListMusic },
]

/**
 * Tablet narrow rail (md) and desktop editorial sidebar (lg+).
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
      className="hidden md:flex md:w-20 lg:w-64 shrink-0 flex-col border-r border-[rgba(245,242,236,0.10)] bg-[#191B23]/70"
    >
      {/* Brand header */}
      <div className="flex items-center justify-center border-b border-[rgba(245,242,236,0.08)] px-3 py-5 lg:justify-start lg:px-5">
        <div className="lg:hidden">
          <BrandLogo compact />
        </div>
        <div className="hidden lg:block min-w-0">
          <BrandLogo showTagline />
        </div>
      </div>

      {/* Navigation links */}
      <nav className="space-y-1 p-2.5 lg:p-3">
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
              className={`flex w-full flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E] lg:flex-row lg:justify-start lg:gap-3 lg:px-3.5 lg:text-left ${
                isCurrent
                  ? 'bg-[#232632] text-[#F5F2EC] border border-[rgba(245,242,236,0.12)]'
                  : 'text-[#A8AAB5] hover:bg-[#232632]/60 hover:text-[#F5F2EC] border border-transparent'
              }`}
            >
              <Icon
                className={`h-4.5 w-4.5 shrink-0 ${isCurrent ? 'text-[#FF765E]' : ''}`}
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium lg:hidden">
                {item.shortLabel || item.label}
              </span>
              <span className="hidden text-sm font-medium lg:inline">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Quick Create Playlist action */}
      <div className="px-2.5 pb-3 lg:px-4">
        <Button
          variant="primary"
          size="md"
          onClick={openCreatePlaylistModal}
          aria-label="Create playlist"
          className="w-full px-0 lg:px-4"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden lg:inline">Create playlist</span>
        </Button>
      </div>

      {/* Desktop Playlist Shortcuts */}
      <div className="hidden lg:flex flex-1 flex-col min-h-0 border-t border-[rgba(245,242,236,0.08)] px-3 py-3">
        <div className="mb-2 flex items-center justify-between px-2">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#A8AAB5]">
            <Library className="h-3.5 w-3.5" aria-hidden="true" />
            Playlists
          </span>
          <span className="font-mono text-[11px] text-[#A8AAB5] tabular-nums">
            {playlists.length}
          </span>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto pr-1 aural-scrollbar">
          {playlists.length === 0 ? (
            <p className="px-2 py-2 text-xs leading-relaxed text-[#A8AAB5]/80">
              No playlists woven yet. Create one to collect tracks.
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
                  className={`flex w-full flex-col rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E] ${
                    isSelected
                      ? 'bg-[#232632] text-[#FF765E] border border-[#FF765E]/30'
                      : 'text-[#F5F2EC] hover:bg-[#232632]/70 border border-transparent'
                  }`}
                >
                  <span className="truncate text-xs font-semibold">{playlist.name}</span>
                  <span className="truncate text-[11px] text-[#A8AAB5] tabular-nums">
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
