import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { KpiCounters } from "@/components/kpi-counters"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { aboutMilestonesAndPillars, company, productTaxonomyOverview } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "About Theolith",
  description: "Founded January 14, 2021 in Gaochun District, Nanjing: 30,000 m² intelligent polymer additive & C-PVC/U-PVC compounding facility.",
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Theolith"
        title="Inheritance & innovative polymer solutions anchored in Nanjing"
        intro={`${company.legalName} — Polymer functional materials R&D specialist transforming bench chemistry into reliable, clean production scale.`}
        crumbs={[{ label: "About" }]}
      />

      <section aria-labelledby="pillars-heading" className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <Reveal>
              <SectionHeading
                id="pillars-heading"
                eyebrow={`Founded ${company.founded}`}
                title="From analytical bench research to ten-thousand-ton compounding"
                intro="We integrate basic additive chemistry, structural formulation design, clean ISO 14001 production and co-located twin-screw pilot verification on a single automated campus at 9th Yelin Road, Gaochun District, Nanjing."
              />
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {aboutMilestonesAndPillars.map((item) => (
                  <div key={item.code} className="rounded-lg border border-border bg-muted p-4">
                    <dt className="font-mono text-xs uppercase tracking-widest text-accent-ink">{item.code}</dt>
                    <dd className="mt-1 text-base font-bold text-foreground">{item.title}</dd>
                    <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-lg border border-border bg-muted">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/facility/campus.jpg"
                    alt="Theolith Nanjing factory campus at 9th Yelin Road, Gaochun District"
                    fill
                    sizes="(min-width:1024px) 520px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-border bg-background px-5 py-4 text-xs text-muted-foreground">
                  <strong className="font-semibold text-foreground">Nanjing Campus:</strong> {company.addressEn}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <KpiCounters />

      <section aria-labelledby="taxonomy-heading" className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="taxonomy-heading"
            eyebrow="Portfolio architecture"
            title="Six functional material families across our corporate catalog"
            intro="Inspect how our TS stabilizers, TG compounds/granules, TL lubricants, TC modified polymers, TM masterbatches and screw purging systems fit together."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productTaxonomyOverview.map((series, i) => (
              <li key={series.code} className="h-full">
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <Link href={series.href} className="group flex h-full flex-col rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-ink">{series.code}</span>
                      <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" aria-hidden />
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-foreground group-hover:text-primary">{series.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{series.detail}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
