/* سقوط السائق من سيارة بطيئة: جسم من 11 قطعة موصولة بحدود، بتكامل Verlet.
   الكتف يلمس الأرض أولاً ثم تلحقه الأطراف، يتدحرج ويستقر، وبعد 3 ثوانٍ يقف. بلا دم. */
import { THREE, clamp } from './core.js';

/* النقاط: [خارج السيارة، فوق، أمام] لوضعية الجلوس المائلة نحو الباب */
const POSE = {
  head: [0.84, 0.82, 0], sL: [0.72, 0.43, 0.02], sR: [0.47, 0.8, 0], eL: [0.6, 0.72, 0.24], eR: [0.3, 0.9, 0.2], wL: [0.52, 0.86, 0.48], wR: [0.26, 0.9, 0.46],
  hL: [0.15, 0.82, 0], hR: [-0.1, 0.88, 0], kL: [0.12, 0.96, 0.42], kR: [-0.14, 1.0, 0.42], fL: [0.08, 0.72, 0.66], fR: [-0.16, 0.76, 0.66],
};
const RAD = { head: 0.14, sL: 0.11, sR: 0.11, hL: 0.12, hR: 0.12, eL: 0.07, eR: 0.07, wL: 0.06, wR: 0.06, kL: 0.08, kR: 0.08, fL: 0.07, fR: 0.07 };
/* وضعية الوقوف حول الحوض (خارج، فوق، أمام) */
const STAND = { head: [0, 1.66, 0], sL: [0.21, 1.42, 0], sR: [-0.21, 1.42, 0], eL: [0.27, 1.12, 0], eR: [-0.27, 1.12, 0], wL: [0.29, 0.84, 0], wR: [-0.29, 0.84, 0], hL: [0.11, 0.92, 0], hR: [-0.11, 0.92, 0], kL: [0.12, 0.5, 0], kR: [-0.12, 0.5, 0], fL: [0.13, 0.07, 0], fR: [-0.13, 0.07, 0] };
const BONES = [['sL', 'sR'], ['hL', 'hR'], ['sL', 'hL'], ['sR', 'hR'], ['sL', 'hR'], ['sR', 'hL'], ['head', 'sL'], ['head', 'sR'], ['sL', 'eL'], ['eL', 'wL'], ['sR', 'eR'], ['eR', 'wR'], ['hL', 'kL'], ['kL', 'fL'], ['hR', 'kR'], ['kR', 'fR']];
/* حدود المفاصل: [أ، ب، أقل مسافة، أكثر مسافة] */
const LIMITS = [['head', 'hL', 0.68, 0.86], ['head', 'hR', 0.68, 0.86], ['sL', 'wL', 0.34, 0.58], ['sR', 'wR', 0.34, 0.58], ['hL', 'fL', 0.66, 0.86], ['hR', 'fR', 0.66, 0.86], ['kL', 'sL', 0.66, 1.2], ['kR', 'sR', 0.66, 1.2], ['kL', 'kR', 0.2, 0.55], ['fL', 'fR', 0.18, 0.7], ['fL', 'head', 1.0, 1.7], ['fR', 'head', 1.0, 1.7], ['fL', 'sL', 0.9, 1.5], ['fR', 'sR', 0.9, 1.5], ['wL', 'hR', 0.25, 1.3], ['wR', 'hL', 0.25, 1.3]];

