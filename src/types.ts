/** Shared, strict types for the whole site. No `any`, ever. */

export interface ProjectLinks {
  /** Live demo URL. '#' when there is no public deployment. */
  demo: string;
  /** GitHub repo URL. '#' when the repository is private. */
  github: string;
}

export interface ProjectImage {
  /** Public path, e.g. '/screenshots/caplocal-hero.png'. null → placeholder renders */
  desktop: string | null;
  mobile: string | null;
  /** Alt text describing what the screenshot shows */
  alt: string;
}

export interface Project {
  id: string;
  /** Outcome title (what it does for the business), never a tech title */
  outcomeTitle: string;
  /** What the card demonstrates to a technical reader — max 3, no filler. */
  tags: readonly string[];
  /** Explicit engineering role on the project. */
  role: string;
  /** Verified award or placement. Omit when there is none. */
  recognition?: string;
  /** Drives the Work-section filter tabs */
  category: 'web' | 'ai';
  problem: string;
  solution: string;
  /** Exactly 3 key capabilities */
  features: readonly [string, string, string];
  stack: readonly string[];
  image: ProjectImage;
  links: ProjectLinks;
  /** true → renders "Concept project" label */
  isConcept: boolean;
  /** Optional badge shown when the project has no live demo link. */
  statusLabel?: string;
}

export interface ServicePackage {
  id: string;
  /** Clear, outcome-phrased offer title */
  title: string;
  /** Target buyer & use case */
  audience: string;
  /** Typical delivery window (e.g. '1–2 weeks') */
  timeline: string;
  /** Indicative UK/EU pricing band */
  pricing: string;
  /** 1-2 sentence commercial pitch */
  pitch: string;
  /** Concrete deliverables included in this package */
  deliverables: readonly string[];
  /** Core stack used */
  tech: readonly string[];
  /** Highlights the flagship package */
  featured?: boolean;
}

export interface SiteLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  /** Primary professional title, shown in the hero */
  role: string;
  /** Condensed title for tight spaces */
  shortRole: string;
  /** Availability badge text */
  availability: string;
  /** Condensed availability for the persistent header beacon */
  availabilityShort: string;
  /** Core stack summary line shown under role */
  intro: string;
  valueProp: string;
  about: readonly string[];
  /** Core domains & engineering focus */
  interests: readonly string[];
  email: string;
  /** Optional Cal.com / Calendly booking URL — leave empty until created */
  calUrl: string;
  location: string;
  socials: readonly SiteLink[];
}

/** Deliberately coarse — no unverified star ratings. */
export type Proficiency = 'Core' | 'Applied' | 'Working Knowledge' | 'Exploring';

export interface SkillGroup {
  id: string;
  title: string;
  level: Proficiency;
  note: string;
  skills: readonly string[];
}

export interface RecognitionEntry {
  id: string;
  event: string;
  year: string;
  award: string;
  project: string;
  context: string;
}
