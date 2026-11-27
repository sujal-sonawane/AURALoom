import { Plus } from 'lucide-react'
import { useMusic } from '../hooks/useMusic'
import { BrandLogo } from './BrandLogo'
import { Button } from './Button'

/**
 * Compact mobile header displayed below the md breakpoint.
 */
export function TopBar() {
  const { openCreatePlaylistModal } = useMusic()

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-ink/95 backdrop-blur-xs md:hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <BrandLogo />

        <Button variant="primary" size="sm" onClick={openCreatePlaylistModal}>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>New playlist</span>
        </Button>
      </div>
    </header>
  )
}
