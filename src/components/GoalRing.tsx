import type { ReadingGoal } from '../interfaces/Book'
import { currentYear, daysLeftInYear } from '../utils/dates'

interface GoalRingProps {
  goal: ReadingGoal | null
  pagesRead: number
  onEdit: () => void
}

const RADIUS = 42
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function GoalRing({ goal, pagesRead, onEdit }: GoalRingProps) {
  const year = currentYear()

  if (!goal) {
    return (
      <button
        type="button"
        onClick={onEdit}
        className="flex items-center gap-3 rounded-xl border border-dashed border-white/25 px-5 py-4 text-left transition hover:border-white/60"
      >
        <span className="text-3xl" aria-hidden>
          🎯
        </span>
        <span>
          <span className="block font-semibold text-white">{year} için hedef belirle</span>
          <span className="block text-sm text-stone-400">Bu yıl kaç sayfa okumak istiyorsun?</span>
        </span>
      </button>
    )
  }

  const ratio = Math.min(1, pagesRead / goal.pages)
  const percent = Math.round((pagesRead / goal.pages) * 100)
  const done = pagesRead >= goal.pages
  const left = Math.max(0, goal.pages - pagesRead)

  const perDay = Math.ceil(left / daysLeftInYear())

  return (
    <div className="flex items-center gap-4 rounded-xl bg-black/30 px-4 py-3 ring-1 ring-white/10 backdrop-blur">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke={done ? '#10b981' : '#dc2626'}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - ratio)}
            className="transition-[stroke-dashoffset] duration-700"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-serif text-xl font-bold text-white">
          %{percent}
        </span>
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-stone-400">{year} sayfa hedefi</p>
        <p className="mt-0.5 font-serif text-xl font-bold tabular-nums text-white">
          {pagesRead.toLocaleString('tr-TR')}
          <span className="text-base font-normal text-stone-400"> / {goal.pages.toLocaleString('tr-TR')}</span>
        </p>
        <p className="text-sm text-stone-400">
          {done ? 'Hedefe ulaştın! 🎉' : `Günde ~${perDay} sayfa ile yetişir`}
        </p>
        <button type="button" onClick={onEdit} className="mt-1 text-xs font-semibold text-red-400 hover:text-red-300">
          Hedefi değiştir
        </button>
      </div>
    </div>
  )
}
