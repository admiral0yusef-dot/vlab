/* جسر عبدون: سطح واحد متصل — مسربان بعرض ثابت لا يتراكبان، جزيرة خرسانية بالوسط، وممشى بدرابزين على الجهتين */
const geo = (lat, lon) => [(lon - 35.91) * 47244, -(lat - 31.98) * 55450];
const [X0, Z0] = geo(31.95322, 35.89605), [X1, Z1] = geo(31.94993, 35.89299), LEN = Math.hypot(X1 - X0, Z1 - Z0);
const UX = (X1 - X0) / LEN, UZ = (Z1 - Z0) / LEN, NX = -UZ, NZ = UX;
const CHAIN_A = [51135, 51134, 51133, 51132, 51131, 51130, 51129, 51128, 51127, 51126];
const CHAIN_B = [50323, 51117, 51118, 51119, 51120, 51121, 51122, 51123, 51124, 51125];
export const AB = { W: 9, D: 10.4, S0: 2, S1: 204, IN: 0.7, ROAD: 9.7, WALK: 12.1, TOP: 0.56 };
const along = (x, z) => (x - X0) * UX + (z - Z0) * UZ, across = (x, z) => (x - X0) * NX + (z - Z0) * NZ;
const interp = (L, s) => { if (s <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (s <= L[i][0]) { const [s0, v0] = L[i - 1], [s1, v1] = L[i]; return v0 + (v1 - v0) * (s - s0) / (s1 - s0 || 1); } return L[L.length - 1][1]; };
const yAt = (s, o) => interp(YL[o < 0 ? 0 : 1], s);
const smooth = (f, s, k) => { let a = 0, w = 0; for (let d = -2 * k; d <= 2 * k; d += 3) { const g = Math.exp(-(d * d) / (2 * k * k)); a += f(s + d) * g; w += g; } return a / w; };
let CL = [], YL = [], nodes = [null, null], ready = false;
const table = (f) => { const t = []; for (let s = -12; s <= LEN + 30; s += 2) t.push([s, f(s)]); return t; };
export function abShape(EDGES, NODES) {
  const byId = new Map(); for (const e of EDGES) { byId.set(e.a.i, e.a); byId.set(e.b.i, e.b); }
  const A = CHAIN_A.map((i) => byId.get(i)), B = CHAIN_B.map((i) => byId.get(i)); if (A.includes(undefined) || B.includes(undefined)) return;
  const prof = (c) => c.map((n) => [along(n.x, n.z), across(n.x, n.z)]).sort((p, q) => p[0] - q[0]);
  const pa = prof(A), pb = prof(B), mid = (s) => (interp(pa, s) + interp(pb, s)) / 2;
  CL = table((s) => smooth(mid, s, 14)); nodes = [A, B]; ready = true;
  const moved = new Set();
  [A, B].forEach((c, k) => c.forEach((n) => { const s = along(n.x, n.z), o = interp(CL, s) + (k ? 1 : -1) * AB.D / 2; n.x = X0 + UX * s + NX * o; n.z = Z0 + UZ * s + NZ * o; moved.add(n); }));
  const inA = new Set(A), inB = new Set(B);
  for (const e of EDGES) { if (moved.has(e.a) || moved.has(e.b)) e.len = Math.hypot(e.b.x - e.a.x, e.b.z - e.a.z); if ((inA.has(e.a) && inA.has(e.b)) || (inB.has(e.a) && inB.has(e.b))) { e.ab = true; e.w = AB.W; } }
  split(EDGES, NODES);
}
/* نقاط كثيرة على المنحنى حتى يطابق الإسفلتُ حافةَ الممشى تماماً */
function split(EDGES, NODES) {
  for (let i = EDGES.length - 1; i >= 0; i--) {
    const e = EDGES[i]; if (!e.ab) continue; const n = Math.ceil(e.len / 8); if (n < 2) continue;
    const k = nodes[0].includes(e.a) ? 0 : 1, sa = along(e.a.x, e.a.z), sb = along(e.b.x, e.b.z);
    EDGES.splice(i, 1); e.a.e.splice(e.a.e.indexOf(e), 1); e.b.e.splice(e.b.e.indexOf(e), 1);
    let prev = e.a;
    for (let j = 1; j <= n; j++) {
      let m = e.b;
      if (j < n) { const t = j / n, s = sa + (sb - sa) * t, o = interp(CL, s) + (k ? 1 : -1) * AB.D / 2; m = { i: NODES.length, x: X0 + UX * s + NX * o, z: Z0 + UZ * s + NZ * o, off: e.a.off + (e.b.off - e.a.off) * t, y: e.a.y + (e.b.y - e.a.y) * t, e: [] }; NODES.push(m); nodes[k].push(m); }
      const E = { ...e, a: prev, b: m, len: Math.hypot(m.x - prev.x, m.z - prev.z) }; EDGES.push(E); prev.e.push(E); m.e.push(E); prev = m;
    }
  }
}
/* ارتفاع واحد للمسربين عند كل مقطع، بلا درجات بينهما */
export function abLevel(terrainH) {
  if (!ready) return;
  const prof = (c) => c.map((n) => [along(n.x, n.z), n.off > 0.3 ? n.y : terrainH(n.x, n.z)]).sort((p, q) => p[0] - q[0]);
  const pa = prof(nodes[0]), pb = prof(nodes[1]); YL = table((s) => smooth((q) => Math.max(interp(pa, q), interp(pb, q)), s, 12));
  for (const c of nodes) for (const n of c) { n.y = Math.max(interp(YL, along(n.x, n.z)), terrainH(n.x, n.z)); n.off = n.y - terrainH(n.x, n.z); }
  /* ارتفاع كل جهة = ارتفاع أسفلتها نفسه، حتى لا يعلو الإسفلت على الممشى */
  YL = nodes.map((c) => c.map((n) => [along(n.x, n.z), n.y]).sort((p, q) => p[0] - q[0]));
}
/* نقطة على السطح: s على طول الجسر و o بُعدها عن محوره */
export function abPoint(s, o) { const c = interp(CL, s) + o; return { x: X0 + UX * s + NX * c, z: Z0 + UZ * s + NZ * c, y: yAt(s, o || -1) }; }
export function abLoc(x, z) { if (!ready) return null; const s = along(x, z); if (s < AB.S0 || s > AB.S1) return null; const o = across(x, z) - interp(CL, s); return Math.abs(o) > 16 ? null : { s, o, y: yAt(s, o) }; }
/* سطح الممشى تحت الواقف */
export function abWalk(x, z) { const q = abLoc(x, z); return q && Math.abs(q.o) > AB.ROAD - 0.15 && Math.abs(q.o) < AB.WALK + 0.2 ? q.y + AB.TOP : null; }
/* الدرابزين يمنع السقوط، والجزيرة تمنع السيارة من القطع للمسرب المعاكس */
export function abClamp(p, r, car) {
  const q = abLoc(p.x, p.z); if (!q || p.y < q.y - 1.2 || p.y > q.y + 4) return 0;
  const side = q.o < 0 ? -1 : 1, a = Math.abs(q.o), max = (car ? AB.ROAD : AB.WALK - 0.1) - r, min = car ? AB.IN + r : 0;
  const to = a > max ? max : a < min ? min : a; if (to === a) return 0;
  const d = side * to - q.o; p.x += NX * d; p.z += NZ * d; return d > 0 ? 1 : -1;
}
export const AB_NORMAL = [NX, NZ];
