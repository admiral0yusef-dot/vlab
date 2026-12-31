/* مدينة عمّان الحقيقية: الشوارع والمباني والتضاريس من بيانات مفتوحة، تُبنى حول اللاعب قطعةً قطعة */
import { surf } from './surface.js';
import { makeIdentity, facadeTint, modernGlass } from './identity.js';
import { makeShowcase } from './showcase.js';
import { THREE, clamp, lerp, rng, canvasTex, labelSprite, std, box, cyl, ball, L } from './core.js';
import { PLACES } from './data.js';
import { META, DATA } from './amman.js';
import { asphaltTex, pavingTex, groundTex, facadeTex, normalFrom } from './gfx.js';
import { mergeStatic } from './loft.js';
import { buildLandmarks, FLATS } from './landmarks.js';
import { inMall } from './mallshapes.js';
import { inPlaza } from './plazas.js';
import { geo } from './data.js';
import { pickBuilding, hisasSign, HISAS_AT } from './hisas.js';
import { buildRose, ROSE_AT } from './rose.js';
import { buildScience, SCI } from './scilabs.js';
import { parkedGeometry, parkedMat, parkedPlates, plateMat } from './cars.js';
import { broadTree, pineTree, cypressTree, treeMats } from './trees.js';
import { postSign, directionBoard, island } from './streets.js';
import { createMedians } from './medians.js';
import { GAS, gasPad, buildGas } from './gas.js';
import { SHOWROOMS, showPad, buildShowrooms } from './showroom.js';
import { PLACE_POIS, FOREST, inForest, townHouses, TOWNS, MADABA, buildPlaces } from './places.js';
import { buildAirports } from './airport.js';
import { EXTRA } from './extra.js';
import { AB, abShape, abLevel, abWalk } from './abdoun.js';

/* ---------- فك البيانات ---------- */
const { x0: X0, z0: Z0, step: STEP, nx: NX, nz: NZ, q: QS, sec: SEC, names: NAMES } = META;
const raw = DATA;
const u16 = (i) => new Uint16Array(raw, SEC[i][0], SEC[i][1] / 2), u8 = (i) => new Uint8Array(raw, SEC[i][0], SEC[i][1]), u32 = (i) => new Uint32Array(raw, SEC[i][0], SEC[i][1] / 4);
const pos = META.wide ? u32 : u16; /* مواضع النقاط والمباني */
export const BOUNDS = { x0: X0, z0: Z0, x1: X0 + (NX - 1) * STEP, z1: Z0 + (NZ - 1) * STEP };
const HOFF = META.hoff || 0, HG = Float32Array.from(u16(0), (v) => v / 50 - HOFF), GREEN = u8(1);
for (const f of [...Object.values(PLACES).map((p) => ({ x: p.x, z: p.z, r: 20 })), ...FLATS]) {
  const i0 = (f.x - X0) / STEP, j0 = (f.z - Z0) / STEP, R = Math.ceil((f.r + 34) / STEP), h0 = HG[Math.round(j0) * NX + Math.round(i0)];
  for (let j = Math.max(0, Math.floor(j0 - R)); j <= Math.min(NZ - 1, j0 + R); j++) for (let i = Math.max(0, Math.floor(i0 - R)); i <= Math.min(NX - 1, i0 + R); i++) { const d = Math.hypot(i - i0, j - j0) * STEP; if (d < f.r + 34) HG[j * NX + i] = lerp(h0, HG[j * NX + i], clamp((d - f.r - 6) / 28, 0, 1)); }
}
export function terrainH(x, z) {
  const fx = clamp((x - X0) / STEP, 0, NX - 1.001), fz = clamp((z - Z0) / STEP, 0, NZ - 1.001), i = fx | 0, j = fz | 0, a = fx - i, b = fz - j, k = j * NX + i;
  const h00 = HG[k], h10 = HG[k + 1], h01 = HG[k + NX], h11 = HG[k + NX + 1];
  return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
}
const greenAt = (x, z) => inForest(x, z) ? 2 : GREEN[clamp(Math.round((z - Z0) / STEP), 0, NZ - 1) * NX + clamp(Math.round((x - X0) / STEP), 0, NX - 1)];

/* ---------- شبكة الشوارع ---------- */
/* c: 0 سريع، 1 رئيسي، 2 ثانوي، 3 فرعي، 4 وصلة، 5 سكني، 6 مشاة، 7 أدراج */
const W1 = [10, 9.5, 9, 8, 6.4, 6.4, 5, 2.6], W2 = [13, 12, 11, 9, 6.4, 6.4, 5, 2.6];
export const NODES = [], EDGES = [], PATHS = [];
export const POIS = META.pois.map(([ar, en, x, z, k]) => ({ ar, en, x, z, k }));
/* علم الأردن في حديقة الراية */
for (const s of GAS) POIS.push({ ar: 'محطة وقود ' + s.ar, en: s.en + ' Fuel', x: Math.round(s.x + s.vx * 6), z: Math.round(s.z + s.vz * 6), k: 'fuel' });
for (const s of SHOWROOMS) POIS.push({ ar: 'معرض سيارات ' + s.ar, en: s.en + ' Car Showroom', x: Math.round(s.x + s.vx * 6), z: Math.round(s.z + s.vz * 6), k: 'cars' });
POIS.push(...PLACE_POIS);
for (const p of POIS) if (p.ar === 'مادبا') Object.assign(p, MADABA); /* وسط البلد الفعلي */
POIS.push({ ar: 'علم الأردن', en: 'Jordan Flag', x: Math.round((35.93573 - 35.91) * 47244), z: Math.round(-(31.97107 - 31.98) * 55450), k: 'flag' });
export const POI_ICON = { museum: '🏛️', hotel: '🏨', fun: '🎡', uni: '🎓', hosp: '🏥', mall: '🛍️', old: '🏺', park: '🌳', air: '✈️', tower: '🗼', sight: '📸', gov: '🏢', secret: '🔓', flag: '🇯🇴', fuel: '⛽', cars: '🚘' };
export const poiName = (p) => L(p.ar, p.en || p.ar);
{
  const p = pos(2), off = u8(3), e = u32(4), c = u8(5), nm = u16(SEC.length - 1);
  for (let i = 0; i < off.length; i++) { const x = X0 + p[i * 2] * QS, z = Z0 + p[i * 2 + 1] * QS, o = off[i] / 4; NODES.push({ i, x, z, off: o, y: terrainH(x, z) + o, e: [] }); }
  for (let i = 0; i < c.length; i++) {
    const a = NODES[e[i * 2]], b = NODES[e[i * 2 + 1]], k = c[i] & 7, one = !!(c[i] & 8), len = Math.hypot(b.x - a.x, b.z - a.z); if (len < 0.2) continue;
    const E = { a, b, c: k, one, bridge: !!(c[i] & 16), tunnel: !!(c[i] & 32), w: (one ? W1 : W2)[k], len, name: nm[i], el: a.off > 0.3 || b.off > 0.3 };
    if (k < 6) { EDGES.push(E); a.e.push(E); b.e.push(E); } else PATHS.push(E);
  }
}
/* شوارع مادبا: تُضاف للشبكة، وتلتحم مع الشوارع الموجودة بدل ما تتكرر فوقها */
{
  const [mx, mz] = [MADABA.x, MADABA.z], old = EDGES.filter((e) => Math.abs(e.a.x - mx) < 1500 && Math.abs(e.a.z - mz) < 1500), base = NAMES.length;
  NAMES.push(...EXTRA.n);
  const hit = (x, z, r) => { let best = null; for (const e of old) { const dx = e.b.x - e.a.x, dz = e.b.z - e.a.z, t = clamp(((x - e.a.x) * dx + (z - e.a.z) * dz) / (e.len * e.len), 0, 1), d = Math.hypot(x - e.a.x - dx * t, z - e.a.z - dz * t); if (d < r && (!best || d < best.d)) best = { e, t, d }; } return best; };
  const link = (E) => { EDGES.push(E); E.a.e.push(E); E.b.e.push(E); };
  const node = (x, z) => { const n = { i: NODES.length, x, z, off: 0, y: terrainH(x, z), e: [] }; NODES.push(n); return n; };
  const snap = (x, z) => {
    const h = hit(x, z, 7); if (!h) return node(x, z);
    const { e, t } = h; if (t * e.len < 7) return e.a; if ((1 - t) * e.len < 7) return e.b;
    const n = node(e.a.x + (e.b.x - e.a.x) * t, e.a.z + (e.b.z - e.a.z) * t), b = e.b, rest = { ...e, a: n, b, len: e.len * (1 - t) };
    b.e.splice(b.e.indexOf(e), 1); e.b = n; e.len *= t; n.e.push(e); link(rest); old.push(rest); return n;
  };
  const made = new Map(), at = (i) => { let n = made.get(i); if (!n) made.set(i, (n = snap(...EXTRA.p[i]))); return n; };
  for (const [c, one, nm, ids] of EXTRA.w) for (let k = 1; k < ids.length; k++) {
    const p = EXTRA.p[ids[k - 1]], q = EXTRA.p[ids[k]], h = hit((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 8);
    if (h && Math.abs((q[0] - p[0]) * (h.e.b.x - h.e.a.x) + (q[1] - p[1]) * (h.e.b.z - h.e.a.z)) > 0.85 * Math.hypot(q[0] - p[0], q[1] - p[1]) * h.e.len) continue;
    const a = at(ids[k - 1]), b = at(ids[k]); if (a === b) continue;
    const parts = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 25));
    for (let j = 0, u = a; j < parts; j++) {
      const v = j === parts - 1 ? b : node(a.x + (b.x - a.x) * (j + 1) / parts, a.z + (b.z - a.z) * (j + 1) / parts), len = Math.hypot(v.x - u.x, v.z - u.z);
      if (len > 0.2 && !u.e.some((e) => e.a === v || e.b === v)) link({ a: u, b: v, c, one: !!one, bridge: false, tunnel: false, w: (one ? W1 : W2)[c], len, name: nm < 0 ? 0 : base + nm, el: false });
      u = v;
    }
  }
}
export const streetName = (e) => { const n = NAMES[e.name]; return n ? L(n[0] || n[1], n[1] || n[0]) : ''; };
const IC = 40, idx = new Map(), ik = (i, j) => (j + 500) * 4096 + i + 1000;
function addIdx(e) { const r = e.w / 2 + 2; for (let i = Math.floor((Math.min(e.a.x, e.b.x) - r) / IC); i <= Math.floor((Math.max(e.a.x, e.b.x) + r) / IC); i++) for (let j = Math.floor((Math.min(e.a.z, e.b.z) - r) / IC); j <= Math.floor((Math.max(e.a.z, e.b.z) + r) / IC); j++) { const k = ik(i, j); let l = idx.get(k); if (!l) idx.set(k, (l = [])); l.push(e); } }
abShape(EDGES, NODES);
for (const e of EDGES) addIdx(e);
export function edgesNear(x, z, r) {
  const out = new Set(); for (let i = Math.floor((x - r) / IC); i <= Math.floor((x + r) / IC); i++) for (let j = Math.floor((z - r) / IC); j <= Math.floor((z + r) / IC); j++) { const l = idx.get(ik(i, j)); if (l) for (const e of l) out.add(e); } return out;
}
let sT = 0;
function segD(x, z, e) { const ax = e.a.x, az = e.a.z, dx = e.b.x - ax, dz = e.b.z - az; sT = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - ax - dx * sT, z - az - dz * sT); }
/* المسافة إلى حافة أقرب شارع (حتى 40) */
export function roadDist(x, z) { let m = 40; const i = Math.floor(x / IC), j = Math.floor(z / IC); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = idx.get(ik(i + a, j + b)); if (l) for (const e of l) { const d = segD(x, z, e) - halfW(e, sT); if (d < m) m = d; } } return m; }
/* خلوص الجسور: أي جسر يمر فوق شارع بأقل من ارتفاع السيارة يُرفع هو ومنحدراته */
{ const CLEAR = 4.4, SLOPE = 0.11, raised = new Float32Array(NODES.length);
  const yAt = (e, t) => { const h = terrainH(lerp(e.a.x, e.b.x, t), lerp(e.a.z, e.b.z, t)); return e.a.off > 0.3 || e.b.off > 0.3 ? Math.max(h, lerp(e.a.y, e.b.y, t)) : h; };
  const cross = (e, f) => { const rx = e.b.x - e.a.x, rz = e.b.z - e.a.z, sx = f.b.x - f.a.x, sz = f.b.z - f.a.z, den = rx * sz - rz * sx; if (Math.abs(den) < 1e-6) return null; const qx = f.a.x - e.a.x, qz = f.a.z - e.a.z, t = (qx * sz - qz * sx) / den, u = (qx * rz - qz * rx) / den; return t > 0.001 && t < 0.999 && u > 0.001 && u < 0.999 ? [t, u] : null; };
  const bridges = EDGES.filter((e) => e.bridge);
  for (let pass = 0; pass < 4; pass++) {
    const want = new Map(), q = [];
    const ask = (n, d) => { d = Math.min(d, 7 - raised[n.i]); if (d > 0.05 && d > (want.get(n) || 0)) { want.set(n, d); q.push(n); } };
    for (const e of bridges) for (const f of edgesNear((e.a.x + e.b.x) / 2, (e.a.z + e.b.z) / 2, e.len / 2 + 2)) {
      if (f === e || f.a === e.a || f.a === e.b || f.b === e.a || f.b === e.b) continue;
      const h = cross(e, f); if (!h) continue; const diff = yAt(e, h[0]) - yAt(f, h[1]);
      if (diff >= CLEAR || diff < (f.bridge ? 0.6 : -1.5) || CLEAR - diff > 6) continue;
      ask(e.a, CLEAR - diff); ask(e.b, CLEAR - diff);
    }
    if (!want.size) break;
    while (q.length) { const n = q.pop(), d = want.get(n); for (const e of n.e) ask(e.a === n ? e.b : e.a, d - SLOPE * e.len); }
    for (const [n, d] of want) { n.y = Math.max(n.y, terrainH(n.x, n.z)) + d; n.off = n.y - terrainH(n.x, n.z); raised[n.i] += d; }
    for (const e of EDGES) e.el = e.a.off > 0.3 || e.b.off > 0.3;
  }
}
/* كل جسور عمّان تبقى مرفوعة كما هي في الواقع */
/* لا قطعة مرتفعة بميل حاد (كأنها درج): تُرفع العقدة الأدنى حتى ينزل المسار بميل 20٪ على أكثر */
{ const lift = (n) => n.off > 0.3 ? n.y - terrainH(n.x, n.z) : 0, H = new Map();
  let q = []; for (const e of EDGES) for (const n of [e.a, e.b]) if (!H.has(n)) { H.set(n, lift(n)); if (n.off > 0.3) q.push(n); }
  for (let it = 0; q.length && it < 40; it++) { const nx = []; for (const n of q) for (const e of n.e) { if (e.tunnel) continue; const m = e.a === n ? e.b : e.a, need = H.get(n) - 0.2 * e.len; if (need > 0.3 && need > (H.get(m) || 0) + 0.01) { H.set(m, need); m.off = need; m.y = terrainH(m.x, m.z) + need; nx.push(m); } } q = nx; }
}
abLevel(terrainH);
for (const e of EDGES) { e.el = e.a.off > 0.3 || e.b.off > 0.3; if (!e.el) e.bridge = false; }
/* تداخل المسارات المتوازية: عروض شوارع اللعبة أوسع من الواقع فيتراكب مساران على ارتفاعين مختلفين ويقطع أحدهما الآخر.
   يضيق عرضهما (لا يقل عن 5 م) حتى لا يتراكبا. */
