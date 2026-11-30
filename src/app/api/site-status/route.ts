/**
 * The footer's status line. Reads the overall state from the same API the /status page uses.
 * Server side, because that API only allows the rubixkube.ai origin (previews and localhost
 * would be blocked), and cached for a minute so page views don't each hit it.
 */
const STATUS_API = process.env.NEXT_PUBLIC_STATUS_API_URL ?? 'https://api.rubixkube.ai/status'

export const revalidate = 60

type Overall = 'operational' | 'degraded' | 'outage'

export async function GET() {
  try {
    const res = await fetch(STATUS_API, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) })
    if (!res.ok) return Response.json({ status: null }, { status: 502 })
    const data = (await res.json()) as { status?: string }
    const status: Overall | null =
      data.status === 'operational' || data.status === 'degraded' || data.status === 'outage' ? data.status : null
    return Response.json(
      { status },
      { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } },
    )
  } catch {
    return Response.json({ status: null }, { status: 502 })
  }
}
