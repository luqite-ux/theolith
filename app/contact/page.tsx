import type { Metadata } from "next"
import { Mail, MapPin, Phone, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { company } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a technical consultation, extruder trial or free <5 kg evaluation sample from Theolith in Nanjing.",
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ grade?: string; product?: string }> }) {
  const { grade = "", product = "" } = await searchParams
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Technical consultation and sample request"
        intro="Share your extruder type, pipe OD or mould weights, and polymer target. Free evaluation samples under 5 kg ship within 7 days (buyer covers freight)."
        crumbs={[{ label: "Contact" }]}
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <ContactForm initialGrades={grade} initialProduct={product} />
        <aside className="grid content-start gap-5">
          <div className="rounded-lg border border-border bg-muted p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide text-primary">Direct Engineering Desk</h2>
            <ul className="mt-5 grid gap-5 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <div>
                  <p className="font-semibold">Telephone</p>
                  <a href={company.telHref} className="font-mono tnum hover:text-primary">{company.tel}</a>
                  <p className="mt-3 font-semibold">Service hotline</p>
                  <a href={company.hotlineHref} className="font-mono tnum hover:text-primary">{company.hotline}</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href={`mailto:${company.email}`} className="font-mono hover:text-primary">{company.email}</a>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <address className="not-italic leading-relaxed">
                  <p className="font-semibold">Manufacturing Campus</p>
                  {company.addressEn}
                </address>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                <div>
                  <p className="font-semibold">Sample & Bulk Lead Times</p>
                  <p className="text-muted-foreground">Free &lt;5 kg samples dispatch within 7 days; standard FCL orders within 14–15 days.</p>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
