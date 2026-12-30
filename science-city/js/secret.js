/* الأماكن السرية: طيارة عند حصص أونلاين، ومركبات مخبأة (شرطة وإسعاف وسباق ودبابة بلا سلاح فعّال) */
import { THREE, L, clamp, lerp } from './core.js';
import { makeAircraft, FLIGHT } from './aircraft.js';
import { standPlan } from './airport.js';
import { META } from './amman.js';

/* قرب أي حي، وما الذي يختبئ هناك */
const CACHES = [
  { id: 'police', at: [-260, 560], ar: 'مخبأ الشرطة', en: 'Police hideout', cars: [['police', 0xf4f4f2], ['police', 0x1d3a8a]] },
  { id: 'amb', area: 'gardens', ar: 'مخبأ الإسعاف', en: 'Ambulance hideout', cars: [['ambulance', 0xf8fafc]] },
  { id: 'race', area: 'sweifieh', ar: 'مرآب السباق السري', en: 'Secret race garage', cars: [['race', 0xd90429], ['race', 0xffc300]] },
  { id: 'race2', at: [-819, 1728], ar: 'سباق عبدون', en: 'Abdoun race garage', cars: [['race', 0x1d4ed8], ['race', 0xf97316]] },
  { id: 'race3', at: [-3078, -558], ar: 'سباق خلدا', en: 'Khalda race garage', cars: [['race', 0x16a34a], ['race', 0xf4f4f2]] },
  { id: 'race4', at: [-480, -260], ar: 'سباق المدينة الرياضية', en: 'Sports City race garage', cars: [['race', 0x7c3aed], ['race', 0xfacc15]] },
  { id: 'race5', at: [-2752, 4344], ar: 'سباق مرج الحمام', en: 'Marj Al-Hamam race garage', cars: [['race', 0x0ea5e9], ['race', 0x111827]] },
  { id: 'race6', at: [1759, -1278], ar: 'سباق طبربور', en: 'Tabarbour race garage', cars: [['race', 0xdb2777]] },
  { id: 'tank', area: 'citadel', ar: 'ساحة الدبابات', en: 'Tank yard', cars: [['tank', 0x5a6b3b], ['tank', 0xb09a6a]] },
  { id: 'tank2', at: [4150, -250], ar: 'القاعدة العسكرية - ماركا', en: 'Marka military base', cars: [['tank', 0x5a6b3b], ['tank', 0x5a6b3b], ['tank', 0xb09a6a]] },
  { id: 'tank3', at: [-172, -361], ar: 'دبابات صرح الشهيد', en: 'Martyrs Memorial tanks', cars: [['tank', 0xb09a6a], ['tank', 0x4b5b46]] }
];
/* الطائرات: الموقع بإحداثيات اللعبة */
const AIR = [
  { id: 'markaliner', kind: 'liner', at: [3855, 405], ar: 'طائرة مطار ماركا', en: 'Marka airport airliner' },
  { id: 'markajet', kind: 'jet', at: [4010, 100], ar: 'مقاتلة قاعدة ماركا', en: 'Marka fighter jet' },
];
let E, planes = [], fly = null, spots = [], sirenOn = false, t = 0;

