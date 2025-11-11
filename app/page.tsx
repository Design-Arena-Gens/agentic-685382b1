import Link from 'next/link'

export default function Page() {
  return (
    <div className="py-16">
      <div className="max-w-3xl">
        <h1 className="h1">Build something that lasts</h1>
        <p className="p mt-6">
          Stability enables meaningful progress. Design for reliability, compound small improvements, and
          provide durable value. A secure future is built by systems that keep working when it matters.
        </p>
        <div className="mt-8 flex gap-4">
          <Link href="/tools" className="inline-flex items-center rounded-md bg-accent-600 px-4 py-2 text-sm font-medium text-white hover:bg-accent-700 transition">
            Evaluate Stability
          </Link>
          <Link href="/pillars" className="inline-flex items-center rounded-md border border-ink-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-ink-600 transition">
            Explore Pillars
          </Link>
        </div>
      </div>
      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="rounded-lg border border-ink-800 p-6">
          <h3 className="text-white font-semibold">Reliability</h3>
          <p className="text-slate-300 text-sm mt-2">Reduce variance. Measure reality. Design graceful degradation.</p>
        </div>
        <div className="rounded-lg border border-ink-800 p-6">
          <h3 className="text-white font-semibold">Provision</h3>
          <p className="text-slate-300 text-sm mt-2">Create leverage for others with dependable systems.</p>
        </div>
        <div className="rounded-lg border border-ink-800 p-6">
          <h3 className="text-white font-semibold">Security</h3>
          <p className="text-slate-300 text-sm mt-2">Protect what matters; prepare for the unexpected.</p>
        </div>
      </div>
    </div>
  )
}
