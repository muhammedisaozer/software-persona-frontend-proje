interface HeaderProps {
  onAddClick: () => void
}

export default function Header({ onAddClick }: HeaderProps) {
  return (
    <header className="border-b border-stone-200 bg-[#fbf7f0]/90 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="h-10 w-10" />
          <div>
            <h1 className="font-serif text-2xl font-bold text-stone-900">Kitaplığım</h1>
            <p className="hidden text-sm text-stone-500 sm:block">Okuduğun ve okuyacağın her şey, tek rafta.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className="flex items-center gap-2 rounded-full bg-orange-900 px-5 py-2.5 text-sm font-semibold text-amber-50 shadow-sm transition hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-900"
        >
          <span className="text-lg leading-none">+</span> Kitap Ekle
        </button>
      </div>
    </header>
  )
}
