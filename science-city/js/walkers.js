/* حشد المشاة على الأرصفة: حتى 400 شخص بالرسم المُكرَّر (instancing). ملابس وأطوال وسرعات مختلفة،
   يتجنبون بعضهم، ولا ينزلون على الشارع إلا عند الإشارة وهي حمراء للسيارات. زر O: أسماء تجريبية. */
import { THREE, rng, labelSprite } from './core.js';
import { EDGES, edgesNear, edgeY, roadDist, signalGreen } from './world.js';

const SHIRTS = [0x1f3a5f, 0x8a2f3b, 0x2f5d3f, 0xe8e2d4, 0x23262d, 0xc77a2a, 0x5b4b8a, 0x3d7ea6, 0xa8496b, 0x6e7b8b, 0xf1c14d, 0x111111];
const PANTS = [0x1c2430, 0x2b2b30, 0x3a4a66, 0x54483a, 0x14161a, 0x6b6f76];
const SKIN = [0xc58f6b, 0xb97f5a, 0xd6a680, 0x9c6b4a, 0xe0b594];
const NAMES = ['سارة', 'عمر', 'ليان', 'خالد', 'رنا', 'يزن', 'تالا', 'أحمد', 'جنى', 'حمزة', 'دانا', 'محمود', 'رهف', 'زيد', 'آية', 'قصي', 'ملك', 'فارس', 'نور', 'هاشم', 'سلمى', 'كرم', 'لين', 'مجد'];

