import { useEffect, useState } from 'react'
import type { SortOption } from '../interfaces/Book'

interface HeaderProps {
  onAddClick: () => void
  search: string
  onSearchChange: (value: string) => void
  sort: SortOption
  onSortChange: (sort: SortOption) => void
}

const SORTS: { value: SortOption; label: string }[] = [
  { value: 'yeni', label: 'En yeni' },
  { value: 'baslik', label: 'Kitap adı' },
  { value: 'yazar', label: 'Yazar' },
  { value: 'puan', label: 'Puan' },
]

export default function Header({ onAddClick, search, onSearchChange, sort, onSortChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled ? 'bg-stone-950/95 shadow-lg shadow-black/40 backdrop-blur' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-4 py-3 sm:px-8 sm:py-4">
        <div className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="h-9 w-9" />
          <h1 className="font-serif text-2xl font-extrabold tracking-tight text-white">Kitaplığım</h1>
        </div>

        <div className="order-3 flex w-full gap-2 sm:order-none sm:ml-auto sm:w-auto">
          <label className="relative flex-1 sm:w-60 sm:flex-none">
            <span className="sr-only">Kitap veya yazar ara</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" aria-hidden>
              ⌕
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Kitap veya yazar ara…"
              className="w-full rounded-md border border-white/15 bg-black/50 py-2 pl-8 pr-3 text-sm text-white placeholder:text-stone-500 outline-none focus:border-white/50"
            />
          </label>
          <label>
            <span className="sr-only">Sırala</span>
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-full rounded-md border border-white/15 bg-black/50 px-2.5 text-sm text-white outline-none focus:border-white/50"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value} className="bg-stone-900">
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className="ml-auto flex items-center gap-1.5 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:ml-0"
        >
          <span className="text-lg leading-none">+</span> Kitap Ekle
        </button>
      </div>
    </header>
  )
}
