/**
 * Genre filter chips derived dynamically from the loaded song catalogue.
 */
export function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
  if (!genres || genres.length <= 1) return null

  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by genre">
      {genres.map((genre) => {
        const isSelected = selectedGenre === genre
        return (
          <button
            key={genre}
            type="button"
            onClick={() => onSelectGenre(genre)}
            aria-pressed={isSelected}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF765E] ${
              isSelected
                ? 'border-[#FF765E]/50 bg-[#FF765E] text-[#101116] font-semibold'
                : 'border-[rgba(245,242,236,0.10)] bg-[#191B23] text-[#A8AAB5] hover:border-[rgba(245,242,236,0.22)] hover:text-[#F5F2EC]'
            }`}
          >
            {genre}
          </button>
        )
      })}
    </div>
  )
}
