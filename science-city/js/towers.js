/* أبراج ومساجد عمّان المشهورة بأشكالها الحقيقية: نماذج أصلية مرسومة برمجياً اعتماداً على صور المباني نفسها */
import { THREE, canvasTex, std, box, cyl, ball } from './core.js';
import { logoMat } from './fronts.js';

export function towerBuilders({ W, addSolid, quality, EDGES }) {
  const lo = quality === 'low', N = lo ? 28 : 48;
  const lit = (m) => { (W.signMats || (W.signMats = [])).push(m); return m; };
  /* واجهة: خلية فيها 4 طوابق و4 فتحات، ونسخة ليلية شبابيكها مضيئة */
  const facade = (draw, o) => {
    const day = canvasTex(256, 256, (c) => draw(c, false), true), nt = canvasTex(256, 256, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 256, 256); draw(c, true); }, true);
    return lit(std(0xffffff, Object.assign({ map: day, emissive: 0xffffff, emissiveMap: nt, emissiveIntensity: 0, side: THREE.DoubleSide }, o)));
  };
  const glass = (a, b, line, fins) => facade((c, night) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = (i * 7 + j * 5) % 6; if (night) { if (k === 0 || (i === 2 && j === 1)) { c.fillStyle = k ? '#c9a868' : '#7f9cb8'; c.fillRect(j * 64 + 14, i * 64 + 22, 36, 18); } } else { c.fillStyle = k < 3 ? a : b; c.fillRect(j * 64, i * 64, 64, 64); } }
    if (!night) { c.fillStyle = line; for (let i = 0; i < 4; i++) c.fillRect(0, i * 64, 256, 7); for (let x = 0; x < 256; x += fins ? 32 : 64) c.fillRect(x, 0, fins ? 6 : 3, 256); }
  }, { roughness: 0.16, metalness: 0.55, envMapIntensity: 1.2 });
  const stoneWin = (wall, win, w, h) => facade((c, night) => {
    if (!night) { c.fillStyle = wall; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(120,95,60,.22)'; for (let y = 0; y < 256; y += 64) c.fillRect(0, y, 256, 4); }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const on = (i * 5 + j * 3) % 4 === 0; if (night && !on) continue; c.fillStyle = night ? '#ffd58a' : win; c.fillRect(j * 64 + (64 - w) / 2, i * 64 + (64 - h) / 2, w, h); }
  }, { roughness: 0.85 });

  /* غلاف أملس: fn(t) يعطي [نصف العرض، نصف العمق، إزاحة س، إزاحة ع]، وp يربّع الزوايا */
  const shell = (g, mat, h, fn, { p = 2, y0 = 0, rows = 28, from = 0, to = 1, cap = true } = {}) => {
    const pos = [], uv = [], idx = [], n = N;
    const pt = (rx, rz, cx, cz, a) => { const c = Math.cos(a), s = Math.sin(a); return [cx + Math.sign(c) * rx * Math.abs(c) ** (2 / p), cz + Math.sign(s) * rz * Math.abs(s) ** (2 / p)]; };
    const base = fn(0); const around = [0]; let prev = null;
    for (let j = 0; j <= n; j++) { const q = pt(base[0], base[1], 0, 0, (from + (to - from) * j / n) * 6.2832); if (prev) around.push(around[j - 1] + Math.hypot(q[0] - prev[0], q[1] - prev[1])); prev = q; }
    for (let i = 0; i <= rows; i++) { const t = i / rows, [rx, rz, cx = 0, cz = 0] = fn(t); for (let j = 0; j <= n; j++) { const [x, z] = pt(rx, rz, cx, cz, (from + (to - from) * j / n) * 6.2832); pos.push(x, y0 + t * h, z); uv.push(around[j] / 9, (y0 + t * h) / 9); } }
    for (let i = 0; i < rows; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    if (cap) { const [, , cx = 0, cz = 0] = fn(1), c = pos.length / 3; pos.push(cx, y0 + h, cz); uv.push(0, 0); for (let j = 0; j < n; j++) idx.push(rows * (n + 1) + j, c, rows * (n + 1) + j + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); g.add(m); return m;
  };
  /* صندوق بواجهة متكررة بمقاس ثابت للطابق */
  const slab = (g, w, h, d, mat, x, y0, z) => { const m = box(w, h, d, mat, x, y0 + h / 2, z, g), u = m.geometry.attributes.uv; const S = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; u.setXY(i, u.getX(i) * S[f][0] / 9, u.getY(i) * S[f][1] / 9); } return m; };
  const textSign = (g, text, w, x, y, z, color) => { const t = canvasTex(512, 128, (c) => { c.font = '900 84px Cairo, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color || '#fff'; c.fillText(text, 256, 68, 500); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ map: t, transparent: true })); m.position.set(x, y, z); g.add(m); return m; };

  const white = std(0xf5f4ee, { roughness: 0.6 }), steel = std(0xcfd8df, { metalness: 0.75, roughness: 0.3 }), gold = std(0xd9a93a, { metalness: 0.9, roughness: 0.25 }), bronze = std(0xb08a55, { metalness: 0.7, roughness: 0.35 }), cream = std(0xe9dfc6, { roughness: 0.85 }), wood = std(0x7a4f2e, { roughness: 0.8 }), copper = std(0xb8644a, { metalness: 0.45, roughness: 0.4 }), dark = std(0x1b2a36, { roughness: 0.35 });

  return {
    /* روتانا: برج زجاجي على شكل رصاصة، مقطعه بيضوي، وأمامه جسم زجاجي منحني */
    rotana(g, a) {
      const k = (t) => t < 0.5 ? 1 + 0.06 * Math.sin(t / 0.5 * 3.1416) : Math.max(0.06, Math.sqrt(1 - ((t - 0.5) / 0.51) ** 2.3));
      const blue = glass('#2f5f86', '#24496c', '#9db8cc', true);
      shell(g, blue, 113, (t) => [8.8 * k(t), 6.8 * k(t)], { rows: 40 });
      shell(g, bronze, 109, (t) => [8.95 * k(t * 0.965), 6.95 * k(t * 0.965)], { rows: 40, from: 0.43, to: 0.5, cap: false });
      const front = glass('#7fb4d4', '#5f97bd', '#e8f0f5', false);
      shell(g, front, 36, () => [8.4, 5.2, 1.5, 5.4], { p: 2.4, rows: 3 });
      shell(g, white, 1.2, () => [8.8, 5.6, 1.5, 5.4], { p: 2.4, y0: 36, rows: 1 });
      addSolid(a.x, a.z + 2, 10, 9, 0);
    },
    /* W عمّان: لوح زجاجي غامق يشقّه خط ذهبي متعرّج مستوحى من السيق */
    wamman(g, a) {
      const dk = glass('#31505e', '#263f4c', '#6d8691', false);
      slab(g, 14, 92, 8.5, dk, 0, 0, 0);
      const crack = [[-0.4, 0], [1.9, 0], [1.3, 22], [2.3, 41], [1.0, 58], [2.6, 76], [2.2, 92], [0.2, 92], [0.8, 74], [-0.2, 60], [0.9, 40], [-0.1, 21]];
      const gm = lit(std(0xd8b36a, { metalness: 0.6, roughness: 0.3, emissive: 0xffc46b, emissiveIntensity: 0, side: THREE.DoubleSide })), sh = new THREE.Shape(crack.map(([x, y]) => new THREE.Vector2(x, y)));
      for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), gm); m.position.z = s * 4.32; g.add(m); }
      slab(g, 6, 3, 8.5, dk, -4, 92, 0); textSign(g, 'W', 7, -4.2, 88, 4.4);
      const pod = stoneWin('#d9c7a0', '#3c4d57', 40, 30); slab(g, 20, 10, 12, pod, 2, 0, 5); slab(g, 9, 5, 9, pod, -5, 10, 5);
      addSolid(a.x + 1, a.z + 3, 10.5, 9, 0);
    },
    /* لو رويال (الدوار الثالث): قاعدة دائرية عريضة وتاج أعمدة وبرج بيضوي، وحزام مائل يلتف عليه، وإنارة بنفسجية ليلاً */
    leroyal(g, a) {
      const holes = (wall) => facade((c, night) => { c.fillStyle = night ? '#3a1248' : wall; c.fillRect(0, 0, 256, 256); if (!night) { c.fillStyle = 'rgba(120,90,50,.2)'; for (let y = 0; y < 256; y += 32) c.fillRect(0, y, 256, 3); } for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if (night && (i * 3 + j) % 4) continue; c.fillStyle = night ? '#ffd58a' : '#3a3a38'; c.fillRect(j * 64 + 22, i * 64 + 20, 20, 24); } }, { roughness: 0.85 });
      const st = holes('#e2cc9a'), pod = stoneWin('#dcc593', '#3b3a34', 40, 34);
      slab(g, 27, 6, 21, pod, 0, 0, 1);
      shell(g, st, 19, () => [12.8, 12.4], { y0: 6, rows: 1 });
      shell(g, cream, 0.9, () => [13.3, 12.9], { y0: 25, rows: 1 });
      shell(g, dark, 4.6, () => [10.2, 9.8], { y0: 25.9, rows: 1 });
      for (let i = 0; i < 24; i++) { const t = i / 24 * 6.2832; cyl(0.42, 0.42, 4.6, cream, Math.cos(t) * 12, 28.2, Math.sin(t) * 11.6, g, 8); }
      shell(g, cream, 1.4, () => [13, 12.6], { y0: 30.5, rows: 1 });
      shell(g, st, 30, () => [10.6, 9.6], { y0: 31.9, rows: 1 });
      shell(g, cream, 2.6, () => [11, 10], { y0: 61.9, rows: 1 });
      shell(g, cream, 1.2, () => [8.6, 7.8], { y0: 64.5, rows: 1 });
      for (let i = 0; i < 44; i++) { const t = i / 43, q = 2.5 - t * 3.4, y = 9 + t * 21; const m = box(1.7, 1.5, 0.5, cream, Math.cos(q) * 13.05, y, Math.sin(q) * 12.65, g); m.rotation.y = Math.PI / 2 - q; }
      textSign(g, 'LE ROYAL', 10, 0, 60, 9.95, '#5a4a2a');
      addSolid(a.x, a.z, 13, 12.5, 0);
    },
    /* مجمع بنك الإسكان: مصاطب بيضاء متدرجة بزوايا مشطوفة، وبرج أوسط أبيض بقمة مقعّرة وعليه الشعار */
    iskan(g, a) {
      const wm = std(0xf1efe8, { roughness: 0.6 }), gl = glass('#26313a', '#1c252d', '#59656e', false), green = std(0x3f6b35, { roughness: 1 });
      for (let i = 0; i < 13; i++) {
        const y = i * 3.5, w = 14.5 - i * 0.78, d = 10.5 - i * 0.45, z = (i % 2 ? 0.5 : -0.3);
        shell(g, gl, 2.1, () => [w - 0.9, d - 0.9, 0, z], { p: 5, y0: y, rows: 1, cap: false });
        shell(g, wm, 1.4, () => [w, d, 0, z], { p: 5, y0: y + 2.1, rows: 1 });
        for (const s of [-1, 1]) { shell(g, wm, 1.4, () => [3.4, 2.2, s * (w - 4), z + d - 0.6], { p: 5, y0: y + 2.1, rows: 1 }); if (i % 3 === 1) box(3, 0.45, 0.7, green, s * (w - 4), y + 3.7, z + d + 1.1, g); }
      }
      slab(g, 8, 62, 6, wm, 0, 0, -1.5);
      for (const s of [-1, 1]) box(2.6, 2.4, 6, wm, s * 2.7, 63.2, -1.5, g);
      for (let x = -3; x <= 3; x += 1) box(0.35, 4, 0.2, dark, x, 51, 1.55, g);
      cyl(0.08, 0.16, 9, steel, 1.5, 68.5, -1.5, g, 6); cyl(0.06, 0.12, 6, steel, -2, 67, -1.5, g, 6);
      for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.48), logoMat('housing')); m.position.set(0, 57, -1.5 + s * 3.08); if (s < 0) m.rotation.y = Math.PI; g.add(m); }
      addSolid(a.x, a.z, 14.5, 11, 0);
    },
    /* بوابة الأردن (الدوار السادس): برجان مستطيلان زجاجيان */
    gate1(g, a) { gate(g, a, 118, true); },
    gate2(g, a) { gate(g, a, 105, false); },
    /* مسجد الملك عبدالله الأول: مثمّن أبيض بقبة زرقاء كبيرة منقوشة ومئذنتين */
    kamosque(g, a) {
      const wall = facade((c, night) => { if (!night) { c.fillStyle = '#f1ede2'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#2a86b8'; c.fillRect(0, 0, 256, 14); } for (let x = 8; x < 256; x += 64) { c.fillStyle = night ? '#ffd58a' : '#2b5a78'; c.beginPath(); c.arc(x + 24, 100, 18, Math.PI, 0); c.rect(x + 6, 100, 36, 108); c.fill(); } }, { roughness: 0.75 });
      shell(g, wall, 9, () => [17, 17], { p: 2.9, rows: 1 });
      const blueM = std(0x2a93c4, { roughness: 0.35, metalness: 0.3 });
      for (let i = 0; i < 4; i++) { const r = i * Math.PI / 2, s = new THREE.Shape([new THREE.Vector2(-7, 0), new THREE.Vector2(7, 0), new THREE.Vector2(0, 5.4)]); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: false }), blueM); m.position.set(Math.sin(r) * 16.4, 9, Math.cos(r) * 16.4); m.rotation.y = r; g.add(m); }
      const drum = facade((c, night) => { if (!night) { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, 256, 256); } for (let x = 4; x < 256; x += 32) { c.fillStyle = night ? '#ffd58a' : '#1f4f70'; c.beginPath(); c.arc(x + 12, 70, 10, Math.PI, 0); c.rect(x + 2, 70, 20, 120); c.fill(); } }, { roughness: 0.75 });
      shell(g, drum, 6, () => [13.4, 13.4], { y0: 9, rows: 1 });
      shell(g, blueM, 0.8, () => [13.9, 13.9], { y0: 15, rows: 1 });
      const dm = std(0xffffff, { roughness: 0.3, metalness: 0.25, map: canvasTex(1024, 512, (c) => { c.fillStyle = '#69bfe0'; c.fillRect(0, 0, 1024, 512); for (let i = -16; i < 48; i++) { c.strokeStyle = '#e9f6fb'; c.lineWidth = 3; c.beginPath(); c.moveTo(i * 32, 512); c.lineTo(i * 32 + 512, 0); c.stroke(); c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + 512, 512); c.stroke(); } for (let y = 16; y < 512; y += 64) for (let x = 16; x < 1024; x += 64) { c.fillStyle = '#1d6f9c'; c.save(); c.translate(x, y); c.rotate(0.785); c.fillRect(-9, -9, 18, 18); c.restore(); } c.fillStyle = '#d8b85a'; c.fillRect(0, 488, 1024, 10); c.strokeStyle = '#f4fbff'; c.lineWidth = 9; for (const y0 of [360, 410]) { c.beginPath(); for (let x = 0; x <= 1024; x += 32) c.lineTo(x, y0 + ((x / 32) % 2 ? -26 : 26)); c.stroke(); } }) });
      const prof = []; for (let i = 0; i <= 18; i++) { const t = i / 18 * Math.PI / 2; prof.push(new THREE.Vector2(13 * Math.cos(t) + 0.001, 11.6 * Math.sin(t) + 1.6 * (i / 18) ** 8)); }
      const dome = new THREE.Mesh(new THREE.LatheGeometry(prof, N), dm); dome.position.y = 15.8; g.add(dome);
      cyl(0.12, 0.35, 4, gold, 0, 31, 0, g, 8); ball(0.55, gold, 0, 32, 0, g); ball(0.35, gold, 0, 33.2, 0, g);
      for (const sx of [-1, 1]) {
        const x = sx * 19.5, z = 9;
        cyl(1.25, 1.55, 30, cream, x, 15, z, g, 8);
        cyl(2.2, 1.25, 2.6, cream, x, 31.3, z, g, 8); for (let k = 0; k < 8; k++) { const t = k / 8 * 6.2832 + 0.39; box(0.5, 3.6, 0.9, cream, x + Math.cos(t) * 2.1, 33, z + Math.sin(t) * 2.1, g).rotation.y = -t + Math.PI / 2; }
        cyl(1.45, 1.45, 3.4, dark, x, 34.2, z, g, 8); cyl(2.45, 2.2, 0.9, cream, x, 36.2, z, g, 8);
        cyl(1, 1.2, 4.6, cream, x, 38.9, z, g, 8); cyl(0.12, 1.05, 3.6, cream, x, 43, z, g, 8); cyl(0.06, 0.08, 2.2, gold, x, 45.8, z, g, 6); ball(0.3, gold, x, 46.4, z, g); addSolid(a.x + x, a.z + z, 1.7, 1.7, 0);
        for (const sz of [-1, 1]) { cyl(2.6, 2.8, 5, white, sx * 14.5, 2.5, sz * 14.5, g, 8); const d = new THREE.Mesh(new THREE.SphereGeometry(2.6, 20, 10, 0, 6.2832, 0, Math.PI / 2), blueM); d.position.set(sx * 14.5, 5, sz * 14.5); g.add(d); }
      }
      for (const px of [-5.4, -1.8, 1.8, 5.4]) box(0.9, 7, 1.6, cream, px, 3.5, 19.4, g); box(12.8, 2.2, 1.9, cream, 0, 8, 19.4, g); box(11, 0.6, 0.1, blueM, 0, 8.1, 20.4, g);
      addSolid(a.x, a.z, 16, 16, 0);
    },
    /* مسجد الملك الحسين (حدائق الحسين): سور أبيض مسنّن وأربع مآذن مربّعة وقباب نحاسية */
    khmosque(g, a) {
      const sand = std(0xe8d5a6, { roughness: 0.85 });
      const wall = facade((c, night) => { if (!night) { c.fillStyle = '#e6d19f'; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(130,110,75,.18)'; for (let y = 0; y < 256; y += 32) c.fillRect(0, y, 256, 3); } for (let x = 40; x < 256; x += 128) { c.fillStyle = night ? '#ffd58a' : '#5b4a33'; c.beginPath(); c.arc(x + 24, 120, 22, Math.PI, 0); c.rect(x + 2, 120, 44, 80); c.fill(); } }, { roughness: 0.85 });
      slab(g, 40, 8, 34, wall, 0, 0, 0);
      const merlon = (cx, cz, w, d, y) => { for (let x = -w / 2; x <= w / 2; x += 2) for (const s of [-1, 1]) box(1, 1, 0.7, sand, cx + x, y, cz + s * d / 2, g); for (let z = -d / 2 + 2; z < d / 2; z += 2) for (const s of [-1, 1]) box(0.7, 1, 1, sand, cx + s * w / 2, y, cz + z, g); };
      merlon(0, 0, 40, 34, 8.5);
      slab(g, 26, 5, 20, wall, 0, 8, -5); merlon(0, -5, 26, 20, 13.5);
      const dome = (r, x, y, z) => { cyl(r * 1.05, r * 1.1, r * 0.6, sand, x, y + r * 0.3, z, g, 16); const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, 6.2832, 0, Math.PI / 2), copper); m.position.set(x, y + r * 0.6, z); m.scale.y = 1.15; g.add(m); cyl(0.06, 0.12, r * 0.6, gold, x, y + r * 2, z, g, 6); };
      dome(5, 0, 13, -5);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const x = sx * 20, z = sz * 17, h = sz > 0 ? 27 : 24;
        slab(g, 5, h, 5, wall, x, 0, z); box(6.4, 0.8, 6.4, sand, x, h, z, g); box(6, 1.1, 6, wood, x, h + 1, z, g);
        for (const i of [-1, 1]) for (const j of [-1, 1]) box(0.7, 4, 0.7, sand, x + i * 1.7, h + 3.4, z + j * 1.7, g);
        box(6, 0.8, 6, wood, x, h + 5.6, z, g); box(3.4, 2.4, 3.4, sand, x, h + 7.2, z, g); dome(1.8, x, h + 8.4, z); addSolid(a.x + x, a.z + z, 2.7, 2.7, 0);
      }
      addSolid(a.x, a.z, 20, 17, 0);
    },
    /* فورسيزنز (الدوار الخامس): برج حجري أبيض بأعمدة طولية بارزة وتاج مضيء، ومنصة طويلة برواق أعمدة */
    fourseasons(g, a) {
      const st = stoneWin('#efe6cf', '#3d5263', 20, 44), pod = stoneWin('#e6dabb', '#33495a', 34, 40);
      slab(g, 17, 46, 12, st, 0, 0, -4);
      for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) box(0.55, 40, 0.5, cream, i * 2.7, 24, -4 + s * 6.15, g);
      for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) box(0.5, 40, 0.55, cream, s * 8.65, 24, -4 + i * 2.7, g);
      slab(g, 18.6, 1.2, 13.6, cream, 0, 46, -4); slab(g, 15, 3.6, 10, cream, 0, 47.2, -4); textSign(g, 'FOUR SEASONS HOTEL', 13, 0, 49, 1.15, '#6b5a36');
      slab(g, 22, 8, 10, pod, 0, 0, 6);
      for (let i = -5; i <= 5; i++) cyl(0.32, 0.36, 4.4, cream, i * 2.05, 10.2, 10.4, g, 8);
      box(22.4, 0.6, 1.4, cream, 0, 12.7, 10.4, g);
      for (const x of [-7, -2.5, 2.5, 7]) for (const z of [13.2, 17]) cyl(0.22, 0.22, 5.4, white, x, 2.7, z, g, 6);
      for (const z of [13.2, 17]) box(14.6, 0.35, 0.35, white, 0, 5.5, z, g); for (const x of [-7, -2.5, 2.5, 7]) box(0.35, 0.35, 4.1, white, x, 5.5, 15.1, g);
      addSolid(a.x, a.z + 1, 11.2, 11, 0);
    },
    /* الريتز كارلتون: برجان حجريان متدرجان بأعمدة، على قاعدة بأقواس */
    ritz(g, a) {
      const st = stoneWin('#e4d4ae', '#3a4b58', 24, 40), roof = std(0x32435c, { roughness: 0.5, metalness: 0.35 });
      const base = facade((c, night) => { if (!night) { c.fillStyle = '#e8dbbb'; c.fillRect(0, 0, 256, 256); } for (let x = 8; x < 256; x += 64) { c.fillStyle = night ? '#ffd58a' : '#4a3f30'; c.beginPath(); c.arc(x + 24, 96, 20, Math.PI, 0); c.rect(x + 4, 96, 40, 130); c.fill(); } }, { roughness: 0.85 });
      slab(g, 26, 8, 15, base, 0, 0, 0); box(26.6, 0.7, 15.6, cream, 0, 8.3, 0, g);
      for (const s of [-1, 1]) {
        const x = s * 7.2, h = s < 0 ? 46 : 43;
        const step = (w, d, y0, hh) => { slab(g, w, hh, d, st, x, y0, -0.5); box(w + 0.9, 0.55, d + 0.9, cream, x, y0 + hh, -0.5, g); for (const t of [-1, 1]) for (const u of [-1, 0, 1]) box(0.45, hh, 0.45, cream, x + u * w * 0.33, y0 + hh / 2, -0.5 + t * (d / 2 + 0.15), g); };
        step(11, 11, 8, h * 0.45); step(9.8, 9.8, 8 + h * 0.45, h * 0.28); step(8.4, 8.4, 8 + h * 0.73, h * 0.14);
        slab(g, 7.4, 1.6, 7.4, roof, x, 8 + h * 0.87, -0.5);
      }
      textSign(g, 'THE RITZ-CARLTON', 9, 0, 6.4, 7.65, '#6b5a36');
      addSolid(a.x, a.z, 13.2, 7.7, 0);
    },
    /* فيرمونت: لوح حجري بشبابيك منتظمة وشريط زجاجي طولي، وجناح غامق تشقّه خطوط ضوء */
    fairmont(g, a) {
      const st = stoneWin('#dcc6a8', '#2b3947', 34, 24), pod = stoneWin('#c9ad8b', '#5a4630', 40, 48);
      slab(g, 22, 40, 9, st, 2, 0, -5);
      slab(g, 4.4, 45, 9.6, st, 14.8, 0, -5); slab(g, 3, 36, 0.3, dark, 14.8, 6, -0.1); textSign(g, 'Fairmont', 4.2, 14.8, 43, -0.1, '#fff');
      slab(g, 17, 10, 8, pod, 5, 0, 4); box(9, 0.5, 4, white, 9, 4.6, 9.4, g);
      const lines = facade((c, night) => { c.fillStyle = night ? '#000' : '#191b21'; c.fillRect(0, 0, 256, 256); c.strokeStyle = night ? '#ffc46b' : '#d8a860'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0, 60 + i * 44); c.lineTo(60, 42 + i * 44); c.lineTo(110, 50 + i * 44); c.lineTo(190, 8 + i * 44); c.lineTo(256, 12 + i * 44); c.stroke(); } }, { roughness: 0.5 });
      slab(g, 11, 24, 12, stoneWin('#d5bfa0', '#2b3947', 1, 1), -12, 0, 2);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 21), lines); m.position.set(-12, 11.5, 8.06); g.add(m);
      addSolid(a.x + 1, a.z, 17, 9, 0);
    },
    /* أبراج إعمار: برجا مكاتب توأمان بإطار حجري وزجاج كحلي */
    emmar(g, a) {
      const gl = glass('#2c4a66', '#203a54', '#8fa6b8', false), st = stoneWin('#e4dac1', '#2c4258', 38, 44);
      slab(g, 45, 7, 16, stoneWin('#d9cfb4', '#2f404c', 44, 34), 0, 0, 0);
      for (const s of [-1, 1]) {
        slab(g, 15, 44, 12, gl, s * 12, 7, 0);
        for (const t of [-1, 1]) slab(g, 3, 46, 13, st, s * 12 + t * 7.2, 7, 0);
        slab(g, 17.6, 2, 13.4, cream, s * 12, 51, 0); slab(g, 8, 4, 8, st, s * 12, 53, 0);
      }
      g.rotation.y = 0.074; addSolid(a.x, a.z, 22.5, 8, 0);
    },
    /* بوليفارد العبدلي: شارع مشاة بين عمارات حجرية، فوقه مظلات قماشية بيضاء ونخيل */
    blvd(g, a) {
      const st = [stoneWin('#dccbA6', '#34495a', 30, 44), stoneWin('#e8ddc3', '#3b5365', 40, 40), glass('#4b7a98', '#3d6884', '#d8cdb0', false)];
      const tent = std(0xfaf8f2, { roughness: 0.55, side: THREE.DoubleSide }), leaf = std(0x3f7d3a, { roughness: 1 }), pave = std(0x8f9aa4, { roughness: 0.8 });
      const screen = facade((c, night) => { if (!night) { c.fillStyle = '#dcc7a0'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#b49a70'; for (let y = 0; y < 256; y += 64) c.fillRect(0, y, 256, 5); } for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = j * 64 + 8, y = i * 64 + 10; if (night && (i + j) % 3) continue; c.fillStyle = night ? '#ffd58a' : '#33495a'; c.fillRect(x, y, 48, 48); if ((i * 3 + j) % 2 === 0) { c.fillStyle = night ? '#000' : '#8a6c46'; for (let q = 0; q < 26; q += 6) c.fillRect(x, y + q * 1.8, 30, 4); } } }, { roughness: 0.8 });
      st[0] = screen; st[1] = screen;
      const busy = (x, z, hw, hd) => EDGES.some((e) => !e.tunnel && [0, 0.25, 0.5, 0.75, 1].some((t) => Math.abs(e.a.x + (e.b.x - e.a.x) * t - x) < hw + 3 && Math.abs(e.a.z + (e.b.z - e.a.z) * t - z) < hd + 3));
      for (let k = 0; k < 8; k++) {
        const x = -63 + k * 18;
        for (const s of [-1, 1]) {
          if (busy(a.x + x, a.z + s * 12, 8, 5)) continue;
          const h = 18 + ((k + (s > 0 ? 1 : 0)) % 3) * 3;
          slab(g, 16, h, 10, st[(k + (s > 0 ? 2 : 0)) % 3], x, 0, s * 12); slab(g, 16.6, 1, 10.6, cream, x, h, s * 12); slab(g, 16.3, 0.6, 10.3, cream, x, 4.2, s * 12);
          slab(g, 14, 3.4, 0.3, dark, x, 0.3, s * 6.95);
          addSolid(a.x + x, a.z + s * 12, 8, 5, 0);
        }
        if (busy(a.x + x, a.z, 8, 6)) continue;
        if (k % 2 === 0) { /* شراع قماشي مشدود بين العمارتين وسارية */
          const lift = (k % 4 === 0) ? 1 : -1, P = [[-8, 14.5, -6.6 * lift], [9, 11, 6.6 * lift], [6, 18.5, -5 * lift]], geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(P.flatMap(([px, py, pz]) => [x + px, py, pz]), 3)); geo.setIndex([0, 1, 2]); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, tent));
          cyl(0.14, 0.2, 21, steel, x + 6, 10.5, -5 * lift, g, 7);
        } else for (const s of [-1, 1]) {
          cyl(0.18, 0.3, 5.5, wood, x, 2.75, s * 4.6, g, 7);
          for (let i = 0; i < 7; i++) { const q = i / 7 * 6.2832, f = new THREE.Mesh(new THREE.ConeGeometry(0.4, 3, 4), leaf); f.position.set(x + Math.cos(q) * 1.2, 5.5, s * 4.6 + Math.sin(q) * 1.2); f.rotation.set(0, -q, -Math.PI / 2 - 0.35); f.scale.z = 0.25; g.add(f); }
        }
      }
      for (const s of [-1, 1]) { const x = s * 72; if (busy(a.x + x, a.z, 3, 4)) continue; box(0.6, 7.4, 8.4, white, x, 3.7, 0, g); for (const t of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 7.8 * 0.55), logoMat('abdali')); m.position.set(x + t * 0.32, 4.6, 0); m.rotation.y = t * Math.PI / 2; g.add(m); } addSolid(a.x + x, a.z, 0.4, 4.2, 0); }
    },
  };

  function gate(g, a, h, podium) {
    const gl = glass('#4f7fa6', '#40688c', '#c2d4e2', false);
    shell(g, gl, h, () => [8.3, 6.5], { p: 8, rows: 1 });
    shell(g, steel, 1.4, () => [8.55, 6.75], { p: 8, y0: h * 0.52, rows: 1, cap: false });
    shell(g, dark, 4, () => [7.6, 5.8], { p: 8, y0: h, rows: 1 });
    shell(g, steel, 0.8, () => [8.55, 6.75], { p: 8, y0: h + 4, rows: 1 });
    for (const s of [-1, 1]) box(1.1, h + 4, 0.3, steel, s * 2.8, (h + 4) / 2, 6.65, g);
    if (podium) { slab(g, 23, 11, 19, stoneWin('#d8d0bd', '#2f4a60', 44, 36), 0, 0, 3); addSolid(a.x, a.z + 2, 11.5, 11, 0); } else addSolid(a.x, a.z, 8.5, 6.7, 0);
  }
}
