export type StabilityInput = {
  reliability: number // service reliability 0..100
  resilience: number // fault tolerance 0..100
  security: number // security posture 0..100
  provision: number // leverage / enablement 0..100
}

export function clamp(x: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, x))
}

export function computeStabilityScore(input: StabilityInput) {
  const r = clamp(input.reliability)
  const z = clamp(input.resilience)
  const s = clamp(input.security)
  const p = clamp(input.provision)

  // Weighted geometric mean emphasizes weakest links
  const weights = { r: 0.35, z: 0.25, s: 0.25, p: 0.15 }
  const product = Math.pow(r || 0.0001, weights.r) * Math.pow(z || 0.0001, weights.z) * Math.pow(s || 0.0001, weights.s) * Math.pow(p || 0.0001, weights.p)
  const score = Math.round(product)

  let tier: 'Fragile' | 'Baseline' | 'Stable' | 'Enduring'
  if (score < 40) tier = 'Fragile'
  else if (score < 60) tier = 'Baseline'
  else if (score < 80) tier = 'Stable'
  else tier = 'Enduring'

  const guidance: string[] = []
  const aspects: Array<[string, number]> = [
    ['Reliability', r],
    ['Resilience', z],
    ['Security', s],
    ['Provision', p],
  ]
  aspects.sort((a, b) => a[1] - b[1])
  const weakest = aspects[0]

  guidance.push(`Prioritize ${weakest[0]}: raise the floor before the ceiling.`)
  guidance.push('Define SLOs, practice failure, reduce blast radius, automate repeatable work.')

  return { score, tier, details: { r, z, s, p }, guidance }
}
