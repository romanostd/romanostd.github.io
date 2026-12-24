/** Draws the case covers and the scene on the first screen. Run with: npm run draw */
import { writeFileSync, mkdirSync } from 'node:fs';
import { at, box, cylinder, fill, frame, ghostCylinder, line, poly, windows, wire, pt } from './iso.mjs';

const check = (x, y, r, c = '#1f7c70') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.42} ${y}l${r * 0.3} ${r * 0.34}l${r * 0.55} ${-r * 0.62}" fill="none" stroke="#fff" stroke-width="${r * 0.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const floor = (x, y, w, d, color, z = 0) => poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], fill(color));

/** A sheet standing on the left face plane, with rows of data. */
function sheet(x, y, z, w, h, rows, total = true) {
  let s = box(x, y - 0.12, z, w, 0.12, h, 'white');
  const bar = (a, b, z0, t, c) => poly([[x + a, y, z0], [x + b, y, z0], [x + b, y, z0 + t], [x + a, y, z0 + t]], fill(c));
  s += bar(0.25, w * 0.6, z + h - 0.5, 0.2, '#1b4058');
  for (let i = 0; i < rows; i++) {
    const q = z + h - 0.95 - i * 0.42;
    s += bar(0.25, w * (0.42 + ((i * 7) % 3) * 0.07), q, 0.14, '#9db8c6') + bar(w * 0.72, w - 0.25, q, 0.14, '#5f9dbb');
  }
  if (total) s += bar(w * 0.55, w - 0.25, z + 0.22, 0.26, '#f29a2e');
  return s;
}
const chip = (x, y, z, size, tone) => {
  let s = '';
  for (let i = 1; i <= 4; i++) {
    const k = (size * i) / 5;
    s += line([[x + k, y + size, z + 0.12], [x + k, y + size + 0.35, z + 0.12], [x + k, y + size + 0.35, z]], 'stroke="#cfeaf6" stroke-width="5"');
    s += line([[x + size, y + k, z + 0.12], [x + size + 0.35, y + k, z + 0.12], [x + size + 0.35, y + k, z]], 'stroke="#cfeaf6" stroke-width="5"');
  }
  s += box(x, y, z, size, size, 0.42, tone);
  s += poly([[x + size * 0.28, y + size * 0.28, z + 0.42], [x + size * 0.72, y + size * 0.28, z + 0.42], [x + size * 0.72, y + size * 0.72, z + 0.42], [x + size * 0.28, y + size * 0.72, z + 0.42]], fill('#fff'));
  return s;
};
/** A shop: walls, striped awning, window and door. */
function shop(x, y, z) {
  let s = box(x, y, z, 2.4, 2, 1.7, 'white');
  s += poly([[x + 0.2, y + 2, z + 0.35], [x + 1.4, y + 2, z + 0.35], [x + 1.4, y + 2, z + 1.05], [x + 0.2, y + 2, z + 1.05]], fill('#2b789f'));
  s += poly([[x + 1.65, y + 2, z], [x + 2.15, y + 2, z], [x + 2.15, y + 2, z + 1.05], [x + 1.65, y + 2, z + 1.05]], fill('#1b4058'));
  s += poly([[x + 2.4, y + 0.4, z + 0.4], [x + 2.4, y + 1.6, z + 0.4], [x + 2.4, y + 1.6, z + 1.05], [x + 2.4, y + 0.4, z + 1.05]], fill('#1b5a7c'));
  for (let i = 0; i < 6; i++) s += poly([[x + i * 0.4, y + 2, z + 1.6], [x + (i + 1) * 0.4, y + 2, z + 1.6], [x + (i + 1) * 0.4, y + 2.55, z + 1.2], [x + i * 0.4, y + 2.55, z + 1.2]], fill(i % 2 ? '#fff' : '#e8694a'));
  s += box(x - 0.08, y - 0.08, z + 1.6, 2.56, 2.16, 0.16, 'coral');
  return s;
}
const parcel = (x, y, z, s = 0.7, tone = 'amber') => box(x, y, z, s, s, s * 0.8, tone) + poly([[x + s * 0.4, y, z + s * 0.8], [x + s * 0.6, y, z + s * 0.8], [x + s * 0.6, y + s, z + s * 0.8], [x + s * 0.4, y + s, z + s * 0.8]], fill('#fff', 'opacity=".8"')) + poly([[x + s * 0.4, y + s, z + s * 0.45], [x + s * 0.6, y + s, z + s * 0.45], [x + s * 0.6, y + s, z + s * 0.8], [x + s * 0.4, y + s, z + s * 0.8]], fill('#fff', 'opacity=".55"'));
const person = (x, y, z, w, h, color) => {
  let s = box(x, y, z, w, 0.12, h, 'white');
  const [cx, cy] = pt([x + w / 2, y + 0.12, z + h * 0.68]);
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${w * 7.4}" ry="${w * 8.6}" fill="${color}"/>`;
  const b = (a, c, q, t, k) => poly([[x + a, y + 0.12, q], [x + c, y + 0.12, q], [x + c, y + 0.12, q + t], [x + a, y + 0.12, q + t]], fill(k));
  return s + b(w * 0.2, w * 0.8, z + h * 0.3, 0.13, '#1b4058') + b(w * 0.2, w * 0.62, z + h * 0.15, 0.11, '#9db8c6');
};

