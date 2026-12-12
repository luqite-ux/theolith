import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { getArticleBySlug, getPublishedArticles, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildArticleSchema, buildBreadcrumbSchema, serializeJsonLd } from '@/lib/seo-schema'
import { adapterConfig, hasAdapterConfig, isSitePreviewEnabled } from '@/lib/site-content/site-content'
import { indexableRobots } from '@/lib/site-content/seo-policy'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 60

export async function generateStaticParams() {
  const articles = await getPublishedArticles('en')
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [article, tenant, isPreview] = await Promise.all([
    getArticleBySlug(slug, 'en'),
    getTenantSiteData('en'),
    isSitePreviewEnabled(),
  ])
  if (!article) return {}
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  return {
    title: clampSeoText(article.seoTitle || article.title, 64),
    description: clampSeoText(article.seoDescription || article.excerpt || article.title, 155),
    robots: isPreview || !formalHost ? { index: false, follow: false } : indexableRobots({ index: true, follow: true }),
    ...(formalHost ? { alternates: { canonical: `https://${formalHost}/news/${article.slug}` } } : {}),
  }
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [article, tenant] = await Promise.all([
    getArticleBySlug(slug, 'en'),
    getTenantSiteData('en'),
  ])

  if (!article) {
    let redirected: string | null = null
    if (hasAdapterConfig()) {
      try {
        redirected = await loadEntryRedirect(adapterConfig(), 'article', slug)
      } catch {
        // Ignore unavailable redirect lookup
      }
    }
    if (redirected) permanentRedirect(`/news/${redirected}`)
    notFound()
  }

  const base = `https://${resolveCanonicalFormalHost(tenant.domain) || tenant.domain || 'theolith.vercel.app'}`
  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: `${base}/` },
    { name: 'News', url: `${base}/news` },
    { name: article.title, url: `${base}/news/${article.slug}` },
  ])
  const articleSchema = buildArticleSchema({
    headline: article.title,
    description: article.excerpt || article.title,
    url: `${base}/news/${article.slug}`,
    image: article.featuredImage || undefined,
    datePublished: article.publishedAt || article.createdAt,
    dateModified: article.publishedAt || article.createdAt,
    authorName: tenant.legalName,
    publisherName: tenant.legalName,
    publisherLogo: tenant.logoUrl,
  })

  const paragraphs = article.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      <PageHero
        eyebrow="Technical Bulletin"
        title={article.title}
        intro={article.excerpt || undefined}
        crumbs={[
          { label: 'News', href: '/news' },
          { label: article.title },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {article.featuredImage && (
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src={article.featuredImage}
              alt={article.title}
              fill
              priority
              sizes="(min-width:1024px) 768px, 100vw"
              data-seo-id={`article-detail-${article.slug}`}
              className="object-cover"
            />
          </div>
        )}
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
          {paragraphs.length > 0 ? (
            paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
          ) : (
            <p>{article.content}</p>
          )}
        </div>
        <div className="mt-10 border-t border-border pt-6">
          <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            <ArrowLeft className="size-4" aria-hidden />
            Back to News &amp; Bulletins
          </Link>
        </div>
      </article>
    </>
  )
}
