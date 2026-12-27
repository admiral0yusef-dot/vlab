/* الأماكن السرية: طيارة عند حصص أونلاين، ومركبات مخبأة (شرطة وإسعاف وسباق ودبابة بلا سلاح فعّال) */
import { THREE, L, box, cyl, ball, clamp, lerp, labelSprite } from './core.js';

/* قرب أي حي، وما الذي يختبئ هناك */
const CACHES = [
  { id: 'police', at: [-260, 560], ar: 'مخبأ الشرطة', en: 'Police hideout', cars: [['police', 0xf4f4f2], ['police', 0x1d3a8a]] },
  { id: 'amb', area: 'gardens', ar: 'مخبأ الإسعاف', en: 'Ambulance hideout', cars: [['ambulance', 0xf8fafc]] },
  { id: 'race', area: 'sweifieh', ar: 'مرآب السباق السري', en: 'Secret race garage', cars: [['race', 0xd90429], ['race', 0xffc300]] },
  { id: 'tank', area: 'citadel', ar: 'ساحة الدبابات', en: 'Tank yard', cars: [['tank', 0x5a6b3b], ['tank', 0xb09a6a]] }
];
let E, plane = null, fly = null, spots = [], sirenOn = false, t = 0;

/* أقرب ساحة فارغة: بعيدة عن الشارع ولا مبنى فيها */
function freeSpot(cx, cz, r) {
  E.W.warm(cx, cz);
  for (let k = 0; k < 900; k++) {
    const a = k * 2.399, d = 6 + Math.sqrt(k) * 4, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (E.roadDist(x, z) < r * 0.6) continue;
    if (E.obstacles(x, z).some((o) => Math.hypot(o.x - x, o.z - z) < r + (o.r || 0.5))) continue;
    const q = { x, z }; E.collide(q, r);
    if (Math.hypot(q.x - x, q.z - z) < 0.05) return { x, z };
  }
  return { x: cx, z: cz };
}
export function makePlane() {
  const g = new THREE.Group(), m = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.35, metalness: 0.4 }, o)), white = m(0xf8fafc), navy = m(0x253a75), red = m(0xc42340), dark = m(0x111827);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.85, 4.4, 6, 16), white); body.rotation.x = Math.PI / 2; body.position.y = 1.9; g.add(body);
  box(1.72, 0.22, 4.6, red, 0, 1.75, 0, g); box(12, 0.18, 1.6, navy, 0, 2.95, 0.5, g); box(4.4, 0.14, 0.9, navy, 0, 2.15, -2.9, g); box(0.16, 1.7, 1.1, red, 0, 3, -2.9, g);
  box(1.3, 0.55, 1.1, m(0x7dd3fc, { metalness: 0.9, roughness: 0.05 }), 0, 2.5, 1.3, g);
  for (const s of [-1, 1]) { box(0.1, 1.2, 0.1, dark, s * 1.5, 2.3, 0.6, g).rotation.z = s * 0.8; box(0.12, 1, 0.12, dark, s * 1, 0.9, 0.9, g); const w = cyl(0.38, 0.38, 0.25, dark, s * 1.05, 0.4, 0.9, g); w.rotation.z = Math.PI / 2; }
  const tw = cyl(0.22, 0.22, 0.18, dark, 0, 0.55, -2.6, g); tw.rotation.z = Math.PI / 2; box(0.08, 0.7, 0.08, dark, 0, 1.1, -2.6, g);
  const prop = new THREE.Group(); prop.position.set(0, 1.9, 3.12); box(0.18, 2.7, 0.06, dark, 0, 0, 0, prop); box(2.7, 0.18, 0.06, dark, 0, 0, 0, prop); g.add(prop); ball(0.22, red, 0, 1.9, 3.14, g);
  g.userData.prop = prop; g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function marker(x, y, z, color) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2.2), transparent: true, opacity: 0.8 }));
  ring.rotation.x = Math.PI / 2; ring.position.set(x, y + 0.5, z); E.scene.add(ring); return ring;
}
function addMap(s) { if (s.mapped) return; s.mapped = true; E.POIS.push({ ar: s.ar, en: s.en, x: Math.round(s.x), z: Math.round(s.z), k: 'secret' }); }

