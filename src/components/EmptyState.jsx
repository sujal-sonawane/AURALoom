/**
 * Shared empty, no-results, and error placeholder component.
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
      ? 'bg-rose-500/15 text-rose-300 border-rose-500/25'
      : 'bg-[#232632] text-[#B8A6FF] border-[rgba(245,242,236,0.10)]'

  return (
    <div
      className={`flex flex-col items-center justify-center text-center rounded-2xl border border-[rgba(245,242,236,0.10)] bg-[#191B23] ${
        compact ? 'px-4 py-8' : 'px-6 py-12'
      }`}
    >
      {Icon && (
        <div
          className={`mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl border ${iconTone}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="font-editorial text-lg font-semibold text-[#F5F2EC]">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#A8AAB5]">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
