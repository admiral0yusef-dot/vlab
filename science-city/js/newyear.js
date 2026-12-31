/* رأس السنة 2027 في عمّان: عدّ تنازلي وألعاب نارية وزينة. ساعة اللعبة بلا تاريخ، فالموعد بتوقيت عمّان (UTC+3 ثابت). */
import { THREE, S, save, canvasTex } from './core.js';
import { EDGES, streetName, groundY } from './world.js';
import { carHorn, fireworkSound, sfx } from './audio.js';

const T0 = Date.UTC(2026, 11, 31, 21, 0, 0), DAY = 864e5, SHOW = 75;
const COL = [[1, 0.76, 0.25], [1, 0.18, 0.15], [0.3, 0.55, 1], [1, 1, 1]];

export function createNewYear({ scene, player, camera, vehicles, area, low }) {
  const now = () => Date.now(), season = () => now() > T0 - DAY && now() < T0 + 7 * DAY;
  if (!season()) return null;
  const lite = () => low || S.nyLow, dpr = Math.min(2, window.devicePixelRatio || 1);
  const dot = canvasTex(32, 32, (g) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(0.4, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
  const points = (n, o) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial(Object.assign({ map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }, o))); p.frustumCulled = false; scene.add(p); return p; };
  /* سقف لحجم النقطة على الشاشة حتى لا تتحول اللمبة القريبة إلى كرة كبيرة */
  const cap = (p) => { p.material.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <fog_vertex>', `#include <fog_vertex>\n gl_PointSize = min(gl_PointSize, ${(7 * dpr).toFixed(1)});`); }; p.material.customProgramCacheKey = () => 'nycap'; return p; };

  /* ---- الألعاب النارية: مخزن جسيمات ثابت يُعاد استعماله ---- */
  const N = lite() ? 600 : 1500, fx = points(N, { size: 8 * dpr, sizeAttenuation: false, fog: false }), P = fx.geometry.attributes.position.array, C = fx.geometry.attributes.color.array;
  const pool = Array.from({ length: N }, () => ({ t: 0 })), rockets = []; let head = 0, gap = 0;
  const emit = (x, y, z, vx, vy, vz, life, c) => { const i = head; head = (head + 1) % N; Object.assign(pool[i], { x, y, z, vx, vy, vz, t: life, life, c }); };
  fx.visible = false;
  const launch = () => {
    const d = new THREE.Vector3(); camera.getWorldDirection(d); const a = Math.atan2(d.x, d.z) + (Math.random() - 0.5) * (Math.random() < 0.75 ? 0.6 : 6), r = 110 + Math.random() * 80;
    rockets.push({ x: player.pos.x + Math.sin(a) * r, z: player.pos.z + Math.cos(a) * r, y: player.pos.y + 6, top: player.pos.y + r * (0.3 + Math.random() * 0.35), c: COL[Math.random() * 4 | 0] });
  };
  const burst = (k) => {
    const n = (lite() ? 45 : 90) + (Math.random() * 40 | 0), sp = 16 + Math.random() * 14;
    for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * 6.283, s = sp * (0.75 + Math.random() * 0.3), q = Math.sqrt(1 - u * u); emit(k.x, k.y, k.z, Math.cos(a) * q * s, u * s, Math.sin(a) * q * s, 1.3 + Math.random() * 0.8, k.c); }
    if (S.nySnd !== false) fireworkSound(Math.max(0.15, 1 - Math.hypot(k.x - player.pos.x, k.z - player.pos.z) / 260));
  };
  const stepFx = (dt, firing) => {
    if (firing && S.nyFx !== false && (gap -= dt) <= 0) { gap = (lite() ? 1.1 : 0.55) + Math.random() * 0.5; launch(); }
    for (let i = rockets.length - 1; i >= 0; i--) { const k = rockets[i]; k.y += 85 * dt; emit(k.x, k.y, k.z, (Math.random() - 0.5) * 2, -4, (Math.random() - 0.5) * 2, 0.35, [1, 0.8, 0.45]); if (k.y >= k.top) { burst(k); rockets.splice(i, 1); } }
    let alive = 0; const drag = Math.pow(0.3, dt);
    for (let i = 0; i < N; i++) { const p = pool[i], j = i * 3; if (p.t <= 0) { C[j] = C[j + 1] = C[j + 2] = 0; continue; } alive++; p.t -= dt; p.vx *= drag; p.vz *= drag; p.vy = p.vy * drag - 6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const f = Math.max(0, p.t / p.life); P[j] = p.x; P[j + 1] = p.y; P[j + 2] = p.z; C[j] = p.c[0] * f; C[j + 1] = p.c[1] * f; C[j + 2] = p.c[2] * f; }
    fx.visible = alive > 0; if (alive || fx.userData.was) fx.geometry.attributes.position.needsUpdate = fx.geometry.attributes.color.needsUpdate = true; fx.userData.was = alive > 0;
  };

  /* ---- الزينة فوق شوارع موجودة ---- */
  const signTex = (big, small) => canvasTex(512, 160, (g) => { g.fillStyle = 'rgba(18,14,38,.92)'; g.fillRect(0, 0, 512, 160); g.strokeStyle = '#ffcf5a'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 148); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd86b'; g.shadowColor = '#ffb300'; g.shadowBlur = 14; g.direction = 'rtl'; g.font = '900 84px Cairo, sans-serif'; g.fillText(big, 256, 66); g.font = '700 34px Cairo, sans-serif'; g.fillStyle = '#fff'; g.fillText(small, 256, 127); });
  const signs = [signTex('2027', 'كل عام وأنتم بخير'), signTex('2027', 'Happy New Year')].map((map) => new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
  const signGeo = new THREE.PlaneGeometry(6.4, 2), sites = [];
  const near = (x, z, r, name) => EDGES.filter((e) => !e.el && !e.tunnel && e.len > 10 && (!name || streetName(e) === name) && Math.hypot((e.a.x + e.b.x) / 2 - x, (e.a.z + e.b.z) / 2 - z) < r).sort((a, b) => Math.hypot(a.a.x - x, a.a.z - z) - Math.hypot(b.a.x - x, b.a.z - z));
  const rb = EDGES.filter((e) => streetName(e) === 'شارع الرينبو'), mid = rb.length ? rb[rb.length >> 1].a : null;
  const spots = ['boulevard', 'c3', 'balad'].map((id) => area(id)).filter(Boolean).map((a) => near(a.x, a.z, 130)).concat(mid ? [near(mid.x, mid.z, 220, 'شارع الرينبو')] : []);
  for (const edges of spots) {
    if (!edges.length) continue;
    const bulbs = [], g = new THREE.Group();
    edges.slice(0, lite() ? 4 : 9).forEach((e, n) => {
      const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, half = e.w / 2 + 0.6;
      const at = (s, q) => { const x = e.a.x + dx * s - dz * q, z = e.a.z + dz * s + dx * q; return [x, groundY(x, z), z]; };
      for (let s = 4; s < e.len; s += 9) for (let i = 0, k = Math.ceil(half * 2 / (lite() ? 1.6 : 0.9)); i <= k; i++) { const u = i / k, [x, y, z] = at(s, half - u * half * 2); bulbs.push(x, y + 6 - Math.sin(u * Math.PI) * 0.7, z); }
      if (n < 3) { const [x, y, z] = at(e.len / 2, 0), m = new THREE.Mesh(signGeo, signs[n % 2]); m.position.set(x, y + 7.2, z); m.rotation.y = Math.atan2(dx, dz); const back = m.clone(); back.rotation.y += Math.PI; g.add(m, back); }
    });
    const s = cap(points(bulbs.length / 3, { size: 0.3 })), col = s.geometry.attributes.color.array;
    s.geometry.attributes.position.array.set(bulbs); for (let i = 0; i < col.length; i += 3) { const c = (i / 3) % 6 === 5 ? COL[3] : COL[0]; col.set(c, i); }
    s.frustumCulled = true; s.geometry.computeBoundingSphere(); g.add(s); scene.add(g);
    sites.push({ g, x: (edges[0].a.x + edges[0].b.x) / 2, z: (edges[0].a.z + edges[0].b.z) / 2 });
  }
  /* نقاط ذهبية خفيفة فوق بعض سيارات السير، دون أي تغيير على سلوكها */
  const carL = cap(points(32, { size: 0.3 })); carL.visible = false;
  const carLights = () => {
    const p = carL.geometry.attributes.position.array, c = carL.geometry.attributes.color.array; let n = 0;
    if (!lite()) for (let i = 0; i < vehicles.length && n < 32; i += 3) { const v = vehicles[i]; if (v.state !== 'ai' || Math.hypot(v.x - player.pos.x, v.z - player.pos.z) > 90) continue; for (let k = 0; k < 4 && n < 32; k++, n++) { p[n * 3] = v.x + (k % 2 ? 0.7 : -0.7); p[n * 3 + 1] = v.y + 1.7; p[n * 3 + 2] = v.z + (k < 2 ? 0.7 : -0.7); c.set(COL[(k + i) % 4], n * 3); } }
    carL.visible = n > 0; carL.geometry.setDrawRange(0, n); carL.geometry.attributes.position.needsUpdate = carL.geometry.attributes.color.needsUpdate = true;
  };

  /* ---- الواجهة ---- */
  const ui = document.createElement('div'); ui.dir = 'rtl';
  ui.style.cssText = 'position:fixed;left:50%;top:17%;transform:translateX(-50%) scale(.9);z-index:40;pointer-events:none;text-align:center;color:#ffd86b;font:900 30px Cairo,sans-serif;text-shadow:0 2px 14px #000,0 0 22px #ff9d00;opacity:0;transition:opacity .5s,transform .5s;width:92vw';
  document.body.appendChild(ui);
  const show = (html) => { if (ui.innerHTML !== html) ui.innerHTML = html; ui.style.opacity = 1; ui.style.transform = 'translateX(-50%) scale(1)'; }, hide = () => { ui.style.opacity = 0; };
  let left = 0, lastN = 0; /* مدة العرض بزمن اللعبة فتتوقف مع الإيقاف المؤقت */
  const celebrate = () => {
    left = SHOW; S.ny2027 = 1; save(true);
    show('<div dir="ltr">HAPPY NEW YEAR 2027</div><div style="font-size:22px;color:#fff">ليلة رأس السنة في عمّان 🇯🇴</div><div dir="ltr" style="font-size:16px">A New Year. A New Journey.</div>'); setTimeout(hide, 6500);
    if (S.nySnd !== false) { sfx('win'); fireworkSound(1); vehicles.filter((v) => v.state === 'ai' && Math.hypot(v.x - player.pos.x, v.z - player.pos.z) < 100).slice(0, 7).forEach((v) => setTimeout(() => carHorn(v.type, 0.3), 300 + Math.random() * 5000)); }
  };
  let t = 0;
  return {
    get dark() { const d = T0 - now(); return (d <= 10e3 && d > 0 && !S.ny2027) || left > 0; },
    update(dt) {
      t -= dt; const d = T0 - now();
      if (!S.ny2027 && d > 0 && d <= 10e3) { const n = Math.ceil(d / 1000); if (n !== lastN) { lastN = n; show('<div style="font-size:84px">' + n + '</div>'); if (S.nySnd !== false) sfx('click'); } }
      else if (!S.ny2027 && d <= 0 && d > -DAY) celebrate();
      if (left > 0) left -= dt;
      stepFx(dt, left > 0);
      if (t <= 0) { t = 0.5; for (const s of sites) s.g.visible = Math.hypot(s.x - player.pos.x, s.z - player.pos.z) < 450; }
      carLights();
    }
  };
}
