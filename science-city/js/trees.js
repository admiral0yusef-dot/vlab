/* أشجار عمّان: صنوبر حلبي وسرو وأشجار ورقية، من بطاقات أوراق مفرّغة يتخللها الضوء */
import { THREE, rng, canvasTex, std } from './core.js';
import { surf } from './surface.js';

const lin = (c) => Math.pow(c, 2.1);
function foliageTex(needles) {
  const t = canvasTex(256, 256, (g) => {
    const r = rng(needles ? 5 : 21); g.clearRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.fillRect(0, 232, 24, 24);
    if (needles) { g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 72, x = 140 + Math.cos(a) * d, y = 116 + Math.sin(a) * d; for (let k = 0; k < 11; k++) { const b = r() * 6.283, l = 16 + r() * 16, v = 165 + r() * 90 | 0; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 3.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l); g.stroke(); } } }
    else for (let i = 0; i < 150; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 96, v = 175 + r() * 80 | 0; g.save(); g.translate(140 + Math.cos(a) * d, 116 + Math.sin(a) * d); g.rotate(r() * 6.283); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(0, 0, 13, 6.5, 0, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(90,90,90,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.stroke(); g.restore(); }
  });
  t.anisotropy = 4; return t;
}
function make() {
  const pos = [], nor = [], uv = [], col = [];
  const push = (p, n, u, c) => { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); uv.push(u[0], u[1]); col.push(lin(c[0]), lin(c[1]), lin(c[2])); };
  return {
    card(r, c, n, s, rgb) { const e = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), f = new THREE.Vector3().crossVectors(e, n).normalize(), g = new THREE.Vector3().crossVectors(f, n).normalize();
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) push(c.clone().addScaledVector(f, a * s).addScaledVector(g, b * s), n, [a < 0 ? 0.12 : 0.99, b < 0 ? 0.12 : 0.99], rgb); },
    limb(a, b, r0, r1, rgb) { const d = new THREE.Vector3().subVectors(b, a), k = new THREE.CylinderGeometry(r1, r0, d.length(), 6).toNonIndexed(); k.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); k.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      const p = k.attributes.position, n = k.attributes.normal, v = new THREE.Vector3(), m = new THREE.Vector3(); for (let i = 0; i < p.count; i++) push(v.fromBufferAttribute(p, i), m.fromBufferAttribute(n, i), [0.03, 0.03], rgb); k.dispose(); },
    geo() { const g = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); return g; },
  };
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
/* مجموعة أوراق كروية حول مركز */
function clump(T, r, c, rx, ry, count, s, rgb) {
  for (let i = 0; i < count; i++) { let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r() * 2 - 1; } while (x * x + y * y + z * z > 1);
    const p = V(c.x + x * rx, c.y + y * ry, c.z + z * rx), k = 0.8 + r() * 0.3 + y * 0.18; T.card(r, p, V(x, y + 0.5, z).normalize(), s * (0.8 + r() * 0.45), [rgb[0] * k, rgb[1] * k, rgb[2] * k]); }
}
/* المحور عند ارتفاع 3 فوق الأرض: أسفل الجذع عند ‎-3 */
export function broadTree(low) {
  const T = make(), r = rng(33), bark = [0.40, 0.31, 0.23], fork = V(0.05, -1.2, 0);
  T.limb(V(0, -3.1, 0), fork, 0.26, 0.17, bark);
  const tips = [[1.2, 0.3, 0.3], [-1.1, 0.5, -0.4], [0.2, 1.4, -0.9], [-0.3, 0.6, 1.2], [0.3, 1.7, 0.5]];
  for (const [x, y, z] of tips) { const t = V(x, y, z); T.limb(fork, t, 0.13, 0.05, bark); clump(T, r, t, 1.15, 0.85, low ? 14 : 30, 0.4, [0.38, 0.54, 0.23]); }
  return T.geo();
}
export function pineTree(low) {
  const T = make(), r = rng(91), bark = [0.45, 0.33, 0.25], mid = V(0.25, -0.6, 0.1), head = V(0.1, 1.2, -0.1);
  T.limb(V(0, -3.1, 0), mid, 0.27, 0.18, bark); T.limb(mid, head, 0.18, 0.1, bark);
  const tips = [[1.4, 0.4, 0.2], [-1.3, 0.8, 0.5], [0.3, 1.0, -1.4], [-0.5, 1.6, -0.6], [0.8, 1.9, 0.7], [-0.1, 2.3, 0.1]];
  for (const [x, y, z] of tips) { const t = V(x, y, z); T.limb(y < 1 ? mid : head, t, 0.09, 0.035, bark); clump(T, r, t, 1.15, 0.55, low ? 11 : 22, 0.46, [0.24, 0.40, 0.23]); }
  return T.geo();
}
export function cypressTree(low) {
  const T = make(), r = rng(12); T.limb(V(0, -3.1, 0), V(0, -1.8, 0), 0.17, 0.12, [0.38, 0.28, 0.2]);
  const n = low ? 70 : 150;
  for (let i = 0; i < n; i++) { const t = i / n, y = -2.2 + t * 6.2, w = Math.sin(Math.PI * (0.12 + t * 0.86)) * 0.72, a = i * 2.4; const p = V(Math.cos(a) * w * (0.5 + r() * 0.5), y, Math.sin(a) * w * (0.5 + r() * 0.5)), k = 0.75 + r() * 0.3; T.card(r, p, V(p.x, 0.35, p.z).normalize(), 0.42, [0.17 * k, 0.31 * k, 0.19 * k]); }
  return T.geo();
}
export function treeMats() {
  const mk = (needles) => { const m = std(0xffffff, { map: foliageTex(needles), alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true, roughness: 0.82 }); surf(m, 'leaf'); return m; };
  return { leafM: mk(false), needleM: mk(true) };
}
