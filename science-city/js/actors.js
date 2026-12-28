/* الشخصيات: نماذج بشرية واقعية (people.js) وإكسسوارات تُعلَّق على المفاصل */
import { surf } from './surface.js';
import { THREE, std, box, canvasTex } from './core.js';
import { makePerson, drive, attach, BONE } from './people.js';

export const CHAR_KEYS = ['chemist', 'physicist', 'biologist', 'engineer', 'geologist', 'explorer', 'robotics', 'enviro', 'yousef'];
const FEMALE = /physicist|biologist|explorer|enviro|^f1$|^hj$/;

let _logo;
function logoTex() {
  return _logo || (_logo = canvasTex(256, 128, (g) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#1d4ed8'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 120);
    g.fillStyle = '#1d4ed8'; g.font = '800 62px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VLab', 128, 52); g.font = '700 30px Arial'; g.fillStyle = '#0f766e'; g.fillText('JORDAN', 128, 100);
  }));
}
const M = {};
const dark = () => M.dark || (M.dark = surf(std(0x17181c, { roughness: 0.35, metalness: 0.6 }), 'local'));
const bagM = () => M.bag || (M.bag = surf(std(0x2b3a55, { roughness: 0.85 }), 'cloth', { SURF_LOCAL: '' }));
const strap = () => M.strap || (M.strap = std(0x161d2b, { roughness: 0.9 }));

/* إحداثيات الإكسسوارات بوضعية الأصل (متر) */
function glasses(f) {
  const g = new THREE.Group(), y = f ? 1.6 : 1.668, z = f ? 0.062 : 0.122;
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0028, 6, 18), dark()); r.position.set(s * 0.032, 0, 0); r.scale.set(1.15, 0.85, 1); g.add(r); box(0.004, 0.004, 0.11, dark(), s * 0.062, 0.002, -0.052, g); }
  box(0.02, 0.004, 0.004, dark(), 0, 0.006, 0.002, g);
  g.position.set(0, y, z); return g;
}
function bag() {
  const g = new THREE.Group(), geo = new THREE.CapsuleGeometry(0.11, 0.16, 4, 10); const m = new THREE.Mesh(geo, bagM()); m.scale.set(1.35, 1, 0.7); m.castShadow = true; g.add(m);
  for (const s of [-1, 1]) box(0.035, 0.32, 0.015, strap(), s * 0.11, 0.06, 0.085, g);
  box(0.2, 0.09, 0.03, strap(), 0, -0.07, -0.075, g);
  g.position.set(0, 1.27, -0.175); return g;
}
function badge(f) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.038), M.badge || (M.badge = new THREE.MeshStandardMaterial({ map: logoTex(), roughness: 0.6 })));
  p.position.set(0.075, f ? 1.3 : 1.36, f ? 0.125 : 0.158); p.rotation.y = 0.28; return p;
}

