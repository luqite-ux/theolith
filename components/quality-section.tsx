import Image from "next/image"
import Link from "next/link"
import { ShieldCheck } from "lucide-react"
import type { QualityCard } from "@/lib/site-data"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function QualityCardGrid({ cards }: { cards: QualityCard[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <li key={c.id} className="h-full">
          <Reveal delay={(i % 3) * 80} className="h-full">
            <article className="flex h-full min-h-56 flex-col rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                  <ShieldCheck className="size-4 text-accent-ink" aria-hidden />
                  {c.code}
                </span>
                <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {c.tag}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug text-foreground">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Status:</span> {c.availability}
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
                src="/images/facility/rd-lab.jpg"
                alt="Technician in a Theolith lab coat checking an extruder control panel"
                fill
                sizes="(min-width:1024px) 380px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">1,000 m² Testing Center</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                ISO 9001 quality governance, ISO 14001 clean operations and batch COA verification before every dispatch.
              </p>
              <Link href="/quality" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                View all 8 Quality & Certification programs
              </Link>
            </div>
          </div>
          <QualityCardGrid cards={cards} />
        </div>
      </div>
    </section>
  )
}
