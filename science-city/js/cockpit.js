/* مقصورة السيارة (المنظور من جوّا): تُرسم فوق المشهد بكاميرا مستقلة، فلا تمسّها المؤثرات ولا تخترقها المباني */
import { THREE } from './core.js';


/* شكل الداخلية حسب نوع السيارة */
const KIND = { sport: 'sport', super: 'sport', muscle: 'sport', race: 'race', suv: 'jeep', x4: 'jeep', bigsuv: 'jeep', box4: 'jeep', pickup: 'jeep', evpick: 'tablet', lc70: 'jeep', rover: 'jeep', rescue: 'jeep', ev: 'tablet', evx: 'tablet', lux: 'tablet', hybrid: 'tablet', prius: 'tablet', cyber: 'tablet', coaster: 'bus', citybus: 'bus', van: 'bus', ambulance: 'bus', taxi: 'taxi', servees: 'taxi', police: 'police', tank: 'tank', p911: 'sport' };
const STYLE = {
  sedan: { dash: 0x23262d, trim: 0x8d949e, seat: 0x2b2f38, accent: '#38bdf8', spokes: 3, thick: 0.11, screen: [0.82, 0.44] },
  taxi: { dash: 0x2a2621, trim: 0xe9b51c, seat: 0x3a3127, accent: '#facc15', spokes: 3, thick: 0.1, screen: [0.66, 0.34], meter: true },
  sport: { dash: 0x141416, trim: 0xd11f2f, seat: 0x17171a, accent: '#ff4d5e', spokes: 3, thick: 0.15, screen: [0.74, 0.4], flat: true },
  race: { dash: 0x0d0e10, trim: 0xf59e0b, seat: 0x101114, accent: '#fbbf24', spokes: 3, thick: 0.17, screen: [0.56, 0.3], flat: true, cage: true },
  jeep: { dash: 0x3a332a, trim: 0x77695a, seat: 0x4a3f33, accent: '#a3e635', spokes: 4, thick: 0.13, screen: [0.74, 0.42] },
  tablet: { dash: 0xd9d6cf, trim: 0x1f2937, seat: 0x8f8a80, accent: '#22d3ee', spokes: 2, thick: 0.1, screen: [1.06, 0.64], flat: true },
  bus: { dash: 0x30343b, trim: 0x64748b, seat: 0x3b4252, accent: '#93c5fd', spokes: 2, thick: 0.08, screen: [0.56, 0.3], big: true },
  police: { dash: 0x171b24, trim: 0x2563eb, seat: 0x1b2130, accent: '#60a5fa', spokes: 3, thick: 0.11, screen: [0.84, 0.46], bar: true }
};

export const cockpitKind = (type) => KIND[type] || 'sedan';

