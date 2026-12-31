/* المركبات: حركة السير، فيزياء الصدمات، أخذ أي سيارة والنزول منها، ردّة فعل السائقين،
   شرطة السير، المشاة، أغراض الرصيف التي تتكسر، والجزيئات. لا دهس ولا أسلحة: المشاة يبتعدون دائماً. */
import { THREE, S, save, L, clamp, lerp, angLerp, rng, labelSprite } from './core.js';
import { terrainH, groundY, roadY, edgeY, edgesNear, nearestRoad, roadDist, collide, signalGreen, obstacles, takeParked, shake, smash, animateShakes, BOUNDS, roundAt, deckUnder, deckNear, surfY } from './world.js';
import { makeCar, setDriver, openDoor, dentCar, repairCar, ownLights, spec, GB, bodyMat, setCarNight, setCarQuality, setDetail, useHi } from './cars.js';
import { makePerson, drive, preload } from './people.js';
import { area, geo } from './data.js';
import { sfx, voice, line, speak, impact, scrape, siren, engine, skid, drifting, carHorn, policeShout, airHorn, trafficSound, airBrakeSound } from './audio.js';
import { driveStep, newState, physOf, newScore, scoreStep } from './drive.js';
import { UI } from './ui.js';
import { driverFor, roadSpeed, lanes, idm, density, trafficCount, makeGrid, gapTo, lightState, mustStop, curveSpeed } from './traffic.js';
import { createTrafficFx } from './trafficfx.js';
import { pushSnap, samplePeer } from './sync.js';
import { AB, abLoc, abClamp, AB_NORMAL } from './abdoun.js';

const R = rng(99);
const fwd = (a) => [Math.sin(a), Math.cos(a)], lft = (a) => [Math.cos(a), -Math.sin(a)];
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const weigh = (list, r) => { let t = (r === undefined ? R() : r) * list.reduce((a, b) => a + b[1], 0); for (const [v, w] of list) if ((t -= w) <= 0) return v; return list[0][0]; };
const PEOPLE = ['thobe', 'm1', 'm2', 'f1', 'hj'], DRIVER_BODY = ['m1', 'thobe', 'hj', 'yousef', 'm2'];
const KINDS = [['sedan', 28], ['hybrid', 20], ['taxi', 14], ['suv', 9], ['pickup', 9], ['x4', 6], ['servees', 6], ['ev', 5], ['coaster', 3], ['hatch', 14], ['evx', 9], ['lux', 6], ['box4', 5], ['bigsuv', 5], ['muscle', 3], ['evpick', 3], ['super', 1], ['prius', 16], ['lc70', 7], ['cyber', 1], ['p911', 2]];
const COLORS = [[0xf4f4f2, 40], [0xc3c7cc, 18], [0x14161a, 14], [0x6e747c, 12], [0x8e1b1b, 6], [0x1d3f72, 6], [0xc9b892, 4]];
/* [السرعة القصوى، التسارع، الفرملة، التماسك الجانبي، حدة المقود] */
const STATS = { p911: [44, 15, 23, 11, 1.1], lc70: [29, 9, 20, 9, 0.85], cyber: [36, 14, 20, 9, 0.85], prius: [29, 10], lux: [40, 12, 24, 11, 0.95], hatch: [27, 10.5, 23, 11, 1.12], box4: [31, 10, 19, 9, 0.85], bigsuv: [32, 10, 19, 8.5, 0.82], muscle: [44, 15, 21, 7, 1], super: [55, 20, 30, 14, 1.12], evx: [34, 13, 24, 10.5, 1], evpick: [35, 14, 20, 9, 0.85], citybus: [20, 4.5, 14, 9, 0.7], sedan: [30, 10], hybrid: [29, 10], taxi: [30, 10], servees: [29, 9.5], suv: [29, 9.5], x4: [30, 10], pickup: [28, 9], ev: [33, 13], coaster: [22, 6], police: [36, 13], sport: [42, 15], van: [27, 8], rescue: [34, 12], rover: [31, 11], ambulance: [34, 12], race: [52, 19], tank: [14, 7] };
const NAME = { ambulance: ['الإسعاف', 'ambulance'], race: ['سيارة السباق', 'race car'], tank: ['الدبابة', 'tank'], police: ['سيارة الشرطة', 'police car'], sedan: ['السيارة', 'car'], hybrid: ['سيارة الهايبرد', 'hybrid'], prius: ['الهايبرد', 'hybrid'], lc70: ['الشاص', 'pickup'], cyber: ['البيك أب الكهربائي', 'electric pickup'], p911: ['السيارة الرياضية', 'sports car'], ev: ['الكهربائية', 'electric car'], suv: ['الجيب', 'SUV'], x4: ['الجيب', '4x4'], pickup: ['البيك أب', 'pickup'], taxi: ['التكسي', 'taxi'], servees: ['السرفيس', 'service taxi'], coaster: ['الكوستر', 'minibus'], police: ['سيارة الشرطة', 'police car'], van: ['الفان', 'van'], sport: ['الرياضية', 'sports car'], rescue: ['سيارة الإنقاذ', 'rescue'], rover: ['المركبة', 'rover'] };

let E = null, Q = null;
export const vehicles = [], peds = [];
let own = null, seq = null, police = null;

/* ---------- المركبة ---------- */
function veh(type, color, o) {
  const s = spec(type), m = makeCar(type, color, o && o.own, o && o.driver);
  E.scene.add(m);
  const st = STATS[type] || STATS.sedan;
  const v = Object.assign({ m, type, color, x: 0, y: 0, z: 0, yaw: 0, vx: 0, vz: 0, w: 0, mass: s.mass, I: s.mass * (s.L * s.L * 4 + s.W * s.W) / 12, L: s.L, W: m.userData.W || s.W, seat: m.userData.seat, top: st[0], acc: st[1], brk: st[2] || 22, grip: st[3] || 10, turn: st[4] || 1, state: 'parked', own: false, driver: -1, ai: null, stopT: 0, hitT: -9, dentT: -9, sayT: -9, smokeT: 0, out: null }, o || {});
  vehicles.push(v); return v;
}
function dispose(v) {
  const u = v.m.userData; E.scene.remove(v.m); if (u.shared) repairCar(v.m); u.paint.dispose(); if (u.own) { u.head.dispose(); u.tail.dispose(); }
  const i = vehicles.indexOf(v); if (i >= 0) vehicles.splice(i, 1);
}
/* دوائر التصادم على طول المركبة */
function probes(v) {
  const r = v.W / 2 + 0.02, span = v.L - r, n = Math.max(2, Math.ceil(2 * span / (r * 1.55)) + 1), [fx, fz] = fwd(v.yaw), out = [];
  for (let i = 0; i < n; i++) { const k = -span + 2 * span * i / (n - 1); out.push({ x: v.x + fx * k, z: v.z + fz * k, r }); }
  return out;
}
const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
/* المسافة من نقطة إلى صندوق السيارة */
function boxDist(v, p) { const [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw), dx = p.x - v.x, dz = p.z - v.z; return Math.hypot(Math.max(0, Math.abs(dx * lx + dz * lz) - v.W / 2), Math.max(0, Math.abs(dx * fx + dz * fz) - v.L)); }
/* نقطة أمام باب السائق (side=1 اليسار) ونقطة المقعد */
function doorPoint(v, side = 1) { const [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw), a = side * (v.W / 2 + 0.62), b = v.seat.z + 0.12, x = v.x + lx * a + fx * b, z = v.z + lz * a + fz * b; return new THREE.Vector3(x, groundY(x, z, v.y) + 0.3, z); }
function seatPoint(v) { const [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw), x = v.x + lx * v.seat.x + fx * v.seat.z, z = v.z + lz * v.seat.x + fz * v.seat.z; return new THREE.Vector3(x, v.y + v.seat.y - 0.98, z); }
const blocked = (p) => collide({ x: p.x, z: p.z }, 0.35);

/* ---------- وضع الهيكل على الطريق ---------- */
/* وضع السيارة على الإسفلت: ارتفاع كل عجلة يُقاس تحتها، ومنه ميل الهيكل طولاً وعرضاً، ثم نزول كل عجلة لتلامس الطريق */
function pose(v, dt, roll) {
  const m = v.m, [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw), ws = m.userData.wheels, me = E.player.pos;
  const air = Math.max(0, v.y - groundY(v.x, v.z, v.y) - 0.7), near = Math.abs(v.x - me.x) < 110 && Math.abs(v.z - me.z) < 110;
  m.rotation.order = 'YXZ';
  if (near && ws.length === 4) {
    let hF = 0, hR = 0, hL = 0, hr = 0, zF = 0, zR = 0, xa = 0; const h = [];
    for (let i = 0; i < 4; i++) {
      const w = ws[i].steer, p = w.position; if (w.userData.y === undefined) w.userData.y = p.y;
      /* ارتفاع أصل السيارة الذي يجعل أسفل هذه العجلة على الإسفلت تماماً */
      const x = v.x + lx * p.x + fx * p.z, z = v.z + lz * p.x + fz * p.z, y = roadY(x, z, v.y) - (w.userData.y - m.userData.r) + 0.07 + air; h.push(y); xa += Math.abs(p.x) / 4;
      if (ws[i].front) { hF += y / 2; zF += p.z / 2; } else { hR += y / 2; zR += p.z / 2; }
      if (p.x > 0) hL += y / 2; else hr += y / 2;
    }
    const wb = zF - zR, pitch = clamp(Math.atan2(hR - hF, wb), -0.35, 0.35), bank = clamp(Math.atan2(hL - hr, 2 * xa), -0.05, 0.05), y0 = hR + (hF - hR) * (-zR / wb), k = Math.min(1, dt * 14);
    const sy = Math.abs(m.position.y - y0) < 0.8 ? lerp(m.position.y, y0, Math.min(1, dt * 30)) : y0; /* بلا اهتزاز */
    m.position.set(v.x, sy, v.z); m.rotation.y = v.yaw; m.rotation.x = lerp(m.rotation.x, pitch, k); m.rotation.z = lerp(m.rotation.z, bank, k);
    for (let i = 0; i < 4; i++) { const w = ws[i].steer, p = w.position; p.y = w.userData.y + clamp(h[i] - (y0 - Math.sin(pitch) * p.z + Math.sin(bank) * p.x), -0.14, 0.14); }
  } else {
    const d = Math.min(2, v.L * 0.8), yR = roadY(v.x - fx * d, v.z - fz * d, v.y), yF = roadY(v.x + fx * d, v.z + fz * d, v.y), pitch = Math.atan2(yR - yF, 2 * d);
    m.position.set(v.x, (yR + yF) / 2 + air, v.z); m.rotation.y = v.yaw; m.rotation.x = lerp(m.rotation.x, pitch, Math.min(1, dt * 8)); m.rotation.z = 0;
  }
  v.roll = lerp(v.roll || 0, roll || 0, Math.min(1, dt * 6)); const t = E.gameT - (v.jt || -9), q = t < 1.3 ? Math.exp(-3.6 * t) * Math.sin(13 * t) * 1.6 : 0;
  const sk = v.state === 'player' && v.shake ? v.shake : 0;
  m.userData.tilt.rotation.z = v.roll + q * (v.jr || 0) + sk * Math.sin(E.gameT * 47); m.userData.tilt.rotation.x = q * (v.jp || 0) + (v.state === 'player' ? (v.lean || 0) + sk * 0.7 * Math.sin(E.gameT * 61) : 0);
}
function spin(v, vf, dt, steer) { const bm = v.m.userData.blur, fast = Math.min(0.9, Math.max(0, (Math.abs(vf) - 4) / 9)); if (bm) bm.opacity = fast; for (const w of v.m.userData.wheels) { if (w.disc) w.disc.visible = fast > 0.02; w.spin.rotation.x += vf * dt / v.m.userData.r; if (w.front) w.steer.rotation.y = lerp(w.steer.rotation.y, steer || 0, Math.min(1, dt * 10)); } const md = v.m.userData.model; if (md) md.steer.rotation.z = lerp(md.steer.rotation.z, -(steer || 0) * 3, Math.min(1, dt * 10)); }

export const rollWheels = (m, vf, dt, steer) => spin({ m }, vf, dt, steer);

/* ---------- دفعة الاصطدام (فيزياء مستوية) ---------- */
function bounce(v, cx, cz, nx, nz, e) {
  const rx = cx - v.x, rz = cz - v.z, px = rz, pz = -rx, vn = (v.vx + v.w * px) * nx + (v.vz + v.w * pz) * nz;
  if (vn >= 0) return 0;
  const rn = px * nx + pz * nz, j = -(1 + e) * vn / (1 / v.mass + rn * rn / v.I);
  v.vx += nx * j / v.mass; v.vz += nz * j / v.mass; v.w += j * rn / v.I;
  const ax = v.vx + v.w * px, az = v.vz + v.w * pz, an = ax * nx + az * nz, tx = ax - nx * an, tz = az - nz * an, tl = Math.hypot(tx, tz);
  if (tl > 0.05) { const ux = tx / tl, uz = tz / tl, rt = px * ux + pz * uz, jt = Math.min(0.3 * j, tl / (1 / v.mass + rt * rt / v.I)); v.vx -= ux * jt / v.mass; v.vz -= uz * jt / v.mass; v.w -= jt * rt / v.I; }
  v.w = clamp(v.w, -3.2, 3.2);
  return -vn;
}
function bounce2(a, b, cx, cz, nx, nz, e) {
  const pax = cz - a.z, paz = -(cx - a.x), pbx = cz - b.z, pbz = -(cx - b.x);
  const rvx = a.vx + a.w * pax - (b.vx + b.w * pbx), rvz = a.vz + a.w * paz - (b.vz + b.w * pbz), vn = rvx * nx + rvz * nz;
  if (vn >= 0) return 0;
  const ra = pax * nx + paz * nz, rb = pbx * nx + pbz * nz, j = -(1 + e) * vn / (1 / a.mass + 1 / b.mass + ra * ra / a.I + rb * rb / b.I);
  a.vx += nx * j / a.mass; a.vz += nz * j / a.mass; a.w = clamp(a.w + j * ra / a.I, -3.2, 3.2);
  b.vx -= nx * j / b.mass; b.vz -= nz * j / b.mass; b.w = clamp(b.w - j * rb / b.I, -3.2, 3.2);
  const tx = -nz, tz = nx, vt = rvx * tx + rvz * tz, jt = clamp(-vt / (1 / a.mass + 1 / b.mass), -0.35 * j, 0.35 * j);
  a.vx += tx * jt / a.mass; a.vz += tz * jt / a.mass; b.vx -= tx * jt / b.mass; b.vz -= tz * jt / b.mass;
  return -vn;
}
/* حركة السيارة بخطوات صغيرة (30 سم) مع فحص التصادم بكل خطوة، حتى لا تقفز فوق سور رفيع على السرعة العالية */
function sweep(v, dt) {
  const n = Math.max(1, Math.ceil(Math.hypot(v.vx, v.vz) * dt / 0.3)); let best = null;
  for (let i = 0; i < n; i++) { v.x += v.vx * dt / n; v.z += v.vz * dt / n; const h = hitWorld(v); if (h && (!best || h.imp > best.imp)) best = h; }
  return best;
}
/* المباني (صناديق) ثم الأشجار والأعمدة والسيارات المركونة */
function hitWorld(v) {
  let best = null;
  const keep = (imp, x, z, nx, nz, kind) => { if (!best || imp > best.imp) best = { imp, x, z, nx, nz, kind }; };
  for (const p of probes(v)) {
    const q = { x: p.x, z: p.z, y: v.y };
    if (!collide(q, p.r)) continue;
    const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz); if (d < 1e-4) continue;
    const nx = dx / d, nz = dz / d; v.x += dx; v.z += dz; const w0 = v.w; const hard = bounce(v, q.x - nx * p.r, q.z - nz * p.r, nx, nz, 0.08); v.w = w0 + (v.w - w0) * (hard < 7 ? 0.25 : 0.7); keep(hard, q.x - nx * p.r, q.z - nz * p.r, nx, nz, 'wall');
  }
  for (const o of obstacles(v.x, v.z)) {
    if (o.y !== undefined && Math.abs(o.y - v.y) > 2.6) continue; /* تحت الجسر أو فوقه */
    if (o.kind === 'car') {
      if (Math.hypot(o.x - v.x, o.z - v.z) > v.L + 3.6) continue;
      const s = spec(o.type), ghost = { x: o.x, z: o.z, yaw: o.yaw, L: s.L, W: s.W };
      if (probes(v).some((p) => probes(ghost).some((q) => Math.hypot(p.x - q.x, p.z - q.z) < p.r + q.r))) promote(o);
      continue;
    }
    for (const p of probes(v)) {
      const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), min = p.r + o.r;
      if (d >= min || d < 1e-4) continue;
      const nx = dx / d, nz = dz / d, into = -(v.vx * nx + v.vz * nz);
      if (into > 1.4 && smash(o, v.vx, v.vz)) { v.vx *= 0.8; v.vz *= 0.8; keep(into * 0.55, o.x, o.z, nx, nz, o.kind); break; }
      v.x += nx * (min - d); v.z += nz * (min - d);
      const imp = bounce(v, o.x + nx * o.r, o.z + nz * o.r, nx, nz, o.kind === 'tree' ? 0.1 : 0.14);
      if (imp > 0.7) shake(o, imp, -nx, -nz);
      keep(imp, o.x + nx * o.r, o.z + nz * o.r, nx, nz, o.kind);
    }
  }
  return best;
}
function promote(o) {
  takeParked(o);
  const v = veh(o.type, o.color, { state: 'loose', x: o.x, y: o.y, z: o.z, yaw: o.yaw, driver: -1, promoted: true });
  pose(v, 1);
  return v;
}
/* عمق التداخل بين سيارتين (0 = لا تداخل) */
function overlap(a, b) {
  const reach = a.L + b.L + 0.5; if (Math.abs(a.x - b.x) > reach || Math.abs(a.z - b.z) > reach || Math.abs((a.y || 0) - (b.y || 0)) > 2.5) return 0;
  let best = 0; for (const p of probes(a)) for (const q of probes(b)) { const pen = p.r + q.r - Math.hypot(p.x - q.x, p.z - q.z); if (pen > best) best = pen; }
  return best;
}
/* سيارات الزملاء صلبة: سيارتي والسيارات المنفلتة تُدفع عنها ولا تخترقها */
function hitGhost(v, g) {
  if (Math.abs(v.x - g.x) > v.L + g.L || Math.abs(v.z - g.z) > v.L + g.L || Math.abs(v.y - g.y) > 2.5) return;
  let best = null;
  for (const p of probes(v)) for (const q of probes(g)) { const dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz), pen = p.r + q.r - d; if (pen > 0 && d > 1e-4 && (!best || pen > best.pen)) best = { pen, nx: dx / d, nz: dz / d, x: q.x + dx / d * q.r, z: q.z + dz / d * q.r }; }
  if (!best) return;
  v.x += best.nx * best.pen; v.z += best.nz * best.pen;
  const imp = bounce(v, best.x, best.z, best.nx, best.nz, 0.2);
  if (imp > 0.3) onImpact(v, null, { imp, x: best.x, z: best.z, nx: best.nx, nz: best.nz, kind: 'car' });
}
/* المركبات الساكنة المتداخلة (مركونة أو استُدعيت فوق غيرها) تنفصل بهدوء */
function separate(me) {
  const near = vehicles.filter((v) => v.state !== 'ai' && v.state !== 'net' && v.state !== 'held' && !v.out && Math.abs(v.x - me.x) < 60 && Math.abs(v.z - me.z) < 60);
  for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
    const a = near[i], b = near[j], pen = overlap(a, b); if (pen <= 0.03) continue;
    let dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz); if (d < 0.05) { dx = Math.cos(a.yaw); dz = -Math.sin(a.yaw); d = 1; }
    const k = Math.min(pen, 0.15) / d, mine = E.player.inCar ? E.player.veh : null, wa = a === mine ? 0 : b === mine ? 1 : 0.5;
    a.x += dx * k * wa; a.z += dz * k * wa; b.x -= dx * k * (1 - wa); b.z -= dz * k * (1 - wa);
    if (a.state === 'parked') pose(a, 1); if (b.state === 'parked') pose(b, 1);
  }
}
function hitPair(a, b) {
  const reach = a.L + b.L + 0.5; if (Math.abs(a.x - b.x) > reach || Math.abs(a.z - b.z) > reach || Math.abs((a.y || 0) - (b.y || 0)) > 2.5) return;
  let best = null;
  for (const p of probes(a)) for (const q of probes(b)) {
    const dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz), pen = p.r + q.r - d;
    if (pen > 0 && (!best || pen > best.pen)) { const nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : 0; best = { pen, nx, nz, x: q.x + nx * q.r, z: q.z + nz * q.r }; }
  }
  if (!best) return;
  for (const v of [a, b]) wake(v);
  const wa = b.mass / (a.mass + b.mass);
  a.x += best.nx * best.pen * wa; a.z += best.nz * best.pen * wa; b.x -= best.nx * best.pen * (1 - wa); b.z -= best.nz * best.pen * (1 - wa);
  const imp = bounce2(a, b, best.x, best.z, best.nx, best.nz, 0.14);
  if (imp > 1.2) { jolt(a, best.nx, best.nz, imp); jolt(b, -best.nx, -best.nz, imp); }
  if (imp > 0.3) onImpact(a, b, { imp, x: best.x, z: best.z, nx: best.nx, nz: best.nz, kind: 'car' });
}
/* هزّة الهيكل على المساعدين بعد الصدمة: ميلان وغوص حسب جهة الضربة */
function jolt(v, nx, nz, imp) { const [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw), k = Math.min(1, imp / 14); v.jt = E.gameT; v.jr = -(nx * lx + nz * lz) * k * 0.13; v.jp = (nx * fx + nz * fz) * k * 0.06; }
/* سيارة سير تُصدم فتصبح جسماً حرّاً */
function wake(v) { if (v.state === 'ai' || v.state === 'parked' || v.state === 'net') { /* net: سيارة صاحب الغرفة التي تصدمني تصير حقيقية عندي بدل أن تخترقني */ v.state = 'loose'; v.stopT = 0; } }