/* خلايا فيها شوارع مرتفعة: التراكب لا يهم إلا قربها، فنتجاوز باقي المدينة بلا فحص (يوفر ثواني عند التحميل) */
function elCells() { const S = new Set(); for (const f of EDGES) if (f.el) for (let i = Math.floor((Math.min(f.a.x, f.b.x) - 60) / IC); i <= Math.floor((Math.max(f.a.x, f.b.x) + 60) / IC); i++) for (let j = Math.floor((Math.min(f.a.z, f.b.z) - 60) / IC); j <= Math.floor((Math.max(f.a.z, f.b.z) + 60) / IC); j++) S.add(ik(i, j)); return S; }
function nearEl(S, e) { if (e.el) return true; for (let i = Math.floor(Math.min(e.a.x, e.b.x) / IC); i <= Math.floor(Math.max(e.a.x, e.b.x) / IC); i++) for (let j = Math.floor(Math.min(e.a.z, e.b.z) / IC); j <= Math.floor(Math.max(e.a.z, e.b.z) / IC); j++) if (S.has(ik(i, j))) return true; return false; }
{ const overlaps = (cb) => { const cells = elCells(); for (const e of EDGES) { if (e.tunnel || e.len < 1 || !nearEl(cells, e)) continue; const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len;
      for (let s = 0.5; s < e.len; s += 3) { const x = e.a.x + dx * s, z = e.a.z + dz * s;
        for (const f of edgesNear(x, z, 14)) { if (f === e || f.tunnel || f.len < 1 || !(e.el || f.el)) continue; const fx = (f.b.x - f.a.x) / f.len, fz = (f.b.z - f.a.z) / f.len; if (Math.abs(dx * fx + dz * fz) < 0.85) continue;
          const t = (x - f.a.x) * fx + (z - f.a.z) * fz; if (t < 0 || t > f.len) continue; const d = Math.hypot(x - f.a.x - fx * t, z - f.a.z - fz * t); if (d > (e.w + f.w) / 2 - 0.3) continue;
          const dy = edgeY(e, s / e.len) - edgeY(f, t / f.len); if (dy > 0.35 && dy < 3.6) cb(e, f, d, dy, t / f.len); } } } };
  overlaps((e, f, d) => { if (d > 4.8) { const m = Math.max(5, d - 0.2); e.w = Math.min(e.w, m); f.w = Math.min(f.w, m); } });
}
/* دواوير حقيقية: أي شارع يمرّ من نص جزيرة دوار يُقصّ عند محيطها، ويُبنى حولها مسار دائري بعكس عقارب الساعة */
{ const gone = new Set(), added = [];
  const order = new Map(); let seq = 0; for (const e of EDGES) order.set(e, seq++);
  const around = (cx, cz, q) => [...edgesNear(cx, cz, q)].filter((e) => !gone.has(e)).sort((a, b) => order.get(a) - order.get(b));
  const node = (x, z) => { const n = { i: NODES.length, x, z, off: 0, y: terrainH(x, z), e: [], ring: true }; NODES.push(n); return n; };
  const drop = (e) => { gone.add(e); for (const n of [e.a, e.b]) { const i = n.e.indexOf(e); if (i >= 0) n.e.splice(i, 1); } };
  const link = (a, b, proto) => { const len = Math.hypot(b.x - a.x, b.z - a.z); if (len < 0.2) return; const E = { ...proto, a, b, len, el: false, bridge: false, tunnel: false }; a.e.push(E); b.e.push(E); added.push(E); order.set(E, seq++); addIdx(E); };
  for (const [cx, cz, r] of META.rounds) {
    const seg = (e) => { const dx = e.b.x - e.a.x, dz = e.b.z - e.a.z, t = clamp(((cx - e.a.x) * dx + (cz - e.a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(cx - e.a.x - dx * t, cz - e.a.z - dz * t); };
    /* نفق يمر خطه تحت جزيرة دوار: الأرض في اللعبة صماء، فكان يظهر شارعاً فوق الجزيرة. ينتهي الآن عند حلقة الدوار. */
    for (const e of around(cx, cz, r + 16).filter((f) => f.tunnel && f.el && !gone.has(f) && seg(f) < r + f.w / 2 - 0.8)) {
      const da = Math.hypot(e.a.x - cx, e.a.z - cz), db = Math.hypot(e.b.x - cx, e.b.z - cz), far = da > db ? e.a : e.b; if (Math.max(da, db) < r + 14) { drop(e); continue; }
      const u = (r + 6) / Math.max(da, db), tx = cx + (far.x - cx) * u, tz = cz + (far.z - cz) * u;
      let port = null, bd = 14; for (const f of around(cx, cz, r + 16)) for (const n of [f.a, f.b]) { const dc = Math.hypot(n.x - cx, n.z - cz), d = Math.hypot(n.x - tx, n.z - tz); if (dc > r + 1 && dc < r + 9 && d < bd) { bd = d; port = n; } }
      if (port) { drop(e); link(port, far, e); }
    }
    const all = around(cx, cz, r + 16).filter((e) => !e.el && Math.abs((e.a.x + e.b.x) / 2 - cx) < r + e.len / 2 + 14 && Math.abs((e.a.z + e.b.z) / 2 - cz) < r + e.len / 2 + 14);
    if (!all.some((e) => seg(e) < r + e.w / 2 - 0.8)) continue;
    const R0 = r + 4.6, inside = (n) => Math.hypot(n.x - cx, n.z - cz) < R0 - 0.05, ports = [];
    let cls = 3, name = 0;
    for (const e of all) {
      if (seg(e) >= R0 - 0.05) continue;
      const ia = inside(e.a), ib = inside(e.b); if (e.c < cls) cls = e.c; if (e.name && !name) name = e.name;
      const dx = e.b.x - e.a.x, dz = e.b.z - e.a.z, fx = e.a.x - cx, fz = e.a.z - cz, A = dx * dx + dz * dz, B = 2 * (fx * dx + fz * dz), C = fx * fx + fz * fz - R0 * R0, D = B * B - 4 * A * C;
      drop(e); if (D <= 0) continue;
      const t0 = (-B - Math.sqrt(D)) / (2 * A), t1 = (-B + Math.sqrt(D)) / (2 * A);
      if (!ia && t0 > 0 && t0 < 1) { const n = node(e.a.x + dx * t0, e.a.z + dz * t0); link(e.a, n, e); ports.push(n); }
      if (!ib && t1 > 0 && t1 < 1) { const n = node(e.a.x + dx * t1, e.a.z + dz * t1); link(n, e.b, e); ports.push(n); }
    }
    if (ports.length < 2) continue;
    const ang = (n) => Math.atan2(-(n.z - cz), n.x - cx), step = Math.PI / 9, pts = ports.map((n) => [ang(n), n]);
    for (let a = -Math.PI; a < Math.PI - 0.01; a += step) if (!pts.some(([b]) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < step * 0.6)) pts.push([a, node(cx + Math.cos(a) * R0, cz - Math.sin(a) * R0)]);
    pts.sort((p, q) => p[0] - q[0]);
    pts.forEach(([, n], i) => { n.ring = true; link(n, pts[(i + 1) % pts.length][1], { c: cls, one: true, w: 9.5, name }); });
  }
  /* حلقة الدوار على الأرض تبقى مستوية: نزلات الجسور المجاورة كانت ترفعها فيغطي الأسفلت طرف الجزيرة */
  for (const [cx, cz, r] of META.rounds) for (const e of around(cx, cz, r + 10).concat(added)) for (const n of [e.a, e.b]) { const d = Math.hypot(n.x - cx, n.z - cz); if (d < r + 7 && n.off > 0 && n.off < 2.5) { n.off = 0; n.y = terrainH(n.x, n.z); for (const f of n.e) f.el = f.a.off > 0.3 || f.b.off > 0.3; } }
  if (gone.size) {
    const keep = EDGES.concat(added).filter((e) => !gone.has(e)); EDGES.length = 0; for (const e of keep) EDGES.push(e);
    idx.clear(); for (const e of EDGES) addIdx(e);
  }
}
export function edgeY(e, t) { const h = terrainH(lerp(e.a.x, e.b.x, t), lerp(e.a.z, e.b.z, t)); return e.el ? Math.max(h, lerp(e.a.y, e.b.y, t)) : h; }
/* توحيد سطح الأسفلت: حين يتراكب مساران (منزل جسر أو التحام) بفارق ارتفاع صغير يُرفع الأسفل تدريجياً إلى الأعلى
   فيصيران سطحاً واحداً بدل جسر يخترق جسراً. الجسور العالية (3 م فأكثر) لا تتأثر */
const sfc = new Map(), SF_C = 16, SF_R = 24;
function elNear(x, z) {
  const i = Math.floor(x / SF_C), j = Math.floor(z / SF_C), k = i * 100000 + j;
  let l = sfc.get(k);
  if (!l) { l = [...edgesNear((i + 0.5) * SF_C, (j + 0.5) * SF_C, SF_R + SF_C * 0.75)].filter((f) => f.el && !f.tunnel && f.len > 0.3); sfc.set(k, l); }
  return l;
}
export function surfY(x, z, own, self) {
  const L = elNear(x, z); if (!L.length) return own;
  let y = own;
  for (let it = 0; it < 2; it++) {
    let ny = y;
    for (const f of L) {
      if (f === self) continue;
      const fx = f.b.x - f.a.x, fz = f.b.z - f.a.z, tt = ((x - f.a.x) * fx + (z - f.a.z) * fz) / (fx * fx + fz * fz), t = clamp(tt, 0, 1);
      const d = Math.hypot(x - f.a.x - fx * t, z - f.a.z - fz * t), fw = halfW(f, t); if (d > fw + 10.5) continue;
      const q = lerp(f.a.y, f.b.y, t); if (q - y <= 0.02 || q - y >= 3) continue;
      if (self && (tt <= 0 || tt >= 1) && d < 0.01) { const nd = tt <= 0 ? f.a : f.b; if (nd === self.a || nd === self.b) continue; }
      const dy = q - y, v0 = 1 - (d - fw - 0.3) / (dy / 0.3 + 0.1); if (v0 <= 0) continue;
      const v = y + dy * Math.min(1, v0) * clamp((3 - dy) / 0.4, 0, 1);
      if (v > ny) ny = v;
    }
    ny = Math.min(ny, own + 3);
    if (ny - y < 0.005) break;
    y = ny;
  }
  return y;
}
/* توسعة الإسفلت عند التقاطعات والتحامات الجسور: أقصاها عند العقدة وتتلاشى بمعدل 15 سم لكل متر (قمع انسيابي) */
const FLARE = 0.15;
const onIsland = (n) => META.rounds.some(([x, z, r]) => Math.abs(n.x - x) < r + 9 && Math.abs(n.z - z) < r + 9 && Math.hypot(n.x - x, n.z - z) < r + 9);
export const flare = (e, s) => (e.ab || e.tunnel ? 0 : Math.max(0, (e.a.xw || 0) - FLARE * s, (e.b.xw || 0) - FLARE * (e.len - s)));
export const halfW = (e, t) => e.w / 2 + flare(e, t * e.len);
function computeFlare() {
  const q = [];
  for (const n of new Set(EDGES.flatMap((e) => [e.a, e.b]))) { n.xw = 0; if (n.e.length < 3 || n.ring || onIsland(n)) continue; let w = 0; for (const e of n.e) if (!e.ab && !e.tunnel && e.w > w) w = e.w; n.xw = Math.min(2.4, w * 0.22); if (n.xw) q.push(n); }
  while (q.length) { const n = q.pop(); for (const e of n.e) { if (e.ab || e.tunnel) continue; const m = e.a === n ? e.b : e.a, v = n.xw - FLARE * e.len; if (!m.ring && !onIsland(m) && v > (m.xw || 0) + 0.01) { m.xw = v; q.push(m); } } }
}
/* نقطة على بعد s من أول الضلع وبإزاحة جانبية q. عند وصلة ضلعين فقط يُقصّ الطرفان على منصّف الزاوية
   حتى تلتقي حافة الإسفلت والجسر والحاجز في نقطة واحدة بلا أسنان ولا فراغات عند المنعطفات */
export function edgePoint(e, s, q) {
  const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, node = s < 1e-3 ? e.a : s > e.len - 1e-3 ? e.b : null;
  /* العرض يتدرّج بين الأضلاع المتتالية (عرض الوصلة = الأضيق) بدل درجات حادة في الحافة */
  const at = (n) => { if (!n.e || n.e.length !== 2) return e.w; const f = n.e[0] === e ? n.e[1] : n.e[0]; return Math.min(e.w, f.w); };
  q *= lerp(at(e.a), at(e.b), clamp(s / e.len, 0, 1)) / e.w;
  const x = flare(e, clamp(s, 0, e.len)), hw = e.w / 2;
  if (x && q) q = Math.abs(q) <= hw ? q * (1 + x / hw) : q + Math.sign(q) * x;
  if (node && node.e && node.e.length === 2) {
    const f = node.e[0] === e ? node.e[1] : node.e[0], o = f && (f.a === node ? f.b : f.a);
    if (o && f !== e) {
      const k = node === e.a ? -1 : 1, l = Math.hypot(o.x - node.x, o.z - node.z) || 1, ox = k * (o.x - node.x) / l, oz = k * (o.z - node.z) / l, dot = dx * ox + dz * oz;
      if (dot > 0.5) { const t = q / (1 + dot); return [node.x + (-dz - oz) * t, node.z + (dx + ox) * t]; }
    }
  }
  return [e.a.x + dx * s - dz * q, e.a.z + dz * s + dx * q];
}
/* ارتفاع الأرض مع الجسور. yRef يمنع القفز إلى جسر من تحته */
export function groundY(x, z, yRef) {
  let y = terrainH(x, z); const h = y, l = idx.get(ik(Math.floor(x / IC), Math.floor(z / IC)));
  const wk = abWalk(x, z); if (wk !== null && wk > y && (yRef === undefined || wk < yRef + 1)) return wk;
  if (yRef === undefined) { if (l) for (const e of l) if (e.el && segD(x, z, e) < halfW(e, sT) + 0.8) { const q = lerp(e.a.y, e.b.y, sT); if (q > y && q - h < 2) y = q; } return surfY(x, z, y); }
  /* الطبقة تُختار بارتفاعها الموحد، حتى لا يصعد الواقف درجة بعد درجة إلى مسار أعلى */
  let top = surfY(x, z, h);
  if (l) for (const e of l) if (e.el && segD(x, z, e) < halfW(e, sT) + 0.8) { const q = lerp(e.a.y, e.b.y, sT); if (q > y && q < yRef + 1.6) { const c = surfY(x, z, q); if (c > top && c < yRef + 0.6) top = c; } }
  return top;
}
/* سطح الإسفلت كما هو مرسوم (الشريط كل 7 م تقريباً ودوائر التقاطعات): عليه تقف العجلات */
export function roadY(x, z, yRef) {
  const gy = groundY(x, z, yRef), th = terrainH(x, z); if (gy > th + 0.3) return gy + 0.27;
  let best = th + 0.2; const l = idx.get(ik(Math.floor(x / IC), Math.floor(z / IC)));
  if (l) for (const e of l) {
    if (e.el) continue;
    const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, rx = x - e.a.x, rz = z - e.a.z, s = rx * dx + rz * dz, q = rz * dx - rx * dz, hw = halfW(e, clamp(s / e.len, 0, 1)), c = 5 - e.c;
    if (s >= 0 && s <= e.len && Math.abs(q) <= hw) {
      const n = Math.max(1, Math.ceil(e.len / 7)), m = e.w > 7 ? 2 : 1, ds = e.len / n, dq = e.w / m, i = Math.min(n - 1, Math.floor(s / ds)), k = Math.min(m - 1, Math.floor((q + hw) / dq)), u = s / ds - i, v = (q + hw) / dq - k;
      const at = (si, qk) => { const S = si * ds, Q = -hw + qk * dq; return terrainH(e.a.x + dx * S - dz * Q, e.a.z + dz * S + dx * Q); };
      const y = lerp(lerp(at(i, k), at(i + 1, k), u), lerp(at(i, k + 1), at(i + 1, k + 1), u), v) + 0.24 + c * 0.022 + (e.name % 4) * 0.004;
      if (y > best) best = y;
    }
    if (Math.hypot(rx, rz) < hw || Math.hypot(x - e.b.x, z - e.b.z) < hw) { const y = th + 0.245 + c * 0.022; if (y > best) best = y; }
  }
  return best;
}
export function nearestRoad(x, z) {
  let best = null, bd = 1e9; const i = Math.floor(x / IC), j = Math.floor(z / IC);
  for (let r = 0; r < 40; r++) {
    for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const l = idx.get(ik(i + a, j + b)); if (l) for (const e of l) { if (e.el || e.tunnel) continue; const d = segD(x, z, e); if (d < bd) { bd = d; best = { x: lerp(e.a.x, e.b.x, sT), z: lerp(e.a.z, e.b.z, sT), e, d, h: Math.atan2(e.b.x - e.a.x, e.b.z - e.a.z) }; } } }
    if (best && bd < r * IC) break;
  }
  return best;
}
/* A* مع احترام اتجاه السير، ويفضّل الشوارع الرئيسية */
const COST = [0.8, 0.85, 0.9, 1, 1, 1.35];
export function route(ax, az, bx, bz) {
  const A = nearestRoad(ax, az), B = nearestRoad(bx, bz); if (!A || !B) return null;
  if (A.e === B.e) return [[ax, az], [A.x, A.z], [B.x, B.z], [bx, bz]];
  const D = new Map(), P = new Map(), seen = new Set(), hp = [], H = (n) => Math.hypot(n.x - B.x, n.z - B.z) * 0.8;
  const push = (f, n) => { let i = hp.length; hp.push([f, n]); while (i) { const p = (i - 1) >> 1; if (hp[p][0] <= hp[i][0]) break; [hp[p], hp[i]] = [hp[i], hp[p]]; i = p; } };
  const pop = () => { const t = hp[0], l = hp.pop(); if (hp.length) { hp[0] = l; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= hp.length) break; if (c + 1 < hp.length && hp[c + 1][0] < hp[c][0]) c++; if (hp[i][0] <= hp[c][0]) break; [hp[c], hp[i]] = [hp[i], hp[c]]; i = c; } } return t[1]; };
  const rel = (n, d, p) => { if (!D.has(n) || d < D.get(n)) { D.set(n, d); P.set(n, p); push(d + H(n), n); } };
  rel(A.e.b, Math.hypot(A.e.b.x - A.x, A.e.b.z - A.z), null); rel(A.e.a, Math.hypot(A.e.a.x - A.x, A.e.a.z - A.z) * (A.e.one ? 6 : 1), null);
  let end = null; const T = new Set([B.e.a, B.e.b]);
  while (hp.length) { const n = pop(); if (seen.has(n)) continue; seen.add(n); if (T.has(n)) { end = n; break; } const d = D.get(n); for (const e of n.e) { const m = e.a === n ? e.b : e.a; if (!seen.has(m)) rel(m, d + e.len * COST[e.c] * (e.one && e.b === n ? 6 : 1), n); } }
  if (!end) return null; const path = [[B.x, B.z], [bx, bz]]; for (let n = end; n; n = P.get(n)) path.unshift([n.x, n.z]); path.unshift([ax, az], [A.x, A.z]); return path;
}
/* أقرب نقطة رصيف خالية لمكان معيّن */
export function sidewalk(x, z) { const r = nearestRoad(x, z), dx = Math.sin(r.h), dz = Math.cos(r.h), s = ((x - r.x) * dz - (z - r.z) * dx) >= 0 ? 1 : -1, o = r.e.w / 2 + 1.1; return { x: r.x + dz * o * s, z: r.z - dx * o * s }; }

