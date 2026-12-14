export interface NavItem {
  label: string;
  href: string;
  description?: string;
  subLinks?: { label: string; href: string }[];
}

export interface QuickMetric {
  label: string;
  value: string;
}

export interface HeroSlide {
  id: string;
  code: string;
  tag: string;
  headline: string;
  subtitle: string;
  caption: string;
  src: string;
  alt: string;
}

export interface SectorItem {
  id: string;
  kicker: string;
  title: string;
  href: string;
  icon: "alignment" | "interchange" | "pavement" | "safety";
  disciplines: string[];
}

export interface CorridorSpec {
  label: string;
  value: string;
}

export interface CorridorItem {
  id: string;
  routeCode: string;
  category: string;
  title: string;
  description: string;
  wide?: boolean;
  image: {
    src: string;
    alt: string;
  };
  specs: CorridorSpec[];
}

export interface InsightItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  metric: string;
  href: string;
}

export interface SustainabilityPillar {
  code: string;
  kicker: string;
  title: string;
  description: string;
  href: string;
}

export interface PracticePillar {
  code: string;
  title: string;
}

export const BRAND_NAME = "NIRAK";
export const BRAND_FULL_NAME = "Nirak Engineering";

export const NAV_ITEMS: NavItem[] = [
  {
    label: "ABOUT NIRAK",
    href: "/about",
    description: "Independent highway counsel & principal leadership",
    subLinks: [
      { label: "Practice Profile", href: "/about" },
      { label: "Institutional Mandate", href: "/about#mandate" },
      { label: "Principal Leadership", href: "/about#leadership" },
    ],
  },
  {
    label: "PRACTICE",
    href: "/#practice",
    description: "Four core corridor engineering disciplines",
    subLinks: [
      { label: "Geometric Alignment", href: "/#practice" },
      { label: "Grade Separation", href: "/#practice" },
      { label: "Pavement Engineering", href: "/#practice" },
      { label: "Road Safety Audits", href: "/#practice" },
    ],
  },
  {
    label: "CORRIDORS",
    href: "/#corridors",
    description: "Featured expressways, viaducts, and turbine interchanges",
    subLinks: [
      { label: "Coastal Expressways", href: "/#corridors" },
      { label: "Turbine Interchanges", href: "/#corridors" },
      { label: "Four-Stage Assurance", href: "/about#capabilities" },
    ],
  },
  {
    label: "INSIGHTS",
    href: "/#insights",
    description: "Safety briefings, ENR benchmarks, and technical notes",
    subLinks: [
      { label: "Technical Briefings", href: "/#insights" },
      { label: "Sustainable Infrastructure", href: "/#sustainability" },
    ],
  },
  {
    label: "CONSULTATION",
    href: "/#consultation",
    description: "Direct review scheduling with principal engineers",
    subLinks: [
      { label: "Book Project Review", href: "/#consultation" },
      { label: "Tender Advisory", href: "/#consultation" },
    ],
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "overpass-night",
    code: "01",
    tag: "ALIGNMENT",
    headline: "Precision Corridors From Terrain to Tarmac",
    subtitle:
      "Independent geometric design and grade separation for national highway authorities.",
    caption: "ELEVATED HIGHWAY FLYOVER · NIGHT CORRIDOR",
    src: "https://images.unsplash.com/photo-1766071939156-de0614e45503?auto=format&fit=crop&w=1600&q=80",
    alt: "Illuminated elevated highway overpass at night with streetlights",
  },
  {
    id: "interlocking-freeways",
    code: "02",
    tag: "INTERCHANGE",
    headline: "Engineering Seamless High-Speed Mobility",
    subtitle:
      "Free-flow directional ramps engineered to eliminate weaving conflicts across dense corridors.",
    caption: "MULTI-TIER FREEWAY INTERCHANGE · AERIAL ALIGNMENT",
    src: "https://images.unsplash.com/photo-1496055401924-5e7fdc885742?auto=format&fit=crop&w=1600&q=80",
    alt: "Aerial photography of interlocking multi-lane freeways with traffic",
  },
  {
    id: "coastal-cliff-bridge",
    code: "03",
    tag: "RESILIENCE",
    headline: "50-Year Structural Pavement Longevity",
    subtitle:
      "High-density aerial LiDAR terrain modeling paired with perpetual pavement lifecycle counsel.",
    caption: "SEA CLIFF VIADUCT · COASTAL EXPRESSWAY",
    src: "https://images.unsplash.com/photo-1795739439694-4f5cb843f52a?auto=format&fit=crop&w=1600&q=80",
    alt: "Aerial view of curved coastal highway viaduct along rocky cliffs at dusk",
  },
  {
    id: "grade-separated-junction",
    code: "04",
    tag: "SAFETY",
    headline: "Unconflicted Advisory Across 1,420 km",
    subtitle:
      "Stage 1–4 independent road safety audits achieving a 99.4% compliance benchmark.",
    caption: "REGIONAL ARTERIAL JUNCTION · GRADE SEPARATION",
    src: "https://images.unsplash.com/photo-1718635753137-1cef790cbd44?auto=format&fit=crop&w=1600&q=80",
    alt: "Aerial view of multi-lane highway intersection and directional ramps",
  },
];

