import { useState } from 'react'
import Modal from './Modal'
import { currentYear } from '../utils/dates'

interface GoalFormProps {
  current?: number
  onSave: (pages: number | null) => void
  onClose: () => void
}

const PRESETS = [2000, 4000, 6000, 10000]

export default function GoalForm({ current, onSave, onClose }: GoalFormProps) {
  const [pages, setPages] = useState(current ?? 4000)
  const [error, setError] = useState('')
  const year = currentYear()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!Number.isFinite(pages) || pages < 1) {
      setError('Hedef en az 1 sayfa olmalı.')
      return
    }
    onSave(Math.round(pages))
  }

  return (
    <Modal title={`${year} okuma hedefi`} onClose={onClose} size="sm">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <p className="text-sm text-stone-300">Bu yıl kaç sayfa okumak istiyorsun?</p>

        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPages(p)
                setError('')
              }}
              className={`rounded-lg border py-2 text-sm font-semibold tabular-nums transition ${
                pages === p ? 'border-red-600 bg-red-600 text-white' : 'border-white/15 text-stone-300 hover:border-white/40'
              }`}
            >
              {p.toLocaleString('tr-TR')}
            </button>
          ))}
        </div>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-stone-300">veya kendin yaz</span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              value={pages || ''}
              onChange={(e) => {
                setPages(Number(e.target.value))
                setError('')
              }}
              className="w-full rounded-lg border border-white/15 bg-stone-900 px-3 py-2 text-sm text-white outline-none focus:border-white/50"
            />
            <span className="text-sm text-stone-400">sayfa</span>
          </div>
          {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
          {pages > 0 && (
            <span className="mt-1.5 block text-xs text-stone-400">
              Ayda yaklaşık {Math.round(pages / 12).toLocaleString('tr-TR')} sayfa demek.
            </span>
          )}
        </label>

        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
          {current ? (
            <button type="button" onClick={() => onSave(null)} className="text-sm text-stone-400 hover:text-red-400">
              Hedefi kaldır
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 text-sm font-medium text-stone-300 hover:bg-white/10"
            >
              Vazgeç
            </button>
            <button type="submit" className="rounded-md bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-500">
              Kaydet
            </button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
