import { Link } from 'react-router'
import Logo from '../components/Logo'

interface NotFoundPageProps {
  message?: string
}

export default function NotFoundPage({ message = 'Aradığın sayfa bulunamadı.' }: NotFoundPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <Logo />
      <p className="font-display text-8xl text-white/10">404</p>
      <p className="text-lg text-stone-300">{message}</p>
      <Link to="/" className="rounded-md bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-500">
        Kitaplığa dön
      </Link>
    </div>
  )
}