export const HERO_CONTENT = {
  eyebrow: "HIGHWAY ENGINEERING & INTERCHANGE ADVISORY",
  headline: "Precision Corridors From Terrain to Tarmac",
  description:
    "Independent geometric design, grade separation, and structural pavement advisory for national highway authorities and infrastructure consortia.",
  metrics: [
    { label: "CORRIDORS DELIVERED", value: "1,420 km" },
    { label: "MAJOR INTERCHANGES", value: "38 Built" },
    { label: "SAFETY AUDIT PASS", value: "99.4%" },
  ] satisfies QuickMetric[],
  ctaLabel: "Book Project Review",
  ctaHref: "/#consultation",
};

export const PRACTICE_SECTORS: SectorItem[] = [
  {
    id: "alignment",
    kicker: "Terrain & Alignment",
    title: "Geometric Sector",
    href: "/about#capabilities",
    icon: "alignment",
    disciplines: [
      "3D Spline Corridor Modeling",
      "Aerial LiDAR Point Clouds",
      "Earthworks Cut-Fill Parity",
      "120 km/h Sight Verification",
    ],
  },
  {
    id: "interchange",
    kicker: "Grade Separation",
    title: "Interchange Sector",
    href: "/about#capabilities",
    icon: "interchange",
    disciplines: [
      "Three-Tier Turbine Ramps",
      "Free-Flow Freight Weave",
      "Viaduct Pier Clearance",
      "Toll Plaza Geometries",
    ],
  },
  {
    id: "pavement",
    kicker: "Structural Mechanics",
    title: "Pavement Sector",
    href: "/about#mandate",
    icon: "pavement",
    disciplines: [
      "50-Year Perpetual Asphalt",
      "Porous Friction Courses",
      "Marine Bearing Protection",
      "Watershed Sub-Drainage",
    ],
  },
  {
    id: "safety",
    kicker: "ISO 39001 Assurance",
    title: "Safety Audit Sector",
    href: "/about#leadership",
    icon: "safety",
    disciplines: [
      "Stage 1–4 Safety Audits",
      "Barrier Deflection Checks",
      "Night Luminaire Contrast",
      "Work-Zone Phasing",
    ],
  },
];

