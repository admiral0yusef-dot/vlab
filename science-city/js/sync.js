/* مزامنة حركة الزملاء: كل رسالة تحمل وقت المرسل، ونعرضها متأخرة قليلاً (بين نقطتين حقيقيتين)
   فتصير الحركة متصلة ونفسها على كل الأجهزة مهما تذبذبت الشبكة. */
export const DELAY = 200, AHEAD = 300;
const angle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

export function pushSnap(p, s, now) {
  const b = p.buf || (p.buf = []);
  let last = b[b.length - 1];
  /* مرسل جديد الساعة (أعاد فتح اللعبة) أو انتقال فوري: ابدأ من جديد */
  if (last && (s.ts < last.ts - 2000 || Math.hypot(s.x - last.x, s.z - last.z) > 80)) { b.length = 0; p.off = undefined; last = null; }
  if (last && s.ts <= last.ts) return;
  /* فرق الساعتين = أسرع رسالة وصلت، مع تصحيح بطيء إذا تغيّرت الشبكة */
  const off = now - s.ts;
  p.off = p.off === undefined || off < p.off ? off : p.off + Math.min(0.6, (off - p.off) * 0.01);
  p.jit = (p.jit || 0) * 0.92 + Math.min(200, Math.max(0, off - p.off)) * 0.08;
  if (last && s.ts - last.ts > 500) b.push(Object.assign({}, last, { ts: s.ts - 120 }));
  b.push(s); if (b.length > 30) b.shift();
}

export function samplePeer(p, now) {
  const b = p.buf; if (!b || !b.length) return false;
  /* التأخير حسب الشبكة: قليل إذا كانت ثابتة، وأكبر إذا كانت متقطعة */
  const want = Math.max(120, Math.min(300, 125 + (p.jit === undefined ? 30 : p.jit) * 2.5));
  p.dly = p.dly === undefined ? DELAY : p.dly + Math.max(-1, Math.min(1, want - p.dly));
  const t = now - p.off - p.dly;
  let i = b.length - 1; while (i > 0 && b[i - 1].ts > t) i--;
  const c = b[i], a = i > 0 ? b[i - 1] : c;
  let k = c.ts > a.ts ? (t - a.ts) / (c.ts - a.ts) : 1;
  /* تأخرت الرسالة التالية: أكمل بنفس السرعة لمدة قصيرة فقط */
  k = Math.max(0, Math.min(k, c.ts > a.ts ? 1 + Math.min(AHEAD, Math.max(0, t - c.ts)) / (c.ts - a.ts) : 1));
  p.sp = c.ts > a.ts && k < 1 + AHEAD / (c.ts - a.ts) ? Math.hypot(c.x - a.x, c.z - a.z) * 1000 / (c.ts - a.ts) : 0;
  const span = c.ts - a.ts;
  p.vs = span > 0 && p.sp ? ((c.x - a.x) * Math.sin(c.h) + (c.z - a.z) * Math.cos(c.h)) * 1000 / span : 0;
  p.yr = span > 0 && p.sp ? Math.atan2(Math.sin(c.h - a.h), Math.cos(c.h - a.h)) * 1000 / span : 0;
  p.x = a.x + (c.x - a.x) * k; p.y = a.y + (c.y - a.y) * k; p.z = a.z + (c.z - a.z) * k; p.h = angle(a.h, c.h, k);
  return true;
}

/* كل كم نرسل موقعنا (مللي ثانية). خادم البث له حد بالرسائل بالثانية، فنبطئ مع كثرة المتحركين */
export function sendEvery({ riding, moving, movers, players }) {
  if (riding) return 2000;
  if (!moving) return 800;
  return Math.max(100, Math.ceil(movers * players * 1000 / 90));
}
