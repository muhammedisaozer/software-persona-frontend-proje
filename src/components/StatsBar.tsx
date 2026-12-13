import type { Book } from '../interfaces/Book'

interface StatsBarProps {
  books: Book[]
}

export default function StatsBar({ books }: StatsBarProps) {
  const finished = books.filter((b) => b.status === 'bitti')
  const reading = books.filter((b) => b.status === 'okunuyor').length
  const pagesRead = books.reduce((sum, b) => sum + b.currentPage, 0)
  const rated = finished.filter((b) => b.rating > 0)
  const avgRating = rated.length ? rated.reduce((s, b) => s + b.rating, 0) / rated.length : 0

  const stats = [
    { label: 'Toplam kitap', value: books.length.toString() },
    { label: 'Okunuyor', value: reading.toString() },
    { label: 'Biten', value: finished.length.toString() },
    { label: 'Okunan sayfa', value: pagesRead.toLocaleString('tr-TR') },
    { label: 'Ortalama puan', value: avgRating ? `${avgRating.toFixed(1)} ★` : '–' },
  ]

  return (
    <section aria-label="İstatistikler" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-stone-200 bg-white px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{stat.label}</p>
          <p className="mt-1 font-serif text-2xl font-bold tabular-nums text-stone-900">{stat.value}</p>
        </div>
      ))}
    </section>
  )
}
