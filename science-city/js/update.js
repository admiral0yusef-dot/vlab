/* تنبيه النسخة الجديدة: الهاتف يُبقي الصفحة القديمة مفتوحة طويلاً، فنقارن رقم النسخة ونعرض زر تحديث */
import { L } from './core.js';
export const BUILD = '1228-0100';
let shown = false;
async function check() {
  if (shown) return;
  try {
    const r = await fetch('version.json', { cache: 'no-store' }); if (!r.ok) return; const v = (await r.json()).v;
    if (v && v !== BUILD) offer();
  } catch (e) {}
}
function offer() {
  shown = true;
  const b = document.createElement('button'); b.id = 'upd'; b.textContent = L('نزلت نسخة جديدة — اضغط للتحديث', 'New version — tap to update');
  b.style.cssText = 'position:fixed;z-index:80;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));background:#facc15;color:#111827;font-weight:900;font-size:13px;border:0;border-radius:20px;padding:8px 16px;white-space:nowrap;cursor:pointer';
  /* نجلب ملفات اللعبة من جديد قبل إعادة التحميل حتى لا يعيد المتصفح القديمة */
  b.onclick = async () => { b.textContent = L('جارٍ التحديث…', 'Updating…'); const urls = performance.getEntriesByType('resource').map((x) => x.name).filter((u) => u.startsWith(location.origin) && /\.(js|vgz)(\?|$)/.test(u)); try { await Promise.all([location.href, ...urls].map((u) => fetch(u, { cache: 'reload' }))); } catch (e) {} location.reload(); };
  document.body.appendChild(b);
}
export function watchVersion() { check(); setInterval(check, 90000); document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); }); }