const covers = {
  bim: ['#0f5d86', () => {
    let s = floor(-3.6, -3, 7.2, 6.4, '#0c4c6e') + wire(-3.6, -3, 0, 7.2, 6.4, 0, '#3c86ab', 1.5);
    s += frame(-2.9, -2.4, 0, 3, 3, 5, 3);
    s += line([[0.4, 0.8, 0.02], [1.2, 0.8, 0.02], [1.2, 1.9, 0.02]], 'stroke="#ffc678" stroke-width="4" stroke-dasharray="2 11"');
    s += at(150, 22, sheet(-1.9, 2, 0, 3.4, 3.5, 5));
    return at(400, 330, s);
  }],
  erp: ['#1f7c70', () => {
    let s = floor(-4.2, -2.6, 8.4, 5.6, '#1a6a60');
    s += box(-3.7, -1.6, 0, 2.3, 2.6, 3, 'grey') + windows(-3.7, -1.6, 0, 2.3, 2.6, 3, 3, 4, '#5c6d76');
    s += line([[-1, 0.6, 0.02], [0.1, 0.6, 0.02]], 'stroke="#fff" stroke-width="5"') + line([[-0.15, 0.35, 0.02], [0.1, 0.6, 0.02], [-0.15, 0.85, 0.02]], 'stroke="#fff" stroke-width="5"');
    s += box(0.7, -2, 0, 1.4, 1.4, 1.5, 'white') + windows(0.7, -2, 0, 1.4, 1.4, 1.5, 2, 2, '#35a596');
    s += box(2.3, -2, 0, 1.4, 1.4, 0.9, 'sky') + windows(2.3, -2, 0, 1.4, 1.4, 0.9, 2, 1, '#1b5a7c');
    s += box(0.7, -0.4, 0, 1.4, 1.4, 0.9, 'sky') + windows(0.7, -0.4, 0, 1.4, 1.4, 0.9, 2, 1, '#1b5a7c');
    s += wire(2.3, -0.4, 0, 1.4, 1.4, 0.9, '#bff0e7', 2, '6 7') + box(2.3, -0.4, 1.5, 1.4, 1.4, 0.9, 'amber') + windows(2.3, -0.4, 1.5, 1.4, 1.4, 0.9, 2, 1, '#8c4f06');
    return at(400, 320, s);
  }],
  storage: ['#ffb454', () => {
    let s = floor(-2.7, -2.7, 5.4, 5.4, '#f5a13a');
    s += cylinder(0, 0, 0, 1.75, 0.72, 'ink');
    for (let i = 1; i < 5; i++) s += ghostCylinder(0, 0, i * 0.86, 1.75, 0.72, '#7a4604');
    const [x, y] = pt([0, 1.72, 0.4]);
    s += `<circle cx="${x + 30}" cy="${y + 14}" r="6" fill="#7fd8cb"/><circle cx="${x + 50}" cy="${y + 20}" r="6" fill="#ffc678"/>`;
    return at(400, 410, s);
  }],
  squad: ['#e8694a', () => {
    const column = (x, y, n, tone) => {
      let s = '';
      for (let i = 0; i < 10; i++) s += i < n ? box(x, y, i * 0.44, 1.9, 1.9, 0.38, tone) : wire(x, y, i * 0.44, 1.9, 1.9, 0.38, '#ffcfc2', 1.6);
      return s;
    };
    let s = floor(-3.8, -2, 7.9, 4, '#d55a3c');
    s += column(-3.3, -1, 8, 'ink') + column(1.6, -1, 1, 'white');
    s += line([[-0.9, 0.2, 0.02], [0.75, 0.2, 0.02]], 'stroke="#fff" stroke-width="5"') + line([[0.45, -0.1, 0.02], [0.75, 0.2, 0.02], [0.45, 0.5, 0.02]], 'stroke="#fff" stroke-width="5"');
    return at(400, 395, s);
  }],
  agents: ['#0b2233', () => {
    let s = floor(-5, -1.9, 10, 3.8, '#11304a');
    const rail = (a, b) => line([[a, 0.2, 0.02], [b, 0.2, 0.02]], 'stroke="#ffb454" stroke-width="5" stroke-dasharray="1 12"');
    s += rail(-2.4, -1.1) + rail(1.1, 2.4);
    s += sheet(-4.6, 0.6, 0, 2, 2.5, 3, false);
    s += chip(-0.9, -0.7, 0, 1.8, 'amber');
    const [a, b] = pt([0, 0.2, 2.1]);
    for (const [dx, dy, c] of [[-62, 4, '#7fd8cb'], [0, -34, '#ff9d85'], [62, 4, '#cfeaf6']]) s += `<path d="M${a} ${b + 62}L${a + dx} ${b + dy}" stroke="#5f9dbb" stroke-width="3"/><circle cx="${a + dx}" cy="${b + dy}" r="17" fill="${c}"/>`;
    s += box(2.7, -0.7, 0, 1.8, 1.8, 0.5, 'white') + box(2.7, -0.7, 0.62, 1.8, 1.8, 0.5, 'sky');
    const [m, n] = pt([3.6, 0.2, 1.9]);
    return at(400, 340, s + check(m, n, 34));
  }],
  sales: ['#cfe3ec', () => {
    let s = floor(-4.8, -2, 9.6, 4, '#bcd5e1');
    const pile = (x, layers, tone) => { let o = ''; layers.forEach((n, z) => { for (let i = 0; i < n; i++) { const c = n > 2 ? 2 : n; o += parcel(x + (i % c) * 0.86, -0.9 + Math.floor(i / c) * 0.86, z * 0.68, 0.8, tone); } }); return o; };
    s += pile(-4.2, [3], 'sky') + pile(-1, [4, 2], 'amber') + pile(2.2, [4, 4, 4], 'coral');
    const tag = (x, z, t, c) => { const [a, b] = pt([x, 0, z]); return `<g transform="translate(${a} ${b})"><rect x="-46" y="-25" width="92" height="50" rx="8" fill="${c}"/><text y="10" text-anchor="middle" font-family="Barlow,Arial,sans-serif" font-weight="600" font-size="28" fill="#fff">${t}</text></g>`; };
    s += tag(-3.35, 2.2, '0%', '#46606f') + tag(-0.15, 2.9, '10%', '#d67d14') + tag(3.05, 3.7, '20%', '#c34c30');
    return at(400, 330, s);
  }],
  store: ['#ffd9a1', () => {
    let s = floor(-3.8, -2.9, 7.6, 6.4, '#f7c884');
    s += at(-20, -20, `<g transform="scale(1.25)">${shop(-2.2, -1.9, 0)}</g>`);
    const jar = (x, y, tone) => cylinder(x, y, 0, 0.42, 0.95, tone) + cylinder(x, y, 0.95, 0.34, 0.22, 'ink');
    s += jar(1.6, 1.5, 'teal') + jar(0.5, 2.5, 'coral') + jar(1.7, 2.7, 'white') + parcel(2.5, 0.2, 0, 1, 'amber');
    return at(400, 330, s);
  }],
  vehicles: ['#8fc4b8', () => {
    let s = floor(-4, -3.4, 8, 6.8, '#a9d6cb');
    const road = (p) => line(p, 'stroke="#f3f8fa" stroke-width="34"') + line(p, 'stroke="#92a3ad" stroke-width="3" stroke-dasharray="12 12"');
    s += box(-3.5, -2.9, 0, 1.6, 1.4, 0.7, 'white') + box(1.6, -2.8, 0, 1.8, 1.3, 1.1, 'sky') + box(-3.4, 1.3, 0, 1.5, 1.6, 0.5, 'teal');
    s += road([[-4, 0, 0], [0.6, 0, 0], [0.6, 3.4, 0]]) + road([[0.6, 0, 0], [0.6, -3.4, 0]]);
    s += box(-2.9, -0.4, 0.14, 1.5, 0.75, 0.85, 'amber') + box(-1.4, -0.4, 0.14, 0.6, 0.75, 0.6, 'ink');
    const pin = (x, y, c, t) => { const [a, b] = pt([x, y, 0]); return `<ellipse cx="${a}" cy="${b}" rx="15" ry="8" fill="#0b2233" opacity=".25"/><path d="M${a} ${b}c-9-24-31-38-31-63a31 31 0 0 1 62 0c0 25-22 39-31 63Z" fill="${c}"/><text x="${a}" y="${b - 54}" text-anchor="middle" font-family="Barlow,Arial,sans-serif" font-weight="600" font-size="23" fill="#fff">${t}</text>`; };
    s += pin(0.6, -2.2, '#c34c30', '8h') + pin(2.6, 1.2, '#1b5a7c', '3h') + pin(-1.6, 2.5, '#1b4058', '1h');
    return at(400, 320, s);
  }],
  orbita: ['#0c1124', () => {
    const planet = (x, y, r, a, b, c, glyph) => `<g transform="translate(${x - r} ${y - r}) scale(${r / 32})"><circle cx="32" cy="32" r="30" fill="${b}"/><path d="M32 62a30 30 0 0 0 30-30c0-6-2-12-5-16 1 22-14 38-41 41 5 3 10 5 16 5Z" fill="${c}"/><ellipse cx="21" cy="17" rx="9" ry="5" transform="rotate(-35 21 17)" fill="${a}" opacity=".7"/><g fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round">${glyph}</g></g>`;
    let s = '<g fill="none" stroke="#35427a" stroke-width="2.500"><ellipse cx="400" cy="300" rx="190" ry="112" transform="rotate(-16 400 300)"/><ellipse cx="400" cy="300" rx="335" ry="205" transform="rotate(-16 400 300)"/></g>';
    s += '<g transform="rotate(-28 400 300)" fill="none" stroke="#9fd8ff" stroke-width="11" stroke-linecap="round"><path d="M294 300a106 38 0 0 1 212 0" opacity=".45"/><circle cx="400" cy="300" r="56" fill="#ff9d3c" stroke="none"/><path d="M400 356a56 56 0 0 0 56-56c0-9-2-18-6-25-1 40-38 66-82 69 9 8 20 12 32 12Z" fill="#e4680f" stroke="none"/><path d="M294 300a106 38 0 0 0 212 0"/></g>';
    s += planet(575, 215, 50, '#ffd9a1', '#ff7a2a', '#cf4a0c', '<path fill="#fff" stroke="none" d="M33 13c2 7-1.500 10.500-4.500 14C25 31 21.500 34.500 21.500 40c0 6.600 4.900 11.500 11 11.500S44 46.500 44 39.500c0-5-2.300-8.400-4.700-11.200.2 3.200-.9 5.700-3.400 7 .9-7.600-.5-16-2.900-22.300z"/>');
    s += planet(232, 372, 50, '#ffd3df', '#d2557f', '#97305a', '<rect x="16" y="18" width="32" height="26" rx="5"/><circle cx="32" cy="31" r="5.500"/><path d="M32 25.500v-2M37.500 31h2M23 44v4M41 44v4"/>');
    s += planet(590, 452, 58, '#dbe3ff', '#5270ee', '#2f47b8', '<rect x="15" y="18" width="9" height="28" rx="3"/><rect x="28" y="18" width="9" height="19" rx="3"/><rect x="41" y="18" width="8" height="11" rx="3"/>');
    s += planet(178, 170, 58, '#f0ffb8', '#84b51a', '#5a800c', '<path d="M15 26v12M21 21v22M43 21v22M49 26v12M21 32h22"/>');
    return s;
  }],
};

