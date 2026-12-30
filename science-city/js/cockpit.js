/* مقصورة القيادة ثلاثية الأبعاد: تُرسم فوق المشهد بكاميرا وإضاءة مستقلة، فلا تخترقها المباني.
   القياسات بوحدات الشاشة: u من -1 (يسار) إلى 1 (يمين)، v من -1 (أسفل) إلى 1 (أعلى)، d عمق بالأمتار تقريباً،
   حتى تبقى المقصورة كاملة بالطول وبالعرض وهي مجسمة بعمق حقيقي. */
import { HANDS } from './handgeo.js';
import { THREE } from './core.js';
import { mergeStatic } from './loft.js';

const KIND = { sport: 'sport', super: 'sport', muscle: 'sport', p911: 'sport', race: 'race', suv: 'suv', x4: 'suv', bigsuv: 'suv', box4: 'suv', pickup: 'suv', lc70: 'suv', rover: 'suv', rescue: 'suv', ev: 'ev', evx: 'ev', evpick: 'ev', cyber: 'ev', prius: 'ev', hybrid: 'ev', lux: 'lux', coaster: 'bus', citybus: 'bus', van: 'bus', ambulance: 'bus', taxi: 'taxi', servees: 'taxi', police: 'police', tank: 'tank' };

/* ملف كل فئة: أشكال مختلفة فعلاً وليس ألواناً فقط */
const BASE = { dash: 0x34363b, soft: 0x45474d, seat: 0x45474f, trim: 'metal', accent: '#38bdf8', line: 'flat', wheel: 'round', spokes: 3, grip: 0.105, gauges: 'analog', screen: 'small', vents: 'slot', shifter: 'manual', stitch: 0x8d949e, hood: 1.5, roof: 0.64, ambient: 0 };
/* شعار VLab (الدورق) كما في favicon.svg، ومعه الاسم */
function drawVLab(g) {
  const bg = g.createLinearGradient(0, 0, 512, 512); bg.addColorStop(0, '#143c5c'); bg.addColorStop(0.55, '#3b3a8f'); bg.addColorStop(1, '#7c3aed');
  g.beginPath(); g.moveTo(112, 6); g.arcTo(506, 6, 506, 506, 106); g.arcTo(506, 506, 6, 506, 106); g.arcTo(6, 506, 6, 6, 106); g.arcTo(6, 6, 506, 6, 106); g.closePath();
  g.fillStyle = bg; g.fill(); g.lineWidth = 12; g.strokeStyle = '#e6e9f2'; g.stroke();
  g.save(); g.translate(72, -20); g.scale(0.72, 0.72);
  const fl = new Path2D('M205 120h102v110l82 138c14 24-3 54-31 54H154c-28 0-45-30-31-54l82-138z');
  g.save(); g.clip(fl); const lq = g.createLinearGradient(0, 300, 0, 425); lq.addColorStop(0, '#22d3ee'); lq.addColorStop(1, '#a78bfa'); g.fillStyle = lq; g.fillRect(100, 300, 320, 200); g.restore();
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(fl); g.lineWidth = 20; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.stroke(fl);
  g.fillStyle = '#fff'; g.fillRect(190, 100, 132, 28);
  for (const [x, y, r] of [[232, 350, 16], [288, 318, 11], [262, 395, 10]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.restore();
  g.fillStyle = '#fff'; g.font = 'bold 150px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('VLab', 256, 448);
}

export const PROFILES = {
  eco: { ...BASE, dash: 0x26282f, soft: 0x353842, seat: 0x262830, accent: '#ff4d5e', trim: 'carbon', line: 'sport', wheel: 'flat', grip: 0.13, gauges: 'sport', screen: 'angled', vents: 'round', shifter: 'sport', stitch: 0xd11f2f, roof: 0.62, ambient: 0.6, paddles: true, mark: true, bolsters: true },
  taxi: { ...BASE, dash: 0x252220, seat: 0x3a3127, accent: '#facc15', trim: 'yellow', meter: true },
  sport: { ...BASE, dash: 0x121214, soft: 0x1b1b1f, seat: 0x17171a, accent: '#ff4d5e', trim: 'carbon', line: 'sport', wheel: 'flat', grip: 0.135, gauges: 'sport', screen: 'angled', vents: 'round', shifter: 'sport', stitch: 0xd11f2f, roof: 0.6, ambient: 0.7, paddles: true, mark: true, bolsters: true },
  race: { ...BASE, dash: 0x0e0f12, soft: 0x141519, seat: 0x101114, accent: '#fbbf24', trim: 'carbon', line: 'sport', wheel: 'flat', grip: 0.15, gauges: 'sport', screen: 'angled', vents: 'round', shifter: 'sport', stitch: 0xf59e0b, roof: 0.58, ambient: 0.5, paddles: true, mark: true, bolsters: true, cage: true },
  lux: { ...BASE, dash: 0x191614, soft: 0x6b4a33, seat: 0x7a5236, accent: '#fcd9a0', trim: 'wood', line: 'lux', wheel: 'round', spokes: 4, grip: 0.11, gauges: 'lux', screen: 'wide', vents: 'strip', shifter: 'crystal', stitch: 0xe8d3b0, roof: 0.64, ambient: 1, bright: true },
  suv: { ...BASE, dash: 0x2e2923, soft: 0x453b2f, seat: 0x4a3f33, accent: '#a3e635', trim: 'metal', line: 'suv', wheel: 'round', spokes: 4, grip: 0.13, gauges: 'suv', screen: 'small', vents: 'square', shifter: 'chunky', stitch: 0xa89880, roof: 0.7, ambient: 0.3, handles: true },
  ev: { ...BASE, dash: 0xbfbcb4, soft: 0x23262d, seat: 0x8f8a80, accent: '#22d3ee', trim: 'gloss', line: 'ev', wheel: 'yoke', spokes: 2, grip: 0.095, gauges: 'ev', screen: 'tablet', vents: 'strip', shifter: 'toggle', stitch: 0x475569, roof: 0.68, ambient: 1 },
  bus: { ...BASE, dash: 0x30343b, soft: 0x3b4048, seat: 0x3b4252, accent: '#93c5fd', line: 'suv', spokes: 2, grip: 0.08, big: true, roof: 0.74 },
  police: { ...BASE, dash: 0x151922, soft: 0x1f2533, seat: 0x1b2130, accent: '#60a5fa', gauges: 'sport', screen: 'wide', bar: true, ambient: 0.4 }
};
export const cockpitKind = (type) => KIND[type] || 'eco';

/* فكّ بيانات الإيد المضغوطة إلى شكل ثلاثي الأبعاد */
function handGeometry(h) {
  const bytes = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer;
  const p = Float32Array.from(new Int16Array(bytes(h.p)), (v) => v / 8000), col = new Uint8Array(bytes(h.c)), lin = new Float32Array(col.length), c = new THREE.Color();
  for (let i = 0; i < col.length; i += 3) { c.setRGB(col[i] / 255, col[i + 1] / 255, col[i + 2] / 255, THREE.SRGBColorSpace); lin[i] = c.r; lin[i + 1] = c.g; lin[i + 2] = c.b; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(bytes(h.n)), 3, true)); g.setAttribute('color', new THREE.BufferAttribute(lin, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(Float32Array.from({ length: p.length / 3 * 2 }, (_, i) => p[Math.floor(i / 2) * 3 + (i % 2)] * 3), 2));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(h.i)), 1));
  return g;
}

