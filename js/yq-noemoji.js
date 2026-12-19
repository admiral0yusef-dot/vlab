/* إزالة الإيموجي من الأزرار والعناوين، مع أيقونات مرسومة للأزرار التي لا نص لها. لا يلمس الألعاب. */
(function () {
  const E = /(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{23E9}-\u{23FA}]|\u{FE0F}|\u{200D}|\u{20E3})+\s*/gu;
  const L = /[\p{L}\p{N}]/u;
  const SEL = 'button,a,[role="button"],[role="tab"],h1,h2,h3,.chips > *,.hero .logo,.hero span';
  const SKIP = '#gm,.game,.arc,[class*="game"] [class*="board"],[class*="chat"] [class*="msg"]';
  const svg = d => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const ICON = [['\u{1F50A}', '<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'],
    ['\u{1F507}', '<path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>'],
    ['\u{1F39B}', '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'],
    ['\u{1F3AF}', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'],
    ['\u{1F50D}', '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>'],
    ['\u{1F916}', '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9 17h6"/>'],
    ['\u{1F4DD}', '<path d="M9 3h6l1 2h3v16H5V5h3zM9 12h6M9 16h6"/>'],
    ['\u{1F5A8}', '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>'],
    ['\u26F6', '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'],
    ['\u{1F5E3}', '<path d="M21 11.5a8.4 8.4 0 0 1-12 7.6L3 21l1.9-6A8.4 8.4 0 1 1 21 11.5z"/>']];
  const css = document.createElement('style');
  css.textContent = '.hero::before{content:none!important}html body #tabs#tabs [data-yqi]::before,html body [data-yqi][data-yqi]::before{content:none!important;display:none!important}html body #tabs#tabs [data-v="ab"]::after{content:"عن الأستاذ يوسف القاق"!important}';
  document.head.appendChild(css);
  function icons(el) {
    if (!el.matches('button.yqB')) return;
    const t = el.firstChild; if (!t || t.nodeType !== 3) return;
    const i = ICON.find(x => t.nodeValue.includes(x[0])); if (!i) return;
    const sp = document.createElement('span'); sp.className = 'yqi2'; sp.setAttribute('aria-hidden', 'true'); sp.style.cssText = 'display:inline-flex;vertical-align:middle'; sp.innerHTML = svg(i[1]);
    el.replaceChild(sp, t);
  }
  function clean(el) {
    if (el.closest(SKIP)) return;
    icons(el);
    const txt = el.textContent; E.lastIndex = 0; if (!E.test(txt)) return;
    const rest = txt.replace(E, '').trim();
    if (!L.test(rest)) {
      const i = ICON.find(x => txt.includes(x[0]));
      if (i && el.matches('button,a,[role="button"]') && el.children.length === 0) { if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.title || 'الصوت'); el.innerHTML = svg(i[1]); }
      return;
    }
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(t => { const v = t.nodeValue.replace(E, ''); if (v !== t.nodeValue) { t.nodeValue = v; const p = t.parentElement; if (p !== el && !p.textContent.trim() && !p.children.length) p.style.display = 'none'; } });
  }
  function run(root) { if (root.matches && root.matches(SEL)) clean(root); if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(clean); }
  let queue = new Set(), wait = 0;
  function add(n) { if (n.nodeType === 3) n = n.parentElement; if (!n) return; queue.add(n.closest(SEL) || n); if (!wait) wait = requestAnimationFrame(() => { wait = 0; const q = queue; queue = new Set(); q.forEach(run); }); }
  function start() { run(document.body); new MutationObserver(m => m.forEach(x => { if (x.type === 'characterData') add(x.target); else x.addedNodes.forEach(add); })).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
