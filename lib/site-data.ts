export const R2_BASE = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/theolith'

export const R2_BRAND = {
  logo: `${R2_BASE}/brand/theolith-logo.png`,
  logoCompact: `${R2_BASE}/brand/theolith-logo-compact.png`,
  faviconIco: `${R2_BASE}/brand/favicon.ico`,
  iconPng: `${R2_BASE}/brand/icon.png`,
  appleIconPng: `${R2_BASE}/brand/apple-icon.png`,
}

export const company = {
  brand: 'Theolith',
  legalName: 'Theolith Functional Materials (Jiangsu) Co., Ltd.',
  tel: '025-57888832',
  telHref: 'tel:+862557888832',
  hotline: '400-633-6919',
  hotlineHref: 'tel:4006336919',
  email: 'info@theolithpolymer.com',
  addressEn: '9th Yelin Road, Gaochun District, Nanjing City, China',
  founded: 'January 14, 2021',
}

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', mega: true },
  { label: 'Cases', href: '/cases' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Quality', href: '/quality' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]

export interface HeroSlide {
  id: string
  image: string
  alt: string
  copySide: 'left' | 'right'
  verticalAlign: 'center' | 'top' | 'band'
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
    id: 'polymer-matrix',
    image: `${R2_BASE}/hero/slide-1-real-v1.webp`,
    alt: 'Twin-screw extrusion and granulation line inside Theolith Nanjing manufacturing workshop',
    copySide: 'left',
    verticalAlign: 'center',
    objectPositionDesktop: '50% 50%',
    objectPositionMobile: '68% 50%',
    eyebrow: 'Inheritance & Innovative Polymer Solutions',
    headline: 'Engineered PVC Stabilizers & CPVC/UPVC Compounds Built for Demanding Lines',
    supportingCopy:
      'Heavy-metal-free Ca/Zn PVC stabilizers and high-Vicat CPVC/UPVC compounds and granules formulated around your extruders, dies, and pressure-pipe specifications.',
    ctaLabel: 'Explore 5 Product Series',
    ctaHref: '/products',
    secondaryLabel: 'Request Lab Sample',
    secondaryHref: '/contact',
  },
  {
    id: 'testing-center',
    image: `${R2_BASE}/hero/slide-2-real-v1.webp`,
    alt: 'Formulation engineer running analytical testing inside the Theolith 1,000 m2 laboratory',
    copySide: 'left',
    verticalAlign: 'center',
    objectPositionDesktop: '50% 50%',
    objectPositionMobile: '68% 50%',
    eyebrow: 'ISO 9001 & ISO 14001 Managed Testing',
    headline: '1,000 m2 Testing Center & Joint Pilot Extrusion Lab',
    supportingCopy:
      'Torque rheometer verification, lot COA release, and Three-Party Consultation uniting Theolith chemists, your engineers, and extruder specialists.',
    ctaLabel: 'Explore Pilot Workshop & Cases',
    ctaHref: '/cases',
    secondaryLabel: 'Quality & Certifications',
    secondaryHref: '/quality',
  },
  {
    id: 'manufacturing',
    image: `${R2_BASE}/hero/slide-3-real-v1.webp`,
    alt: 'Theolith Functional Materials 30,000 m2 automated manufacturing plant exterior in Nanjing',
    copySide: 'left',
    verticalAlign: 'center',
    objectPositionDesktop: '50% 50%',
    objectPositionMobile: '45% 50%',
    eyebrow: '30,000 m2 Nanjing Automated Facility',
    headline: '5 CPVC/UPVC Compounding + 7 Granulation Lines with 14–15 Day Lead Time',
    supportingCopy:
      'PLC-monitored gravimetric feeding across our Nanjing campus with P1/P2 automated weighing control and end-to-end raw-to-finished lot traceability.',
    ctaLabel: 'Request Technical Consultation',
    ctaHref: '/contact',
    secondaryLabel: 'Tour Production Facility',
    secondaryHref: '/manufacturing',
  },
]