/* ---------- أثر الصدمة: صوت، شرر، حطام، انبعاج، وردّة فعل ---------- */
let crashT = -9;
function dentAt(v, x, z, nx, nz, k) {
  if (E.gameT - v.dentT < 0.22) return; v.dentT = E.gameT;
  const dx = x - v.x, dz = z - v.z, c = Math.cos(v.yaw), s = Math.sin(v.yaw);
  const p = new THREE.Vector3(clamp(dx * c - dz * s, -v.W / 2, v.W / 2), 0.66 + (R() - 0.5) * 0.24, clamp(dx * s + dz * c, -v.L, v.L));
  const d = new THREE.Vector3(nx * c - nz * s, 0, nx * s + nz * c).normalize();
  dentCar(v.m, p, d, k);
}
function onImpact(a, b, c) {
  const me = E.player.inCar ? E.player.veh : null, mine = me && (a === me || b === me);
  const imp = c.imp; if (imp < 1.1) return;
  if (!b && imp > 2) jolt(a, c.nx, c.nz, imp);
  if (E.gameT - a.hitT < 0.16) return; a.hitT = E.gameT;
  const near = clamp(1.25 - Math.hypot(c.x - E.camera.position.x, c.z - E.camera.position.z) / 65, 0, 1);
  if (near > 0.04) impact(clamp((imp - 1) / 11, 0.06, 1) * near, c.kind);
  const y = a.y + 0.7;
  if (c.kind !== 'tree') fx.sparks(c.x, y, c.z, c.nx, c.nz, Math.min(46, imp * 3.2));
  if (imp > 2.5) { fx.chips(c.x, y, c.z, a.color, imp); if (b) fx.chips(c.x, y, c.z, b.color, imp); }
  if (c.kind === 'wall' && imp > 1.8) fx.dust(c.x, y - 0.35, c.z, imp);
  if (c.kind === 'tree') fx.leaves(c.x, y + 2.6, c.z, imp);
  if (imp > 6) fx.glass(c.x, y + 0.35, c.z, imp);
  const k = clamp((imp - (mine ? 4 : 2.2)) / (mine ? 26 : 12), 0, 1);
  if (k > 0.02) { dentAt(a, c.x, c.z, c.nx, c.nz, k); if (b) dentAt(b, c.x, c.z, -c.nx, -c.nz, k); }
  if (mine) { playerHit(imp); if (imp > 13 && E.hurt) E.hurt(); }
  if (mine) for (const o of [a, b]) if (o && o !== me && o.driver >= 0 && o.state !== 'police' && imp > 2.6) react(o, imp);
}
function playerHit(imp) {
  E.kick(Math.min(0.55, imp * 0.03));
  if (imp > 3 && S.vibe && navigator.vibrate) try { navigator.vibrate(Math.min(140, imp * 10)); } catch (e) {}
  const v = E.player.veh;
  if (imp > 4.5) { S.safety = Math.max(0, S.safety - 3); E.kmReset(); if (E.gameT - crashT > 4.5) { crashT = E.gameT; UI.coach('angry', L('دير بالك! سوق على مهلك.', 'Watch out! Safety first.'), 'ar-5'); } save(); }
  if (v.m.userData.dmg > 0.85 && !v.warned) { v.warned = true; UI.toast(L('🔧 السيارة تضررت كثيراً: صلّحها من المرآب أو خذ سيارة ثانية', '🔧 Badly damaged: repair it in the garage or take another car'), 4500); }
  if (!v.own && imp > 5) wantPolice();
}
/* من أين يُسمع الصوت: شدّة واتجاه */
function ears(x, z) { const p = E.camera.position, dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1, yaw = E.camYaw; return [clamp(1.2 - d / 40, 0.15, 1), (dx * -Math.cos(yaw) + dz * Math.sin(yaw)) / d * 0.8]; }
function react(o, imp) {
  if (E.gameT - o.sayT < 6) return; o.sayT = E.gameT;
  bubble(o, imp > 7 ? L('شو هاد يا زلمة! خرّبت السيارة!', 'My car! Watch where you go!') : L('على مهلك يا زلمة!', 'Slow down, man!'));
  line(imp > 7 ? ['c-2', 'c-3', 'c-4', 'c-5', 'c-6'] : ['c-1', 'c-3', 'c-5', 'c-6'], ...ears(o.x, o.z), 250, o); if (imp < 6) carHorn(o.type);
  if (imp > 6.5 && !o.out) o.wantOut = true; /* ينزل بعد أن تقف السيارة */
}
/* السائق ينزل من سيارته */
function stepOut(o, mode) {
  const h = makePerson(DRIVER_BODY[o.driver] || 'm1'); E.scene.add(h); const from = seatPoint(o); h.position.copy(from);
  setDriver(o.m, -1);
  const side = blocked(doorPoint(o, 1)) ? -1 : 1, to = doorPoint(o, side);
  const w = { h, veh: o, mode, phase: 'out', t: 0, from, to, driver: o.driver };
  o.out = w; owners.push(w); o.vx = o.vz = o.w = 0; if (o.state === 'ai') { o.state = 'loose'; o.stopT = 0; }
  return w;
}

/* ---------- الناس الذين نزلوا من سياراتهم ---------- */
const owners = [];
function removeOwner(w) { E.scene.remove(w.h); if (w.veh.out === w) w.veh.out = null; const i = owners.indexOf(w); if (i >= 0) owners.splice(i, 1); }
function walkTo(h, to, speed, dt) { const dx = to.x - h.position.x, dz = to.z - h.position.z, d = Math.hypot(dx, dz), s = speed * dt; if (d <= s) { h.position.set(to.x, to.y, to.z); return true; } h.position.x += dx / d * s; h.position.z += dz / d * s; h.position.y = groundY(h.position.x, h.position.z, h.position.y) + 0.3; h.rotation.y = angLerp(h.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 10)); return false; }
function updateOwners(dt) {
  const me = E.player.inCar ? E.player.veh : E.player.pos;
  for (let i = owners.length - 1; i >= 0; i--) {
    const w = owners[i], h = w.h; w.t += dt;
    const face = () => (h.rotation.y = angLerp(h.rotation.y, Math.atan2(me.x - h.position.x, me.z - h.position.z), Math.min(1, dt * 8)));
    if (w.phase === 'out') { const k = Math.min(1, w.t / 0.8); h.position.lerpVectors(w.from, w.to, k); h.rotation.y = Math.atan2(w.to.x - w.from.x, w.to.z - w.from.z); drive(h, 'walk', dt, 1.1); if (k >= 1) { w.phase = 'angry'; w.t = 0; } }
    else if (w.phase === 'angry') {
      face(); drive(h, w.t % 3 < 2 ? 'wave' : 'interact', dt, 0);
      if (w.t > 3.2) { w.t = 0; if (w.mode === 'angry' && w.veh.state !== 'player' && w.veh.state !== 'held') { w.phase = 'back'; w.to = doorPoint(w.veh); } else { w.phase = 'walk'; const r = nearestRoad(h.position.x, h.position.z), [lx, lz] = [Math.cos(r.h), -Math.sin(r.h)], side = (h.position.x - r.x) * lx + (h.position.z - r.z) * lz >= 0 ? 1 : -1, o = r.e.w / 2 + 1.2; w.to = new THREE.Vector3(r.x + lx * o * side, 0, r.z + lz * o * side); w.to.y = groundY(w.to.x, w.to.z) + 0.3; } }
    } else if (w.phase === 'back') { const done = walkTo(h, w.to, 1.6, dt); drive(h, 'walk', dt, 1.6); if (done || w.t > 7) { if (vehicles.includes(w.veh) && w.veh.state !== 'player') { setDriver(w.veh.m, w.driver); w.veh.stopT = 2; } removeOwner(w); } }
    else if (w.phase === 'walk') { const done = walkTo(h, w.to, 1.4, dt); drive(h, 'walk', dt, 1.4); if (done || w.t > 6) { w.phase = 'phone'; w.t = 0; bubble(h, L('ألو؟ الشرطة؟', 'Hello? Police?')); } }
    else { face(); drive(h, 'phone', dt, 0); if (w.t > 7) removeOwner(w); }
    /* لا يبقى أحد تحت عجلات */
    for (const v of vehicles) if (v !== w.veh && Math.abs(v.x - h.position.x) < 6 && Math.abs(v.z - h.position.z) < 6) for (const q of probes(v)) { const dx = h.position.x - q.x, dz = h.position.z - q.z, d = Math.hypot(dx, dz), min = q.r + 0.3; if (d < min && d > 1e-4) { h.position.x = q.x + dx / d * min; h.position.z = q.z + dz / d * min; } }
    if (Math.hypot(h.position.x - me.x, h.position.z - me.z) > 160) removeOwner(w);
  }
}

/* ---------- فقاعات الكلام ---------- */
const bubbles = [];
function bubble(target, text) { const s = labelSprite(text, '#ffffff', 0.34); E.scene.add(s); bubbles.push({ s, target, t: 3 }); }
function updateBubbles(dt) {
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i]; b.t -= dt; const t = b.target, p = t.m ? t : t.position; b.s.position.set(p.x, (t.m ? t.y + 2.5 : p.y + 2.25), p.z);
    if (b.t < 0) { E.scene.remove(b.s); b.s.material.map.dispose(); b.s.material.dispose(); bubbles.splice(i, 1); }
  }
}

