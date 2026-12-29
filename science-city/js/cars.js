/* سيارات بأشكال شوارع الأردن (بلا شعارات شركات): هيكل من مقاطع متتالية، زجاج وأعمدة،
   مقصورة وسائق، تفاصيل أمامية وخلفية، باب ينفتح، وانبعاج عند الصدم.
   z من الخلف (-) إلى المقدمة (+)، والسائق على اليسار (+x). */
import { surf } from './surface.js';
import { THREE, canvasTex, rng } from './core.js';
import { spline } from './loft.js';
import { sitIn } from './people.js';
import { model, merge, loadHi } from './models.js';

/* ---------- القياسات: top خط الغطاء والحزام، roof خط السقف، ws/rw بداية الزجاجين، cp نهاية الزجاج الجانبي ---------- */
export const SPEC = {
  sedan: { L: 2.3, W: 1.8, r: 0.33, fa: 1.4, ra: -1.36, gc: 0.17, mass: 1400, face: 'car',
    top: [[-2.3, .86], [-2.24, .98], [-2.0, 1.02], [-1.5, 1.03], [-1.05, .99], [0, .955], [.95, .935], [1.45, .91], [1.9, .85], [2.2, .79], [2.3, .74]],
    roof: [[-1.52, 1.02], [-1.15, 1.28], [-.72, 1.42], [-.25, 1.465], [.15, 1.43], [.55, 1.28], [1.05, .93]],
    ws: .2, rw: -.72, pillars: [[-.2, .045, 'k']], cp: -1.02, doors: [.95, -.2, -1.14] },
  hybrid: { L: 2.27, W: 1.77, r: 0.32, fa: 1.36, ra: -1.34, gc: 0.16, mass: 1400, face: 'car',
    top: [[-2.27, .92], [-2.2, 1.08], [-1.9, 1.1], [-1.2, 1.02], [0, .93], [1.05, .9], [1.6, .83], [2.0, .76], [2.2, .71], [2.27, .66]],
    roof: [[-2.1, 1.1], [-1.6, 1.3], [-.9, 1.45], [-.2, 1.49], [.35, 1.43], [.85, 1.2], [1.35, .89]],
    ws: .25, rw: -.95, pillars: [[-.22, .045, 'k']], cp: -1.28, doors: [1.02, -.22, -1.18] },
  ev: { L: 2.28, W: 1.89, r: 0.36, fa: 1.45, ra: -1.4, gc: 0.19, mass: 1900, face: 'ev', floating: true, clad: true,
    top: [[-2.28, .98], [-2.2, 1.14], [-1.6, 1.16], [-.5, 1.09], [.6, 1.05], [1.3, 1.01], [1.85, .93], [2.15, .85], [2.28, .76]],
    roof: [[-2.1, 1.17], [-1.75, 1.48], [-1.0, 1.6], [-.2, 1.63], [.4, 1.56], [.85, 1.35], [1.32, 1.02]],
    ws: .35, rw: -1.65, pillars: [[-.15, .05, 'k'], [-1.2, .04, 'k']], cp: -1.55, doors: [1.12, -.15, -1.14] },
  suv: { L: 2.3, W: 1.87, r: 0.36, fa: 1.42, ra: -1.36, gc: 0.22, mass: 1800, face: 'suv', clad: true, rails: true,
    top: [[-2.3, 1.05], [-2.24, 1.18], [-1.5, 1.17], [0, 1.08], [1.0, 1.06], [1.55, 1.03], [1.95, .96], [2.2, .89], [2.3, .82]],
    roof: [[-2.22, 1.18], [-2.0, 1.58], [-1.3, 1.7], [-.2, 1.72], [.35, 1.66], [.8, 1.44], [1.25, 1.04]],
    ws: .3, rw: -1.95, pillars: [[-.15, .05, 'k'], [-1.35, .06, 'p']], cp: -1.78, doors: [1.08, -.15, -1.14] },
  x4: { L: 2.45, W: 1.97, r: 0.41, fa: 1.55, ra: -1.45, gc: 0.27, mass: 2400, face: 'suv', clad: true, rails: true, steps: true, spare: true,
    top: [[-2.45, 1.12], [-2.4, 1.22], [-1.5, 1.23], [0, 1.19], [1.2, 1.18], [1.9, 1.15], [2.3, 1.07], [2.45, .96]],
    roof: [[-2.42, 1.24], [-2.34, 1.8], [-1.7, 1.93], [.2, 1.94], [.6, 1.88], [.95, 1.62], [1.25, 1.18]],
    ws: .55, rw: -2.25, pillars: [[-.1, .06, 'k'], [-1.2, .07, 'p']], cp: -2.18, doors: [1.08, -.1, -1.16], tumble: .14 },
  pickup: { L: 2.66, W: 1.86, r: 0.39, fa: 1.72, ra: -1.55, gc: 0.29, mass: 2100, face: 'suv', bed: [-0.92, 0.84, 1.17],
    top: [[-.92, 1.14], [0, 1.14], [1.1, 1.13], [1.75, 1.09], [2.3, 1.03], [2.55, .97], [2.66, .9]],
    roof: [[-.9, 1.16], [-.84, 1.7], [-.45, 1.82], [.35, 1.83], [.7, 1.76], [1.05, 1.5], [1.38, 1.13]],
    ws: .65, rw: -.82, pillars: [[.05, .06, 'k']], cp: -.72, doors: [1.2, .05, -.8], tumble: .15 },
  sport: { L: 2.25, W: 1.88, r: 0.35, fa: 1.38, ra: -1.35, gc: 0.12, mass: 1500, face: 'car', spoiler: true,
    top: [[-2.25, .82], [-2.15, .94], [-1.6, .96], [-.8, .9], [.3, .84], [1.0, .82], [1.6, .76], [2.0, .68], [2.25, .56]],
    roof: [[-1.6, .95], [-1.0, 1.17], [-.45, 1.27], [0, 1.27], [.35, 1.18], [.95, .83]],
    ws: .05, rw: -.6, pillars: [], cp: -.85, doors: [.75, -.65] },
  van: { L: 2.45, W: 1.94, r: 0.35, fa: 1.55, ra: -1.45, gc: 0.2, mass: 2000, face: 'car', stripe: 0x0ea5c4,
    top: [[-2.45, 1.0], [-2.4, 1.1], [0, 1.08], [1.4, 1.08], [1.9, 1.03], [2.3, .9], [2.45, .78]],
    roof: [[-2.42, 1.12], [-2.36, 1.95], [-1.8, 2.1], [.6, 2.1], [1.05, 2.0], [1.55, 1.6], [1.95, 1.04]],
    ws: 1.0, rw: -2.3, pillars: [[.3, .06, 'k'], [-.9, .07, 'p']], cp: -1.9, doors: [1.65, .3, -.9], tumble: .12 },
  /* ---------- أسطول إضافي: تصاميم أصلية بلا شعارات ولا أسماء شركات ---------- */
  lux: { L: 2.66, W: 1.93, r: 0.37, fa: 1.66, ra: -1.56, gc: 0.16, mass: 2100, face: 'car', grille: 'tall', spokes: 10,
    top: [[-2.66, .84], [-2.56, .99], [-2.1, 1.04], [-1.5, 1.05], [-1.05, 1.02], [0, .99], [.85, .975], [1.6, .96], [2.3, .92], [2.55, .86], [2.66, .77]],
    roof: [[-1.6, 1.05], [-1.2, 1.33], [-.75, 1.47], [-.2, 1.5], [.25, 1.45], [.6, 1.3], [1.02, .97]],
    ws: .2, rw: -.75, pillars: [[-.2, .05, 'k'], [-1.18, .035, 'k']], cp: -1.12, doors: [.92, -.2, -1.28] },
  hatch: { L: 1.92, W: 1.72, r: 0.31, fa: 1.22, ra: -1.18, gc: 0.17, mass: 1100, face: 'car', spokes: 6,
    top: [[-1.92, .92], [-1.86, 1.04], [-1.3, 1.03], [0, .97], [.8, .94], [1.35, .86], [1.75, .77], [1.92, .66]],
    roof: [[-1.84, 1.05], [-1.66, 1.42], [-1.0, 1.53], [-.2, 1.55], [.25, 1.47], [.65, 1.24], [1.02, .95]],
    ws: .2, rw: -1.45, pillars: [[-.2, .045, 'k']], cp: -1.34, doors: [.78, -.2, -.96] },
  box4: { L: 2.36, W: 1.98, r: 0.43, fa: 1.5, ra: -1.42, gc: 0.3, mass: 2500, face: 'suv', clad: true, steps: true, spare: true, grille: 'round', spokes: 8,
    top: [[-2.36, 1.2], [-2.32, 1.29], [0, 1.29], [1.0, 1.29], [1.1, 1.22], [2.2, 1.19], [2.36, 1.1]],
    roof: [[-2.33, 1.31], [-2.3, 1.98], [-2.0, 2.05], [.55, 2.05], [.75, 2.0], [.86, 1.7], [1.0, 1.31]],
    ws: .68, rw: -2.24, pillars: [[-.12, .07, 'k'], [-1.22, .08, 'p']], cp: -2.14, doors: [.96, -.12, -1.16], tumble: .07 },
  bigsuv: { L: 2.68, W: 2.02, r: 0.43, fa: 1.66, ra: -1.62, gc: 0.29, mass: 2700, face: 'suv', clad: true, rails: true, steps: true, grille: 'tall', spokes: 6,
    top: [[-2.68, 1.14], [-2.62, 1.26], [-1.5, 1.26], [0, 1.2], [1.15, 1.2], [2.0, 1.18], [2.5, 1.1], [2.68, .98]],
    roof: [[-2.62, 1.27], [-2.52, 1.84], [-2.0, 1.98], [0, 2.0], [.5, 1.93], [.9, 1.66], [1.32, 1.2]],
    ws: .45, rw: -2.4, pillars: [[-.05, .06, 'k'], [-1.25, .08, 'p']], cp: -2.3, doors: [1.14, -.05, -1.2], tumble: .14 },
  muscle: { L: 2.45, W: 1.95, r: 0.37, fa: 1.55, ra: -1.45, gc: 0.14, mass: 1750, face: 'car', spoiler: true, stripe: 0xf4f4f2, spokes: 5,
    top: [[-2.45, .9], [-2.36, 1.04], [-1.9, 1.06], [-1.2, 1.01], [-.3, .93], [.5, .91], [1.3, .93], [2.0, .89], [2.35, .83], [2.45, .72]],
    roof: [[-1.82, 1.04], [-1.2, 1.28], [-.7, 1.34], [-.3, 1.34], [.05, 1.26], [.6, .92]],
    ws: -.2, rw: -.95, pillars: [], cp: -1.05, doors: [.5, -.95] },
  super: { L: 2.3, W: 2.03, r: 0.36, fa: 1.44, ra: -1.36, gc: 0.1, mass: 1450, face: 'car', spoiler: true, spokes: 10,
    top: [[-2.3, .76], [-2.2, .94], [-1.5, 1.0], [-.8, .92], [.2, .83], [1.0, .81], [1.45, .8], [1.85, .66], [2.15, .54], [2.3, .44]],
    roof: [[-1.45, .98], [-.8, 1.1], [-.25, 1.17], [.25, 1.16], [.6, 1.08], [1.32, .8]],
    ws: .3, rw: -.45, pillars: [], cp: -.65, doors: [.95, -.45], tumble: .3 },
  evx: { L: 2.36, W: 1.93, r: 0.38, fa: 1.55, ra: -1.5, gc: 0.19, mass: 2000, face: 'ev', floating: true, clad: true, spokes: 12,
    top: [[-2.36, .98], [-2.26, 1.12], [-1.5, 1.14], [-.4, 1.08], [.7, 1.04], [1.5, .98], [2.05, .87], [2.36, .7]],
    roof: [[-2.16, 1.14], [-1.8, 1.42], [-1.1, 1.6], [-.3, 1.66], [.4, 1.62], [1.0, 1.38], [1.55, .99]],
    ws: .45, rw: -1.6, pillars: [[-.12, .04, 'k']], cp: -1.55, doors: [1.25, -.12, -1.2] },
  evpick: { L: 2.72, W: 2.02, r: 0.42, fa: 1.78, ra: -1.6, gc: 0.28, mass: 2900, face: 'ev', clad: true, bed: [-0.95, 0.95, 1.3], grille: 'bar', spokes: 7,
    top: [[-.95, 1.3], [0, 1.27], [1.3, 1.22], [2.2, 1.12], [2.72, .96]],
    roof: [[-.93, 1.32], [-.6, 1.72], [-.05, 1.9], [.5, 1.82], [1.0, 1.56], [1.55, 1.2]],
    ws: .35, rw: -.6, pillars: [[-.05, .08, 'k']], cp: -.62, doors: [1.2, -.02, -.82], tumble: .22 },
  prius: { L: 2.28, W: 1.77, r: 0.32, fa: 1.38, ra: -1.34, gc: 0.15, mass: 1400, face: 'car', spokes: 5,
    top: [[-2.28, 1.0], [-2.2, 1.2], [-1.9, 1.18], [-1.2, 1.04], [0, .93], [1.0, .88], [1.6, .78], [2.0, .68], [2.2, .62], [2.28, .56]],
    roof: [[-2.16, 1.22], [-1.7, 1.33], [-1.0, 1.46], [-.35, 1.54], [.15, 1.52], [.7, 1.3], [1.35, .88]],
    ws: .22, rw: -1.0, pillars: [[-.2, .045, 'k']], cp: -1.45, doors: [1.02, -.2, -1.16] },
  lc70: { L: 2.62, W: 1.84, r: 0.4, fa: 1.74, ra: -1.6, gc: 0.33, mass: 2300, face: 'suv', clad: true, steps: true, grille: 'round', snorkel: true, spokes: 6, bed: [-0.7, 0.9, 1.24],
    top: [[-.7, 1.2], [0, 1.2], [.9, 1.2], [1.0, 1.19], [2.3, 1.16], [2.55, 1.12], [2.62, 1.06]],
    roof: [[-.66, 1.22], [-.62, 1.9], [-.4, 1.98], [.5, 1.98], [.68, 1.94], [.84, 1.66], [1.0, 1.22]],
    ws: .66, rw: -.62, pillars: [[.04, .07, 'p']], cp: -.56, doors: [.9, .04, -.56], tumble: .05 },
  cyber: { L: 2.8, W: 2.02, r: 0.44, fa: 1.85, ra: -1.62, gc: 0.3, mass: 3000, face: 'ev', clad: true, spokes: 6,
    top: [[-2.8, 1.2], [-2.0, 1.17], [-1.0, 1.13], [0, 1.1], [1.0, 1.07], [1.75, 1.04], [2.3, .99], [2.6, .95], [2.8, .9]],
    roof: [[-2.6, 1.25], [-1.85, 1.43], [-1.1, 1.61], [-.35, 1.79], [.35, 1.96], [.75, 1.76], [1.2, 1.54], [1.65, 1.31], [2.05, 1.08]],
    ws: .4, rw: -.9, pillars: [[-.3, .05, 'k']], cp: -1.3, doors: [1.3, -.3, -1.35], tumble: .12 },
  p911: { L: 2.26, W: 1.9, r: 0.35, fa: 1.34, ra: -1.3, gc: 0.12, mass: 1450, face: 'car', grille: 'round', spoiler: true, spokes: 5,
    top: [[-2.26, .7], [-2.15, .9], [-1.6, 1.0], [-.8, .98], [.3, .88], [1.0, .86], [1.6, .82], [2.0, .72], [2.26, .56]],
    roof: [[-1.95, .98], [-1.35, 1.1], [-.75, 1.27], [-.2, 1.34], [.25, 1.3], [.6, 1.13], [.98, .87]],
    ws: .1, rw: -.75, pillars: [], cp: -.95, doors: [.8, -.6] },
  citybus: { L: 4.55, W: 2.3, r: 0.46, fa: 3.05, ra: -2.4, gc: 0.34, mass: 9000, face: 'bus', stripe: 0x1d4ed8, bus: true, spokes: 8,
    top: [[-4.55, 1.36], [-4.46, 1.42], [0, 1.38], [4.3, 1.34], [4.55, 1.2]],
    roof: [[-4.53, 1.44], [-4.48, 2.7], [-4.1, 2.95], [0, 2.98], [4.1, 2.95], [4.44, 2.75], [4.5, 2.1], [4.53, 1.36]],
    ws: 4.05, rw: -4.3, pillars: [[3.35, .07, 'p'], [2.45, .05, 'p'], [1.5, .05, 'p'], [.55, .05, 'p'], [-.4, .05, 'p'], [-1.35, .05, 'p'], [-2.3, .05, 'p'], [-3.25, .06, 'p']], cp: -4.2, doors: [4.1, 3.35, 2.45], tumble: .08 },
  coaster: { L: 3.45, W: 2.08, r: 0.4, fa: 2.35, ra: -1.55, gc: 0.36, mass: 3800, face: 'bus', stripe: 0x12b5b8, bus: true, coaster: true,
    top: [[-3.45, 1.38], [-3.36, 1.44], [0, 1.4], [3.1, 1.38], [3.36, 1.32], [3.45, 1.2]],
    roof: [[-3.43, 1.46], [-3.38, 2.35], [-3.0, 2.62], [0, 2.66], [2.6, 2.64], [3.05, 2.5], [3.3, 2.05], [3.42, 1.38]],
    ws: 2.85, rw: -3.2, pillars: [[2.2, .06, 'p'], [1.35, .045, 'p'], [.55, .045, 'p'], [-.25, .045, 'p'], [-1.05, .045, 'p'], [-1.85, .045, 'p'], [-2.65, .05, 'p']], cp: -3.15, doors: [2.95, 2.3, 1.45], tumble: .1 }
};
/* أنواع مبنية على هيكل موجود مع إضافاتها */
const EXTRA = {
  taxi: { base: 'sedan', sign: 'taxi', public: true },
  servees: { base: 'sedan', sign: 'servees', stripe: 0x0f6fc6, public: true },
  police: { base: 'sedan', sign: 'police', stripe: 0x1d4ed8, siren: true },
  rescue: { base: 'van', stripe: 0xdc2626, siren: true },
  rover: { base: 'x4', dish: true },
  ambulance: { base: 'van', stripe: 0xdc2626, siren: true },
  race: { base: 'sport', stripe: 0x111111 },
  tank: { base: 'x4', mass: 22000 }
};
export function spec(type) { const e = EXTRA[type]; return e ? { ...SPEC[e.base], ...e } : SPEC[type] || SPEC.sedan; }

