/* منظور الخريطة: دوال حساب صرفة (تُختبر وحدها) وربط إيماءات اللمس والفأرة.
   s = بكسل لكل متر، (cx, cz) = نقطة العالم في وسط الخريطة. */
export function makeView(w, h, b) {
  const fit = Math.min(w / (b.x1 - b.x0), h / (b.z1 - b.z0));
  return { w, h, b, min: fit, max: Math.max(fit * 4, 1.2), s: fit, cx: (b.x0 + b.x1) / 2, cz: (b.z0 + b.z1) / 2 };
}
const axis = (c, half, lo, hi) => (half * 2 >= hi - lo ? (lo + hi) / 2 : Math.min(hi - half, Math.max(lo + half, c)));
/* يبقي التكبير ضمن حدوده والخريطة ضمن الشاشة */
export function clampView(v) {
  v.s = Math.min(v.max, Math.max(v.min, v.s));
  v.cx = axis(v.cx, v.w / 2 / v.s, v.b.x0, v.b.x1); v.cz = axis(v.cz, v.h / 2 / v.s, v.b.z0, v.b.z1);
  return v;
}
export const toWorld = (v, sx, sy) => ({ x: v.cx + (sx - v.w / 2) / v.s, z: v.cz + (sy - v.h / 2) / v.s });
export const toScreen = (v, x, z) => ({ x: v.w / 2 + (x - v.cx) * v.s, y: v.h / 2 + (z - v.cz) * v.s });
/* تكبير مع تثبيت النقطة التي تحت المؤشر */
export function zoomAt(v, k, sx, sy) {
  const p = toWorld(v, sx, sy); v.s = Math.min(v.max, Math.max(v.min, v.s * k));
  v.cx = p.x - (sx - v.w / 2) / v.s; v.cz = p.z - (sy - v.h / 2) / v.s;
  return clampView(v);
}
export function panBy(v, dx, dy) { v.cx -= dx / v.s; v.cz -= dy / v.s; return clampView(v); }

/* إصبع واحد: سحب أو نقرة. إصبعان: تكبير. العجلة: تكبير. toLocal يحوّل الحدث لإحداثيات اللوحة */
export function gestures(el, toLocal, on) {
  const pts = new Map(), mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }); let moved = 0, multi = false;
  el.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {}
    if (!pts.size) { moved = 0; multi = false; } else multi = true;
    pts.set(e.pointerId, toLocal(e));
  });
  el.addEventListener('pointermove', (e) => {
    const was = pts.get(e.pointerId); if (!was) return; const now = toLocal(e);
    if (pts.size === 1) { moved += Math.hypot(now.x - was.x, now.y - was.y); if (on.pan && (moved > 8 || multi)) on.pan(now.x - was.x, now.y - was.y); }
    else if (pts.size === 2) {
      const other = [...pts].find(([id]) => id !== e.pointerId)[1], m0 = mid(was, other), m1 = mid(now, other);
      const d0 = Math.hypot(was.x - other.x, was.y - other.y), d1 = Math.hypot(now.x - other.x, now.y - other.y);
      if (on.pan) on.pan(m1.x - m0.x, m1.y - m0.y); if (d0 > 8 && d1 > 8) on.zoom(d1 / d0, m1.x, m1.y);
    }
    pts.set(e.pointerId, now);
  });
  const end = (e) => {
    const p = pts.get(e.pointerId); if (!p) return; pts.delete(e.pointerId);
    if (e.type === 'pointerup' && !pts.size && !multi && moved <= 8 && on.tap) on.tap(p.x, p.y);
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  /* سفاري على الآيفون: لا يكبّر الصفحة كلها أثناء التكبير داخل الخريطة */
  el.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false }); el.addEventListener('gesturestart', (e) => e.preventDefault());
  el.addEventListener('wheel', (e) => { e.preventDefault(); const p = toLocal(e); on.zoom(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0016)), p.x, p.y); }, { passive: false });
}
