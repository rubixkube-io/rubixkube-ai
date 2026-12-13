'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Linkedin, Github, Slack } from 'lucide-react'
import { SiX } from '@icons-pack/react-simple-icons'
import { COOKIE_SETTINGS_EVENT } from '@/components/cookie-banner'
import './footer.css'

/** Swap this one file for NVIDIA's official dark-background Inception badge. */
const NVIDIA_BADGE_ON_DARK = '/logos/nvidia-inception-badge-on-dark.png'

/** The homepage headline, as the footer's tagline. */
const TAGLINE = 'For people who keep systems running.'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Platform', href: '/platform' },
      { label: 'Hubble', href: '/hubble' },
      { label: 'Kepler', href: '/kepler' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Status', href: '/status' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Docs', href: 'https://docs.rubixkube.ai/' },
      { label: 'Rubix CLI', href: '/products/rubix-cli' },
      { label: 'What is an AI SRE', href: '/learn/what-is-an-ai-sre' },
      { label: 'Compare AI SRE tools', href: '/compare' },
      { label: 'All resources', href: '/resources' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Security', href: '/security' },
      { label: 'Privacy', href: '/legal/privacy' },
      { label: 'Terms', href: '/legal/terms' },
    ],
  },
]

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://linkedin.com/company/rubixkube', icon: <Linkedin size={18} strokeWidth={1.6} /> },
  { label: 'X', href: 'https://x.com/RubixKubeHQ', icon: <SiX size={16} /> },
  { label: 'GitHub', href: 'https://github.com/rubixkube-io', icon: <Github size={18} strokeWidth={1.6} /> },
  {
    label: 'Slack',
    href: 'https://join.slack.com/t/rubixkubecommunity/shared_invite/zt-3fq7kiu8k-RC5uzLY6BjQFE5Uq_NziEA',
    icon: <Slack size={18} strokeWidth={1.6} />,
  },
]

type Overall = 'operational' | 'degraded' | 'outage'

const STATUS_LABEL: Record<Overall, string> = {
  operational: 'All systems operational',
  degraded: 'Some systems degraded',
  outage: 'Service disruption detected',
}

/** Shows the live overall status. Renders nothing until it loads, and nothing if the request fails or is slow. */
function StatusLine() {
  const [status, setStatus] = useState<Overall | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 5000)
    fetch('/api/site-status', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { status: Overall | null } | null) => setStatus(d?.status ?? null))
      .catch(() => setStatus(null))
      .finally(() => clearTimeout(timer))
    return () => {
      clearTimeout(timer)
      ctrl.abort()
    }
  }, [])
  if (!status) return <span />
  return (
    <Link href="/status" className="rk-ft-status" data-state={status}>
      <i aria-hidden />
      {STATUS_LABEL[status]}
    </Link>
  )
}

/** Our own line globe with the standard's short name. Not ISO's logo. */
function IsoMark() {
  return (
    <span className="rk-ft-iso">
      <svg viewBox="0 0 32 32" aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="16" cy="16" r="13" />
          <ellipse cx="16" cy="16" rx="5.6" ry="13" />
          <path d="M3 16h26M5 9.5c6.5 2.2 15.5 2.2 22 0M5 22.5c6.5-2.2 15.5-2.2 22 0" />
        </g>
      </svg>
      <b>ISO 27001</b>
    </span>
  )
}

/** Trust marks in one row, split by thin rules. Another mark later is one more list item. */
function TrustRow() {
  return (
    <ul className="rk-ft-trust" aria-label="Certifications and programs">
      <li title="ISO/IEC 27001:2022 certified">
        <Link href="/security#certification" aria-label="ISO/IEC 27001:2022 certified. Security details" className="rk-ft-iso-link">
          <IsoMark />
        </Link>
      </li>
      <li title="Member of NVIDIA Inception">
        {/* eslint-disable-next-line @next/next/no-img-element -- small static badge, no resizing needed */}
        <img src={NVIDIA_BADGE_ON_DARK} alt="NVIDIA Inception Program" width={501} height={217} />
      </li>
    </ul>
  )
}

/** The footer: the RubixKube wordmark fading into an Ink card. Used by `Footer` and the homepage's `LandingFooter`. */
export function FooterBody() {
  return (
    <div className="rk-ft">
      <div className="rk-ft-above" aria-hidden>
        <div className="rk-ft-wm" />
      </div>
      <div className="rk-ft-card">
        <div className="rk-ft-top">
          <div className="rk-ft-brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- svg wordmark */}
            <img className="rk-ft-logo" src="/dark-logo.svg" alt="RubixKube" width={5436} height={634} />
            <p className="rk-ft-tagline">{TAGLINE}</p>
            <TrustRow />
            <ul className="rk-ft-social">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} className="rk-ft-col" aria-label={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.links.map((l) => {
                  const external = l.href.startsWith('http')
                  return (
                    <li key={l.label}>
                      <Link href={l.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {l.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}
        </div>
        <div className="rk-ft-base">
          <StatusLine />
          <div className="rk-ft-meta">
            <span>© {new Date().getFullYear()} RubixKube Intelligence Pvt. Ltd.</span>
            <button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}>
              Cookie settings
            </button>
            <Link href="/llms.txt">llms.txt</Link>
            <Link href="/llms-full.txt">llms-full.txt</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-[var(--bg)]">
      <FooterBody />
    </footer>
  )
}
