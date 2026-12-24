'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import type { CategoryNavItem } from '@/lib/data-backend'
import { navItems, R2_BRAND } from '@/lib/site-data'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

interface SiteHeaderProps {
  categories: CategoryNavItem[]
  logoUrl?: string
  navValues?: Record<string, unknown>
  navStyles?: Record<string, unknown>
}

export function SiteHeader({ categories, logoUrl = R2_BRAND.logo, navValues, navStyles }: SiteHeaderProps) {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverOpenedAt = useRef<number>(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const navLinkTypo = siteTypographyStyle(navStyles, 'nav_link')
  const productsLabel = typeof navValues?.products === 'string' && navValues.products.trim() ? navValues.products.trim() : null
  const ctaLabel = typeof navValues?.cta_label === 'string' && navValues.cta_label.trim() ? navValues.cta_label.trim() : 'Request Sample'

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])
  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140)
  }, [cancelClose])
  const openMega = useCallback(() => {
    cancelClose()
    setMegaOpen((was) => {
      if (!was) hoverOpenedAt.current = Date.now()
      return true
    })
  }, [cancelClose])

  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => () => cancelClose(), [cancelClose])

  const focusItem = (index: number) => {
    const items = panelRef.current?.querySelectorAll<HTMLElement>('[data-mega-item]')
    if (!items?.length) return
    items[(index + items.length) % items.length]?.focus()
  }

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[data-mega-item]') ?? [])
    const current = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'Escape') {
      setMegaOpen(false)
      toggleRef.current?.focus()
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      focusItem(current + 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      focusItem(current - 1)
    }
  }

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const labelFor = (item: (typeof navItems)[number]) => (item.mega && productsLabel ? productsLabel : item.label)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Theolith Functional Materials, home" className="shrink-0">
          <Image
            src={logoUrl}
            alt="Theolith Functional Materials"
            width={160}
            height={48}
            loading="eager"
            data-seo-id="brand-logo-header"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) =>
              item.mega ? (
                <li
                  key={item.href}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                  onFocus={cancelClose}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setMegaOpen(false)
                      toggleRef.current?.focus()
                    }
                  }}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      style={navLinkTypo}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={cn(
                        'hq-typography rounded-md py-2 pl-3 text-sm font-semibold hover:text-primary',
                        isActive(item.href) ? 'text-primary' : 'text-foreground',
                      )}
                    >
                      {labelFor(item)}
                    </Link>
                    <button
                      ref={toggleRef}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="product-mega-menu"
                      aria-label="Toggle product menu"
                      onClick={() => {
                        cancelClose()
                        setMegaOpen((o) => {
                          if (o && Date.now() - hoverOpenedAt.current < 450) return true
                          return !o
                        })
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault()
                          setMegaOpen(true)
                          requestAnimationFrame(() => focusItem(0))
                        }
                      }}
                      className="rounded-md px-1.5 py-2 text-muted-foreground hover:text-primary"
                    >
                      <ChevronDown className={cn('size-4 transition-transform', megaOpen && 'rotate-180')} aria-hidden />
                    </button>
                  </div>
                  {megaOpen && (
                    <div
                      id="product-mega-menu"
                      ref={panelRef}
                      onKeyDown={onPanelKeyDown}
                      className="absolute inset-x-0 top-full border-b border-border bg-background shadow-xl"
                    >
                      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <ul
                          className={cn(
                            'grid gap-3',
                            categories.length <= 5 ? 'grid-cols-5' : 'grid-cols-3 lg:grid-cols-4',
                          )}
                        >
                          {categories.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/products?category=${c.slug}`}
                                data-mega-item
                                className="group flex h-full flex-col rounded-lg border border-border bg-background p-3 transition-colors hover:border-accent focus-visible:border-accent"
                              >
                                <span className="relative block aspect-[4/3] w-full overflow-hidden rounded bg-background">
                                  <Image
                                    src={c.image}
                                    alt={c.imageAlt}
                                    fill
                                    sizes="200px"
                                    className="object-contain"
                                  />
                                </span>
                                <span className="mt-3 text-sm font-bold text-foreground group-hover:text-primary">{c.name}</span>
                                <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{c.tagline}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex justify-end border-t border-border pt-3">
                          <Link
                            href="/products"
                            data-mega-item
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                          >
                            View all {categories.length} Product Series <ArrowRight className="size-4" aria-hidden />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    style={navLinkTypo}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'hq-typography relative block rounded-md px-3 py-2 text-sm font-semibold hover:text-primary',
                      isActive(item.href)
                        ? 'text-primary after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-accent'
                        : 'text-foreground',
                    )}
                  >
                    {labelFor(item)}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 sm:inline-block"
          >
            {ctaLabel}
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-foreground hover:bg-muted xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          onKeyDown={(e) => e.key === 'Escape' && setMobileOpen(false)}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background xl:hidden"
        >
          <ul className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-border last:border-0">
                <Link
                  href={item.href}
                  style={navLinkTypo}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'hq-typography block py-3 text-base font-semibold',
                    isActive(item.href) ? 'text-primary' : 'text-foreground',
                  )}
                >
                  {labelFor(item)}
                </Link>
                {item.mega && (
                  <ul className="mb-3 grid grid-cols-2 gap-2">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/products?category=${c.slug}`}
                          className="block rounded-md border border-border px-3 py-2 text-sm text-muted-foreground hover:border-accent hover:text-foreground"
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
            <Link href="/contact" className="block rounded-md bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground">
              {ctaLabel}
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
