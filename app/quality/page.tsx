import type { Metadata } from 'next'
import Link from 'next/link'
import { FacilityGalleryGrid } from '@/components/facility-gallery-grid'
import { PageHero } from '@/components/page-hero'
import { QualityCardGrid } from '@/components/quality-section'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { qualityCards, qualityFacilityPhotos } from '@/lib/site-data'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/quality', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Quality & Compliance | ISO 9001, ISO 14001 & RoHS/REACH', 64),
    description: clampSeoText(
      'Review all 8 individual quality governance records, heavy-metal-free TS & TG audits, batch COA release and third-party inspection readiness.',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/quality` } } : {}),
  }
}

export default async function QualityPage() {
  const tenant = await getTenantSiteData('en')
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Quality & Compliance', url: `${base}/quality` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Quality & Compliance"
        title="Independent verification & heavy-metal-free governance"
        intro="Each management system, substance screening protocol and inspection standard is separated cleanly below so procurement and QA teams can audit every item."
        crumbs={[{ label: 'Quality' }]}
      />

      <section aria-labelledby="all-certs-heading" className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="all-certs-heading"
            eyebrow="Individual Program Records (8/8)"
            title="Quality systems, testing standards & release documentation"
            intro="Document copies, grade-matched TDS sheets and lot COAs are issued directly alongside technical sample dispatches or commercial contract review."
          />
          <div className="mt-12">
            <QualityCardGrid cards={qualityCards} cols={4} />
          </div>

          <Reveal delay={100}>
            <aside className="mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-muted p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold text-foreground">Need grade-specific COA, TDS or RoHS/REACH test coordination?</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Specify your target product grades and destination regulatory requirements to receive matching technical documentation.
                </p>
              </div>
              <Link href="/contact" className="shrink-0 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
                Request QA Documentation
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>

      <FacilityGalleryGrid
        id="qa-gallery-heading"
        eyebrow="Inspection & Testing Benches"
        title="Lot COA verification & Vicat / colour-hold metrology"
        intro="Every commercial lot undergoes dimensional, thermal stability, impact and spectrophotometer colour audits inside our 1,000 m2 QC lab."
        photos={qualityFacilityPhotos}
        columns={4}
      />
    </>
  )
}
