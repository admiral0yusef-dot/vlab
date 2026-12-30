/* عقل السير: سائقون مختلفون، تسارع وفرملة حسب المسافة (نموذج السائق الذكي IDM)، إشارات وأولويات ودوارات،
   تغيير مسرب، توقف التكسي والباص، وكثافة تتغير حسب الساعة والمنطقة. رياضيات ومنطق فقط بلا رسم، لتُختبر وحدها. */
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

/* vk: نسبة من سرعة الشارع، T: زمن المسافة خلف الغير (ث)، s0: أقل فراغ وقت الوقوف (م)، a: تسارع، b: فرملة مريحة، lc: ميل لتغيير المسرب */
export const DRIVERS = {
  calm: { vk: 0.85, T: 1.7, s0: 2.8, a: 2.2, b: 2.6, lc: 0.25 },
  normal: { vk: 1.0, T: 1.3, s0: 2.2, a: 3.0, b: 3.2, lc: 0.5 },
  hasty: { vk: 1.18, T: 0.85, s0: 1.6, a: 4.2, b: 4.5, lc: 0.9 },
  taxi: { vk: 1.02, T: 1.0, s0: 1.8, a: 3.4, b: 4.0, lc: 0.8 },
  bus: { vk: 0.72, T: 1.8, s0: 3.0, a: 1.4, b: 2.2, lc: 0.15 },
  truck: { vk: 0.86, T: 1.6, s0: 2.6, a: 2.0, b: 2.6, lc: 0.25 },
};
export function driverFor(type, r) {
  if (type === 'citybus' || type === 'coaster') return DRIVERS.bus;
  if (type === 'taxi' || type === 'servees') return DRIVERS.taxi;
  if (type === 'pickup' || type === 'van' || type === 'lc70') return DRIVERS.truck;
  if (type === 'sport' || type === 'muscle' || type === 'super' || type === 'p911') return DRIVERS.hasty;
  return r < 0.22 ? DRIVERS.calm : r < 0.8 ? DRIVERS.normal : DRIVERS.hasty;
}
/* سرعة الشارع م/ث حسب فئته: 0 سريع، 1 رئيسي، 2 ثانوي، 3 فرعي، 4 وصلة، 5 سكني */
const ROAD_V = [19, 15.5, 13.5, 11, 10, 8];
export const roadSpeed = (c) => ROAD_V[c] || 9;
/* مسارب اتجاه واحد من الشارع: الإزاحة عن المنتصف، الموجب يمين السائق */
export function lanes(e) {
  if (e.one) return e.w > 8.5 ? [-e.w * 0.18, e.w * 0.18] : [0];
  return e.c <= 1 && e.w >= 11 ? [e.w * 0.15, e.w * 0.36] : [e.w / 4];
}

/* تسارع السائق: v سرعتي، v0 المرغوبة، gap الفراغ أمامي (م)، vl سرعة من أمامي */
export function idm(v, v0, gap, vl, p) {
  const free = 1 - Math.pow(v / Math.max(0.5, v0), 4);
  if (gap === Infinity) return p.a * Math.max(-2, free);
  const want = p.s0 + Math.max(0, v * p.T + v * (v - vl) / (2 * Math.sqrt(p.a * p.b)));
  return clamp(p.a * (free - Math.pow(want / Math.max(0.3, gap), 2)), -11, p.a);
}

/* ---------- مدير الكثافة ---------- */
/* ساعات الذروة في عمّان: الصباح، خروج المدارس والدوام، وأول المساء */
const HOURS = [0.3, 0.22, 0.18, 0.18, 0.2, 0.35, 0.65, 1.35, 1.4, 1.1, 0.95, 0.95, 1.05, 1.3, 1.45, 1.45, 1.35, 1.15, 1.05, 1.25, 1.25, 1.1, 0.75, 0.5];
export function timeFactor(dayT) { const h = ((dayT % 1) + 1) % 1 * 24, i = Math.floor(h), k = h - i; return HOURS[i] * (1 - k) + HOURS[(i + 1) % 24] * k; }
export const LEVELS = [
  { id: 'light', ar: 'حركة خفيفة', en: 'Light traffic', max: 0.75, speed: 1.05 },
  { id: 'medium', ar: 'حركة متوسطة', en: 'Medium traffic', max: 1.45, speed: 0.92 },
  { id: 'heavy', ar: 'حركة مزدحمة', en: 'Heavy traffic', max: 2.05, speed: 0.7 },
  { id: 'jam', ar: 'أزمة سير', en: 'Traffic jam', max: 99, speed: 0.45 },
];
/* busy: ازدحام المنطقة 0..1، user: إعداد اللاعب 0..2 */
export function density(dayT, busy, user) {
  const load = timeFactor(dayT) * (0.75 + busy * 0.85), k = load * user;
  const level = LEVELS.find((l) => k <= l.max);
  return { k, level };
}
export const trafficCount = (base, k, cap) => Math.min(cap, Math.round(base * k));

/* ---------- تقسيم المكان: كل سيارة تفحص جيرانها فقط ---------- */
const CELL = 24, key = (i, j) => i * 100003 + j;
export function makeGrid() {
  const m = new Map();
  return {
    build(list) { m.clear(); for (const o of list) { const k = key(Math.floor(o.x / CELL), Math.floor(o.z / CELL)); let c = m.get(k); if (!c) m.set(k, (c = [])); c.push(o); } },
    near(x, z, r, out) { out.length = 0; for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) { const c = m.get(key(i, j)); if (c) for (const o of c) out.push(o); } return out; },
  };
}

/* فراغ أمام السيارة على مسارها: القطعة الحالية ثم التي بعدها.
   me: { x, z, dx, dz, rem (باقي القطعة), L, W, next: { x, z, dx, dz } | null } حيث next يبدأ عند نهاية القطعة على خط المسرب */
export function gapTo(me, o) {
  const rx = o.x - me.x, rz = o.z - me.z;
  let f = rx * me.dx + rz * me.dz, s = Math.abs(rx * -me.dz + rz * me.dx);
  const reach = (me.W + o.W) / 2 + 0.25;
  if (f > 0 && f <= me.rem + o.L && s < reach) return f - me.L - o.L;
  const n = me.next; if (!n) return Infinity;
  const nx = o.x - n.x, nz = o.z - n.z; f = nx * n.dx + nz * n.dz; s = Math.abs(nx * -n.dz + nz * n.dx);
  if (f > -1 && s < reach) return me.rem + Math.max(0, f) - me.L - o.L;
  return Infinity;
}

/* لون الإشارة لمحور معيّن: green | yellow | red (دورة 16 ثانية) */
export function lightState(phase, axis, t) {
  const p = ((t + phase) % 16 + 16) % 16, a = axis ? p - 8 : p;
  return a >= 0 && a < 7 ? 'green' : a >= 7 && a < 8 ? 'yellow' : 'red';
}
/* هل يتوقف عند الإشارة؟ dist: المسافة إلى خط الوقوف. الأصفر: يمشي إن كان قريباً ولا يقدر يقف براحة */
export function mustStop(state, dist, v, p) {
  if (state === 'green' || dist < -1.5) return false;
  if (state === 'yellow') return dist > v * v / (2 * p.b * 1.3);
  return dist > v * v / 22 - 1.5; /* أحمر: يقف ما دام الوقوف ممكناً */
}
/* سرعة المنعطف حسب زاويته (راديان) */
export const curveSpeed = (angle) => (angle < 0.3 ? Infinity : clamp(13 * (1 - angle / 2.3), 3.5, 13));