/* ---------- التصادم ---------- */
const CELL = 30, grid = new Map();
export function addSolid(x, z, hw, hd, ang, y1) {
  const s = { x, z, hw, hd, c: Math.cos(ang || 0), s: Math.sin(ang || 0), y1 }, r = Math.hypot(hw, hd) + 2.2;
  for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) { const k = ik(i, j); let l = grid.get(k); if (!l) grid.set(k, (l = [])); l.push(s); }
  return s;
}
export function solidsNear(x, z) { return grid.get(ik(Math.floor(x / CELL), Math.floor(z / CELL))) || []; }
function gridAdd(s, r) { for (let i = Math.floor((s.x - r) / CELL); i <= Math.floor((s.x + r) / CELL); i++) for (let j = Math.floor((s.z - r) / CELL); j <= Math.floor((s.z + r) / CELL); j++) { const k = ik(i, j); let l = grid.get(k); if (!l) grid.set(k, (l = [])); l.push(s); } }
export function collide(pos, rad) {
  let hit = false, road, high; const a = grid.get(ik(Math.floor(pos.x / CELL), Math.floor(pos.z / CELL))); if (!a) return false;
  for (const o of a) {
    if (o.top !== undefined && pos.y !== undefined && pos.y > o.top) continue;
    if (o.top === undefined && pos.y !== undefined) { if (high === undefined) high = pos.y - terrainH(pos.x, pos.z) > 3.2; if (high) continue; } /* فوق الجسر: لا حيطان من تحته */
    if (road === undefined) road = roadDist(pos.x, pos.z); if (road < -0.5) continue; /* داخل الإسفلت لا يوجد حائط مخفي */
    if (o.r) { const dx = pos.x - o.x, dz = pos.z - o.z, d = Math.hypot(dx, dz), m = o.r + rad; if (d < m && d > 1e-3) { pos.x = o.x + dx / d * m; pos.z = o.z + dz / d * m; hit = true; } continue; }
    const dx = pos.x - o.x, dz = pos.z - o.z, lx = dx * o.c - dz * o.s, lz = dx * o.s + dz * o.c, px = o.hw + rad - Math.abs(lx), pz = o.hd + rad - Math.abs(lz);
    if (px > 0 && pz > 0) { let nx = lx, nz = lz; if (px < pz) nx = Math.sign(lx || 1) * (o.hw + rad); else nz = Math.sign(lz || 1) * (o.hd + rad); pos.x = o.x + nx * o.c + nz * o.s; pos.z = o.z - nx * o.s + nz * o.c; hit = true; }
  }
  return hit;
}
export function solidsAt(x, z, rad) { const a = grid.get(ik(Math.floor(x / CELL), Math.floor(z / CELL))) || []; return a.filter((o) => { if (o.r) return Math.hypot(x - o.x, z - o.z) < o.r + rad; const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + rad && Math.abs(dx * o.s + dz * o.c) < o.hd + rad; }); }
const free = (x, z, r) => !onAir(x, z, r) && !collide({ x, z }, r);
/* موضع عمود الإشارة: على الرصيف حتماً. يمين القادم أولاً ثم يساره، ولا يقبل أي نقطة فوق إسفلت (ولا الشارع المجاور أو المتقاطع) */
function curbSpot(n, dx, dz, w) {
  for (const side of [1, -1]) for (const extra of [0.8, 1.6, 2.6, 3.8]) for (const along of [8, 10, 12.5]) {
    const off = w / 2 + extra, x = n.x + dx * along - dz * off * side, z = n.z + dz * along + dx * off * side;
    if (roadDist(x, z) > 0.45 && free(x, z, 0.3)) return [x, z, off * side];
  }
  return null;
}

/* ---------- الدواوير ---------- */
export const ROUNDS = META.rounds.map(([x, z, r]) => ({ x, z, r }));
/* دائرة صلبة (جزيرة دوار) */
export function addRound(x, z, r, top) { gridAdd({ x, z, r, top }, r + 2.2); }
for (const o of ROUNDS) gridAdd({ x: o.x, z: o.z, r: o.r, top: terrainH(o.x, o.z) + 2.5 }, o.r + 2.2);
export function roundAt(x, z, pad) { let best = null, bd = pad; for (const o of ROUNDS) { if (Math.abs(o.x - x) > o.r + pad || Math.abs(o.z - z) > o.r + pad) continue; const d = Math.hypot(x - o.x, z - o.z) - o.r; if (d < bd) { bd = d; best = o; } } return best; }

/* ---------- الجسور: ما الذي يحمل العجلات؟ ---------- */
export function deckUnder(x, z, y, margin, except) {
  const l = idx.get(ik(Math.floor(x / IC), Math.floor(z / IC))); if (!l) return null;
  for (const e of l) if (e !== except && e.el && segD(x, z, e) < halfW(e, sT) + margin) { const q = lerp(e.a.y, e.b.y, sT); if (Math.abs(q - y) < 1.8) return e; }
  return null;
}
/* هل فوق هذه المنطقة جسر؟ (حتى لا تخترقه الأعلام والنخيل) */
export const underDeck = (x, z, r) => [...edgesNear(x, z, r + 14)].some((e) => e.el && segD(x, z, e) < halfW(e, sT) + r);
/* أقرب جسر على ارتفاع y: نقطته على المحور ونصف عرضه */
export function deckNear(x, z, y) {
  const i = Math.floor(x / IC), j = Math.floor(z / IC); let best = null, bd = 1e9;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = idx.get(ik(i + a, j + b)); if (l) for (const e of l) if (e.el) { const d = segD(x, z, e) - halfW(e, sT); if (d < bd && Math.abs(lerp(e.a.y, e.b.y, sT) - y) < 1.8) { bd = d; best = { e, x: lerp(e.a.x, e.b.x, sT), z: lerp(e.a.z, e.b.z, sT), hw: e.w / 2 }; } } }
  return best;
}

/* ---------- عوائق قريبة: أشجار وأعمدة وسيارات مركونة ---------- */
const OC = 10, ocell = new Map(), okey = (i, j) => (i + 4000) * 10000 + j + 4000;
function addObst(t, o) { o.alive = true; o.t = t; const k = okey(Math.floor(o.x / OC), Math.floor(o.z / OC)); let l = ocell.get(k); if (!l) ocell.set(k, (l = [])); l.push(o); (t.obs || (t.obs = [])).push([k, o]); }
function dropObst(t) { for (const [k, o] of t.obs || []) { o.alive = false; const l = ocell.get(k); if (l) { const i = l.indexOf(o); if (i >= 0) l.splice(i, 1); } } t.obs = null; }
export function obstacles(x, z) { const out = [], i = Math.floor(x / OC), j = Math.floor(z / OC); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = ocell.get(okey(i + a, j + b)); if (l) for (const o of l) if (o.alive) out.push(o); } return out; }
const _m = new THREE.Matrix4(), _r = new THREE.Matrix4(), _ax = new THREE.Vector3();
/* إخفاء سيارة مركونة بعد أن تتحول إلى سيارة حقيقية */
export function takeParked(o) { o.alive = false; _m.makeScale(0, 0, 0); o.mesh.setMatrixAt(o.i, _m); o.mesh.instanceMatrix.needsUpdate = true; if (o.plate) { o.plate.setMatrixAt(o.i, _m); o.plate.instanceMatrix.needsUpdate = true; } }
/* اهتزاز الشجرة أو العمود عند الصدمة: (dx, dz) اتجاه الدفع */
const shakes = [];
export function shake(o, k, dx, dz) {
  if (!o.meshes || o.shaking) return; o.shaking = true;
  shakes.push({ o, t: 0, k: Math.min(1, k / 8) * (o.kind === 'tree' ? 0.09 : 0.035), dx, dz, base: o.meshes.map((m) => { const x = new THREE.Matrix4(); m.getMatrixAt(o.i, x); return x; }) });
}
/* تكسير: يُقتطع العمود أو الشجرة من رسم القطعة ثم يقع باتجاه الصدمة */
const falls = [], _p = new THREE.Vector3();
function cutTris(mesh, inside) {
  if (mesh.geometry.index) { const g = mesh.geometry.toNonIndexed(); mesh.geometry = g; }
  const g = mesh.geometry, P = g.attributes.position; mesh.updateMatrix();
  const hit = [];
  for (let i = 0; i + 2 < P.count; i += 3) { let ok = true; for (let k = 0; k < 3 && ok; k++) { _p.fromBufferAttribute(P, i + k).applyMatrix4(mesh.matrix); ok = inside(_p); } if (ok) hit.push(i); }
  if (!hit.length) return null;
  const out = new THREE.BufferGeometry();
  for (const name of Object.keys(g.attributes)) { const A = g.attributes[name], n = A.itemSize, a = new A.array.constructor(hit.length * 3 * n); hit.forEach((i, j) => a.set(A.array.subarray(i * n, (i + 3) * n), j * 3 * n)); out.setAttribute(name, new THREE.BufferAttribute(a, n, A.normalized)); }
  for (const i of hit) for (let k = 1; k < 3; k++) P.setXYZ(i + k, P.getX(i), P.getY(i), P.getZ(i)); /* المثلث يصير نقطة فيختفي */
  P.needsUpdate = true; out.applyMatrix4(mesh.matrix);
  return out;
}
export function smash(o, dx, dz) {
  const t = o.t, root = t && t.det; if (!root || !o.alive) return false;
  const y0 = o.y - 0.4, C = o.cut || o;
  const inside = (p) => { if (p.y < y0 || p.y > o.y + 9) return false; let ex = p.x - C.x, ez = p.z - C.z; if (o.arm) { const ax = o.arm[0], az = o.arm[1], k = clamp((ex * ax + ez * az) / (ax * ax + az * az || 1), 0, 1); ex -= ax * k; ez -= az * k; } return ex * ex + ez * ez < (C.R || 0.95) ** 2; };
  const parts = [], meshes = [];
  root.traverse((m) => { if (m.isInstancedMesh || m.isMesh || m.isSprite) meshes.push(m); });
  for (const m of meshes) {
    if (m.userData.fallen) continue;
    if (m.isInstancedMesh) {
      for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, _m); const e = _m.elements; if (Math.abs(e[12] - o.x) > 0.35 || Math.abs(e[14] - o.z) > 0.35 || !e[0] && !e[1] && !e[2]) continue;
        const c = new THREE.Mesh(m.geometry, m.material); c.userData.shared = 1; _m.decompose(c.position, c.quaternion, c.scale); parts.push(c);
        _r.makeScale(0, 0, 0); m.setMatrixAt(i, _r); m.instanceMatrix.needsUpdate = true; }
    } else if (!m.parent || !m.parent.userData.poles) { if (m.position.y !== 0 && inside(m.position)) parts.push(m); } /* عدسات الإشارة واللوحات قطعة كاملة، والشارع والمباني لا تُلمس */
    else { const g = cutTris(m, inside); if (g) { const c = new THREE.Mesh(g, m.material); c.castShadow = m.castShadow; parts.push(c); } }
  }
  if (!parts.length) return false;
  o.alive = false;
  const pivot = new THREE.Group(); pivot.position.set(o.x, o.y, o.z);
  for (const c of parts) { if (c.parent) c.parent.remove(c); c.position.x -= o.x; c.position.y -= o.y; c.position.z -= o.z; c.userData.fallen = 1; pivot.add(c); }
  root.add(pivot);
  const d = Math.hypot(dx, dz) || 1;
  falls.push({ pivot, ax: new THREE.Vector3(dz / d, 0, -dx / d), a: 0, w: 1.2, t: 0, end: o.kind === 'tree' ? 1.42 : 1.5 });
  if (root.userData.lamps) root.userData.lamps = root.userData.lamps.filter((l) => Math.hypot(l[0] - o.x, l[2] - o.z) > 2.6);
  return true;
}
function animateFalls(dt) {
  for (let n = falls.length - 1; n >= 0; n--) {
    const q = falls[n]; q.t += dt;
    if (q.a < q.end) { q.w += 5.5 * dt; q.a = Math.min(q.end, q.a + q.w * dt); q.pivot.quaternion.setFromAxisAngle(q.ax, q.a); }
    if (q.t > 20 || !q.pivot.parent) { if (q.pivot.parent) q.pivot.parent.remove(q.pivot); falls.splice(n, 1); }
  }
}
export function animateShakes(dt) {
  animateFalls(dt);
  for (let n = shakes.length - 1; n >= 0; n--) {
    const q = shakes[n], o = q.o; q.t += dt; const done = q.t > 1.7 || !o.alive, a = done ? 0 : q.k * Math.exp(-2.4 * q.t) * Math.sin(17 * q.t);
    _ax.set(q.dz, 0, -q.dx).normalize(); _r.makeRotationAxis(_ax, a);
    o.meshes.forEach((m, j) => { _m.makeTranslation(o.x, o.y, o.z).multiply(_r).multiply(new THREE.Matrix4().makeTranslation(-o.x, -o.y, -o.z)).multiply(q.base[j]); m.setMatrixAt(o.i, _m); m.instanceMatrix.needsUpdate = true; });
    if (done) { o.shaking = false; shakes.splice(n, 1); }
  }
}

