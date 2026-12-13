'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { PageHero } from '@/components/page-hero'
import { Footer } from '@/components/footer'
import { CalendlyBooking } from '@/components/ui/calendly-booking'
import { CALENDLY_DEMO_URL } from '@/lib/calendly-demo-url'
import { fadeUpVariants } from '@/lib/animations'

/**
 * Every claim on this page is already published elsewhere, and must stay in step with it:
 * the privacy policy (encryption, access, retention, plans), the docs' Safety and control and
 * Modes pages (observer, network, data location, modes, activity), the pricing page
 * (self-hosted on Enterprise, own model providers) and the Kepler FAQ.
 * The homepage block (components/landing/security-section.tsx) and llms files repeat a short version.
 * Do not add SOC 2, VPC, air-gapped or "security team" claims.
 */

const sectionTitle =
  'rk-section-title m-0 mb-5 scroll-mt-[calc(var(--nav-stack)+2rem)] text-[clamp(1.45rem,2vw,1.75rem)] leading-[1.2] tracking-[-0.02em] text-[var(--ink)]'
const rowTitle = 'rk-section-title m-0 text-[1.1rem] leading-[1.35] tracking-[-0.01em] text-[var(--ink)]'
const bodyText = 'font-[family-name:var(--font-figtree)] font-normal text-[18px] leading-[1.7] text-[var(--ink)]'
const listText = `m-0 list-disc space-y-1.5 pl-6 marker:text-[var(--mid)] ${bodyText}`
const ruledRow = 'grid gap-x-8 gap-y-2 border-t border-[var(--rule)] py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]'
const panelCard = 'rounded-2xl bg-[var(--panel)] p-6 ring-1 ring-[var(--rule)] sm:p-8'
const inlineLink = 'text-[var(--blue)] underline underline-offset-4'

const SECURITY_EMAIL = 'security@rubixkube.ai'
const DOCS_SAFETY = 'https://docs.rubixkube.ai/concepts/guardrails'
const DOCS_MODES = 'https://docs.rubixkube.ai/using/modes'
const DISCLOSURE_POLICY = 'https://github.com/rubixkube-io/docs/blob/main/SECURITY.md'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section
      id={id}
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mb-14 scroll-mt-[calc(var(--nav-stack)+2rem)] last:mb-0"
    >
      <h2 className={sectionTitle}>{title}</h2>
      {children}
    </motion.section>
  )
}

function Email() {
  return (
    <a href={`mailto:${SECURITY_EMAIL}`} className={inlineLink}>
      {SECURITY_EMAIL}
    </a>
  )
}

const quickLinks = [
  { title: 'Certification', href: '#certification' },
  { title: 'Where it runs', href: '#deployment' },
  { title: 'What Rubix can change', href: '#modes' },
  { title: 'Your data', href: '#data' },
  { title: 'Retention', href: '#retention' },
  { title: 'AI models', href: '#models' },
  { title: 'Kepler', href: '#kepler' },
  { title: 'Security reviews', href: '#reviews' },
]