export const kpis = [
  { value: 30000, suffix: ' m2', label: 'Nanjing factory', note: 'Established January 2021' },
  { value: 1000, suffix: ' m2', label: 'R&D and testing center', note: 'Analytical & pilot conversion' },
  { value: 5, plus: 7, suffix: '', label: 'Compounding + granulation lines', note: 'Automated PLC dosing & control' },
  { value: 15, suffix: ' days', label: 'Standard bulk lead time', note: '14–15 days bulk; free <5 kg sample (7 days, buyer freight)' },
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
    id: 'pressure-pipe',
    title: 'Industrial Pressure Pipe & Heavy Flanges',
    sector: 'Chemical & Process Piping',
    summary: 'High-Vicat C-PVC & U-PVC pipe compounds (up to OD >= 600 mm) and valve/flange granules.',
    detail:
      'Process-pipe manufacturers share screw geometry, die set, wall-thickness schedule and OD target (from < 200 mm up to OD >= 600 mm). We tailor the CPVC/UPVC compound or Ca/Zn stabilizer pack, then run joint validation on the co-located conical/parallel twin-screw pilot extruder before scheduling bulk lots.',
    workflowNote: 'Three-Party Pilot: buyer process engineer + Theolith chemist + extruder OEM technician',
    grades: ['TG-C610A-G', 'TG-C460A-G', 'FIT-CP9001-G', 'TS-7100B2', 'TS-6101'],
    href: '/products?category=cpvc-compounds',
    span: 'lg:col-span-2',
  },
  {
    id: 'fire-sprinkler',
    title: 'Fire Sprinkler & Fire Main Systems',
    sector: 'Fire Protection Infrastructure',
    summary: 'High-chlorine, high-Vicat orange C-PVC compounds and injection fitting granules.',
    detail:
      'Fire-protection pipe extruders and fitting moulders co-qualify orange C-PVC powder and granule pairs so main piping and branched fittings hold consistent flame retardancy, colour match and processing window.',
    workflowNote: 'Paired CPVC/UPVC compound + fitting granule qualification',
    grades: ['TG-F115-OR', 'FIT-CPF2120-OR'],
    href: '/products/cpvc-fire-protection-granules',
    span: '',
  },
  {
    id: 'potable',
    title: 'Potable Hot & Cold Water Plumbing',
    sector: 'Civil Water Supply',
    summary: 'Heavy-metal-free C-PVC & U-PVC systems engineered for drinking-water contact.',
    detail:
      'Civil pipe makers qualify TG-D101-C (OD <= 160 mm) and FIT-CPD1120-C on surface gloss, Vicat heat resistance, long-term corrosion stability and lot-level COA documentation.',
    workflowNote: 'Drinking-water line trial + RoHS/REACH heavy-metal-free verification',
    grades: ['TG-D101-C', 'TG-C110A-W', 'FIT-CPD1120-C', 'TS-7100M1'],
    href: '/products/cpvc-compound-civil-potable-pipe',
    span: '',
  },
  {
    id: 'profile',
    title: 'Window Profiles & Edge Banding',
    sector: 'Building Doors, Windows & Furniture',
    summary: 'Parallel/conical twin-screw Ca/Zn stabilizer systems (TS-5xxx) for weatherable window profiles and edge banding.',
    detail:
      'Profile and trim extruders optimize parallel (TS-5011) or conical (TS-5022) twin-screw formulations to balance initial colour, long-term colour fastness, impact strength and low die-lip plate-out.',
    workflowNote: 'Low-filling & high-filling Ca/Zn customization per screw type',
    grades: ['TS-5011', 'TS-5022', 'TS-5100E5', 'TS-5210H', 'TS-5301M'],
    href: '/products/cazn-window-profile-edge-banding',
    span: '',
  },
  {
    id: 'cpvc-board-sheet',
    title: 'C-PVC Boards & Sheets',
    sector: 'Chemical Tank & Structural Sheet',
    summary: 'High-Vicat C-PVC board compounds spanning 5–20 mm sheets (TG-B20) and 20–40 mm thick industrial boards (TG-B40).',
    detail:
      'Sheet and board extruders producing 5–40 mm corrosion-resistant C-PVC panels work with our formulation lab to balance dimensional stability, rigidity and clean extrusion throughput.',
    workflowNote: 'Sheet/board die balance & Vicat compliance',
    grades: ['TG-B20 Series', 'TG-B40 Series'],
    href: '/products/cpvc-compound-board-sheets',
    span: '',
  },
  {
    id: 'wpc-spc',
    title: 'WPC/SPC Flooring, Foamed Sheets & Boards',
    sector: 'Building Boards & Flooring',
    summary: 'Heavy-metal-free TS-8x Ca/Zn stabilizers for foamed sheets & WPC (TS-81), WPC/SPC flooring (TS-82/83) and industrial boards (TS-85).',
    detail:
      'Foamed sheet and WPC/SPC flooring extruders optimize closed-cell structure, mineral filler loading and optional toughening modification with our TS-8x stabilizer series.',
    workflowNote: 'Steady cell structure & high-filler extrusion balance',
    grades: ['TS-81 Series', 'TS-82 Series', 'TS-83 Series', 'TS-85 Series'],
    href: '/products/cazn-sheets-wpc-spc-boards',
    span: '',
  },
  {
    id: 'wire-cable',
    title: 'Wires & Cables (TS-C Series)',
    sector: 'Electrical & Automotive Harness',
    summary: 'Heavy-metal-free TS-C Ca/Zn stabilizers covering GB/UL 70–105°C, VDE 90°C automotive, transparent and crosslinked cables.',
    detail:
      'Cable compounders qualify TS-C series stabilizers for electrical insulation stability, low water absorption, pigment dispersion and copper-patina prevention on clear wire.',
    workflowNote: 'GB / UL / VDE temperature-class stabilizer matching',
    grades: ['TS-CG-703L', 'TS-CU-901L', 'TS-CU-1002M', 'TS-CV-101E', 'TS-CT-201M', 'TS-CX-301M'],
    href: '/products/cazn-wires-cables',
    span: '',
  },
  {
    id: 'transparent-fittings',
    title: 'Transparent & Tinted U-PVC Fittings & Products',
    sector: 'Optical U-PVC Injection & Extrusion',
    summary: 'Low-haze Clear, Blue, Purple & custom-tinted U-PVC fitting granules and extrusion compounds for sight-glass unions and clear pipes.',
    detail:
      'Moulders and pipe extruders running high-clarity sight-glass unions, cleanroom manifolds and clear profiles partner with our lab for spectrophotometer colour matching and balanced thermal windows.',
    workflowNote: 'Optical clarity control & custom tint matching',
    grades: ['Transparent', 'Blue Tint', 'Purple Tint', 'Custom Colors'],
    href: '/products/upvc-transparent-tinted-fittings',
    span: '',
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
    id: 'lab',
    step: 'Zone 1',
    title: '1,000 m2 Analytical Formulation Lab',
    metric: 'Lab to ton-scale conversion',
    body: 'Chemists evaluate torque rheometry, static thermal stability, Vicat resistance and colour hold in a dedicated 1,000 m2 testing center before moving into scale-up trials.',
    image: `${R2_BASE}/facility/laboratory-04.webp`,
    alt: 'Technician operating a laboratory extruder control panel at Theolith testing center',
  },
  {
    id: 'plc',
    step: 'Zone 2',
    title: 'P1 / P2 PLC-Controlled Gravimetric Mixing',
    metric: '5 compounding + 7 granulation lines',
    body: 'Five automated gravimetric dosing compounding lines and seven mixing-granulation lines operate from P1 and P2 PLC control cabinets, tying every weighed charge to its production batch record.',
    image: `${R2_BASE}/facility/production-line-12.webp`,
    alt: 'Operator monitoring P1 and P2 automated PLC gravimetric compounding cabinets',
  },
  {
    id: 'pilot',
    step: 'Zone 3',
    title: 'Co-Located Pilot Extrusion & Molding Workshop',
    metric: 'Conical / Parallel Twin & Single-Screw',
    body: 'Established inside the same campus alongside an extruder equipment manufacturer so your engineers, Theolith chemists and machine specialists solve melt flow, die balance and screw matching on the spot.',
    image: `${R2_BASE}/facility/application-14.webp`,
    alt: 'Operator drawing a white pipe from a pilot twin-screw extrusion line',
  },
  {
    id: 'dispatch',
    step: 'Zone 4',
    title: 'Batch COA Release & FCL Export Dispatch',
    metric: '14–15 day standard bulk delivery',
    body: 'Qualified production lots are cleared against TDS and COA parameters, packaged in branded woven bags across the 30,000 m2 Nanjing campus, and loaded for FCL FOB or CIF shipment.',
    image: `${R2_BASE}/facility/company-exterior-19.webp`,
    alt: 'Theolith Functional Materials automated manufacturing campus in Nanjing',
  },
]

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  caption: string
  tag: string
}

