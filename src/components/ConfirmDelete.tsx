import type { Book } from '../interfaces/Book'
import Modal from './Modal'

interface ConfirmDeleteProps {
  book: Book
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDelete({ book, onConfirm, onCancel }: ConfirmDeleteProps) {
  return (
    <Modal title="Kitabı sil" onClose={onCancel} size="sm">
      <p className="text-stone-300">
        <strong className="font-semibold text-white">{book.title}</strong> kitaplığından silinsin mi? Bu işlem geri
        alınamaz.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md px-4 py-2 text-sm font-medium text-stone-300 hover:bg-white/10"
        >
          Vazgeç
        </button>
        <button
          type="button"
          onClick={onConfirm}
          autoFocus
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
        >
          Evet, sil
        </button>
      </div>
    </Modal>
  )
}
