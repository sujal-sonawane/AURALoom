/**
 * Minimal AURALoom label mark paired with the independent-sound descriptor.
 */
export function BrandLogo({ showTagline = false, compact = false }) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline-strong bg-surface">
        <svg viewBox="0 0 32 32" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10" stroke="#F2EEE6" strokeOpacity="0.28" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="3.5" fill="#E76545" />
        </svg>
      </div>

      {!compact && (
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-tight text-bone">AURALoom</p>
          {showTagline && (
            <p className="truncate text-[11px] text-muted">
              Independent sound. Carefully selected.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
