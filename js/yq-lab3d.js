import * as THREE from '../offroad/lib/three.module.min.js';
/* مشهد طاولة المختبر: buildLab(THREE, canvas, width, height, overlap). وحدة العالم = بكسل */
function buildLab(THREE, canvas, width, height, overlap) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a4a52, 1.7));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(-3, 5, 6); scene.add(sun);
  const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.45 }, o));
  const glass = std(0xdff4ff, { transparent: true, opacity: 0.24, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const rim = std(0xeafaff, { transparent: true, opacity: 0.85 });
  const steel = std(0xb9c6cc, { metalness: 0.55, roughness: 0.3 }), dark = std(0x223038), white = std(0xf1f5f6), wood = std(0xc99a68, { roughness: 0.7 });
  const liquid = c => std(c, { emissive: c, emissiveIntensity: 0.18 });
  const V = (x, y) => new THREE.Vector2(x, y);
  const add = (g, geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; };
  const box = (g, w, h, d, m, x, y, z) => add(g, new THREE.BoxGeometry(w, h, d), m, x, y, z);
  const cyl = (g, a, b, h, m, x, y, z) => add(g, new THREE.CylinderGeometry(a, b, h, 28), m, x, y, z);
  const ball = (g, r, m, x, y, z) => add(g, new THREE.SphereGeometry(r, 24, 18), m, x, y, z);
  const lathe = (g, pts, m, y) => add(g, new THREE.LatheGeometry(pts.map(p => V(p[0], p[1])), 40), m, 0, y || 0);
  const ring = (g, r, y, m) => { const t = add(g, new THREE.TorusGeometry(r, 0.025, 8, 48), m || rim, 0, y); t.rotation.x = Math.PI / 2; return t; };
  const moves = [];
  function bubbles(g, n, r, y0, y1) {
    for (let i = 0; i < n; i++) {
      const b = ball(g, 0.028 + (i % 3) * 0.01, rim);
      moves.push(t => { const k = (i / n + t * 0.18) % 1, a = i * 2.4, q = r * ((i % 5) / 5 + 0.1) * (1 - k * 0.5); b.position.set(Math.cos(a) * q, y0 + (y1 - y0) * k, Math.sin(a) * q); });
    }
  }
  // كيمياء: دورق على لهب بنزن
  function heater() {
    const g = new THREE.Group();
    cyl(g, 0.34, 0.4, 0.09, dark, 0, 0.045); cyl(g, 0.09, 0.09, 0.4, steel, 0, 0.29);
    const f1 = add(g, new THREE.ConeGeometry(0.15, 0.42, 20), new THREE.MeshBasicMaterial({ color: 0x4aa8ff, transparent: true, opacity: 0.85 }), 0, 0.7);
    const f2 = add(g, new THREE.ConeGeometry(0.07, 0.22, 16), new THREE.MeshBasicMaterial({ color: 0xffd27a }), 0, 0.6);
    moves.push(t => { f1.scale.set(1 + Math.sin(t * 9) * 0.08, 1 + Math.sin(t * 6) * 0.12, 1); f2.scale.y = 1 + Math.sin(t * 12) * 0.15; });
    [-0.55, 0.55].forEach(x => cyl(g, 0.035, 0.035, 0.92, steel, x, 0.46));
    ring(g, 0.55, 0.92, steel); box(g, 1.1, 0.03, 0.06, steel, 0, 0.93);
    lathe(g, [[0, 0], [0.6, 0], [0.66, 0.08], [0.2, 1.05], [0.18, 1.5], [0.24, 1.56]], glass, 0.95); ring(g, 0.24, 2.51);
    lathe(g, [[0, 0.04], [0.58, 0.04], [0.61, 0.09], [0.39, 0.55], [0, 0.55]], liquid(0x35c2b0), 0.95);
    bubbles(g, 14, 0.34, 1.05, 1.55);
    for (let i = 0; i < 6; i++) { const s = ball(g, 0.09, std(0xffffff, { transparent: true, opacity: 0.25, depthWrite: false }));
      moves.push(t => { const k = (i / 6 + t * 0.1) % 1; s.position.set(Math.sin(k * 7 + i) * 0.12, 2.55 + k * 0.6, 0); s.scale.setScalar((0.4 + k) * (1 - k * 0.6)); }); }
    return g;
  }
  function beaker() {
    const g = new THREE.Group();
    lathe(g, [[0, 0], [0.56, 0], [0.6, 0.06], [0.6, 1.2], [0.66, 1.27]], glass); ring(g, 0.66, 1.27);
    lathe(g, [[0, 0.04], [0.55, 0.04], [0.56, 0.7], [0, 0.7]], liquid(0xf2b84b));
    for (let i = 1; i < 6; i++) box(g, 0.2, 0.018, 0.02, rim, 0.18, i * 0.18, 0.6);
    const rod = cyl(g, 0.03, 0.03, 1.6, rim, 0, 0.95);
    moves.push(t => { rod.position.x = Math.cos(t * 1.2) * 0.22; rod.position.z = Math.sin(t * 1.2) * 0.22; rod.rotation.z = -Math.cos(t * 1.2) * 0.22; });
    return g;
  }
  function rack() {
    const g = new THREE.Group();
    [0xe4576b, 0xf2b84b, 0x3fbf8a, 0x4a9fe0].forEach((c, i) => { const x = (i - 1.5) * 0.34, h = 0.45 + (i % 3) * 0.14;
      cyl(g, 0.11, 0.11, h, liquid(c), x, 0.16 + h / 2); add(g, new THREE.CylinderGeometry(0.13, 0.13, 1.25, 20, 1, true), glass, x, 0.75);
      const r = ring(g, 0.135, 1.37); r.position.x = x; });
    [0.08, 0.85].forEach(y => box(g, 1.5, 0.09, 0.4, wood, 0, y, -0.16)); [-0.74, 0.74].forEach(x => box(g, 0.08, 0.92, 0.4, wood, x, 0.46, -0.16));
    return g;
  }
  // أحياء: مجهر و DNA
  function microscope() {
    const g = new THREE.Group();
    box(g, 1.15, 0.14, 0.7, white, 0, 0.07); const arm = box(g, 0.2, 1.25, 0.24, white, 0.38, 0.75); arm.rotation.z = 0.12;
    box(g, 0.62, 0.07, 0.5, dark, -0.02, 0.72); const lamp = ball(g, 0.09, new THREE.MeshBasicMaterial({ color: 0xfff1b8 }), -0.08, 0.2);
    moves.push(t => lamp.scale.setScalar(1 + Math.sin(t * 2.5) * 0.08));
    const tube = new THREE.Group(); tube.position.set(0.05, 1.45, 0); tube.rotation.z = -0.5; g.add(tube);
    cyl(tube, 0.14, 0.14, 0.8, white); cyl(tube, 0.1, 0.1, 0.22, dark, 0, 0.5); cyl(tube, 0.09, 0.05, 0.26, steel, 0, -0.52);
    const knob = cyl(g, 0.13, 0.13, 0.1, dark, 0.42, 0.62, 0.18); knob.rotation.x = Math.PI / 2;
    return g;
  }
  function dna() {
    const g = new THREE.Group(), h = new THREE.Group(); g.add(h); cyl(g, 0.36, 0.42, 0.09, wood, 0, 0.045); cyl(g, 0.03, 0.03, 0.3, steel, 0, 0.2);
    for (let i = 0; i < 13; i++) { const y = 0.38 + i * 0.165, a = i * 0.52, x = Math.cos(a) * 0.4, z = Math.sin(a) * 0.4;
      ball(h, 0.085, liquid(0x4a9fe0), x, y, z); ball(h, 0.085, liquid(0xe4576b), -x, y, -z);
      const b = cyl(h, 0.022, 0.022, 0.8, rim, 0, y); b.rotation.set(0, -a, Math.PI / 2); }
    moves.push(t => h.rotation.y = t * 0.35); return g;
  }
  // فيزياء: بندول نيوتن
  function cradle() {
    const g = new THREE.Group(); box(g, 1.75, 0.12, 0.7, wood, 0, 0.06);
    [-0.25, 0.25].forEach(z => { [-0.8, 0.8].forEach(x => cyl(g, 0.028, 0.028, 1.5, steel, x, 0.83, z)); box(g, 1.65, 0.05, 0.05, steel, 0, 1.58, z); });
    for (let i = 0; i < 5; i++) { const p = new THREE.Group(); p.position.set((i - 2) * 0.27, 1.56, 0); g.add(p);
      cyl(p, 0.008, 0.008, 1.0, rim, 0, -0.5); ball(p, 0.135, steel, 0, -1.08);
      if (i === 0 || i === 4) moves.push(t => { const s = Math.sin(t * 2.6); p.rotation.z = i === 0 ? Math.min(s, 0) * 0.55 : Math.max(s, 0) * 0.55; }); }
    return g;
  }
  // علوم الأرض: مجسم الكرة الأرضية
  function globe() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
    x.fillStyle = '#2f7fc4'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#5cab6b';
    [[40,38,24,16],[62,80,13,24],[132,34,20,13],[140,70,16,24],[185,40,40,19],[215,94,16,10],[110,22,9,7]].forEach(e => { x.beginPath(); x.ellipse(e[0], e[1], e[2], e[3], 0.3, 0, 7); x.fill(); });
    x.fillStyle = '#eef6f8'; x.fillRect(0, 0, 256, 7); x.fillRect(0, 118, 256, 10);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const g = new THREE.Group(), tilt = new THREE.Group(); tilt.position.y = 1.02; tilt.rotation.z = 0.41; g.add(tilt);
    cyl(g, 0.4, 0.46, 0.09, wood, 0, 0.045); cyl(g, 0.035, 0.035, 0.34, steel, 0, 0.22);
    const e = ball(tilt, 0.6, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
    add(tilt, new THREE.TorusGeometry(0.69, 0.022, 8, 60, Math.PI), steel).rotation.z = -Math.PI / 2;
    moves.push(t => e.rotation.y = t * 0.28); return g;
  }
  // [المجسم، عرضه]
  const all = [[microscope(), 1.35], [dna(), 1.05], [heater(), 1.45], [beaker(), 1.45], [rack(), 1.7], [cradle(), 1.9], [globe(), 1.45]];
  all.forEach(a => { a[0].rotation.x = 0.1; scene.add(a[0]); });
  const bench = new THREE.Group(); scene.add(bench);
  const top = box(bench, 1, 12, 90, std(0xd5e0e2, { roughness: 0.6 }), 0, -6), front = box(bench, 1, 1, 90, std(0x0c2f36, { roughness: 0.8 }));
  function layout(w, h, over) {
    R.setSize(w, h, false); cam.left = -w / 2; cam.right = w / 2; cam.top = h / 2; cam.bottom = -h / 2; cam.updateProjectionMatrix();
    cam.position.set(0, 0, 500);
    const wide = w > 700, set = wide ? all : [all[0], all[2], all[5], all[1], all[6]];
    all.forEach(a => a[0].visible = false);
    const sum = set.reduce((s, a) => s + a[1], 0), room = Math.min(w, 1240), base = -h / 2 + 18;
    const S = Math.min(room / (sum + 0.4), (h - 26) / 3.2), gap = (room - sum * S) / (set.length + 1);
    let x = -room / 2 + gap;
    set.forEach(a => { const o = a[0]; o.visible = true; o.scale.setScalar(S); o.position.set(x + a[1] * S / 2, base, 0); x += a[1] * S + gap; });
    bench.position.y = base; top.scale.x = w + 80; front.scale.set(w + 80, 8, 1); front.position.y = -16;
  }
  layout(width, height, overlap);
  return { resize: layout, frame(t) { moves.forEach(m => m(t)); R.render(scene, cam); }, renderer: R };
}
/* المختبر في مساحة خاصة تحت النص، فلا يتداخل مع أي كلام */
function mountLab(THREE) {
  const hero = document.querySelector('.hero'); if (!hero || hero.querySelector('.lab3d')) return;
  const box = document.createElement('div'); box.className = 'lab3d'; box.setAttribute('aria-hidden', 'true');
  const c = document.createElement('canvas'); box.appendChild(c); hero.appendChild(box);
  // ارتفاع البطاقة التي تغطي أسفل الواجهة
  const pad = () => { const n = hero.nextElementSibling; if (!n) return; const m = -parseFloat(getComputedStyle(n).marginTop || 0); hero.style.setProperty('--lab-pad', (Math.max(0, Math.min(90, m)) + 4) + 'px'); };
  pad();
  let lab; try { lab = buildLab(THREE, c, box.clientWidth, box.clientHeight, 0); } catch (e) { box.remove(); return; }
  const still = matchMedia('(prefers-reduced-motion: reduce)'); let seen = true, id = 0, last = 0;
  const loop = ms => { id = 0; if (!seen || document.hidden) return; if (ms - last > 32) { last = ms; lab.frame(still.matches ? 0 : ms / 1000); } if (!still.matches) id = requestAnimationFrame(loop); };
  const go = () => { if (!id) id = requestAnimationFrame(loop); };
  new ResizeObserver(() => { pad(); if (!box.clientWidth) return; lab.resize(box.clientWidth, box.clientHeight); last = 0; go(); }).observe(box);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) go(); }).observe(box);
  document.addEventListener('visibilitychange', go);
  go();
}
mountLab(THREE);
