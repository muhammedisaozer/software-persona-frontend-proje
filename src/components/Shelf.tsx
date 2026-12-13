import { useRef } from 'react'
import type { Book, BookInput } from '../interfaces/Book'
import BookPoster from './BookPoster'

interface ShelfProps {
  title: string
  books: Book[]
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
  onQuickUpdate: (id: string, changes: Partial<BookInput>) => void
}

export default function Shelf({ title, books, ...posterProps }: ShelfProps) {
  const rowRef = useRef<HTMLDivElement>(null)

  function scroll(direction: 1 | -1) {
    const row = rowRef.current
    if (row) row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: 'smooth' })
  }

  if (books.length === 0) return null

  return (
    <section className="group/shelf relative" aria-label={title}>
      <h3 className="mb-3 px-4 text-lg font-bold text-white sm:px-8 sm:text-xl">
        {title} <span className="ml-1 text-sm font-medium text-stone-500">{books.length}</span>
      </h3>

      <div ref={rowRef} className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 pb-4 pt-2 sm:gap-4 sm:scroll-px-8 sm:px-8">
        {books.map((book) => (
          <BookPoster key={book.id} book={book} {...posterProps} />
        ))}
      </div>

      <ArrowButton side="left" onClick={() => scroll(-1)} />
      <ArrowButton side="right" onClick={() => scroll(1)} />
    </section>
  )
}

function ArrowButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Sola kaydır' : 'Sağa kaydır'}
      className={`absolute top-11 hidden h-[264px] w-10 items-center justify-center bg-black/60 text-3xl text-white opacity-0 transition hover:bg-black/80 group-hover/shelf:opacity-100 sm:flex ${
        side === 'left' ? 'left-0 rounded-r-md' : 'right-0 rounded-l-md'
      }`}
    >
      {side === 'left' ? '‹' : '›'}
    </button>
  )
}