/* ---------- السير على الشوارع ---------- */
let nearList = [], nearAt = null;
function nearEdges(p) { if (!nearAt || Math.hypot(nearAt.x - p.x, nearAt.z - p.z) > 60) { nearAt = { x: p.x, z: p.z }; nearList = []; for (const e of edgesNear(p.x, p.z, 260)) { const k = e.tunnel || e.len < 5 ? 0 : e.c <= 1 ? 6 : e.c === 2 ? 5 : e.c === 3 ? 4 : e.c === 4 ? 0 : 1; for (let i = 0; i < k; i++) nearList.push(e); } } return nearList; }
/* إزاحة السيارة عن منتصف الشارع (الموجب يمين السائق) */
const lane = (c) => c.off || 0;
const laneAt = (e, i) => { const l = lanes(e); return l[Math.min(i || 0, l.length - 1)]; };
function placeAgent(c, near, clear, rmin = 45, rmax = 260) {
  const gap = c.ped ? 24 : traffic.clear, cy = E.camYaw || 0;
  if (!c.ped) rmax = Math.min(rmax, traffic.rmax);
  for (let i = 0; i < 40; i++) {
    let e = nearEdges(near)[R() * nearList.length | 0]; if (!e) break;
    /* وقت الزحمة: معظم السيارات على الشوارع الرئيسية القريبة */
    const busyNow = !c.ped && traffic.toSignal > 0.3;
    if (busyNow && i < 20 && R() < 0.75 && e.c > 2) continue;
    const t = R(); const x = lerp(e.a.x, e.b.x, t), z = lerp(e.a.z, e.b.z, t), d = Math.hypot(x - near.x, z - near.z);
    if (i < 39 && (d > rmax || d < rmin || (clear && vehicles.some((o) => Math.hypot(o.x - x, o.z - z) < gap)))) continue;
    /* لا تظهر فجأة أمام عين اللاعب */
    if (i < 25 && !c.ped && d < (busyNow ? 75 : 110) && ((x - near.x) * Math.sin(cy) + (z - near.z) * Math.cos(cy)) / (d || 1) > 0.45) continue;
    c.wait = 0; c.ghost = 0; c.e = e; const toward = (near.x - x) * (e.b.x - e.a.x) + (near.z - z) * (e.b.z - e.a.z) >= 0 ? 1 : -1;
    c.dir = e.one ? 1 : c.ped ? (R() < 0.5 ? 1 : -1) : R() < 0.65 ? toward : -toward; c.lane = R() * lanes(e).length | 0; c.off = laneAt(e, c.lane); c.path = []; c.s = e.len * (c.dir > 0 ? t : 1 - t); return;
  }
}
/* في الزحمة: ضع السيارة على ذراع إشارة قريبة وهي متجهة إليها، فيتكوّن الطابور */
function placeAtSignal(c, near) {
  const list = E.W.signals.filter((q) => { const d = Math.hypot(q.n.x - near.x, q.n.z - near.z); return d < traffic.rmax; }).sort((a, b) => Math.hypot(a.n.x - near.x, a.n.z - near.z) - Math.hypot(b.n.x - near.x, b.n.z - near.z)).slice(0, 4); if (!list.length) return false;
  for (let tries = 0; tries < 6; tries++) {
    const node = list[R() * list.length | 0].n, arms = node.e.filter((e) => !(e.one && e.a === node) && !e.tunnel); if (!arms.length) continue;
    let e = arms[R() * arms.length | 0], end = node, back = 9 + R() * 55; const path = [];
    for (let k = 0; k < 5 && back > e.len; k++) {
      const start = e.a === end ? e.b : e.a, hx = end.x - start.x, hz = end.z - start.z;
      let best = null, bd = 0.6; for (const f of start.e) { if (f === e || (f.one && f.b !== start)) continue; const o = f.a === start ? f.b : f.a, dot = ((start.x - o.x) * hx + (start.z - o.z) * hz) / (f.len * e.len); if (dot > bd) { bd = dot; best = f; } }
      if (!best) break; back -= e.len; path.unshift({ e, dir: e.b === end ? 1 : -1 }); end = start; e = best;
    }
    const dir = e.b === end ? 1 : -1, sAt = Math.max(0.5, e.len - back), start = dir > 0 ? e.a : e.b, stop = dir > 0 ? e.b : e.a, x = lerp(start.x, stop.x, sAt / e.len), z = lerp(start.z, stop.z, sAt / e.len);
    if (Math.hypot(x - near.x, z - near.z) < 16 || vehicles.some((o) => Math.hypot(o.x - x, o.z - z) < 7.5)) continue;
    c.wait = 0; c.ghost = 0; c.e = e; c.dir = dir; c.lane = R() * lanes(e).length | 0; c.off = laneAt(e, c.lane); c.path = path; c.s = sAt; return true;
  }
  return false;
}
/* شارع اللاعب: القطع المتتالية أمامه وخلفه حتى تبقى الزحمة حيث يراها */
function corridor(at, yaw) {
  const r = nearestRoad(at.x, at.z); if (!r || r.d > 14 || r.e.tunnel) return [];
  const fx = Math.sin(yaw), fz = Math.cos(yaw), out = [];
  for (const sgn of [1, -1]) {
    let e = r.e, along = ((e.b.x - e.a.x) * fx + (e.b.z - e.a.z) * fz) * sgn >= 0, end = along ? e.b : e.a, D = Math.hypot(end.x - at.x, end.z - at.z);
    if (sgn === 1) out.push({ e, sgn });
    for (let k = 0; k < 14 && D < 175; k++) {
      const start = e.a === end ? e.b : e.a, hx = end.x - start.x, hz = end.z - start.z;
      let best = null, bd = 0.75; for (const f of end.e) { if (f === e || f.tunnel) continue; const o = f.a === end ? f.b : f.a, dot = ((o.x - end.x) * hx + (o.z - end.z) * hz) / (f.len * e.len); if (dot > bd) { bd = dot; best = f; } }
      if (!best) break; e = best; end = best.a === end ? best.b : best.a; D += best.len; out.push({ e, sgn });
    }
  }
  return out;
}
const corSet = new Set();
function placeOnCorridor(c, at, yaw, list, hidden) {
  if (!list.length) return false;
  let total = 0; for (const q of list) total += q.e.len;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  for (let i = 0; i < 30; i++) {
    let L = R() * total, q = list[0]; for (const it of list) { q = it; if ((L -= it.e.len) <= 0) break; }
    const e = q.e, t = R(), x = lerp(e.a.x, e.b.x, t), z = lerp(e.a.z, e.b.z, t), d = Math.hypot(x - at.x, z - at.z), ahead = (x - at.x) * fx + (z - at.z) * fz;
    if (d < (hidden ? 22 : 13) || d > traffic.rmax || (i < 18 && (ahead < 0 || d > 110) && R() < 0.75)) continue;
    /* لا تظهر فجأة على قرب أمام العين */
    if (hidden && ahead > 0 && d < (traffic.level.id === 'jam' ? 48 : 60)) continue;
    if (vehicles.some((o) => Math.hypot(o.x - x, o.z - z) < 7.5)) continue;
    c.wait = 0; c.ghost = 0; c.e = e; c.dir = e.one ? 1 : R() < 0.5 ? 1 : -1; c.lane = R() * lanes(e).length | 0; c.off = laneAt(e, c.lane); c.path = []; c.s = e.len * (c.dir > 0 ? t : 1 - t); return true;
  }
  return false;
}
let corT = 0, corAt = null, corLvl = '';
/* كل ثانية: إن خفّ شارع اللاعب والوقت زحمة، انقل إليه سيارات من خلف النظر */
function feedCorridor(dt, at) {
  if ((corT -= dt) > 0) return; corT = 0.7;
  const want = { light: 0, medium: 6, heavy: 14, jam: 22 }[traffic.level.id]; if (!want) return;
  const yaw = E.camYaw || 0, list = corridor(at, yaw); if (!list.length) return;
  corSet.clear(); for (const q of list) corSet.add(q.e);
  const ai = vehicles.filter((v) => v.state === 'ai' && !v.own && v.ai?.e);
  let have = ai.filter((v) => corSet.has(v.ai.e) && Math.hypot(v.x - at.x, v.z - at.z) < traffic.rmax).length;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  /* بعد الانتقال من مكان لمكان، أو أول ما تبدأ الزحمة: عبّئ الشارع مباشرة حتى القريب */
  const fresh = !corAt || Math.hypot(at.x - corAt.x, at.z - corAt.z) > 60 || corLvl !== traffic.level.id; corAt = { x: at.x, z: at.z }; corLvl = traffic.level.id;
  const spare = ai.filter((v) => { if (corSet.has(v.ai.e) || v.type === 'citybus') return false; if (fresh && Math.hypot(v.x - at.x, v.z - at.z) > 45) return true; const d = Math.hypot(v.x - at.x, v.z - at.z); return d > 200 || (d > 45 && (v.x - at.x) * fx + (v.z - at.z) * fz < -0.2 * d); });
  for (let k = 0; k < (fresh ? want : 4) && have < want && spare.length; k++) {
    const v = spare.pop(), a = v.ai; if (!placeOnCorridor(a, at, yaw, list, !fresh)) break;
    const p = edgeAt(a, lane(a)); v.x = p.x; v.z = p.z; v.y = p.y + 0.3; v.yaw = Math.atan2(p.dx, p.dz); a.v = traffic.level.id === 'jam' ? 0 : 4; v.vx = Math.sin(v.yaw) * a.v; v.vz = Math.cos(v.yaw) * a.v; pose(v, 0.016); have++;
  }
}
const edgeAt = (c, off) => { const e = c.e, a = c.dir > 0 ? e.a : e.b, b = c.dir > 0 ? e.b : e.a, dx = (b.x - a.x) / e.len, dz = (b.z - a.z) / e.len; return { x: a.x + dx * c.s - dz * off, z: a.z + dz * c.s + dx * off, dx, dz, end: b, get y() { return surfY(this.x, this.z, edgeY(e, c.dir > 0 ? c.s / e.len : 1 - c.s / e.len), e); } }; };
/* القطعة التالية بعد (e, dir): لا رجوع للخلف ولا صعود لشارع أكبر من الفرعي فجأة */
function nextEdge(cur, dir, ped) {
  const at = dir > 0 ? cur.b : cur.a, back = dir > 0 ? cur.a : cur.b, hx = at.x - back.x, hz = at.z - back.z; let opts = at.e.filter((e) => e !== cur && (ped || !e.one || e.a === at)); if (!ped) { const f = opts.filter((e) => { const m = e.a === at ? e.b : e.a; return (hx * (m.x - at.x) + hz * (m.z - at.z)) / (cur.len * e.len) > -0.6; }); if (f.length) opts = f; const same = opts.filter((e) => e.c <= cur.c + 1); if (same.length) opts = same; }
  const e = opts.length ? opts[R() * opts.length | 0] : cur; return { e, dir: e.a === at ? 1 : -1 };
}
function advance(c, d) {
  c.s += d;
  for (let i = 0; i < 6 && c.s >= c.e.len; i++) { const n = (c.path && c.path.shift()) || nextEdge(c.e, c.dir, c.ped); c.s -= c.e.len; c.e = n.e; c.dir = n.dir; }
}
/* مسار معروف مسبقاً أمام السيارة: منه نعرف الإشارة والمنعطف والسيارة التي بعد التقاطع */
function plan(a, ahead) {
  if (!a.path) a.path = [];
  let total = a.e.len - a.s, last = a; for (const n of a.path) { total += n.e.len; last = n; }
  while (total < ahead && a.path.length < 6) { const n = nextEdge(last.e, last.dir); a.path.push(n); total += n.e.len; last = n; }
}
function spawnTraffic(v, near) {
  const a = v.ai; let p;
  /* لا تولد سيارة داخل سيارة أخرى */
  for (let tries = 0; tries < 24; tries++) {
    if (!(R() < traffic.toSignal && placeAtSignal(a, near))) placeAgent(a, near, true); if (!a.e) return; p = edgeAt(a, lane(a));
    v.x = p.x; v.z = p.z; v.y = p.y + 0.3; v.yaw = Math.atan2(p.dx, p.dz);
    if (!vehicles.some((o) => o !== v && Math.abs(o.x - v.x) < 14 && Math.abs(o.z - v.z) < 14 && overlap(v, o) > 0.05)) break;
  } v.state = 'ai'; a.side = 0; a.yield = 0; a.halt = 0; a.halting = 0; a.blink = 0; a.blinkT = 0; a.brake = false; a.why = ''; a.still = 0; a.v = Math.min(a.max, roadSpeed(a.e.c)) * 0.6; v.vx = v.vz = v.w = 0; v.stopT = 0; pose(v, 1);
}
const newAgent = (type) => { const drv = driverFor(type, R()); return { e: null, dir: 1, lane: 0, off: 0, s: 0, wait: 0, still: 0, ghost: 0, v: 0, acc: 0, drv, path: [], blink: 0, blinkT: 0, brake: false, lcT: 3 + R() * 5, halt: 0, halting: 0, nextHalt: 10 + R() * 50, why: '', max: type === 'coaster' || type === 'citybus' ? 11 : 22 }; };
function addTraffic(i, near) {
  const type = i % 17 === 9 ? 'citybus' : i % 11 === 5 ? 'coaster' : i % 8 === 3 ? 'taxi' : i % 13 === 7 ? 'van' : weigh(KINDS), color = type === 'taxi' ? 0xf5bf00 : type === 'servees' || type === 'coaster' || type === 'citybus' ? 0xf4f4f2 : weigh(COLORS), driver = weigh([[0, 45], [1, 32], [2, 23]]);
  const v = veh(type, color, { state: 'ai', driver, traffic: true, ai: newAgent(type) });
  spawnTraffic(v, near || E.player.pos); return v;
}
/* الزامور: سيارات السير القريبة أمام المزمّر بنفس الاتجاه توسّع له (نحو اليمين، ولا تدخل الاتجاه المعاكس) */
export function honkYield(x, z, yaw) {
  const fx = Math.sin(yaw), fz = Math.cos(yaw); let n = 0;
  for (const v of vehicles) {
    if (v.state !== 'ai' || !v.ai.e) continue;
    const dx = v.x - x, dz = v.z - z, f = dx * fx + dz * fz, s = -dx * fz + dz * fx; /* s موجب = على يمين المزمّر */
    if (f < 1 || f > 45 || Math.abs(s) > 6 || Math.sin(v.yaw) * fx + Math.cos(v.yaw) * fz < 0.5) continue;
    const a = v.ai, e = a.e, edge = e.w / 2 + 0.4 - v.W / 2; /* أقصى إزاحة: كتف الشارع */
    let side = s < -0.8 && e.one ? -1 : 1; /* في الاتجاه الواحد: من على يساري يبتعد لليسار */
    let room = side > 0 ? edge - lane(a) : edge + lane(a);
    if (room < 0.6 && e.one) { side = -side; room = side > 0 ? edge - lane(a) : edge + lane(a); }
    a.sideTo = side * Math.max(0, Math.min(2.6, room)); a.yield = 3.5; n++;
  }
  return n;
}
const laneNow = (a) => lane(a) + (a.side || 0);
/* ---------- حالة السير العامة ---------- */
const grid = makeGrid(), nb = [], junc = new Map(), sigOf = new Map(), fake = { e: null, dir: 1, s: 0 };
export const traffic = { level: null, speed: 1, k: 1, target: 0, count: 0, rmax: 260, recycle: 340, clear: 22, toSignal: 0.15 };
const endNode = (e, dir) => (dir > 0 ? e.b : e.a);
const dirOf = (e, dir) => { const k = dir / e.len; return { x: (e.b.x - e.a.x) * k, z: (e.b.z - e.a.z) * k }; };
const onRing = (e) => e.a.ring && e.b.ring;
/* تقاطع بلا إشارة: الأسبق يمر، والمتقاطع معه ينتظر. الحجز يسقط وحده بعد مغادرة صاحبه */
function claim(node, v, d, register) {
  let list = junc.get(node); if (!list) junc.set(node, (list = []));
  for (let i = list.length - 1; i >= 0; i--) if (E.gameT - list[i].t > 0.6) list.splice(i, 1);
  let mine = null; for (const h of list) { if (h.v === v) { mine = h; continue; } if (Math.abs(h.x * d.x + h.z * d.z) < 0.75) { if (!mine && !list.some((q) => q.v === v)) return false; } }
  if (mine) mine.t = E.gameT; else if (register) list.push({ v, x: d.x, z: d.z, t: E.gameT });
  return true;
}
/* هل يلف أحد في الدوار ويقترب من مدخلي؟ */
function ringBusy(node, v) {
  grid.near(node.x, node.z, 24, ringList);
  let halted = 0; for (const o of ringList) { if (o !== v && o.ai?.e && onRing(o.ai.e) && o.ai.v < 0.8 && ++halted >= 2) return true; }
  for (const o of ringList) { if (o === v) continue; const oa = o.ai; const rx = node.x - o.x, rz = node.z - o.z, d = Math.hypot(rx, rz); if (d > 13) continue;
    if (oa && oa.e ? !onRing(oa.e) : Math.hypot(o.vx, o.vz) < 2) continue;
    if (rx * Math.sin(o.yaw) + rz * Math.cos(o.yaw) > 0.5) return true; }
  return false;
}
const ringList = [];
function driveAI(v, dt) {
  const a = v.ai, P = E.player, drv = a.drv;
  const wasSide = a.side || 0, far = Math.hypot(P.pos.x - v.x, P.pos.z - v.z);
  if (a.yield > 0) a.yield -= dt;
  if (a.blinkT > 0 && (a.blinkT -= dt) <= 0) a.blink = 0;
  a.ghost = Math.max(0, (a.ghost || 0) - dt); a.lcT -= dt;
  plan(a, 48);
  /* توقف التكسي والسرفيس والباص لركوب ونزول الركاب */
  const bus = v.type === 'citybus' || v.type === 'coaster', cab = v.type === 'taxi' || v.type === 'servees';
  if ((bus || cab) && !a.halting && a.halt <= 0 && (a.nextHalt -= dt) < 0 && a.e.len - a.s > 16 && a.e.c >= 1 && !a.e.el && !onRing(a.e)) { a.halting = 13; a.blink = 1; a.blinkT = 0; }
  const curb = Math.max(0, Math.min(2.2, a.e.w / 2 + 0.3 - v.W / 2 - lane(a)));
  { const want = a.yield > 0 ? a.sideTo : a.halting || a.halt > 0 ? curb : 0, rate = (0.5 + Math.min(a.v, 7) * 0.3) * dt; a.side = wasSide + clamp(want - wasSide, -rate, rate); }
  { const t = laneAt(a.e, a.lane), rate = (0.4 + Math.min(a.v, 9) * 0.22) * dt; a.off += clamp(t - a.off, -rate, rate); }
  let p = edgeAt(a, laneNow(a)); const rem = a.e.len - a.s;
  let v0 = Math.min(a.max, roadSpeed(a.e.c) * drv.vk * traffic.speed);
  if (onRing(a.e)) v0 = Math.min(v0, 8);
  if (traffic.level?.id === 'jam' && a.e.c <= 3) v0 = Math.min(v0, 4.2); /* في الأزمة: زحف */
  else if (traffic.level?.id === 'heavy' && a.e.c <= 3) v0 = Math.min(v0, 8);
  let acc = idm(a.v, v0, Infinity, 0, drv), why = '', gapBest = Infinity, lead = null;
  const hold = (gap, vl, reason) => { const x = idm(a.v, v0, Math.max(0.05, gap), vl, drv); if (x < acc) { acc = x; why = reason; } };

  /* أزمة: موجة توقف وانطلاق على الشوارع الرئيسية، تتحرك مع الوقت فتتكوّن الطوابير وتنفك */
  if (a.e.c <= 3 && !onRing(a.e) && !a.ghost && (traffic.level?.id === 'jam' || traffic.level?.id === 'heavy')) {
    const jam = traffic.level.id === 'jam', w = Math.sin((p.x + p.z * 0.83) / 17 + E.gameT * 0.42);
    if (w < (jam ? -0.35 : -0.72)) { const slow = jam ? 0 : 2.5; if (a.v > slow) { const x = -Math.min(2.4, (a.v - slow) * 1.5); if (x < acc) { acc = x; why = 'queue'; } } else if (jam) { acc = Math.min(acc, 0); why = 'queue'; } }
  }
  /* الإشارات والأولويات والمنعطفات على امتداد المسار */
  let D = rem, seg = a, blink = 0, junctionSeen = false;
  for (let k = 0; k < 6 && D < 46; k++) {
    const node = endNode(seg.e, seg.dir), dir = dirOf(seg.e, seg.dir), sig = sigOf.get(node), nx = a.path[k];
    if (sig) {
      const stopD = D - 8.2 - v.L, st = lightState(sig.phase, Math.abs(dir.x) > Math.abs(dir.z) ? 0 : 1, E.gameT);
      if (mustStop(st, stopD, a.v, drv)) hold(stopD + drv.s0, 0, 'light');
    } else if (node.e.length >= 3 && !node.ring && !a.ghost && !junctionSeen && D < 18) {
      junctionSeen = true; v0 = Math.min(v0, 4.5 + Math.max(0, D - 6) * 0.6);
      const stopD = D - 5.5 - v.L; if (!claim(node, v, dir, D < 14) && stopD > -1) hold(stopD + drv.s0, 0, 'junction');
    }
    if (nx) {
      const nd = dirOf(nx.e, nx.dir), ang = Math.acos(clamp(dir.x * nd.x + dir.z * nd.z, -1, 1)), c = curveSpeed(ang);
      if (c < Infinity) v0 = Math.min(v0, Math.sqrt(c * c + 3.6 * Math.max(0, D - 2)));
      if (!blink && node.e.length >= 3 && ang > 0.6 && D < 30) blink = -dir.z * nd.x + dir.x * nd.z > 0 ? 1 : -1;
      if (node.ring && !onRing(seg.e) && D < 22 && !a.ghost) { const stopD = D - 4.5 - v.L; if (stopD > -1 && ringBusy(node, v)) hold(stopD + drv.s0, 0, 'junction'); else v0 = Math.min(v0, 7 + Math.max(0, D - 8) * 0.5); }
      seg = nx; D += nx.e.len;
    } else break;
  }

  /* السيارة التي أمامي (على هذه القطعة والتي بعدها) */
  const n0 = a.path[0]; let next = null;
  if (n0) { fake.e = n0.e; fake.dir = n0.dir; fake.s = 0; const q = edgeAt(fake, laneAt(n0.e, a.lane) + (a.side || 0)); next = { x: q.x, z: q.z, dx: q.dx, dz: q.dz }; }
  const me = { x: p.x, z: p.z, dx: p.dx, dz: p.dz, rem, L: v.L, W: v.W, next };
  const mine = P.inCar ? P.veh : null; /* وضع العبور عند فك الاختناق لا يشمل سيارة اللاعب أبداً */
  grid.near(v.x, v.z, 36, nb);
  for (const o of nb) {
    if (o === v || o.state === 'police' || (a.ghost && o !== mine) || Math.abs((o.y || 0) - v.y) > 3) continue;
    const g = gapTo(me, o); if (g >= gapBest) continue;
    if (g > 0.3 && onRing(a.e) && o.ai?.e && !onRing(o.ai.e) && endNode(o.ai.e, o.ai.dir).ring) continue; /* الداخل هو الذي ينتظر */
    gapBest = g; lead = o;
  }
  /* حلقة انتظار (كل واحد ينتظر الذي قبله حتى يرجع الدور عليّ): واحد منهم فقط يمشي فتنفك */
  if (lead && a.v < 0.6) { a.pri ??= R(); let l = lead, top = true; for (let k = 0; k < 10 && l?.ai; k++) { if (l.ai.pri > a.pri) top = false; l = l.ai.wants; if (l === v) { if (top) { a.ghost = 1.8; lead = null; gapBest = Infinity; } break; } } }
  a.wants = a.v < 0.6 ? lead : null;
  if (lead) { const vl = Math.max(0, lead.vx * p.dx + lead.vz * p.dz), la = lead.ai; hold(gapBest, vl, la && (la.why === 'light' || la.why === 'queue' || la.why === 'halt' || la.why === 'junction') ? 'queue' : 'car'); }
  const ghosts = E.ghosts ? E.ghosts() : []; for (const g of ghosts) { const d = gapTo(me, g); if (d < 30) hold(d, 0, 'car'); }
  if (!E.cur && !P.inCar) {
    const rx = P.pos.x - p.x, rz = P.pos.z - p.z, f = rx * p.dx + rz * p.dz, sd = Math.abs(rx * -p.dz + rz * p.dx);
    if (!a.ghost && f > 0 && f < 30 && sd < 2.2) hold(f - v.L - 0.6, 0, 'stop');
    /* السائق يقف لمن يقترب من سيارته ماشياً */
    if (Math.hypot(P.pos.x - v.x, P.pos.z - v.z) < v.L + 2.6) { acc = -9; why = 'stop'; a.wait = 0; }
  }
  /* موقف الركاب */
  if (a.halting) { a.halting = Math.max(0.01, a.halting - a.v * dt); hold(a.halting + drv.s0, 0, 'halt'); if (a.v < 0.35 && (why === 'halt' || a.halting < 2)) { a.halting = 0; a.halt = bus ? 6 + R() * 5 : 3 + R() * 4; a.blink = 2; a.blinkT = a.halt; } else if (rem < 6 && a.v > 4) a.halting = 0; }
  if (a.halt > 0) { a.halt -= dt; acc = -6; why = 'halt'; if (a.halt <= 0) { a.halt = 0; a.nextHalt = 25 + R() * 60; a.blink = -1; a.blinkT = 2.5; } }
  /* تغيير المسرب لتجاوز البطيء، بعد التأكد أن المسرب الآخر فاضي */
  const ls = lanes(a.e);
  if (ls.length > 1 && a.lcT <= 0 && !a.halting && a.halt <= 0 && lead && gapBest < 22 && Math.hypot(lead.vx, lead.vz) < v0 * 0.6 && rem > 18 && R() < drv.lc * dt * 2) {
    const to = a.lane > 0 ? 0 : 1, q = edgeAt(a, ls[to]);
    if (!nb.some((o) => { if (o === v) return false; const rx = o.x - q.x, rz = o.z - q.z, f = rx * q.dx + rz * q.dz; return f > -12 && f < 14 && Math.abs(rx * -q.dz + rz * q.dx) < 2.2; })) { a.blink = ls[to] > ls[Math.min(a.lane, ls.length - 1)] ? 1 : -1; a.blinkT = 3; a.lane = to; a.lcT = 7; }
    else a.lcT = 1.5;
  }
  if (!a.blinkT) a.blink = blink;

  /* فك الاختناق: الانتظار عند الإشارة والطابور طبيعي، وغيره إذا طال يُعالَج بعيداً عن اللاعب */
  const legit = why === 'light' || why === 'queue' || why === 'halt';
  a.wait = a.v < 0.5 && !legit ? (a.wait || 0) + dt : 0;
  a.still = a.v < 0.5 && why !== 'halt' ? (a.still || 0) + dt : 0;
  if (a.wait > 3 && far > 25 && nb.some((o) => o !== v && overlap(v, o) > 0.3)) { a.wait = 0; spawnTraffic(v, P.pos); return; }
  /* تشابك (دوار أو تقاطع): من هو خلف نظرك يُنقل، والذي أمامك يُفسح له بعد مهلة */
  if (a.wait > 4 && far > 18 && (v.x - P.pos.x) * Math.sin(E.camYaw || 0) + (v.z - P.pos.z) * Math.cos(E.camYaw || 0) < -0.35 * far) { a.wait = 0; spawnTraffic(v, P.pos); return; }
  if (a.wait > 11) { a.wait = 0; a.ghost = 2.2; }
  if (a.wait > 7 && far > 60) { a.wait = 0; a.ghost = 4; } else if (a.wait > 16 && far > 30) { a.wait = 0; spawnTraffic(v, P.pos); return; }
  if (a.still > 24 && far > 12) { a.still = 0; a.ghost = 2.5; }
  if (a.still > 6 && onRing(a.e)) { if (far > 55) { a.still = 0; spawnTraffic(v, P.pos); return; } if (a.still > 9) { a.still = 0; a.ghost = 2.5; } }

  const before = a.v;
  a.v = clamp(a.v + acc * dt, 0, a.max);
  if (a.yield > 0) a.v = Math.min(a.v, 6.5); /* يهدّئ وهو يوسّع */
  if (a.v < 0.12 && acc < 0.3) a.v = 0;
  a.acc = dt > 0 ? (a.v - before) / dt : 0; a.why = a.v < 2.5 ? why : '';
  a.brake = a.acc < -1.3 || (a.v < 0.4 && why !== '');
  if (bus && before > 0.6 && a.v <= 0.6 && far < 35) airBrakeSound(1 - far / 35, ears(v.x, v.z)[1]);
  const was = { e: a.e, s: a.s, dir: a.dir, path: a.path.slice() }; advance(a, a.v * dt); p = edgeAt(a, laneNow(a));
  /* لا تتقدم إذا كانت الخطوة تُدخلها في سيارة أخرى */
  if (a.v > 0 && far < 110) {
    const next_ = { x: p.x, z: p.z, y: p.y + 0.3, yaw: Math.atan2(p.dx, p.dz), L: v.L, W: v.W };
    const bad = (o) => { const n = overlap(next_, o); return n > 0.08 && n > overlap(v, o) + 0.005; };
    const stopper = (a.ghost ? (mine ? [mine] : []) : nb).find((o) => o !== v && Math.abs(o.x - v.x) < 14 && Math.abs(o.z - v.z) < 14 && bad(o));
    if (stopper) a.wants = stopper;
    if (stopper || ghosts.some(bad)) { a.e = was.e; a.s = was.s; a.dir = was.dir; a.path = was.path; a.v = 0; a.brake = true; a.side = wasSide; p = edgeAt(a, laneNow(a)); }
  }
  const jump = Math.hypot(v.x - p.x, v.z - p.z) > 14, k = jump ? 1 : 1 - Math.pow(0.0008, dt);
  v.x = lerp(v.x, p.x, k); v.z = lerp(v.z, p.z, k); const ty = p.y + 0.3; v.y = Math.abs(v.y - ty) < 1.2 ? ty : lerp(v.y, ty, k); /* على الطلعة لا تتأخر فتغوص */
  const yaw = angLerp(v.yaw, Math.atan2(p.dx, p.dz), jump ? 1 : 1 - Math.pow(0.004, dt)), steer = clamp(angDiff(yaw, v.yaw) / Math.max(dt, 0.001) * 0.35, -0.5, 0.5);
  v.yaw = yaw; v.vx = Math.sin(yaw) * a.v; v.vz = Math.cos(yaw) * a.v; v.w = 0;
  pose(v, dt); spin(v, a.v, dt, steer);
  /* دخان عادم خفيف من الباصات والشاحنات عند الانطلاق */
  if (far < 45 && a.acc > 0.8 && a.v < 6 && (bus || v.type === 'van' || v.type === 'pickup') && R() < dt * 14) { const [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw); puffs.add({ x: v.x - fx * (v.L + 0.2) + lx * v.W * 0.28, y: v.m.position.y + 0.4, z: v.z - fz * (v.L + 0.2) + lz * v.W * 0.28, vx: -fx * 1.2, vy: 0.5, vz: -fz * 1.2, life: 1.1, fade: 0.9, s: 0.3, grow: 1.1, a: 0.22, drag: 1.4, c: EXH }); }
}
const EXH = new THREE.Color(0x4a4a4e);
/* بعد الصدمة تعود السيارة إلى أقرب شارع */
function rejoin(v) {
  const a = v.ai, r = nearestRoad(v.x, v.z); if (!r || r.d > 9) return false;
  const e = r.e, fx = Math.sin(v.yaw), fz = Math.cos(v.yaw), along = ((e.b.x - e.a.x) * fx + (e.b.z - e.a.z) * fz) >= 0 ? 1 : -1;
  a.e = e; a.path = []; if (!a.drv) Object.assign(a, newAgent(v.type), { e }); a.lane = 0; a.off = laneAt(e, 0); a.halt = 0; a.halting = 0; a.still = 0; a.dir = e.one ? 1 : along; const t = clamp(((v.x - e.a.x) * (e.b.x - e.a.x) + (v.z - e.a.z) * (e.b.z - e.a.z)) / (e.len * e.len), 0, 1); a.s = e.len * (a.dir > 0 ? t : 1 - t); a.v = 0; a.ghost = 3; a.wait = 0; a.side = 0; a.yield = 0;
  v.state = 'ai'; return true;
}
function coast(v, dt) {
  const [fx, fz] = fwd(v.yaw), [lx, lz] = lft(v.yaw); let vf = v.vx * fx + v.vz * fz, vl = v.vx * lx + v.vz * lz;
  vf -= Math.sign(vf) * Math.min(Math.abs(vf), (v.driver >= 0 || v.out ? 8 : 3.2) * dt); vl *= Math.exp(-4.5 * dt); v.w *= Math.exp(-2 * dt); v.yaw += v.w * dt;
  const [nx, nz] = fwd(v.yaw), [mx, mz] = lft(v.yaw); v.vx = nx * vf + mx * vl; v.vz = nz * vf + mz * vl; const hit = sweep(v, dt); v.y += clamp(lerp(v.y, groundY(v.x, v.z, v.y) + 0.3, Math.min(1, dt * 14)) - v.y, -13 * dt, 13 * dt);
  if (Math.abs(vl) > 3 && R() < dt * 8) skid(Math.min(1, Math.abs(vl) / 12) * ears(v.x, v.z)[0]);
  spin(v, vf, dt, 0); pose(v, dt, vl * 0.006);
  return hit;
}

