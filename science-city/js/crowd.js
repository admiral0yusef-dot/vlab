/* الواقفون في الشارع: ناس تحكي مع بعض، واحد على تلفونه، وبيّاع ورا كل بسطة.
   أماكنهم ثابتة (محسوبة من الشارع نفسه)، ويُعاد استخدام نفس النماذج حول اللاعب. */
import { edgesNear, groundY, collide, roadDist } from './world.js';
import { makePerson, drive, preload } from './people.js';
import { area } from './data.js';
import { stepAside, propList } from './vehicles.js';

const LOOKS = ['thobe', 'm1', 'm2', 'f1', 'hj', 'abu'];
const BUSY = ['balad', 'theatre', 'jabal', 'sweifieh', 'boulevard', 'gardens', 'dakhliya', 'weibdeh', 'jara', 'uj', 'sports', 'abdoun'];
const h01 = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const code = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h >>> 0; };

let E = null, max = 0, vis = 90, planT = 0, first = true, tick = 0, lastX = 0, lastZ = 0;
export const loiterers = []; // {k, spot, g, key, clock}
const pool = {};

export function initCrowd(env, count, visible) { E = env; max = count; vis = visible; preload(LOOKS); }

function wanted() {
  const p = E.player.pos, out = new Map(), night = E.night > 0.6;
  const add = (k, x, z, yaw, anim, extra) => { const d = Math.hypot(x - p.x, z - p.z); if (d < vis + 5) out.set(k, Object.assign({ x, z, yaw, anim, d }, extra)); };
  /* بيّاع ورا كل بسطة (من جهة الحائط، ووجهه للشارع) */
  for (const q of propList()) if (q.type === 'stall') { const a = q.mesh.rotation.y; add('v:' + q.key, q.x + Math.sin(a) * 0.9, q.z + Math.cos(a) * 0.9, a + Math.PI, q.flying ? 'wave' : 'idle', { stall: true }); }
  for (const e of edgesNear(p.x, p.z, vis)) {
    if (e.el || e.tunnel || e.c === 4 || e.c === 0 || e.len < 3) continue;
    const mx = (e.a.x + e.b.x) / 2, mz = (e.a.z + e.b.z) / 2, busy = BUSY.some((id) => { const a = area(id); return Math.hypot(a.x - mx, a.z - mz) < 260; });
    const dx = (e.b.x - e.a.x) / e.len, dz = (e.b.z - e.a.z) / e.len;
    /* مكان محتمل كل 8 أمتار تقريباً، حتى في قطع الشوارع القصيرة (وسط البلد متعرّج) */
    const cnt = Math.floor(e.len / 8) + (h01(e.a.i, e.b.i, 31) < (e.len % 8) / 8 ? 1 : 0);
    for (let n = 0; n < cnt; n++) {
      const s = (n + 0.5) * e.len / cnt;
      for (const side of [-1, 1]) {
        const m = n * 2 + (side > 0 ? 1 : 0);
        if (h01(e.a.i, e.b.i, m + 977) > (busy ? 0.36 : 0.16) * (night ? 0.4 : 1)) continue;
        const off = side * (e.w / 2 + 1.25), x = e.a.x + dx * s - dz * off, z = e.a.z + dz * s + dx * off, k = e.a.i + ':' + e.b.i + ':' + m;
        if (h01(m, e.b.i, e.a.i) < 0.65) { add(k + 'a', x - dx * 0.55, z - dz * 0.55, Math.atan2(dx, dz), 'talk'); add(k + 'b', x + dx * 0.55, z + dz * 0.55, Math.atan2(-dx, -dz), 'idle'); }
        else add(k + 'p', x, z, Math.atan2(dz * side, -dx * side), 'phone');
      }
    }
  }
  return out;
}

function release(i) { const o = loiterers[i]; E.scene.remove(o.g); (pool[o.key] || (pool[o.key] = [])).push(o.g); loiterers.splice(i, 1); }
function add(k, spot) {
  const key = LOOKS[code(k) % LOOKS.length], g = (pool[key] && pool[key].pop()) || makePerson(key);
  g.position.set(spot.x, groundY(spot.x, spot.z) + 0.22, spot.z); g.rotation.y = spot.yaw; E.scene.add(g);
  loiterers.push({ k, spot, g, key, clock: 0, fresh: true });
}

function plan() {
  const p = E.player.pos; if (Math.hypot(p.x - lastX, p.z - lastZ) > 60) first = true; lastX = p.x; lastZ = p.z;
  const want = wanted(), fx = Math.sin(E.camYaw), fz = Math.cos(E.camYaw);
  const behind = (w) => (w.x - p.x) * fx + (w.z - p.z) * fz < -3;
  /* الأقرب أولاً (والبيّاعين قبلهم)، مع استبعاد الأماكن داخل الحيطان أو على الشارع */
  const list = [...want].filter(([, w]) => w.stall || (roadDist(w.x, w.z) >= 0.4 && !collide({ x: w.x, z: w.z }, 0.3))).sort((a, b) => (b[1].stall ? 1 : 0) - (a[1].stall ? 1 : 0) || a[1].d - b[1].d);
  const best = new Set(list.slice(0, max).map(([k]) => k)), have = new Set();
  for (let i = loiterers.length - 1; i >= 0; i--) {
    const o = loiterers[i], w = want.get(o.k);
    /* من ابتعد أو صار خلف الكاميرا يترك مكانه لمن هو أقرب */
    if (!w || (!best.has(o.k) && (w.d > 70 || (w.d > 25 && behind(w))))) { release(i); continue; }
    if (w.stall) o.spot.anim = w.anim; else o.spot = w; have.add(o.k);
  }
  for (const [k, w] of list) {
    if (loiterers.length >= max) break;
    if (have.has(k) || (!first && !w.stall && w.d < 18 && !behind(w))) continue; // لا يظهرون فجأة أمام اللاعب
    add(k, w);
  }
  first = false;
}

export function updateCrowd(dt) {
  planT -= dt; if (planT <= 0) { planT = 0.7; plan(); }
  const p = E.player.pos; tick++;
  for (let i = 0; i < loiterers.length; i++) {
    const o = loiterers[i], s = o.spot, g = o.g, d = Math.hypot(s.x - p.x, s.z - p.z);
    g.visible = d < vis && !E.cur; if (!g.visible) continue;
    const at = d < 130 ? stepAside(s.x, s.z) : s;
    g.position.x = at.x; g.position.z = at.z;
    g.rotation.y = at.threat ? Math.atan2(at.threat.x - at.x, at.threat.z - at.z) : s.yaw;
    o.clock += dt;
    if (d < 30 || (i + tick) % 3 === 0) {
      drive(g, at.threat ? 'wave' : s.anim, o.clock, 0); o.clock = 0;
      if (o.fresh && g.userData.rig) { g.userData.time = Math.random() * 6; o.fresh = false; } // حتى لا يتحركوا معاً
    }
  }
}
