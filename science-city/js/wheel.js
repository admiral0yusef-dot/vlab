/* مقود باللمس بدل سهمي اليمين واليسار، وشفافية أزرار القيادة. الاختيار من الإعدادات */
import { S } from './core.js';
const FULL = 110, STOP = 125; /* درجات: لفّة كاملة للتوجيه، وأقصى دوران للمقود */
export const wheel = { x: 0, id: null };
let el = null;
const CSS = '#wheel{display:none;width:160px;height:160px;touch-action:none;pointer-events:auto;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}'
  + '#wheel svg{width:100%;height:100%;display:block;pointer-events:none;transition:transform .15s;filter:drop-shadow(0 1px 3px #000c)}#wheel.hold svg{transition:none}'
  + 'body.wheelsteer #wheel{display:block}body.wheelsteer #steer>.rb{display:none}'
  + '@media (max-width:440px){#wheel{width:150px;height:150px}}@media (max-height:520px){#wheel{width:142px;height:142px}}'
  /* سهمان كبيران: 90px، وأصغر قليلاً على الشاشات الضيقة */
  + 'html body.playing.driving #steer>.rb.cb{width:92px;height:92px}html body.playing.driving #steer>.rb svg{width:46px;height:46px}@media (max-width:440px){html body.playing.driving #steer>.rb.cb{width:88px;height:88px}}@media (max-width:359px){html body.playing.driving #steer>.rb.cb{width:74px;height:74px}}'
  + 'html body.playing.driving.driving #steer>.rb.on{opacity:1!important;background:rgba(250,204,21,.5)!important;transform:scale(.96)}'
  /* بالهاتف العمودي العداد فوق على اليسار: بعيد عن المقود والأسهم وعن السيارة */
  + '@media (max-width:600px) and (min-height:521px){html body.playing.driving:not(.cab) #speed{top:calc(128px + env(safe-area-inset-top));bottom:auto;left:6px;transform:none;flex-direction:row!important;gap:4px}}'
  /* أزرار شفافة وقت القيادة: خلفية خفيفة جداً، والرسمة تبقى مقروءة بظل */
  + ['#acts .rb', '#steer .rb', '#side .rb', '#mzoom .rb'].map((s) => 'html body.playing.driving.clear ' + s).join(',') + '{background:rgba(9,18,38,.18)!important;opacity:var(--bop)!important;backdrop-filter:none!important;box-shadow:none!important;text-shadow:0 0 3px #000}'
  + 'html body.playing.driving.clear .rb svg{filter:drop-shadow(0 0 2px #000)}html body.playing.driving.clear #wheel{opacity:var(--bop)}';
const SVG = '<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke-linecap="round">'
  + '<defs><linearGradient id="whm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fb"/><stop offset="1" stop-color="#8b98ad"/></linearGradient></defs>'
  /* إطار جلدي بخياطة وقبضتين للإبهامين */
  + '<circle cx="50" cy="50" r="42" stroke="#101624" stroke-width="13"/><circle cx="50" cy="50" r="48.5" stroke="#cbd5e1" stroke-width="1.4"/><circle cx="50" cy="50" r="35.8" stroke="#cbd5e1" stroke-width="1"/>'
  + '<circle cx="50" cy="50" r="42" stroke="#64748b" stroke-width=".9" stroke-dasharray="2 3.2"/>'
  + '<path d="M14.6 27.4A42 42 0 0 0 9.2 40M85.4 27.4A42 42 0 0 1 90.8 40" stroke="#334155" stroke-width="13"/>'
  + '<path d="M13 48Q30 43 40 46M87 48Q70 43 60 46M50 62V88" stroke="url(#whm)" stroke-width="8"/>'
  + '<circle cx="50" cy="51" r="14" fill="#182235" stroke="url(#whm)" stroke-width="2.6"/><circle cx="50" cy="51" r="4" fill="#facc15"/>'
  + '<path d="M50 2.5V13.5" stroke="#facc15" stroke-width="6"/></svg>';
/* الأسهم: إصبع واحد ينزلق بين اليسار واليمين بدون ما يرفعه */
function setupArrows(keys) {
  const box = document.querySelector('#steer'), l = document.querySelector('#bL'), r = document.querySelector('#bR'); let id = null;
  const press = (side) => { keys.TouchLeft = side < 0; keys.TouchRight = side > 0; l.classList.toggle('on', side < 0); r.classList.toggle('on', side > 0); };
  const pick = (e) => { const a = l.getBoundingClientRect(), b = r.getBoundingClientRect(); press(e.clientX < (a.right + b.left) / 2 ? -1 : 1); };
  const end = (e) => { if (e && e.pointerId !== undefined && e.pointerId !== id) return; id = null; press(0); };
  box.addEventListener('pointerdown', (e) => { if (id !== null || !(l.contains(e.target) || r.contains(e.target))) return; e.preventDefault(); id = e.pointerId; try { box.setPointerCapture(id); } catch (x) {} press(l.contains(e.target) ? -1 : 1); });
  box.addEventListener('pointermove', (e) => { if (e.pointerId === id) pick(e); });
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end); box.addEventListener('lostpointercapture', (e) => { if (e.target === box) end(e); });
  l.addEventListener('pointerup', end); r.addEventListener('pointerup', end);
  addEventListener('blur', () => end());
}
export function applyControls() {
  const b = document.body, op = { solid: 1, clear: 0.6, more: 0.38 }[S.bop || 'clear'];
  b.classList.toggle('wheelsteer', S.steer !== 'keys'); b.classList.toggle('clear', op < 1); b.style.setProperty('--bop', op);
}
export function setupWheel(keys) {
  setupArrows(keys);
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  el = document.createElement('div'); el.id = 'wheel'; el.setAttribute('role', 'slider'); el.setAttribute('aria-label', 'المقود'); el.innerHTML = SVG;
  document.querySelector('#steer').prepend(el);
  const svg = el.firstChild; let ang = 0, last = 0, lastX = 0;
  const at = (e) => { const r = el.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; return { a: Math.atan2(dx, -dy) * 180 / Math.PI, d: Math.hypot(dx, dy), x: dx, high: dy < r.height * 0.15 }; };
  const turn = (a) => { ang = Math.max(-STOP, Math.min(STOP, a)); wheel.x = Math.abs(ang) < 4 ? 0 : Math.max(-1, Math.min(1, ang / FULL)); svg.style.transform = 'rotate(' + ang + 'deg)'; };
  const end = (e) => { if (e && e.pointerId !== undefined && e.pointerId !== wheel.id) return; wheel.id = null; el.classList.remove('hold'); turn(0); };
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); if (wheel.id !== null) return; wheel.id = e.pointerId; el.setPointerCapture(e.pointerId); el.classList.add('hold'); const p = at(e); last = p.a; lastX = p.x; });
  el.addEventListener('pointermove', (e) => { if (e.pointerId !== wheel.id) return; const p = at(e); let d = p.a - last; last = p.a; if (d > 180) d -= 360; if (d < -180) d += 360; if (p.d < 14) d = 0;
    /* السحب الأفقي بالنصف العلوي يلف المقود أيضاً، أسهل من حركة دائرية */
    const h = (p.x - lastX) * 1.5; lastX = p.x; if (p.high && Math.abs(h) > Math.abs(d)) d = h; turn(ang + d); });
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
  addEventListener('blur', () => end());
  applyControls();
}