/* ---------- الدوار والجسر ---------- */
/* بدون توجيه من اللاعب تلتف السيارة حول الجزيرة عكس عقارب الساعة (السير على اليمين) */
function aroundIsland(v, vf, dt) {
  const o = roundAt(v.x, v.z, 14); if (!o) return;
  const rx = v.x - o.x, rz = v.z - o.z, d = Math.hypot(rx, rz) || 1, [fx, fz] = fwd(v.yaw);
  const ahead = -(rx * fx + rz * fz), miss = Math.abs(rx * fz - rz * fx), blocked_ = ahead > 0 && miss < o.r + v.W / 2 + 0.8;
  const tx = rz / d, tz = -rx / d;
  if (!blocked_ || d > o.r + 12) return;
  const want = d < o.r + 2.4 ? 0.35 : d > o.r + 6 ? -0.2 : 0, wx = tx + rx / d * want, wz = tz + rz / d * want;
  const turn = clamp(angDiff(Math.atan2(wx, wz), v.yaw), -1, 1) * Math.min(1, dt * (blocked_ && d < o.r + 7 ? 6 : 3.2));
  v.yaw += turn; const [nx, nz] = fwd(v.yaw); v.vx += (nx - fx) * vf; v.vz += (nz - fz) * vf;
}
/* حاجز الجسر يرد السيارة، والصدمة القوية تكسره فتسقط */
function guardRail(v, ox, oz, dt) {
  const hitAb = abClamp(v, v.W / 2 - 0.2, true); if (hitAb) { const [nx, nz] = AB_NORMAL, vn = (v.vx * nx + v.vz * nz) * hitAb; if (vn < 0) { v.vx -= nx * vn * hitAb * 1.2; v.vz -= nz * vn * hitAb * 1.2; } return; }
  if (abLoc(v.x, v.z)) return;
  const base = v.y - 0.3; if (base - groundY(ox, oz, -1e9) < 0.9) return;
  if (deckUnder(v.x, v.z, base, -v.W / 2 + 0.25) || groundY(v.x, v.z, base) > base - 1.6) return;
  const k = deckNear(v.x, v.z, base); if (!k) return;
  let nx = v.x - k.x, nz = v.z - k.z; const d = Math.hypot(nx, nz); if (d < 1e-3) return; nx /= d; nz /= d;
  const vn = v.vx * nx + v.vz * nz, edge = Math.max(0.3, k.hw - v.W / 2 + 0.2);
  if (vn > 34) { v.fall = { vy: 2, top: v.y, roll: (R() < 0.5 ? -1 : 1) * 0.7 }; impact(1, 'wall'); fx.sparks(v.x, v.y + 0.6, v.z, -nx, -nz, 40); fx.chips(v.x, v.y + 0.7, v.z, 0x9aa1aa, 16); fx.dust(v.x, v.y, v.z, 10); UI.toast(L('💥 السيارة كسرت حاجز الجسر!', '💥 Through the bridge rail!'), 2600); return; }
  v.x = k.x + nx * edge; v.z = k.z + nz * edge; if (vn > 0) { v.vx -= nx * vn * 1.25; v.vz -= nz * vn * 1.25; v.vx *= 0.97; v.vz *= 0.97; }
  if (vn > 1.1) onImpact(v, null, { imp: vn, x: v.x + nx * v.W / 2, z: v.z + nz * v.W / 2, nx: -nx, nz: -nz, kind: 'wall' }); else if (vn > 0.15) fx_scrape({ x: v.x + nx * v.W / 2, z: v.z + nz * v.W / 2, nx: -nx, nz: -nz });
}
function falling(v, dt) {
  const P = E.player, q = v.fall, u = v.m.userData; q.vy -= 22 * dt; v.y += q.vy * dt; v.x += v.vx * dt; v.z += v.vz * dt; hitWorld(v);
  const floor = groundY(v.x, v.z, v.y) + 0.3;
  if (v.y <= floor) {
    const h = Math.max(0, q.top - floor), imp = Math.min(20, -q.vy * 0.8); v.y = floor; v.fall = null; v.vx *= 0.35; v.vz *= 0.35;
    u.dmg = Math.min(1, u.dmg + h * 0.015); dentAt(v, v.x + Math.sin(v.yaw) * v.L, v.z + Math.cos(v.yaw) * v.L, -Math.sin(v.yaw), -Math.cos(v.yaw), Math.min(1, h / 12)); v.hitT = -9;
    onImpact(v, null, { imp, x: v.x, z: v.z, nx: 0, nz: 1, kind: 'wall' }); fx.dust(v.x, v.y, v.z, 14); fx.smoke(v.x, v.y + 0.8, v.z, 1.2, 1.4); v.m.rotation.z = 0;
  }
  pose(v, dt); if (v.fall) { v.m.rotation.x += 0.25; v.m.rotation.z = q.roll * Math.min(1, (q.top - v.y) / 6); }
  P.carV = Math.hypot(v.vx, v.vz); P.pos.set(v.x, v.y, v.z); engine(true, 0, false, v.type, v.top);
}

