/* معالم عمّان الإضافية: أشكالها من حدود مبانيها الحقيقية (OpenStreetMap)، وتفاصيلها أصلية مبسّطة */
import { THREE, canvasTex, labelSprite, std, box, cyl, ball, L, rng } from './core.js';
import { geo } from './data.js';
import { SHAPES } from './lmshapes.js';
import { mergeStatic } from './loft.js';
import { GB, parkedGeometry, parkedMat } from './cars.js';

/* المعرّف: [الاسم، بالإنجليزية، الواجهة، الارتفاع، إضافات] */
const X = {
  parliament: ['مجلس الأمة', 'Parliament', 'gov', 11, 'flag portico'],
  pm: ['رئاسة الوزراء', 'Prime Ministry', 'gov', 10, 'flag portico'],
  cityhall: ['أمانة عمّان الكبرى', 'Greater Amman Municipality', 'modern', 15, 'flag'],
  hcc: ['مركز الحسين الثقافي', 'Al Hussein Cultural Center', 'arch', 10, ''],
  hejaz: ['محطة سكة حديد الحجاز', 'Hejaz Railway Station', 'station', 6.5, 'tiles'],
  gallery1: ['المتحف الوطني للفنون الجميلة', 'National Gallery of Fine Arts', 'white', 9, ''],
  gallery2: ['', '', 'white', 8, ''],
  darat: ['دارة الفنون', 'Darat al Funun', 'arch', 7, 'dome'],
  haya: ['مركز هيا الثقافي', 'Haya Cultural Center', 'color', 8, ''],
  rcc: ['المركز الثقافي الملكي', 'Royal Cultural Centre', 'gov', 12, 'portico'],
  culture: ['قصر الثقافة', 'Palace of Culture', 'modern', 13, 'portico'],
  courthouse: ['قصر العدل', 'Palace of Justice', 'gov', 17, 'portico flag'],
  finance: ['وزارة المالية', 'Ministry of Finance', 'gov', 11, 'flag'],
  coptic: ['الكنيسة القبطية', 'Coptic Church', 'church', 10, 'church'],
  parlmuseum: ['متحف الحياة البرلمانية', 'Museum of Parliamentary Life', 'arch', 8, 'flag'],
  medical: ['مدينة الحسين الطبية', 'King Hussein Medical City', 'hospital', 17, 'hospital'],
  bashir: ['مستشفى البشير', 'Al Bashir Hospital', 'hospital', 17, 'hospital'],
  juh: ['مستشفى الجامعة الأردنية', 'Jordan University Hospital', 'hospital', 20, 'hospital'],
  rss: ['الجمعية العلمية الملكية', 'Royal Scientific Society', 'modern', 11, ''],
  psut: ['جامعة الأميرة سمية', 'Princess Sumaya University', 'campus', 11, ''],
  khbp: ['مجمع الملك حسين للأعمال', 'King Hussein Business Park', 'glass', 12, ''],
  kalouti: ['مسجد الكالوتي', 'Al Kalouti Mosque', 'mosque', 8, 'mosque'],
  centralbank: ['البنك المركزي الأردني', 'Central Bank of Jordan', 'gov', 15, 'portico flag'],
  royalcourt: ['الديوان الملكي الهاشمي', 'Royal Hashemite Court', 'palace', 11, 'flag'],
  zahran: ['قصر زهران', 'Zahran Palace', 'palace', 9, 'garden flag'],
  intercont: ['فندق إنتركونتيننتال', 'InterContinental', 'hotel', 30, 'podium'],
  sheraton: ['فندق شيراتون', 'Sheraton', 'hotel', 48, 'podium'],
  crowne: ['فندق كراون بلازا', 'Crowne Plaza', 'hotel', 27, 'podium'],
  hyatt: ['فندق جراند حياة', 'Grand Hyatt', 'hotel', 40, ''],
  landmark: ['فندق لاندمارك', 'Landmark Hotel', 'hotel', 31, ''],
  damac: ['برج داماك', 'Damac Tower', 'tower', 88, 'crown'],
  emmar: ['أبراج إعمار', 'Emmar Towers', 'tower', 76, 'crown twin'],
  duke: ['ديوان الدوق', "The Duke's Diwan", 'arch', 8, ''],
  avenue: ['أفينيو مول', 'Avenue Mall', 'mall', 14, 'mall'],
  baraka: ['مجمع البركة', 'Al Baraka Mall', 'mall', 21, 'mall'],
  abdounmall: ['عبدون مول', 'Abdoun Mall', 'mall', 13, 'mall'],
  istiklal: ['الاستقلال مول', 'Istiklal Mall', 'mall', 14, 'mall'],
  ammanmall: ['عمّان مول', 'Amman Mall', 'mall', 14, 'mall']
};
const SIGN = { gov: '#4a3b22', arch: '#5b3a1e', station: '#3b1f12', white: '#1f2937', color: '#1d4ed8', modern: '#12324a', church: '#5b1a1a', hospital: '#0b6b4f', campus: '#7a2e12', glass: '#0b2540', mosque: '#0f4f87', palace: '#6b1d1d', hotel: '#1c2a44', tower: '#101828', mall: '#7c2d12' };

