"use client"

import { useState } from 'react'

export default function Tools() {
  const [reliability, setReliability] = useState(70)
  const [resilience, setResilience] = useState(65)
  const [security, setSecurity] = useState(60)
  const [provision, setProvision] = useState(55)
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  async function evaluate() {
    setLoading(true)
    try {
      const res = await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reliability, resilience, security, provision })
      })
      const json = await res.json()
      setResult(json)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-12">
      <h1 className="h2">Tools</h1>
      <p className="p mt-4">Assess stability with a weighted model that rewards balance and strengthens weak links.</p>

      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <div className="rounded-lg border border-ink-800 p-6">
          <h2 className="text-white font-semibold">Stability Score</h2>

          <div className="mt-6 space-y-5">
            <Slider label="Reliability" value={reliability} setValue={setReliability} />
            <Slider label="Resilience" value={resilience} setValue={setResilience} />
            <Slider label="Security" value={security} setValue={setSecurity} />
            <Slider label="Provision" value={provision} setValue={setProvision} />
          </div>

          <button onClick={evaluate} className="mt-6 inline-flex items-center rounded-md bg-accent-600 px-4 py-2 text-sm font-medium text-white hover:bg-accent-700 transition disabled:opacity-60" disabled={loading}>
            {loading ? 'Calculating?' : 'Calculate'}
          </button>
        </div>

        <div className="rounded-lg border border-ink-800 p-6 min-h-[240px]">
          {!result ? (
            <p className="text-slate-300 text-sm">Results will appear here.</p>
          ) : (
            <div>
              <h3 className="text-white text-xl font-semibold">Score: {result.score} ? {result.tier}</h3>
              <div className="mt-3 text-slate-300 text-sm">
                <p>Reliability: {result.details.r}</p>
                <p>Resilience: {result.details.z}</p>
                <p>Security: {result.details.s}</p>
                <p>Provision: {result.details.p}</p>
              </div>
              <ul className="mt-4 list-disc list-inside text-slate-300 text-sm">
                {result.guidance?.map((g: string, i: number) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Slider({ label, value, setValue }: { label: string; value: number; setValue: (n: number) => void }) {
  return (
    <label className="grid gap-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="text-white font-medium">{value}</span>
      </div>
      <input type="range" min={0} max={100} step={1} value={value} onChange={(e) => setValue(Number(e.target.value))}
        className="accent-accent-600" />
    </label>
  )
}
