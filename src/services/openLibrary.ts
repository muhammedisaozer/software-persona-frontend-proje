import type { BookSearchResult } from '../interfaces/Book'

const SEARCH_URL = 'https://openlibrary.org/search.json'

interface OpenLibraryDoc {
  key: string
  title: string
  author_name?: string[]
  cover_i?: number
  number_of_pages_median?: number
  first_publish_year?: number
}

export function coverUrlFromId(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}

export async function searchBooks(query: string, signal?: AbortSignal): Promise<BookSearchResult[]> {
  const params = new URLSearchParams({
    q: query,
    limit: '6',
    fields: 'key,title,author_name,cover_i,number_of_pages_median,first_publish_year',
  })

  const response = await fetch(`${SEARCH_URL}?${params}`, { signal })
  if (!response.ok) throw new Error('Arama başarısız oldu')

  const data: { docs: OpenLibraryDoc[] } = await response.json()

  return data.docs.map((doc) => ({
    key: doc.key,
    title: doc.title,
    author: doc.author_name?.[0] ?? 'Bilinmeyen yazar',
    totalPages: doc.number_of_pages_median,
    coverUrl: doc.cover_i ? coverUrlFromId(doc.cover_i) : undefined,
    year: doc.first_publish_year,
  }))
}
