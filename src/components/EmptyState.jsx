/**
 * Shared empty, no-results, and error placeholder component with clean editorial typography.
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
      ? 'bg-rose-500/15 text-rose-300 border-rose-400/25'
      : 'bg-surface-raised text-muted border-hairline'

  return (
    <div
      className={`flex flex-col items-center justify-center text-center rounded-lg border border-hairline bg-surface/60 ${
        compact ? 'px-4 py-8' : 'px-6 py-12'
      }`}
    >
      {Icon && (
        <div
          className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-lg border ${iconTone}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-base font-semibold text-bone">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
