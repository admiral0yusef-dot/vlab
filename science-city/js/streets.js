/* تفاصيل الشارع: الشواخص ولوحات الاتجاهات وممرات المشاة وجزر الدواوير وحواجز الجسور */
import { THREE, canvasTex, std, box, cyl, ball, L } from './core.js';

const cache = new Map();
function signMat(key, w, h, draw) {
  let m = cache.get(key); if (m) return m;
  const t = canvasTex(w, h, draw); t.anisotropy = 4;
  m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.45, metalness: 0.1, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.16, alphaTest: 0.5 });
  cache.set(key, m); return m;
}
const circle = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const speed = (v) => signMat('s' + v, 128, 128, (c) => { circle(c, 64, 64, 62, '#c8102e'); circle(c, 64, 64, 48, '#fff'); c.fillStyle = '#111'; c.font = '900 56px Tahoma'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(v, 64, 68); });
const roundSign = () => signMat('rb', 128, 128, (c) => { circle(c, 64, 64, 62, '#fff'); circle(c, 64, 64, 57, '#0b57a4'); c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineWidth = 10;
  for (let i = 0; i < 3; i++) { c.save(); c.translate(64, 64); c.rotate(-i * 2.094); c.beginPath(); c.arc(0, 0, 32, -0.2, -1.55, true); c.stroke(); c.beginPath(); c.moveTo(-14, -32); c.lineTo(3, -46); c.lineTo(3, -18); c.fill(); c.restore(); } });
const yieldSign = () => signMat('yd', 128, 128, (c) => { c.fillStyle = '#c8102e'; c.beginPath(); c.moveTo(2, 14); c.lineTo(126, 14); c.lineTo(64, 122); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(23, 26); c.lineTo(105, 26); c.lineTo(64, 97); c.fill(); });
const walkSign = () => signMat('wk', 128, 128, (c) => { c.fillStyle = '#0b57a4'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(64, 12); c.lineTo(118, 112); c.lineTo(10, 112); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 7; c.lineCap = 'round'; circle(c, 68, 47, 8, '#111'); c.beginPath(); c.moveTo(66, 58); c.lineTo(58, 80); c.lineTo(46, 100); c.moveTo(58, 80); c.lineTo(72, 90); c.lineTo(78, 102); c.moveTo(48, 72); c.lineTo(64, 64); c.lineTo(80, 74); c.stroke(); });

