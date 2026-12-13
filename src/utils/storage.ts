import type { Book, ReadingGoal, ReadingLogEntry } from '../interfaces/Book'
import { sampleBooks, sampleGoal, sampleLog } from './sampleBooks'

const KEYS = {
  books: 'kitapligim.books',
  log: 'kitapligim.log',
  goal: 'kitapligim.goal',
}

function read<T>(key: string, fallback: () => T): T {
  const raw = localStorage.getItem(key)
  if (raw === null) return fallback()
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback()
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}

let firstVisitBooks: Book[] | null = null

export function loadBooks(): Book[] {
  return read(KEYS.books, () => (firstVisitBooks = sampleBooks()))
}

export function loadLog(): ReadingLogEntry[] {
  return read(KEYS.log, () => (firstVisitBooks ? sampleLog(firstVisitBooks) : []))
}

export function loadGoal(): ReadingGoal | null {
  return read(KEYS.goal, () => (firstVisitBooks ? sampleGoal() : null))
}

export const saveBooks = (books: Book[]) => write(KEYS.books, books)
export const saveLog = (log: ReadingLogEntry[]) => write(KEYS.log, log)
export const saveGoal = (goal: ReadingGoal | null) => write(KEYS.goal, goal)
