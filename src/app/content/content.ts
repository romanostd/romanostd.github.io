export type Lang = 'en' | 'pt';

export interface Result {
  title: string;
  text: string;
}

export interface Role {
  id: string;
  period: string;
  title: string;
  company: string;
  text: string;
  /** Short text shown next to the floor in the drawing. */
  floor: { year: string; label: string };
}

export interface Project {
  name: string;
  text: string;
  stack: string;
  url: string;
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Content {
  meta: { title: string; description: string };
  skip: string;
  nav: { results: string; career: string; code: string; contact: string };
  otherLang: { label: string; path: string; lang: Lang };
  hero: { title: string; text: string; drawing: string };
  results: { heading: string; items: Result[] };
  career: { heading: string; roles: Role[]; educationHeading: string; education: string[] };
  code: {
    heading: string;
    featured: Project & { snippetCaption: string };
    projects: Project[];
    open: string;
  };
  skills: { heading: string; groups: { name: string; items: string }[] };
  contact: { heading: string; text: string; message: string; email: string };
  footer: string;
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

/** Taken from QuantityDiscountPolicy.cs in the Sales API repository. */
export const DISCOUNT_SNIPPET = `public static decimal Calculate(int quantity)
{
    if (quantity < 1)
        throw new DomainException("Quantity must be at least 1");

    if (quantity > MaxQuantity)
        throw new DomainException($"It is not possible to sell more than {MaxQuantity} identical items");

    if (quantity >= QuantityForTwentyPercent)
        return TwentyPercent;

    if (quantity >= MinQuantityForDiscount)
        return TenPercent;

    return 0m;
}`;