/* ---------- مباني حقيقية مفهرسة بالقطع ---------- */
const T = 200, TX = Math.ceil((NX - 1) * STEP / T), TZ = Math.ceil((NZ - 1) * STEP / T), tiles = new Map();
const tileAt = (x, z) => { const i = clamp(Math.floor((x - X0) / T), 0, TX - 1), j = clamp(Math.floor((z - Z0) / T), 0, TZ - 1), k = j * TX + i; let t = tiles.get(k); if (!t) tiles.set(k, (t = { i, j, cx: X0 + (i + 0.5) * T, cz: Z0 + (j + 0.5) * T, b: [], e: [], p: [], n: [], m: [], base: null, det: null })); return t; };
const APT = META.apt, AIRS = (META.air || []).concat(APT ? APT.parks.map((p) => ['a', p, 0, 'park']).concat(APT.terminals.map((t) => ['x', t.p]), APT.hangars.map((p) => ['x', p])) : []).map(([k, pts, w, tag]) => { let ax = 1e9, az = 1e9, bx = -1e9, bz = -1e9; for (const [x, z] of pts) { ax = Math.min(ax, x); az = Math.min(az, z); bx = Math.max(bx, x); bz = Math.max(bz, z); } const m = (w || 0) / 2 + 3; return { k, pts, park: tag === 'park', w: w || 0, ax: ax - m, az: az - m, bx: bx + m, bz: bz + m }; });
export function onAir(x, z, pad = 1) {
  if (Math.abs(x - (35.82633 - 35.91) * 47244) < 25 + pad && Math.abs(z + (31.98307 - 31.98) * 55450 - 5) < 18 + pad) return true; /* ساحة متحف السيارات */
  if (showPad(x, z, pad)) return true; /* وساحات معارض السيارات */
  if (gasPad(x, z, pad)) return true; /* ساحات محطات الوقود تبقى فاضية مثل ساحات المطار */
  for (const s of AIRS) {
    if (x < s.ax || x > s.bx || z < s.az || z > s.bz) continue;
    const P = s.pts;
    if (s.k === 'a' || s.k === 'x') { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; if (c) return true; }
    else for (let i = 1; i < P.length; i++) { const dx = P[i][0] - P[i - 1][0], dz = P[i][1] - P[i - 1][1], t = clamp(((x - P[i - 1][0]) * dx + (z - P[i - 1][1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); if (Math.hypot(x - P[i - 1][0] - dx * t, z - P[i - 1][1] - dz * t) < s.w / 2 + pad) return true; }
  }
  return false;
}
for (let j = 0; j < TZ; j++) for (let i = 0; i < TX; i++) tileAt(X0 + (i + 0.5) * T, Z0 + (j + 0.5) * T);
{
  const p = pos(6), v = u8(7), r = rng(5);
  for (let i = 0; i < p.length / 2; i++) { const x = X0 + p[i * 2] * QS, z = Z0 + p[i * 2 + 1] * QS, lv = v[i * 4 + 3] & 63, w = v[i * 4] / 4, d = v[i * 4 + 1] / 4, a = v[i * 4 + 2] / 256 * Math.PI; if (onAir(x, z, Math.min(w, d) / 2)) continue; if ([[-1326, 1055, 14], [-1361, 1116, 20], [1242, 1638, 17] /* سبيل الحوريات */, [ROSE_AT.x, ROSE_AT.z, 11], ...SCI.map((q) => [q.x, q.z, 11])].some(([px, pz, pr]) => Math.hypot(x - px, z - pz) < pr + Math.max(w, d) / 2) || inMall(x, z, Math.min(w, d) * 0.55 + 2) || inPlaza(x, z, Math.min(w, d) * 0.5) || (Math.abs(x + 203) < 74 + w / 2 && Math.abs(z - 860) < 17 + d / 2)) continue; const b = { x, z, w, d, a, h: lv * 3.1 + 0.5, lv, shop: false, s: r() }; b.shop = v[i * 4 + 3] > 63 && lv > 1 && (b.s * 997) % 1 < 0.3; if (lv > 1) { const g = { ...b, w: w * 1.18, d: d * 1.18 }; if ([[-1, -1], [-1, 1], [1, -1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]].every(([p, q]) => { const C = Math.cos(a), S = Math.sin(a), u = p * g.w / 2, v = q * g.d / 2; return roadDist(x + u * C + v * S, z - u * S + v * C) > 0.7; })) { b.w = g.w; b.d = g.d; } } tileAt(x, z).b.push(b); addSolid(x, z, b.w / 2, b.d / 2, a).b = b; }
  for (const t of TOWNS) for (const b of townHouses(t, roadDist, nearestRoad, (x, z) => onAir(x, z, 1) || collide({ x, z }, 0.3), rng(t.seed))) { tileAt(b.x, b.z).b.push(b); addSolid(b.x, b.z, b.w / 2, b.d / 2, b.a).b = b; }
  const m = pos(8); for (let i = 0; i < m.length; i += 5) { const q = { x: X0 + m[i] * QS, z: Z0 + m[i + 1] * QS, w: m[i + 2] / 100, d: m[i + 3] / 100, a: m[i + 4] / 1000 }; if (gasPad(q.x, q.z, Math.min(q.w, q.d) / 2) || showPad(q.x, q.z, Math.min(q.w, q.d) / 2)) continue; tileAt(q.x, q.z).m.push(q); addSolid(q.x, q.z, q.w / 2, q.d / 2, q.a, terrainH(q.x, q.z) + 6.95); }
  for (const e of EDGES) tileAt((e.a.x + e.b.x) / 2, (e.a.z + e.b.z) / 2).e.push(e);
  for (const e of PATHS) tileAt((e.a.x + e.b.x) / 2, (e.a.z + e.b.z) / 2).p.push(e);
  for (const n of NODES) if (n.e.length) tileAt(n.x, n.z).n.push(n);
}

/* ---------- المطارات: مدارج وممرات وساحات (من بيانات الخريطة) ---------- */
{
  const put = (x, z, key, q) => { const t = tileAt(x, z); (t.air || (t.air = { a: [], m: [] }))[key].push(q); };
  const V = (x, z, up) => [x, terrainH(x, z) + up, z];
  const tri = (A, B, C, up) => {
    const l = [Math.hypot(A[0] - B[0], A[1] - B[1]), Math.hypot(B[0] - C[0], B[1] - C[1]), Math.hypot(C[0] - A[0], C[1] - A[1])], m = Math.max(...l);
    if (m > 18) { const i = l.indexOf(m), [p, q, r] = i === 0 ? [A, B, C] : i === 1 ? [B, C, A] : [C, A, B], h = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; tri(p, h, r, up); tri(h, q, r, up); return; }
    const c = V(C[0], C[1], up); put((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3, 'a', [V(A[0], A[1], up), V(B[0], B[1], up), c, c, [0.55, 0.56, 0.58]]);
  };
  const strip = (x0, z0, x1, z1, off, wid, up, key, col) => {
    const len = Math.hypot(x1 - x0, z1 - z0); if (len < 0.3) return; const dx = (x1 - x0) / len, dz = (z1 - z0) / len, n = Math.ceil(len / 8), m = Math.max(1, Math.ceil(wid / 8));
    for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const s0 = len * i / n, s1 = len * (i + 1) / n, q0 = off - wid / 2 + wid * k / m, q1 = off - wid / 2 + wid * (k + 1) / m, P = (s, q) => V(x0 + dx * s - dz * q, z0 + dz * s + dx * q, up); put(x0 + dx * (s0 + s1) / 2, z0 + dz * (s0 + s1) / 2, key, [P(s0, q1), P(s1, q1), P(s1, q0), P(s0, q0), col]); }
  };
  for (const s of AIRS) {
    if (s.k === 'x') continue;
    if (s.k === 'a') { const V2 = s.pts.map(([x, z]) => new THREE.Vector2(x, z)); for (const f of THREE.ShapeUtils.triangulateShape(V2, [])) tri(s.pts[f[0]], s.pts[f[1]], s.pts[f[2]], 0.06); continue; }
    const rw = s.k === 'r';
    for (let i = 1; i < s.pts.length; i++) {
      const [ax, az] = s.pts[i - 1], [bx, bz] = s.pts[i], len = Math.hypot(bx - ax, bz - az); if (len < 0.3) continue;
      strip(ax, az, bx, bz, 0, s.w, rw ? 0.12 : 0.09, 'a', rw ? [0.34, 0.35, 0.37] : [0.46, 0.47, 0.49]);
      if (rw) { for (const q of [-1, 1]) strip(ax, az, bx, bz, q * (s.w / 2 - 0.8), 0.45, 0.17, 'm', [0.95, 0.95, 0.92]); const dx = (bx - ax) / len, dz = (bz - az) / len; for (let d = 6; d + 8 < len; d += 18) strip(ax + dx * d, az + dz * d, ax + dx * (d + 8), az + dz * (d + 8), 0, 0.5, 0.17, 'm', [0.95, 0.95, 0.92]); }
      else strip(ax, az, bx, bz, 0, 0.3, 0.14, 'm', [0.95, 0.75, 0.15]);
    }
  }
}

/* ---------- هندسة مدمجة ومفهرسة ---------- */
function Builder() {
  const pos = [], nor = [], uv = [], col = [], ix = [], hgt = [];
  const pad = () => { while (hgt.length < pos.length / 3) hgt.push(30); };
  return {
    quad(a, b, c, d, nx, ny, nz, u0, v0, u1, v1, r, g, bl, k, h0, h1) { if (h0 !== undefined) { pad(); hgt.push(h0, h0, h1, h1); } const i = pos.length / 3 , q = k === undefined ? 1 : k; pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], d[0], d[1], d[2]); for (let j = 0; j < 4; j++) nor.push(nx, ny, nz); uv.push(u0, v0, u1, v0, u1, v1, u0, v1); col.push(r * q, g * q, bl * q, r * q, g * q, bl * q, r, g, bl, r, g, bl); ix.push(i, i + 1, i + 2, i, i + 2, i + 3); },
    quadT(a, b, c, d, t, k) { const i = pos.length / 3; for (const p of [a, b, c, d]) { pos.push(p[0], p[1], p[2]); nor.push(0, 1, 0); uv.push(p[0] / t, p[2] / t); col.push(k[0], k[1], k[2]); } ix.push(i, i + 1, i + 2, i, i + 2, i + 3); },
    fan(x, y, z, r, seg, tile, c, hf) { const i = pos.length / 3; pos.push(x, y, z); nor.push(0, 1, 0); uv.push(x / tile, z / tile); col.push(c[0], c[1], c[2]); for (let j = 0; j < seg; j++) { const a = j / seg * 6.28319, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; pos.push(px, hf ? hf(px, pz) : y + terrainH(px, pz) - terrainH(x, z), pz); nor.push(0, 1, 0); uv.push(px / tile, pz / tile); col.push(c[0], c[1], c[2]); ix.push(i, i + 1 + (j + 1) % seg, i + 1 + j); } },
    mesh(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Int8BufferAttribute(nor.map((v) => v * 127), 3, true)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Uint8BufferAttribute(col.map((v) => Math.min(255, Math.pow(v, 2.1) * 255)), 3, true)); g.setIndex(ix); if (mat.defines && 'SURF_WALL' in mat.defines) { pad(); g.setAttribute('surfH', new THREE.Float32BufferAttribute(hgt, 1)); } g.computeBoundingSphere(); return new THREE.Mesh(g, mat); },
    get n() { return ix.length; }
  };
}
const corner = (b, u, v, y) => { const C = Math.cos(b.a), S = Math.sin(b.a); return [b.x + u * C + v * S, y, b.z - u * S + v * C]; };
const SIDES = [[-1, 1, 1, 1, 0, 1], [1, 1, 1, -1, 1, 0], [1, -1, -1, -1, 0, -1], [-1, -1, -1, 1, -1, 0]];
const TINT = [[1, 0.98, 0.94], [1, 0.94, 0.84], [1, 1, 1], [0.94, 0.87, 0.75], [0.98, 0.92, 0.82], [0.88, 0.85, 0.8], [1, 0.9, 0.78]];
/* أربعة جدران حول المبنى: s توسيع بسيط، من y0 إلى y1 */
function walls(B, b, s, y0, y1, uvOf, c, k) { const hw = b.w / 2 + s, hd = b.d / 2 + s, C = Math.cos(b.a), S = Math.sin(b.a); for (const [ax, az, bx, bz, nx, nz] of SIDES) { const len = nz ? b.w : b.d, [u0, v0, u1, v1] = uvOf(len); B.quad(corner(b, ax * hw, az * hd, y0), corner(b, bx * hw, bz * hd, y0), corner(b, bx * hw, bz * hd, y1), corner(b, ax * hw, az * hd, y1), nx * C + nz * S, 0, -nx * S + nz * C, u0, v0, u1, v1, c[0], c[1], c[2], k, y0 - (b.y === undefined ? y0 : b.y), y1 - (b.y === undefined ? y0 : b.y)); } }
function top(B, b, s, y, c) { const hw = b.w / 2 + s, hd = b.d / 2 + s; B.quad(corner(b, -hw, hd, y), corner(b, hw, hd, y), corner(b, hw, -hd, y), corner(b, -hw, -hd, y), 0, 1, 0, 0, 0, 1, 1, c[0], c[1], c[2]); }

/* ---------- مواد إضافية ---------- */
const SHOPS = ['مخبز', 'صيدلية', 'مكتبة', 'قهوة', 'سوبرماركت', 'حلويات', 'مطعم', 'قرطاسية'];
function shopTex(night) {
  const cols = ['#9a3412', '#166534', '#1e3a8a', '#4a2c17', '#b91c1c', '#a16207', '#0f766e', '#6d28d9'];
  return canvasTex(2048, 256, (g) => { SHOPS.forEach((n, i) => { const x = i * 256; g.fillStyle = night ? '#000' : '#cfc3a8'; g.fillRect(x, 0, 256, 256);
    g.fillStyle = cols[i]; g.fillRect(x + 6, 18, 244, 62); g.fillStyle = '#fff'; g.font = '800 38px Cairo, Tahoma'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, x + 128, 51, 228);
    for (const [a, w] of [[14, 104], [138, 104]]) { const gr = g.createLinearGradient(0, 96, 0, 250); gr.addColorStop(0, night ? '#ffe2a8' : '#2b3a48'); gr.addColorStop(1, night ? '#a06a28' : '#6c7f8c'); g.fillStyle = gr; g.fillRect(x + a, 98, w, 150); g.fillStyle = night ? 'rgba(80,40,0,.5)' : 'rgba(230,220,190,.55)'; for (let k = 0; k < 9; k++) g.fillRect(x + a + 6 + (k % 3) * 33, 130 + (k / 3 | 0) * 38, 24, 24); }
    if (!night) { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f8fafc' : cols[(i + 3) % 8]; g.fillRect(x + 6 + k * 30.5, 80, 30.5, 18); } g.fillStyle = '#3a2f22'; g.fillRect(x + 120, 98, 16, 158); } }); }, true);
}
function glassTex(night) { const r = rng(night ? 8 : 4); return canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = r(); g.fillStyle = night ? '#05080f' : `rgb(${70 + v * 34},${112 + v * 36},${146 + v * 38})`; g.fillRect(x * 32, y * 32, 32, 32); if (night && v < 0.36) { g.fillStyle = v < 0.24 ? '#b9945c' : '#7f9cb8'; g.fillRect(x * 32 + 3, y * 32 + 10, 27, 15); } if (!night) { g.fillStyle = '#dfe6ec'; g.fillRect(x * 32, y * 32, 32, 5); g.fillRect(x * 32, y * 32, 2, 32); } } }, true); }
function palmGeo() {
  const got = [], inst = (g) => got.push(g);
  const trunk = new THREE.CylinderGeometry(0.17, 0.3, 6.4, 8, 5); trunk.translate(0, 3.2, 0);
  inst(trunk);
  const fp = [], N = 7;
  for (let l = 0; l < 9; l++) { const a = l / 9 * 6.283, c = Math.cos(a), s = Math.sin(a); const pt = (i, side) => { const t = i / N, r = t * 3.4, y = 6.4 + Math.sin(t * 2.3) * 1.25 - t * t * 1.5, w = Math.sin(Math.PI * (0.08 + t * 0.92)) * 0.5 * side; return [c * r - s * w, y - Math.abs(side) * 0.16, s * r + c * w]; };
    for (let i = 0; i < N; i++) for (const side of [-1, 1]) fp.push(...pt(i, 0), ...pt(i, side), ...pt(i + 1, 0), ...pt(i + 1, 0), ...pt(i, side), ...pt(i + 1, side)); }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); fg.computeVertexNormals();
  inst(fg);
  return got;
}

/* باب على واجهة المبنى المطلة على الشارع */
const DOORS = [['#5b3a22', '#3d2615'], ['#1f4e5f', '#12333f'], ['#6b1f1f', '#461212'], ['#2b3440', '#161c24']];
const doorTex = () => canvasTex(512, 256, (g) => DOORS.forEach(([c1, c2], i) => { const x = i * 128;
  g.fillStyle = '#efe6d2'; g.fillRect(x, 0, 128, 256); g.fillStyle = '#8d806a'; g.fillRect(x + 10, 14, 108, 242);
  g.fillStyle = '#1d2b36'; g.fillRect(x + 18, 22, 92, 34); g.fillStyle = 'rgba(190,225,255,.5)'; g.fillRect(x + 22, 26, 40, 26);
  for (const q of [0, 1]) { const px = x + 18 + q * 47; g.fillStyle = c1; g.fillRect(px, 62, 45, 194); g.strokeStyle = c2; g.lineWidth = 5; g.strokeRect(px + 7, 74, 31, 74); g.strokeRect(px + 7, 164, 31, 76); }
  g.fillStyle = '#f2c14e'; g.fillRect(x + 56, 152, 6, 18); g.fillRect(x + 68, 152, 6, 18); }));
