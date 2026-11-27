const VARIANT_CLASSES = {
  primary:
    'bg-accent text-ink font-semibold hover:bg-accent-hover active:opacity-90 border border-transparent',
  secondary:
    'bg-surface-raised text-bone hover:bg-bone/12 active:bg-surface-raised border border-hairline',
  subtle:
    'bg-accent/12 text-accent hover:bg-accent/20 border border-accent/25',
  ghost:
    'bg-transparent text-muted hover:bg-surface-raised hover:text-bone border border-transparent',
  danger:
    'bg-transparent text-rose-300 hover:bg-rose-500/15 border border-rose-400/25',
  'danger-solid':
    'bg-rose-600 text-white font-semibold hover:bg-rose-500 active:bg-rose-600 border border-rose-500/40',
}

const SIZE_CLASSES = {
  xs: 'h-7 px-2.5 text-xs rounded-md gap-1',
  sm: 'h-8 px-3 text-xs rounded-md gap-1.5',
  md: 'h-9.5 px-4 text-sm rounded-lg gap-2',
  lg: 'h-11 px-5 text-sm rounded-lg gap-2',
  icon: 'h-9 w-9 p-0 rounded-lg',
  'icon-sm': 'h-8 w-8 p-0 rounded-md',
}

/**
 * Reusable button primitive using shared AURALoom theme tokens.
 */
export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.secondary
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex shrink-0 items-center justify-center font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-40 disabled:pointer-events-none ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
