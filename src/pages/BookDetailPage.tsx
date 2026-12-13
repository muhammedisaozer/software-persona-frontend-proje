import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import BookCover from '../components/BookCover'
import BookForm from '../components/BookForm'
import ConfirmDelete from '../components/ConfirmDelete'
import Header from '../components/Header'
import Shelf from '../components/Shelf'
import StarRating from '../components/StarRating'
import Toast from '../components/Toast'
import { useLibrary } from '../hooks/useLibrary'
import type { Book, BookInput, BookStatus } from '../interfaces/Book'
import { STATUS_LABELS } from '../interfaces/Book'
import NotFoundPage from './NotFoundPage'

type Dialog = { type: 'none' } | { type: 'add' } | { type: 'edit'; book: Book } | { type: 'delete'; book: Book }

const dateFormat = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
const formatDate = (iso: string) => dateFormat.format(new Date(iso))

const STATUS_STYLES: Record<BookStatus, string> = {
  okunacak: 'bg-sky-500/15 text-sky-300',
  okunuyor: 'bg-amber-500/15 text-amber-300',
  bitti: 'bg-emerald-500/15 text-emerald-300',
}

export default function BookDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { books, log, addBook, updateBook, deleteBook } = useLibrary()

  const [dialog, setDialog] = useState<Dialog>({ type: 'none' })
  const [toast, setToast] = useState<string | null>(null)
  const closeDialog = () => setDialog({ type: 'none' })
  const clearToast = useCallback(() => setToast(null), [])

  const book = books.find((b) => b.id === id)

  const history = useMemo(
    () => log.filter((e) => e.bookId === id && e.pages !== 0).sort((a, b) => b.date.localeCompare(a.date)),
    [log, id],
  )

  const similar = useMemo(
    () => (book?.genre ? books.filter((b) => b.genre === book.genre && b.id !== book.id) : []),
    [books, book],
  )

  if (!book) return <NotFoundPage message="Bu kitap kitaplığında bulunamadı. Silinmiş olabilir." />

  const percent = book.totalPages > 0 ? Math.round((book.currentPage / book.totalPages) * 100) : 0
  const pagesLeft = Math.max(0, book.totalPages - book.currentPage)

  function update(changes: Partial<BookInput>, message?: string) {
    updateBook(book!.id, changes)
    if (changes.status === 'bitti') setToast('Tebrikler, bir kitap daha bitti! 🎉')
    else if (message) setToast(message)
  }

  function handleSubmit(input: BookInput) {
    if (dialog.type === 'edit') {
      updateBook(dialog.book.id, input)
      setToast('Kitap güncellendi')
    } else {
      addBook(input)
      setToast('Kitap kitaplığa eklendi')
    }
    closeDialog()
  }

  function handleDelete() {
    deleteBook(book!.id)
    navigate('/')
  }

  const shelfActions = {
    onEdit: (b: Book) => setDialog({ type: 'edit', book: b }),
    onDelete: (b: Book) => setDialog({ type: 'delete', book: b }),
    onQuickUpdate: (bookId: string, changes: Partial<BookInput>) => updateBook(bookId, changes),
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header onAddClick={() => setDialog({ type: 'add' })} />

      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-28">
        {book.coverUrl && (
          <img
            src={book.coverUrl}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-3xl saturate-150"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-page via-page/75 to-page/40" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-page to-transparent" aria-hidden />

        <div className="relative mx-auto max-w-[1100px] px-4 sm:px-8">
          <Link to="/" className="text-sm font-medium text-stone-400 hover:text-white">
            ← Kitaplığa dön
          </Link>

          <div className="mt-6 flex flex-col gap-8 sm:flex-row">
            <BookCover
              key={book.id}
              title={book.title}
              author={book.author}
              coverUrl={book.coverUrl?.replace('-M.jpg', '-L.jpg')}
              className="w-44 shrink-0 self-center shadow-2xl shadow-black/60 sm:w-56 sm:self-start"
            />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLES[book.status]}`}>
                  {STATUS_LABELS[book.status]}
                </span>
                {book.genre && (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-stone-200">{book.genre}</span>
                )}
              </div>

              <h1 className="mt-3 font-serif text-4xl font-extrabold leading-tight text-white sm:text-5xl">{book.title}</h1>
              <p className="mt-1 text-lg text-stone-300">{book.author}</p>

              {book.status === 'bitti' && (
                <div className="mt-4 flex items-center gap-3">
                  <StarRating value={book.rating} onChange={(rating) => update({ rating }, 'Puan kaydedildi')} />
                  <span className="text-sm text-stone-400">{book.rating ? `${book.rating}/5` : 'Puan ver'}</span>
                </div>
              )}

              <div className="mt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-stone-400">Durum</p>
                <div className="inline-flex rounded-lg bg-black/30 p-1 ring-1 ring-white/10">
                  {(Object.keys(STATUS_LABELS) as BookStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => status !== book.status && update({ status }, `Durum: ${STATUS_LABELS[status]}`)}
                      aria-pressed={book.status === status}
                      className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${
                        book.status === status ? 'bg-red-600 text-white' : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      {STATUS_LABELS[status]}
                    </button>
                  ))}
                </div>
              </div>

              {book.totalPages > 0 && (
                <div className="mt-6 max-w-md">
                  <div className="mb-1.5 flex justify-between text-sm tabular-nums text-stone-300">
                    <span>
                      {book.currentPage} / {book.totalPages} sayfa
                    </span>
                    <span className="font-semibold text-white">%{percent}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                    <div
                      className={`h-full rounded-full transition-all ${book.status === 'bitti' ? 'bg-emerald-500' : 'bg-red-600'}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  {book.status === 'okunuyor' && (
                    <PageUpdater
                      key={book.currentPage}
                      current={book.currentPage}
                      total={book.totalPages}
                      onSave={(currentPage) => update({ currentPage }, 'İlerleme kaydedildi')}
                    />
                  )}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDialog({ type: 'edit', book })}
                  className="rounded-md bg-white px-5 py-2.5 font-semibold text-stone-950 hover:bg-white/80"
                >
                  ✎ Düzenle
                </button>
                <button
                  type="button"
                  onClick={() => setDialog({ type: 'delete', book })}
                  className="rounded-md bg-white/10 px-5 py-2.5 font-semibold text-red-300 hover:bg-red-600/30"
                >
                  ✕ Sil
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1100px] space-y-10 px-4 pb-12 sm:px-8">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <InfoBox label="Toplam sayfa" value={book.totalPages ? book.totalPages.toLocaleString('tr-TR') : '–'} />
          <InfoBox label="Kalan sayfa" value={book.totalPages ? pagesLeft.toLocaleString('tr-TR') : '–'} />
          <InfoBox label="Eklenme" value={formatDate(book.createdAt)} />
          <InfoBox label="Son güncelleme" value={formatDate(book.updatedAt)} />
        </dl>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
            <h2 className="text-lg font-bold text-white">Notlarım</h2>
            {book.notes ? (
              <p className="mt-3 whitespace-pre-line font-serif text-lg italic leading-relaxed text-stone-200">
                “{book.notes}”
              </p>
            ) : (
              <p className="mt-3 text-sm text-stone-400">
                Henüz not yok.{' '}
                <button
                  type="button"
                  onClick={() => setDialog({ type: 'edit', book })}
                  className="font-semibold text-red-400 hover:text-red-300"
                >
                  Not ekle
                </button>
              </p>
            )}
          </section>

          <section className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
            <h2 className="text-lg font-bold text-white">Okuma geçmişi</h2>
            {history.length === 0 ? (
              <p className="mt-3 text-sm text-stone-400">Bu kitapta henüz okuma kaydı yok.</p>
            ) : (
              <ol className="mt-3 max-h-64 space-y-1 overflow-y-auto pr-1">
                {history.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm odd:bg-white/5"
                  >
                    <span className="text-stone-300">{formatDate(entry.date)}</span>
                    <span
                      className={`font-semibold tabular-nums ${entry.pages > 0 ? 'text-emerald-400' : 'text-stone-500'}`}
                    >
                      {entry.pages > 0 ? '+' : ''}
                      {entry.pages} sayfa
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </main>

      {similar.length > 0 && (
        <div className="mx-auto max-w-[1100px] pb-12">
          <Shelf title={`Diğer ${book.genre} kitapların`} books={similar} {...shelfActions} />
        </div>
      )}

      {(dialog.type === 'add' || dialog.type === 'edit') && (
        <BookForm book={dialog.type === 'edit' ? dialog.book : undefined} onSubmit={handleSubmit} onClose={closeDialog} />
      )}
      {dialog.type === 'delete' && (
        <ConfirmDelete
          book={dialog.book}
          onConfirm={() => {
            if (dialog.book.id === book.id) handleDelete()
            else {
              deleteBook(dialog.book.id)
              setToast('Kitap silindi')
              closeDialog()
            }
          }}
          onCancel={closeDialog}
        />
      )}
      {toast && <Toast message={toast} onDone={clearToast} />}
    </div>
  )
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
      <dt className="text-xs font-medium uppercase tracking-wide text-stone-400">{label}</dt>
      <dd className="mt-1 font-semibold text-white">{value}</dd>
    </div>
  )
}

function PageUpdater({ current, total, onSave }: { current: number; total: number; onSave: (page: number) => void }) {
  const [page, setPage] = useState(current)
  const changed = page !== current && page >= 0 && page <= total

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (changed) onSave(page)
      }}
      className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2"
    >
      <label className="flex items-center gap-2 text-sm text-stone-300">
        Kaldığın sayfa
        <input
          type="number"
          min={0}
          max={total}
          value={page}
          onChange={(e) => setPage(Number(e.target.value))}
          className="w-20 rounded-md border border-white/15 bg-black/40 px-2 sm:w-24 sm:px-2.5 py-1.5 text-white tabular-nums outline-none focus:border-white/50"
        />
      </label>
      <button
        type="submit"
        disabled={!changed}
        className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Kaydet
      </button>
      {[10, 25].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onSave(Math.min(total, current + n))}
          className="rounded-md border border-white/20 px-3 py-1.5 text-sm font-semibold text-stone-200 hover:border-white hover:bg-white hover:text-stone-950"
        >
          +{n}
        </button>
      ))}
    </form>
  )
}
