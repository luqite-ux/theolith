"use client"

import { useEffect, useRef, useState } from "react"
import { kpis } from "@/lib/site-data"

function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(target)

  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setValue(0)
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1400
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1)
          setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  return { ref, value }
}

function Counter({ kpi }: { kpi: (typeof kpis)[number] }) {
  const { ref, value } = useCountUp(kpi.value)
  return (
    <div className="border-t-2 border-accent pt-4">
      <p className="font-mono text-4xl font-bold tnum text-primary sm:text-5xl">
        <span ref={ref}>{value.toLocaleString("en-US")}</span>
        {kpi.plus ? ` + ${kpi.plus}` : ""}
        {kpi.suffix}
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">{kpi.label}</p>
      <p className="mt-1 text-xs text-muted-foreground">{kpi.note}</p>
    </div>
  )
}

export function KpiCounters() {
  return (
    <section aria-label="Manufacturing scale" className="bg-background py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {kpis.map((k) => (
          <Counter key={k.label} kpi={k} />
        ))}
      </div>
    </section>
  )
}
