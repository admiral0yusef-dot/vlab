/* كل الأصوات مولّدة داخل المتصفح (أصلية، بلا ملفات) */
import { S, clamp } from './core.js';
import { createMotors } from './motors.js';
import { createEngines } from './enginesound.js';
let motors, bus, voiceG, crowdG, guideEnd = 0, ac, master, ambG, rainG, musG, musTimer, step = 0, drive = false;
export function initAudio() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C(); master = ac.createGain(); master.connect(ac.destination); bus = ac.createGain(); bus.connect(master); voiceG = ac.createGain(); voiceG.connect(master); levels(S.sound);
  motors = createMotors(ac, bus);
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
/* محركات ومشهد صوتي: enginesound.js (عيّنات CC0 من audio/sfx/CREDITS.md) */
let eng2 = null;
const engines = () => eng2 || (ac ? (eng2 = createEngines(ac, bus, load)) : null);
export const engineInfo = () => (eng2 ? eng2.info : null);
export const engineCam = (mode) => { inCab = mode === 2; if (eng2) eng2.camera(mode); };
export const trafficSound = (list, moving, vol, max) => { const e = engines(); if (e && S.sound) e.traffic(list, moving, vol, max, inCab); else if (e) e.traffic([], 0, 0, max); };
export const airBrakeSound = (v, pan) => { if (eng2 && S.sound && v > 0) eng2.airBrake(v, pan); };
let inCab = false;
/* التفحيط: صرير عجلات مستمر + محرك يزأر عالي الدورات */
let sq = null, rev = 0;
export function drifting(slip, speed, load) {
  if (!ac) return; const t = ac.currentTime, on = slip > 0.02;
  rev += (clamp(load || 0, 0, 1) - rev) * 0.12; /* دورات المحرك من الحمل الفعلي */
  if (!sq) {
    if (!on) return;
    const len = ac.sampleRate, b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const g = ac.createGain(); g.gain.value = 0; g.connect(bus);
    const n = ac.createBufferSource(); n.buffer = b; n.loop = true;
    const f = [[1050, 14, 1.3], [1720, 18, 0.9], [2650, 9, 0.35]].map(([hz, q, k]) => { const fl = ac.createBiquadFilter(), w = ac.createGain(); fl.type = 'bandpass'; fl.frequency.value = hz; fl.Q.value = q; w.gain.value = k; n.connect(fl); fl.connect(w); w.connect(g); return fl; });
    const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 880; og.gain.value = 0.05; o.connect(og); og.connect(g);
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 9; lg.gain.value = 70; lfo.connect(lg); lg.connect(o.frequency); for (const fl of f) lg.connect(fl.frequency);
    /* احتكاك الإطار بالإسفلت: هدير منخفض تحت الصرير */
    const lp = ac.createBiquadFilter(), rg = ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = 420; rg.gain.value = 0; n.connect(lp); lp.connect(rg); rg.connect(bus);
    n.start(); o.start(); lfo.start(); sq = { g, f, o, rg, lp };
  }
  /* الحدة والنبرة من شدة الانزلاق والسرعة */
  const fast = clamp(speed / 28, 0, 1), tone = 0.82 + slip * 0.24 + fast * 0.12;
  [1050, 1720, 2650].forEach((hz, i) => sq.f[i].frequency.setTargetAtTime(hz * tone, t, 0.08)); sq.o.frequency.setTargetAtTime(880 * tone, t, 0.08);
  sq.g.gain.setTargetAtTime(on ? clamp(0.03 + slip * 0.34, 0, 0.36) * clamp(speed / 7, 0.4, 1) : 0, t, on ? 0.06 : 0.14);
  sq.lp.frequency.setTargetAtTime(260 + speed * 14, t, 0.1); sq.rg.gain.setTargetAtTime(on ? clamp(slip * 0.22 + fast * 0.06, 0, 0.26) : 0, t, on ? 0.06 : 0.16);
}
const OWN = { race: 'race', tank: 'tank', plane: 'plane', jet: 'jet' };
export function engine(on, speed, throttle, type, top) {
  if (!ac) return; if (!on) { rev = 0; drifting(0, 0, false); } drive = on && Math.abs(speed) > 2; const t = ac.currentTime, sp = Math.abs(speed), own = OWN[type];
  motors(on && own ? own : null, sp + rev * 14, throttle, t);
  const e = engines(); if (e) e.player(on && !own, sp, throttle, type, top, rev);
}
export function ambience(city, rain) { if (!ac) return; ambG.gain.setTargetAtTime(clamp(city, 0, 1) * 0.05, ac.currentTime, 0.5); rainG.gain.setTargetAtTime(rain * 0.16, ac.currentTime, 0.5); }
export const sfxHook = { fn: null };
export function sfx(k) {
  if (sfxHook.fn) sfxHook.fn(k);
  if (!ac || !S.sound) return;
  const seq = { ok: [[660, 0], [880, 90]], bad: [[220, 0], [160, 110]], win: [[523, 0], [659, 110], [784, 220], [1047, 330]], coin: [[988, 0], [1319, 70]], click: [[520, 0]], horn: [], door: [[300, 0], [450, 80]], drop: [[900, 0]], fizz: [[2400, 0], [2900, 60], [2200, 120]] }[k] || [];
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
function load(id) { if (!clips[id]) clips[id] = fetch('audio/' + id + (id.startsWith('sfx/') ? '.wav' : '.mp3')).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => ac.decodeAudioData(b)).catch(() => null); return clips[id]; }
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
/* أصوات الناس القريبين: كل الإعدادات هنا (المسافات بالمتر، والوقت بالثانية) */
export const NPC_VOICE = { RADIUS: 10, MAX_DISTANCE: 18, MAX_VOICES: 2, COOLDOWN: [10, 22], SPEAKER_COOLDOWN: 150, VOLUME: 0.55 };
const live = [], ear = { x: 0, z: 0, k: 1 };
const far = (at) => Math.hypot(at.x - ear.x, at.z - ear.z);
const fade = (d) => { const a = NPC_VOICE.RADIUS * 0.45, t = clamp((NPC_VOICE.MAX_DISTANCE - d) / (NPC_VOICE.MAX_DISTANCE - a), 0, 1); return t * t * (3 - 2 * t); };
const level = (v, i) => v.base * fade(far(v.at)) * ear.k * (i ? 0.45 : 1) * (ac.currentTime < guideEnd ? 0.4 : 1); /* الأقرب أولاً، والثاني أخفض */
const drop = (v) => { const i = live.indexOf(v); if (i >= 0) live.splice(i, 1); };
export const npcBusy = () => live.length;
export const npcCooldown = () => NPC_VOICE.COOLDOWN[0] + Math.random() * (NPC_VOICE.COOLDOWN[1] - NPC_VOICE.COOLDOWN[0]);
export function npcStop() { for (const v of live.splice(0)) try { v.s.stop(); } catch (e) {} }
/* كل إطار: يعلو الصوت ويخفت حسب المسافة، ويتوقف إذا بعدت */
export function npcListen(x, z, k) {
  ear.x = x; ear.z = z; ear.k = k; if (!ac || !live.length) return;
  live.sort((p, q) => far(p.at) - far(q.at));
  for (let i = live.length - 1; i >= 0; i--) { const v = live[i]; if (far(v.at) > NPC_VOICE.MAX_DISTANCE) { v.g.gain.setTargetAtTime(0, ac.currentTime, 0.08); try { v.s.stop(ac.currentTime + 0.3); } catch (e) {} live.splice(i, 1); } else v.g.gain.setTargetAtTime(level(v, i), ac.currentTime, 0.15); }
}
export function line(ids, vol, pan, delay, at) {
  if (!ac || !S.sound || S.lang !== 'ar') return false; if (at && (live.length >= NPC_VOICE.MAX_VOICES || far(at) > NPC_VOICE.MAX_DISTANCE)) return false; const now = performance.now() / 1000; if (now < talkEnd) return false;
  const free = ids.filter((i) => !said[i] || now - said[i] > 25); if (!free.length) return false;
  const id = free[Math.random() * free.length | 0]; said[id] = now; talkEnd = now + 3 + (delay || 0) / 1000; setTimeout(() => voice(id, vol === undefined ? 1 : vol, pan, false, at), delay || 0); return true;
}
/* guide: صوت المرشد، يخفض الموسيقى ولا يتداخل مع نفسه */
let guide = null;
export function voice(id, vol, pan, isGuide, at) {
  if (!ac || !S.sound) return; if (!isGuide && ac.currentTime < guideEnd) return;
  load(id).then((b) => { if (!b || !S.sound || (at && (live.length >= NPC_VOICE.MAX_VOICES || far(at) > NPC_VOICE.MAX_DISTANCE))) return; const t = ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = (vol === undefined ? 1 : vol) * 1.1; timbre(s, g, id); let end = g; if (ac.createStereoPanner) { end = ac.createStereoPanner(); end.pan.value = clamp(pan || 0, -0.9, 0.9); g.connect(end); } end.connect(voiceG);
    if (isGuide) { if (guide) try { guide.stop(); } catch (e) {} guide = s; s.clip = id; guideEnd = t + b.duration; if (S.music) { musG.gain.cancelScheduledValues(t); musG.gain.setTargetAtTime(0.035 * S.vol.music * duck, t, 0.08); musG.gain.setTargetAtTime(0.13 * S.vol.music * duck, guideEnd, 0.4); } }
    if (at) { const v = { s, g, at, base: NPC_VOICE.VOLUME * 1.1 }; g.gain.value = 0; g.gain.setTargetAtTime(level(v, live.length), t, 0.25); live.push(v); s.onended = () => drop(v); }
    s.start(); if (!isGuide) talkEnd = Math.max(talkEnd, performance.now() / 1000 + b.duration / s.playbackRate.value); }); /* لا يركب كلام على كلام */
}
/* يقطع تسجيلاً شغالاً (مثلاً لما يبعد الزائر) ويرجّع الموسيقى */
export function hush(id) { if (!guide || guide.clip !== id || ac.currentTime >= guideEnd) return; try { guide.stop(); } catch (e) {} guide = null; guideEnd = 0; if (S.music) { musG.gain.cancelScheduledValues(ac.currentTime); musG.gain.setTargetAtTime(0.13 * S.vol.music * duck, ac.currentTime, 0.4); } }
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
/* صافرة الشرطة (من صنعنا): عواء طويل ثم سريع متقطع ثم نغمتان، تتبدّل وحدها */
let sir = null;
const SIR = [['triangle', 0.24, 420, 1040, 5.5], ['triangle', 3.3, 420, 1040, 3], ['square', 0.95, 160, 800, 3]]; /* شكل الموجة، السرعة، المدى، الوسط، المدة */
export function siren(vol) {
  if (!ac) return;
  if (!sir) {
    if (!vol) return;
    const o = ac.createOscillator(), o2 = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), pk = ac.createBiquadFilter(), f = ac.createBiquadFilter();
    o.type = 'sawtooth'; o2.type = 'square'; o2.detune.value = 9; lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    pk.type = 'peaking'; pk.frequency.value = 1250; pk.Q.value = 1.1; pk.gain.value = 9; f.type = 'lowpass'; f.frequency.value = 3200; g.gain.value = 0;
    o.connect(pk); o2.connect(pk); pk.connect(f); f.connect(g); g.connect(bus); o.start(); o2.start(); lfo.start(); sir = { g, o, o2, lfo, lg, mode: -1, next: 0 };
  }
  const t = ac.currentTime;
  if (t >= sir.next) { const m = (sir.mode + 1) % SIR.length, [type, rate, depth, mid, dur] = SIR[m]; sir.mode = m; sir.next = t + dur; sir.lfo.type = type; sir.lfo.frequency.setValueAtTime(rate, t); sir.lg.gain.setValueAtTime(depth, t); sir.o.frequency.setValueAtTime(mid, t); sir.o2.frequency.setValueAtTime(mid, t); }
  sir.g.gain.setTargetAtTime(S.sound ? vol * 0.045 : 0, t, 0.12);
  if (!vol) { const x = sir; sir = null; setTimeout(() => { try { x.o.stop(); x.o2.stop(); x.lfo.stop(); } catch (e) {} }, 700); }
}
/* بوق الشرطة الغليظ: دفعتان */
/* فرقعة ألعاب نارية: دويّ بعيد ثم طقطقة */
export function fireworkSound(v) { if (!ac || !S.sound) return; burst(110, 0.7, 0.5, 0.9 * v, 0, 'lowpass'); for (let i = 0; i < 5; i++) burst(2400 + Math.random() * 2200, 2, 0.05, 0.16 * v, 0, 'bandpass', ac.currentTime + 0.12 + i * 0.07 + Math.random() * 0.05); }
export function airHorn(v) {
  if (!ac || !S.sound) return;
  for (const [at, d] of [[0, 0.16], [0.24, 0.55]]) for (const fr of [311, 392, 466]) { const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = fr; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06 * v, t + 0.02); g.gain.setValueAtTime(0.06 * v, t + d - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(bus); o.start(t); o.stop(t + d + 0.02); }
}
/* نداء الشرطي بمكبّر الصوت: تسجيل الأستاذ يوسف (audio/police-N.mp3) إن وُجد، وإلا صوت الهاتف */
export const POLICE_LINES = ['وقّف! وقّف! وقّف!', 'وقّف على اليمين يا سايق!', 'السيارة اللي قدّام، وقّف على جنب!', 'بحكيلك وقّف على اليمين!', 'طفّي السيارة وخلّيك مكانك.', 'الرخصة ودفتر السيارة لو سمحت.', 'ليش مسرع هيك؟ خفّف، في ناس بالشارع.', 'افتحوا الطريق، شرطة!', 'يعطيك العافية، دير بالك المرة الجاي.'];
const POLICE_REC = 9; /* تسجيلات الأستاذ يوسف */
let shoutN = 0;
export function policeShout(vol, i) {
  if (!ac || !S.sound || S.lang !== 'ar') return '';
  const n = i === undefined ? [0, 1, 2, 3, 4][shoutN++ % 5] : i, text = POLICE_LINES[n];
  if (n >= POLICE_REC) { speak(text); return text; }
  load('police-' + (n + 1)).then((b) => {
    if (!b) return speak(text);
    const s = ac.createBufferSource(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), sh = ac.createWaveShaper(), g = ac.createGain(), c = new Float32Array(256);
    for (let k = 0; k < 256; k++) c[k] = Math.tanh((k / 127.5 - 1) * 3);
    hp.type = 'highpass'; hp.frequency.value = 420; lp.type = 'lowpass'; lp.frequency.value = 2800; sh.curve = c; g.gain.value = 0.75 * (vol === undefined ? 1 : vol);
    s.buffer = b; s.connect(hp); hp.connect(sh); sh.connect(lp); lp.connect(g); g.connect(voiceG); s.start();
  });
  return text;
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
const HORN_OF = { prius: 'ev', lc70: 'suv', cyber: 'ev', p911: 'sport', ev: 'ev', evx: 'ev', hybrid: 'ev', hatch: 'small', sedan: 'car', taxi: 'car', servees: 'car', police: 'car', lux: 'suv', suv: 'suv', x4: 'suv', bigsuv: 'suv', rover: 'suv', box4: 'suv', pickup: 'suv', evpick: 'ev', van: 'suv', ambulance: 'suv', rescue: 'suv', sport: 'sport', race: 'sport', super: 'sport', muscle: 'sport', coaster: 'coaster', citybus: 'bus', tank: 'tank' };
/* زامور مسجَّل من سيارة حقيقية: [الملف، حدة النبرة، مقاطع البيب (بداية، مدة)، الشدة] */
const BEEP = {
  car: ['horn1', 1, [[0, 0.17], [0.27, 0.3]]], small: ['horn1', 1.14, [[0, 0.14], [0.22, 0.24]]], sport: ['horn2', 1.08, [[0, 0.16], [0.26, 0.32]]],
  suv: ['horn2', 0.84, [[0, 0.2], [0.32, 0.36]]], ev: ['horn1', 1.22, [[0, 0.14], [0.23, 0.22]]], coaster: ['horn2', 0.8, [[0, 0.22], [0.32, 0.22], [0.64, 0.45]]],
  bus: ['horn1', 0.55, [[0, 0.9]]], tank: ['horn2', 0.45, [[0, 0.8]]]
};
function honkAt(file, rate, parts, vol) {
  load('sfx/' + file).then((buf) => { if (!buf) return; const t0 = ac.currentTime + 0.01;
    for (const [at, dur] of parts) { const s = ac.createBufferSource(), g = ac.createGain(), t = t0 + at; s.buffer = buf; s.loop = true; s.loopStart = 0.14; s.loopEnd = 0.26; s.playbackRate.value = rate; s.connect(g); g.connect(bus);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.setValueAtTime(vol, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 0.03); s.start(t, 0.05); s.stop(t + dur + 0.05); } });
}
export function carHorn(type, v = 1) {
  if (!ac || !S.sound) return; const [file, rate, parts] = BEEP[HORN_OF[type] || 'car']; honkAt(file, rate, parts, 0.6 * v);
}
export function taxiBeep(v) { if (!ac || !S.sound) return; honkAt('horn1', 1.08, [[0, 0.11], [0.2, 0.11]], 0.45 * v); }
export function adhan(v) { voice('adhan', v, 0, true); }
/* تنبيه حزام الأمان (رنّتان مثل السيارات) وصوت التقاط الكاميرا */
export function chime() {
  if (!ac || !S.sound) return;
  [[0, 1318], [0.2, 1047]].forEach(([d, f]) => { const t = ac.currentTime + d, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.2, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.36); });
}
export function shutter() { burst(3200, 1.5, 0.05, 0.6, 0, 'bandpass'); if (ac) burst(1400, 1.2, 0.09, 0.5, 0, 'bandpass', ac.currentTime + 0.09); }
export function buckle() { burst(2100, 3, 0.04, 0.5, 0, 'bandpass'); if (ac) burst(900, 2, 0.05, 0.6, 0, 'bandpass', ac.currentTime + 0.07); }
