export function currentYear(): number {
  return new Date().getFullYear()
}

export function isThisYear(iso: string): boolean {
  return new Date(iso).getFullYear() === currentYear()
}

export function daysLeftInYear(): number {
  const now = new Date()
  const yearEnd = new Date(now.getFullYear(), 11, 31, 23, 59)
  return Math.max(1, Math.ceil((yearEnd.getTime() - now.getTime()) / 86_400_000))
}
