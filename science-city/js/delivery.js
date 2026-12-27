/* توصيل طلبات: ثلاث محطات في أحياء عمّان، والأسهم تدلّك على الطريق، والأجرة عملات */
import { AREAS } from './data.js';
import { nearestRoad, sidewalk, roadDist, roundAt, collide } from './world.js';

/* موقف سليم: على شارع خارج الدوار، وجنبه رصيف فاضي يقف عليه الناس */
export function stopSpot(a) {
  for (const d of [0, 45, 75, 110]) for (let k = 0; k < (d ? 8 : 1); k++) {
    const x = a.x + Math.cos(k * 0.785) * d, z = a.z + Math.sin(k * 0.785) * d, r = nearestRoad(x, z), sw = sidewalk(x, z);
    if (!r || roundAt(r.x, r.z, 8) || roadDist(sw.x, sw.z) < 0.4 || collide({ x: sw.x, z: sw.z }, 0.5)) continue;
    return { x: r.x, z: r.z, wx: sw.x, wz: sw.z, h: r.h };
  }
  const r = nearestRoad(a.x, a.z), sw = sidewalk(a.x, a.z); return { x: r.x, z: r.z, wx: sw.x, wz: sw.z, h: r.h };
}

export function pickStops(from, count) {
  const out = [];
  for (let n = 0; n < count; n++) {
    const all = AREAS.filter((a) => !out.some((o) => o.id === a.id)).map((a) => ({ a, d: Math.hypot(a.x - from.x, a.z - from.z) }));
    let near = all.filter((o) => o.d > 200 && o.d < 900);
    if (!near.length) near = all.filter((o) => o.d > 200).sort((p, q) => p.d - q.d).slice(0, 4);
    const a = near[Math.random() * near.length | 0].a, p = stopSpot(a);
    out.push({ id: a.id, ar: a.ar, en: a.en, ...p }); from = out[n];
  }
  return out;
}

export function createDelivery({ S, save, L, UI, sfx, player, dest, flying, reroute }) {
  let job = null;
  const dist = (p) => Math.hypot(player.pos.x - p.x, player.pos.z - p.z);
  const aim = () => { const s = job.list[job.i]; job.d = { x: s.x, z: s.z, keep: true, name: L('توصيل ' + (job.i + 1) + ' من 3: ' + s.ar, 'Delivery ' + (job.i + 1) + ' of 3: ' + s.en) }; dest.set = job.d; reroute(); };
  const cancel = (quiet) => { if (!job) return; if (dest.set === job.d) dest.set = null; job = null; reroute(); if (!quiet) UI.toast(L('انلغى التوصيل', 'Delivery cancelled')); };
  return {
    get active() { return !!job; },
    cancel,
    start() {
      job = { list: pickStops(player.pos, 3), i: 0 }; aim(); UI.closeAll();
      UI.banner(L('توصيل طلبات', 'Delivery'), L('اركب سيارتك واتبع الأسهم', 'Get in your car and follow the arrows'));
    },
    update() {
      if (!job) return;
      const s = job.list[job.i];
      if (player.inCar && !flying() && dist(s) < 28) {
        const last = job.i === 2, pay = last ? 45 : 15;
        S.coins += pay; save(); sfx(last ? 'win' : 'coin');
        UI.toast(last ? L('خلصت التوصيل، أجرتك 45 عملة', 'All delivered: 45 coins') : L('وصل الطلب، 15 عملة', 'Delivered: 15 coins'), 3500);
        if (last) { if (dest.set === job.d) dest.set = null; job = null; reroute(); } else { job.i++; aim(); }
      } else if (dest.set !== job.d) {
        if (dest.set) cancel(); else { dest.set = job.d; reroute(); }
      }
    }
  };
}