export function SecurityPageClient() {
  return (
    <>
      <Navbar />

      <header className="bg-[var(--bg)]">
        <PageHero
          className="pb-0"
          title="Security at RubixKube"
          lede={
            <>
              What RubixKube can reach in your systems, what it stores, where, and what Rubix can change. If
              something you need isn&apos;t here, email <Email />.
            </>
          }
        >
          <nav aria-label="On this page" className="mt-10 max-w-[900px] border-y border-[var(--rule)] py-5">
            <h2 className="m-0 mb-3 font-[family-name:var(--font-figtree)] text-[14px] font-normal leading-normal tracking-normal text-[var(--mid)]">
              On this page
            </h2>
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-[family-name:var(--font-figtree)] text-[16px] text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--ink)]"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </PageHero>
      </header>

      <section className="bg-[var(--bg)] pt-14 pb-24">
        <div className="rk-landing-max px-[var(--pad)] [&>*]:max-w-[900px]">
          <div>
            <Section id="certification" title="Certification">
              <p className={`m-0 ${bodyText}`}>
                RubixKube is certified to ISO/IEC 27001:2022, the international standard for information
                security management. For details, email <Email />.
              </p>
            </Section>

            <Section id="deployment" title="Where RubixKube runs">
              <p className={`m-0 ${bodyText}`}>
                You can use RubixKube as a hosted service, or run it in your own environment on Enterprise.
              </p>
              <div className="mt-5 border-b border-[var(--rule)]">
                <div className={ruledRow}>
                  <h3 className={rowTitle}>Hosted</h3>
                  <p className={`m-0 ${bodyText}`}>
                    A small observer runs in your Kubernetes cluster, cloud account or server. Nothing connects
                    in to it, and it opens two outbound connections to RubixKube. Your data is stored in Google
                    Cloud, in the United States.
                  </p>
                </div>
                <div className={ruledRow}>
                  <h3 className={rowTitle}>Self-hosted</h3>
                  <p className={`m-0 ${bodyText}`}>
                    On Enterprise, RubixKube runs in your own environment.{' '}
                    <Link href="/contact#security" className={inlineLink}>
                      Talk to us
                    </Link>{' '}
                    about what your setup needs.
                  </p>
                </div>
              </div>
            </Section>

            <Section id="modes" title="What Rubix can change">
              <p className={`m-0 ${bodyText}`}>
                You choose how much Rubix does on its own. In Observe, it only reads. In Assist, it asks before
                every change. In Auto, it makes changes but still asks before anything destructive, such as
                delete, scale or restart. New organizations start in Observe, and Auto stays off until an admin
                turns it on.
              </p>
              <ul className={`mt-5 ${listText}`}>
                <li>If nobody answers an approval in time, the change doesn&apos;t run</li>
                <li>On Business and Enterprise, hooks run your own checks first and can block a change, even in Auto</li>
                <li>Every tool call Rubix makes is listed in Settings &gt; Activity, with who or what decided</li>
              </ul>
              <p className={`m-0 mt-5 ${bodyText}`}>
                See{' '}
                <a href={DOCS_MODES} className={inlineLink}>
                  Modes
                </a>{' '}
                and{' '}
                <a href={DOCS_SAFETY} className={inlineLink}>
                  Safety and control
                </a>{' '}
                in the docs for the details.
              </p>
            </Section>

            <Section id="data" title="How we protect your data">
              <ul className={listText}>
                <li>TLS encryption for the console and API</li>
                <li>Encryption at rest for stored data, and extra encryption for stored keys and tokens</li>
                <li>Each organization sees only its own data</li>
                <li>
                  Staff access to production is read-only by default, and staff changes to an organization need a
                  second sign-in factor and are recorded
                </li>
                <li>
                  Observers never send secret values. They mask emails, card numbers, bank numbers and IP
                  addresses before sending, and you can add your own rules
                </li>
              </ul>
            </Section>

            <Section id="retention" title="How long we keep it">
              <div className="border-b border-[var(--rule)]">
                <div className={ruledRow}>
                  <h3 className={rowTitle}>Raw data from your systems</h3>
                  <p className={`m-0 ${bodyText}`}>30 days.</p>
                </div>
                <div className={ruledRow}>
                  <h3 className={rowTitle}>Incidents, RCAs, Tasks and conversations</h3>
                  <p className={`m-0 ${bodyText}`}>For as long as your organization uses RubixKube.</p>
                </div>
                <div className={ruledRow}>
                  <h3 className={rowTitle}>When you leave</h3>
                  <p className={`m-0 ${bodyText}`}>
                    When you ask us to delete your organization, or your contract ends, we delete your data from
                    our live systems within 30 days and from backups within 35 days.
                  </p>
                </div>
              </div>
            </Section>

            <Section id="models" title="AI models and training">
              <p className={`m-0 ${bodyText}`}>
                By default Rubix uses Google&apos;s Gemini models through Vertex AI. On Business and Enterprise you
                can use your own model provider, and then your data goes to that provider under your own agreement
                with it.
              </p>
              <p className={`m-0 mt-5 ${bodyText}`}>
                On Business and Enterprise, your data is never used to train or tune any model that other
                customers use. On the free Individual plan, your content may be used to train our own models. The{' '}
                <Link href="/legal/privacy#plans" className={inlineLink}>
                  privacy policy
                </Link>{' '}
                explains what we use and how to turn it off.
              </p>
            </Section>

            <Section id="kepler" title="Kepler, on your own machine">
              <p className={`m-0 ${bodyText}`}>
                <Link href="/kepler" className={inlineLink}>
                  Kepler
                </Link>
                , our desktop app, runs on your computer and uses the credentials already there. Your chats,
                memory and settings stay in a folder on your machine, and API keys are kept in your operating
                system&apos;s keychain. With a local model through Ollama, nothing leaves your laptop beyond what
                your own tools send.
              </p>
            </Section>

            <Section id="vulnerabilities" title="Report a vulnerability">
              <p className={`m-0 ${bodyText}`}>
                Email <Email />. Our{' '}
                <a href={DISCLOSURE_POLICY} className={inlineLink}>
                  disclosure policy
                </a>{' '}
                explains how.
              </p>
            </Section>

            <Section id="reviews" title="Security reviews and questionnaires">
              <div className={panelCard}>
                <p className={`m-0 ${bodyText}`}>
                  For a security questionnaire, a Data Processing Agreement or details of our ISO certification,
                  email <Email /> or book a call.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <CalendlyBooking
                    url={CALENDLY_DEMO_URL}
                    variant="primary"
                    className="!inline-flex !h-12 !items-center !rounded-[6px] !border-0 !bg-[var(--blue)] !px-6 !py-0 !font-[family-name:var(--font-figtree)] !text-[16px] !font-medium !tracking-normal !text-white !normal-case"
                  >
                    Book a call
                  </CalendlyBooking>
                  <a
                    href={DOCS_SAFETY}
                    className="font-[family-name:var(--font-figtree)] text-[16px] font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-[var(--ink)]"
                  >
                    Read Safety and control in the docs
                  </a>
                </div>
              </div>
            </Section>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