/* أقرب ساحة فارغة: بعيدة عن الشارع ولا مبنى فيها */
/* المواقع محسوبة مسبقاً: حسابها وقت التحميل كان يبني أحياء بعيدة كاملة ويجمّد الهاتف ثوانيَ. المفتاح: نقطة البحث ونصف القطر */
const KNOWN = { '-19,461,7': [-36.171, 451.441], '3855,405,15': [3861, 405], '4010,100,8': [4017.896, 110.237], '-200,600,7': [-189.881, 548.861], '-1911,-575,7': [-1904.587, -556.619], '-2264,1299,7': [-2248.406, 1282.232], '-759,1768,7': [-753, 1768], '-3018,-518,7': [-3012.039, -499.679], '-420,-220,7': [-419.003, -231.614], '-2692,4384,7': [-2684.259, 4367.034], '1819,-1238,7': [1825, -1238], '1217,1448,7': [1223.478, 1448.43], '4210,-210,7': [4206.93, -231.272], '-112,-321,7': [-119.367, -314.238] };
function freeSpot(cx, cz, r) {
  const k0 = KNOWN[Math.round(cx) + ',' + Math.round(cz) + ',' + r]; if (k0) return { x: k0[0], z: k0[1] };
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
/* لطائرات اللاعبين الآخرين */
export const makePlane = (kind) => makeAircraft(kind);
function marker(x, y, z, color) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 8, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2.2), transparent: true, opacity: 0.8 }));
  ring.rotation.x = Math.PI / 2; ring.position.set(x, y + 0.5, z); E.scene.add(ring); return ring;
}
function addMap(s) { if (s.mapped) return; s.mapped = true; E.POIS.push({ ar: s.ar, en: s.en, x: Math.round(s.x), z: Math.round(s.z), k: 'secret' }); }

