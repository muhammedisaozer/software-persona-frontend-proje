import { Link } from 'react-router'
import type { Book, BookInput, ReadingGoal } from '../interfaces/Book'
import BookCover from './BookCover'
import GoalRing from './GoalRing'

interface HeroProps {
  book?: Book
  books: Book[]
  onEdit: (book: Book) => void
  onQuickUpdate: (id: string, changes: Partial<BookInput>) => void
  onAddClick: () => void
  goal: ReadingGoal | null
  pagesThisYear: number
  onGoalEdit: () => void
}

export default function Hero(props: HeroProps) {
  const { book, books, onEdit, onQuickUpdate, onAddClick } = props
  const finished = books.filter((b) => b.status === 'bitti')
  const rated = finished.filter((b) => b.rating > 0)
  const stats = [
    { label: 'kitap', value: books.length },
    { label: 'biten', value: finished.length },
    { label: 'toplam sayfa', value: books.reduce((s, b) => s + b.currentPage, 0).toLocaleString('tr-TR') },
    {
      label: 'ort. puan',
      value: rated.length ? `${(rated.reduce((s, b) => s + b.rating, 0) / rated.length).toFixed(1)} ★` : '–',
    },
  ]

  const percent = book && book.totalPages > 0 ? Math.round((book.currentPage / book.totalPages) * 100) : 0

  return (
    <section className="relative overflow-hidden pb-8 pt-32 sm:pb-10 sm:pt-28">
      {book?.coverUrl && (
        <img
          src={book.coverUrl}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-3xl saturate-150"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-page via-page/70 to-page/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-page to-transparent" aria-hidden />

      <div className="relative mx-auto flex max-w-[1400px] items-end gap-8 px-4 sm:px-8">
        {book ? (
          <>
            <Link to={`/kitap/${book.id}`} className="hidden shrink-0 transition hover:scale-[1.02] sm:block">
              <BookCover
                key={book.id}
                title={book.title}
                author={book.author}
                coverUrl={book.coverUrl}
                className="w-40 shadow-2xl shadow-black/60 lg:w-44"
              />
            </Link>
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                {book.status === 'okunuyor' ? 'Şu an okuyorsun' : 'Sıradaki kitabın'}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-extrabold leading-tight text-white sm:text-6xl">
                <Link to={`/kitap/${book.id}`} className="hover:underline hover:decoration-red-600 hover:decoration-4 hover:underline-offset-8">
                  {book.title}
                </Link>
              </h2>
              <p className="mt-2 text-lg text-stone-300">{book.author}</p>

              {book.totalPages > 0 && (
                <div className="mt-5 max-w-sm">
                  <div className="mb-1.5 flex justify-between text-sm tabular-nums text-stone-300">
                    <span>
                      {book.currentPage} / {book.totalPages} sayfa
                    </span>
                    <span className="font-semibold text-white">%{percent}</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/20">
                    <div className="h-full rounded-full bg-red-600 transition-all" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                {book.status === 'okunacak' ? (
                  <HeroButton primary onClick={() => onQuickUpdate(book.id, { status: 'okunuyor' })}>
                    ▶ Okumaya başla
                  </HeroButton>
                ) : (
                  <HeroButton primary onClick={() => onQuickUpdate(book.id, { currentPage: book.currentPage + 10 })}>
                    ▶ +10 sayfa okudum
                  </HeroButton>
                )}
                <HeroButton onClick={() => onEdit(book)}>✎ Düzenle</HeroButton>
              </div>
            </div>
          </>
        ) : (
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl font-extrabold text-white sm:text-6xl">Rafın seni bekliyor</h2>
            <p className="mt-3 text-lg text-stone-300">Okuduğun ve okumak istediğin kitapları ekleyerek başla.</p>
            <div className="mt-6">
              <HeroButton primary onClick={onAddClick}>
                + İlk kitabını ekle
              </HeroButton>
            </div>
          </div>
        )}
      </div>

      <div className="relative mx-auto mt-8 flex max-w-[1400px] flex-col gap-5 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-8">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-2">
              <dt className="order-2 whitespace-nowrap text-sm text-stone-400">{s.label}</dt>
              <dd className="whitespace-nowrap font-serif text-2xl font-bold tabular-nums text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
        <GoalRing goal={props.goal} pagesRead={props.pagesThisYear} onEdit={props.onGoalEdit} />
      </div>
    </section>
  )
}

function HeroButton({ primary, onClick, children }: { primary?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md px-4 py-2 text-sm font-semibold transition sm:px-6 sm:py-2.5 sm:text-base ${
        primary ? 'bg-white text-stone-950 hover:bg-white/80' : 'bg-stone-500/40 text-white hover:bg-stone-500/60'
      }`}
    >
      {children}
    </button>
  )
}
