/* معارض السيارات: شراء وبيع بعملات اللعبة. مباني بأسماء عامة وشعار المختبر، بدون علامات تجارية.
   x,z حافة الساحة من جهة الشارع، و(vx,vz) اتجاه العمق. */
import * as THREE from '../lib/three.module.min.js';
import { label } from './gas.js';
import { makeCar } from './cars.js';
import { CARS, PAINTS } from './data.js';

export const SHOWROOMS = [
  { ar: 'البيادر', en: 'Bayader', x: -3305.8, z: 1825.1, vx: 0.9908, vz: 0.1355, cars: ['muscle', 'super', 'sport', 'lux'] },
  { ar: 'الرابية', en: 'Al-Rabia', x: -1388.1, z: 495.1, vx: 0.0513, vz: -0.9987, cars: ['ev', 'evx', 'evpick', 'hatch'] },
  { ar: 'ماركا', en: 'Marka', x: 3354.7, z: 156.1, vx: -0.4801, vz: 0.8772, cars: ['suv', 'x4', 'bigsuv', 'box4'] }
].map((s) => ({ ...s, ux: s.vz, uz: -s.vx }));

export const sellPrice = (c) => Math.floor(c.price * 0.6);
const local = (s, p) => [(p.x - s.x) * s.ux + (p.z - s.z) * s.uz, (p.x - s.x) * s.vx + (p.z - s.z) * s.vz];
export function showPad(x, z, pad = 0) {
  for (const s of SHOWROOMS) {
    if (Math.abs(x - s.x) > 40 + pad || Math.abs(z - s.z) > 40 + pad) continue;
    const [u, v] = local(s, { x, z });
    if (Math.abs(u) < 14 + pad && v > -1 - pad && v < 17 + pad) return true;
  }
  return false;
}
export function nearShowroom(p) {
  for (const s of SHOWROOMS) {
    if (Math.abs(p.x - s.x) > 30 || Math.abs(p.z - s.z) > 30) continue;
    const [u, v] = local(s, p);
    if (Math.abs(u) < 13 && v > -1 && v < 13) return s;
  }
  return null;
}

const GROUPS = [];
/* سيارات العرض ثقيلة الرسم: تظهر فقط للقريب */
export function cullShowrooms(cam) { for (const g of GROUPS) g.g.visible = Math.hypot(cam.x - g.x, cam.z - g.z) < 260; }

