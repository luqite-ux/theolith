export const company = {
  brand: "Theolith",
  legalName: "Theolith Functional Materials (Jiangsu) Co., Ltd.",
  tel: "025-57888832",
  telHref: "tel:+862557888832",
  hotline: "400-633-6919",
  hotlineHref: "tel:4006336919",
  email: "sales@theolith.net",
  addressEn: "9th Yelin Road, Gaochun District, Nanjing City, China",
  founded: "January 14, 2021",
}

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", mega: true },
  { label: "Cases", href: "/cases" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Quality", href: "/quality" },
  { label: "About", href: "/about" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
]

export interface HeroSlide {
  id: string
  image: string
  alt: string
  copySide: "left" | "right"
  verticalAlign: "center" | "top" | "band"
  compact?: boolean
  objectPositionDesktop: string
  objectPositionMobile: string
  eyebrow: string
  headline: string
  supportingCopy: string
  ctaLabel: string
  ctaHref: string
  secondaryLabel: string
  secondaryHref: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: "polymer-matrix",
    image: "/images/hero/slide-1.jpg",
    alt: "Molecular model and glass laboratory with a spiral of polymer pellets",
    copySide: "left",
    verticalAlign: "center",
    objectPositionDesktop: "50% 50%",
    objectPositionMobile: "75% 50%",
    eyebrow: "Inheritance & Innovative Polymer Solutions",
    headline: "Engineered Stabilizers & Compounds Built for Demanding PVC Lines",
    supportingCopy:
      "Heavy-metal-free Ca/Zn stabilizers, high-Vicat C-PVC & U-PVC compounds and granules, and TL-series lubricants formulated around your extruders, dies, and pressure-pipe specifications.",
    ctaLabel: "Explore 6 Product Series",
    ctaHref: "/products",
    secondaryLabel: "Request Lab Sample",
    secondaryHref: "/contact",
  },
  {
    id: "testing-center",
    image: "/images/hero/slide-2.jpg",
    alt: "Microscope, glass reactor and analytical instruments in a testing laboratory",
    copySide: "left",
    verticalAlign: "band",
    compact: true,
    objectPositionDesktop: "50% 50%",
    objectPositionMobile: "75% 50%",
    eyebrow: "ISO 9001 & ISO 14001 Managed Testing",
    headline: "1,000 m² Testing Center & Joint Pilot Extrusion Lab",
    supportingCopy:
      "Torque rheometer verification, lot COA release, and Three-Party Consultation uniting Theolith chemists, your engineers, and extruder specialists.",
    ctaLabel: "Explore Pilot Workshop & Cases",
    ctaHref: "/cases",
    secondaryLabel: "Quality & Certifications",
    secondaryHref: "/quality",
  },
  {
    id: "manufacturing",
    image: "/images/hero/slide-3.jpg",
    alt: "Stainless steel dosing silos and extruder with a ribbon of coloured pellets",
    copySide: "left",
    verticalAlign: "top",
    objectPositionDesktop: "50% 50%",
    objectPositionMobile: "75% 50%",
    eyebrow: "30,000 m² Nanjing Automated Facility",
    headline: "5 Compounding + 7 Granulation Lines with 14–15 Day Lead Time",
    supportingCopy:
      "PLC-monitored gravimetric feeding across our Nanjing campus with P1/P2 automated weighing control and end-to-end raw-to-finished lot traceability.",
    ctaLabel: "Request Technical Consultation",
    ctaHref: "/contact",
    secondaryLabel: "Tour Production Facility",
    secondaryHref: "/manufacturing",
  },
]

export const kpis = [
  { value: 30000, suffix: " m²", label: "Nanjing factory", note: "Established January 2021" },
  { value: 1000, suffix: " m²", label: "R&D and testing center", note: "Analytical & pilot conversion" },
  { value: 5, plus: 7, suffix: "", label: "Compounding + granulation lines", note: "Automated PLC dosing & control" },
  { value: 15, suffix: " days", label: "Standard bulk lead time", note: "14–15 days bulk; free <5 kg sample (7 days, buyer freight)" },
]

export interface ApplicationTile {
  id: string
  title: string
  sector: string
  summary: string
  detail: string
  workflowNote: string
  grades: string[]
  href: string
  span: string
}

