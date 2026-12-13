import { createContext } from 'react'
import type { Book, BookInput, ReadingGoal, ReadingLogEntry } from '../interfaces/Book'

export interface LibraryContextValue {
  books: Book[]
  log: ReadingLogEntry[]
  goal: ReadingGoal | null
  pagesThisYear: number
  addBook: (input: BookInput) => void
  updateBook: (id: string, changes: Partial<BookInput>) => void
  deleteBook: (id: string) => void
  setGoalPages: (pages: number | null) => void
}

export const LibraryContext = createContext<LibraryContextValue | null>(null)
