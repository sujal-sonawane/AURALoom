const VARIANT_CLASSES = {
  primary:
    'bg-white text-black hover:bg-zinc-200 active:bg-zinc-300 font-semibold shadow-sm shadow-black/40',
  brand:
    'bg-[#ff5a36] text-black hover:bg-[#ff704f] active:bg-[#e84b29] font-semibold shadow-lg shadow-[#ff5a36]/25',
  secondary:
    'bg-white/10 text-white hover:bg-white/16 active:bg-white/12 border border-white/5',
  subtle:
    'bg-[#ff5a36]/15 text-[#ff7e61] hover:bg-[#ff5a36]/25 border border-[#ff5a36]/25',
  ghost:
    'bg-transparent text-zinc-400 hover:bg-white/10 hover:text-white',
  danger:
    'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 border border-rose-500/25',
  'danger-solid':
    'bg-rose-600 text-white hover:bg-rose-500 active:bg-rose-600 font-semibold',
}

const SIZE_CLASSES = {
  xs: 'h-7 px-3 text-xs rounded-full gap-1',
  sm: 'h-8 px-3.5 text-xs rounded-full gap-1.5',
  md: 'h-9.5 px-4 text-sm rounded-full gap-2',
  icon: 'h-9 w-9 p-0 rounded-full',
  'icon-sm': 'h-7 w-7 p-0 rounded-full',
  'icon-lg': 'h-12 w-12 p-0 rounded-full',
}

/**
 * Reusable pill and circular icon button primitive.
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
      className={`inline-flex shrink-0 items-center justify-center font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6e4a] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-40 disabled:pointer-events-none ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
