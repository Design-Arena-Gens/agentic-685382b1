export default function Principles() {
  return (
    <div className="py-12">
      <h1 className="h2">Operating Principles</h1>
      <div className="mt-6 space-y-6">
        <Section title="Measure Reality">
          Choose leading indicators, define SLOs, and let feedback loops steer iteration.
        </Section>
        <Section title="Raise the Floor">
          Fix the sharp edges. Stabilize first; optimize second. Eliminate failure paths.
        </Section>
        <Section title="Design for Degradation">
          Prefer partial service over total failure. Bound blast radius and recover quickly.
        </Section>
        <Section title="Compound Small Improvements">
          Ship consistently. Automate toil. Preserve gains and let them accumulate.
        </Section>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-ink-800 p-6">
      <h2 className="text-white font-semibold">{title}</h2>
      <p className="text-slate-300 text-sm mt-2">{children}</p>
    </section>
  )
}
