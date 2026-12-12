import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleCardGrid, NewsEmptyState } from '@/components/news-block'
import { PageHero } from '@/components/page-hero'
import { getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/news', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText('Technical Bulletins & Company News | Theolith Nanjing', 64),
    description: clampSeoText(
      'Official polymer technical bulletins, application notes and corporate updates from Theolith Functional Materials (Jiangsu) Co., Ltd.',
      155,
    ),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/news` } } : {}),
  }
}

export default async function NewsPage() {
  const [tenant, articles] = await Promise.all([
    getTenantSiteData('en'),
    getPublishedArticles('en'),
  ])
  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'News', url: `${base}/news` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <PageHero
        eyebrow="News"
        title="News & Technical Bulletins"
        intro="Official updates, exhibition notices and published polymer processing releases from Theolith Functional Materials."
        crumbs={[{ label: 'News' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {articles.length > 0 ? <ArticleCardGrid articles={articles} /> : <NewsEmptyState />}
        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link href="/products" className="rounded-md border border-border px-4 py-2 font-semibold text-foreground hover:border-accent">
            Browse Product Series
          </Link>
          <Link href="/about" className="rounded-md border border-border px-4 py-2 font-semibold text-foreground hover:border-accent">
            Corporate Profile
          </Link>
        </div>
      </div>
    </>
  )
}
