import Link from 'next/link'

export function ServiceExpiredPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-lg rounded-lg border border-border bg-background p-8 text-center shadow-sm">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">Service Notice</p>
        <h1 className="mt-3 text-2xl font-bold text-foreground md:text-3xl">Website Service Temporarily Suspended</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Public access for this storefront is currently paused pending hosting and service renewal. Administrators may still sign in through the management portal.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/admin"
            className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent"
          >
            Administrator Portal
          </Link>
          <a
            href="mailto:info@theolithpolymer.com"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}
