/**
 * Restrained genre filter tabs derived dynamically from the loaded song catalogue.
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
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              isSelected
                ? 'border-accent bg-accent text-ink font-semibold'
                : 'border-hairline bg-transparent text-muted hover:border-hairline-strong hover:text-bone'
            }`}
          >
            {genre}
          </button>
        )
      })}
    </div>
  )
}