export function createRagdoll({ scene, player, groundY, collide, sfx }) {
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  const mat = (c, r = 0.75) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const coat = mat(0xe9edf2), pants = mat(0x232a38), skin = mat(0xc58f6b), hair = mat(0x2a1c12), shoe = mat(0x111317, 0.5);
  const part = (geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = true; g.add(o); return o; };
  const cap = (r) => new THREE.CapsuleGeometry(r, 1 - r, 4, 8);
  const head = part(new THREE.SphereGeometry(0.13, 16, 12), skin); { const h = new THREE.Mesh(new THREE.SphereGeometry(0.137, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), hair); head.add(h); }
  const chest = part(new THREE.CapsuleGeometry(0.17, 0.3, 4, 12), coat), pelvis = part(new THREE.CapsuleGeometry(0.13, 0.12, 4, 10), pants);
  const limbs = [['sL', 'eL', 0.062, coat], ['eL', 'wL', 0.05, coat], ['sR', 'eR', 0.062, coat], ['eR', 'wR', 0.05, coat], ['hL', 'kL', 0.088, pants], ['kL', 'fL', 0.07, pants], ['hR', 'kR', 0.088, pants], ['kR', 'fR', 0.07, pants]].map(([a, b, r, m]) => ({ a, b, m: part(cap(r), m) }));
  for (const l of limbs) { if (l.b[0] === 'w') { const h = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), skin); h.position.y = 0.52; l.m.add(h); } if (l.b[0] === 'f') { const s = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.2), shoe); s.position.set(0, 0.52, 0.03); l.m.add(s); } }

  let P = null, cons = [], t = 0, up = null, onDone = null, acc = 0, thud = false;
  const R = { active: false, first: null, pts: () => P };

  R.start = (e, done) => {
    const fx = Math.sin(e.yaw), fz = Math.cos(e.yaw), ox = e.side[0], oz = e.side[1], h = 1 / 60;
    P = {};
    for (const k in POSE) {
      const [o, u, f] = POSE[k], x = e.x + ox * o + fx * f, z = e.z + oz * o + fz * f, y = e.y + u;
      /* سرعة الخروج: للخارج مع سرعة السيارة، والأعلى أسرع (تدوير)، والكتف الأيسر يهبط أولاً */
      const push = 2.8 + (k === 'head' || k[0] === 's' ? 0.5 : 0), vx = ox * push + e.vx * 0.55, vz = oz * push + e.vz * 0.55, vy = k === 'sL' ? -1.6 : k === 'head' ? 1.3 : k === 'sR' ? 0.5 : 0;
      const roll = (o - 0.25) * 1.3;
      P[k] = { x, y, z, px: x - vx * h, py: y - (vy - roll) * h, pz: z - vz * h, r: RAD[k] };
    }
    const dist = (a, b) => Math.hypot(P[a].x - P[b].x, P[a].y - P[b].y, P[a].z - P[b].z);
    cons = BONES.map(([a, b]) => [a, b, dist(a, b), dist(a, b)]).concat(LIMITS);
    R.side = e.side; R.fwd = [fx, fz]; t = 0; up = null; acc = 0; thud = false; R.first = null; R.active = true; g.visible = true; player.model.visible = false; onDone = done;
    draw();
  };

  function step(h) {
    for (const k in P) {
      const p = P[k], vx = (p.x - p.px) * 0.995, vy = (p.y - p.py) * 0.995, vz = (p.z - p.pz) * 0.995;
      p.px = p.x; p.py = p.y; p.pz = p.z; p.x += vx; p.y += vy - 9.8 * h * h; p.z += vz;
    }
    for (let it = 0; it < 8; it++) {
      for (const [a, b, lo, hi] of cons) {
        const p = P[a], q = P[b], dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z, d = Math.hypot(dx, dy, dz) || 1e-6, want = clamp(d, lo, hi); if (want === d) continue;
        const k = (d - want) / d * 0.5; p.x += dx * k; p.y += dy * k; p.z += dz * k; q.x -= dx * k; q.y -= dy * k; q.z -= dz * k;
      }
      for (const k in P) {
        const p = P[k], floor = groundY(p.x, p.z, p.y) + 0.3 + p.r;
        if (p.y < floor) {
          if (!R.first) R.first = k;
          if (!thud && p.py - p.y > 0.015) { thud = true; sfx('door'); }
          p.y = floor; p.py = Math.max(p.py, floor - (p.y - p.py) * 0.2);
          p.px += (p.x - p.px) * 0.09; p.pz += (p.z - p.pz) * 0.09; // احتكاك مع الأسفلت
        }
      }
    }
    const c = P.hL, q = { x: c.x, z: c.z }; if (collide(q, 0.3)) { const dx = q.x - c.x, dz = q.z - c.z; for (const k in P) { P[k].x += dx; P[k].z += dz; P[k].px = P[k].x; P[k].pz = P[k].z; } }
  }

  const va = new THREE.Vector3(), vb = new THREE.Vector3(), dir = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(), front = new THREE.Vector3(), m4 = new THREE.Matrix4();
  const mid = (v, a, b) => v.set((P[a].x + P[b].x) / 2, (P[a].y + P[b].y) / 2, (P[a].z + P[b].z) / 2);
  function draw() {
    for (const l of limbs) { va.set(P[l.a].x, P[l.a].y, P[l.a].z); vb.set(P[l.b].x, P[l.b].y, P[l.b].z); dir.subVectors(vb, va); const len = dir.length(); l.m.position.addVectors(va, vb).multiplyScalar(0.5); l.m.quaternion.setFromUnitVectors(Y, dir.normalize()); l.m.scale.set(1, len, 1); }
    mid(va, 'hL', 'hR'); mid(vb, 'sL', 'sR'); dir.subVectors(vb, va).normalize(); side.set(P.sL.x - P.sR.x, P.sL.y - P.sR.y, P.sL.z - P.sR.z); side.addScaledVector(dir, -side.dot(dir)).normalize(); front.crossVectors(side, dir);
    m4.makeBasis(side, dir, front);
    chest.position.lerpVectors(va, vb, 0.62); chest.quaternion.setFromRotationMatrix(m4); chest.scale.set(1.2, 1, 0.72);
    pelvis.position.lerpVectors(va, vb, 0.08); pelvis.quaternion.copy(chest.quaternion); pelvis.scale.set(1.2, 1, 0.8);
    head.position.set(P.head.x, P.head.y, P.head.z); va.copy(head.position).sub(vb).normalize(); head.quaternion.setFromUnitVectors(Y, va);
  }

  R.update = (dt) => {
    if (!R.active) return;
    t += dt;
    const cx = (P.hL.x + P.hR.x) / 2, cz = (P.hL.z + P.hR.z) / 2;
    if (t < 3) { acc += Math.min(dt, 0.1); while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; } }
    else {
      /* النهوض */
      if (!up) { const fx = Math.sin(player.h), fz = Math.cos(player.h), y = groundY(cx, cz, (P.hL.y + P.hR.y) / 2) + 0.3; up = {}; for (const k in P) { const [o, u, f] = STAND[k]; up[k] = { a: [P[k].x, P[k].y, P[k].z], b: [cx + fz * o + fx * f, y + u, cz - fx * o + fz * f] }; } sfx('ok'); }
      const s = clamp((t - 3) / 0.9, 0, 1), e = s * s * (3 - 2 * s), arc = Math.sin(s * Math.PI) * 0.12;
      for (const k in P) { const { a, b } = up[k]; P[k].x = a[0] + (b[0] - a[0]) * e; P[k].y = a[1] + (b[1] - a[1]) * e + arc; P[k].z = a[2] + (b[2] - a[2]) * e; }
    }
    draw();
    player.pos.set((P.hL.x + P.hR.x) / 2, groundY(cx, cz, (P.hL.y + P.hR.y) / 2) + 0.3, (P.hL.z + P.hR.z) / 2);
    if (t >= 3.95) R.stop();
  };
  R.stop = () => { if (!R.active) return; R.active = false; g.visible = false; player.model.visible = true; player.model.position.copy(player.pos); if (onDone) onDone(); };
  return R;
}
