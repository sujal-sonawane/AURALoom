const VARIANT_CLASSES = {
  primary:
    'bg-emerald-500 text-slate-950 hover:bg-emerald-400 active:bg-emerald-500 shadow-sm shadow-emerald-950/40 border border-emerald-400/20',
  secondary:
    'bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-800 border border-slate-700',
  subtle:
    'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 border border-emerald-500/30',
  ghost:
    'bg-transparent text-slate-300 hover:bg-slate-800/80 hover:text-slate-100 border border-transparent',
  danger:
    'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 border border-rose-500/30',
  'danger-solid':
    'bg-rose-600 text-white hover:bg-rose-500 active:bg-rose-600 border border-rose-500/40',
}

const SIZE_CLASSES = {
  xs: 'h-7 px-2.5 text-xs rounded-lg gap-1',
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-9.5 px-3.5 text-sm rounded-xl gap-2',
  icon: 'h-9 w-9 p-0 rounded-xl',
  'icon-sm': 'h-7 w-7 p-0 rounded-lg',
}

/**
 * Reusable button primitive with consistent focus rings, variants, and sizes.
 */
export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.secondary
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-45 disabled:pointer-events-none ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