export const aboutFacilityPhotos: GalleryPhoto[] = [
  { id: 'ext-19', src: `${R2_BASE}/facility/company-exterior-19.webp`, alt: 'Theolith Nanjing manufacturing plant exterior building', caption: '30,000 m2 Nanjing Campus Exterior', tag: 'Campus' },
  { id: 'team-01', src: `${R2_BASE}/facility/team-01.webp`, alt: 'Theolith R&D, formulation engineering and production team portrait', caption: 'Nanjing Formulation & Operations Team', tag: 'Team' },
  { id: 'office-23', src: `${R2_BASE}/facility/office-23.webp`, alt: 'Polymer research and development culture showcase', caption: 'Technology-Led R&D Operations', tag: 'Culture' },
  { id: 'office-24', src: `${R2_BASE}/facility/office-24.webp`, alt: 'Customer service and technical consultation environment', caption: 'Customer Coordination & Consultation', tag: 'Culture' },
  { id: 'office-27', src: `${R2_BASE}/facility/office-27.webp`, alt: 'Corporate mission statement and innovation commitment panel', caption: 'Inheritance & Polymer Innovation', tag: 'Culture' },
  { id: 'wh-16', src: `${R2_BASE}/facility/warehouse-16.webp`, alt: 'Theolith branded bulk finished goods warehouse awaiting FCL export', caption: 'Lot-Controlled Warehouse & FCL Dispatch', tag: 'Warehouse' },
]

