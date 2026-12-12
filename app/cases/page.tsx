import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ApplicationBento } from "@/components/application-bento"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { pilotConsultationSteps } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Cases & Applications",
  description: "Explore how pipe, fire-main, potable water, profile, WPC/SPC board & cable manufacturers run Three-Party Pilot trials with Theolith.",
}

export default function CasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Cases & Applications"
        title="Co-developed formulations qualified on real extrusion lines"
        intro="To protect customer confidentiality, third-party buyer company names are not disclosed online. Instead, inspect our verified sector cooperation matrix and Three-Party Pilot Workshop workflow."
        crumbs={[{ label: "Cases" }]}
      />

      <ApplicationBento />

      <section aria-labelledby="pilot-heading" className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="pilot-heading"
            eyebrow="Three-Party Pilot Workflow"
            title="Uniting buyer process engineers, chemists & extruder OEMs"
            intro="Our co-located pilot extrusion workshop operates alongside an extruder equipment manufacturer so formulation, tooling and line parameters are proved together."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <ol className="grid gap-4 sm:grid-cols-2">
              {pilotConsultationSteps.map((s, i) => (
                <li key={s.step} className="h-full">
                  <Reveal delay={(i % 2) * 80} className="h-full">
                    <article className="flex h-full flex-col rounded-lg border border-border bg-background p-5 transition-colors hover:border-accent">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-2xl font-bold text-primary tnum">{s.step}</span>
                        <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] uppercase text-accent-ink">
                          {s.role}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-foreground">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-lg border border-border bg-muted">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/facility/pilot-extrusion.jpg"
                    alt="Conical twin-screw pilot pipe extrusion trial with engineer on the Nanjing campus"
                    fill
                    sizes="(min-width:1024px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-border bg-background p-5">
                  <h3 className="text-base font-bold text-foreground">Joint Extrusion Equipment Coverage</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Equipped with conical twin-screw extruders, parallel twin-screw extruders and single-screw extruders for evaluating pipe, profile, sheet and cable output prior to bulk production.
                  </p>
                  <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                    Book a pilot evaluation trial
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
