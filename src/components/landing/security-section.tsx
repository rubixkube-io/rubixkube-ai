import type { ComponentType, ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Cpu, Lock, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import {
  SiDatadog,
  SiDatadogHex,
  SiGithub,
  SiGooglecloud,
  SiGooglecloudHex,
  SiJira,
  SiJiraHex,
  SiKubernetes,
  SiKubernetesHex,
  SiLinux,
  SiPagerduty,
  SiPagerdutyHex,
} from '@icons-pack/react-simple-icons'
import { type } from '@/lib/type-scale'
import { Backdrop } from '@/components/console-shot'

/**
 * The beat after "What customers say": where RubixKube runs, then what a security review asks.
 *
 * Built from the sections around it, not a new pattern:
 * - the heading row is the beliefs section's (title left, a quiet link right);
 * - the two cards are the product cards (panel, ring, a Backdrop visual on top, "bold lead, quiet
 *   rest" type, a solid button and a text link). They stack below 1024px so the drawing stays legible;
 * - the icons sit in the round chip the contact page uses.
 * Natural height and snap-start like the products section, so no empty band.
 *
 * Every line is stated in full, with its source, on /security. Keep the two in step.
 */

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>
type Action = { label: string; href: string; external?: boolean }

/*
 * The drawing: your infrastructure on one side, your tools on the other, RubixKube between them and
 * your team approving below. The dashed "Your cloud" box is the only thing that changes: hosted, it
 * holds your infrastructure; self-hosted, it also holds RubixKube.
 *
 * Each drawing is one SVG, so it scales as a single piece and no label can wrap or clip. A card
 * narrower than 460px gets the taller layout. That is decided by the card's width, not the window's.
 */

type Logo =
  | { kind: 'icon'; Icon: ComponentType<{ size?: number; color?: string }>; color?: string }
  | { kind: 'img'; src: string; wordmark?: number }

type Item = { label: string; logo: Logo }

const K8S: Item = { label: 'Kubernetes', logo: { kind: 'icon', Icon: SiKubernetes, color: SiKubernetesHex } }
const AWS: Item = { label: 'AWS', logo: { kind: 'img', src: '/logos/aws.svg', wordmark: 120.4 / 72 } }
const GCP: Item = { label: 'Google Cloud', logo: { kind: 'icon', Icon: SiGooglecloud, color: SiGooglecloudHex } }
const SERVERS: Item = { label: 'Servers', logo: { kind: 'icon', Icon: SiLinux } }
const DATADOG: Item = { label: 'Datadog', logo: { kind: 'icon', Icon: SiDatadog, color: SiDatadogHex } }
const PAGERDUTY: Item = { label: 'PagerDuty', logo: { kind: 'icon', Icon: SiPagerduty, color: SiPagerdutyHex } }
const JIRA: Item = { label: 'Jira', logo: { kind: 'icon', Icon: SiJira, color: SiJiraHex } }
const GITHUB: Item = { label: 'GitHub', logo: { kind: 'icon', Icon: SiGithub } }
const SLACK: Logo = { kind: 'img', src: '/logos/slack.svg' }

const INFRA = [K8S, AWS, GCP, SERVERS]
const TOOLS = [DATADOG, PAGERDUTY, JIRA, GITHUB]

const FONT = { fontFamily: 'var(--font-figtree), system-ui, sans-serif' }
const CHIP_H = 34
const LOGO = 17

/** Rough width of a chip for its label: logo, gap, text, padding */
function chipWidth(item: Item) {
  return item.logo.kind === 'img' && item.logo.wordmark ? 62 : Math.round(40 + item.label.length * 8)
}

function LogoMark({ logo, x, y }: { logo: Logo; x: number; y: number }) {
  if (logo.kind === 'img') {
    const w = logo.wordmark ? LOGO * logo.wordmark : LOGO
    return <image href={logo.src} x={x} y={y} width={w} height={LOGO} />
  }
  const { Icon, color } = logo
  // monochrome marks (GitHub, Linux) follow the ink colour so they work in dark mode
  return (
    <g transform={`translate(${x} ${y})`} className="text-[var(--ink)]">
      <Icon size={LOGO} color={color ?? 'currentColor'} />
    </g>
  )
}

/** A logo and a label. AWS's mark is a wordmark, so it stands alone, centred. */
function Chip({ x, y, w, item }: { x: number; y: number; w: number; item: Item }) {
  const wordmark = item.logo.kind === 'img' && item.logo.wordmark
  return (
    <g>
      <rect x={x} y={y} width={w} height={CHIP_H} rx={7} className="fill-[var(--panel)] stroke-[color-mix(in_srgb,var(--ink)_12%,transparent)]" />
      {wordmark ? (
        <LogoMark logo={item.logo} x={x + (w - LOGO * wordmark) / 2} y={y + (CHIP_H - LOGO) / 2} />
      ) : (
        <>
          <LogoMark logo={item.logo} x={x + 12} y={y + (CHIP_H - LOGO) / 2} />
          <text x={x + 37} y={y + 22.5} fontSize={15} style={FONT} className="fill-[var(--ink)]">
            {item.label}
          </text>
        </>
      )}
    </g>
  )
}

/** Chips in a centred row */
function Row({ items, cx, y, gap = 8 }: { items: Item[]; cx: number; y: number; gap?: number }) {
  const ws = items.map(chipWidth)
  let x = cx - (ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1)) / 2
  return (
    <>
      {items.map((item, i) => {
        const chip = <Chip key={item.label} x={x} y={y} w={ws[i]} item={item} />
        x += ws[i] + gap
        return chip
      })}
    </>
  )
}

