"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { heroSlides, type HeroSlide } from "@/lib/site-data"
import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 7000

const verticalClass: Record<HeroSlide["verticalAlign"], string> = {
  center: "xl:top-1/2 xl:-translate-y-1/2",
  top: "xl:top-14",
  band: "xl:top-[27%]",
}

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  const go = useCallback((next: number) => setIndex((next + heroSlides.length) % heroSlides.length), [])

  const autoplay = !paused && !reducedMotion
  useEffect(() => {
    if (!autoplay) return
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [autoplay, index])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Theolith featured capabilities"
      className="relative bg-primary"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1)
        if (e.key === "ArrowRight") go(index + 1)
      }}
    >
      <div className="grid">
        {heroSlides.map((slide, i) => {
          const active = i === index
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${heroSlides.length}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 flex flex-col transition-[opacity,visibility] duration-700 motion-reduce:transition-none xl:relative xl:block xl:h-[clamp(600px,41.7vw,780px)]",
                active ? "visible opacity-100" : "invisible opacity-0",
              )}
            >
              <div className="relative aspect-[16/10] w-full xl:absolute xl:inset-0 xl:aspect-auto">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  style={
                    {
                      "--op-m": slide.objectPositionMobile,
                      "--op-d": slide.objectPositionDesktop,
                    } as React.CSSProperties
                  }
                  className="object-cover [object-position:var(--op-m)] xl:[object-position:var(--op-d)]"
                />
              </div>

              <div className="bg-primary px-5 pb-4 pt-6 text-primary-foreground sm:px-8 xl:absolute xl:inset-0 xl:bg-transparent xl:p-0">
                <div
                  className={cn(
                    "xl:absolute xl:w-[38%]",
                    slide.copySide === "left" ? "xl:left-[4%]" : "xl:right-[4%]",
                    verticalClass[slide.verticalAlign],
                  )}
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">{slide.eyebrow}</p>
                  {i === 0 ? (
                    <h1
                      className={cn(
                        "mt-3 text-balance font-bold leading-[1.1]",
                        slide.compact ? "text-2xl xl:text-[1.85rem]" : "text-2xl xl:text-4xl",
                      )}
                    >
                      {slide.headline}
                    </h1>
                  ) : (
                    <h2
                      className={cn(
                        "mt-3 text-balance font-bold leading-[1.1]",
                        slide.compact ? "text-2xl xl:text-[1.85rem]" : "text-2xl xl:text-4xl",
                      )}
                    >
                      {slide.headline}
                    </h2>
                  )}
                  <p
                    className={cn(
                      "mt-3 max-w-xl text-pretty leading-relaxed text-primary-foreground/90",
                      slide.compact ? "text-sm xl:text-[0.8rem] xl:leading-snug" : "text-sm xl:text-base",
                    )}
                  >
                    {slide.supportingCopy}
                  </p>
                  <div className={cn("flex flex-wrap gap-3", slide.compact ? "mt-4" : "mt-5 xl:mt-7")}>
                    <Link
                      href={slide.ctaHref}
                      tabIndex={active ? 0 : -1}
                      className="rounded-md bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground hover:opacity-90"
                    >
                      {slide.ctaLabel}
                    </Link>
                    <Link
                      href={slide.secondaryHref}
                      tabIndex={active ? 0 : -1}
                      className="rounded-md border border-primary-foreground/60 px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
                    >
                      {slide.secondaryLabel}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between gap-3 bg-primary px-5 pb-5 text-primary-foreground sm:px-8 xl:absolute xl:bottom-5 xl:right-6 xl:justify-start xl:rounded-full xl:bg-midnight/75 xl:px-3 xl:py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="rounded-full p-2 hover:bg-primary-foreground/15"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="rounded-full p-2 hover:bg-primary-foreground/15"
          >
            {paused ? <Play className="size-5" aria-hidden /> : <Pause className="size-5" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="rounded-full p-2 hover:bg-primary-foreground/15"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
        <div className="flex items-center gap-1" role="group" aria-label="Choose slide">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className="flex size-8 items-center justify-center rounded-full"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all",
                  i === index ? "w-6 bg-accent-soft" : "w-1.5 bg-primary-foreground/60",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
