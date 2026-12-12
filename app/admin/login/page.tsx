import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Administrator Portal Login',
  robots: { index: false, follow: false },
}

type Props = {
  searchParams: Promise<{ error?: string; reason?: string }>
}

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams
  const error = typeof params.error === 'string' && params.error.trim() ? params.error.trim() : null
  const reasonMsg = params.reason === 'unauthorized' ? 'Please sign in to access the management portal.' : null

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-lg border border-border bg-background p-8 shadow-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">Portal Access</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Theolith Management Center</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage product grades, inquiries, news bulletins, and site settings.
          </p>

          <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
            {reasonMsg ? (
              <p role="status" className="rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
                {reasonMsg}
              </p>
            ) : null}
            {error ? (
              <p role="alert" className="rounded-md border border-destructive/40 bg-background px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-sm font-semibold text-foreground">
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block text-sm font-semibold text-foreground">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <button
              type="submit"
              className="h-10 w-full rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
