import { urlFor } from '@/lib/sanity.client'

/** The Kepler tutorial pages, in the order the videos are numbered. Each one is a "learn" page in Sanity. */
export const KEPLER_TUTORIAL_SLUGS = [
  'kepler-topology',
  'kepler-war-rooms',
  'kepler-automations',
  'kepler-feed-remote-machines',
  'kepler-customize',
] as const

export const isKeplerTutorial = (slug: string) => (KEPLER_TUTORIAL_SLUGS as readonly string[]).includes(slug)

export const KEPLER_TUTORIALS_QUERY = `*[
  _type == "referencePage"
  && category == "learn"
  && slug.current in $slugs
]{
  title,
  "slug": slug.current,
  subtitle,
  heroImage,
  "duration": heroVideo.duration
}`

type Row = {
  title: string
  slug: string
  subtitle?: string | null
  heroImage?: { asset?: { _ref: string } } | null
  duration?: string | null
}

/** A tutorial as the cards show it: its number, a short name, one line, the cover and how long the video runs */
export type KeplerTutorial = {
  number: string
  name: string
  line: string
  href: string
  image: string | null
  duration: string | null
}

/** "PT1M8S" as "1:08". Anything else gives null, so the card leaves the time out. */
function clock(iso?: string | null) {
  const m = iso?.match(/^PT(?:(\d+)M)?(?:(\d+)S)?$/)
  if (!m || (!m[1] && !m[2])) return null
  return `${Number(m[1] ?? 0)}:${String(Number(m[2] ?? 0)).padStart(2, '0')}`
}

/** The rows from Sanity in tutorial order. A page that is missing from Sanity is left out. */
export function keplerTutorials(rows: Row[] | null | undefined): KeplerTutorial[] {
  const bySlug = new Map((rows ?? []).map((r) => [r.slug, r]))
  return KEPLER_TUTORIAL_SLUGS.flatMap((slug, i) => {
    const r = bySlug.get(slug)
    if (!r) return []
    return [
      {
        number: String(i + 1).padStart(2, '0'),
        // "Kepler Topology: Ask What Changed..." becomes "Topology"
        name: r.title.split(':')[0].replace(/^Kepler\s+/, '').trim(),
        line: (r.subtitle ?? '').split(/\n\s*\n/)[0].trim(),
        href: `/learn/${slug}`,
        image: r.heroImage?.asset ? urlFor(r.heroImage as { asset: { _ref: string } }).width(800).height(450).url() : null,
        duration: clock(r.duration),
      },
    ]
  })
}