/* ---------- واجهات مرسومة: خانة واحدة (3.2م عرضاً × طابق) ---------- */
const facades = {};
function facade(style) {
  if (facades[style]) return facades[style];
  const t = canvasTex(256, 256, (g) => {
    const r = rng(style.length * 97), fill = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    const stone = (base, joint) => { fill(base, 0, 0, 256, 256); for (let row = 0; row < 8; row++) for (let i = -1; i < 4; i++) { const x = i * 80 + (row % 2) * 40; g.fillStyle = `rgba(${r() < 0.5 ? '255,250,235' : '110,90,60'},${r() * 0.12})`; g.fillRect(x, row * 32, 78, 30); } g.fillStyle = joint; for (let row = 0; row < 8; row++) g.fillRect(0, row * 32, 256, 2); };
    const win = (x, y, w, h, arch, frame = '#f3ead6', glass = '#33475a') => { g.fillStyle = frame; g.beginPath(); if (arch) { g.moveTo(x - 6, y + h + 6); g.lineTo(x - 6, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2 + 6, Math.PI, 0); g.lineTo(x + w + 6, y + h + 6); } else g.rect(x - 6, y - 6, w + 12, h + 12); g.fill(); g.fillStyle = glass; g.beginPath(); if (arch) { g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); } else g.rect(x, y, w, h); g.fill(); g.fillStyle = 'rgba(190,215,235,.35)'; g.fillRect(x + 4, y + h * 0.15, w * 0.35, h * 0.6); g.fillStyle = frame; g.fillRect(x + w / 2 - 2, y + (arch ? 4 : 0), 4, h - (arch ? 4 : 0)); };
    if (style === 'gov') { stone('#e1d2b0', 'rgba(120,100,70,.35)'); win(52, 56, 50, 140); win(154, 56, 50, 140); fill('#cbb78f', 0, 232, 256, 24); fill('#efe4c8', 0, 224, 256, 8); }
    else if (style === 'palace') { stone('#efe6d2', 'rgba(150,130,100,.28)'); win(50, 50, 56, 160, true); win(150, 50, 56, 160, true); fill('#d8c9a4', 0, 228, 256, 10); }
    else if (style === 'arch' || style === 'church' || style === 'mosque') { stone(style === 'mosque' ? '#eee6d2' : '#d9c49a', 'rgba(110,85,55,.4)'); win(48, 58, 60, 150, true, '#efe3c3', style === 'mosque' ? '#1d5b86' : '#3a4b57'); win(148, 58, 60, 150, true, '#efe3c3', style === 'mosque' ? '#1d5b86' : '#3a4b57'); }
    else if (style === 'station') { stone('#8d7a64', 'rgba(40,30,20,.45)'); win(40, 60, 70, 170, true, '#e8ddc6', '#2b3338'); win(146, 60, 70, 170, true, '#e8ddc6', '#2b3338'); }
    else if (style === 'white') { fill('#eceae4', 0, 0, 256, 256); for (const x of [40, 120, 200]) { fill('#c8c5bc', x - 4, 40, 28, 172); fill('#31414f', x, 44, 20, 164); } fill('#d6d3ca', 0, 236, 256, 20); }
    else if (style === 'color') { fill('#e9e4d8', 0, 0, 256, 256); ['#d9483b', '#f0a32a', '#2f8f6b', '#2f6fc0'].forEach((c, i) => fill(c, i * 64 + 6, 20, 52, 70)); for (const x of [24, 104, 184]) { fill('#fff', x - 4, 116, 52, 108); fill('#35506a', x, 120, 44, 100); } }
    else if (style === 'modern') { fill('#cfccc4', 0, 0, 256, 256); fill('#2e4558', 0, 66, 256, 124); for (let x = 0; x < 256; x += 42) fill('#d9d6ce', x, 66, 5, 124); fill('#9fc0d6', 8, 74, 28, 60); fill('#b8b4aa', 0, 190, 256, 12); }
    else if (style === 'hospital') { fill('#f4f5f3', 0, 0, 256, 256); fill('#3d6480', 0, 74, 256, 110); for (let x = 0; x < 256; x += 52) fill('#eef0ee', x, 74, 6, 110); fill('#2f9a74', 0, 204, 256, 14); }
    else if (style === 'campus') { stone('#d8b98f', 'rgba(120,70,40,.4)'); win(30, 70, 52, 116); win(102, 70, 52, 116); win(174, 70, 52, 116); fill('#8c4a2f', 0, 226, 256, 16); }
    else if (style === 'hotel') { fill('#e4d9c2', 0, 0, 256, 256); for (const x of [24, 104, 184]) { fill('#bfae8c', x - 6, 42, 60, 172); fill('#324a5e', x, 48, 48, 140); fill('#8fb0c8', x + 4, 54, 16, 90); fill('#efe7d4', x - 8, 196, 64, 14); } }
    else if (style === 'mall') { fill('#e6dccb', 0, 0, 256, 256); fill('#c9b89a', 0, 0, 256, 34); for (let x = 0; x < 256; x += 64) fill('#bda984', x, 34, 4, 222); fill('#2b4256', 18, 120, 220, 112); fill('#8fb4cc', 30, 130, 60, 92); for (let x = 18; x < 240; x += 55) fill('#d9d2c2', x, 120, 5, 112); fill('#8a3b1f', 0, 90, 256, 18); }
    else { const glass = style === 'tower' ? '#1f3344' : '#3a5f7c'; fill(glass, 0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { g.fillStyle = `rgba(160,200,230,${0.1 + r() * 0.32})`; g.fillRect(i * 64 + 3, j * 128 + 6, 58, 112); } fill('#c9d4dc', 0, 0, 256, 7); fill('#c9d4dc', 0, 128, 256, 5); for (let x = 0; x < 256; x += 64) fill('#aebbc6', x, 0, 4, 256); }
  }, true);
  const glassy = style === 'glass' || style === 'tower';
  return (facades[style] = new THREE.MeshStandardMaterial({ map: t, roughness: glassy ? 0.12 : 0.85, metalness: glassy ? 0.75 : 0.02, envMapIntensity: glassy ? 1.3 : 1 }));
}

