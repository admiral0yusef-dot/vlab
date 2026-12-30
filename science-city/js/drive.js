/* فيزياء قيادة اللاعب: نموذج محورين بإطارات تتشبّع، انتقال وزن، ودوران هيكل (رياضيات صافية بلا رسم، لتُختبر وحدها)
   المحاور: u للأمام، s لليسار، r معدل الدوران (الموجب يسار). beta = اتجاه الحركة نسبة لمقدمة السيارة. */
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, k) => a + (b - a) * k;

/* wf: حصة المحور الأمامي من الوزن، h: ارتفاع مركز الثقل/قاعدة العجلات، tq: العزم عند السرعة المنخفضة، lag: تأخر استجابة البنزين (ث)
   mu: تماسك الإطارات (م/ث²)، turn: حساسية المقود، loose: تماسك الخلفي وقت التفحيط، engage: سرعة دخول الانزلاق، rec: سرعة استعادة التماسك
   ang/max: زاوية الانزلاق الأساسية والقصوى (راديان)، drive: دفع خلفي أو أمامي أو رباعي، inertia: قصور الدوران */
const P = (wf, drive, tq, lag, mu, turn, loose, engage, rec, ang, max, h, inertia) => ({ wf, drive, tq, lag, mu, turn, loose, engage, rec, ang, max, h, inertia });
export const PHYS = {
  sedan: P(0.57, 'rwd', 1.00, 0.16, 16, 1.00, 0.62, 3.6, 2.2, 0.50, 0.80, 0.19, 1.00),
  hybrid: P(0.59, 'fwd', 1.05, 0.14, 15, 0.98, 0.70, 3.2, 2.8, 0.40, 0.65, 0.19, 1.00),
  prius: P(0.60, 'fwd', 1.00, 0.14, 15, 0.98, 0.70, 3.2, 2.8, 0.40, 0.65, 0.19, 1.00),
  taxi: P(0.56, 'rwd', 0.98, 0.18, 15.5, 1.00, 0.62, 3.4, 2.0, 0.50, 0.80, 0.20, 1.05),
  police: P(0.53, 'rwd', 1.10, 0.12, 17, 1.05, 0.60, 4.0, 2.4, 0.52, 0.82, 0.18, 1.00),
  lux: P(0.52, 'rwd', 1.12, 0.14, 17, 0.95, 0.66, 3.0, 2.5, 0.46, 0.75, 0.18, 1.22),
  ev: P(0.50, 'awd', 1.30, 0.04, 17, 1.00, 0.66, 3.8, 2.7, 0.42, 0.70, 0.15, 1.12),
  evx: P(0.51, 'awd', 1.25, 0.04, 16.5, 1.00, 0.68, 3.4, 2.7, 0.40, 0.66, 0.17, 1.14),
  hatch: P(0.62, 'fwd', 0.95, 0.12, 15.5, 1.12, 0.60, 4.6, 3.0, 0.45, 0.70, 0.20, 0.82),
  sport: P(0.50, 'rwd', 1.15, 0.08, 18, 1.12, 0.52, 5.0, 2.4, 0.62, 0.98, 0.15, 0.92),
  p911: P(0.40, 'rwd', 1.18, 0.07, 18.5, 1.14, 0.54, 5.2, 2.1, 0.60, 0.95, 0.15, 0.88),
  muscle: P(0.55, 'rwd', 1.35, 0.11, 16, 1.00, 0.46, 4.4, 1.6, 0.68, 1.02, 0.17, 1.05),
  super: P(0.43, 'awd', 1.30, 0.05, 20, 1.16, 0.62, 5.6, 3.1, 0.46, 0.74, 0.13, 0.85),
  race: P(0.45, 'rwd', 1.30, 0.04, 21, 1.18, 0.58, 6.0, 3.0, 0.55, 0.90, 0.12, 0.80),
  suv: P(0.55, 'awd', 0.95, 0.20, 14.5, 0.90, 0.70, 2.6, 2.1, 0.40, 0.66, 0.27, 1.20),
  x4: P(0.54, 'awd', 1.00, 0.22, 14, 0.86, 0.70, 2.4, 1.9, 0.40, 0.66, 0.30, 1.28),
  box4: P(0.53, 'awd', 1.02, 0.22, 13.8, 0.84, 0.70, 2.3, 1.9, 0.40, 0.65, 0.31, 1.30),
  bigsuv: P(0.54, 'rwd', 1.00, 0.24, 13.5, 0.82, 0.66, 2.1, 1.6, 0.42, 0.70, 0.30, 1.40),
  rover: P(0.52, 'awd', 1.05, 0.18, 15, 0.92, 0.70, 2.8, 2.3, 0.40, 0.65, 0.27, 1.15),
  rescue: P(0.55, 'awd', 1.00, 0.20, 14.5, 0.90, 0.70, 2.6, 2.2, 0.40, 0.65, 0.28, 1.22),
  lc70: P(0.58, 'rwd', 1.05, 0.26, 13.2, 0.82, 0.58, 2.4, 1.5, 0.52, 0.82, 0.30, 1.30),
  pickup: P(0.60, 'rwd', 1.00, 0.22, 13.5, 0.86, 0.54, 2.8, 1.5, 0.55, 0.86, 0.28, 1.28),
  evpick: P(0.52, 'awd', 1.20, 0.05, 14.5, 0.85, 0.70, 2.3, 1.9, 0.40, 0.65, 0.25, 1.42),
  cyber: P(0.50, 'awd', 1.22, 0.05, 14.5, 0.84, 0.70, 2.2, 1.9, 0.40, 0.65, 0.24, 1.45),
  van: P(0.57, 'rwd', 0.88, 0.26, 13, 0.85, 0.72, 2.0, 1.8, 0.34, 0.55, 0.33, 1.40),
  ambulance: P(0.54, 'rwd', 0.95, 0.22, 13.5, 0.88, 0.72, 2.1, 1.9, 0.34, 0.55, 0.32, 1.38),
  servees: P(0.56, 'rwd', 0.95, 0.18, 15, 0.98, 0.64, 3.2, 2.0, 0.46, 0.74, 0.21, 1.08),
  coaster: P(0.50, 'rwd', 0.75, 0.34, 12, 0.72, 0.80, 1.4, 1.5, 0.22, 0.38, 0.38, 1.75),
  citybus: P(0.45, 'rwd', 0.65, 0.42, 11, 0.62, 0.86, 1.1, 1.4, 0.16, 0.28, 0.40, 2.10),
  tank: P(0.50, 'awd', 0.80, 0.40, 18, 1.00, 1.00, 1.0, 4.0, 0, 0, 0.20, 2.00),
};
export const physOf = (type) => PHYS[type] || PHYS.sedan;

