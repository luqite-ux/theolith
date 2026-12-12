'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { heroSlides, type HeroSlide } from '@/lib/site-data'
import { imageLoadingProps } from '@/lib/site-content/seo-policy'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

const AUTOPLAY_MS = 7000

const verticalClass: Record<HeroSlide['verticalAlign'], string> = {
  center: 'xl:top-1/2 xl:-translate-y-1/2',
  top: 'xl:top-14',
  band: 'xl:top-[27%]',
}

interface HeroCarouselProps {
  bannerUrls?: string[]
  heroValues?: Record<string, unknown>
  heroStyles?: Record<string, unknown>
}

export function HeroCarousel({ bannerUrls, heroValues, heroStyles }: HeroCarouselProps = {}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const slides = heroSlides.map((slide, idx) => {
    const src = bannerUrls?.[idx] || slide.image
    if (idx !== 0 || !heroValues) return { ...slide, image: src }
    return {
      ...slide,
      image: src,
      eyebrow: typeof heroValues.eyebrow === 'string' && heroValues.eyebrow.trim() ? heroValues.eyebrow : slide.eyebrow,
      headline: typeof heroValues.heading === 'string' && heroValues.heading.trim() ? heroValues.heading : slide.headline,
      supportingCopy: typeof heroValues.subtitle === 'string' && heroValues.subtitle.trim() ? heroValues.subtitle : slide.supportingCopy,
      ctaLabel: typeof heroValues.cta_label === 'string' && heroValues.cta_label.trim() ? heroValues.cta_label : slide.ctaLabel,
      secondaryLabel:
        typeof heroValues.secondary_label === 'string' && heroValues.secondary_label.trim()
          ? heroValues.secondary_label
          : slide.secondaryLabel,
    }
  })

  const headingTypo = siteTypographyStyle(heroStyles, 'heading')
  const subtitleTypo = siteTypographyStyle(heroStyles, 'subtitle')

  const go = useCallback((next: number) => setIndex((next + slides.length) % slides.length), [slides.length])

  const autoplay = !paused && !reducedMotion
  useEffect(() => {
    if (!autoplay) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [autoplay, index, slides.length])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Theolith featured capabilities"
      className="relative bg-primary"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1)
        if (e.key === 'ArrowRight') go(index + 1)
      }}
    >
      <div className="grid">
        {slides.map((slide, i) => {
          const active = i === index
          const loadProps = imageLoadingProps({ critical: i === 0, aboveFold: i === 0 })
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                'col-start-1 row-start-1 flex flex-col transition-[opacity,visibility] duration-700 motion-reduce:transition-none xl:relative xl:block xl:h-[clamp(600px,41.7vw,780px)]',
                active ? 'visible opacity-100' : 'invisible opacity-0',
              )}
            >
              <div className="relative aspect-[16/10] w-full xl:absolute xl:inset-0 xl:aspect-auto">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  {...(i === 0 ? { priority: true, fetchPriority: 'high' as const } : { loading: 'eager' as const })}
                  sizes="100vw"
                  data-seo-id={`hero-slide-${i + 1}`}
                  style={
                    {
                      '--op-m': slide.objectPositionMobile,
                      '--op-d': slide.objectPositionDesktop,
                    } as React.CSSProperties
                  }
                  className="object-cover [object-position:var(--op-m)] xl:[object-position:var(--op-d)]"
                />
              </div>

              <div className="bg-primary px-5 pb-4 pt-6 text-primary-foreground sm:px-8 xl:absolute xl:inset-0 xl:bg-transparent xl:p-0">
                <div
                  className={cn(
                    'xl:absolute xl:w-[38%]',
                    slide.copySide === 'left' ? 'xl:left-[4%]' : 'xl:right-[4%]',
                    verticalClass[slide.verticalAlign],
                  )}
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">{slide.eyebrow}</p>
                  {i === 0 ? (
                    <h1
                      style={headingTypo}
                      className={cn(
                        'hq-typography mt-3 text-balance font-bold leading-[1.1]',
                        slide.compact ? 'text-2xl xl:text-[1.85rem]' : 'text-2xl xl:text-4xl',
                      )}
                    >
                      {slide.headline}
                    </h1>
                  ) : (
                    <h2
                      className={cn(
                        'mt-3 text-balance font-bold leading-[1.1]',
                        slide.compact ? 'text-2xl xl:text-[1.85rem]' : 'text-2xl xl:text-4xl',
                      )}
                    >
                      {slide.headline}
                    </h2>
                  )}
                  <p
                    style={i === 0 ? subtitleTypo : undefined}
                    className={cn(
                      i === 0 && 'hq-typography',
                      'mt-3 max-w-xl text-pretty leading-relaxed text-primary-foreground/90',
                      slide.compact ? 'text-sm xl:text-[0.8rem] xl:leading-snug' : 'text-sm xl:text-base',
                    )}
                  >
                    {slide.supportingCopy}
                  </p>
                  <div className={cn('flex flex-wrap gap-3', slide.compact ? 'mt-4' : 'mt-5 xl:mt-7')}>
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
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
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
          {slides.map((slide, i) => (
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
                  'block h-1.5 rounded-full transition-all',
                  i === index ? 'w-6 bg-accent-soft' : 'w-1.5 bg-primary-foreground/60',
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
