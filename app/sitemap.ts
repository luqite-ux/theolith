import type { MetadataRoute } from "next"
import { productGroups } from "@/lib/catalog-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.invalid").replace(/\/$/, "")
  const staticPaths = ["", "/products", "/cases", "/manufacturing", "/quality", "/about", "/news", "/contact", "/privacy", "/terms"]
  const now = new Date()

  return [
    ...staticPaths.map((p) => ({
      url: `${baseUrl}${p || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...productGroups.map((g) => ({
      url: `${baseUrl}/products/${g.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ]
}