/* منحنى الإطار: يصعد ثم يتشبّع ويهبط قليلاً (انزلاق تدريجي لا قفزة) */
const tyre = (alpha) => Math.sin(1.4 * Math.atan(9 * alpha));

export function newState() { return { r: 0, dg: 0, dir: 1, th: 0, thr: 0, ax: 0, ay: 0, cT: 0, steered: false, held: false }; }

/* c: { u, s, r } يدخل ويخرج. inp: { q المقود الموجب يسار (-1..1 بعد التنعيم), raw, thr, rev, brake, drift } env: { phys, top, acc, brk, wet, L نصف طول السيارة, hit, free } */
export function driveStep(st, c, inp, env, dt) {
  const p = env.phys, n = Math.max(1, Math.ceil(dt * 120 - 1e-6)), h = dt / n;
  const wb = env.L * 1.25, a = wb * (1 - p.wf), b = wb * p.wf, k2 = a * b * p.inertia;
  let { u, s } = c; st.r = c.r;
  for (let i = 0; i < n; i++) {
    const V = Math.hypot(u, s), q = inp.q;
    const want = inp.drift && u > 4 && !inp.brake && p.ang > 0;
    /* دخول تدريجي للانزلاق وخروج تدريجي منه */
    if (want) {
      if (!st.held) { st.held = true; st.steered = Math.abs(inp.raw) > 0.15; st.cT = 0; if (st.steered) st.dir = Math.sign(-inp.raw); else if (Math.abs(st.r) > 0.2) st.dir = Math.sign(st.r); }
      st.dg = Math.min(1, st.dg + p.engage * 0.75 * h);
    } else { st.held = false; st.dg = Math.max(0, st.dg - p.rec * 0.3 * h); }
    const dg = st.dg;
    /* البنزين: استجابة المحرك تتأخر حسب السيارة */
    st.thr += (inp.thr - st.thr) * Math.min(1, h / Math.max(0.02, p.lag));
    let fx;
    if (inp.thr > 0) fx = u < 0 ? 24 * st.thr : env.acc * st.thr * (1 - Math.max(0, u) / (env.top * 1.15)) * lerp(p.tq, 1, clamp(u / (env.top * 0.6), 0, 1));
    else if (inp.rev > 0) fx = (u > 0.5 ? -26 : -6) * inp.rev;
    else fx = -Math.sign(u) * Math.min(Math.abs(u) / h, 3.2);
    if (inp.brake) fx -= Math.sign(u) * Math.min(Math.abs(u) / h, env.brk);
    /* انتقال الوزن: التسارع يثقل الخلف، الفرملة تثقل المقدمة */
    st.ax += (fx - st.ax) * Math.min(1, h * 7);
    const shift = clamp(p.h * st.ax / 16, -0.14, 0.14), fzf = p.wf - shift, fzr = 1 - p.wf + shift;
    const mu = p.mu * (env.wet > 0.5 ? 0.68 : 1) * (env.hit ? 0.45 : 1);
    const low = clamp((Math.abs(u) - 2) / 3, 0, 1) * (u > 0 ? 1 : 0); /* تحت ٢ م/ث وفي الرجوع: قيادة هندسية ثابتة */
    const den = Math.max(3, Math.abs(u)), beta = V > 0.5 ? Math.atan2(s, Math.abs(u)) : 0;
    /* اتجاه العجلات الأمامية: في القيادة العادية حسب المطلوب، وفي التفحيط تتبع اتجاه الحركة (كاونتر) مع دعسة اللاعب */
    const rt = env.rt * p.turn;
    const dN = Math.atan(wb * rt / den), dD = clamp(beta + q * 0.3, -0.75, 0.75), delta = lerp(dN, dD, dg);
    const af = Math.atan2(s + a * st.r, den) - delta, ar = Math.atan2(s - b * st.r, den);
    /* الدفع يأكل جزءاً من تماسك العجلات الدافعة (دائرة الاحتكاك) */
    const spin = dg * st.thr * (p.drive === 'rwd' ? 1 : p.drive === 'awd' ? 0.55 : 0);
    const muR = mu * fzr * 2 * (1 - (1 - p.loose) * dg) * (1 - 0.14 * spin);
    const muF = mu * fzf * 2 * (p.drive === 'fwd' ? 1 - 0.2 * dg * st.thr : 1);
    const Ff = -muF * 0.5 * tyre(af), Fr = -muR * 0.5 * tyre(ar);
    let Fx = fx - Ff * Math.sin(delta) * 0.25, Fy = Ff * Math.cos(delta) + Fr;
    /* قوة الإطارات عكس الحركة تبطئ السيارة أثناء الانزلاق (نخففها للعب) */
    if (V > 1 && dg > 0) { const cb = u / V, sb = s / V, at = Fx * cb + Fy * sb, an = -Fx * sb + Fy * cb, drag = Fy * sb; const at2 = at - drag * 0.45 * dg; Fx = at2 * cb - an * sb; Fy = at2 * sb + an * cb; }
    const du = Fx + st.r * s, ds = Fy - st.r * u;
    /* دوران الهيكل */
    let dr = (a * Ff * Math.cos(delta) - b * Fr) / k2;
    const assist = (rt - st.r) * (env.hit ? 3 : 7); /* ثبات القيادة العادية */
    dr = lerp(assist, dr * 0.25 + assist * 0.75, clamp(Math.abs(beta) * 3, 0, 1));
    if (V > 3 && (dg > 0.001 || Math.abs(beta) > 0.12) && u > 1) {
      const omega = (Fy * Math.cos(beta) - Fx * Math.sin(beta)) / V; /* معدل دوران مسار الحركة */
      let target, gain;
      if (st.held) {
        const counter = -q * st.dir; /* موجب = اللاعب يلف عكس اللفة */
        if (Math.abs(inp.raw) > 0.15) { if (!st.steered) { st.steered = true; st.dir = Math.sign(-inp.raw); st.cT = 0; } else if (counter > 0.35) { st.cT += h; if (st.cT > 0.32) { st.dir = -st.dir; st.cT = 0; } } else st.cT = 0; } else st.cT = 0;
        const inward = q * st.dir, pw = clamp((V - 4) / 7, 0, 1);
        /* بلا مقود لا حركة مصطنعة: الزر يرخي الخلفي فقط، والسيارة تبقى مستقيمة حتى توجّهها */
        const th = !st.steered ? 0 : clamp(p.ang + (inward > 0 ? inward * (p.max - p.ang) / 0.62 : inward * p.ang * 1.25), 0.06, p.max);
        st.th += (-st.dir * th * pw - st.th) * Math.min(1, h * p.engage);
        target = omega + (beta - st.th) * 4.2; gain = 11 * dg;
      } else {
        st.th *= Math.exp(-p.rec * 2 * h);
        /* استعادة التماسك بالتدريج، والكاونتر يسرّعها */
        const counter = clamp(q * Math.sign(beta) * 1.6, 0, 1);
        target = omega + beta * p.rec * (0.6 + 0.8 * counter) + q * 0.7; gain = 6;
      }
      const w = clamp(Math.max(dg, (Math.abs(beta) - 0.12) * 4), 0, 1);
      dr = lerp(dr, (clamp(target, -2.8, 2.8) - st.r) * Math.max(3, gain), w);
    } else if (dg <= 0.001) st.th = 0;
    u += du * h; s += ds * h; st.r = clamp(st.r + dr * h, -3, 3);
    /* قيادة عادية: لا انجراف جانبي يذكر، كما كانت اللعبة */
    s *= Math.exp(-(env.hit ? 1.5 : 7) * (1 - dg) * (1 - clamp((Math.abs(beta) - 0.1) * 5, 0, 0.93)) * h);
    if (low < 1) { s *= Math.exp(-12 * (1 - low) * h); st.r = lerp(st.r, env.rt, (1 - low) * Math.min(1, h * 14)); }
    st.ay = Fy; st.delta = delta;
  }
  c.u = u; c.s = s; c.r = st.r;
  const V = Math.hypot(u, s), beta = V > 1 ? Math.atan2(s, Math.abs(u)) : 0;
  const slip = V > 3.5 ? clamp((Math.abs(beta) - 0.1) / 0.6, 0, 1) * clamp(V / 12, 0.25, 1) : 0;
  const wheelspin = p.drive !== 'fwd' && st.dg > 0.2 && st.thr > 0.5 && u >= 0 && V < 9 ? (1 - V / 9) * (p.drive === 'rwd' ? 1 : 0.5) : 0;
  return { beta, V, slip, wheelspin, delta: st.delta || 0, sliding: Math.abs(beta) > 0.14 && V > 3.5, load: clamp(Math.max(wheelspin, slip * st.thr * 1.4), 0, 1) };
}

