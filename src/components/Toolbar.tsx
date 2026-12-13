import type { SortOption, StatusFilter } from '../interfaces/Book'

interface ToolbarProps {
  filter: StatusFilter
  onFilterChange: (filter: StatusFilter) => void
  counts: Record<StatusFilter, number>
  search: string
  onSearchChange: (value: string) => void
  sort: SortOption
  onSortChange: (sort: SortOption) => void
}

const TABS: { value: StatusFilter; label: string }[] = [
  { value: 'tumu', label: 'Tümü' },
  { value: 'okunuyor', label: 'Okunuyor' },
  { value: 'okunacak', label: 'Okunacak' },
  { value: 'bitti', label: 'Bitti' },
]

const SORTS: { value: SortOption; label: string }[] = [
  { value: 'yeni', label: 'En yeni eklenen' },
  { value: 'baslik', label: 'Kitap adı (A-Z)' },
  { value: 'yazar', label: 'Yazar (A-Z)' },
  { value: 'puan', label: 'Puan (yüksekten)' },
]

export default function Toolbar(props: ToolbarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div role="tablist" aria-label="Duruma göre filtrele" className="flex gap-0.5 rounded-full bg-stone-200/70 p-1 lg:w-fit">
        {TABS.map((tab) => {
          const active = props.filter === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => props.onFilterChange(tab.value)}
              className={`flex-1 whitespace-nowrap rounded-full px-2 py-1.5 text-[13px] font-medium transition sm:px-4 sm:text-sm lg:flex-none ${
                active ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
              <span className={`ml-1 tabular-nums sm:ml-1.5 ${active ? 'text-orange-800' : 'text-stone-400'}`}>
                {props.counts[tab.value]}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="relative flex-1 sm:w-64 sm:flex-none">
          <span className="sr-only">Kitap veya yazar ara</span>
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" aria-hidden>
            ⌕
          </span>
          <input
            type="search"
            value={props.search}
            onChange={(e) => props.onSearchChange(e.target.value)}
            placeholder="Kitap veya yazar ara…"
            className="w-full rounded-full border border-stone-300 bg-white py-2 pl-8 pr-4 text-sm outline-none focus:border-orange-800 focus:ring-2 focus:ring-orange-800/20"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-stone-600">
          <span className="sr-only sm:not-sr-only">Sırala:</span>
          <select
            value={props.sort}
            onChange={(e) => props.onSortChange(e.target.value as SortOption)}
            className="rounded-full border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-800"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}
