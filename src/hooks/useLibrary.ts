import { use } from 'react'
import { LibraryContext } from '../context/LibraryContext'

export function useLibrary() {
  const library = use(LibraryContext)
  if (!library) throw new Error('useLibrary, LibraryProvider içinde kullanılmalı')
  return library
}
