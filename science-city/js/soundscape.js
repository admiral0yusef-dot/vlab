/* كل صوت في مكانه: الناس عند الأسواق والمحلات والتجمعات، الباص عند الباص، التكسي عند التكسي،
   الجرس عند الكنيسة والأذان عند المسجد. وفي الطيارة أو على ارتفاع لا تُسمع أصوات الشارع. */
import { clamp } from './core.js';
import { voice, crowd, farHorn, bird, cricket, bell, busIdle, taxiBeep, adhan } from './audio.js';
import { CHURCHES, MOSQUES } from './worship.js';
import { MALLS } from './mallshapes.js';
import { area } from './data.js';

/* تسجيلات الأستاذ يوسف: البياعين v، الناس p، مناداة الباص n، التكسي k، الأذان adhan */
const HAS_ADHAN = true;
const MARKET = ['balad', 'theatre', 'sweifieh', 'boulevard', 'jabal', 'gardens'];
const mallAt = Object.values(MALLS).map((m) => [m.p.reduce((s, q) => s + q[0], 0) / m.p.length, m.p.reduce((s, q) => s + q[1], 0) / m.p.length]);
const near = (list, p) => { let best = 1e9, at = null; for (const q of list) { const d = Math.hypot(q[0] - p.x, q[1] - p.z); if (d < best) { best = d; at = q; } } return [best, at]; };
/* العبارة لا تتكرر قبل 4 دقائق، وبين العبارة والتي بعدها فترة هدوء */
const heard = {};
let hornT = 40, birdT = 8, lifeT = 20, bellT = 1, adhanT = 2, busT = 1, taxiT = 15;

export function soundscape(dt, o) {
  const { player, night, peds, loiterers, vehicles, yaw, talk } = o, p = player.pos;
  if (o.inside || o.airborne) { crowd(0); busIdle(0, 0); return; }
  const ears = (x, z) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1; return [clamp(1.1 - d / 34, 0.12, 0.9), (dx * -Math.cos(yaw) + dz * Math.sin(yaw)) / d * 0.8]; };
  const vol = (d, r) => clamp(1 - d / r, 0, 1), muffle = player.inCar ? 0.5 : 1;

  /* تجمّعات الناس: سوق أو مول قريب، أو عدة أشخاص واقفين حولك */
  let market = 0; for (const id of MARKET) { const a = area(id); market = Math.max(market, vol(Math.hypot(a.x - p.x, a.z - p.z), 230)); }
  const mall = vol(near(mallAt, p)[0], 90);
  let folk = 0; for (const l of loiterers) if (Math.hypot(l.spot.x - p.x, l.spot.z - p.z) < 20) folk++;
  const busy = clamp(Math.max(market, mall, (folk - 2) / 8), 0, 1);
  crowd(busy * (0.35 + (1 - night) * 0.65) * muffle * 0.45);

  /* الباص والتكسي: صوتهما من المركبة نفسها */
  let bus = null, taxi = null, car = null, bd = 30, td = 24, cd = 18;
  for (const v of vehicles) { if (v.state !== 'ai') continue; const d = Math.hypot(v.x - p.x, v.z - p.z); if (v.type === 'coaster') { if (d < bd) { bd = d; bus = v; } } else if (v.type === 'taxi') { if (d < td) { td = d; taxi = v; } } else if (d < cd) { cd = d; car = v; } }
  busT -= dt; if (busT < 0) { busT = 0.25; busIdle(bus ? vol(bd, 30) * muffle : 0, bus ? ears(bus.x, bus.z)[1] : 0); }
  taxiT -= dt; if (taxiT < 0) { taxiT = 45 + Math.random() * 45; if (taxi) taxiBeep(vol(td, 24) * muffle); }

  /* الكنيسة والمسجد */
  bellT -= dt; if (bellT < 0) { const [d] = near(CHURCHES, p); bellT = d < 90 ? 35 : 2; if (d < 90) bell(0.3 + vol(d, 90) * 0.7); }
  adhanT -= dt; if (adhanT < 0) { const [d] = near(MOSQUES, p); adhanT = 3; if (HAS_ADHAN && d < 80) { adhanT = 240; adhan(0.3 + vol(d, 80) * 0.7); } }

  hornT -= dt; if (hornT < 0) { hornT = 50 + Math.random() * 60; if (car) farHorn(0.3 + Math.random() * 0.4); }
  birdT -= dt; if (birdT < 0) { birdT = night > 0.6 ? 6 + Math.random() * 8 : 20 + Math.random() * 25; if (night > 0.6) cricket(); else if (!player.inCar) bird(0.5 + Math.random() * 0.7); }

  lifeT -= dt; if (lifeT > 0 || !talk) return;
  const now = performance.now() / 1000;
  const say = (ids, vol, pan) => { const free = ids.filter((id) => !heard[id] || now - heard[id] > 240); if (!free.length) return false; const id = free[Math.random() * free.length | 0]; heard[id] = now; voice(id, vol * 0.8, pan); return true; };
  const set = (k, n) => Array.from({ length: n }, (_, i) => k + '-' + (i + 1));
  let who = null, wd = 14; for (const q of peds) { if (!q.g.visible) continue; const g = q.g.position, d = Math.hypot(g.x - p.x, g.z - p.z); if (d < wd) { wd = d; who = g; } }
  let said = false;
  if (bus && bd < 20) said = say(set('n', 2), ...ears(bus.x, bus.z));
  else if (taxi && td < 14) said = say(['k-1'], ...ears(taxi.x, taxi.z));
  else if (market > 0.35 && night < 0.6) said = say(set('v', 6), 0.35 + market * 0.45, Math.random() * 1.4 - 0.7);
  else if (who && !player.inCar) said = say(set('p', 8), ...ears(who.x, who.z));
  else if (car && player.inCar && cd < 10) said = say([Math.abs(player.carV) < 2 ? 'd-4' : Math.abs(player.carV) > 20 ? 'd-5' : 'd-6'], ...ears(car.x, car.z));
  lifeT = said ? 30 + Math.random() * 30 : 5;
}
