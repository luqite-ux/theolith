import type { Metadata } from 'next'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { PageHero } from '@/components/page-hero'
import { getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { company } from '@/lib/site-data'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/contact', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Technical Consultation & <5 kg Sample Request | Theolith', 64),
    description: clampSeoText(
      'Submit your extruder parameters and grade requirements for a free <5 kg evaluation sample within 7 days (buyer covers freight).',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/contact` } } : {}),
  }
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ grade?: string; product?: string }> }) {
  const [{ grade = '', product = '' }, tenant] = await Promise.all([
    searchParams,
    getTenantSiteData('en'),
  ])
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Contact', url: `${base}/contact` },
  ])

  const telHref = `tel:+86${tenant.contactPhone.replace(/\D/g, '').replace(/^0/, '')}`

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Contact"
        title="Technical consultation and sample request"
        intro="Share your extruder type, pipe OD or mould weights, and polymer target. Free evaluation samples under 5 kg ship within 7 days (buyer covers freight)."
        crumbs={[{ label: 'Contact' }]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <ContactForm initialGrades={grade} initialProduct={product} />
        <aside className="grid content-start gap-5">
          <div className="rounded-lg border border-border bg-muted p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Direct Engineering Desk</h2>
            <ul className="mt-5 grid gap-5 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <div>
                  <p className="font-semibold">Telephone</p>
                  <a href={telHref} className="font-mono tnum hover:text-primary">{tenant.contactPhone}</a>
                  <p className="mt-3 font-semibold">Service hotline</p>
                  <a href={company.hotlineHref} className="font-mono tnum hover:text-primary">{company.hotline}</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href={`mailto:${tenant.contactEmail}`} className="font-mono hover:text-primary">{tenant.contactEmail}</a>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <address className="not-italic leading-relaxed">
                  <p className="font-semibold">Manufacturing Campus</p>
                  {tenant.address}
                </address>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <div>
                  <p className="font-semibold">Sample &amp; Bulk Lead Times</p>
                  <p className="text-muted-foreground">Free &lt;5 kg samples dispatch within 7 days; standard FCL orders within 14–15 days.</p>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