function addDoor(B, S, b) {
  const r = nearestRoad(b.x, b.z); if (!r) return;
  const tx = r.x - b.x, tz = r.z - b.z, C = Math.cos(b.a), Sn = Math.sin(b.a);
  let best = null, bd = -1e9;
  for (const [nx, nz, lx, lz, half] of [[C, -Sn, 1, 0, b.w / 2], [-C, Sn, -1, 0, b.w / 2], [Sn, C, 0, 1, b.d / 2], [-Sn, -C, 0, -1, b.d / 2]]) { const k = nx * tx + nz * tz; if (k > bd) { bd = k; best = { nx, nz, half }; } }
  const { nx, nz, half } = best, ux = nz, uz = -nx, u = (b.s * 4 | 0) / 4;
  const q = (B2, w, y0, y1, f, u0, u1, v0, v1, col) => { const cx = b.x + nx * (half + f), cz = b.z + nz * (half + f); B2.quad([cx - ux * w, y0, cz - uz * w], [cx + ux * w, y0, cz + uz * w], [cx + ux * w, y1, cz + uz * w], [cx - ux * w, y1, cz - uz * w], nx, 0, nz, u0, v0, u1, v1, col, col, col); };
  q(B, 0.85, b.y - 0.05, b.y + 2.75, 0.16, u, u + 0.25, 0, 1, 1);
  q(S, 1.15, b.y + 2.78, b.y + 3.02, 0.55, 0, 1, 0, 1, 0.62);
}

/* إشارة ضوئية على الطراز المتّبع في شوارعنا: عمود معدني بقاعدة مخططة أصفر وأسود، ذراع ممتدة فوق الشارع
   عليها رأس أسود بثلاثة أضواء، ورأس ثانٍ على العمود بارتفاع نظر السائق */
let glowT = null, lightM = null;
function trafficLight(g, fx, poleM, x, y, z, yaw, arm, mirror) {
  if (!glowT) { glowT = canvasTex(64, 64, (c) => { const r = c.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(0.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); }); lightM = { box: std(0x0b0d10, { roughness: 0.6 }), pole: std(0x9aa1a8, { roughness: 0.4, metalness: 0.75 }), yellow: std(0xf5c518, { roughness: 0.6 }), lamp: new THREE.CircleGeometry(0.2, 20), small: new THREE.CircleGeometry(0.13, 14) }; }
  const dx = Math.sin(yaw), dz = Math.cos(yaw), ix = Math.cos(yaw) * (mirror ? -1 : 1), iz = -Math.sin(yaw) * (mirror ? -1 : 1); /* (dx,dz) نحو السائق، (ix,iz) نحو وسط الشارع */
  const part = (w, h, d, m, side, f, up) => { const o = box(w, h, d, m, x + ix * side + dx * f, y + up, z + iz * side + dz * f, fx); o.rotation.y = yaw; return o; };
  cyl(0.13, 0.17, 6.4, lightM.pole, x, y + 3.2, z, fx, 10);
  for (let i = 0; i < 6; i++) cyl(0.19, 0.19, 0.2, i % 2 ? lightM.box : lightM.yellow, x, y + 0.1 + i * 0.2, z, fx, 10);
  part(arm, 0.14, 0.14, lightM.pole, arm / 2, 0, 6.3); part(arm * 0.45, 0.08, 0.08, lightM.pole, arm * 0.22, 0, 5.85);
  const out = {}, heads = [[arm, 5.45, 1, lightM.lamp, 0.62], [0.02, 3.35, 0.68, lightM.small, 0.44]];
  for (const [side, cy_, k_] of heads) part(0.66 * k_, 1.72 * k_, 0.34, lightM.box, side, 0.16, cy_);
  [['red', 'glowR', 0xff3322, 1], ['yel', 'glowY', 0xffc21a, 0], ['grn', 'glowG', 0x22ff77, -1]].forEach(([k, gk, col, row]) => {
    const m = new THREE.MeshBasicMaterial({ color: 0x111111 }); out[k] = m;
    heads.forEach(([side, cy_, k_, geo_, w], n) => { const up = cy_ + row * 0.52 * k_, l = new THREE.Mesh(geo_, m); l.position.set(x + ix * side + dx * 0.345, y + up, z + iz * side + dz * 0.345); l.rotation.y = yaw; g.add(l); part(w * 0.78, 0.05, 0.22, lightM.box, side, 0.42, up + 0.23 * k_); if (n) return;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.set(x + ix * side + dx * 0.55, y + up, z + iz * side + dz * 0.55); s.scale.setScalar(1.3); s.visible = false; g.add(s); out[gk] = s; }); });
  return out;
}