export function buildShowrooms(scene, { terrainH, addSolid }) {
  const std = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const M = { pad: std(0xb9bcc2, { roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), wall: std(0xf4f5f7), dark: std(0x20242c, { metalness: 0.4 }), steel: std(0xc9ced6, { metalness: 0.75, roughness: 0.3 }), glass: std(0x35566f, { metalness: 0.7, roughness: 0.1 }), accent: std(0x1557c0), lamp: new THREE.MeshBasicMaterial({ color: 0xfff6d8 }) };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const sign = label(1024, 160, (g, w, h) => { g.fillStyle = '#0f1f3d'; g.fillRect(0, 0, w, h); g.fillStyle = '#38bdf8'; g.fillRect(0, h - 16, w, 16); g.fillStyle = '#fff'; g.font = '900 84px Cairo, Tahoma, sans-serif'; g.fillText('معرض فيلاب للسيارات', w / 2, 68, w - 40); g.fillStyle = '#93c5fd'; g.font = '800 34px Cairo, Tahoma, sans-serif'; g.fillText('بيع وشراء بعملات اللعبة', w / 2, 122); });
  for (const s of SHOWROOMS) {
    const g = new THREE.Group(), yaw = Math.atan2(s.vx, s.vz), lx = Math.cos(yaw), lz = -Math.sin(yaw); g.name = 'showroom';
    const at = (u, v) => [s.x + lx * u + s.vx * v, s.z + lz * u + s.vz * v], H = (u, v) => terrainH(...at(u, v));
    const add = (mat, w, h, d, u, y, v, ry = 0, geo = BOX) => { const m = new THREE.Mesh(geo, mat); const [x, z] = at(u, v); m.position.set(x, y, z); m.rotation.y = yaw + ry; if (geo === BOX) m.scale.set(w, h, d); g.add(m); m.updateMatrix(); m.matrixAutoUpdate = false; return m; };
    const solid = (u, v, hw, hd, ry = 0) => { const [x, z] = at(u, v); addSolid(x, z, hw, hd, yaw + ry); };
    const pos = [], idx = [], nu = 18, nv = 12;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = -13.5 + 27 * i / nu, v = -0.8 + 17.4 * j / nv, [x, z] = at(u, v); pos.push(x, terrainH(x, z) + 0.215, z); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setIndex(idx); pg.computeVertexNormals(); g.add(new THREE.Mesh(pg, M.pad));
    /* صالة العرض الزجاجية خلف الساحة */
    const fy = Math.min(H(-12, 11.5), H(12, 11.5), H(-12, 16), H(12, 16), H(0, 13.5));
    add(M.wall, 25, 6.4, 0.4, 0, fy + 3, 16); for (const u of [-12.3, 12.3]) add(M.wall, 0.4, 6.4, 4.8, u, fy + 3, 13.7);
    add(M.glass, 24.2, 4, 0.1, 0, fy + 2.2, 11.45); for (let i = 0; i <= 12; i++) add(M.steel, 0.1, 4, 0.18, -12 + i * 2, fy + 2.2, 11.4);
    add(M.dark, 2.4, 2.9, 0.14, 0, fy + 1.55, 11.4);
    add(M.wall, 25.4, 0.5, 5.4, 0, fy + 6.3, 13.6); add(M.accent, 25.6, 0.22, 5.6, 0, fy + 6.6, 13.6); add(M.dark, 25, 2, 0.3, 0, fy + 5.1, 11.35);
    add(sign, 0, 0, 0, 0, fy + 5.1, 11.17, Math.PI, new THREE.PlaneGeometry(12.5, 1.95));
    solid(0, 13.7, 12.5, 2.4);
    for (const u of [-13, 13]) { const y = H(u, 1); add(M.steel, 0.16, 5, 0.16, u, y + 2.5, 1); add(M.lamp, 0.55, 0.14, 0.55, u, y + 5, 1); solid(u, 1, 0.12, 0.12); }
    /* أربع سيارات معروضة مع لوحة السعر */
    s.cars.forEach((id, i) => {
      const c = CARS.find((q) => q.id === id), u = -9 + i * 6, v = 6.4, turn = Math.PI - 0.6, [x, z] = at(u, v), y = H(u, v) + 0.215;
      const car = makeCar(c.type, PAINTS[[2, 0, 5, 1, 3, 4][(i + SHOWROOMS.indexOf(s) * 2) % 6]], false, -1);
      car.position.set(x, y, z); car.rotation.y = yaw + turn; g.add(car);
      solid(u, v, 1.05, 2.3, turn);
      const card = label(512, 256, (k, w, h) => { k.fillStyle = '#ffffff'; k.fillRect(0, 0, w, h); k.fillStyle = '#0f1f3d'; k.fillRect(0, 0, w, 112); k.fillStyle = '#fff'; k.font = '900 54px Cairo, Tahoma, sans-serif'; k.fillText(c.ar, w / 2, 58, w - 24); k.fillStyle = '#0f1f3d'; k.font = '900 78px Cairo, Tahoma, sans-serif'; k.fillText(c.price + ' عملة', w / 2, 186, w - 24); });
      const by = H(u + 1.9, 2.3) + 0.215; add(M.steel, 0.08, 0.9, 0.08, u + 1.9, by + 0.45, 2.3); add(M.dark, 1.5, 0.8, 0.06, u + 1.9, by + 1.25, 2.3); add(card, 0, 0, 0, u + 1.9, by + 1.25, 2.26, Math.PI, new THREE.PlaneGeometry(1.4, 0.7)); solid(u + 1.9, 2.3, 0.1, 0.1);
    });
    scene.add(g); GROUPS.push({ g, x: at(0, 8)[0], z: at(0, 8)[1] });
  }
}
