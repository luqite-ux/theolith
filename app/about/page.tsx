import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FacilityGalleryGrid } from '@/components/facility-gallery-grid'
import { KpiCounters } from '@/components/kpi-counters'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import {
  aboutFacilityPhotos,
  aboutMilestonesAndPillars,
  company,
  productTaxonomyOverview,
  R2_BASE,
} from '@/lib/site-data'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/about', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('About Theolith Functional Materials | Founded 2021 in Nanjing', 64),
    description: clampSeoText(
      'Founded January 14, 2021 at 9th Yelin Road, Nanjing: automated PVC stabilizer and CPVC/UPVC compound manufacturer.',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/about` } } : {}),
  }
}

export default async function AboutPage() {
  const tenant = await getTenantSiteData('en')
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'About', url: `${base}/about` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="About Theolith"
        title="Inheritance & innovative polymer solutions anchored in Nanjing"
        intro={`${tenant.legalName} — Polymer functional materials R&D specialist transforming bench chemistry into reliable, clean production scale.`}
        crumbs={[{ label: 'About' }]}
      />

      <section aria-labelledby="pillars-heading" className="bg-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
            <Reveal className="flex flex-col justify-between">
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

            <Reveal delay={120} className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-muted">
                <div className="relative min-h-[320px] flex-1">
                  <Image
                    src={`${R2_BASE}/facility/company-exterior-19.webp`}
                    alt="Theolith Nanjing factory campus at 9th Yelin Road, Gaochun District"
                    fill
                    loading="lazy"
                    sizes="(min-width:1024px) 520px, 100vw"
                    data-seo-id="about-campus-hero"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-border bg-background px-5 py-4 text-xs text-muted-foreground">
                  <strong className="font-semibold text-foreground">Nanjing Campus: </strong>
                  {tenant.address}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <KpiCounters />

      <FacilityGalleryGrid
        id="campus-gallery-heading"
        eyebrow="Campus, Team & Warehouse"
        title="Inside Theolith Functional Materials in Gaochun, Nanjing"
        intro="Meet our formulation engineering team and inspect our campus hall, corporate culture panels and lot-controlled FCL export warehouse."
        photos={aboutFacilityPhotos}
        columns={3}
      />

      <section aria-labelledby="taxonomy-heading" className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="taxonomy-heading"
            eyebrow="Portfolio architecture"
            title="Five functional material families across our corporate catalog"
            intro="Inspect how our TS PVC stabilizers, TG CPVC/UPVC compounds & granules, TC modified polymers, TM masterbatches and screw purging systems fit together."
          />
          <ul className="mt-12 flex flex-wrap justify-center gap-4">
            {productTaxonomyOverview.map((series, i) => (
              <li key={series.code} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]">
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
