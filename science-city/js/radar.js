/* السرعة والكاميرات وحزام الأمان: إشارات حد السرعة، كاميرا سرعة، كاميرا حزام، والمخالفة فورية */
import { THREE } from './core.js';
import { EDGES, terrainH, roadDist, edgesNear } from './world.js';
import { chime, shutter, buckle, line } from './audio.js';

const limitOf = (e) => (e.c <= 1 ? 80 : e.c === 2 ? 60 : e.c === 3 ? 50 : 40);
const TOL = 5;

/* مواقع ثابتة لكل اللاعبين: محسوبة من الشوارع نفسها */
function plan() {
  const signs = [], cams = [], grid = new Map();
  const free = (kind, x, z, gap) => {
    const c = 120, i = Math.floor(x / c), j = Math.floor(z / c), r = Math.ceil(gap / c);
    for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (const p of grid.get(kind + ':' + (i + a) + ',' + (j + b)) || []) if (Math.hypot(p.x - x, p.z - z) < gap) return false;
    const k = kind + ':' + i + ',' + j; if (!grid.has(k)) grid.set(k, []); grid.get(k).push({ x, z }); return true;
  };
  const list = EDGES.filter((e) => !e.el && !e.tunnel && !e.ab && !e.ring && e.len > 9).sort((a, b) => a.c - b.c);
  const spot = (e, s, dir, out = 0.7) => { /* على يمين السائق باتجاه dir */
    const dx = dir * (e.b.x - e.a.x) / e.len, dz = dir * (e.b.z - e.a.z) / e.len, x = e.a.x + (e.b.x - e.a.x) / e.len * s, z = e.a.z + (e.b.z - e.a.z) / e.len * s, off = e.w / 2 + out;
    return { x, z, px: x - dz * off, pz: z + dx * off, dx, dz, off };
  };
  let n = 0;
  for (const e of list) {
    if (e.c > 3 || e.len < 12) continue;
    const q = spot(e, e.len / 2, 1); if (roadDist(q.px, q.pz) < 0.25 || !free('c', q.x, q.z, 480)) continue;
    cams.push({ x: q.x, z: q.z, y: terrainH(q.x, q.z), px: q.px, pz: q.pz, dx: q.dx, dz: q.dz, off: q.off, w: e.w, limit: limitOf(e), belt: n++ % 3 === 2, e });
  }
  for (const e of list) {
    const main = e.c <= 3; if (!main && !e.name) continue;
    for (const dir of e.one ? [1] : [1, -1]) {
      const q = spot(e, e.len / 2, dir, 0.4); if (roadDist(q.px, q.pz) < 0.15) continue;
      if (!free('s' + (Math.abs(q.dx) > Math.abs(q.dz) ? (q.dx > 0 ? 0 : 1) : q.dz > 0 ? 2 : 3), q.x, q.z, main ? 150 : 260)) continue;
      signs.push({ x: q.px, z: q.pz, y: terrainH(q.px, q.pz), dx: q.dx, dz: q.dz, limit: limitOf(e) });
    }
  }
  /* يافطة تحذير قبل كل كاميرا بمسافة، على كل اتجاه بتيجي منه السيارة (نمشي على الشارع نفسه للخلف) */
  const warns = [];
  const back = (e, dir, dist) => {
    let from = dir > 0 ? e.b : e.a, to = dir > 0 ? e.a : e.b, cur = e, left = dist - e.len / 2;
    if (left <= 0) left = e.len / 2 + dist; else
    while (left > 0) {
      const ux = (to.x - from.x) / cur.len, uz = (to.z - from.z) / cur.len; let best = null, bd = 0.5;
      for (const f of to.e || []) { if (f === cur || f.el !== cur.el || f.tunnel) continue; const o = f.a === to ? f.b : f.a; if (f.one && f.b !== to) continue; const d = (ux * (o.x - to.x) + uz * (o.z - to.z)) / (f.len || 1); if (d > bd) { bd = d; best = f; } }
      if (!best) break; const nx = best.a === to ? best.b : best.a; from = to; to = nx; cur = best; if (left <= cur.len) break; left -= cur.len;
    }
    const t = Math.max(0, Math.min(left, cur.len)) / cur.len, x = from.x + (to.x - from.x) * t, z = from.z + (to.z - from.z) * t;
    /* اتجاه السير عكس اتجاه المشي للخلف */
    return { x, z, dx: -(to.x - from.x) / cur.len, dz: -(to.z - from.z) / cur.len, w: cur.w };
  };
  for (const c of cams) {
    for (const dir of c.e.one ? [1] : [1, -1]) {
      for (const dist of [60, 45, 75, 32]) {
        const q = back(c.e, dir, dist), off = q.w / 2 + 0.6, x = q.x - q.dz * off, z = q.z + q.dx * off;
        if (roadDist(x, z) < 0.15 || Math.hypot(q.x - c.x, q.z - c.z) < 20) continue;
        warns.push({ x, z, y: terrainH(x, z), dx: q.dx, dz: q.dz, belt: c.belt, limit: c.limit }); break;
      }
    }
  }
  return { signs, cams, warns };
}

