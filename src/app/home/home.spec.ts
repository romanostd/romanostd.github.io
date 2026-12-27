import { existsSync } from 'node:fs';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Content, Lang } from '../content/content';
import { en } from '../content/en';
import { pt } from '../content/pt';
import { Home } from './home';

async function render(lang: Lang): Promise<{ fixture: ComponentFixture<Home>; page: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(Home);
  fixture.componentRef.setInput('lang', lang);
  await fixture.whenStable();
  return { fixture, page: fixture.nativeElement };
}

/** Same keys and list sizes, whatever the text says. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
  }
  return typeof value;
}

describe('Home', () => {
  it('has the same structure in both languages', () => {
    expect(shape(pt)).toEqual(shape(en));
  });

  it.each<[Lang, Content, string]>([
    ['en', en, 'en'],
    ['pt', pt, 'pt-BR'],
  ])('renders %s with its title and page language', async (lang, content, htmlLang) => {
    const { page } = await render(lang);
    expect(page.querySelector('h1')?.textContent).toContain(content.hero.title);
    expect(document.documentElement.lang).toBe(htmlLang);
    expect(document.title).toBe(content.meta.title);
  });

  it('points every in-page link to an element that exists', async () => {
    const { page } = await render('pt');
    const links = [...page.querySelectorAll('a[href*="#"]')];
    expect(links.length).toBe(5 + pt.hero.scene.length); // skip link, four in the menu, one per block
    for (const link of links) {
      const id = link.getAttribute('href')!.split('#')[1];
      expect(page.querySelector(`[id="${id}"]`), id).not.toBeNull();
    }
  });

  it('has an image for every project', () => {
    for (const item of [en, pt].flatMap(({ projects }) => [...projects.items, ...projects.others.items])) {
      expect(existsSync(`public/projects/${item.image}`), item.id).toBe(true);
    }
  });
});
