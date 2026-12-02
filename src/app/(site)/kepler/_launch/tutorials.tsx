import type { KeplerTutorial } from '@/lib/kepler-tutorials'

/** The five Kepler tutorials as cards. Each one opens its learn page, with the video and the steps. */
export function Tutorials({ tutorials }: { tutorials: KeplerTutorial[] }) {
  if (!tutorials.length) return null
  return (
    <section className="sect tutorials" id="tutorials">
      <div className="sect-head">
        <h2>
          Learn Kepler in five minutes.<span>One short video at a time.</span>
        </h2>
        <p>Each tutorial shows one part of Kepler on a real stack, with the steps written out below the video.</p>
      </div>
      <ol className="tut">
        {tutorials.map((t) => (
          <li key={t.href}>
            <a href={t.href}>
              <span className="cover">
                {t.image && (
                  // eslint-disable-next-line @next/next/no-img-element -- Sanity already sizes it to 800x450
                  <img src={t.image} alt="" width={800} height={450} loading="lazy" />
                )}
                {t.duration && <span className="time">{t.duration}</span>}
              </span>
              <span className="num">{t.number}</span>
              <b>{t.name}</b>
              {t.line && <span className="line">{t.line}</span>}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