export const applicationTiles: ApplicationTile[] = [
  {
    id: "pressure-pipe",
    title: "Industrial Pressure Pipe & Heavy Flanges",
    sector: "Chemical & Process Piping",
    summary: "High-Vicat C-PVC & U-PVC pipe compounds (up to OD >= 600 mm) and valve/flange granules.",
    detail:
      "Process-pipe manufacturers share screw geometry, die set, wall-thickness schedule and OD target (from < 200 mm up to OD >= 600 mm). We tailor the compound or Ca/Zn pack, then run joint validation on the co-located conical/parallel twin-screw pilot extruder before scheduling bulk lots.",
    workflowNote: "Three-Party Pilot: buyer process engineer + Theolith chemist + extruder OEM technician",
    grades: ["TG-C610A-G", "TG-C460A-G", "FIT-CP9001-G", "TS-7100B2", "TS-6101"],
    href: "/products?category=cpvc-compounds",
    span: "lg:col-span-2",
  },
  {
    id: "fire-sprinkler",
    title: "Fire Sprinkler & Fire Main Systems",
    sector: "Fire Protection Infrastructure",
    summary: "High-chlorine, high-Vicat orange C-PVC compounds and injection fitting granules.",
    detail:
      "Fire-protection pipe extruders and fitting moulders co-qualify orange C-PVC powder and granule pairs so main piping and branched fittings hold consistent flame retardancy, colour match and processing window.",
    workflowNote: "Paired compound + fitting granule qualification",
    grades: ["TG-F115-OR", "FIT-CPF2120-OR"],
    href: "/products/cpvc-fire-protection-granules",
    span: "",
  },
  {
    id: "potable",
    title: "Potable Hot & Cold Water Plumbing",
    sector: "Civil Water Supply",
    summary: "Heavy-metal-free C-PVC & U-PVC systems engineered for drinking-water contact.",
    detail:
      "Civil pipe makers qualify TG-D101-C (OD <= 160 mm) and FIT-CPD1120-C on surface gloss, Vicat heat resistance, long-term corrosion stability and lot-level COA documentation.",
    workflowNote: "Drinking-water line trial + RoHS/REACH heavy-metal-free verification",
    grades: ["TG-D101-C", "TG-C110A-W", "FIT-CPD1120-C", "TS-7100M1"],
    href: "/products/cpvc-compound-civil-potable-pipe",
    span: "",
  },
  {
    id: "profile",
    title: "Window Profiles & Edge Banding",
    sector: "Building Doors, Windows & Furniture",
    summary: "Parallel/conical twin-screw stabilizer systems for weatherable profiles and ABS/PVC edge banding.",
    detail:
      "Profile and trim extruders optimize parallel (TS-5011) or conical (TS-5022) twin-screw formulations to balance initial colour, long-term colour fastness, impact strength and low die-lip plate-out.",
    workflowNote: "Low-filling & high-filling Ca/Zn customization per screw type",
    grades: ["TS-5011", "TS-5022", "TS-5100E5", "TS-5210H", "TS-5301M"],
    href: "/products/cazn-window-profile-edge-banding",
    span: "",
  },
  {
    id: "wpc-spc",
    title: "WPC / SPC Flooring & Foamed Boards",
    sector: "Flooring, Decorative & Industrial Sheet",
    summary: "Cell-stable stabilizers and optional toughening modification for high-filler WPC/SPC lines.",
    detail:
      "Board and rigid-flooring plants producing MDF/HDF dark wood tones, LDF advertising sheets, SPC locked planks or industrial panels collaborate with us on steady cell structure and optional toughener packages.",
    workflowNote: "Foamed cell-structure tuning & plate-out mitigation",
    grades: ["TS-81 Series", "TS-82 Series", "TS-83 Series", "TS-85 Series", "TG-B40 Series"],
    href: "/products/cazn-sheets-wpc-spc-boards",
    span: "",
  },
  {
    id: "wire-cable",
    title: "Wire, Cable & Transparent Engineering Parts",
    sector: "Power, Automotive, UL/GB/VDE & Optical PVC",
    summary: "70°C to >=105°C insulation/sheathing stabilizers, low-migration copper-patina blockers, and optical lubricants.",
    detail:
      "Cable compounders covering GB 70–90°C, UL 70–105°C, VDE 90°C automotive harness, transparent copper-shielded jackets and crosslinked formulations work alongside our analytical lab to achieve low water absorption and crisp extrusion finish.",
    workflowNote: "Temperature-class Ca/Zn stabilization + optical internal/external lube tuning",
    grades: ["TS-CV-101E", "TS-CG-703L", "TS-CU-1002M", "TS-CT-201M", "TL-8004H"],
    href: "/products/cazn-wires-cables",
    span: "lg:col-span-2",
  },
]

