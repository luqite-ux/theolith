"use client"

import { useEffect, useState } from "react"
import { RefreshCw } from "lucide-react"
import { company } from "@/lib/site-data"

interface Props {
  initialGrades: string
  initialProduct: string
}

type Errors = Partial<Record<"name" | "email" | "company" | "message" | "captcha", string>>

const makeCode = () => String(Math.floor(1000 + Math.random() * 9000))

export function ContactForm({ initialGrades, initialProduct }: Props) {
  const [code, setCode] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  useEffect(() => setCode(makeCode()), [])

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) ?? "").trim()
    const next: Errors = {}
    if (v("name").length < 2) next.name = "Enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = "Enter a valid email address."
    if (v("company").length < 2) next.company = "Enter your company name."
    if (v("message").length < 10) next.message = "Describe your line or request in at least 10 characters."
    if (v("captcha") !== code) next.captcha = "Code does not match."
    setErrors(next)
    if (Object.keys(next).length) return

    const body = [
      `Name: ${v("name")}`,
      `Company: ${v("company")}`,
      `Email: ${v("email")}`,
      `Phone: ${v("phone")}`,
      `Grades: ${v("grades")}`,
      "",
      v("message"),
    ].join("\n")
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Technical Consultation / Sample Request")}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-ring"
  const err = (k: keyof Errors) => (errors[k] ? <p id={`${k}-err`} role="alert" className="mt-1 text-xs text-destructive">{errors[k]}</p> : null)
  const aria = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-lg border border-border bg-background p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">Name</label>
          <input id="name" name="name" autoComplete="name" className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-semibold">Company</label>
          <input id="company" name="company" autoComplete="organization" className={field} {...aria("company")} />
          {err("company")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold">Phone (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="grades" className="text-sm font-semibold">Grades or product of interest</label>
        <input id="grades" name="grades" defaultValue={initialGrades || initialProduct} className={`${field} font-mono`} />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold">Your line and request</label>
        <textarea id="message" name="message" rows={5} placeholder="Extruder type, product, target spec, sample quantity" className={field} {...aria("message")} />
        {err("message")}
      </div>
      <div>
        <label htmlFor="captcha" className="text-sm font-semibold">Verification code</label>
        <div className="mt-1.5 flex items-center gap-3">
          <span aria-label={`Code ${code.split("").join(" ")}`} className="select-none rounded-md border border-border bg-muted px-4 py-2.5 font-mono text-lg font-bold italic tracking-[0.4em] text-primary tnum line-through decoration-accent/60">
            {code || "----"}
          </span>
          <button type="button" onClick={() => setCode(makeCode())} aria-label="New code" className="rounded-md border border-border p-2.5 hover:bg-muted">
            <RefreshCw className="size-4" aria-hidden />
          </button>
          <input id="captcha" name="captcha" inputMode="numeric" maxLength={4} autoComplete="off" className="w-28 rounded-md border border-input bg-background px-3 py-2.5 font-mono text-sm tnum focus-visible:outline-2 focus-visible:outline-ring" {...aria("captcha")} />
        </div>
        {err("captcha")}
      </div>
      <div>
        <button type="submit" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
          Send inquiry
        </button>
        {sent && (
          <p role="status" className="mt-3 text-sm text-muted-foreground">
            Your email app should open with the inquiry prepared. If it does not, write to {company.email}.
          </p>
        )}
      </div>
    </form>
  )
}
