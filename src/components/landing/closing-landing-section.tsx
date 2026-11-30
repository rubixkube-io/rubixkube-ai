'use client'

import Link from 'next/link'
import OpenAI from '@lobehub/icons/es/OpenAI/components/Mono'
import Claude from '@lobehub/icons/es/Claude/components/Color'
import Perplexity from '@lobehub/icons/es/Perplexity/components/Color'
import { landingSectionKickerClass } from '@/lib/landing-section-kicker'
import { rkMono11, rkMono13 } from '@/lib/landing-responsive-type'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

const ASK_PROMPT = encodeURIComponent(
  'What is RubixKube (rubixkube.ai)? Explain what its AI SRE does during an incident, how Kepler and Hubble fit in, who it is for, and how to try it. Read https://rubixkube.ai/llms.txt first.',
)

const askAiLinks = [
  {
    label: 'Ask ChatGPT',
    href: `https://chatgpt.com/?q=${ASK_PROMPT}&hints=search`,
    Icon: OpenAI,
  },
  {
    label: 'Ask Claude',
    href: `https://claude.ai/new?q=${ASK_PROMPT}`,
    Icon: Claude,
  },
  {
    label: 'Ask Perplexity',
    href: `https://www.perplexity.ai/?q=${ASK_PROMPT}`,
    Icon: Perplexity,
  },
]

export function ClosingLandingSection() {
  return (
    <section className="landing-snap-section flex min-h-[calc(100vh-var(--nav-stack))] items-center border-t border-[var(--rule)] px-[var(--pad)] py-20 lg:h-[calc(100vh-var(--nav-stack))]">
      <div className="rk-landing-max w-full">
      <div className="mx-auto w-full max-w-6xl text-center">
        <Reveal delay={0.08}>
          <h2 className="rk-section-title mb-12 text-[clamp(3rem,7.4vw,8rem)] leading-[1.06] tracking-[-0.045em] text-[var(--ink)]">
            Faster answers.
            <br />
            A smarter system.
            <br />
            That&apos;s entirely yours.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mx-auto -mt-2 max-w-xl font-[family-name:var(--font-mono)] font-light leading-[1.65] tracking-[-0.01em] text-[var(--mid)]',
              rkMono13,
            )}
          >
            Every incident you resolve without RubixKube is context it never learns from.
          </p>
        </Reveal>
        <Reveal delay={0.22} className="mt-12 flex flex-col items-center gap-5">
          <p
            className={landingSectionKickerClass}
          >
            Don&apos;t take our word for it
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {askAiLinks.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2.5 rounded-[5px] border border-[var(--ink)]/15 bg-[var(--bg)] px-5 py-3 font-[family-name:var(--font-mono)] font-medium tracking-[-0.01em] text-[var(--ink)] shadow-[0_1px_2px_rgba(17,19,24,0.06)] transition-[box-shadow,border-color,transform,color] duration-200 hover:-translate-y-px hover:border-[var(--blue)]/40 hover:text-[var(--blue)] hover:shadow-[0_4px_18px_rgba(47,91,255,0.14)] active:translate-y-px min-[1920px]:px-6 min-[1920px]:py-3.5',
                  rkMono11,
                )}
              >
                <Icon size={18} className="shrink-0" />
                {label}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
      </div>
    </section>
  )
}
