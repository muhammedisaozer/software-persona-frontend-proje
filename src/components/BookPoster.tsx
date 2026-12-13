import { Link } from 'react-router'
import type { Book, BookInput } from '../interfaces/Book'
import BookCover from './BookCover'
import StarRating from './StarRating'

interface BookPosterProps {
  book: Book
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
  onQuickUpdate: (id: string, changes: Partial<BookInput>) => void
}

export default function BookPoster({ book, onEdit, onDelete, onQuickUpdate }: BookPosterProps) {
  const percent = book.totalPages > 0 ? Math.round((book.currentPage / book.totalPages) * 100) : 0

  return (
    <article className="group w-36 shrink-0 snap-start sm:w-44">
      <Link
        to={`/kitap/${book.id}`}
        aria-label={`${book.title} detayları`}
        className="relative block w-full rounded-md outline-none transition duration-300 group-hover:scale-105 focus-visible:ring-2 focus-visible:ring-white"
      >
        <BookCover title={book.title} author={book.author} coverUrl={book.coverUrl} className="w-full" />

        {book.status === 'okunuyor' && book.totalPages > 0 && (
          <span className="absolute inset-x-0 bottom-0 h-1 overflow-hidden rounded-b-md bg-black/60">
            <span className="block h-full bg-red-600" style={{ width: `${percent}%` }} />
          </span>
        )}
        {book.status === 'bitti' && (
          <span className="absolute right-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-bold text-emerald-400">
            ✓ Bitti
          </span>
        )}
      </Link>

      <div className="mt-2.5 px-0.5">
        <h4 className="truncate text-sm font-semibold text-white" title={book.title}>
          <Link to={`/kitap/${book.id}`} className="hover:underline">
            {book.title}
          </Link>
        </h4>
        <p className="truncate text-xs text-stone-400">{book.author}</p>

        <div className="mt-1 h-4 text-xs tabular-nums text-stone-400">
          {book.status === 'bitti' ? (
            book.rating > 0 ? (
              <StarRating value={book.rating} size="sm" />
            ) : (
              'Puan verilmedi'
            )
          ) : book.status === 'okunuyor' && book.totalPages > 0 ? (
            `%${percent} · ${book.currentPage}/${book.totalPages}`
          ) : (
            book.totalPages > 0 && `${book.totalPages} sayfa`
          )}
        </div>

        <div className="mt-2 flex items-center gap-1">
          {book.status === 'okunacak' && (
            <IconButton label="Okumaya başla" onClick={() => onQuickUpdate(book.id, { status: 'okunuyor' })}>
              ▶
            </IconButton>
          )}
          {book.status === 'okunuyor' && book.totalPages > 0 && (
            <IconButton label="10 sayfa ilerlet" onClick={() => onQuickUpdate(book.id, { currentPage: book.currentPage + 10 })}>
              +10
            </IconButton>
          )}
          {book.status === 'okunuyor' && (
            <IconButton label="Bitirdim" onClick={() => onQuickUpdate(book.id, { status: 'bitti' })}>
              ✓
            </IconButton>
          )}
          <IconButton label="Düzenle" onClick={() => onEdit(book)}>
            ✎
          </IconButton>
          <IconButton label="Sil" onClick={() => onDelete(book)} danger>
            ✕
          </IconButton>
        </div>
      </div>
    </article>
  )
}

function IconButton({
  label,
  onClick,
  danger,
  children,
}: {
  label: string
  onClick: () => void
  danger?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`flex h-7 min-w-7 items-center justify-center rounded-full border px-1.5 text-xs font-semibold transition ${
        danger
          ? 'border-white/15 text-stone-400 hover:border-red-500 hover:bg-red-600/20 hover:text-red-400'
          : 'border-white/25 text-stone-200 hover:border-white hover:bg-white hover:text-stone-950'
      }`}
    >
      {children}
    </button>
  )
}
