import { forwardRef } from 'react'
import { X } from 'lucide-react'

/**
 * Reusable input component with label, leading icon, clear control, and validation feedback.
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
        <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-[#F5F2EC]">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A8AAB5]"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error && id ? `${id}-error` : undefined}
          className={`w-full min-w-0 rounded-xl border bg-[#232632] py-2.5 text-sm text-[#F5F2EC] placeholder:text-[#A8AAB5]/80 transition-colors focus:outline-none focus:ring-2 ${
            LeftIcon ? 'pl-10' : 'pl-3.5'
          } ${onClear && hasValue ? 'pr-9' : 'pr-3.5'} ${
            error
              ? 'border-rose-400/80 focus:border-rose-400 focus:ring-rose-500/25'
              : 'border-[rgba(245,242,236,0.10)] hover:border-[rgba(245,242,236,0.22)] focus:border-[#FF765E]/80 focus:ring-[#FF765E]/20'
          } ${className}`}
          {...props}
        />
        {onClear && hasValue && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-lg text-[#A8AAB5] hover:bg-white/10 hover:text-[#F5F2EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E]"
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
        helperText && <p className="mt-1.5 text-xs text-[#A8AAB5]">{helperText}</p>
      )}
    </div>
  )
})
