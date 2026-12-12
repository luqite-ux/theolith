export const SITE_CONTENT_DEFINITION = {
  version: 1,
  fontFamilies: [
    { key: 'site-display', label: 'Plus Jakarta Sans' },
    { key: 'site-sans', label: 'Inter' },
  ],
  pages: [
    {
      key: 'home',
      path: '/',
      label: 'Homepage',
      modules: [
        {
          key: 'navigation',
          type: 'navigation',
          label: 'Header Navigation & CTA',
          canHide: false,
          canReorder: false,
          fields: [
            {
              key: 'nav_link',
              type: 'text',
              label: 'Primary Navigation Links',
              required: true,
              localized: true,
              maxLength: 40,
              typography: {
                fontFamilies: ['site-sans', 'site-display'],
                fontWeights: [400, 500, 600],
                fontSize: { min: 12, max: 20 },
                defaults: {
                  fontFamily: 'site-sans',
                  fontWeight: 600,
                  fontSizeDesktop: 14,
                  fontSizeMobile: 16,
                },
              },
            },
            {
              key: 'products',
              type: 'text',
              label: 'Products Nav Label',
              required: true,
              localized: true,
              maxLength: 40,
            },
            {
              key: 'cta_label',
              type: 'text',
              label: 'Header Quote CTA',
              required: true,
              localized: true,
              maxLength: 40,
            },
          ],
        },
        {
          key: 'hero',
          type: 'hero',
          label: 'Primary Homepage Banner',
          canHide: false,
          canReorder: false,
          fields: [
            {
              key: 'eyebrow',
              type: 'text',
              label: 'Banner Eyebrow',
              required: true,
              localized: true,
              maxLength: 80,
            },
            {
              key: 'heading',
              type: 'text',
              label: 'Primary Banner Heading',
              required: true,
              localized: true,
              maxLength: 140,
              typography: {
                fontFamilies: ['site-display', 'site-sans'],
                fontWeights: [500, 600, 700],
                fontSize: { min: 22, max: 52 },
                defaults: {
                  fontFamily: 'site-display',
                  fontWeight: 700,
                  fontSizeDesktop: 36,
                  fontSizeMobile: 24,
                },
              },
            },
            {
              key: 'subtitle',
              type: 'textarea',
              label: 'Primary Banner Subtitle',
              required: true,
              localized: true,
              maxLength: 360,
              typography: {
                fontFamilies: ['site-sans', 'site-display'],
                fontWeights: [400, 500, 600],
                fontSize: { min: 13, max: 24 },
                defaults: {
                  fontFamily: 'site-sans',
                  fontWeight: 400,
                  fontSizeDesktop: 16,
                  fontSizeMobile: 14,
                },
              },
            },
            {
              key: 'cta_label',
              type: 'text',
              label: 'Primary Banner Button',
              required: true,
              localized: true,
              maxLength: 50,
            },
            {
              key: 'secondary_label',
              type: 'text',
              label: 'Secondary Banner Button',
              required: true,
              localized: true,
              maxLength: 50,
            },
          ],
        },
        {
          key: 'series',
          type: 'series',
          label: 'Product Series Showcase Header',
          canHide: false,
          canReorder: false,
          fields: [
            {
              key: 'eyebrow',
              type: 'text',
              label: 'Series Eyebrow',
              required: true,
              localized: true,
              maxLength: 60,
            },
            {
              key: 'heading',
              type: 'text',
              label: 'Series Section Heading',
              required: true,
              localized: true,
              maxLength: 140,
              typography: {
                fontFamilies: ['site-display', 'site-sans'],
                fontWeights: [500, 600, 700],
                fontSize: { min: 22, max: 52 },
                defaults: {
                  fontFamily: 'site-display',
                  fontWeight: 700,
                  fontSizeDesktop: 36,
                  fontSizeMobile: 30,
                },
              },
            },
            {
              key: 'intro',
              type: 'textarea',
              label: 'Series Section Body Copy',
              required: true,
              localized: true,
              maxLength: 360,
              typography: {
                fontFamilies: ['site-sans', 'site-display'],
                fontWeights: [400, 500, 600],
                fontSize: { min: 13, max: 24 },
                defaults: {
                  fontFamily: 'site-sans',
                  fontWeight: 400,
                  fontSizeDesktop: 16,
                  fontSizeMobile: 16,
                },
              },
            },
          ],
        },
        {
          key: 'seo',
          type: 'seo',
          label: 'Homepage SEO',
          canHide: false,
          canReorder: false,
          fields: [
            {
              key: 'title',
              type: 'text',
              label: 'SEO Title',
              required: true,
              localized: true,
              maxLength: 90,
            },
            {
              key: 'description',
              type: 'textarea',
              label: 'SEO Description',
              required: true,
              localized: true,
              maxLength: 180,
            },
          ],
        },
      ],
    },
    {
      key: 'products',
      path: '/products',
      label: 'Products Catalog',
      modules: [
        {
          key: 'header',
          type: 'hero',
          label: 'Catalog Page Header',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'Page Title', required: true, localized: true, maxLength: 100 },
            { key: 'intro', type: 'textarea', label: 'Page Intro', required: true, localized: true, maxLength: 280 },
          ],
        },
        {
          key: 'seo',
          type: 'seo',
          label: 'Products SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
    {
      key: 'cases',
      path: '/cases',
      label: 'Cases & Applications',
      modules: [
        {
          key: 'seo',
          type: 'seo',
          label: 'Cases SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
    {
      key: 'manufacturing',
      path: '/manufacturing',
      label: 'Manufacturing',
      modules: [
        {
          key: 'seo',
          type: 'seo',
          label: 'Manufacturing SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
    {
      key: 'quality',
      path: '/quality',
      label: 'Quality & Certifications',
      modules: [
        {
          key: 'seo',
          type: 'seo',
          label: 'Quality SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
    {
      key: 'about',
      path: '/about',
      label: 'About Theolith',
      modules: [
        {
          key: 'seo',
          type: 'seo',
          label: 'About SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
    {
      key: 'news',
      path: '/news',
      label: 'News & Bulletins',
      modules: [
        {
          key: 'seo',
          type: 'seo',
          label: 'News SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
    {
      key: 'contact',
      path: '/contact',
      label: 'Contact & Sample Request',
      modules: [
        {
          key: 'seo',
          type: 'seo',
          label: 'Contact SEO',
          canHide: false,
          canReorder: false,
          fields: [
            { key: 'title', type: 'text', label: 'SEO Title', required: true, localized: true, maxLength: 90 },
            { key: 'description', type: 'textarea', label: 'SEO Description', required: true, localized: true, maxLength: 180 },
          ],
        },
      ],
    },
  ],
} as const

export const SITE_CONTENT_INITIAL_VALUES = {
  pages: {
    home: {
      order: ['navigation', 'hero', 'series', 'seo'],
      modules: {
        navigation: {
          hidden: false,
          values: {
            nav_link: { en: 'Navigation' },
            products: { en: 'Products' },
            cta_label: { en: 'Request Sample' },
          },
        },
        hero: {
          hidden: false,
          values: {
            eyebrow: { en: 'Inheritance & Innovative Polymer Solutions' },
            heading: { en: 'Engineered Stabilizers & Compounds Built for Demanding PVC Lines' },
            subtitle: {
              en: 'Heavy-metal-free Ca/Zn stabilizers, high-Vicat C-PVC & U-PVC compounds and granules, and TL-series lubricants formulated around your extruders, dies, and pressure-pipe specifications.',
            },
            cta_label: { en: 'Explore 6 Product Series' },
            secondary_label: { en: 'Request Lab Sample' },
          },
        },
        series: {
          hidden: false,
          values: {
            eyebrow: { en: 'Products' },
            heading: { en: 'Six product series, one formulation partner' },
            intro: {
              en: 'Select a polymer series aligned to your extrusion or injection line. Each formulation is tailored to your screw, die and performance spec.',
            },
          },
        },
        seo: {
          hidden: false,
          values: {
            title: { en: 'Theolith Functional Materials | Ca/Zn Stabilizers & C-PVC' },
            description: {
              en: 'Nanjing manufacturer of heavy-metal-free Ca/Zn stabilizers, C-PVC & U-PVC compounds and granules, and TL lubricants with joint pilot extrusion lab.',
            },
          },
        },
      },
    },
    products: {
      order: ['header', 'seo'],
      modules: {
        header: {
          hidden: false,
          values: {
            title: { en: 'Six product series for PVC processing' },
            intro: {
              en: 'Select a polymer series, then open any product group to review exact dosage, Heat Stability ratings and OD / weight ranges.',
            },
          },
        },
        seo: {
          hidden: false,
          values: {
            title: { en: 'PVC Additives, Ca/Zn Stabilizers & C-PVC Product Series' },
            description: {
              en: 'Explore 6 polymer additive & compound series across 13 product groups: C-PVC granules, C-PVC/U-PVC compounds, Ca/Zn stabilizers & TL lubricants.',
            },
          },
        },
      },
    },
    cases: {
      order: ['seo'],
      modules: {
        seo: {
          hidden: false,
          values: {
            title: { en: 'Cases & Three-Party Pilot Extrusion Cooperation' },
            description: {
              en: 'Inspect how pressure pipe, fire sprinkler, potable water, window profile, WPC/SPC board and cable lines qualify formulations with Theolith.',
            },
          },
        },
      },
    },
    manufacturing: {
      order: ['seo'],
      modules: {
        seo: {
          hidden: false,
          values: {
            title: { en: 'Nanjing Automated Facility | 5+7 Lines & 1,000 m2 Testing Lab' },
            description: {
              en: 'Tour Theolith 30,000 m2 Nanjing plant featuring 5 gravimetric compounding lines, 7 mixing-granulation lines, P1/P2 PLC control & testing lab.',
            },
          },
        },
      },
    },
    quality: {
      order: ['seo'],
      modules: {
        seo: {
          hidden: false,
          values: {
            title: { en: 'Quality & Compliance | ISO 9001, ISO 14001 & RoHS/REACH' },
            description: {
              en: 'Review all 8 individual quality governance records, heavy-metal-free TS & TG audits, batch COA release and third-party inspection readiness.',
            },
          },
        },
      },
    },
    about: {
      order: ['seo'],
      modules: {
        seo: {
          hidden: false,
          values: {
            title: { en: 'About Theolith Functional Materials | Founded 2021 in Nanjing' },
            description: {
              en: 'Founded January 14, 2021 at 9th Yelin Road, Nanjing: automated polymer additives and C-PVC/U-PVC compounding partner.',
            },
          },
        },
      },
    },
    news: {
      order: ['seo'],
      modules: {
        seo: {
          hidden: false,
          values: {
            title: { en: 'Technical Bulletins & Company News | Theolith Nanjing' },
            description: {
              en: 'Official polymer technical bulletins, application notes and corporate updates from Theolith Functional Materials (Jiangsu) Co., Ltd.',
            },
          },
        },
      },
    },
    contact: {
      order: ['seo'],
      modules: {
        seo: {
          hidden: false,
          values: {
            title: { en: 'Technical Consultation & <5 kg Sample Request | Theolith' },
            description: {
              en: 'Submit your extruder parameters and grade requirements for a free <5 kg evaluation sample within 7 days (buyer covers freight).',
            },
          },
        },
      },
    },
  },
}
