import type { Book } from '../interfaces/Book'
import { coverUrlFromId } from '../services/openLibrary'

export function sampleBooks(): Book[] {
  const now = Date.now()
  const at = (minutesAgo: number) => new Date(now - minutesAgo * 60_000).toISOString()

  return [
    {
      id: crypto.randomUUID(),
      title: 'Kürk Mantolu Madonna',
      coverUrl: coverUrlFromId(10848013),
      author: 'Sabahattin Ali',
      totalPages: 160,
      currentPage: 160,
      status: 'bitti',
      rating: 5,
      notes: 'Raif Efendi ve Maria Puder. Tekrar okunacaklar listesinde.',
      createdAt: at(50),
      updatedAt: at(50),
    },
    {
      id: crypto.randomUUID(),
      title: 'Suç ve Ceza',
      coverUrl: coverUrlFromId(9411873),
      author: 'Fyodor Dostoyevski',
      totalPages: 687,
      currentPage: 245,
      status: 'okunuyor',
      rating: 0,
      createdAt: at(40),
      updatedAt: at(40),
    },
    {
      id: crypto.randomUUID(),
      title: 'Simyacı',
      coverUrl: coverUrlFromId(12296155),
      author: 'Paulo Coelho',
      totalPages: 188,
      currentPage: 0,
      status: 'okunacak',
      rating: 0,
      createdAt: at(30),
      updatedAt: at(30),
    },
    {
      id: crypto.randomUUID(),
      title: '1984',
      coverUrl: coverUrlFromId(9267242),
      author: 'George Orwell',
      totalPages: 352,
      currentPage: 352,
      status: 'bitti',
      rating: 4,
      createdAt: at(20),
      updatedAt: at(20),
    },
    {
      id: crypto.randomUUID(),
      title: 'Tutunamayanlar',
      author: 'Oğuz Atay',
      totalPages: 724,
      currentPage: 0,
      status: 'okunacak',
      rating: 0,
      createdAt: at(10),
      updatedAt: at(10),
    },
  ]
}
