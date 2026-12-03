// Where this visit came from, passed on to the console when the visitor clicks into it, so a sign-up keeps its
// source whether or not the visitor accepted cookies here.
// Read once when the page first loads: the utm_* of the landing address and the site the visitor came from. It is
// kept in this page's memory only (nothing is stored in the browser), so it lasts while the visitor moves around
// the site and is gone when the tab closes.

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
const MAX = 300
const OWN_HOSTS = /(^|\.)rubixkube\.ai$/

function read(search: string, referrer: string): [string, string][] {
  const query = new URLSearchParams(search)
  const pairs: [string, string][] = []
  for (const key of UTM) {
    const value = query.get(key)?.trim()
    if (value) pairs.push([key, value.slice(0, MAX)])
  }
  try {
    if (referrer && !OWN_HOSTS.test(new URL(referrer).hostname)) pairs.push(['ref', referrer.slice(0, MAX)])
  } catch {
    // not a URL: no referrer
  }
  return pairs
}

const landing: [string, string][] =
  typeof window === 'undefined' ? [] : read(window.location.search, document.referrer)

/** The console address with this visit's source added, unless the link already carries its own. */
export function withVisitSource(href: string): string {
  if (!landing.length) return href
  const url = new URL(href)
  if (UTM.some((key) => url.searchParams.has(key)) || url.searchParams.has('ref')) return href
  for (const [key, value] of landing) url.searchParams.set(key, value)
  return url.toString()
}

/** Every link into the console, wherever it sits, gets the source the moment it is clicked or opened. */
export function passVisitSourceToConsole() {
  const onOpen = (e: Event) => {
    const link = (e.target as Element | null)?.closest?.('a[href^="https://console.rubixkube.ai"]')
    if (link instanceof HTMLAnchorElement) link.href = withVisitSource(link.href)
  }
  document.addEventListener('click', onOpen, { capture: true })
  document.addEventListener('auxclick', onOpen, { capture: true })
}
