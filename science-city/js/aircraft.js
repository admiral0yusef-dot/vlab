/* الطائرات: مروحية صغيرة، طائرة ركاب مدنية، ومقاتلة (بلا أي سلاح فعّال). تصاميم أصلية بلا شعارات شركات */
import { THREE, box, cyl, ball } from './core.js';

const mat = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.35, metalness: 0.4 }, o));
/* لوح جناح من أربع نقاط (x,z) بسماكة th على ارتفاع y */
function wing(pts, th, m, y, parent) {
  const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z)));
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
  const o = new THREE.Mesh(g, m); o.position.y = y; parent.add(o); return o;
}
const wheel = (r, x, y, z, m, g) => { const w = cyl(r, r, r * 0.6, m, x, y, z, g); w.rotation.z = Math.PI / 2; return w; };

function prop(g) {
  const white = mat(0xf8fafc), navy = mat(0x253a75), red = mat(0xc42340), dark = mat(0x111827);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.85, 4.4, 6, 16), white); body.rotation.x = Math.PI / 2; body.position.y = 1.9; g.add(body);
  box(1.72, 0.22, 4.6, red, 0, 1.75, 0, g); box(12, 0.18, 1.6, navy, 0, 2.95, 0.5, g); box(4.4, 0.14, 0.9, navy, 0, 2.15, -2.9, g); box(0.16, 1.7, 1.1, red, 0, 3, -2.9, g);
  box(1.3, 0.55, 1.1, mat(0x7dd3fc, { metalness: 0.9, roughness: 0.05 }), 0, 2.5, 1.3, g);
  for (const s of [-1, 1]) { box(0.1, 1.2, 0.1, dark, s * 1.5, 2.3, 0.6, g).rotation.z = s * 0.8; box(0.12, 1, 0.12, dark, s * 1, 0.9, 0.9, g); wheel(0.38, s * 1.05, 0.4, 0.9, dark, g); }
  wheel(0.22, 0, 0.55, -2.6, dark, g); box(0.08, 0.7, 0.08, dark, 0, 1.1, -2.6, g);
  const p = new THREE.Group(); p.position.set(0, 1.9, 3.12); box(0.18, 2.7, 0.06, dark, 0, 0, 0, p); box(2.7, 0.18, 0.06, dark, 0, 0, 0, p); g.add(p); ball(0.22, red, 0, 1.9, 3.14, g);
  g.userData.prop = p;
}
function liner(g) {
  const white = mat(0xf7f8fa), belly = mat(0xb9c2cc), teal = mat(0x0f766e), gold = mat(0xc9a227), dark = mat(0x111827), glass = mat(0x1e293b, { metalness: 0.9, roughness: 0.08 });
  const tube = (r1, r2, len, m, y, z) => { const c = cyl(r1, r2, len, m, 0, y, z, g, 24); c.rotation.x = Math.PI / 2; return c; };
  tube(1.7, 1.7, 15, white, 4, 0);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(1.7, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), white); nose.rotation.x = Math.PI / 2; nose.scale.y = 1.7; nose.position.set(0, 4, 7.5); g.add(nose);
  const tail = cyl(1.7, 0.4, 6, white, 0, 4.45, -10.5, g, 24); tail.rotation.x = Math.PI / 2 + 0.075;
  box(2.2, 0.5, 9, belly, 0, 2.55, 0, g);
  for (const s of [-1, 1]) {
    for (let z = -6; z <= 6; z += 0.95) box(0.06, 0.5, 0.36, glass, s * 1.69, 4.35, z, g);
    box(0.07, 0.16, 15, teal, s * 1.7, 3.75, 0, g);
    wing([[s * 1.4, 2.6], [s * 13.5, -3.6], [s * 13.5, -4.9], [s * 1.4, -1.8]], 0.26, belly, 3.1, g);
    box(0.14, 1.2, 1, teal, s * 13.5, 3.9, -4.4, g);
    const e = cyl(0.95, 0.85, 3.2, teal, s * 5.2, 2.15, 1.2, g, 20); e.rotation.x = Math.PI / 2; const lip = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.1, 8, 24), mat(0xe5e7eb, { metalness: 0.9, roughness: 0.2 })); lip.position.set(s * 5.2, 2.15, 2.8); g.add(lip);
    const fan = cyl(0.8, 0.8, 0.1, dark, s * 5.2, 2.15, 2.68, g, 16); fan.rotation.x = Math.PI / 2; box(0.14, 0.8, 1.4, belly, s * 5.2, 2.85, 0.6, g);
    wing([[s * 0.8, -9], [s * 5.6, -12.4], [s * 5.6, -13.2], [s * 0.6, -11.8]], 0.18, belly, 4.6, g);
    wheel(0.62, s * 2.2, 0.62, -1.2, dark, g); wheel(0.62, s * 2.7, 0.62, -1.2, dark, g); box(0.2, 2, 0.2, belly, s * 2.45, 1.7, -1.2, g);
  }
  /* الزعنفة: لوح رأسي مائل */
  const fin = new THREE.Shape(); fin.moveTo(-8.2, 5.4); fin.lineTo(-11.8, 10.4); fin.lineTo(-13.4, 10.4); fin.lineTo(-12.6, 5); fin.closePath();
  const fg = new THREE.ExtrudeGeometry(fin, { depth: 0.24, bevelEnabled: false }); fg.rotateY(-Math.PI / 2); const f = new THREE.Mesh(fg, teal); f.position.x = 0.12; g.add(f);
  box(0.3, 0.3, 1.6, gold, 0, 9.3, -12, g);
  box(1.9, 0.55, 0.6, glass, 0, 4.75, 8.6, g);
  wheel(0.45, -0.3, 0.45, 6, dark, g); wheel(0.45, 0.3, 0.45, 6, dark, g); box(0.16, 2, 0.16, belly, 0, 1.6, 6, g);
}
function jet(g) {
  const grey = mat(0x7c8896, { roughness: 0.5 }), dark = mat(0x3f4753), black = mat(0x15181d), canopy = mat(0x8a6d2f, { metalness: 1, roughness: 0.06 });
  const tube = (r1, r2, len, m, y, z) => { const c = cyl(r1, r2, len, m, 0, y, z, g, 16); c.rotation.x = Math.PI / 2; return c; };
  tube(0.85, 0.95, 6.4, grey, 2, -0.6); tube(0.3, 0.85, 3, grey, 2, 4.1);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.6, 16), dark); tip.rotation.x = Math.PI / 2; tip.position.set(0, 2, 6.4); g.add(tip);
  const cp = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 12), canopy); cp.scale.set(0.85, 0.75, 2.3); cp.position.set(0, 2.65, 2.3); g.add(cp);
  tube(0.55, 0.75, 1.2, black, 2, -4.4);
  for (const s of [-1, 1]) {
    wing([[s * 0.8, 2], [s * 5, -2.2], [s * 5, -3.1], [s * 0.8, -3]], 0.14, grey, 1.85, g);
    wing([[s * 0.8, -3.1], [s * 2.8, -4.7], [s * 2.8, -5.3], [s * 0.6, -5]], 0.1, dark, 1.9, g);
    box(0.65, 0.75, 2.4, dark, s * 0.95, 1.75, 0.9, g);
    const fin = box(0.1, 1.9, 1.3, dark, s * 0.75, 3.35, -3.4, g); fin.rotation.z = -s * 0.32; fin.rotation.x = -0.35;
    const tank = cyl(0.18, 0.18, 2.4, dark, s * 2.8, 1.5, -1.3, g, 10); tank.rotation.x = Math.PI / 2;
    wheel(0.34, s * 1.2, 0.34, -1.4, black, g); box(0.14, 1.1, 0.14, grey, s * 1.1, 0.95, -1.4, g);
  }
  wheel(0.28, 0, 0.28, 3.4, black, g); box(0.12, 1.2, 0.12, grey, 0, 0.95, 3.4, g);
}
const MAKE = { prop, liner, jet };
export function makeAircraft(kind) {
  const g = new THREE.Group(); (MAKE[kind] || prop)(g);
  g.userData.kind = MAKE[kind] ? kind : 'prop';
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
/* سلوك الطيران لكل نوع */
export const FLIGHT = {
  prop: { cruise: 48, boost: 85, back: 19, up: 9, alt: 90, snd: 'plane', r: 7, reach: 7 },
  liner: { cruise: 90, boost: 150, back: 46, up: 17, alt: 140, snd: 'jet', r: 15, reach: 17 },
  jet: { cruise: 130, boost: 240, back: 24, up: 8, alt: 120, snd: 'jet', r: 8, reach: 9 },
};