export interface FacilityZone {
  id: string
  step: string
  title: string
  metric: string
  body: string
  image: string
  alt: string
}

export const facilityZones: FacilityZone[] = [
  {
    id: "lab",
    step: "Zone 1",
    title: "1,000 m² Analytical Formulation Lab",
    metric: "Lab to ton-scale conversion",
    body: "Chemists evaluate torque rheometry, static thermal stability, Vicat resistance and colour hold in a dedicated 1,000 m² testing center before moving into scale-up trials.",
    image: "/images/facility/rd-lab.jpg",
    alt: "Technician operating a laboratory extruder control panel",
  },
  {
    id: "plc",
    step: "Zone 2",
    title: "P1 / P2 PLC-Controlled Gravimetric Mixing",
    metric: "5 compounding + 7 granulation lines",
    body: "Five automated gravimetric dosing compounding lines and seven mixing-granulation lines operate from P1 and P2 PLC control cabinets, tying every weighed charge to its production batch record.",
    image: "/images/facility/plc-control.jpg",
    alt: "Operator at the P1 and P2 PLC control cabinets",
  },
  {
    id: "pilot",
    step: "Zone 3",
    title: "Co-Located Pilot Extrusion & Molding Workshop",
    metric: "Conical / Parallel Twin & Single-Screw",
    body: "Established inside the same campus alongside an extruder equipment manufacturer so your engineers, Theolith chemists and machine specialists solve melt flow, die balance and screw matching on the spot.",
    image: "/images/facility/pilot-extrusion.jpg",
    alt: "Operator drawing a white pipe from a pilot extrusion line",
  },
  {
    id: "dispatch",
    step: "Zone 4",
    title: "Batch COA Release & FCL Export Dispatch",
    metric: "14–15 day standard bulk delivery",
    body: "Qualified production lots are cleared against TDS and COA parameters, packaged in branded woven bags across the 30,000 m² Nanjing campus, and loaded for FCL FOB or CIF shipment.",
    image: "/images/facility/campus.jpg",
    alt: "Theolith factory building at the Nanjing campus",
  },
]

export interface QualityCard {
  id: string
  code: string
  tag: string
  title: string
  scope: string
  availability: string
  body: string
}

export const qualityCards: QualityCard[] = [
  {
    id: "iso-9001",
    code: "QMS-9001",
    tag: "Management System",
    title: "ISO 9001 Quality Management System",
    scope: "Raw material intake, PLC batch dosing, in-process monitoring & final lot release",
    availability: "Registry copy available upon formal inquiry",
    body: "Structured quality governance across Nanjing formulation engineering, gravimetric compounding lines and batch inspection prior to warehouse release.",
  },
  {
    id: "iso-14001",
    code: "EMS-14001",
    tag: "Environmental System",
    title: "ISO 14001 Environmental Management System",
    scope: "Clean production transformation, emission control & heavy-metal-free operations",
    availability: "Registry copy available upon formal inquiry",
    body: "Environmental management covering energy efficiency, waste minimization and strict exclusion of lead, cadmium and banned heavy-metal stabilizers.",
  },
  {
    id: "rohs-reach",
    code: "CHEM-SCREEN",
    tag: "Substance Testing",
    title: "RoHS & REACH Heavy-Metal-Free Verification",
    scope: "TS Ca/Zn stabilizer systems and heavy-metal-free compounds",
    availability: "Third-party testing arranged per buyer specification",
    body: "All TS-series Ca/Zn stabilizers eliminate lead and harmful heavy-metal salts; third-party RoHS and REACH SVHC laboratory testing is arranged on buyer request.",
  },
  {
    id: "potable-spec",
    code: "TG-D101-C",
    tag: "Grade Compliance",
    title: "Potable Drinking-Water Grade Alignment (TG-D101-C)",
    scope: "C-PVC compounds for civil hot-and-cold water supply pipes (OD <= 160 mm)",
    availability: "Grade TDS & formulation compliance brief on request",
    body: "TG-D101-C is specifically formulated without heavy-metal additives to comply with drinking-water piping requirements alongside high Vicat performance.",
  },
  {
    id: "batch-coa-tds",
    code: "LOT-COA/TDS",
    tag: "Lot Traceability",
    title: "Batch COA & Grade Technical Data Sheet Release",
    scope: "100% shipment lot traceability tied to PLC batch IDs",
    availability: "Shipped with every confirmed bulk & sample dispatch",
    body: "Every shipment includes lot-matched Certificate of Analysis (COA) values aligned against targets verified during the evaluation sample qualification stage.",
  },
  {
    id: "third-party-insp",
    code: "PSI-READY",
    tag: "Inspection Protocol",
    title: "Third-Party Pre-Shipment Inspection Readiness",
    scope: "Independent agency lot sampling, weight check & container verification",
    availability: "Scheduled prior to FOB/CIF vessel loading",
    body: "Independent pre-shipment inspection teams are welcomed at our Nanjing warehouse for lot sampling and packaging checks ahead of FCL export dispatch.",
  },
  {
    id: "sample-qualification",
    code: "LAB-SAMPLE",
    tag: "Sample Protocol",
    title: "Free <5 kg Evaluation Sample Dispatch (<=7 Days)",
    scope: "Laboratory bench verification & single/twin-screw pre-qualification",
    availability: "Samples <5 kg free of charge; buyer covers freight",
    body: "Procurement and process teams evaluate matched samples under 5 kg within 7 days; bulk production is held strictly to the metrics confirmed at sample approval.",
  },
  {
    id: "custom-nda-rd",
    code: "ODM/DECON",
    tag: "Technical Confidentiality",
    title: "Resin-Free Additive Pack & Reference Deconstruction",
    scope: "Confidential reverse-formulation & OEM/ODM compounding",
    availability: "Governed by bilateral confidentiality terms",
    body: "Buyers seeking cost reduction can supply a reference sample or resin spec for laboratory deconstruction and resin-free additive pack development under NDA.",
  },
]

