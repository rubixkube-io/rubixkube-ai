import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { PageHero } from '@/components/page-hero'
import { Footer } from '@/components/footer'
import { ClosingCTA } from '@/components/closing-cta'
import { ReferenceCard } from '@/components/reference-card'
import { KeplerTutorialCard } from '@/components/kepler-tutorial-card'
import { webPageJsonLd } from '@/components/structured-data'
import { sanityFetch } from '@/sanity/lib/live'
import { NAV_GUIDES_QUERY, type ReferenceGuideNavItem } from '@/lib/reference-nav'
import { KEPLER_TUTORIAL_SLUGS, KEPLER_TUTORIALS_QUERY, isKeplerTutorial, keplerTutorials } from '@/lib/kepler-tutorials'

const TITLE = 'Learn - RubixKube'
const DESCRIPTION = 'Kepler tutorials, and guides to the ideas behind an AI SRE: what it is, how it works and how to measure it.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/learn' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://rubixkube.ai/learn' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const revalidate = 3600

const mono = 'font-[family-name:var(--font-mono)] text-[12px] tracking-[0.12em] text-[var(--mid)] uppercase'
const heading = 'rk-section-title m-0 mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] text-[var(--ink)]'

function Section({ id, label, title, line, children }: { id?: string; label: string; title: string; line?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[var(--nav-stack)] border-t border-[var(--rule)] px-[var(--pad)] py-20 sm:py-28">
      <div className="rk-landing-max">
        <p className={`${mono} m-0`}>{label}</p>
        <h2 className={heading}>{title}</h2>
        {line && <p className="rk-section-body m-0 mt-4 max-w-[60ch] text-[var(--mid)]">{line}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

/** /learn: the Kepler tutorials as a series, then the guides that explain the ideas */
export default async function LearnPage() {
  const [{ data }, { data: tutorialRows }] = await Promise.all([
    sanityFetch({ query: NAV_GUIDES_QUERY }),
    sanityFetch({ query: KEPLER_TUTORIALS_QUERY, params: { slugs: [...KEPLER_TUTORIAL_SLUGS] } }),
  ])
  const tutorials = keplerTutorials(tutorialRows)
  const guides = ((data ?? []) as ReferenceGuideNavItem[]).filter(
    (g) => ['learn', 'glossary', 'guide', 'tools'].includes(g.category) && !isKeplerTutorial(g.slug),
  )
  const jsonLd = webPageJsonLd({ name: TITLE, description: DESCRIPTION, url: 'https://rubixkube.ai/learn' })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <PageHero title="Learn." lede="Tutorials for Kepler, and guides to the ideas behind an AI SRE." />

      <main className="bg-[var(--bg)]">
        {tutorials.length > 0 && (
          <Section
            id="kepler"
            label="Kepler tutorials"
            title="Learn Kepler in five short videos."
            line="Each tutorial is a video of about a minute, with the steps written out below it. Watch them in order, or start with the part you need."
          >
            <ol className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-5">
              {tutorials.map((t) => (
                <li key={t.href} className="m-0 p-0">
                  <KeplerTutorialCard tutorial={t} />
                </li>
              ))}
            </ol>
          </Section>
        )}

        {guides.length > 0 && (
          <Section label="Guides" title="The ideas behind it.">
            <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-14 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((p, i) => (
                <li key={p.slug} className="m-0 p-0">
                  <ReferenceCard page={p} index={i} />
                </li>
              ))}
            </ul>
          </Section>
        )}
      </main>

      <ClosingCTA headline="Try RubixKube on your own systems" subline="Start free, or book a 30-minute demo." />
      <Footer />
    </>
  )
}
