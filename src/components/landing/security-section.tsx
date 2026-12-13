'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { type } from '@/lib/type-scale'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

/**
 * Short version of /security for buyers who reach the end of the homepage.
 * Every line here is stated in full, with its source, on /security. Keep the two in step.
 */
const POINTS = [
  {
    label: 'Self-hosted or hosted',
    copy: 'Run RubixKube in your own environment on Enterprise, or let us host it.',
  },
  {
    label: 'ISO/IEC 27001:2022 certified',
    copy: 'Our information security management is certified to the international standard.',
  },
  {
    label: 'You set what Rubix can change',
    copy: 'Observe only reads. Assist asks before every change. Auto still asks before anything destructive.',
  },
  {
    label: 'Your data stays yours',
    copy: 'Encrypted in transit and at rest. Each organization sees only its own data. Secret values are never collected. On paid plans, never used to train models other customers use.',
  },
  {
    label: 'Use your own model',
    copy: 'Bring your own model provider on Business and Enterprise.',
  },
] as const

export function SecuritySection() {
  return (
    <section
      id="landing-security"
      className="landing-snap-section flex flex-col justify-center border-t border-[var(--rule)] px-[var(--pad)] py-16 lg:py-0"
    >
      <div className="rk-landing-max grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
        <Reveal className="flex flex-col lg:col-span-5">
          <h2 className="rk-landing-h2-std rk-section-title m-0 -mt-[0.12em] text-[var(--ink)]">
            Built to pass <br />
            <em>your security review.</em>
          </h2>
          <p className="rk-section-body m-0 mt-6 max-w-[22em] text-[var(--mid)]">
            Rubix reads before it touches anything, and you decide what it may change.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/security"
              className="!inline-flex !h-12 items-center rounded-[6px] bg-[var(--blue)] px-6 font-[family-name:var(--font-figtree)] text-[16px] font-medium text-white transition-[box-shadow] duration-200 hover:shadow-[0_6px_24px_rgba(47,91,255,0.35)] active:translate-y-px"
            >
              Security details
            </Link>
            <Link
              href="/contact#security"
              className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-figtree)] text-[16px] font-medium text-[var(--ink)]"
            >
              Talk to us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="m-0 list-none border-t border-[var(--ink)] p-0">
            {POINTS.map((p, i) => (
              <li
                key={p.label}
                className="grid grid-cols-1 gap-x-8 gap-y-2 border-b border-[var(--rule)] py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-[clamp(1rem,2.6vh,1.6rem)]"
              >
                <p className={cn(type.small, 'm-0 text-[var(--mid)]')}>
                  <span className="text-[var(--ink)]">0{i + 1}</span>
                  <span className="mx-2 text-[var(--rule)]">/</span>
                  <span className="text-[var(--ink)]">{p.label}</span>
                </p>
                <p className="rk-section-body m-0 text-[15px] text-[var(--mid)]">{p.copy}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
