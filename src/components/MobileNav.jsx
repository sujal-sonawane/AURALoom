import { Disc3, Headphones, ListMusic } from 'lucide-react'
import { useMusic } from '../context/MusicContext'

const MOBILE_TABS = [
  { id: 'listen', label: 'Listen', icon: Headphones },
  { id: 'library', label: 'Library', icon: Disc3 },
  { id: 'playlists', label: 'Playlists', icon: ListMusic },
]

/**
 * Mobile bottom navigation dock integrated below PlayerBar so neither overlaps content.
 */
export function MobileNav() {
  const { activeView, navigateTo } = useMusic()

  return (
    <nav
      aria-label="Mobile navigation"
      className="grid grid-cols-3 border-t border-[rgba(245,242,236,0.10)] bg-[#101116] md:hidden"
    >
      {MOBILE_TABS.map((tab) => {
        const Icon = tab.icon
        const isCurrent =
          activeView === tab.id ||
          (tab.id === 'playlists' && activeView === 'playlist-detail')

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => navigateTo(tab.id)}
            aria-current={isCurrent ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF765E] ${
              isCurrent ? 'text-[#FF765E]' : 'text-[#A8AAB5] hover:text-[#F5F2EC]'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
