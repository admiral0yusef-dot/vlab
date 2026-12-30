/* محطات الوقود: أسماء عامة من اللعبة (بدون علامات تجارية). ox,oz حافة الساحة من جهة الشارع، و(vx,vz) اتجاه العمق. */
import * as THREE from '../lib/three.module.min.js';

export const GAS = [
  ['عبدون', 'Abdoun', -1380.7, 2021.7, -0.926, -0.3775],
  ['جبل الحسين', 'Jabal Al-Hussein', 195.9, 972.7, -0.8816, 0.4719],
  ['ماركا', 'Marka', 3593.9, -31.6, 0.6532, 0.7572],
  ['المقابلين', 'Muqabalain', 30.2, 4112.7, 0.0895, 0.996],
  ['مرج الحمام', 'Marj Al-Hamam', -2736.9, 4394.6, -0.9864, -0.1644],
  ['طبربور', 'Tabarbour', 1573, -1138.8, 0.5643, -0.8256],
  ['أبو نصير', 'Abu Nseir', -1521.5, -3973, 0.9389, -0.3441],
  ['شفا بدران', 'Shafa Badran', -79.4, -3204.7, -0.9877, 0.1562],
  ['خلدا', 'Khalda', -3190.4, -505.8, 0.3747, 0.9271],
  ['طريق المطار', 'Airport Road', -230.7, 9040.2, -0.8709, 0.4915]
].map(([ar, en, x, z, vx, vz]) => ({ ar, en, x, z, vx, vz, ux: vz, uz: -vx }));

const world = (s, u, v) => [s.x + s.ux * u + s.vx * v, s.z + s.uz * u + s.vz * v];
/* داخل ساحة محطة: لا مباني ولا أشجار */
export function gasPad(x, z, pad = 0) {
  for (const s of GAS) {
    const dx = x - s.x, dz = z - s.z; if (Math.abs(dx) > 40 + pad || Math.abs(dz) > 40 + pad) continue;
    const u = dx * s.ux + dz * s.uz, v = dx * s.vx + dz * s.vz;
    if (Math.abs(u) < 13 + pad && v > -1 - pad && v < 16 + pad) return true;
  }
  return false;
}
/* قريب من مضخة: بين الجزيرتين أو على جانبيهما */
export function nearPump(p) {
  for (const s of GAS) {
    const dx = p.x - s.x, dz = p.z - s.z; if (Math.abs(dx) > 20 || Math.abs(dz) > 20) continue;
    const u = dx * s.ux + dz * s.uz, v = dx * s.vx + dz * s.vz;
    if (Math.abs(u) < 8 && v > 2 && v < 10.5) return s;
  }
  return null;
}

export function label(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const paint = () => { const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; draw(g, w, h); t.needsUpdate = true; };
  paint(); if (document.fonts) document.fonts.load('900 80px Cairo', 'محطة').then(paint, () => {});
  return new THREE.MeshBasicMaterial({ map: t, color: 0xdcdcdc });
}

/* المظلة تختفي لما تحجب الكاميرا رؤية السيارة أو اللاعب، وترجع لما تبعد */
const ROOFS = [];
export function updateGas(cam, p) {
  for (const r of ROOFS) {
    const s = r.s; let hide = false;
    if (Math.abs(p.x - s.x) < 40 && Math.abs(p.z - s.z) < 40 && cam.y > r.top - 1) {
      const inRoof = (x, z) => { const u = (x - s.x) * s.ux + (z - s.z) * s.uz, v = (x - s.x) * s.vx + (z - s.z) * s.vz; return Math.abs(u) < 9 && v > 0.8 && v < 11.4; };
      for (const y of [r.top - 0.6, r.top + 0.25, r.top + 0.9]) { const k = (cam.y - y) / (cam.y - (p.y + 1)); if (k >= 0 && k <= 1 && inRoof(cam.x + (p.x - cam.x) * k, cam.z + (p.z - cam.z) * k)) hide = true; }
    }
    for (const m of r.roof) m.visible = !hide;
  }
}