export function createCockpit() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, 0.05, 10), root = new THREE.Group(); scene.add(root);
  let key = '', wheel = null, ang = 0, st = STYLE.sedan, tick = 0, t = 0;
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), tx }; };
  const scr = canvas(512, 288), clu = canvas(512, 192);
  const flat = (color, o) => new THREE.MeshBasicMaterial(Object.assign({ color, toneMapped: false, side: THREE.DoubleSide }, o));
  const shade = (c, k) => new THREE.Color(c).multiplyScalar(k);
  function poly(pts, color, z, order) {
    const sh = new THREE.Shape(); pts.forEach(([x, y], i) => sh[i ? 'lineTo' : 'moveTo'](x, y));
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), flat(color)); m.position.z = z; m.renderOrder = order || 0; root.add(m); return m;
  }
  const box = (x, y, w, h, color, z) => poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], color, z);

  /* كل القياسات نسبةً لحجم الشاشة، حتى تظهر المقصورة كاملة بالطول وبالعرض */
  function build(type, paint, fov, aspect) {
    root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); root.clear(); wheel = null;
    const kind = cockpitKind(type); st = STYLE[kind] || STYLE.sedan;
    const H = Math.tan(fov * Math.PI / 360), W = H * aspect, tall = aspect < 1;
    if (kind === 'tank') {
      const s = new THREE.Shape(); s.moveTo(-W * 1.6, -H * 1.6); s.lineTo(W * 1.6, -H * 1.6); s.lineTo(W * 1.6, H * 1.6); s.lineTo(-W * 1.6, H * 1.6);
      const hole = new THREE.Path(), y0 = -H * 0.14, y1 = H * 0.24; hole.moveTo(-W * 0.88, y0); hole.lineTo(W * 0.88, y0); hole.lineTo(W * 0.88, y1); hole.lineTo(-W * 0.88, y1); s.holes.push(hole);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(s), flat(0x2f3524)); m.position.z = -1; root.add(m);
      for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) box(x * W, H * 0.33, W * 0.07, H * 0.025, 0x8a9163, -0.99);
      box(0, (y0 + y1) / 2, W * 0.01, H * 0.09, 0x14180c, -0.99); box(0, (y0 + y1) / 2, W * 0.14, H * 0.006, 0x14180c, -0.99);
      return;
    }
    const top = tall ? -H * 0.46 : -H * 0.44, roofY = st.big ? H * 0.93 : kind === 'sport' || kind === 'race' ? H * 0.8 : H * 0.88;
    /* الغطاء الأمامي بلون السيارة */
    if (!st.big) poly([[-W * 0.86, top], [-W * 0.6, top + H * 0.048], [0, top + H * 0.062], [W * 0.6, top + H * 0.048], [W * 0.86, top]], shade(paint, 0.92), -1.04);
    /* التابلوه */
    poly([[-W * 1.3, -H * 1.3], [W * 1.3, -H * 1.3], [W * 1.3, top - H * 0.03], [W * 0.55, top + H * 0.035], [0, top + H * 0.015], [-W * 0.6, top + H * 0.055], [-W * 1.3, top - H * 0.03]], st.dash, -1.02);
    box(0, top - H * 0.075, W * 2.6, H * 0.022, st.trim, -1.01);
    for (const x of [-0.93, 0.93]) { box(x * W, top - H * 0.16, W * 0.14, H * 0.07, 0x0b0c0f, -1.0); for (const k of [-1, 0, 1]) box(x * W, top - H * 0.16 + k * H * 0.018, W * 0.12, H * 0.005, st.trim, -0.99); }
    /* القائمان والسقف */
    const pw = tall ? 0.07 : 0.06, dark = shade(st.seat, 0.6);
    for (const k of [-1, 1]) poly([[k * W * 1.3, top - H * 0.05], [k * W * (1.04), top - H * 0.02], [k * W * (1.0 - pw), roofY], [k * W * 1.3, roofY]], dark, -1.03);
    poly([[-W * 1.3, roofY], [-W * 0.6, roofY - H * 0.025], [W * 0.6, roofY - H * 0.025], [W * 1.3, roofY], [W * 1.3, H * 1.3], [-W * 1.3, H * 1.3]], dark, -1.02);
    /* المرآة الوسطى */
    const mw = Math.min(W * 0.52, H * 0.55), mx = tall ? W * 0.32 : W * 0.14, my = roofY - H * 0.1;
    box(mx, roofY - H * 0.04, mw * 0.05, H * 0.07, 0x0b0c0f, -1.0); box(mx, my, mw, mw * 0.32, 0x0b0c0f, -0.99); box(mx, my + mw * 0.05, mw * 0.9, mw * 0.13, 0x93c5fd, -0.98); box(mx, my - mw * 0.06, mw * 0.9, mw * 0.1, 0x3f4650, -0.98);
    if (st.cage) for (const k of [-1, 1]) { poly([[k * W * 0.99, top], [k * W * 0.95, top], [k * W * 0.2, roofY], [k * W * 0.25, roofY]], 0x6b7280, -0.97); }
    if (st.bar) { box(-W * 0.3, roofY - H * 0.035, W * 0.34, H * 0.035, 0xef4444, -0.97); box(W * 0.62, roofY - H * 0.035, W * 0.34, H * 0.035, 0x3b82f6, -0.97); }
    /* المقود وعدّاد السرعة خلفه */
    const R = Math.min(W * (tall ? 0.52 : 0.42), H * (st.big ? 0.4 : 0.34)), wx = -W * (tall ? 0.3 : 0.2), wy = top - R * 0.92 - H * 0.05;
    const cw = R * 1.35, ch = cw * 192 / 512, cy = top - ch * 0.56;
    box(wx, cy, cw * 1.08, ch * 1.16, 0x07080a, -0.975);
    const lift = ch * 0.72;
    const cm = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), flat(0xffffff, { map: clu.tx })); cm.position.set(wx, cy, -0.97); root.add(cm);
    /* الشاشة */
    const sw = Math.min(st.screen[0] * W * (tall ? 1 : 0.55), H * st.screen[0] * 0.9), sh = sw * 288 / 512, sx = tall ? W * 0.48 : W * 0.3, sy = tall ? top - sh * 0.55 - H * 0.02 : top - sh * 0.45;
    box(sx, sy, sw * 1.07, sh * 1.11, 0x05060a, -0.96);
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), flat(0xffffff, { map: scr.tx })); sm.position.set(sx, sy, -0.955); root.add(sm);
    if (st.meter) { box(sx, sy - sh * 0.86, sw * 0.7, sh * 0.34, 0x0b0f0a, -0.95); box(sx - sw * 0.1, sy - sh * 0.86, sw * 0.36, sh * 0.13, 0x22c55e, -0.945); }
    /* المقود */
    wheel = new THREE.Group(); wheel.position.set(wx, wy - lift, -0.9); root.add(wheel); wheel.scale.setScalar(0.9);
    const rim = new THREE.TorusGeometry(R, R * st.thick * 0.6, 10, 56, st.flat ? Math.PI * 1.5 : Math.PI * 2);
    const ring = new THREE.Mesh(rim, flat(0x0e0f12)); if (st.flat) ring.rotation.z = -Math.PI * 0.25; wheel.add(ring);
    if (st.flat) { const b = new THREE.Mesh(new THREE.BoxGeometry(R * 1.42, R * st.thick * 1.2, R * st.thick * 0.8), flat(0x0e0f12)); b.position.y = -R * 0.707; wheel.add(b); }
    const hi = new THREE.Mesh(new THREE.TorusGeometry(R, R * 0.012, 4, 56, Math.PI * 0.6), flat(st.trim)); hi.rotation.z = Math.PI * 0.2; hi.position.z = 0.01; hi.scale.setScalar(1.035); wheel.add(hi);
    const angles = st.spokes === 2 ? [0, Math.PI] : st.spokes === 4 ? [0.25, Math.PI - 0.25, -0.75, Math.PI + 0.75] : [0, Math.PI, -Math.PI / 2];
    for (const a of angles) { const sp = new THREE.Mesh(new THREE.BoxGeometry(R, R * 0.13, 0.008), flat(0x22242a)); sp.position.set(Math.cos(a) * R / 2, Math.sin(a) * R / 2, -0.008); sp.rotation.z = a; wheel.add(sp); }
    const hub = new THREE.Mesh(new THREE.CircleGeometry(R * 0.27, 32), flat(0x1a1c21)); hub.position.z = 0.012; wheel.add(hub);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(R * 0.07, 24), flat(st.trim)); dot.position.z = 0.014; wheel.add(dot);
    const mark = new THREE.Mesh(new THREE.BoxGeometry(R * 0.07, R * st.thick * 1.3, 0.01), flat(st.trim)); mark.position.set(0, R, 0.012); wheel.add(mark);
  }

  /* شاشة الوسط: شرائح تتحرك */
  const SLIDES = [['مختبر العلوم الافتراضي', 'vlabjo.com'], ['يلا نلف عمّان', 'اكتشف شوارع المدينة'], ['جرّب التجارب العلمية', 'فيزياء · كيمياء · أحياء'], ['سوق بأمان', 'خفّف عند الإشارة والمشاة']];
  function drawScreen(time, info) {
    const g = scr.g, W = 512, Hh = 288, P = 4.2, i = Math.floor(time / P), f = (time % P) / P, k = Math.min(1, f * 6);
    const bg = g.createLinearGradient(0, 0, W, Hh); bg.addColorStop(0, '#0b1220'); bg.addColorStop(1, '#15233f'); g.fillStyle = bg; g.fillRect(0, 0, W, Hh);
    g.strokeStyle = st.accent; g.globalAlpha = 0.35; g.lineWidth = 2;
    for (let r = 0; r < 3; r++) { g.beginPath(); g.ellipse(256, 98, 74, 26, r * Math.PI / 3 + time * 0.6, 0, 7); g.stroke(); }
    g.globalAlpha = 1; g.fillStyle = st.accent; g.beginPath(); g.arc(256, 98, 11, 0, 7); g.fill();
    g.textAlign = 'center'; g.direction = 'rtl'; g.globalAlpha = k;
    const s = SLIDES[i % SLIDES.length], dx = (1 - k) * 90;
    g.fillStyle = '#fff'; g.font = '700 42px Cairo, sans-serif'; g.fillText(s[0], 256 + dx, 180);
    g.fillStyle = st.accent; g.font = '400 27px Cairo, sans-serif'; g.fillText(s[1], 256 - dx, 222); g.globalAlpha = 1;
    for (let d = 0; d < SLIDES.length; d++) { g.fillStyle = d === i % SLIDES.length ? st.accent : '#475569'; g.fillRect(208 + d * 26, 244, 18, 5); }
    g.fillStyle = '#94a3b8'; g.font = '600 23px Cairo, sans-serif'; g.fillText(String(info.place || 'عمّان').replace(/^\s*أنت في:/, '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').split('·')[0].trim(), 256, 278, 490);
    g.textAlign = 'left'; g.direction = 'ltr'; g.fillText(new Date().toTimeString().slice(0, 5), 14, 30);
    scr.tx.needsUpdate = true;
  }
  function drawCluster(kmh) {
    const g = clu.g; g.fillStyle = '#05070c'; g.fillRect(0, 0, 512, 192);
    const gauge = (cx, v, max, label) => {
      g.lineWidth = 12; g.strokeStyle = '#1f2937'; g.beginPath(); g.arc(cx, 112, 74, Math.PI * 0.8, Math.PI * 2.2); g.stroke();
      g.strokeStyle = st.accent; g.beginPath(); g.arc(cx, 112, 74, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * Math.min(1, v / max))); g.stroke();
      g.fillStyle = '#e5e7eb'; g.textAlign = 'center'; g.font = '700 20px sans-serif'; g.fillText(label, cx, 160);
    };
    const gear = kmh < 1 ? 'N' : String(Math.min(6, 1 + Math.floor(kmh / 32)));
    gauge(100, kmh < 1 ? 900 : 1500 + (kmh % 32) * 110, 6000, 'RPM'); gauge(412, kmh, 220, 'km/h');
    g.fillStyle = '#fff'; g.font = '800 74px sans-serif'; g.fillText(Math.round(kmh), 256, 112);
    g.fillStyle = st.accent; g.font = '700 34px sans-serif'; g.fillText(gear, 256, 165);
    clu.tx.needsUpdate = true;
  }

  return {
    /* info: type, paint, steer (-1..1، الموجب يمين), speed م/ث, place, yawOff, pitch */
    update(dt, camera, info) {
      t += dt; const fov = camera.fov, aspect = camera.aspect, k = info.type + '|' + info.paint + '|' + Math.round(fov) + '|' + aspect.toFixed(2);
      if (k !== key) { key = k; cam.fov = fov; cam.aspect = aspect; cam.updateProjectionMatrix(); build(info.type, info.paint, Math.round(fov), aspect); tick = 0; }
      ang += ((-info.steer * 2.3) - ang) * Math.min(1, dt * 12); if (wheel) wheel.rotation.z = ang;
      root.rotation.set(0, info.yawOff, 0);
      tick -= dt; if (tick <= 0) { tick = 0.12; drawScreen(t, info); drawCluster(Math.abs(info.speed) * 3.6); }
    },
    render(renderer) { const a = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(null); renderer.clearDepth(); renderer.render(scene, cam); renderer.autoClear = a; }
  };
}
