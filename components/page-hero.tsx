import Link from "next/link"

interface PageHeroProps {
  title: string
  intro?: string
  eyebrow?: string
  crumbs?: { label: string; href?: string }[]
}

export function PageHero({ title, intro, eyebrow, crumbs = [] }: PageHeroProps) {
  return (
    <section className="border-b border-border bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-foreground">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-foreground">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mt-6 font-mono text-xs uppercase tracking-widest text-accent-ink">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">{intro}</p>}
      </div>
    </section>
  )
}
