/* بلا إيموجي في أي زر أو نص بالواجهة: يُحذف الرمز، والزر الذي كان أيقونة فقط يأخذ كلمة */
const EMO = /(?![©®™▶◀↔-↪])[\p{Extended_Pictographic}\p{Regional_Indicator}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D\u20E3]/gu;
const ICON = { '🪙': ['عملة', 'coins'], '⭐': ['نجمة', 'stars'], '🔒': ['مقفلة', 'Locked'], '📍': ['مكانه', 'Go to'] };
const en = () => document.documentElement.lang === 'en';
const pick = (p) => p[en() ? 1 : 0];
function clean(n) {
  const p = n.parentElement; if (!p || p.closest('script,style,textarea')) return;
  const s = n.nodeValue; if (!s) return;
  EMO.lastIndex = 0; const hit = EMO.test(s); EMO.lastIndex = 0;
  if (!hit) return;
  let t = s.replace(/🪙/g, pick(ICON['🪙'])).replace(/⭐/g, pick(ICON['⭐'])).replace(EMO, '').replace(/ {2,}/g, ' ').replace(/^ /, '');
  if (!t.trim() && s.trim()) { const k = s.trim().replace(/\uFE0F/g, ''); if (ICON[k]) t = pick(ICON[k]); }
  if (t !== s) n.nodeValue = t;
}
function walk(root) {
  if (root.nodeType === 3) return clean(root);
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) all.push(w.currentNode); all.forEach(clean);
}
export function noEmoji() {
  walk(document.body);
  new MutationObserver((list) => { for (const m of list) { if (m.type === 'characterData') clean(m.target); else m.addedNodes.forEach(walk); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
}
