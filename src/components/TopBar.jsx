import { Plus } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import { BrandLogo } from './BrandLogo'
import { Button } from './Button'

/**
 * Compact mobile header displayed below the md breakpoint.
 */
export function TopBar() {
  const { openCreatePlaylistModal, currentSong } = useMusic()

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(245,242,236,0.10)] bg-[#101116]/95 backdrop-blur-xs md:hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <BrandLogo />

        <div className="flex items-center gap-2 shrink-0">
          {currentSong && (
            <span className="rounded-md border border-[rgba(245,242,236,0.10)] bg-[#191B23] px-2 py-1 text-[10px] font-medium text-[#A8AAB5]">
              Demo
            </span>
          )}
          <Button variant="primary" size="sm" onClick={openCreatePlaylistModal}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