export const FEATURED_CORRIDORS: CorridorItem[] = [
  {
    id: "route-e75",
    routeCode: "ROUTE E-75 · COASTAL EXPRESSWAY",
    category: "Coastal Widening",
    title: "Six-Lane Coastal Widening & Drainage",
    description:
      "Engineered porous friction-course pavement, cliffside rockfall catchment, and marine-grade bridge bearings across 68 kilometers.",
    wide: true,
    image: {
      src: "https://images.unsplash.com/photo-1767954581390-0bddde3b8575?auto=format&fit=crop&w=1200&q=80",
      alt: "Curving coastal expressway viaduct along ocean cliffs",
    },
    specs: [
      { label: "LENGTH", value: "68.0 km" },
      { label: "SPEED", value: "120 km/h" },
      { label: "TRAFFIC", value: "92,000 AADT" },
    ],
  },
  {
    id: "sector-iv",
    routeCode: "SECTOR IV · NORTHERN RING",
    category: "Grade Separation",
    title: "Three-Tier Turbine Interchange",
    description:
      "Free-flow directional ramps eliminating weaving conflicts between regional freight and commuter express lanes.",
    image: {
      src: "https://images.unsplash.com/photo-1510410493114-38f0a17d66ef?auto=format&fit=crop&w=1200&q=80",
      alt: "Three parallel gray concrete highway alignments and ramps",
    },
    specs: [
      { label: "SPAN", value: "180 m" },
      { label: "RAMPS", value: "12 Directional" },
      { label: "TRAFFIC", value: "84,000 AADT" },
    ],
  },
  {
    id: "kestrel-viaduct",
    routeCode: "CORRIDOR M-09 · HIGHLAND PASS",
    category: "Mountain Viaduct",
    title: "Kestrel Cliffside Viaduct & Bearings",
    description:
      "Seismic-isolated box-girder alignment engineered across fractured coastal limestone with zero lane-closure staging.",
    image: {
      src: "https://images.unsplash.com/photo-1445034268571-0c6be767131b?auto=format&fit=crop&w=1080&q=80",
      alt: "Elevated concrete highway overpass and structural piers",
    },
    specs: [
      { label: "LENGTH", value: "14.5 km" },
      { label: "CLEARANCE", value: "42 m" },
      { label: "HORIZON", value: "50 Years" },
    ],
  },
  {
    id: "metro-arterial",
    routeCode: "ARTERIAL A-12 · FREIGHT BYPASS",
    category: "Pavement Rehab",
    title: "Perpetual Freight Corridor Rehab",
    description:
      "Full-depth mechanistic asphalt rehabilitation and high-load axle instrumentation across a dense metropolitan ring.",
    image: {
      src: "https://images.unsplash.com/photo-1760708626681-59a5373819a6?auto=format&fit=crop&w=1200&q=80",
      alt: "Highway paving and road construction equipment on fresh asphalt corridor",
    },
    specs: [
      { label: "LANE-KM", value: "210 km" },
      { label: "AXLE LOAD", value: "130 kN" },
      { label: "SAFETY", value: "Stage 4 Pass" },
    ],
  },
  {
    id: "delta-junction",
    routeCode: "EXPRESSWAY E-18 · DELTA LINK",
    category: "Multi-Tier Junction",
    title: "Grade-Separated Port Connector",
    description:
      "Dual-carriageway directional braid connecting maritime container terminals directly to the national freight spine.",
    image: {
      src: "https://images.unsplash.com/photo-1520594923568-1b5d82587f86?auto=format&fit=crop&w=1200&q=80",
      alt: "Aerial engineering view of concrete highway interchange geometry",
    },
    specs: [
      { label: "RAMPS", value: "8 Braided" },
      { label: "SPEED", value: "100 km/h" },
      { label: "TRAFFIC", value: "68,000 AADT" },
    ],
  },
  {
    id: "southern-spine",
    routeCode: "CORRIDOR S-04 · TRANS-VALLEY",
    category: "LiDAR Alignment",
    title: "Trans-Valley High-Speed Spine",
    description:
      "Sub-decimeter LiDAR spline alignment balancing 4.2M m3 of earthworks cut-fill parity across rolling valley terrain.",
    image: {
      src: "https://images.unsplash.com/photo-1532201633958-497feb474315?auto=format&fit=crop&w=1600&q=80",
      alt: "Aerial view of multi-lane highway alignment and grade-separated corridor",
    },
    specs: [
      { label: "LENGTH", value: "94.0 km" },
      { label: "SPEED", value: "120 km/h" },
      { label: "CUT-FILL", value: "98.6% Parity" },
    ],
  },
  {
    id: "skyway-viaduct",
    routeCode: "METROPOLITAN LINK M-02",
    category: "Elevated Flyover",
    title: "Night-Corridor Elevated Skyway",
    description:
      "Post-tensioned segmental flyover with adaptive luminaire contrast and acoustic parapet barriers over urban rail.",
    image: {
      src: "https://images.unsplash.com/photo-1766071939156-de0614e45503?auto=format&fit=crop&w=1600&q=80",
      alt: "Illuminated elevated highway overpass at night with streetlights",
    },
    specs: [
      { label: "LENGTH", value: "18.4 km" },
      { label: "PIERS", value: "64 Spans" },
      { label: "SAFETY", value: "ISO 39001" },
    ],
  },
  {
    id: "eastern-interchange",
    routeCode: "JUNCTION J-14 · EASTERN RING",
    category: "Directional Ramps",
    title: "Eastern Arterial Grade Separation",
    description:
      "Full clover-stack hybrid junction balancing commuter peak weave with dedicated heavy-freight express lanes.",
    wide: true,
    image: {
      src: "https://images.unsplash.com/photo-1718635753137-1cef790cbd44?auto=format&fit=crop&w=1600&q=80",
      alt: "Aerial view of multi-lane highway intersection and directional ramps",
    },
    specs: [
      { label: "RAMPS", value: "10 Ramps" },
      { label: "SPEED", value: "110 km/h" },
      { label: "TRAFFIC", value: "76,000 AADT" },
    ],
  },
];

