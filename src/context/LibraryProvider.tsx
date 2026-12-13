import { useEffect, useMemo, useState } from 'react'
import type { Book, BookInput, ReadingGoal, ReadingLogEntry } from '../interfaces/Book'
import { loadBooks, loadGoal, loadLog, saveBooks, saveGoal, saveLog } from '../utils/storage'
import { LibraryContext } from './LibraryContext'
import { currentYear, isThisYear } from '../utils/dates'

export default function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>(loadBooks)
  const [log, setLog] = useState<ReadingLogEntry[]>(loadLog)
  const [goal, setGoal] = useState<ReadingGoal | null>(loadGoal)

  useEffect(() => {
    saveBooks(books)
  }, [books])
  useEffect(() => {
    saveLog(log)
  }, [log])
  useEffect(() => {
    saveGoal(goal)
  }, [goal])

  function logPages(bookId: string, pages: number) {
    if (pages === 0) return
    setLog((prev) => [...prev, { id: crypto.randomUUID(), bookId, date: new Date().toISOString(), pages }])
  }

  function addBook(input: BookInput) {
    const now = new Date().toISOString()
    const book: Book = { ...normalize(input), id: crypto.randomUUID(), createdAt: now, updatedAt: now }
    setBooks((prev) => [book, ...prev])
    logPages(book.id, book.currentPage)
  }

  function updateBook(id: string, changes: Partial<BookInput>) {
    const old = books.find((b) => b.id === id)
    if (!old) return
    const updated: Book = { ...old, ...normalize({ ...old, ...changes }), updatedAt: new Date().toISOString() }
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)))
    logPages(id, updated.currentPage - old.currentPage)
  }

  function deleteBook(id: string) {
    setBooks((prev) => prev.filter((b) => b.id !== id))
  }

  function setGoalPages(pages: number | null) {
    setGoal(pages && pages > 0 ? { year: currentYear(), pages } : null)
  }

  const pagesThisYear = useMemo(() => {
    const total = log.filter((e) => isThisYear(e.date)).reduce((sum, e) => sum + e.pages, 0)
    return Math.max(0, total)
  }, [log])

  const activeGoal = goal?.year === currentYear() ? goal : null

  const value = { books, log, goal: activeGoal, pagesThisYear, addBook, updateBook, deleteBook, setGoalPages }

  return <LibraryContext value={value}>{children}</LibraryContext>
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
