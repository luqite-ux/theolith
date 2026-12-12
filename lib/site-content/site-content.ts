import 'server-only'
import { cache } from 'react'
import { cookies, draftMode } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig, type SiteSnapshot } from './transport'
import { PREVIEW_COOKIE } from './preview-protection'
import { indexableRobots } from './seo-policy'
import { resolveCanonicalFormalHost } from '@/lib/seo-host-guard'

export { PREVIEW_COOKIE }

export function hasAdapterConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_TENANT_ID?.trim()
      && process.env.SITE_CONTENT_DOMAIN?.trim()
      && process.env.SITE_CONTENT_INTEGRATION_KEY?.trim(),
  )
}

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim()
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) throw new Error('Site content adapter is not configured')
  return { adminUrl, tenantId, domain, integrationKey }
}

/**
 * Only reads cookies() inside Next Draft Mode so normal public routes keep full ISR edge caching.
 */
async function readPreviewSession(): Promise<string | null> {
  try {
    const { isEnabled } = await draftMode()
    if (!isEnabled) return null
    return (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
  } catch {
    return null
  }
}

export const isSitePreviewEnabled = cache(async (): Promise<boolean> => Boolean(await readPreviewSession()))

export const getSiteContent = cache(async (locale: string): Promise<SiteSnapshot | null> => {
  if (!hasAdapterConfig()) return null
  const session = await readPreviewSession()
  try {
    return await loadSiteSnapshot(adapterConfig(), locale, session)
  } catch (err) {
    if (session) throw err
    return null
  }
})

export function snapshotModule(snapshot: SiteSnapshot | null, path: string, keyOrType: string) {
  const page = snapshot?.pages.find((p) => p.path === path)
  return page?.modules.find((m) => m.key === keyOrType || m.type === keyOrType) ?? null
}

function clampTitle(raw: string, maxLen: number): string {
  const clean = raw.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLen) return clean
  const cut = clean.slice(0, maxLen)
  const sp = cut.lastIndexOf(' ')
  return sp > Math.floor(maxLen * 0.6) ? cut.slice(0, sp) : cut
}

export async function siteContentMetadata(path: string, locale: string, tenantDomain?: string) {
  const snapshot = await getSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((module) => module.type === 'seo')?.values
  const preview = await isSitePreviewEnabled()
  const canonicalHost = resolveCanonicalFormalHost(tenantDomain ?? process.env.SITE_CONTENT_DOMAIN)
  const rawTitle = typeof seo?.title === 'string' && seo.title ? seo.title : ''
  const titleVal = rawTitle
    ? path === '/'
      ? { absolute: clampTitle(rawTitle, 64) }
      : clampTitle(rawTitle.replace(/\s*\|\s*Theolith.*$/i, ''), 50)
    : undefined
  return {
    ...(titleVal ? { title: titleVal } : {}),
    ...(typeof seo?.description === 'string' && seo.description ? { description: clampTitle(seo.description, 155) } : {}),
    robots: preview || !canonicalHost
      ? { index: false, follow: false }
      : indexableRobots({ index: true, follow: true }),
  }
}
