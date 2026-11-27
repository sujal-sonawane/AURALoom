/**
 * Original AURALoom brand emblem using interwoven sound-thread waveforms.
 */
export function BrandLogo({ showTagline = false, compact = false }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(245,242,236,0.14)] bg-[#191B23]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M4 19C8 10 12 24 16 15C20 6 24 23 28 14"
            stroke="#FF765E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M4 13C8 22 12 8 16 17C20 26 24 9 28 18"
            stroke="#B8A6FF"
            strokeWidth="1.8"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="min-w-0">
          <p className="truncate font-editorial text-lg font-bold tracking-tight text-[#F5F2EC]">
            AURALoom
          </p>
          {showTagline && (
            <p className="truncate text-[11px] text-[#A8AAB5]">Find your next frequency.</p>
          )}
        </div>
      )}
    </div>
  )
}
