import * as THREE from '../lib/three.module.min.js';
import { label } from './gas.js';

/* أماكن فيديو الخارطة: عين الباشا، مخيم البقعة، غابة وصفي التل، صافوط، مجمع الملك حسين للأعمال (المواقع تقريبية) */
export const CAMP = { x: -3163, z: -5164, r: 430 };
export const FOREST = { x: -2600, z: -8550, r: 620 };
export const inForest = (x, z) => Math.hypot(x - FOREST.x, z - FOREST.z) < FOREST.r;
export const PLACE_POIS = [
  { ar: 'عين الباشا', en: 'Ain Al Basha', x: -3330, z: -4760, k: 'hood' },
  { ar: 'جسر عين الباشا', en: 'Ain Al Basha Bridge', x: -3386, z: -4785, k: 'sight' },
  { ar: 'غابة وصفي التل', en: 'Wasfi Al Tal Forest', x: FOREST.x, z: FOREST.z, k: 'park' },
  { ar: 'مجمع الملك حسين للأعمال', en: 'King Hussein Business Park', x: -3590, z: 444, k: 'sight' },
  { ar: 'سحاب', en: 'Sahab', x: 4520, z: 6150, k: 'hood' },
  { ar: 'جبل النزهة', en: 'Jabal Al Nuzha', x: 1205, z: 420, k: 'hood' },
  { ar: 'أبو السوس', en: 'Abu Al Sous', x: -5670, z: 1880, k: 'hood' },
  { ar: 'جسر المربط', en: 'Al Marbat Bridge', x: 2260, z: 1047, k: 'sight' },
  { ar: 'ماحص', en: 'Mahes', x: -6800, z: 720, k: 'hood' },
];
/* بيوت: المخيم طابق واحد متلاصق، وبلدات المتابعين بيوت من طابق لثلاثة (الخريطة ما فيها مبانيها) */
export const MADABA = { x: -5480, z: 14620 };
export const TOWNS = [
  { x: CAMP.x, z: CAMP.z, r: CAMP.r, step: 10.5, size: 7, lv: 1, seed: 77 },
  { x: MADABA.x, z: MADABA.z, r: 420, step: 15, size: 9, lv: 3, seed: 78 },
  { x: -6800, z: 720, r: 330, step: 17, size: 9, lv: 3, seed: 79 },
  { x: 4520, z: 6150, r: 330, step: 16, size: 9, lv: 3, seed: 80 },
  { x: -5670, z: 1880, r: 330, step: 17, size: 9, lv: 2, seed: 81 },
];
export function townHouses(t, roadDist, nearestRoad, busy, rnd) {
  const out = [];
  for (let dx = -t.r; dx <= t.r; dx += t.step) for (let dz = -t.r; dz <= t.r; dz += t.step) {
    if (dx * dx + dz * dz > t.r * t.r) continue;
    const x = t.x + dx + (rnd() - 0.5) * 1.6, z = t.z + dz + (rnd() - 0.5) * 1.6, w = t.size + rnd() * 2.4, d = t.size + rnd() * 2.4;
    const near = nearestRoad(x, z); if (!near || !near.e || (t.lv > 1 && roadDist(x, z) > 32)) continue;
    const e = near.e, a = -Math.atan2(e.b.z - e.a.z, e.b.x - e.a.x), c = Math.cos(a), s = Math.sin(a);
    if (![[-1, -1], [-1, 1], [1, -1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0], [0, 0]].every(([p, q]) => { const u = p * w / 2, v = q * d / 2, px = x + u * c + v * s, pz = z - u * s + v * c; return roadDist(px, pz) > 1 && !busy(px, pz); })) continue;
    const front = e.w >= 9 && roadDist(x, z) < 9, lv = 1 + (rnd() * t.lv | 0);
    out.push({ x, z, w, d, a, h: lv * 3.1 + 0.5, lv, shop: front && rnd() < 0.7, s: rnd() });
  }
  return out;
}
export const SIGNS = [];
/* يافطة على جنب أقرب شارع */
function roadSign(scene, { terrainH, addSolid, roadDist, nearestRoad }, at, ar, en, bg) {
  const n = nearestRoad(at.x, at.z); if (!n || !n.e) return;
  const e = n.e, len = Math.hypot(e.b.x - e.a.x, e.b.z - e.a.z) || 1, ux = (e.b.x - e.a.x) / len, uz = (e.b.z - e.a.z) / len;
  let x = 0, z = 0, ok = false;
  /* نجرّب على جانبي الشارع وعلى طوله لحد ما نلاقي مكان برّا الإسفلت */
  for (const t of [0, 12, -12, 25, -25, 40, -40]) for (const side of [1, -1]) for (let off = e.w / 2 + 3; off < e.w / 2 + 16 && !ok; off += 1.5) { if (ok) break; x = n.x + ux * t - uz * off * side; z = n.z + uz * t + ux * off * side; ok = roadDist(x, z) > 2; }
  if (!ok) return;
  const g = new THREE.Group(), y = terrainH(x, z); g.position.set(x, y, z); g.rotation.y = Math.atan2(ux, uz);
  const post = new THREE.MeshStandardMaterial({ color: 0x7b848c, metalness: 0.7, roughness: 0.4 });
  for (const s of [-2.6, 2.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 5, 8), post); p.position.set(s, 2.5, 0); g.add(p); addSolid(x + Math.cos(g.rotation.y) * s, z - Math.sin(g.rotation.y) * s, 0.2, 0.2, g.rotation.y); }
  const board = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.2, 0.34), post); board.position.y = 4.4; g.add(board);
  const m = label(512, 176, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 512, 176); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(9, 9, 494, 158); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 60px Cairo, Tahoma'; c.fillText(ar, 256, 70, 470); c.font = '600 32px Arial'; c.fillText(en, 256, 132, 470); });
  for (const f of [1, -1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 2.1), m); q.position.set(0, 4.4, 0.18 * f); q.rotation.y = f < 0 ? Math.PI : 0; g.add(q); }
  scene.add(g); SIGNS.push({ name: ar, x, z, ry: g.rotation.y }); return g;
}
export function buildPlaces(scene, api) {
  for (const [x, z, ar, en] of [[4520, 6150, 'سحاب', 'Sahab'], [315, 7208, 'اليادودة', 'Al Yaduda'], [MADABA.x, MADABA.z, 'مادبا', 'Madaba'], [1205, 420, 'جبل النزهة', 'Jabal Al Nuzha'], [-5670, 1880, 'أبو السوس', 'Abu Al Sous'], [2260, 1047, 'جسر المربط', 'Al Marbat Bridge'], [-6800, 720, 'ماحص', 'Mahes']]) roadSign(scene, api, { x, z }, ar, en, '#12468f');
  roadSign(scene, api, { x: CAMP.x + CAMP.r - 20, z: CAMP.z }, 'مخيم البقعة', "Baqa'a Camp", '#12468f');
  roadSign(scene, api, { x: FOREST.x, z: FOREST.z + FOREST.r - 60 }, 'غابة وصفي التل', 'Wasfi Al Tal Forest', '#1f6b3a');
  roadSign(scene, api, { x: -3345, z: -4640 }, 'عين الباشا', 'Ain Al Basha', '#12468f');
  roadSign(scene, api, { x: -3627, z: -2974 }, 'صافوط', 'Safut', '#12468f');
  roadSign(scene, api, { x: -3590, z: 444 }, 'مجمع الملك حسين للأعمال', 'King Hussein Business Park', '#5b3a1e');
}
