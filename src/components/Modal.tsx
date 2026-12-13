import { useEffect, useRef } from 'react'

interface ModalProps {
  title: string
  onClose: () => void
  children: React.ReactNode
  size?: 'sm' | 'lg'
}

export default function Modal({ title, onClose, children, size = 'lg' }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      aria-label={title}
      className={`m-auto w-[calc(100%-2rem)] rounded-2xl bg-[#fbf7f0] p-0 shadow-2xl backdrop:bg-stone-900/50 backdrop:backdrop-blur-sm ${
        size === 'sm' ? 'max-w-sm' : 'max-w-xl'
      }`}
    >
      <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
        <h2 className="font-serif text-xl font-bold text-stone-900">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="rounded-full p-1.5 text-xl leading-none text-stone-500 hover:bg-stone-200 hover:text-stone-900"
        >
          ×
        </button>
      </div>
      <div className="px-6 py-5">{children}</div>
    </dialog>
  )
}
