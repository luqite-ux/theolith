import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { categories } from "@/lib/catalog-data"
import { t } from "@/lib/i18n"
import { company, navItems } from "@/lib/site-data"

export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">Technical consultation</p>
          <h2 id="cta-heading" className="mt-3 text-balance text-3xl font-bold leading-tight sm:text-4xl">
            Bring your extruder, die and spec. We will bring the formulation.
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-md bg-background px-6 py-3 text-sm font-bold text-primary hover:opacity-90"
          >
            Request Technical Consultation
          </Link>
        </div>
        <ul className="grid gap-3 text-sm">
          <li>
            <a
              href={company.telHref}
              className="flex items-center gap-3 rounded-lg border border-primary-foreground/25 px-4 py-3 hover:bg-primary-foreground/10"
            >
              <Phone className="size-4 text-accent-soft" aria-hidden />
              <span className="text-primary-foreground/80">Tel</span>
              <span className="ml-auto font-mono tnum">{company.tel}</span>
            </a>
          </li>
          <li>
            <a
              href={company.hotlineHref}
              className="flex items-center gap-3 rounded-lg border border-primary-foreground/25 px-4 py-3 hover:bg-primary-foreground/10"
            >
              <Phone className="size-4 text-accent-soft" aria-hidden />
              <span className="text-primary-foreground/80">Service hotline</span>
              <span className="ml-auto font-mono tnum">{company.hotline}</span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-3 rounded-lg border border-primary-foreground/25 px-4 py-3 hover:bg-primary-foreground/10"
            >
              <Mail className="size-4 text-accent-soft" aria-hidden />
              <span className="text-primary-foreground/80">Email</span>
              <span className="ml-auto font-mono">{company.email}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-midnight text-midnight-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Link href="/" aria-label="Theolith Functional Materials, home" className="inline-block rounded bg-background p-2.5">
            <Image
              src="/images/brand/theolith-logo.png"
              alt="Theolith Functional Materials"
              width={220}
              height={55}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-midnight-foreground/75">
            Heavy-metal-free Ca/Zn stabilizers, C-PVC and U-PVC compounds and granules, and TL-series lubricants engineered in Nanjing, China.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-bold text-primary-foreground">Company</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-midnight-foreground/75 hover:text-primary-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Product series">
          <h2 className="text-sm font-bold text-primary-foreground">Product series</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${c.slug}`} className="text-midnight-foreground/75 hover:text-primary-foreground">
                  {t(c.name)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold text-primary-foreground">Contact</h2>
          <ul className="mt-4 grid gap-3 text-sm text-midnight-foreground/75">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span className="font-mono tnum">
                {company.tel}
                <br />
                {company.hotline}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${company.email}`} className="font-mono hover:text-primary-foreground">
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <address className="not-italic">
                <span>Headquarters:</span> {company.addressEn}
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-midnight-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-midnight-foreground/65 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} {company.legalName} All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary-foreground">
              Terms of Inquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