/* ---------- قيادة اللاعب ---------- */
let redCool = 0, stuck = 0, smk = 0, heat = 0, warned = false;
/* كثرة التفحيط مخالفة: تحذير أولاً ثم شرطة السير */
function driftWatch(v, dt, sliding) {
  heat = sliding ? heat + dt : Math.max(0, heat - dt * 0.35);
  if (police) return;
  if (heat < 1) warned = false;
  if (heat > 3 && !warned) { warned = true; UI.toast(L('⚠️ التفحيط بالشارع مخالفة وخطر', '⚠️ Street drifting is illegal and dangerous'), 3000); }
  if (heat > 6.5 && sliding) { heat = 0; wantPolice('drift'); }
}
/* نقاط التفحيط: زاوية وسرعة ومدة ومضاعف، تُثبّت بعد الخروج وتضيع بالصدمة */
let hud = null, hudHide = 0;
function driftScore(v, info, dt, hit) {
  if (S.dscore === false) { if (hud) hud.style.display = 'none'; return; }
  const sc = v.scr, out = scoreStep(sc, info, dt, hit);
  if (!hud) {
    if (!sc.live) return;
    hud = document.createElement('div'); hud.id = 'dscore'; hud.dir = 'rtl';
    hud.style.cssText = 'position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:20;pointer-events:none;text-align:center;font:900 26px Cairo,Tahoma,sans-serif;color:#facc15;text-shadow:0 2px 6px #000,0 0 2px #000;white-space:nowrap;line-height:1.2';
    document.body.appendChild(hud);
  }
  if (out.bank) { if (out.bank > (S.driftBest || 0)) { S.driftBest = out.bank; save(); } hud.textContent = L('تفحيطة: ', 'Drift: ') + out.bank + (out.bank >= S.driftBest ? L(' · رقم قياسي', ' · best') : ''); hudHide = 2.2; }
  else if (out.lost !== undefined) { hud.textContent = L('صدمة! راحت النقاط', 'Crash! Points lost'); hudHide = 1.6; }
  else if (sc.live) { hud.textContent = '\u2066' + Math.round(sc.pts) + (sc.mult > 1 ? '  ×' + sc.mult : '') + '\u2069'; hudHide = 0.3; }
  else hudHide -= dt;
  hud.style.display = hudHide > 0 ? 'block' : 'none';
}
/* آثار العجلات على الإسفلت أثناء الدرفت */
const MARKS = 1600, mo = new THREE.Object3D();
let marks = null, mi = 0;
function tyreMarks(v) {
  if (!marks) {
    const g = new THREE.PlaneGeometry(0.36, 1); g.rotateX(-Math.PI / 2);
    marks = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0x08080a, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), MARKS);
    marks.count = 0; marks.frustumCulled = false; v.m.parent.add(marks);
  }
  /* كل عجلة خلفية ترسم خطاً متصلاً من مكانها السابق إلى الحالي */
  const [fx_, fz_] = fwd(v.yaw), [lx, lz] = lft(v.yaw), prev = E.gameT - (v.skidT || 0) < 0.12 ? v.skidP : null, now = [];
  for (const side of [-1, 1]) {
    const x = v.x - fx_ * v.L * 0.65 + lx * side * v.W * 0.42, z = v.z - fz_ * v.L * 0.65 + lz * side * v.W * 0.42; now.push([x, z]);
    const q = prev && prev[side < 0 ? 0 : 1]; if (!q) continue;
    const dx = x - q[0], dz = z - q[1], len = Math.hypot(dx, dz); if (len < 0.02 || len > 3) { now[now.length - 1] = len < 0.02 ? q : [x, z]; continue; }
    mo.position.set(x - dx / 2, v.y - 0.045, z - dz / 2);
    mo.rotation.set(0, Math.atan2(dx, dz), 0); mo.scale.set(1, 1, len + 0.1); mo.updateMatrix(); marks.setMatrixAt(mi, mo.matrix); mi = (mi + 1) % MARKS; marks.count = Math.min(MARKS, marks.count + 1);
  }
  v.skidP = now; v.skidT = E.gameT;
  marks.instanceMatrix.needsUpdate = true;
}
export function playerDrive(dt, inp, keys) {
  const P = E.player, v = P.veh, u = v.m.userData, brake = keys.Space, dmg = Math.min(1, u.dmg);
  const stats = v.own ? P.stats : v, top = stats.top * (1 - 0.2 * dmg), acc = stats.acc * (1 - 0.18 * dmg);
  if (v.fall) return falling(v, dt);
  /* حالة الفيزياء لهذه السيارة (تبدأ من جديد بعد النزول أو الانتقال) */
  if (!v.drv || Math.abs(E.gameT - v.drvT) > 0.3) { v.drv = newState(); v.scr = newScore(); v.st = 0; }
  v.drvT = E.gameT;
  const phys = physOf(v.type), drift = !!(keys.TouchDrift || keys.ShiftLeft || keys.ShiftRight) && !brake;
  const [hx, hz] = fwd(v.yaw), [lx, lz] = lft(v.yaw);
  const c = { u: v.vx * hx + v.vz * hz, s: v.vx * lx + v.vz * lz, r: v.w };
  /* مقود أنعم: لا يقفز من صفر إلى آخره، وأسرع وقت التفحيط */
  v.st = lerp(v.st || 0, inp.x, Math.min(1, dt * (Math.abs(inp.x) > Math.abs(v.st || 0) ? (drift ? 5 : 2.4) : 10)));
  const steer = -v.st * v.turn * (1.45 - Math.min(1.05, Math.abs(c.u) / 26)) * (E.wet > 0.5 ? 0.88 : 1) * (brake ? 1.35 : 1) * (1 - 0.15 * dmg);
  const info = driveStep(v.drv, c, { q: -v.st, raw: inp.x, thr: inp.y > 0.1 ? inp.y : 0, rev: inp.y < -0.1 ? -inp.y : 0, brake, drift },
    { phys, top, acc, brk: v.brk, wet: E.wet, L: v.L, hit: E.gameT - v.hitT < 0.55, rt: steer * clamp(c.u / 7, -1, 1) }, dt);
  let vf = c.u, vl = c.s;
  const off = roadDist(v.x, v.z) > 3.5; if (off && Math.abs(vf) > 14) vf -= Math.sign(vf) * (/x4|rover|pickup/.test(v.type) ? 2 : 9) * dt;
  vf = clamp(vf, -8, top);
  v.w = c.r; v.yaw += v.w * dt;
  const [nx_, nz_] = fwd(v.yaw), [mx_, mz_] = lft(v.yaw);
  v.vx = nx_ * vf + mx_ * vl; v.vz = nz_ * vf + mz_ * vl;
  v.slip = -info.beta; v.sliding = info.sliding; /* slip: زاوية مقدمة السيارة عن اتجاه حركتها */
  const ox = v.x, oz = v.z;
  const hit = sweep(v, dt);
  if (hit) {
    onImpact(v, null, hit);
    if (Math.hypot(v.vx, v.vz) > 6 && hit.imp < 1.5 && R() < dt * 16) { fx_scrape(hit); }
  }
  guardRail(v, ox, oz, dt);
  /* المؤثرات من حالة الإطارات الفعلية لا من الزر */
  const smoke = Math.max(info.sliding ? info.slip : 0, info.wheelspin);
  if (smoke > 0.04) {
    if (!off) tyreMarks(v);
    const [ex, ez] = fwd(v.yaw), [sx, sz] = lft(v.yaw), low = Q.q === 'low' ? 0.55 : 1;
    for (smk += dt * (8 + 40 * smoke) * low; smk >= 1; smk--) for (const side of [-1, 1]) fx.tyre(v.x - ex * v.L * 0.68 + sx * side * v.W * 0.45, v.y + 0.05, v.z - ez * v.L * 0.68 + sz * side * v.W * 0.45, smoke, off, E.night);
  }
  drifting(smoke, info.V, info.load);
  driftWatch(v, dt, info.sliding);
  driftScore(v, info, dt, E.gameT - v.hitT < 0.1);
  v.x = clamp(v.x, BOUNDS.x0 + 6, BOUNDS.x1 - 6); v.z = clamp(v.z, BOUNDS.z0 + 6, BOUNDS.z1 - 6);
  if ((brake || inp.y < -0.5) && vf > 9 && R() < dt * 9) skid(Math.min(1, vf / 22));
  /* فكّ التعليق: ضغط على البنزين دون حركة يعيد السيارة إلى أقرب شارع */
  stuck = Math.abs(inp.y) > 0.3 && Math.hypot(v.x - ox, v.z - oz) < 2 * dt ? stuck + dt : 0;
  if (stuck > 2) { stuck = 0; const r = nearestRoad(v.x, v.z); if (r) { v.x = r.x; v.z = r.z; v.yaw = Math.abs(angDiff(r.h, v.yaw)) < Math.PI / 2 ? r.h : r.h + Math.PI; v.vx = v.vz = v.w = 0; UI.toast(L('🔧 أعدناك إلى الشارع', '🔧 Back on the road')); } }
  /* لا تصحيح تلقائي للاتجاه: السيارة تمشي مستقيمة ما دام اللاعب لا يلف */
  if (!v.fall) v.y += clamp(lerp(v.y, groundY(v.x, v.z, v.y) + 0.3, Math.min(1, dt * 14)) - v.y, -13 * dt, 13 * dt); // بلا رجّة عند التحام المسارات
  if (Math.abs(inp.x) < 0.12 && vf > 2 && !drift && !info.sliding) aroundIsland(v, vf, dt); /* فقط عندما تكون جزيرة الدوار أمامك */
  /* ميلان الهيكل من انتقال الوزن، ورجّة خفيفة وقت الانزلاق */
  v.lean = -v.drv.ax * 0.0022; v.shake = smoke * 0.011 + info.wheelspin * 0.006;
  pose(v, dt, clamp(v.drv.ay * 0.0055, -0.085, 0.085));
  spin(v, vf, dt, info.sliding || v.drv.dg > 0.3 ? clamp(info.delta, -0.6, 0.6) : -inp.x * 0.45);
  if (info.wheelspin > 0.05) for (const w of u.wheels) if (!w.front) w.spin.rotation.x += info.wheelspin * 30 * dt;
  u.tail.emissiveIntensity = brake || (inp.y < -0.1 && vf > 0.5) ? 2.8 : E.night > 0.5 ? 1.2 : 0.35; u.head.emissiveIntensity = E.night > 0.4 ? 2.4 : 0.3;
  if (u.siren) flash(u.siren);
  P.carV = vf < -0.5 ? vf : Math.hypot(vf, vl); P.carH = v.yaw; P.pos.set(v.x, v.y, v.z); P.h = v.yaw;
  const moved = Math.hypot(v.x - ox, v.z - oz) * 2; /* مقياس الخريطة 1:2 */
  E.moved(moved);
  /* الإشارة الحمراء */
  redCool -= dt; if (redCool < 0 && Math.abs(vf) > 6) for (const s of E.W.signals) if (Math.hypot(v.x - s.n.x, v.z - s.n.z) < 7) { const ax = Math.abs(Math.sin(v.yaw)) > 0.7 ? 0 : 1; if (!signalGreen(s, ax, E.gameT)) { redCool = 8; S.safety = Math.max(0, S.safety - 5); S.coins = Math.max(0, S.coins - 5); E.kmReset(); sfx('bad'); UI.toast(L('🚦 قطعت الإشارة الحمراء: ‎−5 🪙', '🚦 Red light: −5 🪙')); UI.coach('angry', L('الإشارة حمرا! وقّف وقّف!', 'Red light! Stop!'), 'ar-21'); save(); if (!v.own) wantPolice(); } else redCool = 3; break; }
  engine(true, vf, inp.y > 0.1, v.type, v.top);
}
let scrapeT = 0;
function fx_scrape(h) { if (E.gameT - scrapeT < 0.09) return; scrapeT = E.gameT; scrape(0.8); fx.sparks(h.x, E.player.veh.y + 0.55, h.z, h.nx, h.nz, 6); }
const flash = (siren_) => siren_.forEach((s, i) => (s.material.emissiveIntensity = (Math.floor(E.gameT * 5) + i) % 2 ? 2.6 : 0.25));
/* القيادة التلقائية تحرّك السيارة مباشرة */
export function autoMove(x, z, yaw, dt, vf = 26) { const v = E.player.veh; v.x = x; v.z = z; v.yaw = yaw; const gy = groundY(x, z, v.y) + 0.3; v.y = Math.abs(gy - v.y) > 3 ? gy : v.y + clamp(gy - v.y, -13 * dt, 13 * dt); v.vx = v.vz = v.w = 0; pose(v, dt); spin(v, vf, dt, 0); v.m.rotation.x = 0; E.player.pos.set(v.x, v.y, v.z); E.player.h = yaw; }
export function slow(k) { const v = E.player.veh; if (v) { v.vx *= k; v.vz *= k; v.w *= k; } E.player.carV *= k; }

/* ---------- أخذ السيارة والنزول منها ---------- */
export const busy = () => !!seq;
/* أقرب سيارة يمكن ركوبها من مكان اللاعب */
export function nearTarget(p) {
  let best = null, bd = 2.3;
  for (const v of vehicles) { if (v.state === 'police' || Math.abs(v.x - p.x) > 9 || Math.abs(v.z - p.z) > 9 || Math.hypot(v.vx, v.vz) > 3.5) continue; const d = boxDist(v, p) - (v.own ? 0.6 : 0); if (d < bd) { bd = d; best = v; } }
  for (const o of obstacles(p.x, p.z)) { if (o.kind !== 'car') continue; const s = spec(o.type), d = boxDist({ x: o.x, z: o.z, yaw: o.yaw, L: s.L, W: s.W }, p); if (d < bd) { bd = d; best = o; } }
  if (!best && own && boxDist(own, p) < 7) best = own;
  if (!best) return null;
  return { veh: best, label: best === own ? L('اركب سيارتك', 'Get in your car') : L('خذ ' + (NAME[best.type] || NAME.sedan)[0], 'Take the ' + (NAME[best.type] || NAME.sedan)[1]) };
}
export function carAction() {
  const P = E.player; if (seq || E.cur) return;
  if (P.inCar && P.veh.fall) return;
  if (P.inCar) { if (Math.abs(P.carV) > 3) return UI.toast(L('خفّف السرعة أولاً', 'Slow down first')); return beginExit(); }
  const t = nearTarget(P.pos);
  if (t) return beginTake(t.veh);
  summon();
}
function beginTake(t) {
  let v = t;
  if (t.kind === 'car') { v = promote(t); v.state = 'parked'; }
  if (v.state === 'ai' || v.state === 'net') v.state = 'held';
  v.vx = v.vz = v.w = 0; pose(v, 1);
  if (v.out) removeOwner(v.out);
  const side = blocked(doorPoint(v, 1)) ? -1 : 1;
  seq = { v, t: 0, phase: 'walk', side, to: doorPoint(v, side), aside: null, owner: null };
}
function beginExit() {
  const P = E.player, v = P.veh; v.vx = v.vz = v.w = 0; P.carV = 0; P.inCar = false; v.state = 'held'; engine(false, 0, false);
  const side = blocked(doorPoint(v, 1)) ? -1 : 1;
  P.pos.copy(seatPoint(v)); P.h = v.yaw; P.model.position.copy(P.pos); P.model.visible = false; E.scene.add(P.model);
  seq = { v, t: 0, phase: 'xopen', side, to: doorPoint(v, side) };
}
function seqStep(dt) {
  const P = E.player, s = seq, v = s.v, m = P.model; s.t += dt;
  const next = (ph) => { s.phase = ph; s.t = 0; };
  const face = (x, z) => (P.h = angLerp(P.h, Math.atan2(x - P.pos.x, z - P.pos.z), Math.min(1, dt * 12)));
  const door = (k) => { if (s.side > 0) openDoor(v.m, clamp(k, 0, 1)); };
  let anim = 'idle', speed = 0;
  if (s.phase === 'walk') {
    const dx = s.to.x - P.pos.x, dz = s.to.z - P.pos.z, d = Math.hypot(dx, dz), step = 4.6 * dt;
    if (d > step && s.t < 1.6) { P.pos.x += dx / d * step; P.pos.z += dz / d * step; P.pos.y = groundY(P.pos.x, P.pos.z, P.pos.y) + 0.3; face(s.to.x, s.to.z); anim = 'run'; speed = 4.6; }
    else { P.pos.copy(s.to); next('open'); }
  } else if (s.phase === 'open') {
    face(v.x, v.z); door(s.t / 0.35); anim = 'interact';
    if (s.t > 0.45) { if (v.driver >= 0 && !v.own) { s.owner = stepOut(v, 'owner'); s.owner.to = doorPoint(v, s.side); const [fx, fz] = fwd(v.yaw); s.owner.to.x -= fx * 1.15; s.owner.to.z -= fz * 1.15; s.from = P.pos.clone(); s.aside = P.pos.clone().add(new THREE.Vector3(fx * 0.7, 0, fz * 0.7)); v.driver = -1; bubble(v, L('هاي سيارتي! وين رايح؟', 'That is my car! Where are you going?')); if (S.lang === 'ar') { line(['t-1', 't-2', 't-3'], 1, 0); setTimeout(() => line(['t-4', 't-3'], 0.8, 0), 3800); } else speak('Hey, that is my car!'); next('eject'); } else next('enter'); }
  } else if (s.phase === 'eject') {
    const k = Math.min(1, s.t / 0.9); P.pos.lerpVectors(s.from, s.aside, Math.min(1, k * 2)); face(v.x, v.z); if (k >= 1) next('enter');
  } else if (s.phase === 'enter') {
    if (!s.start) s.start = P.pos.clone(); const k = Math.min(1, s.t / 0.42); P.pos.lerpVectors(s.start, seatPoint(v), k); P.h = angLerp(P.h, v.yaw, Math.min(1, dt * 14)); anim = 'sit';
    if (k >= 1) { m.visible = false; setDriver(v.m, 3); next('close'); }
  } else if (s.phase === 'close') {
    door(1 - s.t / 0.3); if (s.t > 0.32) return finishEnter(v);
  } else if (s.phase === 'xopen') {
    door(s.t / 0.3); if (s.t > 0.3) { setDriver(v.m, -1); m.visible = true; next('xout'); }
  } else if (s.phase === 'xout') {
    const k = Math.min(1, s.t / 0.55); P.pos.lerpVectors(seatPoint(v), s.to, k); P.h = Math.atan2(s.to.x - v.x, s.to.z - v.z); anim = 'walk'; speed = 1.4; if (k >= 1) next('xclose');
  } else if (s.phase === 'xclose') {
    door(1 - s.t / 0.3); if (s.t > 0.3) { openDoor(v.m, 0); v.state = 'parked'; seq = null; sfx('door'); }
  }
  m.position.copy(P.pos); m.rotation.y = P.h; drive(m, anim, dt, speed);
}
function finishEnter(v) {
  const P = E.player; openDoor(v.m, 0); P.veh = v; P.car = v.m; P.inCar = true; P.model.visible = false; P.carH = v.yaw; P.carV = 0; v.warned = false;
  ownLights(v.m); setDriver(v.m, 3); for (const q of v.m.userData.pax || []) q.visible = false; sfx('door'); seq = null;
  if (v.traffic) { v.traffic = false; v.ai = null; E.later(() => { if (!netClient) addTraffic(1 + (R() * 9 | 0)); }, 4); }
  v.state = 'player';
  if (!v.own && !v.secret) { S.safety = Math.max(0, S.safety - 2); save(); UI.toast(L('⚠️ هاي مش سيارتك! (السلامة ‎−2) — سوق بأمان وإلا بتيجي الشرطة', '⚠️ Not your car! (safety −2) — drive safely or the police will come'), 4200); }
}
/* السائق يقع من سيارة بطيئة (مؤثر السقوط): السيارة تكمل تدحرجها وحدها */
export function ejectDriver() {
  const P = E.player, v = P.veh; if (!P.inCar || seq || E.cur || v.fall || Math.hypot(v.vx, v.vz) > 9) return null;
  let s = 1, d = doorPoint(v, 1); if (blocked(d)) { s = -1; d = doorPoint(v, -1); }
  const [lx, lz] = lft(v.yaw), [fx, fz] = fwd(v.yaw), b = v.seat.z + 0.1;
  P.inCar = false; engine(false, 0, false); v.state = 'loose'; v.stopT = 0; setDriver(v.m, -1); openDoor(v.m, 1); P.h = v.yaw;
  E.later(() => openDoor(v.m, 0), 3.5);
  return { x: v.x + lx * s * v.W * 0.32 + fx * b, y: v.y, z: v.z + lz * s * v.W * 0.32 + fz * b, yaw: v.yaw, side: [lx * s, lz * s], vx: v.vx, vz: v.vz };
}
function forceOut() {
  const P = E.player, v = P.veh; if (seq) { if (seq.v.state === 'held') seq.v.state = 'parked'; openDoor(seq.v.m, 0); seq = null; }
  if (P.inCar) { P.inCar = false; engine(false, 0, false); const d = doorPoint(v, blocked(doorPoint(v, 1)) ? -1 : 1); P.pos.copy(d); v.state = 'parked'; setDriver(v.m, -1); }
  P.model.visible = true; E.scene.add(P.model); P.model.position.copy(P.pos);
}

/* ركوب فوري (للقيادة التلقائية) */
export function hopIn() { const P = E.player; if (P.inCar) return true; if (!own || seq || E.cur) return false; if (boxDist(own, P.pos) > 9) summon(); finishEnter(own); return true; }
/* من يمشي لا يخترق السيارات ولا الأشجار */
export function pushOut(p, r) {
  const out = (x, z, rr) => { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), min = rr + r; if (d < min && d > 1e-4) { p.x = x + dx / d * min; p.z = z + dz / d * min; } };
  for (const v of vehicles) if (Math.abs(v.x - p.x) < 7 && Math.abs(v.z - p.z) < 7) for (const q of probes(v)) out(q.x, q.z, q.r - 0.04);
  for (const o of obstacles(p.x, p.z)) { if (o.kind !== 'car') out(o.x, o.z, o.r); else if (Math.abs(o.x - p.x) < 5 && Math.abs(o.z - p.z) < 5) { const s = spec(o.type); for (const q of probes({ x: o.x, z: o.z, yaw: o.yaw, L: s.L, W: s.W })) out(q.x, q.z, q.r - 0.04); } }
}

