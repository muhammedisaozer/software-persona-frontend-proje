import { useState } from 'react'

interface BookCoverProps {
  title: string
  author: string
  coverUrl?: string
  className?: string
}

const PALETTES = [
  'from-rose-800 to-rose-950',
  'from-emerald-800 to-emerald-950',
  'from-sky-800 to-sky-950',
  'from-amber-700 to-amber-900',
  'from-violet-800 to-violet-950',
  'from-teal-800 to-teal-950',
  'from-orange-800 to-stone-900',
]

function paletteFor(text: string) {
  let hash = 0
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) | 0
  return PALETTES[Math.abs(hash) % PALETTES.length]
}

export default function BookCover({ title, author, coverUrl, className = '' }: BookCoverProps) {
  const [failed, setFailed] = useState(false)
  const base = `relative aspect-[2/3] overflow-hidden rounded-md shadow-lg shadow-black/40 ring-1 ring-white/20 ${className}`

  if (coverUrl && !failed) {
    return (
      <div className={`${base} bg-stone-800`}>
        <img
          src={coverUrl}
          alt={`${title} kapağı`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className={`${base} flex flex-col justify-between bg-gradient-to-br p-3 text-amber-50 ${paletteFor(title)}`}>
      <span className="absolute inset-y-0 left-1.5 w-px bg-white/20" aria-hidden />
      <p className="font-serif text-sm font-semibold leading-tight [overflow-wrap:anywhere]">{title}</p>
      <p className="text-[10px] uppercase tracking-wider text-amber-100/70">{author}</p>
    </div>
  )
}
