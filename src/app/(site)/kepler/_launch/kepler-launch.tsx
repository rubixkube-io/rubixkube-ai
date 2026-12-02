'use client'

import { Beta } from './beta'
import { Close } from './close'
import { Footer } from './footer'
import { Founder } from './founder'
import { Hero } from './hero'
import { Plans } from './plans'
import { Story } from './story'
import { Tutorials } from './tutorials'
import { useLaunch } from './use-launch'
import { Why } from './why'
import type { KeplerTutorial } from '@/lib/kepler-tutorials'

/** The /kepler launch page. Before 20 November it counts down and collects emails; from then on it offers the
 *  download. `serverNow` is the time the page was rendered, so the first render matches the server's.
 *  `tutorials` are the Kepler tutorial pages, linked in one row after the cards. */
export function KeplerLaunch({ serverNow, tutorials }: { serverNow: number; tutorials: KeplerTutorial[] }) {
  const { live, left } = useLaunch(serverNow)
  return (
    <div className={live ? 'kl is-live' : 'kl'}>
      <Hero live={live} left={left} />
      <Why />
      <Tutorials tutorials={tutorials} />
      <Story live={live} />
      <Beta />
      <Founder />
      <Plans live={live} />
      <Close live={live} left={left} />
      <Footer live={live} />
    </div>
  )
}
