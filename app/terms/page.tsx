import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { company } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Terms of Inquiry",
  description: "General technical sample evaluation, FCL quotation and inspection terms of Theolith Functional Materials (Jiangsu) Co., Ltd.",
}

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Terms of Inquiry & Sample Evaluation"
        intro="Commercial quotation parameters and technical evaluation conditions applicable to buyers and distributors."
        crumbs={[{ label: "Terms of Inquiry" }]}
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-foreground">1. Technical Data & Trial Scope</h2>
          <p className="mt-2">
            Published Heat Stability ratings, dosage ranges (phr) and pipe/weight envelopes represent nominal specification windows under our Nanjing testing protocols. Buyers are advised to confirm material performance on their own extrusion or injection tooling through lab screening and pilot validation prior to mass ordering.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">2. Samples, MOQ & Delivery Basis</h2>
          <p className="mt-2">
            Laboratory evaluation samples under 5 kg are supplied free of charge within 7 days of confirmation with freight borne by the recipient. Bulk commercial shipments proceed on Full Container Load (FCL) FOB or CIF basis under written quotations issued by {company.legalName}.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">3. Lot Documentation & Support Scope</h2>
          <p className="mt-2">
            Bulk shipments undergo outgoing inspection against sample-confirmed metrics and ship with batch COAs. Support scope and inspection requirements (including optional third-party pre-shipment inspection) are confirmed per purchase order.
          </p>
        </section>
      </div>
    </>
  )
}
