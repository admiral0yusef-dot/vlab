/* كل الأصوات مولّدة داخل المتصفح (أصلية، بلا ملفات) */
import { S, clamp } from './core.js';
let bus, voiceG, crowdG, guideEnd = 0, ac, master, eng, engG, engF, ambG, rainG, musG, musTimer, step = 0, drive = false;
export function initAudio() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C(); master = ac.createGain(); master.connect(ac.destination); bus = ac.createGain(); bus.connect(master); voiceG = ac.createGain(); voiceG.connect(master); levels(S.sound);
  engF = ac.createBiquadFilter(); engF.type = 'lowpass'; engF.frequency.value = 300; engG = ac.createGain(); engG.gain.value = 0; engF.connect(engG); engG.connect(bus);
  eng = [ac.createOscillator(), ac.createOscillator()]; eng[0].type = 'sawtooth'; eng[1].type = 'square'; for (const o of eng) { o.connect(engF); o.start(); }
  const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = buf.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; }
  const noise = (type, f) => { const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; const g = ac.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(bus); s.start(); return g; };
  ambG = noise('lowpass', 500); rainG = noise('highpass', 900);
  musG = ac.createGain(); musG.gain.value = S.music ? 0.055 * S.vol.music : 0; musG.connect(master);
  musTimer = setInterval(music, 120);
  crowdG = ac.createGain(); crowdG.gain.value = 0; crowdG.connect(bus); load('crowd').then((b) => { if (!b) return; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.connect(crowdG); s.start(); });
}
function note(f, dur, type, vol, dest) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(vol, ac.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur); o.connect(g); g.connect(dest || bus); o.start(); o.stop(ac.currentTime + dur + 0.05); }
/* موسيقى تشويقية أصلية: طبل وبيس ولحن متصاعد على مقام صغير، تشتد أثناء القيادة */
let nextT = 0, hatBuf;
const CH = [[146.8, 174.6, 220], [116.5, 146.8, 174.6], [130.8, 164.8, 196], [110, 138.6, 164.8]], LEAD = [0, -1, 2, -1, 1, 2, -1, 0, 3, -1, 2, 1, -1, 2, 0, -1];
function tone(t, f, dur, type, vol, cut, slide) { const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur); fl.type = 'lowpass'; fl.frequency.value = cut || 6000; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(fl); fl.connect(g); g.connect(musG); o.start(t); o.stop(t + dur + 0.05); }
function hit(t, vol, dur, freq) { if (!hatBuf) { hatBuf = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate); const d = hatBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const n = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = hatBuf; fl.type = 'highpass'; fl.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); n.connect(fl); fl.connect(g); g.connect(musG); n.start(t); n.stop(t + dur + 0.02); }
function music() {
  if (!ac || !S.music || document.hidden || ac.state !== 'running') return;
  const s16 = 60 / 108 / 4; if (nextT < ac.currentTime) nextT = ac.currentTime + 0.05;
  while (nextT < ac.currentTime + 0.5) {
    const t = nextT, k = step % 16, bar = (step >> 4), ch = CH[(bar >> 1) % 4], part = (bar >> 3) % 2;
    if (k % 8 === 0 || (drive && k === 10)) tone(t, 120, 0.22, 'sine', 1.6, 0, 42);
    if (k === 4 || k === 12) { hit(t, 0.55, 0.16, 1500); tone(t, 190, 0.12, 'triangle', 0.5); }
    if (drive ? true : k % 2 === 0) hit(t, k % 4 === 2 ? 0.22 : 0.1, 0.045, 7000);
    if ([0, 3, 6, 8, 11, 14].includes(k)) tone(t, ch[0] / 2, s16 * 2.4, 'sawtooth', 0.55, 420);
    if (k === 0 && bar % 2 === 0) for (const f of ch) { tone(t, f, s16 * 31, 'sawtooth', 0.11, 900); tone(t, f * 1.006, s16 * 31, 'sawtooth', 0.11, 900); }
    if (part || drive) { const n = LEAD[k]; if (n >= 0) tone(t, n === 3 ? ch[0] * 4 : ch[n] * 2, s16 * 1.6, 'square', 0.13, 2600); }
    if (k === 14 && bar % 8 === 7) for (let i = 0; i < 4; i++) hit(t + i * s16 / 2, 0.3, 0.08, 2500);
    step++; nextT += s16;
  }
}
/* صوت المحرك حسب فئة المركبة: [تردد الخمول، ارتفاعه مع السرعة، قفزة الغيار، مدى الغيار، نسبة المذبذب الثاني، الفلتر، الشدة، موجة أولى، موجة ثانية] */
const ENG = {
  car: [42, 2, 45, 9, 0.5, 220, 0.07, 'sawtooth', 'square'],
  small: [52, 2.4, 60, 7, 0.5, 260, 0.06, 'sawtooth', 'square'],
  hybrid: [50, 3, 14, 16, 2, 200, 0.035, 'triangle', 'sine'],
  ev: [90, 22, 0, 9, 2.01, 420, 0.025, 'sine', 'triangle'],
  sport: [66, 3.6, 110, 12, 1.5, 420, 0.085, 'sawtooth', 'sawtooth'],
  v8: [34, 1.4, 62, 13, 0.51, 190, 0.11, 'sawtooth', 'square'],
  diesel: [30, 1.5, 24, 6, 0.26, 150, 0.12, 'square', 'square']
};
const ENG_OF = { prius: 'hybrid', lc70: 'diesel', cyber: 'ev', p911: 'sport', ev: 'ev', evx: 'ev', evpick: 'ev', hybrid: 'hybrid', hatch: 'small', sport: 'sport', race: 'sport', super: 'sport', muscle: 'v8', box4: 'v8', bigsuv: 'v8', coaster: 'diesel', citybus: 'diesel', tank: 'diesel', x4: 'v8', pickup: 'diesel' };
let engKind = '';
export function engine(on, speed, throttle, type) {
  if (!ac) return; drive = on && Math.abs(speed) > 2; const t = ac.currentTime, sp = Math.abs(speed), k = ENG_OF[type] || 'car', [idle, rise, jump, span, ratio, cut, gain, w1, w2] = ENG[k], gear = (sp % span) / span;
  if (k !== engKind) { engKind = k; eng[0].type = w1; eng[1].type = w2; }
  const f = idle + sp * rise + gear * jump;
  eng[0].frequency.setTargetAtTime(f, t, 0.05); eng[1].frequency.setTargetAtTime(f * ratio, t, 0.05);
  engF.frequency.setTargetAtTime(cut + sp * 14 + (throttle ? 250 : 0), t, 0.1); engG.gain.setTargetAtTime(on ? gain + (throttle ? 0.03 : 0) : 0, t, 0.1);
}
export function ambience(city, rain) { if (!ac) return; ambG.gain.setTargetAtTime(clamp(city, 0, 1) * 0.05, ac.currentTime, 0.5); rainG.gain.setTargetAtTime(rain * 0.16, ac.currentTime, 0.5); }
export const sfxHook = { fn: null };
export function sfx(k) {
  if (sfxHook.fn) sfxHook.fn(k);
  if (!ac || !S.sound) return;
  const seq = { ok: [[660, 0], [880, 90]], bad: [[220, 0], [160, 110]], win: [[523, 0], [659, 110], [784, 220], [1047, 330]], coin: [[988, 0], [1319, 70]], click: [[520, 0]], horn: [[392, 0], [330, 0]], door: [[300, 0], [450, 80]], drop: [[900, 0]], fizz: [[2400, 0], [2900, 60], [2200, 120]] }[k] || [];
  for (const [f, d] of seq) setTimeout(() => note(f, k === 'horn' ? 0.4 : 0.22, k === 'bad' || k === 'horn' ? 'square' : 'sine', k === 'horn' ? 0.12 : 0.18), d);
}
const levels = (on) => { master.gain.value = on ? 0.8 * S.vol.master : 0; bus.gain.value = S.vol.sfx; voiceG.gain.value = S.vol.voice; };
export function setSound(s, m) { if (!ac) return; levels(s); musG.gain.value = m ? 0.055 * S.vol.music * duck : 0; }
/* الراديو يُسكت موسيقى اللعبة، وبين المحطات تشويش */
let duck = 1, hissG = null;
export function musicDuck(k) { if (duck === k) return; duck = k; if (ac && musG) musG.gain.setTargetAtTime(S.music ? 0.055 * S.vol.music * k : 0, ac.currentTime, 0.2); }
export function radioNoise(v) {
  if (!ac) return;
  if (!hissG) {
    if (!v) return;
    const buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.002 ? 3 : 0.6) * (0.7 + 0.3 * Math.sin(i / 3000));
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = buf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.4; hissG = ac.createGain(); hissG.gain.value = 0; s.connect(f); f.connect(hissG); hissG.connect(bus); s.start();
  }
  hissG.gain.setTargetAtTime(v, ac.currentTime, 0.05);
}
export function speak(text) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = S.lang === 'en' ? 'en-US' : 'ar-JO'; speechSynthesis.speak(u); } catch (e) {} }

