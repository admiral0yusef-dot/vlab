/* إزالة الإيموجي من الأزرار والعناوين، مع أيقونات مرسومة للأزرار التي لا نص لها. لا يلمس الألعاب. */
(function () {
  const E = /(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{23E9}-\u{23FA}]|\u{FE0F}|\u{200D}|\u{20E3})+\s*/gu;
  const L = /[\p{L}\p{N}]/u;
  const SEL = 'button,a,[role="button"],[role="tab"],h1,h2,h3,.chips > *,.hero .logo,.hero span';
  const SKIP = '#gm,.game,.arc,[class*="game"] [class*="board"],[class*="chat"] [class*="msg"]';
  const svg = d => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const ICON = [['\u{1F50A}', '<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'],
    ['\u{1F507}', '<path d="M11 5 6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/>'],
    ['\u{1F5E3}', '<path d="M21 11.5a8.4 8.4 0 0 1-12 7.6L3 21l1.9-6A8.4 8.4 0 1 1 21 11.5z"/>']];
  const css = document.createElement('style');
  css.textContent = '.hero::before{content:none!important}html body #tabs#tabs [data-yqi]::before,html body [data-yqi][data-yqi]::before{content:none!important;display:none!important}html body #tabs#tabs [data-v="ab"]::after{content:"عن الأستاذ يوسف القاق"!important}';
  document.head.appendChild(css);
  function clean(el) {
    if (el.closest(SKIP)) return;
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
