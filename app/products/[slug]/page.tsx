import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { GradeInquiryButton } from "@/components/grade-inquiry-button"
import { PageHero } from "@/components/page-hero"
import { ProductGallery } from "@/components/product-gallery"
import { Reveal } from "@/components/reveal"
import { confidentialityNote, getCategory, getGroup, productGroups } from "@/lib/catalog-data"
import { t } from "@/lib/i18n"

export function generateStaticParams() {
  return productGroups.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const group = getGroup(slug)
  if (!group) return {}
  return { title: t(group.name), description: t(group.summary).slice(0, 155) }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const group = getGroup(slug)
  if (!group) notFound()
  const category = getCategory(group.category)

  return (
    <>
      <PageHero
        eyebrow={category ? t(category.name) : undefined}
        title={t(group.name)}
        intro={t(group.summary)}
        crumbs={[
          { label: "Products", href: "/products" },
          ...(category ? [{ label: t(category.name), href: `/products?category=${category.slug}` }] : []),
          { label: t(group.name) },
        ]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.65fr] lg:px-8">
        <div className="min-w-0">
          <ProductGallery images={group.images} />
          <div className="mt-6 rounded-lg border border-border bg-muted p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Verified Highlights</h2>
            <ul className="mt-3 grid gap-2.5 text-sm text-muted-foreground">
              {group.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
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
                      <thead className="border-b-2 border-primary/20 bg-neutral-50">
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
                          const code = gradeCol !== -1 ? row[gradeCol].split(/,\s*/)[0].trim() : ""
                          return (
                            <tr
                              key={row.join("|")}
                              id={code ? `grade-${encodeURIComponent(code)}` : undefined}
                              className="border-t border-border transition-colors hover:bg-neutral-50/70 target:bg-accent-soft/25"
                            >
                              {row.map((cell, i) => (
                                <td
                                  key={i}
                                  className={
                                    i === gradeCol
                                      ? "whitespace-nowrap px-4 py-3 font-mono font-semibold text-primary tnum"
                                      : "px-4 py-3 text-muted-foreground"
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
            <aside className="rounded-lg border border-border bg-muted p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Custom Formulation & COA Protocol</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{confidentialityNote}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/contact?product=${group.slug}`}
                  className="inline-flex rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Request &lt;5 kg Sample or TDS
                </Link>
                <Link
                  href="/cases"
                  className="inline-flex rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:border-accent"
                >
                  View Three-Party Pilot Process
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </>
  )
}