/* قبعات ومرايل تميّز المهنة (أعلى الرأس ووسطه من قياسات النماذج) */
function kit(name, f) {
  const top = f ? 1.732 : 1.815, z = f ? -0.048 : 0.022, out = [];
  const mat = (k, c, o) => M[k] || (M[k] = surf(std(c, Object.assign({ roughness: 0.7, side: THREE.DoubleSide }, o || {})), 'local'));
  const add = (bone, g) => { g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); out.push({ bone, obj: g }); };
  const hat = () => { const g = new THREE.Group(); g.position.set(0, top - 0.065, z); return g; };
  const mesh = (geo, m, y, g, dz) => { const q = new THREE.Mesh(geo, m); q.position.set(0, y || 0, dz || 0); g.add(q); return q; };
  const dome = (r, m, y, g, sy) => { const q = mesh(new THREE.SphereGeometry(r, 16, 8, 0, 6.2832, 0, Math.PI / 2), m, y, g); q.scale.y = sy || 1; return q; };
  if (name === 'chef') { const g = hat(), w = mat('chef', 0xf8fafc); mesh(new THREE.CylinderGeometry(0.103, 0.107, 0.11, 16, 1, true), w, 0.05, g); const t = mesh(new THREE.SphereGeometry(0.128, 16, 10), w, 0.13, g); t.scale.y = 0.55; add(BONE.head, g); }
  if (name === 'cap') { const g = hat(), m = mat('cap', 0x1e3a8a); dome(0.112, m, 0.01, g, 0.85); mesh(new THREE.BoxGeometry(0.13, 0.014, 0.09), m, 0.018, g, 0.13); add(BONE.head, g); }
  if (name === 'hard' || name === 'helmet') { const red = name === 'helmet', g = hat(), m = mat(name, red ? 0xc81e1e : 0xfacc15, { roughness: 0.35 }); dome(0.122, m, 0.012, g, 0.95); mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.014, 20), m, 0.014, g); if (red) mesh(new THREE.BoxGeometry(0.05, 0.05, 0.012), mat('plate', 0xf4c542, { metalness: 0.6 }), 0.07, g, 0.118); add(BONE.head, g); }
  if (name === 'shemagh') {
    const g = hat(), red = M.shemagh || (M.shemagh = std(0xffffff, { roughness: 0.9, side: THREE.DoubleSide, map: canvasTex(128, 128, (c) => { c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#b3202a'; c.lineWidth = 3; for (let i = -128; i < 256; i += 16) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 128, 128); c.moveTo(i + 128, 0); c.lineTo(i, 128); c.stroke(); } }) }));
    dome(0.126, red, 0.012, g, 0.9); mesh(new THREE.CylinderGeometry(0.126, 0.19, 0.24, 20, 1, true, Math.PI * 0.3, Math.PI * 1.4), red, -0.11, g);
    const band = std(0x0b0b0d); for (const y of [0.045, 0.062]) { const r = mesh(new THREE.TorusGeometry(0.115 - (y - 0.045) * 0.6, 0.009, 6, 24), band, y, g); r.rotation.x = Math.PI / 2; }
    add(BONE.head, g);
  }
  if (name === 'shades') {
    const g = new THREE.Group(), lens = M.lens || (M.lens = std(0x0b1220, { roughness: 0.1, metalness: 0.8 })); g.position.set(0, f ? 1.6 : 1.668, f ? 0.066 : 0.126);
    for (const s of [-1, 1]) { const l = mesh(new THREE.CircleGeometry(0.026, 18), lens, 0, g); l.position.x = s * 0.033; l.scale.y = 0.8; mesh(new THREE.BoxGeometry(0.004, 0.004, 0.11), lens, 0.002, g).position.set(s * 0.064, 0.002, -0.052); }
    mesh(new THREE.BoxGeometry(0.018, 0.005, 0.004), lens, 0.006, g); add(BONE.head, g);
  }
  if (name === 'straw') { const g = hat(), m = mat('straw', 0xd6b36a, { roughness: 0.95 }); dome(0.11, m, 0.012, g); mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.012, 24), m, 0.012, g); mesh(new THREE.CylinderGeometry(0.113, 0.113, 0.028, 20, 1, true), mat('band', 0x7c2d12), 0.034, g); add(BONE.head, g); }
  if (name === 'apron' || name === 'chef') {
    const R = 0.32, a = 0.56, front = f ? 0.152 : 0.176, m = name === 'chef' ? mat('apronW', 0xf1f5f9, { roughness: 0.9 }) : mat('apron', 0x14532d, { roughness: 0.9 });
    const g = new THREE.Group(); g.position.set(0, 0.95, front - R); mesh(new THREE.CylinderGeometry(R, R, 0.56, 12, 1, true, -a, 2 * a), m, 0, g); add(BONE.spine, g);
  }
  return out;
}

export function makeHuman(i, opt) {
  opt = opt || {};
  const key = typeof i === 'string' ? i : CHAR_KEYS[i] || 'chemist', h = makePerson(key), f = FEMALE.test(key);
  if (opt.glasses) attach(h, BONE.head, glasses(f));
  if (opt.bag) attach(h, BONE.spine2, bag());
  if (opt.badge && !/chemist|physicist/.test(key)) attach(h, BONE.spine2, badge(f)); /* معطف المختبر عليه الشارة أصلاً */
  for (const name of [].concat(opt.kit || [])) for (const k of kit(name, f)) attach(h, k.bone, k.obj);
  return h;
}
export const animHuman = (h, state, t, dt, speed) => drive(h, state, dt, speed);