/* ---------- تسجيلات الأستاذ يوسف وأصوات الشارع ---------- */
const clips = {};
function load(id) { if (!clips[id]) clips[id] = fetch('audio/' + id + '.mp3').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => ac.decodeAudioData(b)).catch(() => null); return clips[id]; }
/* قراءة النصوص بصوت مسجَّل؛ صوت الهاتف احتياط فقط إن كان فيه صوت عربي (وإلا يقرأ الكلمات الإنجليزية وحدها) */
const hasAr = () => { try { return speechSynthesis.getVoices().some((v) => /^ar/i.test(v.lang)); } catch (e) { return false; } };
export function narrate(btn, ids, text) {
  if (!btn) return; btn.hidden = true;
  const tts = () => { if (S.lang === 'en' || hasAr()) { btn.hidden = false; btn.onclick = () => speak(text); } };
  if (S.lang !== 'ar' || !ac || !ids.length) return tts();
  (async () => { for (const id of ids) if (await load(id)) { btn.hidden = false; btn.onclick = () => { if (!S.sound) S.sound = true; voice(id, 1, 0, true); }; return; } tts(); })();
}
export async function playFirst(ids) { if (!ac) return; for (const id of ids) if (await load(id)) return voice(id, 1, 0, true); }
/* نبرة لكل عبارة شارع (المرشد بصوته الأصلي) حتى لا تبدو كل الأصوات لشخص واحد */
const PITCH = { s: [1.24, 0.82, 1.12, 0.9, 1.32, 0.78, 1.18, 0.86, 1.06, 0.94], b: [0.8, 1.16, 0.9, 1.27, 1.0, 0.85], d: [0.86, 1.14, 0.79, 1.22, 0.93, 1.07] };
/* عبارات المواقف: طبقة عشوائية حتى تبدو لأكثر من شخص */
const ANY = [0.82, 0.9, 1, 1.1, 1.2];
function timbre(s, to, id) { const [k, n] = id.split('-'), p = /^[guhtcxq]$/.test(k) ? (k === 'q' ? 1.08 : ANY[Math.random() * ANY.length | 0]) : PITCH[k] && PITCH[k][n - 1]; if (!p) return s.connect(to); s.playbackRate.value = p * (0.97 + Math.random() * 0.06); const f = ac.createBiquadFilter(); f.type = 'peaking'; f.Q.value = 0.8; f.frequency.value = p > 1 ? 2600 : 320; f.gain.value = 7; s.connect(f); f.connect(to); }
/* رد فعل الشارع: عبارة من المجموعة غير التي انقالت قريباً، وبين العبارة والتي بعدها ثلاث ثوانٍ */
const said = {}; let talkEnd = 0;
export function line(ids, vol, pan, delay) {
  if (!ac || !S.sound || S.lang !== 'ar') return false; const now = performance.now() / 1000; if (now < talkEnd) return false;
  const free = ids.filter((i) => !said[i] || now - said[i] > 25); if (!free.length) return false;
  const id = free[Math.random() * free.length | 0]; said[id] = now; talkEnd = now + 3 + (delay || 0) / 1000; setTimeout(() => voice(id, vol === undefined ? 1 : vol, pan), delay || 0); return true;
}
/* guide: صوت المرشد، يخفض الموسيقى ولا يتداخل مع نفسه */
let guide = null;
export function voice(id, vol, pan, isGuide) {
  if (!ac || !S.sound) return; if (!isGuide && ac.currentTime < guideEnd) return;
  load(id).then((b) => { if (!b || !S.sound) return; const t = ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = (vol === undefined ? 1 : vol) * 1.1; timbre(s, g, id); let end = g; if (ac.createStereoPanner) { end = ac.createStereoPanner(); end.pan.value = clamp(pan || 0, -0.9, 0.9); g.connect(end); } end.connect(voiceG);
    if (isGuide) { if (guide) try { guide.stop(); } catch (e) {} guide = s; guideEnd = t + b.duration; if (S.music) { musG.gain.cancelScheduledValues(t); musG.gain.setTargetAtTime(0.035 * S.vol.music * duck, t, 0.08); musG.gain.setTargetAtTime(0.13 * S.vol.music * duck, guideEnd, 0.4); } }
    s.start(); });
}
export function crowd(v) { if (crowdG) crowdG.gain.setTargetAtTime(clamp(v, 0, 1) * 0.5, ac.currentTime, 0.8); }
let nz = null;
function burst(freq, q, dur, vol, pan, type, at) { if (!ac || !S.sound) return; if (!nz) { nz = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = (at || ac.currentTime), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nz; f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(bus); s.start(t, Math.random() * 0.6); s.stop(t + dur + 0.02); void pan; }
/* خطوة حذاء: كعب ثم مقدمة، تختلف حسب الأرض */
export function footstep(run, soft) { if (!ac) return; const v = run ? 0.5 : 0.3, k = 0.9 + Math.random() * 0.2, t = ac.currentTime; if (soft) { burst(900 * k, 0.7, 0.09, v * 0.6, 0, 'bandpass'); burst(2400 * k, 0.5, 0.07, v * 0.25, 0, 'bandpass', t + 0.03); } else { burst(210 * k, 1.2, 0.07, v * 1.6, 0, 'bandpass'); burst(1500 * k, 1.4, 0.035, v * 0.7, 0, 'bandpass'); burst(2600 * k, 0.8, 0.03, v * 0.22, 0, 'bandpass', t + 0.055); } }
export function skid(v) { burst(1250, 5, 0.22, 0.12 * v, 0, 'bandpass'); }
/* صدمة: ارتطام، صليل معدن، وتكسّر زجاج إذا كانت قوية. k من 0 إلى 1 */
function clank(t, f, v) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.18); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07 * v + 0.008, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.22); }
export function impact(k, kind) {
  if (!ac || !S.sound) return; const t = ac.currentTime, v = clamp(k, 0, 1), soft = kind === 'tree' || kind === 'prop';
  burst(85 + Math.random() * 50, 0.7, 0.24 + v * 0.34, 0.45 + v * 1.2, 0, 'lowpass');
  burst(soft ? 520 : 1350, 0.8, 0.09 + v * 0.13, 0.22 + v * 0.55);
  if (!soft) for (let i = 0; i < 3; i++) clank(t + i * 0.014, 160 + Math.random() * 540, v);
  if (v > 0.4) for (let i = 0; i < 10 * v; i++) burst(3500 + Math.random() * 4200, 8, 0.05, 0.16 * v, 0, 'bandpass', t + 0.03 + Math.random() * 0.34);
}
export function scrape(v) { burst(2500 + Math.random() * 1100, 3, 0.09, 0.1 * v); }
/* صافرة الشرطة: نغمتان بالتناوب */
let sir = null;
export function siren(vol) {
  if (!ac) return;
  if (!sir) {
    if (!vol) return;
    const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = 780; lfo.type = 'square'; lfo.frequency.value = 1.5; lg.gain.value = 180; lfo.connect(lg); lg.connect(o.frequency); f.type = 'lowpass'; f.frequency.value = 2100; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(bus); o.start(); lfo.start(); sir = { g, o, lfo };
  }
  sir.g.gain.setTargetAtTime(S.sound ? vol * 0.08 : 0, ac.currentTime, 0.12);
  if (!vol) { const x = sir; sir = null; setTimeout(() => { try { x.o.stop(); x.lfo.stop(); } catch (e) {} }, 700); }
}
export function crash() { burst(140, 0.8, 0.35, 1.2, 0, 'lowpass'); burst(2200, 0.6, 0.18, 0.35, 0, 'bandpass'); }
/* زامور بعيد، عصفور، صرصور ليل */
export function farHorn(v) { if (!ac || !S.sound) return; return carHorn(['sedan', 'sedan', 'taxi', 'suv', 'hybrid', 'coaster', 'citybus'][Math.random() * 7 | 0], v * 0.3); const f = 330 + Math.random() * 130, n = Math.random() < 0.5 ? 2 : 1; for (let i = 0; i < n; i++) setTimeout(() => { note(f, 0.22, 'square', 0.035 * v); note(f * 1.25, 0.22, 'square', 0.03 * v); }, i * 260); }
export function bird(v) { if (!ac || !S.sound) return; const n = 2 + (Math.random() * 4 | 0), f = 2600 + Math.random() * 1700; for (let i = 0; i < n; i++) { const t = ac.currentTime + i * 0.13, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (1.1 + Math.random() * 0.35), t + 0.05); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.1); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05 * v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.13); } }
export function cricket() { if (!ac || !S.sound) return; for (let i = 0; i < 5; i++) { const t = ac.currentTime + i * 0.06, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = 4300; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.014, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.05); } }

