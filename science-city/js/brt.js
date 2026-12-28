/* الباص سريع التردد: خطّان من صويلح (إلى رأس العين، وإلى المحطة) يلتقيان في المدينة الرياضية.
   المحطات بمواقع تقريبية، والمسار يتبع شوارع الخريطة بينها. المسرب مدهون بلا حواجز حتى لا يصطدم به أحد. */
import { THREE, S, L, std, labelSprite } from './core.js';
import { geo } from './data.js';
import { route, groundY, sidewalk, nearestRoad, roadDist, collide } from './world.js';

const ST = {
  sweileh: ['صويلح', 'Sweileh', 32.0233, 35.8430], uj: ['الجامعة الأردنية', 'University of Jordan', 32.0125, 35.8705],
  sports: ['المدينة الرياضية', 'Sports City', 31.9853, 35.9040], interior: ['دوار الداخلية', 'Interior Circle', 31.9645, 35.9105],
  ras: ['رأس العين', 'Ras Al-Ain', 31.9450, 35.9220], tariq: ['طارق', 'Tariq', 31.9925, 35.9390], mahatta: ['المحطة', 'Al-Mahatta', 31.9600, 35.9540]
};
const LINES = [{ color: 0xd32f2f, stops: ['sweileh', 'uj', 'sports', 'interior', 'ras'] }, { color: 0xd32f2f, stops: ['sports', 'tariq', 'mahatta'] }];

export const stations = Object.entries(ST).map(([id, [ar, en, lat, lon]]) => { const [x, z] = geo(lat, lon); return { id, ar, en, rx: x, rz: z, x, z, g: null }; });
export const paths = []; /* مسار كل خط كنقاط [x,z] */
const buses = [];

