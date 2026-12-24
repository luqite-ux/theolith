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

  const dynamicGrades = products.flatMap((group) =>
    group.tables.flatMap((table) => {
      const colIdx = table.columns.findIndex((c) => /^Grade$/i.test(c))
      if (colIdx !== -1) {
        return table.rows.flatMap((row) =>
          row[colIdx]
            .split(/,\s*/)
            .map((code) => code.trim())
            .filter(Boolean)
            .map((grade) => ({
              grade,
              groupSlug: group.slug,
              groupName: group.name,
              category: group.categorySlug,
              applications: group.applications,
            })),
        )
      }
      // Fallback for option-based tables (e.g. U-PVC Transparent & Rigid Products)
      return table.rows
        .map((row) => row[0]?.trim())
        .filter(Boolean)
        .map((grade) => ({
          grade,
          groupSlug: group.slug,
          groupName: group.name,
          category: group.categorySlug,
          applications: group.applications,
        }))
    }),
  )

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

  const heroMod = snapshotModule(snapshot, '/', 'hero')
  const seriesMod = snapshotModule(snapshot, '/', 'series')

  const faqSchema = buildFaqPageSchema(
    faqGroups.flatMap((g) => g.items.map((item) => ({ question: item.q, answer: item.a }))),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <HeroCarousel bannerUrls={tenant.bannerUrls} heroValues={heroMod?.values} heroStyles={heroMod?.styles} />
      <GradeFinder
        categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
        grades={dynamicGrades}
        applications={dynamicAppNames}
      />
      <ProductSeriesGrid
        categories={categories}
        groupCounts={groupCounts}
        seriesValues={seriesMod?.values}
        seriesStyles={seriesMod?.styles}
      />
      <FeaturedGrades />
      <KpiCounters />
      <ApplicationBento dynamicApplications={dynamicApplicationSources} />
      <FacilityWalkthrough />
      <QualitySection cards={homeQualityCards} />
      <FaqGrouped />
      <NewsBlock articles={articles} />
    </>
  )
}