function RubixKube({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={140}
        height={42}
        rx={8}
        className="fill-[var(--paper)] stroke-[var(--blue)]"
        strokeOpacity={0.5}
        style={{ filter: 'drop-shadow(0 6px 12px rgba(47,91,255,0.18))' }}
      />
      <image href="/logo-icon.png" x={x + 13} y={y + 12} width={18} height={18} />
      <text x={x + 39} y={y + 27} fontSize={17} fontWeight={600} style={FONT} className="fill-[var(--ink)]">
        RubixKube
      </text>
    </g>
  )
}

function Approves({ cx, y }: { cx: number; y: number }) {
  const w = 192
  return (
    <g>
      <rect x={cx - w / 2} y={y} width={w} height={CHIP_H} rx={7} className="fill-[var(--panel)] stroke-[color-mix(in_srgb,var(--ink)_12%,transparent)]" />
      <LogoMark logo={SLACK} x={cx - w / 2 + 12} y={y + (CHIP_H - LOGO) / 2} />
      <text x={cx - w / 2 + 37} y={y + 22.5} fontSize={15} style={FONT} className="fill-[var(--ink)]">
        Your team approves
      </text>
    </g>
  )
}

function YourCloud({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" strokeDasharray="4 4" className="stroke-[color-mix(in_srgb,var(--ink)_30%,transparent)]" />
      <text x={x + 12} y={y + 20} fontSize={13.5} style={FONT} className="fill-[var(--mid)]">
        Your cloud
      </text>
    </g>
  )
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={13.5} style={FONT} className="fill-[var(--mid)]">
      {children}
    </text>
  )
}

