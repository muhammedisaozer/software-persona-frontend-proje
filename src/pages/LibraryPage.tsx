import { useCallback, useMemo, useState } from 'react'
import BookForm from '../components/BookForm'
import ConfirmDelete from '../components/ConfirmDelete'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Shelf from '../components/Shelf'
import Toast from '../components/Toast'
import { useBooks } from '../hooks/useBooks'
import type { Book, BookInput, SortOption } from '../interfaces/Book'

type Dialog = { type: 'none' } | { type: 'add' } | { type: 'edit'; book: Book } | { type: 'delete'; book: Book }

const SORTERS: Record<SortOption, (a: Book, b: Book) => number> = {
  yeni: (a, b) => b.createdAt.localeCompare(a.createdAt),
  baslik: (a, b) => a.title.localeCompare(b.title, 'tr'),
  yazar: (a, b) => a.author.localeCompare(b.author, 'tr'),
  puan: (a, b) => b.rating - a.rating,
}

export default function LibraryPage() {
  const { books, addBook, updateBook, deleteBook } = useBooks()

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortOption>('yeni')
  const [dialog, setDialog] = useState<Dialog>({ type: 'none' })
  const [toast, setToast] = useState<string | null>(null)

  const closeDialog = () => setDialog({ type: 'none' })
  const clearToast = useCallback(() => setToast(null), [])

  const visibleBooks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr')
    const filtered = q
      ? books.filter(
          (b) => b.title.toLocaleLowerCase('tr').includes(q) || b.author.toLocaleLowerCase('tr').includes(q),
        )
      : books
    return [...filtered].sort(SORTERS[sort])
  }, [books, search, sort])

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

  const shelfActions = {
    onEdit: (book: Book) => setDialog({ type: 'edit', book }),
    onDelete: (book: Book) => setDialog({ type: 'delete', book }),
    onQuickUpdate: handleQuickUpdate,
  }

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
      />

      <main className="mx-auto max-w-[1400px] space-y-8 pb-12">
        {shelves.map((shelf) => (
          <Shelf key={shelf.title} title={shelf.title} books={shelf.books} {...shelfActions} />
        ))}

        {search && visibleBooks.length === 0 && (
          <p className="px-4 py-10 text-center text-stone-400 sm:px-8">
            “{search}” için sonuç bulunamadı.
          </p>
        )}
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-stone-500">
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
