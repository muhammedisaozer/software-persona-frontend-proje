import { Link } from 'react-router'

interface LogoProps {
  className?: string
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Kitaplığım ana sayfa">
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-3 sm:h-10 sm:w-10" />
      <span className="font-display text-[2rem] leading-none tracking-wide text-red-600 drop-shadow-[0_2px_8px_rgba(220,38,38,0.35)] sm:text-[2.4rem]">
        KİTAPLIĞIM
      </span>
    </Link>
  )
}

export function LogoMark({ className = '' }: LogoProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect x="6" y="10" width="8" height="30" rx="1.5" fill="#dc2626" />
      <rect x="7.5" y="15" width="5" height="1.6" rx=".8" fill="#fecaca" />
      <rect x="7.5" y="33" width="5" height="1.6" rx=".8" fill="#fecaca" />

      <rect x="16" y="6" width="7" height="34" rx="1.5" fill="#f5f0e8" />
      <rect x="17.5" y="11" width="4" height="7" rx=".8" fill="#dc2626" />

      <rect x="25" y="13" width="7" height="27" rx="1.5" fill="#f59e0b" />
      <rect x="26.5" y="34" width="4" height="1.6" rx=".8" fill="#78350f" />

      <rect x="33" y="9" width="7" height="31" rx="1.5" fill="#991b1b" transform="rotate(14 40 40)" />

      <rect x="3" y="40" width="42" height="3" rx="1.5" fill="#e7e5e4" />
    </svg>
  )
}