const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
/* أضلاع المضلع مع اتجاهها الخارجي */
function sides(pts) {
  return pts.map((a, i) => { const b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1; let nx = dz / len, nz = -dx / len; const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; if (inside([mx + nx * 0.3, mz + nz * 0.3], pts)) { nx = -nx; nz = -nz; } return { a, b, len, nx, nz, mx, mz }; });
}
/* جدران مضلع من y0 إلى y1 وسطحه */
function prism(g, pts, y0, y1, mat, roof, vh = 3.2) {
  const G = GB(); let u = 0;
  for (const s of sides(pts)) {
    const u1 = u + Math.max(1, Math.round(s.len / 3.2)), v1 = (y1 - y0) / vh, p = [s.a[0], y0, s.a[1]], q = [s.b[0], y0, s.b[1]], pt = [s.a[0], y1, s.a[1]], qt = [s.b[0], y1, s.b[1]], nr = [s.nx, 0, s.nz];
    G.tri(p, q, pt, nr, 0xffffff, 0.8, 0, [u, 0], [u1, 0], [u, v1]); G.tri(q, qt, pt, nr, 0xffffff, 0.8, 0, [u1, 0], [u1, v1], [u, v1]); u = u1;
  }
  const walls = new THREE.Mesh(G.build(), mat); g.add(walls);
  const R = GB(), v2 = pts.map((p) => new THREE.Vector2(p[0], p[1]));
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(v2, [])) R.tri([pts[i][0], y1, pts[i][1]], [pts[j][0], y1, pts[j][1]], [pts[k][0], y1, pts[k][1]], [0, 1, 0], 0xffffff);
  for (const s of sides(pts)) {
    const o = 0.14, a = [s.a[0] + s.nx * o, s.a[1] + s.nz * o], b = [s.b[0] + s.nx * o, s.b[1] + s.nz * o];
    R.quad([a[0], y1 - 0.25, a[1]], [b[0], y1 - 0.25, b[1]], [a[0], y1 + 0.6, a[1]], [b[0], y1 + 0.6, b[1]], [s.nx, 0, s.nz], 0xffffff);
    R.quad([s.a[0], y1, s.a[1]], [s.b[0], y1, s.b[1]], [s.a[0], y1 + 0.6, s.a[1]], [s.b[0], y1 + 0.6, s.b[1]], [-s.nx, 0, -s.nz], 0xffffff);
    R.quad([s.a[0], y1 + 0.6, s.a[1]], [s.b[0], y1 + 0.6, s.b[1]], [a[0], y1 + 0.6, a[1]], [b[0], y1 + 0.6, b[1]], [0, 1, 0], 0xffffff);
  }
  g.add(new THREE.Mesh(R.build(), roof));
}
/* مستطيل دوّار كمضلع */
function rectPts(x, z, w, d, a) { const c = Math.cos(a), s = Math.sin(a); return [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [x + u * c + v * s, z - u * s + v * c]); }

