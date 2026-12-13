import type { Book, BookStatus } from '../interfaces/Book'
import { coverUrlFromId } from '../services/openLibrary'

type Sample = [string, string, number, number, BookStatus, number, number | null, string?]

const SAMPLES: Sample[] = [
  ['Suç ve Ceza', 'Fyodor Dostoyevski', 687, 245, 'okunuyor', 0, 9411873],
  ['Sefiller', 'Victor Hugo', 408, 120, 'okunuyor', 0, 10721474],
  ['Dönüşüm', 'Franz Kafka', 96, 40, 'okunuyor', 0, 12121659],
  ['Tutunamayanlar', 'Oğuz Atay', 724, 0, 'okunacak', 0, null],
  ['Simyacı', 'Paulo Coelho', 188, 0, 'okunacak', 0, 12296155],
  ['Benim Adım Kırmızı', 'Orhan Pamuk', 536, 0, 'okunacak', 0, 1054459],
  ['Saatleri Ayarlama Enstitüsü', 'Ahmet Hamdi Tanpınar', 384, 0, 'okunacak', 0, 12354821],
  ['Beyaz Diş', 'Jack London', 242, 0, 'okunacak', 0, 12208470],
  ['Kürk Mantolu Madonna', 'Sabahattin Ali', 160, 160, 'bitti', 5, 10848013, 'Raif Efendi ve Maria Puder. Tekrar okunacaklar listesinde.'],
  ['1984', 'George Orwell', 352, 352, 'bitti', 4, 9267242],
  ['Küçük Prens', 'Antoine de Saint-Exupéry', 112, 112, 'bitti', 5, 12219639],
  ['Hayvan Çiftliği', 'George Orwell', 120, 120, 'bitti', 4, 12115318],
  ['Şeker Portakalı', 'José Mauro de Vasconcelos', 200, 200, 'bitti', 5, 10950908],
]

export function sampleBooks(): Book[] {
  const now = Date.now()

  return SAMPLES.map(([title, author, totalPages, currentPage, status, rating, coverId, notes], index) => {
    const date = new Date(now - index * 60_000).toISOString()
    return {
      id: crypto.randomUUID(),
      title,
      author,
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
