import type { Book } from '../interfaces/Book'
import { sampleBooks } from './sampleBooks'

const STORAGE_KEY = 'kitapligim.books'

export function loadBooks(): Book[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return sampleBooks()

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Book[]) : []
  } catch {
    return []
  }
}

export function saveBooks(books: Book[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
}
