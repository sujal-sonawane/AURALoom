const VARIANT_CLASSES = {
  primary:
    'bg-[#FF765E] text-[#101116] font-semibold hover:bg-[#ff8974] active:bg-[#f06750] border border-[#FF765E]/30',
  secondary:
    'bg-[#232632] text-[#F5F2EC] hover:bg-[#2c303f] active:bg-[#232632] border border-[rgba(245,242,236,0.12)]',
  subtle:
    'bg-[#B8A6FF]/15 text-[#D2C6FF] hover:bg-[#B8A6FF]/25 border border-[#B8A6FF]/25',
  ghost:
    'bg-transparent text-[#A8AAB5] hover:bg-[#232632] hover:text-[#F5F2EC] border border-transparent',
  danger:
    'bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 border border-rose-500/25',
  'danger-solid':
    'bg-rose-600 text-white font-semibold hover:bg-rose-500 active:bg-rose-600 border border-rose-500/40',
}

const SIZE_CLASSES = {
  xs: 'h-7 px-2.5 text-xs rounded-lg gap-1',
  sm: 'h-8.5 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-5 text-sm rounded-xl gap-2',
  icon: 'h-9 w-9 p-0 rounded-xl',
  'icon-sm': 'h-8 w-8 p-0 rounded-lg',
}

/**
 * Reusable button primitive supporting editorial variants, sizes, and loading/disabled states.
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
      className={`inline-flex shrink-0 items-center justify-center font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101116] disabled:opacity-45 disabled:pointer-events-none ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
