/* واجهات مداخل المولات على شكلها الحقيقي، وشعارات من وافق أصحابها (img/logos) */
import { THREE, canvasTex, std, box, cyl } from './core.js';

const loader = new THREE.TextureLoader();
const cache = {};
export function logoMat(name) {
  if (!cache[name]) { const t = loader.load('./img/logos/' + name + '.png'); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; cache[name] = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }); }
  return cache[name];
}
const text = (str, color, w, h, font, bg) => new THREE.MeshBasicMaterial({ transparent: !bg, map: canvasTex(1024, Math.round(1024 * h / w), (c) => { const H = c.canvas.height; if (bg) { c.fillStyle = bg; c.fillRect(0, 0, 1024, H); } c.fillStyle = color; c.font = '900 ' + Math.round(H * 0.68) + 'px ' + (font || 'Cairo, Arial'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, 512, H * 0.55, 990); }) });
/* شريط منحنٍ: نصف قطره R ونصف زاويته a، مركزه خلف الواجهة */
const arc = (g, R, a, y, h, mat, zc) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, h, 32, 1, true, -a, a * 2), mat); m.position.set(0, y + h / 2, zc); g.add(m); return m; };

/* g: مجموعة المول، f: {x,z منتصف ضلع المدخل، ry اتجاهه للخارج، g0 مستوى المدخل، yb أسفل المبنى، h ارتفاع المول، w طول الضلع} */
export function mallFront(id, parent, f, seg) {
  const g = new THREE.Group(); g.position.set(f.x, f.g0, f.z); g.rotation.y = f.ry; parent.add(g);
  const h = f.h, down = f.g0 - f.yb, k = Math.min(1, Math.max(0.55, f.w / 34));
  const white = std(0xeef0f2, { roughness: 0.55, side: THREE.DoubleSide }), stone = std(0xc9b187, { roughness: 0.9, side: THREE.DoubleSide }), win = std(0x2c4763, { roughness: 0.15, metalness: 0.7, side: THREE.DoubleSide }), dark = std(0x17222c, { roughness: 0.4 }), steel = std(0xc9d2da, { metalness: 0.8, roughness: 0.28 }), green = std(0x2f5d34, { roughness: 1 });
  const plane = (w, ht, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, ht), mat); m.position.set(x, y, z); g.add(m); return m; };
  if (id === 'mecca') {
    /* جسم أبيض منحنٍ بشبابيك شريطية فوق قاعدة حجرية، وعليه الشمس والاسم */
    const R = 26 * k, a = 0.56, zc = 3.4 - R;
    arc(g, R, a, -down, down + 4.6, stone, zc);
    arc(g, R, a, 4.6, h - 4.6, white, zc);
    arc(g, R + 0.06, a * 0.93, h * 0.68, h * 0.11, win, zc);
    arc(g, R + 0.06, a * 0.6, h * 0.83, h * 0.09, win, zc);
    for (const y of [4.6, h * 0.64, h * 0.81, h]) arc(g, R + 0.35, a, y, 0.35, steel, zc);
    for (let i = -10; i <= 10; i++) { const q = i / 10 * a * 0.92; box(0.12, h * 0.11, 0.12, white, Math.sin(q) * (R + 0.14), h * 0.735, zc + Math.cos(q) * (R + 0.14), g); }
    const lw = 15 * k, la = lw / 2 / (R + 0.2);
    arc(g, R + 0.2, la * 0.66, 5.2, lw * 0.66, logoMat('mecca'), zc);
    for (const [s, t, x] of [['دخول  ENTRANCE', '#b91c1c', 6.6], ['خروج  EXIT', '#b91c1c', -6.6]]) { plane(4.2 * k, 0.8, text(s, t, 5, 0.9, null, '#ffffff'), x * k, 3.7, 3.4 - (x * k) ** 2 / (2 * R) + 0.9); plane(4 * k, 3, new THREE.MeshBasicMaterial({ color: 0x17222c }), x * k, 1.5, 3.45 - (x * k) ** 2 / (2 * R) + 0.2); }
  } else if (id === 'city') {
    /* مدخل «الصحن»: جسم معدني بيضوي معلّق بحزام زجاجي وفوقه قبة وساريتان */
    const r = 7.6 * k, zc = Math.min(f.out, 8 * k), y = 5;
    const lathe = (pts, mat) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, yy]) => new THREE.Vector2(x * r, y + yy * k)), seg), mat); m.position.z = zc; g.add(m); };
    const silver = std(0xc8ced6, { metalness: 0.75, roughness: 0.28, side: THREE.DoubleSide });
    lathe([[0.3, -0.2], [0.78, 0.4], [0.97, 1.3], [1, 1.9], [0.98, 2.6]], silver);
    lathe([[0.98, 2.6], [1.02, 3.3], [0.96, 4.2]], win);
    lathe([[0.96, 4.2], [0.86, 5], [0.62, 5.7], [0.25, 6.1], [0.001, 6.15]], silver);
    const d = new THREE.Mesh(new THREE.SphereGeometry(r * 0.3, seg, 12, 0, 6.2832, 0, Math.PI / 2), win); d.position.set(0, y + 5.9 * k, zc); g.add(d);
    cyl(1.5 * k, 1.5 * k, y + down, white, 0, (y - down) / 2, zc, g, 16);
    for (const s of [-1, 1]) { const x = s * r * 0.42, top = y + (s < 0 ? 15 : 12.5) * k; cyl(0.06, 0.28 * k, top - y - 5 * k, steel, x, (top + y + 5 * k) / 2, zc - 1, g, 8); box(0.9, 0.12, 0.9, steel, x, y + 8.6 * k, zc - 1, g); }
    plane(16 * k, 3.4 * k, text('سيتي مول', '#3a3128', 16, 3.4), -f.w * 0.27, h * 0.62, 0.75);
    plane(13 * k, 3 * k, text('CITY MALL', '#3a3128', 13, 3, 'Georgia, serif'), f.w * 0.27, h * 0.7, 0.75);
  } else if (id === 'taj') {
    /* قبة زجاجية أسطوانية عند المدخل، لوحة سوداء على الجدار الأبيض، وسور حجري بشجر السرو */
    const R = 7 * k, zc = 3.6 - R, grid = new THREE.MeshStandardMaterial({ roughness: 0.15, metalness: 0.6, side: THREE.DoubleSide, map: canvasTex(512, 256, (c) => { c.fillStyle = '#1b2c3d'; c.fillRect(0, 0, 512, 256); c.strokeStyle = '#8fa3b5'; c.lineWidth = 3; for (let x = 0; x <= 512; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 256); c.stroke(); } for (let yy = 0; yy <= 256; yy += 36) { c.beginPath(); c.moveTo(0, yy); c.lineTo(512, yy); c.stroke(); } }) });
    arc(g, R, 1.3, -down, h * 0.86 + down, grid, zc);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(R, seg, 10, -Math.PI / 2, Math.PI, 0, Math.PI / 2), grid); cap.scale.y = 0.3; cap.position.set(0, h * 0.86, zc); g.add(cap);
    box(11 * k, 0.3, 4, white, 0, 4.4, 4.2, g);
    for (const s of [-1, 1]) { const x = s * Math.min(f.w * 0.36, 14); box(5.6 * k, 9 * k, 0.3, std(0xf1f2ee, { roughness: 0.7 }), x, h * 0.55, 0.55, g); plane(4.8 * k, 8.1 * k, logoMat('taj'), x, h * 0.55, 0.75); }
    const gold = std(0xd4a017, { metalness: 0.85, roughness: 0.28 });
    const cy = h * 0.86 + R * 0.3 + 1.2;
    box(5.4 * k, 0.7, 0.5, gold, 0, cy, zc + R * 0.55, g); [-2.5, -1.25, 0, 1.25, 2.5].forEach((x, i) => { const th = [1.6, 2.1, 2.7, 2.1, 1.6][i] * k; cyl(0.04, 0.42 * k, th, gold, x * k, cy + th / 2 + 0.3, zc + R * 0.55, g, 8); const b = new THREE.Mesh(new THREE.SphereGeometry(0.3 * k, 10, 8), gold); b.position.set(x * k, cy + th + 0.5, zc + R * 0.55); g.add(b); });
    const zw = Math.min(f.out, 6);
    for (const s of [-1, 1]) { const len = Math.max(4, f.w * 0.5 - 7); box(len, 2.2 + down, 0.8, stone, s * (6.5 + len / 2), (2.2 - down) / 2, zw, g); for (let x = 8; x < 6 + len; x += 3.2) cyl(0, 0.7, 4, green, s * x, 4.2, zw - 1, g, 7); }
  }
  return g;
}