/* ---------- المقطع العرضي ---------- */
function profile(s) {
  const hwMax = s.W / 2, L = s.L, R = s.r * 1.2;
  const topAt = (z) => (s.bed && z < s.bed[0] - 0.001 ? s.bed[2] : spline(s.top, z)[0]);
  const botAt = (z) => {
    let b = s.gc; const a = Math.abs(z);
    if (a > L - 0.5) b += 0.05 * ((a - (L - 0.5)) / 0.5) ** 2;
    for (const ax of [s.fa, s.ra]) { const d = Math.abs(z - ax); if (d < R) b = Math.max(b, s.r + Math.sqrt(R * R - d * d) - 0.015); }
    return Math.min(b, topAt(z) - 0.13);
  };
  const hwAt = (z) => {
    const a = Math.abs(z), rc = 0.55; let f = 1 - 0.035 * Math.max(0, (a - L * 0.55) / (L * 0.45));
    if (a > L - rc) { const e = Math.min(1, (a - (L - rc)) / rc); f *= 1 - (s.bus ? 0.07 : 0.2) * (1 - Math.sqrt(1 - e * e * 0.999)); }
    for (const ax of [s.fa, s.ra]) f *= 1 + 0.022 * Math.max(0, 1 - Math.abs(z - ax) / (s.r * 1.6));
    return hwMax * Math.min(f, 1.015);
  };
  const half = (z) => {
    const t = topAt(z), b = botAt(z), w = hwAt(z), h = t - b;
    if (s.bed && z < s.bed[0] - 0.001) { const fl = s.bed[1]; return [[0, b], [w * 0.62, b], [w * 0.9, b + 0.004], [w * 0.968, b + Math.min(0.06, h * 0.14)], [w * 0.988, b + h * 0.3], [w, b + h * 0.56], [w * 0.99, b + h * 0.74], [w * 0.995, b + h * 0.82], [w * 0.99, b + h * 0.96], [w * 0.955, t], [w * 0.9, t - 0.012], [w * 0.885, fl], [0, fl]]; }
    return [[0, b], [w * 0.62, b], [w * 0.9, b + 0.004], [w * 0.968, b + Math.min(0.06, h * 0.14)], [w * 0.988, b + h * 0.3], [w, b + h * 0.56], [w * 0.986, b + h * 0.74], [w * 0.996, b + h * 0.8], [w * 0.95, b + h * 0.93], [w * 0.87, t - 0.012], [w * 0.7, t + 0.01], [w * 0.4, t + 0.028], [0, t + 0.036]];
  };
  /* نصف عرض الجانب عند ارتفاع y */
  const sideX = (z, y) => { const h = half(z); if (y <= h[2][1]) return h[2][0]; for (let i = 2; i < 9; i++) { const a = h[i], c = h[i + 1]; if (y <= c[1]) return a[0] + (c[0] - a[0]) * Math.max(0, Math.min(1, (y - a[1]) / (c[1] - a[1] || 1))); } return h[9][0]; };
  const peak = Math.max(...s.roof.map((p) => p[1])) - spline(s.top, 0)[0];
  const cab = (z) => {
    const base = topAt(z) - 0.015, ry = spline(s.roof, z)[0], h = Math.max(0.003, ry - base), k = Math.min(1, h / peak), wb = hwAt(z) * 0.865, wt = wb - (s.tumble || 0.2) * k;
    const at = (f) => wb + (wt + 0.015 - wb) * Math.min(1, f / 0.9);
    return [[wb, base], [at(0.32) + 0.004 * k, base + h * 0.32], [at(0.66) + 0.004 * k, base + h * 0.66], [at(0.9), base + h * 0.9], [wt - 0.05 * k, base + h * 0.975], [wt * 0.55, ry + 0.01 * k], [0, ry + 0.022 * k]];
  };
  return { topAt, botAt, hwAt, half, sideX, cab, c0: s.roof[0][0], c1: s.roof[s.roof.length - 1][0] };
}

/* ---------- باني هندسة مدمجة: لون وخشونة ومعدنية لكل رأس ---------- */
const _c = new THREE.Color(), _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _nm = new THREE.Matrix3();
export function GB() {
  const p = [], n = [], c = [], m = [], uv = [], ix = [];
  const vert = (q, nr, rg, mt, u) => { p.push(q[0], q[1], q[2]); n.push(nr[0], nr[1], nr[2]); c.push(_c.r, _c.g, _c.b); m.push(rg, mt); uv.push(u ? u[0] : 0, u ? u[1] : 0); };
  const G = {
    /* مثلث باتجاه مطلوب: يصحح ترتيب الرؤوس تلقائياً */
    tri(a, b, d, nr, col, rg = 0.6, mt = 0.1, ua, ub, ud) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      if ((uy * vz - uz * vy) * nr[0] + (uz * vx - ux * vz) * nr[1] + (ux * vy - uy * vx) * nr[2] < 0) { [b, d] = [d, b]; [ub, ud] = [ud, ub]; }
      const i = p.length / 3; _c.set(col); vert(a, nr, rg, mt, ua); vert(b, nr, rg, mt, ub); vert(d, nr, rg, mt, ud); ix.push(i, i + 1, i + 2);
    },
    /* مربع: a,b الحافة السفلية، d,e العلوية */
    quad(a, b, d, e, nr, col, rg, mt) { G.tri(a, b, d, nr, col, rg, mt); G.tri(b, e, d, nr, col, rg, mt); },
    /* مربع بخامة من أطلس: cell = [u0,v0,u1,v1] */
    deco(a, b, d, e, nr, cell) { const [u0, v0, u1, v1] = cell; G.tri(a, b, d, nr, 0xffffff, 0.4, 0.1, [u0, v0], [u1, v0], [u0, v1]); G.tri(b, e, d, nr, 0xffffff, 0.4, 0.1, [u1, v0], [u1, v1], [u0, v1]); },
    /* إلحاق شكل جاهز من three مع تحويله */
    geo(g, col, rg, mt, x, y, z, rx, ry, rz, sx, sy, sz) {
      _m.compose(_v.set(x || 0, y || 0, z || 0), _q.setFromEuler(_e.set(rx || 0, ry || 0, rz || 0)), _s.set(sx || 1, sy || 1, sz || 1)); _nm.getNormalMatrix(_m);
      const P = g.attributes.position, N = g.attributes.normal, base = p.length / 3, v = new THREE.Vector3(); _c.set(col);
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(_m); p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize(); n.push(v.x, v.y, v.z); c.push(_c.r, _c.g, _c.b); m.push(rg, mt); uv.push(0, 0); }
      const I = g.index ? g.index.array : null, len = I ? I.length : P.count; for (let i = 0; i < len; i++) ix.push(base + (I ? I[i] : i));
      g.dispose();
    },
    box(w, h, d, x, y, z, col, rg = 0.6, mt = 0.1, rx, ry, rz) { G.geo(new THREE.BoxGeometry(w, h, d), col, rg, mt, x, y, z, rx, ry, rz); },
    cyl(rt, rb, h, x, y, z, col, rg, mt, rx, ry, rz, seg = 14, open = false) { G.geo(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), col, rg, mt, x, y, z, rx, ry, rz); },
    ball(r, x, y, z, col, rg, mt, sx, sy, sz, ws = 14, hs = 10) { G.geo(new THREE.SphereGeometry(r, ws, hs), col, rg, mt, x, y, z, 0, 0, 0, sx, sy, sz); },
    /* رأس من سطح مُنعَّم (بمشاركة الرؤوس) */
    shared(pos, nor, src, map, col, rg, mt) {
      let j = map.get(src); if (j === undefined) { j = p.length / 3; _c.set(col); p.push(pos[src * 3], pos[src * 3 + 1], pos[src * 3 + 2]); n.push(nor[src * 3], nor[src * 3 + 1], nor[src * 3 + 2]); c.push(_c.r, _c.g, _c.b); m.push(rg, mt); uv.push(0, 0); map.set(src, j); } return j;
    },
    index(a, b, d) { ix.push(a, b, d); },
    get count() { return p.length / 3; },
    build() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('rm', new THREE.Float32BufferAttribute(m, 2)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(ix); g.computeBoundingSphere(); return g;
    }
  };
  return G;
}
/* سطح من حلقات متتالية: نواظم ناعمة للسطح كله، ثم توزيع المربعات على الأكياس حسب الموضع */
function surface(rings, closed, pick) {
  const n = rings[0].length, pos = new Float32Array(rings.length * n * 3), idx = [];
  rings.forEach((r, j) => r.forEach((q, i) => pos.set(q, (j * n + i) * 3)));
  const M = closed ? n : n - 1;
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < M; i++) { const a = j * n + i, b = j * n + (i + 1) % n, d = a + n, e = b + n; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const nor = g.attributes.normal.array, maps = new Map();
  let t = 0;
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < M; i++, t += 6) {
    const zm = (rings[j][0][2] + rings[j + 1][0][2]) / 2, out = pick(i, zm); if (!out) continue;
    const [gb, col, rg, mt] = out; const key = gb; let by = maps.get(key); if (!by) maps.set(key, (by = new Map())); let map = by.get(col); if (!map) by.set(col, (map = new Map()));
    for (let k = 0; k < 6; k += 3) gb.index(gb.shared(pos, nor, idx[t + k], map, col, rg, mt), gb.shared(pos, nor, idx[t + k + 1], map, col, rg, mt), gb.shared(pos, nor, idx[t + k + 2], map, col, rg, mt));
  }
  g.dispose();
}
const stations = (a, b, step, extra) => { const out = [a, b]; const N = Math.ceil((b - a) / step); for (let i = 1; i < N; i++) out.push(a + (b - a) * i / N); for (const z of extra || []) if (z > a + 0.004 && z < b - 0.004) out.push(z); out.sort((x, y) => x - y); return out.filter((z, i) => !i || z - out[i - 1] > 0.003); };
const fullRing = (half, z, open) => { const out = half.map(([x, y]) => [x, y, z]); for (let k = half.length - 2; k >= (open ? 0 : 1); k--) out.push([-half[k][0], half[k][1], z]); return out; };

