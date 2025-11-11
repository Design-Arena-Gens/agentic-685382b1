import { NextResponse } from 'next/server'
import { computeStabilityScore } from '@/lib/score'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { reliability, resilience, security, provision } = body ?? {}

    const result = computeStabilityScore({
      reliability: Number(reliability),
      resilience: Number(resilience),
      security: Number(security),
      provision: Number(provision),
    })

    return NextResponse.json(result)
  } catch (e) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }
}