export const manufacturingFacilityPhotos: GalleryPhoto[] = [
  { id: 'pl-12', src: `${R2_BASE}/facility/production-line-12.webp`, alt: 'P1 and P2 automated PLC weighing and dosing control panel', caption: 'P1/P2 PLC Batch Dosing Control', tag: 'PLC Automation' },
  { id: 'pl-13', src: `${R2_BASE}/facility/production-line-13.webp`, alt: 'Automated gravimetric powder compounding silo and feeding system', caption: 'Gravimetric Dry-Blend Compounding Line', tag: 'Compounding' },
  { id: 'pl-20', src: `${R2_BASE}/facility/production-line-20.webp`, alt: 'Twin-screw granulation compounding machinery line view', caption: 'High-Output Granulation Line', tag: 'Granulation' },
  { id: 'pl-21', src: `${R2_BASE}/facility/production-line-21.webp`, alt: 'Sealed pneumatic compounding and bulk pelletizing workshop', caption: 'Sealed Compounding & Pelletizing Workshop', tag: 'Production' },
  { id: 'mfg-17', src: `${R2_BASE}/facility/manufacturing-17.webp`, alt: 'Clean manufacturing facility workshop interior wide view', caption: 'ISO 14001 Clean Workshop Interior', tag: 'Manufacturing' },
  { id: 'mfg-18', src: `${R2_BASE}/facility/manufacturing-18.webp`, alt: 'Automated weighing and bagging station in Nanjing plant', caption: 'Automated Packaging & Palletizing', tag: 'Manufacturing' },
  { id: 'wh-30', src: `${R2_BASE}/facility/warehouse-30.webp`, alt: 'Branded woven bag inventory stacked in automated warehouse', caption: 'Finished Lot Storage & Inventory', tag: 'Warehouse' },
  { id: 'eq-11', src: `${R2_BASE}/facility/equipment-11.webp`, alt: 'High-shear batch mixer and temperature-controlled hopper', caption: 'Thermal Mixing & Pre-Blending Equipment', tag: 'Equipment' },
  { id: 'rd-10', src: `${R2_BASE}/facility/research-and-development-10.webp`, alt: 'R&D formulation chemist checking laboratory test specimens', caption: '1,000 m2 Formulation R&D Bay', tag: 'R&D Center' },
  { id: 'lab-07', src: `${R2_BASE}/facility/laboratory-analytical-v2.webp`, alt: 'Chemist operating laboratory melt flow and analytical testing apparatus', caption: 'Torque Rheometry & Melt Flow Testing', tag: 'Testing Lab' },
  { id: 'lab-08', src: `${R2_BASE}/facility/laboratory-08.webp`, alt: 'Two-roll laboratory mixing mill for PVC thermal stability check', caption: 'Lab Two-Roll Mill Compounding Check', tag: 'Testing Lab' },
  { id: 'lab-29', src: `${R2_BASE}/facility/laboratory-29.webp`, alt: 'Laboratory analytical balance and raw material intake screening', caption: 'Raw Material Analytical Screening', tag: 'Testing Lab' },
]