/* ---------- أطلس اللوحات واللافتات ---------- */
let atlasT = null;
function atlas() {
  if (atlasT) return atlasT;
  atlasT = canvasTex(1024, 256, (g) => {
    /* علم الأردن مرسوم (الإيموجي لا يظهر على كل الأجهزة) ثم كلمة الأردن ثم الرقم */
    const flag = (x, y, w, h) => { ['#000000', '#ffffff', '#007a3d'].forEach((c, i) => { g.fillStyle = c; g.fillRect(x, y + i * h / 3, w, h / 3); }); g.fillStyle = '#ce1126'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.52, y + h / 2); g.lineTo(x, y + h); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + w * 0.17, y + h / 2, h * 0.08, 0, 7); g.fill(); g.strokeStyle = '#8a8f96'; g.lineWidth = 1; g.strokeRect(x, y, w, h); };
    const plate = (x, y, bg, fg, num) => { g.fillStyle = bg; g.fillRect(x, y, 256, 64); g.strokeStyle = fg; g.lineWidth = 3; g.strokeRect(x + 2, y + 2, 252, 60); flag(x + 12, y + 7, 60, 27); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 25px Cairo, Tahoma'; g.fillText('الأردن', x + 42, y + 48, 70); g.fillRect(x + 82, y + 7, 3, 50); g.font = '800 40px Arial, sans-serif'; g.fillText(num, x + 169, y + 34, 160); };
    ['22-31875', '14-90263', '31-44710', '10-58812'].forEach((v, i) => plate(i * 256, 0, '#f4f4f2', '#141414', v));
    ['50-12407', '50-33961', '56-22180', '56-71055'].forEach((v, i) => plate(i * 256, 64, '#1d6e39', '#ffffff', v));
    g.textAlign = 'center'; g.textBaseline = 'middle';
    /* لوحة باب التكسي الأردني: خضراء */
    g.fillStyle = '#0f7a3d'; g.fillRect(32, 132, 192, 56); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.strokeRect(36, 136, 184, 48); g.fillStyle = '#ffffff'; g.font = '700 16px Cairo, Tahoma'; g.fillText('محافظة العاصمة', 128, 148); g.font = '900 28px Cairo, Tahoma'; g.fillText('تكسي عمّان', 128, 170); g.font = '800 54px Cairo, Tahoma'; g.fillStyle = '#0b3d91'; g.fillText('سرفيس', 384, 160);
    g.font = '800 42px Cairo, Tahoma'; g.fillStyle = '#ffffff'; g.fillText('شرطة السير', 640, 160);
    g.fillStyle = '#f7c61b'; g.fillRect(768, 128, 256, 64); g.fillStyle = '#141414'; g.font = '800 38px Cairo, Tahoma'; g.fillText('TAXI تكسي', 896, 161);
    g.fillStyle = '#f7c61b'; g.fillRect(0, 192, 256, 64); g.fillStyle = '#0f5132'; g.font = '900 28px Cairo, Tahoma'; g.fillText('صويلح - وسط البلد', 128, 225, 244);
    g.fillStyle = '#ffffff'; g.fillRect(256, 192, 256, 64); g.fillStyle = '#0b3d91'; g.fillText('صويلح - المحطة', 384, 225, 244);
    g.fillStyle = '#f4f4f2'; g.fillRect(768, 192, 256, 64); g.fillStyle = '#0b3d91'; g.fillText('سرفيس', 896, 225);
  });
  return atlasT;
}
const cell = (x, y, w, h) => [x / 1024, 1 - (y + h) / 256, (x + w) / 1024, 1 - y / 256];
const PLATE = (i, pub) => cell((i % 4) * 256, pub ? 64 : 0, 256, 64);

/* ---------- العجلة ---------- */
const wheelCache = new Map();
function wheelGeo(r, lo, spokes = 5) {
  const key = r + (lo ? 'lo' : 's' + spokes); if (wheelCache.has(key)) return wheelCache.get(key);
  const g = GB(), rubber = 0x141416, silver = 0xc9ced4;
  if (lo) { g.cyl(r, r, 0.22, 0, 0, 0, rubber, 0.92, 0, 0, 0, Math.PI / 2, 10); g.cyl(r * 0.62, r * 0.62, 0.03, 0.11, 0, 0, 0x9aa0a8, 0.3, 0.9, 0, 0, Math.PI / 2, 10); const out = g.build(); wheelCache.set(key, out); return out; }
  const lathe = new THREE.LatheGeometry([[r * 0.66, -0.11], [r * 0.9, -0.125], [r * 0.975, -0.105], [r, -0.07], [r, 0.07], [r * 0.975, 0.105], [r * 0.9, 0.125], [r * 0.66, 0.11]].map(([a, b]) => new THREE.Vector2(a, b)), 18);
  g.geo(lathe, rubber, 0.92, 0, 0, 0, 0, 0, 0, -Math.PI / 2);
  g.geo(new THREE.TorusGeometry(r * 0.66, 0.017, 4, 18), silver, 0.25, 1, 0.105, 0, 0, 0, Math.PI / 2);
  g.cyl(r * 0.65, r * 0.65, 0.2, 0, 0, 0, 0x2a2d32, 0.5, 0.8, 0, 0, Math.PI / 2, 14, true);
  g.cyl(r * 0.64, r * 0.64, 0.015, 0.02, 0, 0, 0x33373d, 0.45, 0.85, 0, 0, Math.PI / 2, 14);
  g.cyl(r * 0.42, r * 0.42, 0.02, 0.045, 0, 0, 0x8d939b, 0.35, 0.95, 0, 0, Math.PI / 2, 14);
  for (let i = 0; i < spokes; i++) for (const off of spokes > 8 ? [0] : [-0.11, 0.11]) { const a = i * Math.PI * 2 / spokes + off; g.box(0.022, r * 0.5, 0.034, 0.093, Math.cos(a) * r * 0.39, Math.sin(a) * r * 0.39, silver, 0.22, 1, a + off * 0.5, 0, 0); }
  g.cyl(r * 0.17, r * 0.19, 0.035, 0.105, 0, 0, silver, 0.2, 1, 0, 0, Math.PI / 2, 10);
  g.cyl(r * 0.07, r * 0.07, 0.02, 0.128, 0, 0, 0x202226, 0.4, 0.8, 0, 0, Math.PI / 2, 8);
  const out = g.build(); wheelCache.set(key, out); return out;
}

/* ---------- السائقون (يظهرون من وراء الزجاج) ---------- */
export const DRIVERS = 5; /* 0 شاب، 1 شماغ، 2 حجاب، 3 اللاعب، 4 شرطي */
/* السواقون والركاب من الشخصيات المعتمدة نفسها */
const SEATED = ['m1', 'thobe', 'hj', 'yousef', 'm2'], RIDERS = ['m2', 'f1', 'thobe', 'hj', 'abu', 'm1'];

