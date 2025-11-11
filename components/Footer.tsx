export function Footer() {
  return (
    <footer className="border-t border-ink-800 mt-24">
      <div className="container py-8 text-sm text-slate-400 flex items-center justify-between">
        <p>? {new Date().getFullYear()} Stability & Progress</p>
        <p className="hidden sm:block">Analytical. Intentional. Enduring.</p>
      </div>
    </footer>
  )
}
