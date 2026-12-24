"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import { ArrowUpRight, Search } from "lucide-react"
import { applicationOptions as staticApplications, categories as staticCategories, gradeIndex as staticGradeIndex, type CategorySlug, type GradeIndexEntry } from "@/lib/catalog-data"
import { t } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const quickGrades = ["TS-7100B2", "TG-D101-C", "FIT-CP9001-G", "TS-5011"]

export interface GradeFinderProps {
  categories?: { slug: string; name: string }[]
  grades?: GradeIndexEntry[]
  applications?: string[]
}

export function GradeFinder({
  categories: propCategories,
  grades: propGrades,
  applications: propApplications,
}: GradeFinderProps = {}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [system, setSystem] = useState<CategorySlug | "all">("all")
  const [application, setApplication] = useState<string | null>(null)

  const categoryList = useMemo(
    () =>
      propCategories && propCategories.length > 0
        ? propCategories
        : staticCategories.map((c) => ({ slug: c.slug, name: t(c.name) })),
    [propCategories],
  )
  const gradeList = useMemo(
    () => (propGrades && propGrades.length > 0 ? propGrades : staticGradeIndex),
    [propGrades],
  )
  const appList = useMemo(
    () => (propApplications && propApplications.length > 0 ? propApplications : staticApplications),
    [propApplications],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return gradeList.filter(
      (g) =>
        (system === "all" || g.category === system) &&
        (!application || g.applications.includes(application)) &&
        (!q || g.grade.toLowerCase().includes(q) || g.groupName.toLowerCase().includes(q)),
    )
  }, [gradeList, query, system, application])

  const hrefFor = (g: GradeIndexEntry) => `/products/${g.groupSlug}#grade-${encodeURIComponent(g.grade)}`
  const filtered = query.trim() !== "" || system !== "all" || application !== null
  const shown = results.slice(0, 18)

  return (
    <section aria-labelledby="finder-heading" className="border-b border-border bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent-ink">Grade quick finder</p>
            <h2 id="finder-heading" className="mt-2 text-2xl font-bold">
              Filter by polymer system, application or grade code
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground tnum" aria-live="polite">
            {results.length} of {gradeList.length} grades
          </p>
        </div>

        <form
          role="search"
          className="mt-6 grid gap-3 md:grid-cols-[1.2fr_1fr]"
          onSubmit={(e) => {
            e.preventDefault()
            if (results.length >= 1 && filtered) router.push(hrefFor(results[0]))
          }}
        >
          <div className="relative">
            <label htmlFor="finder-query" className="sr-only">
              Grade code or keyword
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              id="finder-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a grade, e.g. TS-7100B2, TG-D101-C"
              className="h-11 w-full rounded-md border border-input bg-background pl-10 pr-3 font-mono text-sm placeholder:font-sans focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>
          <div>
            <label htmlFor="finder-system" className="sr-only">
              Polymer system
            </label>
            <select
              id="finder-system"
              value={system}
              onChange={(e) => setSystem(e.target.value as CategorySlug | "all")}
              className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"
            >
              <option value="all">All polymer systems</option>
              {categoryList.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Application">
          {appList.map((app) => {
            const on = application === app
            return (
              <button
                key={app}
                type="button"
                aria-pressed={on}
                onClick={() => setApplication(on ? null : app)}
                className={cn(
                  "border-b-2 px-3 py-1.5 text-sm font-medium transition-colors",
                  on ? "border-accent text-primary" : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {app}
              </button>
            )
          })}
        </div>

        <div className="mt-6 rounded-lg border border-border bg-background p-4">
          {filtered ? (
            shown.length ? (
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((g) => (
                  <li key={`${g.groupSlug}-${g.grade}`}>
                    <Link
                      href={hrefFor(g)}
                      className="group flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 hover:border-accent"
                    >
                      <span className="min-w-0">
                        <span className="block font-mono text-sm font-medium tnum">{g.grade}</span>
                        <span className="block truncate text-xs text-muted-foreground">{g.groupName}</span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No grade matches. <Link href="/contact" className="font-semibold text-primary underline">Describe your line</Link> and we will recommend one.
              </p>
            )
          ) : (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-muted-foreground">Jump straight to:</span>
              {quickGrades.map((g) => {
                const entry = gradeList.find((x) => x.grade === g)
                return entry ? (
                  <Link key={g} href={hrefFor(entry)} className="rounded border border-border px-2.5 py-1 font-mono tnum hover:border-accent">
                    {g}
                  </Link>
                ) : null
              })}
            </div>
          )}
          {filtered && results.length > shown.length && (
            <p className="mt-3 text-xs text-muted-foreground">Showing {shown.length} of {results.length}. Narrow the filters to see the rest.</p>
          )}
        </div>
      </div>
    </section>
  )
}
