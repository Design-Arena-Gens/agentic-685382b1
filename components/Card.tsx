import { ReactNode } from 'react'

export function Card({ title, children }: { title: string, children: ReactNode }) {
  return (
    <div className="rounded-lg border border-ink-800 bg-ink-900/40 p-5 hover:border-ink-700 transition">
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <div className="text-slate-300 text-sm leading-6">{children}</div>
    </div>
  )
}
