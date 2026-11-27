import { Disc3, Headphones, ListMusic } from 'lucide-react'
import { useMusic } from '../hooks/useMusic'

const MOBILE_TABS = [
  { id: 'listen', label: 'Listen', icon: Headphones },
  { id: 'library', label: 'Catalogue', icon: Disc3 },
  { id: 'playlists', label: 'Playlists', icon: ListMusic },
]

/**
 * Mobile bottom navigation dock integrated cleanly below PlayerBar.
 */
export function MobileNav() {
  const { activeView, navigateTo } = useMusic()

  return (
    <nav
      aria-label="Mobile navigation"
      className="grid grid-cols-3 border-t border-hairline bg-ink md:hidden"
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
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
              isCurrent ? 'text-accent' : 'text-muted hover:text-bone'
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