/* ---------- بناء سيارة (مرة واحدة لكل نوع) ---------- */
const geoCache = new Map();
/* lo: نسخة خفيفة للسيارات المركونة التي تُرسم بالمئات */
function carGeos(type, lo) {
  const key = type + (lo ? ':lo' : ''); if (geoCache.has(key)) return geoCache.get(key);
  const s = spec(type), P = profile(s), L = s.L, hw = s.W / 2, R = s.r * 1.2;
  const paint = GB(), body = GB(), glass = GB(), head = GB(), tail = GB();
  const DARK = 0x0d0e11, TRIM = 0x15171b, CHROME = 0xcfd4da, CAB = 0x23252a, GLASS = 0x1b2834;
  const lit = { head: 0xfff6dd, fog: 0xffefc0, tail: 0xc4120f, white: 0xdfe3e8, amber: 0xff9a14 };

  /* الهيكل السفلي */
  const lower = (z0, z1, bed) => {
    const zs = stations(z0, z1, lo ? 0.26 : 0.078, [s.fa - R, s.fa + R, s.ra - R, s.ra + R, s.fa, s.ra, P.c0 + 0.08, P.c1 - 0.06]);
    const rings = zs.map((z) => fullRing(P.half(bed ? Math.min(z, s.bed[0] - 0.002) : s.bed ? Math.max(z, s.bed[0]) : z), z, false));
    surface(rings, true, (i, zm) => {
      const hs = i < 12 ? i : 23 - i;
      if (hs <= 1) return [body, DARK, 0.95, 0.1];
      if (bed && hs >= 9) return hs === 9 ? [body, 0x15171b, 0.6, 0.2] : [body, 0x1d1f23, 0.85, 0.2];
      if (!bed && hs >= 9 && zm > P.c0 + 0.08 && zm < P.c1 - 0.06) return [body, CAB, 0.9, 0.05];
      return [paint, 0xffffff, 0.3, 0.6];
    });
    for (const [z, dir] of [[z0, -1], [z1, 1]]) {
      const r = fullRing(P.half(bed ? Math.min(z, s.bed[0] - 0.002) : s.bed ? Math.max(z, s.bed[0]) : z), z, false), cy = (r[0][1] + r[12][1]) / 2;
      for (let i = 0; i < r.length; i++) paint.tri([0, cy, z], r[i], r[(i + 1) % r.length], [0, 0, dir], 0xffffff, 0.3, 0.6);
    }
  };
  if (s.bed) { lower(-L, s.bed[0], true); lower(s.bed[0], L, false); } else lower(-L, L, false);

  /* المقصورة: زجاج وأعمدة وسقف */
  const sideEnd = s.sideEnd !== undefined ? s.sideEnd : P.c1 - 0.14;
  {
    const marks = [sideEnd, s.cp, s.ws, s.rw]; for (const [z, w] of s.pillars) marks.push(z - w, z + w);
    const zs = stations(P.c0, P.c1, lo ? 0.2 : 0.064, marks), rings = zs.map((z) => fullRing(P.cab(z), z, true));
    const G = [glass, GLASS, 0.05, 0.6], PT = [paint, 0xffffff, 0.3, 0.6], K = [body, TRIM, 0.35, 0.4];
    surface(rings, false, (i, zm) => {
      const hs = i < 6 ? i : 11 - i;
      if (hs <= 2) { for (const [z, w, kind] of s.pillars) if (Math.abs(zm - z) < w) return kind === 'k' ? K : PT; return zm < s.cp || zm > sideEnd ? (s.floating && zm < s.cp ? K : PT) : G; }
      if (hs === 3) return s.floating ? K : PT;
      return zm > s.ws || zm < s.rw ? G : PT;
    });
  }

  /* شرائط على الجانب تتبع سطح الهيكل */
  const strip = (g, z0, z1, n, ylo, yhi, off, col, rg, mt, sides = [1, -1]) => {
    const f = (v, z) => (typeof v === 'function' ? v(z) : v);
    if (lo) n = Math.ceil(n / 4);
    for (const k of sides) for (let i = 0; i < n; i++) {
      const za = z0 + (z1 - z0) * i / n, zb = z0 + (z1 - z0) * (i + 1) / n, pt = (z, y) => [k * (P.sideX(z, y) + off), y, z];
      g.quad(pt(za, f(ylo, za)), pt(zb, f(ylo, zb)), pt(za, f(yhi, za)), pt(zb, f(yhi, zb)), [k, 0, 0], col, rg, mt);
    }
  };
  const belt = (z) => P.topAt(z), bot = (z) => P.botAt(z);
  /* خط النوافذ */
  strip(body, Math.max(s.cp, P.c0 + 0.1), sideEnd, 24, (z) => belt(z) - 0.022, (z) => belt(z) + 0.002, 0.008, s.face === 'car' && !s.sign ? CHROME : TRIM, 0.3, s.face === 'car' && !s.sign ? 1 : 0.4);
  /* فواصل الأبواب ومقابضها */
  if (!s.bus && !lo) {
    for (const z of s.doors) strip(body, z - 0.005, z + 0.005, 1, bot(z) + 0.07, belt(z) - 0.02, 0.006, 0x07080a, 0.9, 0);
    strip(body, s.doors[s.doors.length - 1], s.doors[0], 14, (z) => bot(z) + 0.068, (z) => bot(z) + 0.078, 0.007, 0x07080a, 0.9, 0);
    for (let i = 1; i < s.doors.length; i++) { const z = s.doors[i] + 0.16, y = belt(z) - 0.12; for (const k of [1, -1]) body.box(0.022, 0.032, 0.15, k * (P.sideX(z, y) + 0.012), y, z, CHROME, 0.25, 1); }
  }
  /* عتبات سوداء */
  if (s.clad) strip(body, s.ra + R, s.fa - R, 16, (z) => bot(z) - 0.002, (z) => bot(z) + 0.13, 0.012, TRIM, 0.8, 0);
  else strip(body, s.ra + R, s.fa - R, 16, (z) => bot(z), (z) => bot(z) + 0.05, 0.008, TRIM, 0.6, 0.2);
  if (s.stripe && !s.bus) strip(body, -L + 0.16, L - 0.3, 56, (z) => belt(z) - 0.2, (z) => belt(z) - 0.1, 0.014, s.stripe, 0.35, 0.3);
  if (s.snorkel) { body.box(0.08, 0.85, 0.09, -(hw * 0.9), 1.52, 1.04, TRIM, 0.6, 0.2); body.box(0.12, 0.14, 0.2, -(hw * 0.9), 1.98, 1.06, TRIM, 0.6, 0.2); }
  if (s.coaster) {
    /* كوستر أردني: نصف سفلي تركواز، شبك عفش على السقف، غمازات برتقالية، ولوحة الخط الصفراء */
    strip(body, -L + 0.1, L - 0.12, 56, (z) => bot(z) + 0.09, 1.02, 0.03, 0x12b5b8, 0.35, 0.3);
    const ry = 2.72;
    for (const k of [1, -1]) { body.box(0.05, 0.05, 3.9, k * 0.78, ry + 0.16, -0.75, CHROME, 0.3, 1); for (let z = -2.6; z <= 1.1; z += 0.74) body.box(0.04, 0.18, 0.04, k * 0.78, ry + 0.06, z, CHROME, 0.3, 1); }
    for (let z = -2.6; z <= 1.1; z += 0.74) body.box(1.56, 0.03, 0.05, 0, ry + 0.02, z, CHROME, 0.3, 1);
    for (const [x, z, w, h, d, c] of [[-0.3, -1.9, 0.75, 0.34, 0.55, 0x1e293b], [0.34, -1.2, 0.55, 0.42, 0.4, 0x991b1b], [-0.2, -0.35, 0.9, 0.24, 0.6, 0x7c5a3a]]) body.box(w, h, d, x, ry + 0.04 + h / 2, z, c, 0.8, 0.05);
    for (const k of [1, -1]) body.box(0.2, 0.11, 0.05, k * (hw - 0.22), P.botAt(L) + 0.34, L + 0.02, lit.amber, 0.25, 0.3);
    body.box(1.0, 0.2, 0.04, 0, P.botAt(L) + 0.34, L + 0.012, DARK, 0.6, 0.4);
  } else if (s.bus) {
    strip(body, L - 1.5, L - 0.12, 14, (z) => bot(z) + 0.03, 0.92, 0.016, 0x3aa0e0, 0.35, 0.3);
  }
  if (s.bus && !s.coaster) { strip(body, -L + 0.14, L - 0.2, 56, (z) => Math.max(bot(z) + 0.1, 0.93), 1.06, 0.012, s.stripe, 0.4, 0.3); strip(body, -L + 0.14, L - 0.2, 56, (z) => Math.max(bot(z) + 0.05, 1.11), 1.16, 0.012, 0xd8a018, 0.4, 0.3); for (const z of s.doors) strip(body, z - 0.008, z + 0.008, 1, bot(z) + 0.1, belt(z) - 0.02, 0.008, 0x07080a, 0.9, 0, [-1]); }
  /* أقواس العجلات وبطانتها */
  for (const z of [s.fa, s.ra]) for (const k of [1, -1]) {
    const x = P.sideX(z, s.r + R * 0.6);
    body.geo(new THREE.TorusGeometry(R + 0.006, s.clad ? 0.045 : 0.016, lo ? 3 : 5, lo ? 9 : 18, Math.PI), TRIM, 0.75, 0.05, k * (x - 0.004), s.r - 0.012, z, 0, Math.PI / 2);
    const xi = k * (hw - 0.4), xo = k * (x - 0.02);
    for (let i = 0, N = lo ? 5 : 12; i < N; i++) {
      const a = i / N * Math.PI, b = (i + 1) / N * Math.PI, pa = [s.r + Math.sin(a) * R * 0.99, z + Math.cos(a) * R * 0.99], pb = [s.r + Math.sin(b) * R * 0.99, z + Math.cos(b) * R * 0.99], mid = (a + b) / 2;
      body.quad([xi, pa[0], pa[1]], [xo, pa[0], pa[1]], [xi, pb[0], pb[1]], [xo, pb[0], pb[1]], [0, -Math.sin(mid), -Math.cos(mid)], 0x08090a, 1, 0);
      body.tri([xi, s.r, z], [xi, pa[0], pa[1]], [xi, pb[0], pb[1]], [k, 0, 0], 0x08090a, 1, 0);
    }
  }
  body.box(s.W - 0.82, 0.12, L * 1.55, 0, s.gc + 0.09, 0, DARK, 0.95, 0.1);

  /* المقدمة والمؤخرة */
  const zf = L + 0.006, zb = -L - 0.006, tF = P.topAt(L), bF = P.botAt(L), tR = P.topAt(-L), bR = P.botAt(-L);
  const xF = (y) => P.sideX(L, y), xR = (y) => P.sideX(-L, y);
  const fq = (g, z, dir, ax0, bx0, y0, ax1, bx1, y1, col, rg, mt) => g.quad([ax0, y0, z], [bx0, y0, z], [ax1, y1, z], [bx1, y1, z], [0, 0, dir], col, rg, mt);
  const w = xF((tF + bF) / 2), wr = xR((tR + bR) / 2);
  if (s.face === 'bus') {
    fq(body, zf, 1, -w * 0.72, w * 0.72, 0.78, -w * 0.72, w * 0.72, 1.02, DARK, 0.5, 0.4);
    for (let i = 0; i < 4; i++) fq(body, zf + 0.004, 1, -w * 0.68, w * 0.68, 0.815 + i * 0.055, -w * 0.68, w * 0.68, 0.832 + i * 0.055, CHROME, 0.3, 1);
    for (const k of [1, -1]) { fq(head, zf + 0.006, 1, k * w * 0.55, k * w * 0.9, 0.62, k * w * 0.55, k * w * 0.9, 0.74, lit.head, 0.1, 0.2); fq(head, zf + 0.006, 1, k * w * 0.9, k * xF(0.68) * 0.99, 0.62, k * w * 0.9, k * xF(0.74) * 0.99, 0.74, lit.amber, 0.2, 0.2); }
    fq(body, zf + 0.008, 1, -xF(bF + 0.05), xF(bF + 0.05), bF + 0.02, -xF(bF + 0.24), xF(bF + 0.24), bF + 0.24, TRIM, 0.7, 0.1);
    for (const k of [1, -1]) { fq(tail, zb - 0.004, -1, k * wr * 0.78, k * xR(0.75) * 0.98, 0.72, k * wr * 0.78, k * xR(1.2) * 0.98, 1.2, lit.tail, 0.2, 0.2); }
    fq(body, zb - 0.006, -1, xR(bR + 0.05), -xR(bR + 0.05), bR + 0.02, xR(bR + 0.2), -xR(bR + 0.2), bR + 0.2, TRIM, 0.7, 0.1);
  } else {
    const suv = s.face === 'suv', ev = s.face === 'ev', hh = suv ? 0.15 : 0.12, h1 = tF - 0.012, h0 = h1 - hh;
    if (ev) {
      fq(head, zf + 0.004, 1, -xF(tF - 0.08) * 0.97, xF(tF - 0.08) * 0.97, tF - 0.085, -xF(tF - 0.05) * 0.97, xF(tF - 0.05) * 0.97, tF - 0.055, lit.white, 0.1, 0.2);
      for (const k of [1, -1]) { fq(body, zf + 0.002, 1, k * w * 0.56, k * w * 0.92, tF - 0.27, k * w * 0.6, k * w * 0.94, tF - 0.15, DARK, 0.3, 0.6); fq(head, zf + 0.006, 1, k * w * 0.62, k * w * 0.88, tF - 0.245, k * w * 0.65, k * w * 0.89, tF - 0.18, lit.head, 0.1, 0.2); }
      fq(body, zf + 0.002, 1, -w * 0.5, w * 0.5, bF + 0.05, -w * 0.62, w * 0.62, bF + 0.17, DARK, 0.7, 0.2);
    } else {
      for (const k of [1, -1]) {
        fq(head, zf + 0.004, 1, k * w * 0.52, k * xF(h0) * 0.995, h0, k * w * 0.42, k * xF(h1) * 0.995, h1, lit.head, 0.08, 0.3);
        fq(body, zf + 0.007, 1, k * w * 0.46, k * xF(h1) * 0.96, h1 - 0.022, k * w * 0.44, k * xF(h1) * 0.95, h1 - 0.006, 0x2b333d, 0.1, 0.9);
        fq(body, zf + 0.009, 1, k * w * 0.66, k * w * 0.74, h0 + 0.028, k * w * 0.66, k * w * 0.74, h0 + 0.062, 0xaab8c6, 0.05, 1);
        strip(head, L - (suv ? 0.2 : 0.26), L - 0.001, 8, h0 + 0.015, (z) => h1 - 0.004 - (L - z) * 0.14, 0.012, lit.head, 0.08, 0.3, [k]);
        fq(body, zf + 0.008, 1, k * w * 0.48, k * xF(h0), h0 - 0.016, k * w * 0.48, k * xF(h0), h0 - 0.002, CHROME, 0.2, 1);
      }
      const g0 = suv ? h0 - 0.2 : h0 - 0.07, gw = suv ? 0.5 : 0.4;
      fq(body, zf + 0.002, 1, -w * (gw - 0.08), w * (gw - 0.08), g0, -w * gw, w * gw, h1, DARK, 0.4, 0.5);
      for (let i = 0; i < (suv ? 5 : 3); i++) { const y = g0 + 0.03 + i * ((h1 - g0 - 0.05) / (suv ? 5 : 3)); fq(body, zf + 0.008, 1, -w * (gw - 0.08), w * (gw - 0.08), y, -w * (gw - 0.08), w * (gw - 0.08), y + 0.013, CHROME, 0.22, 1); }
      fq(body, zf + 0.01, 1, -w * gw, w * gw, h1 - 0.018, -w * gw, w * gw, h1, CHROME, 0.2, 1);
      if (suv) { fq(body, zf + 0.012, 1, -xF(bF + 0.1), xF(bF + 0.1), bF, -xF(bF + 0.2), xF(bF + 0.2), bF + 0.2, TRIM, 0.8, 0.05); fq(body, zf + 0.016, 1, -w * 0.35, w * 0.35, bF, -w * 0.45, w * 0.45, bF + 0.07, CHROME, 0.4, 1); }
      else fq(body, zf + 0.004, 1, -w * 0.55, w * 0.55, bF + 0.04, -w * 0.66, w * 0.66, bF + 0.14, DARK, 0.6, 0.3);
      for (const k of [1, -1]) fq(head, zf + 0.018, 1, k * w * 0.7, k * w * 0.84, bF + (suv ? 0.09 : 0.07), k * w * 0.7, k * w * 0.84, bF + (suv ? 0.14 : 0.12), lit.fog, 0.1, 0.3);
    }
    if (s.grille === 'tall') {
      fq(body, zf + 0.014, 1, -w * 0.3, w * 0.3, bF + 0.12, -w * 0.36, w * 0.36, h1, DARK, 0.3, 0.7);
      for (let i = -4; i <= 4; i++) fq(body, zf + 0.02, 1, i * w * 0.07 - 0.008, i * w * 0.07 + 0.008, bF + 0.14, i * w * 0.078 - 0.008, i * w * 0.078 + 0.008, h1 - 0.02, CHROME, 0.18, 1);
      fq(body, zf + 0.022, 1, -w * 0.37, w * 0.37, h1 - 0.01, -w * 0.37, w * 0.37, h1 + 0.012, CHROME, 0.18, 1);
    }
    if (s.grille === 'round') for (const k of [1, -1]) { const x = k * w * 0.7, y = h0 + 0.02; body.geo(new THREE.TorusGeometry(0.13, 0.022, 8, 20), CHROME, 0.2, 1, x, y, zf + 0.03); head.geo(new THREE.CircleGeometry(0.115, 20), lit.head, 0.1, 0.2, x, y, zf + 0.028); body.box(0.2, 0.06, 0.12, k * w * 0.78, tF + 0.035, L - 0.16, TRIM, 0.6, 0.3); }
    if (s.grille === 'bar') { fq(head, zf + 0.02, 1, -xF(tF - 0.03) * 0.99, xF(tF - 0.03) * 0.99, tF - 0.045, -xF(tF) * 0.99, xF(tF) * 0.99, tF - 0.008, lit.white, 0.1, 0.2); fq(body, zf + 0.012, 1, -w * 0.8, w * 0.8, bF, -w * 0.9, w * 0.9, bF + 0.22, 0x0d0f12, 0.7, 0.3); }
    /* المؤخرة */
    if (s.bed) {
      for (const k of [1, -1]) { fq(tail, zb - 0.002, -1, k * wr * 0.87, k * xR(0.86) * 0.995, 0.86, k * wr * 0.87, k * xR(1.12) * 0.995, 1.12, lit.tail, 0.15, 0.2); fq(tail, zb - 0.006, -1, k * wr * 0.88, k * xR(0.9) * 0.98, 0.9, k * wr * 0.88, k * xR(0.95) * 0.98, 0.95, lit.white, 0.15, 0.2); }
      fq(body, zb - 0.004, -1, wr * 0.3, -wr * 0.3, 1.02, wr * 0.3, -wr * 0.3, 1.07, DARK, 0.4, 0.4);
      fq(body, zb - 0.004, -1, wr * 0.85, -wr * 0.85, 0.84, wr * 0.85, -wr * 0.85, 0.855, DARK, 0.4, 0.4);
    } else if (ev) {
      fq(tail, zb - 0.004, -1, xR(tR - 0.13) * 0.98, -xR(tR - 0.13) * 0.98, tR - 0.13, xR(tR - 0.09) * 0.98, -xR(tR - 0.09) * 0.98, tR - 0.085, lit.tail, 0.1, 0.2);
      for (const k of [1, -1]) strip(tail, -L + 0.001, -L + 0.2, 7, tR - 0.19, tR - 0.085, 0.013, lit.tail, 0.1, 0.2, [k]);
    } else {
      const t1 = tR - 0.03, t0 = t1 - (suv ? 0.3 : 0.15), inner = suv ? 0.76 : 0.46;
      for (const k of [1, -1]) {
        fq(tail, zb - 0.004, -1, k * wr * inner, k * xR(t0) * 0.99, t0, k * wr * inner, k * xR(t1) * 0.99, t1, lit.tail, 0.12, 0.3);
        fq(tail, zb - 0.008, -1, k * wr * (inner + 0.03), k * wr * (suv ? inner + 0.13 : inner + 0.14), t0 + 0.02, k * wr * (inner + 0.03), k * wr * (suv ? inner + 0.13 : inner + 0.14), t0 + 0.055, lit.white, 0.12, 0.3);
        if (!suv) strip(tail, -L + 0.001, -L + 0.18, 7, t0, t1 - 0.01, 0.013, lit.tail, 0.12, 0.3, [k]);
      }
      if (!suv) fq(body, zb - 0.006, -1, wr * 0.44, -wr * 0.44, tR - 0.1, wr * 0.44, -wr * 0.44, tR - 0.075, CHROME, 0.2, 1);
    }
    fq(body, zb - 0.008, -1, xR(bR + 0.05), -xR(bR + 0.05), bR, xR(bR + 0.17), -xR(bR + 0.17), bR + 0.17, TRIM, 0.75, 0.1);
    for (const k of s.face === 'ev' ? [] : suv ? [-1] : [1, -1]) body.cyl(0.045, 0.045, 0.14, k * wr * 0.55, bR + 0.06, -L + 0.02, CHROME, 0.3, 1, Math.PI / 2, 0, 0, 10);
  }

  /* مرايا */
  if (!s.bus) {
    const zm = P.c1 - 0.2, ym = belt(zm) + 0.09;
    for (const k of [1, -1]) { const x = P.sideX(zm, belt(zm) - 0.1) + 0.12; paint.ball(0.1, k * x, ym, zm, 0xffffff, 0.3, 0.6, 1.1, 0.72, 0.62, lo ? 6 : 10, lo ? 4 : 7); body.box(0.13, 0.11, 0.012, k * x, ym, zm - 0.062, 0x8fa6b8, 0.05, 0.95); body.box(0.14, 0.03, 0.05, k * (x - 0.1), ym - 0.05, zm + 0.01, TRIM, 0.5, 0.2); }
  } else for (const k of [1, -1]) { body.box(0.05, 0.05, 0.34, k * (hw + 0.04), 1.98, L - 0.16, TRIM, 0.5, 0.3); body.box(0.1, 0.3, 0.16, k * (hw + 0.1), 1.82, L - 0.02, TRIM, 0.4, 0.3); }
  /* مساحات وشبكة أسفل الزجاج الأمامي */
  if (!lo) { const z = P.c1 - 0.02, y = belt(z); body.box(P.hwAt(z) * 1.55, 0.03, 0.09, 0, y + 0.015, z, DARK, 0.7, 0.2); for (const [x, a] of [[0.28, 0.22], [-0.3, 0.3]]) body.box(0.5, 0.012, 0.016, x, y + 0.05, z - 0.03, DARK, 0.6, 0.4, 0, 0, a * 0.35); }

  /* إضافات حسب النوع */
  const roofAt = (z) => spline(s.roof, z)[0];
  if (s.rails) for (const k of [1, -1]) { const a = P.c0 + 0.6, b = s.ws - 0.12, x = k * hw * 0.55, y = Math.max(roofAt(a), roofAt(b), roofAt((a + b) / 2)) + 0.035; body.box(0.04, 0.035, b - a, x, y, (a + b) / 2, CHROME, 0.3, 1); for (const z of [a + 0.05, (a + b) / 2, b - 0.05]) { const h = y - roofAt(z) + 0.02; body.box(0.045, h, 0.09, x, y - h / 2, z, TRIM, 0.5, 0.3); } }
  if (s.steps) for (const k of [1, -1]) body.box(0.2, 0.06, s.fa - s.ra - R * 2 - 0.05, k * (hw - 0.02), s.gc - 0.03, (s.fa + s.ra) / 2, TRIM, 0.6, 0.4);
  if (s.spare) { body.geo(new THREE.TorusGeometry(0.29, 0.11, 10, 24), 0x141416, 0.92, 0, 0.12, 0.98, -L - 0.12); body.cyl(0.2, 0.2, 0.08, 0.12, 0.98, -L - 0.14, 0x3a3f47, 0.4, 0.8, Math.PI / 2); }
  if (s.spoiler) { const z = -L + 0.28, y = P.topAt(z) + 0.14; paint.box(s.W * 0.78, 0.035, 0.24, 0, y, z, 0xffffff, 0.3, 0.6, 0.12); for (const k of [1, -1]) body.box(0.05, 0.13, 0.09, k * hw * 0.55, y - 0.075, z + 0.03, TRIM, 0.5, 0.3); }
  if (s.bed) {
    const a = -L + 0.03, b = s.bed[0] - 0.03, mid = (a + b) / 2, y0 = s.bed[1], y1 = s.bed[2];
    { const z = -L - 0.001, x = P.hwAt(-L) * 0.9; paint.quad([-x, y0 - 0.03, z], [x, y0 - 0.03, z], [-x, y1, z], [x, y1, z], [0, 0, -1], 0xffffff, 0.3, 0.6); body.box(x * 2.04, 0.04, 0.06, 0, y1, -L + 0.02, TRIM, 0.6, 0.2); }
    body.box(s.W - 0.24, y1 - y0, 0.04, 0, (y0 + y1) / 2, b + 0.02, 0x1a1b1e, 0.85, 0.2);
    for (let i = -3; i <= 3; i++) body.box(0.05, 0.02, b - a - 0.1, i * (hw - 0.22) / 3.6, y0 + 0.012, mid, 0x2a2c31, 0.7, 0.3);
    for (const k of [1, -1]) body.box(0.05, 0.34, 0.05, k * (hw - 0.2), y1 + 0.15, b - 0.04, TRIM, 0.5, 0.4);
    body.box(s.W - 0.4, 0.05, 0.05, 0, y1 + 0.32, b - 0.04, TRIM, 0.5, 0.4);
  }
  if (s.dish) { body.cyl(0.035, 0.035, 0.9, -0.55, roofAt(-1.5) + 0.5, -1.5, CHROME, 0.3, 1); body.geo(new THREE.SphereGeometry(0.34, 18, 8, 0, 6.2832, 0, 0.9), CHROME, 0.3, 0.9, -0.55, roofAt(-1.5) + 0.72, -1.5, -0.5); body.box(1.2, 0.09, 0.1, 0, roofAt(0.2) + 0.1, 0.35, TRIM, 0.4, 0.4); for (let i = -2; i <= 2; i++) head.box(0.14, 0.06, 0.02, i * 0.22, roofAt(0.2) + 0.1, 0.41, lit.head, 0.1, 0.2); }

  /* المقصورة: لوحة القيادة والمقاعد والمقود */
  const seatZ = s.bus ? s.doors[0] - 0.45 : s.doors[1] + 0.2, yb = belt(seatZ), driverX = s.bus ? 0.6 : 0.37;
  if (!lo) {
    const zd = s.bus ? L - 0.42 : P.c1 - 0.27;
    body.box(P.hwAt(zd) * 1.55, 0.13, 0.26, 0, belt(zd) + 0.02, zd, CAB, 0.85, 0.1);
    body.geo(new THREE.TorusGeometry(0.165, 0.022, 8, 24), 0x0b0c0e, 0.5, 0.2, driverX, yb + 0.02, seatZ + 0.5, -0.5);
    const seat = (x, z, wid, y) => { body.box(wid, 0.44, 0.11, x, y + 0.02, z - 0.16, 0x30333a, 0.9, 0.02, -0.14); body.box(wid * 0.55, 0.14, 0.09, x, y + 0.33, z - 0.21, 0x30333a, 0.9, 0.02); };
    if (s.bus) { seat(driverX, seatZ, 0.5, yb); for (let z = L - 2.3; z > -L + 0.45; z -= 0.72) for (const k of [1, -1]) seat(k * 0.62, z, 0.66, yb); }
    else { seat(driverX, seatZ, 0.46, yb - 0.05); seat(-driverX, seatZ, 0.46, yb - 0.05); if (s.doors.length > 2) body.box(P.hwAt(s.doors[2]) * 1.45, 0.4, 0.13, 0, belt(s.doors[2]) - 0.04, s.doors[2] + 0.12, 0x30333a, 0.9, 0.02, -0.2); }
  }

  /* لوحات ولافتات (أطلس) */
  const decos = [];
  for (let pl = 0; pl < (lo ? 0 : 4); pl++) {
    const a = GB(), pub = !!(s.public || s.bus), c = PLATE(pl, pub);
    const py = s.bus ? bF + 0.3 : s.face === 'suv' ? bF + 0.24 : bF + 0.17, ry = s.bed ? 0.9 : s.bus ? 0.82 : bR + 0.3, ph = 0.15, pw = 0.32;
    a.deco([-pw, py, zf + 0.022], [pw, py, zf + 0.022], [-pw, py + ph, zf + 0.022], [pw, py + ph, zf + 0.022], [0, 0, 1], c);
    const zr = zb - (s.bed ? 0.012 : 0.014), rx = s.spare ? -0.45 : 0;
    a.deco([rx + pw, ry, zr], [rx - pw, ry, zr], [rx + pw, ry + ph, zr], [rx - pw, ry + ph, zr], [0, 0, -1], c);
    if (s.sign === 'taxi' || s.sign === 'servees') {
      const ys = roofAt(-0.25) + 0.11, scell = s.sign === 'taxi' ? cell(768, 128, 256, 64) : cell(768, 192, 256, 64);
      a.deco([-0.24, ys - 0.06, -0.165], [0.24, ys - 0.06, -0.165], [-0.24, ys + 0.06, -0.165], [0.24, ys + 0.06, -0.165], [0, 0, 1], scell);
      a.deco([0.24, ys - 0.06, -0.335], [-0.24, ys - 0.06, -0.335], [0.24, ys + 0.06, -0.335], [-0.24, ys + 0.06, -0.335], [0, 0, -1], scell);
    }
    if (s.bus) {
      const rc = cell(s.coaster ? 0 : 256, 192, 256, 64), z0 = -L + 0.55, z1 = z0 + 1.25, y0 = 1.06, y1 = 1.34, x = (z, y) => P.sideX(z, y) + 0.022;
      a.deco([x(z1, y0), y0, z1], [x(z0, y0), y0, z0], [x(z1, y1), y1, z1], [x(z0, y1), y1, z0], [1, 0, 0], rc);
      a.deco([-x(z0, y0), y0, z0], [-x(z1, y0), y0, z1], [-x(z0, y1), y1, z0], [-x(z1, y1), y1, z1], [-1, 0, 0], rc);
    }
    if (s.sign) {
      const tc = s.sign === 'taxi' ? cell(32, 132, 192, 56) : s.sign === 'servees' ? cell(280, 132, 208, 56) : cell(520, 132, 240, 56);
      const za = s.doors[1] + 0.2, zc = za + 0.62, y0 = belt(za) - (s.sign === 'police' ? 0.22 : 0.46), y1 = y0 + 0.15;
      const x = (z, y) => P.sideX(z, y) + 0.018;
      a.deco([x(zc, y0), y0, zc], [x(za, y0), y0, za], [x(zc, y1), y1, zc], [x(za, y1), y1, za], [1, 0, 0], tc);
      a.deco([-x(za, y0), y0, za], [-x(zc, y0), y0, zc], [-x(za, y1), y1, za], [-x(zc, y1), y1, zc], [-1, 0, 0], tc);
    }
    decos.push(a.build());
  }
  if (s.sign === 'taxi' || s.sign === 'servees') { const ys = roofAt(-0.25); body.box(0.52, 0.14, 0.16, 0, ys + 0.11, -0.25, s.sign === 'taxi' ? 0xf7c61b : 0xf4f4f2, 0.4, 0.2); for (const x of [-0.18, 0.18]) body.box(0.05, 0.05, 0.1, x, ys + 0.03, -0.25, TRIM, 0.5, 0.3); }

  /* ركاب الكوستر: مقاعد مشغولة */
  let pax = null;
  if (s.bus && !lo) {
    const R2 = rng(12); pax = [];
    for (let z = L - 2.3; z > -L + 0.45; z -= 0.72) for (const k of [1, -1]) if (R2() < (s.L > 4 ? 0.4 : 0.65)) pax.push([k * (0.55 + R2() * 0.16), yb + 0.09, z, RIDERS[pax.length % RIDERS.length]]);
  }

  /* الباب الأمامي الأيسر: يظهر عند فتحه فقط */
  let door = null;
  if (!lo) {
    const za = s.bus ? s.doors[0] : s.doors[0] - 0.01, zc = s.bus ? s.doors[1] : s.doors[1] + 0.012;
    const piv = [P.sideX(za, belt(za) - 0.3), 0, za], dp = GB(), db = GB(), dg = GB(), hole = GB();
    const yl = (z) => bot(z) + 0.09, n = 9;
    surface(stations(zc, za, 0.09).map((z) => fullRing(P.half(z).map(([x, y]) => [x + 0.016, y]), z, false)), true, (i) => (i >= 2 && i <= 8 ? [dp, 0xffffff, 0.3, 0.6] : null));
    for (let i = 0; i < n; i++) { const z0 = zc + (za - zc) * i / n, z1 = zc + (za - zc) * (i + 1) / n, pt = (z, y) => [P.sideX(z, y) - 0.035, y, z]; db.quad(pt(z0, yl(z0)), pt(z1, yl(z1)), pt(z0, belt(z0)), pt(z1, belt(z1)), [-1, 0, 0], 0x23252a, 0.9, 0); }
    db.box(0.022, 0.032, 0.15, P.sideX(zc + 0.16, belt(zc) - 0.12) + 0.028, belt(zc + 0.16) - 0.12, zc + 0.16, CHROME, 0.25, 1);
    const top = Math.min(za, sideEnd);
    for (let i = 0; i < n; i++) {
      const z0 = zc + (top - zc) * i / n, z1 = zc + (top - zc) * (i + 1) / n, r0 = P.cab(z0), r1 = P.cab(z1), at = (r, k, z, off) => [r[k][0] + off, r[k][1], z];
      for (let k = 0; k < 3; k++) dg.quad(at(r0, k, z0, 0.012), at(r1, k, z1, 0.012), at(r0, k + 1, z0, 0.012), at(r1, k + 1, z1, 0.012), [1, 0.15, 0], GLASS, 0.05, 0.6);
      dp.quad(at(r0, 3, z0, 0.016), at(r1, 3, z1, 0.016), at(r0, 4, z0, 0.016), at(r1, 4, z1, 0.016), [0.8, 0.6, 0], 0xffffff, 0.3, 0.6);
      for (let k = 0; k < 3; k++) hole.quad(at(r0, k, z0, 0.004), at(r1, k, z1, 0.004), at(r0, k + 1, z0, 0.004), at(r1, k + 1, z1, 0.004), [1, 0.15, 0], 0x14161a, 1, 0);
    }
    for (const z of [zc + 0.012, top - 0.012]) { const r = P.cab(z); for (let k = 0; k < 3; k++) db.quad([r[k][0] + 0.02, r[k][1], z - 0.018], [r[k][0] + 0.02, r[k][1], z + 0.018], [r[k + 1][0] + 0.02, r[k + 1][1], z - 0.018], [r[k + 1][0] + 0.02, r[k + 1][1], z + 0.018], [1, 0.1, 0], TRIM, 0.5, 0.3); }
    strip(hole, zc, za, n, (z) => bot(z) + 0.1, (z) => belt(z) - 0.012, 0.007, 0x14161a, 1, 0, [1]);
    const parts = [dp.build(), db.build(), dg.build()]; for (const g of parts) g.translate(-piv[0], -piv[1], -piv[2]);
    door = { pivot: new THREE.Vector3(...piv), paint: parts[0], body: parts[1], glass: parts[2], hole: hole.build(), len: za - zc };
  }

  const res = { s, P, paint: paint.build(), body: body.build(), glass: glass.build(), head: head.build(), tail: tail.build(), decos, door, pax, seat: new THREE.Vector3(driverX, yb, seatZ), belt: yb };
  geoCache.set(key, res); return res;
}
/* ---------- الخامات ---------- */
let SIMPLE = false;
export function setCarQuality(q) { SIMPLE = q === 'low'; }
const cacheKey = (k) => () => k;
function patch(mat, key, fn) { mat.onBeforeCompile = fn; mat.customProgramCacheKey = cacheKey(key); return mat; }
const rmShader = (sh, mask) => {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm;\nvarying vec2 vRm;' + (mask ? '\nattribute float pm;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvRm = rm;');
  if (mask) sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nvColor.xyz = color.xyz * mix(vec3(1.0), instanceColor.xyz, pm);\n#endif');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRm;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRm.y;');
};
const M = {};
export const bodyMat = () => M.body || (M.body = surf(patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1.1 }), 'car-rm', (sh) => rmShader(sh, false)), 'paint', { SURF_LOCAL: '' }));
/* العجلات بلا طبقة الغبار (الغبار يُحسب من ارتفاع القطعة فيصبغ الإطار كله بنياً) */
export const wheelMat = () => M.wheel || (M.wheel = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 0.7 }), 'car-wheel', (sh) => rmShader(sh, false)));
const glassMat = () => M.glass || (M.glass = surf(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.06, metalness: 0.55, transparent: true, opacity: 0.62, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false }), 'none'));
const decoMat = () => M.deco || (M.deco = new THREE.MeshStandardMaterial({ map: atlas(), roughness: 0.45, metalness: 0.1, alphaTest: 0.35, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
function lightMat(i) { return patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.2, emissive: 0xffffff, emissiveIntensity: i }), 'car-light', (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb;'); }); }
const sharedHead = () => M.headS || (M.headS = lightMat(0.3)), sharedTail = () => M.tailS || (M.tailS = lightMat(0.4));
export function setCarNight(night) { if (M.headS) M.headS.emissiveIntensity = night > 0.4 ? 2.2 : 0.3; if (M.tailS) M.tailS.emissiveIntensity = night > 0.4 ? 1.4 : 0.4; }
/* تصبح للسيارة أضواء خاصة بها (فرامل وليل) عندما يقودها اللاعب */
export function ownLights(car) { const u = car.userData; if (u.own) return; u.own = true; u.head = lightMat(0.35); u.tail = lightMat(0.45); u.parts.lights[0].material = u.head; u.parts.lights[1].material = u.tail; }
let blurGeo = null, blurT = null;
const blurTex = () => blurT || (blurT = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 63); gr.addColorStop(0, '#8b9096'); gr.addColorStop(0.45, '#4a4f55'); gr.addColorStop(0.72, '#aab0b6'); gr.addColorStop(0.86, '#2a2d31'); gr.addColorStop(1, 'rgba(20,20,22,0)'); g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill(); g.lineWidth = 2; for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.25)'; g.beginPath(); g.arc(64, 64, 10 + (i * 37 % 46), i * 1.7, i * 1.7 + 2.2); g.stroke(); } }));
const paintMat = (color) => surf(SIMPLE ? new THREE.MeshStandardMaterial({ color, metalness: 0.3, roughness: 0.42, envMapIntensity: 0.85 }) : new THREE.MeshPhysicalMaterial({ color, metalness: 0.3, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.22, envMapIntensity: 0.85 }) /* لمعة هادئة: اللمعة الحادة تُظهر أوجه المجسم فيبدو مكسّراً */, 'paint', { SURF_LOCAL: '' });
let _blob;
function blobTex() { if (_blob) return _blob; _blob = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 6, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.68)'); r.addColorStop(0.65, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); return _blob; }
const blobGeo = new Map(), blobMat = () => M.blob || (M.blob = new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false }));

