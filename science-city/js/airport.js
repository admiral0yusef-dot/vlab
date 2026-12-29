/* المطارات: مبنى المسافرين بسقف القباب، جسور الطيارات، الطيارات الواقفة، البرج، الهناجر، المواقف والإضاءة.
   المواقع من بيانات OpenStreetMap (META.apt). لا شعارات شركات طيران. */
import { THREE, rng, canvasTex, std } from './core.js';
import { mergeStatic } from './loft.js';
import { makeAircraft } from './aircraft.js';
import { parkedGeometry, parkedMat } from './cars.js';

const TAU = Math.PI * 2;
const mid = (p) => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length];
const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const edgeDist = (P, x, z) => { let m = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const dx = P[i][0] - P[j][0], dz = P[i][1] - P[j][1], t = Math.max(0, Math.min(1, ((x - P[j][0]) * dx + (z - P[j][1]) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(x - P[j][0] - dx * t, z - P[j][1] - dz * t)); } return m; };
const area = (P) => { let a = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) a += P[j][0] * P[i][1] - P[i][0] * P[j][1]; return Math.abs(a / 2); };
/* أصغر مستطيل يحيط بالشكل، على اتجاه أطول ضلع فيه */
function obb(P) {
  let best = null;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = Math.atan2(-(P[i][1] - P[j][1]), P[i][0] - P[j][0]), c = Math.cos(a), s = Math.sin(a);
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const [x, z] of P) { const u = x * c - z * s, v = x * s + z * c; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const A = (u1 - u0) * (v1 - v0);
    if (!best || A < best.A) { const u = (u0 + u1) / 2, v = (v0 + v1) / 2; best = { A, a, w: u1 - u0, d: v1 - v0, x: u * c + v * s, z: -u * s + v * c }; }
  }
  return best;
}
const isQAIA = (x, z) => z > 11000;

/* مواقف الطيارات: الأقرب لنهايات الجسور تُشغل، واثنان منها يُتركان لطيارتين يقودهما اللاعب */
export function standPlan(apt) {
  if (!apt || !apt.stands) return { parked: [], fly: [] };
  const ends = apt.jets.map((j) => j[j.length - 1]), used = [];
  const cand = apt.stands.map(([x, z, yaw]) => ({ x, z, yaw, d: Math.min(1e9, ...ends.map(([a, b]) => Math.hypot(a - x, b - z))) })).sort((a, b) => a.d - b.d);
  for (const s of cand) if (used.length < 18 && !used.some((q) => Math.hypot(q.x - s.x, q.z - s.z) < 30)) used.push(s);
  const fly = used.length > 4 ? [used[1], used[4]] : used.slice(0, 1);
  return { parked: used.filter((s) => !fly.includes(s)), fly };
}

