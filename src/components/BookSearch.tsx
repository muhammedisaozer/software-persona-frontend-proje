import { useEffect, useState } from 'react'
import type { BookSearchResult } from '../interfaces/Book'
import { searchBooks } from '../services/openLibrary'

interface BookSearchProps {
  onSelect: (result: BookSearchResult) => void
}

export default function BookSearch({ onSelect }: BookSearchProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<BookSearchResult[]>([])
  const [state, setState] = useState<'idle' | 'loading' | 'error' | 'done'>('idle')

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 3) return

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setState('loading')
      try {
        setResults(await searchBooks(trimmed, controller.signal))
        setState('done')
      } catch (error) {
        if ((error as Error).name !== 'AbortError') setState('error')
      }
    }, 400)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  const active = query.trim().length >= 3
  const visible = active ? results : []
  const status = active ? state : 'idle'

  function pick(result: BookSearchResult) {
    onSelect(result)
    setQuery('')
  }

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
      <label className="block text-xs font-semibold uppercase tracking-wide text-red-400" htmlFor="book-search">
        Hızlı doldur · Open Library'de ara
      </label>
      <input
        id="book-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Örn. Sefiller, Orhan Pamuk…"
        autoComplete="off"
        className="mt-1.5 w-full rounded-lg border border-white/15 bg-stone-900 px-3 py-2 text-sm text-white placeholder:text-stone-500 outline-none focus:border-white/50"
      />

      {status === 'loading' && <p className="mt-2 text-xs text-stone-400">Aranıyor…</p>}
      {status === 'error' && <p className="mt-2 text-xs text-red-400">Arama yapılamadı. Bilgileri elle girebilirsin.</p>}
      {status === 'done' && visible.length === 0 && <p className="mt-2 text-xs text-stone-400">Sonuç bulunamadı.</p>}

      {visible.length > 0 && (
        <ul className="mt-2 max-h-56 divide-y divide-white/5 overflow-y-auto rounded-lg border border-white/10 bg-stone-900">
          {visible.map((r) => (
            <li key={r.key}>
              <button
                type="button"
                onClick={() => pick(r)}
                className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-white/10"
              >
                {r.coverUrl ? (
                  <img src={r.coverUrl} alt="" className="h-12 w-8 shrink-0 rounded-sm object-cover" />
                ) : (
                  <span className="h-12 w-8 shrink-0 rounded-sm bg-stone-800" />
                )}
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">{r.title}</span>
                  <span className="block truncate text-xs text-stone-400">
                    {r.author}
                    {r.year ? ` · ${r.year}` : ''}
                    {r.totalPages ? ` · ${r.totalPages} sayfa` : ''}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
