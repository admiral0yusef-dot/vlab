/* قانون السير: مخالفة قطع الإشارة، عدّاد المخالفات، مركز الأمن، والمستشفى بعد الحادث القوي.
   لا دم ولا إيذاء ظاهر: شاشة هادئة ثم متابعة اللعب. */
const STATION = { x: 174, z: 1751, ar: 'مركز أمن المهاجرين', en: 'Al Muhajreen police station' };
const LIMIT = 3, FINE = 10, BAIL = 30;

export function createLaw({ player, S, save, UI, L, W, POIS, signalGreen, gameT, goTo, repair, stop, sfx, busy }) {
  const seen = new Map(); let open = null, cool = 0, rest = 0;
  const css = document.createElement('style');
  css.textContent = '#law{position:fixed;inset:0;z-index:60;background:#040816f2;display:flex;align-items:center;justify-content:center;padding:18px;text-align:center;color:#fff}#law div{max-width:360px}#law h2{font-size:22px;margin:8px 0}#law p{font-size:15px;line-height:1.7;color:#cbd5e1}#law .ic{font-size:64px}#law button{margin:6px;padding:12px 20px;border-radius:30px;border:2px solid #facc15;background:#0b1530;color:#fff;font:800 15px inherit}#law button[disabled]{opacity:.45}#dmg{pointer-events:auto;cursor:pointer}';
  document.head.appendChild(css);
  const close = () => { if (open) { clearInterval(open.t); open.el.remove(); open = null; rest = 6; } };
  function card(icon, title, text, buttons) {
    close(); const el = document.createElement('div'); el.id = 'law';
    el.innerHTML = '<div><div class="ic">' + icon + '</div><h2>' + title + '</h2><p>' + text + '</p><p data-c></p>' + buttons.map((b, i) => '<button data-b="' + i + '">' + b[0] + '</button>').join('') + '</div>';
    document.body.appendChild(el); open = { el, t: 0 };
    el.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => buttons[+b.dataset.b][1]()));
    return el;
  }
  const pay = (n) => { S.coins = Math.max(0, S.coins - n); };

  function jail() {
    S.viol = 0; save(); stop(); goTo(STATION.x, STATION.z); sfx('bad');
    const out = () => { close(); goTo(STATION.x, STATION.z); UI.toast(L('🚗 طلعت من المركز. سوق على مهلك هالمرة 🙂', '🚗 You are out. Drive carefully this time'), 4000); };
    let left = 20;
    const el = card('👮', L('أنت في ' + STATION.ar, 'You are at the ' + STATION.en), L('كثرت مخالفاتك. استنى شوي، أو ادفع الغرامة واطلع.', 'Too many violations. Wait a moment, or pay the fine and leave.'),
      [[L('ادفع ' + BAIL + ' 🪙 واطلع', 'Pay ' + BAIL + ' 🪙'), () => { if (S.coins < BAIL) return UI.toast(L('نقودك ما بتكفي، استنى شوي', 'Not enough coins, please wait')); pay(BAIL); save(); out(); }], [L('خلص المدة، اطلع', 'Time served, leave'), () => { if (left <= 0) out(); }]]);
    const c = el.querySelector('[data-c]'), free = el.querySelectorAll('button')[1];
    const tick = () => { c.textContent = left > 0 ? L('باقي ', 'Time left ') + left + ' s' : L('خلصت المدة ✅', 'Done ✅'); free.disabled = left > 0; if (left > 0) left--; };
    tick(); open.t = setInterval(tick, 1000);
  }

  function violation(why) {
    S.viol = (S.viol || 0) + 1; pay(FINE); save(); sfx('bad');
    if (S.viol >= LIMIT) return jail();
    UI.toast(why + ' ‎−' + FINE + ' 🪙 (' + S.viol + '/' + LIMIT + ')', 4200);
  }

  function hurt() {
    if (open || rest > 0) return;
    stop();
    const hosp = POIS.filter((p) => p.k === 'hosp').sort((a, b) => Math.hypot(a.x - player.pos.x, a.z - player.pos.z) - Math.hypot(b.x - player.pos.x, b.z - player.pos.z))[0];
    const name = L(hosp.ar, hosp.en || hosp.ar);
    card('🚑', L('حادث قوي!', 'Hard crash!'), L('الحمد لله على السلامة. تحب ناخدك على أقرب مستشفى؟', 'Glad you are safe. Go to the nearest hospital?'),
      [[L('🏥 على المستشفى (‎−10 🪙)', '🏥 To hospital (−10 🪙)'), () => { close(); pay(10); repair(); save(); goTo(hosp.x, hosp.z); UI.toast(L('وصلت ' + name + '. سلامتك! وسيارتك تصلّحت', 'At ' + name + '. Get well! Your car is repaired'), 4500); }], [L('أنا منيح، كمّل', 'I am fine'), close]]);
  }

  /* قطع الإشارة: السيارة تعبر خط الوقوف (8 م قبل العقدة) والضوء أحمر */
  function update(dt, auto) {
    cool -= dt; rest -= dt;
    const v = player.inCar ? player.veh : null;
    if (!v || auto || open || busy() || Math.abs(player.carV) < 4 || v.secret || v.type === 'ambulance' || v.type === 'police') { seen.clear(); return; }
    const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw);
    for (const g of W.signals) {
      const dx = g.n.x - v.x, dz = g.n.z - v.z; if (Math.abs(dx) > 30 || Math.abs(dz) > 30) continue;
      const f = dx * hx + dz * hz, side = Math.abs(dx * hz - dz * hx), was = seen.get(g); seen.set(g, f);
      if (was !== undefined && was > 8.5 && f <= 8.5 && side < 6 && player.carV > 0 && cool <= 0 && !signalGreen(g, Math.abs(hx) > 0.7 ? 0 : 1, gameT())) { cool = 6; violation(L('📸 قطعت الإشارة الحمراء', '📸 You ran a red light')); }
    }
  }
  return { update, violation, hurt, jail };
}
