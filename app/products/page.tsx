import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { categories, getCategory, productGroups } from "@/lib/catalog-data"
import { t } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Products",
  description: "Six series covering C-PVC and U-PVC granules & compounds, heavy-metal-free Ca/Zn stabilizers, and TL-series lubricants.",
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams
  const active = category ? getCategory(category) : undefined
  const groups = active ? productGroups.filter((g) => g.category === active.slug) : productGroups

  return (
    <>
      <PageHero
        eyebrow="Products"
        title={active ? t(active.name) : "Six product series for PVC processing"}
        intro={active ? t(active.tagline) : "Select a polymer series, then open any product group to review exact dosage, Heat Stability ratings and OD / weight ranges."}
        crumbs={active ? [{ label: "Products", href: "/products" }, { label: t(active.name) }] : [{ label: "Products" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Product series" className="flex flex-wrap gap-2 border-b border-border pb-3">
          <Link
            href="/products"
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-semibold transition-colors",
              !active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            All ({productGroups.length})
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              aria-current={active?.slug === c.slug ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-semibold transition-colors",
                active?.slug === c.slug ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {t(c.name)}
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
                      src={g.images[0].src}
                      alt={g.images[0].alt}
                      fill
                      sizes="(min-width:1024px) 380px, 90vw"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-2">
                    <span className="text-lg font-bold text-foreground group-hover:text-primary">{t(g.name)}</span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-accent-ink" aria-hidden />
                  </span>
                  <span className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{t(g.summary)}</span>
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
