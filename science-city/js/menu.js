/* القائمة الرئيسية للعبة «يلا نلف عمّان»: البداية، الإيقاف، الفصول، الإنجازات، الإحصائيات.
   تستخدم نظام الحفظ الموجود (core.js) ولا تنشئ حفظاً موازياً. */
import { S, save, resetSave, L, T, SAVE_KEY, level, esc } from './core.js';
import { MISSIONS } from './data.js';
import { UI } from './ui.js';
import { BADGES, totalStars, missionOpen, nextMission } from './game.js';
import { initAudio, sfx } from './audio.js';

const BACKUP = SAVE_KEY + '_backup', NEW_FLAG = 'scity_new';
export const stats = () => S.stats || (S.stats = { time: 0, tries: 0, best: {} });
const doneCount = () => MISSIONS.filter((m) => S.done[m.id]).length;
const percent = () => Math.round((doneCount() / MISSIONS.length) * 100);
const stars = (n) => '<span class="st">' + '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i></span>';
const hhmm = (s) => { const m = Math.floor(s / 60); return m < 60 ? m + L(' دقيقة', ' min') : Math.floor(m / 60) + L(' ساعة و', ' h ') + (m % 60) + L(' دقيقة', ' min'); };

export function createMenu(ctx) {
  const root = document.getElementById('start');
  const click = () => { initAudio(); sfx('click'); };

  const confirmBox = (title, text, yes, fn) => UI.panel(title, (el, close) => {
    el.innerHTML = '<p class="qq">' + text + '</p><div class="row"><button class="btn bad" data-y>' + yes + '</button><button class="btn" data-n>' + L('إلغاء', 'Cancel') + '</button></div>';
    el.querySelector('[data-y]').onclick = () => { close(); fn(); };
    el.querySelector('[data-n]').onclick = close;
  }, { stack: true });

  function newGame() {
    const go = () => {
      try { if (S.started) localStorage.setItem(BACKUP, JSON.stringify(S)); sessionStorage.setItem(NEW_FLAG, '1'); } catch (e) {}
      const keep = { q: S.q, sound: S.sound, music: S.music, vol: S.vol, vibe: S.vibe, sens: S.sens };
      ctx.freeze(); resetSave(); Object.assign(S, keep); save(true); location.reload();
    };
    if (!S.started) return ctx.play();
    confirmBox(L('لعبة جديدة', 'New game'), L('رح تبدأ من أول. تقدمك الحالي بنحفظه نسخة احتياطية، وبتقدر ترجّعه من الإعدادات.', 'You will start over. Your current progress is kept as a backup you can restore from Settings.'), L('ابدأ من جديد', 'Start over'), go);
  }

  const exit = () => confirmBox(L('الخروج من اللعبة', 'Leave the game'), L('بدك ترجع لمنصة VLab؟ تقدمك محفوظ.', 'Return to the VLab platform? Your progress is saved.'), L('اخرج إلى VLab', 'Exit to VLab'), () => { save(true); location.href = '/'; });

  function levels() {
    UI.panel(L('اختيار الفصل', 'Chapters'), (el, close) => {
      el.innerHTML = '<p class="hint">' + L('أنجزت ', 'Completed ') + percent() + '%</p>' + MISSIONS.map((m, i) => {
        const open = missionOpen(m), best = stats().best[m.id];
        return '<div class="card lv ' + (open ? '' : 'locked') + '"><div class="pv pv' + i + '">' + (i + 1) + '</div><div><b>' + T(m.title) + '</b><small>' + T(m.ch) + '</small><p>' + (open ? T(m.story) : L('مقفل: أنجز مهمتين أولاً', 'Locked: finish two missions first')) + '</p>' + stars(S.stars[m.id] || 0) + (best != null ? '<small>' + L('أفضل محاولة: أخطاء ', 'Best run, mistakes: ') + best + '</small>' : '') + '</div>' + (open ? '<button class="btn pri" data-m="' + m.id + '">' + (S.done[m.id] ? L('إعادة', 'Replay') : L('العب', 'Play')) + '</button>' : '') + '</div>';
      }).join('');
      el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { click(); close(); ctx.playMission(b.dataset.m); }));
    });
  }

  function achievements() {
    const prog = { first: [doneCount(), 1], explorer: [(S.visited || []).length, 20], atoms: [(S.orbs || []).length, 20], helper: [Object.keys(S.helped || {}).length, 10] };
    for (const m of MISSIONS) prog[m.id] = [S.stars[m.id] || 0, 3];
    UI.panel(L('الإنجازات', 'Achievements') + ' ' + S.badges.length + '/' + Object.keys(BADGES).length, (el) => {
      el.innerHTML = Object.entries(BADGES).map(([id, b]) => {
        const got = S.badges.includes(id), p = prog[id], v = got ? 1 : p ? Math.min(1, p[0] / p[1]) : 0, at = (S.badgeAt || {})[id];
        return '<div class="card ' + (got ? 'sel' : 'locked') + '"><div class="ach">' + (got ? '✓' : '') + '</div><div><b>' + L(b[1], b[2]) + '</b><p>' + L(b[3], b[4]) + '</p>' + (p && !got ? '<div class="bar"><i style="width:' + Math.round(v * 100) + '%"></i></div><small><bdi>' + Math.min(p[0], p[1]) + ' / ' + p[1] + '</bdi></small>' : '') + (got && at ? '<small><bdi>' + esc(at) + '</bdi></small>' : '') + '</div></div>';
      }).join('');
    });
  }

  function statistics() {
    const st = stats(), rows = [
      [L('وقت اللعب (منذ هذا التحديث)', 'Play time (since this update)'), hhmm(st.time)],
      [L('المهمات المكتملة', 'Missions completed'), doneCount() + ' / ' + MISSIONS.length],
      [L('نسبة إكمال القصة', 'Story completion'), percent() + '%'],
      [L('مجموع النجوم', 'Total stars'), totalStars() + ' / ' + MISSIONS.length * 3],
      [L('النقاط', 'Points'), S.xp + ' XP'],
      [L('المستوى', 'Level'), level()],
      [L('العملات', 'Coins'), S.coins],
      [L('محاولات التجارب (منذ هذا التحديث)', 'Experiment attempts (since this update)'), st.tries],
      [L('المناطق التي زرتها', 'Areas visited'), (S.visited || []).length],
      [L('سلامة القيادة', 'Road safety'), S.safety + '%']
    ];
    UI.panel(L('الإحصائيات', 'Statistics'), (el) => { el.innerHTML = rows.map(([a, b]) => '<div class="li">' + a + '<b><bdi>' + b + '</bdi></b></div>').join(''); });
  }

  function draw() {
    const n = nextMission(), has = S.started;
    const btn = (id, label, sub, cls) => '<button class="mbtn ' + (cls || '') + '" ' + (id === 'play' ? 'id="playBtn"' : 'data-a="' + id + '"') + '><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</button>';
    root.innerHTML = '<div class="mwrap"><h1><small>VLAB JORDAN</small>' + L('يلا نلف عمّان', 'Yalla, Amman') + '</h1><p>' + L('استكشف عمّان وأتقن العلم', 'Explore Amman. Master science.') + '</p><nav>' +
      btn('play', has ? L('أكمل اللعبة', 'Continue') : L('ابدأ المغامرة', 'Start adventure'), has ? L('المستوى ', 'Level ') + level() + ' · ' + percent() + '% · ★ ' + totalStars() + (n ? ' · ' + T(n.title) : '') : '', 'pri') +
      (has ? btn('new', L('لعبة جديدة', 'New game')) : '') +
      btn('multi', L('اللعب الجماعي', 'Multiplayer'), L('أنشئ غرفة أو ادخل برمز', 'Create a room or join by code')) + btn('levels', L('اختيار الفصل', 'Chapters')) + btn('settings', L('الإعدادات', 'Settings')) + btn('ach', L('الإنجازات', 'Achievements')) + btn('stats', L('الإحصائيات', 'Statistics')) + btn('help', L('طريقة اللعب', 'How to play')) + btn('exit', L('العودة إلى VLab', 'Back to VLab'), '', 'ghost') +
      '</nav></div>';
    const act = { multi: ctx.openMulti, new: newGame, levels, settings: ctx.openSettings, ach: achievements, stats: statistics, help: ctx.openHelp, exit };
    root.querySelector('#playBtn').onclick = () => { click(); ctx.play(); };
    root.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => { click(); act[b.dataset.a](); }));
  }

  function show() { draw(); root.hidden = false; document.body.classList.add('menu'); }
  function hide() { root.hidden = true; document.body.classList.remove('menu'); }

  /* زر الرجوع (الهاتف والمتصفح): يغلق النافذة، ثم يعيد للقائمة الرئيسية، ولا يخرج من اللعبة بلا تأكيد */
  let armed = false;
  const arm = () => { if (!armed) { armed = true; history.pushState({ scity: 1 }, ''); } };
  addEventListener('pointerdown', arm, true); addEventListener('keydown', arm, true);
  addEventListener('popstate', () => {
    if (!armed) return;
    history.pushState({ scity: 1 }, '');
    const top = document.getElementById('panels').lastElementChild;
    if (top) top._close(); else if (ctx.playing()) ctx.toMenu(); else exit();
  });

  return {
    show, hide, exit, levels,
    hasBackup: () => { try { return !!localStorage.getItem(BACKUP); } catch (e) { return false; } },
    restore: () => confirmBox(L('استرجاع التقدم السابق', 'Restore previous progress'), L('رح يحل التقدم المحفوظ احتياطياً محل الحالي.', 'The backup will replace your current progress.'), L('استرجع', 'Restore'), () => { try { const b = localStorage.getItem(BACKUP); if (b && JSON.parse(b).v === 1) { ctx.freeze(); localStorage.setItem(SAVE_KEY, b); location.reload(); } } catch (e) { UI.toast(L('تعذّر الاسترجاع', 'Restore failed')); } }),
    /* بعد «لعبة جديدة» نبدأ مباشرة */
    autoStart: () => { let f = null; try { f = sessionStorage.getItem(NEW_FLAG); sessionStorage.removeItem(NEW_FLAG); } catch (e) {} return !!f; }
  };
}