export function buildMore(scene, W, { terrainH, addSolid, quality, EDGES }) {
  const pale = std(0xf0e7d3, { roughness: 0.85 }), stone = std(0xdac8a2, { roughness: 0.92 }), old = std(0xc6ab7c, { roughness: 1 }), white = std(0xf4f6f8, { roughness: 0.5 }), dark = std(0x1b232d, { roughness: 0.4 }), steel = std(0xc9d2da, { metalness: 0.8, roughness: 0.25 }), green = std(0x4a7f3c, { roughness: 1 }), blue = std(0x1f78b4, { roughness: 0.28, metalness: 0.35 }), gold = std(0xd9a93a, { metalness: 0.9, roughness: 0.25 }), red = std(0xb3261e, { roughness: 0.6 }), black = std(0x17181b, { roughness: 0.55, metalness: 0.4 }), water = std(0x4fb3d9, { roughness: 0.1, metalness: 0.4 }), roofM = std(0xbcb4a2, { roughness: 1, side: THREE.DoubleSide }), tile = std(0x9a4a32, { roughness: 0.9, side: THREE.DoubleSide });
  const flagT = canvasTex(512, 256, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 512, 86); c.fillStyle = '#fff'; c.fillRect(0, 85, 512, 86); c.fillStyle = '#0b7a3b'; c.fillRect(0, 170, 512, 86); c.fillStyle = '#c8102e'; c.beginPath(); c.moveTo(0, 0); c.lineTo(256, 128); c.lineTo(0, 256); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 14; i++) { const r = i % 2 ? 9 : 21, q = i / 14 * 6.2832 - Math.PI / 2; c.lineTo(86 + Math.cos(q) * r, 128 + Math.sin(q) * r); } c.fill(); });
  const flagM = new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide, roughness: 0.8 });
  const flag = (g, x, y, z) => { cyl(0.09, 0.13, 7, white, x, y + 3.5, z, g, 8); ball(0.16, gold, x, y + 7.1, z, g); const f = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), flagM); f.position.set(x + 2.05, y + 5.9, z); g.add(f); };
  const signs = {};
  const sign = (g, text, x, y, z, yaw, w, bg) => { const k = text + bg; if (!signs[k]) signs[k] = new THREE.MeshBasicMaterial({ map: canvasTex(1024, 160, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 1024, 160); c.strokeStyle = '#f3e7c4'; c.lineWidth = 6; c.strokeRect(8, 8, 1008, 144); c.fillStyle = '#fff'; c.font = '800 84px Cairo, Tahoma'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 512, 86, 960); }) }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.156), signs[k]); m.position.set(x, y, z); m.rotation.y = yaw; g.add(m); };
  const dome = (g, r, m, x, y, z, sy) => { const q = new THREE.Mesh(new THREE.SphereGeometry(r, quality === 'low' ? 18 : 30, 14, 0, 6.2832, 0, Math.PI / 2), m); q.position.set(x, y, z); q.scale.y = sy || 1; g.add(q); };
  const column = (g, x, y, z, h, r, m) => { cyl(r, r * 1.14, h, m, x, y + h / 2, z, g, 12); box(r * 2.8, r * 0.8, r * 2.8, m, x, y + r * 0.4, z, g); box(r * 2.9, r, r * 2.9, m, x, y + h + r * 0.45, z, g); };
  const palm = (g, x, y, z) => { cyl(0.14, 0.24, 4.6, old, x, y + 2.3, z, g, 7); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, f = new THREE.Mesh(new THREE.ConeGeometry(0.34, 2.6, 4), green); f.position.set(x + Math.cos(a) * 1.05, y + 4.6, z + Math.sin(a) * 1.05); f.rotation.set(0, -a, -Math.PI / 2 - 0.35); f.scale.z = 0.25; g.add(f); } };
  /* أقرب شارع: لتوجيه المداخل واللافتات نحوه */
  const towardRoad = (x, z) => { let best = null, bd = 1e9; for (const e of EDGES) { if (e.tunnel || e.el) continue; const mx = (e.a.x + e.b.x) / 2, mz = (e.a.z + e.b.z) / 2; if (Math.abs(mx - x) > 130 || Math.abs(mz - z) > 130) continue; const d = Math.hypot(mx - x, mz - z) - (e.c <= 2 ? 14 : 0); if (d < bd) { bd = d; best = [mx - x, mz - z]; } } return best || [0, 1]; };
  const finish = (g, cx, cz, base, name, ly) => {
    g.userData = { cx, cz }; g.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = quality !== 'low'; }); mergeStatic(g, new Set()); scene.add(g); W.chunks.push(g);
    if (name) { const s = labelSprite('📍 ' + name, '#fde68a', 1.15); s.position.set(cx, base + ly, cz); s.userData.r = 300; s.userData.name = name; W.labels.push(s); scene.add(s); }
  };

  /* المعالم ذات الحدود الحقيقية */
  for (const k in X) {
    const [ar, en, style, h, ex] = X[k], list = SHAPES[k]; if (!list) continue;
    const g = new THREE.Group(), main = list[0], cx = main.r[0], cz = main.r[1], has = (s) => ex.includes(s);
    let lo = 1e9; for (const s of list) for (const [x, z] of s.p) lo = Math.min(lo, terrainH(x, z));
    const base = terrainH(cx, cz), mat = facade(style), [tx, tz] = towardRoad(cx, cz), roof = has('tiles') ? tile : roofM;
    list.forEach((s, i) => {
      const H = i ? h * (0.62 + ((i * 7) % 3) * 0.14) : h;
      if (has('podium')) {
        prism(g, s.p, lo - 0.6, base + 8, facade('mall'), roofM);
        const [x, z, w, d, a] = s.r, slab = rectPts(x, z, Math.max(10, w * (w >= d ? 0.62 : 0.36)), Math.max(10, d * (w >= d ? 0.36 : 0.62)), a);
        prism(g, slab, base + 8, base + H, mat, roofM); box(5, 3, 5, stone, x, base + H + 1.5, z, g);
      } else prism(g, s.p, lo - 0.6, base + H, mat, roof);
      addSolid(s.r[0], s.r[1], s.r[2] / 2, s.r[3] / 2, s.r[4]);
    });
    /* الضلع المقابل للشارع */
    const tl = Math.hypot(tx, tz) || 1, score = (s) => s.len * Math.max(0.05, (s.nx * tx + s.nz * tz) / tl) ** 2, front = sides(main.p).filter((s) => s.len > 3).sort((a, b) => score(b) - score(a))[0] || sides(main.p)[0];
    const yaw = Math.atan2(front.nx, front.nz), along = [(front.b[0] - front.a[0]) / front.len, (front.b[1] - front.a[1]) / front.len];
    const at = (u, out) => [front.mx + along[0] * u + front.nx * out, front.mz + along[1] * u + front.nz * out];
    const doorH = has('portico') ? Math.min(h - 1, 8.5) : 4.2;
    if (has('portico')) {
      const span = Math.min(front.len - 1.5, 18), n = Math.max(3, Math.round(span / 3) + 1);
      for (let i = 0; i < n; i++) { const [x, z] = at(-span / 2 + span * i / (n - 1), 1.7); column(g, x, terrainH(x, z) - 0.1, z, doorH - 0.6, 0.36, pale); }
      const [x, z] = at(0, 1.3), beam = box(span + 1.4, 1.1, 2.9, pale, x, terrainH(x, z) + doorH + 0.5, z, g); beam.rotation.y = yaw;
      const [sx, sz] = at(0, 2.82); if (ar) sign(g, L(ar, en), sx, terrainH(x, z) + doorH + 0.5, sz, yaw, Math.min(span + 1, 12), SIGN[style]);
    } else if (ar) {
      const podium = has('podium'), w = Math.min(Math.max(front.len * 0.8, 6), 14), [sx, sz] = at(0, 0.22);
      sign(g, L(ar, en), sx, base + (podium ? 6.4 : has('mall') ? h - 2.2 : Math.min(h * 0.74, 9)), sz, yaw, w, SIGN[style]);
    }
    { const [x, z] = at(0, 0.12), door = box(2.6, 3.4, 0.16, dark, x, terrainH(x, z) + 1.6, z, g); door.rotation.y = yaw; }
    if (has('flag')) flag(g, cx, base + h + 0.6, cz);
    if (has('dome')) { cyl(2.4, 2.6, 1.4, stone, cx, base + h + 0.7, cz, g, 16); dome(g, 2.4, pale, cx, base + h + 1.4, cz, 0.8); }
    if (has('church')) { cyl(3, 3.2, 2.4, stone, cx, base + h + 1.2, cz, g, 16); dome(g, 3, std(0xa8442f, { roughness: 0.7 }), cx, base + h + 2.4, cz, 1); box(0.18, 1.8, 0.18, gold, cx, base + h + 6.2, cz, g); box(1, 0.18, 0.18, gold, cx, base + h + 6.5, cz, g); const [x, z] = at(front.len * 0.36, -1.2); box(2.6, 15, 2.6, stone, x, base + 7.5, z, g); dome(g, 1.5, pale, x, base + 15, z, 1.2); box(0.14, 1.1, 0.14, gold, x, base + 17.2, z, g); box(0.6, 0.14, 0.14, gold, x, base + 17.4, z, g); }
    if (has('mosque')) { cyl(4.4, 4.6, 1.6, pale, cx, base + h + 0.8, cz, g, 8); dome(g, 4.4, blue, cx, base + h + 1.6, cz, 0.95); cyl(0.07, 0.12, 1.8, gold, cx, base + h + 6.6, cz, g, 8); ball(0.28, gold, cx, base + h + 7.6, cz, g); const [x, z] = at(front.len * 0.55 + 1.4, -1); cyl(0.85, 1.05, 24, pale, x, base + 12, z, g, 10); cyl(1.6, 1, 0.9, pale, x, base + 18, z, g, 10); cyl(0.6, 0.7, 3, pale, x, base + 25.5, z, g, 10); cyl(0, 0.85, 2.4, blue, x, base + 28.2, z, g, 10); ball(0.2, gold, x, base + 29.6, z, g); addSolid(x, z, 1.2, 1.2, 0); }
    if (has('hospital')) { const sm = signs.crescent || (signs.crescent = new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#d01f26'; c.beginPath(); c.arc(128, 128, 90, 0, 6.3); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(160, 118, 76, 0, 6.3); c.fill(); }) })); const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), sm), [x, z] = at(front.len * 0.28, 0.24); m.position.set(x, base + h - 2.6, z); m.rotation.y = yaw; g.add(m); }
    if (has('crown')) { box(main.r[2] * 0.5, 4, main.r[3] * 0.5, steel, cx, base + h + 2, cz, g).rotation.y = main.r[4]; cyl(0.12, 0.2, 9, steel, cx, base + h + 8, cz, g, 6); }
    if (has('twin')) { const [x, z, w, d, a] = main.r, long = w >= d, off = (long ? w : d) * 0.3, dx = long ? Math.cos(a) : Math.sin(a), dz = long ? -Math.sin(a) : Math.cos(a); for (const s of [-1, 1]) prism(g, rectPts(x + dx * off * s, z + dz * off * s, long ? w * 0.3 : w, long ? d : d * 0.3, a), base + h, base + h + 14, mat, roofM); }
    if (has('mall')) { const [x, z] = at(0, 2.2), canopy = box(Math.min(front.len * 0.6, 14), 0.35, 4.4, red, x, base + 4.8, z, g); canopy.rotation.y = yaw; for (const u of [-1, 1]) { const [px, pz] = at(u * Math.min(front.len * 0.28, 6.5), 4); cyl(0.1, 0.1, 4.8, steel, px, base + 2.4, pz, g, 8); } }
    if (has('garden')) for (let i = 0; i < 6; i++) { const [x, z] = at(-front.len / 2 + (front.len * i) / 5, 3.6); palm(g, x, terrainH(x, z), z); }
    finish(g, cx, cz, base, ar ? L(ar, en) : '', h + 7);
  }

  /* ---------- معالم مبنية يدوياً في مواقعها ---------- */
  const spot = (la, lo, name, ly, fn) => { const [x, z] = geo(la, lo), g = new THREE.Group(), y = terrainH(x, z); g.position.set(x, y, z); fn(g, x, z, y); g.userData = { cx: x, cz: z }; g.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = quality !== 'low'; }); mergeStatic(g, new Set()); scene.add(g); W.chunks.push(g); if (name) { const s = labelSprite('📍 ' + name, '#fde68a', 1.15); s.position.set(x, y + ly, z); s.userData.r = 300; s.userData.name = name; W.labels.push(s); scene.add(s); } };
  /* الأوديون: مسرح روماني صغير شرق المدرج */
  spot(31.95233, 35.93989, L('الأوديون الروماني', 'Roman Odeon'), 15, (g, x, z) => {
    const st = std(0xd2bd92, { roughness: 1, side: THREE.DoubleSide }); let r = 3.6, y = 0.3;
    for (let i = 0; i < 10; i++) { const p = [[r, y], [r, y + 0.55], [r + 0.7, y + 0.55]].map((q) => new THREE.Vector2(...q)); g.add(new THREE.Mesh(new THREE.LatheGeometry(p, 28, -Math.PI / 2, Math.PI), st)); r += 0.7; y += 0.55; }
    g.add(new THREE.Mesh(new THREE.LatheGeometry([[r, y], [r, y + 1.6], [r + 1, y + 1.6], [r + 1, -3]].map((q) => new THREE.Vector2(...q)), 28, -Math.PI / 2, Math.PI), st));
    const o = new THREE.Mesh(new THREE.CircleGeometry(3.6, 24), pale); o.rotation.x = -Math.PI / 2; o.position.y = 0.35; g.add(o); box(16, 3.2, 1.2, stone, 0, 1.6, -3, g); for (let i = -2; i <= 2; i++) column(g, i * 3, 0, -4.4, 4.2, 0.3, stone);
    addSolid(x, z + 7, 11, 5, 0); addSolid(x, z - 3, 8, 0.8, 0);
  });
  /* الساحة الهاشمية: نافورتان ونخيل ومقاعد */
  spot(31.95246, 35.93915, L('الساحة الهاشمية', 'Hashemite Plaza'), 10, (g, x, z, y) => {
    box(34, 0.24, 18, pale, 0, 0.14, 0, g);
    for (const s of [-1, 1]) { cyl(3, 3.2, 0.55, stone, s * 8, 0.45, 0, g, 24); cyl(2.6, 2.6, 0.1, water, s * 8, 0.72, 0, g, 24); cyl(0.14, 0.3, 1.5, stone, s * 8, 1.3, 0, g, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832; cyl(0.04, 0.07, 1.4, water, s * 8 + Math.cos(a) * 1.3, 1.4, Math.sin(a) * 1.3, g, 5).rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45); } addSolid(x + s * 8, z, 2.6, 2.6, 0); }
    for (const [px, pz] of [[-15, -7], [-5, -7], [5, -7], [15, -7], [-15, 7], [15, 7], [0, 7]]) { palm(g, px, 0.2, pz); addSolid(x + px, z + pz, 0.3, 0.3, 0); }
    for (const px of [-2.4, 2.4]) { box(2.2, 0.12, 0.6, old, px, 0.7, 0, g); box(2.2, 0.5, 0.08, old, px, 1, -0.26, g); for (const s of [-1, 1]) box(0.12, 0.45, 0.55, dark, px + s * 0.9, 0.45, 0, g); }
  });
  /* القلعة: الكنيسة البيزنطية وبقايا المسجد الأموي ومتحف الآثار */
  spot(31.95452, 35.93517, '', 0, (g, x, z) => { box(15, 0.4, 9, old, 0, 0.2, 0, g); for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) column(g, i * 3, 0.4, s * 2.4, 2.2 + ((i + s + 5) % 3) * 0.9, 0.34, stone); box(0.8, 1.6, 9, old, -7.4, 1.2, 0, g); addSolid(x, z, 7.5, 3.4, 0); });
  spot(31.95412, 35.93429, L('متحف الآثار الأردني', 'Jordan Archaeological Museum'), 11, (g, x, z) => { box(13, 4.6, 8, stone, 0, 2.3, 0, g); box(13.4, 0.5, 8.4, pale, 0, 4.8, 0, g); for (let i = -2; i <= 2; i++) box(1.2, 2, 0.12, dark, i * 2.4, 2.4, 4.02, g); box(2, 3, 0.16, dark, 0, 1.5, 4.04, g); sign(g, L('متحف الآثار', 'MUSEUM'), 0, 3.9, 4.1, 0, 5, SIGN.arch); addSolid(x, z, 6.5, 4, 0); });
  /* محطة الحجاز: قاطرة بخارية على سكتها */
  spot(31.96862, 35.96848, L('القاطرة التاريخية', 'Historic locomotive'), 7, (g, x, z) => {
    for (const s of [-0.75, 0.75]) box(20, 0.12, 0.1, steel, 0, 0.36, s, g); for (let i = -12; i <= 12; i++) box(0.3, 0.12, 2.1, old, i * 0.8, 0.28, 0, g);
    cyl(0.95, 0.95, 4.6, black, 0.6, 2.05, 0, g, 18).rotation.z = Math.PI / 2; cyl(1, 1, 0.35, black, 3.1, 2.05, 0, g, 18).rotation.z = Math.PI / 2; cyl(0.28, 0.36, 1.1, black, 2.4, 3.4, 0, g, 12); cyl(0.42, 0.28, 0.3, black, 2.4, 4, 0, g, 12); ball(0.45, gold, 0.6, 3.05, 0, g);
    box(2.4, 2.5, 2.2, black, -2.8, 2.55, 0, g); box(2.8, 0.18, 2.5, red, -2.8, 3.9, 0, g); for (const s of [-1, 1]) box(0.9, 0.9, 0.05, pale, -2.8, 3, s * 1.12, g); box(7.4, 0.35, 2.1, red, -0.2, 1.1, 0, g); box(2.8, 1.5, 2.1, black, -5.8, 1.9, 0, g); box(0.5, 0.5, 2.4, red, 3.6, 1, 0, g);
    for (const s of [-1, 1]) { for (const wx of [-2.6, -0.7, 1.2]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.11, 8, 22), red); w.position.set(wx, 1.02, s * 0.86); g.add(w); for (let k = 0; k < 4; k++) box(1.2, 0.07, 0.07, red, wx, 1.02, s * 0.86, g).rotation.z = k * Math.PI / 4; } for (const wx of [2.7, -5.2, -6.5]) cyl(0.42, 0.42, 0.14, black, wx, 0.82, s * 0.86, g, 14).rotation.x = Math.PI / 2; box(4.4, 0.14, 0.06, steel, -0.7, 1.02, s * 0.98, g); }
    addSolid(x - 1.4, z, 5.6, 1.3, 0);
  });
  /* مجمّعات الباصات: مظلات وكوسترات */
  const terminal = (la, lo, ar, en, n) => spot(la, lo, L(ar, en), 11, (g, x, z, y) => {
    const list = [];
    for (let r = 0; r < 3; r++) {
      const oz = (r - 1) * 9.5; box(24, 0.18, 3.4, std(r % 2 ? 0x2563eb : 0x0f766e, { roughness: 0.6 }), 0, 4.1, oz, g); for (let i = -3; i <= 3; i++) cyl(0.09, 0.09, 4.1, steel, i * 3.8, 2.05, oz, g, 8);
      for (let i = 0; i < n; i++) { const bx = -10 + i * (20 / Math.max(1, n - 1)), by = terrainH(x + bx, z + oz + 2.9) + 0.2; list.push([x + bx, by, z + oz + 2.9, (r % 2 ? -1 : 1) * Math.PI / 2 * 0]); }
    }
    sign(g, L(ar, en), 0, 5.3, 9.5 + 1.8, 0, 11, SIGN.hotel); cyl(0.14, 0.14, 5, steel, -5, 2.5, 11.3, g, 8); cyl(0.14, 0.14, 5, steel, 5, 2.5, 11.3, g, 8);
    const m = new THREE.InstancedMesh(parkedGeometry('coaster'), parkedMat(), list.length), o = new THREE.Object3D(), c = new THREE.Color(0xf2f2ef);
    list.forEach((p, i) => { o.position.set(p[0] - x, p[1] - y, p[2] - z); o.rotation.set(0, p[3], 0); o.scale.setScalar(0.82); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c); addSolid(p[0], p[2], 0.9, 2.9, p[3]); });
    m.computeBoundingSphere(); g.add(m);
  });
  terminal(31.96291, 35.96073, 'مجمع رغدان', 'Raghadan Bus Terminal', 5);
  terminal(31.99455, 35.91909, 'مجمع الشمال', 'North Bus Terminal', 5);
  /* القرية الصينية في حدائق الحسين */
  spot(31.98455, 35.82759, L('حدائق الحسين — القرية الصينية', 'King Hussein Park'), 16, (g, x, z) => {
    let y = 0; for (let i = 0; i < 3; i++) { const w = 7 - i * 1.6; for (const s of [-1, 1]) for (const t of [-1, 1]) cyl(0.22, 0.22, 3, red, s * w * 0.4, y + 1.5, t * w * 0.4, g, 10); box(w * 0.66, 2.6, w * 0.66, white, 0, y + 1.3, 0, g); cyl(w * 0.3, w * 0.95, 1.1, std(0x1f6f4a, { roughness: 0.6 }), 0, y + 3.5, 0, g, 4).rotation.y = Math.PI / 4; y += 3.6; } cyl(0.05, 0.3, 1.6, gold, 0, y + 0.9, 0, g, 8); box(12, 0.3, 12, pale, 0, 0.15, 0, g); addSolid(x, z, 3, 3, 0);
  });
  /* برج الساعة الصغير في وسط البلد أمام المسجد الحسيني وسوق الخضرة */
  spot(31.95002, 35.93555, L('سوق الخضرة', 'Vegetable Souq'), 8, (g, x, z) => {
    for (let r = -1; r <= 1; r++) { const cl = [0xb3261e, 0x1d6e39, 0x1d4ed8][r + 1]; const aw = box(9, 0.14, 2.2, std(cl, { roughness: 0.8 }), 0, 2.9, r * 3.4, g); aw.rotation.x = 0.16; for (const s of [-4.3, 4.3]) cyl(0.06, 0.06, 2.9, steel, s, 1.45, r * 3.4 + 0.7, g, 6); box(8.6, 0.9, 1.2, old, 0, 0.45, r * 3.4 - 0.2, g); for (let i = 0; i < 40; i++) ball(0.13, std([0xc8261c, 0xf08a12, 0x3f8c2b, 0xf2c31c][(i + r + 4) % 4], { roughness: 0.6 }), -4 + (i % 20) * 0.42, 1 + (i / 20 | 0) * 0.02, r * 3.4 - 0.5 + (i / 20 | 0) * 0.5, g); addSolid(x, z + r * 3.4 - 0.2, 4.3, 0.6, 0); }
  });
}
