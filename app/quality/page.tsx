import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { QualityCardGrid } from "@/components/quality-section"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { qualityCards } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description: "ISO 9001, ISO 14001, RoHS/REACH heavy-metal-free testing, potable TG-D101-C compliance, batch COA release and third-party inspection readiness.",
}

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & Compliance"
        title="Independent verification & heavy-metal-free governance"
        intro="Each management system, substance screening protocol and inspection standard is separated cleanly below so procurement and QA teams can audit every item."
        crumbs={[{ label: "Quality" }]}
      />

      <section aria-labelledby="all-certs-heading" className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="all-certs-heading"
            eyebrow="Individual Program Records (8/8)"
            title="Quality systems, testing standards & release documentation"
            intro="Document copies, grade-matched TDS sheets and lot COAs are issued directly alongside technical sample dispatches or commercial contract review."
          />
          <div className="mt-12">
            <QualityCardGrid cards={qualityCards} cols={4} />
          </div>

          <Reveal delay={100}>
            <aside className="mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-muted p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-bold text-foreground">Need grade-specific COA, TDS or RoHS/REACH test coordination?</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Specify your target product grades and destination regulatory requirements to receive matching technical documentation.
                </p>
              </div>
              <Link href="/contact" className="shrink-0 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
                Request QA Documentation
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
