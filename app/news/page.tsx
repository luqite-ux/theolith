import type { Metadata } from "next"
import Link from "next/link"
import { NewsEmptyState } from "@/components/news-block"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "News",
  description: "Official bulletins, technical notes and corporate updates from Theolith Functional Materials in Nanjing.",
}

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News"
        title="News & Technical Bulletins"
        intro="Official updates, exhibition notices and published polymer processing releases from Theolith Functional Materials."
        crumbs={[{ label: "News" }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <NewsEmptyState />
        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link href="/products" className="rounded-md border border-border px-4 py-2 font-semibold text-foreground hover:border-accent">
            Browse Product Series
          </Link>
          <Link href="/about" className="rounded-md border border-border px-4 py-2 font-semibold text-foreground hover:border-accent">
            Corporate Profile
          </Link>
        </div>
      </div>
    </>
  )
}
