import { buildPlazas } from './plazas.js';
import { drawEmblem } from './emblem.js';
import { ROUNDS, roadDist, addRound, underDeck } from './world.js';
/* معالم عمّان في مواقعها الحقيقية، بنماذج أصلية مبسّطة تشبه أشكالها المعروفة */
import { THREE, canvasTex, labelSprite, std, box, cyl, ball, L, lerp } from './core.js';
import { geo } from './data.js';
import { loft, oval, mergeStatic } from './loft.js';
import { MALLS } from './mallshapes.js';
import { jordanFlags } from './streets.js';
import { buildMore } from './landmarks2.js';
import { towerBuilders } from './towers.js';
import { mallFront, logoMat } from './fronts.js';
import { AB, abPoint } from './abdoun.js';

/* المعرّف، الاسم، خط العرض، خط الطول، نصف قطر التسوية، ارتفاع اللافتة */
const M = [
  ['rotana', 'برج روتانا', 'Rotana Tower', 31.96503, 35.90311, 12, 118], ['wamman', 'برج W عمّان', 'W Amman', 31.96403, 35.90297, 11, 96], ['abdmed', 'مستشفى العبدلي', 'Abdali Hospital', 31.96388, 35.91018, 13, 26], ['abdgate', 'بوابة العبدلي', 'Abdali Gateway', 31.96253, 35.90691, 11, 0], ['campbell', '', '', 31.96213, 35.90814, 8, 0], ['abdmall', 'العبدلي مول', 'Abdali Mall', 31.96387, 35.90822, 20, 20],
  ['kamosque', 'مسجد الملك عبدالله الأول', 'King Abdullah I Mosque', 31.96106, 35.91299, 20, 34], ['husseini', 'المسجد الحسيني الكبير', 'Grand Husseini Mosque', 31.94965, 35.93471, 12, 18], ['darwish', 'مسجد أبو درويش', 'Abu Darwish Mosque', 31.94149, 35.93757, 12, 20], ['khmosque', 'مسجد الملك الحسين', 'King Hussein Mosque', 31.98569, 35.8228, 26, 34],
  ['hercules', 'معبد هرقل', 'Temple of Hercules', 31.95374, 35.93489, 14, 22], ['umayyad', 'القصر الأموي', 'Umayyad Palace', 31.95589, 35.93368, 17, 20], ['theatre', 'المدرج الروماني', 'Roman Theatre', 31.95156, 35.93935, 24, 26], ['nymph', 'سبيل الحوريات', 'Nymphaeum', 31.950467, 35.936282, 19, 13],
  ['raghadan', 'قصر رغدان', 'Raghadan Palace', 31.95542, 35.9465, 16, 16], ['flag', 'سارية رغدان', 'Raghadan Flagpole', 31.95655, 35.9456, 5, 0], ['rayaflag', 'علم الأردن — حديقة الراية', 'Jordan Flag, Al Raya Park', 31.97107, 35.93573, 6, 30], ['gate1', 'بوابة الأردن', 'Jordan Gate', 31.96189, 35.86898, 9, 34], ['gate2', '', '', 31.96301, 35.8688, 9, 0], ['leroyal', 'فندق لو رويال', 'Le Royal Hotel', 31.95333, 35.90917, 15, 70],
  ['stadium', 'ستاد عمّان الدولي', 'Amman Stadium', 31.98515, 35.90267, 50, 26], ['martyr', 'صرح الشهيد', "Martyrs' Memorial", 31.98653, 35.90633, 14, 18], ['iskan', 'مجمع بنك الإسكان', 'Housing Bank Complex', 31.97121, 35.90709, 13, 30], ['jmuseum', 'متحف الأردن', 'The Jordan Museum', 31.94559, 35.92743, 15, 14],
  ['taj', 'تاج مول', 'Taj Mall', 31.94106, 35.88812, 24, 20], ['ritz', 'فندق الريتز كارلتون', 'The Ritz-Carlton', 31.96097, 35.88193, 14, 56], ['fairmont', 'فندق فيرمونت', 'Fairmont Amman', 31.95987, 35.88118, 14, 56], ['mecca', 'مكة مول', 'Mecca Mall', 31.97765, 35.84369, 26, 20], ['city', 'سيتي مول', 'City Mall', 31.9805, 35.83773, 22, 20], ['galleria', 'جاليريا مول', 'Galleria Mall', 31.95931, 35.86212, 13, 18],
  ['uj', 'برج ساعة الجامعة', 'University Clock Tower', 32.0121, 35.8727, 11, 30], ['ujmosque', 'مسجد الجامعة', 'University Mosque', 32.01798, 35.86664, 11, 18], ['kcancer', 'مركز الحسين للسرطان', 'King Hussein Cancer Center', 32.00447, 35.87655, 18, 32], ['fourseasons', 'فندق فورسيزنز', 'Four Seasons', 31.96177, 35.88111, 13, 56], ['emmar', 'أبراج إعمار', 'Emmar Towers', 31.96104, 35.87381, 24, 62], ['blvd', 'بوليفارد العبدلي', 'Abdali Boulevard', 31.96449, 35.9057, 24, 30], ['blvdw', '', '', 31.96449, 35.90485, 22, 0], ['blvde', '', '', 31.96449, 35.90655, 22, 0], ['autom', 'متحف السيارات الملكي', 'Royal Automobile Museum', 31.98307, 35.82633, 15, 13], ['children', 'متحف الأطفال', "Children's Museum", 31.98438, 35.82572, 13, 14]
];
const AT = M.map(([id, ar, en, la, lo, r, ly]) => { const [x, z] = geo(la, lo); return { id, ar, en, x, z, r, ly }; });
export const FLATS = AT.map((a) => ({ x: a.x, z: a.z, r: a.r }));
/* الدواوير بإحداثياتها ونصف قطر جزيرتها */
const CIRCLES = [['c1', 31.95071, 35.92299, 7], ['c2', 31.95155, 35.91568, 8], ['c4', 31.95599, 35.89623, 8], ['abdoun', 31.94886, 35.89253, 9], ['kilo', 31.97457, 35.86542, 6], ['waha', 31.99109, 35.86829, 9], ['qaysiya', 31.93992, 35.90756, 6], ['paris', 31.95574, 35.92795, 5], ['shmeisani', 31.96452, 35.90047, 7], ['khalda', 31.9947, 35.83035, 9], ['shaab', 31.97343, 35.8389, 9], ['ashrafieh', 31.93835, 35.9332, 5]];

