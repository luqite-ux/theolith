'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { initStandardConversionTracking } from '@/lib/analytics-events'

export function AnalyticsListener({ locales = ['en'] }: { locales?: string[] }) {
  const pathname = usePathname()

  useEffect(() => {
    return initStandardConversionTracking({ locales })
  }, [locales, pathname])

  return null
}
