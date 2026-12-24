import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { MotionConfig } from 'framer-motion'
import { AnalyticsListener } from '@/components/analytics-listener'
import { InquiryProvider } from '@/components/inquiry-provider'
import { CtaBand, SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getCategoryNavItems, getTenantSiteData } from '@/lib/data-backend'
import { clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { buildOrganizationAndWebsiteSchema, serializeJsonLd } from '@/lib/seo-schema'
import { R2_BASE } from '@/lib/site-data'
import { indexableRobots } from '@/lib/site-content/seo-policy'
import { getSiteContent, isSitePreviewEnabled, snapshotModule } from '@/lib/site-content/site-content'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, isPreview] = await Promise.all([getTenantSiteData('en'), isSitePreviewEnabled()])
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  const baseUrl = `https://${formalHost || tenant.domain || 'theolith.vercel.app'}`
  const title = clampSeoText(tenant.siteTitle || 'Theolith Functional Materials | Ca/Zn Stabilizers & C-PVC', 64)
  const description = clampSeoText(tenant.siteDescription || tenant.seoDescription, 155)

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: '%s | Theolith',
    },
    description,
    applicationName: 'Theolith Functional Materials',
    authors: [{ name: tenant.legalName }],
    keywords: tenant.seoKeywords,
    robots: isPreview || !formalHost
      ? { index: false, follow: false }
      : indexableRobots({ index: true, follow: true }),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '256x256' },
      ],
      apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
    },
    openGraph: {
      type: 'website',
      siteName: tenant.legalName,
      title: clampSeoText(tenant.seoTitle || title, 64),
      description,
      url: baseUrl,
      locale: 'en_US',
      images: [`${R2_BASE}/hero/slide-1-real-v1.webp`],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#0B3D82',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [tenant, navCategories, snapshot, isPreview] = await Promise.all([
    getTenantSiteData('en'),
    getCategoryNavItems('en'),
    getSiteContent('en'),
    isSitePreviewEnabled(),
  ])

  const navMod = snapshotModule(snapshot, '/', 'navigation')
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/$/, '')
  const formalHost = resolveCanonicalFormalHost(tenant.domain)
  const siteUrl = `https://${formalHost || tenant.domain || 'theolith.vercel.app'}`

  const orgSchema = buildOrganizationAndWebsiteSchema({
    siteUrl,
    legalName: tenant.legalName,
    brandName: tenant.brandName,
    logoUrl: tenant.logoUrl,
    email: tenant.contactEmail,
    telephone: tenant.contactPhone,
    address: {
      streetAddress: tenant.address,
      addressLocality: 'Nanjing',
      addressRegion: 'Jiangsu',
      addressCountry: 'CN',
    },
  })

  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} bg-background`}>
      <body
        className="font-sans antialiased"
        {...(snapshot?.version ? { 'data-hq-content-version': snapshot.version } : {})}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }} />
        <MotionConfig reducedMotion="user">
          {!isPreview && <AnalyticsListener locales={tenant.supportedLanguages} />}
          {isPreview && (
            <div className="border-b border-accent bg-primary px-4 py-2 text-center text-xs text-primary-foreground">
              <span>Previewing unpublished site content draft. </span>
              <form action="/api/site-content/exit-preview" method="post" className="inline">
                <button type="submit" className="ml-2 underline font-semibold hover:text-accent-soft">
                  Exit Preview
                </button>
              </form>
            </div>
          )}
          <InquiryProvider>
            <SiteHeader
              categories={navCategories}
              logoUrl={tenant.logoUrl}
              navValues={navMod?.values}
              navStyles={navMod?.styles}
            />
            <main>{children}</main>
            <CtaBand
              tel={tenant.contactPhone}
              email={tenant.contactEmail}
              legalName={tenant.legalName}
            />
            <SiteFooter
              categories={navCategories}
              legalName={tenant.legalName}
              logoUrl={tenant.logoUrl}
              email={tenant.contactEmail}
              tel={tenant.contactPhone}
              address={tenant.address}
            />
          </InquiryProvider>
        </MotionConfig>
        {tenantId && !isPreview && (
          <script
            async
            src={`${adminUrl}/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
          />
        )}
      </body>
    </html>
  )
}