mkdirSync('public/cases', { recursive: true });
/** Part of the 800 x 600 canvas to show: x, y, width (height keeps 4:3). */
const crops = { bim: [110, 25, 580], erp: [120, 50, 560], storage: [165, 150, 470], squad: [130, 80, 545], agents: [120, 95, 560], sales: [120, 85, 560], store: [110, 65, 560], vehicles: [110, 60, 580], orbita: [0, 0, 800] };
for (const [name, [ground, draw]] of Object.entries(covers)) {
  const [cx, cy, cw] = crops[name];
  writeFileSync(`public/cases/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cx} ${cy} ${cw} ${cw * 0.75}"><rect width="800" height="600" fill="${ground}"/>${draw()}</svg>\n`);
}

// ---------- scene on the first screen ----------
const wireStyle = 'stroke="#ffb454" stroke-width="4" stroke-dasharray="1 11"';
const link = (...p) => line(p, wireStyle);
const pad = (x, y, w, d) => box(x, y, -0.18, w, d, 0.18, 'ink');
const blocks = {
  // drawn from back to front
  erp: pad(-5.2, -5.2, 3.7, 3.7) + box(-4.8, -4.8, 0, 1.4, 1.4, 2.9, 'white') + windows(-4.8, -4.8, 0, 1.4, 1.4, 2.9, 2, 5, '#1b5a7c') + box(-3.3, -4.8, 0, 1.4, 1.4, 1.9, 'sky') + windows(-3.3, -4.8, 0, 1.4, 1.4, 1.9, 2, 3, '#1b5a7c') + box(-4.8, -3.3, 0, 1.4, 1.4, 1.5, 'teal') + windows(-4.8, -3.3, 0, 1.4, 1.4, 1.5, 2, 2, '#0e5148') + box(-3.3, -3.3, 0, 1.4, 1.4, 0.8, 'amber'),
  bim: pad(1.5, -5.2, 3.7, 3.7) + frame(2, -4.7, 0, 2.7, 2.7, 5, 2),
  crm: pad(-5.2, 1.5, 3.7, 3.7) + person(-4.7, 2, 0, 1.5, 2.1, '#e8694a') + person(-3.3, 2.9, 0, 1.5, 2.1, '#35a596') + person(-4.6, 4, 0, 1.5, 2.1, '#f29a2e'),
  store: pad(2.1, 2.1, 3.7, 3.7) + shop(2.4, 2.4, 0) + parcel(4.95, 2.8, 0, 0.6) + parcel(4.9, 4.8, 0, 0.7) + parcel(4, 5, 0, 0.6, 'sky'),
};
const agents = pad(-1.5, -1.5, 3, 3) + chip(-0.95, -0.95, 0, 1.9, 'amber');
const paths = link([-1.5, 0, -0.18], [-3.4, 0, -0.18], [-3.4, -1.5, -0.18]) + link([-3.4, 0, -0.18], [-3.4, 1.5, -0.18]) + link([0, 1.5, -0.18], [0, 3.9, -0.18], [2.1, 3.9, -0.18]) + link([1.5, 0, -0.18], [3.4, 0, -0.18], [3.4, -1.5, -0.18]) + link([3.4, 0, -0.18], [3.4, 2.1, -0.18]);
/** The same blocks side by side, for wide formats. */
const place = (id, x, y, dx, dy) => { const [a, b] = pt([dx, dy]); return at(x - a, y - b, all[id]); };
const order = ['erp', 'bim', 'crm', 'agents', 'store'];
const all = { paths, ...blocks, agents };
mkdirSync('public/scene', { recursive: true });
for (const name of ['paths', ...order]) {
  writeFileSync(`public/scene/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-380 -330 760 620">${all[name]}</svg>\n`);
}

