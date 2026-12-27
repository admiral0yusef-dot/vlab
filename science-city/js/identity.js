/* هوية شوارع عمّان: واجهات محال ولافتات وبلكونات ومكيفات وأسلاك وأسوار حجرية وأثاث شارع، بطابع مختلف لكل حي.
   إضافة فوق المدينة الموجودة فقط: لا تغيّر الخريطة ولا الشوارع ولا المباني ولا المعالم. أسماء المحال والمولات من خريطة OpenStreetMap (ODbL) كتابةً فقط بدون شعارات، وكل الرسوم مولّدة بالبرنامج. */
import { THREE, rng, canvasTex } from './core.js';
import { area } from './data.js';
import { SHOPLIST } from './shops.js';

/* ---------- الأحياء ---------- */
const ZONES = [['balad', 'balad', 430], ['balad', 'theatre', 300], ['balad', 'citadel', 220], ['rainbow', 'jabal', 260], ['jabal', 'c1', 320], ['jabal', 'c2', 330], ['jabal', 'c3', 330], ['weibdeh', 'weibdeh', 430], ['abdali', 'boulevard', 340], ['west', 'sweifieh', 560], ['west', 'khalda', 620], ['west', 'mecca', 420], ['west', 'gardens', 420], ['west', 'tlaa', 420], ['west', 'abdoun', 380]]
  .map(([k, id, r]) => { const a = area(id); return { k, x: a.x, z: a.z, r }; });
export function profileAt(x, z) { let best = 'res', bd = 1; for (const q of ZONES) { const d = Math.hypot(x - q.x, z - q.z) / q.r; if (d < bd) { bd = d; best = q.k; } } return best; }
/* cells: مجموعات اللافتات (0 البلد، 1 حارة، 2 مقاهي ومطاعم، 3 حديث) */
const PROF = {
  balad: { shop: 0.95, reach: 20, cells: [0, 0, 0, 1], awning: 0.75, balcony: 0.3, ac: 0.55, hang: 0.45, wires: true, flags: true, cafe: 0.05, tree: 0, bins: true },
  jabal: { shop: 0.3, reach: 10, cells: [1, 1, 2], awning: 0.45, balcony: 0.6, ac: 0.35, hang: 0.2, wires: true, cafe: 0.25, tree: 0.25, bins: true },
  rainbow: { shop: 0.9, reach: 18, cells: [2], awning: 0.85, balcony: 0.4, ac: 0.25, hang: 0.5, wires: false, cafe: 0.75, tree: 0.7, bins: true, flags: true },
  weibdeh: { shop: 0.25, reach: 7, cells: [1, 2], awning: 0.5, balcony: 0.6, ac: 0.35, hang: 0.25, wires: true, cafe: 0.3, tree: 0.55, bins: true, murals: 0.3 },
  abdali: { shop: 0.75, reach: 14, cells: [3], awning: 0.1, balcony: 0, ac: 0, hang: 0.1, wires: false, cafe: 0.4, tree: 0.4, bins: false, boards: true },
  west: { shop: 0.45, reach: 11, cells: [3, 3, 2], awning: 0.3, balcony: 0.4, ac: 0.5, hang: 0.2, wires: false, cafe: 0.12, tree: 0.15, bins: true, boards: true },
  res: { shop: 0.1, reach: 6, cells: [1], awning: 0.6, balcony: 0.45, ac: 0.45, hang: 0.15, wires: true, cafe: 0, tree: 0.08, bins: true }
};
/* أبراج العبدلي: زجاج وحجر مصقول */
export const modernGlass = (b) => b.lv >= 3 && (b.s * 389) % 1 < 0.4 && profileAt(b.x, b.z) === 'abdali';
/* تلوين الحجر حسب الحي */
export function facadeTint(b, c) {
  const k = profileAt(b.x, b.z), h = (b.s * 613) % 1;
  if (k === 'balad') { const q = 0.84 + h * 0.16; return [c[0] * q, c[1] * q * 0.98, c[2] * q * 0.95]; }
  if (k === 'weibdeh' && h < 0.28) return [[0.98, 0.8, 0.68], [0.8, 0.9, 0.86], [0.98, 0.9, 0.66], [0.86, 0.86, 0.95]][h * 14 | 0];
  if (k === 'abdali') return [0.96, 0.98, 1];
  return c;
}

