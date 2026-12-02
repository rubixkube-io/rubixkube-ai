import Link from 'next/link'
import Image from 'next/image'
import { Play } from 'lucide-react'
import type { KeplerTutorial } from '@/lib/kepler-tutorials'

/** A Kepler tutorial: the video's cover with its length, then its number, name and line */
export function KeplerTutorialCard({ tutorial: t }: { tutorial: KeplerTutorial }) {
  return (
    <Link href={t.href} className="group block">
      <span className="relative block aspect-video overflow-hidden rounded-xl bg-[var(--panel)] ring-1 ring-[var(--rule)]">
        {t.image && (
          <Image
            src={t.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        )}
        {t.duration && (
          <span className="absolute right-2.5 bottom-2.5 inline-flex h-7 items-center gap-1.5 rounded-md bg-black/70 px-2 font-[family-name:var(--font-mono)] text-[12px] text-white">
            <Play className="h-3 w-3 fill-current" aria-hidden />
            {t.duration}
          </span>
        )}
      </span>
      <span className={`mt-4 block font-[family-name:var(--font-mono)] text-[12px] tracking-[0.12em] text-[var(--mid)] uppercase`}>{t.number}</span>
      <span className="mt-1.5 block font-[family-name:var(--font-figtree)] text-[17px] font-semibold leading-[1.3] tracking-[-0.01em] text-balance text-[var(--ink)]">
        {t.name}
      </span>
      {t.line && <span className="rk-section-body mt-2 line-clamp-3 block text-[15px] text-[var(--mid)]">{t.line}</span>}
    </Link>
  )
}