export function createWalkers({ scene, W, player, count, gameT }) {
  const R = rng(4111), N = count;
  const mk = (geo, n) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; scene.add(m); return m; };
  const leg = new THREE.BoxGeometry(0.14, 0.82, 0.17); leg.translate(0, -0.41, 0);
  const arm = new THREE.BoxGeometry(0.09, 0.62, 0.11); arm.translate(0, -0.29, 0);
  const torso = new THREE.CapsuleGeometry(0.2, 0.34, 3, 8); torso.scale(1, 1, 0.68);
  const head = new THREE.SphereGeometry(0.13, 10, 8);
  const hair = new THREE.SphereGeometry(0.14, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const legs = mk(leg, N * 2), arms = mk(arm, N * 2), bodies = mk(torso, N), heads = mk(head, N), hairs = mk(hair, N);
  const list = [], col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const shirt = SHIRTS[(R() * SHIRTS.length) | 0], pants = PANTS[(R() * PANTS.length) | 0], skin = SKIN[(R() * SKIN.length) | 0], veil = R() < 0.3;
    bodies.setColorAt(i, col.set(shirt)); heads.setColorAt(i, col.set(skin)); hairs.setColorAt(i, col.set(veil ? SHIRTS[(R() * SHIRTS.length) | 0] : [0x1a120c, 0x2a1c12, 0x0d0d0d, 0x5a3a22][(R() * 4) | 0]));
    for (const k of [0, 1]) { legs.setColorAt(i * 2 + k, col.set(pants)); arms.setColorAt(i * 2 + k, col.set(shirt)); }
    list.push({ e: null, s: 0, dir: 1, side: 1, off: 1.2, push: 0, h: 0.86 + R() * 0.24, v: 0.7 + R() * 0.95, ph: R() * 7, x: 0, y: 0, z: 0, yaw: 0, ok: false, cross: null, cool: 0, chk: R(), veil });
  }
  let pool = [], poolAt = null;
  const near = () => {
    if (poolAt && Math.hypot(player.pos.x - poolAt.x, player.pos.z - poolAt.z) < 30) return pool;
    poolAt = { x: player.pos.x, z: player.pos.z }; pool = [...edgesNear(poolAt.x, poolAt.z, 80)].filter((e) => !e.el && e.len > 8 && e.c > 0);
    return pool;
  };
  const place = (p) => {
    const l = near(); p.ok = false; if (!l.length) return;
    for (let t = 0; t < 4; t++) {
      const e = l[(R() * l.length) | 0]; p.e = e; p.s = R() * e.len; p.dir = R() < 0.5 ? 1 : -1; p.side = R() < 0.5 ? 1 : -1; p.off = 0.9 + R() * 1.1; p.push = 0; p.cross = null; pos(p);
      if (Math.hypot(p.x - player.pos.x, p.z - player.pos.z) < 90 && roadDist(p.x, p.z) > 0.6) { p.ok = true; p.y = edgeY(e, p.s / e.len); return; }
    }
    p.e = null;
  };
  /* الموضع: على يمين أو يسار الضلع بمسافة نصف العرض + الرصيف */
  function pos(p, lat) {
    const e = p.e, ax = e.a.x, az = e.a.z, dx = (e.b.x - ax) / e.len, dz = (e.b.z - az) / e.len, t = p.dir > 0 ? p.s : e.len - p.s, o = lat === undefined ? p.side * (e.w / 2 + p.off + p.push) : lat;
    p.x = ax + dx * t + dz * o; p.z = az + dz * t - dx * o; p.yaw = Math.atan2(dx * p.dir, dz * p.dir); p.t = t / e.len;
  }
  function move(p, dt) {
    const e = p.e, end = p.dir > 0 ? e.b : e.a;
    if (p.cross) {
      const c = p.cross; const half = e.w / 2 + p.off;
      if (!c.go) { c.go = !signalGreen(c.sig, c.axis, gameT()); c.t = 0; pos(p); p.moving = false; if (!c.go) return; }
      c.t += dt * p.v * 1.25 / (half * 2); pos(p, c.from * half * (1 - 2 * Math.min(1, c.t))); p.yaw += Math.PI / 2 * c.from * p.dir; p.moving = true;
      if (c.t >= 1) { p.side = -c.from; p.cross = null; }
      return;
    }
    p.moving = true; p.s += p.v * dt; p.cool -= dt;
    const rem = e.len - p.s;
    if (p.cool <= 0 && rem < 6.6 && rem > 5) { const sig = W.signals.find((s) => s.n === end); if (sig) { p.cool = 14; if (R() < 0.4) { p.s = e.len - 6.4; const dx = e.b.x - e.a.x, dz = e.b.z - e.a.z; p.cross = { sig, axis: Math.abs(dx) > Math.abs(dz) ? 0 : 1, go: false, t: 0, from: p.side }; return; } } }
    if (p.s >= e.len) {
      /* تابع على الضلع المستقيم التالي، وإلا ارجع على نفس الرصيف */
      const hx = (e.b.x - e.a.x) / e.len * p.dir, hz = (e.b.z - e.a.z) / e.len * p.dir; let best = null, bc = 0.86, bd = 1;
      for (const n of end.e) { if (n === e || n.el || n.len < 2) continue; const d = n.a === end ? 1 : -1, c = (n.b.x - n.a.x) / n.len * d * hx + (n.b.z - n.a.z) / n.len * d * hz; if (c > bc) { bc = c; best = n; bd = d; } }
      if (best) { const same = p.side * p.dir; p.e = best; p.dir = bd; p.side = same * bd; p.s = p.s - e.len; } else { p.dir = -p.dir; p.side = -p.side; p.s = 0; }
    }
    pos(p);
  }

  /* أسماء فوق 20 منهم */
  const tags = []; let showTags = false;
  const tagFor = (i) => { const s = labelSprite('🟢 ' + NAMES[i % NAMES.length] + ' ' + (7 + i * 13 % 90), '#ffffff', 0.34); s.visible = false; scene.add(s); return s; };

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
  const put = (mesh, i, x, y, z, yaw, pitch, s) => { E.set(pitch, yaw, 0, 'YXZ'); Q.setFromEuler(E); mesh.setMatrixAt(i, M.compose(V.set(x, y, z), Q, S.set(s, s, s))); };
  const hash = new Map();
  let t = 0, shown = N;
  const api = {
    list, get tagsOn() { return showTags; },
    toggleTags() { showTags = !showTags; if (showTags && !tags.length) for (let i = 0; i < 20; i++) tags.push(tagFor(i)); if (!showTags) for (const s of tags) s.visible = false; return showTags; },
    setVisible(v) { for (const m of [legs, arms, bodies, heads, hairs]) m.visible = v; if (!v) for (const s of tags) s.visible = false; },
    /* driving: أعداد أقل على الأرصفة أثناء السواقة */
    update(dt, driving) {
      t += dt; shown = driving ? Math.round(N * 0.55) : N;
      hash.clear();
      for (let i = 0; i < shown; i++) { const p = list[i]; if (!p.ok) continue; const k = (Math.floor(p.x / 1.5) << 12) ^ Math.floor(p.z / 1.5); let a = hash.get(k); if (!a) hash.set(k, (a = [])); a.push(p); }
      let placed = 0;
      for (let i = 0; i < N; i++) {
        const p = list[i];
        if (i >= shown) { if (p.ok) hide(i); continue; }
        if (!p.ok || Math.hypot(p.x - player.pos.x, p.z - player.pos.z) > 110) { if (placed < 25) { placed++; place(p); } if (!p.ok) { hide(i); continue; } }
        move(p, dt);
        /* تجنّب: من يقترب من غيره ينزاح جانبياً */
        const a = hash.get((Math.floor(p.x / 1.5) << 12) ^ Math.floor(p.z / 1.5));
        if (a && a.length > 1 && !p.cross) for (const q of a) { if (q === p) continue; const dx = q.x - p.x, dz = q.z - p.z; if (dx * dx + dz * dz < 0.49) { p.push += (p.off + p.push > q.off + q.push ? 1 : -1) * dt * 0.9; break; } }
        p.push = Math.max(0.9 - p.off, Math.min(2.0 - p.off, p.push * (1 - dt * 0.15)));
        p.chk -= dt; if (p.chk <= 0) { p.chk = 0.5 + R() * 0.3; p.bad = !p.cross && roadDist(p.x, p.z) < 0.5; if (p.bad) { p.dir = -p.dir; p.side = -p.side; p.s = Math.max(0, p.e.len - p.s); } p.gy = edgeY(p.e, Math.max(0, Math.min(1, p.t))); }
        p.y += ((p.gy === undefined ? p.y : p.gy) - p.y) * Math.min(1, dt * 6);
        if (p.bad) { hide(i); continue; }
        const h = p.h, y = p.y + 0.3, sw = p.moving ? Math.sin(t * p.v * 4.6 + p.ph) * 0.4 : 0, sx = Math.cos(p.yaw), sz = -Math.sin(p.yaw);
        for (const k of [0, 1]) { const d = k ? 1 : -1; put(legs, i * 2 + k, p.x + sx * 0.1 * d * h, y + 0.84 * h, p.z + sz * 0.1 * d * h, p.yaw, sw * d, h); put(arms, i * 2 + k, p.x + sx * 0.25 * d * h, y + 1.42 * h, p.z + sz * 0.25 * d * h, p.yaw, -sw * d * 0.8, h); }
        put(bodies, i, p.x, y + 1.15 * h, p.z, p.yaw, p.moving ? 0.05 : 0, h); put(heads, i, p.x, y + 1.66 * h, p.z, p.yaw, 0, h); put(hairs, i, p.x, y + 1.68 * h, p.z, p.yaw, p.veil ? -0.5 : -0.2, h * (p.veil ? 1.1 : 1));
      }
      for (const m of [legs, arms, bodies, heads, hairs]) m.instanceMatrix.needsUpdate = true;
      if (showTags) {
        const close = list.slice(0, shown).filter((p) => p.ok && !p.bad).map((p) => ({ p, d: Math.hypot(p.x - player.pos.x, p.z - player.pos.z) })).filter((o) => o.d > 3 && o.d < 70);
        /* يبقى كل اسم مع صاحبه ما دام قريباً */
        const taken = new Set(tags.map((s) => s.userData.p).filter((p) => p && close.some((o) => o.p === p)));
        close.sort((a, b) => a.d - b.d);
        for (const s of tags) {
          let p = s.userData.p; if (!p || !taken.has(p)) { const o = close.find((o) => !taken.has(o.p)); p = o ? o.p : null; if (p) taken.add(p); s.userData.p = p; }
          s.visible = !!p; if (p) s.position.set(p.x, p.y + 0.3 + 2.15 * p.h, p.z);
        }
      }
    },
  };
  function hide(i) { for (const k of [0, 1]) { legs.setMatrixAt(i * 2 + k, ZERO); arms.setMatrixAt(i * 2 + k, ZERO); } bodies.setMatrixAt(i, ZERO); heads.setMatrixAt(i, ZERO); hairs.setMatrixAt(i, ZERO); }
  for (let i = 0; i < N; i++) hide(i);
  return api;
}
