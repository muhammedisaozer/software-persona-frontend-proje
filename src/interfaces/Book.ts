export type BookStatus = 'okunacak' | 'okunuyor' | 'bitti'

export const GENRES = [
  'Roman',
  'Klasik',
  'Distopya',
  'Bilim Kurgu',
  'Fantastik',
  'Macera',
  'Polisiye',
  'Tarih',
  'Felsefe',
  'Biyografi',
  'Kişisel Gelişim',
  'Şiir',
  'Çocuk',
  'Diğer',
] as const

export type Genre = (typeof GENRES)[number]

export interface Book {
  id: string
  title: string
  author: string
  genre?: Genre
  totalPages: number
  currentPage: number
  status: BookStatus
  rating: number
  coverUrl?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export type BookInput = Omit<Book, 'id' | 'createdAt' | 'updatedAt'>

export type SortOption = 'yeni' | 'baslik' | 'yazar' | 'puan'

export interface ReadingLogEntry {
  id: string
  bookId: string
  date: string
  pages: number
}

export interface ReadingGoal {
  year: number
  pages: number
}

export interface BookSearchResult {
  key: string
  title: string
  author: string
  totalPages?: number
  coverUrl?: string
  year?: number
}

export const STATUS_LABELS: Record<BookStatus, string> = {
  okunacak: 'Okunacak',
  okunuyor: 'Okunuyor',
  bitti: 'Bitti',
}