export function buildAirports(scene, apt, airShapes, { terrainH, addSolid, low }) {
  if (!apt) return { update() {} };
  const low0 = (P) => Math.min(...P.map(([x, z]) => terrainH(x, z)));
  const plan = standPlan(apt);
  /* ---------- الاصطدام (يُضاف من البداية) ---------- */
  const wallSolids = (P) => { for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const dx = P[i][0] - P[j][0], dz = P[i][1] - P[j][1], l = Math.hypot(dx, dz); if (l > 0.6) addSolid((P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2, l / 2, 0.4, Math.atan2(-dz, dx)); } };
  for (const t of apt.terminals) if (!t.r) wallSolids(t.p);
  for (const h of apt.hangars) { const b = obb(h); if (b.w * b.d > 60) addSolid(b.x, b.z, b.w / 2, b.d / 2, b.a); }
  for (const [x, z] of apt.towers) addSolid(x, z, 3.2, 3.2, 0);
  for (const s of plan.parked) addSolid(s.x, s.z, 1.8, 10, s.yaw);

  let sites = null;
  const M = () => ({
    conc: std(0xe4d9c2, { roughness: 0.85 }), conc2: std(0xbfb49c, { roughness: 0.9 }), white: std(0xf1f0ea, { roughness: 0.6 }), steel: std(0x9aa3ac, { metalness: 0.7, roughness: 0.35 }), dark: std(0x26303a, { roughness: 0.6 }),
    glass: std(0x9fc4da, { metalness: 0.25, roughness: 0.3, side: THREE.DoubleSide, map: glassTex(), emissive: 0xffd9a0, emissiveIntensity: 0, emissiveMap: glassTex(true) }),
    roofMetal: std(0x8f99a3, { metalness: 0.65, roughness: 0.45, side: THREE.DoubleSide }), hwall: std(0xd9d5ca, { roughness: 0.8 }), door: std(0x55606b, { metalness: 0.5, roughness: 0.5 }),
    yellow: std(0xf2b705, { roughness: 0.6 }), red: std(0xc62828, { roughness: 0.6, emissive: 0x550000 }), blue: std(0x1d4ed8, { roughness: 0.55 }), sky: std(0x223a52, { metalness: 0.9, roughness: 0.1 })
  });
  let mats = null;

  function glassTex(night) {
    return canvasTex(256, 128, (g) => { g.fillStyle = night ? '#000' : '#8fb0c2'; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { if (night && (i * 7 + j * 3) % 5 === 0) continue; g.fillStyle = night ? '#6d5a35' : (i + j) % 3 ? '#86a8bb' : '#9bbccb'; g.fillRect(i * 32 + 2, j * 42 + 3, 28, 37); } g.fillStyle = night ? '#000' : '#e9e4d6'; for (let i = 0; i <= 8; i++) g.fillRect(i * 32 - 1, 0, 3, 128); g.fillRect(0, 0, 256, 3); g.fillRect(0, 41, 256, 3); }, true);
  }
  const mesh = (g, geo, mat, x, y, z, ry, sh) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (ry) m.rotation.y = ry; m.castShadow = !low && sh !== false; m.receiveShadow = !low; g.add(m); return m; };
  const bx = (g, w, h, d, mat, x, y, z, ry, sh) => mesh(g, new THREE.BoxGeometry(w, h, d), mat, x, y, z, ry, sh);
  const cy = (g, rt, rb, h, mat, x, y, z, seg) => mesh(g, new THREE.CylinderGeometry(rt, rb, h, seg || 10), mat, x, y, z);
  const inst = (g, geo, mat, list, sh) => { if (!list.length) return null; const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(0, p[3] || 0, 0); o.scale.set(p[4] || 1, p[5] || 1, p[6] || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.computeBoundingSphere(); m.castShadow = !low && sh !== false; m.receiveShadow = !low; g.add(m); return m; };
  const textPlane = (lines, w, h, bg, fg) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: canvasTex(1024, Math.round(1024 * h / w), (g, W, H) => { const cw = 1024, ch = Math.round(1024 * h / w); g.fillStyle = bg; g.fillRect(0, 0, cw, ch); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach(([t, k], i) => { g.font = '800 ' + Math.round(ch * k) + 'px Cairo, Tahoma'; g.fillText(t, cw / 2, ch * (i + 0.5) / lines.length, cw - 30); }); }) }));

  /* ---------- مبنى المسافرين: واجهات زجاجية وسقف من قباب ضحلة مربعة على أعمدة (طراز المبنى الحقيقي) ---------- */
  function terminal(g, t) {
    const P = t.p, A = area(P); if (A < 40) return;
    const big = A > 6000, y0 = low0(P), H = big ? 10 : 6, B = obb(P), c = Math.cos(B.a), s = Math.sin(B.a);
    if (!t.r) {
      const pos = [], uv = [], nor = [], ix = [];
      for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
        const [ax, az] = P[j], [bx_, bz] = P[i], l = Math.hypot(bx_ - ax, bz - az), n = pos.length / 3, nx = (bz - az) / (l || 1), nz = -(bx_ - ax) / (l || 1);
        pos.push(ax, y0 - 0.5, az, bx_, y0 - 0.5, bz, bx_, y0 + H, bz, ax, y0 + H, az); for (let k = 0; k < 4; k++) nor.push(nx, 0, nz); uv.push(0, 0, l / 16, 0, l / 16, 1, 0, 1); ix.push(n, n + 1, n + 2, n, n + 2, n + 3);
        if (l > 1) bx(g, l + 0.6, 0.8, 1.1, mats.white, (ax + bx_) / 2, y0 + H + 0.1, (az + bz) / 2, Math.atan2(-(bz - az), bx_ - ax), false);
      }
      const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); wg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); wg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); wg.setIndex(ix); mesh(g, wg, mats.glass, 0, 0, 0);
      const sh = new THREE.Shape(P.map(([x, z]) => new THREE.Vector2(x, -z))), rg = new THREE.ShapeGeometry(sh); rg.rotateX(-Math.PI / 2); mesh(g, rg, mats.conc2, 0, y0 + H + 0.2, 0, 0, false);
    }
    /* شبكة القباب */
    const D = big ? Math.max(14, Math.min(20, Math.sqrt(A / 110))) : 9, domes = [], seams = [], lights = [], cols = [], arms = [];
    const dg = new THREE.PlaneGeometry(1, 1, 8, 8); dg.rotateX(-Math.PI / 2);
    { const a = dg.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, Math.pow(Math.max(0, Math.cos(a.getX(i) * Math.PI) * Math.cos(a.getZ(i) * Math.PI)), 0.6)); dg.computeVertexNormals(); }
    const nu = Math.ceil(B.w / D) + 1, nv = Math.ceil(B.d / D) + 1;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u = (i - (nu - 1) / 2) * D, v = (j - (nv - 1) / 2) * D, x = B.x + u * c + v * s, z = B.z - u * s + v * c;
      if (!inPoly(P, x, z) && edgeDist(P, x, z) > D * 0.3) continue;
      domes.push([x, y0 + H + 0.55, z, B.a, D * 0.96, D * 0.16, D * 0.96]);
      lights.push([x + (D / 2) * (c + s), y0 + H + 0.75, z + (D / 2) * (c - s), B.a + Math.PI / 4]);
      seams.push([x + (D / 2) * c, y0 + H + 0.45, z - (D / 2) * s, B.a + Math.PI / 2, D, 1, 1]);
    }
    inst(g, dg, mats.conc, domes); inst(g, new THREE.BoxGeometry(1, 0.25, 0.7), mats.sky, seams, false); inst(g, new THREE.BoxGeometry(1.6, 0.3, 1.6), mats.sky, lights, false);
    /* أعمدة تتفرّع كسعف النخيل تحت حافة السقف */
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [ax, az] = P[j], [bx_, bz] = P[i], l = Math.hypot(bx_ - ax, bz - az), n = Math.floor(l / (big ? 14 : 8));
      for (let k = 0; k < n; k++) { const f = (k + 0.5) / n; let x = ax + (bx_ - ax) * f, z = az + (bz - az) * f; const nx = (bz - az) / l, nz = -(bx_ - ax) / l, o = inPoly(P, x + nx, z + nz) ? -1.3 : 1.3; x += nx * o; z += nz * o; cols.push([x, y0 + H / 2, z, 0, 1, H, 1]); for (let q = 0; q < 4; q++) arms.push([x, y0 + H - 0.7, z, B.a + q * Math.PI / 2]); }
    }
    inst(g, new THREE.CylinderGeometry(0.3, 0.42, 1, 8), mats.white, cols);
    const ag = new THREE.BoxGeometry(0.28, 0.28, 2.4); ag.translate(0, 0, 1); ag.rotateX(-0.5); inst(g, ag, mats.white, arms, false);
  }

  /* لافتة اسم المطار على الواجهة المطلة على المواقف، ونصب عند المدخل مع العلم */
  function frontage(g, t, names) {
    const P = t.p, y0 = low0(P), C = mid(P), parks = apt.parks.map(mid).filter(([x, z]) => Math.hypot(x - C[0], z - C[1]) < 400);
    const T = parks.length ? mid(parks) : [C[0] + 200, C[1]];
    let best = null;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [ax, az] = P[j], [bx_, bz] = P[i], l = Math.hypot(bx_ - ax, bz - az); if (l < 12) continue;
      const mx = (ax + bx_) / 2, mz = (az + bz) / 2; let nx = (bz - az) / l, nz = -(bx_ - ax) / l; if (inPoly(P, mx + nx, mz + nz)) { nx = -nx; nz = -nz; }
      const score = (nx * (T[0] - mx) + nz * (T[1] - mz)) / (Math.hypot(T[0] - mx, T[1] - mz) || 1) * Math.min(l, 40) - Math.hypot(T[0] - mx, T[1] - mz) * 0.08;
      if (!best || score > best.score) best = { score, mx, mz, nx, nz, l };
    }
    if (!best) return;
    const { mx, mz, nx, nz, l } = best, yaw = Math.atan2(nx, nz), w = Math.min(34, Math.max(16, l));
    const sg = textPlane([[names[0], 0.36], [names[1], 0.26]], w, w * 0.2, '#0f2a43', '#ffffff'); sg.position.set(mx + nx * 2.2, y0 + 6.2, mz + nz * 2.2); sg.rotation.y = yaw; g.add(sg);
    /* أبواب دخول */
    for (let k = -2; k <= 2; k++) bx(g, 2.4, 3.2, 0.3, mats.dark, mx + nx * 0.3 - nz * k * 3.4, y0 + 1.6, mz + nz * 0.3 + nx * k * 3.4, yaw, false);
    bx(g, w * 0.7, 0.35, 5, mats.white, mx + nx * 2.6, y0 + 3.7, mz + nz * 2.6, yaw);
    /* ساحة المدخل المبلطة مع صفين من النخيل */
    const paveM = std(0xc9bfa8, { roughness: 0.95 }), yardYaw = yaw;
    for (let d = 2; d < 30; d += 4) for (let k = -w / 2; k < w / 2; k += 4) { const x = mx + nx * (d + 2) - nz * (k + 2), z = mz + nz * (d + 2) + nx * (k + 2); if (!inPoly(P, x, z)) { const q = new THREE.Mesh(new THREE.PlaneGeometry(4.05, 4.05), paveM); q.rotation.set(-Math.PI / 2, 0, yardYaw); q.position.set(x, terrainH(x, z) + 0.1, z); q.receiveShadow = !low; g.add(q); } }
    const trunks = [], fronds = [];
    for (let d = 9; d < 30; d += 9) for (const q of [-w / 2 - 2, -w / 4, w / 4, w / 2 + 2]) { const x = mx + nx * d - nz * q, z = mz + nz * d + nx * q; if (inPoly(P, x, z)) continue; const y = terrainH(x, z); trunks.push([x, y + 3, z]); for (let k = 0; k < 7; k++) fronds.push([x, y + 6, z, k * TAU / 7]); addSolid(x, z, 0.35, 0.35, 0); }
    inst(g, new THREE.CylinderGeometry(0.22, 0.34, 6, 8), std(0x7a5a38, { roughness: 1 }), trunks);
    const fg = new THREE.ConeGeometry(0.42, 3.4, 4); fg.rotateX(Math.PI / 2 + 0.35); fg.scale(1, 0.22, 1); fg.translate(0, 0, 1.6); inst(g, fg, std(0x3f6b2a, { roughness: 0.9, side: THREE.DoubleSide }), fronds);
    /* العلم الأردني */
    const px = mx + nx * 14 - nz * 12, pz = mz + nz * 14 + nx * 12, py = terrainH(px, pz);
    cy(g, 0.18, 0.3, 22, mats.steel, px, py + 11, pz);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: canvasTex(512, 256, (c) => { ['#000000', '#ffffff', '#007a3d'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * 256 / 3, 512, 256 / 3 + 1); }); c.fillStyle = '#ce1126'; c.beginPath(); c.moveTo(0, 0); c.lineTo(256, 128); c.lineTo(0, 256); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 14; i++) { const r = i % 2 ? 14 : 30, a = i * Math.PI / 7 - Math.PI / 2; c.lineTo(85 + Math.cos(a) * r, 128 + Math.sin(a) * r); } c.fill(); }) }));
    fl.position.set(px + nz * 4.6, py + 19.5, pz - nx * 4.6); fl.rotation.y = yaw; g.add(fl);
  }

  /* ---------- جسور الصعود ---------- */
  function jetBridge(g, P) {
    for (let i = 1; i < P.length; i++) {
      const [ax, az] = P[i - 1], [bx_, bz] = P[i], l = Math.hypot(bx_ - ax, bz - az); if (l < 0.5) continue;
      const yaw = Math.atan2(bx_ - ax, bz - az), x = (ax + bx_) / 2, z = (az + bz) / 2, y = terrainH(x, z);
      bx(g, 1.7, 1.7, l + 0.4, mats.white, x, y + 4.4, z, yaw); bx(g, 1.78, 0.55, l, mats.sky, x, y + 4.55, z, yaw, false);
    }
    const [ex, ez] = P[P.length - 1], y = terrainH(ex, ez);
    cy(g, 1.35, 1.35, 2.1, mats.white, ex, y + 4.4, ez, 12); for (const q of [-0.6, 0.6]) bx(g, 0.28, 3.4, 0.28, mats.steel, ex + q, y + 1.7, ez); bx(g, 2, 0.4, 0.7, mats.dark, ex, y + 0.25, ez);
  }

  /* ---------- هنغار بسقف مقوّس ---------- */
  function hangar(g, P) {
    const b = obb(P); if (b.w * b.d < 60) return;
    const long = b.w >= b.d, L = long ? b.w : b.d, S = long ? b.d : b.w, a = b.a + (long ? 0 : Math.PI / 2), y = Math.min(low0(P), terrainH(b.x, b.z));
    const h = new THREE.Group(); h.position.set(b.x, y, b.z); h.rotation.y = a; g.add(h);
    const Hw = Math.min(8, Math.max(3, S * 0.28)), R = Math.min(6, S * 0.22);
    bx(h, L, Hw, S, mats.hwall, 0, Hw / 2, 0);
    const rg = new THREE.CylinderGeometry(1, 1, 1, 20, 1, false, 0, Math.PI); rg.rotateZ(Math.PI / 2); mesh(h, rg, mats.roofMetal, 0, Hw, 0).scale.set(L * 1.02, R, S / 2 * 1.02);
    if (S > 9) for (const q of [-1, 1]) { bx(h, 0.2, Hw * 0.82, S * 0.72, mats.door, q * (L / 2 + 0.06), Hw * 0.41, 0, 0, false); for (let k = -2; k <= 2; k++) bx(h, 0.26, Hw * 0.82, 0.14, mats.dark, q * (L / 2 + 0.08), Hw * 0.41, k * S * 0.14, 0, false); }
  }

  /* ---------- برج المراقبة ---------- */
  function tower(g, x, z, H) {
    const y = terrainH(x, z);
    bx(g, 9, 4, 9, mats.conc, x, y + 2, z);
    cy(g, 1.7, 2.8, H, mats.white, x, y + H / 2, z, 16);
    cy(g, 4.3, 2.0, 2.2, mats.conc, x, y + H + 0.8, z, 8);
    cy(g, 4.6, 3.8, 3.4, mats.sky, x, y + H + 3.6, z, 8);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + Math.PI / 8; bx(g, 0.16, 3.6, 0.16, mats.white, x + Math.cos(a) * 4.2, y + H + 3.6, z + Math.sin(a) * 4.2); }
    cy(g, 5.1, 5.1, 0.6, mats.white, x, y + H + 5.6, z, 8);
    cy(g, 0.12, 0.2, 7, mats.steel, x, y + H + 9.3, z);
    const beacon = mesh(g, new THREE.SphereGeometry(0.45, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2a2a }), x, y + H + 13, z, 0, false);
    const radar = new THREE.Group(); radar.position.set(x + 2.4, y + H + 6.9, z); g.add(radar);
    const dish = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.1, 0.25), mats.red); radar.add(dish);
    return { beacon, radar };
  }

  /* ---------- طيارات واقفة ومعدات أرضية ---------- */
  function apronLife(g, stands) {
    if (!stands.length) return;
    const proto = makeAircraft('liner'); proto.updateMatrixWorld(true); mergeStatic(proto, new Set()); proto.traverse((o) => { if (o.isMesh) o.castShadow = !low; });
    const R = rng(41), carts = [], tugs = [], tanks = [], stairs = [], cones = [];
    for (const s of stands) {
      const p = proto.clone(); p.position.set(s.x, terrainH(s.x, s.z), s.z); p.rotation.y = s.yaw; g.add(p);
      const fx = Math.sin(s.yaw), fz = Math.cos(s.yaw), at = (u, v) => [s.x + fz * u + fx * v, s.z - fx * u + fz * v];
      const put = (list, u, v, h, yaw) => { const [x, z] = at(u, v); list.push([x, terrainH(x, z) + h, z, yaw]); };
      if (R() < 0.75) for (let k = 0; k < 3; k++) put(carts, 7.5, -3 - k * 1.9, 0.65, s.yaw);
      if (R() < 0.6) put(tugs, 0.3, 14, 0.6, s.yaw);
      if (R() < 0.4) put(tanks, -9, -1, 1.1, s.yaw);
      if (R() < 0.35) put(stairs, -4, 6, 0.9, s.yaw + Math.PI / 2);
      for (const [u, v] of [[14, 0], [-14, 0], [0, -13]]) put(cones, u, v, 0.35, 0);
    }
    inst(g, new THREE.BoxGeometry(1.2, 0.9, 1.5), mats.steel, carts); inst(g, new THREE.BoxGeometry(1.9, 0.8, 2.8), mats.yellow, tugs);
    const tg = new THREE.CylinderGeometry(0.85, 0.85, 4, 12); tg.rotateX(Math.PI / 2); inst(g, tg, mats.white, tanks);
    const sg = new THREE.BoxGeometry(1.2, 0.3, 4.2); sg.rotateX(-0.55); inst(g, sg, mats.blue, stairs); inst(g, new THREE.ConeGeometry(0.22, 0.7, 8), mats.yellow, cones, false);
  }

  /* ---------- علامات المدرج وإضاءته ---------- */
  const lightPts = (g, list, color, size) => { if (!list.length) return null; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(list.flat(), 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, sizeAttenuation: true, transparent: true, opacity: 0.95, fog: false })); g.add(p); return p; };
  const flat = (g, w, h, x, z, yaw, mat, up) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.rotation.set(-Math.PI / 2, 0, yaw); m.position.set(x, terrainH(x, z) + up, z); g.add(m); return m; };
  function runways(g, list, taxi) {
    const white = new THREE.MeshBasicMaterial({ color: 0xd8d8d2, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
    const edge = [], approach = [], thr = [], red = [], blue = [];
    for (const r of list) {
      const a = r.pts[0], b = r.pts[r.pts.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 300) continue;
      const dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, W = r.w / 2;
      const at = (s, q) => [a[0] + dx * s - dz * q, a[1] + dz * s + dx * q], P = (s, q, h) => { const [x, z] = at(s, q); return [x, terrainH(x, z) + h, z]; };
      for (let s = 0; s <= l; s += 25) for (const q of [-W - 0.6, W + 0.6]) edge.push(P(s, q, 0.45));
      for (const [end, dir] of [[0, 1], [l, -1]]) {
        const fx = dx * dir, fz = dz * dir, num = String(Math.round(((Math.atan2(fx, -fz) * 180 / Math.PI + 360) % 360) / 10) || 36).padStart(2, '0');
        for (let k = -5; k <= 5; k++) if (k) { const [x, z] = at(end + dir * 9, k * (W - 1.6) / 5.4); flat(g, 1.1, 12, x, z, Math.atan2(fx, fz), white, 0.2); }
        const [x, z] = at(end + dir * 25, 0), tex = canvasTex(256, 256, (c) => { c.clearRect(0, 0, 256, 256); c.fillStyle = '#e8e8e2'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 170px Cairo, Tahoma'; c.fillText(num, 128, 136); });
        flat(g, 13, 13, x, z, Math.atan2(-fx, -fz), new THREE.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), 0.22);
        for (const q of [-4.5, 4.5]) { const [mx, mz] = at(end + dir * 150, q); flat(g, 3, 22, mx, mz, Math.atan2(fx, fz), white, 0.2); }
        for (let q = -W; q <= W; q += 2.4) thr.push(P(end, q, 0.45));
        for (let s = 10; s <= 180; s += 10) { approach.push(P(end - dir * s, 0, 0.8)); if (s % 50 === 0) for (const q of [-4, -2, 2, 4]) approach.push(P(end - dir * s, q, 0.8)); }
        for (let k = 0; k < 4; k++) red.push(P(end + dir * 150, -W - 5 - k * 2.2, 0.7));
      }
    }
    for (const t of taxi) for (let i = 1; i < t.pts.length; i++) { const [ax, az] = t.pts[i - 1], [bx_, bz] = t.pts[i], l = Math.hypot(bx_ - ax, bz - az), n = Math.floor(l / 22); for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = ax + (bx_ - ax) * f, z = az + (bz - az) * f, ox = -(bz - az) / l * (t.w / 2), oz = (bx_ - ax) / l * (t.w / 2); for (const q of [-1, 1]) blue.push([x + ox * q, terrainH(x + ox * q, z + oz * q) + 0.35, z + oz * q]); } }
    lightPts(g, edge, 0xfff1c4, 0.9); lightPts(g, approach, 0xffffff, 1.1); lightPts(g, thr, 0x39ff7a, 0.9); lightPts(g, red, 0xff3b30, 1); lightPts(g, blue, 0x2f7bff, 0.6);
  }

  /* أعمدة إنارة الساحات */
  function masts(g, aprons) {
    const poles = [], heads = [];
    for (const s of aprons) { if (area(s.pts) < 1500) continue; let acc = 30; for (let i = 0, j = s.pts.length - 1; i < s.pts.length; j = i++) { const [ax, az] = s.pts[j], [bx_, bz] = s.pts[i], l = Math.hypot(bx_ - ax, bz - az); while (acc < l) { const f = acc / l, x = ax + (bx_ - ax) * f, z = az + (bz - az) * f, y = terrainH(x, z); poles.push([x, y + 9, z]); heads.push([x, y + 18.2, z, Math.atan2(-(bz - az), bx_ - ax)]); acc += 75; } acc -= l; } }
    inst(g, new THREE.CylinderGeometry(0.16, 0.3, 18, 8), mats.steel, poles, false);
    inst(g, new THREE.BoxGeometry(3, 0.7, 0.7), new THREE.MeshBasicMaterial({ color: 0xfff4d6 }), heads, false);
  }

  /* مواقف السيارات: خطوط وسيارات */
  function carParks(g, parks) {
    const R = rng(77), lines = [], cars = { sedan: [], suv: [], hybrid: [], taxi: [], pickup: [] }, types = Object.keys(cars); let total = 0;
    for (const P of parks) {
      if (area(P) < 150) continue; const b = obb(P), c = Math.cos(b.a), s = Math.sin(b.a);
      for (let v = -b.d / 2 + 3.4; v < b.d / 2 - 2.6; v += 9.5) for (let u = -b.w / 2 + 2; u < b.w / 2 - 1.5; u += 2.7) {
        const x = b.x + u * c + v * s, z = b.z - u * s + v * c; if (!inPoly(P, x, z) || edgeDist(P, x, z) < 2.3) continue;
        lines.push([x + 1.35 * c, terrainH(x, z) + 0.14, z - 1.35 * s, b.a]);
        if (R() < 0.5 && total < (low ? 90 : 240)) { total++; cars[types[R() * types.length | 0]].push([x, terrainH(x, z) + 0.08, z, b.a + (R() < 0.5 ? 0 : Math.PI)]); }
      }
    }
    inst(g, new THREE.BoxGeometry(0.12, 0.02, 4.6), mats.white, lines, false);
    const col = new THREE.Color(), paint = [0xf4f4f2, 0xc3c7cc, 0x14161a, 0x6e747c, 0x8e1b1b, 0x1d3f72];
    for (const ty of types) { const list = cars[ty]; if (!list.length) continue; const m = inst(g, parkedGeometry(ty), parkedMat(), list, false); list.forEach((_, i) => m.setColorAt(i, col.set(ty === 'taxi' ? 0xf2c200 : paint[R() * paint.length | 0]))); }
  }

  function fence(g, lines) {
    const posts = [], rails = [];
    for (const P of lines) for (let i = 1; i < P.length; i++) { const [ax, az] = P[i - 1], [bx_, bz] = P[i], l = Math.hypot(bx_ - ax, bz - az), n = Math.ceil(l / 6); for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = ax + (bx_ - ax) * f, z = az + (bz - az) * f, y = terrainH(x, z); posts.push([x, y + 0.9, z]); rails.push([x, y + 1.6, z, Math.atan2(bx_ - ax, bz - az), 1, 1, l / n]); } }
    inst(g, new THREE.BoxGeometry(0.1, 1.8, 0.1), mats.steel, posts, false); inst(g, new THREE.BoxGeometry(0.05, 0.08, 1), mats.steel, rails, false);
  }

  function windsock(g, x, z) { const y = terrainH(x, z); cy(g, 0.08, 0.1, 6, mats.steel, x, y + 3, z); const s = mesh(g, new THREE.CylinderGeometry(0.18, 0.55, 2.6, 10, 1, true), mats.red, x + 1.3, y + 5.8, z, 0, false); s.rotation.z = -Math.PI / 2 - 0.15; }

  /* ---------- بناء موقع كامل ---------- */
  function build(q) {
    mats = mats || M();
    const g = new THREE.Group(), here = (x, z) => isQAIA(x, z) === q, anim = {};
    const terms = apt.terminals.filter((t) => here(...t.p[0])), shapes = airShapes.filter((s) => here(...s.pts[0]));
    for (const t of terms) terminal(g, t);
    const main = terms.filter((t) => !t.r).sort((a, b) => area(b.p) - area(a.p))[0];
    if (main && q) frontage(g, main, ['مطار الملكة علياء الدولي', 'Queen Alia International Airport']);
    for (const j of apt.jets) if (here(...j[0])) jetBridge(g, j);
    for (const h of apt.hangars) if (here(...h[0])) hangar(g, h);
    if (q) { for (const [x, z] of apt.towers) if (here(x, z)) anim.t = tower(g, x, z, 42); }
    else { const h = apt.hangars.filter((p) => !isQAIA(...p[0])).map(obb).sort((a, b) => b.w * b.d - a.w * a.d)[0]; if (h) { const x = h.x + Math.sin(h.a) * (h.d / 2 + 12), z = h.z + Math.cos(h.a) * (h.d / 2 + 12); anim.t = tower(g, x, z, 22); addSolid(x, z, 3.2, 3.2, 0); const s = textPlane([['مطار عمّان المدني - ماركا', 0.42], ['Amman Civil Airport', 0.3]], 22, 5, '#0f2a43', '#ffffff'); s.position.set(h.x, terrainH(h.x, h.z) + 11, h.z); s.rotation.y = h.a; s.material.side = THREE.DoubleSide; g.add(s); } }
    apronLife(g, q ? plan.parked : []);
    runways(g, shapes.filter((s) => s.k === 'r'), shapes.filter((s) => s.k === 't'));
    masts(g, shapes.filter((s) => s.k === 'a' && !s.park));
    carParks(g, apt.parks.filter((p) => here(...p[0])));
    fence(g, apt.fence.filter((p) => here(...p[0])));
    for (const [x, z] of apt.wind) if (here(x, z)) windsock(g, x, z);
    /* طيارة تهبط وتقلع على المدرج دورياً */
    const rw = shapes.filter((s) => s.k === 'r').sort((a, b) => b.pts.length - a.pts.length)[0];
    if (q && rw) { const p = makeAircraft('liner'); p.visible = false; g.add(p); anim.fly = { p, a: rw.pts[0], b: rw.pts[rw.pts.length - 1] }; }
    for (const c of g.children) if (c.isMesh) c.matrixAutoUpdate = c.matrixAutoUpdate && true;
    mergeStatic(g, new Set(anim.t ? [anim.t.beacon] : []));
    scene.add(g); return { g, anim };
  }
  /* دورة 90 ثانية: اقتراب، هبوط، دحرجة، ثم إقلاع من الطرف الآخر */
  function liveFlight(f, T) {
    const [ax, az] = f.a, [bx_, bz] = f.b, l = Math.hypot(bx_ - ax, bz - az), dx = (bx_ - ax) / l, dz = (bz - az) / l, t = T % 90, take = t >= 45, k = (take ? t - 45 : t);
    let s, h, pitch = 0, dir = take ? -1 : 1, from = take ? l : 0;
    if (!take) { if (k > 30) { f.p.visible = false; return; } if (k < 14) { const u = k / 14; s = -900 * (1 - u) + 120 * u; h = 110 * Math.pow(1 - u, 1.4); pitch = -0.04; } else { const u = (k - 14) / 16; s = 120 + (l * 0.6) * (1 - (1 - u) * (1 - u)); h = 0; } }
    else { if (k > 30) { f.p.visible = false; return; } if (k < 12) { const u = k / 12; s = 40 + l * 0.45 * u * u; h = 0; } else { const u = (k - 12) / 18; s = 40 + l * 0.45 + 1300 * u; h = 170 * Math.pow(u, 1.2); pitch = 0.2 * Math.min(1, u * 4); } }
    const x = ax + dx * (from + dir * s), z = az + dz * (from + dir * s);
    f.p.visible = true; f.p.position.set(x, terrainH(x, z) + h, z); f.p.rotation.set(-pitch, Math.atan2(dx * dir, dz * dir), 0, 'YXZ');
  }

  const info = [true, false].map((q) => { const s = airShapes.filter((a) => isQAIA(...a.pts[0]) === q && a.k === 'r'); if (!s.length) return null; const c = mid(s.flatMap((r) => r.pts)); return { q, x: c[0], z: c[1], built: null }; }).filter(Boolean);
  return {
    update(x, z, night) {
      const T = performance.now() / 1000;
      for (const a of info) {
        const d = Math.hypot(x - a.x, z - a.z);
        if (!a.built && d < 1900) a.built = build(a.q);
        if (!a.built) continue;
        a.built.g.visible = d < 2300; if (d > 2300) continue;
        const an = a.built.anim;
        if (an.t) { an.t.radar.rotation.y = T * 2; an.t.beacon.visible = (T * 1.2) % 1 < 0.6; }
        if (an.fly) liveFlight(an.fly, T);
      }
      if (mats) mats.glass.emissiveIntensity = night ? 0.9 : 0;
    }
  };
}