export function createCockpit() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, 0.03, 20), root = new THREE.Group(); scene.add(root);
  const hemi = new THREE.HemisphereLight(0xdce8ff, 0x3a342c, 1.1), key = new THREE.DirectionalLight(0xfff2dd, 1.6), fill = new THREE.PointLight(0x38bdf8, 0, 3, 1.5);
  key.position.set(0.4, 1.2, -0.8); fill.position.set(0, -0.35, -0.75); scene.add(hemi, key, fill);
  let built = '', P = PROFILES.eco, Q = 'med', wheel = null, pedals = [], belt = null, shift = null, mirrors = [], lightbar = [], arms = [], hands = null, ang = 0, tick = 0, t = 0, frame = 0, envOK = false, pitch = 0, bump = 0, lastV = 0, acc = 0;
  let owned = [];
  const car = new WeakMap(); /* حالة كل سيارة: وقود ورحلة وحرارة محسوبة من القيادة نفسها */
  const state = (v, dmg = 0) => { let c = car.get(v); if (!c) car.set(v, (c = { fuel: 0.55 + Math.random() * 0.4, trip: 0, temp: 55, dmg })); return c; };

  /* ——— خامات مولّدة: حبيبات الجلد والبلاستيك، كربون، خشب، معدن مصقول ——— */
  const tex = (w, h, draw, rep, linear) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const x = new THREE.CanvasTexture(c); if (!linear) x.colorSpace = THREE.SRGBColorSpace; if (rep) { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rep, rep); x.anisotropy = 8; } return x; };
  const grain = (cell, amp) => tex(256, 256, (g) => {
    const h = new Float32Array(256 * 256); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let n = 0; n < 256 * 256 / (cell * cell) * 2.2; n++) { const cx = R() * 256, cy = R() * 256, r = cell * (0.5 + R()); for (let y = -r | 0; y <= r; y++) for (let x = -r | 0; x <= r; x++) { const q = 1 - (x * x + y * y) / (r * r); if (q > 0) { const i = (((cy + y) | 0) & 255) * 256 + (((cx + x) | 0) & 255); h[i] = Math.max(h[i], q); } } }
    const im = g.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const i = y * 256 + x, dx = (h[y * 256 + ((x + 1) & 255)] - h[y * 256 + ((x + 255) & 255)]) * amp, dy = (h[((y + 1) & 255) * 256 + x] - h[((y + 255) & 255) * 256 + x]) * amp, l = Math.hypot(dx, dy, 1); im.data.set([128 - dx / l * 127, 128 + dy / l * 127, 128 + 127 / l, 255], i * 4); }
    g.putImageData(im, 0, 0);
  }, 22, true);
  let maps = null;
  const textures = () => maps || (maps = {
    leather: grain(5, 1.4), plastic: grain(2, 0.7),
    carbon: tex(64, 64, (g) => { g.fillStyle = '#17191d'; g.fillRect(0, 0, 64, 64); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const a = ((x + y) >> 1) & 1, gr = a ? g.createLinearGradient(x * 8, 0, x * 8 + 8, 0) : g.createLinearGradient(0, y * 8, 0, y * 8 + 8); gr.addColorStop(0, '#202329'); gr.addColorStop(0.5, '#4a505b'); gr.addColorStop(1, '#202329'); g.fillStyle = gr; g.fillRect(x * 8, y * 8, 8, 8); } }, 10),
    wood: tex(512, 128, (g) => { g.fillStyle = '#4a2a16'; g.fillRect(0, 0, 512, 128); let s = 3; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let n = 0; n < 90; n++) { g.strokeStyle = R() > 0.5 ? 'rgba(150,92,48,' + R() * 0.6 + ')' : 'rgba(24,12,6,' + R() * 0.6 + ')'; g.lineWidth = 0.6 + R() * 3; const y = R() * 128; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(150, y + R() * 24 - 12, 340, y + R() * 24 - 12, 512, y + R() * 10 - 5); g.stroke(); } }, 2),
    brushed: tex(256, 64, (g) => { for (let y = 0; y < 64; y++) { const v = 90 + Math.random() * 90 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, 256, 1); } }, 2, true)
  });

  /* بيئة انعكاس صغيرة: سماء وأرض ونوافذ مضيئة */
  function makeEnv(renderer) {
    const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
    const sky = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'varying vec3 p; void main(){ float h = normalize(p).y; vec3 c = h > 0.0 ? mix(vec3(0.75,0.82,0.9), vec3(0.45,0.52,0.66), h) : mix(vec3(0.3,0.27,0.22), vec3(0.04,0.04,0.04), -h); gl_FragColor = vec4(c,1.0); }' }));
    s.add(sky);
    for (const [x, y, z, w, h] of [[0, 3, -8, 9, 2.4], [-8, 1, 0, 0.2, 2], [8, 1, 0, 0.2, 2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.3) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    scene.environment = pm.fromScene(s, 0.02).texture; pm.dispose(); envOK = true;
  }

  function build(type, fov, aspect, paint) {
    for (const o of owned) o.dispose && o.dispose(); owned = []; root.clear(); wheel = null; hands = null; pedals = []; belt = null; shift = null; mirrors.forEach((m) => m.rt.dispose()); mirrors = []; lightbar = [];
    const kind = cockpitKind(type); P = PROFILES[kind] || PROFILES.eco;
    const H = Math.tan(fov * Math.PI / 360), A = aspect, tall = A < 0.9, hi = Q === 'high' || Q === 'ultra', seg = Q === 'low' ? 24 : hi ? 72 : 48, M = textures();
    const own = (x) => (owned.push(x), x);
    const std = (o) => { const m = own(new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.7, metalness: 0, side: THREE.DoubleSide }, o))); m.defines = Object.assign({}, m.defines, { SURF_NONE: '' }); return m; }; /* بلا حبيبات أسطح الشارع */
    const nm = (map, k) => (Q === 'low' ? {} : { normalMap: map, normalScale: new THREE.Vector2(k, k) });
    const mat = {
      dash: std({ color: P.dash, roughness: 0.78, ...nm(M.leather, 0.14) }),
      soft: std({ color: P.soft, roughness: 0.62, ...nm(M.leather, 0.2) }),
      seat: std({ color: P.seat, roughness: 0.66, ...nm(M.leather, 0.25) }),
      plastic: std({ color: 0x1f2024, roughness: 0.7, ...nm(M.plastic, 0.12) }),
      gloss: std({ color: 0x07080a, roughness: 0.16, metalness: 0.35 }),
      metal: std({ color: 0xb9c0c9, roughness: 0.34, metalness: 1, roughnessMap: Q === 'low' ? null : M.brushed }),
      rim: std({ color: P.wheel === 'yoke' ? 0x2a2b30 : 0x26272c, roughness: 0.5, ...nm(M.leather, 0.28) }),
      head: std({ color: P.bright ? 0xc6baa6 : 0x55575e, roughness: 0.95, ...nm(M.plastic, 0.2) }),
      pillar: std({ color: P.bright ? 0xa89d8b : 0x3a3c42, roughness: 0.9, ...nm(M.plastic, 0.15) }),
      stitch: std({ color: P.stitch, roughness: 0.6 }),
      rubber: std({ color: 0x0c0d0f, roughness: 0.95 }),
      paint: std({ color: paint, roughness: 0.28, metalness: 0.55 }),
      glow: own(new THREE.MeshBasicMaterial({ color: P.accent, toneMapped: false })),
      red: own(new THREE.MeshBasicMaterial({ color: 0xef4444, toneMapped: false }))
    };
    mat.trim = P.trim === 'carbon' ? std({ map: M.carbon, roughness: 0.3, metalness: 0.45 }) : P.trim === 'wood' ? std({ map: M.wood, roughness: 0.22, metalness: 0.1 }) : P.trim === 'yellow' ? std({ color: 0xe9b51c, roughness: 0.4, metalness: 0.3 }) : P.trim === 'gloss' ? mat.gloss : mat.metal;

    /* تحويل وحدات الشاشة إلى موضع ثلاثي الأبعاد */
    const X = (u, d) => u * A * H * d, Y = (v, d) => v * H * d, S = (k, d) => k * H * d, at = (o, u, v, d) => (o.position.set(X(u, d), Y(v, d), -d), o);
    const add = (geo, m, parent) => { own(geo); const o = new THREE.Mesh(geo, m); (parent || root).add(o); return o; };
    const rr = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2); s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
    /* صندوق بحواف مدوّرة */
    const slab = (w, h, dp, r, m, parent) => { const b = Math.min(dp * 0.3, w * 0.2, h * 0.2, r * 0.8), g = new THREE.ExtrudeGeometry(rr(w - b * 2, h - b * 2, Math.max(0.001, r - b)), { depth: Math.max(0.001, dp - b * 2), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: Q === 'low' ? 1 : 3, curveSegments: Q === 'low' ? 4 : 8 }); g.translate(0, 0, -(dp - b * 2) / 2); return add(g, m, parent); };
    const tube = (pts, r, m, closed, parent) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, 'centripetal'), Math.max(8, pts.length * (Q === 'low' ? 3 : 8)), r, Q === 'low' ? 5 : 10, closed), m, parent);
    const cyl = (r1, r2, h, m, parent) => add(new THREE.CylinderGeometry(r1, r2, h, Q === 'low' ? 10 : 28), m, parent);
    /* خياطة: غرز صغيرة على امتداد منحنى */
    const stitch = (pts, size, parent) => { if (Q === 'low') return; const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), n = Math.min(140, Math.max(6, Math.round(c.getLength() / (size * 2.4)))), geo = own(new THREE.BoxGeometry(size * 1.4, size * 0.32, size * 0.32)), im = new THREE.InstancedMesh(geo, mat.stitch, n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; o.position.copy(c.getPointAt(u)); o.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), c.getTangentAt(u)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } (parent || root).add(im); return im; };
    const V = (u, v, d) => new THREE.Vector3(X(u, d), Y(v, d), -d);
    /* سطح بين نقاط الشاشة (أعمدة وسقف): وجه بسماكة */
    const panel = (pts, d, thick, m) => { const s = new THREE.Shape(); pts.forEach(([u, v], i) => s[i ? 'lineTo' : 'moveTo'](X(u, d), Y(v, d))); const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: Q !== 'low', bevelThickness: thick * 0.5, bevelSize: S(0.012, d), bevelSegments: 2 }); const o = add(g, m); o.position.z = -d - thick; return o; };

    if (kind === 'tank') {
      const s = new THREE.Shape(), W = A * H; s.moveTo(-W * 1.6, -H * 1.6); s.lineTo(W * 1.6, -H * 1.6); s.lineTo(W * 1.6, H * 1.6); s.lineTo(-W * 1.6, H * 1.6);
      const hole = new THREE.Path(); hole.moveTo(-W * 0.97, -H * 0.42); hole.lineTo(W * 0.97, -H * 0.42); hole.lineTo(W * 0.97, H * 0.56); hole.lineTo(-W * 0.97, H * 0.56); s.holes.push(hole);
      const armor = std({ color: 0x4a5236, roughness: 0.75, metalness: 0.3, ...nm(M.plastic, 1) }); add(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2 }), armor).position.z = -1.1;
      for (const u of [-0.7, -0.35, 0, 0.35, 0.7]) for (const v of [-0.55, 0.68]) at(cyl(S(0.012, 1), S(0.012, 1), 0.02, mat.metal), u, v, 1).rotation.x = Math.PI / 2;
      at(slab(S(0.008, 1), S(0.14, 1), 0.004, 0.001, mat.gloss), 0, 0.06, 0.99); at(slab(S(0.22, 1) * A, S(0.008, 1), 0.004, 0.001, mat.gloss), 0, 0.06, 0.99);
      mergeStatic(root, new Set()); return;
    }

    /* القياسات حسب اتجاه الشاشة */
    const L = tall
      ? { dash: -0.2, wu: -0.29, wv: -0.43, wr: 0.47 * A, cv: -0.315, cw: 0.63 * A, su: 0.64, sv: -0.335, sw: 0.6 * A, ru: -0.02, rv: P.roof + 0.02, rw: 0.56 * A, mu: 0.76, mv: -0.11, mw: 0.3 * A, roof: P.roof + 0.16, pil: 0.04 }
      : { dash: -0.2, wu: -0.24, wv: -0.54, wr: 0.47, cv: -0.375, cw: 0.55, su: 0.33, sv: -0.375, sw: 0.66, ru: 0.08, rv: P.roof - 0.02, rw: 0.46, mu: 0.85, mv: -0.18, mw: 0.25, roof: P.roof + 0.25, pil: 0.03 };
    if (P.big) { L.wr *= 1.08; L.wv -= 0.04; L.rv = Math.min(L.rv, tall ? 0.64 : L.rv); }
    if (P.screen === 'tablet') { L.sw *= tall ? 1.06 : 1.12; L.sv -= 0.03; }
    if (P.screen === 'wide') L.sw *= tall ? 1.04 : 1.16;

    /* ——— غطاء المحرك بلون السيارة ——— */
    if (!P.big) {
      const hv = L.dash + (tall ? 0.04 : 0.055), hw = P.line === 'suv' ? 1.05 : P.line === 'ev' ? 0.84 : 0.94;
      panel([[-hw, L.dash - 0.05], [-hw * 0.72, hv - (P.line === 'suv' ? 0 : 0.015)], [0, hv + (P.line === 'sport' ? -0.02 : 0.004)], [hw * 0.72, hv - (P.line === 'suv' ? 0 : 0.015)], [hw, L.dash - 0.05]], 1.7, 0.02, mat.paint);
      if (P.line === 'sport') for (const k of [-1, 1]) panel([[k * 0.62, L.dash], [k * 0.34, hv + 0.02], [k * 0.22, L.dash]], 1.66, 0.02, mat.paint);
    }
    /* ——— التابلوه: سطح علوي بعمق حقيقي ثم الواجهة ——— */
    const shapeTop = {
      flat: [[-1.3, 0.02], [-0.7, 0.03], [0, 0.0], [0.7, 0.025], [1.3, 0.01]],
      sport: [[-1.3, -0.01], [-0.66, 0.045], [-0.3, 0.06], [0.1, -0.01], [0.55, 0.02], [1.3, -0.02]],
      lux: [[-1.3, 0.02], [-0.6, 0.035], [0.1, 0.005], [0.7, 0.04], [1.3, 0.02]],
      suv: [[-1.3, 0.05], [-0.65, 0.055], [-0.45, 0.02], [0.45, 0.02], [0.65, 0.055], [1.3, 0.05]],
      ev: [[-1.3, 0.0], [0, 0.0], [1.3, 0.0]]
    }[P.line];
    const lip = shapeTop.map(([u, dv]) => [u, L.dash + dv]);
    { /* السطح العلوي: شريط من حافة الواجهة إلى قاعدة الزجاج */
      const c = new THREE.CatmullRomCurve3(lip.map(([u, v]) => new THREE.Vector3(u, v, 0)), false, 'centripetal'), n = 40, pos = [], uv = [], idx = [];
      for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n); pos.push(X(p.x, 1.02), Y(p.y, 1.02), -1.02, X(p.x, 1.45), Y(p.y + 0.012, 1.45), -1.45); uv.push(i / n * 6, 0, i / n * 6, 1); if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); add(g.toNonIndexed(), mat.dash); g.dispose();
      const face = new THREE.Shape(); face.moveTo(X(-1.35, 1.05), Y(-1.3, 1.05)); c.getPoints(40).forEach((p) => face.lineTo(X(p.x, 1.05), Y(p.y - 0.006, 1.05))); face.lineTo(X(1.35, 1.05), Y(-1.3, 1.05));
      add(new THREE.ExtrudeGeometry(face, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: S(0.008, 1), bevelSegments: 2 }), mat.dash).position.z = -1.09;
      /* حافة علوية مبطنة وخياطة */
      tube(c.getPoints(24).map((p) => V(p.x, p.y - 0.012, 1.012)), S(0.017, 1), mat.soft, false);
      stitch(c.getPoints(24).map((p) => V(p.x, p.y - 0.034, 0.995)), S(0.007, 1));
    }
    /* شريط الزخرفة (كربون/خشب/معدن) وإضاءة محيطة */
    const tv = tall ? L.dash - 0.135 : L.dash - 0.15;
    if (P.line === 'ev') { at(slab(S(A * 2.5, 1), S(0.07, 1), 0.03, S(0.015, 1), mat.gloss), 0, tv + 0.02, 1.0); for (let i = 0; i < 9; i++) at(slab(S(A * 2.3, 1), S(0.003, 1), 0.01, 0.001, mat.metal), 0, tv - 0.004 + i * 0.006, 0.982); }
    else for (const [u, w] of [[-0.9, 0.34], [0.55, 1.0]]) at(slab(S(A * w, 1), S(P.line === 'lux' ? 0.095 : 0.045, 1), 0.025, S(0.016, 1), mat.trim), u, tv - (tall ? 0.085 : 0.02), 1.012);
    if (P.ambient) tube([[-1.2, tv - 0.14], [-0.5, tv - 0.125], [0.3, tv - 0.14], [1.2, tv - 0.125]].map(([u, v]) => V(u, v, 0.995)), S(0.0032, 1), mat.glow, false);
    /* فتحات التكييف */
    const vent = (u, v, k) => {
      const d = 0.985, g = new THREE.Group(); at(g, u, v, d); root.add(g); const r = S(k, d);
      if (P.vents === 'round') { add(new THREE.TorusGeometry(r, r * 0.17, 10, seg), mat.metal, g); add(new THREE.CircleGeometry(r * 0.95, seg), mat.gloss, g).position.z = -0.008; if (P.line === 'sport') add(new THREE.TorusGeometry(r * 0.78, r * 0.055, 8, seg), mat.red, g).position.z = 0.002; for (let i = 0; i < 6; i++) { const b = slab(r * 0.82, r * 0.13, 0.008, r * 0.05, mat.plastic, g); b.position.set(Math.cos(i * 1.047) * r * 0.45, Math.sin(i * 1.047) * r * 0.45, 0); b.rotation.z = i * 1.047; b.rotation.x = 0.5; } add(new THREE.TorusGeometry(r * 0.3, r * 0.06, 6, 24), mat.glow, g).position.z = 0.008; add(new THREE.SphereGeometry(r * 0.2, 14, 10), mat.metal, g); }
      else { const w = r * (P.vents === 'square' ? 2.1 : 2.7), h = r * (P.vents === 'square' ? 1.6 : 1.0); slab(w, h, 0.02, r * 0.25, mat.metal, g); slab(w * 0.86, h * 0.76, 0.02, r * 0.18, mat.gloss, g).position.z = 0.004; for (let i = -1; i <= 1; i++) { const b = slab(w * 0.8, h * 0.11, 0.012, r * 0.03, mat.plastic, g); b.position.set(0, i * h * 0.22, 0.014); b.rotation.x = 0.45; } slab(r * 0.14, h * 0.5, 0.012, r * 0.05, mat.metal, g).position.z = 0.02; }
    };
    const vv = L.dash - (tall ? 0.085 : 0.1);
    vent(tall ? -0.85 : -0.78, vv, tall ? 0.065 * A * 2 : 0.07);
    vent(tall ? 0.9 : 0.8, vv, tall ? 0.065 * A * 2 : 0.07);
    if (!tall) vent(0.02, L.dash - 0.085, 0.045);

    /* ——— لوحة العدادات وغطاؤها ——— */
    const cd = 0.965, cw = S(L.cw, cd), ch = cw * 224 / 512, cg = new THREE.Group(); at(cg, L.wu, L.cv, cd); root.add(cg);
    slab(cw * 1.1, ch * 1.16, 0.03, ch * (P.line === 'ev' || P.line === 'lux' ? 0.14 : 0.4), mat.gloss, cg).position.z = -0.022;
    const screenMat = (tx) => own(new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, transparent: true }));
    add(new THREE.PlaneGeometry(cw, ch), screenMat(clu.tx), cg).position.z = 0.004;
    if (P.line !== 'ev') { /* قبعة العدادات المنحنية */
      const top = []; for (let i = 0; i <= 12; i++) { const k = i / 12 * 2 - 1; top.push(new THREE.Vector3(k * cw * 0.6, ch * (0.62 + (P.line === 'sport' ? 0.16 : 0.1) * (1 - k * k)) - (Math.abs(k) > 0.95 ? ch * 0.16 : 0), 0.02)); }
      tube(top, ch * 0.085, mat.dash, false, cg); tube([new THREE.Vector3(-cw * 0.6, ch * 0.46, 0.02), new THREE.Vector3(-cw * 0.6, -ch * 0.4, 0.01)], ch * 0.05, mat.dash, false, cg); tube([new THREE.Vector3(cw * 0.6, ch * 0.46, 0.02), new THREE.Vector3(cw * 0.6, -ch * 0.4, 0.01)], ch * 0.05, mat.dash, false, cg);
      stitch(top.map((p) => new THREE.Vector3(p.x * 0.98, p.y - ch * 0.02, p.z + ch * 0.09)), ch * 0.025, cg);
    }
    /* ——— الشاشة الوسطية ——— */
    const sd = 0.945, sw = S(L.sw, sd), sh = sw * screenRatio(tall), sg = new THREE.Group(); at(sg, L.su, L.sv - (P.screen === 'tablet' ? 0.02 : 0), sd); root.add(sg); if (!tall && (P.screen === 'angled' || P.screen === 'wide')) sg.rotation.y = -0.16; if (P.screen === 'tablet') sg.rotation.x = -0.08;
    slab(sw * 1.08, sh * 1.12, 0.022, sw * 0.04, mat.gloss, sg).position.z = -0.016; slab(sw * 1.11, sh * 1.15, 0.008, sw * 0.045, mat.metal, sg).position.z = -0.03;
    add(new THREE.PlaneGeometry(sw, sh), screenMat(scr.tx), sg).position.z = 0.004;
    /* مقابض وأزرار التكييف أسفل الشاشة */
    const by = L.sv - (tall ? 0.19 : 0.245);
    if (P.line !== 'ev') {
      at(slab(S(L.sw * 1.05, 1), S(0.075, 1), 0.02, S(0.02, 1), mat.plastic), L.su, by, 0.975);
      for (const k of [-0.38, 0.38]) { const kn = at(cyl(S(0.024, 0.95), S(0.026, 0.95), 0.028, mat.metal), L.su + k * L.sw / A, by, 0.95); kn.rotation.x = Math.PI / 2; const ring = at(add(new THREE.TorusGeometry(S(0.028, 0.95), S(0.003, 0.95), 6, 32), mat.glow), L.su + k * L.sw / A, by, 0.94); ring.visible = true; }
      for (let i = -2; i <= 2; i++) at(slab(S(L.sw * 0.09, 1), S(0.026, 1), 0.012, S(0.006, 1), mat.gloss), L.su + i * L.sw * 0.11 / A, by - 0.012, 0.955);
      at(slab(S(L.sw * 0.09, 1), S(0.022, 1), 0.012, S(0.006, 1), mat.red), L.su, by + 0.022, 0.955);
      { const ac = tex(340, 40, (g) => { g.fillStyle = '#04060a'; g.fillRect(0, 0, 340, 40); g.fillStyle = '#e8eefc'; g.font = '700 24px Arial'; g.textAlign = 'center'; g.fillText('22.0\u00b0', 40, 29); g.fillText('22.0\u00b0', 300, 29); g.strokeStyle = '#ff5a4a'; g.lineWidth = 3; g.beginPath(); g.moveTo(170, 7); g.lineTo(185, 32); g.lineTo(155, 32); g.closePath(); g.stroke(); g.fillStyle = '#7dd3fc'; g.fillText('A/C', 108, 29); g.fillText('AUTO', 232, 29, 60); }); own(ac);
        const aw = S(L.sw * 0.6, 0.95); at(add(new THREE.PlaneGeometry(aw, aw * 40 / 340), own(new THREE.MeshBasicMaterial({ map: ac, toneMapped: false }))), L.su, by + 0.022, 0.938); }
    }
    if (P.meter) { at(slab(S(L.sw * 0.6, 1), S(0.075, 1), 0.06, S(0.014, 1), mat.gloss), L.su, L.dash + 0.03, 0.96); at(slab(S(L.sw * 0.3, 1), S(0.026, 1), 0.006, 0.002, mat.glow), L.su - L.sw * 0.1 / A, L.dash + 0.03, 0.92); }

    /* ——— المقود ——— */
    const wd = 0.8, R = S(L.wr, wd), thick = R * P.grip, wg = new THREE.Group(); at(wg, L.wu, L.wv, wd); wg.rotation.x = -0.22; root.add(wg);
    wheel = new THREE.Group(); wg.add(wheel);
    const C = (a, k = 1) => new THREE.Vector3(Math.cos(a) * R * k, Math.sin(a) * R * k, 0);
    const rimPts = [];
    if (P.wheel === 'flat') { for (let i = 0; i <= 22; i++) rimPts.push(C(-Math.PI * 0.25 + i / 22 * Math.PI * 1.5)); rimPts.push(new THREE.Vector3(-R * 0.45, -R * 0.75, 0), new THREE.Vector3(0, -R * 0.75, 0), new THREE.Vector3(R * 0.45, -R * 0.75, 0)); }
    else if (P.wheel === 'yoke') { for (let i = 0; i <= 14; i++) rimPts.push(C(Math.PI * 0.02 + i / 14 * Math.PI * 0.96)); rimPts.push(C(Math.PI * 1.14), new THREE.Vector3(-R * 0.55, -R * 0.62, 0), new THREE.Vector3(0, -R * 0.62, 0), new THREE.Vector3(R * 0.55, -R * 0.62, 0), C(Math.PI * 1.86)); }
    else for (let i = 0; i < 36; i++) rimPts.push(C(i / 36 * Math.PI * 2));
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts, true, 'centripetal'), seg * 2, thick * 0.55, Q === 'low' ? 8 : 16, true), mat.rim, wheel);
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts.map((p) => p.clone().multiplyScalar(1 - P.grip * 0.62).setZ(thick * 0.1)), true, 'centripetal'), seg * 2, thick * 0.075, 6, true), mat.metal, wheel);
    if (P.line === 'lux') { const pts = []; for (let i = 0; i <= 16; i++) pts.push(C(Math.PI * 0.2 + i / 16 * Math.PI * 0.6)); tube(pts, thick * 0.585, mat.trim, false, wheel); }
    { const pts = []; for (let i = 0; i <= 40; i++) pts.push(C(Math.PI * 0.06 + i / 40 * Math.PI * 0.88, 1 - P.grip * 0.5).setZ(thick * 0.3)); if (P.line !== 'lux') stitch(pts, thick * 0.11, wheel); }
    for (const k of [-1, 1]) { const pts = []; for (let i = -3; i <= 3; i++) pts.push(C((k < 0 ? Math.PI : 0) + i * 0.09 * k + 0.22 * k)); tube(pts, thick * 0.68, mat.rim, false, wheel); } /* قبضتا اليدين */
    if (P.mark) tube([C(Math.PI / 2 - 0.06), C(Math.PI / 2), C(Math.PI / 2 + 0.06)], thick * 0.6, P.line === 'sport' ? mat.red : mat.glow, false, wheel);
    /* الأذرع */
    const arm = (pts, m, dp) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x * R, y * R)); const g = new THREE.ExtrudeGeometry(s, { depth: dp, bevelEnabled: true, bevelThickness: thick * 0.16, bevelSize: thick * 0.12, bevelSegments: Q === 'low' ? 1 : 3 }); g.translate(0, 0, -dp / 2); return add(g, m, wheel); };
    for (const k of [-1, 1]) {
      arm([[k * 0.22, 0.14], [k * 0.96, 0.12], [k * 0.96, -0.08], [k * 0.24, -0.2]], mat.plastic, thick * 0.45);
      arm([[k * 0.34, 0.02], [k * 0.84, 0.05], [k * 0.84, -0.02], [k * 0.34, -0.08]], mat.metal, thick * 0.75);
      /* عنقود أزرار: قرص اتجاهات وأربعة أزرار وزران مسطحان تحته */
      { const cx = k * R * 0.52, cy = R * 0.02, z = thick * 0.62;
        const disc = cyl(R * 0.098, R * 0.104, thick * 0.34, mat.gloss, wheel); disc.rotation.x = Math.PI / 2; disc.position.set(cx, cy, z);
        add(new THREE.TorusGeometry(R * 0.1, R * 0.008, 6, 32), mat.metal, wheel).position.set(cx, cy, z + thick * 0.18);
        const ok = cyl(R * 0.03, R * 0.03, thick * 0.22, mat.plastic, wheel); ok.rotation.x = Math.PI / 2; ok.position.set(cx, cy, z + thick * 0.24);
        for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) slab(R * 0.022, R * 0.022, thick * 0.12, R * 0.008, mat.metal, wheel).position.set(cx + ax * R * 0.065, cy + ay * R * 0.065, z + thick * 0.22);
        for (let i = 0; i < 2; i++) { const b = slab(R * 0.085, R * 0.05, thick * 0.3, R * 0.016, mat.gloss, wheel); b.position.set(cx + k * R * (-0.06 + i * 0.11), cy - R * 0.14, z - thick * 0.02); slab(R * 0.04, R * 0.008, thick * 0.1, R * 0.003, i ? mat.metal : mat.glow, wheel).position.set(b.position.x, b.position.y, z + thick * 0.16); }
        slab(R * 0.11, R * 0.016, thick * 0.2, R * 0.006, mat.glow, wheel).position.set(cx, cy + R * 0.125, z); }
      if (P.paddles) { const pd = slab(R * 0.11, R * 0.3, thick * 0.3, R * 0.045, mat.gloss, wg); pd.position.set(k * R * 0.72, R * 0.24, -thick * 1.3); pd.rotation.z = k * 0.25; }
    }
    if (P.spokes === 4) for (const k of [-1, 1]) arm([[k * 0.12, -0.2], [k * 0.3, -0.18], [k * 0.66, -0.7], [k * 0.52, -0.8]], mat.plastic, thick * 0.4);
    else if (P.spokes === 3) { arm([[-0.16, -0.18], [0.16, -0.18], [0.1, P.wheel === 'flat' ? -0.74 : -0.94], [-0.1, P.wheel === 'flat' ? -0.74 : -0.94]], mat.plastic, thick * 0.4); arm([[-0.05, -0.34], [0.05, -0.34], [0.035, -0.66], [-0.035, -0.66]], mat.metal, thick * 0.65); }
    const hub = slab(R * 0.64, R * 0.58, thick * 1.1, R * 0.14, mat.soft, wheel); hub.position.set(0, -R * 0.03, thick * 0.1);
    { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); drawVLab(g);
      const tx = own(new THREE.CanvasTexture(c)); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
      add(new THREE.PlaneGeometry(R * 0.5, R * 0.5), own(new THREE.MeshBasicMaterial({ map: tx, color: 0xe4e4e4, transparent: true, toneMapped: false })), wheel).position.set(0, -R * 0.03, thick * 0.82); }
    if (Q !== 'low') { const pts = []; const hw = R * 0.28, hh = R * 0.265; for (const [x, y] of [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh], [-hw, -hh]]) pts.push(new THREE.Vector3(x, y - R * 0.03, thick * 0.69)); for (let i = 0; i < 4; i++) stitch([pts[i], pts[i + 1]], thick * 0.09, wheel); }
    /* كفّا السائق بقفازين أسودين: مجسم إيد بشرية حقيقي ملتف حول المقود (handgeo.js)، وساعدان يتبعانهما */
    arms = []; hands = null;
    if (kind !== 'bus') {
      const skin = std({ color: 0xffffff, vertexColors: true, roughness: 0.46, side: THREE.FrontSide, ...nm(M.leather, 0.18) }), gaunt = std({ color: 0x282a31, roughness: 0.46 }), sleeve = std({ color: 0x1c1d22, roughness: 0.82, ...nm(M.leather, 0.35) });
      hands = new THREE.Group(); wg.add(hands);
      for (const k of [-1, 1]) {
        const a = k < 0 ? Math.PI : 0, h = HANDS[k < 0 ? 'left' : 'right'], o = add(handGeometry(h), skin, hands); o.position.copy(C(a)); o.scale.setScalar(R); hands.updateWorldMatrix(true, false);
        const wrist = C(a).add(new THREE.Vector3(h.wrist[0], h.wrist[1], h.wrist[2]).multiplyScalar(R)), elbow = root.worldToLocal(hands.localToWorld(new THREE.Vector3(k * 2.1, -2.3, 1.3).multiplyScalar(R))); /* الساعد امتداد طبيعي للرسغ */
        arms.push({ r: R, wrist, elbow, fore: cyl(R * 0.19, R * 0.31, 1, sleeve), cuff: cyl(R * 0.197, R * 0.202, 1, mat.red), band: cyl(R * 0.128, R * 0.192, 1, gaunt), pipe: cyl(R * 0.163, R * 0.168, 1, mat.red) });
      }
    }

    /* عمود المقود وأذرع الإشارة والمساحات */
    { const col = cyl(R * 0.17, R * 0.2, R * 0.7, mat.plastic, wg); col.rotation.x = Math.PI / 2; col.position.z = -R * 0.42; for (const k of [-1, 1]) { const s = tube([new THREE.Vector3(k * R * 0.16, -R * 0.02, -R * 0.25), new THREE.Vector3(k * R * 0.62, R * 0.07, -R * 0.2), new THREE.Vector3(k * R * 0.86, R * 0.12, -R * 0.12)], R * 0.035, mat.plastic, false, wg); s.renderOrder = 0; const tip = cyl(R * 0.05, R * 0.05, R * 0.14, mat.gloss, wg); tip.position.set(k * R * 0.88, R * 0.125, -R * 0.11); tip.rotation.z = Math.PI / 2 - k * 0.18; } }

    /* ——— الكونسول وناقل الحركة ——— */
    const su = tall ? 0.5 : 0.3, sv = tall ? -0.74 : -0.86, gd = 0.82;
    { const c = at(slab(S(tall ? 0.6 * A : 0.34, gd), S(0.42, gd), 0.1, S(0.05, gd), mat.soft), su, sv - 0.12, gd + 0.08); c.rotation.x = -0.55; const tp = at(slab(S(tall ? 0.46 * A : 0.26, gd), S(0.24, gd), 0.02, S(0.03, gd), mat.trim), su, sv - 0.03, gd); tp.rotation.x = -0.75;
      shift = new THREE.Group(); at(shift, su, sv, gd - 0.03); root.add(shift); const k = S(0.07, gd);
      if (P.shifter === 'manual') { cyl(k * 0.3, k * 0.7, k * 1.1, mat.rubber, shift).position.y = k * 0.3; cyl(k * 0.14, k * 0.14, k * 1.3, mat.metal, shift).position.y = k * 1.1; add(new THREE.SphereGeometry(k * 0.46, 20, 14), mat.rim, shift).position.y = k * 1.9; }
      else if (P.shifter === 'sport') { cyl(k * 0.55, k * 0.7, k * 0.3, mat.metal, shift).position.y = k * 0.2; slab(k * 0.62, k * 1.3, k * 0.7, k * 0.28, mat.rim, shift).position.y = k * 0.95; slab(k * 0.5, k * 0.16, k * 0.72, k * 0.05, mat.red, shift).position.y = k * 1.5; }
      else if (P.shifter === 'crystal') { cyl(k * 0.75, k * 0.8, k * 0.25, mat.metal, shift).position.y = k * 0.15; add(new THREE.IcosahedronGeometry(k * 0.55, 1), std({ color: 0xdfeaf5, roughness: 0.05, metalness: 0.9, flatShading: true }), shift).position.y = k * 0.65; }
      else if (P.shifter === 'chunky') { cyl(k * 0.4, k * 0.8, k * 0.9, mat.rubber, shift).position.y = k * 0.3; slab(k * 0.85, k * 1.1, k * 0.85, k * 0.3, mat.rim, shift).position.y = k * 1.3; slab(k * 0.9, k * 0.2, k * 0.88, k * 0.06, mat.metal, shift).position.y = k * 1.2; cyl(k * 0.32, k * 0.36, k * 0.55, mat.metal, shift).position.set(k * 1.5, k * 0.2, 0); }
      else { slab(k * 1.2, k * 0.35, k * 0.7, k * 0.1, mat.gloss, shift).position.y = k * 0.2; slab(k * 0.6, k * 0.42, k * 0.3, k * 0.1, mat.metal, shift).position.y = k * 0.55; slab(k * 0.4, k * 0.06, k * 0.32, k * 0.02, mat.glow, shift).position.y = k * 0.8; } }
    /* ——— الأرضية والدواسات ——— */
    { const f = at(slab(S(A * 2.6, 1), 0.03, 0.8, 0.01, mat.rubber), 0, -1.22, 0.9); f.rotation.x = 0.1;
      for (const [u, w] of [[L.wu - 0.2, 0.05], [L.wu + 0.22, 0.038]]) { const g = new THREE.Group(); at(g, u, -0.97, 0.9); root.add(g); const pl = slab(S(w * (tall ? A * 2 : 1), 0.9), S(0.13, 0.9), 0.02, S(0.012, 0.9), mat.metal, g); for (let i = -1; i <= 1; i += 2) for (let j = -2; j <= 2; j++) { const h_ = add(new THREE.CircleGeometry(S(0.007, 0.9), 10), mat.rubber, g); h_.position.set(i * S(w * (tall ? A * 2 : 1), 0.9) * 0.24, S(0.02, 0.9) + j * S(0.022, 0.9), 0.015); } pl.position.y = S(0.02, 0.9); for (let i = -2; i <= 2; i++) slab(S(w * (tall ? A * 2 : 1) * 0.8, 0.9), S(0.01, 0.9), 0.008, 0.001, mat.rubber, g).position.set(0, S(0.02 + i * 0.022, 0.9), 0.014); cyl(0.008, 0.008, 0.12, mat.plastic, g).position.set(0, S(0.1, 0.9), -0.03); pedals.push(g); } }

    /* ——— الأعمدة والسقف والأبواب ——— */
    const roofV = L.roof, pil = L.pil, rk = P.line === 'sport' ? 0.08 : P.line === 'suv' ? 0.01 : 0.05, edge = tall ? 1.14 : 1.08;
    for (const k of [-1, 1]) {
      panel([[k * 1.45, L.dash - 0.05], [k * (edge + (k < 0 ? 0 : 0.02)), L.dash - 0.01], [k * (edge - pil - rk), roofV], [k * 1.45, roofV]], 1.12, 0.04, mat.pillar);
      tube([V(k * edge, L.dash - 0.01, 1.09), V(k * (edge - (pil + rk) * 0.5), (L.dash + roofV) / 2, 1.09), V(k * (edge - pil - rk), roofV, 1.09)], S(0.009, 1.09), mat.rubber, false); /* إطار الزجاج المطاطي */
    }
    panel([[-1.5, roofV], [-0.6, roofV - 0.015], [0, roofV - 0.02], [0.6, roofV - 0.015], [1.5, roofV], [1.5, 1.7], [-1.5, 1.7]], 1.08, 0.05, mat.head);
    tube([V(-1.04, roofV, 1.02), V(-0.45, roofV - 0.014, 1.02), V(0, roofV - 0.018, 1.02), V(0.45, roofV - 0.014, 1.02), V(1.04, roofV, 1.02)], S(0.014, 1.02), mat.pillar, false);
    for (const u of [-0.55, 0.52]) { const vis = at(slab(S(tall ? 0.6 * A : 0.46, 1), S(0.11, 1), 0.02, S(0.035, 1), mat.head), u, roofV + 0.055, 1.0); vis.rotation.x = 0.25; }
    at(slab(S(0.16 * Math.max(A, 0.6), 0.98), S(0.04, 0.98), 0.02, S(0.012, 0.98), mat.gloss), 0.02, roofV + 0.01, 0.985);
    if (P.ambient) at(slab(S(0.07 * Math.max(A, 0.6), 0.96), S(0.01, 0.96), 0.008, 0.001, mat.glow), 0.02, roofV + 0.005, 0.965);
    if (P.handles) for (const k of [-1, 1]) tube([V(k * 0.9, roofV + 0.01, 0.95), V(k * 0.84, roofV - 0.06, 0.93), V(k * 0.72, roofV - 0.065, 0.93), V(k * 0.66, roofV + 0.005, 0.95)], S(0.013, 0.94), mat.plastic, false);
    if (P.cage) for (const k of [-1, 1]) tube([V(k * 0.98, L.dash, 1.05), V(k * 0.72, roofV - 0.05, 1.0), V(k * 0.1, roofV - 0.02, 1.0)], S(0.016, 1.02), mat.metal, false);
    if (P.bar) { lightbar = [at(slab(S(A * 0.36, 1), S(0.035, 1), 0.02, S(0.01, 1), mat.red), -0.3, roofV - 0.005, 0.99), at(slab(S(A * 0.36, 1), S(0.035, 1), 0.02, S(0.01, 1), own(new THREE.MeshBasicMaterial({ color: 0x3b82f6, toneMapped: false }))), 0.45, roofV - 0.005, 0.99)]; }
    /* لوحا البابين: مسند ومقبض وسماعة وأزرار */
    for (const k of [-1, 1]) {
      const g = new THREE.Group(); at(g, k * (tall ? 1.2 : 1.1), L.dash - 0.34, 0.94); g.rotation.y = -k * 0.62; root.add(g); const w = S(tall ? 0.55 * A : 0.42, 0.94), h = S(0.62, 0.94);
      slab(w, h, 0.05, w * 0.12, mat.dash, g); slab(w * 0.86, h * 0.2, 0.05, w * 0.08, mat.soft, g).position.set(0, h * 0.02, 0.035); slab(w * 0.9, h * 0.07, 0.03, w * 0.03, mat.trim, g).position.set(0, h * 0.33, 0.03);
      tube([new THREE.Vector3(-w * 0.28, h * 0.19, 0.035), new THREE.Vector3(-w * 0.2, h * 0.21, 0.065), new THREE.Vector3(w * 0.14, h * 0.21, 0.065), new THREE.Vector3(w * 0.22, h * 0.19, 0.035)], h * 0.022, mat.metal, false, g);
      add(new THREE.TorusGeometry(w * 0.22, w * 0.02, 8, seg), mat.metal, g).position.set(0, -h * 0.28, 0.035); add(new THREE.CircleGeometry(w * 0.21, seg), mat.gloss, g).position.set(0, -h * 0.28, 0.028);
      for (let i = 0; i < 3; i++) slab(w * 0.1, h * 0.03, 0.012, w * 0.015, mat.gloss, g).position.set(-w * 0.16 + i * w * 0.14, h * 0.07, 0.066);
      stitch([new THREE.Vector3(-w * 0.4, h * 0.135, 0.064), new THREE.Vector3(w * 0.4, h * 0.135, 0.064)], h * 0.008, g);
      tube([V(k * 1.3, L.dash + 0.0, 1.0), V(k * 1.02, L.dash - 0.075, 0.98)], S(0.022, 1), mat.soft, false);
    }
    /* المقاعد: مقعد الراكب وظهر مقعد السائق (يظهران عند الالتفات) */
    const seat = (x, z, ry) => {
      const g = new THREE.Group(); g.position.set(x, -0.62, z); g.rotation.y = ry; root.add(g);
      const back = slab(0.46, 0.62, 0.11, 0.12, mat.seat, g); back.position.y = 0.16; back.rotation.x = -0.12; slab(0.24, 0.17, 0.09, 0.06, mat.seat, g).position.set(0, 0.57, 0.05); slab(0.46, 0.12, 0.46, 0.05, mat.seat, g).position.set(0, -0.2, -0.2);
      for (const k of [-1, 1]) { slab(0.09, 0.52, P.bolsters ? 0.19 : 0.14, 0.04, mat.soft, g).position.set(k * 0.23, 0.14, -0.03); cyl(0.012, 0.012, 0.14, mat.metal, g).position.set(k * 0.06, 0.47, 0.05); stitch([new THREE.Vector3(k * 0.13, -0.1, -0.02), new THREE.Vector3(k * 0.14, 0.18, -0.045), new THREE.Vector3(k * 0.13, 0.42, -0.072)], 0.006, g); }
    };
    seat(Math.max(0.55, X(1.0, 1) + 0.18), -0.34, 0); seat(-0.02, 0.36, 0); if (!tall) seat(0.75, 0.55, 0);
    /* قشرة خلفية: تظهر عند الالتفات حتى لا يبقى فراغ */
    { const b = slab(2.2, 0.75, 0.06, 0.1, mat.dash); b.position.set(0, -0.66, 0.95); const top = slab(2.2, 0.08, 0.9, 0.03, mat.head); top.position.set(0, 0.55, 0.55); for (const k of [-1, 1]) { const side = slab(0.06, 0.62, 1.2, 0.02, mat.dash); side.position.set(k * 1.05, -0.62, 0.35); const bp = slab(0.08, 1.1, 0.12, 0.03, mat.pillar); bp.position.set(k * 1.02, 0.05, 0.12); slab(0.045, 0.75, 0.012, 0.005, mat.rubber).position.set(k * 0.975, 0.02, 0.1); } }
    /* حزام السائق: يظهر بعد ربطه */
    belt = new THREE.Group(); root.add(belt);
    { const pts = [[-1.12, -0.25], [-0.86, -0.62], [-0.55, -1.02]].map(([u, v]) => V(u, v, 0.66)); const curve = new THREE.CatmullRomCurve3(pts), n = 16, pos = [], w = S(0.045, 0.66); for (let i = 0; i < n; i++) { const a = curve.getPoint(i / n), b = curve.getPoint((i + 1) / n); pos.push(a.x - w, a.y - w * 0.4, a.z, b.x - w, b.y - w * 0.4, b.z, a.x + w * 0.4, a.y + w * 0.5, a.z, a.x + w * 0.4, a.y + w * 0.5, a.z, b.x - w, b.y - w * 0.4, b.z, b.x + w * 0.4, b.y + w * 0.5, b.z); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); add(g, std({ color: 0x16181d, roughness: 0.6 }), belt); }

    /* ——— المرايا: تعرض المشهد الحقيقي خلف السيارة ——— */
    const res = Q === 'ultra' ? 512 : Q === 'high' ? 384 : Q === 'med' ? 256 : 160;
    const mirror = (id, u, v, d, w, h, ry) => {
      const g = new THREE.Group(); at(g, u, v, d); g.rotation.y = ry; root.add(g);
      slab(w * 1.14, h * 1.26, 0.035, h * 0.42, id === 'rear' ? mat.gloss : mat.paint, g).position.z = -0.028; slab(w * 1.05, h * 1.1, 0.012, h * 0.38, mat.rubber, g).position.z = -0.008;
      const rt = new THREE.WebGLRenderTarget(res, Math.max(64, Math.round(res * h / w))); rt.texture.repeat.x = -1; rt.texture.offset.x = 1;
      const geo = new THREE.ShapeGeometry(rr(w, h, h * 0.34), 10), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
      const glass = add(geo, own(new THREE.MeshBasicMaterial({ map: rt.texture, color: 0xdfe6ee })), g); glass.position.z = 0.002;
      mirrors.push({ id, rt, asp: w / h, fresh: false, glass });
    };
    const rw = S(L.rw, 0.97);
    mirror('rear', L.ru, L.rv, 0.97, rw, rw * 0.31, 0);
    at(cyl(S(0.012, 1), S(0.012, 1), S(Math.max(0.03, L.roof - L.rv), 1), mat.gloss), L.ru, (L.roof + L.rv) / 2, 1.0);
    const mw = S(L.mw, 1.0);
    mirror('left', -L.mu, L.mv, 1.0, mw, mw * 0.68, 0.28); mirror('right', L.mu, L.mv, 1.0, mw, mw * 0.68, -0.28);
    for (const k of [-1, 1]) tube([V(k * L.mu, L.mv - 0.03, 1.03), V(k * (L.mu + 0.14), L.mv - 0.06, 1.03)], S(0.018, 1), mat.plastic, false);

    /* ——— الزجاج الأمامي: انعكاس خفيف ومساحتان ——— */
    { const gl = tex(256, 512, (g) => { const tint = g.createLinearGradient(0, 0, 0, 150); tint.addColorStop(0, 'rgba(20,40,70,.55)'); tint.addColorStop(1, 'rgba(20,40,70,0)'); g.fillStyle = tint; g.fillRect(0, 0, 256, 150); g.save(); g.translate(128, 256); g.rotate(0.55); for (const [x, w, a] of [[-60, 34, 0.05], [-14, 9, 0.07], [96, 52, 0.035]]) { const s = g.createLinearGradient(x, 0, x + w, 0); s.addColorStop(0, 'rgba(255,255,255,0)'); s.addColorStop(0.5, `rgba(255,255,255,${a})`); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(x, -400, w, 800); } g.restore(); });
      own(gl); const m = own(new THREE.MeshBasicMaterial({ map: gl, transparent: true, depthWrite: false, toneMapped: false })); const pl = at(add(new THREE.PlaneGeometry(S(A * 2.5, 1.3), S(roofV - L.dash, 1.3)), m), 0, (roofV + L.dash) / 2, 1.3); pl.renderOrder = 5;
      for (const [u0, u1] of [[-0.86, -0.2], [0.02, 0.7]]) tube([V(u0, L.dash + 0.015, 1.25), V((u0 + u1) / 2, L.dash + 0.045, 1.25), V(u1, L.dash + 0.052, 1.25)], S(0.004, 1.25), mat.rubber, false); }

    if (Q === 'low') scene.environmentIntensity = 0.7; else scene.environmentIntensity = 1;
    mergeStatic(root, new Set([...lightbar, ...arms.flatMap((m) => [m.fore, m.cuff, m.band, m.pipe]), ...(hands ? hands.children : [])])); placeArms();
  }

  const AW = new THREE.Vector3(), AD = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  function placeArms() {
    if (!hands || !arms.length) return;
    hands.updateWorldMatrix(true, false);
    for (const m of arms) {
      const R0 = m.r;
      AW.copy(m.wrist).applyMatrix4(hands.matrixWorld); root.worldToLocal(AW); AD.subVectors(AW, m.elbow); const len = AD.length(); AD.normalize();
      const put = (o, from, size) => { o.position.copy(m.elbow).addScaledVector(AD, from); o.quaternion.setFromUnitVectors(UP, AD); o.scale.set(1, size, 1); };
      /* نصف القطر العلوي للأسطوانة عند الرسغ */
      const end = len - R0 * 0.42; /* الكم ثم شريط أحمر ثم رقبة القفاز تضيق حتى فتحة الرسغ */
      put(m.fore, end / 2, end); put(m.cuff, end, R0 * 0.07); put(m.band, end + R0 * 0.24, R0 * 0.48); put(m.pipe, end + R0 * 0.2, R0 * 0.03);
    }
  }

  /* ——— العدادات ——— */
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return { c, g: c.getContext('2d'), tx }; };
  const scr = canvas(512, 384), clu = canvas(512, 224);
  const text = (g, s, x, y, size, color, weight, max) => { g.fillStyle = color; g.font = (weight || 700) + ' ' + size + 'px Cairo, Arial, sans-serif'; g.fillText(s, x, y, max); };
  function dial(g, cx, cy, r, val, max, step, label, red) {
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25, A = (v) => a0 + (a1 - a0) * Math.min(1, Math.max(0, v / max));
    g.lineCap = 'butt'; const bg = g.createRadialGradient(cx, cy, r * 0.2, cx, cy, r); bg.addColorStop(0, '#10131a'); bg.addColorStop(1, '#030406'); g.fillStyle = bg; g.beginPath(); g.arc(cx, cy, r + 5, 0, 7); g.fill();
    g.lineWidth = 3; g.strokeStyle = P.gauges === 'lux' ? '#cbb58a' : '#56606e'; g.stroke();
    g.lineWidth = 5; g.strokeStyle = P.accent; g.beginPath(); g.arc(cx, cy, r - 2, a0, A(val)); g.stroke();
    if (red) { g.strokeStyle = '#ef4444'; g.beginPath(); g.arc(cx, cy, r - 2, A(red), a1); g.stroke(); }
    for (let v = 0; v <= max + 1e-6; v += step) { const a = A(v), c = Math.cos(a), s = Math.sin(a); g.strokeStyle = '#cbd5e1'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + c * (r - 6), cy + s * (r - 6)); g.lineTo(cx + c * (r - 14), cy + s * (r - 14)); g.stroke(); text(g, String(max > 1000 ? v / 1000 : v), cx + c * (r - 27), cy + s * (r - 27) + 4, 12, '#cbd5e1', 600); }
    const a = A(val); g.strokeStyle = P.gauges === 'lux' ? '#f6e3bd' : '#ff5a4a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - Math.cos(a) * 10, cy - Math.sin(a) * 10); g.lineTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12)); g.stroke(); g.fillStyle = '#9ca3af'; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
    text(g, label, cx, cy + r * 0.62, 15, '#94a3b8', 700);
  }
  function bar(g, x, y, w, val, color, label) { g.fillStyle = '#1f2937'; g.fillRect(x, y, w, 7); g.fillStyle = color; g.fillRect(x, y, w * Math.max(0, Math.min(1, val)), 7); text(g, label, x + w / 2, y - 4, 12, '#94a3b8', 700); }
  /* رموز التنبيه مرسومة (بلا إيموجي) */
  function lamp(g, id, x, y, on, color) {
    g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = on ? color : '#2a303b'; g.lineWidth = 3; g.lineCap = g.lineJoin = 'round'; g.beginPath();
    if (id === 'left' || id === 'right') { const k = id === 'left' ? -1 : 1; g.moveTo(k * 13, 0); g.lineTo(0, -11); g.lineTo(0, -5); g.lineTo(-k * 11, -5); g.lineTo(-k * 11, 5); g.lineTo(0, 5); g.lineTo(0, 11); g.closePath(); g.fill(); }
    else if (id === 'head') { g.arc(2, 0, 9, -Math.PI / 2, Math.PI / 2); g.closePath(); g.stroke(); for (const d of [-6, 0, 6]) { g.beginPath(); g.moveTo(-3, d); g.lineTo(-13, d + 1.5); g.stroke(); } }
    else if (id === 'belt') { g.arc(0, -8, 4, 0, 7); g.fill(); g.beginPath(); g.moveTo(-6, 11); g.lineTo(-6, -1); g.lineTo(6, -1); g.lineTo(6, 11); g.stroke(); g.beginPath(); g.moveTo(-7, -2); g.lineTo(8, 10); g.stroke(); }
    else if (id === 'engine') { g.rect(-9, -5, 16, 11); g.moveTo(-4, -5); g.lineTo(-4, -10); g.lineTo(4, -10); g.lineTo(4, -5); g.moveTo(7, -1); g.lineTo(12, -1); g.lineTo(12, 7); g.moveTo(-9, 0); g.lineTo(-13, 0); g.stroke(); }
    else if (id === 'brake') { g.arc(0, 0, 9, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, -5); g.lineTo(0, 1); g.moveTo(0, 5); g.lineTo(0, 5.1); g.stroke(); g.beginPath(); g.arc(0, 0, 14, -0.7, 0.7); g.stroke(); g.beginPath(); g.arc(0, 0, 14, Math.PI - 0.7, Math.PI + 0.7); g.stroke(); }
    else if (id === 'fuel') { g.rect(-9, -10, 11, 20); g.moveTo(-6, -4); g.lineTo(-1, -4); g.moveTo(2, -6); g.lineTo(9, -1); g.lineTo(9, 8); g.lineTo(5, 8); g.lineTo(5, 3); g.stroke(); }
    else if (id === 'temp') { g.moveTo(0, -11); g.lineTo(0, 3); g.moveTo(0, -8); g.lineTo(6, -8); g.moveTo(0, -3); g.lineTo(6, -3); g.stroke(); g.beginPath(); g.arc(0, 6, 4.5, 0, 7); g.fill(); }
    else if (id === 'drift') { g.moveTo(-8, 10); g.bezierCurveTo(2, 4, -10, -2, -2, -10); g.moveTo(2, 10); g.bezierCurveTo(12, 4, 0, -2, 8, -10); g.stroke(); }
    g.restore();
  }
  function drawCluster(s) {
    const g = clu.g, kmh = Math.round(s.kmh); g.direction = 'ltr'; g.textAlign = 'center'; g.clearRect(0, 0, 512, 224);
    g.fillStyle = '#05070c'; g.beginPath(); if (g.roundRect) g.roundRect(0, 0, 512, 224, P.line === 'ev' || P.line === 'lux' ? 22 : 80); else g.rect(0, 0, 512, 224); g.fill();
    if (P.gauges === 'ev') {
      text(g, String(kmh), 256, 112, 96, '#f8fafc', 800); text(g, 'km/h', 256, 138, 18, '#94a3b8');
      /* طاقة تُسحب عند التسارع وتعود عند الفرملة */
      const pw = Math.max(-1, Math.min(1, s.acc / 9)); g.fillStyle = '#1f2937'; g.fillRect(96, 156, 320, 10); g.fillStyle = pw >= 0 ? P.accent : '#4ade80'; g.fillRect(pw >= 0 ? 256 : 256 + pw * 160, 156, Math.abs(pw) * 160, 10); g.fillStyle = '#e5e7eb'; g.fillRect(255, 152, 2, 18);
      text(g, 'REGEN', 66, 166, 13, '#64748b'); text(g, 'POWER', 446, 166, 13, '#64748b');
      text(g, Math.round(s.fuel * 100) + '%', 74, 92, 34, s.fuel < 0.15 ? '#f87171' : '#4ade80', 800); g.strokeStyle = '#94a3b8'; g.lineWidth = 3; g.strokeRect(46, 102, 56, 22); g.fillStyle = s.fuel < 0.15 ? '#f87171' : '#4ade80'; g.fillRect(49, 105, 50 * s.fuel, 16); g.fillStyle = '#94a3b8'; g.fillRect(103, 108, 4, 10);
      text(g, Math.round(s.fuel * 420) + ' km', 438, 92, 28, '#e5e7eb', 800); text(g, 'RANGE', 438, 116, 13, '#64748b'); text(g, s.gear, 438, 140, 22, P.accent, 800);
    } else if (P.gauges === 'sport') {
      dial(g, 256, 106, 92, s.rpm, 8000, 1000, '', 6500); g.fillStyle = '#05070c'; g.beginPath(); g.arc(256, 108, 46, 0, 7); g.fill();
      text(g, String(kmh), 256, 120, 46, '#fff', 800); text(g, 'km/h', 256, 140, 14, '#94a3b8'); text(g, s.gear, 256, 178, 30, P.accent, 800);
      dial(g, 82, 112, 54, s.temp - 40, 100, 50, '°C', 70); dial(g, 430, 112, 54, s.fuel * 100, 100, 50, 'FUEL');
    } else {
      dial(g, 108, 108, 88, s.rpm, 7000, 1000, 'x1000 rpm', 6000); dial(g, 404, 108, 88, kmh, 220, 40, 'km/h');
      g.fillStyle = '#0b1220'; g.fillRect(206, 36, 100, 132);
      text(g, String(kmh), 256, 84, 44, '#fff', 800); text(g, s.gear, 256, 122, 32, P.accent, 800);
      bar(g, 216, 140, 34, (s.temp - 40) / 90, s.temp > 108 ? '#ef4444' : '#38bdf8', 'C'); bar(g, 262, 140, 34, s.fuel, s.fuel < 0.15 ? '#ef4444' : '#facc15', 'F');
    }
    const blink = Math.floor(t * 2.6) % 2 === 0;
    lamp(g, 'left', 184, 22, s.turn < 0 && blink, '#4ade80'); lamp(g, 'right', 328, 22, s.turn > 0 && blink, '#4ade80');
    const row = [['head', s.night, '#60a5fa'], ['belt', !s.belted && blink, '#f87171'], ['brake', s.braking, '#f87171'], ['engine', s.dmg > 0.3, '#fbbf24'], ['fuel', s.fuel < 0.15, '#fbbf24'], ['temp', s.temp > 108, '#f87171'], ['drift', s.drift, '#fbbf24']];
    row.forEach(([id, on, c], i) => lamp(g, id, 160 + i * 32, 202, on, c));
    clu.tx.needsUpdate = true;
  }
  /* صفحة وضع القيادة: يُضاء الوضع حسب طريقة القيادة الحالية */
  /* ارتفاع الشاشة نسبةً لعرضها: أطول بالوضع الطولي حتى تبان الخريطة */
  function screenRatio(tall) { return tall ? 0.86 : P.screen === 'tablet' ? 0.74 : P.screen === 'wide' ? 0.52 : 0.66; }
  const mapCv = document.createElement('canvas'), mapG = mapCv.getContext('2d');
  function drawScreen(s) {
    const g = scr.g, W = 512, Ht = Math.round(512 * screenRatio(info && info.tall)), k = 384 / Ht;
    g.setTransform(1, 0, 0, k, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, Ht); bg.addColorStop(0, '#0b1220'); bg.addColorStop(1, '#16264a'); g.fillStyle = bg; g.fillRect(0, 0, W, Ht);
    g.textAlign = 'left'; g.direction = 'ltr'; text(g, s.clock, 18, 36, 28, '#e5e7eb', 700); g.textAlign = 'right'; g.direction = 'rtl'; text(g, s.radio ? s.radio : 'الراديو مطفي', 494, 36, 24, s.radio ? P.accent : '#64748b', 700, 300);
    g.fillStyle = '#ffffff1a'; g.fillRect(14, 50, 484, 2);
    /* الشاشة تعرض خريطة اللعبة نفسها دائماً؛ وحالة السيارة تظهر فقط عند ضرر كبير أو نقص وقود */
    const warn = (s.dmg > 0.55 || s.fuel < 0.15) && Math.floor(t / 4) % 3 === 2;
    g.textAlign = 'center';
    if (!warn && s.map) {
      const mw = 256, mh = Math.max(40, Math.round((Ht - 56) / 2)); if (mapCv.width !== mw || mapCv.height !== mh) { mapCv.width = mw; mapCv.height = mh; }
      s.map(mapG, mw, mh); g.drawImage(mapCv, 0, 56, W, Ht - 56);
      const mode = s.drift || s.kmh > 70 ? 'Sport' : s.kmh > 30 ? 'Normal' : 'Eco';
      g.direction = 'ltr'; g.fillStyle = '#05070cd0'; g.fillRect(8, 62, 112, 34); text(g, mode, 64, 87, 24, mode === 'Sport' ? '#ff5a5a' : mode === 'Eco' ? '#4ade80' : '#e5e7eb', 800);
      g.fillStyle = '#05070cd8'; g.fillRect(0, Ht - 74, W, 74); g.direction = 'rtl'; text(g, s.dest ? 'وجهتك: ' + s.dest + '  ' + (s.destDist > 1000 ? (s.destDist / 1000).toFixed(1) + ' كم' : Math.round(s.destDist) + ' م') : s.place, 256, Ht - 26, 34, '#fff', 800, 490);
    } else {
      g.direction = 'rtl'; text(g, 'حالة السيارة', 256, 90, 30, '#fff', 800);
      const rows = [[P.gauges === 'ev' ? 'البطارية' : 'الوقود', s.fuel, s.fuel < 0.15 ? '#ef4444' : '#4ade80', Math.round(s.fuel * 100) + '%'], ['سلامة الهيكل', 1 - s.dmg, s.dmg > 0.5 ? '#ef4444' : '#38bdf8', Math.round((1 - s.dmg) * 100) + '%'], ['حرارة المحرك', (s.temp - 40) / 90, s.temp > 108 ? '#ef4444' : '#facc15', Math.round(s.temp) + '°']];
      rows.forEach(([name, v, c, val], i) => { const y = 128 + i * (Ht - 150) / 3; g.textAlign = 'right'; g.direction = 'rtl'; text(g, name, 488, y, 24, '#cbd5e1'); g.textAlign = 'left'; g.direction = 'ltr'; text(g, val, 24, y, 24, '#fff', 800); g.fillStyle = '#1f2937'; g.fillRect(24, y + 9, 464, 11); g.fillStyle = c; g.fillRect(24, y + 9, 464 * Math.max(0, Math.min(1, v)), 11); });
    }
    g.setTransform(1, 0, 0, 1, 0, 0); scr.tx.needsUpdate = true;
  }

  const mcam = new THREE.PerspectiveCamera(30, 1, 1.2, 320), look = new THREE.Vector3();
  let info = null;
  function renderMirrors(renderer, world, fog) {
    if (!info || !mirrors.length) return;
    const use = Q === 'low' ? ['rear'] : Q === 'med' ? ['rear', 'left'] : ['rear', 'left', 'right'];
    const every = Q === 'ultra' ? 1 : Q === 'high' ? 2 : Q === 'med' ? 4 : 8;
    let list = [];
    const fresh = mirrors.filter((m) => !m.fresh); /* أول مرة: كل المرايا */
    if (fresh.length) list = fresh; else if (frame % every === 0) { if (Q === 'ultra') list = mirrors.filter((m) => use.includes(m.id)); else { const id = use[(frame / every) % use.length]; list = mirrors.filter((m) => m.id === id); } }
    if (!list.length) return;
    const h = info.h, fx = Math.sin(h), fz = Math.cos(h), lx = Math.cos(h), lz = -Math.sin(h), p = info.pos, eye = info.tallCar ? 2.3 : 1.55;
    const auto = renderer.shadowMap.autoUpdate, cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(), fn = fog && fog.near, ff = fog && fog.far;
    renderer.shadowMap.autoUpdate = false; renderer.setClearColor(fog ? fog.color : 0x8fb4dd, 1); if (fog) { fog.near = 90; fog.far = 310; }
    for (const m of list) {
      const side = m.id === 'left' ? 1 : m.id === 'right' ? -1 : 0;
      mcam.position.set(p.x + lx * side * 1.15 - fx * (side ? 0.2 : 1.6), p.y + (side ? eye - 0.25 : eye + 0.25), p.z + lz * side * 1.15 - fz * (side ? 0.2 : 1.6));
      look.set(mcam.position.x - fx * 20 + lx * side * 4.2, mcam.position.y - 1.6, mcam.position.z - fz * 20 + lz * side * 4.2); mcam.lookAt(look);
      mcam.fov = side ? 36 : 24; mcam.aspect = m.asp; mcam.updateProjectionMatrix();
      renderer.setRenderTarget(m.rt); renderer.clear(); renderer.render(world, mcam); m.fresh = true;
    }
    renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = auto; renderer.setClearColor(cc, ca); if (fog) { fog.near = fn; fog.far = ff; }
  }

  return {
    get quality() { return Q; },
    fuelOf: (v) => state(v).fuel,
    refuel: (v) => { state(v).fuel = 1; },
    /* d: type, paint, quality, steer(-1..1 الموجب يمين), speed م/ث, pos, h, yawOff, place, night, belted, braking, gas, dmg, drift, radio, clock, dest, destDist, amb(لون السماء), v(السيارة) */
    update(dt, camera, d) {
      t += dt; frame++; const fov = camera.fov, aspect = camera.aspect;
      if (d.quality !== Q) { Q = d.quality; built = ''; }
      const k = d.type + '|' + d.paint + '|' + Math.round(fov) + '|' + aspect.toFixed(2) + '|' + Q;
      if (k !== built) { built = k; cam.fov = fov; cam.aspect = aspect; cam.updateProjectionMatrix(); P = PROFILES[cockpitKind(d.type)] || PROFILES.eco; build(d.type, Math.round(fov), aspect, d.paint); tick = 0; }
      d.tall = aspect < 0.9; info = d; info.tallCar = cockpitKind(d.type) === 'bus';
      ang += ((-d.steer * 2.1) - ang) * Math.min(1, dt * 14); if (wheel) { wheel.rotation.z = ang; if (hands) hands.rotation.z = Math.max(-0.45, Math.min(0.45, ang * 0.4)); placeArms(); }
      const v = d.speed, raw = Math.max(-30, Math.min(30, (v - lastV) / Math.max(dt, 0.001))); lastV = v; acc += (raw * (v < -0.5 ? -1 : 1) - acc) * Math.min(1, dt * 6);
      /* ميل خفيف مع التسارع والفرملة واهتزاز مع الطريق */
      pitch += (Math.max(-0.02, Math.min(0.02, acc * 0.0012)) - pitch) * Math.min(1, dt * 5); bump += dt * (6 + Math.abs(v));
      const sh = Math.min(1, Math.abs(v) / 25) * 0.0016 + (d.drift ? 0.003 : 0);
      root.rotation.set(pitch, d.yawOff, -d.steer * Math.min(1, Math.abs(v) / 20) * 0.008); root.position.y = (Math.sin(bump * 1.7) + Math.sin(bump * 2.9)) * 0.5 * sh;
      pedals.forEach((p, i) => { p.rotation.x += (((i === 0 ? d.braking : d.gas) ? -0.3 : 0) - p.rotation.x) * Math.min(1, dt * 12); });
      if (shift) shift.rotation.x += ((v < -0.5 ? 0.22 : v > 0.5 ? -0.16 : 0) - shift.rotation.x) * Math.min(1, dt * 6);
      if (belt) belt.visible = !!d.belted && Math.abs(d.yawOff) < 0.4;
      lightbar.forEach((m, i) => { m.visible = d.siren ? (Math.floor(t * 4) + i) % 2 === 0 : true; });
      /* الإضاءة حسب وقت اللعبة */
      const lum = d.amb ? Math.min(1, d.amb.r * 0.3 + d.amb.g * 0.6 + d.amb.b * 0.1) * 1.6 : 1, day = d.night ? 0.24 : Math.max(0.35, Math.min(1, lum));
      hemi.intensity = 0.28 + day * 1.05; key.intensity = 0.12 + day * 1.7; if (d.amb) hemi.color.copy(d.amb).lerp(new THREE.Color(0xffffff), 0.55);
      scene.environmentIntensity = 0.18 + day * 0.82; fill.color.set(P.accent); fill.intensity = d.night ? 0.25 + P.ambient * 0.5 : 0;
      /* بيانات السيارة */
      const c = state(d.v, d.dmg);
      const dist = Math.abs(v) * dt; c.trip += dist / 1000; c.fuel = Math.max(0.04, c.fuel - dist / 45000 - dt / 90000); if (d.dmg < c.dmg - 0.2) c.fuel = 1; c.dmg = d.dmg;
      c.temp += ((88 + Math.max(0, d.dmg - 0.45) * 60 + (d.gas ? 4 : 0)) - c.temp) * Math.min(1, dt * 0.04);
      tick -= dt; if (tick <= 0) {
        tick = Q === 'low' ? 0.14 : 0.066;
        const kmh = Math.abs(v) * 3.6, gear = v < -0.5 ? 'R' : kmh < 1 ? (d.gas ? '1' : 'N') : String(Math.min(6, 1 + Math.floor(kmh / 30)));
        const rpm = kmh < 1 ? (d.gas ? 1800 : 850) + Math.sin(t * 9) * 25 : 1300 + ((kmh % 30) / 30) * 3400 + (d.gas ? 900 : 0) + Math.min(6, Math.floor(kmh / 30)) * 130;
        const s = Object.assign({ kmh, gear, rpm: Math.min(7800, rpm), fuel: c.fuel, temp: c.temp, trip: c.trip, acc, turn: Math.abs(d.steer) > 0.55 && kmh > 2 && kmh < 45 ? Math.sign(d.steer) : 0, heading: d.h - Math.PI, clock: d.clock }, d, { kmh });
        drawCluster(s); this._screenT = (this._screenT || 0) - 1; if (this._screenT <= 0) { this._screenT = Q === 'low' ? 4 : 3; drawScreen(s); }
      }
    },
    render(renderer, world) {
      if (!envOK) makeEnv(renderer);
      if (world) renderMirrors(renderer, world, world.fog);
      const a = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(null); renderer.clearDepth(); renderer.render(scene, cam); renderer.autoClear = a;
    },
    /* عند الخروج من المقصورة: أعد رسم المرايا من جديد في المرة القادمة */
    reset() { mirrors.forEach((m) => (m.fresh = false)); info = null; }
  };
}