export function buildGas(scene, { terrainH, addSolid }) {
  const std = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const M = { pad: std(0x8d9096, { roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), mark: std(0xf2c230), white: std(0xf1f2f4), green: std(0x0f8a5f), dark: std(0x272b33, { metalness: 0.4 }), steel: std(0xc9ced6, { metalness: 0.75, roughness: 0.3 }), glass: std(0x2c4a63, { metalness: 0.7, roughness: 0.12 }), curb: std(0xc9c4b8), lamp: new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), screen: new THREE.MeshBasicMaterial({ color: 0x7ee0ff }) };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const brandBand = label(1024, 128, (g, w, h) => { g.fillStyle = '#0f8a5f'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2c230'; g.fillRect(0, h - 22, w, 22); g.fillStyle = '#fff'; g.font = '900 78px Cairo, Tahoma, sans-serif'; g.fillText('محطة الوقود', w / 2, 56); });
  const shopSign = label(768, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#0f8a5f'; g.font = '900 76px Cairo, Tahoma, sans-serif'; g.fillText('استراحة وتسوّق', w / 2, h / 2 + 4); });
  for (const s of GAS) {
    const g = new THREE.Group(), yaw = Math.atan2(s.vx, s.vz), lx = Math.cos(yaw), lz = -Math.sin(yaw); g.name = 'gas';
    const at = (u, v) => [s.x + lx * u + s.vx * v, s.z + lz * u + s.vz * v], H = (u, v) => terrainH(...at(u, v));
    const add = (mat, w, h, d, u, y, v, ry = 0, geo = BOX) => { const m = new THREE.Mesh(geo, mat); const [x, z] = at(u, v); m.position.set(x, y, z); m.rotation.y = yaw + ry; if (geo === BOX) m.scale.set(w, h, d); g.add(m); return m; };
    const solid = (u, v, hw, hd) => { const [x, z] = at(u, v); addSolid(x, z, hw, hd, yaw); };
    /* ساحة إسفلتية تتبع شكل الأرض من حافة الشارع حتى الاستراحة */
    const pos = [], idx = [], nu = 16, nv = 12;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = -12.5 + 25 * i / nu, v = -0.8 + 16.6 * j / nv, [x, z] = at(u, v); pos.push(x, terrainH(x, z) + 0.215, z); } /* بنفس مستوى وقوف العجلات */
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setIndex(idx); pg.computeVertexNormals(); g.add(new THREE.Mesh(pg, M.pad));
    const top = Math.max(H(-7, 3), H(7, 3), H(-7, 9), H(7, 9), H(0, 6)) + 5.2;
    /* المظلة وأعمدتها */
    const roof = [], keep = (m) => { roof.push(m); return m; };
    for (const u of [-6.4, 6.4]) for (const v of [3.6, 8.6]) { const y = H(u, v); add(M.steel, 0.34, top - y, 0.34, u, (top + y) / 2, v); solid(u, v, 0.22, 0.22); }
    keep(add(M.white, 15, 0.45, 7.6, 0, top + 0.22, 6.1)); keep(add(M.green, 15.2, 0.16, 7.8, 0, top + 0.5, 6.1));
    keep(add(brandBand, 0, 0, 0, 0, top + 0.28, 6.1 - 3.93, Math.PI, new THREE.PlaneGeometry(15, 0.95)));
    keep(add(brandBand, 0, 0, 0, 0, top + 0.28, 6.1 + 3.93, 0, new THREE.PlaneGeometry(15, 0.95)));
    for (const u of [-4.5, 0, 4.5]) for (const v of [4.4, 7.8]) keep(add(M.lamp, 1.5, 0.06, 0.55, u, top - 0.03, v));
    ROOFS.push({ s, top, roof });
    /* جزيرتا المضخات */
    for (const u of [-3.6, 3.6]) {
      const y = H(u, 6.1) + 0.2; add(M.curb, 0.9, 0.3, 3.6, u, y + 0.08, 6.1); solid(u, 6.1, 0.45, 1.8);
      for (const dv of [-0.9, 0.9]) { add(M.green, 0.55, 1.45, 0.75, u, y + 0.95, 6.1 + dv); add(M.white, 0.6, 0.3, 0.8, u, y + 1.82, 6.1 + dv); for (const k of [-1, 1]) { add(M.screen, 0.02, 0.28, 0.46, u + k * 0.29, y + 1.3, 6.1 + dv); add(M.dark, 0.09, 0.42, 0.12, u + k * 0.32, y + 0.85, 6.1 + dv + 0.2); add(M.dark, 0.05, 0.7, 0.05, u + k * 0.35, y + 0.55, 6.1 + dv - 0.2); } }
      for (const dv of [-2.05, 2.05]) add(M.mark, 0.22, 0.9, 0.22, u, y + 0.45, 6.1 + dv);
    }
    /* الاستراحة خلف المضخات */
    const fy = Math.min(H(-6, 12), H(6, 12), H(-6, 15.5), H(6, 15.5));
    add(M.white, 12, 4.4, 3.4, 0, fy + 2.1, 13.8); add(M.green, 12.3, 0.4, 3.7, 0, fy + 4.45, 13.8); solid(0, 13.8, 6, 1.7);
    add(M.glass, 7.6, 2.1, 0.08, -1.6, fy + 1.5, 12.07); for (let i = 0; i <= 5; i++) add(M.steel, 0.07, 2.1, 0.12, -5.4 + i * 1.52, fy + 1.5, 12.05);
    add(M.dark, 1.3, 2.4, 0.08, 4, fy + 1.4, 12.07);
    add(shopSign, 0, 0, 0, 0, fy + 3.35, 12.04, Math.PI, new THREE.PlaneGeometry(7.2, 1.2));
    /* عمود الأسعار عند الشارع */
    const price = label(384, 768, (c, w, h) => { c.fillStyle = '#10231d'; c.fillRect(0, 0, w, h); c.fillStyle = '#0f8a5f'; c.fillRect(0, 0, w, 230); c.fillStyle = '#fff'; c.font = '900 92px Cairo, Tahoma, sans-serif'; c.fillText('وقود', w / 2, 88); c.font = '800 52px Cairo, Tahoma, sans-serif'; c.fillText(s.ar, w / 2, 180, w - 30); ['بنزين 90', 'بنزين 95', 'ديزل', 'شحن كهربا'].forEach((t, i) => { const y = 305 + i * 118; c.fillStyle = i % 2 ? '#17362c' : '#143027'; c.fillRect(20, y - 50, w - 40, 100); c.fillStyle = i === 3 ? '#7ee0ff' : '#f2c230'; c.font = '800 54px Cairo, Tahoma, sans-serif'; c.fillText(t, w / 2, y); }); });
    const ty = H(11, 0.6); add(M.steel, 0.3, 2.4, 0.3, 11, ty + 1.2, 0.6); add(M.dark, 0.34, 4.1, 2.2, 11, ty + 4.3, 0.6); solid(11, 0.6, 0.25, 0.25);
    for (const k of [-1, 1]) add(price, 0, 0, 0, 11 + k * 0.19, ty + 4.3, 0.6, k * Math.PI / 2, new THREE.PlaneGeometry(2.05, 3.95));
    g.traverse((m) => { m.matrixAutoUpdate = false; m.updateMatrix(); });
    scene.add(g);
  }
}
