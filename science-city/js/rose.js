/* عمارة «الوردة البيضاء للرعاية الصحية والتمريض المنزلي» على الدخلة الموازية خلف شارع الملكة علياء.
   الموقع من خرائط جوجل (31.97861, 35.90206): الدبوس على الدخلة، والعمارة على طرفها الغربي وبابها عليها، واللافتة مرسومة حسب صورة واجهتهم التي أرسلها الأستاذ. */
import * as THREE from '../lib/three.module.min.js';
import { buildNurse } from './nurse.js';

export const ROSE_AT = { x: -383.5, z: 74.7, yaw: 1.3, w: 17, d: 8.6 };
/* نقطة الوصول أمام الباب: يستخدمها البحث والخريطة، وface تجعل اللاعب ينظر إلى الباب */
export const ROSE_SPOT = { ar: 'شركة الوردة البيضاء للرعاية الصحية والتمريض المنزلي', en: 'White Rose Healthcare and Home Nursing', x: -375.7, z: 78.5, face: -1.45, exact: true,
  keys: 'تمريض منزلي ممرض ممرضه ممرضين رعايه صحيه احمد القاق الممرض nurse nursing' };

const NAVY = '#2a2a86';
function texture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), t = new THREE.CanvasTexture(c);
  const run = () => { g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g); t.needsUpdate = true; };
  run(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/* اللافتة: الشعار يساراً، ثم الاسم والخدمة وأرقام الهاتف */
function signDraw(g) {
  g.fillStyle = '#eef0f8'; g.fillRect(0, 0, 2048, 560);
  g.strokeStyle = '#c9ccdd'; g.lineWidth = 10; g.strokeRect(5, 5, 2038, 550);
  /* سماعة الطبيب */
  g.strokeStyle = '#14231f'; g.lineWidth = 16; g.lineCap = 'round';
  g.beginPath(); g.moveTo(150, 250); g.bezierCurveTo(110, 120, 250, 90, 300, 190); g.bezierCurveTo(340, 270, 200, 330, 190, 210); g.bezierCurveTo(185, 140, 270, 110, 300, 60); g.stroke();
  g.strokeStyle = '#9aa3b2'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 60); g.lineTo(335, 28); g.moveTo(262, 48); g.lineTo(285, 30); g.stroke();
  g.fillStyle = NAVY; g.beginPath(); g.ellipse(245, 335, 222, 82, 0, 0, 7); g.fill();
  g.fillStyle = '#cfd5df'; g.beginPath(); g.arc(112, 318, 34, 0, 7); g.fill(); g.fillStyle = '#6b7280'; g.beginPath(); g.arc(112, 318, 14, 0, 7); g.fill();
  g.direction = 'rtl'; g.fillStyle = '#fff'; g.font = '800 38px Cairo, Tahoma, sans-serif';
  g.fillText('للرعاية الصحية', 285, 310, 270); g.fillText('والتمريض المنزلي', 270, 362, 300);
  g.fillStyle = NAVY; g.font = '800 62px Cairo, Tahoma, sans-serif'; g.fillText('الوردة البيضاء', 245, 472, 420);
  /* النص الرئيسي */
  g.font = '900 108px Cairo, Tahoma, sans-serif'; g.fillText('شركة الوردة البيضاء', 1255, 108, 1480);
  g.font = '800 82px Cairo, Tahoma, sans-serif'; g.fillText('للرعاية الصحية والتمريض المنزلي', 1255, 236, 1480);
  g.font = '700 64px Cairo, Tahoma, sans-serif'; g.fillText('توفير ممرضين وممرضات لرعاية المرضى على مدار الساعة', 1255, 358, 1480);
  g.direction = 'ltr'; g.font = '800 72px Cairo, Arial, sans-serif'; g.fillText('0772311193  -  0799456382  -  0796820828', 1255, 472, 1480);
}
function roofDraw(g) {
  g.fillStyle = NAVY; g.fillRect(0, 0, 1536, 420); g.strokeStyle = '#fff'; g.lineWidth = 14; g.strokeRect(18, 18, 1500, 384);
  g.direction = 'rtl'; g.fillStyle = '#fff';
  g.font = '900 176px Cairo, Tahoma, sans-serif'; g.fillText('الوردة البيضاء', 768, 150, 1420);
  g.font = '800 84px Cairo, Tahoma, sans-serif'; g.fillText('للرعاية الصحية والتمريض المنزلي', 768, 312, 1420);
}

