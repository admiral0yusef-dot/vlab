/* إنارة الليل: بقعة ضوء دافئة تحت كل عمود، مخروطان لضوء السيارة، ضوء أحمر خلفها، وألوان لافتات على الرصيف.
   الأضواء الحقيقية لا تتجاوز 10 نقاط (+ مصباحا السيارة) وتتحرك مع اللاعب؛ على الهاتف بقع مرسومة فقط. */
import { THREE, canvasTex } from './core.js';
import { groundY, nearestRoad } from './world.js';

const SIGN = [0xff4fa3, 0x2fe6ff, 0x7dff8a, 0xffa23a];

export function createNightLights({ scene, W, player, real }) {
  const tex = (draw) => canvasTex(128, 128, draw);
  const round = tex((g) => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 63); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.45, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  /* مخروط: ضيّق عند السيارة (أسفل الصورة) ويتسع ويخفت للأمام */
  const cone = tex((g) => { for (let y = 0; y < 128; y++) { const k = 1 - y / 128, half = 8 + k * 52, a = Math.sin(Math.min(1, (1 - k) * 4 + 0.08) * Math.PI / 2) * (1 - k) * 0.95; const gr = g.createLinearGradient(64 - half, 0, 64 + half, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,' + a.toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(64 - half, y, half * 2, 1); } });
  const flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-Math.PI / 2);
  const mat = (map, color, opacity) => new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, fog: true });
  const inst = (color, n, op) => { const m = new THREE.InstancedMesh(flat, mat(round, color, op), n); m.frustumCulled = false; m.count = 0; m.renderOrder = 2; scene.add(m); return m; };
  const signs = inst(0xffffff, 40, 0.55);
  /* شبكة تتبع سطح الأرض: نقاطها تُحسب من ارتفاع الأرض نفسها */
  const drape = (map, color, opacity, nx, nz, count) => {
    const per = (nx + 1) * (nz + 1), pos = new Float32Array(per * count * 3), uv = new Float32Array(per * count * 2), ix = [];
    for (let c = 0; c < count; c++) { const o = c * per; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { uv[(o + j * (nx + 1) + i) * 2] = i / nx; uv[(o + j * (nx + 1) + i) * 2 + 1] = j / nz; if (i < nx && j < nz) { const q = o + j * (nx + 1) + i; ix.push(q, q + nx + 1, q + 1, q + 1, q + nx + 1, q + nx + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
    const m = new THREE.Mesh(g, mat(map, color, opacity)); m.frustumCulled = false; m.renderOrder = 2; scene.add(m);
    /* c: رقم القطعة، (x,z) مركزها، w عرضها، d طولها، yaw اتجاهها */
    m.lay = (c, x, z, w, d, yaw, ref) => { const fx = Math.sin(yaw), fz = Math.cos(yaw); for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const u = (i / nx - 0.5) * w, v = (j / nz - 0.5) * d, px = x + fz * u + fx * v, pz = z - fx * u + fz * v, k = (c * per + j * (nx + 1) + i) * 3; pos[k] = px; pos[k + 1] = groundY(px, pz, ref) + 0.3; pos[k + 2] = pz; } };
    m.done = (n) => { g.setDrawRange(0, n * nx * nz * 6); g.attributes.position.needsUpdate = true; };
    return m;
  };
  const POOLS = 70, pools = drape(round, 0xffb257, 0.5, 5, 5, POOLS);
  const cones = [0, 1].map(() => drape(cone, 0xfff0c8, 0.22, 3, 8, 1));
  const tail = new THREE.Mesh(flat, mat(round, 0xff1c10, 0.4)); tail.scale.set(2.6, 1, 2.2); scene.add(tail);
  const beams = real ? [0, 1].map(() => { const s = new THREE.SpotLight(0xfff2cc, 0, 55, 0.34, 0.55, 1.2); scene.add(s, s.target); return s; }) : [];
  const point = (c, d) => { const p = new THREE.PointLight(c, 0, d, 1.6); scene.add(p); return p; };
  const lampL = real ? Array.from({ length: 6 }, () => point(0xffb765, 18)) : [], signL = real ? [0, 1, 2].map((i) => point(SIGN[i], 10)) : [], tailL = real ? point(0xff2015, 8) : null;
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), col = new THREE.Color();
  let at = null, wait = 0, lamps = [], spots = [], on = false;

  function gather() {
    at = { x: player.pos.x, z: player.pos.z };
    const all = [];
    for (const g of W.lampGroups) { if (!g.parent) { if (g.userData.dead++ > 3) W.lampGroups.delete(g); continue; } g.userData.dead = 0; if (!g.visible) continue; for (const p of g.userData.lamps) { const d = (p[0] - at.x) ** 2 + (p[2] - at.z) ** 2; if (d < 150 * 150) all.push({ x: p[0], z: p[2], y: p[1], q: p[3], d }); } }
    all.sort((a, b) => a.d - b.d); lamps = all.slice(0, POOLS);
    lamps.forEach((l, i) => pools.lay(i, l.x, l.z, 9, 9, 0, l.y - 6));
    pools.done(lamps.length);
    /* لافتة محل ملوّنة على الرصيف قرب بعض الأعمدة، بعيداً عن جهة الشارع */
    spots = [];
    for (const l of lamps) {
      const h = Math.abs(Math.round(l.x * 7 + l.z * 3)); if (h % 3 || l.q) continue;
      const r = nearestRoad(l.x, l.z); if (!r || r.d < 0.5) continue; const dx = l.x - r.x, dz = l.z - r.z, d = Math.hypot(dx, dz) || 1, x = l.x + dx / d * 1.6 + dz / d * 4, z = l.z + dz / d * 1.6 - dx / d * 4;
      spots.push({ x, z, y: groundY(x, z) + 0.45, c: SIGN[h % 4] }); if (spots.length >= 40) break;
    }
    spots.forEach((s, i) => { signs.setMatrixAt(i, M.compose(V.set(s.x, s.y, s.z), Q, S.set(4.6, 1, 4.6))); signs.setColorAt(i, col.set(s.c)); });
    signs.count = spots.length; signs.instanceMatrix.needsUpdate = true; if (signs.instanceColor) signs.instanceColor.needsUpdate = true;
  }
  const show = (v) => { on = v; pools.visible = signs.visible = v; for (const o of [...beams, ...lampL, ...signL, ...(tailL ? [tailL] : [])]) o.visible = v; if (!v) { for (const c of cones) c.visible = false; tail.visible = false; } };
  show(false);

  return {
    /* جهاز بطيء: نزيل الأضواء الحقيقية وتبقى بقع الإنارة المرسومة */
    lite() { for (const o of [...beams, ...lampL, ...signL, ...(tailL ? [tailL] : [])]) scene.remove(o); },
    get on() { return on; }, stats: () => ({ lamps: lamps.length, signs: spots.length }), count: () => lampL.length + signL.length + (tailL ? 1 : 0),
    update(dt, night, indoor) {
      const want = night > 0.5 && !indoor; if (want !== on) { show(want); at = null; }
      if (!on) return;
      wait -= dt;
      if (!at || wait <= 0 || Math.hypot(player.pos.x - at.x, player.pos.z - at.z) > 12) { wait = 1.5; gather(); }
      for (let i = 0; i < lampL.length; i++) { const l = lamps[i]; lampL[i].intensity = l ? 16 : 0; if (l) lampL[i].position.set(l.x, l.y - 1.1, l.z); }
      for (let i = 0; i < signL.length; i++) { const s = spots[i]; signL[i].intensity = s ? 9 : 0; if (s) { signL[i].position.set(s.x, s.y + 1.8, s.z); signL[i].color.set(s.c); } }
      const car = player.inCar && player.car;
      for (const c of cones) c.visible = !!car; tail.visible = !!car;
      if (!car) { for (const b of beams) b.intensity = 0; if (tailL) tailL.intensity = 0; return; }
      const p = player.car.position, yaw = player.carH, fx = Math.sin(yaw), fz = Math.cos(yaw), y = groundY(p.x, p.z, p.y) + 0.42;
      for (let i = 0; i < 2; i++) {
        const k = i ? 1 : -1, sx = fz * 0.62 * k, sz = -fx * 0.62 * k;
        cones[i].lay(0, p.x + fx * 9.5 + sx * 1.6, p.z + fz * 9.5 + sz * 1.6, 4.4, 14, yaw, p.y); cones[i].done(1);
        const b = beams[i]; if (b) { b.intensity = 55; b.position.set(p.x + fx * 2.3 + sx, p.y + 0.75, p.z + fz * 2.3 + sz); b.target.position.set(p.x + fx * 24 + sx * 3, p.y - 0.4, p.z + fz * 24 + sz * 3); }
      }
      tail.position.set(p.x - fx * 3.6, y, p.z - fz * 3.6);
      if (tailL) { tailL.intensity = 3.5; tailL.position.set(p.x - fx * 2.8, p.y + 0.8, p.z - fz * 2.8); }
    },
  };
}