export const qualityFacilityPhotos: GalleryPhoto[] = [
  { id: 'qc-07', src: `${R2_BASE}/facility/quality-control-07.webp`, alt: 'Technician inspecting extruded sample surface and dimensional stability', caption: 'In-Process Dimensional & Surface QA', tag: 'QC Bench' },
  { id: 'qc-28', src: `${R2_BASE}/facility/quality-control-28.webp`, alt: 'Thermal stability oven and Vicat softening compliance apparatus', caption: 'Static Thermal & Vicat Test Station', tag: 'Thermal QA' },
  { id: 'lab-09', src: `${R2_BASE}/facility/laboratory-09.webp`, alt: 'Mechanical tensile and impact test specimen preparation equipment', caption: 'Mechanical & Impact Strength Testing', tag: 'Mechanical QA' },
  { id: 'lab-25', src: `${R2_BASE}/facility/laboratory-25.webp`, alt: 'Spectrophotometer colour-hold measurement station for PVC grades', caption: 'Spectrophotometer Colour-Hold Audit', tag: 'Optical QA' },
]

export const casesWorkshopPhotos: GalleryPhoto[] = [
  { id: 'app-14', src: `${R2_BASE}/facility/application-14.webp`, alt: 'Conical twin-screw pilot pipe extrusion trial with engineer', caption: 'Pipe Extrusion Pilot Trial', tag: 'Pilot Line' },
  { id: 'app-15', src: `${R2_BASE}/facility/application-15.webp`, alt: 'Co-located extruder workshop sizing and haul-off run', caption: 'Downstream Sizing & Calibration Trial', tag: 'Pilot Line' },
  { id: 'eq-22', src: `${R2_BASE}/facility/equipment-22-v2.webp`, alt: 'Conical, parallel twin-screw and single-screw test extruder bank', caption: 'Multi-Screw Pilot Extruder Platform', tag: 'Equipment' },
  { id: 'eq-26', src: `${R2_BASE}/facility/equipment-26.webp`, alt: 'Extruder die-head temperature control and melt pressure monitoring', caption: 'Die-Head & Melt Pressure Tuning', tag: 'Tooling Match' },
  { id: 'team-31', src: `${R2_BASE}/facility/team-31.webp`, alt: 'Buyer engineer, Theolith chemist and equipment specialist consulting on site', caption: 'Three-Party Consultation Workflow', tag: 'Three-Party Service' },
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
    id: 'iso-9001',
    code: 'QMS-9001',
    tag: 'Management System',
    title: 'ISO 9001 Quality Management System',
    scope: 'Raw material intake, PLC batch dosing, in-process monitoring & final lot release',
    availability: 'Registry copy available upon formal inquiry',
    body: 'Structured quality governance across Nanjing formulation engineering, gravimetric compounding lines and batch inspection prior to warehouse release.',
  },
  {
    id: 'iso-14001',
    code: 'EMS-14001',
    tag: 'Environmental System',
    title: 'ISO 14001 Environmental Management System',
    scope: 'Clean production transformation, emission control & heavy-metal-free operations',
    availability: 'Registry copy available upon formal inquiry',
    body: 'Environmental management covering energy efficiency, waste minimization and strict exclusion of lead, cadmium and banned heavy-metal stabilizers.',
  },
  {
    id: 'rohs-reach',
    code: 'CHEM-SCREEN',
    tag: 'Substance Testing',
    title: 'RoHS & REACH Heavy-Metal-Free Verification',
    scope: 'TS Ca/Zn PVC stabilizer systems and heavy-metal-free CPVC/UPVC compounds',
    availability: 'Third-party testing arranged per buyer specification',
    body: 'All TS-series Ca/Zn stabilizers eliminate lead and harmful heavy-metal salts; third-party RoHS and REACH SVHC laboratory testing is arranged on buyer request.',
  },
  {
    id: 'potable-spec',
    code: 'TG-D101-C',
    tag: 'Grade Compliance',
    title: 'Potable Drinking-Water Grade Alignment (TG-D101-C)',
    scope: 'C-PVC compounds for civil hot-and-cold water supply pipes (OD <= 160 mm)',
    availability: 'Grade TDS & formulation compliance brief on request',
    body: 'TG-D101-C is specifically formulated without heavy-metal additives to comply with drinking-water piping requirements alongside high Vicat performance.',
  },
  {
    id: 'batch-coa-tds',
    code: 'LOT-COA/TDS',
    tag: 'Lot Traceability',
    title: 'Batch COA & Grade Technical Data Sheet Release',
    scope: '100% shipment lot traceability tied to PLC batch IDs',
    availability: 'Shipped with every confirmed bulk & sample dispatch',
    body: 'Every shipment includes lot-matched Certificate of Analysis (COA) values aligned against targets verified during the evaluation sample qualification stage.',
  },
  {
    id: 'third-party-insp',
    code: 'PSI-READY',
    tag: 'Inspection Protocol',
    title: 'Third-Party Pre-Shipment Inspection Readiness',
    scope: 'Independent agency lot sampling, weight check & container verification',
    availability: 'Scheduled prior to FOB/CIF vessel loading',
    body: 'Independent pre-shipment inspection teams are welcomed at our Nanjing warehouse for lot sampling and packaging checks ahead of FCL export dispatch.',
  },
  {
    id: 'sample-qualification',
    code: 'LAB-SAMPLE',
    tag: 'Sample Protocol',
    title: 'Free <5 kg Evaluation Sample Dispatch (<=7 Days)',
    scope: 'Laboratory bench verification & single/twin-screw pre-qualification',
    availability: 'Samples <5 kg free of charge; buyer covers freight',
    body: 'Procurement and process teams evaluate matched samples under 5 kg within 7 days; bulk production is held strictly to the metrics confirmed at sample approval.',
  },
  {
    id: 'custom-nda-rd',
    code: 'ODM/DECON',
    tag: 'Technical Confidentiality',
    title: 'Resin-Free Additive Pack & Reference Deconstruction',
    scope: 'Confidential reverse-formulation & OEM/ODM compounding',
    availability: 'Governed by bilateral confidentiality terms',
    body: 'Buyers seeking cost reduction can supply a reference sample or resin spec for laboratory deconstruction and resin-free additive pack development under NDA.',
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
    step: '01',
    role: 'Buyer Engineering',
    title: 'Share Extruder, Die & Target Spec',
    detail: 'Provide your screw configuration, pipe OD / board thickness / cable temp rating, resin K-value and target standards (GB, UL, VDE or potable water).',
  },
  {
    step: '02',
    role: 'Theolith R&D Lab',
    title: 'Benchmarking & Sample Dispatch (<5 kg)',
    detail: 'Our 1,000 m2 testing center screens thermal stability and torque curves before dispatching a free <5 kg laboratory sample within 7 days.',
  },
  {
    step: '03',
    role: 'Three-Party Pilot Plant',
    title: 'Joint On-Line Extrusion Verification',
    detail: 'Your engineers, our chemists and co-located extruder OEM technicians run real conical/parallel twin-screw or single-screw trials on site.',
  },
  {
    step: '04',
    role: 'PLC Mass Production',
    title: 'Locked Formulation & Lot-Controlled FCL Delivery',
    detail: 'Confirmed targets lock directly into our P1/P2 PLC recipes for bulk fulfillment within 14–15 days, backed by batch COA and third-party inspection readiness.',
  },
]

