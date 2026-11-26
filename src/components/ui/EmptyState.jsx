/**
 * Reusable placeholder state for empty playlists, empty search results, and load errors.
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
      ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
      : 'bg-slate-800/80 text-slate-400 border-slate-700/80'

  return (
    <div
      className={`flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 ${
        compact ? 'px-4 py-7' : 'px-6 py-10'
      }`}
    >
      {Icon && (
        <div
          className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border ${iconTone}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
      {description && (
        <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-400">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
