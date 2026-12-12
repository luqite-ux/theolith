import type { MetadataRoute } from 'next'
import { getBackendProducts, getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'
import { resolveCanonicalFormalHost } from '@/lib/seo-host-guard'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tenant, products, articles] = await Promise.all([
    getTenantSiteData('en'),
    getBackendProducts('en'),
    getPublishedArticles('en'),
  ])

  const canonicalHost = resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'
  const base = canonicalHost.startsWith('http') ? canonicalHost.replace(/\/+$/, '') : `https://${canonicalHost}`
  const lastModified = new Date()

  const staticRoutes = ['', '/products', '/cases', '/manufacturing', '/quality', '/about', '/news', '/contact', '/privacy', '/terms']
  const locales = tenant.supportedLanguages.length ? tenant.supportedLanguages : ['en']
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    const prefix = locale === 'en' ? '' : `/${locale}`
    for (const route of staticRoutes) {
      entries.push({
        url: `${base}${prefix}${route || (prefix ? '' : '/')}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: route === '' ? 1.0 : 0.8,
      })
    }
    for (const product of products) {
      entries.push({
        url: `${base}${prefix}/products/${product.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }
    for (const article of articles) {
      entries.push({
        url: `${base}${prefix}/news/${article.slug}`,
        lastModified: article.publishedAt ? new Date(article.publishedAt) : lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
  }

  return entries
}
