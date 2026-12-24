import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { GradeInquiryButton } from '@/components/grade-inquiry-button'
import { PageHero } from '@/components/page-hero'
import { ProductGallery } from '@/components/product-gallery'
import { Reveal } from '@/components/reveal'
import { confidentialityNote, productGroups as staticGroups } from '@/lib/catalog-data'
import { getBackendCategories, getBackendProductBySlug, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildB2BProductSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { adapterConfig, hasAdapterConfig, isSitePreviewEnabled } from '@/lib/site-content/site-content'
import { indexableRobots } from '@/lib/site-content/seo-policy'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 60

export function generateStaticParams() {
  return staticGroups.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [group, tenant, isPreview] = await Promise.all([
    getBackendProductBySlug(slug, 'en'),
    getTenantSiteData('en'),
    isSitePreviewEnabled(),
  ])
  if (!group) return {}
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText(group.seoTitle || group.name, 64),
    description: clampSeoText(group.seoDescription || group.summary, 155),
    robots: isPreview || !formalHost ? { index: false, follow: false } : indexableRobots({ index: true, follow: true }),
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/products/${group.slug}` } } : {}),
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [group, categories, tenant] = await Promise.all([
    getBackendProductBySlug(slug, 'en'),
    getBackendCategories('en'),
    getTenantSiteData('en'),
  ])

  if (!group) {
    let redirected: string | null = null
    if (hasAdapterConfig()) {
      try {
        redirected = await loadEntryRedirect(adapterConfig(), 'product', slug)
      } catch {
        // Ignore unavailable redirect lookup and fall through to 404
      }
    }
    if (redirected) permanentRedirect(`/products/${redirected}`)
    notFound()
  }

  const category = categories.find((c) => c.slug === group.categorySlug)
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  const base = `https://${formalHost || tenant.domain || 'theolith.vercel.app'}`

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Products', url: `${base}/products` },
    ...(category ? [{ name: category.name, url: `${base}/products?category=${category.slug}` }] : []),
    { name: group.name, url: `${base}/products/${group.slug}` },
  ])

  const additionalProperty = Object.entries(group.specs).map(([name, value]) => ({
    name: name.replace(/_/g, ' '),
    value: String(value),
  }))

  const productSchema = buildB2BProductSchema({
    name: group.name,
    sku: group.sku,
    url: `${base}/products/${group.slug}`,
    image: group.gallery.map((img) => img.src),
    brandName: tenant.brandName,
    manufacturerName: tenant.legalName,
    description: group.summary,
    category: category?.name || group.categoryName,
    additionalProperty,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }} />
      <PageHero
        eyebrow={category ? category.name : group.categoryName}
        title={group.name}
        intro={group.summary}
        crumbs={[
          { label: 'Products', href: '/products' },
          ...(category ? [{ label: category.name, href: `/products?category=${category.slug}` }] : []),
          { label: group.name },
        ]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.65fr] lg:px-8">
        <div className="min-w-0">
          <ProductGallery images={group.gallery} />
          <div className="mt-6 rounded-lg border border-border bg-muted p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Verified Highlights</h2>
            <ul className="mt-3 grid gap-2.5 text-sm text-muted-foreground">
              {group.features.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {group.advantages.length > 0 && (
            <div className="mt-4 rounded-lg border border-border bg-background p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Supply &amp; Technical Advantages</h2>
              <ul className="mt-3 grid gap-2 text-xs leading-relaxed text-muted-foreground">
                {group.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="grid min-w-0 max-w-full content-start gap-10">
          <Reveal className="min-w-0 max-w-full">
            <section aria-label="Applications">
              <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Target Applications</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.applications.map((a) => (
                  <li key={a} className="rounded border border-border bg-muted px-3 py-1 text-sm font-medium text-foreground">
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          {group.tables.map((table) => {
            const gradeCol = table.columns.findIndex((c) => /^Grade$/i.test(c))
            return (
              <Reveal key={table.title} className="min-w-0 max-w-full">
                <section aria-label={table.title} className="min-w-0 max-w-full">
                  <h2 className="text-lg font-bold text-foreground">{table.title}</h2>
                  <div className="mt-3 w-full max-w-full overflow-x-auto rounded-lg border border-border bg-background">
                    <table className="w-full min-w-[36rem] text-left text-sm">
                      <thead className="border-b-2 border-primary/20 bg-background">
                        <tr>
                          {table.columns.map((c) => (
                            <th key={c} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">
                              {c}
                            </th>
                          ))}
                          {gradeCol !== -1 && (
                            <th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-semibold text-foreground">
                              Sample
                            </th>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {table.rows.map((row) => {
                          const code = (gradeCol !== -1 ? row[gradeCol] : row[0] || '').split(/,\s*/)[0].trim()
                          return (
                            <tr
                              key={row.join('|')}
                              id={code ? `grade-${encodeURIComponent(code)}` : undefined}
                              className="border-t border-border transition-colors hover:bg-muted target:bg-accent-soft/25"
                            >
                              {row.map((cell, i) => (
                                <td
                                  key={i}
                                  className={
                                    i === gradeCol
                                      ? 'whitespace-nowrap px-4 py-3 font-mono font-bold text-primary tnum'
                                      : 'px-4 py-3 text-muted-foreground'
                                  }
                                >
                                  {cell}
                                </td>
                              ))}
                              {gradeCol !== -1 && (
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                  <GradeInquiryButton code={code} />
                                </td>
                              )}
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              </Reveal>
            )
          })}
          <Reveal>
            <aside className="rounded-lg border border-border bg-muted p-5 text-sm leading-relaxed text-muted-foreground">
              <p className="font-semibold text-foreground">Technical Data Governance &amp; Sampling</p>
              <p className="mt-1">{confidentialityNote}</p>
              <Link href="/contact" className="mt-3 inline-block font-semibold text-primary hover:underline">
                Request free &lt;5 kg sample or custom formulation -&gt;
              </Link>
            </aside>
          </Reveal>
        </div>
      </div>
    </>
  )
}
