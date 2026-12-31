/* كبسولة للشخصية وصندوق لكل مبنى: فحص في كل خطوة فيزياء بخطوات صغيرة، انزلاق على الحائط، ووقوف على الأسطح. المفتاح 5 يعرض الخطوط. */
import * as THREE from '../lib/three.module.min.js';
import { solidsNear, terrainH, groundY, roadDist } from './world.js';

export const R = 0.35, H = 1.8;
const STEP = 0.25, SUB = R * 0.5, PARAPET = 0.55, EDGE = 0.15;
let contact = null, contactT = 0, now = 0;

/* صندوق المبنى: السطح من ارتفاعه المرسوم، وغرفة الدرج فوق السطح صندوق مستقل. المعالم بلا ارتفاع معروف = حائط كامل */
function boxesAt(x, z) {
  const out = [];
  for (const o of solidsNear(x, z)) {
    if (o.r) { out.push(o); continue; }
    const b = o.b;
    if (!b) { out.push(o); o.y1 = o.y1 === undefined ? Infinity : o.y1; continue; }
    o.y1 = (b.y !== undefined ? b.y : terrainH(b.x, b.z)) + b.h; o.para = Math.min(b.w, b.d) > 4; out.push(o);
    if (o.para && b.lv > 2 && b.s < 0.75) {
      const lx = b.w * 0.22, lz = -b.d * 0.2;
      out.push({ x: o.x + lx * o.c + lz * o.s, z: o.z - lx * o.s + lz * o.c, hw: 1.4, hd: 1.3, c: o.c, s: o.s, y0: o.y1 - 0.1, y1: o.y1 + 2.3, house: true });
    }
  }
  return out;
}
const local = (o, x, z) => { const dx = x - o.x, dz = z - o.z; return [dx * o.c - dz * o.s, dx * o.s + dz * o.c]; };
const world = (o, lx, lz) => [o.x + lx * o.c + lz * o.s, o.z - lx * o.s + lz * o.c];

/* مقدار دخول الكبسولة في الصندوق من الجنب: null أو {d, nx, nz} بإحداثيات العالم */
function wall(o, p, bridge) {
  if (o.r) { if (o.top !== undefined && p.y > o.top) return null; const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), m = o.r + R; return d < m && d > 1e-4 ? { d: m - d, nx: dx / d, nz: dz / d } : null; }
  if (p.y >= o.y1 - STEP || (o.y0 !== undefined && p.y + H <= o.y0)) return null;
  if (o.y1 === Infinity && (bridge || roadDist(p.x, p.z) < -0.5)) return null; /* فوق الجسر أو داخل الإسفلت: لا حيطان مخفية */
  const [lx, lz] = local(o, p.x, p.z), cx = Math.max(-o.hw, Math.min(o.hw, lx)), cz = Math.max(-o.hd, Math.min(o.hd, lz));
  let nx = lx - cx, nz = lz - cz, d = Math.hypot(nx, nz), depth;
  if (d >= R) return null;
  if (d > 1e-5) { depth = R - d; nx /= d; nz /= d; }
  else if (o.hw - Math.abs(lx) < o.hd - Math.abs(lz)) { nx = Math.sign(lx || 1); nz = 0; depth = o.hw - Math.abs(lx) + R; }
  else { nx = 0; nz = Math.sign(lz || 1); depth = o.hd - Math.abs(lz) + R; }
  return { d: depth, nx: nx * o.c + nz * o.s, nz: -nx * o.s + nz * o.c };
}

/* يدفع الكبسولة خارج الحيطان على العمودي، ويشيل من السرعة الجزء الداخل في الحائط */
function resolve(p, v, boxes, bridge) {
  for (let pass = 0; pass < 4; pass++) {
    let hit = false;
    for (const o of boxes) {
      const w = wall(o, p, bridge); if (!w || w.d < 1e-4) continue; hit = true;
      p.x += w.nx * (w.d + 1e-4); p.z += w.nz * (w.d + 1e-4);
      const into = v.x * w.nx + v.z * w.nz; if (into < 0) { v.x -= w.nx * into; v.z -= w.nz * into; }
      contact = [p.x - w.nx * R, p.y + 0.9, p.z - w.nz * R]; contactT = now;
    }
    if (!hit) return true;
  }
  return false;
}
/* أعلى سطح تحت القدمين */
function roofUnder(p, boxes) {
  let top = -Infinity;
  for (const o of boxes) {
    if (o.r || !isFinite(o.y1) || p.y < o.y1 - STEP || o.y1 <= top) continue;
    const [lx, lz] = local(o, p.x, p.z);
    if (Math.abs(lx) < o.hw + R * 0.4 && Math.abs(lz) < o.hd + R * 0.4) top = o.y1;
  }
  return top;
}
/* حاجز السطح (التصوينة): يمنع المشي من خلاله، والقفز فوقه مسموح */
function parapet(p, from, boxes) {
  for (const o of boxes) {
    if (!o.para || Math.abs(from.y - o.y1) > PARAPET - 0.05 || p.y > o.y1 + PARAPET - 0.05) continue;
    const [fx, fz] = local(o, from.x, from.z), a = o.hw - EDGE, b = o.hd - EDGE;
    if (Math.abs(fx) > a + 0.01 || Math.abs(fz) > b + 0.01) continue;
    const [lx, lz] = local(o, p.x, p.z), cx = Math.max(-a, Math.min(a, lx)), cz = Math.max(-b, Math.min(b, lz));
    if (cx !== lx || cz !== lz) { [p.x, p.z] = world(o, cx, cz); contact = [p.x, o.y1 + 0.4, p.z]; contactT = now; }
  }
}

