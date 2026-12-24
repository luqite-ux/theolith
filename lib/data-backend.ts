import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import {
  categories as staticCategories,
  productGroups as staticProductGroups,
  type CategorySlug,
  type GradeTable,
  type ProductImage,
} from '@/lib/catalog-data'
import { R2_BRAND, company, heroSlides } from '@/lib/site-data'

export type CategoryRecord = {
  slug: string
  name: string
  tagline: string
  image: string
  imageAlt: string
  sortOrder: number
}

export type CategoryNavItem = {
  slug: string
  name: string
  tagline: string
  image: string
  imageAlt: string
}

export type ProductRecord = {
  id: string
  slug: string
  sku: string
  categorySlug: string
  categoryName: string
  name: string
  summary: string
  overview: string
  features: string[]
  applications: string[]
  advantages: string[]
  specs: Record<string, string>
  standard: string
  image: string
  gallery: ProductImage[]
  tables: GradeTable[]
  moq: string
  isFeatured: boolean
  sortOrder: number
  seoTitle: string | null
  seoDescription: string | null
}

export type ArticleRecord = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  seoTitle: string | null
  seoDescription: string | null
  seoKeywords: string[] | null
  publishedAt: string | null
  createdAt: string
  sortOrder: number
}

export type TenantPublicData = {
  id: string
  name: string
  domain: string
  defaultLanguage: string
  supportedLanguages: string[]
  brandColor: string
  logoUrl: string
  faviconUrl: string
  contactEmail: string
  contactPhone: string
  address: string
  legalName: string
  brandName: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  bannerUrls: string[]
}

function getTenantId(): string {
  return process.env.NEXT_PUBLIC_TENANT_ID?.trim() || ''
}

function createServerDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim()
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function pickI18nText(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback = '',
): string {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return fallback
}

export function pickI18nArray(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback: string[] = [],
): string[] {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (Array.isArray(val) && val.length > 0) {
        return val.map(String).filter(Boolean)
      }
    }
  }
  return fallback
}