export function buildRose(scene, { terrainH, addSolid }) {
  const { x, z, yaw, w, d } = ROSE_AT, c = Math.cos(yaw), s = Math.sin(yaw);
  let lo = 1e9, hi = -1e9;
  for (const lx of [-w / 2, 0, w / 2]) for (const lz of [-d / 2, d / 2]) { const y = terrainH(x + lx * c + lz * s, z - lx * s + lz * c); lo = Math.min(lo, y); hi = Math.max(hi, y); }
  const root = new THREE.Group(); root.position.set(x, hi, z); root.rotation.y = yaw; scene.add(root);
  const std = (color, o) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });
  const stone = std(0xd9cbb4), joint = std(0xbfae94), dark = std(0x1c1f24, { roughness: 0.5, metalness: 0.4 }), glass = std(0x53697a, { roughness: 0.15, metalness: 0.5 }), lit = std(0xf4ecd6, { emissive: 0x6b5a32 }), frame = std(0xf3f4f6, { roughness: 0.5 }), ac = std(0xe8e9ea, { roughness: 0.6 });
  const box = (bw, bh, bd, m, px, py, pz) => { const o = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m); o.position.set(px, py, pz); root.add(o); return o; };
  const H = 14, F = d / 2;
  box(w, H + (hi - lo) + 0.5, d, stone, 0, (H - (hi - lo) - 0.5) / 2, 0);
  for (let y = 0.6; y < H; y += 0.62) box(w + 0.04, 0.035, d + 0.04, joint, 0, y, 0); /* خطوط الحجر */
  box(w + 0.4, 0.45, d + 0.4, joint, 0, H + 0.2, 0);
  /* الطابق الأرضي: باب وشبابيك بحماية حديد */
  const grille = (px, gw, gh, gy) => { box(gw, gh, 0.08, lit, px, gy, F + 0.03); for (let i = 0; i <= Math.round(gw / 0.45); i++) box(0.06, gh, 0.06, dark, px - gw / 2 + i * gw / Math.round(gw / 0.45), gy, F + 0.12); for (const k of [-0.5, -0.17, 0.17, 0.5]) box(gw, 0.06, 0.06, dark, px, gy + k * gh, F + 0.12); };
  box(2.7, 3, 0.12, dark, -5.2, 1.5, F + 0.02); box(2.3, 2.75, 0.08, lit, -5.2, 1.4, F + 0.1); for (let i = -4; i <= 4; i++) box(0.05, 2.75, 0.05, dark, -5.2 + i * 0.27, 1.4, F + 0.18); box(0.1, 2.75, 0.1, dark, -5.2, 1.4, F + 0.2);
  grille(-0.6, 4.6, 2.3, 1.8); grille(5.2, 4.4, 2.3, 1.8);
  box(4, 0.18, 1.6, joint, -5.2, 0.05, F + 0.8);
  /* الطوابق العليا */
  for (const y of [9.6, 12.1]) for (const px of [-6, -2, 2, 6]) { box(2.1, 1.55, 0.1, frame, px, y, F + 0.02); box(1.85, 1.3, 0.08, glass, px, y, F + 0.07); box(0.07, 1.3, 0.06, frame, px, y, F + 0.13); box(2.3, 0.14, 0.28, joint, px, y - 0.87, F + 0.12); }
  for (const y of [2.2, 5.6, 9.6, 12.1]) for (const sx of [-1, 1]) for (const pz of [-2, 1.8]) box(0.1, 1.3, 1.7, glass, sx * (w / 2 + 0.02), y, pz);
  /* مكيّفان فوق اللافتة وكشافا إنارة */
  for (const px of [-2.6, 3.4]) { box(1.5, 0.75, 0.55, ac, px, 8.05, F + 0.35); const fan = new THREE.Mesh(new THREE.CircleGeometry(0.27, 18), dark); fan.position.set(px + 0.3, 8.05, F + 0.635); root.add(fan); box(1.3, 0.08, 0.6, dark, px, 7.62, F + 0.3); }
  for (const px of [-7.6, 7.6]) { box(0.55, 0.3, 0.45, dark, px, 7.5, F + 0.45); box(0.4, 0.2, 0.05, lit, px, 7.45, F + 0.69); }
  /* اللافتة الكبيرة على الواجهة */
  const sw = w - 1, sh = sw * 560 / 2048, sy = 3.15 + sh / 2;
  const face = new THREE.MeshBasicMaterial({ map: texture(2048, 560, signDraw), color: 0xdcdcdc });
  box(sw + 0.2, sh + 0.2, 0.16, frame, 0, sy, F + 0.1);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), face); p.position.set(0, sy, F + 0.2); root.add(p);
  /* لافتة على السطح تُرى من بعيد، بوجهين */
  const rw = 14, rh = rw * 420 / 1536, ry = H + 1.3 + rh / 2;
  for (const px of [-5, 5]) box(0.22, 1.7, 0.22, dark, px, H + 0.85, F - 1.2);
  box(rw + 0.2, rh + 0.2, 0.18, frame, 0, ry, F - 1.2);
  const roof = new THREE.MeshBasicMaterial({ map: texture(1536, 420, roofDraw), color: 0xdcdcdc });
  for (const [dz, r] of [[0.1, 0], [-0.1, Math.PI]]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(rw, rh), roof); q.position.set(0, ry, F - 1.2 + dz); q.rotation.y = r; root.add(q); }
  addSolid(x, z, w / 2, d / 2, yaw);
  buildNurse(root, -3.55, F + 0.95);   /* بجانب الباب */
  return { ar: 'الوردة البيضاء للتمريض المنزلي', en: 'White Rose Home Nursing', x: Math.round(x + s * (d / 2 + 3)), z: Math.round(z + c * (d / 2 + 3)), k: 'sight' };
}
