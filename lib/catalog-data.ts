import { L, t, type Localized } from "./i18n"

export type CategorySlug =
  | "cpvc-granules"
  | "cpvc-compounds"
  | "upvc-granules"
  | "upvc-compounds"
  | "cazn-stabilizers"
  | "tl-lubricants"

export interface Category {
  slug: CategorySlug
  name: Localized
  tagline: Localized
  image: string
  imageAlt: string
}

export interface GradeTable {
  title: string
  note?: string
  columns: string[]
  rows: string[][]
}

export interface ProductImage {
  src: string
  alt: string
}

export interface ProductGroup {
  slug: string
  category: CategorySlug
  name: Localized
  summary: Localized
  highlights: string[]
  applications: string[]
  images: ProductImage[]
  tables: GradeTable[]
}

export interface FlagshipGrade {
  grade: string
  groupSlug: string
  line: string
  badges: { label: string; value: string }[]
}

const R2 = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/theolith/products'

const gUrls = (folder: string, count: number, altPrefix: string): ProductImage[] =>
  Array.from({ length: count }, (_, idx) => ({
    src: `${R2}/${folder}/${String(idx + 1).padStart(2, '0')}.webp`,
    alt: `${altPrefix} specimen view ${idx + 1}`,
  }))

export const categories: Category[] = [
  {
    slug: 'cpvc-granules',
    name: L('C-PVC Granules'),
    tagline: L('Injection & extrusion C-PVC granules rated for heavy industrial flanges (>20 kg), civil water & fire fittings.'),
    image: `${R2}/cpvc-granules-industrial-fittings/01.webp`,
    imageAlt: 'Dark grey C-PVC industrial fitting and flange injection granules',
  },
  {
    slug: 'cpvc-compounds',
    name: L('C-PVC Compounds'),
    tagline: L('Powder dry-blend compounds covering OD >= 600 mm pressure pipes, drinking-water OD <= 160 mm, fire mains & 5–40 mm boards.'),
    image: `${R2}/cpvc-compounds-industrial-fire-boards/01.webp`,
    imageAlt: 'C-PVC industrial pressure pipe and board compound dry-blend powder',
  },
  {
    slug: 'upvc-granules',
    name: L('U-PVC Granules'),
    tagline: L('Non-transparent rigid fitting granules (white, grey, custom) and transparent / blue / purple clear-moulding grades.'),
    image: `${R2}/upvc-granules-rigid-industrial-fittings/01.webp`,
    imageAlt: 'Rigid white and grey U-PVC injection-moulding granules',
  },
  {
    slug: 'upvc-compounds',
    name: L('U-PVC Compounds & Packs'),
    tagline: L('Rigid & transparent U-PVC pipe/profile compounds, extrusion screw purging compounds & resin-free additive packs.'),
    image: `${R2}/upvc-compounds-pipe-profile-dryblend/01.webp`,
    imageAlt: 'U-PVC dry-blend pipe compound and screw purging formulation powder',
  },
  {
    slug: 'cazn-stabilizers',
    name: L('Ca/Zn Stabilizers (TS Series)'),
    tagline: L('Heavy-metal-free one-pack stabilizers (2.5–12.0 phr) for PVC/PVC-O pipes, window profiles, WPC/SPC boards & UL/GB/VDE cables.'),
    image: `${R2}/ca-zn-stabilizer-pipes-fittings/01.webp`,
    imageAlt: 'Heavy-metal-free TS-series Ca/Zn stabilizer fine powder in analytical dish',
  },
  {
    slug: 'tl-lubricants',
    name: L('TL Lubricants & Slip Agents'),
    tagline: L('Internal/external esters, paraffin, oxidized PE & composite wax systems for transparent/opaque PVC plus engineering plastic slip agents.'),
    image: `${R2}/tl-series-pvc-lubricants-slip-agents/01-v2.webp`,
    imageAlt: 'TL-series specialty polymer lubricant and slip agent formulation sample',
  },
]

