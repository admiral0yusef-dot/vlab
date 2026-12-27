import { voice } from './audio.js';
import { $, S, L, T, esc } from './core.js';
let openCount = 0;
export const UI = {
  get open() { return openCount > 0; },
  panel(title, render, o) {
    const tb = document.getElementById('toasts'); if (tb) tb.textContent = '';
    o = o || {}; const root = $('#panels');
    if (!o.stack) UI.closeAll();
    const w = document.createElement('div'); w.className = 'pwrap ' + (o.cls || '');
    w.innerHTML = '<div class="panel" role="dialog" aria-label="' + esc(title) + '"><header><h2>' + title + '</h2><button class="x" aria-label="' + L('إغلاق', 'Close') + '">✕</button></header><div class="pbody"></div></div>';
    root.appendChild(w); openCount++;
    const close = () => { if (!w.parentNode) return; w.remove(); openCount--; if (o.onClose) o.onClose(); };
    w._close = close; w.querySelector('.x').onclick = close;
    render(w.querySelector('.pbody'), close); return close;
  },
  closeAll() { [...$('#panels').children].forEach((w) => w._close()); },
  toast(msg, ms) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; $('#toasts').appendChild(d); while ($('#toasts').children.length > 1) $('#toasts').firstChild.remove(); setTimeout(() => d.remove(), ms || 2400); },
  coach(mood, text, clip) {
    const now = Date.now(), key = clip || mood + text; if (UI._cm === key && now - UI._ct < 7000) return; UI._cm = key; UI._ct = now; if (clip && S.lang === 'ar') voice(clip, 1, 0, true);
    let d = $('#coach'); if (!d) { d = document.createElement('div'); d.id = 'coach'; d.setAttribute('role', 'status'); document.body.appendChild(d); }
    d.innerHTML = '<img alt="" src="img/yousef-' + mood + '.webp"><div><b>' + L('الأستاذ يوسف', 'Mr. Yousef') + '</b><span>' + esc(text) + '</span></div>'; d.classList.add('show'); clearTimeout(UI._c); UI._c = setTimeout(() => d.classList.remove('show'), 2600);
  },
  banner(a, b) { const d = $('#banner'); d.innerHTML = '<b>' + a + '</b><span>' + (b || '') + '</span>'; d.classList.add('show'); clearTimeout(UI._b); UI._b = setTimeout(() => d.classList.remove('show'), 3200); },
  text(id, v) { const e = $(id); if (e && e._v !== v) { e._v = v; e.textContent = v; } },
  applyLang() { document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'en' ? 'ltr' : 'rtl'; document.querySelectorAll('[data-ar]').forEach((e) => (e.textContent = L(e.dataset.ar, e.dataset.en))); }
};
export { T };
