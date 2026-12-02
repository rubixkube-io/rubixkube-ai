import Link from 'next/link'
import type { KeplerTutorial } from '@/lib/kepler-tutorials'

/** One slim row that points to the Kepler tutorials: each one by name, and the series on /learn */
export function Tutorials({ tutorials }: { tutorials: KeplerTutorial[] }) {
  if (!tutorials.length) return null
  return (
    <section className="tutlinks" id="tutorials" aria-label="Kepler tutorials">
      <div className="in">
        <p>
          <b>Kepler tutorials</b>
          <span>Five videos, about a minute each.</span>
        </p>
        <ol>
          {tutorials.map((t) => (
            <li key={t.href}>
              <Link href={t.href}>
                <i>{t.number}</i>
                {t.name}
              </Link>
            </li>
          ))}
        </ol>
        <Link className="all" href="/learn">
          All tutorials <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