function build(line) {
  const pts = [];
  for (let i = 0; i + 1 < line.stops.length; i++) {
    const a = stations.find((s) => s.id === line.stops[i]), b = stations.find((s) => s.id === line.stops[i + 1]);
    const p = route(a.rx, a.rz, b.rx, b.rz); if (!p) continue;
    for (const q of p.slice(1, -1)) { const last = pts[pts.length - 1]; if (!last || Math.hypot(q[0] - last[0], q[1] - last[1]) > 1.5) pts.push(q); }
  }
  return pts;
}
/* شريط المسرب مقطّعاً إلى أجزاء حتى لا يُرسم البعيد */
function lane(scene, pts, color) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.85, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const edge = new THREE.MeshBasicMaterial({ color: 0xf5f5f4, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  let P = [], E = [], len = 0;
  const flush = () => {
    for (const [arr, m] of [[P, mat], [E, edge]]) { if (!arr.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.computeVertexNormals(); g.computeBoundingSphere(); scene.add(new THREE.Mesh(g, m)); }
    P = []; E = []; len = 0;
  };
  const quad = (arr, ax, az, bx, bz, nx, nz, o0, o1, up) => {
    const v = (x, z, o) => [x + nx * o, groundY(x, z) + up, z + nz * o];
    const a = v(ax, az, o0), b = v(bx, bz, o0), c = v(bx, bz, o1), d = v(ax, az, o1);
    arr.push(...a, ...c, ...b, ...a, ...d, ...c);
  };
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], d = Math.hypot(bx - ax, bz - az); if (d < 0.5) continue;
    const nx = -(bz - az) / d, nz = (bx - ax) / d, n = Math.ceil(d / 6);
    for (let k = 0; k < n; k++) {
      const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, x1 = ax + (bx - ax) * (k + 1) / n, z1 = az + (bz - az) * (k + 1) / n;
      quad(P, x0, z0, x1, z1, nx, nz, -1.3, 1.3, 0.09);
      for (const o of [-1.45, 1.3]) quad(E, x0, z0, x1, z1, nx, nz, o, o + 0.15, 0.1);
      len += d / n;
    }
    if (len > 250) flush();
  }
  flush();
}
function shelter(scene, s) {
  let p = null;
  for (let ring = 0; ring < 14 && !p; ring++) for (let k = 0; k < (ring ? 10 : 1) && !p; k++) { const a = k * 0.628 + ring, q = sidewalk(s.rx + Math.cos(a) * ring * 5, s.rz + Math.sin(a) * ring * 5); if (roadDist(q.x, q.z) > 0.35 && !collide({ x: q.x, z: q.z }, 1)) p = q; }
  if (!p) p = sidewalk(s.rx, s.rz);
  const r = nearestRoad(p.x, p.z); s.x = p.x; s.z = p.z;
  const g = new THREE.Group(); g.position.set(p.x, groundY(p.x, p.z), p.z); g.rotation.y = Math.atan2(r.x - p.x, r.z - p.z);
  const add = (geo_, m, x, y, z) => { const o = new THREE.Mesh(geo_, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const steel = std(0x475569, { metalness: 0.6, roughness: 0.4 }), glass = new THREE.MeshStandardMaterial({ color: 0x9fd3f5, transparent: true, opacity: 0.35, roughness: 0.1 });
  add(new THREE.BoxGeometry(4.4, 0.12, 1.5), std(0x1f6fb2), 0, 2.65, -0.45); add(new THREE.BoxGeometry(4.3, 1.9, 0.05), glass, 0, 1.25, -1.1);
  for (const x of [-2.05, 0, 2.05]) add(new THREE.CylinderGeometry(0.05, 0.05, 2.65, 8), steel, x, 1.32, -1.1);
  add(new THREE.BoxGeometry(2.6, 0.1, 0.45), std(0xcbd5e1), 0, 0.5, -0.82);
  const sign = labelSprite(L('الباص السريع — ', 'BRT — ') + L(s.ar, s.en), '#fecaca', 0.55); sign.position.set(0, 3.3, -0.4); g.add(sign);
  scene.add(g); s.g = g;
}
/* باص طويل أبيض بمقدمة زرقاء وشريط شبابيك داكن */
function busModel() {
  const g = new THREE.Group(), white = std(0xf1f5f9, { roughness: 0.35 }), blue = std(0x3aa0e0, { roughness: 0.35 }), dark = std(0x0f172a, { roughness: 0.15, metalness: 0.6 }), tyre = std(0x111111, { roughness: 0.9 });
  const add = (geo_, m, x, y, z) => { const o = new THREE.Mesh(geo_, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  add(B(2.3, 1.05, 9.6), white, 0, 1.0, 0); add(B(2.28, 0.95, 9.5), dark, 0, 2.0, 0); add(B(2.3, 0.35, 9.6), white, 0, 2.65, 0); add(B(1.6, 0.22, 3.2), white, 0, 2.93, -1.5);
  add(B(2.34, 0.6, 0.5), blue, 0, 0.78, 4.6); add(B(2.33, 0.12, 9.62), blue, 0, 1.3, 0); add(B(2.1, 1.5, 0.08), dark, 0, 1.9, 4.82);
  for (const z of [-3, -0.2, 2.6]) add(B(0.06, 2.1, 0.06), white, 1.16, 1.55, z);
  for (const x of [-0.75, 0.75]) add(B(0.35, 0.18, 0.06), new THREE.MeshBasicMaterial({ color: 0xfff7d6 }), x, 0.75, 4.87);
  const w = new THREE.CylinderGeometry(0.5, 0.5, 0.32, 16); w.rotateZ(Math.PI / 2);
  for (const x of [-1.08, 1.08]) for (const z of [3.2, -3.0]) add(w, tyre, x, 0.5, z);
  return g;
}
export function initBrt(scene) {
  for (const s of stations) shelter(scene, s);
  for (const l of LINES) {
    const pts = build(l); if (pts.length < 2) continue;
    paths.push(pts); lane(scene, pts, l.color);
    const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    for (let k = 0; k < 3; k++) { const g = busModel(); g.visible = false; scene.add(g); buses.push({ g, pts, at, s: at[at.length - 1] * (k + 0.5) / 3, dir: k % 2 ? -1 : 1 }); }
  }
}
/* الباصات تمشي ذهاباً وإياباً على مسربها، على يمين المسار */
export function updateBrt(dt, p) {
  for (const b of buses) {
    const total = b.at[b.at.length - 1]; b.s += b.dir * 9 * dt; if (b.s > total) { b.s = total; b.dir = -1; } if (b.s < 0) { b.s = 0; b.dir = 1; }
    let i = 1; while (i < b.at.length - 1 && b.at[i] < b.s) i++;
    const [ax, az] = b.pts[i - 1], [bx, bz] = b.pts[i], d = b.at[i] - b.at[i - 1] || 1, k = (b.s - b.at[i - 1]) / d;
    const fx = (bx - ax) / d * b.dir, fz = (bz - az) / d * b.dir, x = ax + (bx - ax) * k - fz * 1.25, z = az + (bz - az) * k + fx * 1.25;
    const near = Math.hypot(p.x - x, p.z - z) < 320; b.g.visible = near;
    if (near) { /* العجلات على الإسفلت: الميل من ارتفاع المحورين */
      const hF = groundY(x + fx * 3.2, z + fz * 3.2) + 0.3, hR = groundY(x - fx * 3, z - fz * 3) + 0.3;
      b.g.rotation.order = 'YXZ'; b.g.position.set(x, hR + (hF - hR) * 3 / 6.2, z); b.g.rotation.y = Math.atan2(fx, fz); b.g.rotation.x = Math.atan2(hR - hF, 6.2); }
  }
  for (const s of stations) if (s.g) s.g.visible = Math.hypot(p.x - s.x, p.z - s.z) < 260;
}
export const nearStation = (p, r) => stations.find((s) => s.g && Math.hypot(p.x - s.x, p.z - s.z) < (r || 4.5));
export const stationName = (s) => (S.lang === 'en' ? s.en : s.ar);
