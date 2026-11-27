import { forwardRef } from 'react'
import { X } from 'lucide-react'

/**
 * Reusable input field with label, leading icon, clear control, and inline validation feedback.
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
        <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-bone">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3 h-4 w-4 text-muted"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error && id ? `${id}-error` : undefined}
          className={`w-full min-w-0 rounded-lg border bg-surface py-2 text-sm text-bone placeholder:text-muted/75 transition-colors focus:outline-none focus:ring-2 ${
            LeftIcon ? 'pl-9.5' : 'pl-3'
          } ${onClear && hasValue ? 'pr-9' : 'pr-3'} ${
            error
              ? 'border-rose-400/80 focus:border-rose-400 focus:ring-rose-500/25'
              : 'border-hairline hover:border-hairline-strong focus:border-accent/80 focus:ring-accent/20'
          } ${className}`}
          {...props}
        />
        {onClear && hasValue && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            className="absolute right-2 flex h-6 w-6 items-center justify-center rounded text-muted hover:bg-surface-raised hover:text-bone cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
        helperText && <p className="mt-1.5 text-xs text-muted">{helperText}</p>
      )}
    </div>
  )
})
