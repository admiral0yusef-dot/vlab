/* بلا إيموجي في أي زر أو نص بالواجهة: يُحذف الرمز، والزر الذي كان أيقونة فقط يأخذ كلمة */
const EMO = /(?![©®™▶◀↔-↪])[\p{Extended_Pictographic}\p{Regional_Indicator}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D\u20E3]/gu;
const ID = { bMenu: ['القائمة', 'Menu'], bMap: ['خريطة', 'Map'], bCar: ['سيارة', 'Car'], bCam: ['كاميرا', 'View'], bHorn: ['زامور', 'Horn'], bRadio: ['راديو', 'Radio'], rPrev: ['السابق', 'Prev'], rNext: ['التالي', 'Next'], bBrake: ['فرامل', 'Brake'], bDrift: ['درفت', 'Drift'], bGas: ['بنزين', 'Gas'], bJump: ['قفز', 'Jump'], bUse: ['تفاعل', 'Use'] };
const KEY = { P: ['مطر', 'Rain'], R: ['سقوط', 'Fall'], O: ['أسماء', 'Names'], H: ['جهاز', 'Pocket'] };
const ICON = { '🪙': ['عملة', 'coins'], '⭐': ['نجمة', 'stars'], '🔒': ['مقفلة', 'Locked'], '📍': ['مكانه', 'Go to'] };
const en = () => document.documentElement.lang === 'en';
const pick = (p) => p[en() ? 1 : 0];
function clean(n) {
  const p = n.parentElement; if (!p || p.closest('script,style,textarea')) return;
  const s = n.nodeValue; if (!s) return;
  EMO.lastIndex = 0; const hit = EMO.test(s); EMO.lastIndex = 0;
  const b = p.closest('button');
  /* أيقونات الأزرار الثابتة (ومنها رموز ليست إيموجي مثل ☰) */
  if (b && ID[b.id] && p === b) { const w = pick(ID[b.id]); if (s !== w) n.nodeValue = w; b.classList.add('word'); return; }
  if (!hit) return;
  let t = s.replace(/🪙/g, pick(ICON['🪙'])).replace(/⭐/g, pick(ICON['⭐'])).replace(EMO, '').replace(/ {2,}/g, ' ').replace(/^ /, '');
  if (!t.trim() && s.trim()) { const k = s.trim().replace(/\uFE0F/g, ''); if (ICON[k]) t = pick(ICON[k]); }
  if (t !== s) n.nodeValue = t;
}
function walk(root) {
  if (root.nodeType === 3) return clean(root);
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) all.push(w.currentNode); all.forEach(clean);
  for (const b of root.matches('#fx button') ? [root] : root.querySelectorAll('#fx button')) word(b);
}
/* أزرار المؤثرات: كلمة بدل الأيقونة، مع بقاء حرف الاختصار */
function word(b) { const k = b.querySelector('small'), w = k && KEY[k.textContent]; if (!w) return; if (b.firstChild === k) b.insertBefore(document.createTextNode(pick(w)), k); else if (b.firstChild.nodeValue !== pick(w)) b.firstChild.nodeValue = pick(w); b.classList.add('word'); }
export function noEmoji() {
  const s = document.createElement('style');
  s.textContent = 'button.rb.word{font:800 11px/1.2 Cairo,Tahoma,sans-serif!important;width:auto!important;min-width:48px;padding-inline:6px}';
  document.head.appendChild(s);
  walk(document.body);
  new MutationObserver((list) => { for (const m of list) { if (m.type === 'characterData') clean(m.target); else { m.addedNodes.forEach(walk); if (m.target.closest && m.target.closest('#fx')) m.target.closest('#fx').querySelectorAll('button').forEach(word); } } }).observe(document.body, { childList: true, subtree: true, characterData: true });
}
