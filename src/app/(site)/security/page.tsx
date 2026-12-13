import { Metadata } from 'next'
import { STATIC_MARKETING_OG_URL } from '@/lib/og-metadata'
import { webPageJsonLd } from '@/components/structured-data'
import { SecurityPageClient } from './security-page-client'

const TITLE = 'Security, Privacy and Self-Hosted Deployment | RubixKube AI SRE'
const DESCRIPTION =
  'RubixKube is ISO/IEC 27001:2022 certified, available self-hosted on Enterprise, encrypted in transit and at rest, and Rubix asks before it changes anything. Use your own AI model on paid plans.'
const URL = 'https://rubixkube.ai/security'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/security' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: STATIC_MARKETING_OG_URL, width: 1200, height: 630, alt: 'Security at RubixKube' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [STATIC_MARKETING_OG_URL],
  },
}

const pageJsonLd = webPageJsonLd({ name: 'Security at RubixKube', description: DESCRIPTION, url: URL })

export default function SecurityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <SecurityPageClient />
    </>
  )
}
