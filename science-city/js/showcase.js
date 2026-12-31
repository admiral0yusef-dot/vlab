/* واجهة أشهر شوارع عمّان: رصيف حجري، أعمدة إنارة، حبال أضواء، لافتة باسم الشارع، نخيل وأحواض. وصفة واحدة تُطبَّق على كل شارع بالاسم. */
import { THREE, canvasTex } from './core.js';

const LIST = {
  old: ['شارع الرينبو', 'شارع الملك فيصل', 'شارع الملك طلال'],
  cafe: ['شارع الوكالات', 'شارع الثقافة'],
  main: ['شارع زهران', 'شارع مكة المكرمة', 'شارع المدينة المنورة', 'شارع الملكة رانيا العبدالله', 'شارع وصفي التل', 'شارع الشهيد وصفي التل', 'شارع أبو بكر الصديق', 'شارع الملك حسين', 'شارع الملكة علياء', 'شارع الأمير محمد', 'شارع عبد الله غوشة', 'شارع الملك عبدالله الثاني']
};
const STYLE = new Map(Object.entries(LIST).flatMap(([k, l]) => l.map((n) => [n, k])));
const PAVE = { old: [1, 0.86, 0.66], cafe: [0.92, 0.72, 0.6], main: [0.86, 0.84, 0.8] };

function paveTex() {
  return canvasTex(256, 256, (g) => { g.fillStyle = '#8d8478'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { const v = 200 + ((x * 37 + y * 53) % 40 + 40) % 40; g.fillStyle = 'rgb(' + v + ',' + (v - 8) + ',' + (v - 22) + ')'; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); } }, true);
}
function bannerTex(name) {
  return canvasTex(128, 320, (g) => { g.fillStyle = '#0f3d35'; g.fillRect(0, 0, 128, 320); g.fillStyle = '#e8c46a'; g.fillRect(6, 6, 116, 4); g.fillRect(6, 310, 116, 4);
    ['#111', '#fff', '#0a7a3d'].forEach((c, i) => { g.fillStyle = c; g.fillRect(34, 22 + i * 12, 60, 12); }); g.fillStyle = '#ce1126'; g.beginPath(); g.moveTo(34, 22); g.lineTo(62, 40); g.lineTo(34, 58); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 14; i++) { const r = i % 2 ? 2.4 : 5.2, t = i * Math.PI / 7 - Math.PI / 2; g.lineTo(43 + Math.cos(t) * r, 40 + Math.sin(t) * r); } g.fill();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; const w = name.replace('شارع ', '').split(' '), rows = ['شارع', ...w].slice(0, 5); rows.forEach((s, i) => { g.font = '800 32px Cairo, sans-serif'; g.fillText(s, 64, 100 + i * 44, 112); }); });
}

