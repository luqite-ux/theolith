import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { company } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Theolith Functional Materials (Jiangsu) Co., Ltd. collects and protects commercial inquiry details.",
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Privacy Policy"
        intro={`Data handling practices for commercial inquiries submitted to ${company.legalName}.`}
        crumbs={[{ label: "Privacy Policy" }]}
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-foreground">1. Information Collected</h2>
          <p className="mt-2">
            When you request a sample, Technical Data Sheet (TDS), Certificate of Analysis (COA) or pilot consultation, we record the contact details, organization name, target polymer grades and processing requirements submitted via our inquiry forms.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">2. Purpose & Technical Confidentiality</h2>
          <p className="mt-2">
            Submitted formulation parameters, screw geometry notes and sample requests are used strictly by Theolith sales and R&D engineers to prepare technical recommendations, lab evaluations under 5 kg and formal FCL quotations. Buyer formulation specifications are treated as commercially confidential.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-foreground">3. Contact for Privacy Requests</h2>
          <p className="mt-2">
            To update or delete submitted commercial inquiry records, write to <span className="font-mono text-foreground">{company.email}</span> or call <span className="font-mono text-foreground">{company.tel}</span>.
          </p>
        </section>
      </div>
    </>
  )
}
