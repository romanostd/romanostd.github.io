import { Component, computed, input, output } from '@angular/core';
import { Role } from '../content/content';

const COLUMNS = 3;
const ROWS = 2;
const CELL = 58;
const FLOOR = 60;
const ORIGIN = { x: 130, y: 470 };

type Point = readonly [x: number, y: number, z: number];

/** Isometric projection of a grid point, as an SVG coordinate pair. */
export function project([x, y, z]: Point): string {
  const px = ORIGIN.x + (x - y) * CELL * 0.866;
  const py = ORIGIN.y + (x + y) * CELL * 0.5 - z * FLOOR;
  return `${px.toFixed(1)} ${py.toFixed(1)}`;
}

const line = (a: Point, b: Point) => `M${project(a)}L${project(b)}`;

export function slab(z: number): string {
  const corners: Point[] = [
    [0, 0, z],
    [COLUMNS, 0, z],
    [COLUMNS, ROWS, z],
    [0, ROWS, z],
  ];
  return `M${corners.map(project).join('L')}Z`;
}

function pillars(z: number): { back: string; front: string } {
  let back = '';
  let front = '';
  for (let x = 0; x <= COLUMNS; x++) {
    for (let y = 0; y <= ROWS; y++) {
      const path = line([x, y, z], [x, y, z + 1]);
      if (x === COLUMNS || y === ROWS) front += path;
      else back += path;
    }
  }
  return { back, front };
}

/** A building whose floors are career stages, from the oldest at the bottom to the newest at the top. */
@Component({
  selector: 'app-building',
  templateUrl: './building.html',
  styleUrl: './building.scss',
})
export class Building {
  readonly roles = input.required<Role[]>();
  readonly path = input.required<string>();
  readonly label = input.required<string>();
  readonly chosen = output<string>();

  protected readonly floors = computed(() =>
    [...this.roles()].reverse().map((role, z) => ({
      role,
      slab: slab(z),
      ...pillars(z),
      leader: `M${project([COLUMNS, 0, z])}h34`,
      textX: ORIGIN.x + COLUMNS * CELL * 0.866 + 42,
      textY: ORIGIN.y + COLUMNS * CELL * 0.5 - z * FLOOR + 6,
      latest: z === this.roles().length - 1,
    })),
  );
}
