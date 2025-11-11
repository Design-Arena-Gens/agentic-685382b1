import { Card } from '@/components/Card'

export default function Pillars() {
  return (
    <div className="py-12">
      <h1 className="h2">The Pillars</h1>
      <p className="p mt-4">Four operating pillars guide stable, meaningful progress.</p>
      <div className="mt-8 grid sm:grid-cols-2 gap-6">
        <Card title="Reliability">
          Minimize surprises. Engineer for predictability. Embrace SLOs, error budgets, and steady iteration.
        </Card>
        <Card title="Resilience">
          Expect faults. Add circuit breakers, backpressure, and graceful degradation. Practice failure.
        </Card>
        <Card title="Provision">
          Build tools that multiply others. Automate toil; amplify outcomes through systems.
        </Card>
        <Card title="Security">
          Use least privilege, defense-in-depth, and continuous verification. Protect compounding value.
        </Card>
      </div>
    </div>
  )
}
