import type { Metadata } from 'next'
import { ApplicationBento } from '@/components/application-bento'
import { FacilityWalkthrough } from '@/components/facility-walkthrough'
import { FaqGrouped } from '@/components/faq-grouped'
import { FeaturedGrades } from '@/components/featured-grades'
import { GradeFinder } from '@/components/grade-finder'
import { HeroCarousel } from '@/components/hero-carousel'
import { KpiCounters } from '@/components/kpi-counters'
import { NewsBlock } from '@/components/news-block'
import { ProductSeriesGrid } from '@/components/product-series-grid'
import { QualitySection } from '@/components/quality-section'
import { getBackendCategories, getBackendProducts, getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildFaqPageSchema, serializeJsonLd } from '@/lib/seo-schema'
import { faqGroups, homeQualityCards } from '@/lib/site-data'
import { getSiteContent, siteContentMetadata, snapshotModule } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, cmsMeta] = await Promise.all([
    getTenantSiteData('en'),
    siteContentMetadata('/', 'en'),
  ])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: { absolute: clampSeoText(tenant.seoTitle || tenant.siteTitle, 64) },
    description: clampSeoText(tenant.seoDescription || tenant.siteDescription, 155),
    ...cmsMeta,
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/` } } : {}),
  }
}

export default async function HomePage() {
  const [tenant, categories, products, articles, snapshot] = await Promise.all([
    getTenantSiteData('en'),
    getBackendCategories('en'),
    getBackendProducts('en'),
    getPublishedArticles('en'),
    getSiteContent('en'),
  ])

  const groupCounts = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.categorySlug] = (acc[p.categorySlug] || 0) + 1
    return acc
  }, {})

  const heroMod = snapshotModule(snapshot, '/', 'hero')
  const seriesMod = snapshotModule(snapshot, '/', 'series')

  const faqSchema = buildFaqPageSchema(
    faqGroups.flatMap((g) => g.items.map((item) => ({ question: item.q, answer: item.a }))),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <HeroCarousel bannerUrls={tenant.bannerUrls} heroValues={heroMod?.values} heroStyles={heroMod?.styles} />
      <GradeFinder />
      <ProductSeriesGrid
        categories={categories}
        groupCounts={groupCounts}
        seriesValues={seriesMod?.values}
        seriesStyles={seriesMod?.styles}
      />
      <FeaturedGrades />
      <KpiCounters />
      <ApplicationBento />
      <FacilityWalkthrough />
      <QualitySection cards={homeQualityCards} />
      <FaqGrouped />
      <NewsBlock articles={articles} />
    </>
  )
}