/* ---------- سيارة اللاعب ---------- */
export function setOwn(d, color) {
  const P = E.player, old = own, was = old && P.veh === old;
  own = veh(d.type, color, { own: true, state: was && P.inCar ? 'player' : 'parked', stats: d, driver: -1 });
  if (old) { own.x = old.x; own.y = old.y; own.z = old.z; own.yaw = old.yaw; dispose(old); }
  else { own.x = P.pos.x; own.z = P.pos.z; own.y = P.pos.y; }
  if (was && P.inCar) { P.veh = own; P.car = own.m; setDriver(own.m, 3); }
  else if (was || !P.veh) { P.veh = own; P.car = own.m; }
  pose(own, 1);
}
export function repairOwn() { if (own) { repairCar(own.m); own.warned = false; } }
export function summon() {
  const P = E.player; if (E.cur || !own) return;
  if (P.inCar && P.veh === own) return;
  const r = nearestRoad(P.pos.x, P.pos.z), o = r.e.one ? r.e.w * 0.2 : r.e.w / 4; let best = { x: r.x - Math.cos(r.h) * o, z: r.z + Math.sin(r.h) * o };
  /* إن كان الشارع بعيداً تُنزَل السيارة في ساحة قريبة من اللاعب */
  if (r.d > 4.5) { const q = { x: P.pos.x + 3.4, z: P.pos.z + 1 }; collide(q, 2); if (Math.hypot(q.x - P.pos.x, q.z - P.pos.z) < 5) best = q; }
  own.x = best.x; own.z = best.z; own.y = groundY(best.x, best.z) + 0.3; own.yaw = r.h; own.vx = own.vz = own.w = 0; own.state = 'parked'; openDoor(own.m, 0); pose(own, 1);
  if (!P.inCar) { P.veh = own; P.car = own.m; P.carH = own.yaw; P.carV = 0; }
  carHorn(own.type, 0.7); UI.toast(L('وصلت سيارتك', 'Your car is here'));
}
/* عند الانتقال السريع أو دخول مبنى */
export function leaveAll() { if (seq || E.player.inCar) forceOut(); endPolice(); }

/* ---------- شرطة السير ---------- */
const trail = [];
function wantPolice(why) {
  const tafheet = why === 'drift';
  if (police || !E.player.inCar || (!tafheet && (E.player.veh.own || E.player.veh.secret)) || E.cur) return;
  let from = trail[Math.max(0, trail.length - 18)];
  const [fx, fz] = fwd(E.player.veh.yaw);
  if (!from || Math.hypot(from.x - E.player.veh.x, from.z - E.player.veh.z) < 25) { const r = nearestRoad(E.player.veh.x - fx * 48, E.player.veh.z - fz * 48); from = { x: r.x, z: r.z }; }
  const v = veh('police', 0xf4f4f2, { state: 'police', driver: 4, x: from.x, z: from.z, y: groundY(from.x, from.z) + 0.3, yaw: E.player.veh.yaw });
  police = { v, i: Math.max(0, trail.length - 18), t: 0, leaving: false, said: 0, why };
  UI.coach('angry', L('شرطة السير وراك! وقّف على اليمين.', 'Traffic police! Pull over.'), 'ar-9'); UI.toast(tafheet ? L('🚓 مخالفة تفحيط: وقّف على اليمين', '🚓 Drifting violation: pull over') : L('🚓 وقّف على اليمين', '🚓 Pull over'), 3500);
}
function endPolice() { if (!police) return; siren(0); dispose(police.v); police = null; }
function caught() {
  if (police.why === 'drift') return ticket();
  const P = E.player; S.coins = Math.max(0, S.coins - 15); S.safety = Math.max(0, S.safety - 5); save(); sfx('bad');
  const taken = P.inCar ? P.veh : null;
  forceOut();
  UI.toast(L('🚓 مخالفة سير ‎−15 🪙 — السيارة رجعت لصاحبها', '🚓 Traffic fine −15 🪙 — the car goes back to its owner'), 4500);
  if (E.violation) E.later(() => E.violation(L('🚓 مخالفة: أخذت سيارة مش إلك', '🚓 Violation: you took a car that is not yours')), 2.5);
  policeShout(1, 5); E.later(() => policeShout(1, 8), 6); UI.coach('worried', L('احترم ممتلكات غيرك وقوانين السير.', 'Respect others and the traffic rules.'), 'ar-4');
  if (taken && !taken.own) { dispose(taken); P.veh = own; P.car = own.m; }
  summon(); police.leaving = true; police.t = 0; siren(0);
}
/* مخالفة التفحيط: غرامة وتبقى السيارة مع صاحبها */
function ticket() {
  heat = 0; sfx('bad'); police.leaving = true; police.t = 0; siren(0);
  if (E.violation) E.violation(L('🚓 مخالفة تفحيط وتعريض الناس للخطر', '🚓 Fined for dangerous drifting'));
  else { S.coins = Math.max(0, S.coins - 15); save(); UI.toast(L('🚓 مخالفة تفحيط ‎−15 🪙', '🚓 Drifting fine −15 🪙'), 4200); }
  S.safety = Math.max(0, S.safety - 5); save();
  UI.coach('worried', L('التفحيط بالشارع خطر عليك وعلى غيرك.', 'Street drifting puts you and others at risk.'), 'ar-4');
}
function drivePolice(dt) {
  const P = E.player, v = police.v; police.t += dt; flash(v.m.userData.siren || []);
  const me = P.inCar ? P.veh : P.pos, d = dist2(v, me);
  let tx = me.x, tz = me.z, sp = d > 35 ? 34 : Math.min(32, Math.abs(P.inCar ? P.carV : 0) + 7);
  if (police.leaving) { const [fx, fz] = fwd(v.yaw); tx = v.x + fx * 20; tz = v.z + fz * 20; sp = 8; if (police.t > 5) return endPolice(); }
  else {
    if (d > 18) { while (police.i < trail.length - 1 && Math.hypot(trail[police.i].x - v.x, trail[police.i].z - v.z) < 5) police.i++; const q = trail[police.i]; if (q && Math.hypot(q.x - v.x, q.z - v.z) < 90) { tx = q.x; tz = q.z; } }
    if (d < 9) sp = P.inCar ? Math.min(sp, Math.max(0, Math.abs(P.carV) - 1)) : 0;
    if (d < 10.5 && police.t > 4 && (!P.inCar || Math.abs(P.carV) < 1.5) && !seq) return caught();
    if (d > 450) return endPolice();
    siren(clamp(1.2 - d / 90, 0.15, 1));
    police.said += dt; if (police.said > 4.5 && d < 45) { police.said = 0; if (!police.n) airHorn(0.9); police.n = (police.n || 0) + 1; bubble(v, policeShout(1, police.n % 5 === 1 ? 0 : (police.n - 1) % 5) || L('وقّف على اليمين!', 'Pull over!')); }
  }
  const want = Math.atan2(tx - v.x, tz - v.z), yaw = angLerp(v.yaw, want, Math.min(1, dt * 4));
  const steer = clamp(angDiff(yaw, v.yaw) * 4, -0.5, 0.5); v.yaw = yaw; v.vx = Math.sin(yaw) * sp; v.vz = Math.cos(yaw) * sp; v.w = 0;
  v.x += v.vx * dt; v.z += v.vz * dt; v.y += clamp(lerp(v.y, groundY(v.x, v.z, v.y) + 0.3, Math.min(1, dt * 10)) - v.y, -13 * dt, 13 * dt);
  const q = { x: v.x, z: v.z }; if (collide(q, 1.1)) { v.x = q.x; v.z = q.z; }
  pose(v, dt); spin(v, sp, dt, steer);
}

/* ---------- أغراض الرصيف: بسطات وكراسي وطاولات وحاويات ---------- */
const PROP = { stall: { r: 0.85, h: 0.9, keep: 0.93 }, chair: { r: 0.32, h: 0.45, keep: 0.995 }, table: { r: 0.45, h: 0.45, keep: 0.99 }, bin: { r: 0.62, h: 0.6, keep: 0.86 }, cone: { r: 0.25, h: 0.35, keep: 0.998 }, boxes: { r: 0.45, h: 0.45, keep: 0.99 } };
const propGeos = new Map();
function propGeo(type) {
  if (propGeos.has(type)) return propGeos.get(type);
  const g = GB(), q = rng(type.length * 71), h = PROP[type].h;
  const bx = (w, hh, d, x, y, z, c, rg = 0.8, mt = 0, ry, rz) => g.box(w, hh, d, x, y - h, z, c, rg, mt, 0, ry || 0, rz || 0);
  if (type === 'stall') {
    bx(1.5, 0.07, 0.85, 0, 0.76, 0, 0x8a5a32); for (const x of [-0.68, 0.68]) for (const z of [-0.36, 0.36]) bx(0.06, 0.76, 0.06, x, 0.38, z, 0x6d4526);
    for (const x of [-0.55, 0.55]) g.geo(new THREE.TorusGeometry(0.2, 0.035, 6, 18), 0x222226, 0.7, 0.2, x, 0.21 - h, 0.45);
    [[-0.45, 0xc8261c], [0.03, 0xf08a12], [0.5, 0x3f8c2b]].forEach(([x, c]) => { bx(0.42, 0.12, 0.7, x, 0.86, 0, 0x7a5a36); for (let i = 0; i < 16; i++) g.ball(0.066, x - 0.14 + (i % 4) * 0.095, 0.95 - h + q() * 0.04, -0.24 + (i / 4 | 0) * 0.16, c, 0.45, 0, 1, 0.95, 1, 7, 6); });
    for (const x of [-0.72, 0.72]) bx(0.035, 1.3, 0.035, x, 1.4, -0.4, 0x9aa0a6, 0.4, 0.8);
    for (let i = 0; i < 8; i++) g.box(0.2, 0.025, 1.05, -0.7 + i * 0.2, 2.05 - h, -0.05, i % 2 ? 0xf2f0ea : 0xb52a24, 0.9, 0, 0.16);
  } else if (type === 'chair') {
    const c = 0xe9e9e4; bx(0.44, 0.045, 0.42, 0, 0.45, 0, c, 0.5); bx(0.44, 0.4, 0.045, 0, 0.7, -0.19, c, 0.5); for (const x of [-0.19, 0.19]) for (const z of [-0.18, 0.18]) bx(0.035, 0.45, 0.035, x, 0.225, z, c, 0.5);
  } else if (type === 'table') {
    g.cyl(0.38, 0.38, 0.035, 0, 0.72 - h, 0, 0xb9906a, 0.6, 0, 0, 0, 0, 20); g.cyl(0.03, 0.03, 0.7, 0, 0.36 - h, 0, 0x55585e, 0.4, 0.8); g.cyl(0.22, 0.24, 0.03, 0, 0.015 - h, 0, 0x55585e, 0.4, 0.8);
    for (const [x, z] of [[0.14, 0.05], [-0.1, -0.12], [-0.05, 0.15]]) { g.cyl(0.035, 0.03, 0.085, x, 0.78 - h, z, 0x8a2f10, 0.15, 0.1, 0, 0, 0, 10); g.cyl(0.05, 0.05, 0.006, x, 0.74 - h, z, 0xf1f1ee, 0.3, 0.1, 0, 0, 0, 10); }
  } else if (type === 'bin') {
    bx(1.15, 0.85, 0.72, 0, 0.62, 0, 0x2f6b46, 0.55, 0.5); bx(1.2, 0.07, 0.78, 0, 1.08, 0, 0x255438, 0.55, 0.5); for (const x of [-0.45, 0.45]) for (const z of [-0.28, 0.28]) g.cyl(0.09, 0.09, 0.07, x, 0.1 - h, z, 0x141416, 0.9, 0, 0, 0, Math.PI / 2, 10); for (const x of [-0.6, 0.6]) bx(0.05, 0.08, 0.6, x, 0.95, 0, 0x9aa0a6, 0.4, 0.8); bx(0.5, 0.16, 0.012, 0, 0.66, 0.367, 0xf0f0ea);
  } else if (type === 'cone') {
    bx(0.36, 0.035, 0.36, 0, 0.018, 0, 0x1c1c1e); g.cyl(0.035, 0.14, 0.62, 0, 0.34 - h, 0, 0xf0621a, 0.6, 0, 0, 0, 0, 16); g.cyl(0.072, 0.095, 0.13, 0, 0.4 - h, 0, 0xf4f4f2, 0.3, 0.1, 0, 0, 0, 16);
  } else {
    for (const [x, y, z, s, ry] of [[-0.14, 0.2, 0, 0.42, 0.2], [0.24, 0.16, 0.14, 0.34, -0.4], [-0.02, 0.535, 0.02, 0.32, 0.6]]) { bx(s, s * 0.9, s, x, y, z, 0xa9804f, 0.95, 0, ry); bx(s * 0.18, 0.006, s + 0.006, x, y + s * 0.452, z, 0xd8c9a0, 0.6, 0, ry); }
  }
  const out = g.build(); propGeos.set(type, out); return out;
}
const props = new Map(), broken = new Map();
export const propList = () => [...props.values()];
const MARKET = ['balad', 'theatre', 'jabal', 'sweifieh', 'boulevard', 'gardens', 'dakhliya', 'weibdeh', 'jara'];
const h01 = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
let propT = 0;
function manageProps(dt) {
  propT -= dt; if (propT > 0) return; propT = 0.7;
  const p = E.player.pos, want = [];
  for (const e of edgesNear(p.x, p.z, 55)) {
    if (e.el || e.tunnel || e.c === 4 || e.c === 0 || e.len < 12) continue;
    const mx = (e.a.x + e.b.x) / 2, mz = (e.a.z + e.b.z) / 2, market = MARKET.some((id) => { const a = area(id); return Math.hypot(a.x - mx, a.z - mz) < 230; });
    const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len;
    for (let s = 5, n = 0; s < e.len - 5; s += 6.5, n++) {
      const h = h01(e.a.i, e.b.i, n); if (h > (market ? 0.34 : 0.07)) continue;
      const side = h01(e.b.i, n, e.a.i) < 0.5 ? 1 : -1, off = side * (e.w / 2 + 1.25), x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off, d = Math.hypot(x - p.x, z - p.z);
      if (d > 55 || roadDist(x, z) < 0.5) continue;
      const type = weigh(market ? [['stall', 38], ['chair', 18], ['table', 14], ['boxes', 16], ['bin', 9], ['cone', 5]] : [['bin', 40], ['boxes', 24], ['chair', 14], ['cone', 22]], h01(n, e.a.i, e.b.i));
      want.push({ key: e.a.i + ':' + e.b.i + ':' + n, x, z, type, d, yaw: Math.atan2(dx, dz) + (side > 0 ? -Math.PI / 2 : Math.PI / 2) });
    }
  }
  for (const [k, q] of props) if (!q.flying && Math.hypot(q.x - p.x, q.z - p.z) > 85) { E.scene.remove(q.mesh); props.delete(k); }
  want.sort((a, b) => a.d - b.d);
  for (const w of want) {
    if (props.size >= 30) break;
    if (props.has(w.key) || (broken.get(w.key) || -999) > E.gameT - 90 || collide({ x: w.x, z: w.z }, 0.6)) continue;
    const mesh = new THREE.Mesh(propGeo(w.type), bodyMat()); mesh.castShadow = Q.q !== 'low'; const y = groundY(w.x, w.z) + 0.22 + PROP[w.type].h;
    mesh.position.set(w.x, y, w.z); mesh.rotation.y = w.yaw; E.scene.add(mesh); props.set(w.key, { ...w, mesh, y, r: PROP[w.type].r, flying: false, vx: 0, vy: 0, vz: 0, ax: 0, az: 0, t: 0 });
  }
}
function hitProps(v) {
  const speed = Math.hypot(v.vx, v.vz); if (speed < 0.6) return;
  for (const q of props.values()) {
    if (q.flying || Math.abs(q.x - v.x) > v.L + 2 || Math.abs(q.z - v.z) > v.L + 2 || Math.abs(q.y - v.y) > 2.6) continue;
    for (const p of probes(v)) {
      const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz); if (d >= p.r + q.r) continue;
      const nx = dx / (d || 1), nz = dz / (d || 1); q.flying = true; q.t = 0; q.vx = v.vx * 0.95 + nx * 2.4; q.vz = v.vz * 0.95 + nz * 2.4; q.vy = 1.8 + speed * 0.17; q.ax = (R() - 0.5) * 9; q.az = (R() - 0.5) * 9;
      const k = PROP[q.type].keep; v.vx *= k; v.vz *= k; broken.set(q.key, E.gameT);
      if (v === E.player.veh) { impact(clamp(0.18 + speed / 34, 0, 0.8), 'prop'); E.kick(q.type === 'bin' || q.type === 'stall' ? 0.14 : 0.05); }
      if (q.type === 'stall') fx.fruit(q.x, q.y, q.z, v.vx, v.vz); else fx.dust(q.x, q.y - 0.3, q.z, 3);
      break;
    }
  }
}
function updateProps(dt) {
  for (const q of props.values()) {
    if (!q.flying) continue; q.t += dt; q.vy -= 12 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
    q.mesh.rotation.x += q.ax * dt; q.mesh.rotation.z += q.az * dt;
    const floor = groundY(q.x, q.z, q.y) + 0.24 + Math.min(PROP[q.type].h, 0.45);
    if (q.y < floor) { q.y = floor; q.vy = Math.abs(q.vy) > 2.2 ? -q.vy * 0.3 : 0; q.vx *= 0.72; q.vz *= 0.72; q.ax *= 0.6; q.az *= 0.6; }
    const w = { x: q.x, z: q.z }; if (collide(w, 0.3)) { q.x = w.x; q.z = w.z; q.vx *= -0.3; q.vz *= -0.3; }
    q.mesh.position.set(q.x, q.y, q.z);
    if (q.t > 1 && Math.hypot(q.vx, q.vz) < 0.3 && Math.abs(q.vy) < 0.3) { q.flying = false; q.mesh.rotation.x = Math.round(q.mesh.rotation.x / (Math.PI / 2)) * Math.PI / 2; q.mesh.rotation.z = Math.round(q.mesh.rotation.z / (Math.PI / 2)) * Math.PI / 2; }
  }
}

