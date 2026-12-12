import Link from "next/link"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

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

export function NewsBlock() {
  return (
    <section aria-labelledby="news-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="news-heading" eyebrow="News" title="Company updates" />
            <Link href="/news" className="text-sm font-semibold text-primary hover:underline">
              Go to News
            </Link>
          </div>
          <div className="mt-8">
            <NewsEmptyState />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