export function createRadar({ scene, player, L, UI, violation, started, paused }) {
  const P = plan();
  const cache = new Map();
  const tex = (key, w, h, draw) => { let m = cache.get(key); if (m) return m; const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; m = new THREE.MeshBasicMaterial({ map: t, transparent: true }); cache.set(key, m); return m; };
  const limitMat = (v) => tex('l' + v, 128, 128, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = '#d11f2f'; g.lineWidth = 15; g.beginPath(); g.arc(64, 64, 53, 0, 7); g.stroke(); g.fillStyle = '#111'; g.font = '800 54px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(v), 64, 68); });
  const boardMat = (belt, v) => tex(belt ? 'belt' : 'cam' + v, 320, 150, (g) => { g.fillStyle = '#12468f'; g.fillRect(0, 0, 320, 150); g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(6, 6, 308, 138); g.fillStyle = '#fff'; g.textAlign = 'center'; g.direction = 'rtl'; g.font = '800 34px Cairo, Tahoma'; g.fillText(belt ? 'كاميرا حزام الأمان' : 'كاميرا سرعة', 160, 56, 296); g.font = '800 40px Cairo, Tahoma'; g.fillStyle = '#facc15'; g.fillText(belt ? 'اربط الحزام' : 'السرعة ' + v, 160, 114, 296); });
  const warnMat = (belt, v) => tex(belt ? 'wb' : 'ws' + v, 384, 256, (g) => {
    g.fillStyle = '#ffcc00'; g.fillRect(0, 0, 384, 256); g.strokeStyle = '#111'; g.lineWidth = 9; g.strokeRect(8, 8, 368, 240);
    g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    g.font = '800 46px Cairo, Tahoma'; g.fillText('انتبه', 192, 46, 350);
    g.font = '800 40px Cairo, Tahoma'; g.fillText(belt ? 'كاميرا حزام الأمان' : 'السرعة مراقبة بالكاميرا', 192, 108, 350);
    g.font = '800 38px Cairo, Tahoma'; g.fillText(belt ? 'اربط حزامك' : 'الحد الأقصى ' + v, 192, 166, 350);
    g.direction = 'ltr'; g.font = '700 26px Arial'; g.fillText(belt ? 'SEAT BELT CAMERA' : 'SPEED CAMERA ' + v + ' km/h', 192, 218, 350);
  });
  const metal = new THREE.MeshLambertMaterial({ color: 0x8b929c }), body = new THREE.MeshLambertMaterial({ color: 0xf1c40f }), dark = new THREE.MeshBasicMaterial({ color: 0x0b0d10 }), red = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
  const poleG = new THREE.CylinderGeometry(0.07, 0.09, 1, 8), discG = new THREE.CircleGeometry(0.66, 24), backG = new THREE.CircleGeometry(0.68, 24), boardG = new THREE.PlaneGeometry(2.2, 1.03), boxG = new THREE.BoxGeometry(0.55, 0.42, 0.7), lensG = new THREE.CircleGeometry(0.13, 16), armG = new THREE.BoxGeometry(1, 0.1, 0.1), dotG = new THREE.SphereGeometry(0.06, 8, 6);
  const mesh = (g, m, x, y, z, parent) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); parent.add(o); return o; };
  const signPool = [], camPool = [];
  for (let i = 0; i < 26; i++) {
    const g = new THREE.Group(); const p = mesh(poleG, metal, 0, 1.3, 0, g); p.scale.y = 2.6;
    const face = mesh(discG, limitMat(40), 0, 2.85, 0.02, g); const back = mesh(backG, metal, 0, 2.85, -0.01, g); back.rotation.y = Math.PI;
    g.visible = false; scene.add(g); signPool.push({ g, face });
  }
  for (let i = 0; i < 5; i++) {
    const g = new THREE.Group(); const p = mesh(poleG, metal, 0, 2.7, 0, g); p.scale.set(1.5, 5.4, 1.5);
    const arm = mesh(armG, metal, 0, 5.2, 0, g), head = new THREE.Group(); g.add(head);
    mesh(boxG, body, 0, 0, 0, head); for (const k of [-1, 1]) { const l = mesh(lensG, dark, 0, 0, k * 0.36, head); if (k < 0) l.rotation.y = Math.PI; mesh(dotG, red, 0.16, 0.12, k * 0.36, head); }
    const b1 = mesh(boardG, boardMat(false, 40), 0, 2.6, -0.1, g); b1.rotation.y = Math.PI; const b2 = mesh(boardG, boardMat(false, 40), 0, 2.6, 0.1, g);
    g.visible = false; scene.add(g); camPool.push({ g, arm, head, b1, b2 });
  }
  const warnG = new THREE.PlaneGeometry(2.4, 1.6), warnPool = [];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); const p = mesh(poleG, metal, 0, 1.1, 0, g); p.scale.set(1.2, 2.2, 1.2);
    const face = mesh(warnG, warnMat(false, 40), 0, 2.9, 0.02, g); const rear = mesh(warnG, metal, 0, 2.9, -0.01, g); rear.rotation.y = Math.PI;
    g.visible = false; scene.add(g); warnPool.push({ g, face });
  }
  const nearest = (list, x, z, max, range) => list.map((o) => [Math.hypot((o.px === undefined ? o.x : o.px) - x, (o.pz === undefined ? o.z : o.pz) - z), o]).filter((a) => a[0] < range).sort((a, b) => a[0] - b[0]).slice(0, max).map((a) => a[1]);
  function place(x, z) {
    const s = nearest(P.signs, x, z, signPool.length, 230);
    signPool.forEach((it, i) => { const o = s[i]; it.g.visible = !!o; if (!o) return; it.g.position.set(o.x, o.y, o.z); it.g.rotation.y = Math.atan2(-o.dx, -o.dz); it.face.material = limitMat(o.limit); });
    const w = nearest(P.warns, x, z, warnPool.length, 260);
    warnPool.forEach((it, i) => { const o = w[i]; it.g.visible = !!o; if (!o) return; it.g.position.set(o.x, o.y, o.z); it.g.rotation.y = Math.atan2(-o.dx, -o.dz); it.face.material = warnMat(o.belt, o.limit); });
    const c = nearest(P.cams, x, z, camPool.length, 300);
    camPool.forEach((it, i) => { const o = c[i]; it.g.visible = !!o; if (!o) return; const ry = Math.atan2(o.dx, o.dz); it.g.position.set(o.px, terrainH(o.px, o.pz), o.pz); it.g.rotation.y = ry; const reach = o.off - o.w / 4; /* محور x المحلي يشير إلى الطريق */ it.arm.scale.x = reach; it.arm.position.x = reach / 2; it.head.position.set(reach, 5.2, 0); it.b1.material = it.b2.material = boardMat(o.belt, o.limit); });
  }

  const css = document.createElement('style');
  css.textContent = '#belt{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(22% + env(safe-area-inset-bottom));z-index:24;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 22px;border-radius:18px;border:3px solid #ef4444;background:#3f0d12f0;color:#fff;font:900 17px Cairo,Tahoma,sans-serif;white-space:nowrap;cursor:pointer;animation:beltp 1.1s infinite}#belt small{font-size:11px;font-weight:700;color:#fecaca}@media (max-width:600px) and (orientation:portrait){#belt{bottom:calc(44px + env(safe-area-inset-bottom));width:106px;white-space:normal;text-align:center;padding:8px 4px;font-size:15px;line-height:1.35}#belt small{display:none}}#belt[hidden]{display:none}@keyframes beltp{50%{border-color:#facc15;box-shadow:0 0 18px #ef4444aa}}@media (orientation:landscape) and (max-height:520px){#belt{bottom:calc(10px + env(safe-area-inset-bottom));padding:6px 18px;font-size:15px}}#lim{display:none;place-items:center;width:34px;height:34px;border-radius:50%;border:4px solid #d11f2f;background:#fff;color:#111;font:900 13px Arial;box-sizing:border-box;direction:ltr}body.driving #lim{display:grid}#lim.over{background:#d11f2f;color:#fff;border-color:#fff}#flash{position:fixed;inset:0;z-index:55;background:#fff;pointer-events:none;opacity:0}';
  document.head.appendChild(css);
  const btn = document.createElement('button'); btn.id = 'belt'; btn.hidden = true; document.body.appendChild(btn);
  const lim = document.createElement('span'); lim.id = 'lim'; document.getElementById('speed').prepend(lim);
  const fl = document.createElement('div'); fl.id = 'flash'; document.body.appendChild(fl);
  const flash = () => { shutter(); fl.style.transition = 'none'; fl.style.opacity = '0.95'; setTimeout(() => { fl.style.transition = 'opacity .7s'; fl.style.opacity = '0'; }, 120); };

  let camSay = 0, belted = false, wasVeh = null, ring = 0, placeT = 0, cool = 0, limit = 40, limT = 0;
  const seen = new Map();
  const needBelt = (v) => v && !v.secret && v.type !== 'tank';
  const fasten = () => { if (belted || !needBelt(wasVeh)) return; belted = true; btn.hidden = true; buckle(); UI.toast(L('ربطت حزام الأمان، سوق بالسلامة', 'Seatbelt fastened, drive safe'), 2000); };
  btn.onclick = () => { btn.blur(); fasten(); };
  addEventListener('keydown', (e) => { if (e.code === 'KeyB' && !e.repeat) fasten(); });

  function roadLimit(v) {
    let best = null, bd = 1e9;
    for (const e of edgesNear(v.x, v.z, 16)) { if (e.tunnel) continue; const dx = e.b.x - e.a.x, dz = e.b.z - e.a.z, t = Math.max(0, Math.min(1, ((v.x - e.a.x) * dx + (v.z - e.a.z) * dz) / (dx * dx + dz * dz))), d = Math.hypot(v.x - e.a.x - dx * t, v.z - e.a.z - dz * t) - e.w / 2 + (e.el ? Math.abs(e.a.y + (e.b.y - e.a.y) * t - v.y) * 3 : 0) + (1 - Math.abs(Math.sin(v.yaw) * dx + Math.cos(v.yaw) * dz) / e.len) * 5; /* الشارع الذي تمشي باتجاهه */ if (d < bd) { bd = d; best = e; } }
    return best && bd < 4 ? limitOf(best) : limit;
  }

  function update(dt, auto) {
    cool -= dt; placeT -= dt;
    const off = !started() || paused(), v = player.inCar ? player.veh : null;
    if (started() && placeT <= 0) { placeT = 0.6; place(player.pos.x, player.pos.z); }
    if (v !== wasVeh) { wasVeh = v; belted = false; ring = 0.8; seen.clear(); }
    const want = !off && needBelt(v) && !belted;
    if (want) {
      if (btn.hidden) { btn.innerHTML = L('حط حزام الأمان', 'Fasten your seatbelt') + '<small>' + L('أنت مش رابط الحزام، والكاميرا بتخالف', 'You are not buckled and cameras fine you') + (matchMedia('(pointer:coarse)').matches ? '' : ' · B') + '</small>'; btn.hidden = false; }
      ring -= dt; if (ring <= 0) { ring = 1.25; chime(); }
    } else btn.hidden = true;
    if (!v || off) { seen.clear(); return; }
    const kmh = Math.abs(player.carV) * 3.6;
    limT -= dt; if (limT <= 0) { limT = 0.3; limit = roadLimit(v);
      /* قرب الكاميرا يظهر نفس الحد الذي تحاسب عليه */
      for (const c of P.cams) { if (c.belt) continue; const gx = v.x - c.x, gz = v.z - c.z; if (Math.abs(gx) < 70 && Math.abs(gz) < 70 && Math.abs(gx * c.dz - gz * c.dx) < c.w / 2 + 2 && Math.abs(v.y - c.y) < 3) { limit = c.limit; break; } }
      lim.textContent = limit; }
    lim.classList.toggle('over', kmh > limit + TOL);
    if (v.secret || v.type === 'ambulance' || v.type === 'police' || v.type === 'tank') return;
    const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw);
    /* صاحبك بنبّهك: كاميرا قدّامك (تسجيل الأستاذ c-9)، مش أكثر من مرة كل دقيقة ونص */
    camSay -= dt;
    if (camSay <= 0 && kmh > 15) for (const c of P.cams) {
      const ax = c.x - v.x, az = c.z - v.z, d = Math.hypot(ax, az);
      if (d < 30 || d > 120 || (ax * hx + az * hz) / d < 0.97 || Math.abs(hx * c.dx + hz * c.dz) < 0.7 || Math.abs(v.y - c.y) > 3) continue;
      if (line(['c-9'], 0.9, 0)) camSay = 90; break;
    }
    for (const c of P.cams) {
      const gx = v.x - c.x, gz = v.z - c.z; if (Math.abs(gx) > 24 || Math.abs(gz) > 24) { seen.delete(c); continue; }
      const f = gx * c.dx + gz * c.dz, side = Math.abs(gx * c.dz - gz * c.dx), was = seen.get(c); seen.set(c, f);
      if (was === undefined || (was < 0) === (f < 0) || side > c.w / 2 + 1.2 || Math.abs(v.y - c.y) > 3 || Math.abs(hx * c.dx + hz * c.dz) < 0.5 || kmh < 4 || cool > 0) continue;
      const fast = !c.belt && !auto && kmh > c.limit + TOL, loose = needBelt(v) && !belted;
      if (!fast && !loose) continue;
      cool = 5; flash();
      const why = fast && loose ? L('الكاميرا صوّرتك: مسرع ' + Math.round(kmh) + ' بشارع حدّه ' + c.limit + ' وبدون حزام', 'Camera: speeding and no seatbelt') : fast ? L('كاميرا السرعة صوّرتك: ' + Math.round(kmh) + ' والحد ' + c.limit, 'Speed camera: ' + Math.round(kmh) + ' in a ' + c.limit) : L('الكاميرا صوّرتك: بدون حزام الأمان', 'Camera: no seatbelt');
      violation(why);
    }
  }
  return { update, fasten, plan: P, get belted() { return belted; } };
}
