/* كل صوت في مكانه: الناس عند الأسواق والمحلات والتجمعات، الباص عند الباص، التكسي عند التكسي،
   الجرس عند الكنيسة والأذان عند المسجد. وفي الطيارة أو على ارتفاع لا تُسمع أصوات الشارع. */
import { clamp } from './core.js';
import { NPC_VOICE, npcListen, npcStop, npcBusy, npcCooldown, voice, line, crowd, farHorn, bird, cricket, bell, busIdle, taxiBeep, adhan } from './audio.js';
import { CHURCHES, MOSQUES } from './worship.js';
import { area } from './data.js';

/* تسجيلات الأستاذ يوسف: البياعين v، الناس p، مناداة الباص n، التكسي k، الأذان adhan */
const HAS_ADHAN = true;
const MARKET = ['balad', 'theatre', 'sweifieh', 'boulevard', 'jabal', 'gardens'];
const near = (list, p) => { let best = 1e9, at = null; for (const q of list) { const d = Math.hypot(q[0] - p.x, q[1] - p.z); if (d < best) { best = d; at = q; } } return [best, at]; };
/* العبارة لا تتكرر قبل 4 دقائق، وبين العبارة والتي بعدها فترة هدوء */
const heard = {};
const met = new Map();
const talker = new Map(); /* بعض الناس ساكتون دائماً */
const speaks = (k) => { if (!talker.has(k)) talker.set(k, Math.random() < 0.45); return talker.get(k); };
const HELLO = ['g-1', 'g-2', 'g-3', 'g-4', 'g-6', 's-3', 's-4', 's-5', 'b-5'];
const SHOP = ['g-4', 'g-6', 'g-7', 's-5', 'b-5', 'v-2', 'v-4'];
const STALL = ['v-1', 'v-2', 'v-3', 'v-4', 'v-5', 'v-6', 'b-1', 'b-2'];
let greetT = 4, pushT = 0, blockT = 0, last = null;
  let kidT = 12;
let prevYaw = null, turn = 0, blinkT = 0, beamT = 0;
let murmurT = -30, hornT = 40, birdT = 8, lifeT = 20, bellT = 1, adhanT = 2, busT = 1, taxiT = 15;

