export interface NavItem {
  label: string;
  href: string;
}

export interface QuickMetric {
  label: string;
  value: string;
}

export interface HeroSlide {
  id: string;
  code: string;
  caption: string;
  src: string;
  alt: string;
}

export interface CorridorSpec {
  label: string;
  value: string;
}

export interface CorridorItem {
  id: string;
  routeCode: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  specs: CorridorSpec[];
}

export interface PracticePillar {
  code: string;
  title: string;
}

export const BRAND_NAME = "Nirak Engineering";

export const NAV_ITEMS: NavItem[] = [
  { label: "Corridor Index", href: "/#index" },
  { label: "Practice", href: "/#practice" },
  { label: "About", href: "/about" },
  { label: "Consultation", href: "/#consultation" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "overpass-night",
    code: "01",
    caption: "ELEVATED HIGHWAY FLYOVER · NIGHT CORRIDOR",
    src: "https://images.unsplash.com/photo-1766071939156-de0614e45503?auto=format&fit=crop&w=1600&q=80",
    alt: "Illuminated elevated highway overpass at night with streetlights",
  },
  {
    id: "interlocking-freeways",
    code: "02",
    caption: "MULTI-TIER FREEWAY INTERCHANGE · AERIAL ALIGNMENT",
    src: "https://images.unsplash.com/photo-1496055401924-5e7fdc885742?auto=format&fit=crop&w=1600&q=80",
    alt: "Aerial photography of interlocking multi-lane freeways with traffic",
  },
  {
    id: "coastal-cliff-bridge",
    code: "03",
    caption: "SEA CLIFF VIADUCT · COASTAL EXPRESSWAY",
    src: "https://images.unsplash.com/photo-1795739439694-4f5cb843f52a?auto=format&fit=crop&w=1600&q=80",
    alt: "Aerial view of curved coastal highway viaduct along rocky cliffs at dusk",
  },
  {
    id: "grade-separated-junction",
    code: "04",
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

export const FEATURED_CORRIDORS: CorridorItem[] = [
  {
    id: "route-e75",
    routeCode: "ROUTE E-75 · COASTAL EXPRESSWAY",
    title: "Six-Lane Coastal Widening & Drainage",
    description:
      "Engineered porous friction-course pavement, cliffside rockfall catchment, and marine-grade bridge bearings across 68 kilometers.",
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
];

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
