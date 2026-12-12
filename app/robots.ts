import type { MetadataRoute } from "next"
import { headers } from "next/headers"

export const dynamic = "force-dynamic"

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers()
  const host = (hdrs.get("x-forwarded-host") || hdrs.get("host") || "").split(":")[0].toLowerCase()
  const canonicalUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "")
  const canonicalHost = canonicalUrl ? new URL(canonicalUrl).hostname.toLowerCase() : ""

  const isFormalHost = Boolean(canonicalHost && !canonicalHost.endsWith(".vercel.app") && host === canonicalHost)

  if (!isFormalHost) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    }
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/thank-you", "/thank-you/", "/service-expired"],
      },
    ],
    sitemap: `${canonicalUrl}/sitemap.xml`,
  }
}
