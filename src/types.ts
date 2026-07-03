export type Locale = "zh" | "en";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ContactItem {
  label: LocalizedText;
  value: string;
  href?: string;
}

export interface SkillGroup {
  title: LocalizedText;
  items: string[];
}

export interface HeroFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface EducationItem {
  period: string;
  school: LocalizedText;
  degree: LocalizedText;
}

export interface TimelineItem {
  period: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface Project {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  tools: string[];
  highlights: LocalizedText[];
  coverImage: string;
  gallery: string[];
  videoUrl?: string;
  videoUrls?: Array<{
    label: LocalizedText;
    url: string;
  }>;
  featured: boolean;
  detailAvailable: boolean;
  category: LocalizedText;
  year: string;
}

export interface SiteProfile {
  name: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  intro: LocalizedText;
  heroTags: LocalizedText[];
  heroFacts: HeroFact[];
  location: LocalizedText;
  resumePath: string;
  contacts: ContactItem[];
  about: LocalizedText[];
  education: EducationItem[];
  skills: SkillGroup[];
  sectionTitles: Record<
    "about" | "skills" | "projects" | "experience" | "contact",
    LocalizedText
  >;
}
