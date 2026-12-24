import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ApplicationBento } from '@/components/application-bento'
import { FacilityGalleryGrid } from '@/components/facility-gallery-grid'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { casesWorkshopPhotos, pilotConsultationSteps, R2_BASE } from '@/lib/site-data'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/cases', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Cases & Three-Party Pilot Extrusion Cooperation', 64),
    description: clampSeoText(
      'Inspect how pressure pipe, fire sprinkler, potable water, window profile, WPC/SPC board and cable lines qualify formulations with Theolith.',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/cases` } } : {}),
  }
}

export default async function CasesPage() {
  const [tenant, products] = await Promise.all([
    getTenantSiteData('en'),
    getBackendProducts('en'),
  ])
  const dynamicAppNames = Array.from(
    new Set(products.flatMap((p) => p.applications).map((a) => a.trim()).filter(Boolean)),
  )
  const dynamicApplicationSources = dynamicAppNames.map((appName) => {
    const matched = products.filter((p) => p.applications.includes(appName))
    const first = matched[0]
    const grades = matched.flatMap((p) =>
      p.tables.flatMap((tb) => {
        const col = tb.columns.findIndex((c) => /^Grade$/i.test(c))
        if (col === -1) return []
        return tb.rows.map((r) => r[col]?.trim()).filter(Boolean)
      }),
    )
    return {
      name: appName,
      productSlug: first?.slug || '',
      productName: first?.name || appName,
      categorySlug: first?.categorySlug || '',
      grades: Array.from(new Set(grades)),
    }
  })
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Cases & Applications', url: `${base}/cases` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Cases & Applications"
        title="Co-developed formulations qualified on real extrusion lines"
        intro="To protect customer confidentiality, third-party buyer company names are not disclosed online. Instead, inspect our verified sector cooperation matrix and Three-Party Pilot Workshop workflow."
        crumbs={[{ label: 'Cases' }]}
      />

      <ApplicationBento dynamicApplications={dynamicApplicationSources} />

      <section aria-labelledby="pilot-heading" className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="pilot-heading"
            eyebrow="Three-Party Pilot Workflow"
            title="Uniting buyer process engineers, chemists & extruder OEMs"
            intro="Our co-located pilot extrusion workshop operates alongside an extruder equipment manufacturer so formulation, tooling and line parameters are proved together."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-stretch">
            <ol className="grid h-full gap-4 sm:grid-cols-2 auto-rows-fr">
              {pilotConsultationSteps.map((s, i) => (
                <li key={s.step} className="h-full">
                  <Reveal delay={(i % 2) * 80} className="h-full">
                    <article className="flex h-full flex-col rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-2xl font-bold text-primary tnum">{s.step}</span>
                        <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] uppercase text-accent-ink">
                          {s.role}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-foreground">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={120} className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-muted">
                <div className="relative aspect-[4/3] w-full shrink-0">
                  <Image
                    src={`${R2_BASE}/facility/application-14.webp`}
                    alt="Conical twin-screw pilot pipe extrusion trial with engineer on the Nanjing campus"
                    fill
                    loading="lazy"
                    sizes="(min-width:1024px) 480px, 100vw"
                    data-seo-id="cases-pilot-feature"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between border-t border-border bg-background p-5">
                  <div>
                    <h3 className="text-base font-bold text-foreground">Joint Extrusion Equipment Coverage</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Equipped with conical twin-screw extruders, parallel twin-screw extruders and single-screw extruders for evaluating pipe, profile, sheet and cable output prior to bulk production.
                    </p>
                  </div>
                  <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                    Book a pilot evaluation trial
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FacilityGalleryGrid
        id="pilot-gallery-heading"
        eyebrow="Pilot Conversion Gallery"
        title="Co-located extrusion testing & engineering support"
        intro="Verified photographic records of our multi-screw pilot extruders, tooling trials and engineering review team."
        photos={casesWorkshopPhotos}
        columns={3}
      />
    </>
  )
}