export const productGroups: ProductGroup[] = [
  {
    slug: "cpvc-industrial-fitting-flange-granules",
    category: "cpvc-granules",
    name: L("C-PVC Granules: Industrial Fitting & Flange"),
    summary: L(
      "Four graded injection-moulding C-PVC granule tiers engineered for industrial chemical valves, flanges and thick-walled pressure fittings weighing from small parts up to >20 kg.",
    ),
    highlights: [
      "Heat stability rated 4.5 / 5 across all four industrial tiers",
      "Graded flow ladder targeting part weights from <5 kg up to >20 kg",
      "High corrosion resistance and high Vicat softening performance",
    ],
    applications: ["Industrial Pressure Pipe", "Transparent Fittings"],
    images: gUrls('cpvc-granules-industrial-fittings', 7, 'C-PVC industrial fitting & flange granules'),
    tables: [
      {
        title: "C-PVC Industrial Fitting & Flange Granule Specifications (Products Sheet TPB-25-002)",
        columns: ["Grade", "Form & Color", "Heat Stability", "Part Weight Class", "Primary Positioning"],
        rows: [
          ["FIT-CP9001-G", "Granule; Deep grey", "4.5 / 5", "Weight > 20 kg", "High-grade industrial fittings, heavy flanges & valves"],
          ["FIT-CP7001-G", "Granule; Deep grey", "4.5 / 5", "Weight > 10 kg", "High-grade medium-large industrial pipe fittings & valves"],
          ["FIT-CP5001-G", "Granule; Deep grey", "4.5 / 5", "Weight > 5 kg", "Normal-grade medium industrial chemical pipe fittings"],
          ["FIT-CP3001-G", "Granule; Deep grey", "4.5 / 5", "Small fittings", "Normal-grade small industrial pressure fittings"],
        ],
      },
    ],
  },
  {
    slug: "cpvc-civil-water-granules",
    category: "cpvc-granules",
    name: L("C-PVC Granules: Civil Water Supply"),
    summary: L(
      "Yellow/cream C-PVC injection-moulding granules engineered for civil hot-and-cold water plumbing fittings with clean flow and surface gloss.",
    ),
    highlights: [
      "Heat stability rated 4.5 / 5 for injection moulding safety margin",
      "Clean heavy-metal-free stabilization compatible with potable supply pipes",
      "Consistent mould-filling balance for threaded & socketed water fittings",
    ],
    applications: ["Potable Water"],
    images: gUrls('cpvc-granules-civil-water-fittings', 8, 'C-PVC potable water fitting granules'),
    tables: [
      {
        title: "C-PVC Civil Water Fitting Granule Specifications",
        columns: ["Grade", "Form & Color", "Heat Stability", "Part Class", "Primary Positioning"],
        rows: [
          ["FIT-CPD1120-C", "Granule; Yellow / cream", "4.5 / 5", "Small fittings", "Normal-grade civil hot-and-cold water supply fittings"],
        ],
      },
    ],
  },
  {
    slug: "cpvc-fire-protection-granules",
    category: "cpvc-granules",
    name: L("C-PVC Granules: Fire Protection"),
    summary: L(
      "Signature orange-coded C-PVC granules developed for fire sprinkler tees, elbows and fire-main connection fittings paired with TG-F115-OR pipes.",
    ),
    highlights: [
      "High chlorine content and inherent flame-retardant performance",
      "Heat stability 4.5 / 5 for clean weld-line strength during injection",
      "Color-matched with TG-F115-OR fire-main extrusion compounds",
    ],
    applications: ["Fire Sprinkler"],
    images: gUrls('cpvc-granules-fire-protection-fittings', 9, 'Orange C-PVC fire sprinkler fitting granules'),
    tables: [
      {
        title: "C-PVC Fire-Protection Granule Specifications",
        columns: ["Grade", "Form & Color", "Heat Stability", "Part Class", "Primary Positioning"],
        rows: [
          ["FIT-CPF2120-OR", "Granule; Orange", "4.5 / 5", "Small fittings", "Normal-grade fire sprinkler & fire-main connection fittings"],
        ],
      },
    ],
  },
  {
    slug: "cpvc-compound-industrial-fire-board",
    category: "cpvc-compounds",
    name: L("C-PVC Compounds: Industrial Pipe, Fire Main & Boards"),
    summary: L(
      "Pre-compounded C-PVC dry-blend powders across a full diameter and thickness ladder: industrial pipes from OD <200 mm to OD >= 600 mm, fire mains, and 5–40 mm sheets & boards.",
    ),
    highlights: [
      "Four OD tiers covering OD < 200 mm up to OD >= 600 mm pressure mains",
      "Dedicated high-chlorine / high-Vicat orange compound TG-F115-OR",
      "Sheet & structural board compounds spanning THK 5–20 mm and 20–40 mm",
    ],
    applications: ["Industrial Pressure Pipe", "Fire Sprinkler", "WPC/SPC Board"],
    images: gUrls('cpvc-compounds-industrial-fire-boards', 4, 'C-PVC industrial pipe, fire-main & board compounds'),
    tables: [
      {
        title: "C-PVC Industrial, Fire-Main & Sheet/Board Compound Specifications",
        columns: ["Grade", "Form & Color", "Heat Stability", "Size / Thickness Scope", "Primary Features"],
        rows: [
          ["TG-C610A-G", "Powder; Deep grey", "5.0 / 5", "Pipe OD >= 600 mm", "High-grade; large-diameter high-pressure industrial pipes"],
          ["TG-C460A-G", "Powder; Deep grey", "5.0 / 5", "400 mm <= OD <= 600 mm", "High-grade; medium-large high-pressure industrial pipes"],
          ["TG-C240A-G", "Powder; Deep grey", "5.0 / 5", "200 mm <= OD <= 400 mm", "High-grade; mid-range high-pressure industrial pipes"],
          ["TG-C110A-G", "Powder; Deep grey", "5.0 / 5", "Pipe OD < 200 mm", "Normal-grade; corrosion & weather resistance for industrial pipe"],
          ["TG-C110A-W", "Powder; White", "4.5 / 5", "Pipe OD < 200 mm", "Eco-grade; white high-pressure corrosion-resistant pipes"],
          ["TG-F115-OR", "Powder; Orange", "4.5 / 5", "High-pressure fire main", "High-grade; high chlorine & high Vicat fire-protection piping"],
          ["TG-B20 Series", "Powder; Custom Color", "5.0 / 5", "Sheet THK 5–20 mm", "Normal-grade; dimensional stability, rigidity & clean processing"],
          ["TG-B40 Series", "Powder; Custom Color", "5.0 / 5", "Board THK 20–40 mm", "High-grade; high Vicat & structural rigidity for thick boards"],
        ],
      },
    ],
  },
  {
    slug: "cpvc-compound-civil-potable-pipe",
    category: "cpvc-compounds",
    name: L("C-PVC Compounds: Civil Potable Pipe"),
    summary: L(
      "Heavy-metal-free C-PVC compounds engineered for potable hot-and-cold water piping, led by drinking-water grade TG-D101-C for pipes up to OD <= 160 mm.",
    ),
    highlights: [
      "TG-D101-C formulated for drinking-water regulations & high Vicat",
      "Smooth inner/outer pipe wall finish and strong weatherability",
      "Supplied as ready-to-extrude dry-blend powder with batch COA",
    ],
    applications: ["Potable Water"],
    images: gUrls('cpvc-compounds-civil-potable-pipe', 3, 'C-PVC civil potable water pipe compound'),
    tables: [
      {
        title: "C-PVC Potable & Civil Water Pipe Compound Specifications",
        columns: ["Grade", "Form & Color", "Heat Stability", "Size Scope", "Primary Features"],
        rows: [
          ["TG-D101-C", "Powder; Yellow", "4.5 / 5", "Water pipe OD <= 160 mm", "Normal-grade; complies with drinking water standards & high Vicat"],
          ["TG-C110A-W", "Powder; White", "4.5 / 5", "Water pipe OD < 200 mm", "Eco-grade; good corrosion resistance & weatherability"],
        ],
      },
    ],
  },
  {
    slug: "upvc-non-transparent-rigid-fittings",
    category: "upvc-granules",
    name: L("U-PVC Granules: Non-Transparent Rigid Fittings"),
    summary: L(
      "Opaque rigid U-PVC injection granules supplied in White, Grey and custom-matched shades, with ODM/OEM compounding and formulation co-development.",
    ),
    highlights: [
      "Standard industrial White and Grey plus spectrophotometer colour matching",
      "Available as finished granules or co-developed customer-specific compounds",
      "High dimensional accuracy and clean gate separation on multi-cavity moulds",
    ],
    applications: ["Industrial Pressure Pipe"],
    images: gUrls('upvc-granules-rigid-industrial-fittings', 5, 'U-PVC non-transparent rigid fitting granules'),
    tables: [
      {
        title: "U-PVC Non-Transparent Rigid Fitting Granule Options (Products Sheet p.6)",
        columns: ["Color Option", "Delivered Form", "Application Focus", "Engineering & Customization"],
        rows: [
          ["White", "Injection granule", "Non-transparent water & building rigid fittings", "Tailored MFI & impact balance for buyer mould"],
          ["Grey", "Injection granule", "Non-transparent industrial chemical fittings & valves", "Pressure-class tuned with ODM/OEM process support"],
          ["Custom Colors", "Injection granule", "Brand-coded pipe fittings, conduits & manifolds", "Color-matched to buyer sample; additive pack options available"],
        ],
      },
    ],
  },
  {
    slug: "upvc-transparent-tinted-fittings",
    category: "upvc-granules",
    name: L("U-PVC Granules: Transparent & Tinted Fittings"),
    summary: L(
      "Optical-clarity transparent, tinted blue, purple and custom-shaded U-PVC injection granules for chemical sight-glass unions, clear valves and display fittings.",
    ),
    highlights: [
      "Low haze and high optical light transmission with minimal yellowing",
      "Standard Clear, Blue and Purple tints plus custom colour matching",
      "Formulated alongside TL internal/external optical lubricants",
    ],
    applications: ["Transparent Fittings"],
    images: gUrls('upvc-granules-transparent-custom', 4, 'Transparent & tinted U-PVC fitting granules'),
    tables: [
      {
        title: "U-PVC Transparent & Tinted Fitting Granule Options (Products Sheet p.6)",
        columns: ["Color Option", "Delivered Form", "Application Focus", "Engineering & Customization"],
        rows: [
          ["Transparent", "Injection granule", "Sight-glass unions, clear couplings & chemical flow meters", "High clarity with balanced thermal window"],
          ["Blue Tint", "Injection granule", "Translucent blue industrial & cleanroom piping parts", "UV-stable translucent dye dispersion"],
          ["Purple Tint", "Injection granule", "Translucent violet specialty fittings & indicator housings", "Matched cleanly across pipe & fitting runs"],
          ["Custom Tint", "Injection granule", "OEM-coded transparent rigid parts", "Sample-matched shade; optional stabilizer-lube tuning"],
        ],
      },
    ],
  },
  {
    slug: "upvc-pipe-profile-dry-blend",
    category: "upvc-compounds",
    name: L("U-PVC Compounds, Purging Materials & Resin-Free Packs"),
    summary: L(
      "Dry-blend U-PVC compounds for rigid and transparent pipes/profiles, injection & extrusion screw purging compounds, and resin-free custom additive packs.",
    ),
    highlights: [
      "Covers both rigid industrial/profile and transparent clear-pipe extrusion",
      "Screw purging compounds remove carbonized residue on changeover",
      "Resin-free custom additive packs cut freight & raw-resin cost",
    ],
    applications: ["Industrial Pressure Pipe", "Window Profile", "Transparent Fittings"],
    images: gUrls('upvc-compounds-pipe-profile-dryblend', 3, 'U-PVC pipe dry-blend & screw purging compound'),
    tables: [
      {
        title: "U-PVC Compounds, Purging Systems & Additive-Pack Offerings",
        columns: ["Product Type", "Color Options", "Delivered Form", "Commercial & Process Value"],
        rows: [
          ["Industrial Rigid U-PVC Compound", "White; Grey; Custom", "Powder dry-blend / ODM", "Ready for rigid pipe, conduit and structural U-PVC extrusion"],
          ["Transparent U-PVC Compound", "Transparent; Blue; Purple; Custom", "Powder dry-blend", "Optically clear pipes, sight tubes and rigid clear profiles"],
          ["Screw Purging Compound", "Neutral carrier", "Modified functional compound", "Flushes injection barrels and twin/single-screw extruders between colour/material runs"],
          ["Resin-Free Custom Additive Pack", "Custom formulation", "One-pack powder", "Deconstructed or co-developed with no base resin to minimize buyer freight & compounding cost"],
        ],
      },
    ],
  },
  {
    slug: "cazn-pipes-fittings",
    category: "cazn-stabilizers",
    name: L("Ca/Zn Stabilizers: Pipes & Fittings (TS-7xxx / TS-6xxx)"),
    summary: L(
      "Fourteen heavy-metal-free Ca/Zn one-pack stabilizers spanning high-pressure PVC & large PVC-O pipes (TS-7100/720x/740x, 2.5–4.0 phr) and injection fittings (TS-610x/620x, 5.0–6.5 phr).",
    ),
    highlights: [
      "10 pipe grades (2.5–4.0 phr) including large-diameter PVC-O & electrical conduit",
      "4 fitting grades (5.0–6.5 phr) with up to 5.0 / 5 heat stability for thick flanges",
      "Low plate-out, high output rates & clean interior/exterior pipe finish",
    ],
    applications: ["Industrial Pressure Pipe", "Potable Water"],
    images: [...gUrls('ca-zn-stabilizer-pipes-fittings', 1, 'Ca/Zn pipe & fitting stabilizer'), ...gUrls('cpvc-compounds-civil-potable-pipe', 2, 'Pipe compounding powder blend')],
    tables: [
      {
        title: "TS-Series Ca/Zn Stabilizers for Pipes (Products Sheet p.1)",
        columns: ["Applications", "Grade", "Appearance", "Heat Stability", "Dosage (phr)", "Key Features"],
        rows: [
          ["PVC Water Pipe", "TS-7100B2", "Powder", "4.0 / 5", "3.0–4.0", "High-grade; high-pressure water pipes with OD >= 200 mm & large PVC-O pipes"],
          ["PVC Water Pipe", "TS-7100M1", "Powder", "3.5 / 5", "3.0–3.5", "Normal-grade; water pipes with OD < 200 mm"],
          ["PVC Water Pipe", "TS-7100H", "Powder", "3.0 / 5", "2.6–3.0", "For Chinese standard water pipes"],
          ["PVC Electrical Pipe", "TS-7207L", "Powder", "3.5 / 5", "2.8–3.2", "Low-lubrication formulation; for high-speed extrusion"],
          ["PVC Electrical Pipe", "TS-7208H", "Powder", "3.5 / 5", "3.0–3.6", "High-lubrication formulation; for high-speed extrusion"],
          ["PVC Drainage Pipe", "TS-7400", "Powder", "3.0 / 5", "2.8–3.2", "Low-filling formulation"],
          ["PVC Drainage Pipe", "TS-7401", "Powder", "3.0 / 5", "3.0–3.6", "High-filling formulation"],
          ["PVC Drainage Pipe", "TS-7403L", "Powder", "3.0 / 5", "2.8–3.2", "Low-lubrication formulation"],
          ["PVC Drainage Pipe", "TS-7404H", "Powder", "3.0 / 5", "2.5–3.0", "Non-lubrication formulation for custom external lube balance"],
          ["PVC Drainage Pipe", "TS-7216M", "Powder", "3.5 / 5", "3.0–3.5", "For Chinese standard drainage pipes"],
        ],
      },
      {
        title: "TS-Series Ca/Zn Stabilizers for Fittings (Products Sheet p.1)",
        columns: ["Applications", "Grade", "Appearance", "Heat Stability", "Dosage (phr)", "Key Features"],
        rows: [
          ["U-PVC Large Fitting", "TS-6101", "Powder", "5.0 / 5", "5.5–6.5", "High-grade; low filling; large fittings (flanges, valves) & large PVC-O fittings"],
          ["PVC Large Fitting", "TS-6109A", "Powder", "5.0 / 5", "5.5–6.5", "High-grade; low filling; high-pressure water fittings with OD >= 200 mm"],
          ["Drainage Fitting", "TS-6203", "Powder", "4.5 / 5", "5.0–6.0", "Normal-grade; drainage fittings with OD >= 200 mm"],
          ["Drainage Fitting", "TS-6204", "Powder", "4.0 / 5", "5.0–5.5", "Eco-grade; water fittings with OD < 200 mm"],
        ],
      },
    ],
  },
  {
    slug: "cazn-window-profile-edge-banding",
    category: "cazn-stabilizers",
    name: L("Ca/Zn Stabilizers: Window Profiles & Edge Banding (TS-5xxx)"),
    summary: L(
      "Five weathering-oriented Ca/Zn one-pack stabilizers engineered separately for parallel vs. conical twin-screw window profile lines and thick/thin furniture edge banding.",
    ),
    highlights: [
      "Explicit extruder matching: TS-5011 (parallel) & TS-5022 (conical twin-screw)",
      "Excellent initial colour, UV weatherability & impact strength retention",
      "Dedicated grades for high-filling profiles and thick/thin edge banding",
    ],
    applications: ["Window Profile"],
    images: [...gUrls('ca-zn-stabilizer-profiles-edge-banding', 1, 'Ca/Zn window profile & edge banding stabilizer'), ...gUrls('upvc-compounds-pipe-profile-dryblend', 2, 'Window profile dry-blend compound')],
    tables: [
      {
        title: "TS-Series Ca/Zn Stabilizers for Window Profiles & Edge Banding (Products Sheet p.2)",
        columns: ["Applications", "Grade", "Appearance", "Heat Stability", "Dosage (phr)", "Key Features"],
        rows: [
          ["Window Profiles", "TS-5011", "Powder", "4.0 / 5", "3.5–4.5", "Low-filling formulation; tuned for parallel twin-screw extruders"],
          ["Window Profiles", "TS-5022", "Powder", "4.0 / 5", "3.5–4.5", "Low-filling formulation; tuned for conical twin-screw extruders"],
          ["Window Profiles", "TS-5100E5", "Powder", "4.0 / 5", "4.0–5.0", "High-filling formulation with strong processing stability"],
          ["Thick Edge Banding", "TS-5210H", "Powder", "3.5 / 5", "4.0–5.0", "Advanced grade for thick edge banding & compact extruded trim profiles"],
          ["Thin Edge Banding", "TS-5301M", "Powder", "4.0 / 5", "5.0–6.0", "Standard grade for thin edge banding with smooth glossy finish"],
        ],
      },
    ],
  },
  {
    slug: "cazn-sheets-wpc-spc-boards",
    category: "cazn-stabilizers",
    name: L("Ca/Zn Stabilizers: Foamed Sheets, WPC & SPC Boards (TS-8x)"),
    summary: L(
      "TS-8x Ca/Zn one-packs (4.0–6.0 phr) built for uniform closed-cell foam structure, high mineral filler loading, optional impact toughening on WPC/SPC floors, and rigid industrial boards.",
    ),
    highlights: [
      "Dual TS-81 variants optimized for dark MDF/HDF vs. bright LDF/advertising boards",
      "TS-82 (WPC) & TS-83 (SPC) customizable with integrated toughening performance",
      "TS-85 Series handles wide non-foamed opaque industrial PVC boards",
    ],
    applications: ["WPC/SPC Board"],
    images: [...gUrls('ca-zn-stabilizer-sheets-wpc-spc-boards', 1, 'Ca/Zn foamed WPC/SPC board stabilizer'), ...gUrls('upvc-compounds-pipe-profile-dryblend', 2, 'Board compounding powder blend')],
    tables: [
      {
        title: "TS-Series Ca/Zn Stabilizers for Foamed Boards, Flooring & Industrial Sheet (Products Sheet p.3)",
        columns: ["Applications", "Grade", "Appearance", "Heat Stability", "Dosage (phr)", "Key Features"],
        rows: [
          ["Foamed Sheet & Board / WPC", "TS-81 Series (Dark/Wood)", "Powder", "3.5 / 5", "4.0–5.0", "Normal-grade; for MDF & HDF boards in wooden or deep shades"],
          ["Foamed Sheet & Board / WPC", "TS-81 Series (Light/Board)", "Powder", "4.0 / 5", "4.0–5.0", "Normal-grade; for LDF, advertising, bathroom, decorative & furniture boards"],
          ["WPC Flooring", "TS-82 Series", "Powder", "4.0 / 5", "4.5–6.0", "For WPC flooring; customizable with integrated toughening modifier"],
          ["SPC Flooring", "TS-83 Series", "Powder", "4.0 / 5", "4.5–6.0", "For high-filler SPC core; customizable with integrated toughening modifier"],
          ["Large Industrial Board", "TS-85 Series", "Powder", "4.0 / 5", "4.0–5.0", "Normal-grade; for large non-foamed non-transparent PVC boards"],
        ],
      },
    ],
  },
  {
    slug: "cazn-wires-cables",
    category: "cazn-stabilizers",
    name: L("Ca/Zn Stabilizers: Wires & Cables (TS-C Series)"),
    summary: L(
      "Ten heavy-metal-free Ca/Zn stabilizers covering GB 70–90°C, UL 70–105°C, VDE 90°C automotive harness (>=105°C), anti-patina transparent wire and crosslinked cables (1.0–12.0 phr).",
    ),
    highlights: [
      "Verified temperature tiers: 70–90°C, 90–105°C and >=105°C automotive grades",
      "Excellent pigment dispersion and low water absorption for electrical stability",
      "Dedicated TS-CT-201M (1.0–2.0 phr) prevents copper patina (aerugo) on clear cables",
    ],
    applications: ["Wire & Cable"],
    images: [...gUrls('ca-zn-stabilizer-wires-cables', 1, 'TS-C wire & cable Ca/Zn stabilizer'), ...gUrls('cpvc-compounds-industrial-fire-boards', 2, 'Cable compound powder blend')],
    tables: [
      {
        title: "TS-C Wire & Cable Ca/Zn Stabilizer Specifications (Products Sheet p.4)",
        columns: ["Temp Class", "Grade", "Appearance", "Dosage (phr)", "Target Standards & Features"],
        rows: [
          ["70–90°C", "TS-CG-703L", "Powder", "4.0–6.0", "GB 70°C–90°C general PVC insulation & sheathing cables"],
          ["70–90°C", "TS-CG-705L", "Powder", "4.0–6.0", "GB 70°C–90°C general PVC insulation & sheathing cables"],
          ["70–90°C", "TS-CG-707L", "Powder", "4.0–6.0", "GB 70°C–90°C general PVC insulation & sheathing cables"],
          ["70–90°C", "TS-CU-901L", "Powder", "4.0–6.0", "UL 70°C–90°C PVC wire & cable formulations"],
          ["70–90°C", "TS-CU-902L", "Powder", "4.0–6.0", "UL 70°C–90°C PVC wire & cable formulations"],
          ["90–105°C", "TS-CU-1002M", "Powder", "4.0–6.0", "GB 90°C (HI) / UL 90–105°C heat-resistant cable compounds"],
          ["90–105°C", "TS-CU-1003H", "Powder", "4.0–6.0", "GB 90°C (HI) / UL 90–105°C heat-resistant cable compounds"],
          [">= 105°C", "TS-CV-101E", "Powder", "5.0–10.0", "GB 90°C (HII) / VDE 90°C automotive wire & vehicle cable harness"],
          ["Transparent", "TS-CT-201M", "Powder", "1.0–2.0", "Transparent PVC wire preventing copper patina (aerugo) discoloration"],
          ["Crosslinked", "TS-CX-301M", "Powder", "7.0–12.0", "Formulated for radiation / chemical crosslinked PVC cables"],
        ],
      },
    ],
  },
  {
    slug: "tl-lubricants-slip-agents",
    category: "tl-lubricants",
    name: L("TL Series Polymer Lubricants & Engineering Slip Agents"),
    summary: L(
      "Twenty-three ester, paraffin, oxidized PE and composite wax systems divided into transparent PVC internal/external lubricants, non-transparent PVC systems, and engineering plastic slip agents.",
    ),
    highlights: [
      "12 optical grades (5 internal + 7 external) engineered for crystal-clear PVC",
      "8 non-transparent PVC internal/external & customizable compound lubricants",
      "3 specialized TL-8099 / TL-8658 / TL-8680 slip agents for engineering plastics",
    ],
    applications: ["Transparent Fittings", "Industrial Pressure Pipe", "Window Profile", "Wire & Cable"],
    images: [{ src: `${R2}/tl-series-pvc-lubricants-slip-agents/01-v2.webp`, alt: 'TL-series lubricant & engineering slip agent specimen view 1' }, ...gUrls('upvc-granules-transparent-custom', 2, 'Optical PVC clarity specimen')],
    tables: [
      {
        title: "Transparent PVC Lubricants (Also Applicable to Non-Transparent PVC)",
        columns: ["Category", "Grade", "Chemistry Base", "Functional Scope & Note"],
        rows: [
          ["Internal Lubricant", "TL-8004H, TL-8012, TL-8016L, TL-8038, TL-8060", "Esters & specialty polar internal systems", "Lower melt viscosity, cut internal shear heat & preserve optical clarity"],
          ["External Lubricant", "TL-8068, TL-8070S, TL-8078W, TL-8078H, TL-HOP-300, TL-LOP-29A, TL-LOP-15A", "Paraffin, oxidized wax & precision release waxes", "Reduce metal sticking, prevent plate-out/exudation & enhance gloss; usable in non-transparent PVC too"],
        ],
      },
      {
        title: "Non-Transparent PVC & Engineering Plastic Slip Agents (Products Sheet p.7)",
        columns: ["Category", "Grade", "Chemistry Base", "Functional Scope & Note"],
        rows: [
          ["Internal & External Lubricant", "TL-8032, TL-8050", "Dual-balance ester/wax system", "Balanced early fusion & release for rigid pipe, profile & fitting extrusion"],
          ["External Lubricant", "TL-GT110, TL-EX130, TL-CEX-0040, TL-CEX-3A", "Paraffin / oxidized PE / synthetic waxes", "Late-fusion release control across high-output rigid & filled PVC lines"],
          ["Compound Lubricant", "TL-CEX-8022, TL-CEX-6880", "Multi-component composite wax pack", "One-pack lubricant convenience; custom-compounded to exact production line requirements"],
          ["Slip Agent (Engineering Plastics)", "TL-8099, TL-8658, TL-8680", "High-purity organic/amide slip system", "Lowers coefficient of friction & improves mould release for engineering polymers"],
        ],
      },
    ],
  },
]

