"use client"

import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { applicationTiles } from "@/lib/site-data"
import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function ApplicationBento() {
  const [openId, setOpenId] = useState<string | null>("pressure-pipe")

  return (
    <section aria-labelledby="apps-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="apps-heading"
          eyebrow="Applications & pilot cooperation"
          title="Built with the manufacturers who run the extruders"
          intro="Pressure pipe, fire-main, potable water, building profile, WPC/SPC board and cable compounders co-develop custom formulations directly on our pilot workshop. Select a sector to inspect cooperation flow."
        />
        <ul className="mt-12 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-4">
          {applicationTiles.map((tile, i) => {
            const open = openId === tile.id
            return (
              <li
                key={tile.id}
                className={cn(
                  "rounded-lg border bg-background transition-colors",
                  open ? "border-accent shadow-sm" : "border-border hover:border-primary/40",
                  tile.span,
                  open && !tile.span && "md:col-span-2",
                )}
              >
                <Reveal delay={(i % 3) * 60}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`app-${tile.id}`}
                      onClick={() => setOpenId(open ? null : tile.id)}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left"
                    >
                      <span>
                        <span className="block font-mono text-[11px] uppercase tracking-widest text-accent-ink">{tile.sector}</span>
                        <span className="mt-1 block text-lg font-bold text-foreground">{tile.title}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{tile.summary}</span>
                      </span>
                      <ChevronDown
                        className={cn("mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180 text-accent-ink")}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`app-${tile.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-5 pb-5 pt-4">
                          <p className="text-sm leading-relaxed text-muted-foreground">{tile.detail}</p>
                          <p className="mt-3 rounded border border-border bg-muted px-3 py-2 font-mono text-xs text-foreground">
                            {tile.workflowNote}
                          </p>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {tile.grades.map((g) => (
                              <li key={g} className="rounded border border-border bg-muted px-2.5 py-1 font-mono text-xs font-medium tnum">
                                {g}
                              </li>
                            ))}
                          </ul>
                          <Link href={tile.href} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                            See related grades & specs
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
