import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { categories, groupsByCategory } from "@/lib/catalog-data"
import { t } from "@/lib/i18n"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function ProductSeriesGrid() {
  return (
    <section aria-labelledby="series-heading" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="series-heading"
          eyebrow="Products"
          title="Six product series, one formulation partner"
          intro="Select a polymer series aligned to your extrusion or injection line. Each formulation is tailored to your screw, die and performance spec."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.slug} className="h-full">
              <Reveal delay={(i % 3) * 90} className="h-full">
                <Link
                  href={`/products?category=${c.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-border bg-background p-4 transition-colors hover:border-accent"
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden rounded bg-background">
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 90vw"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-3">
                    <span className="text-lg font-bold text-foreground group-hover:text-primary">{t(c.name)}</span>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-ink" aria-hidden />
                  </span>
                  <span className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{t(c.tagline)}</span>
                  <span className="mt-4 pt-2 font-mono text-xs text-accent-ink tnum">
                    {groupsByCategory(c.slug).length} product group{groupsByCategory(c.slug).length > 1 ? "s" : ""}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