/* لوحة على عمود تواجه القادم (yaw هو اتجاه السير) */
export function postSign(g, fx, signM, kind, x, y, z, yaw) {
  const mat = kind === 'round' ? roundSign() : kind === 'yield' ? yieldSign() : kind === 'walk' ? walkSign() : speed(kind);
  cyl(0.045, 0.055, 2.5, signM, x, y + 1.25, z, fx, 6);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), mat); p.position.set(x - Math.sin(yaw) * 0.07, y + 2.75, z - Math.cos(yaw) * 0.07); p.rotation.y = yaw + Math.PI; g.add(p);
  const back = new THREE.Mesh(new THREE.CircleGeometry(0.42, kind === 'walk' ? 4 : kind === 'yield' ? 3 : 20, kind === 'walk' ? 0.785 : kind === 'yield' ? -1.571 : 0), signM); back.position.set(x, y + 2.75, z); back.rotation.y = yaw; fx.add(back);
}
/* لوحة اتجاهات خضراء بأسماء الشوارع القادمة */
export function directionBoard(g, fx, signM, rows, x, y, z, yaw) {
  const key = 'd' + rows.map((r) => r[0] + r[1]).join('|');
  const mat = signMat(key, 512, 256, (c) => { c.fillStyle = '#0d6b45'; c.fillRect(0, 0, 512, 256); c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(10, 10, 492, 236); c.fillStyle = '#fff'; c.textBaseline = 'middle';
    rows.slice(0, 3).forEach(([name, dir], i) => { const h = 236 / Math.min(3, rows.length), yy = 10 + h * (i + 0.5); c.font = '800 46px Cairo, Tahoma'; c.textAlign = 'center'; c.fillText(name, 256, yy, 350); c.font = '900 60px Tahoma'; c.fillText(dir < 0 ? '⬅' : dir > 0 ? '➡' : '⬆', dir < 0 ? 52 : 460, yy); }); });
  const s = Math.sin(yaw), c = Math.cos(yaw);
  for (const q of [-1.25, 1.25]) cyl(0.08, 0.08, 3.6, signM, x + c * q, y + 1.8, z - s * q, fx, 8);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.8), mat); p.position.set(x - s * 0.12, y + 3.9, z - c * 0.12); p.rotation.y = yaw + Math.PI; g.add(p);
  const back = new THREE.Mesh(new THREE.BoxGeometry(3.64, 1.84, 0.1), signM); back.position.set(x, y + 3.9, z); back.rotation.y = yaw; fx.add(back);
}
/* جزيرة الدوار: حافة مرتفعة مخططة، عشب وأزهار، ونافورة أو نخيل في الوسط */
/* أعلام أردنية على سوارٍ بيضاء: للدواوير الكبيرة */
let flagM = null, poleW = null, capG = null;
export function jordanFlags(group, pts) {
  if (!flagM) { flagM = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.8, emissive: 0xffffff, emissiveIntensity: 0.12, map: canvasTex(384, 192, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 384, 64); c.fillStyle = '#fff'; c.fillRect(0, 64, 384, 64); c.fillStyle = '#007a3d'; c.fillRect(0, 128, 384, 64); c.fillStyle = '#ce1126'; c.beginPath(); c.moveTo(0, 0); c.lineTo(192, 96); c.lineTo(0, 192); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832 - 1.5708, q = i % 2 ? 10 : 21; c.lineTo(62 + Math.cos(a) * q, 96 + Math.sin(a) * q); } c.fill(); }) }); flagM.emissiveMap = flagM.map; poleW = std(0xf4f6f8, { roughness: 0.4, metalness: 0.4 }); capG = std(0xd9a93a, { metalness: 0.9, roughness: 0.25 }); }
  for (const [x, y, z, h] of pts) { cyl(0.07, 0.11, h, poleW, x, y + h / 2, z, group, 8); ball(0.16, capG, x, y + h + 0.1, z, group); const geo_ = new THREE.PlaneGeometry(2.8, 1.45, 10, 1), p = geo_.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 1.4) * 2.6) * (p.getX(i) + 1.4) * 0.09); geo_.computeVertexNormals(); const f = new THREE.Mesh(geo_, flagM); f.position.set(x + 1.46, y + h - 0.78, z); group.add(f); }
}
export function island(o, { Builder, terrainH, curbM, grassM, mats }) {
  const { x, z, r } = o, g = new THREE.Group(), N = Math.max(18, Math.min(64, Math.round(r * 5)));
  const curb = Builder(), green = Builder(), at = (rad, a, up) => [x + Math.cos(a) * rad, terrainH(x + Math.cos(a) * rad, z + Math.sin(a) * rad) + up, z + Math.sin(a) * rad];
  const ring = (B, r0, r1, h0, h1, col) => { for (let i = 0; i < N; i++) { const a = i / N * 6.28319, b = (i + 1) / N * 6.28319, c = col(i); B.quadT(at(r0, a, h0), at(r0, b, h0), at(r1, b, h1), at(r1, a, h1), 3, c); } };
  const stripe = (i) => (i % 2 ? [0.95, 0.78, 0.1] : [0.09, 0.09, 0.1]);
  ring(curb, r + 0.02, r, 0.1, 0.72, stripe); ring(curb, r, r - 0.42, 0.72, 0.74, stripe);
  const inner = r - 0.42, steps = Math.max(1, Math.ceil(inner / 4));
  for (let k = 0; k < steps; k++) { const r0 = inner - inner * k / steps, r1 = inner - inner * (k + 1) / steps; ring(green, r0, r1, 0.66, 0.66, () => (k === 0 && r > 3.5 ? [0.66, 0.34, 0.2] : [0.34, 0.5, 0.2])); }
  for (const [B, m] of [[curb, curbM], [green, grassM]]) { const q = B.mesh(m); q.receiveShadow = true; g.add(q); }
  const deco = new THREE.Group(); g.add(deco); const y = terrainH(x, z) + 0.66;
  if (r > 3.5) for (let i = 0; i < Math.round(r * 5); i++) { const a = i * 2.399, d = inner - 0.35 - (i % 3) * 0.32, p = at(d, a, 0.78); box(0.16, 0.16, 0.16, mats.flower[i % 3], p[0], p[1], p[2], deco); }
  if (r > 6) { cyl(r * 0.3, r * 0.32, 0.9, mats.stone, x, y + 0.35, z, deco, 28); const w = new THREE.Mesh(new THREE.CircleGeometry(r * 0.27, 28), mats.water); w.rotation.x = -Math.PI / 2; w.position.set(x, y + 0.82, z); g.add(w);
    cyl(0.35, 0.55, 2.6, mats.stone, x, y + 1.9, z, deco, 12); cyl(1.1, 0.5, 0.35, mats.stone, x, y + 3.3, z, deco, 16); ball(0.35, mats.stone, x, y + 3.7, z, deco); }
  else if (r > 2.2) { cyl(0.5, 0.7, 1.2, mats.stone, x, y + 0.6, z, deco, 12); ball(0.45, mats.stone, x, y + 1.6, z, deco); }
  if (r > 6 && !o.under) jordanFlags(deco, [0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.047 - 0.12, px = x + Math.cos(a) * r * 0.46, pz = z + Math.sin(a) * r * 0.46; return [px, terrainH(px, pz) + 0.66, pz, 7]; }));
  return { g, deco };
}
