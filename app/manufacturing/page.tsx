import type { Metadata } from 'next'
import Image from 'next/image'
import { FacilityGalleryGrid } from '@/components/facility-gallery-grid'
import { FacilityWalkthrough } from '@/components/facility-walkthrough'
import { KpiCounters } from '@/components/kpi-counters'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { manufacturingFacilityPhotos, R2_BASE } from '@/lib/site-data'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/manufacturing', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Nanjing Automated Facility | 5+7 Lines & 1,000 m2 Testing Lab', 64),
    description: clampSeoText(
      'Tour Theolith 30,000 m2 Nanjing plant featuring 5 gravimetric compounding lines, 7 mixing-granulation lines, P1/P2 PLC control & testing lab.',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/manufacturing` } } : {}),
  }
}

const facilityCapabilities = [
  {
    code: 'MIX-05',
    title: '5 Automated Gravimetric Compounding Lines',
    detail: 'Continuous automated weighing, pneumatic conveying and sealed high-intensity dry-blend compounding tied directly to PLC recipe controls.',
    image: `${R2_BASE}/facility/production-line-12.webp`,
    alt: 'Operator adjusting P1 and P2 PLC weighing and dosing control cabinets',
  },
  {
    code: 'GRAN-07',
    title: '7 Automated Mixing & Granulation Lines',
    detail: 'Dedicated hot-face and strand pelletizing lines producing uniform low-dust C-PVC and U-PVC granules across deep grey, white, orange and transparent shades.',
    image: `${R2_BASE}/facility/production-line-20.webp`,
    alt: 'Twin-screw granulation and pelletizing line inside Theolith Nanjing plant',
  },
  {
    code: 'R&D-1000',
    title: '1,000 m2 R&D & Analytical Testing Center',
    detail: 'Torque rheometry, static thermal stability ovens, Vicat softening temperature apparatus and dispersion checks governing raw material and batch release.',
    image: `${R2_BASE}/facility/laboratory-04.webp`,
    alt: 'Technician operating laboratory analytical compounding equipment',
  },
  {
    code: 'PILOT-3P',
    title: 'Co-Located Pilot Conversion Workshop',
    detail: 'Shared pilot test bay featuring conical twin-screw, parallel twin-screw and single-screw extruders established jointly with an extruder manufacturer.',
    image: `${R2_BASE}/facility/application-14.webp`,
    alt: 'Pipe emerging from joint conical twin-screw pilot extrusion workshop',
  },
]

export default async function ManufacturingPage() {
  const tenant = await getTenantSiteData('en')
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Manufacturing', url: `${base}/manufacturing` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Manufacturing"
        title="30,000 m2 automated Nanjing plant with P1/P2 PLC batch traceability"
        intro="Built in 2021 in Gaochun District, Nanjing, combining clean production transformation with ten-thousand-ton scale compounding and granulation capacity."
        crumbs={[{ label: 'Manufacturing' }]}
      />

      <KpiCounters />

      <section aria-labelledby="lines-heading" className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="lines-heading"
            eyebrow="Production & testing infrastructure"
            title="Four integrated engineering platforms"
            intro="Every bulk lot progresses smoothly from analytical R&D screening through PLC gravimetric compounding, pilot verification and branded export dispatch."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {facilityCapabilities.map((item, i) => (
              <li key={item.code} className="h-full">
                <Reveal delay={(i % 2) * 80} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background">
                    <div className="relative aspect-[16/10] bg-muted">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width:768px) 580px, 100vw"
                        data-seo-id={`mfg-cap-${item.code}`}
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">{item.code}</p>
                      <h3 className="mt-2 text-xl font-bold text-foreground">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FacilityWalkthrough />

      <FacilityGalleryGrid
        id="mfg-gallery-heading"
        eyebrow="Workshops, PLC & R&D Lab"
        title="Full production, compounding & analytical testing gallery"
        intro="Explore all verified shop-floor stations across PLC gravimetric feeding, twin-screw pelletizing, laboratory milling and raw material verification."
        photos={manufacturingFacilityPhotos}
        columns={3}
      />
    </>
  )
}