/* ---------- المشاة: يبتعدون عن السيارات ولا يُدهسون ---------- */
/* قاعدة المشاة: على الرصيف دائماً، والقطع فقط من ممر المشاة عند الإشارة وهي حمراء للسيارات */
const sideOff = (p) => (p.e.w / 2 + 0.95) * p.side;
/* على جسر عبدون يمشي الناس على الممشى الخارجي فقط */
function outerSide(p) { if (!p.e.ab) return; const a = edgeAt(p, sideOff(p)), q = abLoc(a.x, a.z); if (q && Math.abs(q.o) < AB.ROAD) p.side = -p.side; }
/* باقي الجسور المرتفعة بلا ممشى فلا يمشي عليها أحد */
const noWalk = (e) => e.el && !e.ab && Math.max(e.a.off, e.b.off) > 2.2;
function onWalk(x, z) { return roadDist(x, z) >= 0.3; }
function spawnPed(p, rmin = 35) { const c = anchorOf(peds.indexOf(p) < 0 ? peds.length : peds.indexOf(p), E.player.pos); for (let i = 0; i < 12; i++) { placeAgent(p, c, false, rmin, 150); if (!p.e) break; if (noWalk(p.e)) continue; outerSide(p); const a = edgeAt(p, sideOff(p)); if (onWalk(a.x, a.z)) break; } p.off = 0; p.dodge = 0; p.cross = null; p.cool = 0; }
function turnBack(p) { p.dir = -p.dir; p.side = -p.side; p.s = Math.max(0, p.e.len - p.s); }
/* مكان ممر المشاة يبعد 6.4 م عن عقدة الإشارة */
function walkPed(p, dt) {
  const before = edgeAt(p, sideOff(p)), rem = p.e.len - p.s;
  p.cool -= dt;
  if (p.cool <= 0 && rem <= 6.6 && rem > 5 && !p.e.el) {
    const sig = E.W.signals.find((s) => s.n === before.end);
    if (sig) { p.cool = 12; if (R() < 0.45) { p.s = p.e.len - 6.4; p.cross = { sig, axis: Math.abs(before.dx) > Math.abs(before.dz) ? 0 : 1, t: 0, go: false }; return; } }
  }
  const e0 = p.e, s0 = p.s, d0 = p.dir;
  advance(p, p.v * dt);
  if (p.e !== e0 && noWalk(p.e)) { p.e = e0; p.s = s0; p.dir = d0; turnBack(p); return; }
  outerSide(p);
  const a = edgeAt(p, sideOff(p));
  if (p.e !== e0 && !(p.e.ab && e0.ab)) {
    /* شارع جديد: نختار الرصيف الأقرب، ولا ننتقل إليه إن كان الطريق إليه يمرّ فوق الإسفلت */
    const other = edgeAt(p, -sideOff(p));
    let b = a; if (Math.hypot(other.x - before.x, other.z - before.z) < Math.hypot(a.x - before.x, a.z - before.z)) { p.side = -p.side; b = other; }
    let ok = Math.hypot(b.x - before.x, b.z - before.z) < 6;
    for (let k = 0; ok && k <= 4; k++) ok = onWalk(before.x + (b.x - before.x) * k / 4, before.z + (b.z - before.z) * k / 4);
    if (!ok) { p.e = e0; p.s = s0; p.dir = d0; p.side = a === b ? p.side : -p.side; turnBack(p); }
  } else if (!onWalk(a.x, a.z) && onWalk(before.x, before.z)) turnBack(p);
}
function updatePeds(dt) {
  const me = E.player.inCar ? E.player.veh : E.player.pos; let n = 0;
  const pedK = trafficPrefs().ped;
  for (const p of peds) {
    n++; if (!p.e) { spawnPed(p); continue; }
    if (!anchors.length && n > Math.round(peds.length * pedK)) { p.g.visible = false; continue; }
    let a = edgeAt(p, sideOff(p));
    /* أثناء القيادة يخفّ عدد المشاة إلى النصف */
    if (E.player.inCar && !anchors.length && !p.cross && n % 2 === 0) { p.g.visible = false; continue; } const d = Math.hypot(a.x - me.x, a.z - me.z);
    const dA = anchors.length ? farAll(a.x, a.z, me) : d;
    if (dA > 180) { spawnPed(p); continue; }
    let threat = null; const g = p.g.position;
    if (d < 130) for (const v of vehicles) if (Math.abs(v.x - g.x) < 7 && Math.abs(v.z - g.z) < 7 && Math.hypot(v.vx, v.vz) > 3 && ((v.state !== 'ai' && v.state !== 'net') || boxDist(v, g) < 0.8)) { threat = v; break; }
    if (threat) { if (p.dodge <= 0 && threat === E.player.veh && R() < 0.6 && E.gameT - (p.shoutAll || shout.t) > 8) { shout.t = E.gameT; const [vol, pan] = ears(g.x, g.z); line(['h-1', 'h-2', 'h-3', 'h-4', 'h-5'], vol, pan, 0, g); } p.dodge = 1.3; }
    let state = 'walk', speed = p.v;
    if (p.dodge > 0) { p.dodge -= dt; p.off = lerp(p.off, 1.7, Math.min(1, dt * 7)); state = p.dodge > 0.75 ? 'run' : 'wave'; speed = p.dodge > 0.75 ? 4 : 0; }
    else if (!p.cross) { p.off = lerp(p.off, 0, Math.min(1, dt * 1.4)); walkPed(p, dt); a = edgeAt(p, sideOff(p)); }
    let x = a.x - a.dz * p.side * p.off, z = a.z + a.dx * p.side * p.off, face = null;
    if (p.cross && p.dodge <= 0) {
      const c = p.cross, o = edgeAt(p, -sideOff(p)), w = Math.hypot(o.x - a.x, o.z - a.z);
      /* ينتظر على الرصيف حتى تتحول إشارة سيارات هذا الشارع إلى حمراء من أولها */
      if (!c.go) { const t = (E.gameT + c.sig.phase) % 16, start = c.axis === 0 ? 8 : 0; if (!signalGreen(c.sig, c.axis, E.gameT) && (t - start + 16) % 16 < 2.5) c.go = true; else { state = 'idle'; speed = 0; } }
      if (c.go) { speed = Math.max(1.3, w / 5.5); state = 'walk'; c.t = Math.min(1, c.t + speed * dt / Math.max(1, w)); }
      x = lerp(a.x, o.x, c.t); z = lerp(a.z, o.z, c.t); face = Math.atan2(o.x - a.x, o.z - a.z);
      if (c.t >= 1) { p.side = -p.side; p.cross = null; }
    }
    if (d < 130) for (const v of vehicles) if (Math.abs(v.x - x) < 7 && Math.abs(v.z - z) < 7) for (const q of probes(v)) { const dx = x - q.x, dz = z - q.z, dd = Math.hypot(dx, dz), min = q.r + 0.32; if (dd < min && dd > 1e-4) { x = q.x + dx / dd * min; z = q.z + dz / dd * min; } }
    g.set(x, a.y + 0.22, z);
    p.g.rotation.y = p.dodge > 0 && threat ? Math.atan2(threat.x - x, threat.z - z) : p.dodge > 0 ? p.g.rotation.y : face !== null ? face : Math.atan2(a.dx, a.dz);
    p.st = state; p.g.visible = (anchors.length ? farAll(x, z, me) : d) < (Q.q === 'low' ? 90 : 120) && !E.cur && (!!p.cross || p.dodge > 0 || roadDist(x, z) >= 0); /* لا أحد يتمشّى على الإسفلت */
    /* تقليل تحديث الحركة للبعيدين */
    p.skip = (p.skip || 0) + dt; if (p.g.visible && (d < 45 || (n + E.frame) % 3 === 0)) { drive(p.g, state, p.skip, speed); p.skip = 0; }
  }
}

/* ---------- الجزيئات: دخان وغبار وأوراق وحطام وشرر ---------- */
function cloud(n, additive) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 4), size = new Float32Array(n), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aColor', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aSize', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { scale: { value: 600 } }, vertexShader: 'attribute float aSize; attribute vec4 aColor; uniform float scale; varying vec4 vC; void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(aSize * scale / max(0.4, -mv.z), 220.0); gl_Position = projectionMatrix * mv; }', fragmentShader: 'varying vec4 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, ' + (additive ? '0.1' : '0.22') + ', length(d)) * vC.a; if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 4; E.scene.add(pts);
  const list = []; let at = 0;
  return {
    add(o) { list[at] = o; at = (at + 1) % n; },
    update(dt, h) {
      mat.uniforms.scale.value = h;
      for (let i = 0; i < n; i++) {
        const o = list[i];
        if (!o || o.life <= 0) { size[i] = 0; continue; }
        o.life -= dt; o.vy -= (o.g || 0) * dt; const k = Math.exp(-(o.drag || 0) * dt); o.vx *= k; o.vy *= k; o.vz *= k; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.s += (o.grow || 0) * dt;
        if (o.floor !== undefined && o.y < o.floor) { o.y = o.floor; o.vy = Math.abs(o.vy) * 0.3; o.vx *= 0.6; o.vz *= 0.6; }
        pos[i * 3] = o.x; pos[i * 3 + 1] = o.y; pos[i * 3 + 2] = o.z; size[i] = o.life > 0 ? o.s : 0;
        const a = Math.max(0, Math.min(1, o.life / (o.fade || 0.3))) * o.a; col[i * 4] = o.c.r; col[i * 4 + 1] = o.c.g; col[i * 4 + 2] = o.c.b; col[i * 4 + 3] = a;
      }
      for (const k of ['position', 'aColor', 'aSize']) g.attributes[k].needsUpdate = true;
    }
  };
}
let puffs = null, glow = null;
const C = (h) => new THREE.Color(h), SPARK = [C(0xfff2a8), C(0xffb52e), C(0xff7a14)], DUST = C(0xb9a98a), LEAF = [C(0x4f7f37), C(0x6b9a40), C(0x8aa84c)], GLASSC = C(0xcfe8f4), TSMOKE = C(0xd9d9d9), TNIGHT = C(0x8b93a8), TTAIL = C(0xc98f8f), FRUIT = [C(0xc8261c), C(0xf08a12), C(0x3f8c2b)];
const rr = (a) => (R() - 0.5) * a;
const fx = {
  sparks(x, y, z, nx, nz, n) { for (let i = 0; i < n; i++) glow.add({ x, y: y + rr(0.3), z, vx: nx * R() * 5 + rr(8), vy: R() * 4.5, vz: nz * R() * 5 + rr(8), g: 14, drag: 1.2, life: 0.25 + R() * 0.45, s: 0.07 + R() * 0.07, a: 1, c: SPARK[R() * 3 | 0], floor: y - 0.7 }); },
  chips(x, y, z, color, imp) { const c = C(color); for (let i = 0; i < Math.min(16, imp * 1.3); i++) puffs.add({ x, y: y + rr(0.4), z, vx: rr(6), vy: 1 + R() * 3.5, vz: rr(6), g: 13, life: 1.2 + R(), s: 0.07 + R() * 0.08, a: 1, c, floor: y - 0.68 }); },
  glass(x, y, z, imp) { for (let i = 0; i < Math.min(34, imp * 3); i++) puffs.add({ x, y: y + rr(0.3), z, vx: rr(7), vy: 0.5 + R() * 3, vz: rr(7), g: 13, life: 1.4 + R(), s: 0.04 + R() * 0.05, a: 0.95, c: GLASSC, floor: y - 1 }); },
  dust(x, y, z, imp) { for (let i = 0; i < Math.min(14, 4 + imp); i++) puffs.add({ x: x + rr(0.6), y: y + rr(0.5), z: z + rr(0.6), vx: rr(2.4), vy: R() * 1.2, vz: rr(2.4), drag: 2, grow: 1.1, life: 0.7 + R() * 0.8, fade: 0.8, s: 0.45 + R() * 0.4, a: 0.55, c: DUST }); },
  leaves(x, y, z, imp) { for (let i = 0; i < Math.min(34, imp * 4); i++) puffs.add({ x: x + rr(2.4), y: y + rr(1.4), z: z + rr(2.4), vx: rr(1.6), vy: R() * 0.6, vz: rr(1.6), g: 1.6, drag: 1.1, life: 2 + R() * 1.6, s: 0.11 + R() * 0.09, a: 1, c: LEAF[R() * 3 | 0], floor: y - 2.9 }); },
  fruit(x, y, z, vx, vz) { for (let i = 0; i < 34; i++) puffs.add({ x: x + rr(1.2), y: y + rr(0.3), z: z + rr(0.8), vx: vx * R() * 0.8 + rr(4), vy: 1.5 + R() * 3.5, vz: vz * R() * 0.8 + rr(4), g: 12, life: 2.5 + R() * 2, s: 0.14, a: 1, c: FRUIT[R() * 3 | 0], floor: y - 0.75 }); },
  /* دخان الإطارات: كثافته من شدة الانزلاق، ولونه من الإضاءة (ليلاً أزرق باهت مع وهج الضوء الخلفي)، وعلى التراب غبار */
  tyre(x, y, z, k, off, night) { const c = off ? DUST : night > 0.5 ? (R() < 0.18 ? TTAIL : TNIGHT) : TSMOKE; puffs.add({ x: x + rr(0.4), y: y + rr(0.15), z: z + rr(0.4), vx: rr(1.6), vy: 0.35 + R() * 0.7, vz: rr(1.6), drag: 1.3, grow: 1.1 + k, life: 0.6 + k * 0.7 + R() * 0.5, fade: 1, s: 0.24 + k * 0.22 + R() * 0.22, a: off ? 0.45 : 0.16 + 0.24 * k, c }); },
  smoke(x, y, z, dark, a, k = 1) { puffs.add({ x: x + rr(0.3), y, z: z + rr(0.3), vx: rr(0.5), vy: 0.9 + R() * 0.8, vz: rr(0.5), grow: 1.3 * k, life: (1.3 + R() * 0.8) * Math.min(1, k + 0.3), fade: 1.2, s: (0.35 + R() * 0.25) * k, a: a || 0.55, c: C(0x9a9a9a).multiplyScalar(1 - dark * 0.85) }); }
};
function damageSmoke(v, dt) {
  const d = v.m.userData.dmg; if (d < 0.7) return; v.smokeT -= dt; if (v.smokeT > 0) return; v.smokeT = d > 1.2 ? 0.07 : 0.16;
  const [fx_, fz_] = fwd(v.yaw); const sx = v.x + fx_ * v.L * 0.72, sz = v.z + fz_ * v.L * 0.72, c = E.camera.position; if (Math.hypot(c.x - sx, c.y - v.y - 1, c.z - sz) < 4.5) return;
  fx.smoke(sx, v.y + 0.95, sz, d > 1.1 ? 0.7 : 0.2, v.cabView ? 0.09 : d > 1.1 ? 0.3 : 0.18, v.cabView ? 0.2 : 0.4); /* من داخل المقصورة: دخان خفيف لا يحجب الشارع (لمبة المحرك تنبّه) */
}

/* ---------- زحمة عمّان: الدواوير والشوارع التجارية فيها سيارات أكثر من الأحياء ---------- */
/* [خط العرض، خط الطول، الشدّة] تقدير تقريبي لمناطق الزحمة المعروفة */
const BUSY = [
  [31.9516, 35.9355, 1], [31.9537, 35.9106, 0.9], [31.9556, 35.9136, 0.6], [31.9534, 35.9236, 0.7], [31.9565, 35.9010, 0.6], [31.9571, 35.8821, 0.7], [31.9578, 35.8667, 0.8], [31.9600, 35.8500, 0.8],
  [31.9756, 35.8437, 1], [31.9770, 35.9100, 1], [31.9660, 35.9120, 0.8], [31.9880, 35.8990, 0.6], [32.0150, 35.8700, 0.9], [32.0230, 35.8420, 0.8], [31.9950, 35.8620, 0.8], [31.9840, 35.8840, 0.6],
].map(([a, b, w]) => { const [x, z] = geo(a, b); return { x, z, w }; });
const extra = []; let busyT = 0, baseCars = 0, busyK = 0;
export function busyAt(x, z) { let k = 0; for (const b of BUSY) { const d = Math.hypot(b.x - x, b.z - z); if (d < 750) k = Math.max(k, b.w * clamp((750 - d) / 400, 0, 1)); } return k; }
/* إعدادات المرور التي يختارها اللاعب */
export const trafficPrefs = () => Object.assign({ d: 1, sp: 1, au: 0.8, ped: 1, q: 'auto' }, S.trf || {});
const lowTraffic = () => { const q = trafficPrefs().q; return q === 'low' || (q === 'auto' && Q.q === 'low'); };
/* مدير الكثافة: عدد السيارات حسب الساعة والمنطقة واختيار اللاعب وقدرة الجهاز */
function crowdTraffic(dt, me) {
  if ((busyT -= dt) > 0) return; busyT = 0.6;
  const pr = trafficPrefs(); busyK = busyAt(me.x, me.z);
  const d = density(E.dayT === undefined ? 0.5 : E.dayT, busyK, pr.d);
  traffic.level = d.level; traffic.k = d.k; traffic.speed = d.level.speed * pr.sp;
  /* كلما ازدحم الوقت اقتربت السيارات من اللاعب ومن الإشارات ومن بعضها */
  [traffic.rmax, traffic.recycle, traffic.clear, traffic.toSignal] = { light: [260, 340, 24, 0.1], medium: [240, 300, 18, 0.25], heavy: [200, 250, 11, 0.45], jam: [160, 210, 7.5, 0.65] }[d.level.id];
  if (netClient) return;
  if (!anchors.length) feedCorridor(dt, me);
  const cap = Math.round(baseCars * (pr.q === 'low' || (pr.q === 'auto' && E.perf >= 2) ? 1.4 : 1.9)); /* جهاز ضعيف أو بطيء: سيارات أقل */
  const want = anchors.length ? Math.max(baseCars, Math.min(ROOM_CARS, baseCars + 6)) : Math.max(3, trafficCount(baseCars * 0.95, d.k, cap));
  traffic.target = want;
  let have = 0; for (const v of vehicles) if (v.traffic && v.state !== 'held') have++; traffic.count = have;
  if (have < want) { addTraffic(netSeq + vehicles.length + (R() * 40 | 0), me); busyT = want - have > 6 ? 0.12 : 0.3; }
  else if (have > want + 1) { const i = vehicles.findIndex((v) => v.traffic && v.state === 'ai' && !v.out && v !== E.player.veh && Math.hypot(v.x - me.x, v.z - me.z) > 150); if (i >= 0) dispose(vehicles[i]); busyT = 0.25; }
}