function Line({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-[color-mix(in_srgb,var(--ink)_32%,transparent)]" />
}

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

/** Side by side: infrastructure left, RubixKube centre, tools right, approval below */
function WideDrawing({ self, label }: { self: boolean; label: string }) {
  const rows = [56, 100, 144, 188]
  const mid = 139 // middle of the chip column
  const rk = { x: 206, y: mid - 21 }
  return (
    <Svg w={520} h={300} label={label}>
      <YourCloud x={6} y={26} w={self ? 360 : 172} h={210} />
      {INFRA.map((item, i) => (
        <Chip key={item.label} x={20} y={rows[i]} w={144} item={item} />
      ))}
      <Line x1={164} y1={mid} x2={rk.x} y2={mid} />
      <RubixKube x={rk.x} y={rk.y} />
      <Line x1={rk.x + 140} y1={mid} x2={376} y2={mid} />
      <Label x={445} y={45}>Your tools</Label>
      {TOOLS.map((item, i) => (
        <Chip key={item.label} x={376} y={rows[i]} w={138} item={item} />
      ))}
      <Line x1={rk.x + 70} y1={rk.y + 42} x2={rk.x + 70} y2={262} />
      <Approves cx={rk.x + 70} y={262} />
    </Svg>
  )
}

/** Stacked, for narrow cards: infrastructure on top, RubixKube, tools, approval */
function NarrowDrawing({ self, label }: { self: boolean; label: string }) {
  const c = 170
  const rkY = self ? 146 : 140
  return (
    <Svg w={340} h={372} label={label}>
      <YourCloud x={8} y={4} w={324} h={self ? 200 : 118} />
      <Row items={[K8S, AWS]} cx={c} y={32} />
      <Row items={[GCP, SERVERS]} cx={c} y={74} />
      <Line x1={c} y1={108} x2={c} y2={rkY} />
      <RubixKube x={c - 70} y={rkY} />
      <Line x1={c} y1={rkY + 42} x2={c} y2={222} />
      <Label x={c} y={236}>Your tools</Label>
      <Row items={[DATADOG, PAGERDUTY, JIRA]} cx={c} y={244} />
      <Row items={[GITHUB]} cx={c} y={284} />
      <Approves cx={c} y={334} />
    </Svg>
  )
}

function Drawing({ self }: { self: boolean }) {
  const label = self
    ? 'RubixKube runs inside your cloud next to your Kubernetes, AWS, Google Cloud and servers, reads your tools, and your team approves changes in Slack.'
    : 'Your Kubernetes, AWS, Google Cloud and servers connect to RubixKube, which reads your tools, and your team approves changes in Slack.'
  return (
    <>
      <div className="hidden h-full @[460px]:block">
        <WideDrawing self={self} label={label} />
      </div>
      <div className="h-full @[460px]:hidden">
        <NarrowDrawing self={self} label={label} />
      </div>
    </>
  )
}

/** The product cards' float: paper with an edge and shadow, on the Backdrop */
function Visual({ children }: { children: ReactNode }) {
  return (
    <Backdrop className="h-full rounded-none border-0">
      <div
        className="absolute rounded-xl border border-[var(--rule)] bg-[var(--paper)] p-[2%] shadow-[0_24px_48px_-16px_rgba(17,19,24,0.35)]"
        style={{ left: '3%', right: '3%', top: '4%', bottom: '4%' }}
      >
        {children}
      </div>
    </Backdrop>
  )
}

const DEPLOYMENTS: { name: string; rest: string; drawing: ReactNode; primary: Action; link: Action }[] = [
  {
    name: 'Hosted SaaS.',
    rest: 'We run it for you. Connect your clusters and clouds with one command.',
    drawing: <Drawing self={false} />,
    primary: { label: 'Start for free', href: 'https://console.rubixkube.ai', external: true },
    link: { label: 'See pricing', href: '/pricing' },
  },
  {
    name: 'Self-hosted.',
    rest: 'Run it in your own cloud, on the Enterprise plan. We set it up with your team.',
    drawing: <Drawing self />,
    primary: { label: 'Talk to us', href: '/contact#security' },
    link: { label: 'See Enterprise', href: '/pricing#pricing-grid' },
  },
]

const POINTS: { icon: Icon; lead: string; rest: string }[] = [
  {
    icon: ShieldCheck,
    lead: 'ISO 27001 certified.',
    rest: 'Certified to the international standard for information security.',
  },
  {
    icon: SlidersHorizontal,
    lead: 'You stay in control.',
    rest: 'It only reads until you let it do more.',
  },
  {
    icon: Lock,
    lead: 'Your data is private.',
    rest: 'Encrypted, kept apart from other customers, and secrets are never collected.',
  },
  {
    icon: Cpu,
    lead: 'Bring your own model.',
    rest: 'Use the AI provider you already trust, on paid plans.',
  },
]

function Go({ action, className, children }: { action: Action; className: string; children: ReactNode }) {
  return action.external ? (
    <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={action.href} className={className}>
      {children}
    </Link>
  )
}

export function SecuritySection() {
  return (
    <section
      id="landing-security"
      className="shrink-0 snap-start border-t border-[var(--rule)] px-[var(--pad)] pt-[clamp(3rem,8vh,5rem)] pb-[clamp(3rem,8vh,5rem)]"
    >
      <div className="rk-landing-max w-full">
        {/* the beliefs section's heading row: the statement left, a quiet link right */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-6">
          <h2 className="rk-section-title m-0 max-w-[30ch] text-[clamp(1.75rem,2.9vw,3rem)] text-[var(--ink)]">
            Run it on our cloud or yours.{' '}
            <span className="text-[var(--mid)]">Either way, it only does what you allow.</span>
          </h2>
          <Link
            href="/security"
            className={`${type.small} group inline-flex shrink-0 items-center gap-1.5 text-[var(--ink)] hover:text-[var(--blue)] md:mb-2`}
          >
            Security details
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* where it runs: the product cards */}
        <div className="mt-[clamp(2rem,5vh,3.5rem)] grid grid-cols-1 gap-4 lg:grid-cols-2">
          {DEPLOYMENTS.map((d) => (
            <article key={d.name} className="flex flex-col rounded-2xl bg-[var(--panel)] p-6 ring-1 ring-[var(--rule)] sm:p-7">
              <div className="@container mb-6">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg ring-1 ring-[var(--rule)] @[460px]:aspect-[16/10]">
                  <Visual>{d.drawing}</Visual>
                </div>
              </div>
              <p className="m-0 max-w-[34em] font-[family-name:var(--font-figtree)] text-[clamp(1.2rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.015em]">
                <span className="font-semibold text-[var(--ink)]">{d.name}</span>{' '}
                <span className="text-[var(--mid)]">{d.rest}</span>
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
                <Go
                  action={d.primary}
                  className="inline-flex h-12 items-center rounded-[6px] bg-[var(--blue)] px-6 font-[family-name:var(--font-figtree)] text-[16px] font-medium text-white transition-[box-shadow] duration-200 hover:shadow-[0_6px_24px_rgba(47,91,255,0.35)] active:translate-y-px"
                >
                  {d.primary.label}
                </Go>
                <Go
                  action={d.link}
                  className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-figtree)] text-[16px] font-medium text-[var(--ink)]"
                >
                  {d.link.label}
                  {d.link.external ? (
                    <ArrowUpRight className="h-4 w-4 text-[var(--mid)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  ) : (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  )}
                </Go>
              </div>
            </article>
          ))}
        </div>

        {/* what a security review asks: one icon each, in the contact page's round chip */}
        <ul className="m-0 mt-[clamp(2.5rem,6vh,4rem)] grid list-none grid-cols-1 gap-x-8 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p) => (
            <li key={p.lead} className="m-0">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--panel)] text-[var(--ink)] ring-1 ring-[var(--rule)]">
                <p.icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
              </div>
              <p className="m-0 max-w-[22em] font-[family-name:var(--font-figtree)] text-[clamp(1.1rem,1.35vw,1.3rem)] leading-[1.35] tracking-[-0.01em]">
                <span className="font-semibold text-[var(--ink)]">{p.lead}</span>{' '}
                <span className="text-[var(--mid)]">{p.rest}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