export const getTenantSiteData = unstable_cache(
  async (locale = 'en'): Promise<TenantPublicData> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    const defaultDomain = process.env.SITE_CONTENT_DOMAIN?.trim() || 'theolith.vercel.app'
    const fallback: TenantPublicData = {
      id: tenantId,
      name: 'theolith',
      domain: defaultDomain,
      defaultLanguage: 'en',
      supportedLanguages: ['en'],
      brandColor: '#0B3D82',
      logoUrl: R2_BRAND.logo,
      faviconUrl: R2_BRAND.faviconIco,
      contactEmail: company.email,
      contactPhone: company.tel,
      address: company.addressEn,
      legalName: company.legalName,
      brandName: company.brand,
      siteTitle: 'Theolith | PVC Stabilizers & CPVC/UPVC Compounds',
      siteTagline: 'Heavy-Metal-Free Ca/Zn PVC Stabilizers & CPVC/UPVC Compounds & Granules',
      siteDescription:
        'Nanjing manufacturer of heavy-metal-free Ca/Zn PVC stabilizers and CPVC/UPVC compounds & granules with a joint pilot extrusion lab.',
      seoTitle: 'Theolith | PVC Stabilizers & CPVC/UPVC Compounds',
      seoDescription:
        'Source heavy-metal-free Ca/Zn PVC stabilizers, CPVC/UPVC compounds and granules from Theolith Functional Materials in Nanjing.',
      seoKeywords: [
        'PVC stabilizer manufacturer',
        'Ca/Zn stabilizer supplier',
        'CPVC/UPVC compound supplier',
        'C-PVC compound supplier',
        'U-PVC compound supplier',
        'CPVC/UPVC fitting granules',
        'Theolith Functional Materials',
      ],
      bannerUrls: heroSlides.map((s) => s.image),
    }

    if (!tenantId || !db) return fallback

    const { data, error } = await db
      .from('tenants')
      .select(
        'id,name,domain,default_language,supported_languages,brand_color,logo_url,favicon_url,contact_email,contact_phone,contact_address_i18n,site_title_i18n,site_tagline_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,extra_settings',
      )
      .eq('id', tenantId)
      .maybeSingle()

    if (error || !data) return fallback
    const defLang = String(data.default_language || 'en')
    const extra = (data.extra_settings && typeof data.extra_settings === 'object' ? data.extra_settings : {}) as Record<
      string,
      unknown
    >
    const legalI18n = (extra.legal_name_i18n && typeof extra.legal_name_i18n === 'object' ? extra.legal_name_i18n : null) as Record<
      string,
      unknown
    > | null
    const brandI18n = (extra.brand_name_i18n && typeof extra.brand_name_i18n === 'object' ? extra.brand_name_i18n : null) as Record<
      string,
      unknown
    > | null

    const rawKeywords = data.seo_keywords_i18n as Record<string, unknown> | null
    const kwVal = rawKeywords?.[locale] ?? rawKeywords?.[defLang]
    const parsedKeywords = Array.isArray(kwVal)
      ? kwVal.map(String).filter(Boolean)
      : typeof kwVal === 'string'
        ? kwVal.split(',').map((s) => s.trim()).filter(Boolean)
        : fallback.seoKeywords

    return {
      id: String(data.id),
      name: String(data.name || 'theolith'),
      domain: String(data.domain || defaultDomain),
      defaultLanguage: defLang,
      supportedLanguages: Array.isArray(data.supported_languages) ? data.supported_languages.map(String) : ['en'],
      brandColor: String(data.brand_color || '#0B3D82'),
      logoUrl: typeof data.logo_url === 'string' && data.logo_url.trim() ? data.logo_url.trim() : fallback.logoUrl,
      faviconUrl: typeof data.favicon_url === 'string' && data.favicon_url.trim() ? data.favicon_url.trim() : fallback.faviconUrl,
      contactEmail: String(data.contact_email || fallback.contactEmail),
      contactPhone: String(data.contact_phone || fallback.contactPhone),
      address: pickI18nText(data.contact_address_i18n as Record<string, unknown>, locale, defLang, fallback.address),
      legalName: pickI18nText(legalI18n, locale, defLang, fallback.legalName),
      brandName: pickI18nText(brandI18n, locale, defLang, fallback.brandName),
      siteTitle: pickI18nText(data.site_title_i18n as Record<string, unknown>, locale, defLang, fallback.siteTitle),
      siteTagline: pickI18nText(data.site_tagline_i18n as Record<string, unknown>, locale, defLang, fallback.siteTagline),
      siteDescription: pickI18nText(data.site_description_i18n as Record<string, unknown>, locale, defLang, fallback.siteDescription),
      seoTitle: pickI18nText(data.seo_title_i18n as Record<string, unknown>, locale, defLang, fallback.seoTitle),
      seoDescription: pickI18nText(data.seo_description_i18n as Record<string, unknown>, locale, defLang, fallback.seoDescription),
      seoKeywords: parsedKeywords,
      bannerUrls: Array.isArray(extra.banner_urls) && extra.banner_urls.length > 0 ? extra.banner_urls.map(String) : fallback.bannerUrls,
    }
  },
  ['theolith-tenant-v1'],
  { revalidate: 600, tags: ['site-content', 'products', 'categories'] },
)

const staticCategoryFallbacks: CategoryRecord[] = staticCategories.map((c, idx) => ({
  slug: c.slug,
  name: c.name.en,
  tagline: c.tagline.en,
  image: c.image,
  imageAlt: c.imageAlt,
  sortOrder: idx + 1,
}))

