import { forwardRef } from 'react'
import { X } from 'lucide-react'

/**
 * Reusable form input supporting labels, leading icons, clear button, and validation errors.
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
    className = '',
    containerClassName = '',
    ...props
  },
  ref,
) {
  const hasValue = value !== undefined && value !== null && String(value).length > 0

  return (
    <div className={`w-full min-w-0 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-slate-300">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error && id ? `${id}-error` : undefined}
          className={`w-full min-w-0 rounded-xl border bg-slate-900/90 py-2 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 ${
            LeftIcon ? 'pl-9' : 'pl-3.5'
          } ${onClear && hasValue ? 'pr-9' : 'pr-3.5'} ${
            error
              ? 'border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/25'
              : 'border-slate-700/80 hover:border-slate-600 focus:border-emerald-500/70 focus:ring-emerald-500/20'
          } ${className}`}
          {...props}
        />
        {onClear && hasValue && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            className="absolute right-2 flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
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
        helperText && <p className="mt-1.5 text-xs text-slate-400">{helperText}</p>
      )}
    </div>
  )
})
