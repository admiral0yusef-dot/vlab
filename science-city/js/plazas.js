/* الساحات والحدائق: أرضيات تتبع الأرض ولا تغطي الإسفلت، نوافير وممرات ونخيل ولافتات بشارة */
import { THREE, canvasTex, std, box, cyl, ball, L, rng } from './core.js';
import { mergeStatic } from './loft.js';
import { drawEmblem } from './emblem.js';

const g_ = (lat, lon) => [(lon - 35.91) * 47244, -(lat - 31.98) * 55450];
const [HX, HZ] = g_(31.95246, 35.93915), [PX, PZ] = g_(31.9838, 35.8272);
const ZONES = [{ x: HX, z: HZ, w: 58, d: 28 }, { x: -203, z: 860, w: 146, d: 13.6 }, { x: PX, z: PZ, r: 56 }];
export const inPlaza = (x, z, pad = 0) => ZONES.some((q) => (q.r ? Math.hypot(x - q.x, z - q.z) < q.r + pad : Math.abs(x - q.x) < q.w / 2 + pad && Math.abs(z - q.z) < q.d / 2 + pad));

const tex = (base, line, speck, step) => canvasTex(256, 256, (c) => {
  c.fillStyle = base; c.fillRect(0, 0, 256, 256); const R = rng(7);
  for (let i = 0; i < 900; i++) { c.fillStyle = speck[i % speck.length]; c.fillRect(R() * 256, R() * 256, 2 + R() * 4, 2 + R() * 4); }
  if (step) { c.fillStyle = line; for (let k = 0; k < 256; k += step) { c.fillRect(0, k, 256, 2); c.fillRect(k, 0, 2, 256); } c.fillRect(0, 0, 256, 7); c.fillRect(0, 0, 7, 256); }
}, true);