/* ---------- نقاط التفحيط ---------- */
export function newScore() { return { pts: 0, mult: 1, hold: 0, idle: 0, links: 0, side: 0, prev: 0, live: false }; }
/* يرجع { bank } عند تثبيت النقاط، أو { lost } عند ضياعها بصدمة */
export function scoreStep(sc, info, dt, hit) {
  const reset = () => Object.assign(sc, newScore());
  if (hit && sc.live) { const lost = Math.round(sc.pts); reset(); return { lost }; }
  if (info.sliding && info.V > 5) {
    sc.live = true; sc.idle = 0; sc.hold += dt;
    const side = Math.abs(info.beta) > 0.22 ? Math.sign(info.beta) : 0;
    if (side && sc.side && side !== sc.side) sc.links++;
    if (side) sc.side = side;
    const rate = dt > 0 ? Math.abs(info.beta - sc.prev) / dt : 0, quality = 1 - clamp((rate - 1) / 4, 0, 0.6);
    sc.mult = Math.min(5, 1 + Math.floor(sc.hold / 2.5) + sc.links);
    sc.pts += Math.abs(info.beta) * 57.3 * clamp(info.V / 22, 0.2, 1.4) * quality * sc.mult * dt;
  } else if (sc.live) {
    sc.idle += dt; if (sc.idle > 1.3) { const bank = Math.round(sc.pts); reset(); return bank > 20 ? { bank } : {}; }
  }
  sc.prev = info.beta;
  return {};
}
