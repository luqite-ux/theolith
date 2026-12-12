import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { company } from '@/lib/site-data'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantSiteData('en')
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Privacy Policy & Confidentiality | Theolith Materials', 64),
    description: clampSeoText(
      'How Theolith Functional Materials (Jiangsu) Co., Ltd. collects, stores and safeguards commercial inquiry data and formulation specs.',
      155,
    ),
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/privacy` } } : {}),
  }
}

export default async function PrivacyPage() {
  const tenant = await getTenantSiteData('en')
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Privacy Policy', url: `${base}/privacy` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Governance"
        title="Privacy Policy"
        intro={`Data handling practices for commercial inquiries submitted to ${tenant.legalName}.`}
        crumbs={[{ label: 'Privacy Policy' }]}
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-foreground">1. Information Collected</h2>
          <p className="mt-2">
            When you request a sample, Technical Data Sheet (TDS), Certificate of Analysis (COA) or pilot consultation, we record the contact details, organization name, target polymer grades and processing requirements submitted via our inquiry forms.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">2. Purpose &amp; Technical Confidentiality</h2>
          <p className="mt-2">
            Submitted formulation parameters, screw geometry notes and sample requests are used strictly by Theolith sales and R&amp;D engineers to prepare technical recommendations, lab evaluations under 5 kg and formal FCL quotations. Buyer formulation specifications are treated as commercially confidential.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">3. Contact for Privacy Requests</h2>
          <p className="mt-2">
            To update or delete submitted commercial inquiry records, write to <span className="font-mono text-foreground">{tenant.contactEmail}</span> or call <span className="font-mono text-foreground">{company.tel}</span>.
          </p>
        </section>
      </div>
    </>
  )
}