export interface FaqGroup {
  title: string
  items: { q: string; a: string }[]
}

export const faqGroups: FaqGroup[] = [
  {
    title: 'Formulation & Customization',
    items: [
      {
        q: 'Can you tailor a CPVC/UPVC compound or PVC stabilizer grade to our extruder and die?',
        a: 'Yes. Formulations are adapted to your equipment, screw design, die tooling, processing temperature and target mechanical specs, then verified in our lab and co-located pilot workshop.',
      },
      {
        q: 'Do you develop resin-free additive packs or analyze reference samples?',
        a: 'Yes. We deconstruct buyer-provided reference samples to develop resin-free composite additive packs so your plant can compound with locally sourced resin and reduce landed cost.',
      },
      {
        q: 'Are the Ca/Zn stabilizers completely free of heavy metals?',
        a: 'Yes. Our TS-series Ca/Zn stabilizers contain zero lead, cadmium or toxic heavy-metal salts, and third-party RoHS or REACH testing can be arranged upon request.',
      },
    ],
  },
  {
    title: 'Samples & Technical Qualification (<5 kg / 7 Days)',
    items: [
      {
        q: 'Are evaluation samples free and how fast do they ship?',
        a: 'Laboratory evaluation samples under 5 kg are provided free of charge (buyer covers freight) and are dispatched within 7 days of confirmed technical specification.',
      },
      {
        q: 'Do bulk production lots match the approved sample performance?',
        a: 'Yes. Quantitative inspection indices confirmed at sample approval become the outgoing batch release benchmark on every commercial shipment COA.',
      },
      {
        q: 'Can our process engineers attend pilot extrusion trials?',
        a: 'Yes. Our Three-Party Consultation brings your engineering team, Theolith formulators and co-located extruder specialists onto the same pilot line.',
      },
    ],
  },
  {
    title: 'MOQ, Pricing & Trade Terms (FCL / FOB / CIF)',
    items: [
      {
        q: 'What order volume and shipping terms do you recommend?',
        a: 'Once laboratory samples pass qualification, we recommend Full Container Load (FCL) orders under FOB or CIF terms to optimize unit freight cost. Long-term annual supply agreements with tiered volume pricing are supported.',
      },
      {
        q: 'Why do prices adjust across periods?',
        a: 'Polymer additives and resin feedstock markets move dynamically with raw material costs and foreign exchange rates; written quotations confirm firm current-period pricing per tonnage tier.',
      },
    ],
  },
  {
    title: 'Manufacturing Capacity & Quality Control (ISO 9001 / 14–15 Days)',
    items: [
      {
        q: 'What is your standard production lead time and rush capability?',
        a: 'Standard bulk production lead time is 14 to 15 days across our 5 gravimetric compounding lines and 7 granulation lines; schedule stability is high and expedited requests are reviewed case-by-case.',
      },
      {
        q: 'What quality documentation and third-party inspection apply?',
        a: 'Operations run under ISO 9001 quality management and ISO 14001 environmental management. Batch COAs, grade TDS documents, progress updates and third-party pre-shipment inspections are fully supported.',
      },
    ],
  },
]

