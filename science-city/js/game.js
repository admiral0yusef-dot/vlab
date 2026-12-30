/* التقدم والمكافآت والمهام */
import { S, save, L, T, level } from './core.js';
import { MISSIONS, CARS } from './data.js';
import { UI } from './ui.js';
import { sfx } from './audio.js';

export function reward(xp, coins, why, quiet) {
  const before = level(); S.xp += xp || 0; S.coins += coins || 0; save();
  if (!quiet && (xp || coins)) UI.toast((why ? why + ' · ' : '') + (xp ? '+' + xp + ' XP ' : '') + (coins ? '+' + coins + ' 🪙' : ''));
  if (level() > before) { sfx('win'); UI.banner(L('مستوى جديد', 'Level up') + ' ' + level(), ''); }
}
export const BADGES = {
  first: ['🧭', 'أول خطوة', 'First step', 'أكمل أول مهمة', 'Finish your first mission'],
  chem: ['⚗️', 'كيميائي المدينة', 'City chemist', '3 نجوم في الكيمياء', '3 stars in chemistry'],
  phys: ['⚡', 'منقذ الطاقة', 'Power saver', '3 نجوم في الفيزياء', '3 stars in physics'],
  bio: ['🔬', 'عين المجهر', 'Microscope eye', '3 نجوم في الأحياء', '3 stars in biology'],
  earth: ['🪨', 'خبير الصخور', 'Rock expert', '3 نجوم في علوم الأرض', '3 stars in earth science'],
  sea: ['🌊', 'عالم البحر الميت', 'Dead Sea scientist', '3 نجوم في مشروع البحر الميت', '3 stars at the Dead Sea'],
  explorer: ['🗺️', 'مستكشف عمّان', 'Amman explorer', 'زر 20 منطقة', 'Visit 20 areas'],
  atoms: ['⚛️', 'صائد الذرات', 'Atom hunter', 'اعثر على 20 ذرة ذهبية', 'Find 20 golden atoms'],
  night: ['🌌', 'راصد النجوم', 'Stargazer', 'سرّ لا يظهر إلا ليلاً…', 'A secret that only shows at night…'],
  safe: ['🚦', 'سائق مثالي', 'Model driver', 'قد 5 كم دون مخالفة', 'Drive 5 km with no violation'],
  team: ['🤝', 'روح الفريق', 'Team spirit', 'أنجز تحدياً جماعياً', 'Finish a team challenge'],
  helper: ['🏘️', 'ابن البلد', 'Good neighbour', 'ساعد 10 من أهالي عمّان', 'Help 10 people around Amman']
};
export function badge(id) { if (S.badges.includes(id)) return; S.badges.push(id); (S.badgeAt || (S.badgeAt = {}))[id] = today(); save(); const b = BADGES[id]; sfx('win'); UI.banner(b[0] + ' ' + L(b[1], b[2]), L('شارة جديدة', 'New badge')); }
export const totalStars = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
export const carUnlocked = (c) => !c.req || (S.stars[c.req] || 0) >= 2;
export const buyCar = (id) => { const c = CARS.find((x) => x.id === id); if (S.owned.includes(id)) return true; if (!carUnlocked(c) || S.coins < c.price) return false; S.coins -= c.price; S.owned.push(id); save(true); return true; };
/* البيع بالمعرض: 60% من السعر، والسيدان المجانية لا تُباع */
export const sellCar = (id, price) => { const i = S.owned.indexOf(id), c = CARS.find((x) => x.id === id); if (i < 0 || !c || !c.price) return false; S.owned.splice(i, 1); S.coins += price; save(true); return true; };
export const missionOpen = (m) => !m.need || Object.keys(S.done).length >= m.need;
export const nextMission = () => MISSIONS.find((m) => !S.done[m.id] && missionOpen(m));
export function finishMission(m, misses) {
  const stars = misses === 0 ? 3 : misses <= 2 ? 2 : 1, old = S.stars[m.sub + ':' + m.id] || 0, first = !S.done[m.id];
  S.done[m.id] = (S.done[m.id] || 0) + 1;
  const best = Math.max(old, stars); S.stars[m.sub + ':' + m.id] = best;
  /* المكافأة للإتقان: كاملة أول مرة، ثم فقط عند تحسين النجوم */
  const k = first ? stars / 3 : (best - old) / 3;
  S.stars[m.id] = best; delete S.stars[m.sub + ':' + m.id];
  save(true); reward(Math.round(m.xp * k), Math.round(m.coins * k), T(m.title)); badge('first');
  if (stars === 3) badge(m.id);
  daily('mission', 1);
  return stars;
}
/* المهام اليومية والأسبوعية: ثلاث مهام تتغير كل يوم */
const POOL = [
  { k: 'drive', n: 2000, ar: 'قد مسافة 2 كم', en: 'Drive 2 km' },
  { k: 'visit', n: 4, ar: 'زر 4 مناطق مختلفة', en: 'Visit 4 different areas' },
  { k: 'atom', n: 2, ar: 'اجمع ذرتين ذهبيتين', en: 'Collect 2 golden atoms' },
  { k: 'talk', n: 3, ar: 'تحدّث مع 3 شخصيات', en: 'Talk to 3 people' },
  { k: 'mission', n: 1, ar: 'أنجز مهمة علمية (ولو إعادة)', en: 'Finish a science mission (replay counts)' },
  { k: 'orbq', n: 5, ar: 'أجب 5 أسئلة من كرات العلم', en: 'Answer 5 science-orb questions' }
];
export const today = () => new Date().toLocaleDateString('en-CA');
const week = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); return d.toLocaleDateString('en-CA'); };
export function dailyState() {
  if (!S.daily || S.daily.d !== today()) { const n = Math.floor(Date.now() / 864e5); const w = S.daily && S.daily.w === week() ? { w: S.daily.w, km: S.daily.km, wdone: S.daily.wdone } : { w: week(), km: 0, wdone: false }; S.daily = Object.assign({ d: today(), t: [0, 1, 2].map((i) => ({ i: (n + i * 2) % POOL.length, v: 0, done: false, seen: [] })) }, w); save(); }
  return S.daily;
}
export const dailyList = () => dailyState().t.map((t) => Object.assign({ name: L(POOL[t.i].ar, POOL[t.i].en), n: POOL[t.i].n }, t));
export function daily(kind, amount, key) {
  const D = dailyState();
  if (kind === 'drive') { D.km += amount; if (!D.wdone && D.km >= 15000) { D.wdone = true; reward(300, 250, L('تحدي الأسبوع: 15 كم', 'Weekly: 15 km')); } }
  for (const t of D.t) { const p = POOL[t.i]; if (p.k !== kind || t.done) continue; if (key) { if (t.seen.includes(key)) continue; t.seen.push(key); } t.v += amount; if (t.v >= p.n) { t.done = true; reward(60, 50, L('مهمة يومية', 'Daily mission')); } }
  save();
}
/* أسئلة كرات العلم (من منهاج العلوم الأساسي) */
export const ORBQ = [
  [['ما رمز عنصر الصوديوم؟', 'Symbol of sodium?'], ['Na', 'So', 'S']],
  [['وحدة قياس القوة؟', 'Unit of force?'], [['نيوتن', 'Newton'], ['جول', 'Joule'], ['واط', 'Watt']]],
  [['العضو الذي يضخ الدم؟', 'Which organ pumps blood?'], [['القلب', 'Heart'], ['الرئة', 'Lung'], ['الكبد', 'Liver']]],
  [['أقرب كوكب إلى الشمس؟', 'Closest planet to the Sun?'], [['عطارد', 'Mercury'], ['الزهرة', 'Venus'], ['المريخ', 'Mars']]],
  [['تحوّل السائل إلى غاز يسمى:', 'Liquid turning to gas is:'], [['تبخراً', 'Evaporation'], ['تكاثفاً', 'Condensation'], ['انصهاراً', 'Melting']]],
  [['ما الصيغة الكيميائية للماء؟', 'Chemical formula of water?'], ['H₂O', 'CO₂', 'O₂']],
  [['الغاز الذي تمتصه النباتات في البناء الضوئي؟', 'Gas taken in for photosynthesis?'], [['ثاني أكسيد الكربون', 'Carbon dioxide'], ['الأكسجين', 'Oxygen'], ['النيتروجين', 'Nitrogen']]],
  [['لماذا نرى البرق قبل سماع الرعد؟', 'Why do we see lightning before hearing thunder?'], [['الضوء أسرع من الصوت', 'Light is faster than sound'], ['الصوت أسرع', 'Sound is faster'], ['يحدثان في وقتين مختلفين', 'They happen at different times']]],
  [['قيمة pH للمحلول المتعادل عند 25°C:', 'pH of a neutral solution at 25°C:'], ['7', '0', '14']],
  [['الطاقة المستمدة من الرياح طاقة:', 'Wind energy is:'], [['متجددة', 'Renewable'], ['أحفورية', 'Fossil'], ['نووية', 'Nuclear']]],
  [['الجسيم سالب الشحنة في الذرة:', 'Negative particle in the atom:'], [['الإلكترون', 'Electron'], ['البروتون', 'Proton'], ['النيوترون', 'Neutron']]],
  [['أخفض نقطة على اليابسة تقع عند:', 'Lowest point on land is at:'], [['البحر الميت', 'The Dead Sea'], ['وادي رم', 'Wadi Rum'], ['العقبة', 'Aqaba']]]
];
