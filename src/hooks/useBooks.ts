import { useEffect, useState } from 'react'
import type { Book, BookInput } from '../interfaces/Book'
import { loadBooks, saveBooks } from '../utils/storage'

export function useBooks() {
  const [books, setBooks] = useState<Book[]>(loadBooks)

  useEffect(() => {
    saveBooks(books)
  }, [books])

  function addBook(input: BookInput) {
    const now = new Date().toISOString()
    const book: Book = { ...normalize(input), id: crypto.randomUUID(), createdAt: now, updatedAt: now }
    setBooks((prev) => [book, ...prev])
  }

  function updateBook(id: string, changes: Partial<BookInput>) {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? { ...book, ...normalize({ ...book, ...changes }), updatedAt: new Date().toISOString() }
          : book,
      ),
    )
  }

  function deleteBook(id: string) {
    setBooks((prev) => prev.filter((book) => book.id !== id))
  }

  return { books, addBook, updateBook, deleteBook }
}

function normalize<T extends BookInput>(input: T): T {
  const totalPages = Math.max(0, Math.round(input.totalPages || 0))
  let currentPage = Math.min(Math.max(0, Math.round(input.currentPage || 0)), totalPages || Infinity)
  let status = input.status

  if (status === 'bitti') currentPage = totalPages
  else if (status === 'okunacak') currentPage = 0
  else if (totalPages > 0 && currentPage >= totalPages) status = 'bitti'

  return { ...input, totalPages, currentPage, status, title: input.title.trim(), author: input.author.trim() }
}