export const flagshipGrades: FlagshipGrade[] = [
  {
    grade: "FIT-CP9001-G",
    groupSlug: "cpvc-industrial-fitting-flange-granules",
    line: "High-grade deep-grey C-PVC injection granule for heavy industrial flanges & valves (>20 kg).",
    badges: [
      { label: "Heat Stability", value: "4.5 / 5" },
      { label: "Part Weight", value: "> 20 kg" },
    ],
  },
  {
    grade: "TG-C610A-G",
    groupSlug: "cpvc-compound-industrial-fire-board",
    line: "Top-tier C-PVC powder compound for large-diameter high-pressure industrial pipe (OD >= 600 mm).",
    badges: [
      { label: "Heat Stability", value: "5.0 / 5" },
      { label: "Pipe OD", value: ">= 600 mm" },
    ],
  },
  {
    grade: "TG-D101-C",
    groupSlug: "cpvc-compound-civil-potable-pipe",
    line: "Heavy-metal-free yellow C-PVC compound aligned with drinking-water pipe standards (OD <= 160 mm).",
    badges: [
      { label: "Heat Stability", value: "4.5 / 5" },
      { label: "Pipe OD", value: "<= 160 mm" },
    ],
  },
  {
    grade: "TS-7100B2",
    groupSlug: "cazn-pipes-fittings",
    line: "High-grade Ca/Zn one-pack stabilizer for high-pressure water pipe (OD >= 200 mm) & large PVC-O pipe.",
    badges: [
      { label: "Dosage", value: "3.0–4.0 phr" },
      { label: "Heat Stability", value: "4.0 / 5" },
    ],
  },
  {
    grade: "TS-CV-101E",
    groupSlug: "cazn-wires-cables",
    line: "High-temp >=105°C Ca/Zn stabilizer for GB 90°C(HII) / VDE 90°C automotive & vehicle cables.",
    badges: [
      { label: "Dosage", value: "5.0–10.0 phr" },
      { label: "Temp Class", value: ">= 105°C" },
    ],
  },
  {
    grade: "TL-8004H",
    groupSlug: "tl-lubricants-slip-agents",
    line: "Internal optical lubricant for transparent PVC processing, cutting shear heat & exudation.",
    badges: [
      { label: "Role", value: "Internal" },
      { label: "Target", value: "Optical PVC" },
    ],
  },
]

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
export const getGroup = (slug: string) => productGroups.find((g) => g.slug === slug)
export const groupsByCategory = (slug: CategorySlug) => productGroups.filter((g) => g.category === slug)

