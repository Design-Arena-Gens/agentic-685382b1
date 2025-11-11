import type { Metadata } from 'next'
import './globals.css'
import { Logo } from '@/components/Logo'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Stability & Progress ? The Logician',
  description: 'Reliable systems for a secure future. Analytical, modern, and enduring.',
  metadataBase: new URL('https://agentic-685382b1.vercel.app'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink-950 text-slate-100 antialiased">
        <div className="container py-6">
          <Header />
        </div>
        <main className="container pb-24">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