/* ---------- لوحات مرسومة ---------- */
/* واجهات بلا اسم على الخريطة تأخذ كلمة تصف المحل فقط */
const GEN = [['عطارة', 'أقمشة', 'حلويات', 'بهارات', 'أحذية', 'هدايا', 'صرافة', 'مكتبة'], ['ميني ماركت', 'مخبز', 'صيدلية', 'خضار وفواكه', 'ملحمة', 'صالون حلاقة', 'قرطاسية', 'فلافل وحمص'], ['قهوة', 'مقهى', 'زيت وزعتر', 'كنافة', 'كتب', 'بوظة', 'عصائر', 'فخار'], ['أزياء', 'محمصة', 'صيدلية', 'موبايلات', 'مشاوي', 'أثاث', 'عيادة', 'نظارات']];
const SIGNS = GEN.map((row) => row.map((w) => [w]));
const BOARD = ['#7a1f1f', '#14532d', '#1e3a5f', '#5b3416', '#8a2c0d', '#365314', '#0f4c4c', '#3f2a56'];
function shopAtlas() {
  return canvasTex(2048, 1024, (g) => {
    g.textAlign = 'center'; g.textBaseline = 'middle';
    SIGNS.forEach((row, st) => row.forEach(([ar, sub], i) => {
      const r = rng(st * 31 + i * 7 + 2); g.save(); g.translate(i * 256, st * 256); g.beginPath(); g.rect(0, 0, 256, 256); g.clip();
      const f = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
      const col = BOARD[(i + st * 3) % 8], modern = st === 3;
      f(modern ? '#8f8b85' : '#d8c9a8', 0, 0, 256, 256);
      if (!modern) for (let y = 0, n = 0; y < 256; y += 18, n++) for (let x = -(n % 2) * 20; x < 256; x += 40) { f(`rgb(${205 + r() * 30 | 0},${188 + r() * 28 | 0},${152 + r() * 26 | 0})`, x + 1, y + 1, 38, 16); }
      /* اللوحة */
      f(modern ? '#15181d' : col, 8, 12, 240, 74); g.strokeStyle = modern ? '#cbd5e1' : '#e9d8a6'; g.lineWidth = modern ? 2 : 4; g.strokeRect(13, 17, 230, 64);
      g.fillStyle = modern ? '#fff' : '#fdf6e3'; g.direction = 'rtl'; g.font = '800 34px Cairo, Tahoma'; g.fillText(ar, 128, sub && sub !== '+' ? 40 : 50, sub === '+' ? 180 : 220);
      g.direction = 'ltr'; if (sub && sub !== '+') { g.font = '700 18px Arial'; g.fillStyle = modern ? '#93c5fd' : '#f5deb3'; g.fillText(sub, 128, 68, 216); }
      if (sub === '+' || (sub && sub.endsWith('+'))) { f('#16a34a', 20, 36, 30, 10); f('#16a34a', 30, 26, 10, 30); }
      /* الفتحة */
      f('#2a211a', 14, 98, 228, 158);
      const glass = g.createLinearGradient(0, 104, 0, 256); glass.addColorStop(0, modern ? '#9fc3d8' : '#54656f'); glass.addColorStop(1, modern ? '#31495a' : '#26323a'); g.fillStyle = glass; g.fillRect(20, 104, 216, 152);
      if (st === 0) { /* بضاعة على الباب وأباجور نصف مفتوح */
        for (let y = 104; y < 134; y += 7) { f('#9aa0a6', 20, y, 216, 6); f('#6b7178', 20, y + 5, 216, 2); }
        for (let k = 0; k < 30; k++) { f(`hsl(${r() * 360 | 0},70%,${38 + r() * 25 | 0}%)`, 24 + r() * 196, 140 + r() * 40, 8 + r() * 12, 26 + r() * 30); }
        for (let k = 0; k < 6; k++) { g.fillStyle = '#a98457'; g.beginPath(); g.ellipse(38 + k * 36, 236, 17, 20, 0, 0, 7); g.fill(); g.fillStyle = ['#c2410c', '#eab308', '#7c2d12', '#65a30d', '#b91c1c', '#d97706'][k]; g.beginPath(); g.ellipse(38 + k * 36, 220, 15, 7, 0, 0, 7); g.fill(); }
      } else {
        const goods = (i + st) % 4, dot = (c, x, y, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
        if (goods === 0) for (let s = 0; s < 3; s++) { f('rgba(255,240,205,.5)', 30, 150 + s * 30, 130, 3); for (let x = 34; x < 156; x += 15) f(`hsl(${r() * 360 | 0},35%,55%)`, x, 134 + s * 30 + r() * 4, 9, 15); }
        else if (goods === 1) for (let s = 0; s < 3; s++) { f('#7a5533', 30, 154 + s * 34, 134, 8); for (let x = 42; x < 160; x += 23) dot(['#d99a4e', '#c2410c', '#84a32a', '#e8b84a'][(s + i) % 4], x, 146 + s * 34, 11, 9); }
        else if (goods === 2) for (let x = 55; x < 160; x += 45) { const c = `hsl(${r() * 360 | 0},35%,42%)`; dot('#e7d3bf', x, 138, 9, 11); g.fillStyle = c; g.beginPath(); g.moveTo(x - 17, 152); g.lineTo(x + 17, 152); g.lineTo(x + 22, 226); g.lineTo(x - 22, 226); g.fill(); f('#4b5563', x - 2, 226, 4, 30); }
        else for (let x = 58; x < 160; x += 62) { f('#f2c14e', x - 1, 104, 2, 26); dot('#fde68a', x, 136, 14, 8); dot('#8a5a2b', x, 208, 24, 7); f('#4b3522', x - 2, 208, 4, 44); f('#8a5a2b', x - 32, 196, 8, 56); f('#8a5a2b', x + 24, 196, 8, 56); }
        f(modern ? '#1f2937' : '#5b3a22', 172, 112, 56, 144); f('rgba(180,215,235,.55)', 178, 120, 44, 96); f('#f2c14e', 180, 190, 5, 18);
      }
      g.fillStyle = 'rgba(255,255,255,.13)'; g.beginPath(); g.moveTo(30, 104); g.lineTo(90, 104); g.lineTo(40, 250); g.lineTo(20, 250); g.fill();
      g.restore();
    }));
  });
}
/* لوحات عمودية بارزة */
const HANG = [['صيدلية', '#15803d'], ['قهوة', '#5b3416'], ['مطعم', '#b91c1c'], ['حلاق', '#1d4ed8'], ['مخبز', '#b45309'], ['فندق', '#4c1d95'], ['P', '#1d4ed8'], ['صرافة', '#0f766e']];
const hangAtlas = () => canvasTex(1024, 256, (g) => HANG.forEach(([t, c], i) => { const x = i * 128; g.fillStyle = c; g.fillRect(x, 0, 128, 256); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(x + 7, 7, 114, 242); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.font = `900 ${t === 'P' ? 110 : 38}px Cairo, Tahoma`; g.fillText(t, x + 64, t === 'P' ? 135 : 128, 104); if (i === 0) { g.fillRect(x + 40, 44, 48, 16); g.fillRect(x + 56, 28, 16, 48); } }));
const BOARDS = [['حصص أونلاين', 'توجيهي الأردن', '#0f2a4a'], ['المختبر الافتراضي', 'vlabjo.com', '#065f46'], ['زيت زيتون الجبل', 'من أرضنا لسفرتك', '#3f6212'], ['ماء الينابيع', 'اشرب كفاية كل يوم', '#075985']];
const boardAtlas = () => canvasTex(1024, 512, (g) => BOARDS.forEach(([a, b, c], i) => { const x = (i % 2) * 512, y = (i >> 1) * 256, gr = g.createLinearGradient(x, y, x + 512, y + 256); gr.addColorStop(0, c); gr.addColorStop(1, '#111827'); g.fillStyle = gr; g.fillRect(x, y, 512, 256); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.font = '900 60px Cairo, Tahoma'; g.fillText(a, x + 256, y + 100, 470); g.fillStyle = '#fde68a'; g.font = '700 34px Cairo, Tahoma'; g.fillText(b, x + 256, y + 182, 470); }));
const railTex = () => canvasTex(256, 64, (g) => { g.clearRect(0, 0, 256, 64); g.fillStyle = '#23262c'; g.fillRect(0, 0, 256, 7); g.fillRect(0, 56, 256, 8); for (let x = 2; x < 256; x += 21) g.fillRect(x, 0, 5, 64); g.strokeStyle = '#23262c'; g.lineWidth = 3; for (let x = 24; x < 256; x += 42) { g.beginPath(); g.arc(x, 32, 9, 0, 7); g.stroke(); } });
const stoneTex = () => canvasTex(256, 256, (g) => { const r = rng(41); g.fillStyle = '#8d8272'; g.fillRect(0, 0, 256, 256); for (let y = 0, n = 0; y < 256; y += 32, n++) for (let x = -(n % 2) * 24; x < 256;) { const w = 34 + r() * 40, v = 190 + r() * 45 | 0; g.fillStyle = `rgb(${v},${v - 14},${v - 40})`; g.fillRect(x + 2, y + 2, w - 3, 29); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 4, y + 4, w - 8, 3); x += w; } }, true);
const muralTex = () => canvasTex(1024, 256, (g) => ['عمّان', 'أهلاً', 'اللويبدة', 'سلام'].forEach((word, i) => { const r = rng(61 + i), x = i * 256; g.save(); g.translate(x, 0); g.beginPath(); g.rect(0, 0, 256, 256); g.clip(); g.fillStyle = ['#0e7490', '#be123c', '#a16207', '#4338ca'][i]; g.fillRect(0, 0, 256, 256); for (let k = 0; k < 26; k++) { g.fillStyle = ['#fbbf24', '#f97316', '#34d399', '#f8fafc', '#fb7185', '#38bdf8'][k % 6]; g.globalAlpha = 0.75; g.beginPath(); if (k % 2) g.arc(r() * 256, r() * 256, 10 + r() * 34, 0, 7); else { const a = r() * 256, b = r() * 256; g.moveTo(a, b); g.lineTo(a + 30 + r() * 50, b + 10); g.lineTo(a + 10, b + 30 + r() * 50); } g.fill(); } g.globalAlpha = 1; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.font = '900 72px Cairo, Tahoma'; g.lineWidth = 10; g.strokeStyle = '#111827'; g.strokeText(word, 128, 140, 236); g.fillStyle = '#fff'; g.fillText(word, 128, 140, 236); g.restore(); }));
const flagTex = () => canvasTex(192, 128, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 192, 43); g.fillStyle = '#fff'; g.fillRect(0, 43, 192, 42); g.fillStyle = '#007a3d'; g.fillRect(0, 85, 192, 43); g.fillStyle = '#ce1126'; g.beginPath(); g.moveTo(0, 0); g.lineTo(96, 64); g.lineTo(0, 128); g.fill(); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832 - 1.5708, q = i % 2 ? 7 : 14; g.lineTo(32 + Math.cos(a) * q, 64 + Math.sin(a) * q); } g.fill(); });