export const getBackendCategories = unstable_cache(
  async (locale = 'en'): Promise<CategoryRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return staticCategoryFallbacks

    const { data, error } = await db
      .from('product_categories')
      .select('slug,name,name_en,name_i18n,description,description_en,description_i18n,extra_data,sort_order')
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data || data.length === 0) return staticCategoryFallbacks

    return data.map((row) => {
      const slug = String(row.slug)
      const staticMatch = staticCategoryFallbacks.find((s) => s.slug === slug)
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      const name = pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name))
      return {
        slug,
        name,
        tagline: pickI18nText(
          row.description_i18n as Record<string, unknown>,
          locale,
          'en',
          String(row.description_en || row.description || staticMatch?.tagline || ''),
        ),
        image: (typeof extra.image_url === 'string' && extra.image_url) || staticMatch?.image || R2_BRAND.logo,
        imageAlt: (typeof extra.image_alt === 'string' && extra.image_alt) || staticMatch?.imageAlt || `${name} polymer sample`,
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
      }
    })
  },
  ['theolith-categories-v1'],
  { revalidate: 600, tags: ['categories'] },
)

export async function getCategoryNavItems(locale = 'en'): Promise<CategoryNavItem[]> {
  const list = await getBackendCategories(locale)
  return list.map((c) => ({
    slug: c.slug,
    name: c.name,
    tagline: c.tagline,
    image: c.image,
    imageAlt: c.imageAlt,
  }))
}

const staticProductFallbacks: ProductRecord[] = staticProductGroups.map((g, idx) => ({
  id: g.slug,
  slug: g.slug,
  sku: g.slug.toUpperCase(),
  categorySlug: g.category,
  categoryName: staticCategories.find((c) => c.slug === g.category)?.name.en || g.category,
  name: g.name.en,
  summary: g.summary.en,
  overview: g.summary.en,
  features: g.highlights,
  applications: g.applications,
  advantages: [
    'Formulated in Theolith 1,000 m2 testing center against your extruder and die tooling',
    'Co-located Three-Party Pilot Plant extrusion trial available prior to bulk commitment',
    'P1/P2 PLC gravimetric batch traceability with lot COA and 14-15 day bulk fulfillment',
  ],
  specs: {},
  standard: 'ISO 9001:2015 | ISO 14001:2015 | RoHS / REACH Compliance',
  image: g.images[0]?.src || R2_BRAND.logo,
  gallery: g.images,
  tables: g.tables,
  moq: 'FCL (FOB / CIF); free <5 kg lab samples (buyer covers freight)',
  isFeatured: idx < 6,
  sortOrder: idx + 1,
  seoTitle: null,
  seoDescription: null,
}))

function toGalleryImages(mainUrl: string, rawImages: unknown, fallbackImages: ProductImage[], productName: string): ProductImage[] {
  const extraUrls = Array.isArray(rawImages) ? rawImages.map(String).filter(Boolean) : []
  const urls = extraUrls.length > 0 ? extraUrls : [mainUrl].filter(Boolean)
  if (urls.length === 0) return fallbackImages
  return urls.map((src, i) => ({
    src,
    alt: fallbackImages[i]?.alt || `${productName} industrial specimen view ${i + 1}`,
  }))
}