export interface GradeIndexEntry {
  grade: string
  groupSlug: string
  groupName: string
  category: CategorySlug
  applications: string[]
}

// Parse individual grade tokens cleanly across single-code and multi-code rows
export const gradeIndex: GradeIndexEntry[] = productGroups.flatMap((group) =>
  group.tables.flatMap((table) => {
    const colIdx = table.columns.findIndex((c) => /^Grade$/i.test(c))
    if (colIdx === -1) return []
    return table.rows.flatMap((row) =>
      row[colIdx]
        .split(/,\s*/)
        .map((code) => code.trim())
        .filter(Boolean)
        .map((grade) => ({
          grade,
          groupSlug: group.slug,
          groupName: t(group.name),
          category: group.category,
          applications: group.applications,
        })),
    )
  }),
)

export const applicationOptions = [
  "Industrial Pressure Pipe",
  "Fire Sprinkler",
  "Potable Water",
  "Window Profile",
  "WPC/SPC Board",
  "Wire & Cable",
  "Transparent Fittings",
]

export const confidentialityNote =
  "Listed Heat Stability, Dosage (phr) and OD/Weight operating windows come directly from verified Theolith 2025/06 product sheets. Process-specific melt viscosity, torque profiles and tooling adjustments are fine-tuned against your extruder & die set during free <5 kg sample testing and Three-Party Pilot trials, and shipped under batch COA."
