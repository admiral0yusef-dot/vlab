/* أهالي عمّان: ناس تقف في أماكنها وتطلب مساعدة بمسألة علمية صغيرة من الحياة اليومية.
   البيانات في npcs.js، وهنا: الوقوف في المكان، لفت انتباه اللاعب، وبطاقة السؤال. */
import { S, save, L, labelSprite, angLerp } from './core.js';
import { geo } from './data.js';
import { sidewalk, collide, groundY, nearestRoad } from './world.js';
import { makeHuman, animHuman } from './actors.js';
import { stepAside } from './vehicles.js';
import { HELPERS } from './npcs.js';
import { UI } from './ui.js';
import { sfx, speak } from './audio.js';
import * as G from './game.js';

let E = null, tick = 0;
export const helpers = [];
export const helpedCount = () => HELPERS.filter((d) => S.helped[d.id]).length;
export const nameOf = (o) => L(o.d.name[0], o.d.name[1]);

export function initHelpers(env) {
  E = env;
  for (const d of HELPERS) {
    const [gx, gz] = geo(d.lat, d.lon), sp = sidewalk(gx, gz), at = { x: sp.x, z: sp.z };
    collide(at, 0.5);
    const r = nearestRoad(at.x, at.z);
    helpers.push({ d, x: at.x, z: at.z, yaw: Math.atan2(r.x - at.x, r.z - at.z), m: null, tag: null, cheer: 0, talking: false, clock: 0 });
  }
}

function mark(o) {
  if (o.tag) { o.m.remove(o.tag); o.tag.material.map.dispose(); o.tag.material.dispose(); }
  const done = !!S.helped[o.d.id];
  o.tag = labelSprite((done ? '✔ ' : '❓ ') + nameOf(o), done ? '#86efac' : '#fbbf24', 0.34);
  o.tag.position.y = 2.42; o.m.add(o.tag);
}

/* النموذج يُحمَّل عند الاقتراب فقط */
function build(o) {
  o.m = makeHuman(o.d.char, { kit: o.d.kit });
  o.m.position.set(o.x, groundY(o.x, o.z) + 0.24, o.z); o.m.rotation.y = o.yaw; E.scene.add(o.m); mark(o);
}

export function updateHelpers(dt) {
  const p = E.player.pos, far = E.low ? 90 : 140; tick++;
  for (let i = 0; i < helpers.length; i++) {
    const o = helpers[i], d = Math.hypot(o.x - p.x, o.z - p.z);
    if (!o.m) { if (d < far + 40) build(o); else continue; }
    const g = o.m; g.visible = d < far; if (!g.visible) continue;
    const at = d < 130 ? stepAside(o.x, o.z) : o, done = !!S.helped[o.d.id];
    g.position.x = at.x; g.position.z = at.z; o.cheer = Math.max(0, o.cheer - dt);
    const face = at.threat ? Math.atan2(at.threat.x - at.x, at.threat.z - at.z) : d < 8 || o.talking ? Math.atan2(p.x - at.x, p.z - at.z) : o.yaw;
    g.rotation.y = angLerp(g.rotation.y, face, Math.min(1, dt * 6));
    /* يلوّح لمن لم يساعده بعد حتى ينتبه له */
    const anim = at.threat ? 'wave' : o.cheer > 0 ? 'victory' : o.talking || d < 4 ? 'talk' : !done && d < 32 && (E.time + i * 1.7) % 7 < 2.6 ? 'wave' : 'idle';
    o.clock += dt;
    if (d < 30 || (i + tick) % 3 === 0) { animHuman(g, anim, 0, o.clock, 0); o.clock = 0; }
  }
}

export function nearHelper(p, r = 3.6) {
  let best = null, bd = r;
  for (const o of helpers) { if (!o.m) continue; const d = Math.hypot(p.x - o.m.position.x, p.z - o.m.position.z); if (d < bd) { bd = d; best = o; } }
  return best;
}

const spoken = (s) => s.replace(/<bdi[^>]*>[\s\S]*?<\/bdi>/g, ' ').replace(/<[^>]+>/g, ' ');
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function helpTalk(o) {
  const d = o.d, t = (p) => L(p[0], p[1]);
  G.daily('talk', 1, 'h:' + d.id);
  o.talking = true;
  UI.panel(d.icon + ' ' + t(d.name), (el, close) => {
    const why = '<div class="why"><b>💡 ' + L('ليش؟', 'Why?') + '</b> ' + t(d.why) + '</div>';
    const listen = '<div class="row"><button class="btn" data-s>🔊 ' + L('استمع', 'Listen') + '</button></div>';
    let say = '';
    const hook = () => { el.querySelector('[data-s]').onclick = () => speak(spoken(say)); };
    if (S.helped[d.id]) { say = t(d.bye) + ' ' + t(d.why); el.innerHTML = '<p class="qq">' + t(d.bye) + '</p>' + why + listen; return hook(); }
    const order = shuffle([0, 1, 2]);
    say = t(d.ask) + ' ' + order.map((i) => t(d.opts[i])).join('. ');
    el.innerHTML = '<p class="qq">' + t(d.ask) + '</p><div class="opts">' + order.map((i) => '<button class="btn wide" data-o="' + i + '">' + t(d.opts[i]) + '</button>').join('') + '</div><div data-res aria-live="polite"></div>' + listen;
    hook();
    let miss = 0;
    const opts = el.querySelectorAll('[data-o]');
    opts.forEach((b) => (b.onclick = () => {
      if (S.helped[d.id]) return;
      if (b.dataset.o !== '0') { miss++; b.classList.add('bad'); b.disabled = true; sfx('bad'); return; }
      opts.forEach((x) => (x.disabled = true)); b.classList.add('ok');
      S.helped[d.id] = 1; save(true); o.cheer = 2.6; if (o.m) mark(o);
      const xp = miss ? 30 : 60, coins = miss ? 20 : 40; G.reward(xp, coins, '', true);
      say = t(d.bye) + ' ' + t(d.why);
      el.querySelector('[data-res]').innerHTML = '<p class="got">✅ <bdi dir="ltr">+' + xp + ' XP · +' + coins + ' 🪙</bdi></p><p class="qq">' + t(d.bye) + '</p>' + why + '<button class="btn pri wide" data-ok>' + L('تمام', 'Done') + '</button>';
      el.querySelector('[data-ok]').onclick = close;
      sfx('win'); if (helpedCount() >= 10) G.badge('helper');
      const res = el.querySelector('[data-res]'); if (res.scrollIntoView) res.scrollIntoView({ block: 'nearest' });
    }));
  }, { cls: 'bottom', onClose: () => (o.talking = false) });
}
