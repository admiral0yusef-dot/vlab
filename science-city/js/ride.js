/* الركوب الجماعي: عضو يقود والباقون ركاب معه (السيارة 4 مقاعد، الطيارة 9).
   لا يحتاج مضيفاً: ترتيب المقاعد حسب وقت الركوب، ومن لا يجد مقعداً ينزل. */
export const CAR_SEATS = 4, PLANE_SEATS = 9;

export function createRide(E) {
  const { NET, player, L, UI } = E;
  let cur = null; /* { id: السائق, t: وقت الركوب } */
  const driving = (p) => !!p && p.x !== undefined && (p.inCar || p.fly) && !p.r;
  const seats = (p) => (p && p.fly ? PLANE_SEATS : CAR_SEATS);
  const riders = (id) => Object.values(NET.peers).filter((p) => p.r === id);
  const free = (p) => seats(p) - 1 - riders(p.id).length;
  const nameOf = (p) => p.name || '…';

  function join(id) {
    const p = NET.peers[id];
    if (!driving(p)) return UI.toast(L('السائق لازم يكون بالسيارة أو الطيارة', 'The driver must be in a car or plane'));
    if (free(p) <= 0) return UI.toast(L('ما في مقعد فاضي', 'No free seat'));
    E.prepare(); cur = { id, t: Date.now() };
    player.inCar = false; player.speed = 0; player.vy = 0; player.model.visible = false;
    step(); E.look.yaw = p.h;
    UI.toast(L('🪑 ركبت مع ' + nameOf(p), '🪑 You are riding with ' + nameOf(p)));
  }
  /* نزول: على أقرب أرض بجانب المركبة، أو على أقرب شارع تحت الطيارة */
  function leave(why) {
    if (!cur) return;
    const p = NET.peers[cur.id]; cur = null;
    const px = p && p.x !== undefined ? p.x : player.pos.x, pz = p && p.x !== undefined ? p.z : player.pos.z, h = p ? p.h || 0 : 0;
    E.place(px - Math.cos(h) * 2.6, pz + Math.sin(h) * 2.6);
    player.model.visible = true;
    if (why) UI.toast(why);
  }
  /* بلا نزول: عند الانتقال الفوري أو دخول مختبر */
  function cancel() { if (cur) { cur = null; player.model.visible = true; } }
  function step() {
    const p = NET.peers[cur.id];
    if (!p) return leave(L('خرج السائق من الغرفة', 'The driver left the room'));
    if (!driving(p)) return leave(L('وصلنا، نزلت من المركبة', 'Arrived, you got out'));
    const mine = [cur.t, NET.me], before = riders(cur.id).filter((q) => q.rt < mine[0] || (q.rt === mine[0] && q.id < mine[1])).length;
    if (before >= seats(p) - 1) return leave(L('ما في مقعد فاضي', 'No free seat'));
    player.pos.set(p.x, p.y, p.z); player.h = p.h; player.speed = 0; player.vy = 0; player.model.visible = false;
  }
  /* زر التفاعل: انزل، أو اركب مع زميل سيارته قريبة */
  function prompt() {
    if (cur) return { label: L('انزل من المركبة', 'Get out'), ride: 'off' };
    if (player.inCar || !NET.room) return null;
    for (const p of Object.values(NET.peers)) if (driving(p) && !p.lab && free(p) > 0 && Math.hypot(player.pos.x - p.x, player.pos.z - p.z) < 7 && Math.abs(player.pos.y - p.y) < 6) return { label: L('اركب مع ', 'Ride with ') + nameOf(p), ride: p.id };
    return null;
  }
  return { join, leave, cancel, step, prompt, driving, free, riders, get on() { return !!cur; }, get driver() { return cur ? cur.id : ''; }, get since() { return cur ? cur.t : 0; } };
}
