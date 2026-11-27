import { useEffect, useId } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'

/**
 * Reusable accessible dialog shell supporting Escape key and backdrop closing.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = 'max-w-md',
}) {
  const titleId = useId()

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101116]/85 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} rounded-2xl border border-[rgba(245,242,236,0.12)] bg-[#191B23] shadow-2xl shadow-black/60`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(245,242,236,0.08)] px-5 py-4">
          <div className="min-w-0">
            <h2 id={titleId} className="font-editorial text-lg font-bold text-[#F5F2EC]">
              {title}
            </h2>
            {description && <p className="mt-0.5 text-xs text-[#A8AAB5]">{description}</p>}
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="px-5 py-4">{children}</div>

        {footer && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[rgba(245,242,236,0.08)] px-5 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