export const getBackendProducts = unstable_cache(
  async (locale = 'en'): Promise<ProductRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return staticProductFallbacks

    const { data, error } = await db
      .from('products')
      .select(
        'id,slug,model,category,category_slug,name,name_en,name_i18n,description,description_en,description_i18n,overview,overview_en,overview_i18n,features,features_i18n,applications,applications_i18n,advantages,advantages_i18n,specs,standard,image_url,extra_data,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data || data.length === 0) return staticProductFallbacks

    return data.map((row) => {
      const slug = String(row.slug)
      const staticMatch = staticProductGroups.find((g) => g.slug === slug)
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      const specsMap = (row.specs && typeof row.specs === 'object' ? row.specs : {}) as Record<string, string>
      const name = pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name))
      const summary = pickI18nText(
        row.description_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.description_en || row.description || ''),
      )
      const overview = pickI18nText(
        row.overview_i18n as Record<string, unknown>,
        locale,
        'en',
        String(row.overview_en || row.overview || summary),
      )
      const mainImage =
        (typeof row.image_url === 'string' && row.image_url.trim())
        || staticMatch?.images[0]?.src
        || R2_BRAND.logo
      const gallery = toGalleryImages(mainImage, extra.images, staticMatch?.images ?? [], name)
      const rawTables = Array.isArray(extra.grade_tables) ? (extra.grade_tables as GradeTable[]) : (staticMatch?.tables ?? [])
      const seoTitleMap = (extra.seo_title_i18n && typeof extra.seo_title_i18n === 'object' ? extra.seo_title_i18n : null) as Record<
        string,
        unknown
      > | null
      const seoDescMap = (extra.seo_description_i18n && typeof extra.seo_description_i18n === 'object'
        ? extra.seo_description_i18n
        : null) as Record<string, unknown> | null

      return {
        id: String(row.id),
        slug,
        sku: String(row.model || slug.toUpperCase()),
        categorySlug: String(row.category_slug || staticMatch?.category || 'cpvc-granules') as CategorySlug,
        categoryName: String(row.category || 'Polymer Solutions'),
        name,
        summary,
        overview,
        features: pickI18nArray(
          row.features_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.features) ? row.features.map(String) : (staticMatch?.highlights ?? []),
        ),
        applications: pickI18nArray(
          row.applications_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.applications) ? row.applications.map(String) : (staticMatch?.applications ?? []),
        ),
        advantages: pickI18nArray(
          row.advantages_i18n as Record<string, unknown>,
          locale,
          'en',
          Array.isArray(row.advantages) ? row.advantages.map(String) : [],
        ),
        specs: specsMap,
        standard: String(row.standard || 'ISO 9001:2015 | ISO 14001:2015 | RoHS / REACH'),
        image: gallery[0]?.src || mainImage,
        gallery,
        tables: rawTables,
        moq: String(extra.moq || 'FCL (FOB / CIF); free <5 kg lab samples (buyer covers freight)'),
        isFeatured: Boolean(extra.is_featured),
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
        seoTitle: pickI18nText(seoTitleMap, locale, 'en', '') || null,
        seoDescription: pickI18nText(seoDescMap, locale, 'en', '') || null,
      }
    })
  },
  ['theolith-products-v2'],
  { revalidate: 600, tags: ['products'] },
)

export async function getBackendProductBySlug(slug: string, locale = 'en'): Promise<ProductRecord | null> {
  const products = await getBackendProducts(locale)
  return products.find((p) => p.slug === slug) ?? null
}

export const getPublishedArticles = unstable_cache(
  async (locale = 'en'): Promise<ArticleRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('articles')
      .select(
        'id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,seo_keywords,published_at,created_at,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_published', true)
      .is('archived_at', null)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: pickI18nText(row.title_i18n as Record<string, unknown>, locale, 'en', String(row.title_en || row.title)),
      excerpt: pickI18nText(row.excerpt_i18n as Record<string, unknown>, locale, 'en', String(row.excerpt_en || row.excerpt || '')),
      content: pickI18nText(row.content_i18n as Record<string, unknown>, locale, 'en', String(row.content_en || row.content || '')),
      featuredImage: typeof row.featured_image === 'string' && row.featured_image ? row.featured_image : null,
      seoTitle: typeof row.seo_title === 'string' && row.seo_title ? row.seo_title : null,
      seoDescription: typeof row.seo_description === 'string' && row.seo_description ? row.seo_description : null,
      seoKeywords: Array.isArray(row.seo_keywords) ? row.seo_keywords.map(String) : null,
      publishedAt: row.published_at ? String(row.published_at) : null,
      createdAt: String(row.created_at),
      sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
    }))
  },
  ['theolith-articles-v1'],
  { revalidate: 600, tags: ['articles'] },
)

export async function getArticleBySlug(slug: string, locale = 'en'): Promise<ArticleRecord | null> {
  const articles = await getPublishedArticles(locale)
  return articles.find((a) => a.slug === slug) ?? null
}
