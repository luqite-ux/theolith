'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { trackConversionEvent } from '@/lib/analytics-events'

interface Props {
  initialGrades: string
  initialProduct: string
}

type Errors = Partial<Record<'name' | 'email' | 'message' | 'captcha' | 'form', string>>

export function ContactForm({ initialGrades, initialProduct }: Props) {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) ?? '').trim()

    const next: Errors = {}
    if (v('name').length < 2) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) next.email = 'Enter a valid business email address.'
    if (v('message').length < 10) next.message = 'Describe your polymer line, extruder or grade request in at least 10 characters.'
    if (!/^[A-Za-z0-9]{4}$/.test(v('captchaAnswer'))) next.captcha = 'Enter the 4-character verification code.'
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: v('name'),
          email: v('email'),
          company: v('company'),
          phone: v('phone'),
          country: v('country'),
          grades: v('grades'),
          extruder: v('extruder'),
          sampleVolume: v('sampleVolume'),
          subject: v('grades') || 'Technical Consultation & Sample Request',
          message: v('message'),
          source_page: typeof window !== 'undefined' ? window.location.pathname : '/contact',
          captchaScope: v('captchaScope'),
          captchaToken: v('captchaToken'),
          captchaAnswer: v('captchaAnswer'),
        }),
      })

      const data = (await response.json().catch(() => ({}))) as { error?: string; ok?: boolean }
      if (!response.ok || !data.ok) {
        const msg = data.error || 'Submission could not be completed. Please verify fields and retry.'
        if (response.status === 400 && /verification/i.test(msg)) {
          setErrors({ captcha: msg })
          setRefreshKey((k) => k + 1)
        } else {
          setErrors({ form: msg })
        }
        return
      }

      trackConversionEvent('generate_lead', {
        form_id: 'contact-page-rfq',
        page_path: '/contact',
      })
      router.push('/thank-you')
    } catch {
      setErrors({ form: 'Network error submitting request. Please check connection and retry.' })
    } finally {
      setSubmitting(false)
    }
  }

  const field =
    'mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring'
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-err`} role="alert" className="mt-1 text-xs text-destructive">
        {errors[k]}
      </p>
    ) : null
  const aria = (k: keyof Errors) => ({
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-lg border border-border bg-background p-6">
      {errors.form && (
        <p role="alert" className="rounded-md border border-destructive/40 bg-background px-3 py-2.5 text-sm text-destructive">
          {errors.form}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            Name <span className="text-destructive">*</span>
          </label>
          <input id="name" name="name" autoComplete="name" required className={field} {...aria('name')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Business Email <span className="text-destructive">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={field} {...aria('email')} />
          {err('email')}
        </div>
      </div>

      <div>
        <label htmlFor="grades" className="text-sm font-semibold">
          Product Series / Target Grades <span className="text-destructive">*</span>
        </label>
        <input
          id="grades"
          name="grades"
          defaultValue={initialGrades || initialProduct || 'C-PVC / U-PVC / TS Ca-Zn'}
          className={`${field} font-mono`}
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Line Requirements &amp; Request <span className="text-destructive">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Pipe OD or wall thickness / mould part weight / cable temp rating / sample request (<5 kg free, buyer freight)"
          className={field}
          {...aria('message')}
        />
        {err('message')}
      </div>

      <details className="rounded-lg border border-border bg-muted p-4">
        <summary className="cursor-pointer text-sm font-semibold text-primary">
          Optional Project &amp; Extruder Specifications
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="company" className="text-xs font-semibold text-foreground">
              Company / Plant Name
            </label>
            <input id="company" name="company" autoComplete="organization" className={field} />
          </div>
          <div>
            <label htmlFor="phone" className="text-xs font-semibold text-foreground">
              Phone / WhatsApp
            </label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
          </div>
          <div>
            <label htmlFor="extruder" className="text-xs font-semibold text-foreground">
              Extruder / Injection Machine Type
            </label>
            <input
              id="extruder"
              name="extruder"
              placeholder="e.g. Conical twin-screw / Parallel twin / 650T injection"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="sampleVolume" className="text-xs font-semibold text-foreground">
              Target Sample or Annual Tonnage
            </label>
            <input
              id="sampleVolume"
              name="sampleVolume"
              placeholder="e.g. 5 kg trial sample / 1x20ft FCL monthly"
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="country" className="text-xs font-semibold text-foreground">
              Destination Country / Port (FOB / CIF)
            </label>
            <input id="country" name="country" autoComplete="country-name" className={field} />
          </div>
        </div>
      </details>

      <div>
        <InquiryCaptchaField refreshKey={refreshKey} />
        {err('captcha')}
      </div>

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? 'Submitting RFQ...' : 'Submit Technical RFQ'}
        </button>
      </div>
    </form>
  )
}
