interface StarRatingProps {
  value: number
  onChange?: (value: number) => void
  size?: 'sm' | 'md'
}

export default function StarRating({ value, onChange, size = 'md' }: StarRatingProps) {
  const textSize = size === 'sm' ? 'text-base' : 'text-2xl'

  return (
    <div className="flex items-center gap-0.5" role={onChange ? 'radiogroup' : 'img'} aria-label={`Puan: ${value} / 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value
        const className = `${textSize} leading-none ${filled ? 'text-amber-500' : 'text-stone-300'}`

        if (!onChange) {
          return (
            <span key={star} className={className} aria-hidden>
              ★
            </span>
          )
        }

        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={star === value}
            aria-label={`${star} yıldız`}
            onClick={() => onChange(star === value ? 0 : star)}
            className={`${className} cursor-pointer transition hover:scale-110 hover:text-amber-400`}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