/* ---------- بناء العالم ---------- */
export function buildWorld(scene, quality) {
  const low = quality === 'low', DET = low ? 260 : quality === 'med' ? 420 : 620, VIEW = low ? 1300 : quality === 'med' ? 2000 : 2900;
  const W = { signals: [], portals: {}, chunks: [], farMats: [], labels: [], DET, VIEW };
  const size = low ? 512 : 1024;
  W.wallMats = [0, 1].map((v) => { const rough = facadeTex('rough', v, size); rough.colorSpace = THREE.NoColorSpace; return std(0xffffff, { map: facadeTex('day', v, size), emissive: 0xffffff, emissiveMap: facadeTex('night', v, size >> 1), emissiveIntensity: 0, vertexColors: true, roughness: 1, metalness: 1, roughnessMap: rough, metalnessMap: rough, normalMap: low ? null : normalFrom(facadeTex('height', v, size >> 1), 2.4) }); });
  W.wallMats.push(std(0xffffff, { map: glassTex(false), emissive: 0xffffff, emissiveMap: glassTex(true), emissiveIntensity: 0, vertexColors: true, roughness: 0.12, metalness: 0.75, envMapIntensity: 1.3 }));
  W.wallMats.push(std(0xffffff, { map: shopTex(false), emissive: 0xffffff, emissiveMap: shopTex(true), emissiveIntensity: 0, vertexColors: true, roughness: 0.6 }));
  const roofMat = std(0xffffff, { vertexColors: true, roughness: 1 }), landMat = std(0xffffff, { vertexColors: true, roughness: 1, map: groundTex() });
  W.snowMats = [roofMat, landMat];
  const at = asphaltTex(!low); W.roadMat = std(0xffffff, { vertexColors: true, roughness: 0.9, map: at, normalMap: low ? null : normalFrom(at, 1.6) });
  const walkMat = std(0xffffff, { vertexColors: true, roughness: 0.95, map: pavingTex() }), paint = std(0xffffff, { vertexColors: true, roughness: 0.7 });
  W.snowMats.push(walkMat);
  const tankG = new THREE.CylinderGeometry(0.55, 0.55, 1.1, 9), tankM = std(0xf1f5f9, { roughness: 0.4 }), solG = new THREE.BoxGeometry(2, 0.08, 1.2), solM = std(0x1e3a5f, { roughness: 0.15, metalness: 0.7 }); solG.rotateX(0.5);
  const { leafM, needleM } = treeMats(), pineG = pineTree(low), leafG = broadTree(low), cypG = cypressTree(low), [ptG, pfG] = palmGeo(), ptM = std(0x8a6a45, { roughness: 1, flatShading: true }), pfM = std(0x4c8a3c, { roughness: 0.8, side: THREE.DoubleSide });
  const poleG = new THREE.CylinderGeometry(0.08, 0.13, 6.4, 6), poleM = std(0x475569, { metalness: 0.6 }), headG = new THREE.BoxGeometry(0.4, 0.14, 0.9); W.lampMat = std(0xfff3c4, { emissive: 0xffc866, emissiveIntensity: 0 });
  for (const m of [W.wallMats[0], W.wallMats[1], W.wallMats[3]]) surf(m, 'wall');
  surf(W.wallMats[2], 'none'); surf(landMat, 'ground'); surf(W.roadMat, 'road'); surf(W.wallMats[3], null, { SURF_SHOPWIN: '' }); surf(tankM, 'metal'); surf(solM, 'none'); surf(poleM, 'metal'); surf(W.lampMat, 'none'); surf(pfM, 'leaf');
  const doorM = std(0xffffff, { map: doorTex(), roughness: 0.55, vertexColors: true, side: THREE.DoubleSide });
  const curbM = std(0xffffff, { vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }), grassM = std(0xffffff, { vertexColors: true, roughness: 1, side: THREE.DoubleSide });
  surf(curbM, 'paint'); surf(grassM, 'ground');
  const roundMats = { stone: std(0xe6d9bd, { roughness: 0.8 }), water: std(0x3f8fb0, { roughness: 0.04, metalness: 0.6 }), flower: [std(0xd94a3d), std(0xf2c230), std(0xf5f5f5)] };
  const pdM = std(0x11161d, { roughness: 0.25, metalness: 0.5 }), PARK = low ? 90 : quality === 'med' ? 150 : 220;
  /* أنواع وألوان السيارات المركونة بنسب تشبه شوارع عمّان */
  const PT = [['sedan', 34], ['hybrid', 24], ['suv', 14], ['pickup', 12], ['x4', 6], ['taxi', 6], ['ev', 4], ['hatch', 14], ['evx', 7], ['lux', 4], ['box4', 4], ['bigsuv', 4], ['muscle', 2], ['evpick', 2], ['prius', 14], ['lc70', 6], ['cyber', 1], ['p911', 1]], PC = [[0xf4f4f2, 40], [0xc3c7cc, 18], [0x14161a, 14], [0x6e747c, 12], [0x8e1b1b, 6], [0x1d3f72, 6], [0xc9b892, 4]];
  const weigh = (list, r) => { let t = r * list.reduce((a, b) => a + b[1], 0); for (const [v, w] of list) if ((t -= w) <= 0) return v; return list[0][0]; };
  const stoneM = std(0xe6d9bd, { roughness: 0.85 }), domeM = std(0x5a9a8f, { roughness: 0.35, metalness: 0.3 }), signM = std(0x64748b, { metalness: 0.7, roughness: 0.4 });
  const o = new THREE.Object3D(), own = new Set([tankG, solG, pineG, leafG, cypG, ptG, pfG, poleG, headG]);
  const inst = (g, geo_, mat, list) => { if (!list.length) return null; const m = new THREE.InstancedMesh(geo_, mat, list.length); list.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(0, p[3] || 0, 0); o.scale.setScalar(p[4] || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.computeBoundingSphere(); m.castShadow = !low; g.add(m); return m; };

  /* لوحة حصص أونلاين على مبناها قرب دوار الداخلية */
  {
    const near_ = []; for (const t of tiles.values()) if (Math.abs(t.cx - HISAS_AT.x) < T * 1.6 && Math.abs(t.cz - HISAS_AT.z) < T * 1.6) near_.push(...t.b);
    const pick = pickBuilding(near_);
    if (pick) {
      const b = pick.b; if (b.lv < 9) { b.lv = 9; b.h = b.lv * 2.75 + 0.4; }
      hisasSign(scene, pick, terrainH(b.x, b.z)); W.hisas = { x: b.x, z: b.z, nx: pick.nx, nz: pick.nz, h: b.h, w: b.w, d: b.d };
      POIS.push({ ar: 'حصص أونلاين', en: 'Hisas Online', x: Math.round(b.x), z: Math.round(b.z), k: 'uni' });
    }
  }

  /* الأرض والمباني: ترى من بعيد */
  function base(t) {
    const g = new THREE.Group(), n = T / STEP + 1 | 0, P = [], C = [], U = [], I = [], R = rng(t.j * 977 + t.i), M = Math.ceil(T / STEP) + 1, x0 = X0 + t.i * T, z0 = Z0 + t.j * T, s = T / (M - 1); void n;
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = x0 + i * s, z = z0 + j * s, k = greenAt(x, z), v = 0.92 + 0.08 * Math.sin(x * 0.05) * Math.cos(z * 0.043) + (((x * 7 + z * 13) | 0) % 5) * 0.012; P.push(x, terrainH(x, z), z); U.push(x / 24, z / 24); const c = k === 2 ? [0.5, 0.6, 0.34] : k === 1 ? [0.74, 0.67, 0.55] : [0.8, 0.67, 0.46]; C.push(Math.pow(c[0] * v, 2.1), Math.pow(c[1] * v, 2.1), Math.pow(c[2] * v, 2.1)); if (i < M - 1 && j < M - 1) { const a = j * M + i; I.push(a, a + M, a + 1, a + 1, a + M, a + M + 1); } }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); lg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); lg.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); lg.setIndex(I); lg.computeVertexNormals();
    const land = new THREE.Mesh(lg, landMat); land.receiveShadow = true; g.add(land);
    const B = [Builder(), Builder(), Builder()], RF = Builder();
    for (const b of t.b) {
      b.y = terrainH(b.x, b.z); let lo = b.y; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const c = corner(b, u * b.w / 2, v * b.d / 2, 0); lo = Math.min(lo, terrainH(c[0], c[2])); }
      const c = facadeTint(b, TINT[b.s * 7 | 0]), fl = b.lv, gl = fl >= 9 || modernGlass(b); if (lo < b.y - 0.15) walls(RF, b, 0.04, lo - 0.6, b.y + 0.05, () => [0, 0, 1, 1], [0.66, 0.6, 0.5]);
      walls(B[gl ? 2 : b.s < 0.5 ? 0 : 1], b, 0, b.y, b.y + b.h, gl ? (l) => [0, 0, Math.max(1, Math.round(l / 1.6)) / 8, fl / 8] : (l) => { const u = Math.floor(b.s * 4) / 4; return [u, 0, u + Math.max(1, Math.round(l / 2.5)) / 4, fl / 4]; }, gl ? [1, 1, 1] : c, 0.8);
      const q = 0.62 + (b.s * 13 % 1) * 0.2; top(RF, b, 0, b.y + b.h, [q, q * 0.96, q * 0.88]);
    }
    B.forEach((q, i) => { if (q.n) { const m = q.mesh(W.wallMats[i]); m.castShadow = m.receiveShadow = !low; g.add(m); } }); if (RF.n) { const m = RF.mesh(roofMat); m.receiveShadow = !low; g.add(m); }
    if (t.air) for (const [key, mat] of [['a', W.airMat || (W.airMat = Object.assign(W.roadMat.clone(), { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide }))], ['m', W.airPaint || (W.airPaint = std(0xffffff, { vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }))]]) { if (!t.air[key].length) continue; const q = Builder(); for (const [A1, D1, E1, F1, col] of t.air[key]) q.quadT(A1, D1, E1, F1, 9, col); const m = q.mesh(mat); m.receiveShadow = !low; g.add(m); }
    void R; g.traverse((m) => { m.matrixAutoUpdate = false; }); scene.add(g); t.base = g;
  }

  const identity = makeIdentity({ Builder, terrainH, nearestRoad, roadDist, free, addSolid, addObst, low });
  for (const m of identity.shared) own.add(m);
  const show = makeShowcase({ low, nameOf: (e) => (NAMES[e.name] ? NAMES[e.name][0] : ''), terrainH, roadDist, free, addObst, inst, halfW });
  for (const m of show.shared) own.add(m);
  W.signMats = identity.mats.concat(show.mats);

  /* سجادة أضوية عمّان: نقاط على أسطح المباني وعلى امتداد الشوارع الرئيسية، تظهر ليلاً */
  {
    const P = [], C = [], R = rng(91), add = (x, y, z) => { const r = R(), c = r < 0.62 ? [1, 0.62, 0.24] : r < 0.88 ? [1, 0.93, 0.78] : r < 0.93 ? [0.3, 1, 0.45] : r < 0.97 ? [0.55, 0.7, 1] : [1, 0.3, 0.25]; P.push(x, y, z); C.push(...c); };
    const every = low ? 0.16 : 0.34;
    for (const t of tiles.values()) for (const b of t.b) if (R() < every) add(b.x + (R() - 0.5) * b.w, terrainH(b.x, b.z) + (R() < 0.5 ? b.h + 0.7 : 1 + R() * b.h), b.z + (R() - 0.5) * b.d);
    for (const e of EDGES) if (e.c <= 3 && !e.tunnel && R() < e.len / (low ? 60 : 32)) { const t = R(), x = lerp(e.a.x, e.b.x, t), z = lerp(e.a.z, e.b.z, t); P.push(x, edgeY(e, t) + 5.5, z); C.push(1, 0.68, 0.3); }
    W.lights = { P, C };
  }
  for (const e of EDGES) if (e.ab) e.w = AB.W;
  const medians = createMedians({ edgesNear, terrainH, roundAt, surfY });
  /* مسربان متعاكسان متلاصقان: يضيق عرضهما قليلاً حتى تتسع بينهما جزيرة حقيقية بدل أن تغطي الأسفلت */
  { const slim = [];
    for (const e of EDGES) { if (e.el || e.ab || e.tunnel || e.len < 6) continue; const p = medians.partner(e, e.len / 2); if (p && p.gap < 1.4 && p.D >= 6.4) slim.push([e, p.D - 1.4], [p.q, p.D - 1.4]); }
    for (const [e, w] of slim) e.w = Math.min(e.w, Math.max(5, w)); }
  /* عرض موحّد على طول الشارع الواحد: التضييق على ضلع دون جاره كان يترك أسناناً في حافة الإسفلت */
  for (let it = 0; it < 40; it++) { let ch = 0; for (const n of new Set(EDGES.flatMap((e) => [e.a, e.b]))) { if (!n.e || n.e.length !== 2) continue; const [p, q] = n.e; if (p.ab || q.ab) continue; const d = Math.abs(p.w - q.w); if (d > 0.01 && d <= 1.6) { p.w = q.w = Math.min(p.w, q.w); ch++; } } if (!ch) break; }
  computeFlare();
  /* تفاصيل قريبة: شوارع وأرصفة ومحال وأشجار وسيارات مركونة */
  function detail(t) {
    const g = new THREE.Group(), R = rng(t.j * 131 + t.i * 17 + 3), road = Builder(), walk = Builder(), mark = Builder(), roof = Builder(), shop = Builder(), door = Builder(), step = Builder(), tank = [], sol = [], pine = [], leaf = [], palm = [], cyp = [], pole = [], head = [], car = [];
    const tileTypes = ['sedan', weigh(PT, R()), weigh(PT, R()), weigh(PT, R())];
    /* أقصى ارتفاع للأرض فوق سطح القطعة (مثلثان) */
    const poke = (A, D, E, F) => {
      let mx = 0;
      for (const [P, Q] of [[D, E], [E, F]]) for (let u = 0; u <= 6; u++) for (let v = 0; v <= 6 - u; v++) {
        const a = u / 6, b = v / 6, g = 1 - a - b, d = terrainH(A[0] * a + P[0] * b + Q[0] * g, A[2] * a + P[2] * b + Q[2] * g) - (A[1] * a + P[1] * b + Q[1] * g); if (d > mx) mx = d;
      }
      return mx;
    };
    const strip = (B, e, off, wid, lift, c, tile, dash, t0, t1, cuts) => {
      const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, a0 = t0 || 0, a1 = t1 === undefined ? e.len : t1; if (a1 - a0 < 0.6) return; const nb = e.el || elNear(e.a.x + dx * e.len / 2, e.a.z + dz * e.len / 2).length > 0, n = Math.max(1, Math.ceil((a1 - a0) / (dash ? 3 : nb ? 3 : 7))), m = nb && wid > 3 ? Math.max(2, cuts || 1) : cuts || 1;
      const pt = (s, q) => { const [x, z] = edgePoint(e, s, q), h = terrainH(x, z); return [x, surfY(x, z, e.el ? Math.max(h, lerp(e.a.y, e.b.y, s / e.len)) : h, e) + lift, z]; };
      /* على المنحدرات المتعرجة: تُقسَّم القطعة التي تخترقها الأرض، وما بقي يُرفع بمقداره */
      const emit = (s0, s1, q0, q1, depth) => {
        const A = pt(s0, q1), D = pt(s1, q1), E = pt(s1, q0), F = pt(s0, q0), up = poke(A, D, E, F);
        if (up > 0.015) {
          if (depth < 2) { const sm = (s0 + s1) / 2, qm = (q0 + q1) / 2; emit(s0, sm, q0, qm, depth + 1); emit(sm, s1, q0, qm, depth + 1); emit(s0, sm, qm, q1, depth + 1); emit(sm, s1, qm, q1, depth + 1); return; }
          for (const v of [A, D, E, F]) v[1] += up + 0.01;
        }
        B.quadT(A, D, E, F, tile, c);
      };
      for (let i = 0; i < n; i++) { if (dash && i % 3) continue; const s0 = a0 + (a1 - a0) * i / n, s1 = a0 + (a1 - a0) * (i + 1) / n; for (let k = 0; k < m; k++) { emit(s0, s1, off - wid / 2 + wid * k / m, off - wid / 2 + wid * (k + 1) / m, 0); } }
    };
    dk = new THREE.Group(); g.add(dk);
    const pave = Builder();
    const medB = { top: Builder(), green: Builder(), curb: Builder() }, medT = [];
    for (const e of t.e) {
      const k = (5 - e.c) * 0.022 + (e.name % 4) * 0.004, main = e.c <= 3, j0 = e.a.e.length > 2, j1 = e.b.e.length > 2, near = (n) => { let m = 0; for (const q of n.e) if (q !== e && q.w > m) m = q.w; return m / 2 + 1.2; };
      strip(road, e, 0, e.w, 0.24 + k, [0.4, 0.42, 0.45], 9, false, 0, e.len, e.w > 7 ? 2 : 1);
      if (e.el) deck(e, g);
      const s0 = j0 ? near(e.a) : 0, s1 = e.len - (j1 ? near(e.b) : 0), sw = main ? 1.9 : 1.1;
      if (!e.ab) medians.build(e, medB, s0, s1, medT, road);
      /* منحدران متعاكسان على جسر بينهما شق ضيق: يُسفلت حتى ما يبين فراغ تحت الشارع */
      if (e.el && e.one && !e.tunnel) for (let i = 0, n = Math.max(1, Math.ceil(e.len / 3)); i < n; i++) {
        const u = e.len * i / n, v = e.len * (i + 1) / n, p = medians.partner(e, (u + v) / 2, 5); if (!p || p.gap < 0.05) continue;
        const pt = (s, q) => { const [x, z] = edgePoint(e, s, q), h = terrainH(x, z); return [x, surfY(x, z, Math.max(h, lerp(e.a.y, e.b.y, s / e.len)), e) + 0.236 + k, z]; };
        const i0 = -e.w / 2 + 0.1, i1 = -e.w / 2 - p.gap / 2 - 0.1; road.quadT(pt(u, i0), pt(v, i0), pt(v, i1), pt(u, i1), 9, [0.4, 0.42, 0.45]);
      }
      const inner = e.one && (e.c < 2 || (e.c <= 3 && medians.partner(e, e.len / 2)));
      if (e.c !== 4 && !e.el) for (const q of inner ? [1] : [-1, 1]) { strip(walk, e, q * (e.w / 2 + sw / 2), sw, 0.19, [0.86, 0.82, 0.74], 4, false, s0, s1); if (show.style(e)) strip(pave, e, q * (e.w / 2 + sw / 2), sw, 0.205, show.pave[show.style(e)], 2, false, s0, s1); strip(mark, e, q * (e.w / 2 + 0.1), 0.22, 0.27, main && (e.name + e.a.i) % 3 === 0 ? [0.95, 0.8, 0.2] : [0.9, 0.9, 0.88], 4, false, s0, s1); }
      if (main) { if (!e.one && !medians.twoWay(e)) strip(mark, e, 0, 0.18, 0.29 + k, [0.95, 0.78, 0.25], 4, false, s0, s1); for (const q of e.one ? (e.w > 9 ? [-1 / 6, 1 / 6] : [0]) : e.w > 10 ? [-0.25, 0.25] : []) strip(mark, e, q * e.w, 0.16, 0.29 + k, [0.95, 0.95, 0.95], 4, true, s0, s1); }
      const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, ry = Math.atan2(dx, dz);
      if (!e.el && !e.tunnel) {
        if (e.c <= 3 || e.c === 5) for (let s = (e.a.i * 7) % 24 + 4; s < s1; s += main ? 27 : 44) { if (s < s0) continue; const q = e.one ? 1 : s % 2 < 1 ? 1 : -1, off = q * (e.w / 2 + 0.7), x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off; if (roadDist(x, z) < 0.3 || Math.hypot(x - ROSE_AT.x, z - ROSE_AT.z) < ROSE_AT.w * 0.5 + 3) continue; const y = terrainH(x, z); pole.push([x, y + 3.2, z]); head.push([x + dz * q * 0.7, y + 6.35, z - dx * q * 0.7, ry + Math.PI / 2]); }
        if (e.one && e.c <= 1 && !inner) for (let s = 8; s < s1; s += 17) { const off = -(e.w / 2 + 1.1), x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off; if (roadDist(x, z) > 0.5 && free(x, z, 0.8)) (e.name % 2 ? palm : leaf).push([x, terrainH(x, z) + (e.name % 2 ? 0.1 : 2.1), z, R() * 6, e.name % 2 ? 0.8 + R() * 0.3 : 0.7 + R() * 0.2]); }
        /* سيارات مركونة على جانب الشوارع السكنية والتجارية */
        if (e.c === 5 || e.c === 3) for (let s = s0 + 4; s < s1 - 4; s += 5.8) { if (R() > (low ? 0.07 : 0.16)) continue; const q = R() < 0.5 ? 1 : -1, off = q * (e.w / 2 + 0.35 + flare(e, s)), x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off; if (roadDist(x, z) < -1 || !free(x, z, 1.1)) continue; const ty = tileTypes[R() * tileTypes.length | 0], col = ty === 'taxi' ? 0xf5bf00 : weigh(PC, R()); car.push({ x, y: roadY(x, z), z, yaw: ry + (q > 0 ? 0 : Math.PI), type: ty, color: col }); }
      }
    }
    mergeStatic(dk, new Set());
    for (const e of t.p) strip(walk, e, 0, e.w, e.c === 7 ? 0.35 : 0.22, e.c === 7 ? [0.8, 0.74, 0.62] : [0.92, 0.88, 0.8], 4);
    for (const n of t.n) {
      if (n.e.length === 2 && n.e[0].ab && n.e[1].ab) continue; let w = 0, c = 5; for (const e of n.e) { if (e.w > w) w = e.w; if (e.c < c) c = e.c; }
      /* قرص التقاطع: كل نقطة من محيطه تأخذ ارتفاع السطح تحتها، حتى لا يطفو أو يميل عند التحام الجسور */
      const up = n.off > 0.3, lift = 0.245 + (5 - c) * 0.022, se = up && n.e.find((e) => e.el); let sx = 0, sz = 0;
      if (se && se.len > 0.3) { const m = se.a === n ? se.b : se.a, k = (m.y - n.y) / (se.len * se.len); sx = (m.x - n.x) * k; sz = (m.z - n.z) * k; }
      const at = (px, pz) => { const h = terrainH(px, pz); return surfY(px, pz, up ? Math.max(h, n.y + (px - n.x) * sx + (pz - n.z) * sz) : h) + lift; };
      road.fan(n.x, at(n.x, n.z), n.z, w / 2 + (n.xw || 0) * 0.45, n.xw ? 16 : w > 8 ? 12 : 9, 9, [0.4, 0.42, 0.45], at);
    }
    /* هوية الحي: محال وبلكونات وأثاث شارع */
    const idn = identity.build(t, (v, sc, rot) => leaf.push([v[0], v[1] + 3 * sc, v[2], rot, sc])); g.add(idn.group);
    for (const b of t.b) {
      const y = b.y + b.h, c = TINT[b.s * 7 | 0], cap = [c[0] * 0.92, c[1] * 0.9, c[2] * 0.86];
      if (Math.min(b.w, b.d) > 4) { walls(roof, b, 0.14, y - 0.22, y + 0.55, () => [0, 0, 1, 1], cap); const iw = { ...b, w: -b.w + 0.3, d: b.d - 0.3 }; walls(roof, iw, 0, y, y + 0.55, () => [0, 0, 1, 1], [cap[0] * 0.7, cap[1] * 0.7, cap[2] * 0.7]);
        if (b.lv > 2 && b.s < 0.75) { const p = corner(b, b.w * 0.22, -b.d * 0.2, 0), k = { x: p[0], z: p[2], w: 2.8, d: 2.6, a: b.a }; walls(roof, k, 0, y, y + 2.3, () => [0, 0, 1, 1], cap); top(roof, k, 0.1, y + 2.3, [0.66, 0.63, 0.57]); }
        if (b.lv < 9) for (let i = 0; i < 1 + (b.s * 3 | 0); i++) { const p = corner(b, -b.w * 0.25 + i * 1.3, b.d * 0.22, y + 0.75); tank.push(p); } if (b.s > 0.55) { const p = corner(b, -b.w * 0.15, -b.d * 0.2, y + 0.6); sol.push([p[0], p[1], p[2], 0]); } }
      if (b.shop && !idn.shops.has(b)) walls(shop, b, 0.07, b.y - 0.1, b.y + 3.3, (l) => { const u = (b.s * 8 | 0) / 8; return [u, 0, u + Math.max(1, Math.round(l / 3.6)) / 8, 1]; }, [1, 1, 1], 0.8);
      else if (!idn.shops.has(b) && Math.min(b.w, b.d) > 3) addDoor(door, step, b);
    }
    /* مساجد الأحياء في مواقعها */
    for (const m of t.m) { const y = terrainH(m.x, m.z), q = new THREE.Group(); q.position.set(m.x, y, m.z); q.rotation.y = m.a; const s = Math.min(m.w, m.d); box(m.w, 8, m.d, stoneM, 0, 2.6, 0, q); box(m.w + 0.5, 0.5, m.d + 0.5, stoneM, 0, 6.7, 0, q); for (let i = -1; i <= 1; i++) for (const f of [-1, 1]) box(s * 0.13, 2.6, 0.1, pdM, i * m.w * 0.28, 3.2, f * (m.d / 2 + 0.02), q); cyl(s * 0.3, s * 0.32, 1.2, stoneM, 0, 7.4, 0, q, 20); const d = new THREE.Mesh(new THREE.SphereGeometry(s * 0.3, 20, 10, 0, 6.2832, 0, Math.PI / 2), domeM); d.position.y = 8; d.scale.y = 1.15; q.add(d);
      const mx = m.w / 2 - 1, mz = m.d / 2 - 1; cyl(0.75, 0.95, 17, stoneM, mx, 8.5, mz, q, 10); cyl(1.25, 0.9, 0.7, stoneM, mx, 14, mz, q, 10); cyl(0.55, 0.6, 3.4, stoneM, mx, 18, mz, q, 10); cyl(0, 0.75, 1.9, domeM, mx, 20.6, mz, q, 10); mergeStatic(q, new Set()); g.add(q); }
    for (const [x, y, z, pl] of medT) { const sc = pl ? 0.6 : 0.55; (pl ? palm : leaf).push([x, y + (pl ? 0.1 : 3) * sc, z, x % 6, sc]); }
    /* أشجار: حدائق كثيفة وأشجار متفرقة بين المباني */
    for (let i = 0; i < (low ? 110 : 190); i++) { const x = X0 + (t.i + R()) * T, z = Z0 + (t.j + R()) * T, k = greenAt(x, z), y = terrainH(x, z); if ((k === 1 && R() > 0.32) || (k === 0 && R() > 0.22) || roadDist(x, z) < 2.4 || !free(x, z, 1.2) || inPlaza(x, z, 1)) continue; const s = 0.6 + R() * 0.6; (k === 2 ? R() < 0.7 : R() < 0.35) ? (R() < 0.28 ? cyp : pine).push([x, y + 3 * s, z, R() * 6, s * 1.05]) : leaf.push([x, y + 3 * s, z, R() * 6, s]); }
    /* غابة وصفي التل: صنوبر كثيف */
    if (Math.hypot(X0 + (t.i + 0.5) * T - FOREST.x, Z0 + (t.j + 0.5) * T - FOREST.z) < FOREST.r + T) for (let i = 0; i < (low ? 420 : 800); i++) { const x = X0 + (t.i + R()) * T, z = Z0 + (t.j + R()) * T; if (!inForest(x, z) || roadDist(x, z) < 3 || !free(x, z, 1.4)) continue; const s = 0.9 + R() * 0.9; pine.push([x, terrainH(x, z) + 3 * s, z, R() * 6, s * 1.1]); }
    const fx = new THREE.Group(); g.add(fx);
    /* لافتات أسماء الشوارع الحقيقية */
    const seen = new Set(); for (const e of t.e) { if (seen.size > (low ? 2 : 4)) break; if (!e.name || seen.has(e.name) || e.len < 14 || e.el || e.c === 4 || (e.c === 5 && R() < 0.6)) continue; const s = Math.min(9, e.len / 2), dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, off = e.w / 2 + 0.9, x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off; if (roadDist(x, z) < 0.2 || !free(x, z, 0.8)) continue; seen.add(e.name); const y = terrainH(x, z), n = NAMES[e.name], tx = canvasTex(256, 96, (c) => { c.fillStyle = '#12468f'; c.fillRect(0, 0, 256, 96); c.strokeStyle = '#fff'; c.lineWidth = 4; c.strokeRect(5, 5, 246, 86); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 34px Cairo, Tahoma'; c.fillText(n[0] || n[1], 128, n[1] && n[0] ? 36 : 50, 232); if (n[1] && n[0]) { c.font = '600 19px Arial'; c.fillText(n[1], 128, 70, 232); } });
      cyl(0.05, 0.05, 3, signM, x, y + 1.5, z, fx, 6); addObst(t, { kind: 'pole', x, y, z, r: 0.12 }); const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.97), new THREE.MeshBasicMaterial({ map: tx })); p.userData.tx = 1; p.position.set(x, y + 3.1, z); p.rotation.y = Math.atan2(-dx, -dz); const p2 = p.clone(); p2.userData = {}; p2.rotation.y += Math.PI; g.add(p, p2); }
    /* إشارات ضوئية عند التقاطعات الرئيسية */
    for (const n of t.n) { if (n.e.length < 3 || n.off > 0.3 || n.ring) continue; const arms = n.e.filter((e) => e.c <= 3 && !e.tunnel && e.len > 9); if (arms.length < 3 || arms.some((e) => e.one && e.w < 9 && e.c > 2) || W.signals.some((s) => Math.hypot(s.n.x - n.x, s.n.z - n.z) < 70)) continue;
      const sig = { n, phase: (n.i * 7) % 16, lamps: [], t };
      arms.slice(0, 4).forEach((e) => { const m = e.a === n ? e.b : e.a, dx = (m.x - n.x) / e.len, dz = (m.z - n.z) / e.len, spot = curbSpot(n, dx, dz, e.w); if (spot) { const [x, z, off] = spot, y = terrainH(x, z); sig.lamps.push({ ...trafficLight(g, fx, signM, x, y, z, Math.atan2(dx, dz), Math.max(1.6, Math.min(6, Math.abs(off) - e.w / 4)), off < 0), axis: Math.abs(dx) > Math.abs(dz) ? 0 : 1 }); const al = Math.max(1.6, Math.min(6, Math.abs(off) - e.w / 4)) * (off < 0 ? -1 : 1), ay = Math.atan2(dx, dz); addObst(t, { kind: 'pole', x, y, z, r: 0.15, arm: [Math.cos(ay) * al, -Math.sin(ay) * al] }); }
        for (let q = -e.w / 2 + 0.5; q < e.w / 2 - 0.3; q += 0.9) { const at_ = (s2, o2) => { const px = n.x + dx * s2 - dz * o2, pz = n.z + dz * s2 + dx * o2; return [px, terrainH(px, pz) + 0.36, pz]; }; mark.quadT(at_(5.4, q), at_(7.4, q), at_(7.4, q + 0.45), at_(5.4, q + 0.45), 4, [0.93, 0.93, 0.9]); }
        { const wx = n.x + dx * 6.4 + dz * (e.w / 2 + 0.8), wz = n.z + dz * 6.4 - dx * (e.w / 2 + 0.8); if (roadDist(wx, wz) > 0.2 && free(wx, wz, 0.5)) { const wy = terrainH(wx, wz); postSign(g, fx, signM, 'walk', wx, wy, wz, Math.atan2(dx, dz)); addObst(t, { kind: 'pole', x: wx, y: wy, z: wz, r: 0.1 }); } } });
      W.signals.push(sig); }
    /* جزر الدواوير وشواخصها */
    for (const o of ROUNDS) {
      if (tileAt(o.x, o.z) !== t) continue;
      o.under = underDeck(o.x, o.z, o.r * 0.7); const isl = island(o, { Builder, terrainH, curbM, grassM, mats: roundMats }); mergeStatic(isl.deco, new Set()); g.add(isl.g);
      if (o.r > 2.2 && o.r <= 6) for (let i = 0; i < 3; i++) { const a = i * 2.09 + 1, px = o.x + Math.cos(a) * o.r * 0.55, pz = o.z + Math.sin(a) * o.r * 0.55; cyp.push([px, terrainH(px, pz) + 0.6 + 1.5, pz, a, 0.5]); }
      if (o.r > 6) for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.4, px = o.x + Math.cos(a) * o.r * 0.62, pz = o.z + Math.sin(a) * o.r * 0.62; if (!underDeck(px, pz, 3)) palm.push([px, terrainH(px, pz) + 0.7, pz, a, 0.75]); }
      /* مداخل الدوار: «أعطِ الأولوية» و«دوار» على يمين القادم */
      const done = [];
      for (const e of edgesNear(o.x, o.z, o.r + 26)) {
        if (e.el || e.c > 5) continue;
        const da = Math.hypot(e.a.x - o.x, e.a.z - o.z) - o.r, db = Math.hypot(e.b.x - o.x, e.b.z - o.z) - o.r, [n, f, dn, df, inward] = da < db ? [e.a, e.b, da, db, false] : [e.b, e.a, db, da, true];
        if (dn > e.w + 4 || df - dn < 6 || dn < 0 || (e.one && !inward)) continue;
        const dx = (n.x - f.x) / e.len, dz = (n.z - f.z) / e.len, ang = Math.atan2(n.z - o.z, n.x - o.x);
        if (done.some((q) => Math.abs(Math.atan2(Math.sin(q - ang), Math.cos(q - ang))) < 0.5)) continue; done.push(ang);
        for (const [kind, back] of [['yield', 1.5], ['round', 9]]) { if (back > e.len - 1) continue; const x = n.x - dx * back - dz * (e.w / 2 + 0.7), z = n.z - dz * back + dx * (e.w / 2 + 0.7); if (roadDist(x, z) < 0.15 || !free(x, z, 0.5)) continue; const y = terrainH(x, z); postSign(g, fx, signM, kind, x, y, z, Math.atan2(dx, dz)); addObst(t, { kind: 'pole', x, y, z, r: 0.1 }); }
      }
    }
    /* شواخص السرعة ولوحات الاتجاهات */
    { let ns = 0, nd = 0;
      for (const e of t.e) {
        if (e.el || e.tunnel || e.c > 3 || e.len < 16 || (e.a.i + e.b.i) % 3) continue;
        const sgn = e.one || e.a.i % 2 ? 1 : -1, n = sgn > 0 ? e.b : e.a, m = sgn > 0 ? e.a : e.b, dx = (n.x - m.x) / e.len, dz = (n.z - m.z) / e.len, yaw = Math.atan2(dx, dz), off = e.w / 2 + 1;
        const cross = n.e.filter((q) => q !== e && q.name && q.name !== e.name && q.c <= 3);
        if (cross.length && nd < (low ? 1 : 3)) {
          const rows = []; for (const q of cross) { const f = q.a === n ? q.b : q.a, turn = Math.atan2(dx * (f.z - n.z) - dz * (f.x - n.x), dx * (f.x - n.x) + dz * (f.z - n.z)), name = NAMES[q.name][0] || NAMES[q.name][1], d = turn > 0.5 ? 1 : turn < -0.5 ? -1 : 0; if (!rows.some((r) => r[0] === name)) rows.push([name, d]); }
          const x = n.x - dx * 12 - dz * (off + 1), z = n.z - dz * 12 + dx * (off + 1); if (roadDist(x, z) > 0.4 && free(x, z, 1.4)) { nd++; const y = terrainH(x, z); directionBoard(g, fx, signM, rows, x, y, z, yaw); for (const q of [-1.25, 1.25]) addObst(t, { kind: 'pole', x: x + Math.cos(yaw) * q, y, z: z - Math.sin(yaw) * q, r: 0.12, cut: { x, z, R: 2.1 } }); }
        } else if (ns < (low ? 2 : 5) && e.len > 24) {
          const x = m.x + dx * 8 - dz * off, z = m.z + dz * 8 + dx * off; if (roadDist(x, z) > 0.3 && free(x, z, 0.6)) { ns++; const y = terrainH(x, z); postSign(g, fx, signM, e.c <= 1 ? '80' : e.c === 2 ? '60' : '40', x, y, z, yaw); addObst(t, { kind: 'pole', x, y, z, r: 0.1 }); }
        }
      }
    }
    mergeStatic(fx, new Set()); fx.userData.poles = true;
    for (const [B, m] of [[road, W.roadMat], [walk, walkMat], [mark, paint], [roof, roofMat], [shop, W.wallMats[3]], [door, doorM], [step, roofMat], [medB.top, walkMat], [medB.green, grassM], [medB.curb, curbM], [pave, show.paveMat]]) if (B.n) { const q = B.mesh(m); q.receiveShadow = !low; if (B === shop || B === roof) q.castShadow = !low; g.add(q); }
    const showLamps = show.build(t, g, leaf, palm);
    inst(g, tankG, tankM, tank); inst(g, solG, solM, sol);
    const trees = (list, meshes, dy, r) => list.forEach((p, i) => addObst(t, { kind: 'tree', x: p[0], z: p[2], y: p[1] - dy * p[4], r, meshes, i }));
    { const a = inst(g, pineG, needleM, pine); if (a) trees(pine, [a], 3, 0.28); const q = inst(g, cypG, needleM, cyp); if (q) trees(cyp, [q], 3, 0.3); const b = inst(g, leafG, leafM, leaf); if (b) trees(leaf, [b], 3, 0.26); const c = inst(g, ptG, ptM, palm), d = inst(g, pfG, pfM, palm); if (c) trees(palm, [c, d], 0.1, 0.3); }
    if (head.length || showLamps.length) { g.userData.lamps = head.map((p) => [p[0], p[1], p[2]]).concat(showLamps); g.userData.dead = 0; (W.lampGroups || (W.lampGroups = new Set())).add(g); }
    { const a = inst(g, poleG, poleM, pole), b = inst(g, headG, W.lampMat, head); if (a) pole.forEach((p, i) => addObst(t, { kind: 'pole', x: p[0], z: p[2], y: p[1] - 3.2, r: 0.17, meshes: [a, b], i })); }
    t.parked = [];
    for (const ty of new Set(car.map((c) => c.type))) {
      const list = car.filter((c) => c.type === ty), geo_ = parkedGeometry(ty); own.add(geo_);
      const m = new THREE.InstancedMesh(geo_, parkedMat(), list.length), col = new THREE.Color();
      list.forEach((c, i) => { /* ميل السيارة المركونة مع الشارع: ارتفاع المحور الأمامي والخلفي */
        const fx = Math.sin(c.yaw) * 1.3, fz = Math.cos(c.yaw) * 1.3, yF = roadY(c.x + fx, c.z + fz), yR = roadY(c.x - fx, c.z - fz); c.y = (yF + yR) / 2; c.pitch = Math.atan2(yR - yF, 2.6);
        o.position.set(c.x, c.y, c.z); o.rotation.set(c.pitch, c.yaw, 0, 'YXZ'); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col.set(c.color)); addObst(t, { kind: 'car', x: c.x, y: c.y, z: c.z, yaw: c.yaw, pitch: c.pitch, type: ty, color: c.color, mesh: m, i }); });
      m.computeBoundingSphere(); m.castShadow = false; g.add(m); t.parked.push(m);
      const pg = parkedPlates(ty); own.add(pg); const pm = new THREE.InstancedMesh(pg, plateMat(), list.length);
      list.forEach((c, i) => { m.getMatrixAt(i, o.matrix); pm.setMatrixAt(i, o.matrix); }); pm.computeBoundingSphere(); g.add(pm); t.parked.push(pm);
      for (const [, ob] of t.obs) if (ob.mesh === m) ob.plate = pm;
    }
    scene.add(g); t.det = g;
  }
  /* سطح الجسر: جوانب وأعمدة */
  const deckM = std(0xc9c6bf, { roughness: 0.9, side: THREE.DoubleSide });
  const railM = std(0x8b929c, { metalness: 0.75, roughness: 0.38 });
  surf(deckM, 'wall');
  let dk = null;
  /* لا حاجز يقطع مساراً ملتحماً بمستوى قريب؛ أما فرق 1.5م فأكثر فهو حافة جسر حقيقية تحتاج حاجزاً */
  const roadUnder = (x, z, py, self) => [...edgesNear(x, z, 14)].some((r) => { if (r === self || r.tunnel || segD(x, z, r) >= halfW(r, sT) + 0.15) return false; const d = py - surfY(x, z, edgeY(r, sT), r); return d > -3.2 && d < 1.5; });
  /* قطع الحاجز لكل ضلع جسر، ثم تُهمل الشظايا القصيرة المعزولة (كانت تبدو حواجز مكسّرة وسط الإسفلت) */
  const railMemo = new Map(), RAIL_MIN = 12;
  function railsOf(e) {
    let out = railMemo.get(e); if (out) return out; out = []; railMemo.set(e, out); if (e.ab || e.tunnel || !e.el || e.len < 0.3) return out;
    const L3 = Math.hypot(e.len, e.b.y - e.a.y), ux = (e.b.x - e.a.x) / e.len, uz = (e.b.z - e.a.z) / e.len, n = Math.max(1, Math.round(L3 / 2.4)), piece = L3 / n;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n, off = s * (e.w / 2 + 0.2), offX = s * (halfW(e, f) + 0.2), px = lerp(e.a.x, e.b.x, f) + uz * offX, pz = lerp(e.a.z, e.b.z, f) - ux * offX, py = surfY(px, pz, lerp(e.a.y, e.b.y, f), e);
      const hx = ux * piece * 0.55, hz = uz * piece * 0.55;
      if (py - terrainH(px, pz) < 0.8 || roadUnder(px, pz, py, e) || roadUnder(px - hx, pz - hz, py, e) || roadUnder(px + hx, pz + hz, py, e)) continue;
      const h = e.len / n / 2; out.push({ f, off, piece, x: px, y: py, z: pz, ends: [[px - ux * h, pz - uz * h], [px + ux * h, pz + uz * h]] });
    }
    return out;
  }
  const touching = (p, q) => Math.abs(p.y - q.y) < 1.2 && p.ends.some((u) => q.ends.some((v) => Math.hypot(u[0] - v[0], u[1] - v[1]) < 2.2));
  /* هل تتصل هذه القطعة بحاجز طوله RAIL_MIN متراً على الأقل؟ */
  function railLong(start) {
    if (start.long !== undefined) return start.long;
    const seen = new Set([start]), q = [start]; let len = 0, ok = false;
    for (let k = 0; k < q.length; k++) {
      const p = q[k]; len += p.piece; if (len >= RAIL_MIN || p.long) { ok = true; break; }
      for (const f of edgesNear(p.x, p.z, 14)) if (f.el) for (const o of railsOf(f)) if (!seen.has(o) && touching(p, o)) { seen.add(o); q.push(o); }
    }
    if (ok) start.long = true; else for (const p of q) p.long = false;
    return ok;
  }
  /* قطعة صندوقية بين مقطعين على الضلع، أطرافها مقصوصة على منصّف الزاوية وارتفاعها من سطح الجسر الموحد */
  function beam(g, e, s0, s1, q, w, h, yo, mat, ws) {
    const geo = new THREE.BoxGeometry(1, 1, 1, ws || 1, 1, 1), p = geo.attributes.position;
    /* ارتفاع كل رأس من سطح الإسفلت في مكانه (لا من منتصف العرض) حتى لا تطلع حافة البلاطة شظيةً فوق الشارع */
    const end = (s) => { const a = edgePoint(e, s, q - w / 2), b = edgePoint(e, s, q + w / 2), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return { c, m: [b[0] - a[0], b[1] - a[1]], b: lerp(e.a.y, e.b.y, s / e.len) }; };
    const A = end(s0), B = end(s1);
    for (let i = 0; i < p.count; i++) {
      const E = p.getZ(i) < 0 ? A : B, lx = -p.getX(i);
      const x = E.c[0] + E.m[0] * lx, z = E.c[1] + E.m[1] * lx;
      const own = surfY(x, z, E.b, e); let y = own + yo + p.getY(i) * h;
      /* ولا يطلع أي جزء من البلاطة أو الحاجز فوق إسفلت شارع ثانٍ ملتحم بنفس المستوى تقريباً */
      for (const r of edgesNear(x, z, 8)) { if (r === e || r.tunnel || segD(x, z, r) >= halfW(r, sT) + 0.1) continue; const t = terrainH(x, z), rs = surfY(x, z, r.el ? Math.max(t, lerp(r.a.y, r.b.y, sT)) : t, r); if (Math.abs(rs - own) < 1.8) y = Math.min(y, rs - 0.05); }
      p.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals(); geo.computeBoundingSphere(); g.add(new THREE.Mesh(geo, mat));
  }
  function buried(e, s) {
    for (const k of [-0.5, 0, 0.5]) {
      const [x, z] = edgePoint(e, s, k * e.w), py = surfY(x, z, lerp(e.a.y, e.b.y, s / e.len), e);
      for (const r of edgesNear(x, z, 14)) { if (r === e || r.el || r.tunnel || r.a === e.a || r.a === e.b || r.b === e.a || r.b === e.b || segD(x, z, r) >= halfW(r, sT)) continue; if (Math.abs(py - surfY(x, z, terrainH(x, z), r)) < 0.6) return true; }
    }
    return false;
  }
  function deck(e) {
    if (e.len < 0.05) return;
    const ang = Math.atan2(e.b.x - e.a.x, e.b.z - e.a.z), dy = e.b.y - e.a.y, L3 = Math.hypot(e.len, dy), q = new THREE.Group();
    /* نفس تقسيم شريط الإسفلت فوقه (نقطتان في العرض وكل 3 أمتار) حتى لا تخترقه البلاطة */
    const ls = Math.max(1, Math.ceil(e.len / 3));
    for (let i = 0; i < ls; i++) {
      const s0 = e.len * i / ls, s1 = e.len * (i + 1) / ls;
      /* لا بلاطة حيث يمر تحتها أو معها شارع آخر ملتحم: كانت حافتها تطلع فوق إسفلته كشظايا بيضا */
      if (buried(e, (s0 + s1) / 2)) continue;
      beam(q, e, s0, s1, 0, e.w, 0.45, -0.62, deckM, e.w > 3 ? 2 : 1); for (const k of [-0.32, 0.32]) beam(q, e, s0, s1, k * e.w, 0.7, 0.7, -0.98, deckM);
    }
    /* الحاجز: قاعدة خرسانية ثم درابزين معدني بأعمدة، ويُفتح حيث يلتحم مسار آخر */
    for (const p of railsOf(e)) {
      if (!railLong(p)) continue;
      const { off, piece } = p, u = piece / L3 * e.len, s0 = Math.max(0, p.f * e.len - u / 2), s1 = Math.min(e.len, p.f * e.len + u / 2), k = -off;
      beam(q, e, s0, s1, k, 0.34, 1.1, 0.15, deckM); beam(q, e, s0, s1, k, 0.1, 0.12, 1.14, railM); beam(q, e, s0, s1, k, 0.07, 0.07, 0.9, railM); beam(q, e, s0, Math.min(s1, s0 + 0.1), k, 0.1, 0.5, 0.92, railM);
    }
    mergeStatic(q, new Set()); while (q.children.length) dk.add(q.children[0]);
    if (e.bridge && !e.cable && e.len > 8) for (let s = 6; s < e.len - 3; s += 16) {
      const x = lerp(e.a.x, e.b.x, s / e.len), z = lerp(e.a.z, e.b.z, s / e.len), y = lerp(e.a.y, e.b.y, s / e.len), h = y - terrainH(x, z); if (h < 2.4 || onRoadBelow(x, z, y)) continue;
      cyl(Math.min(1.1, e.w * 0.14), Math.min(1.3, e.w * 0.17), h - 1, deckM, x, y - h / 2 - 0.9, z, dk, 14); box(e.w * 0.9, 0.55, 1.5, deckM, x, y - 1.15, z, dk).rotation.y = ang; addPillar(x, z, Math.min(1.2, e.w * 0.16), y - 2);
    }
  }
  const once = new Set(); const addPillar = (x, z, r, top_) => { const k = (x * 2 | 0) + ',' + (z * 2 | 0); if (!once.has(k)) { once.add(k); gridAdd({ x, z, r, top: top_ }, r + 2.2); } };
  const onRoadBelow = (x, z, y) => { const l = idx.get(ik(Math.floor(x / IC), Math.floor(z / IC))); return [...edgesNear(x, z, 14)].some((e) => { if (e.tunnel || segD(x, z, e) >= halfW(e, sT) + 1.4) return false; return edgeY(e, sT) < y - 1.5; }); };
  const drop = (g, kind) => { scene.remove(g); g.traverse((m) => { if (m.isInstancedMesh) m.dispose(); if (m.geometry && !own.has(m.geometry)) m.geometry.dispose(); if (m.userData && m.userData.tx) { m.material.map.dispose(); m.material.dispose(); } }); void kind; };

  /* بناء تدريجي حول اللاعب: قطعة في كل مرة حتى لا تتقطع الحركة */
  const all = [...tiles.values()];
  const airports = buildAirports(scene, APT, AIRS, { terrainH, addSolid, low });
  W.update = (x, z, budget) => {
    airports.update(x, z, W.airNight);
    let left = budget || 1; const todo = [];
    for (const t of all) {
      const d = Math.hypot(Math.max(0, Math.abs(t.cx - x) - T / 2), Math.max(0, Math.abs(t.cz - z) - T / 2)); t.d = d;
      if (t.base) { t.base.visible = d < VIEW; if (d > VIEW + 500) { if (t.det) { drop(t.det); t.det = null; dropObst(t); } drop(t.base); t.base = null; } } if (t.det) { t.det.visible = d < DET + 120; for (const m of t.parked) m.visible = d < PARK; if (d > DET + 260) { drop(t.det); t.det = null; dropObst(t); W.signals = W.signals.filter((s) => s.t !== t); } }
      if ((!t.base && d < VIEW) || (!t.det && d < DET)) todo.push(t);
    }
    todo.sort((a, b) => a.d - b.d); for (const t of todo) { if (left <= 0) break; if (!t.base) { base(t); left -= 0.5; } if (!t.det && t.d < DET) { detail(t); left -= 1; } }
    poiLabels(x, z);
    for (const s of W.labels) s.visible = Math.hypot(s.position.x - x, s.position.z - z) < s.userData.r;
    return todo.length;
  };
  /* تحضير فوري عند البداية والانتقال */
  W.warm = (x, z) => { for (let i = 0; i < 40; i++) if (!W.update(x, z, 60) || !all.some((t) => (!t.det && t.d < 160) || (!t.base && t.d < 500))) break; };

  buildLandmarks(scene, W, { terrainH, addSolid, quality, EDGES, collide });
  buildGas(scene, { terrainH, addSolid });
  buildShowrooms(scene, { terrainH, addSolid });
  buildPlaces(scene, { terrainH, addSolid, roadDist, nearestRoad });
  POIS.push(buildRose(scene, { terrainH, addSolid }));
  buildScience(scene, W, { terrainH, addSolid, collide, nearestRoad, roadDist });
  const green = std(0x3f7d3a, { roughness: 1 }), stone = std(0xd8c7a3, { roughness: 0.9 }); void green; void stone;
  /* مباني الأماكن العلمية */
  for (const k in PLACES) {
    const p = PLACES[k], y = terrainH(p.x, p.z), c = std(p.color, { roughness: 0.35, metalness: 0.4 }), white = std(0xf1f5f9, { roughness: 0.5 }), dark = std(0x0f2740, { roughness: 0.1, metalness: 0.8 }), g = new THREE.Group(); g.position.set(p.x, y, p.z); scene.add(g);
    if (k === 'hq') { scienceHQ(g, p.color); addSolid(p.x, p.z, 11, 11, 0); }
    else if (k === 'sea') { for (const s of [-1, 1]) box(2, 11, 2, c, s * 6, 5.5, 0, g); box(15, 2, 2.4, c, 0, 11.5, 0, g); const w = new THREE.Mesh(new THREE.PlaneGeometry(10, 9.5), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.45, side: THREE.DoubleSide })); w.position.y = 5; g.add(w); W.portals.sea = w; }
    else { box(22, 9, 16, white, 0, 4.5, 0, g); box(22.4, 2.6, 16.4, dark, 0, 5, 0, g); box(23, 0.7, 17, c, 0, 9.3, 0, g); addSolid(p.x, p.z, 11, 8, 0);
      if (k === 'phys') { for (let i = 0; i < 3; i++) { cyl(2.4, 3.4, 16, std(0xd1d5db), -8 + i * 8, 8, -14, g); addSolid(p.x - 8 + i * 8, p.z - 14, 3, 3, 0); } for (let i = 0; i < 4; i++) { const s = box(4, 0.2, 2.6, dark, -7.5 + i * 5, 10.4, 0, g); s.rotation.x = 0.45; } }
      if (k === 'bio') { const d = ball(4, std(0x86efac, { transparent: true, opacity: 0.7 }), 6, 9.5, 0, g); d.scale.y = 0.7; }
      if (k === 'earth') { for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + (i % 3) * 0.7), std([0x9c8568, 0x4b4b50, 0xc9a27e][i % 3], { flatShading: true })); r.position.set(-16 - (i % 3) * 3, 1, -8 + i * 2.2); g.add(r); } }
      if (k === 'chem') { cyl(0.6, 2.4, 3, std(0x4ade80, { transparent: true, opacity: 0.8, emissive: 0x166534 }), -5, 11, 0, g); cyl(0.6, 0.6, 2, white, -5, 13.4, 0, g); } }
    box(3, 4, 0.3, new THREE.MeshBasicMaterial({ color: p.color }), 0, 2, k === 'hq' ? 14 : 8.15, k === 'sea' ? new THREE.Group() : g);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 100, 16, 1, true), new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide })); beam.position.set(0, 72, k === 'sea' ? 0 : k === 'hq' ? 18 : 12); g.add(beam);
    const s = labelSprite(p.icon + ' ' + L(p.ar, p.en), '#fff', 1.3); s.position.set(0, 16, 0); g.add(s);
  }
  /* أسماء كل المعالم: تُنشأ لافتتها عند الاقتراب وتُحذف عند الابتعاد */
  const near = new Map(); let pAt = null;
  function poiLabels(x, z) {
    if (pAt && Math.hypot(pAt.x - x, pAt.z - z) < 25) return; pAt = { x, z };
    const list = POIS.filter((p) => p.k !== 'hood' && Math.hypot(p.x - x, p.z - z) < 150).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).slice(0, low ? 6 : 12);
    const keep = new Set(list);
    for (const [p, s] of near) if (!keep.has(p)) { scene.remove(s); s.material.map.dispose(); s.material.dispose(); near.delete(p); }
    for (const p of list) if (!near.has(p)) {
      /* لا نكرر اسم معلم له لافتة أصلية بقربه */
      if (W.labels.some((l) => Math.hypot(l.position.x - p.x, l.position.z - p.z) < 45)) continue;
      const s = labelSprite(POI_ICON[p.k] + ' ' + poiName(p), '#e0f2fe', 0.85); s.position.set(p.x, terrainH(p.x, p.z) + 13, p.z); scene.add(s); near.set(p, s);
    }
  }
  /* جبال بعيدة تتلوّن بلون الأفق */
  { const far = new THREE.Group(); scene.add(far); W.far = far;
    [[2700, 90, 0.72], [2900, 170, 0.86]].forEach(([rad, hh, mix], layer) => { const v = [], M = 160, topY = (i) => 130 + hh * (0.45 + 0.3 * Math.sin(i * 0.37 + layer * 2) + 0.25 * Math.sin(i * 0.11 + layer)), F = (i) => topY(i % M); for (let i = 0; i < M; i++) { const a = i / M * 6.2832, b = (i + 1) / M * 6.2832, p = [Math.cos(a) * rad, -200, Math.sin(a) * rad], q = [Math.cos(b) * rad, -200, Math.sin(b) * rad], pt = [p[0], F(i), p[2]], qt = [q[0], F(i + 1), q[2]]; v.push(...p, ...q, ...qt, ...p, ...qt, ...pt); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const m = new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide }), q = new THREE.Mesh(g, m); q.frustumCulled = false; far.add(q); W.farMats.push({ m, mix, base: 0x8d8070 }); }); }
  { const h = new THREE.Group(), navy = std(0x1e3a8a, { metalness: 0.7, roughness: 0.25 }), glass = std(0x0c1826, { metalness: 0.95, roughness: 0.05 }), dark = std(0x111827, { roughness: 0.5 });
    ball(1.5, navy, 0, 0, 0, h).scale.set(0.9, 0.85, 1.55); ball(1.05, glass, 0, 0.12, 1.45, h).scale.set(0.9, 0.85, 1.1);
    const tail = cyl(0.14, 0.4, 4.2, navy, 0, 0.25, -3.6, h, 10); tail.rotation.x = -Math.PI / 2; box(0.1, 1.3, 0.7, navy, 0, 0.75, -5.6, h); cyl(0.12, 0.12, 0.6, dark, 0, 1.4, 0, h, 8);
    for (const s of [-1, 1]) { box(0.1, 0.1, 3.2, dark, s * 1.05, -1.6, 0.2, h); for (const z of [-0.6, 0.9]) box(0.07, 0.7, 0.07, dark, s * 0.85, -1.25, z, h); }
    const rotor = new THREE.Group(); rotor.position.y = 1.75; box(9, 0.04, 0.26, dark, 0, 0, 0, rotor); box(0.26, 0.04, 9, dark, 0, 0, 0, rotor); h.add(rotor); scene.add(h);
    W.heli = { g: h, rotor, cx: PLACES.hq.x, cz: PLACES.hq.z, y: terrainH(PLACES.hq.x, PLACES.hq.z) + 125 }; }
  return W;
}
/* إحدى حالتي الإشارة: محور 0 أخضر ثم محور 1 */
export function signalGreen(sig, axis, t) { const p = (t + sig.phase) % 16; return axis === 0 ? p < 7 : p >= 8 && p < 15; }

