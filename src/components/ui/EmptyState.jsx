/**
 * Clean borderless placeholder state for empty playlists, no-results filters, and load errors.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  variant = 'default',
  compact = false,
}) {
  const iconTone =
    variant === 'error'
      ? 'bg-rose-500/15 text-rose-300'
      : 'bg-white/[0.06] text-zinc-300'

  return (
    <div
      className={`flex flex-col items-center justify-center text-center rounded-2xl bg-white/[0.03] ${
        compact ? 'px-4 py-8' : 'px-6 py-12'
      }`}
    >
      {Icon && (
        <div className={`mb-3.5 flex h-12 w-12 items-center justify-center rounded-full ${iconTone}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="font-display text-base font-bold text-white">{title}</h3>
      {description && (
        <p className="mt-1 max-w-xs text-xs leading-relaxed text-zinc-400">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
