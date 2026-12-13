import type { Book, BookInput } from '../interfaces/Book'
import BookCard from './BookCard'

interface BookListProps {
  books: Book[]
  hasAnyBooks: boolean
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
  onQuickUpdate: (id: string, changes: Partial<BookInput>) => void
  onAddClick: () => void
}

export default function BookList({ books, hasAnyBooks, onAddClick, ...cardProps }: BookListProps) {
  if (books.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-stone-300 px-6 py-16 text-center">
        <p className="text-4xl" aria-hidden>
          📚
        </p>
        <h2 className="mt-3 font-serif text-xl font-bold text-stone-800">
          {hasAnyBooks ? 'Bu filtreye uyan kitap yok' : 'Rafın henüz boş'}
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          {hasAnyBooks ? 'Başka bir sekme seç veya aramayı değiştir.' : 'İlk kitabını ekleyerek başla.'}
        </p>
        {!hasAnyBooks && (
          <button
            type="button"
            onClick={onAddClick}
            className="mt-5 rounded-full bg-orange-900 px-5 py-2.5 text-sm font-semibold text-amber-50 hover:bg-orange-800"
          >
            + Kitap Ekle
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} {...cardProps} />
      ))}
    </div>
  )
}
