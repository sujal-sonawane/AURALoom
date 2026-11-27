import { forwardRef } from 'react'
import { X } from 'lucide-react'

/**
 * Reusable input component supporting pill search bars, form fields, icons, clear button, and errors.
 */
export const Input = forwardRef(function Input(
  {
    id,
    label,
    error,
    helperText,
    leftIcon: LeftIcon,
    onClear,
    value,
    shape = 'xl',
    className = '',
    containerClassName = '',
    ...props
  },
  ref,
) {
  const hasValue = value !== undefined && value !== null && String(value).length > 0
  const radiusClass = shape === 'full' ? 'rounded-full' : 'rounded-xl'

  return (
    <div className={`w-full min-w-0 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-zinc-300">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error && id ? `${id}-error` : undefined}
          className={`w-full min-w-0 ${radiusClass} border bg-[#242429] py-2.5 text-sm text-white placeholder:text-zinc-400 transition-colors focus:bg-[#2a2a30] focus:outline-none ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } ${onClear && hasValue ? 'pr-9' : 'pr-3.5'} ${
            error
              ? 'border-rose-500/80 focus:border-rose-400'
              : 'border-transparent hover:bg-[#2a2a30] focus:border-white/25'
          } ${className}`}
          {...props}
        />
        {onClear && hasValue && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6e4a]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
      {error ? (
        <p id={id ? `${id}-error` : undefined} role="alert" className="mt-1.5 text-xs text-rose-400">
          {error}
        </p>
      ) : (
        helperText && <p className="mt-1.5 text-xs text-zinc-400">{helperText}</p>
      )}
    </div>
  )
})