export function soundscape(dt, o) {
  const { player, night, peds, loiterers, vehicles, yaw, talk } = o, p = player.pos;
  if (o.inside || o.airborne) { npcStop(); crowd(0); busIdle(0, 0); return; }
  /* محرك السيارة أولاً: داخلها صوت الناس أخف، ومع السرعة أخف */
  npcListen(p.x, p.z, player.inCar ? 0.65 * (1 - 0.6 * clamp(Math.abs(player.carV || 0) / 16, 0, 1)) : 1);
  const ears = (x, z) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1; return [clamp(1.1 - d / 34, 0.12, 0.9), (dx * -Math.cos(yaw) + dz * Math.sin(yaw)) / d * 0.8]; };
  const vol = (d, r) => clamp(1 - d / r, 0, 1), muffle = player.inCar ? 0.5 : 1;

  /* مواقف بينك وبين الناس: ترحيب، دفشة، وتسكير الشارع */
  if (talk) {
    const moved = last ? Math.hypot(p.x - last.x, p.z - last.z) / Math.max(dt, 0.001) : 0; last = { x: p.x, z: p.z };
    greetT -= dt; pushT -= dt;
    if (!player.inCar) { /* دفشة */
      let who = null, ped = null, wd = 0.9;
      for (const q of peds) { if (!q.g.visible) continue; const d = Math.hypot(q.g.position.x - p.x, q.g.position.z - p.z); if (d < wd) { wd = d; who = q.g.position; ped = q; } }
      for (const l of loiterers) { const d = Math.hypot(l.spot.x - p.x, l.spot.z - p.z); if (d < wd) { wd = d; who = l.spot; ped = null; } }
      if (who && moved > 0.8 && moved < 30 && pushT < 0) {
        pushT = 5; if (ped) ped.dodge = 0.7; /* ينزاح جانباً */
        if (line(['u-1', 'u-2', 'u-3', 'u-5'], ...ears(who.x, who.z), 0, who) && Math.random() < 0.4) setTimeout(() => line(['u-4'], ...ears(who.x, who.z), 0, who), 3200);
      }
    }
    /* أصوات أطفال الحارة (يمان ورياض): من بعيد على الرصيف، كل نصف دقيقة تقريباً */
    kidT -= dt;
    if (kidT < 0 && greetT < 0 && murmurT <= 0) {
      kidT = 5; let kid = null; for (const q of peds) if (q.g.visible && Math.hypot(q.g.position.x - p.x, q.g.position.z - p.z) < NPC_VOICE.RADIUS) { kid = q.g.position; break; } /* لا صوت من الفراغ */
      if (kid && line(player.inCar ? ['kid-1', 'kid-2', 'kid-3', 'kid-4'] : ['kid-4', 'kid-5', 'kid-6', 'kid-7', 'kid-8', 'kid-10', 'kid-11', 'kid-12', 'kid-13', 'kid-14'], 1, ears(kid.x, kid.z)[1], 0, kid)) { kidT = 60 + Math.random() * 60; greetT = npcCooldown(); }
    }
    /* كل من تمر بجانبه يسلّم عليك، والبياعون وأصحاب المحلات ينادون «تفضل» */
    if (greetT < 0 && murmurT <= 0 && !npcBusy() && (!player.inCar || moved < 11)) {
      const R = player.inCar ? NPC_VOICE.RADIUS : 6, now = performance.now() / 1000, free = (k) => speaks(k) && !(met.get(k) > now - NPC_VOICE.SPEAKER_COOLDOWN);
      let who = null, key = null, ids = null, wd = R;
      for (const s of o.spots || []) { const d = Math.hypot(s.x - p.x, s.z - p.z); if (d < wd && free(s.key)) { wd = d; who = s; key = s.key; ids = s.stall ? STALL : SHOP; } }
      for (const q of peds) { if (!q.g.visible) continue; const g = q.g.position, d = Math.hypot(g.x - p.x, g.z - p.z); if (d < wd && d > 0.9 && free(q)) { wd = d; who = g; key = q; ids = HELLO; } }
      for (const l of loiterers) { const d = Math.hypot(l.spot.x - p.x, l.spot.z - p.z); if (d < wd && d > 0.9 && free(l.spot)) { wd = d; who = l.spot; key = l.spot; ids = HELLO; } }
      if (who) { const [v, pan] = ears(who.x, who.z); if (line(ids, v, pan, 0, who)) { met.set(key, now); greetT = npcCooldown(); } else greetT = 1; }
      else greetT = 0.4;
    }
    let stuck = null;
    if (moved < 1) for (const v of vehicles) {
      if (v.state !== 'ai' || Math.hypot(v.vx, v.vz) > 0.6) continue;
      const dx = p.x - v.x, dz = p.z - v.z, d = Math.hypot(dx, dz);
      if (d > 1.5 && d < 11 && (dx * Math.sin(v.yaw) + dz * Math.cos(v.yaw)) / d > 0.8) { stuck = v; break; }
    }
    blockT = stuck ? blockT + dt : Math.min(0, blockT + dt);
    if (blockT > 2.5 && line(player.inCar ? ['x-1', 'x-2', 'x-3', 'x-4', 'x-5', 'x-6'] : ['x-1', 'x-3', 'x-4', 'x-7'], ...ears(stuck.x, stuck.z), 0, stuck)) { blockT = -18; farHorn(0.8); }
  }

  /* من سيارة لسيارة: لفّة حادّة جنب سيارة (الغمّاز)، وبالليل وأنت مسرع قبال سيارة جاي (الضو العالي) */
  if (talk && player.inCar && player.veh) {
    const me = player.veh, hx = Math.sin(me.yaw), hz = Math.cos(me.yaw), kmh = Math.abs(player.carV) * 3.6;
    const dy = prevYaw === null ? 0 : Math.atan2(Math.sin(me.yaw - prevYaw), Math.cos(me.yaw - prevYaw)); prevYaw = me.yaw;
    turn = kmh > 18 ? turn * Math.max(0, 1 - dt * 1.2) + dy : 0; blinkT -= dt; beamT -= dt;
    for (const v of vehicles) {
      if (v === me || v.state !== 'ai') continue;
      const dx = v.x - p.x, dz = v.z - p.z, d = Math.hypot(dx, dz); if (d > 35 || d < 2) continue;
      if (blinkT <= 0 && Math.abs(turn) > 0.55 && d < 16 && line(['c-7'], ...ears(v.x, v.z), 0, v)) { blinkT = 70; turn = 0; }
      else if (beamT <= 0 && night > 0.6 && kmh > 45 && d > 8 && (dx * hx + dz * hz) / d > 0.9 && Math.sin(v.yaw) * hx + Math.cos(v.yaw) * hz < -0.8 && line(['c-8'], ...ears(v.x, v.z), 0, v)) beamT = 120;
    }
  } else { prevYaw = null; turn = 0; }

  /* همهمة الناس: فقط وأنت قريب من تجمّع، دقّة قصيرة (7 ثوانٍ) ثم هدوء طويل، ولا تركب فوق كلام */
  let folk = 0, close = 1e9; const count = (x, z) => { const d = Math.hypot(x - p.x, z - p.z); if (d < NPC_VOICE.MAX_DISTANCE) { close = Math.min(close, d); if (d < NPC_VOICE.RADIUS + 2) folk++; } };
  for (const l of loiterers) count(l.spot.x, l.spot.z);
  for (const q of peds) if (q.g.visible) count(q.g.position.x, q.g.position.z);
  murmurT -= dt;
  if (murmurT < -50 && folk >= 3 && !npcBusy()) murmurT = 7;
  crowd(murmurT > 0 && folk >= 2 ? clamp(folk / 8, 0.3, 1) * (0.4 + (1 - night) * 0.6) * 0.2 * muffle * clamp((NPC_VOICE.MAX_DISTANCE - close) / 12, 0, 1) : 0);

  /* الباص والتكسي: صوتهما من المركبة نفسها */
  let bus = null, taxi = null, car = null, bd = 30, td = 24, cd = 18;
  for (const v of vehicles) { if (v.state !== 'ai') continue; const d = Math.hypot(v.x - p.x, v.z - p.z); if (v.type === 'coaster') { if (d < bd) { bd = d; bus = v; } } else if (v.type === 'taxi') { if (d < td) { td = d; taxi = v; } } else if (d < cd) { cd = d; car = v; } }
  busT -= dt; if (busT < 0) { busT = 0.25; busIdle(bus ? vol(bd, 30) * muffle : 0, bus ? ears(bus.x, bus.z)[1] : 0); }
  taxiT -= dt; if (taxiT < 0) { taxiT = 90 + Math.random() * 60; if (taxi) taxiBeep(vol(td, 24) * muffle); }

  /* الكنيسة والمسجد */
  bellT -= dt; if (bellT < 0) { const [d] = near(CHURCHES, p); bellT = d < 90 ? 35 : 2; if (d < 90) bell(0.3 + vol(d, 90) * 0.7); }
  adhanT -= dt; if (adhanT < 0) { const [d] = near(MOSQUES, p); adhanT = 3; if (HAS_ADHAN && d < 80) { adhanT = 240; adhan(0.3 + vol(d, 80) * 0.7); } }

  hornT -= dt; if (hornT < 0) { hornT = 90 + Math.random() * 90; if (car) farHorn(0.3 + Math.random() * 0.4); }
  birdT -= dt; if (birdT < 0) { birdT = night > 0.6 ? 6 + Math.random() * 8 : 20 + Math.random() * 25; if (night > 0.6) cricket(); else if (!player.inCar) bird(0.5 + Math.random() * 0.7); }

  lifeT -= dt; if (lifeT > 0 || !talk || greetT > 0 || murmurT > 0 || npcBusy()) return;
  const now = performance.now() / 1000;
  const say = (at, ids, vol, pan) => { const free = ids.filter((id) => !heard[id] || now - heard[id] > 600); if (!free.length) return false; const id = free[Math.random() * free.length | 0]; heard[id] = now; voice(id, vol, pan, false, at); greetT = npcCooldown(); return true; };
  const set = (k, n) => Array.from({ length: n }, (_, i) => k + '-' + (i + 1));
  /* لا كلام إلا من شخص قريب منك فعلاً */
  let who = null, wd = NPC_VOICE.RADIUS; for (const q of peds) { if (!q.g.visible) continue; const g = q.g.position, d = Math.hypot(g.x - p.x, g.z - p.z); if (d < wd) { wd = d; who = g; } }
  for (const l of loiterers) { const d = Math.hypot(l.spot.x - p.x, l.spot.z - p.z); if (d < wd) { wd = d; who = l.spot; } }
  let said = false;
  if (bus && bd < NPC_VOICE.RADIUS) said = say(bus, set('n', 2), ...ears(bus.x, bus.z));
  else if (taxi && td < 8) said = say(taxi, ['k-1'], ...ears(taxi.x, taxi.z));
  else if (who && wd > 4.5 && !player.inCar) { const vendor = MARKET.some((id) => { const a = area(id); return Math.hypot(a.x - p.x, a.z - p.z) < 120; }) && night < 0.6 && Math.random() < 0.4; said = say(who, vendor ? set('v', 6) : set('p', 8), ...ears(who.x, who.z)); }
  else if (car && player.inCar && o.green && cd < 7 && Math.abs(player.carV) < 2) said = say(car, ['d-4'], ...ears(car.x, car.z));
  lifeT = said ? 70 + Math.random() * 60 : 4;
}
