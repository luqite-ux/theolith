import type { Metadata } from "next"
import Image from "next/image"
import { FacilityWalkthrough } from "@/components/facility-walkthrough"
import { KpiCounters } from "@/components/kpi-counters"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "Manufacturing",
  description: "Tour our 30,000 m² Nanjing facility: 5 automated gravimetric compounding lines, 7 mixing granulation lines & P1/P2 PLC control.",
}

const facilityCapabilities = [
  {
    code: "MIX-05",
    title: "5 Automated Gravimetric Compounding Lines",
    detail: "Continuous automated weighing, pneumatic conveying and sealed high-intensity dry-blend compounding tied directly to PLC recipe controls.",
    image: "/images/facility/plc-control.jpg",
    alt: "Operator adjusting P1 and P2 PLC weighing and dosing control cabinets",
  },
  {
    code: "GRAN-07",
    title: "7 Automated Mixing & Granulation Lines",
    detail: "Dedicated hot-face and strand pelletizing lines producing uniform low-dust C-PVC and U-PVC granules across deep grey, white, orange and transparent shades.",
    image: "/images/facility/campus.jpg",
    alt: "Theolith Nanjing manufacturing plant exterior at 9th Yelin Road",
  },
  {
    code: "R&D-1000",
    title: "1,000 m² R&D & Analytical Testing Center",
    detail: "Torque rheometry, static thermal stability ovens, Vicat softening temperature apparatus and dispersion checks governing raw material and batch release.",
    image: "/images/facility/rd-lab.jpg",
    alt: "Technician operating laboratory analytical compounding equipment",
  },
  {
    code: "PILOT-3P",
    title: "Co-Located Pilot Conversion Workshop",
    detail: "Shared pilot test bay featuring conical twin-screw, parallel twin-screw and single-screw extruders established jointly with an extruder manufacturer.",
    image: "/images/facility/pilot-extrusion.jpg",
    alt: "Pipe emerging from joint conical twin-screw pilot extrusion workshop",
  },
]

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="30,000 m² automated Nanjing plant with P1/P2 PLC batch traceability"
        intro="Built in 2021 in Gaochun District, Nanjing, combining clean production transformation with ten-thousand-ton scale compounding and granulation capacity."
        crumbs={[{ label: "Manufacturing" }]}
      />

      <KpiCounters />

      <section aria-labelledby="lines-heading" className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="lines-heading"
            eyebrow="Production & testing infrastructure"
            title="Four integrated engineering platforms"
            intro="Every bulk lot progresses smoothly from analytical R&D screening through PLC gravimetric compounding, pilot verification and branded export dispatch."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {facilityCapabilities.map((item, i) => (
              <li key={item.code} className="h-full">
                <Reveal delay={(i % 2) * 80} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background">
                    <div className="relative aspect-[16/10] bg-muted">
                      <Image src={item.image} alt={item.alt} fill sizes="(min-width:768px) 580px, 100vw" className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">{item.code}</p>
                      <h3 className="mt-2 text-xl font-bold text-foreground">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FacilityWalkthrough />
    </>
  )
}
