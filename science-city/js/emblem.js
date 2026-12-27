/* شارة خاصة لكل مبنى ومعلم: رسوم أصلية من إنتاج اللعبة (ليست شعارات تجارية). النوع من الاسم، واللون ثابت لكل اسم */
const KINDS = [
  ['mosque', /مسجد|جامع\b|Mosque/i], ['church', /كنيسة|كاتدرائية|Church|Cathedral/i], ['hospital', /مستشفى|السرطان|الطبي|Hospital|Medical|Cancer/i],
  ['theatre', /المدرج|الأوديون|مسرح|Theat|Odeon/i], ['ruin', /معبد|القصر الأموي|سبيل|القلعة|Temple|Citadel|Nymph|Umayyad/i],
  ['museum', /متحف|Museum/i], ['uni', /جامعة|مدرسة|كلية|University|College|School/i], ['park', /حديقة|حدائق|غابة|Park|Garden/i],
  ['hotel', /فندق|Hotel|Rotana|Royal|Seasons|Kempinski|Marriott|Hyatt|Regency|Sheraton|Intercontinental|Fairmont|St\.? Regis|روتانا|ريجنسي|ماريوت/i],
  ['mall', /مول|سيتي|جاليريا|سوق|أفنيو|Mall|Souq|Galleria|Avenue|Boulevard|البوليفارد/i], ['bus', /مجمع|محطة|باص|Terminal|Station|Bus/i],
  ['palace', /قصر|الديوان|مجلس|وزارة|محكمة|أمانة|البنك المركزي|Court|Palace|Ministry|Parliament/i], ['sport', /ستاد|المدينة الرياضية|نادي|Stadium|Sports|Club/i],
  ['flag', /علم|Flag|الشهيد|Martyr/i], ['square', /ساحة|دوار|Plaza|Square|Circle/i], ['air', /مطار|Airport/i], ['tower', /برج|أبراج|Tower|Gate|بوابة/i],
];
const COLORS = ['#0f4f87', '#0b6b4f', '#7c2d12', '#6b1d1d', '#3b2f6b', '#14532d', '#8a5a12', '#1c2a44', '#0e7490', '#7a1f4e'];
export const kindOf = (name) => { for (const [k, r] of KINDS) if (r.test(name)) return k; return 'place'; };
const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
export function drawEmblem(g, x, y, r, name) {
  const k = kindOf(name), h = hash(name), col = k === 'hospital' ? '#b3202a' : k === 'park' ? '#1f6b34' : COLORS[h % COLORS.length];
  g.save(); g.translate(x, y); g.scale(r / 50, r / 50); g.lineJoin = 'round'; g.lineCap = 'round';
  /* الإطار: لكل اسم شكل (دائرة أو درع أو معيّن مدوّر) */
  g.beginPath();
  if (h % 3 === 0) g.arc(0, 0, 48, 0, 7); else if (h % 3 === 1) g.roundRect(-46, -46, 92, 92, 22); else { g.moveTo(-44, -44); g.lineTo(44, -44); g.lineTo(44, 8); g.quadraticCurveTo(40, 36, 0, 50); g.quadraticCurveTo(-40, 36, -44, 8); g.closePath(); }
  g.fillStyle = col; g.fill(); g.lineWidth = 5; g.strokeStyle = '#f1d58a'; g.stroke();
  g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 6;
  const P = (pts, close = true) => { g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); if (close) { g.closePath(); g.fill(); } else g.stroke(); };
  const R = (a, b, w, d) => g.fillRect(a, b, w, d), C = (a, b, rr) => { g.beginPath(); g.arc(a, b, rr, 0, 7); g.fill(); };
  if (k === 'mosque') { g.beginPath(); g.arc(-6, 8, 18, Math.PI, 0); g.quadraticCurveTo(0, -18, -6, -20); g.quadraticCurveTo(-12, -18, -24, 8); g.fill(); R(-26, 8, 40, 20); R(20, -22, 7, 50); P([[20, -22], [23.5, -34], [27, -22]]); g.fillStyle = col; C(-6, 22, 6); R(-12, 22, 12, 7); }
  else if (k === 'church') { R(-4, -30, 8, 22); R(-11, -24, 22, 7); P([[-22, 4], [0, -10], [22, 4]]); R(-18, 4, 36, 24); g.fillStyle = col; C(0, 18, 6); R(-6, 18, 12, 11); }
  else if (k === 'hospital') { R(-9, -28, 18, 56); R(-28, -9, 56, 18); }
  else if (k === 'theatre') { for (const rr of [30, 21, 12]) { g.beginPath(); g.arc(0, 14, rr, Math.PI, 0); g.lineWidth = 5; g.stroke(); } R(-32, 20, 64, 7); }
  else if (k === 'ruin') { P([[-30, -14], [0, -30], [30, -14]]); R(-30, -14, 60, 6); for (const a of [-24, -8, 8, 24]) R(a - 3.5, -6, 7, 28); R(-30, 23, 60, 6); }
  else if (k === 'museum') { P([[-30, -12], [0, -30], [30, -12]]); for (const a of [-20, -5, 10]) R(a, -8, 10, 30); R(-32, 24, 64, 7); }
  else if (k === 'uni') { P([[-32, -10], [0, -24], [32, -10], [0, 4]]); g.beginPath(); g.moveTo(-18, 0); g.quadraticCurveTo(0, 16, 18, 0); g.lineTo(18, 16); g.quadraticCurveTo(0, 30, -18, 16); g.fill(); R(24, -8, 4, 24); C(26, 20, 5); }
  else if (k === 'park') { C(0, -12, 17); C(-13, 0, 13); C(13, 0, 13); R(-4, 4, 8, 24); R(-24, 26, 48, 5); }
  else if (k === 'hotel') { const star = (a, b, rr) => P(Array.from({ length: 10 }, (_, i) => { const q = i * 0.6283 - 1.5708, m = i % 2 ? rr * 0.45 : rr; return [a + Math.cos(q) * m, b + Math.sin(q) * m]; })); star(0, -22, 10); R(-20, -8, 40, 36); g.fillStyle = col; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R(-13 + i * 10, -2 + j * 9, 6, 5); }
  else if (k === 'mall') { g.beginPath(); g.arc(0, -10, 12, Math.PI, 0); g.stroke(); P([[-24, -10], [24, -10], [29, 30], [-29, 30]]); g.fillStyle = col; g.font = '800 26px Cairo, Tahoma'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name.replace(/^ال/, '').trim()[0] || '', 0, 12); }
  else if (k === 'bus') { g.beginPath(); g.roundRect(-28, -24, 56, 44, 9); g.fill(); g.fillStyle = col; R(-22, -17, 20, 16); R(2, -17, 20, 16); C(-16, 10, 4); C(16, 10, 4); g.fillStyle = '#fff'; R(-22, 20, 10, 10); R(12, 20, 10, 10); }
  else if (k === 'palace') { P([[-30, 16], [-30, -18], [-15, -4], [0, -26], [15, -4], [30, -18], [30, 16]]); R(-30, 21, 60, 8); }
  else if (k === 'sport') { g.beginPath(); g.arc(0, 0, 26, 0, 7); g.stroke(); P([[0, -11], [11, -3], [7, 10], [-7, 10], [-11, -3]]); }
  else if (k === 'flag') { R(-24, -30, 5, 60); P([[-19, -28], [28, -22], [-19, 0]]); }
  else if (k === 'square') { R(-28, 16, 56, 9); R(-18, 6, 36, 8); R(-4, -10, 8, 18); g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(s * 14, -34, s * 24, -2); g.stroke(); } C(0, -26, 5); }
  else if (k === 'air') { P([[0, -32], [6, -10], [32, 6], [32, 12], [6, 4], [4, 22], [13, 29], [13, 33], [0, 29], [-13, 33], [-13, 29], [-4, 22], [-6, 4], [-32, 12], [-32, 6], [-6, -10]]); }
  else if (k === 'tower') { P([[-13, 30], [-8, -20], [0, -32], [8, -20], [13, 30]]); g.fillStyle = col; for (let j = 0; j < 5; j++) R(-7, -16 + j * 9, 14, 3.5); }
  else { g.beginPath(); g.arc(0, -8, 20, Math.PI * 0.8, Math.PI * 0.2); g.lineTo(0, 32); g.fill(); g.fillStyle = col; C(0, -8, 8); }
  g.restore();
}
