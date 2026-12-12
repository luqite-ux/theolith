import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantSiteData('en')
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Terms of Inquiry & Sample Evaluation | Theolith', 64),
    description: clampSeoText(
      'General technical sample evaluation, FCL FOB/CIF quotation and pre-shipment inspection terms of Theolith Functional Materials.',
      155,
    ),
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/terms` } } : {}),
  }
}

export default async function TermsPage() {
  const tenant = await getTenantSiteData('en')
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Terms of Inquiry', url: `${base}/terms` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Governance"
        title="Terms of Inquiry & Sample Evaluation"
        intro="Commercial quotation parameters and technical evaluation conditions applicable to buyers and distributors."
        crumbs={[{ label: 'Terms of Inquiry' }]}
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-foreground">1. Technical Data &amp; Trial Scope</h2>
          <p className="mt-2">
            Published Heat Stability ratings, dosage ranges (phr) and pipe/weight envelopes represent nominal specification windows under our Nanjing testing protocols. Buyers are advised to confirm material performance on their own extrusion or injection tooling through lab screening and pilot validation prior to mass ordering.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">2. Samples, MOQ &amp; Delivery Basis</h2>
          <p className="mt-2">
            Laboratory evaluation samples under 5 kg are supplied free of charge within 7 days of confirmation with freight borne by the recipient. Bulk commercial shipments proceed on Full Container Load (FCL) FOB or CIF basis under written quotations issued by {tenant.legalName}.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">3. Lot Documentation &amp; Support Scope</h2>
          <p className="mt-2">
            Bulk shipments undergo outgoing inspection against sample-confirmed metrics and ship with batch COAs. Support scope and inspection requirements (including optional third-party pre-shipment inspection) are confirmed per purchase order.
          </p>
        </section>
      </div>
    </>
  )
}
