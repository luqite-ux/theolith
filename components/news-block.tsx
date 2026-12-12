import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ArticleRecord } from '@/lib/data-backend'
import { R2_BASE } from '@/lib/site-data'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function NewsEmptyState() {
  return (
    <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">Corporate profile</p>
      <h3 className="mt-2 text-lg font-bold text-foreground">Theolith Functional Materials (Jiangsu) Co., Ltd.</h3>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Founded on January 14, 2021 in Gaochun District, Nanjing, Theolith specializes in heavy-metal-free Ca/Zn stabilizers, C-PVC and U-PVC compounds and granules, and TL-series lubricants. Verified technical bulletins and product notices are published here as they are released.
      </p>
      <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
        Send a technical inquiry
      </Link>
    </div>
  )
}

export function ArticleCardGrid({ articles }: { articles: ArticleRecord[] }) {
  const fallbackCover = `${R2_BASE}/facility/laboratory-04.webp`
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, i) => {
        const imgSrc = article.featuredImage || fallbackCover
        const dateStr = article.publishedAt || article.createdAt
        const formatted = dateStr ? new Date(dateStr).toISOString().slice(0, 10) : null
        return (
          <li key={article.id} className="h-full">
            <Reveal delay={(i % 3) * 70} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-accent">
                <Link href={`/news/${article.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-muted">
                  <Image
                    src={imgSrc}
                    alt={article.title}
                    fill
                    loading="lazy"
                    sizes="(min-width:1024px) 380px, 90vw"
                    data-seo-id={`article-${article.slug}`}
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  {formatted && <p className="font-mono text-xs text-muted-foreground tnum">{formatted}</p>}
                  <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-foreground">
                    <Link href={`/news/${article.slug}`} className="hover:text-primary">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt || 'Technical formulation release and manufacturing update from Theolith Functional Materials.'}
                  </p>
                  <div className="mt-auto border-t border-border pt-4">
                    <Link
                      href={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Read bulletin <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}

export function NewsBlock({ articles = [] }: { articles?: ArticleRecord[] }) {
  return (
    <section aria-labelledby="news-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="news-heading" eyebrow="News" title="Technical bulletins & updates" />
            <Link href="/news" className="text-sm font-semibold text-primary hover:underline">
              Go to News
            </Link>
          </div>
          <div className="mt-8">
            {articles.length > 0 ? <ArticleCardGrid articles={articles.slice(0, 3)} /> : <NewsEmptyState />}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
