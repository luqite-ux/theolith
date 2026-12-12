"use client"

import Link from "next/link"
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"
import { ClipboardList, X } from "lucide-react"

interface InquiryContextValue {
  items: string[]
  has: (grade: string) => boolean
  toggle: (grade: string) => void
  remove: (grade: string) => void
  clear: () => void
  openTray: () => void
}

const InquiryContext = createContext<InquiryContextValue | null>(null)

export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error("useInquiry must be used inside InquiryProvider")
  return ctx
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([])
  const [open, setOpen] = useState(false)

  const toggle = useCallback((grade: string) => {
    setItems((prev) => (prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]))
  }, [])
  const remove = useCallback((grade: string) => setItems((prev) => prev.filter((g) => g !== grade)), [])
  const clear = useCallback(() => setItems([]), [])
  const openTray = useCallback(() => setOpen(true), [])

  const value = useMemo<InquiryContextValue>(
    () => ({ items, has: (g) => items.includes(g), toggle, remove, clear, openTray }),
    [items, toggle, remove, clear, openTray],
  )

  const contactHref = `/contact?grade=${encodeURIComponent(items.join(","))}`

  return (
    <InquiryContext.Provider value={value}>
      {children}
      {items.length > 0 && (
        <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
          {open && (
            <section
              aria-label="Technical sample inquiry"
              className="w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-border bg-card p-4 shadow-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold">Technical Sample Inquiry</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Selected grades are passed to the contact form. No prices or checkout.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded p-1 text-muted-foreground hover:bg-muted"
                  aria-label="Close inquiry tray"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((g) => (
                  <li key={g} className="flex items-center gap-1 rounded border border-border bg-muted py-1 pl-2 pr-1 font-mono text-xs tnum">
                    {g}
                    <button type="button" onClick={() => remove(g)} className="rounded p-0.5 hover:bg-border" aria-label={`Remove ${g}`}>
                      <X className="size-3" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2">
                <Link
                  href={contactHref}
                  className="flex-1 rounded-md bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Continue to inquiry form
                </Link>
                <button type="button" onClick={clear} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted">
                  Clear
                </button>
              </div>
            </section>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90"
          >
            <ClipboardList className="size-4" aria-hidden />
            Sample inquiry
            <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-xs text-accent-foreground tnum">{items.length}</span>
          </button>
        </div>
      )}
    </InquiryContext.Provider>
  )
}
