import { useCallback, useMemo, useState } from 'react'
import BookForm from '../components/BookForm'
import BookList from '../components/BookList'
import ConfirmDelete from '../components/ConfirmDelete'
import Header from '../components/Header'
import StatsBar from '../components/StatsBar'
import Toast from '../components/Toast'
import Toolbar from '../components/Toolbar'
import { useBooks } from '../hooks/useBooks'
import type { Book, BookInput, SortOption, StatusFilter } from '../interfaces/Book'

type Dialog = { type: 'none' } | { type: 'add' } | { type: 'edit'; book: Book } | { type: 'delete'; book: Book }

export default function LibraryPage() {
  const { books, addBook, updateBook, deleteBook } = useBooks()

  const [filter, setFilter] = useState<StatusFilter>('tumu')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortOption>('yeni')
  const [dialog, setDialog] = useState<Dialog>({ type: 'none' })
  const [toast, setToast] = useState<string | null>(null)

  const closeDialog = () => setDialog({ type: 'none' })
  const clearToast = useCallback(() => setToast(null), [])

  const counts = useMemo(
    () => ({
      tumu: books.length,
      okunacak: books.filter((b) => b.status === 'okunacak').length,
      okunuyor: books.filter((b) => b.status === 'okunuyor').length,
      bitti: books.filter((b) => b.status === 'bitti').length,
    }),
    [books],
  )

  const visibleBooks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr')
    const filtered = books.filter(
      (b) =>
        (filter === 'tumu' || b.status === filter) &&
        (!q || b.title.toLocaleLowerCase('tr').includes(q) || b.author.toLocaleLowerCase('tr').includes(q)),
    )

    const compare: Record<SortOption, (a: Book, b: Book) => number> = {
      yeni: (a, b) => b.createdAt.localeCompare(a.createdAt),
      baslik: (a, b) => a.title.localeCompare(b.title, 'tr'),
      yazar: (a, b) => a.author.localeCompare(b.author, 'tr'),
      puan: (a, b) => b.rating - a.rating,
    }
    return [...filtered].sort(compare[sort])
  }, [books, filter, search, sort])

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

  return (
    <div className="min-h-screen">
      <Header onAddClick={() => setDialog({ type: 'add' })} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <StatsBar books={books} />

        <Toolbar
          filter={filter}
          onFilterChange={setFilter}
          counts={counts}
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
        />

        <BookList
          books={visibleBooks}
          hasAnyBooks={books.length > 0}
          onEdit={(book) => setDialog({ type: 'edit', book })}
          onDelete={(book) => setDialog({ type: 'delete', book })}
          onQuickUpdate={handleQuickUpdate}
          onAddClick={() => setDialog({ type: 'add' })}
        />
      </main>

      <footer className="py-8 text-center text-xs text-stone-400">
        Veriler tarayıcında (LocalStorage) saklanır · Kapaklar: Open Library
      </footer>

      {(dialog.type === 'add' || dialog.type === 'edit') && (
        <BookForm book={dialog.type === 'edit' ? dialog.book : undefined} onSubmit={handleSubmit} onClose={closeDialog} />
      )}
      {dialog.type === 'delete' && <ConfirmDelete book={dialog.book} onConfirm={handleDelete} onCancel={closeDialog} />}
      {toast && <Toast message={toast} onDone={clearToast} />}
    </div>
  )
}
