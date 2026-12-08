import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the same network load the dev server, e.g. DEV_ORIGINS=192.168.1.7
  allowedDevOrigins: process.env.DEV_ORIGINS?.split(',').filter(Boolean),
  transpilePackages: ['@sanity/image-url', '@lobehub/icons'],

  // PostHog through this site's own address, so ad blockers don't drop it.
  // Per posthog.com/docs/advanced/proxy/nextjs: static and array before the catch-all.
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://us-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/array/:path*', destination: 'https://us-assets.i.posthog.com/array/:path*' },
      { source: '/ingest/:path*', destination: 'https://us.i.posthog.com/:path*' },
    ]
  },
  // PostHog's API paths end in a slash; a redirect would drop the event
  skipTrailingSlashRedirect: true,

  async redirects() {
    return [
      // Legacy OG asset was JPEG; marketing card is now exported as PNG.
      { source: '/og.jpg', destination: '/og.png', permanent: true },
      { source: '/og.jpeg', destination: '/og.png', permanent: true },
      // /why was folded into the home page
      { source: '/why', destination: '/', permanent: true },
      // old addresses Google still crawls, to the pages that replaced them
      { source: '/products/compare/:slug', destination: '/compare/:slug', permanent: true },
      { source: '/legal', destination: '/legal/privacy', permanent: true },
      { source: '/privacy', destination: '/legal/privacy', permanent: true },
      { source: '/glossary', destination: '/resources', permanent: true },
      { source: '/use-case', destination: '/solutions?type=use-case', permanent: true },
      { source: '/products/kepler', destination: '/kepler', permanent: true },
      { source: '/slack', destination: 'https://docs.rubixkube.ai/integrations/slack', permanent: true },
      // The Kepler app's Help menu links here, so the invite can change without an app release.
      // Not permanent: browsers must not cache it.
      { source: '/discord', destination: 'https://discord.gg/HTHkEU7YTj', permanent: false },
      // Kepler's Report a Problem opens the server's feedback forum. A visitor who isn't in the
      // server sees Discord's join screen first. Swap for an invite made on that channel if needed.
      { source: '/discord/feedback', destination: 'https://discord.com/channels/1516724343004991539/1523695924931596492', permanent: false },
      { source: '/feed', destination: '/blog', permanent: true },
    ]
  },

  // The share images read these files from disk at runtime, by a path the build cannot follow,
  // so they are listed here to ship with every server function
  outputFileTracingIncludes: {
    '/**': ['./src/lib/og-fonts/**', './public/og.png', './public/og-template.png', './public/dark-logo.svg'],
  },

  // Enable experimental features for better SSR
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },

  // Optimize images
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'media.zencastr.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // Enable compression
  compress: true,

  // Headers for better caching and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://*.sanity.studio",
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/(.*)\\.(js|css|woff|woff2|ttf|eot|ico|png|jpg|jpeg|gif|svg|webp|avif|webm)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