export function initSecrets(env) {
  E = env; const found = E.S.found || (E.S.found = []);
  /* الطيارة على أقرب ساحة لمبنى حصص أونلاين */
  const h = E.W.hisas;
  if (h) { const p = freeSpot(h.x + h.nx * 16, h.z + h.nz * 16, 6), y = E.groundY(p.x, p.z); const g = makePlane(); g.position.set(p.x, y, p.z); g.rotation.y = Math.atan2(h.nx, h.nz); E.scene.add(g);
    plane = { g, id: 'plane', ar: 'الطيارة السرية', en: 'Secret plane', x: p.x, z: p.z, y, yaw: g.rotation.y, ring: marker(p.x, y, p.z, 0x38bdf8) }; spots.push(plane); }
  for (const c of CACHES) { const a = c.at ? { x: c.at[0], z: c.at[1] } : E.area(c.area); const p = freeSpot(a.x + 60, a.z + 40, 7); spots.push(Object.assign({ x: p.x, z: p.z, ring: marker(p.x, E.groundY(p.x, p.z), p.z, 0xfacc15), made: [] }, c)); }
  for (const s of spots) if (found.includes(s.id)) addMap(s);
  return spots;
}
export const flying = () => !!fly;
export const flyYaw = () => (fly ? fly.yaw : 0);
/* زر التفاعل */
export function secretNear(p, inCar) {
  if (fly) return { label: L('🛬 اهبط', '🛬 Land'), fly: 'land' };
  if (plane && !inCar && Math.hypot(p.x - plane.x, p.z - plane.z) < 7) return { label: L('✈️ اركب الطيارة السرية', '✈️ Board the secret plane'), fly: 'start' };
  return null;
}
export function secretUse(kind) {
  const P = E.player;
  if (kind === 'start' && !fly) { fly = { x: plane.x, y: plane.y, z: plane.z, yaw: plane.yaw, v: 0, alt: 90, roll: 0, land: false }; P.model.visible = false; E.say('ar-17'); E.say('ar-18', 9000); E.look.yaw = plane.yaw + Math.PI; E.sfx('win'); E.UI.toast(L('✈️ العصا: يمين ويسار للتوجيه، فوق وتحت للارتفاع. زر ↥ للسرعة.', '✈️ Stick: steer and climb. ↥ for boost.'), 6000); }
  else if (kind === 'land' && fly) fly.land = true;
}
export function stopFlight() { if (!fly) return; fly = null; E.engine(false, 0, false); E.player.model.visible = true; plane.g.position.set(plane.x, plane.y, plane.z); plane.g.rotation.set(0, plane.yaw, 0); }
export function flyStep(dt, inp, keys) {
  const P = E.player, f = fly, boost = keys.Space || keys.ShiftLeft || keys.ShiftRight, B = E.BOUNDS;
  f.v = lerp(f.v, f.land ? 18 : boost ? 85 : 48, Math.min(1, dt * 0.9));
  f.yaw -= (inp.x || 0) * 1.1 * dt; f.roll = lerp(f.roll, (inp.x || 0) * 0.45, Math.min(1, dt * 4));
  f.alt = clamp(f.alt + (inp.y || 0) * 45 * dt, 45, 340);
  f.x = clamp(f.x + Math.sin(f.yaw) * f.v * dt, B.x0 + 40, B.x1 - 40); f.z = clamp(f.z + Math.cos(f.yaw) * f.v * dt, B.z0 + 40, B.z1 - 40);
  const gy = E.terrainH(f.x, f.z), want = gy + (f.land ? 0 : f.alt);
  f.y += clamp(want - f.y, -34 * dt, (f.v > 20 ? 26 : 0) * dt);
  plane.g.position.set(f.x, f.y, f.z); plane.g.rotation.order = 'YXZ'; plane.g.rotation.set(clamp((f.y - want) * 0.01, -0.25, 0.25), f.yaw, f.roll);
  P.pos.set(f.x, f.y, f.z); P.speed = 0; P.vy = 0; E.engine(true, f.v * 0.5, true, false);
  if (f.land && f.y - gy < 4) { const r = E.nearestRoad(f.x, f.z); stopFlight(); P.pos.set(r.x, E.groundY(r.x, r.z) + 0.3, r.z); E.collide(P.pos, 1); E.sfx('coin'); E.say('ar-19'); E.UI.toast(L('هبطت بالسلامة. الطيارة رجعت لمكانها عند حصص أونلاين.', 'Landed. The plane is back at Hisas Online.'), 5000); }
}
export function flyCamera(dt, camera, camPos) {
  const f = fly, sx = Math.sin(f.yaw), sz = Math.cos(f.yaw), k = Math.min(1, dt * 5);
  const tx = f.x - sx * 19, ty = f.y + 9, tz = f.z - sz * 19;
  if (Math.hypot(camPos.x - tx, camPos.z - tz) > 80) camPos.set(tx, ty, tz); else camPos.set(lerp(camPos.x, tx, k), lerp(camPos.y, ty, k), lerp(camPos.z, tz, k));
  camera.position.copy(camPos); camera.lookAt(f.x + sx * 14, f.y - 2, f.z + sz * 14);
}
/* كل إطار: اكتشاف المخابئ، إعادة المركبات، وميض الشرطة والإسعاف */
export function updateSecrets(dt, started) {
  t += dt; if (!plane && !spots.length) return;
  const P = E.player, p = P.pos;
  plane && (plane.g.userData.prop.rotation.z += dt * (fly ? 40 : 1.5));
  for (const s of spots) {
    s.ring.rotation.z += dt; s.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.07);
    const d = Math.hypot(p.x - s.x, p.z - s.z); s.ring.visible = d < 220 && !(s === plane && fly);
    if (!started) continue;
    if (d < 22 && !fly && !E.S.found.includes(s.id)) { E.S.found.push(s.id); E.S.coins += 50; E.save(); addMap(s); E.sfx('win'); E.say('ar-16', 600); E.UI.toast(L('🔓 اكتشفت مكاناً سرياً: ' + s.ar + ' (+50 عملة)', '🔓 Secret found: ' + s.en + ' (+50 coins)'), 5000); }
    if (s.cars && d < 150) s.cars.forEach(([type, color], i) => {
      const v = s.made[i]; if (v && E.vehicles.includes(v)) return;
      const x = s.x + (i - (s.cars.length - 1) / 2) * 5.5, z = s.z; s.made[i] = E.spawnAt(type, color, x, z, 0);
    });
  }
  const u = P.inCar && P.car.userData, on = !!(u && u.siren && Math.abs(P.carV) > 6);
  if (u && u.siren) u.siren.forEach((m, i) => { m.material.emissiveIntensity = Math.sin(t * 11 + i * Math.PI) > 0 ? 3 : 0.2; });
  if (on !== sirenOn || on) { E.siren(on ? 0.5 : 0); sirenOn = on; }
}
