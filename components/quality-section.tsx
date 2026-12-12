import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { R2_BASE, type QualityCard } from '@/lib/site-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function QualityCardGrid({ cards, cols = 3 }: { cards: QualityCard[]; cols?: 3 | 4 }) {
  return (
    <ul className={cols === 4 ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'}>
      {cards.map((c, i) => (
        <li key={c.id} className="h-full">
          <Reveal delay={(i % cols) * 70} className="h-full">
            <article className="flex h-full min-h-56 flex-col rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-primary">
                  <ShieldCheck className="size-4 shrink-0 text-accent-ink" aria-hidden />
                  {c.code}
                </span>
                <span className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {c.tag}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug text-foreground">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Status: </span>
                {c.availability}
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export function QualitySection({ cards }: { cards: QualityCard[] }) {
  return (
    <section aria-labelledby="quality-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="quality-heading"
          eyebrow="Quality & certifications"
          title="Every certification, standard & inspection protocol presented individually"
          intro="Review each management system, substance screening protocol and lot release record one card at a time."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-background">
            <div className="relative aspect-[4/3]">
              <Image
                src={`${R2_BASE}/facility/quality-control-07.webp`}
                alt="Technician in Theolith laboratory conducting extrusion quality inspection"
                fill
                loading="lazy"
                sizes="(min-width:1024px) 380px, 100vw"
                data-seo-id="quality-section-lab"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">1,000 m2 Testing Center</p>
              <h3 className="mt-2 text-lg font-bold text-foreground">Analytical Bench & Lot Release Governance</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                ISO 9001 quality governance, ISO 14001 clean operations and batch COA verification before every dispatch.
              </p>
              <ul className="mt-4 flex-1 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <li>• Torque rheometer melt stability screening</li>
                <li>• Static thermal & Vicat softening verification</li>
                <li>• Heavy-metal-free TS & TG formulation audits</li>
                <li>• Lot-level COA & third-party PSI readiness</li>
              </ul>
              <Link href="/quality" className="mt-5 inline-block border-t border-border pt-4 text-sm font-semibold text-primary hover:underline">
                View all 8 Quality & Certification programs
              </Link>
            </div>
          </div>
          <QualityCardGrid cards={cards} cols={3} />
        </div>
      </div>
    </section>
  )
}
