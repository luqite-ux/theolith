import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { CategoryRecord } from '@/lib/data-backend'
import { imageLoadingProps } from '@/lib/site-content/seo-policy'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

interface ProductSeriesGridProps {
  categories: CategoryRecord[]
  groupCounts: Record<string, number>
  seriesValues?: Record<string, unknown>
  seriesStyles?: Record<string, unknown>
}

export function ProductSeriesGrid({ categories, groupCounts, seriesValues, seriesStyles }: ProductSeriesGridProps) {
  const eyebrow = typeof seriesValues?.eyebrow === 'string' && seriesValues.eyebrow.trim() ? seriesValues.eyebrow : 'Products'
  const title =
    typeof seriesValues?.heading === 'string' && seriesValues.heading.trim()
      ? seriesValues.heading
      : 'Five product series, one formulation partner'
  const intro =
    typeof seriesValues?.intro === 'string' && seriesValues.intro.trim()
      ? seriesValues.intro
      : 'Select a polymer series aligned to your extrusion or injection line. Each formulation is tailored to your screw, die and performance spec.'

  const headingTypo = siteTypographyStyle(seriesStyles, 'heading')
  const bodyTypo = siteTypographyStyle(seriesStyles, 'intro')
  const imgProps = imageLoadingProps({ critical: false, aboveFold: false })

  return (
    <section aria-labelledby="series-heading" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="series-heading"
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          titleClassName="hq-typography"
          introClassName="hq-typography"
          titleStyle={headingTypo}
          introStyle={bodyTypo}
        />
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {categories.map((c, i) => {
            const count = groupCounts[c.slug] ?? 1
            return (
              <li key={c.slug} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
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
                        loading={imgProps.loading}
                        sizes="(min-width:1024px) 380px, (min-width:640px) 45vw, 90vw"
                        data-seo-id={`series-${c.slug}`}
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-3">
                      <span className="text-lg font-bold text-foreground group-hover:text-primary">{c.name}</span>
                      <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-ink" aria-hidden />
                    </span>
                    <span className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{c.tagline}</span>
                    <span className="mt-4 pt-2 font-mono text-xs text-accent-ink tnum">
                      {count} product group{count > 1 ? 's' : ''}
                    </span>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
