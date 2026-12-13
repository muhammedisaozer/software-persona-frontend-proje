import { useCallback, useMemo, useState } from 'react'
import BookForm from '../components/BookForm'
import ConfirmDelete from '../components/ConfirmDelete'
import GenreFilter from '../components/GenreFilter'
import GoalForm from '../components/GoalForm'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Shelf from '../components/Shelf'
import Toast from '../components/Toast'
import { useLibrary } from '../hooks/useLibrary'
import type { Book, BookInput, Genre, SortOption } from '../interfaces/Book'

type Dialog =
  | { type: 'none' }
  | { type: 'add' }
  | { type: 'edit'; book: Book }
  | { type: 'delete'; book: Book }
  | { type: 'goal' }

const SORTERS: Record<SortOption, (a: Book, b: Book) => number> = {
  yeni: (a, b) => b.createdAt.localeCompare(a.createdAt),
  baslik: (a, b) => a.title.localeCompare(b.title, 'tr'),
  yazar: (a, b) => a.author.localeCompare(b.author, 'tr'),
  puan: (a, b) => b.rating - a.rating,
}

export default function LibraryPage() {
  const { books, goal, pagesThisYear, addBook, updateBook, deleteBook, setGoalPages } = useLibrary()

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortOption>('yeni')
  const [genre, setGenre] = useState<Genre | null>(null)
  const [dialog, setDialog] = useState<Dialog>({ type: 'none' })
  const [toast, setToast] = useState<string | null>(null)

  const closeDialog = () => setDialog({ type: 'none' })
  const clearToast = useCallback(() => setToast(null), [])

  const visibleBooks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr')
    const filtered = books.filter(
      (b) =>
        (!genre || b.genre === genre) &&
        (!q || b.title.toLocaleLowerCase('tr').includes(q) || b.author.toLocaleLowerCase('tr').includes(q)),
    )
    return [...filtered].sort(SORTERS[sort])
  }, [books, search, sort, genre])

  const featured = useMemo(() => {
    const byUpdate = [...books].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    return byUpdate.find((b) => b.status === 'okunuyor') ?? byUpdate.find((b) => b.status === 'okunacak')
  }, [books])

  const shelves = [
    { title: 'Okumaya devam et', books: visibleBooks.filter((b) => b.status === 'okunuyor') },
    { title: 'Okuma listem', books: visibleBooks.filter((b) => b.status === 'okunacak') },
    { title: 'Bitirdiklerim', books: visibleBooks.filter((b) => b.status === 'bitti') },
  ]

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

  function handleQuickUpdate(id: string, changes: Partial<BookInput>) {
    updateBook(id, changes)
    if (changes.status === 'bitti') setToast('Tebrikler, bir kitap daha bitti! 🎉')
  }

  function handleDelete() {
    if (dialog.type !== 'delete') return
    deleteBook(dialog.book.id)
    setToast('Kitap silindi')
    closeDialog()
  }

  function handleGoalSave(pages: number | null) {
    setGoalPages(pages)
    setToast(pages ? 'Hedef kaydedildi 🎯' : 'Hedef kaldırıldı')
    closeDialog()
  }

  const shelfActions = {
    onEdit: (book: Book) => setDialog({ type: 'edit', book }),
    onDelete: (book: Book) => setDialog({ type: 'delete', book }),
    onQuickUpdate: handleQuickUpdate,
  }

  const filtering = Boolean(search || genre)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header
        onAddClick={() => setDialog({ type: 'add' })}
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
      />

      <Hero
        book={featured}
        books={books}
        onEdit={shelfActions.onEdit}
        onQuickUpdate={handleQuickUpdate}
        onAddClick={() => setDialog({ type: 'add' })}
        goal={goal}
        pagesThisYear={pagesThisYear}
        onGoalEdit={() => setDialog({ type: 'goal' })}
      />

      <main className="mx-auto max-w-[1400px] space-y-8 pb-12">
        <h1 className="sr-only">Kitaplığım</h1>
        <GenreFilter books={books} value={genre} onChange={setGenre} />

        {shelves.map((shelf) => (
          <Shelf key={shelf.title} title={shelf.title} books={shelf.books} {...shelfActions} />
        ))}

        {filtering && visibleBooks.length === 0 && (
          <p className="px-4 py-10 text-center text-stone-400 sm:px-8">Bu filtreye uyan kitap bulunamadı.</p>
        )}
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-stone-500">
        Veriler tarayıcında (LocalStorage) saklanır · Kapaklar: Open Library
      </footer>

      {(dialog.type === 'add' || dialog.type === 'edit') && (
        <BookForm book={dialog.type === 'edit' ? dialog.book : undefined} onSubmit={handleSubmit} onClose={closeDialog} />
      )}
      {dialog.type === 'delete' && <ConfirmDelete book={dialog.book} onConfirm={handleDelete} onCancel={closeDialog} />}
      {dialog.type === 'goal' && <GoalForm current={goal?.pages} onSave={handleGoalSave} onClose={closeDialog} />}
      {toast && <Toast message={toast} onDone={clearToast} />}
    </div>
  )
}