export const aboutMilestonesAndPillars = [
  {
    code: '01',
    title: 'Foundation & Nanjing Campus',
    body: 'Founded on January 14, 2021 in Gaochun Economic Development Zone, Nanjing (9th Yelin Road), uniting basic polymer research, structural formulation design and automated production on a 30,000 m2 industrial site.',
  },
  {
    code: '02',
    title: 'Integrated Innovation Architecture',
    body: 'Backed by a 1,000 m2 international-standard raw material R&D and analytical testing center paired with a joint pilot conversion platform for rapid transition from bench concept to ten-thousand-ton production scale.',
  },
  {
    code: '03',
    title: 'Clean Manufacturing & ISO 14001 Sustainability',
    body: 'Clean production retrofits reduce energy consumption and emissions across our automated gravimetric compounding lines while eliminating heavy-metal stabilizer chemistry across the value chain.',
  },
  {
    code: '04',
    title: 'Industry–University–Research Talent & Fair Workplace',
    body: 'We maintain an equitable, inclusive and safe workplace while collaborating across industry, academia and extrusion equipment specialists to serve complex polymer conversion lines.',
  },
]

export const productTaxonomyOverview = [
  { code: 'TS Series', title: 'Ca/Zn Stabilizers', detail: 'Lead-free & heavy-metal-free thermal stabilizers for PVC/PVC-O pipes, fittings, window profiles & edge banding', href: '/products?category=cazn-stabilizers' },
  { code: 'TG Series', title: 'CPVC/UPVC Compounds & Granules', detail: 'Tailored extrusion CPVC/UPVC compounds & injection granules for pressure, potable, fire-main & industrial fittings', href: '/products?category=cpvc-granules' },
  { code: 'TC Series', title: 'Modified Polymers', detail: 'Custom toughness, weatherability and heat-deflection polymer modification packages tailored to buyer moulds', href: '/contact?product=tc-modified-polymer' },
  { code: 'TM Series', title: 'Functional Masterbatches', detail: 'Tailored carrier masterbatches and multi-scenario dispersion packages', href: '/contact?product=tm-functional-masterbatch' },
  { code: 'TA Series & Purging', title: 'Specialty Additives & Purging Compounds', detail: 'Screw purging compounds for injection/extrusion barrel cleaning and resin-free custom additive packs', href: '/products/upvc-pipe-profile-dry-blend' },
]
