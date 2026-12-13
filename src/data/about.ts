import type { QuickMetric } from "@/data/corridors";

export interface EngineeringStandard {
  code: string;
  label: string;
  scope: string;
}

export interface LeadershipMember {
  id: string;
  role: string;
  name: string;
  credentials: string;
  bio: string;
  focusMetricLabel: string;
  focusMetricValue: string;
}

export interface DeliveryPhase {
  step: string;
  title: string;
  summary: string;
}

export const ABOUT_HERO = {
  eyebrow: "PRACTICE PROFILE · EST. 2011",
  headline: "Independent Highway Counsel Built on Geometric Rigor",
  description:
    "Strada & Co. advises national ministries, toll concessionaires, and civil consortia on complex grade separations, terrain-sensitive alignments, and 50-year pavement assets.",
  image: {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDLnxfAbprAkIEFmEAcevC4xi71-ywPMdb9kL_mMRNm7ltkyKdoTZ_9K7jWUzaQQFwy8ReOiYtwC1lN-i8VTH4MH-kg-tmUBx63d_Pj5UjUOb9v2SUvezGOGk4qGUHfb4gv5e1KowXOTDbCYkomJ1sKsyVYs0TBKl4wg1i8VxfFjQQHqyOdLDENZZ_43DjEmm4CCdHtfFinEpu2KQ4veIJDZZ0h0FVsYFExU8Epn_59ZxDPpeYarQC5A1g",
    alt: "Sweeping curved concrete highway interchange designed by Strada & Co.",
  },
  metrics: [
    { label: "INDEPENDENT PRACTICE", value: "15 Years" },
    { label: "CORRIDOR TENDERS", value: "14 Nations" },
    { label: "DESIGN HORIZON", value: "50 Years" },
  ] satisfies QuickMetric[],
  ctaLabel: "Explore Corridors",
  ctaHref: "/#index",
};

export const FIRM_MANDATE = {
  eyebrow: "01 · INSTITUTIONAL MANDATE",
  headline: "Unconflicted Advisory From Feasibility to Handover",
  paragraphs: [
    "Founded in 2011 as an independent specialist consultancy, Strada & Co. intentionally avoids EPC contracting or material supply. Every alignment option, interchange geometry, and rehabilitation specification is evaluated solely on lifecycle safety, hydraulic resilience, and capital efficiency.",
    "Our principal engineers embed directly with public highway agencies and tender review boards—bridging high-density aerial LiDAR modeling with constructible, code-compliant civil documentation.",
  ],
  standardsTitle: "GOVERNING STANDARDS & ACCREDITATIONS",
  standards: [
    {
      code: "AASHTO",
      label: "Geometric Design Policy",
      scope: "High-speed expressway sight distance & superelevation",
    },
    {
      code: "ISO 39001",
      label: "Road Traffic Safety Audits",
      scope: "Stage 1–4 independent corridor safety sign-off",
    },
    {
      code: "EUROCODE",
      label: "EN 1992 / 1993 Bridges",
      scope: "Viaduct pier, box-girder, and seismic bearing review",
    },
    {
      code: "MEPDG",
      label: "Mechanistic Pavement",
      scope: "50-year perpetual asphalt & rigid slab lifecycle modeling",
    },
  ] satisfies EngineeringStandard[],
};

export const DELIVERY_CAPABILITIES = {
  eyebrow: "02 · DELIVERY ARCHITECTURE",
  headline: "Four-Stage Technical Assurance",
  description:
    "Each commission follows a transparent, milestone-verified workflow engineered to eliminate late-stage geometric redesign and utility clashes.",
  phases: [
    {
      step: "01",
      title: "TERRAIN & LIDAR CAPTURE",
      summary:
        "Sub-decimeter corridor point clouds, geotechnical boreholes, and watershed hydrology mapping.",
    },
    {
      step: "02",
      title: "GEOMETRIC OPTIMIZATION",
      summary:
        "3D spline alignment balancing earthworks cut-fill parity with 120 km/h stopping sight distances.",
    },
    {
      step: "03",
      title: "INDEPENDENT SAFETY AUDIT",
      summary:
        "Ramp weave simulation, barrier deflection checks, and night-time luminaire contrast verification.",
    },
    {
      step: "04",
      title: "LIFECYCLE TENDER SUPPORT",
      summary:
        "Constructability sequencing, porous friction-course specs, and concession handover benchmarks.",
    },
  ] satisfies DeliveryPhase[],
  image: {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrB392-kdWabWM15YnQoe4mNDX6qZ2-qjkZzJBko87i1cY9e3y8vs6nwyYUkj3wnoCccQlzzZMFECPuvSGqfCZ37eACHRGsncgavNyjVtINmcb7jnbt_EcgWwDZY9IzbnNo_riZRZTgo192gujRWg8IwTMJ-o36Sqa3fa5RthnYKWrrhsxa6_hj4X_v-Ir8XxhEBOmy3QuqpliCYLL-8_vbfKX3zzqfyfnu4CKf1870YDeoJoBwEcUHKC4INbA",
    alt: "Civil engineer reviewing highway alignment plans on site",
  },
};

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: "marcus-ferrari",
    role: "MANAGING PRINCIPAL · GEOMETRIC DESIGN",
    name: "Marco Bellini, PE",
    credentials: "MSc Civil Engineering · 22 Years Experience",
    bio: "Leads multi-tier interchange geometry and mountain corridor tunneling interfaces across Southern Europe and coastal expressways.",
    focusMetricLabel: "INTERCHANGES LED",
    focusMetricValue: "24 Major",
  },
  {
    id: "elena-kardash",
    role: "PRINCIPAL · STRUCTURAL PAVEMENT",
    name: "Elena Vance, PhD",
    credentials: "PhD Pavement Mechanics · 18 Years Experience",
    bio: "Specializes in heavy-freight perpetual pavements, marine-grade bridge decks, and porous drainage assemblies for high-rainfall corridors.",
    focusMetricLabel: "LANE-KM SPECIFIED",
    focusMetricValue: "2,100 km",
  },
  {
    id: "david-okafor",
    role: "DIRECTOR · ROAD SAFETY AUDITS",
    name: "Henrik Lindholm, CEng",
    credentials: "Certified Lead RSA · 16 Years Experience",
    bio: "Directs independent Stage 1–4 road safety audits, variable speed signage architecture, and work-zone traffic management reviews.",
    focusMetricLabel: "AUDIT PASS RATE",
    focusMetricValue: "99.4%",
  },
];
