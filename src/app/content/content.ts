export type Lang = 'en' | 'pt';

export interface Strength {
  title: string;
  text: string;
}

/** A project with its image in public/projects/<image>. */
export interface Project {
  id: string;
  title: string;
  text: string;
  stack: string;
  image: string;
  alt: string;
  code: string;
  demo?: string;
  /** The image is a real screen, shown large. */
  wide?: boolean;
  /** What makes the project worth reading as a case. */
  points?: { title: string; text: string }[];
}

export interface Role {
  id: string;
  period: string;
  title: string;
  company: string;
  text: string;
}

/** A clickable block of the scene on the first screen. */
export interface SceneLink {
  block: 'erp' | 'bim' | 'crm' | 'agents' | 'store';
  target: string;
  label: string;
}

export interface Content {
  meta: { title: string; description: string };
  skip: string;
  nav: { strengths: string; projects: string; career: string; contact: string };
  otherLang: { label: string; path: string; lang: Lang };
  hero: { title: string; text: string; scene: SceneLink[] };
  strengths: { heading: string; items: Strength[] };
  projects: { heading: string; items: Project[]; code: string; demo: string };
  career: { heading: string; roles: Role[]; educationHeading: string; education: string[] };
  skills: { heading: string; groups: { name: string; items: string }[] };
  contact: { heading: string; text: string; message: string; email: string };
  footer: { name: string; source: string };
}

export const LINKS = {
  site: 'https://romanostd.github.io',
  linkedin: 'https://www.linkedin.com/in/romano-stedile/',
  github: 'https://github.com/romanostd',
  whatsapp: 'https://wa.me/5541987765507',
  source: 'https://github.com/romanostd/romanostd.github.io',
} as const;

/** Optional. Fill in an address to show an email link in the contact section. */
export const CONTACT_EMAIL: string = '';
