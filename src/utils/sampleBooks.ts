import type { Book, BookStatus, Genre, ReadingGoal, ReadingLogEntry } from '../interfaces/Book'
import { coverUrlFromId } from '../services/openLibrary'

type Sample = [string, string, Genre, number, number, BookStatus, number, number | null, string?]

const SAMPLES: Sample[] = [
  ['Suç ve Ceza', 'Fyodor Dostoyevski', 'Klasik', 687, 245, 'okunuyor', 0, 9411873],
  ['Sefiller', 'Victor Hugo', 'Klasik', 408, 120, 'okunuyor', 0, 10721474],
  ['Dönüşüm', 'Franz Kafka', 'Klasik', 96, 40, 'okunuyor', 0, 12121659],
  ['Tutunamayanlar', 'Oğuz Atay', 'Roman', 724, 0, 'okunacak', 0, null],
  ['Simyacı', 'Paulo Coelho', 'Roman', 188, 0, 'okunacak', 0, 12296155],
  ['Benim Adım Kırmızı', 'Orhan Pamuk', 'Roman', 536, 0, 'okunacak', 0, 1054459],
  ['Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar', 'Roman', 384, 0, 'okunacak', 0, 12354821],
  ['Beyaz Diş', 'Jack London', 'Macera', 242, 0, 'okunacak', 0, 12208470],
  ['Kürk Mantolu Madonna', 'Sabahattin Ali', 'Roman', 160, 160, 'bitti', 5, 10848013, 'Raif Efendi ve Maria Puder. Tekrar okunacaklar listesinde.'],
  ['1984', 'George Orwell', 'Distopya', 352, 352, 'bitti', 4, 9267242],
  ['Küçük Prens', 'Antoine de Saint-Exupéry', 'Çocuk', 112, 112, 'bitti', 5, 12219639],
  ['Hayvan Çiftliği', 'George Orwell', 'Distopya', 120, 120, 'bitti', 4, 12115318],
  ['Şeker Portakalı', 'José Mauro de Vasconcelos', 'Roman', 200, 200, 'bitti', 5, 10950908],
]

const DAY = 24 * 60 * 60 * 1000

export function sampleBooks(): Book[] {
  const now = Date.now()

  return SAMPLES.map(([title, author, genre, totalPages, currentPage, status, rating, coverId, notes], index) => {
    const date = new Date(now - index * 60_000).toISOString()
    return {
      id: `ornek-${index + 1}`,
      title,
      author,
      genre,
      totalPages,
      currentPage,
      status,
      rating,
      coverUrl: coverId ? coverUrlFromId(coverId) : undefined,
      notes,
      createdAt: date,
      updatedAt: date,
    }
  })
}

export function sampleLog(books: Book[]): ReadingLogEntry[] {
  const now = Date.now()
  const log: ReadingLogEntry[] = []

  books.forEach((book, index) => {
    if (book.currentPage === 0) return
    const start = book.status === 'bitti' ? 40 + index * 12 : 2 + index * 3
    const chunk = Math.ceil(book.currentPage / 3)
    let left = book.currentPage

    for (let session = 0; session < 3 && left > 0; session++) {
      const pages = Math.min(chunk, left)
      left -= pages
      log.push({
        id: `${book.id}-${session}`,
        bookId: book.id,
        date: new Date(now - (start + (2 - session) * 2) * DAY).toISOString(),
        pages,
      })
    }
  })

  return log
}

export function sampleGoal(): ReadingGoal {
  return { year: new Date().getFullYear(), pages: 2000 }
}