/* ---------- السيارة ---------- */
export function makeCar(type, color, own, driver) {
  if (type === 'coaster' || type === 'citybus') color = 0xf4f6f8; /* الباصات بيضاء كما في شوارع عمّان */
  if (model(type)) return makeModelCar(type, color, own, driver);
  const G = carGeos(type), s = G.s, root = new THREE.Group(), tilt = new THREE.Group(); root.add(tilt);
  const paint = paintMat(color);
  const add = (geo, mat, parent, cast) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast !== false; m.receiveShadow = false; (parent || tilt).add(m); return m; };
  const paintM = add(G.paint, paint), bodyM = add(G.body, bodyMat()), glassM = add(G.glass, glassMat(), tilt, false); glassM.renderOrder = 2;
  const head = own ? lightMat(0.35) : sharedHead(), tail = own ? lightMat(0.45) : sharedTail();
  const lights = [add(G.head, head, tilt, false), add(G.tail, tail, tilt, false)];
  const decoM = add(G.decos[Math.random() * 4 | 0], decoMat(), tilt, false);
  const wheels = [], wg = wheelGeo(s.r, false, s.spokes);
  /* قرص ضبابي يظهر على الجنط عند السرعة (مصراع 180 درجة) */
  const blurMat = new THREE.MeshBasicMaterial({ map: blurTex(), transparent: true, opacity: 0, depthWrite: false }); root.userData.blur = blurMat;
  for (const z of [s.fa, s.ra]) for (const k of [1, -1]) {
    const steer = new THREE.Group(); steer.position.set(k * (s.W / 2 - 0.13), s.r, z); root.add(steer);
    const spin = new THREE.Group(); steer.add(spin); const w = add(wg, wheelMat(), spin); if (k < 0) w.rotation.y = Math.PI;
    const disc = add(blurGeo || (blurGeo = new THREE.CircleGeometry(1, 28)), blurMat, steer, false); disc.scale.setScalar(s.r * 0.7); disc.rotation.y = k * Math.PI / 2; disc.position.x = k * 0.17; disc.visible = false;
    wheels.push({ steer, spin, disc, front: z === s.fa, side: k });
  }
  let bg = blobGeo.get(s); if (!bg) blobGeo.set(s, (bg = new THREE.PlaneGeometry(s.W + 0.8, s.L * 2 + 0.9).rotateX(-Math.PI / 2)));
  const shadow = add(bg, blobMat(), root, false); shadow.position.y = 0.04;
  const drv = new THREE.Mesh(); drv.position.copy(G.seat); drv.position.y += 0.02; tilt.add(drv);
  sitIn(drv, SEATED[driver > 0 ? driver : 0]); if (driver === -1) drv.visible = false;
  const pax = G.pax ? G.pax.map(([x, y, z, key]) => { const m = new THREE.Mesh(); m.position.set(x, y, z); tilt.add(m); sitIn(m, key); return m; }) : null;
  const door = new THREE.Group(); door.position.copy(G.door.pivot); door.visible = false; tilt.add(door);
  add(G.door.paint, paint, door); add(G.door.body, bodyMat(), door); add(G.door.glass, glassMat(), door, false);
  const hole = add(G.door.hole, bodyMat(), tilt, false); hole.visible = false;
  let siren = null;
  if (s.siren) {
    const y = spline(s.roof, -0.2)[0] + 0.09;
    siren = [[-0.3, 0xef4444, 0xff0000], [0.3, 0x3b82f6, 0x0040ff]].map(([x, c, e]) => { const m = add(new THREE.BoxGeometry(0.5, 0.14, 0.28), new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: 0.3, roughness: 0.2 })); m.position.set(x, y, -0.2); return m; });
  }
  root.userData = { own: !!own, tilt, wheels, head, tail, paint, r: s.r, siren, type, spec: s, L: s.L, W: s.W, parts: { paint: paintM, body: bodyM, glass: glassM, lights, deco: decoM }, driver: drv, pax, door, hole, seat: G.seat, doorLen: G.door.len, dmg: 0 };
  if (type === 'tank') armour(root, tilt, color);
  return root;
}
/* ---------- السيارة من مجسم مرخص ---------- */
const mcache = new Map();
function modelGeos(type, level) {
  const m = model(type, level === 'hi' ? 'hi' : 'lo'); if (!m) return null;
  const s = spec(type), k = 2 * s.L / (m.max[2] - m.min[2]), key = m.name + level + k.toFixed(3); if (mcache.has(key)) return mcache.get(key);
  const cz = -(m.min[2] + m.max[2]) / 2, far = level === 'far', pass = m.pivots.Slide ? 'Slide' : 'Door_RR';
  /* العجلات الأربع تُرسم متحركة على حدة، فلا تُدمج نسخة ثابتة منها في الهيكل */
  const alone = new Set(['Door_FL', pass, 'Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR', 'Steering_Wheel', 'far', 'farwheel']);
  const off = (part) => { const p = m.pivots[part] || [0, 0, 0]; return [p[0], p[1], p[2] + cz]; };
  const at = (part) => { const p = off(part); return new THREE.Vector3(p[0] * k, p[1] * k, p[2] * k); };
  const set = (match, offset) => Object.fromEntries(['paint', 'body', 'glass', 'head', 'tail'].map((g) => [g, merge(m, (part, pg) => pg === g && match(part), k, offset)]));
  const out = {
    m, k, pass, body: far ? set((p) => p === 'far', () => [0, 0, cz]) : set((p) => !alone.has(p), off),
    door: set((p) => !far && p === 'Door_FL'), door2: set((p) => !far && p === pass),
    /* عجل مدوّر نظيف بقياس العجل الأصلي: عجلات المجسمات مبسّطة وتظهر من قريب مكسّرة ومثقوبة */
    wheel: wheelGeo(+(m.r * k).toFixed(3), far, spec(type).spokes || 7), steer: merge(m, (p) => !far && p === 'Steering_Wheel', k),
    pivot: at('Door_FL'), pivot2: at(pass), steerAt: at('Steering_Wheel'), r: m.r * k,
    wheels: ['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR'].map((w) => at(w))
  };
  stripWheels(out.body.body, out.wheels, out.r);
  if (!far) for (const [d, piv] of [[out.door, out.pivot], [out.door2, out.pivot2]]) openDoorway(out.body, d, piv);
  mcache.set(key, out); return out;
}
/* المجسمات الأصلية فيها عجلات ثابتة مدمجة بالهيكل (مبسّطة ومكسّرة ولا تدور): تُقص حتى تبقى العجلة المتحركة وحدها */
function stripWheels(g, wheels, r) {
  const P = g.attributes.position.array, I = g.index.array, keep = [], R = r * 1.04;
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, x = (P[a] + P[b] + P[c]) / 3, y = (P[a + 1] + P[b + 1] + P[c + 1]) / 3, z = (P[a + 2] + P[b + 2] + P[c + 2]) / 3;
    if (!wheels.some((w) => Math.abs(x - w.x) < 0.17 && Math.hypot(y - w.y, z - w.z) < R)) keep.push(I[t], I[t + 1], I[t + 2]);
  }
  g.setIndex(keep);
}
/* فتحة الباب: ما يبقى من صاج الهيكل خلف الباب يُقص، حتى تظهر المقصورة حين ينفتح */
function openDoorway(body, door, piv) {
  const p = door.paint; if (!p.attributes.position.count) return;
  p.computeBoundingBox(); const b = p.boundingBox, side = Math.sign(piv.x) || 1;
  const x0 = Math.min(Math.abs(b.min.x + piv.x), Math.abs(b.max.x + piv.x)) - 0.04, x1 = Math.max(Math.abs(b.min.x + piv.x), Math.abs(b.max.x + piv.x)) + 0.06;
  const y0 = b.min.y + piv.y + 0.06, y1 = b.min.y + piv.y + (b.max.y - b.min.y) * 0.9, z0 = b.min.z + piv.z + 0.05, z1 = b.max.z + piv.z - 0.05;
  for (const g of [body.paint, body.glass]) {
    const P = g.attributes.position.array, I = g.index.array, keep = [];
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t] * 3, c = I[t + 1] * 3, d = I[t + 2] * 3, x = (P[a] + P[c] + P[d]) / 3, y = (P[a + 1] + P[c + 1] + P[d + 1]) / 3, z = (P[a + 2] + P[c + 2] + P[d + 2]) / 3;
      if (!(x * side > x0 && x * side < x1 && y > y0 && y < y1 && z > z0 && z < z1)) keep.push(I[t], I[t + 1], I[t + 2]);
    }
    if (keep.length < I.length) g.setIndex(keep);
  }
}
/* أعلى نقطة للسقف قرب z */
function roofY(g, z) { let y = 0; for (const n of ['paint', 'body', 'glass']) y = Math.max(y, reach(g.body[n], 1, 2, z - 0.05, z + 0.05, 0, -0.25, 0.25)); return y; }
/* أقصى امتداد على محور out لكل مثلث يقطع النافذة (المثلثات الكبيرة قد لا يكون لها رأس داخلها) */
function reach(geo, out, ax, a0, a1, bx, b0, b1) {
  const P = geo.attributes.position.array, I = geo.index.array; let best = 0;
  for (let t = 0; t < I.length; t += 3) {
    const i = I[t] * 3, j = I[t + 1] * 3, k = I[t + 2] * 3;
    if (Math.max(P[i + ax], P[j + ax], P[k + ax]) < a0 || Math.min(P[i + ax], P[j + ax], P[k + ax]) > a1) continue;
    if (Math.max(P[i + bx], P[j + bx], P[k + bx]) < b0 || Math.min(P[i + bx], P[j + bx], P[k + bx]) > b1) continue;
    best = Math.max(best, P[i + out], P[j + out], P[k + out]);
  }
  return best;
}
const signCache = new Map();
function modelSigns(type, g) {
  const s = spec(type), near = g.door.paint.attributes.position.count > 0, key = type + g.k.toFixed(3) + near; if (signCache.has(key)) return signCache.get(key);
  const k = g.k, m = g.m, cz = -(m.min[2] + m.max[2]) / 2, pub = !!(s.public || s.bus);
  const plates = [0, 1, 2, 3].map((pl) => {
    const a = GB(), c = PLATE(pl, pub);
    for (const [side, dir] of [['f', 1], ['b', -1]]) {
      const q = m.plates[side];
      const z = q ? ((dir > 0 ? q[5] : q[2]) + cz) * k + dir * 0.012 : dir * (s.L + 0.015), y = q ? (q[1] + q[4]) / 2 * k : dir > 0 ? 0.45 : 0.75, w = 0.3, h = 0.075;
      a.deco([-w * dir, y - h, z], [w * dir, y - h, z], [-w * dir, y + h, z], [w * dir, y + h, z], [0, 0, dir], c);
    }
    return a;
  });
  let lamp = null, ys = 0, door = null;
  if (s.sign === 'taxi' || s.sign === 'servees') {
    ys = roofY(g, -0.25) - 0.02;
    const scell = s.sign === 'taxi' ? cell(768, 128, 256, 64) : cell(768, 192, 256, 64);
    for (const a of plates) { a.deco([-0.24, ys + 0.05, -0.165], [0.24, ys + 0.05, -0.165], [-0.24, ys + 0.17, -0.165], [0.24, ys + 0.17, -0.165], [0, 0, 1], scell); a.deco([0.24, ys + 0.05, -0.335], [-0.24, ys + 0.05, -0.335], [0.24, ys + 0.17, -0.335], [-0.24, ys + 0.17, -0.335], [0, 0, -1], scell); }
    const b = GB(); b.box(0.52, 0.14, 0.16, 0, ys + 0.11, -0.25, s.sign === 'taxi' ? 0xf7c61b : 0xf4f4f2, 0.4, 0.2); for (const x of [-0.18, 0.18]) b.box(0.05, 0.06, 0.1, x, ys + 0.03, -0.25, 0x15171b, 0.5, 0.3); lamp = b.build();
  }
  if (s.sign && near) {
    const tc = s.sign === 'taxi' ? cell(32, 132, 192, 56) : s.sign === 'servees' ? cell(280, 132, 208, 56) : cell(520, 132, 240, 56);
    const dp = g.door.paint, bb = dp.boundingBox, len = bb.max.z - bb.min.z, za = bb.min.z + len * 0.22, zc = za + 0.6, y0 = 0.56 - g.pivot.y, y1 = y0 + 0.14;
    let x = reach(dp, 0, 1, y0, y1, 2, za, zc);
    x += 0.014;
    const d = GB(); d.deco([x, y0, zc], [x, y0, za], [x, y1, zc], [x, y1, za], [1, 0, 0], tc); door = d.build();
    const rx = -(x + g.pivot.x), Z0 = g.pivot.z + za, Z1 = g.pivot.z + zc, Y0 = y0 + g.pivot.y, Y1 = y1 + g.pivot.y;
    for (const a of plates) a.deco([rx, Y0, Z0], [rx, Y0, Z1], [rx, Y1, Z0], [rx, Y1, Z1], [-1, 0, 0], tc);
  }
  const out = { decos: plates.map((a) => a.build()), lamp, door, roof: roofY(g, -0.2) };
  signCache.set(key, out); return out;
}
function makeModelCar(type, color, own, driver) {
  const G = modelGeos(type, 'lo'), s = G ? spec(type) : null, S = modelSigns(type, G), root = new THREE.Group(), tilt = new THREE.Group(); root.add(tilt);
  const paint = paintMat(color);
  const add = (geo, mat, parent, cast) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast !== false; m.receiveShadow = false; (parent || tilt).add(m); return m; };
  const head = own ? lightMat(0.35) : sharedHead(), tail = own ? lightMat(0.45) : sharedTail();
  const five = (set, parent) => { const o = { paint: add(set.paint, paint, parent), body: add(set.body, bodyMat(), parent), glass: add(set.glass, glassMat(), parent, false), head: add(set.head, head, parent, false), tail: add(set.tail, tail, parent, false) }; o.glass.renderOrder = 2; return o; };
  const body = five(G.body);
  const door = new THREE.Group(); door.position.copy(G.pivot); tilt.add(door);
  const door2 = new THREE.Group(); door2.position.copy(G.pivot2); tilt.add(door2);
  const dm = five(G.door, door), dm2 = five(G.door2, door2);
  const decoM = add(S.decos[Math.random() * 4 | 0], decoMat(), tilt, false);
  if (S.lamp) add(S.lamp, bodyMat());
  if (S.door) add(S.door, decoMat(), door, false);
  const steerG = new THREE.Group(); steerG.position.copy(G.steerAt); steerG.quaternion.fromArray(G.m.steerQ); tilt.add(steerG);
  const steer = add(G.steer, bodyMat(), steerG, false);
  const blurMat = new THREE.MeshBasicMaterial({ map: blurTex(), transparent: true, opacity: 0, depthWrite: false }); root.userData.blur = blurMat;
  const wheels = G.wheels.map((p, i) => {
    const side = i % 2 ? -1 : 1, st = new THREE.Group(); st.position.copy(p); root.add(st);
    const spin = new THREE.Group(); st.add(spin); const w = add(G.wheel, wheelMat(), spin); if (side < 0) w.rotation.y = Math.PI;
    const disc = add(blurGeo || (blurGeo = new THREE.CircleGeometry(1, 28)), blurMat, st, false); disc.scale.setScalar(G.r * 0.68); disc.rotation.y = side * Math.PI / 2; disc.position.x = side * 0.17; disc.visible = false;
    return { steer: st, spin, disc, mesh: w, front: i < 2, side };
  });
  let bg = blobGeo.get(s); if (!bg) blobGeo.set(s, (bg = new THREE.PlaneGeometry(s.W + 0.8, s.L * 2 + 0.9).rotateX(-Math.PI / 2)));
  const shadow = add(bg, blobMat(), root, false); shadow.position.y = 0.04;
  /* المقعد: ارتفاعه من قياس اللعبة، وموضعه خلف مقود المجسم */
  const seat = new THREE.Vector3(G.steerAt.x, Math.min(carGeos(type, true).seat.y, G.steerAt.y + 0.02), G.steerAt.z - 0.52);
  const drv = new THREE.Mesh(); drv.position.copy(seat); drv.position.y += 0.02; tilt.add(drv);
  sitIn(drv, SEATED[driver > 0 ? driver : 0]); if (driver === -1) drv.visible = false;
  let siren = null;
  if (s.siren) siren = [[-0.3, 0xef4444, 0xff0000], [0.3, 0x3b82f6, 0x0040ff]].map(([x, c, e]) => { const m = add(new THREE.BoxGeometry(0.5, 0.14, 0.28), new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: 0.3, roughness: 0.2 })); m.position.set(x, S.roof + 0.06, -0.2); return m; });
  root.userData = { own: !!own, tilt, wheels, head, tail, paint, r: G.r, siren, type, spec: s, L: s.L, W: Math.max(s.W, (G.m.max[0] - G.m.min[0]) * G.k - 0.14), parts: { paint: body.paint, body: body.body, glass: body.glass, lights: [body.head, body.tail], deco: decoM }, driver: drv, pax: null, door, hole: null, seat, doorLen: 1.1, dmg: 0, model: { level: 'lo', body, door: dm, door2: dm2, steer, door2G: door2, pass: G.pass } };
  return root;
}
/* دقة المجسم حسب الحاجة: hi لسيارة اللاعب، lo قريباً، far بعيداً. المنبعجة تبقى على دقتها */
export function setDetail(car, level) {
  const u = car.userData, md = u.model; if (!md || md.level === level || u.shared) return;
  const G = modelGeos(u.type, level); if (!G) return;
  md.level = level;
  for (const [meshes, set] of [[md.body, G.body], [md.door, G.door], [md.door2, G.door2]]) for (const n in meshes) meshes[n].geometry = set[n];
  md.steer.geometry = G.steer; u.wheels.forEach((w) => (w.mesh.geometry = G.wheel));
}
export function useHi(car) { const u = car.userData; if (!u.model || SIMPLE) return; loadHi(u.type).then((ok) => { if (ok && u.driven) setDetail(car, 'hi'); }); }
/* باب الركاب: k من 0 إلى 1 */
export function openSideDoor(car, k) {
  const md = car.userData.model; if (!md) return;
  if (md.pass === 'Slide') { const g = md.door2G; if (g.userData.z === undefined) { g.userData.z = g.position.z; g.userData.x = g.position.x; } g.position.x = g.userData.x - Math.min(1, k * 4) * 0.12; g.position.z = g.userData.z - k * 1.05; } else md.door2G.rotation.y = k * 1.1;
}
/* دبابة: تغطي هيكل السيارة بجنازير وبرج ومدفع للزينة (لا تطلق) */
function armour(root, tilt, color) {
  const u = root.userData, hull = new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.35 }), track = new THREE.MeshStandardMaterial({ color: 0x17191b, roughness: 0.9, metalness: 0.4 });
  for (const c of [...tilt.children]) c.visible = false; for (const w of u.wheels) w.steer.visible = false; u.door.scale.setScalar(0.001); u.hole.scale.setScalar(0.001);
  const add = (geo, m, x, y, z, p) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; (p || tilt).add(o); return o; };
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const Y = (r1, r2, h, n) => new THREE.CylinderGeometry(r1, r2, h, n || 14), dark = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.62), roughness: 0.8, metalness: 0.35 });
  const prism = (pts, w, m, x, p) => { const s = new THREE.Shape(); pts.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y))); const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2); g.rotateY(-Math.PI / 2); return add(g, m, x, 0, 0, p); };
  /* البدن: مقدمة مائلة ومؤخرة المحرك */
  prism([[-2.45, 0.72], [2.05, 0.72], [2.75, 1.0], [1.55, 1.4], [-2.45, 1.4]], 1.95, hull, 0);
  for (let i = 0; i < 6; i++) add(B(1.3, 0.04, 0.09), track, 0, 1.43, -2.2 + i * 0.17);
  for (const k of [-1, 1]) {
    /* جنزير: حلقتا تماس ومنحدرات أمامية وخلفية ووصلات */
    prism([[-2.3, 0.04], [2.15, 0.04], [2.75, 0.55], [2.55, 0.86], [-2.55, 0.86], [-2.75, 0.55]], 0.5, track, k * 1.24);
    for (let i = 0; i < 21; i++) { add(B(0.56, 0.05, 0.13), dark, k * 1.24, 0.035, -2.15 + i * 0.215); add(B(0.56, 0.05, 0.13), dark, k * 1.24, 0.885, -2.3 + i * 0.23); }
    for (let i = -2; i <= 2; i++) { add(Y(0.34, 0.34, 0.1, 16), dark, k * 1.52, 0.41, i * 0.86).rotation.z = Math.PI / 2; add(Y(0.12, 0.12, 0.14, 10), hull, k * 1.56, 0.41, i * 0.86).rotation.z = Math.PI / 2; }
    for (const z of [-2.42, 2.42]) add(Y(0.27, 0.27, 0.1, 12), dark, k * 1.52, 0.55, z).rotation.z = Math.PI / 2;
    add(B(0.66, 0.09, 4.9), hull, k * 1.24, 0.98, 0);
    for (let i = -2; i <= 2; i++) add(B(0.07, 0.34, 0.9), hull, k * 1.57, 0.8, i * 0.95);
    add(B(0.45, 0.2, 0.9), dark, k * 1.2, 1.13, -1.6); add(B(0.4, 0.18, 0.7), hull, k * 1.2, 1.12, 0.7);
    add(Y(0.1, 0.1, 0.45, 10), track, k * 0.6, 1.2, -2.62).rotation.x = Math.PI / 2;
    add(B(0.16, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }), k * 0.75, 1.14, 2.45);
  }
  /* البرج: مضلّع مائل الجوانب مع درع المدفع */
  prism([[-1.55, 1.42], [0.85, 1.42], [0.55, 2.02], [-1.45, 2.02]], 1.55, hull, 0);
  for (const k of [-1, 1]) { prism([[-1.3, 1.45], [0.6, 1.45], [0.4, 1.9], [-1.25, 1.9]], 0.26, hull, k * 0.89); for (let i = 0; i < 3; i++) add(Y(0.07, 0.07, 0.32, 8), dark, k * 1.06, 1.86, -0.2 + i * 0.2).rotation.z = -k * 0.9; }
  add(B(1.35, 0.32, 0.55), dark, 0, 1.66, -1.75);
  add(B(0.7, 0.46, 0.42), dark, 0, 1.7, 0.9);
  add(Y(0.12, 0.14, 3.1, 14), hull, 0, 1.7, 2.6).rotation.x = Math.PI / 2;
  add(Y(0.17, 0.17, 0.5, 14), dark, 0, 1.7, 2.75).rotation.x = Math.PI / 2;
  add(B(0.36, 0.2, 0.42), track, 0, 1.7, 4.25);
  add(Y(0.36, 0.4, 0.2), dark, -0.38, 2.1, -0.55); add(Y(0.27, 0.27, 0.08), hull, -0.38, 2.24, -0.55); add(Y(0.27, 0.29, 0.1), dark, 0.4, 2.06, -0.75);
  add(B(0.24, 0.2, 0.3), track, 0.45, 2.12, 0.05);
  add(Y(0.012, 0.02, 1.7, 6), track, 0.6, 2.85, -1.3).rotation.z = -0.12;
  u.parts.lights.forEach((l) => (l.visible = false)); u.driver = new THREE.Mesh(u.driver.geometry, u.driver.material); u.pax = null; u.siren = null;
}
export function setDriver(car, v) { const d = car.userData.driver; if (v === -1) { d.visible = false; return; } sitIn(d, SEATED[v] || SEATED[0]); d.visible = true; }
export function setPaint(car, color) { car.userData.paint.color.set(color); }
/* فتح الباب: k من 0 (مغلق) إلى 1 */
/* خامة المقصورة المضاءة: ألوان المجسم تشعّ قليلاً والباب مفتوح فتظهر المقاعد والمقود */
const cabinMat = () => M.cabin || (M.cabin = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, emissive: 0xffffff, emissiveIntensity: 0.55, envMapIntensity: 1.1 }), 'car-cabin', (sh) => { rmShader(sh, false); sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb + 0.04;'); }));
export function openDoor(car, k) { const u = car.userData; if (u.model) { u.door.rotation.y = -k * 1.3; const m = k > 0.05 ? cabinMat() : bodyMat(); u.model.body.body.material = m; u.model.door.body.material = m; u.model.steer.material = m; return; } u.door.visible = u.hole.visible = k > 0.02; u.door.rotation.y = -k * 1.15; }

/* ---------- السيارة المركونة: هندسة واحدة تُرسم بالمئات ---------- */
const parked = new Map();
export function parkedGeometry(type) {
  if (parked.has(type)) return parked.get(type);
  const F = modelGeos(type, 'lo'), G = carGeos(type, true), s = spec(type), list = []; /* نفس مجسم السيارة المتحركة حتى لا يتغير شكلها */
  const take = (g, pm, col, rg, mt) => { const x = g.clone(); const n = x.attributes.position.count; const P = new Float32Array(n).fill(pm); x.setAttribute('pm', new THREE.BufferAttribute(P, 1)); if (col !== undefined) { _c.set(col); const a = x.attributes.color; for (let i = 0; i < n; i++) a.setXYZ(i, _c.r, _c.g, _c.b); } if (rg !== undefined) { const a = x.attributes.rm; for (let i = 0; i < n; i++) a.setXY(i, rg, mt); } list.push(x); return x; };
  if (F) {
    for (const n in F.body) if (F.body[n].index.count) take(F.body[n], n === 'paint' ? 1 : 0);
    for (const [d, piv] of [[F.door, F.pivot], [F.door2, F.pivot2]]) for (const n in d) if (d[n].index.count) take(d[n], n === 'paint' ? 1 : 0).translate(piv.x, piv.y, piv.z);
    F.wheels.forEach((p, i) => { const x = take(F.wheel, 0); if (i % 2) x.rotateY(Math.PI); x.translate(p.x, p.y, p.z); });
  } else {
    take(G.paint, 1, 0xffffff, 0.32, 0.55); take(G.body, 0); take(G.glass, 0, 0x26343f, 0.08, 0.6); take(G.head, 0, undefined, 0.2, 0.3); take(G.tail, 0, undefined, 0.2, 0.3);
    const wg = wheelGeo(s.r, true);
    for (const z of [s.fa, s.ra]) for (const k of [1, -1]) { const x = take(wg, 0); if (k < 0) x.rotateY(Math.PI); x.translate(k * (s.W / 2 - 0.13), s.r, z); }
  }
  let vc = 0, ic = 0; for (const g of list) { vc += g.attributes.position.count; ic += g.index.count; }
  const out = new THREE.BufferGeometry(), I = new (vc > 65535 ? Uint32Array : Uint16Array)(ic);
  for (const [name, size] of [['position', 3], ['normal', 3], ['color', 3], ['rm', 2], ['pm', 1]]) { const a = new Float32Array(vc * size); let at = 0; for (const g of list) { a.set(g.attributes[name].array, at); at += g.attributes[name].array.length; } out.setAttribute(name, new THREE.BufferAttribute(a, size)); }
  let at = 0, base = 0; for (const g of list) { const x = g.index.array; for (let i = 0; i < x.length; i++) I[at++] = x[i] + base; base += g.attributes.position.count; g.dispose(); }
  out.setIndex(new THREE.BufferAttribute(I, 1)); out.computeBoundingSphere(); parked.set(type, out); return out;
}
/* نمر السيارات المركونة: نفس أطلس اللوحات */
const plated = new Map();
export function parkedPlates(type) {
  if (plated.has(type)) return plated.get(type);
  const F = modelGeos(type, 'lo');
  if (F) { const g = modelSigns(type, F).decos[type.length % 4]; plated.set(type, g); return g; }
  const G = carGeos(type, true), s = G.s, a = GB(), c = PLATE(type.length % 4, !!(s.public || s.bus));
  const zf = s.L + 0.03, zb = -s.L - 0.026, y = G.P.botAt(s.L) + 0.18, yr = s.bed ? 0.9 : G.P.botAt(-s.L) + 0.3, pw = 0.32, ph = 0.15;
  a.deco([-pw, y, zf], [pw, y, zf], [-pw, y + ph, zf], [pw, y + ph, zf], [0, 0, 1], c);
  a.deco([pw, yr, zb], [-pw, yr, zb], [pw, yr + ph, zb], [-pw, yr + ph, zb], [0, 0, -1], c);
  const geo = a.build(); plated.set(type, geo); return geo;
}
export const plateMat = () => decoMat();
export const parkedMat = () => M.parked || (M.parked = surf(patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1.1 }), 'car-parked', (sh) => rmShader(sh, true)), 'paint', { SURF_LOCAL: '' }));

