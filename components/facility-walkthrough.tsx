'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { facilityZones } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function FacilityWalkthrough() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((n) => n && observer.observe(n))
    return () => observer.disconnect()
  }, [])

  return (
    <section aria-labelledby="facility-heading" className="border-t border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="facility-heading"
          eyebrow="Facility walkthrough"
          title="From analytical bench to FCL dispatch on one Nanjing campus"
          intro="Inspect each engineering zone across our 30,000 m2 facility and co-located pilot workshop."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="hidden lg:block">
            <div className="sticky top-24 overflow-hidden rounded-lg border border-border bg-background">
              <div className="relative aspect-[4/3] bg-muted">
                {facilityZones.map((z, i) => (
                  <Image
                    key={z.id}
                    src={z.image}
                    alt={z.alt}
                    fill
                    loading="lazy"
                    sizes="560px"
                    data-seo-id={`facility-stage-${z.id}`}
                    className={cn(
                      'object-cover transition-opacity duration-500 motion-reduce:transition-none',
                      i === active ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border bg-background px-4 py-3 font-mono text-xs">
                <span className="font-semibold text-primary">
                  {facilityZones[active].step}: {facilityZones[active].title}
                </span>
                <span className="text-accent-ink">{facilityZones[active].metric}</span>
              </div>
            </div>
          </div>
          <ol className="grid gap-4">
            {facilityZones.map((z, i) => {
              const activeStep = i === active
              return (
                <li
                  key={z.id}
                  ref={(n) => {
                    refs.current[i] = n
                  }}
                  data-index={i}
                  className={cn(
                    'rounded-lg border p-5 transition-colors lg:min-h-[11rem]',
                    activeStep ? 'border-accent bg-background shadow-xs' : 'border-border bg-background hover:border-primary/40',
                  )}
                >
                  <Reveal>
                    <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-lg border border-border lg:hidden">
                      <Image
                        src={z.image}
                        alt={z.alt}
                        fill
                        loading="lazy"
                        sizes="100vw"
                        data-seo-id={`facility-mobile-${z.id}`}
                        className="object-cover"
                      />
                    </div>
                    <button type="button" onClick={() => setActive(i)} className="w-full text-left">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className={cn('font-mono text-xs uppercase tracking-widest', activeStep ? 'font-semibold text-accent-ink' : 'text-muted-foreground')}>
                          {z.step}
                        </p>
                        <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground">{z.metric}</span>
                      </div>
                      <h3 className="mt-2 text-balance text-xl font-bold text-foreground">{z.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{z.body}</p>
                    </button>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