export function buildLandmarks(scene, W, { terrainH, addSolid, quality, EDGES, collide }) {
  const seg = quality === 'low' ? 24 : 40;
  const stone = std(0xdac8a2, { roughness: 0.92 }), old = std(0xc6ab7c, { roughness: 1 }), pale = std(0xf0e7d3, { roughness: 0.85 }), white = std(0xf4f6f8, { roughness: 0.5 }), dark = std(0x1b232d, { roughness: 0.4 }), steel = std(0xd5dde4, { metalness: 0.8, roughness: 0.25 }), glass = std(0x86a9bd, { roughness: 0.06, metalness: 0.92, envMapIntensity: 1.4 }), glassD = std(0x43586a, { roughness: 0.08, metalness: 0.92, envMapIntensity: 1.3 }), green = std(0x4a7f3c, { roughness: 1 }), blue = std(0x1f78b4, { roughness: 0.28, metalness: 0.35 }), gold = std(0xd9a93a, { metalness: 0.9, roughness: 0.25 }), black = std(0x2b2b2e, { roughness: 0.8 }), water = std(0x4fb3d9, { roughness: 0.12, metalness: 0.4 });
  const dome = (r, mat, x, y, z, g, sy) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, 16, 0, 6.2832, 0, Math.PI / 2), mat); m.position.set(x, y, z); m.scale.y = sy || 1; g.add(m); return m; };
  const minaret = (g, x, z, h, r, m, cap, n) => { cyl(r * 0.85, r * 1.1, h, m, x, h / 2, z, g, n || 12); for (const k of [0.62, 0.84]) cyl(r * 1.6, r * 1.05, r * 0.9, m, x, h * k, z, g, n || 12); cyl(r * 0.6, r * 0.7, h * 0.12, m, x, h * 1.05, z, g, 10); cyl(0, r * 0.85, h * 0.12, cap, x, h * 1.16, z, g, 12); ball(r * 0.18, gold, x, h * 1.23, z, g); };
  const arch = (g, w, h, d, m, x, y, z, ry) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0); const q = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 }), m); q.position.set(x, y, z); q.rotation.y = ry || 0; g.add(q); return q; };
  const column = (g, x, z, h, r, m, y0 = 0) => { cyl(r, r * 1.12, h, m, x, y0 + h / 2, z, g, 12); box(r * 3, r, r * 3, m, x, y0 + r / 2, z, g); box(r * 2.9, r * 1.4, r * 2.9, m, x, y0 + h + r * 0.6, z, g); };
  /* برج زجاجي بمقطع أملس وخطوط طوابق */
  const tower = (g, h, fn, mat, x = 0, z = 0, step = 3.4, n = 1.8) => { const N = 20, rings = []; for (let i = 0; i <= N; i++) { const t = i / N, [a, b, cx = 0] = fn(t); rings.push(oval(a, b, t * h, 0, 32, n).map((p) => [p[0] + cx, p[1], p[2]])); } const m = new THREE.Mesh(loft(rings, true, true), mat); m.position.set(x, 0, z); g.add(m); for (let y = step; y < h - 1; y += step) { const [a, b, cx = 0] = fn(y / h); const f = new THREE.Mesh(loft([0, 0.28].map((k) => oval(a + 0.07, b + 0.07, y + k, 0, 32, n).map((p) => [p[0] + cx, p[1], p[2]])), true, false), steel); f.position.set(x, 0, z); g.add(f); } };
  const block = (g, w, h, d, x, z, mat, line, step = 3, y0 = 0) => { box(w, h, d, mat, x, y0 + h / 2, z, g); for (let y = step; y < h - 0.5; y += step) box(w + 0.16, 0.5, d + 0.16, line, x, y0 + y, z, g); box(w + 0.5, 0.7, d + 0.5, line, x, y0 + h, z, g); };
  const sign = (g, text, w, y, z, bg, ry) => { const t = canvasTex(1024, 160, (c) => { c.fillStyle = bg || '#0b1530'; c.fillRect(0, 0, 1024, 160); c.fillStyle = '#fff'; c.font = '800 92px Cairo, Tahoma'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 438, 86, 830); drawEmblem(c, 938, 80, 74, text); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.156), new THREE.MeshBasicMaterial({ map: t })); m.position.set(0, y, z); if (ry) { m.position.set(0, y, z); m.rotation.y = ry; } g.add(m); };
  /* مول عمّاني: كتلة حجرية بشبابيك مقوّسة، مدخل زجاجي دائري، اسم كبير من الجهات الأربع، وموقف سيارات حوله */
  const asphalt = std(0x34383f, { roughness: 0.95 }), paint = std(0xf3f4f6, { roughness: 0.8 }), tyre = std(0x14161a, { roughness: 0.9 }), winD = std(0x26333f, { roughness: 0.15, metalness: 0.6 });
  const carC = [0xf4f4f5, 0xc3c8ce, 0x1f2937, 0xb91c1c, 0x1d4ed8, 0xeab308, 0x6b7280].map((c) => std(c, { roughness: 0.35, metalness: 0.45 }));
  /* المولات على حدودها الحقيقية من الخريطة: واجهة مختلفة لكل مول ومدخل على جهة الشارع */
  const facade = (wall, stoneDark, glassCol, kind) => new THREE.MeshStandardMaterial({ roughness: kind === 'glass' ? 0.35 : 0.85, map: canvasTex(512, 256, (c) => {
    c.fillStyle = wall; c.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 18) for (let x = -((y / 18) % 2) * 22; x < 512; x += 44) { c.fillStyle = (x * 7 + y) % 3 ? 'rgba(255,248,230,.18)' : 'rgba(130,105,70,.14)'; c.fillRect(x + 1, y + 1, 42, 16); }
    if (kind === 'arch') for (let x = 36; x < 512; x += 128) { c.fillStyle = stoneDark; c.beginPath(); c.arc(x + 28, 92, 38, Math.PI, 0); c.rect(x - 10, 92, 76, 126); c.fill(); c.fillStyle = glassCol; c.beginPath(); c.arc(x + 28, 92, 28, Math.PI, 0); c.rect(x, 92, 56, 120); c.fill(); c.fillStyle = wall; c.fillRect(x + 26, 66, 4, 146); c.fillRect(x, 148, 56, 4); }
    if (kind === 'glass') { c.fillStyle = glassCol; c.fillRect(0, 34, 340, 180); c.fillStyle = 'rgba(255,255,255,.25)'; for (let x = 0; x < 340; x += 42) c.fillRect(x, 34, 4, 180); c.fillRect(0, 120, 340, 5); c.fillStyle = stoneDark; c.fillRect(340, 0, 12, 256); c.fillStyle = glassCol; c.fillRect(398, 60, 68, 140); }
    if (kind === 'ribbon') { c.fillStyle = 'rgba(245,247,250,.92)'; c.fillRect(0, 0, 512, 244); c.fillStyle = 'rgba(120,130,145,.35)'; for (let y = 0; y < 244; y += 30) c.fillRect(0, y, 512, 2); for (let x = 0; x < 512; x += 64) c.fillRect(x, 0, 2, 244); for (const y of [56, 150]) { c.fillStyle = glassCol; c.fillRect(30, y, 300, 30); c.fillStyle = 'rgba(255,255,255,.7)'; for (let x = 30; x < 330; x += 20) c.fillRect(x, y, 3, 30); } }
    if (kind === 'holes') { for (let y = 28; y < 200; y += 20) for (let x = 20; x < 300; x += 20) { c.fillStyle = (x + y) % 60 ? stoneDark : glassCol; c.fillRect(x, y, 8, 9); } c.fillStyle = glassCol; c.fillRect(340, 20, 130, 224); c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 340; x < 470; x += 26) c.fillRect(x, 20, 3, 224); }
    if (kind === 'fins') for (let x = 0; x < 512; x += 64) { c.fillStyle = glassCol; c.fillRect(x + 16, 24, 36, 208); c.fillStyle = stoneDark; c.fillRect(x + 8, 16, 9, 224); }
    if (kind === 'bands') for (let y = 40; y < 230; y += 104) { c.fillStyle = stoneDark; c.fillRect(0, y - 8, 512, 8); c.fillStyle = glassCol; c.fillRect(0, y, 512, 54); c.fillStyle = 'rgba(255,255,255,.3)'; for (let x = 0; x < 512; x += 32) c.fillRect(x, y, 3, 54); }
    c.fillStyle = stoneDark; c.fillRect(0, 244, 512, 12);
  }, true) });
  const shopfront = new THREE.MeshStandardMaterial({ roughness: 0.4, map: canvasTex(512, 128, (c) => { c.fillStyle = '#b8a47c'; c.fillRect(0, 0, 512, 128); for (let x = 0; x < 512; x += 128) { c.fillStyle = '#233747'; c.fillRect(x + 10, 26, 108, 96); c.fillStyle = 'rgba(255,214,140,.75)'; c.fillRect(x + 16, 54, 44, 62); c.fillRect(x + 68, 54, 44, 62); c.fillStyle = '#e8dcc0'; c.fillRect(x + 10, 26, 108, 16); c.fillStyle = '#233747'; c.fillRect(x + 62, 42, 4, 80); } }, true) });
  const STYLE = { mecca: ['#e8eaee', '#c3b08a', '#2f4d6c', 'ribbon'], city: ['#ecdfbf', '#a8916a', '#2f7f86', 'holes'], taj: ['#e9ebe4', '#b8a482', '#2a455c', 'bands'], abdmall: ['#e7e1d3', '#b3a892', '#46728c', 'fins'], galleria: ['#d9ccb0', '#8f7d5e', '#3d6d8f', 'bands'] };
  const quad = (p, q, y0, y1, u, v, mat, g) => { const geo_ = new THREE.BufferGeometry(); geo_.setAttribute('position', new THREE.Float32BufferAttribute([p[0], y0, p[1], q[0], y0, q[1], q[0], y1, q[1], p[0], y1, p[1]], 3)); geo_.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, u, 0, u, v, 0, v], 2)); geo_.setIndex([0, 2, 1, 0, 3, 2]); geo_.computeVertexNormals(); g.add(new THREE.Mesh(geo_, mat)); };
  /* شعار مكة مول على لوحة بيضاء فوق باقي المداخل */
  const logoBoard = (g, x, y, z, ry) => { const b = new THREE.Group(); b.position.set(x, y, z); b.rotation.y = ry; g.add(b); box(9.4, 11.6, 0.3, pale, 0, 0, 0, b); const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 10.5), logoMat('mecca')); m.position.z = 0.22; b.add(m); };
  const mall = (g, a, id, col) => {
    const M = MALLS[id], h = M.h, c = std(col, { roughness: 0.4 }), hex = '#' + new THREE.Color(col).getHexString(), name = L(a.ar, a.en), base = terrainH(a.x, a.z), mat = facade(...STYLE[id]);
    const P = M.p.map(([x, z]) => [x - a.x, z - a.z]), n = P.length, ys = M.p.map(([x, z]) => terrainH(x, z) - base), yb = Math.min(...ys) - 0.6, g0 = Math.max(...ys), ymid = g0 + 5, top = g0 + h;
    const edges = [];
    for (let i = 0; i < n; i++) {
      const p = P[i], q = P[(i + 1) % n], dx = q[0] - p[0], dz = q[1] - p[1], len = Math.hypot(dx, dz); if (len < 0.5) continue;
      /* النقاط مرتبة بحيث الخارج على يمين الضلع */
      const ux = dx / len, uz = dz / len, nx = uz, nz = -ux, mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2;
      quad(p, q, yb, ymid, Math.max(1, Math.round(len / 12)), 1, shopfront, g); quad(p, q, ymid, top, Math.max(1, Math.round(len / 14)), Math.max(1, Math.round((top - ymid) / 9)), mat, g);
      const trim = (y, th, out, m) => { const b = box(len + 0.3, th, 0.5, m, mx + nx * out, y, mz + nz * out, g); b.rotation.y = Math.atan2(-uz, ux); };
      trim(top + 0.45, 0.9, 0, pale); trim(ymid, 0.55, 0.15, c);
      addSolid(a.x + mx - nx * 0.6, a.z + mz - nz * 0.6, len / 2, 0.8, Math.atan2(-uz, ux));
      edges.push({ len, mx, mz, nx, nz, ux, uz, road: roadDist(a.x + mx + nx * 14, a.z + mz + nz * 14) });
    }
    const shape = new THREE.Shape(P.map(([x, z]) => new THREE.Vector2(x, -z))), roof = new THREE.Mesh(new THREE.ShapeGeometry(shape), old); roof.rotation.x = -Math.PI / 2; roof.position.y = top; g.add(roof);
    /* المدخل الرئيسي: أطول ضلع قريب من الشارع */
    const long = edges.filter((e) => e.len > 16).sort((p, q) => (q.len - q.road * 2.5) - (p.len - p.road * 2.5));
    long.slice(0, 4).forEach((e, k) => {
      const ry = Math.atan2(e.nx, e.nz), at = (along, out) => [e.mx + e.ux * along + e.nx * out, e.mz + e.uz * along + e.nz * out], sw = Math.min(30, e.len * 0.6);
      if (k === 0 && /^(mecca|city|taj)$/.test(id)) {
        /* الواجهة الرئيسية بشكلها الحقيقي؛ out: المسافة المتاحة قبل الشارع */
        mallFront(id, g, { x: e.mx, z: e.mz, ry, g0, yb, h, w: e.len, out: Math.max(3, Math.min(9, roadDist(a.x + e.mx + e.nx * 8, a.z + e.mz + e.nz * 8) + 4)) }, seg);
      } else if (k < 2) {
        const [ex, ez] = at(0, 0.9), atr = box(Math.min(16, e.len * 0.45), h * 0.92 + g0 - yb, 1.8, glass, ex, (yb + g0 + h * 0.92) / 2, ez, g); atr.rotation.y = ry;
        const [cx, cz] = at(0, 3.6), can = box(Math.min(20, e.len * 0.55), 0.55, 5.4, c, cx, g0 + 4.8, cz, g); can.rotation.y = ry;
        for (const s of [-1, 1]) { const [px, pz] = at(s * Math.min(9, e.len * 0.24), 5.8); cyl(0.24, 0.24, g0 + 4.8 - yb, steel, px, (yb + g0 + 4.8) / 2, pz, g, 10); }
        const [sx, sz] = at(0, 2.15); if (id === 'mecca') logoBoard(g, sx, g0 + h * 0.66, sz, ry); else sign(g, name, sw, g0 + h * 0.76, sz, hex, ry); g.children[g.children.length - 1].position.x = sx;
      } else if (id === 'mecca') { const [sx, sz] = at(0, 0.5); logoBoard(g, sx, g0 + h * 0.66, sz, ry); } else { const [sx, sz] = at(0, 0.5); sign(g, name, sw, g0 + h * 0.76, sz, hex, ry); g.children[g.children.length - 1].position.x = sx; }
    });
    /* معدات السطح */
    let seed = n; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const xs = P.map((p) => p[0]), zs = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const inside = (x, z) => { let r = false; for (let i = 0, j = n - 1; i < n; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };
    for (let k = 0, made = 0; k < 200 && made < (quality === 'low' ? 6 : 16); k++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); if (!inside(x, z) || !inside(x + 4, z + 4) || !inside(x - 4, z - 4)) continue; made++; box(2 + rnd() * 3, 1 + rnd() * 1.4, 2 + rnd() * 3, made % 3 ? steel : white, x, top + 1, z, g); }
    /* الموقف حول المبنى: لا يغطي شارعاً ولا بناية */
    const near = (x, z) => inside(x, z) ? 0 : Math.min(...edges.map((e) => { const dx = x - e.mx, dz = z - e.mz, t = Math.max(-e.len / 2, Math.min(e.len / 2, dx * e.ux + dz * e.uz)); return Math.hypot(dx - e.ux * t, dz - e.uz * t); }));
    let cars = 0; const max = quality === 'low' ? 36 : 130;
    for (let z = z0 - 20; z <= z1 + 20 && cars < max; z += 8) for (let x = x0 - 20; x <= x1 + 20 && cars < max; x += 3.1) {
      const d = near(x, z), wx = a.x + x, wz = a.z + z; if (d < 9 || d > 18 || roadDist(wx, wz) < 4.2 || collide({ x: wx, z: wz }, 2.6)) continue;
      const y = terrainH(wx, wz) - base; box(3.1, 0.5, 5.6, asphalt, x, y - 0.17, z, g); box(0.09, 0.04, 4.6, paint, x + 1.45, y + 0.1, z, g); if (rnd() < 0.3) continue; cars++; const m = carC[(cars * 5) % carC.length]; box(1.8, 0.6, 4, m, x, y + 0.68, z, g); box(1.65, 0.55, 2.1, winD, x, y + 1.22, z, g); box(1.68, 0.1, 1.8, m, x, y + 1.54, z, g); for (const s of [-1.35, 1.35]) box(1.92, 0.62, 0.66, tyre, x, y + 0.4, z + s, g);
    }
  };

  const B = {
    rotana(g, a) { tower(g, 113, (t) => { const k = 1 + 0.08 * Math.sin(t * 3.14) - 0.3 * t ** 4; return [8.6 * k, 5.4 * k]; }, glass, 0, 0, 3.4); tower(g, 121, (t) => [3 * (1 - 0.3 * t), 5.9 * (1 - 0.45 * t ** 3)], glassD, -3.6, 0, 5); cyl(0.12, 0.3, 14, steel, -3.6, 127, 0, g, 8); block(g, 21, 7, 15, 2, 1, glass, steel, 2.3); addSolid(a.x + 2, a.z + 1, 10.5, 7.5, 0); },
    wamman(g, a) { const h = 90; for (let i = 0; i < 9; i++) { const y = i * h / 9; const m = box(12.6 - (i % 2) * 1.3, h / 9, 9.4 + (i % 2) * 1.1, i % 2 ? glassD : glass, (i % 3 - 1) * 0.5, y + h / 18, 0, g); void m; box(13, 0.4, 10.6, dark, 0, y + h / 9, 0, g); } addSolid(a.x, a.z, 6.6, 5.3, 0); },
    abdmed(g, a) { tower(g, 75, (t) => [7.5 - t * 0.8, 6 - t * 0.6], glass, -4, 0, 3, 2.6); block(g, 17, 44, 9, 5, 2, white, glassD, 3); box(26, 7, 17, pale, 1, 3.5, 1, g); box(3.4, 3.4, 0.3, std(0x2563eb, { emissive: 0x1d4ed8, emissiveIntensity: 0.4 }), 5, 39, 6.8, g); addSolid(a.x + 1, a.z + 1, 13, 8.5, 0); },
    abdgate(g, a) { for (const s of [-1, 1]) block(g, 7.5, 48, 11, s * 6.4, 0, glass, steel, 3); box(5.4, 12, 9, glassD, 0, 40, 0, g); addSolid(a.x - 6.4, a.z, 3.8, 5.5, 0); addSolid(a.x + 6.4, a.z, 3.8, 5.5, 0); },
    campbell(g, a) { block(g, 12, 43, 10, 0, 0, pale, glassD, 2.7); addSolid(a.x, a.z, 6, 5, 0); },
    abdmall(g, a) { mall(g, a, 'abdmall', 0x7c3aed); },
    kamosque(g, a) { cyl(17, 17.6, 5.5, pale, 0, 2.75, 0, g, 8); cyl(14.4, 14.8, 3.4, pale, 0, 7, 0, g, 8); for (let i = 0; i < 8; i++) { const t = i / 8 * 6.2832 + Math.PI / 8; arch(g, 5, 4.6, 0.4, blue, Math.sin(t) * 16.1, 0.3, Math.cos(t) * 16.1, t); }
      dome(13.6, new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.3, map: canvasTex(512, 256, (c) => { c.fillStyle = '#1b6fae'; c.fillRect(0, 0, 512, 256); for (let i = 0; i < 32; i++) for (let j = 0; j < 9; j++) { c.fillStyle = (i + j) % 2 ? '#7cc4e8' : '#0f4f87'; const s = 7 - j * 0.3; c.save(); c.translate(i * 16 + 8, 246 - j * 25); c.rotate(0.785); c.fillRect(-s / 2, -s / 2, s, s); c.restore(); } c.fillStyle = '#e8d08a'; c.fillRect(0, 236, 512, 4); }) }), 0, 8.4, 0, g, 0.92); cyl(0.1, 0.2, 3, gold, 0, 22.3, 0, g, 8); ball(0.5, gold, 0, 23.6, 0, g);
      minaret(g, -19, 7, 28, 1.25, pale, blue, 8); minaret(g, 19, 7, 28, 1.25, pale, blue, 8); box(40, 0.5, 34, stone, 0, 0.2, 0, g); addSolid(a.x, a.z, 15, 15, 0); addSolid(a.x - 19, a.z + 7, 1.4, 1.4, 0); addSolid(a.x + 19, a.z + 7, 1.4, 1.4, 0); },
    husseini(g, a) { const pk = std(0xe9c9b4, { roughness: 0.9 }); box(21, 7, 14, pale, 0, 3.5, 0, g); for (let y = 1; y < 7; y += 2) box(21.1, 0.8, 14.1, pk, 0, y, 0, g); for (let i = -3; i <= 3; i++) { arch(g, 2, 4.4, 0.35, dark, i * 2.8, 0, 7, 0); box(0.7, 1.1, 0.7, pale, i * 2.8, 7.5, 6.6, g); } dome(2.7, pk, 0, 7, 0, g); minaret(g, -9.4, 5.8, 23, 1, pale, pk); minaret(g, 9.4, 5.8, 16.5, 1.15, pale, pk); addSolid(a.x, a.z, 10.5, 7, 0); },
    darwish(g, a) { const ck = new THREE.MeshStandardMaterial({ roughness: 0.85, map: canvasTex(256, 128, (c) => { for (let y = 0; y < 8; y++) { c.fillStyle = y % 2 ? '#26262a' : '#f2efe6'; c.fillRect(0, y * 16, 256, 16); } for (let i = 0; i < 6; i++) { c.fillStyle = '#26262a'; c.beginPath(); c.arc(22 + i * 42, 62, 12, Math.PI, 0); c.rect(10 + i * 42, 62, 24, 40); c.fill(); } }) }); box(18, 8, 15, ck, 0, 4, 0, g); for (let i = -4; i <= 4; i++) box(1, 1.2, 0.5, black, i * 2, 8.6, 7.4, g); dome(3.6, white, 0, 8, 0, g); for (const s of [-1, 1]) for (const t of [-1, 1]) dome(1.4, white, s * 6.4, 8, t * 5, g); for (let i = 0; i < 9; i++) cyl(1.3 - i * 0.04, 1.3 - i * 0.04, 2, i % 2 ? black : white, 7.4, 9 + i * 2, 5.9, g, 8); cyl(0, 1.2, 3, white, 7.4, 28, 5.9, g, 12); addSolid(a.x, a.z, 9, 7.5, 0); },
    khmosque(g, a) { box(44, 1, 44, pale, 0, 0.3, 0, g); box(32, 11, 32, stone, 0, 5.8, 0, g); for (let i = -4; i <= 4; i++) for (const f of [0, 1, 2, 3]) { const r = f * Math.PI / 2; arch(g, 1.7, 6.6, 0.3, pale, Math.sin(r) * 16 + Math.cos(r) * i * 3.2, 1, Math.cos(r) * 16 - Math.sin(r) * i * 3.2, r); } dome(7.4, stone, 0, 11.2, 0, g); for (const s of [-1, 1]) for (const t of [-1, 1]) { const h = 34; box(3.4, h, 3.4, stone, s * 18, h / 2, t * 18, g); box(4.2, 1, 4.2, pale, s * 18, h * 0.72, t * 18, g); box(4.2, 1, 4.2, pale, s * 18, h, t * 18, g); box(2.4, 4, 2.4, stone, s * 18, h + 2, t * 18, g); dome(1.3, stone, s * 18, h + 4, t * 18, g); addSolid(a.x + s * 18, a.z + t * 18, 1.8, 1.8, 0); } addSolid(a.x, a.z, 16, 16, 0); },
    hercules(g, a) { box(26, 1.6, 15, old, 0, 0.6, 0, g); box(23, 0.8, 13, old, 0, 1.7, 0, g); for (const [x, h] of [[-9, 11.4], [-5.4, 11.4], [-1.6, 6.5], [2.2, 3.4], [6, 7.6], [9.6, 2.4]]) column(g, x, 5, h, 0.72, stone, 2); box(5.8, 1.7, 1.9, stone, -7.2, 15.4, 5, g); for (const [x, h] of [[-9, 4], [0, 2.6], [8, 5]]) column(g, x, -5, h, 0.72, old, 2); for (let i = 0; i < 12; i++) { const m = cyl(0.8, 0.8, 1.4, old, -14 + i * 2.5, 0.8, 9.5 + (i * 7 % 5) * 0.6, g, 10); m.rotation.set(Math.PI / 2, 0, i); }
      /* يد هرقل */ const hx = 13, hz = 9; box(3, 1, 2.2, stone, hx, 0.5, hz, g); for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 1.7, 4, 8), white); f.position.set(hx - 0.7 + i * 0.7, 1.6, hz); f.rotation.z = Math.PI / 2 - 0.5; f.rotation.y = 0.5; g.add(f); } addSolid(a.x, a.z, 12.5, 7.4, 0); },
    umayyad(g, a) { box(18, 8, 18, stone, 0, 4, 0, g); for (const f of [0, 1, 2, 3]) { const r = f * Math.PI / 2; arch(g, 5, 6, 0.4, dark, Math.sin(r) * 9, 0, Math.cos(r) * 9, r); for (const s of [-1, 1]) for (let y = 1.6; y < 7; y += 2.4) arch(g, 1.2, 1.7, 0.25, old, Math.sin(r) * 9 + Math.cos(r) * s * 5.6, y, Math.cos(r) * 9 - Math.sin(r) * s * 5.6, r); } cyl(6.6, 7, 2, stone, 0, 9, 0, g, 16); dome(6.6, std(0x9a958c, { roughness: 0.55, metalness: 0.2 }), 0, 10, 0, g, 0.72); for (let i = 0; i < 9; i++) column(g, -14 + i * 3.5, 15, 1.5 + (i * 5 % 4) * 1.2, 0.4, old); for (const s of [-1, 1]) box(1.4, 2.6, 26, old, s * 16, 1.2, 0, g); addSolid(a.x, a.z, 9, 9, 0); },
    theatre(g, a) { /* يفتح إلى الشمال كالأصل، بثلاث طبقات */ const st = std(0xd2bd92, { roughness: 1, side: THREE.DoubleSide }); let r = 7, y = 0.4; const rows = []; for (let k = 0; k < 3; k++) { for (let i = 0; i < 9; i++) { const p = [[r, y], [r, y + 0.62], [r + 0.72, y + 0.62]].map((q) => new THREE.Vector2(...q)); const m = new THREE.Mesh(new THREE.LatheGeometry(p, seg, -Math.PI / 2, Math.PI), st); g.add(m); rows.push([r, y]); r += 0.72; y += 0.62; } if (k < 2) { const p = [[r, y], [r, y + 1.4], [r + 1.1, y + 1.4]].map((q) => new THREE.Vector2(...q)); g.add(new THREE.Mesh(new THREE.LatheGeometry(p, seg, -Math.PI / 2, Math.PI), st)); r += 1.1; y += 1.4; } }
      { const p = [[r, y], [r, y + 2.4], [r + 1.4, y + 2.4], [r + 1.4, -4]].map((q) => new THREE.Vector2(...q)); g.add(new THREE.Mesh(new THREE.LatheGeometry(p, seg, -Math.PI / 2, Math.PI), st)); box(4, 3.4, 2.4, stone, 0, y + 1.6, r, g); }
      /* أدراج شعاعية تقسم المقاعد ومداخل مقوّسة ومحراب أعلى المدرج كالأصل */
      for (const q of [-1.22, -0.61, 0, 0.61, 1.22]) for (const [rr, yy] of rows) for (const h of [0, 1]) { const rad = rr + 0.18 + h * 0.36; box(1.15, 0.33, 0.36, pale, Math.sin(q) * rad, yy + 0.24 + h * 0.31, Math.cos(q) * rad, g).rotation.y = q; }
      { const r1 = rows[9][0] - 1.13, y1 = rows[9][1]; for (const q of [-0.92, -0.31, 0.31, 0.92]) arch(g, 1.1, 1.25, 0.2, dark, Math.sin(q) * r1, y1 - 1.38, Math.cos(q) * r1, q + Math.PI); box(3.2, 2.6, 1.6, stone, 0, y + 3.6, r - 0.2, g); arch(g, 1.4, 1.9, 0.2, dark, 0, y + 2.6, r - 1.1, Math.PI); }
      const orch = new THREE.Mesh(new THREE.CircleGeometry(7, 32), pale); orch.rotation.x = -Math.PI / 2; orch.position.y = 0.45; g.add(orch); box(30, 1.2, 4, stone, 0, 0.6, -4.4, g); box(34, 6, 1.4, stone, 0, 3, -7.4, g); for (let i = -5; i <= 5; i++) { if (i % 2) arch(g, 1.8, 3.6, 0.3, dark, i * 3, 0, -8.4); }
      for (let i = 0; i < 8; i++) column(g, -14 + i * 4, -13, 7, 0.45, stone); box(29, 0.9, 1.3, stone, 0, 7.9, -13, g); box(44, 0.3, 22, pale, 0, 0.1, -20, g);
      addSolid(a.x, a.z + 22, 27, 9, 0); for (const s of [-1, 1]) addSolid(a.x + s * 21, a.z + 6, 7, 8, 0); addSolid(a.x, a.z - 7.4, 17, 1, 0); },
    nymph(g, a) { box(24, 9, 2.2, old, 0, 4.5, 3, g); for (const s of [-1, 1]) { const m = box(9, 8, 2.2, old, s * 14, 4, 0, g); m.rotation.y = -s * 0.7; } for (let i = -3; i <= 3; i++) { arch(g, 1.7, 3, 0.2, dark, i * 3.1, 1, 1.75); arch(g, 1.2, 1.9, 0.2, dark, i * 3.1, 5.4, 1.75); } for (let i = 0; i < 5; i++) column(g, -8 + i * 4, -1.5, 3 + (i * 3 % 4), 0.4, stone); g.rotation.y = 4.19; /* على جنب الشارع وواجهته نحوه */ addSolid(a.x + Math.sin(4.19) * 3, a.z + Math.cos(4.19) * 3, 12, 1.2, 4.19); },
    raghadan(g, a) { box(28, 8, 14, pale, 0, 4, 0, g); box(10, 11, 16, pale, 0, 5.5, 0, g); for (let i = -4; i <= 4; i++) arch(g, 1.6, 3.6, 0.3, glassD, i * 3, 0.8, i > -2 && i < 2 ? 8 : 7); for (let i = -9; i <= 9; i++) box(0.8, 1, 0.8, pale, i * 1.5, 8.4, 6.6, g); for (const s of [-1, 1]) { cyl(2, 2.2, 11, pale, s * 14, 5.5, 6, g, 12); dome(2, blue, s * 14, 11, 6, g); } box(36, 0.3, 26, green, 0, 0.1, 6, g); addSolid(a.x, a.z, 14, 8, 0); },
    flag(g, a) { cyl(0.28, 0.95, 76, white, 0, 38, 0, g, 12); ball(0.6, gold, 0, 76.4, 0, g); cyl(4, 4.4, 1, stone, 0, 0.4, 0, g, 20); addSolid(a.x, a.z, 1.4, 1.4, 0);
      const t = canvasTex(512, 256, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 512, 86); c.fillStyle = '#fff'; c.fillRect(0, 85, 512, 86); c.fillStyle = '#0b7a3b'; c.fillRect(0, 170, 512, 86); c.fillStyle = '#c8102e'; c.beginPath(); c.moveTo(0, 0); c.lineTo(256, 128); c.lineTo(0, 256); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 14; i++) { const r = i % 2 ? 9 : 21, q = i / 14 * 6.2832 - Math.PI / 2; c.lineTo(86 + Math.cos(q) * r, 128 + Math.sin(q) * r); } c.fill(); });
      const fg = new THREE.PlaneGeometry(26, 13, 18, 5); fg.translate(13, 0, 0); W.flag = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 })); W.flag.position.set(0.3, 69, 0); W.flag.userData.keep = 1; g.add(W.flag); (W.flags || (W.flags = [])).push(W.flag); },
    gate1(g, a) { tower(g, 99, (t) => [6.6 - 0.9 * t ** 3, 6.2 - 0.6 * t ** 3], glass, 0, 0, 3.2, 3.4); box(5, 5, 9, steel, 0, 100, 0, g); block(g, 19, 7, 17, 0, 3, pale, glassD, 2.4); addSolid(a.x, a.z + 1, 9.5, 9, 0); },
    gate2(g, a) { tower(g, 87, (t) => [6.6 - 0.9 * t ** 3, 6.2 - 0.6 * t ** 3], glass, 0, 0, 3.2, 3.4); box(5, 5, 9, steel, 0, 88, 0, g); addSolid(a.x, a.z, 6.8, 6.4, 0); },
    leroyal(g, a) { /* برج أسطواني متدرّج يلتف كالملوية */ let y = 0; for (let i = 0; i < 9; i++) { const r = 11.5 - i * 0.95, h = i ? 6.6 : 9; cyl(r, r, h, stone, 0, y + h / 2, 0, g, 36); for (let k = 1.6; k < h; k += 2.6) cyl(r + 0.05, r + 0.05, 1, glassD, 0, y + k, 0, g, 36); cyl(r + 0.45, r + 0.45, 0.5, pale, 0, y + h, 0, g, 36); y += h; } dome(3.2, pale, 0, y, 0, g); addSolid(a.x, a.z, 10, 10, 0); },
    stadium(g, a) { const st = std(0xe3ddcf, { side: THREE.DoubleSide, roughness: 0.9 }), seat = std(0x2d6a9f, { side: THREE.DoubleSide, roughness: 0.8 }); const ring = (pts, m) => { const q = new THREE.Mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 56), m); q.scale.z = 1.3; g.add(q); }; ring([[24, 0.6], [26, 1.2], [36, 9]], seat); ring([[36, 9], [37.4, 9.6], [38, -4]], st); const p = new THREE.Mesh(new THREE.PlaneGeometry(26, 42), new THREE.MeshStandardMaterial({ roughness: 1, map: canvasTex(256, 416, (c) => { for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 ? '#3f8f3a' : '#4a9c43'; c.fillRect(0, i * 32, 256, 32); } c.strokeStyle = '#fff'; c.lineWidth = 4; c.strokeRect(10, 10, 236, 396); c.beginPath(); c.moveTo(10, 208); c.lineTo(246, 208); c.stroke(); c.beginPath(); c.arc(128, 208, 34, 0, 7); c.stroke(); c.strokeRect(70, 10, 116, 56); c.strokeRect(70, 350, 116, 56); }) })); p.rotation.x = -Math.PI / 2; p.position.y = 0.5; g.add(p); const tr = new THREE.Mesh(new THREE.CircleGeometry(24.5, 48), std(0xb4532f, { roughness: 1 })); tr.rotation.x = -Math.PI / 2; tr.scale.y = 1.3; tr.position.y = 0.42; g.add(tr); for (const s of [-1, 1]) { box(6, 0.5, 46, white, s * 33, 15, 0, g).rotation.z = s * 0.12; for (let i = -2; i <= 2; i++) box(0.5, 9, 0.5, steel, s * 36.4, 10.5, i * 10, g); for (const t of [-1, 1]) { cyl(0.4, 0.7, 32, steel, s * 34, 16, t * 40, g, 8); box(6, 3, 0.8, std(0xffffff, { emissive: 0xfff2cc, emissiveIntensity: 0.5 }), s * 34, 32.6, t * 40, g); } } addSolid(a.x - 33, a.z, 6, 38, 0); addSolid(a.x + 33, a.z, 6, 38, 0); addSolid(a.x, a.z - 42, 26, 6, 0); addSolid(a.x, a.z + 42, 26, 6, 0); },
    martyr(g, a) { box(26, 1.2, 26, stone, 0, 0.5, 0, g); box(19, 10.5, 19, white, 0, 6, 0, g); box(19.3, 1.7, 19.3, black, 0, 9, 0, g); box(19.4, 0.25, 19.4, gold, 0, 8.1, 0, g); box(19.4, 0.25, 19.4, gold, 0, 9.9, 0, g); box(3.4, 5, 0.4, dark, 0, 3.4, 9.6, g); for (const s of [-1, 1]) { cyl(0.08, 0.1, 12, steel, s * 11, 6.5, 11, g, 6); } addSolid(a.x, a.z, 9.5, 9.5, 0); },
    iskan(g, a) { /* مصاطب مزروعة متدرجة */ for (let i = 0; i < 13; i++) { const w = 22 - i * 0.95, d = 20 - i * 1.05; box(w, 2.9, d, stone, 0, 1.6 + i * 4, 0, g); box(w - 1.4, 1.3, d - 1.4, glassD, 0, 3.6 + i * 4, 0, g); box(w + 0.3, 0.6, d + 0.3, green, 0, 3.1 + i * 4, 0, g); } box(7, 9, 7, stone, 0, 55, 0, g); addSolid(a.x, a.z, 11, 10, 0); },
    jmuseum(g, a) { box(24, 9, 12, stone, 0, 4.5, 0, g); box(11, 12, 14, pale, -5, 6, 2, g); box(9, 6.4, 0.4, glassD, 6, 4, 6.1, g); for (let i = 0; i < 6; i++) box(0.5, 6.6, 1.2, stone, 2 + i * 1.7, 4, 6.4, g); box(28, 0.3, 12, pale, 0, 0.1, 13, g); sign(g, L('متحف الأردن', 'THE JORDAN MUSEUM'), 9, 9.4, 9.1, '#7a5c34'); addSolid(a.x, a.z + 1, 12, 7.5, 0); },
    taj(g, a) { mall(g, a, 'taj', 0x9a6b1f); }, mecca(g, a) { mall(g, a, 'mecca', 0x0f766e); }, city(g, a) { mall(g, a, 'city', 0xb91c1c); }, galleria(g, a) { mall(g, a, 'galleria', 0x1d4ed8); },
    uj(g, a) { box(4.4, 27, 4.4, pale, 0, 13.5, 0, g); for (const s of [-1, 1]) for (const t of [-1, 1]) box(1, 29, 1, stone, s * 2.2, 14.5, t * 2.2, g); const cf = canvasTex(256, 256, (c) => { c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 8; c.stroke(); for (let i = 0; i < 12; i++) { const q = i / 12 * 6.2832; c.lineWidth = 8; c.beginPath(); c.moveTo(128 + Math.cos(q) * 100, 128 + Math.sin(q) * 100); c.lineTo(128 + Math.cos(q) * 116, 128 + Math.sin(q) * 116); c.stroke(); } c.lineWidth = 10; c.beginPath(); c.moveTo(128, 128); c.lineTo(128, 48); c.moveTo(128, 128); c.lineTo(184, 152); c.stroke(); }); for (let f = 0; f < 4; f++) { const r = f * Math.PI / 2, m = new THREE.Mesh(new THREE.CircleGeometry(1.8, 28), new THREE.MeshBasicMaterial({ map: cf })); m.position.set(Math.sin(r) * 2.3, 23, Math.cos(r) * 2.3); m.rotation.y = r; g.add(m); } cyl(0, 3.6, 3, green, 0, 30.4, 0, g, 4); cyl(8.6, 9, 0.7, stone, 0, 0.3, 0, g, 28); cyl(8, 8, 0.8, green, 0, 0.35, 0, g, 28); addSolid(a.x, a.z, 2.8, 2.8, 0); },
    ujmosque(g, a) { box(16, 7, 14, pale, 0, 3.5, 0, g); dome(5, white, 0, 7, 0, g); for (let i = -2; i <= 2; i++) arch(g, 1.8, 4.6, 0.3, blue, i * 3, 0, 7); minaret(g, 9.6, 5, 23, 0.95, white, blue); addSolid(a.x, a.z, 8, 7, 0); },
    kcancer(g, a) { block(g, 14, 40, 12, -9, 0, white, glassD, 2.8); tower(g, 46, () => [7, 6.4], glass, 9, 0, 2.8, 2.8); box(8, 3, 6, glass, 0, 24, 0, g); box(34, 6, 16, pale, 0, 3, 1, g); addSolid(a.x, a.z + 1, 17, 8, 0); },
    fourseasons(g, a) { block(g, 15, 43, 11, 0, 0, stone, glassD, 2.8); box(9, 5, 7, stone, 0, 45, 0, g); addSolid(a.x, a.z, 7.5, 5.5, 0); },
    autom(g, a) {
      const sand = std(0xd8c39a, { roughness: 0.8 }), band = std(0xefe4c8, { roughness: 0.7 }), pave = std(0xb9b4a8, { roughness: 0.9 }), chrome = std(0xd9dee4, { metalness: 0.9, roughness: 0.2 }), tyre = std(0x17181b, { roughness: 0.85 }), pane = std(0x9fd0e8, { roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.22, depthWrite: false });
      const solid = (x, z, hw, hd) => addSolid(a.x + x, a.z + z, hw, hd, 0);
      /* سيارات كلاسيكية عامة (ليست نسخاً عن قطع بعينها): جانب مرسوم ومبثوق على عرض السيارة */
      const side = (cg, pts, w, m, y0) => { const sh = new THREE.Shape(); sh.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) { const q = pts[k]; if (q.length === 4) sh.quadraticCurveTo(q[2], q[3], q[0], q[1]); else sh.lineTo(q[0], q[1]); } const m3 = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: w - 0.16, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2, curveSegments: 10 }), m); m3.position.set(0, y0 || 0, -(w - 0.16) / 2); cg.add(m3); return m3; };
      const wheel = (cg, x, z, r, thin) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r - (thin ? 0.06 : 0.1), thin ? 0.065 : 0.11, 10, 24), tyre); t.position.set(x, r, z); cg.add(t); const h = cyl(r * (thin ? 0.16 : 0.55), r * (thin ? 0.16 : 0.55), 0.14, chrome, x, r, z, cg, 14); h.rotation.x = Math.PI / 2; if (thin) for (let k = 0; k < 4; k++) { const sp = box(2 * r - 0.2, 0.045, 0.045, chrome, x, r, z, cg); sp.rotation.z = k * Math.PI / 4; } };
      const car = (kind, color, x, z, ry, y0) => {
        const cg = new THREE.Group(); cg.position.set(x, y0, z); cg.rotation.y = ry; g.add(cg); const paint = std(color, { roughness: 0.25, metalness: 0.45 }), hide = std(0x4a2f1f, { roughness: 0.7 });
        if (kind === 'tourer') { /* مكشوفة من بدايات القرن العشرين */
          side(cg, [[0.45, 0.6], [1.85, 0.6], [1.85, 1.15], [0.55, 1.22]], 0.95, paint); box(0.12, 0.66, 0.9, chrome, 1.95, 0.88, 0, cg);
          side(cg, [[-1.75, 0.6], [0.45, 0.6], [0.45, 1.18], [0.05, 1.18], [-0.1, 0.95], [-1.0, 0.95], [-1.15, 1.3], [-1.75, 1.25, -1.6, 1.38]], 1.35, paint);
          box(0.5, 0.5, 1.15, hide, -1.2, 1.3, 0, cg); box(0.05, 0.7, 1.3, chrome, 0.45, 1.52, 0, cg).scale.set(0.5, 1, 1); box(0.02, 0.56, 1.16, pane, 0.47, 1.55, 0, cg); const sw = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 20), tyre); sw.position.set(0.1, 1.38, -0.32); sw.rotation.y = Math.PI / 2; cg.add(sw);
          for (const k of [-1, 1]) { box(1.5, 0.08, 0.34, black, 0, 0.52, k * 0.82, cg); for (const fx of [1.35, -1.25]) { const f = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.07, 6, 16, Math.PI), black); f.position.set(fx, 0.5, k * 0.82); f.scale.z = 2.4; cg.add(f); wheel(cg, fx, k * 0.82, 0.48, true); } const l = ball(0.14, chrome, 2.0, 1.02, k * 0.5, cg); l.scale.x = 0.7; }
        } else {
          const road = kind === 'roadster';
          side(cg, road ? [[-2.2, 0.42], [2.25, 0.42], [2.2, 0.78, 2.4, 0.62], [0.55, 1.0, 1.6, 1.02], [-0.3, 0.86], [-1.2, 0.86], [-2.2, 0.72, -1.8, 1.02]] : [[-2.45, 0.45], [2.4, 0.45], [2.35, 1.0, 2.55, 0.75], [0.95, 1.15, 1.8, 1.2], [-1.45, 1.15], [-2.5, 1.18, -2.0, 1.15], [-2.45, 0.45]], road ? 1.6 : 1.8, paint);
          if (road) { box(0.04, 0.42, 1.4, pane, 0.55, 1.2, 0, cg); box(0.07, 0.06, 1.48, chrome, 0.55, 1.42, 0, cg); box(0.7, 0.2, 1.2, hide, -0.75, 0.95, 0, cg); box(0.16, 0.55, 1.2, hide, -1.15, 1.05, 0, cg); }
          else { side(cg, [[-1.5, 1.14], [1.0, 1.14], [0.45, 1.74, 0.8, 1.72], [-0.85, 1.76, -0.2, 1.84], [-1.5, 1.14, -1.35, 1.7]], 1.62, paint); side(cg, [[-1.2, 1.2], [0.72, 1.2], [0.38, 1.62, 0.6, 1.6], [-0.82, 1.64], [-1.2, 1.2, -1.1, 1.58]], 1.74, black); box(0.08, 0.5, 1.76, paint, -0.25, 1.42, 0, cg); for (const k of [-1, 1]) side(cg, [[-2.6, 1.1], [-1.7, 1.12], [-2.62, 1.48]], 0.14, paint).position.z = k * 0.78 - 0.07; }
          for (const e of [-1, 1]) box(0.14, 0.14, road ? 1.55 : 1.85, chrome, e * (road ? 2.3 : 2.5), 0.55, 0, cg);
          for (const k of [-1, 1]) { box(road ? 3.6 : 4.2, 0.04, 0.03, chrome, 0, road ? 0.74 : 0.9, k * (road ? 0.82 : 0.92), cg); for (const fx of road ? [1.45, -1.4] : [1.55, -1.5]) wheel(cg, fx, k * (road ? 0.76 : 0.86), 0.4); ball(0.11, gold, road ? 2.24 : 2.38, road ? 0.72 : 0.85, k * 0.55, cg); }
        }
      };
      box(48, 0.5, 34, pave, 0, -0.14, 5, g); /* ساحة المتحف */
      /* جناحان من الحجر وصالة زجاجية في الوسط */
      for (const [x, h] of [[-13.5, 6.6], [13.5, 7.6]]) { box(11, h, 14, sand, x, h / 2, -2, g); box(11.4, 0.45, 14.4, band, x, h + 0.1, -2, g); for (let y = 1.6; y < h - 0.6; y += 1.6) box(11.1, 0.12, 14.1, band, x, y, -2, g); for (const k of [-3, 0, 3]) box(1.1, h - 2.4, 0.1, glassD, x + k, h / 2 - 0.2, 5.06, g); solid(x, -2, 5.5, 7); }
      box(16, 6.4, 0.5, sand, 0, 3.2, -8.75, g); box(17, 0.5, 16, band, 0, 6.6, -1, g); box(16, 0.16, 14, white, 0, 0.19, -1.5, g);
      for (const x of [-8, -4.8, -1.6, 1.6, 4.8, 8]) box(0.16, 6.2, 0.2, chrome, x, 3.2, 5.6, g);
      for (const x of [-6.4, -3.2, 3.2, 6.4]) box(3.06, 6.1, 0.05, pane, x, 3.2, 5.6, g);
      for (const k of [-1, 1]) { box(0.7, 7.8, 1.6, band, k * 8.4, 3.9, 6.2, g); } box(17.5, 2.1, 1.4, band, 0, 7.6, 6.2, g); box(3.3, 4.4, 0.18, black, 0, 2.3, 5.62, g); box(3, 4.1, 0.2, glassD, 0, 2.2, 5.66, g); box(0.09, 4.1, 0.05, chrome, 0, 2.2, 5.78, g); box(3, 0.09, 0.05, chrome, 0, 3.2, 5.78, g); for (const k of [-0.22, 0.22]) box(0.07, 0.8, 0.09, gold, k, 1.7, 5.8, g);
      sign(g, L('متحف السيارات الملكي', 'ROYAL AUTOMOBILE MUSEUM'), 13, 7.6, 6.93, '#5b1a1a');
      solid(0, -1.6, 8, 7.4);
      for (const [kind, color, x, ry] of [['tourer', 0x1f3d2b, -5.2, 0.45], ['sedan', 0x111827, 0, -1.2], ['roadster', 0x9b1c1c, 5.2, 2.6]]) { cyl(2.5, 2.6, 0.3, black, x, 0.4, -2.5, g, 24); car(kind, color, x, -2.5, ry, 0.55); }
      /* في الساحة: سيارتان مكشوفتان للزوار وطائرة صغيرة كالمعروضة أمام المتحف */
      for (const [kind, color, x, z, ry] of [['sedan', 0xe8e2d0, 9, 13.5, -0.5], ['roadster', 0x1d4ed8, 17, 12, -2.3]]) { car(kind, color, x, z, ry, 0.12); solid(x, z, 2.2, 1.7); }
      { const pl = new THREE.Group(); pl.position.set(-15, 0.12, 14); pl.rotation.y = 0.5; g.add(pl);
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.85, 8, 8, 18), white); body.rotation.z = Math.PI / 2; body.position.y = 2.2; pl.add(body);
        box(7.2, 0.14, 0.08, blue, 0, 2.25, 0.84, pl); box(7.2, 0.14, 0.08, blue, 0, 2.25, -0.84, pl); box(0.9, 0.5, 1.45, glassD, 3.9, 2.75, 0, pl);
        box(2, 0.18, 14, white, 0.4, 2.05, 0, pl); box(1.1, 0.14, 5, white, -4.3, 2.7, 0, pl); const fin = box(1.2, 2.2, 0.14, white, -4.6, 3.6, 0, pl); fin.rotation.z = 0.35;
        for (const k of [-1, 1]) { const en = cyl(0.42, 0.5, 2.1, white, 1.2, 2.05, k * 3, pl, 16); en.rotation.z = -Math.PI / 2; box(0.08, 2.1, 0.16, black, 2.35, 2.05, k * 3, pl); ball(0.18, chrome, 2.34, 2.05, k * 3, pl); box(0.14, 1.5, 0.14, chrome, 0.6, 0.85, k * 3, pl); const w = cyl(0.36, 0.36, 0.24, tyre, 0.6, 0.36, k * 3, pl, 16); w.rotation.x = Math.PI / 2; }
        box(0.12, 1.2, 0.12, chrome, 3.6, 0.85, 0, pl); const nw = cyl(0.26, 0.26, 0.2, tyre, 3.6, 0.26, 0, pl, 14); nw.rotation.x = Math.PI / 2; }
      solid(-15, 14, 3.4, 2.6);
      for (let x = -9; x <= 3; x += 3) { cyl(0.09, 0.09, 0.9, chrome, x, 0.55, 10.5, g, 8); ball(0.13, gold, x, 1.05, 10.5, g); }
    },
    children(g, a) { const cs = [0xef4444, 0xf59e0b, 0x22c55e, 0x3b82f6]; cs.forEach((c, i) => box(5.4, 6 + (i % 2) * 2.4, 10, std(c, { roughness: 0.55 }), -8.4 + i * 5.6, 3 + (i % 2) * 1.2, 0, g)); cyl(0, 4, 5, std(0xfacc15), 0, 11, 0, g, 5); sign(g, L('متحف الأطفال', "CHILDREN'S MUSEUM"), 9, 5, 5.1, '#1e3a8a'); addSolid(a.x, a.z, 11.2, 5, 0); }
  };
  Object.assign(B, towerBuilders({ W, addSolid, quality, EDGES })); // الأبراج والمساجد المشهورة بأشكالها الحقيقية
  B.rayaflag = B.flag; B.blvdw = B.blvde = () => {}; // مساحة مفرّغة لباقي البوليفارد
  for (const a of AT) {
    const g = new THREE.Group(); g.position.set(a.x, terrainH(a.x, a.z), a.z); g.userData = { cx: a.x, cz: a.z }; B[a.id](g, a);
    (W.lm || (W.lm = {}))[a.id] = g;
    { g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(g); if (bb.max.y - g.position.y > 38) (W.towers || (W.towers = [])).push({ x: a.x, z: a.z, y: g.position.y, top: bb.max.y, r: Math.min(16, (bb.max.x - bb.min.x + bb.max.z - bb.min.z) / 4) }); }
    g.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = quality !== 'low'; }); mergeStatic(g, new Set(W.flags || [])); scene.add(g); W.chunks.push(g);
    if (a.ar && a.ly) { const s = labelSprite('📍 ' + L(a.ar, a.en), '#fde68a', 1.25); s.position.set(a.x, g.position.y + a.ly, a.z); s.userData.r = 330; s.userData.name = L(a.ar, a.en); W.labels.push(s); scene.add(s); }
  }
  /* الدواوير: نافورة وعشب وزهور */
  for (const [id, la, lo, r] of CIRCLES) { let [x, z] = geo(la, lo); void id; const isl = ROUNDS.find((o) => Math.hypot(o.x - x, o.z - z) < 7); if (!isl && roadDist(x, z) < r * 0.74) continue; if (isl) { x = isl.x; z = isl.z; } const k = isl ? Math.min(1, isl.r / (r * 0.74)) : 1, g = new THREE.Group(); g.scale.set(k, 1, k); g.position.set(x, terrainH(x, z), z); g.userData = { cx: x, cz: z }; cyl(r * 0.72, r * 0.74, 0.7, stone, 0, 0.3, 0, g, 32); cyl(r * 0.66, r * 0.66, 0.5, green, 0, 0.5, 0, g, 32); cyl(r * 0.34, r * 0.38, 0.8, pale, 0, 0.8, 0, g, 24); cyl(r * 0.3, r * 0.3, 0.2, water, 0, 1.15, 0, g, 24); cyl(0.2, 0.5, 3.2, pale, 0, 2.4, 0, g, 10); cyl(r * 0.14, 0.2, 0.5, pale, 0, 3.7, 0, g, 16); ball(0.35, water, 0, 4.2, 0, g); if ((!isl || isl.r <= 6) && !underDeck(x, z, r * 0.6)) jordanFlags(g, [0, 1, 2, 3].map((i) => { const a = i * 1.5708 + 0.5; return [Math.cos(a) * r * 0.52, 0.6, Math.sin(a) * r * 0.52, 7.5]; })); mergeStatic(g, new Set()); scene.add(g); W.chunks.push(g); if (!isl) addRound(x, z, r * 0.74, terrainH(x, z) + 2.5); }
  buildMore(scene, W, { terrainH, addSolid, quality, EDGES });
  W.low = quality === 'low'; W.floodMats = [stone, old, pale]; buildPlazas(scene, W, { terrainH, addSolid, quality, roadDist });
  /* جسر عبدون المعلّق: ثلاثة أبراج على شكل Y (جذع تحت السطح وذراعان على الجانبين) وكوابل متوازية على مسار الجسر المنحني */
  { const [x0, z0] = geo(31.95322, 35.89605), [x1, z1] = geo(31.94993, 35.89299), es = EDGES.filter((e) => e.bridge && Math.min(e.a.x, e.b.x) > Math.min(x0, x1) - 60 && Math.max(e.a.x, e.b.x) < Math.max(x0, x1) + 60 && Math.min(e.a.z, e.b.z) > Math.min(z0, z1) - 60 && Math.max(e.a.z, e.b.z) < Math.max(z0, z1) + 60);
    for (const e of es) e.cable = true; /* لا أعمدة عادية تحت المعلّق */
    const len = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / len, dz = (z1 - z0) / len, nx = -dz, nz = dx;
    /* مقطع السطح عند t: منتصفه ونصف عرضه وارتفاعه، محسوب من أضلاع الشارع الفعلية لا من خط مستقيم */
    const sec = (t) => { const q = abPoint(Math.max(AB.S0, Math.min(AB.S1, len * t)), 0); return { x: q.x, z: q.z, y: q.y, h: AB.WALK + 0.3 }; };
    const g = new THREE.Group(), pts = []; g.userData = { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
    abDeck(g);
    const up3 = new THREE.Vector3(0, 1, 0), leg = (a, b, r0, r1) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = cyl(r1, r0, A.distanceTo(B), white, 0, 0, 0, g, 8); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(up3, B.sub(A).normalize()); };
    for (const t of [0.2, 0.5, 0.8]) {
      const c = sec(t); if (!c) continue; const gy = terrainH(c.x, c.z), fork = Math.max(gy + 3, c.y - 11), topY = c.y + 34;
      leg([c.x, gy - 3, c.z], [c.x, fork, c.z], 3.2, 2.4);
      if (roadDist(c.x, c.z) > 2) addSolid(c.x, c.z, 3, 3, 0);
      for (const s of [-1, 1]) {
        const at = (off, y) => [c.x + nx * s * off, y, c.z + nz * s * off];
        const deckOff = c.h + 1.6, topOff = c.h + 4.2;
        leg(at(0, fork), at(deckOff, c.y), 1.9, 1.35); leg(at(deckOff, c.y), at(topOff, topY), 1.35, 0.75);
        /* كوابل متوازية (قيثارة): الأعلى على الذراع يصل الأبعد على السطح، دائماً خارج مسار السيارات */
        for (const dir of [-1, 1]) for (let k = 1; k <= 7; k++) { const q = sec(Math.max(0.01, Math.min(0.99, t + dir * k * 0.0205))); if (!q) continue; const f = 0.28 + k * 0.1; pts.push(...at(deckOff + (topOff - deckOff) * f, c.y + (topY - c.y) * f), q.x + nx * s * q.h, q.y + 0.5, q.z + nz * s * q.h); }
      }
      box(1.2, 1.4, c.h * 2 + 3.4, white, c.x, c.y - 1.6, c.z, g).rotation.y = Math.atan2(dx, dz);
    }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const cab = new THREE.LineBasicMaterial({ color: 0xf2f2f2 }); g.add(new THREE.LineSegments(lg, cab)); W.cableMat = cab; W.pylonMat = white; mergeStatic(g, new Set()); scene.add(g); W.chunks.push(g);
    const at = (t) => { const c = sec(t); return c ? [c.x, c.y, c.z] : [x0, terrainH(x0, z0), z0]; };
    const s = labelSprite('🌉 ' + L('جسر عبدون', 'Abdoun Bridge'), '#fde68a', 1.4), m = at(0.5); s.position.set(m[0], m[1] + 36, m[2]); s.userData.r = 420; s.userData.name = L('جسر عبدون', 'Abdoun Bridge'); W.labels.push(s); scene.add(s); }
}
/* سطح جسر عبدون: بلاطة واحدة متصلة، جزيرة خرسانية، وممشيان بحافة ودرابزين */
function abDeck(g) {
  const mat = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r || 0.9, side: THREE.DoubleSide });
  const mats = [mat(0xc9c5bc), mat(0xd9c9a6), mat(0xf2c94c), mat(0x8d97a3, 0.45)], P = [[], [], [], []];
  const n = Math.round((AB.S1 - AB.S0) / 2);
  /* شريط بمقطع مستطيل من o0 إلى o1 بين ارتفاعين فوق السطح */
  const ribbon = (B, o0, o1, lo, hi) => {
    for (let i = 0; i < n; i++) {
      const s0 = AB.S0 + (AB.S1 - AB.S0) * i / n, s1 = AB.S0 + (AB.S1 - AB.S0) * (i + 1) / n;
      const a = abPoint(s0, o0), b = abPoint(s0, o1), c = abPoint(s1, o1), d = abPoint(s1, o0);
      const q = (p, h, r, k, t, u, v, w) => B.push(p.x, p.y + h, p.z, r.x, r.y + k, r.z, t.x, t.y + u, t.z, p.x, p.y + h, p.z, t.x, t.y + u, t.z, v.x, v.y + w, v.z);
      q(a, hi, b, hi, c, hi, d, hi); q(a, lo, b, lo, c, lo, d, lo); q(a, lo, a, hi, d, hi, d, lo); q(b, lo, b, hi, c, hi, c, lo);
    }
  };
  for (const s of [-1, 1]) ribbon(P[0], s * 0.001, s * (AB.WALK + 0.3), -0.75, 0.14); /* البلاطة: تحت الإسفلت مباشرة بلا أي فراغ */
  for (const s of [-1, 1]) ribbon(P[0], s * 0.001, s * AB.IN, 0.14, 0.75); /* الجزيرة الخرسانية */
  for (const s of [-1, 1]) {
    ribbon(P[1], s * AB.ROAD, s * AB.WALK, 0.14, AB.TOP);
    ribbon(P[2], s * (AB.ROAD - 0.02), s * (AB.ROAD + 0.22), 0.14, AB.TOP + 0.02);
    ribbon(P[0], s * AB.WALK, s * (AB.WALK + 0.3), 0.14, AB.TOP + 0.2);
    ribbon(P[3], s * (AB.WALK + 0.08), s * (AB.WALK + 0.2), AB.TOP + 1.14, AB.TOP + 1.26);
    ribbon(P[3], s * (AB.WALK + 0.1), s * (AB.WALK + 0.17), AB.TOP + 0.66, AB.TOP + 0.73);
    for (let d = AB.S0; d <= AB.S1; d += 2) { const q = abPoint(d, s * (AB.WALK + 0.14)), m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 0.1), mats[3]); m.position.set(q.x, q.y + AB.TOP + 0.69, q.z); g.add(m); }
  }
  mats.forEach((m, i) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P[i], 3)); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, m)); });
}
