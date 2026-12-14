export type Locale = "en" | "pt";

/** Bilingual string resolved by the active locale. */
export type Localized = Record<Locale, string>;

export interface SocialLink {
  label: string;
  /** Real URL when provided. "" renders a disabled "soon" state — never a fake link. */
  href: string;
}

export interface Profile {
  firstName: string;
  middleName: string;
  lastName: string;
  fullName: string;
  roles: Localized[];
  statement: Localized;
  signature: Localized;
  /** TODO: replace with the real contact email. */
  email: string;
  location: Localized;
  socials: SocialLink[];
}

export type ProjectKind = "placeholder-real" | "conceptual";

export interface Project {
  id: string;
  kind: ProjectKind;
  index: string;
  title: Localized;
  category: Localized;
  description: Localized;
  technologies: string[];
  role: Localized;
  year: string;
  /** null = not available yet (rendered as unavailable, never invented). */
  demoUrl: string | null;
  repoUrl: string | null;
  /** Cover artwork seed: hue/pattern driver for the generated cover. */
  coverHue: number;
}

export interface SkillCategory {
  id: string;
  title: Localized;
  summary: Localized;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: Localized;
  organization: Localized;
  description: Localized;
  /** true for rows that still need real data from the developer. */
  placeholder?: boolean;
}