export const homeQualityCards: QualityCard[] = qualityCards.slice(0, 6)

export interface PilotStage {
  step: string
  role: string
  title: string
  detail: string
}

export const pilotConsultationSteps: PilotStage[] = [
  {
    step: "01",
    role: "Buyer Engineering",
    title: "Share Extruder, Die & Target Spec",
    detail: "Provide your screw configuration, pipe OD / board thickness / cable temp rating, resin K-value and target standards (GB, UL, VDE or potable water).",
  },
  {
    step: "02",
    role: "Theolith R&D Lab",
    title: "Benchmarking & Sample Dispatch (<5 kg)",
    detail: "Our 1,000 m² testing center screens thermal stability and torque curves before dispatching a free <5 kg laboratory sample within 7 days.",
  },
  {
    step: "03",
    role: "Three-Party Pilot Plant",
    title: "Joint On-Line Extrusion Verification",
    detail: "Your engineers, our chemists and co-located extruder OEM technicians run real conical/parallel twin-screw or single-screw trials on site.",
  },
  {
    step: "04",
    role: "PLC Mass Production",
    title: "Locked Formulation & Lot-Controlled FCL Delivery",
    detail: "Confirmed targets lock directly into our P1/P2 PLC recipes for bulk fulfillment within 14–15 days, backed by batch COA and third-party inspection readiness.",
  },
]

export interface FaqGroup {
  title: string
  items: { q: string; a: string }[]
}