/* ---------- الانبعاج ---------- */
const hash = (i, j, k) => { let h = (i * 374761393 + j * 668265263 + k * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = x - i, b = y - j, c = z - k;
  const l = (p, q, t) => p + (q - p) * t * t * (3 - 2 * t);
  return l(l(l(hash(i, j, k), hash(i + 1, j, k), a), l(hash(i, j + 1, k), hash(i + 1, j + 1, k), a), b), l(l(hash(i, j, k + 1), hash(i + 1, j, k + 1), a), l(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), a), b), c);
}
const dentable = (u) => [u.parts.paint, u.parts.body, u.parts.glass, ...u.parts.lights, u.parts.deco];
/* p نقطة الصدمة و dir اتجاه الدفع (بإحداثيات السيارة)، k شدة من 0 إلى 1 */
export function dentCar(car, p, dir, k) {
  const u = car.userData;
  if (!u.shared) { u.shared = dentable(u).map((m) => m.geometry); for (const m of dentable(u)) { m.geometry = m.geometry.clone(); m.geometry.userData.orig = m.geometry.attributes.position.array.slice(); } }
  /* المجسمات الدقيقة لا تُشوَّه هندستها: ألواحها منفصلة فتتمزق. الضرر يبقى بالنسبة والدخان */
  if (u.model) { u.dmg = Math.min(1.5, u.dmg + 0.02 + k * 0.14); return; }
  const R = 0.55 + k * 0.6, depth = 0.07 + k * 0.27;
  for (const m of dentable(u)) {
    const g = m.geometry, pos = g.attributes.position, o = g.userData.orig, col = g.attributes.color, glassy = m === u.parts.glass, lamp = u.parts.lights.includes(m); let hit = false;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); const d = Math.hypot(x - p.x, (y - p.y) * 0.6, z - p.z); if (d > R) continue;
      const f = (1 - d / R) ** 1.7, ox = o[i * 3], oy = o[i * 3 + 1], oz = o[i * 3 + 2], n1 = noise(ox * 6.5, oy * 6.5, oz * 6.5), n2 = noise(oz * 9 + 7, ox * 9, oy * 9);
      x += dir.x * depth * f * (0.25 + 1.5 * n1) + (n2 - 0.5) * 0.07 * f; y += (n2 - 0.62) * 0.2 * f * k; z += dir.z * depth * f * (0.25 + 1.5 * n1) + (n1 - 0.5) * 0.07 * f;
      const ex = x - ox, ey = y - oy, ez = z - oz, e = Math.hypot(ex, ey, ez); if (e > 0.4) { const q = 0.4 / e; x = ox + ex * q; y = oy + ey * q; z = oz + ez * q; }
      pos.setXYZ(i, x, y, z); hit = true;
      if (glassy && k > 0.3 && d < R * 0.8 && n2 > 0.42) col.setXYZ(i, 0.45, 0.55, 0.62);
      if (lamp && k > 0.25 && d < R * 0.75) col.setXYZ(i, 0.015, 0.015, 0.015);
    }
    if (hit) { pos.needsUpdate = true; if (col) col.needsUpdate = true; g.computeVertexNormals(); const nn = g.attributes.normal.array; for (let j = 0; j < nn.length; j += 3) if (!nn[j] && !nn[j + 1] && !nn[j + 2]) nn[j + 1] = 1; g.computeBoundingSphere(); }
  }
  if (k > 0.55) for (const w of u.wheels) if (Math.hypot(w.steer.position.x - p.x, w.steer.position.z - p.z) < 1.2) w.steer.rotation.z = w.side * 0.13;
  u.dmg = Math.min(1.5, u.dmg + 0.02 + k * 0.14);
}
export function repairCar(car) {
  const u = car.userData; if (u.shared) { dentable(u).forEach((m, i) => { m.geometry.dispose(); m.geometry = u.shared[i]; }); u.shared = null; }
  for (const w of u.wheels) w.steer.rotation.z = 0; u.dmg = 0;
}
