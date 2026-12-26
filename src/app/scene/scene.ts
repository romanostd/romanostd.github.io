import { Component, input } from '@angular/core';
import { SceneLink } from '../content/content';

/** Isometric scene: each block is a kind of system and links to the related case. */
@Component({
  selector: 'app-scene',
  template: `
    <img src="scene/paths.svg" alt="" width="760" height="620" />
    @for (link of links(); track link.block) {
      <a [class]="link.block" [attr.href]="path() + '#' + link.target">
        <img [src]="'scene/' + link.block + '.svg'" alt="" width="760" height="620" />
        <span>{{ link.label }}</span>
      </a>
    }
  `,
  styleUrl: './scene.scss',
})
export class Scene {
  readonly links = input.required<SceneLink[]>();
  readonly path = input.required<string>();
}
