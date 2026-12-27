/* أزرار المؤثرات (تعمل باللمس، ولكل زر اختصار على لوحة المفاتيح) */
const css = '#fx{position:fixed;inset-inline-end:8px;top:42%;display:none;flex-direction:column;gap:6px;z-index:25}body.playing #fx{display:flex}#fx .rb{width:44px;height:44px;font-size:20px;position:relative}#fx .rb small{position:absolute;bottom:-1px;inset-inline-end:3px;font-size:9px;opacity:.65}@media(max-height:520px){#fx{top:auto;bottom:40%;flex-direction:row}}';
let bar = null;
export function fxButton(key, icon, label, fn) {
  if (!bar) { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); bar = document.createElement('div'); bar.id = 'fx'; bar.className = 'hud'; document.body.appendChild(bar); }
  const b = document.createElement('button'); b.className = 'rb'; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = icon + '<small>' + key + '</small>'; b.onclick = () => { b.blur(); fn(); }; bar.appendChild(b); return b;
}
