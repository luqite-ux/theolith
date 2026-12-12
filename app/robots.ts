import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getTenantSiteData } from '@/lib/data-backend'
import { buildHostRobotsRules } from '@/lib/seo-host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const [reqHeaders, tenant] = await Promise.all([headers(), getTenantSiteData('en')])
  const requestHost = reqHeaders.get('x-forwarded-host')?.split(',')[0]?.trim() || reqHeaders.get('host')?.trim() || ''
  return buildHostRobotsRules({
    requestHost,
    canonicalHost: tenant.domain,
  })
}
