import type { Book, BookInput } from '../interfaces/Book'
import { STATUS_LABELS } from '../interfaces/Book'
import BookCover from './BookCover'
import StarRating from './StarRating'

interface BookCardProps {
  book: Book
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
  onQuickUpdate: (id: string, changes: Partial<BookInput>) => void
}

const STATUS_STYLES: Record<Book['status'], string> = {
  okunacak: 'bg-sky-100 text-sky-800',
  okunuyor: 'bg-amber-100 text-amber-800',
  bitti: 'bg-emerald-100 text-emerald-800',
}

export default function BookCard({ book, onEdit, onDelete, onQuickUpdate }: BookCardProps) {
  const percent = book.totalPages > 0 ? Math.round((book.currentPage / book.totalPages) * 100) : 0

  return (
    <article className="group flex gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <BookCover title={book.title} author={book.author} coverUrl={book.coverUrl} className="w-24 shrink-0" />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[book.status]}`}>
            {STATUS_LABELS[book.status]}
          </span>
          {book.status === 'bitti' && <StarRating value={book.rating} size="sm" />}
        </div>

        <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-stone-900 [overflow-wrap:anywhere]">
          {book.title}
        </h3>
        <p className="truncate text-sm text-stone-500">{book.author}</p>

        {book.notes && <p className="mt-2 line-clamp-2 text-sm italic text-stone-600">“{book.notes}”</p>}

        <div className="mt-auto pt-3">
          {book.totalPages > 0 && (
            <div className="mb-3">
              <div className="mb-1 flex justify-between text-xs tabular-nums text-stone-500">
                <span>
                  {book.currentPage} / {book.totalPages} sayfa
                </span>
                <span className="font-semibold text-stone-700">%{percent}</span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-stone-100"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Okuma ilerlemesi"
              >
                <div
                  className={`h-full rounded-full transition-all ${book.status === 'bitti' ? 'bg-emerald-600' : 'bg-orange-700'}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {book.status === 'okunacak' && (
              <QuickButton onClick={() => onQuickUpdate(book.id, { status: 'okunuyor' })}>Okumaya başla</QuickButton>
            )}
            {book.status === 'okunuyor' && book.totalPages > 0 && (
              <QuickButton onClick={() => onQuickUpdate(book.id, { currentPage: book.currentPage + 10 })}>
                +10 sayfa
              </QuickButton>
            )}
            {book.status === 'okunuyor' && (
              <QuickButton onClick={() => onQuickUpdate(book.id, { status: 'bitti' })}>Bitirdim ✓</QuickButton>
            )}

            <div className="ml-auto flex gap-1">
              <button
                type="button"
                onClick={() => onEdit(book)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900"
              >
                Düzenle
              </button>
              <button
                type="button"
                onClick={() => onDelete(book)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function QuickButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border border-stone-300 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:border-orange-800 hover:text-orange-900"
    >
      {children}
    </button>
  )
}
