import type { Book, Genre } from '../interfaces/Book'
import { GENRES } from '../interfaces/Book'

interface GenreFilterProps {
  books: Book[]
  value: Genre | null
  onChange: (genre: Genre | null) => void
}

export default function GenreFilter({ books, value, onChange }: GenreFilterProps) {
  const counts = new Map<Genre, number>()
  for (const book of books) if (book.genre) counts.set(book.genre, (counts.get(book.genre) ?? 0) + 1)

  const genres = GENRES.filter((g) => counts.has(g))
  if (genres.length === 0) return null

  return (
    <div role="group" aria-label="Türe göre filtrele" className="no-scrollbar flex gap-2 overflow-x-auto px-4 sm:px-8">
      <Chip active={value === null} onClick={() => onChange(null)}>
        Tümü <span className="opacity-60">{books.length}</span>
      </Chip>
      {genres.map((genre) => (
        <Chip key={genre} active={value === genre} onClick={() => onChange(value === genre ? null : genre)}>
          {genre} <span className="opacity-60">{counts.get(genre)}</span>
        </Chip>
      ))}
    </div>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition ${
        active
          ? 'border-white bg-white text-stone-950'
          : 'border-white/20 text-stone-300 hover:border-white/50 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}
