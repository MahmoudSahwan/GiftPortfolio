export type Lang = "en" | "ar";
export type ThemeId = "noir-gold" | "cyber-emerald" | "cobalt-frost";
export type HeroMode = "cinema-hybrid" | "3d-only";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ThemeTokens {
  id: ThemeId;
  label: LocalizedText;
  swatch: string;
  bgVoid: string;
  bgSurface: string;
  bgElevated: string;
  accent: string;
  accentBright: string;
  accentRgb: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderSubtle: string;
  threePrimary: string;
  threeSecondary: string;
  threeFog: string;
}

export interface HeroChapter {
  index: string;
  tag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface OrbitSkill {
  label: string;
  category: "backend" | "ai" | "frontend" | "data";
  weight: number;
}

export interface BentoPillar {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  metricValue: number;
  metricSuffix: string;
  metricLabel: LocalizedText;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  impactMetric: LocalizedText;
  stack: string[];
  accentTag: string;
  artwork: "jorecord" | "pos" | "clinic" | "automation";
  iconImage?: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: {
    overview: LocalizedText;
    challenge: LocalizedText;
    architecture: LocalizedText;
    highlights: LocalizedText[];
  };
}

export interface TimelineMilestone {
  period: string;
  badge: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  description: LocalizedText;
}

export interface PortfolioConfig {
  defaults: {
    theme: ThemeId;
    lang: Lang;
    heroMode: HeroMode;
  };
  themes: Record<ThemeId, ThemeTokens>;
  brand: {
    name: LocalizedText;
    monogramPath: string;
    portraitPath: string;
    role: LocalizedText;
    tagline: LocalizedText;
    location: LocalizedText;
    timezone: string;
    availability: LocalizedText;
  };
  hero: {
    manifestUrl: string;
    chapters: HeroChapter[];
    primaryCta: LocalizedText;
    secondaryCta: LocalizedText;
  };
  skills: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    orbitNodes: OrbitSkill[];
    bentoPillars: BentoPillar[];
  };
  projects: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    items: ProjectItem[];
  };
  terminal: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    hostname: string;
    user: string;
  };
  timeline: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    milestones: TimelineMilestone[];
  };
  giftsVault: {
    badge: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
    itemsCount: LocalizedText;
    highlights: LocalizedText[];
    driveHubUrl: string;
    facebookPageUrl: string;
    ctaDrive: LocalizedText;
    ctaPage: LocalizedText;
  };
  contact: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    email: string;
    whatsapp: string;
    github: string;
    facebook: string;
    linkedin: string;
    cvUrl: string;
  };
}