export const TECHNICAL_INSIGHTS: InsightItem[] = [
  {
    id: "insight-safety-2026",
    category: "Safety Audit",
    date: "2026.11",
    title: "Nirak Achieves 99.4% Stage 1–4 Road Safety Audit Compliance Across 38 Interchanges",
    excerpt:
      "Independent ISO 39001 review highlights weave elimination and night luminaire contrast benchmarks.",
    metric: "38 Interchanges Audited",
    href: "/about#leadership",
  },
  {
    id: "insight-pavement-2026",
    category: "Methodology",
    date: "2026.09",
    title: "50-Year Perpetual Pavement Lifecycle Spec Adopted for Coastal Route E-75",
    excerpt:
      "Porous friction-course drainage layers reduce wet-weather hydroplaning incidents across 68 kilometers.",
    metric: "50-Year Horizon",
    href: "/about#mandate",
  },
  {
    id: "insight-lidar-2026",
    category: "Alignment",
    date: "2026.07",
    title: "Sub-Decimeter Aerial LiDAR Cuts Earthworks Overrun by 18% in Tender Phase",
    excerpt:
      "3D spline alignment models synchronize cut-fill parity with watershed hydrology prior to civil tender.",
    metric: "1,420 km Modeled",
    href: "/about#capabilities",
  },
  {
    id: "insight-advisory-2026",
    category: "Governance",
    date: "2026.05",
    title: "Why Unconflicted Engineering Counsel Remains Essential for Toll Concessions",
    excerpt:
      "Zero EPC or material-supply overlap ensures alignment options are judged purely on lifecycle safety.",
    metric: "14 Nations Served",
    href: "/about",
  },
];

export const SUSTAINABILITY_CONTENT = {
  eyebrow: "SUSTAINABLE INFRASTRUCTURE",
  headline: "Sustainable Infrastructure",
  subtitle:
    "Nirak Engineering delivers resilient national corridors grounded in unconflicted counsel, verified road safety, and 50-year lifecycle stewardship.",
  backgroundImage: {
    src: "https://images.unsplash.com/photo-1795739439694-4f5cb843f52a?auto=format&fit=crop&w=1600&q=80",
    alt: "Coastal highway viaduct integrated into rocky shoreline terrain",
  },
  pillars: [
    {
      code: "01",
      kicker: "INDEPENDENT GOVERNANCE",
      title: "Unconflicted Advisory",
      description:
        "Zero EPC contracting or material-supply overlap ensures every alignment option prioritizes capital efficiency and public safety.",
      href: "/about#mandate",
    },
    {
      code: "02",
      kicker: "ISO 39001 PROTOCOL",
      title: "Safety & Quality Assurance",
      description:
        "Independent Stage 1–4 road safety audits verify stopping sight distances, barrier deflection, and night luminaire contrast.",
      href: "/about#leadership",
    },
    {
      code: "03",
      kicker: "MEPDG LIFECYCLE",
      title: "50-Year Asset Stewardship",
      description:
        "Mechanistic pavement modeling and watershed drainage engineering extend corridor longevity while minimizing resurfacing waste.",
      href: "/about#capabilities",
    },
  ] satisfies SustainabilityPillar[],
};

export const PRACTICE_CONTENT = {
  eyebrow: "METHODOLOGY",
  headline: "Lidar Alignment & Structural Longevity",
  description:
    "Every project begins with high-density terrain modeling, sight-distance verification, and 50-year mechanistic pavement lifecycle analysis.",
  pillars: [
    { code: "01", title: "GEOMETRIC INTERCHANGE MODELING" },
    { code: "02", title: "INDEPENDENT ROAD SAFETY AUDITS" },
    { code: "03", title: "PERPETUAL PAVEMENT REHAB" },
  ] satisfies PracticePillar[],
  images: {
    primary: {
      src: "https://images.unsplash.com/photo-1760708626681-59a5373819a6?auto=format&fit=crop&w=1200&q=80",
      alt: "Highway paving and road construction equipment on fresh asphalt corridor",
    },
    secondary: {
      src: "https://images.unsplash.com/photo-1445034268571-0c6be767131b?auto=format&fit=crop&w=1080&q=80",
      alt: "Elevated concrete highway overpass and structural piers",
    },
  },
};
