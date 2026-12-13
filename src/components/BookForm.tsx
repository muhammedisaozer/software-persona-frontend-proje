import { useState } from 'react'
import type { Book, BookInput, BookSearchResult, BookStatus } from '../interfaces/Book'
import { STATUS_LABELS } from '../interfaces/Book'
import BookCover from './BookCover'
import BookSearch from './BookSearch'
import Modal from './Modal'
import StarRating from './StarRating'

interface BookFormProps {
  book?: Book
  onSubmit: (input: BookInput) => void
  onClose: () => void
}

const EMPTY: BookInput = {
  title: '',
  author: '',
  totalPages: 0,
  currentPage: 0,
  status: 'okunacak',
  rating: 0,
  coverUrl: '',
  notes: '',
}

const inputClass =
  'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-orange-800 focus:ring-2 focus:ring-orange-800/20'

export default function BookForm({ book, onSubmit, onClose }: BookFormProps) {
  const isEdit = Boolean(book)
  const [form, setForm] = useState<BookInput>(() => (book ? { ...EMPTY, ...book } : EMPTY))
  const [errors, setErrors] = useState<Partial<Record<keyof BookInput, string>>>({})

  function set<K extends keyof BookInput>(key: K, value: BookInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function fillFromSearch(result: BookSearchResult) {
    setForm((prev) => ({
      ...prev,
      title: result.title,
      author: result.author,
      totalPages: result.totalPages ?? prev.totalPages,
      coverUrl: result.coverUrl ?? '',
    }))
    setErrors({})
  }

  function validate() {
    const next: typeof errors = {}
    if (!form.title.trim()) next.title = 'Kitap adı zorunlu.'
    if (!form.author.trim()) next.author = 'Yazar zorunlu.'
    if (form.totalPages < 0) next.totalPages = 'Geçerli bir sayı gir.'
    if (form.totalPages > 0 && form.currentPage > form.totalPages)
      next.currentPage = 'Kaldığın sayfa toplam sayfadan büyük olamaz.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...form, coverUrl: form.coverUrl?.trim() || undefined, notes: form.notes?.trim() || undefined })
  }

  return (
    <Modal title={isEdit ? 'Kitabı düzenle' : 'Yeni kitap ekle'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <BookSearch onSelect={fillFromSearch} />

        <div className="flex gap-4">
          <BookCover
            title={form.title || 'Kitap adı'}
            author={form.author || 'Yazar'}
            coverUrl={form.coverUrl || undefined}
            className="w-24 shrink-0 self-start"
            key={form.coverUrl}
          />

          <div className="flex-1 space-y-3">
            <Field label="Kitap adı *" error={errors.title}>
              <input className={inputClass} value={form.title} onChange={(e) => set('title', e.target.value)} />
            </Field>
            <Field label="Yazar *" error={errors.author}>
              <input className={inputClass} value={form.author} onChange={(e) => set('author', e.target.value)} />
            </Field>
          </div>
        </div>

        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-stone-700">Durum</legend>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(STATUS_LABELS) as BookStatus[]).map((status) => (
              <label
                key={status}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium transition ${
                  form.status === status
                    ? 'border-orange-800 bg-orange-900 text-amber-50'
                    : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={form.status === status}
                  onChange={() => set('status', status)}
                  className="sr-only"
                />
                {STATUS_LABELS[status]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Toplam sayfa" error={errors.totalPages}>
            <input
              type="number"
              min={0}
              className={inputClass}
              value={form.totalPages || ''}
              onChange={(e) => set('totalPages', Number(e.target.value))}
            />
          </Field>
          {form.status === 'okunuyor' && (
            <Field label="Kaldığın sayfa" error={errors.currentPage}>
              <input
                type="number"
                min={0}
                className={inputClass}
                value={form.currentPage || ''}
                onChange={(e) => set('currentPage', Number(e.target.value))}
              />
            </Field>
          )}
          {form.status === 'bitti' && (
            <div>
              <span className="mb-1 block text-sm font-medium text-stone-700">Puanın</span>
              <StarRating value={form.rating} onChange={(v) => set('rating', v)} />
            </div>
          )}
        </div>

        <Field label="Notlar">
          <textarea
            rows={3}
            className={inputClass}
            value={form.notes ?? ''}
            onChange={(e) => set('notes', e.target.value)}
            placeholder="Sevdiğin bir alıntı, düşüncelerin…"
          />
        </Field>

        <Field label="Kapak görseli adresi (isteğe bağlı)">
          <input
            type="url"
            className={inputClass}
            value={form.coverUrl ?? ''}
            onChange={(e) => set('coverUrl', e.target.value)}
            placeholder="https://…"
          />
        </Field>

        <div className="flex justify-end gap-2 border-t border-stone-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-200"
          >
            Vazgeç
          </button>
          <button
            type="submit"
            className="rounded-full bg-orange-900 px-5 py-2 text-sm font-semibold text-amber-50 hover:bg-orange-800"
          >
            {isEdit ? 'Değişiklikleri kaydet' : 'Kitaplığa ekle'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-700">{error}</span>}
    </label>
  )
}
