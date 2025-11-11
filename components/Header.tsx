import Link from 'next/link'
import { Logo } from './Logo'

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3">
        <Logo />
        <span className="text-slate-200 font-medium tracking-wide">Stability & Progress</span>
      </Link>
      <nav className="flex items-center gap-6 text-slate-300">
        <Link href="/pillars" className="hover:text-white transition">Pillars</Link>
        <Link href="/tools" className="hover:text-white transition">Tools</Link>
        <Link href="/principles" className="hover:text-white transition">Principles</Link>
      </nav>
    </header>
  )
}
