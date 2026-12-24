"use client"

import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { applicationTiles as staticApplicationTiles, type ApplicationTile } from "@/lib/site-data"
import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export interface DynamicApplicationSource {
  name: string
  productSlug: string
  productName: string
  categorySlug: string
  grades: string[]
}

export function ApplicationBento({ dynamicApplications }: { dynamicApplications?: DynamicApplicationSource[] } = {}) {
  const tiles: ApplicationTile[] = (() => {
    const merged = [...staticApplicationTiles]
    if (!dynamicApplications || dynamicApplications.length === 0) return merged

    const existingKeys = new Set(
      merged.map((m) => m.title.toLowerCase()),
    )
    const knownMatchTokens = [
      'pressure pipe',
      'fire',
      'potable',
      'water',
      'window profile',
      'edge banding',
      'board',
      'sheet',
      'transparent',
      'rigid',
      'fitting',
      'wire',
      'cable',
    ]

    for (const item of dynamicApplications) {
      const lower = item.name.trim().toLowerCase()
      if (!lower || existingKeys.has(lower)) continue
      const matchesExisting = knownMatchTokens.some((tok) => lower.includes(tok))
      if (matchesExisting) continue

      existingKeys.add(lower)
      merged.push({
        id: `dyn-${lower.replace(/[^a-z0-9]+/g, '-')}`,
        title: item.name,
        sector: 'Custom Application',
        summary: `Tailored CPVC/UPVC compound and PVC stabilizer formulations for ${item.name}.`,
        detail: `Configured directly from our product catalog (${item.productName}). Share your screw geometry, processing window and target performance metrics for sample testing and pilot verification.`,
        workflowNote: 'Catalog-linked application — contact engineering for custom formulation',
        grades: item.grades.length > 0 ? item.grades.slice(0, 6) : [item.productName],
        href: `/products/${item.productSlug}`,
        span: '',
      })
    }
    return merged
  })()

  const [activeId, setActiveId] = useState<string>(tiles[0]?.id ?? "pressure-pipe")
  const activeTile = tiles.find((t) => t.id === activeId) ?? tiles[0]

  return (
    <section aria-labelledby="apps-heading" className="border-t border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="apps-heading"
          eyebrow="Applications & pilot cooperation"
          title="Built with the manufacturers who run the extruders"
          intro="Pressure pipe, fire-main, potable water, building profile, WPC/SPC board and rigid fitting processors co-develop custom CPVC/UPVC compound and PVC stabilizer formulations directly on our pilot workshop. Select a sector to inspect cooperation flow."
        />

        <ul className="mt-10 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3" role="tablist" aria-label="Application sectors">
          {tiles.map((tile, i) => {
            const active = activeTile?.id === tile.id
            return (
              <li key={tile.id} className="h-full" role="presentation">
                <Reveal delay={(i % 3) * 50} className="h-full">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`app-panel-${tile.id}`}
                    onClick={() => setActiveId(tile.id)}
                    className={cn(
                      "flex h-full w-full flex-col justify-between rounded-lg border p-5 text-left transition-colors",
                      active
                        ? "border-accent bg-background shadow-sm ring-1 ring-accent/30"
                        : "border-border bg-background hover:border-primary/40",
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="block font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                          {tile.sector}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
                            active
                              ? "bg-accent/15 text-accent-ink"
                              : "border border-border text-muted-foreground",
                          )}
                        >
                          {active ? "Selected" : "Inspect"}
                        </span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-foreground">{tile.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{tile.summary}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
                      {tile.grades.slice(0, 3).map((g) => (
                        <span
                          key={g}
                          className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground tnum"
                        >
                          {g}
                        </span>
                      ))}
                      {tile.grades.length > 3 && (
                        <span className="px-1 py-0.5 font-mono text-[11px] text-muted-foreground">
                          +{tile.grades.length - 3} more
                        </span>
                      )}
                    </div>
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ul>

        {activeTile && (
          <div className="mt-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTile.id}
                id={`app-panel-${activeTile.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-lg border border-accent/60 bg-background p-6 shadow-sm"
              >
                <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-accent-ink">
                      {activeTile.sector} — Cooperation Flow
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-foreground">{activeTile.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{activeTile.detail}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-4 rounded-md border border-border bg-muted p-4">
                    <div>
                      <p className="font-mono text-xs font-medium text-foreground">{activeTile.workflowNote}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {activeTile.grades.map((g) => (
                          <li
                            key={g}
                            className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs font-medium text-foreground tnum"
                          >
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <Link
                        href={activeTile.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        See related grades &amp; specs
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  )
}