/* خطوة المشي كاملة. from: مكان اللاعب قبل الخطوة، to: المكان المطلوب أفقياً. ترجع أرضية اللاعب الحالية */
export function moveCapsule(p, from, to, player, dt, gravity, extra) {
  now += dt;
  const v = { x: (to.x - from.x) / (dt || 1), z: (to.z - from.z) / (dt || 1) };
  const n = Math.min(120, Math.max(1, Math.ceil(Math.max(Math.hypot(v.x, v.z), Math.abs(player.vy) + gravity * dt) * dt / SUB))), h = dt / n;
  p.set(from.x, from.y, from.z);
  let floor = 0;
  for (let i = 0; i < n; i++) {
    const prev = { x: p.x, y: p.y, z: p.z };
    p.x += v.x * h; p.z += v.z * h;
    player.vy -= gravity * h; p.y += player.vy * h;
    if (i === n - 1 && extra) extra(p); /* سيارات وأشجار وحدود الخريطة، قبل فحص الحيطان */
    const boxes = boxesAt(p.x, p.z), gy = groundY(p.x, p.z, p.y), bridge = gy - terrainH(p.x, p.z) > 2;
    parapet(p, prev, boxes);
    if (!resolve(p, v, boxes, bridge)) { p.x = prev.x; p.z = prev.z; } /* محشور بين حائطين: ارجع لآخر مكان سليم */
    floor = Math.max(groundY(p.x, p.z, p.y) + 0.3, roofUnder(p, boxes));
    if (p.y <= floor) { p.y = floor; player.vy = 0; }
  }
  return floor;
}

/* ---------- عرض المفتاح 5 ---------- */
let view = null, left = 0, capLines, dot, boxLines;
export function showCapsule(scene) {
  if (!view) {
    view = new THREE.Group();
    const mat = (c) => new THREE.LineBasicMaterial({ color: c, depthTest: false, transparent: true, toneMapped: false, fog: false });
    capLines = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CapsuleGeometry(R, H - 2 * R, 4, 12), 1), mat(0x39ff7a));
    boxLines = new THREE.LineSegments(new THREE.BufferGeometry(), mat(0x39d5ff));
    dot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2d55, depthTest: false, transparent: true, toneMapped: false, fog: false }));
    for (const o of [capLines, boxLines, dot]) { o.renderOrder = 999; o.frustumCulled = false; view.add(o); }
    scene.add(view);
  }
  left = 4; view.visible = true; view.userData.dirty = true;
}
export function updateCapsuleView(p, dt) {
  if (!view || !view.visible) return;
  if ((left -= dt) <= 0) { view.visible = false; return; }
  capLines.position.set(p.x, p.y + H / 2, p.z);
  dot.visible = !!contact && now - contactT < 0.3 && Math.floor(left * 8) % 2 === 0; if (contact) dot.position.set(...contact);
  if (!view.userData.dirty && Math.hypot(p.x - view.userData.x, p.z - view.userData.z) < 2) return;
  Object.assign(view.userData, { dirty: false, x: p.x, z: p.z });
  const pts = [], seen = new Set();
  for (const [dx, dz] of [[0, 0], [12, 0], [-12, 0], [0, 12], [0, -12]]) for (const o of boxesAt(p.x + dx, p.z + dz)) {
    if (o.r) continue; const key = o.x.toFixed(1) + ',' + o.z.toFixed(1) + ',' + o.hw.toFixed(1);
    if (seen.has(key) || Math.hypot(o.x - p.x, o.z - p.z) > 18 + Math.hypot(o.hw, o.hd)) continue; seen.add(key);
    const y0 = o.y0 !== undefined ? o.y0 : terrainH(o.x, o.z), y1 = isFinite(o.y1) ? o.y1 : y0 + 14;
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => world(o, u * o.hw, w * o.hd));
    for (let i = 0; i < 4; i++) { const [ax, az] = c[i], [bx, bz] = c[(i + 1) % 4]; pts.push(ax, y0, az, bx, y0, bz, ax, y1, az, bx, y1, bz, ax, y0, az, ax, y1, az); }
  }
  boxLines.geometry.dispose(); boxLines.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
}