// ---------- logo: a block with an R on its front face ----------
const face = (p) => p.map(([x, z]) => [x, 1, z]);
const letter = line(face([[0.27, 0.17], [0.27, 0.83], [0.6, 0.83], [0.73, 0.72], [0.73, 0.58], [0.6, 0.47], [0.27, 0.47]]), 'stroke="#0b2233" stroke-width="6"') + line(face([[0.5, 0.47], [0.74, 0.17]]), 'stroke="#0b2233" stroke-width="6"');
const logo = (view, ground = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}">${ground}${box(0, 0, 0, 1, 1, 1, 'amber')}${letter}</svg>\n`;
writeFileSync('public/logo.svg', logo('-42 -42 84 84'));
writeFileSync('public/favicon.svg', logo('-56 -56 112 112', '<rect x="-56" y="-56" width="112" height="112" rx="24" fill="#0b2233"/>'));

const strip = '<path d="M80 330H1000" stroke="#ffb454" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>' + place('crm', 90, 300, -3.35, 3.35) + place('erp', 330, 300, -3.35, -3.35) + place('agents', 545, 300, 0, 0) + place('store', 760, 300, 3.95, 3.95) + place('bim', 1000, 300, 3.35, -3.35);
writeFileSync('tools/strip.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 60 1220 340">${strip}</svg>\n`);
