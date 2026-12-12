import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { getBackendCategories, getBackendProducts, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { getSiteContent, siteContentMetadata, snapshotModule } from '@/lib/site-content/site-content'
import { cn } from '@/lib/utils'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/products', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('PVC Additives, Ca/Zn Stabilizers & C-PVC Product Series', 64),
    description: clampSeoText(
      'Explore 6 polymer additive & compound series across 13 product groups: C-PVC granules, C-PVC/U-PVC compounds, Ca/Zn stabilizers & TL lubricants.',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/products` } } : {}),
  }
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const [tenant, categories, products, snapshot] = await Promise.all([
    getTenantSiteData('en'),
    getBackendCategories('en'),
    getBackendProducts('en'),
    getSiteContent('en'),
  ])

  const active = category ? categories.find((c) => c.slug === category) : undefined
  const groups = active ? products.filter((g) => g.categorySlug === active.slug) : products
  const headerMod = snapshotModule(snapshot, '/products', 'header')
  const heroTitle =
    active?.name
    || (typeof headerMod?.values?.title === 'string' && headerMod.values.title.trim() ? headerMod.values.title : 'Six product series for PVC processing')
  const heroIntro =
    active?.tagline
    || (typeof headerMod?.values?.intro === 'string' && headerMod.values.intro.trim()
      ? headerMod.values.intro
      : 'Select a polymer series, then open any product group to review exact dosage, Heat Stability ratings and OD / weight ranges.')

  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'Products', url: `${base}/products` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="Products"
        title={heroTitle}
        intro={heroIntro}
        crumbs={active ? [{ label: 'Products', href: '/products' }, { label: active.name }] : [{ label: 'Products' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Product series" className="flex flex-wrap gap-2 border-b border-border pb-3">
          <Link
            href="/products"
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-semibold transition-colors',
              !active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            All ({products.length})
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              aria-current={active?.slug === c.slug ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-semibold transition-colors',
                active?.slug === c.slug ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <li key={g.slug} className="h-full">
              <Reveal delay={(i % 3) * 70} className="h-full">
                <Link
                  href={`/products/${g.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-border bg-background p-4 transition-colors hover:border-accent"
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden rounded bg-background">
                    <Image
                      src={g.image}
                      alt={g.gallery[0]?.alt || g.name}
                      fill
                      loading="lazy"
                      sizes="(min-width:1024px) 380px, 90vw"
                      data-seo-id={`product-card-${g.slug}`}
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-2">
                    <span className="text-lg font-bold text-foreground group-hover:text-primary">{g.name}</span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-accent-ink" aria-hidden />
                  </span>
                  <span className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{g.summary}</span>
                  <span className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-xs text-accent-ink tnum">
                    <span>{g.tables.reduce((n, tb) => n + tb.rows.length, 0)} specification rows</span>
                    <span>Inspect table</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
