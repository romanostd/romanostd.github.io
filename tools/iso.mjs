/** Small isometric drawing kit that returns SVG strings. */
export const U = 40;
const f = (n) => +n.toFixed(1);

/** Grid point to screen point, for an origin at (0, 0). */
export const pt = ([x, y, z = 0]) => [f((x - y) * 0.866 * U), f((x + y) * 0.5 * U - z * U)];
export const poly = (points, attrs) => `<path d="M${points.map((p) => pt(p).join(' ')).join('L')}Z" ${attrs}/>`;
export const line = (points, attrs) => `<path d="M${points.map((p) => pt(p).join(' ')).join('L')}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
export const fill = (color, extra = '') => `fill="${color}" ${extra}`;

/** Three tones per material: top, left face, right face. */
export const TONES = {
  amber: ['#ffc678', '#f29a2e', '#d67d14'],
  sky: ['#cfeaf6', '#8fc4dc', '#5f9dbb'],
  blue: ['#5aa7cf', '#2b789f', '#1b5a7c'],
  ink: ['#2c5875', '#1b4058', '#132f43'],
  white: ['#ffffff', '#dbe8ef', '#bccfda'],
  coral: ['#ff9d85', '#e8694a', '#c34c30'],
  teal: ['#7fd8cb', '#35a596', '#1f7c70'],
  grey: ['#b9c6ce', '#92a3ad', '#73858f'],
};

export function box(x, y, z, w, d, h, tone) {
  const [top, left, right] = TONES[tone];
  const X = x + w, Y = y + d, Z = z + h;
  return (
    poly([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], fill(left)) +
    poly([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], fill(right)) +
    poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], fill(top))
  );
}

/** Only the visible edges of a box. */
export function wire(x, y, z, w, d, h, color, width = 2, dash = '') {
  const X = x + w, Y = y + d, Z = z + h;
  const s = `stroke="${color}" stroke-width="${width}" ${dash && `stroke-dasharray="${dash}"`}`;
  return (
    line([[x, Y, z], [X, Y, z], [X, y, z], [X, y, Z], [x, y, Z], [x, Y, Z], [x, Y, z]], s) +
    line([[x, Y, Z], [X, Y, Z], [X, y, Z]], s) +
    line([[X, Y, z], [X, Y, Z]], s)
  );
}

export function cylinder(x, y, z, r, h, tone, stroke = '') {
  const [top, left, right] = TONES[tone];
  const [cx, cy] = pt([x, y, z]), rx = f(r * U * 1.2247), ry = f(r * U * 0.7071), H = f(h * U);
  return (
    `<path d="M${cx - rx} ${f(cy - H)}V${cy}a${rx} ${ry} 0 0 0 ${2 * rx} 0V${f(cy - H)}Z" fill="${left}" ${stroke}/>` +
    `<path d="M${cx} ${f(cy - H)}V${f(cy + ry)}a${rx} ${ry} 0 0 0 ${rx} ${-ry}V${f(cy - H)}Z" fill="${right}" opacity=".7"/>` +
    `<ellipse cx="${cx}" cy="${f(cy - H)}" rx="${rx}" ry="${ry}" fill="${top}" ${stroke}/>`
  );
}

export function ghostCylinder(x, y, z, r, h, color) {
  const [cx, cy] = pt([x, y, z]), rx = f(r * U * 1.2247), ry = f(r * U * 0.7071), H = f(h * U);
  const s = `fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="7 7" stroke-linecap="round"`;
  return `<path d="M${cx - rx} ${f(cy - H)}V${cy}a${rx} ${ry} 0 0 0 ${2 * rx} 0V${f(cy - H)}" ${s}/><ellipse cx="${cx}" cy="${f(cy - H)}" rx="${rx}" ry="${ry}" ${s}/>`;
}

export const at = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`;
/** Rows of windows on the left (y) and right (x) faces of a box. */
export function windows(x, y, z, w, d, h, cols, rows, color) {
  let out = '';
  for (let r = 0; r < rows; r++) {
    const z0 = z + (h * (r + 0.3)) / rows, z1 = z + (h * (r + 0.75)) / rows;
    for (let c = 0; c < cols; c++) {
      const a = (c + 0.22) / cols, b = (c + 0.78) / cols;
      out += poly([[x + w * a, y + d, z0], [x + w * b, y + d, z0], [x + w * b, y + d, z1], [x + w * a, y + d, z1]], fill(color));
      out += poly([[x + w, y + d * a, z0], [x + w, y + d * b, z0], [x + w, y + d * b, z1], [x + w, y + d * a, z1]], fill(color, 'opacity=".75"'));
    }
  }
  return out;
}
/** Building frame: slabs and columns, with the lower floors closed. */
export function frame(x, y, z, w, d, floors, closed, edge = '#cfeaf6') {
  let out = '';
  for (let i = 0; i < floors; i++) {
    const z0 = z + i * 0.8;
    if (i < closed) {
      out += box(x, y, z0, w, d, 0.8, i % 2 ? 'sky' : 'white') + windows(x, y, z0, w, d, 0.8, 3, 1, '#1b5a7c');
    } else {
      const s = `stroke="${edge}" stroke-width="3"`;
      out += line([[x, y, z0], [x, y, z0 + 0.8]], s.replace('3"', '2"') + ' opacity=".5"');
      for (const [a, b] of [[x, y + d], [x + w / 2, y + d], [x + w, y + d], [x + w, y + d / 2], [x + w, y]]) out += line([[a, b, z0], [a, b, z0 + 0.8]], s);
      out += box(x, y, z0 + 0.72, w, d, 0.1, i === floors - 1 ? 'amber' : 'sky');
    }
  }
  return out;
}
