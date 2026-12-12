import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { company } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Inquiry Received",
  description: "Your technical sample or formulation inquiry has been logged for review by Theolith engineering.",
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <>
      <PageHero
        eyebrow="Confirmation"
        title="Technical inquiry logged"
        intro="Thank you for contacting Theolith Functional Materials. Our polymer engineering and export coordination team will review your extruder spec and sample list."
        crumbs={[{ label: "Contact", href: "/contact" }, { label: "Submitted" }]}
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-accent bg-muted p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-accent-ink" aria-hidden />
            <div>
              <h2 className="text-lg font-bold text-foreground">What happens next</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We confirm grade suitability, target dosage (phr) and matching TDS/COA packets first, and prepare free &lt;5 kg laboratory evaluation samples for dispatch within 7 days (buyer covers freight). For urgent extruder trial coordination, contact{" "}
                <a href={`mailto:${company.email}`} className="font-mono font-semibold text-primary underline">
                  {company.email}
                </a>{" "}
                or <span className="font-mono text-foreground">{company.tel}</span>.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/products" className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
                  Continue browsing products
                </Link>
                <Link href="/" className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:border-accent">
                  Return Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