/* مقر مدينة العلوم: طوابق زجاجية منحنية وحلقات مضيئة وقبة */
function scienceHQ(g, color) {
  const white = std(0xf1f5f9, { roughness: 0.35, metalness: 0.25 }), glass = std(0x3f7fb5, { roughness: 0.05, metalness: 0.95, envMapIntensity: 1.6 }), led = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x38bdf8).multiplyScalar(2.4) });
  const disc = (r, h, y, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 56), mat); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const ring = (r, y, mat, t = 0.14) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 72), mat); m.rotation.x = Math.PI / 2; m.position.y = y; g.add(m); };
  disc(14.4, 0.5, 0.25, white);
  [[13, 0.5], [11.8, 4.7], [10.4, 8.9]].forEach(([r, y], i) => {
    const prof = []; for (let j = 0; j <= 8; j++) { const t = j / 8; prof.push(new THREE.Vector2(r - 0.9 + Math.sin(t * Math.PI) * 0.7, t * 3.4)); }
    const w = new THREE.Mesh(new THREE.LatheGeometry(prof, 56), glass); w.position.y = y; g.add(w);
    for (let m = 0; m < 28; m++) { const a = m / 28 * 6.2832, f = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.4, 0.12), white); f.position.set(Math.cos(a) * (r - 0.28), y + 1.7, Math.sin(a) * (r - 0.28)); f.rotation.y = -a; g.add(f); }
    disc(r + 0.3, 0.8, y + 3.8, white); ring(r + 0.34, y + 3.8, led, 0.09 + (i === 2 ? 0.08 : 0));
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), std(0x7dd3fc, { transparent: true, opacity: 0.55, metalness: 0.9, roughness: 0.04 })); dome.position.y = 13.1; g.add(dome);
  for (let m = 0; m < 6; m++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(7.62, 0.07, 6, 40, Math.PI), white); rib.position.y = 13.1; rib.rotation.y = m * Math.PI / 6; g.add(rib); }
  /* نموذج ذرّة فوق القبة */
  const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.8, 20, 14), new THREE.MeshBasicMaterial({ color })); nuc.position.y = 23.4; g.add(nuc);
  for (let m = 0; m < 3; m++) { const o = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.08, 6, 60), led); o.position.y = 23.4; o.rotation.set(Math.PI / 2 + 0.5, m * Math.PI / 3, 0, 'YXZ'); g.add(o); }
  const sign = canvasTex(1024, 160, (c) => { c.fillStyle = '#0b1530'; c.fillRect(0, 0, 1024, 160); c.fillStyle = '#e0f2fe'; c.font = 'bold 78px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VLab · SCIENCE CITY', 512, 84); });
  mergeStatic(g, new Set());
  const s = new THREE.Mesh(new THREE.PlaneGeometry(11, 1.72), new THREE.MeshBasicMaterial({ map: sign })); s.position.set(0, 5.3, 13.9); g.add(s);
}