/* ---------- أصوات الأماكن ---------- */
/* جرس كنيسة: ثلاث دقّات بنغمات الجرس المعدني */
export function bell(v) {
  if (!ac || !S.sound) return;
  for (let k = 0; k < 3; k++) { const t = ac.currentTime + k * 1.5; for (const [r, a, d] of [[1, 1, 2.6], [2, 0.55, 1.8], [2.4, 0.4, 1.3], [3, 0.25, 1], [4.2, 0.18, 0.6]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 330 * r; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09 * a * v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(bus); o.start(t); o.stop(t + d + 0.1); } }
}
/* محرك الباص: هدير منخفض يعلو كلما اقتربت منه */
let bi = null;
export function busIdle(v, pan) {
  if (!ac) return;
  if (!bi) {
    if (!v) return;
    const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
    o.type = 'sawtooth'; o.frequency.value = 52; lfo.frequency.value = 11; lg.gain.value = 7; lfo.connect(lg); lg.connect(o.frequency); f.type = 'lowpass'; f.frequency.value = 190; g.gain.value = 0;
    o.connect(f); f.connect(g); if (p) { g.connect(p); p.connect(bus); } else g.connect(bus); o.start(); lfo.start(); bi = { g, p };
  }
  bi.g.gain.setTargetAtTime(S.sound ? v * 0.22 : 0, ac.currentTime, 0.25); if (bi.p) bi.p.pan.setTargetAtTime(pan, ac.currentTime, 0.2);
}
/* زمور حسب فئة المركبة: [ترددات النغمات المتزامنة، نوع الموجة، المدة، فتحة المرشّح، الشدة] */
const HORNS = {
  car: [[420, 505], 'sawtooth', 0.55, 2600, 0.11],
  small: [[470, 588], 'sawtooth', 0.42, 3000, 0.09],
  sport: [[440, 554, 660], 'sawtooth', 0.45, 3600, 0.085],
  suv: [[335, 420], 'sawtooth', 0.65, 2200, 0.13],
  ev: [[520, 652], 'triangle', 0.5, 3200, 0.2],
  coaster: [[277, 349, 415], 'sawtooth', 0.5, 2000, 0.12],
  bus: [[155, 185, 233], 'sawtooth', 1.05, 1300, 0.16],
  tank: [[110, 139], 'square', 0.9, 900, 0.14]
};
const HORN_OF = { prius: 'ev', lc70: 'suv', cyber: 'ev', p911: 'sport', ev: 'ev', evx: 'ev', hybrid: 'ev', hatch: 'small', sedan: 'car', taxi: 'car', servees: 'car', police: 'car', lux: 'suv', suv: 'suv', x4: 'suv', bigsuv: 'suv', rover: 'suv', box4: 'suv', pickup: 'suv', evpick: 'ev', van: 'suv', ambulance: 'suv', rescue: 'suv', sport: 'sport', race: 'sport', super: 'sport', muscle: 'sport', coaster: 'coaster', citybus: 'bus', tank: 'tank' };
export function carHorn(type, v = 1) {
  if (!ac || !S.sound) return; const kind = HORN_OF[type] || 'car', [fs, wave, dur, cut, gain] = HORNS[kind], t = ac.currentTime;
  const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 1.4; f.connect(g); g.connect(bus);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain * v, t + (kind === 'bus' ? 0.07 : 0.02)); g.gain.setValueAtTime(gain * v, t + dur); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
  for (const hz of fs) for (const d of [-4, 4]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = wave; o.frequency.value = hz; o.detune.value = d; og.gain.value = 1 / fs.length; o.connect(og); og.connect(f); o.start(t); o.stop(t + dur + 0.15); }
  if (kind === 'coaster') setTimeout(() => carHorn('sedan', v * 0.8), (dur + 0.1) * 1000); /* تزمير الكوستر المزدوج */
}
export function taxiBeep(v) { if (!ac || !S.sound) return; for (let i = 0; i < 2; i++) setTimeout(() => note(470, 0.14, 'square', 0.06 * v), i * 210); }
export function adhan(v) { voice('adhan', v, 0, true); }