export function makeShowcase({ low, nameOf, terrainH, roadDist, free, addObst, inst, halfW }) {
  const std = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o));
  const geo = (g, y, x = 0) => g.translate(x, y, 0);
  const G = {
    post: geo(new THREE.CylinderGeometry(0.06, 0.1, 4.2, 8), 2.1), lantern: geo(new THREE.CylinderGeometry(0.24, 0.16, 0.42, 6), 4.4), cap: geo(new THREE.ConeGeometry(0.32, 0.24, 6), 4.73),
    tall: geo(new THREE.CylinderGeometry(0.07, 0.12, 6, 8), 3), arm: geo(new THREE.BoxGeometry(1.5, 0.08, 0.1), 5.95), head: geo(new THREE.BoxGeometry(0.42, 0.12, 0.26), 5.88, 0.7),
    bulb: new THREE.SphereGeometry(0.055, 8, 6), pot: geo(new THREE.BoxGeometry(0.62, 0.5, 0.62), 0.25), bush: geo(new THREE.IcosahedronGeometry(0.36, 1), 0.74), flower: geo(new THREE.IcosahedronGeometry(0.12, 0), 1.06),
    banner: new THREE.PlaneGeometry(0.62, 1.55)
  };
  /* تتوهج ليلاً مع لافتات المحال (شدتها تُضبط من main) */
  const glow = std(0xfff1cf, { emissive: new THREE.Color(3.2, 2.2, 1.05), emissiveIntensity: 0 });
  const M = { iron: std(0x20262b, { roughness: 0.45, metalness: 0.7 }), pot: std(0xa9653f), bush: std(0x2f6b2c, { roughness: 0.9 }), flower: std(0xd6336c), pave: std(0xffffff, { vertexColors: true, roughness: 0.7, map: paveTex() }), wire: new THREE.LineBasicMaterial({ color: 0x23262b }) };
  const banners = new Map(), banner = (n) => { let m = banners.get(n); if (!m) banners.set(n, (m = std(0xffffff, { map: bannerTex(n), side: THREE.DoubleSide, roughness: 0.8 }))); return m; };
  const style = (e) => (e.tunnel || e.el ? undefined : STYLE.get(nameOf(e)));
  return {
    style, mats: [glow], shared: new Set(Object.values(G)), paveMat: M.pave, pave: PAVE,
    build(t, g, leaf, palm) {
      const edges = t.e;
      const L = { post: [], lantern: [], tall: [], arm: [], bulb: [], pot: [], flower: [] }, wires = [], lamps = [], signs = new Map(); let count = 0;
      const spot = (e, s, off) => { const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len, x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off; return [x, terrainH(x, z) + 0.2, z, dx, dz]; };
      const ok = (x, z, r) => roadDist(x, z) > 0.25 && free(x, z, r);
      for (const e of edges) {
        const k = style(e); if (!k) continue;
        const sw = e.c <= 3 ? 1.9 : 1.1, sides = [-1, 1], step = k === 'main' ? 22 : 15;
        for (let s = step - ((e.a.i * 5) % 7); s < e.len + step; s += step) {
          const at = Math.min(e.len - 1, Math.max(1, s - step / 2)); count++;
          for (const q of sides) {
            const [x, y, z, dx, dz] = spot(e, at, q * (halfW(e, at / e.len) + 0.55)); if (!ok(x, z, 0.3)) continue;
            const yaw = Math.atan2(q * dz, -q * dx);
            if (k === 'main') { L.tall.push([x, y, z, yaw, 1]); L.arm.push([x, y, z, yaw, 1]); lamps.push([x, y + 5.85, z, 1]); } else { L.post.push([x, y, z, yaw, 1]); L.lantern.push([x, y, z, yaw, 1]); lamps.push([x, y + 5.8, z, 1]); }
            addObst(t, { kind: 'pole', x, y, z, r: 0.12 });
            if (count % 3 === 1) { const n = nameOf(e); let a = signs.get(n); if (!a) signs.set(n, (a = [])); a.push([x - dz * q * 0.4, y + 2.95, z + dx * q * 0.4, Math.atan2(dx, dz), 1]); }
            const ta = Math.min(e.len - 1, at + step / 2), [tx, ty, tz] = spot(e, ta, q * (halfW(e, ta / e.len) + sw - 0.2));
            if (ok(tx, tz, 0.5)) {
              if (k === 'main') palm.push([tx, ty + 0.05, tz, count % 6, 0.6]);
              else if (count % 2) leaf.push([tx, ty + 1.5, tz, count % 6, 0.5]);
              else { L.pot.push([tx, ty, tz, 0, 1]); L.flower.push([tx, ty, tz, 0, 1]); addObst(t, { kind: 'pole', x: tx, y: ty, z: tz, r: 0.34 }); }
            }
          }
          /* حبل أضواء يقطع الشارع بارتخاء */
          if (k !== 'main' && e.w < 15) {
            const half = halfW(e, at / e.len) + 0.55, n = Math.max(6, Math.round(half * 2 / (low ? 1.5 : 0.85))); let prev;
            const [ax, ay, az] = spot(e, at, half), [bx, by, bz] = spot(e, at, -half);
            for (let i = 0; i <= n; i++) { const u = i / n, p = [ax + (bx - ax) * u, ay + (by - ay) * u + 4.95 - Math.sin(u * Math.PI) * 0.55, az + (bz - az) * u]; if (prev) wires.push(...prev, ...p); prev = p; if (i && i < n) L.bulb.push([p[0], p[1] - 0.09, p[2], 0, 1]); }
          }
        }
      }
      inst(g, G.post, M.iron, L.post); inst(g, G.lantern, glow, L.lantern); inst(g, G.cap, M.iron, L.lantern); inst(g, G.tall, M.iron, L.tall); inst(g, G.arm, M.iron, L.arm); inst(g, G.head, glow, L.arm);
      inst(g, G.bulb, glow, L.bulb); inst(g, G.pot, M.pot, L.pot); inst(g, G.bush, M.bush, L.pot); inst(g, G.flower, M.flower, L.flower);
      for (const [n, a] of signs) inst(g, G.banner, banner(n), a);
      if (wires.length) { const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)); g.add(new THREE.LineSegments(w, M.wire)); }
      return lamps;
    }
  };
}