/* ---------- توحيد اللعب الجماعي: سيارات ومشاة صاحب الغرفة تظهر نفسها عند الجميع ---------- */
let anchors = [], netClient = false, netSeq = 0, trAt = -1e9, balT = 0;
const netCars = new Map(), netPeds = new Map(), ROOM_CARS = 22;
export function setAnchors(list) { anchors = list || []; }
export function setNetClient(on) {
  if (on === netClient) return; netClient = on; const P = E.player;
  if (on) {
    for (let i = vehicles.length - 1; i >= 0; i--) { const v = vehicles[i]; if (v.traffic && v !== P.veh && v.state !== 'held' && !v.out) dispose(v); }
    extra.length = 0; netCars.clear(); netPeds.clear(); trAt = performance.now();
    for (const p of peds) p.g.visible = false;
  } else {
    /* صرتُ أنا صاحب الغرفة أو خرجت منها: سيارات الشبكة تكمل كسير عادي */
    for (const v of netCars.values()) { if (v.state !== 'net') continue; v.ai = newAgent(v.type); if (!rejoin(v)) dispose(v); }
    netCars.clear(); netPeds.clear(); for (const p of peds) p.e = null;
    let n = vehicles.filter((v) => v.traffic).length; while (n++ < baseCars) addTraffic(n);
  }
}
/* صاحب الغرفة: لقطة لكل ما يتحرك قرب أي لاعب */
export function netSnapshot() {
  const c = [], p = [], near = (x, z, r) => anchors.some((a) => Math.abs(a.x - x) < r && Math.abs(a.z - z) < r), r1 = (x) => Math.round(x * 10);
  for (const v of vehicles) { if (!v.traffic || v === E.player.veh || v.state === 'held' || !near(v.x, v.z, 210)) continue; v.nid = v.nid || ++netSeq; c.push([v.nid, v.type, v.color, v.driver, r1(v.x), r1(v.y), r1(v.z), Math.round(v.yaw * 100)]); if (c.length >= 40) break; }
  peds.forEach((q, i) => { const g = q.g.position; if (q.g.visible && near(g.x, g.z, 130)) p.push([i, r1(g.x), r1(g.y), r1(g.z), Math.round(q.g.rotation.y * 100), q.st || 'walk']); });
  return { c, p };
}
export function netApply(m, now) {
  if (!netClient) return; trAt = now; const ts = +m.ts || now, seen = new Set();
  for (const a of (m.c || []).slice(0, 40)) {
    const [id, type, color, driver, x, y, z, h] = a; if (netTaken.has(id)) continue; seen.add(id);
    let v = netCars.get(id);
    if (!v) { if (!STATS[type] && !spec(type)) continue; v = veh(type, color | 0, { state: 'net', driver: driver | 0, traffic: true, nid: id, buf: {}, x: x / 10, y: y / 10, z: z / 10, yaw: h / 100 }); netCars.set(id, v); pose(v, 1); }
    pushSnap(v.buf, { ts, x: x / 10, y: y / 10, z: z / 10, h: h / 100 }, now);
  }
  for (const [id, v] of netCars) if (!seen.has(id)) { if (v.state === 'net') dispose(v); netCars.delete(id); }
  const ps = new Set();
  for (const a of (m.p || []).slice(0, 80)) { const [i, x, y, z, h, st] = a; if (!peds[i]) continue; ps.add(i); let b = netPeds.get(i); if (!b) netPeds.set(i, (b = {})); b.st = String(st).slice(0, 10); pushSnap(b, { ts, x: x / 10, y: y / 10, z: z / 10, h: h / 100 }, now); }
  for (const i of netPeds.keys()) if (!ps.has(i)) netPeds.delete(i);
}
const netTaken = new Set();
/* زميل أخذ سيارة من الشارع: تختفي من سير صاحب الغرفة */
export function netRemove(id) { const v = vehicles.find((q) => q.nid === id && q.traffic && q !== E.player.veh && q.state !== 'held'); if (v && !v.out) { dispose(v); addTraffic(vehicles.length); } }
function netStep(dt) {
  const now = performance.now();
  if (now - trAt > 5000) { for (const v of netCars.values()) if (v.state === 'net') dispose(v); netCars.clear(); netPeds.clear(); }
  for (const [id, v] of netCars) {
    if (v.state !== 'net') { netCars.delete(id); netTaken.add(id); v.traffic = v.state === 'held'; if (E.took) E.took(id); continue; }
    const b = v.buf; if (!samplePeer(b, now)) continue;
    const vf = b.vs || 0; v.x = b.x; v.y = b.y; v.z = b.z; v.yaw = b.h; v.vx = Math.sin(v.yaw) * vf; v.vz = Math.cos(v.yaw) * vf; v.w = 0; pose(v, dt); spin(v, vf, dt, clamp((b.yr || 0) * 0.35, -0.5, 0.5));
  }
  let n = 0;
  peds.forEach((p, i) => {
    const b = netPeds.get(i); if (!b || !samplePeer(b, now) || E.cur) { p.g.visible = false; return; }
    p.g.visible = true; p.g.position.set(b.x, b.y, b.z); p.g.rotation.y = b.h; p.skip = (p.skip || 0) + dt;
    if ((++n + E.frame) % 2 === 0) { drive(p.g, b.st, p.skip, b.sp || 0); p.skip = 0; }
  });
}
/* المرساة: كل سيارة ومشاة موزّعة على أماكن اللاعبين */
const anchorOf = (i, me) => (anchors.length ? anchors[i % anchors.length] : me);
const farAll = (x, z, me) => (anchors.length ? Math.min(...anchors.map((a) => Math.hypot(x - a.x, z - a.z))) : Math.hypot(x - me.x, z - me.z));
function balance(dt, me) {
  if (anchors.length < 2 || (balT -= dt) > 0) return; balT = 1.5;
  for (const a of anchors) {
    if (vehicles.filter((v) => v.state === 'ai' && Math.hypot(v.x - a.x, v.z - a.z) < 230).length >= 8) continue;
    const v = vehicles.find((q) => q.state === 'ai' && q.traffic && farAll(q.x, q.z, me) > 160) || (vehicles.filter((q) => q.traffic).length < ROOM_CARS + 10 ? addTraffic(vehicles.length) : null);
    if (v) spawnTraffic(v, a);
  }
}

/* ---------- تفاصيل أقل للبعيد ---------- */
function carLod(v, d) {
  const lod = d > 60 ? 1 : 0, u = v.m.userData; if (v.lod === lod) return; v.lod = lod;
  if (u.parts && u.parts.deco) u.parts.deco.visible = !lod;
  if (u.pax) for (const m of u.pax) m.visible = !lod;
  v.m.traverse((o) => { if (o.isMesh) { if (o.userData.cast === undefined) o.userData.cast = o.castShadow; o.castShadow = lod ? false : o.userData.cast; } });
}
/* ---------- أضواء السير وأصواته ---------- */
let tfx = null, sndT = 0, hornT = 6, hcanvas = null; const heard = [];
function trafficScene(dt, me) {
  const P = E.player, night = E.night > 0.4;
  if (!tfx) { tfx = createTrafficFx(E.scene); hcanvas = document.querySelector('canvas'); }
  const lo = lowTraffic();
  tfx.begin();
  for (const v of vehicles) {
    if ((v.state !== 'ai' && v.state !== 'net') || !v.m.visible) continue;
    const d = Math.hypot(v.x - me.x, v.z - me.z); if (d > (lo ? 70 : 120)) continue;
    const a = v.ai;
    if (v.state === 'net') { const sp = Math.hypot(v.vx, v.vz); v.netBrake = sp < 0.4 || sp < (v.netSp || 0) - 0.04; v.netSp = sp; }
    tfx.car(v, a ? a.brake : v.netBrake, a ? a.blink : 0, night, night && !lo && d < 65, E.gameT);
  }
  tfx.end(hcanvas ? hcanvas.height * 0.9 : 600, E.wet || 0);
  /* أصوات سيارات الشارع: الأقرب فالأقرب، بالاتجاه والمسافة */
  if ((sndT -= dt) > 0) return; const step = 0.09 - sndT; sndT = 0.09;
  heard.length = 0; let moving = 0; const yaw = E.camYaw || 0, mvx = P.inCar ? P.veh.vx : 0, mvz = P.inCar ? P.veh.vz : 0;
  for (const v of vehicles) {
    if (v === P.veh && P.inCar) continue; if (v.state !== 'ai' && v.state !== 'net') continue;
    const dx = v.x - me.x, dz = v.z - me.z, d = Math.hypot(dx, dz); if (d < 90 && Math.abs(v.vx) + Math.abs(v.vz) > 1) moving++;
    if (d > 48 || Math.abs((v.y || 0) - (P.pos.y || 0)) > 12) continue;
    const u = d > 0.5 ? 1 / d : 0, radial = -((v.vx - mvx) * dx + (v.vz - mvz) * dz) * u;
    const front = (dx * Math.sin(yaw) + dz * Math.cos(yaw)) * u;
    heard.push({ id: v.nid || (v.sid = v.sid || ++soundSeq), type: v.type, d: d + (front < -0.3 ? 5 : 0), pan: clamp((dx * -Math.cos(yaw) + dz * Math.sin(yaw)) * u * 0.9, -0.9, 0.9), v: Math.hypot(v.vx, v.vz), radial, acc: v.ai ? v.ai.acc : 0, ref: v });
  }
  heard.sort((x, y) => x.d - y.d);
  const hidden = E.cur ? 0 : 1;
  trafficSound(heard, moving, trafficPrefs().au * hidden, lo ? 3 : 6);
  /* زامور من سائق مستعجل عالق: نادر وغير منتظم */
  if ((hornT -= step) < 0) {
    hornT = 2.5;
    const s = hidden && heard.find((q) => { const a = q.ref.ai; return a && a.v < 0.5 && a.still > 3.5 && a.why !== 'halt' && q.d < 38 && a.drv && a.drv.lc > 0.6; });
    if (s) { carHorn(s.type, clamp(1 - s.d / 45, 0.2, 0.7) * trafficPrefs().au); hornT = 7 + R() * 12; }
  }
}
let soundSeq = 1e6;

/* ---------- المؤجلات ---------- */
const later = [];

/* ---------- البداية والتحديث ---------- */
export function initVehicles(env, qp) {
  E = env; Q = qp; E.later = (fn, t) => later.push({ fn, t }); setCarQuality(qp.q);
  puffs = cloud(qp.q === 'low' ? 420 : 900, false); glow = cloud(qp.q === 'low' ? 120 : 260, true);
  preload(PEOPLE);
  baseCars = qp.cars; for (let i = 0; i < qp.cars; i++) addTraffic(i);
  for (let i = 0; i < qp.peds; i++) { const g = makePerson(PEOPLE[i % PEOPLE.length]); E.scene.add(g); const p = { g, ped: true, v: 0.95 + R() * 0.45, side: R() < 0.5 ? 1 : -1, off: 0, dodge: 0 }; spawnPed(p, 12); peds.push(p); }
}
const shout = { t: -99 };
export function updateVehicles(dt) {
  if (hud && !E.player.inCar) hud.style.display = 'none';
  const P = E.player;
  for (let i = later.length - 1; i >= 0; i--) if ((later[i].t -= dt) < 0) later.splice(i, 1)[0].fn();
  if (seq) seqStep(dt);
  for (const s of E.W.signals) for (const l of s.lamps) { const g = signalGreen(s, l.axis, E.gameT), y = !g && ((E.gameT + s.phase - (l.axis ? 15 : 7)) % 16 + 16) % 16 < 1; l.grn.color.setRGB(g ? 0.15 : 0.01, g ? 3 : 0.06, g ? 0.9 : 0.03); l.yel.color.setRGB(y ? 3 : 0.07, y ? 1.9 : 0.045, 0.01); const r = !g && !y; l.red.color.setRGB(r ? 3.2 : 0.07, r ? 0.12 : 0.008, r ? 0.08 : 0.008); l.glowG.visible = g; l.glowY.visible = y; l.glowR.visible = r; }
  setCarNight(E.night);
  const me = P.inCar ? P.veh : P.pos;
  crowdTraffic(dt, me);
  if (netClient) netStep(dt); else balance(dt, me);
  grid.build(vehicles); sigOf.clear(); for (const s of E.W.signals) sigOf.set(s.n, s);
  if (junc.size > 400) junc.clear();
  if (P.inCar) { const v = P.veh, q = trail[trail.length - 1]; if (!q || Math.hypot(q.x - v.x, q.z - v.z) > 3) { trail.push({ x: v.x, z: v.z }); if (trail.length > 60) { trail.shift(); if (police) police.i = Math.max(0, police.i - 1); } } }
  for (let i = vehicles.length - 1; i >= 0; i--) {
    const v = vehicles[i]; if (!v) continue; const d = Math.hypot(v.x - me.x, v.z - me.z);
    if (v.state === 'ai') {
      /* البعيدة تُحسب كل ثلاثة إطارات بزمن مجمّع */
      v.simDt = (v.simDt || 0) + dt;
      if (d < 130 || anchors.length || (E.frame + i) % 3 === 0 || v.simDt > 0.09) { driveAI(v, Math.min(0.12, v.simDt)); v.simDt = 0; }
      const gone = farAll(v.x, v.z, me), behind = (v.x - me.x) * Math.sin(E.camYaw || 0) + (v.z - me.z) * Math.cos(E.camYaw || 0) < 0;
      if (gone > (anchors.length ? 340 : traffic.recycle) && (behind || gone > 270)) spawnTraffic(v, anchorOf(i, me));
    }
    else if (v.state === 'loose') {
      const sp = Math.hypot(v.vx, v.vz);
      if (sp > 0.05 || Math.abs(v.w) > 0.05) { const h = coast(v, dt); if (h) onImpact(v, null, h); }
      v.stopT = sp < 0.4 && Math.abs(v.w) < 0.25 ? v.stopT + dt : 0;
      if (v.wantOut && v.stopT > 0.3 && !v.out && v.driver >= 0) { v.wantOut = false; stepOut(v, 'angry'); }
      if (v.traffic && !v.out && v.stopT > 4.5 && v.driver >= 0 && v.m.userData.dmg < 0.95 && Math.hypot(P.pos.x - v.x, P.pos.z - v.z) > 6) { if (!rejoin(v)) v.stopT = -20; }
      if (v.traffic && farAll(v.x, v.z, me) > 170 && !v.out) { if (v.m.userData.shared || v.m.userData.dmg) repairCar(v.m); setDriver(v.m, v.driver < 0 ? 0 : v.driver); if (v.driver < 0) v.driver = 0; spawnTraffic(v, anchorOf(i, me)); }
    }
    if (v !== (police && police.v) && v !== own && !v.traffic && v !== P.veh && v.state !== 'held' && d > 200 && !v.out) { dispose(v); continue; }
    if (d < 70) damageSmoke(v, dt);
    if (v.traffic) carLod(v, d);
    v.m.visible = d < (Q.q === 'low' ? 210 : 280) && !(v.state === 'net' && d < 70 && vehicles.some((o) => o.state === 'parked' && !o.traffic && overlap(v, o) > 0.05)); /* لا تظهر سيارة الشبكة داخل سيارتي المركونة */
    const u = v.m.userData; u.driven = P.inCar && v === P.veh;
    if (u.model) { if (u.driven) { if (u.model.level !== 'hi') useHi(v.m); } else setDetail(v.m, 'lo'); }
  }
  if (police) drivePolice(dt);
  trafficScene(dt, me);
  /* اصطدام المركبات ببعضها */
  const active = vehicles.filter((v) => v.state === 'player' || v.state === 'police' || (v.state === 'loose' && (Math.abs(v.vx) + Math.abs(v.vz) > 0.2)));
  for (const a of active) for (const b of vehicles) if (a !== b && !(active.includes(b) && vehicles.indexOf(b) < vehicles.indexOf(a))) hitPair(a, b);
  const ghosts = E.ghosts ? E.ghosts() : [];
  for (const a of active) for (const g of ghosts) hitGhost(a, g);
  /* سيارة السير أو المركونة لا تبقى داخل سيارة الزميل: تنصدم وتنزاح */
  for (const v of vehicles) { if (active.includes(v) || v.state === 'held' || v.state === 'police' || v.state === 'net') continue; for (const g of ghosts) if (overlap(v, g) > 0.06) { wake(v); hitGhost(v, g); if (v.state === 'parked' || v.state === 'loose') pose(v, 1); } }
  separate(me);
  for (const v of active) { hitProps(v); if (v.state === 'player') { pose(v, 0); P.pos.set(v.x, v.y, v.z); } }
  updateProps(dt); manageProps(dt); updateOwners(dt); if (!netClient) updatePeds(dt); updateBubbles(dt); animateShakes(dt);
  const h = (innerHeight * (window.devicePixelRatio || 1)) / (2 * Math.tan((E.camera.fov * Math.PI) / 360));
  puffs.update(dt, Math.min(h, 1400)); glow.update(dt, Math.min(h, 1400));
}
/* يزيح الواقفين عن طريق أي سيارة قريبة: لا أحد يُدهس. threat = سيارة مسرعة نحوه */
export function stepAside(x, z) {
  let threat = null; const at = { x, z };
  for (const v of vehicles) {
    if (Math.abs(v.x - at.x) > 7 || Math.abs(v.z - at.z) > 7) continue;
    if (Math.hypot(v.vx, v.vz) > 3 && ((v.state !== 'ai' && v.state !== 'net') || boxDist(v, at) < 0.8)) threat = v;
    for (const q of probes(v)) { const dx = at.x - q.x, dz = at.z - q.z, dd = Math.hypot(dx, dz), min = q.r + 0.34; if (dd < min && dd > 1e-4) { at.x = q.x + dx / dd * min; at.z = q.z + dz / dd * min; } }
  }
  at.threat = threat; return at;
}
/* أقرب سيارة سير (لأصوات السواقين) */
export const trafficNear = (p, r) => { let best = null, bd = r; for (const v of vehicles) { if (v.state !== 'ai') continue; const d = Math.hypot(v.x - p.x, v.z - p.z); if (d < bd) { bd = d; best = v; } } return best; };
export const ownCar = () => own;
/* مركبة مخبأة في مكان سري: أخذها لا يُحسب مخالفة */
export function spawnAt(type, color, x, z, yaw) { const v = veh(type, color, { state: 'parked', driver: -1, x, z, y: groundY(x, z) + 0.3, yaw }); v.secret = true; pose(v, 1); return v; }
