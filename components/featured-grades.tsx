"use client"

import Link from "next/link"
import { Check, Plus } from "lucide-react"
import { flagshipGrades } from "@/lib/catalog-data"
import { cn } from "@/lib/utils"
import { useInquiry } from "./inquiry-provider"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function FeaturedGrades() {
  const { has, toggle, items, openTray } = useInquiry()
  return (
    <section aria-labelledby="featured-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured grades"
            title="Flagship formulations, ready for a sample request"
            intro="Add verified grades to a technical sample inquiry tray. Evaluation samples under 5 kg dispatch within 7 days."
          />
          {items.length > 0 && (
            <button
              type="button"
              onClick={openTray}
              className="self-start rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground md:self-auto"
            >
              Review inquiry ({items.length})
            </button>
          )}
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {flagshipGrades.map((g, i) => {
            const selected = has(g.grade)
            return (
              <li key={g.grade} className="h-full">
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <article className={cn("flex h-full flex-col rounded-lg border bg-background p-5 transition-colors", selected ? "border-accent" : "border-border")}>
                    <p className="font-mono text-xl font-bold tnum text-primary">{g.grade}</p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{g.line}</p>
                    <dl className="mt-4 flex flex-wrap gap-2">
                      {g.badges.map((b) => (
                        <div key={b.label} className="rounded border border-border bg-muted px-2.5 py-1 text-xs">
                          <dt className="inline text-muted-foreground">{b.label}: </dt>
                          <dd className="inline font-mono font-medium text-foreground tnum">{b.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <Link href={`/products/${g.groupSlug}#grade-${encodeURIComponent(g.grade)}`} className="text-sm font-semibold text-primary hover:underline">
                        View spec table
                      </Link>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggle(g.grade)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                          selected ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground hover:opacity-90",
                        )}
                      >
                        {selected ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                        {selected ? "Added" : "Add to Inquiry"}
                      </button>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