/* ---------- قطع الأثاث: دمج صناديق ملوّنة في شكل واحد يتكرر ---------- */
function solid(parts) {
  const pos = [], nor = [], col = [], c = new THREE.Color();
  for (const [geo, hex, x, y, z, ry] of parts) { const q = geo.index ? geo.toNonIndexed() : geo; if (ry) q.rotateY(ry); q.translate(x, y, z); c.set(hex); const p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(c.r, c.g, c.b); } q.dispose(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeBoundingSphere(); return g;
}
const bx = (w, h, d) => new THREE.BoxGeometry(w, h, d), cy = (a, b, h, n) => new THREE.CylinderGeometry(a, b, h, n || 6);
/* مارّة واقفون: يعطون الرصيف حياة دون حساب حركة */
const person = (low_, top_, head) => solid([[bx(0.13, 0.82, 0.16), low_, -0.09, 0.41, 0], [bx(0.13, 0.82, 0.16), low_, 0.09, 0.41, 0], [cy(0.17, 0.2, 0.66, 8), top_, 0, 1.14, 0], [bx(0.09, 0.6, 0.11), top_, -0.25, 1.12, 0], [bx(0.09, 0.6, 0.11), top_, 0.25, 1.12, 0], [new THREE.SphereGeometry(0.13, 6, 4), '#c89a75', 0, 1.62, 0], [new THREE.SphereGeometry(0.14, 6, 3, 0, 6.2832, 0, 1.5), head, 0, 1.64, 0]]);
function furniture() {
  const chair = (s) => [[bx(0.42, 0.06, 0.42), '#8a5a2b', s * 0.68, 0.46, 0], [bx(0.06, 0.5, 0.42), '#8a5a2b', s * 0.87, 0.73, 0], [bx(0.36, 0.46, 0.36), '#3b2a1a', s * 0.68, 0.23, 0]];
  return {
    rack: solid([[bx(1.5, 0.05, 0.05), '#334155', 0, 1.55, 0], [bx(0.05, 1.55, 0.05), '#334155', -0.72, 0.77, 0], [bx(0.05, 1.55, 0.05), '#334155', 0.72, 0.77, 0], ...['#b91c1c', '#f8fafc', '#1d4ed8', '#111827', '#d97706', '#0f766e'].map((c, i) => [bx(0.17, 0.75, 0.42), c, -0.55 + i * 0.22, 1.12, 0])]),
    crates: solid([...['#ea580c', '#16a34a', '#dc2626'].flatMap((c, i) => [[bx(0.55, 0.32, 0.45), '#a9804c', -0.6 + i * 0.6, 0.45, 0], [bx(0.5, 0.14, 0.4), c, -0.6 + i * 0.6, 0.66, 0]]), [bx(1.8, 0.28, 0.5), '#6b4f33', 0, 0.14, 0]]),
    sacks: solid([...['#c2410c', '#eab308', '#7c2d12', '#65a30d'].flatMap((c, i) => [[cy(0.23, 0.2, 0.46, 8), '#d9c7a0', -0.72 + i * 0.48, 0.23, 0], [cy(0.02, 0.2, 0.2, 8), c, -0.72 + i * 0.48, 0.56, 0]])]),
    man: person('#1f2937', '#3b82f6', '#2a1a10'), thobe: person('#e9e6dc', '#f4f2ea', '#c8102e'), woman: person('#111827', '#1f2430', '#6d4c6e'), youth: person('#374151', '#b91c1c', '#111111'),
    cafe: solid([[cy(0.42, 0.42, 0.05, 12), '#e7e2d6', 0, 0.74, 0], [cy(0.04, 0.04, 0.72), '#334155', 0, 0.36, 0], [cy(0.24, 0.26, 0.04), '#334155', 0, 0.02, 0], [cy(0.05, 0.04, 0.1), '#b45309', 0.14, 0.82, 0.05], ...chair(1), ...chair(-1)]),
    bin: solid([[bx(1.15, 0.85, 0.75), '#2f7d46', 0, 0.62, 0], [bx(1.22, 0.14, 0.82), '#1f5a31', 0, 1.1, 0], [cy(0.11, 0.11, 0.1), '#111111', -0.42, 0.11, 0.3], [cy(0.11, 0.11, 0.1), '#111111', 0.42, 0.11, 0.3], [cy(0.11, 0.11, 0.1), '#111111', -0.42, 0.11, -0.3], [cy(0.11, 0.11, 0.1), '#111111', 0.42, 0.11, -0.3]]),
    cabinet: solid([[bx(0.9, 1.15, 0.38), '#9aa3a8', 0, 0.62, 0], [bx(0.96, 0.08, 0.44), '#6b7378', 0, 1.23, 0], [bx(0.02, 1.0, 0.39), '#5b6368', 0, 0.62, 0]]),
    ac: solid([[bx(0.85, 0.55, 0.3), '#e8eaec', 0, 0, 0], [cy(0.19, 0.19, 0.02, 8).rotateX(Math.PI / 2), '#475569', -0.17, 0, 0.155], [bx(0.22, 0.36, 0.02), '#cbd5e1', 0.24, 0, 0.155], [bx(0.9, 0.04, 0.34), '#64748b', 0, -0.3, 0]]),
    dish: solid([[new THREE.SphereGeometry(0.55, 10, 4, 0, 6.2832, 0, 0.9).rotateX(-2.1), '#e5e7eb', 0, 0.95, 0], [cy(0.04, 0.04, 0.6), '#6b7280', 0, 0.3, 0]]),
    wpole: solid([[cy(0.1, 0.15, 7.4), '#6f6458', 0, 3.7, 0], [bx(1.3, 0.1, 0.12), '#4b443c', 0, 7.1, 0], [bx(0.3, 0.45, 0.22), '#30343a', 0.14, 5.4, 0]]),
    bus: solid([[bx(3.6, 0.12, 1.5), '#1f4e79', 0, 2.55, 0], [bx(0.1, 2.5, 0.1), '#475569', -1.7, 1.27, -0.65], [bx(0.1, 2.5, 0.1), '#475569', 1.7, 1.27, -0.65], [bx(0.1, 2.5, 0.1), '#475569', -1.7, 1.27, 0.65], [bx(0.1, 2.5, 0.1), '#475569', 1.7, 1.27, 0.65], [bx(3.4, 1.5, 0.05), '#8fb8cf', 0, 1.35, -0.68], [bx(2.6, 0.1, 0.45), '#8a5a2b', 0, 0.5, -0.35]])
  };
}

/* ---------- بناء هوية قطعة من المدينة ---------- */
/* لوحات الأسماء الحقيقية: أطلس لكل قطعة من المدينة */
const CAT = { food: '#9f1d1d', cafe: '#4a2c17', market: '#166534', pharm: '#0f766e', bank: '#12366b', wear: '#3b1d5e', hotel: '#1f2a44', bake: '#a14a0c', shop: '#1d4e89', mall: '#0b1530' };
/* رموز عامة لنوع المحل (من رسمنا، وليست شعارات تجارية) */
function icon(g, cat, col) {
  g.save(); g.translate(46, 48); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); g.fillStyle = g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round';
  const f = (x, y, w, h) => g.fillRect(x, y, w, h), path = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); }, ring = (x, y, r, a, b) => { g.beginPath(); g.arc(x, y, r, a || 0, b === undefined ? 7 : b); g.stroke(); };
  if (cat === 'pharm') { g.fillStyle = '#16a34a'; f(-7, -19, 14, 38); f(-19, -7, 38, 14); }
  else if (cat === 'cafe') { f(-15, -4, 24, 19); ring(12, 4, 7, -1.6, 1.6); for (const x of [-9, 1]) { path([[x, -10], [x + 4, -15], [x, -20]]); g.stroke(); } }
  else if (cat === 'food') { for (const x of [-13, -8, -3]) f(x, -18, 2.6, 13); f(-13, -7, 12.6, 4); f(-9, -5, 5, 23); g.beginPath(); g.ellipse(10, -9, 6, 10, 0, 0, 7); g.fill(); f(8, -2, 4.5, 20); }
  else if (cat === 'bake') { g.beginPath(); g.ellipse(0, 3, 20, 13, 0, 0, 7); g.fill(); g.strokeStyle = '#fff'; for (const x of [-9, 0, 9]) { path([[x - 3, -6], [x + 3, 4]]); g.stroke(); } }
  else if (cat === 'market') { path([[-18, -8], [18, -8], [13, 15], [-13, 15]]); g.fill(); ring(0, -8, 10, 3.14, 6.28); }
  else if (cat === 'wear') { path([[0, -8], [18, 8], [-18, 8], [0, -8]]); g.stroke(); ring(0, -13, 5, 3.6, 7.6); }
  else if (cat === 'bank') { path([[-19, -7], [0, -19], [19, -7]]); g.fill(); for (const x of [-14, -3, 8]) f(x, -4, 6, 16); f(-19, 14, 38, 5); }
  else if (cat === 'hotel') { f(-19, -10, 5, 27); f(-19, 4, 38, 7); f(14, 4, 5, 13); g.beginPath(); g.arc(-7, -2, 5, 0, 7); g.fill(); f(0, -5, 17, 8); }
  else { f(-17, -4, 34, 21); path([[-20, -4], [-15, -17], [15, -17], [20, -4]]); g.fill(); g.fillStyle = '#fff'; f(-6, 3, 12, 14); }
  g.restore();
}
const WANT = { food: 3, cafe: 3, hotel: 3, bank: 0, market: 1, bake: 1, wear: 2, pharm: 0, shop: 0 };
function nameAtlas(list, low) {
  const cw = low ? 256 : 384, ch = low ? 64 : 96, cols = 4, rows = Math.max(1, Math.ceil(list.length / cols));
  return canvasTex(cols * cw, rows * ch, (g) => {
    g.textAlign = 'center'; g.textBaseline = 'middle';
    list.forEach(([ar, en, cat], i) => {
      g.save(); g.translate((i % cols) * cw, (i / cols | 0) * ch); g.scale(cw / 384, ch / 96);
      const light = cat !== 'mall' && (i * 7) % 5 === 0;
      g.fillStyle = light ? '#f8f4e9' : CAT[cat] || CAT.shop; g.fillRect(0, 0, 384, 96);
      g.strokeStyle = light ? CAT[cat] || CAT.shop : '#f1d58a'; g.lineWidth = 6; g.strokeRect(5, 5, 374, 86);
      g.fillStyle = light ? CAT[cat] || CAT.shop : '#fff';
      const two = ar && en; /* Arial للاتيني */
      icon(g, cat, CAT[cat] || CAT.shop); g.fillStyle = light ? CAT[cat] || CAT.shop : '#fff';
      g.direction = ar ? 'rtl' : 'ltr'; g.font = `900 ${two ? 44 : 50}px ${ar ? 'Cairo, Tahoma' : 'Arial, sans-serif'}`; g.fillText(ar || en, 230, two ? 37 : 51, 278);
      if (two) { g.direction = 'ltr'; g.font = '700 22px Arial'; g.fillStyle = light ? '#57534e' : '#fde9b0'; g.fillText(en.toUpperCase(), 230, 74, 272); }
      g.restore();
    });
  });
}
const SHOPLIST_KEYS = new Set(SHOPLIST.map((s) => s[2] + s[3]));
export function makeIdentity(env) {
  const { Builder, terrainH, nearestRoad, roadDist, free, addSolid, addObst, low } = env;
  const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 0.75 }, o));
  const lit = (map, o) => std(Object.assign({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0 }, o));
  const M = {
    shop: lit(shopAtlas(), { roughness: 0.55 }), hang: lit(hangAtlas(), {}), board: lit(boardAtlas(), {}),
    cloth: std({ side: THREE.DoubleSide, roughness: 0.95 }), stone: std({ roughness: 0.9 }), rail: std({ map: railTex(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.4 }),
    wall: std({ map: stoneTex(), side: THREE.DoubleSide, roughness: 0.95 }), mural: std({ map: muralTex(), roughness: 0.9 }), flag: std({ map: flagTex(), side: THREE.DoubleSide }),
    prop: std({ roughness: 0.65 }), wire: new THREE.LineBasicMaterial({ color: 0x1b1d21 })
  };
  if (document.fonts) Promise.all([800, 900, 700].map((w) => document.fonts.load(w + ' 34px Cairo', 'عمّان'))).then(() => { for (const [m, make] of [[M.shop, shopAtlas], [M.hang, hangAtlas], [M.board, boardAtlas], [M.mural, muralTex]]) { const old = m.map, t = make(); m.map = t; if (m.emissiveMap) m.emissiveMap = t; old.dispose(); } }).catch(() => {});
  const F = furniture(), shared = new Set(Object.values(F)), walled = new Set(), o = new THREE.Object3D();
  const AWN = [[0.72, 0.13, 0.12], [0.1, 0.38, 0.26], [0.12, 0.25, 0.52], [0.78, 0.48, 0.1], [0.42, 0.2, 0.12]], CREAM = [0.96, 0.93, 0.85];

  /* واجهة المبنى المطلة على أقرب شارع */
  function face(b) {
    const r = nearestRoad(b.x, b.z); if (!r) return null;
    const tx = r.x - b.x, tz = r.z - b.z, C = Math.cos(b.a), S = Math.sin(b.a); let best = null, bd = -1e9;
    for (const [nx, nz, half, w] of [[C, -S, b.w / 2, b.d], [-C, S, b.w / 2, b.d], [S, C, b.d / 2, b.w], [-S, -C, b.d / 2, b.w]]) { const k = nx * tx + nz * tz; if (k > bd) { bd = k; best = { nx, nz, half, w }; } }
    best.gap = bd - best.half - r.e.w / 2; best.ux = best.nz; best.uz = -best.nx; return best;
  }
  /* مستطيل على الواجهة: u أفقياً من منتصفها، f بروزاً عنها */
  const pt = (b, fc, u, f, y) => [b.x + fc.nx * (fc.half + f) + fc.ux * u, y, b.z + fc.nz * (fc.half + f) + fc.uz * u];
  const panel = (B, b, fc, u0, u1, y0, y1, f, uv, c, k) => B.quad(pt(b, fc, u0, f, y0), pt(b, fc, u1, f, y0), pt(b, fc, u1, f, y1), pt(b, fc, u0, f, y1), fc.nx, 0, fc.nz, uv[0], uv[1], uv[2], uv[3], c[0], c[1], c[2], k === undefined ? 1 : k);
  const WHITE = [1, 1, 1];

  return {
    mats: [M.shop, M.hang, M.board],
    shared,
    /* يعيد {group, shops: المباني التي أخذت واجهة محل} */
    build(t, tree) {
      const g = new THREE.Group(), R = rng(t.j * 389 + t.i * 53 + 11), shops = new Set();
      const B = {}; for (const k of ['shop', 'hang', 'board', 'cloth', 'stone', 'rail', 'wall', 'mural', 'flag']) B[k] = Builder();
      const P = { man: [], thobe: [], woman: [], youth: [], rack: [], crates: [], sacks: [], cafe: [], bin: [], cabinet: [], ac: [], dish: [], wpole: [], bus: [] }, wires = [];
      let nBal = 0, nAc = 0;
      /* كل محل على الخريطة داخل هذه القطعة يأخذ أقرب واجهة فيها مكان */
      const faces = new Map(), named = new Map(), entries = [], keys = new Map(), signs = Builder(), quads = [];
      for (const b of t.b) { if (Math.min(b.w, b.d) < 3.5) continue; const fc = face(b); if (fc) faces.set(b, fc); }
      const cap = (b, fc) => Math.max(1, Math.round(fc.w / 3.6)) * (b.h > 6 ? 2 : 1);
      const local = SHOPLIST.filter((s) => Math.abs(s[0] - t.cx) <= 100 && Math.abs(s[1] - t.cz) <= 100).sort((a, b) => (b[4] === 'mall') - (a[4] === 'mall'));
      for (const s of local) {
        let best = null, bd = 60;
        for (const [b, fc] of faces) { if (fc.gap < -0.5 || fc.gap > 26 || (named.get(b) || []).length >= cap(b, fc)) continue; const d = Math.hypot(b.x + fc.nx * fc.half - s[0], b.z + fc.nz * fc.half - s[1]) - (s[4] === 'mall' ? fc.w : 0); if (d < bd) { bd = d; best = b; } }
        if (best) { if (!named.has(best)) named.set(best, []); named.get(best).push(s); }
      }
      const entry = (ar, en, cat) => { const k = ar + '|' + en + '|' + cat; if (!keys.has(k)) { keys.set(k, entries.length); entries.push([ar, en, cat]); } return keys.get(k); };
      const signAt = (b, fc, u0, u1, y0, y1, f, idx) => quads.push([b, fc, u0, u1, y0, y1, f, idx]);
      const CATS = ['shop', 'market', 'cafe', 'wear'];
      for (const b of t.b) {
        const key = profileAt(b.x, b.z), p = PROF[key], fc = faces.get(b), h = R(); if (!fc || Math.min(b.w, b.d) < 3.5) continue;
        const glass = key === 'abdali' && modernGlass(b); const mine = named.get(b), near = fc.gap > -0.5 && fc.gap < p.reach, shop = !!mine || ((b.shop || (near && h < p.shop)) && near);
        const n = Math.max(1, Math.round(fc.w / 2.5)), col = fc.w / n, fh = b.h / Math.max(1, b.lv);
        if (shop) {
          shops.add(b); const m = Math.max(1, Math.round(fc.w / 3.6)), sw = fc.w / m, first = R() * 8 | 0, st0 = R() * p.cells.length | 0;
          for (let i = 0; i < m; i++) {
            const u0 = -fc.w / 2 + i * sw, st = p.cells[(st0 + (i >> 1)) % p.cells.length], c = (first + i * 3) % 8, v1 = 1 - st / 4;
            /* المحل على مستوى الرصيف حتى لو كانت الأرض مائلة */
            const gp = pt(b, fc, u0 + sw / 2, 0.8, 0), yb = Math.max(b.y, Math.min(terrainH(gp[0], gp[2]) + 0.15, b.y + b.h - 3.2));
            const real = mine && mine[i] && mine[i][4] !== 'mall' ? mine[i] : null;
            /* بضاعة الواجهة تناسب نوع المحل الحقيقي */
            const wc = real ? ((WANT[real[4]] - st + 4) % 4) + (c & 4) : c;
            panel(B.shop, b, fc, u0 + 0.05, u0 + sw - 0.05, yb - 0.1, yb + 3.2, 0.14, [wc / 8, v1 - 0.25, (wc + 1) / 8, v1], WHITE, 0.82);
            signAt(b, fc, u0 + 0.06, u0 + sw - 0.06, yb + 2.1, yb + 3.18, 0.2, real ? entry(real[2], real[3], real[4]) : entry(GEN[st][c], '', CATS[st]));
            const up = mine && b.h > 6 && mine[m + i];
            if (up) signAt(b, fc, u0 + 0.06, u0 + sw - 0.06, yb + 3.4, yb + 4.45, 0.24, entry(up[2], up[3], up[4]));
            /* بضاعة على الرصيف أمام محلات البلد */
            if (!low && (key === 'balad' || key === 'rainbow' || key === 'jabal') && fc.gap > 0.6 && R() < (key === 'balad' ? 0.6 : 0.25)) { const q = pt(b, fc, u0 + sw / 2, Math.min(0.75, fc.gap * 0.5), 0); if (roadDist(q[0], q[2]) > 0.35) P[['rack', 'crates', 'sacks'][R() * 3 | 0]].push([q[0], terrainH(q[0], q[2]) + 0.17, q[2], Math.atan2(fc.nx, fc.nz), 1]); }
            if (R() < p.awning) { const col2 = AWN[R() * AWN.length | 0], stripes = 6, aw = (sw - 0.4) / stripes; for (let k = 0; k < stripes; k++) { const a0 = u0 + 0.2 + k * aw, c2 = k % 2 ? CREAM : col2; B.cloth.quad(pt(b, fc, a0, 0.85, yb + 1.9), pt(b, fc, a0 + aw, 0.85, yb + 1.9), pt(b, fc, a0 + aw, 0.14, yb + 2.1), pt(b, fc, a0, 0.14, yb + 2.1), fc.nx * 0.4, 0.9, fc.nz * 0.4, 0, 0, 1, 1, c2[0], c2[1], c2[2]); panel(B.cloth, b, fc, a0, a0 + aw, yb + 1.76, yb + 1.9, 0.85, [0, 0, 1, 1], c2); } }
            if (!up && R() < p.hang) { const hi = st === 1 && c === 2 ? 0 : st === 2 ? (R() < 0.5 ? 1 : 2) : [1, 2, 3, 4, 5, 7][R() * 6 | 0], u = u0 + 0.25, y = yb + 3.35; for (const [f0, f1, d] of [[0.15, 0.95, -1], [0.95, 0.15, 1]]) B.hang.quad(pt(b, fc, u + d * 0.02, f0, y), pt(b, fc, u + d * 0.02, f1, y), pt(b, fc, u + d * 0.02, f1, y + 1.6), pt(b, fc, u + d * 0.02, f0, y + 1.6), d * fc.ux, 0, d * fc.uz, hi / 8, 0, (hi + 1) / 8, 1, 1, 1, 1); }
          }
          const mall = mine && mine.find((s) => s[4] === 'mall');
          if (mall) { const w = Math.min(fc.w * 0.94, 16) / 2, y = Math.max(b.y + 5, b.y + b.h - 3.2); signAt(b, fc, -w, w, y, y + w * 0.5, 0.95, entry(mall[2], mall[3], 'mall')); }
          /* طاولات على الرصيف */
          if (!low && R() < p.cafe && fc.gap > 0.8) for (const u of [-fc.w * 0.22, fc.w * 0.22]) { const q = pt(b, fc, u, Math.min(1.1, fc.gap * 0.7), 0); if (roadDist(q[0], q[2]) > 0.5) P.cafe.push([q[0], terrainH(q[0], q[2]) + 0.2, q[2], Math.atan2(fc.nx, fc.nz), 1]); }
        }
        /* بلكونات ومكيفات فوق الطابق الأرضي */
        if (!glass && b.lv > 1 && b.lv < 9 && fc.gap < 20) {
          const bal = R() < p.balcony;
          for (let f = mine && mine.length > Math.round(fc.w / 3.6) ? 2 : 1; f < Math.min(b.lv, 5); f++) for (let i = 0; i < n; i++) {
            const uc = -fc.w / 2 + (i + 0.5) * col, sill = b.y + f * fh + fh * 0.19;
            if (bal && i % 2 === (b.s * 10 | 0) % 2 && nBal < (low ? 90 : 360)) {
              nBal++; const w = Math.min(col * 0.9, 2.3) / 2, c = [0.86, 0.8, 0.66];
              panel(B.stone, b, fc, uc - w, uc + w, sill - 0.16, sill, 0.85, [0, 0, 1, 1], c);
              B.stone.quad(pt(b, fc, uc - w, 0.85, sill), pt(b, fc, uc + w, 0.85, sill), pt(b, fc, uc + w, 0, sill), pt(b, fc, uc - w, 0, sill), 0, 1, 0, 0, 0, 1, 1, c[0], c[1], c[2]);
              panel(B.rail, b, fc, uc - w, uc + w, sill, sill + 0.95, 0.83, [0, 0, w * 1.1, 1], WHITE);
              for (const s of [-1, 1]) B.rail.quad(pt(b, fc, uc + s * w, 0, sill), pt(b, fc, uc + s * w, 0.83, sill), pt(b, fc, uc + s * w, 0.83, sill + 0.95), pt(b, fc, uc + s * w, 0, sill + 0.95), s * fc.ux, 0, s * fc.uz, 0, 0, 0.4, 1, 1, 1, 1);
            } else if (!low && nAc < 160 && R() < p.ac * 0.22) { nAc++; const q = pt(b, fc, uc + col * 0.18, 0.19, sill - 0.45); P.ac.push([q[0], q[1], q[2], Math.atan2(fc.nx, fc.nz), 1]); }
          }
        }
        if (!low && b.lv < 7 && R() < 0.6 * (key === 'abdali' ? 0.05 : 0.4)) { const C = Math.cos(b.a), S = Math.sin(b.a), u = b.w * 0.3, v = b.d * 0.28; P.dish.push([b.x + u * C + v * S, b.y + b.h, b.z - u * S + v * C, R() * 0.8 - 0.4, 1]); }
        /* جدارية على جانب المبنى */
        if (p.murals && !shop && fc.gap < 7 && R() < p.murals) { const c = R() * 4 | 0, w = Math.min(fc.w * 0.8, 5) / 2; panel(B.mural, b, fc, -w, w, b.y + 0.1, b.y + Math.min(3, b.h - 0.3), 0.2, [c / 4, 0, (c + 1) / 4, 1], WHITE); shops.add(b); }
      }
      let nb = 0, nbus = 0, nPpl = 0;
      const PEOPLE = { balad: 0.9, rainbow: 0.6, jabal: 0.25, weibdeh: 0.2, abdali: 0.35, west: 0.15, res: 0.05 };
      for (const e of t.e) {
        if (e.el || e.tunnel || e.c === 4 || e.len < 8) continue;
        { const key_ = profileAt(e.a.x, e.a.z), dx_ = (e.b.x - e.a.x) / e.len, dz_ = (e.b.z - e.a.z) / e.len, sw_ = e.c <= 3 ? 1.9 : 1.1;
          for (let s = 3; s < e.len - 2 && nPpl < (low ? 0 : 90); s += 3.5) { if (R() > PEOPLE[key_] * 0.55) continue; const q = R() < 0.5 ? 1 : -1, off = q * (e.w / 2 + sw_ * (0.35 + R() * 0.5)), x = e.a.x + dx_ * s - dz_ * off, z = e.a.z + dz_ * s + dx_ * off; if (roadDist(x, z) < 0.35 || !free(x, z, 0.35)) continue; nPpl++; const k = ['man', 'man', 'thobe', 'woman', 'youth'][R() * 5 | 0]; P[k].push([x, terrainH(x, z) + 0.17, z, Math.atan2(dx_, dz_) + (R() < 0.5 ? 0 : Math.PI) + R() - 0.5, 0.95 + R() * 0.12]); } }
        const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, ry = Math.atan2(dx, dz), main = e.c <= 3, sw = main ? 1.9 : 1.1;
        const at = (s, off) => [e.a.x + dx * s - dz * off, e.a.z + dz * s + dx * off];
        const key = profileAt(e.a.x, e.a.z), p = PROF[key];
        /* أسوار حجرية حيث ترتفع الأرض خلف الرصيف */
        for (const q of [-1, 1]) for (let s = 2; s + 4 <= e.len - 2; s += 4) {
          const off = q * (e.w / 2 + sw + 0.35), [x0, z0] = at(s, off), [x1, z1] = at(s + 4, off), [ox, oz] = at(s + 2, off + q * 4), [mx, mz] = at(s + 2, off);
          const rise = terrainH(ox, oz) - terrainH(mx, mz); if (rise < 0.7 || !free(mx, mz, 0.25) || roadDist(mx, mz) < sw * 0.8 || roadDist(x0, z0) < 0.6 || roadDist(x1, z1) < 0.6) continue;
          const H = Math.min(2.6, rise + 0.35), y0 = terrainH(x0, z0), y1 = terrainH(x1, z1), mural = p.murals && R() < 0.2 && H > 1.6, c = R() * 4 | 0;
          (mural ? B.mural : B.wall).quad([x0, y0 - 0.2, z0], [x1, y1 - 0.2, z1], [x1, y1 + H, z1], [x0, y0 + H, z0], q * dz, 0, -q * dx, mural ? c / 4 : 0, 0, mural ? (c + 1) / 4 : 2, mural ? 1 : H / 2, 0.95, 0.93, 0.88);
          B.stone.quad([x0, y0 + H, z0], [x1, y1 + H, z1], [x1 - dz * q * 0.3, y1 + H, z1 + dx * q * 0.3], [x0 - dz * q * 0.3, y0 + H, z0 + dx * q * 0.3], 0, 1, 0, 0, 0, 1, 1, 0.82, 0.76, 0.64);
          const wk = (mx * 2 | 0) + ',' + (mz * 2 | 0); if (!walled.has(wk)) { walled.add(wk); addSolid((x0 + x1) / 2 - dz * q * 0.15, (z0 + z1) / 2 + dx * q * 0.15, 0.18, 2, ry); }
        }
        /* أعمدة وأسلاك الكهرباء في الأحياء القديمة */
        if (p.wires && (e.c === 5 || e.c === 3) && e.len > 20) {
          const off = -(e.w / 2 + sw * 0.75) * (e.one ? 1 : (e.a.i % 2 ? 1 : -1)); let prev = null;
          for (let s = 3; s < e.len - 2; s += Math.max(12, Math.min(26, e.len - 7))) {
            const [x, z] = at(s, off); if (roadDist(x, z) < 0.3 || !free(x, z, 0.4)) { prev = null; continue; }
            const y = terrainH(x, z); P.wpole.push([x, y, z, ry, 1]); addObst(t, { kind: 'pole', x, y, z, r: 0.16 });
            if (prev) for (const [side, top] of [[-0.55, 7.15], [0.55, 7.15], [0, 6.1]]) { const ax = -dz * side, az = dx * side; let last = [prev[0] + ax, prev[1] + top, prev[2] + az]; for (let k = 1; k <= 6; k++) { const f = k / 6, nxt = [prev[0] + (x - prev[0]) * f + ax, prev[1] + (y - prev[1]) * f + top - Math.sin(Math.PI * f) * 0.45, prev[2] + (z - prev[2]) * f + az]; wires.push(...last, ...nxt); last = nxt; } }
            prev = [x, y, z];
          }
        }
        /* حاويات وخزائن كهرباء وأعلام وأشجار رصيف ومواقف باصات ولوحات إعلانية */
        const spot = (s, q, extra) => { const [x, z] = at(s, q * (e.w / 2 + extra)); return roadDist(x, z) > 0.25 && free(x, z, 0.6) ? [x, terrainH(x, z), z] : null; };
        if (p.bins && e.len > 16 && R() < 0.22) { const q = R() < 0.5 ? 1 : -1, v = spot(e.len * (0.25 + R() * 0.5), q, 0.55); if (v) { P.bin.push([v[0], v[1] + 0.16, v[2], ry + Math.PI / 2, 1]); addObst(t, { kind: 'pole', x: v[0], y: v[1], z: v[2], r: 0.55 }); } }
        if (e.len > 14 && R() < 0.14) { const q = R() < 0.5 ? 1 : -1, v = spot(e.len * R(), q, sw - 0.1); if (v) P.cabinet.push([v[0], v[1] + 0.16, v[2], ry + Math.PI / 2, 1]); }
        if (!low && p.tree && e.c <= 5 && tree) for (let s = 6; s < e.len - 4; s += 9) { if (R() > p.tree * 0.6) continue; const q = R() < 0.5 ? 1 : -1, v = spot(s, q, sw * 0.8); if (v) tree(v, 0.42 + R() * 0.18, R() * 6); }
        if (main && p.flags && e.len > 18 && R() < 0.5) { const q = R() < 0.5 ? 1 : -1, v = spot(e.len / 2, q, sw * 0.9); if (v) { const [x, y, z] = v; B.stone.quad([x - 0.04, y, z], [x + 0.04, y, z], [x + 0.04, y + 5.2, z], [x - 0.04, y + 5.2, z], 0, 0, 1, 0, 0, 1, 1, 0.45, 0.48, 0.52); B.flag.quad([x, y + 4.2, z], [x + dx * 1.5, y + 4.2, z + dz * 1.5], [x + dx * 1.5, y + 5.2, z + dz * 1.5], [x, y + 5.2, z], -dz, 0, dx, 0, 0, 1, 1, 1, 1, 1); } }
        if (main && nbus < 1 && e.len > 30 && (e.a.i + e.b.i) % 7 === 0) { const q = 1, v = spot(e.len / 2, q, sw + 0.3); if (v && free(v[0], v[2], 1.9)) { nbus++; P.bus.push([v[0], v[1] + 0.15, v[2], Math.atan2(dz * q, -dx * q), 1]); addObst(t, { kind: 'pole', x: v[0], y: v[1], z: v[2], r: 1 }); } }
        if (main && p.boards && nb < 2 && e.len > 34 && (e.a.i + e.b.i) % 5 === 0) { const q = 1, v = spot(e.len * 0.6, q, sw + 1.2); if (v) { nb++; const [x, y, z] = v, c = R() * 4 | 0, u0 = (c % 2) / 2, v0 = 0.5 - (c >> 1) / 2; for (const d of [1, -1]) B.board.quad([x + dz * 2.2 * d, y + 3.4, z - dx * 2.2 * d], [x - dz * 2.2 * d, y + 3.4, z + dx * 2.2 * d], [x - dz * 2.2 * d, y + 5.6, z + dx * 2.2 * d], [x + dz * 2.2 * d, y + 5.6, z - dx * 2.2 * d], -dx * d, 0, -dz * d, u0, v0, u0 + 0.5, v0 + 0.5, 1, 1, 1); B.stone.quad([x - 0.12, y, z], [x + 0.12, y, z], [x + 0.12, y + 3.4, z], [x - 0.12, y + 3.4, z], 0, 0, 1, 0, 0, 1, 1, 0.4, 0.42, 0.46); addObst(t, { kind: 'pole', x, y, z, r: 0.2 }); } }
      }
      if (quads.length) {
        const tex = nameAtlas(entries, low), cols = 4, rows = Math.max(1, Math.ceil(entries.length / cols));
        for (const [b, fc, u0, u1, y0, y1, f, i] of quads) { const cx = i % cols, cy_ = i / cols | 0; panel(signs, b, fc, u0, u1, y0, y1, f, [cx / cols, 1 - (cy_ + 1) / rows, (cx + 1) / cols, 1 - cy_ / rows], WHITE, 1); }
        g.userData.signs = quads.filter((q) => SHOPLIST_KEYS.has(entries[q[7]][0] + entries[q[7]][1])).map(([b, fc, u0, u1, y0, y1, f, i]) => [...pt(b, fc, (u0 + u1) / 2, f, (y0 + y1) / 2), fc.nx, fc.nz, entries[i][0] || entries[i][1]]);
        const m = signs.mesh(lit(tex, { roughness: 0.45, emissiveIntensity: 0.22 })); m.userData.tx = true; g.add(m);
      }
      for (const k in B) if (B[k].n) { const m = B[k].mesh(M[k]); m.receiveShadow = !low; g.add(m); }
      for (const k in P) { const list = P[k]; if (!list.length) continue; const m = new THREE.InstancedMesh(F[k], M.prop, list.length); list.forEach((v, i) => { o.position.set(v[0], v[1], v[2]); o.rotation.set(0, v[3], 0); o.scale.setScalar(v[4]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.computeBoundingSphere(); m.castShadow = !low && (k === 'cafe' || k === 'bin' || k === 'bus'); g.add(m); }
      if (wires.length && !low) { const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)); w.computeBoundingSphere(); g.add(new THREE.LineSegments(w, M.wire)); }
      g.traverse((m) => { m.matrixAutoUpdate = false; });
      return { group: g, shops };
    }
  };
}
