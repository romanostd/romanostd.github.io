import { Component, DOCUMENT, computed, effect, inject, input, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Building } from '../building/building';
import { CONTACT_EMAIL, Content, DISCOUNT_SNIPPET, Lang, LINKS } from '../content/content';
import { en } from '../content/en';
import { pt } from '../content/pt';

const CONTENT: Record<Lang, Content> = { en, pt };

@Component({
  selector: 'app-home',
  imports: [Building, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  /** Bound from the route data. */
  readonly lang = input<Lang>('en');

  protected readonly links = LINKS;
  protected readonly email = CONTACT_EMAIL;
  protected readonly snippet = DISCOUNT_SNIPPET;
  protected readonly t = computed(() => CONTENT[this.lang()]);
  protected readonly path = computed(() => (this.lang() === 'pt' ? '/pt/' : '/'));
  protected readonly current = signal<string | null>(null);

  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    effect(() => this.updateHead());
  }

  private updateHead(): void {
    const { title, description } = this.t().meta;
    const url = LINKS.site + this.path();

    this.document.documentElement.lang = this.lang() === 'pt' ? 'pt-BR' : 'en';
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: `${LINKS.site}/og.png` });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    this.setLink('canonical', url);
    this.setLink('alternate', `${LINKS.site}/`, 'en');
    this.setLink('alternate', `${LINKS.site}/pt/`, 'pt-BR');
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = `link[rel="${rel}"]` + (hreflang ? `[hreflang="${hreflang}"]` : '');
    let link = this.document.head.querySelector(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