export function initSecrets(env) {
  E = env; const found = E.S.found || (E.S.found = []);
  planes = [];
  const addPlane = (def, cx, cz) => {
    if (cx < E.BOUNDS.x0 || cx > E.BOUNDS.x1 || cz < E.BOUNDS.z0 || cz > E.BOUNDS.z1) return;
    const F = FLIGHT[def.kind], p = def.exact ? { x: cx, z: cz } : freeSpot(cx, cz, F.r), y = E.groundY(p.x, p.z), g = makeAircraft(def.kind); g.position.set(p.x, y, p.z); g.rotation.y = def.yaw || 0; E.scene.add(g);
    const s = Object.assign({}, def, { g, x: p.x, z: p.z, y, yaw: g.rotation.y, ring: marker(p.x, y, p.z, 0x38bdf8) }); planes.push(s); spots.push(s);
  };
  /* الطيارة على أقرب ساحة لمبنى حصص أونلاين */
  const h = E.W.hisas;
  if (h) addPlane({ id: 'plane', kind: 'prop', ar: 'الطيارة السرية', en: 'Secret plane', yaw: Math.atan2(h.nx, h.nz) }, h.x + h.nx * 16, h.z + h.nz * 16);
  for (const a of AIR) addPlane(a, a.at[0], a.at[1]);
  standPlan(META.apt).fly.forEach((s, i) => addPlane({ id: i ? 'qaialiner2' : 'qaialiner', kind: 'liner', ar: 'طيارة مطار الملكة علياء', en: 'Queen Alia airport plane', yaw: s.yaw, exact: true }, s.x, s.z));
  for (const c of CACHES) { const a = c.at ? { x: c.at[0], z: c.at[1] } : E.area(c.area); const p = freeSpot(a.x + 60, a.z + 40, 7); spots.push(Object.assign({ x: p.x, z: p.z, ring: marker(p.x, E.groundY(p.x, p.z), p.z, 0xfacc15), made: [] }, c)); }
  for (const s of spots) if (found.includes(s.id)) addMap(s);
  return spots;
}
export const flying = () => !!fly;
export const flyYaw = () => (fly ? fly.yaw : 0);
const nearPlane = (p) => planes.find((s) => Math.hypot(p.x - s.x, p.z - s.z) < FLIGHT[s.kind].reach);
/* زر التفاعل */
export function secretNear(p, inCar) {
  if (fly) return { label: L('🛬 اهبط', '🛬 Land'), fly: 'land' };
  const near = !inCar && nearPlane(p);
  if (near) return { label: near.kind === 'jet' ? L('✈️ اركب المقاتلة', '✈️ Board the fighter jet') : L('✈️ اركب الطيارة', '✈️ Board the plane'), fly: 'start' };
  return null;
}
export function secretUse(kind) {
  const P = E.player;
  const s = kind === 'start' && !fly && nearPlane(P.pos);
  if (s) { fly = { p: s, x: s.x, y: s.y, z: s.z, yaw: s.yaw, v: 0, alt: FLIGHT[s.kind].alt, roll: 0, land: false }; P.model.visible = false; E.say('ar-17'); E.say('ar-18', 9000); E.look.yaw = s.yaw + Math.PI; E.sfx('win'); E.UI.toast(L('✈️ العصا: يمين ويسار للتوجيه، فوق وتحت للارتفاع. زر ↥ للسرعة.', '✈️ Stick: steer and climb. ↥ for boost.'), 6000); }
  else if (kind === 'land' && fly) fly.land = true;
}
export function stopFlight() { if (!fly) return; const s = fly.p; fly = null; E.engine(false, 0, false); E.player.model.visible = true; s.g.position.set(s.x, s.y, s.z); s.g.rotation.set(0, s.yaw, 0); }
export const flyKind = () => (fly ? fly.p.kind : null);
export function flyStep(dt, inp, keys) {
  const P = E.player, f = fly, F = FLIGHT[f.p.kind], plane = f.p, boost = keys.Space || keys.ShiftLeft || keys.ShiftRight, B = E.BOUNDS;
  f.v = lerp(f.v, f.land ? 18 : boost ? F.boost : F.cruise, Math.min(1, dt * 0.9));
  f.yaw -= (inp.x || 0) * 1.1 * dt; f.roll = lerp(f.roll, (inp.x || 0) * 0.45, Math.min(1, dt * 4));
  f.alt = clamp(f.alt + (inp.y || 0) * 45 * dt, 45, 340);
  f.x = clamp(f.x + Math.sin(f.yaw) * f.v * dt, B.x0 + 40, B.x1 - 40); f.z = clamp(f.z + Math.cos(f.yaw) * f.v * dt, B.z0 + 40, B.z1 - 40);
  const gy = E.terrainH(f.x, f.z), want = gy + (f.land ? 0 : f.alt);
  f.y += clamp(want - f.y, -34 * dt, (f.v > 20 ? 26 : 0) * dt);
  plane.g.position.set(f.x, f.y, f.z); plane.g.rotation.order = 'YXZ'; plane.g.rotation.set(clamp((f.y - want) * 0.01, -0.25, 0.25), f.yaw, f.roll);
  P.pos.set(f.x, f.y, f.z); P.speed = 0; P.vy = 0; E.engine(true, f.v, true, F.snd);
  if (f.land && f.y - gy < 4) { const r = E.nearestRoad(f.x, f.z); stopFlight(); P.pos.set(r.x, E.groundY(r.x, r.z) + 0.3, r.z); E.collide(P.pos, 1); E.sfx('coin'); E.say('ar-19'); E.UI.toast(L('هبطت بالسلامة. الطيارة رجعت لمكانها.', 'Landed. The plane is back in its place.'), 5000); }
}
export function flyCamera(dt, camera, camPos) {
  const f = fly, sx = Math.sin(f.yaw), sz = Math.cos(f.yaw), k = Math.min(1, dt * 5);
  const F = FLIGHT[f.p.kind], tx = f.x - sx * F.back, ty = f.y + F.up, tz = f.z - sz * F.back;
  if (Math.hypot(camPos.x - tx, camPos.z - tz) > 80 + F.back * 3) camPos.set(tx, ty, tz); else camPos.set(lerp(camPos.x, tx, k), lerp(camPos.y, ty, k), lerp(camPos.z, tz, k));
  camera.position.copy(camPos); camera.lookAt(f.x + sx * 14, f.y - 2, f.z + sz * 14);
}
/* كل إطار: اكتشاف المخابئ، إعادة المركبات، وميض الشرطة والإسعاف */
export function updateSecrets(dt, started) {
  t += dt; if (!spots.length) return;
  const P = E.player, p = P.pos;
  for (const s of planes) if (s.g.userData.prop) s.g.userData.prop.rotation.z += dt * (fly && fly.p === s ? 40 : 1.5);
  for (const s of spots) {
    s.ring.rotation.z += dt; s.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.07);
    const d = Math.hypot(p.x - s.x, p.z - s.z); s.ring.visible = d < 220 && !(fly && s === fly.p);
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