export function buildPlazas(scene, W, { terrainH, roadDist, addSolid, quality }) {
  const low = quality === 'low';
  const M = (map, o) => new THREE.MeshStandardMaterial(Object.assign({ map, roughness: 0.92 }, o || {}));
  const lime = M(tex('#d9ccae', '#b5a17c', ['rgba(255,255,255,.14)', 'rgba(120,95,60,.12)'], 64)), modern = M(tex('#b9bfc6', '#8b939c', ['rgba(255,255,255,.12)', 'rgba(60,70,80,.1)'], 42)),
    path = M(tex('#c9b08a', '#a98f68', ['rgba(255,245,220,.16)', 'rgba(110,80,45,.14)'], 32)), lawn = M(tex('#4f8a3c', '', ['rgba(150,200,90,.22)', 'rgba(20,70,25,.22)', 'rgba(210,220,120,.1)'], 0), { roughness: 1 });
  const stone = std(0xdac8a2, { roughness: 0.92 }), pale = std(0xf0e7d3, { roughness: 0.85 }), dark = std(0x2b3440, { roughness: 0.45, metalness: 0.4 }), trunk = std(0x7a5a36, { roughness: 1 }), leaf = std(0x3f7d3a, { roughness: 1 }), leaf2 = std(0x5a9147, { roughness: 1 }),
    water = std(0x58b8dc, { roughness: 0.06, metalness: 0.55 }), jet = std(0xdff4ff, { roughness: 0.2, transparent: true, opacity: 0.75 }), wood = std(0x8a5a33, { roughness: 0.8 }), lamp = std(0xfff2c6, { emissive: 0xffdf8a, emissiveIntensity: 0.9 }), flower = [0xd6336c, 0xf59f00, 0xe8590c, 0x7048e8].map((c) => std(c, { roughness: 0.8 }));

  const make = (cx, cz, build) => {
    const g = new THREE.Group(); g.position.set(cx, 0, cz); g.userData = { cx, cz };
    const Y = (x, z) => terrainH(cx + x, cz + z), ok = (x, z, m = 1.2) => roadDist(cx + x, cz + z) > m && !(Math.abs(cx + x - (35.82633 - 35.91) * 47244) < 24.5 && Math.abs(cz + z + (31.98307 - 31.98) * 55450 - 5) < 17.5); /* ساحة متحف السيارات تبقى خالية */
    /* أرضية من مربعات صغيرة تتبع الميل، وتُترك فارغة فوق الشارع */
    const floor = (x0, x1, z0, z1, mat, lift, keep, cell = 2) => {
      const P = [], U = [], I = [], nx = Math.ceil((x1 - x0) / cell), nz = Math.ceil((z1 - z0) / cell);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const a = x0 + (x1 - x0) * i / nx, b = x0 + (x1 - x0) * (i + 1) / nx, c = z0 + (z1 - z0) * j / nz, d = z0 + (z1 - z0) * (j + 1) / nz, mx = (a + b) / 2, mz = (c + d) / 2;
        if (!ok(mx, mz, 1.5) || (keep && !keep(mx, mz))) continue;
        const n = P.length / 3; for (const [x, z] of [[a, c], [a, d], [b, d], [b, c]]) { P.push(x, Y(x, z) + lift, z); U.push((cx + x) / 8, (cz + z) / 8); } I.push(n, n + 1, n + 2, n, n + 2, n + 3);
      }
      if (!I.length) return; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); q.computeVertexNormals(); g.add(new THREE.Mesh(q, mat));
    };
    /* حلقة دائرية ناعمة الحواف */
    const ring = (r0, r1, mat, lift) => { const P = [], U = [], I = [], N = 72, bands = Math.ceil((r1 - r0) / 2.4);
      for (let i = 0; i < N; i++) for (let j = 0; j < bands; j++) { const a = i / N * 6.2832, b = (i + 1) / N * 6.2832, c = r0 + (r1 - r0) * j / bands, d = r0 + (r1 - r0) * (j + 1) / bands; if (!ok(Math.cos((a + b) / 2) * (c + d) / 2, Math.sin((a + b) / 2) * (c + d) / 2, 1.5)) continue;
        const n = P.length / 3; for (const [q, r] of [[a, c], [b, c], [b, d], [a, d]]) { const x = Math.cos(q) * r, z = Math.sin(q) * r; P.push(x, Y(x, z) + lift, z); U.push((cx + x) / 8, (cz + z) / 8); } I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); q.computeVertexNormals(); g.add(new THREE.Mesh(q, mat)); };
    const solid = (x, z, hw, hd) => addSolid(cx + x, cz + z, hw, hd, 0);
    const fountain = (x, z, r, tiers = 1) => { if (!ok(x, z, r + 0.5)) return; const y = Y(x, z); cyl(r, r + 0.25, 0.7, stone, x, y + 0.45, z, g, 28); cyl(r - 0.35, r - 0.35, 0.1, water, x, y + 0.83, z, g, 28);
      for (let k = 0; k < tiers; k++) { const s = r * (0.45 - k * 0.14); cyl(0.2, 0.34, 1.2, pale, x, y + 1.3 + k * 1.2, z, g, 10); cyl(s, s * 0.55, 0.3, pale, x, y + 1.9 + k * 1.2, z, g, 20); }
      cyl(0.05, 0.14, 1.6, jet, x, y + 1.9 + tiers * 1.2, z, g, 6);
      for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832, s = cyl(0.03, 0.08, 1.7, jet, x + Math.cos(a) * r * 0.6, y + 1.45, z + Math.sin(a) * r * 0.6, g, 5); s.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); }
      solid(x, z, r * 0.85, r * 0.85); };
    const palm = (x, z) => { if (!ok(x, z)) return; const y = Y(x, z); cyl(0.14, 0.26, 5, trunk, x, y + 2.5, z, g, 7); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832, f = new THREE.Mesh(new THREE.ConeGeometry(0.36, 2.8, 4), i % 2 ? leaf : leaf2); f.position.set(x + Math.cos(a) * 1.15, y + 4.95, z + Math.sin(a) * 1.15); f.rotation.set(0, -a, -Math.PI / 2 - 0.4); f.scale.z = 0.25; g.add(f); } solid(x, z, 0.3, 0.3); };
    const pine = (x, z, s) => { if (!ok(x, z)) return; const y = Y(x, z); cyl(0.14 * s, 0.22 * s, 1.6 * s, trunk, x, y + 0.8 * s, z, g, 6); for (let k = 0; k < 3; k++) cyl(0, (1.5 - k * 0.35) * s, 1.8 * s, k % 2 ? leaf2 : leaf, x, y + (2 + k * 0.95) * s, z, g, 8); solid(x, z, 0.3, 0.3); };
    const olive = (x, z, s) => { if (!ok(x, z)) return; const y = Y(x, z); cyl(0.16 * s, 0.26 * s, 1.8 * s, trunk, x, y + 0.9 * s, z, g, 6); for (const [u, v, h, r] of [[0, 0, 2.7, 1.4], [0.8, 0.3, 2.3, 0.9], [-0.7, -0.4, 2.4, 1]]) { const q = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), u ? leaf2 : leaf); q.position.set(x + u * s, y + h * s, z + v * s); g.add(q); } solid(x, z, 0.35, 0.35); };
    const post = (x, z) => { if (!ok(x, z)) return; const y = Y(x, z); cyl(0.07, 0.12, 3.6, dark, x, y + 1.8, z, g, 7); ball(0.24, lamp, x, y + 3.75, z, g); cyl(0.02, 0.32, 0.22, dark, x, y + 4.02, z, g, 8); solid(x, z, 0.15, 0.15); };
    const bench = (x, z, yaw) => { if (!ok(x, z)) return; const q = new THREE.Group(); q.position.set(x, Y(x, z), z); q.rotation.y = yaw; box(2.1, 0.12, 0.6, wood, 0, 0.6, 0, q); box(2.1, 0.5, 0.08, wood, 0, 0.95, -0.28, q); for (const s of [-1, 1]) box(0.12, 0.55, 0.55, dark, s * 0.85, 0.3, 0, q); g.add(q); };
    const bed = (x, z, w, d) => { if (!ok(x, z, Math.hypot(w, d) / 2)) return; const y = Y(x, z); box(w, 0.55, d, stone, x, y + 0.27, z, g); box(w - 0.4, 0.2, d - 0.4, leaf, x, y + 0.58, z, g); const R = rng((x * 13 + z * 7) | 0); for (let i = 0; i < w * d * 1.6; i++) { const q = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), flower[i % 4]); q.position.set(x + (R() - 0.5) * (w - 0.8), y + 0.76, z + (R() - 0.5) * (d - 0.8)); g.add(q); } solid(x, z, w / 2, d / 2); };
    /* لافتة قائمة على عمودين، تقرأ من الجهتين */
    const board = (x, z, yaw, name, w = 7, high = 3.4) => { if (!ok(x, z, 0.6)) return; const t = canvasTex(1024, 192, (c) => { c.fillStyle = '#4a3418'; c.fillRect(0, 0, 1024, 192); c.strokeStyle = '#f1d58a'; c.lineWidth = 8; c.strokeRect(10, 10, 1004, 172); c.fillStyle = '#fff'; c.font = '800 92px Cairo, Tahoma'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.fillText(name, 420, 100, 780); drawEmblem(c, 915, 96, 80, name); });
      const m = new THREE.MeshBasicMaterial({ map: t }), q = new THREE.Group(); q.position.set(x, Y(x, z), z); q.rotation.y = yaw;
      for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.1875), m); p.position.set(0, high, s * 0.09); p.rotation.y = s > 0 ? 0 : Math.PI; q.add(p); }
      box(w + 0.2, w * 0.1875 + 0.2, 0.14, stone, 0, high, 0, q); for (const s of [-1, 1]) box(0.3, high, 0.3, stone, s * (w / 2 - 0.3), high / 2, 0, q); g.add(q);
      for (const s of [-1, 1]) solid(x + Math.cos(yaw) * s * (w / 2 - 0.3), z - Math.sin(yaw) * s * (w / 2 - 0.3), 0.2, 0.2); };
    build({ g, Y, ok, floor, ring, solid, fountain, palm, pine, olive, post, bench, bed, board });
    g.traverse((m) => { if (m.isMesh) { m.receiveShadow = !low; m.castShadow = !low && m.material !== lime && m.material !== lawn && m.material !== modern && m.material !== path; } });
    mergeStatic(g, new Set()); scene.add(g); W.chunks.push(g);
  };

  /* الساحة الهاشمية: بلاط حجري، بركة طولية بنوافير، صفّا نخيل، أحواض زهور، علم */
  make(HX, HZ, (k) => {
    const { g, Y, ok, floor, solid, fountain, palm, post, bench, bed, board } = k;
    floor(-29, 29, -14, 14, lime, 0.2);
    floor(-29, 29, -3.6, -2.6, path, 0.22, null, 1); floor(-29, 29, 2.6, 3.6, path, 0.22, null, 1);
    for (let x = -9; x <= 9; x += 3) if (ok(x, 0, 2)) { const y = Y(x, 0); box(3, 0.45, 3.2, stone, x, y + 0.3, 0, g); box(3, 0.08, 2.5, water, x, y + 0.55, 0, g); cyl(0.04, 0.12, 2 - Math.abs(x) * 0.08, jet, x, y + 1.5, 0, g, 6); solid(x, 0, 1.5, 1.6); }
    for (const s of [-1, 1]) fountain(s * 18, 0, 3.6, 2);
    for (let x = -26; x <= 26; x += 7.4) for (const s of [-1, 1]) palm(x, s * 11.5);
    for (const s of [-1, 1]) for (const t of [-1, 1]) bed(s * 24, t * 6.5, 6, 3.2);
    for (let x = -22; x <= 22; x += 11) { post(x, -7.6); post(x, 7.6); }
    for (const x of [-11, -5.5, 5.5, 11]) { bench(x, -5.4, 0); bench(x, 5.4, Math.PI); }
    if (ok(-27, 0)) { const y = Y(-27, 0); cyl(0.14, 0.24, 17, pale, -27, y + 8.5, 0, g, 10); solid(-27, 0, 0.4, 0.4); const f = canvasTex(300, 150, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 300, 50); c.fillStyle = '#fff'; c.fillRect(0, 50, 300, 50); c.fillStyle = '#007a3d'; c.fillRect(0, 100, 300, 50); c.fillStyle = '#ce1126'; c.beginPath(); c.moveTo(0, 0); c.lineTo(150, 75); c.lineTo(0, 150); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 14; i++) { const r = i % 2 ? 6 : 14, q = i / 14 * 6.2832 - 1.5708; c.lineTo(50 + Math.cos(q) * r, 75 + Math.sin(q) * r); } c.fill(); });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshStandardMaterial({ map: f, side: THREE.DoubleSide, roughness: 0.8 })); flag.position.set(-23.9, y + 15.4, 0); g.add(flag); }
    board(0, -13.2, 0, L('الساحة الهاشمية', 'Hashemite Plaza'), 8);
  });

  /* ممشى البوليفارد: بلاط حديث، شرائط حجر، نوافير أرضية، جلسات مقاهٍ بمظلات، سلاسل إنارة، بوابتان */
  make(-203, 860, (k) => {
    const { g, Y, ok, floor, fountain, post, bed, board } = k;
    floor(-72, 72, -6.8, 6.8, modern, 0.18);
    floor(-72, 72, -1.9, -1.4, path, 0.2, null, 1); floor(-72, 72, 1.4, 1.9, path, 0.2, null, 1);
    for (let x = -63; x <= 63; x += 2.25) if (ok(x, 0, 1.5) && Math.abs(((x + 63) % 36) - 18) > 7) { const y = Y(x, 0); cyl(0.3, 0.3, 0.06, water, x, y + 0.22, 0, g, 10); cyl(0.03, 0.08, 0.5 + 0.6 * Math.abs(Math.sin(x * 0.35)), jet, x, y + 0.55, 0, g, 6); }
    for (const x of [-45, -9, 27, 63]) fountain(x, 0, 1.9, 1);
    const red = std(0x9d2a2a, { roughness: 0.6 }), cream = std(0xf5ecd8, { roughness: 0.6 });
    for (let x = -58, i = 0; x <= 58; x += 9, i++) for (const s of [-1, 1]) { const z = s * 3.6; if (!ok(x, z) || Math.abs(((x + 63) % 36) - 18) < 3) continue; const y = Y(x, z); cyl(0.45, 0.45, 0.06, pale, x, y + 0.82, z, g, 14); cyl(0.05, 0.05, 2.5, dark, x, y + 1.25, z, g, 6); cyl(0, 1.35, 0.6, (i + (s > 0 ? 1 : 0)) % 2 ? red : cream, x, y + 2.7, z, g, 8); for (const t of [-1, 1]) { box(0.5, 0.08, 0.5, wood, x + t * 0.8, y + 0.55, z, g); box(0.08, 0.55, 0.5, wood, x + t * 1.02, y + 0.85, z, g); box(0.4, 0.5, 0.4, dark, x + t * 0.8, y + 0.27, z, g); } k.solid(x, z, 0.5, 0.5); }
    for (let x = -68; x <= 68; x += 17) for (const s of [-1, 1]) post(x, s * 6.1);
    for (let x = -54; x <= 54; x += 36) for (const s of [-1, 1]) bed(x, s * 5.6, 3.4, 1.1);
    if (!(W.low)) for (let x = -68; x <= 68; x += 1.7) for (const s of [-1, 1]) if (ok(x, s * 5.9)) ball(0.07, lamp, x, Y(x, s * 5.9) + 4.6 - 0.35 * Math.sin(Math.PI * ((x + 68) % 17) / 17), s * 6.1, g);
    for (const s of [-1, 1]) board(s * 72.5, 0, s * Math.PI / 2, L('بوليفارد العبدلي', 'Abdali Boulevard'), 9, 5.6);
  });

  /* حدائق الحسين: مروج، ممر دائري وممرات شعاعية، نافورة كبيرة، مدرج صغير، عريشة وأشجار زيتون وصنوبر */
  make(PX, PZ, (k) => {
    const { g, Y, ok, floor, solid, fountain, pine, olive, post, bench, bed, board } = k;
    const R = (x, z) => Math.hypot(x, z), walk = (x, z) => { const r = R(x, z); return r < 12 || Math.abs(r - 31) < 2.4 || (r < 55 && (Math.abs(x) < 2.2 || Math.abs(z) < 2.2)); };
    floor(-56, 56, -56, 56, lawn, 0.1, (x, z) => R(x, z) < 56, low ? 4 : 2.5);
    k.ring(0, 12, path, 0.19); k.ring(28.6, 33.4, path, 0.19);
    for (const s of [-1, 1]) { floor(-2.2, 2.2, Math.min(s * 11.5, s * 55), Math.max(s * 11.5, s * 55), path, 0.2, null, 1.5); floor(Math.min(s * 11.5, s * 55), Math.max(s * 11.5, s * 55), -2.2, 2.2, path, 0.21, null, 1.5); }
    fountain(0, 0, 7, 3);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832 + 0.39; bed(Math.cos(a) * 16, Math.sin(a) * 16, 4, 2.4); bench(Math.cos(a) * 27, Math.sin(a) * 27, -a - Math.PI / 2); post(Math.cos(a) * 34.6, Math.sin(a) * 34.6); }
    for (const t of [14, 24, 40, 50]) for (const s of [-1, 1]) { post(s * t, 3); post(3, s * t); }
    const T = rng(311);
    for (let i = 0, n = 0; i < 400 && n < (low ? 40 : 75); i++) { const x = (T() - 0.5) * 108, z = (T() - 0.5) * 108, r = R(x, z); if (r > 54 || r < 20 || walk(x, z) || Math.abs(r - 31) < 5 || Math.abs(x) < 5 || Math.abs(z) < 5 || (x > 8 && x < 28 && z > 8 && z < 28)) continue; n++; (n % 3 ? pine : olive)(x, z, 0.85 + T() * 0.5); }
    /* مدرج صغير مفتوح على النافورة */
    if (ok(20, 20, 9)) { const y = Y(20, 20), st = std(0xd2bd92, { roughness: 1, side: THREE.DoubleSide }), a = new THREE.Group(); a.position.set(20, y, 20); let r = 4; for (let i = 0; i < 5; i++) { const p = [[r, i * 0.5], [r, i * 0.5 + 0.55], [r + 0.9, i * 0.5 + 0.55]].map((q) => new THREE.Vector2(...q)); a.add(new THREE.Mesh(new THREE.LatheGeometry(p, 24, -Math.PI * 0.25, Math.PI), st)); r += 0.9; } a.add(new THREE.Mesh(new THREE.LatheGeometry([[r, 2.5], [r + 0.6, 2.5], [r + 0.6, -1]].map((q) => new THREE.Vector2(...q)), 24, -Math.PI * 0.25, Math.PI), st)); g.add(a); for (let i = 0; i < 7; i++) { const q = -Math.PI * 0.25 + i * Math.PI / 6; solid(20 + Math.sin(q) * 7, 20 + Math.cos(q) * 7, 1.3, 1.3); } }
    /* عريشة خشبية */
    if (ok(-20, 19, 6)) { for (let i = -3; i <= 3; i++) { const x = -20 + i * 1.8; box(0.2, 0.18, 5.2, wood, x, Y(-20, 19) + 3, 19, g); if (i % 3 === 0) for (const s of [-1, 1]) { box(0.28, 3, 0.28, wood, x, Y(x, 19) + 1.5, 19 + s * 2.3, g); solid(x, 19 + s * 2.3, 0.2, 0.2); } } bench(-20, 19, 0); }
    for (const [x, z, yaw] of [[0, 55.5, 0], [55.5, 0, Math.PI / 2], [-55.5, 0, -Math.PI / 2]]) board(x, z, yaw, L('حدائق الحسين', 'King Hussein Park'), 8, 4);
  });
}