export const faqGroups: FaqGroup[] = [
  {
    title: "Formulation & Customization",
    items: [
      {
        q: "Can you tailor a compound or stabilizer grade to our extruder and die?",
        a: "Yes. Formulations are adapted to your equipment, screw design, die tooling, processing temperature and target mechanical specs, then verified in our lab and co-located pilot workshop.",
      },
      {
        q: "Do you develop resin-free additive packs or analyze reference samples?",
        a: "Yes. We deconstruct buyer-provided reference samples to develop resin-free composite additive packs so your plant can compound with locally sourced resin and reduce landed cost.",
      },
      {
        q: "Are the Ca/Zn stabilizers completely free of heavy metals?",
        a: "Yes. Our TS-series Ca/Zn stabilizers contain zero lead, cadmium or toxic heavy-metal salts, and third-party RoHS or REACH testing can be arranged upon request.",
      },
    ],
  },
  {
    title: "Samples & Technical Qualification (<5 kg / 7 Days)",
    items: [
      {
        q: "Are evaluation samples free and how fast do they ship?",
        a: "Laboratory evaluation samples under 5 kg are provided free of charge (buyer covers freight) and are dispatched within 7 days of confirmed technical specification.",
      },
      {
        q: "Do bulk production lots match the approved sample performance?",
        a: "Yes. Quantitative inspection indices confirmed at sample approval become the outgoing batch release benchmark on every commercial shipment COA.",
      },
      {
        q: "Can our process engineers attend pilot extrusion trials?",
        a: "Yes. Our Three-Party Consultation brings your engineering team, Theolith formulators and co-located extruder specialists onto the same pilot line.",
      },
    ],
  },
  {
    title: "MOQ, Pricing & Trade Terms (FCL / FOB / CIF)",
    items: [
      {
        q: "What order volume and shipping terms do you recommend?",
        a: "Once laboratory samples pass qualification, we recommend Full Container Load (FCL) orders under FOB or CIF terms to optimize unit freight cost. Long-term annual supply agreements with tiered volume pricing are supported.",
      },
      {
        q: "Why do prices adjust across periods?",
        a: "Polymer additives and resin feedstock markets move dynamically with raw material costs and foreign exchange rates; written quotations confirm firm current-period pricing per tonnage tier.",
      },
    ],
  },
  {
    title: "Manufacturing Capacity & Quality Control (ISO 9001 / 14–15 Days)",
    items: [
      {
        q: "What is your standard production lead time and rush capability?",
        a: "Standard bulk production lead time is 14 to 15 days across our 5 gravimetric compounding lines and 7 granulation lines; schedule stability is high and expedited requests are reviewed case-by-case.",
      },
      {
        q: "What quality documentation and third-party inspection apply?",
        a: "Operations run under ISO 9001 quality management and ISO 14001 environmental management. Batch COAs, grade TDS documents, progress updates and third-party pre-shipment inspections are fully supported.",
      },
    ],
  },
]

export const aboutMilestonesAndPillars = [
  {
    code: "01",
    title: "Foundation & Nanjing Campus",
    body: "Founded on January 14, 2021 in Gaochun Economic Development Zone, Nanjing (9th Yelin Road), uniting basic polymer research, structural formulation design and automated production on a 30,000 m² industrial site.",
  },
  {
    code: "02",
    title: "Integrated Innovation Architecture",
    body: "Backed by a 1,000 m² international-standard raw material R&D and analytical testing center paired with a joint pilot conversion platform for rapid transition from bench concept to ten-thousand-ton production scale.",
  },
  {
    code: "03",
    title: "Clean Manufacturing & ISO 14001 Sustainability",
    body: "Clean production retrofits reduce energy consumption and emissions across our automated gravimetric compounding lines while eliminating heavy-metal stabilizer chemistry across the value chain.",
  },
  {
    code: "04",
    title: "Industry–University–Research Talent & Fair Workplace",
    body: "We maintain an equitable, inclusive and safe workplace while collaborating across industry, academia and extrusion equipment specialists to serve complex polymer conversion lines.",
  },
]

export const productTaxonomyOverview = [
  { code: "TS Series", title: "Ca/Zn Stabilizers", detail: "Lead-free & heavy-metal-free thermal stabilizers for PVC pipes, fittings, profiles, boards & cables", href: "/products?category=cazn-stabilizers" },
  { code: "TG Series", title: "C-PVC & U-PVC Compounds & Granules", detail: "Tailored extrusion compounds & injection granules for pressure, potable, fire-main & industrial fittings", href: "/products?category=cpvc-granules" },
  { code: "TL Series", title: "Lubricants & Slip Agents", detail: "Ester, paraffin, oxidized PE & composite wax internal/external systems + engineering plastic slip agents", href: "/products?category=tl-lubricants" },
  { code: "TC Series", title: "Modified Polymers", detail: "Custom toughness, weatherability and heat-deflection polymer modification packages tailored to buyer moulds", href: "/contact?product=tc-modified-polymer" },
  { code: "TM Series", title: "Functional Masterbatches", detail: "Tailored carrier masterbatches and multi-scenario dispersion packages", href: "/contact?product=tm-functional-masterbatch" },
  { code: "TA Series & Purging", title: "Specialty Additives & Purging Compounds", detail: "Screw purging compounds for injection/extrusion barrel cleaning and resin-free custom additive packs", href: "/products/upvc-pipe-profile-dry-blend" },
]
