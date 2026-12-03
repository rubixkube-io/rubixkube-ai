// Counts every full page load on the server and sends it to PostHog as `site_page_loaded`, so visits have a source
// and a country whatever the visitor chose in the cookie banner. The browser's own `$pageview` stays as it is
// (it also sees moves between pages that never reach the server); this is a separate event, so nothing is
// counted twice.
//
// What is sent: the page path, the utm_* of the address, the site the visitor came from (no query string),
// the country Netlify reads from the connection, and the browser's user agent so PostHog can classify bots.
// The visitor's id is a one-way hash of a secret, the day, the IP address and the user agent: it changes every day
// and cannot be turned back into an address. No cookie is set, nothing is stored, and the IP address is not sent.
//
// Skipped before anything is sent: anything that is not a browser opening a page (assets, prefetches, the PostHog
// proxy) and requests that look automated: a known bot or headless browser user agent, or none of the headers
// every real browser sends with a page request.
//
// Off until VISIT_ID_SALT is set in the site's environment.

interface Geo {
  country?: { code?: string; name?: string }
}

interface Context {
  ip: string
  geo: Geo
  waitUntil(promise: Promise<unknown>): void
}

declare const Netlify: { env: { get(name: string): string | undefined } }

const POSTHOG = 'https://us.i.posthog.com/i/v0/e/'
// Public: a project token can only send events. The same one the site's browser code uses.
const DEFAULT_TOKEN = 'phc_kREi8JtTZndNYzKMmkxhdtS7724SoPY2byWUFynsDXgF'
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
const MAX = 300
const BOT =
  /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|fetch|scrape|python|curl|wget|go-http|java\/|axios|node-fetch|phantom|selenium|puppeteer|playwright|monitor|uptime|pingdom|facebookexternalhit|embedly|whatsapp|telegram|discord|skype|vkshare|bitly/i

export function looksAutomated(headers: Headers): boolean {
  const agent = headers.get('user-agent') ?? ''
  if (!agent || BOT.test(agent)) return true
  if (/HeadlessChrome/i.test(headers.get('sec-ch-ua') ?? '')) return true
  // real browsers send these with every page request; most automated clients leave one out
  return !headers.get('accept-language') || !headers.get('sec-fetch-mode')
}

export function isPageOpen(request: Request): boolean {
  const h = request.headers
  if (request.method !== 'GET') return false
  if (h.get('sec-fetch-dest') !== 'document' || h.get('sec-fetch-mode') !== 'navigate') return false
  // a page fetched ahead of a click is not a visit
  return !/prefetch|prerender/i.test(`${h.get('purpose') ?? ''} ${h.get('sec-purpose') ?? ''}`)
}

function referrerWithoutQuery(value: string | null): string | undefined {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return `${url.origin}${url.pathname}`.slice(0, MAX)
  } catch {
    return undefined
  }
}

async function visitorId(salt: string, ip: string, agent: string, day: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${salt}|${day}|${ip}|${agent}`)
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  return 'visit:' + Array.from(digest.slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function pageProperties(request: Request, geo: Geo): Record<string, unknown> {
  const url = new URL(request.url)
  const properties: Record<string, unknown> = {
    $process_person_profile: false,
    $host: url.host,
    $pathname: url.pathname,
    $current_url: `${url.origin}${url.pathname}`,
    $raw_user_agent: (request.headers.get('user-agent') ?? '').slice(0, 500),
    // the country comes from Netlify; PostHog's own lookup would see Netlify's address, not the visitor's
    $geoip_disable: true,
    $lib: 'netlify-edge',
  }
  for (const key of UTM) {
    const value = url.searchParams.get(key)?.trim()
    if (value) properties[key] = value.slice(0, MAX)
  }
  const referrer = referrerWithoutQuery(request.headers.get('referer'))
  if (referrer) {
    properties.$referrer = referrer
    properties.$referring_domain = new URL(referrer).host
  }
  if (geo.country?.code) properties.$geoip_country_code = geo.country.code
  if (geo.country?.name) properties.$geoip_country_name = geo.country.name
  return properties
}

export default async function pageCount(request: Request, context: Context): Promise<undefined> {
  const salt = Netlify.env.get('VISIT_ID_SALT')
  if (!salt || !isPageOpen(request) || looksAutomated(request.headers)) return
  context.waitUntil(
    (async () => {
      const agent = request.headers.get('user-agent') ?? ''
      const now = new Date()
      const body = {
        api_key: Netlify.env.get('POSTHOG_PROJECT_TOKEN') ?? DEFAULT_TOKEN,
        event: 'site_page_loaded',
        distinct_id: await visitorId(salt, context.ip, agent, now.toISOString().slice(0, 10)),
        timestamp: now.toISOString(),
        properties: pageProperties(request, context.geo),
      }
      // a count that fails is dropped; the page is never held up for it
      await fetch(POSTHOG, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      }).catch(() => undefined)
    })(),
  )
}

export const config = {
  path: '/*',
  excludedPath: ['/ingest/*', '/_next/*', '/api/*', '/studio', '/studio/*', '/fonts/*', '/kepler/feed.json'],
  // files (anything with an extension) are never pages
  excludedPattern: '\\.[a-zA-Z0-9]+$',
}
