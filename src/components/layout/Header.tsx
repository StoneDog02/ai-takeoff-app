import { Link } from 'react-router-dom'
import { brand } from '@/theme'

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight text-teal-700 no-underline hover:text-teal-800"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {brand.brandName}
        </Link>
        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 no-underline hover:bg-slate-100 hover:text-slate-900"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  )
}
