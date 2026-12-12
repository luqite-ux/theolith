"use client"

import { useState } from "react"
import Link from "next/link"
import { Minus, Plus } from "lucide-react"
import { faqGroups } from "@/lib/site-data"
import { SectionHeading } from "./section-heading"

export function FaqGrouped() {
  const [open, setOpen] = useState<string | null>("0-0")
  return (
    <section aria-labelledby="faq-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.7fr] lg:px-8">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            id="faq-heading"
            eyebrow="Engineering & procurement FAQ"
            title="Answers before your first call"
            intro="Formulation, samples, commercial terms and production control, grouped the way your engineering and purchasing teams ask."
          />
          <Link href="/contact" className="mt-6 inline-block rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            Ask an engineer
          </Link>
        </div>
        <div className="grid gap-8">
          {faqGroups.map((group, gi) => (
            <div key={group.title}>
              <h3 className="border-b-2 border-accent pb-2 text-sm font-bold uppercase tracking-wide text-primary">{group.title}</h3>
              <ul>
                {group.items.map((item, ii) => {
                  const id = `${gi}-${ii}`
                  const isOpen = open === id
                  return (
                    <li key={id} className="border-b border-border">
                      <h4>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-${id}`}
                          onClick={() => setOpen(isOpen ? null : id)}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold"
                        >
                          {item.q}
                          {isOpen ? <Minus className="size-4 shrink-0 text-accent-ink" aria-hidden /> : <Plus className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
                        </button>
                      </h4>
                      <p id={`faq-${id}`} hidden={!isOpen} className="pb-4 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
