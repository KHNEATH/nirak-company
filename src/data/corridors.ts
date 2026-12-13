export interface NavItem {
  label: string;
  href: string;
}

export interface QuickMetric {
  label: string;
  value: string;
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

export const BRAND_NAME = "STRADA & CO.";

export const NAV_ITEMS: NavItem[] = [
  { label: "Corridor Index", href: "/#index" },
  { label: "Practice", href: "/#practice" },
  { label: "About", href: "/about" },
  { label: "Consultation", href: "/#consultation" },
];

export const HERO_CONTENT = {
  eyebrow: "HIGHWAY ENGINEERING & INTERCHANGE ADVISORY",
  headline: "Precision Corridors From Terrain to Tarmac",
  description:
    "Independent geometric design, grade separation, and structural pavement advisory for national highway authorities and infrastructure consortia.",
  image: {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrBW9-LUqJ8tmsnjJRQNsU5Bi1jI80saEmln6wM8iQuIse4bs8zw5-_dSd0bS1miExBxaqqBO_Blae7pTbdd-nd-BmHwJm_4QTrN8SkG2VPwGKNXpRK87-SFKCy2Z9mUHsKJcdJGnOB4dppMQ13h3d7QloZ0q53GCUUfQlih_ZuU827-8XA_HW4CKxCyPAt9LMoG3zeRTZQZsJQ9yYm7m8l1m3YaTbo-QGF3rFo-XJai2zW3C2pT",
    alt: "Illuminated highway flyover and cable-stayed bridge at twilight",
  },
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
      src: "https://lh3.googleusercontent.com/aida/ALJJyrAIejXjJu7yOIUqa5swuFnOy5ifErjemCo6do8b0tqvu6ybLphhKXe2X9IDBw6R4xLxaInHvuFRWeOj6ZoHOr79kQctvck25XQR0WYlzHUDk-p-7-jC5zWgUIrl5LUwuZwIUUtXY5u27QthvRjGTvZh6KYycV_Fos6T_98zH3aoG7PKC1YOg9D2U8zRJDS0QI7KZXbcq9AL11yWr1QfnFJ7g6Xeulcc3jRBV31XETB3TZA6YxP8DL1K0iY",
      alt: "Six-lane coastal expressway along cliffs",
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
      src: "https://lh3.googleusercontent.com/aida/ALJJyrDLnxfAbprAkIEFmEAcevC4xi71-ywPMdb9kL_mMRNm7ltkyKdoTZ_9K7jWUzaQQFwy8ReOiYtwC1lN-i8VTH4MH-kg-tmUBx63d_Pj5UjUOb9v2SUvezGOGk4qGUHfb4gv5e1KowXOTDbCYkomJ1sKsyVYs0TBKl4wg1i8VxfFjQQHqyOdLDENZZ_43DjEmm4CCdHtfFinEpu2KQ4veIJDZZ0h0FVsYFExU8Epn_59ZxDPpeYarQC5A1g",
      alt: "Sweeping curved concrete highway interchange",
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
      src: "https://lh3.googleusercontent.com/aida/ALJJyrB392-kdWabWM15YnQoe4mNDX6qZ2-qjkZzJBko87i1cY9e3y8vs6nwyYUkj3wnoCccQlzzZMFECPuvSGqfCZ37eACHRGsncgavNyjVtINmcb7jnbt_EcgWwDZY9IzbnNo_riZRZTgo192gujRWg8IwTMJ-o36Sqa3fa5RthnYKWrrhsxa6_hj4X_v-Ir8XxhEBOmy3QuqpliCYLL-8_vbfKX3zzqfyfnu4CKf1870YDeoJoBwEcUHKC4INbA",
      alt: "Civil engineer reviewing highway alignment plans",
    },
    secondary: {
      src: "https://lh3.googleusercontent.com/aida/ALJJyrD0oM8HbweupZLaDexEX-5RG5b3XLQ5nLg0AV20CZWuyz0kXg2uZmkKp5B-_QDXOdI-knh9HLZNSw6ZWlDftpGA6tnoRxIJL5P9Mmj2cBNJc0uMIR9w7qJQa28LVTg1fV6mPN2XSumD7ZfPVE4DGNMAKo3rqSy_hJtDC1yrKIDdknr8LLR1mW-mBYNNezh9m2PxZndD8BZbQOpMVOOYQEPq3nH9pMwR1J6c3e0hSQs8VC9Y6M4lQ_vrJ_Y-Bg",
      alt: "Concrete viaduct pier",
    },
  },
};
