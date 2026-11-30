'use client'

import { FooterBody } from '@/components/footer'
import { LandingContentCards, type LandingContentCardsProps } from './content-cards-section'

/**
 * Homepage only: one `<footer>` with full-bleed content cards on top and site chrome below
 * (replacing a separate `ContentCardsSection` + `Footer` stack).
 */
export function LandingFooter({ latestPodcast, latestBlog }: LandingContentCardsProps) {
  return (
    <footer
      className="rk-landing-footer flex min-h-[calc(100vh-var(--nav-stack))] w-full shrink-0 snap-start flex-col bg-[var(--bg)]"
      aria-label="Featured podcast, whitepaper, blog, and site footer"
    >
      <div className="flex flex-col md:h-[clamp(18rem,42vh,28rem)]">
        <LandingContentCards latestPodcast={latestPodcast} latestBlog={latestBlog} />
      </div>
      <div className="flex flex-1 flex-col justify-end">
        <FooterBody />
      </div>
    </footer>
  )
}
