/* راديو السيارة: إذاعات أردنية من بثّها المباشر العام على الإنترنت، تُضبط بمؤشر FM.
   قائمة الروابط من دليل radio-browser.info المفتوح. بين المحطات يُسمع التشويش كالراديو الحقيقي. */
import { $, S, save, L, clamp } from './core.js';
import { radioNoise, musicDuck } from './audio.js';

export const STATIONS = [
  { f: 90.0, ar: 'الإذاعة الأردنية', en: 'Radio Jordan', url: 'https://jrtv-live.ercdn.net/jrradio/jordanradiovideo.m3u8', hls: 1 },
  { f: 93.1, ar: 'إذاعة القرآن الكريم', en: 'Holy Quran Radio', url: 'https://jrtv-live.ercdn.net/jrradio/quranradio.m3u8', hls: 1 },
  { f: 94.1, ar: 'راديو دهب', en: 'Radio Dahab', url: 'https://dahab.ice.infomaniak.ch/dahab-192.mp3' },
  { f: 95.3, ar: 'مزاج إف إم', en: 'Mazaj FM', url: 'https://mazajfm.ice.infomaniak.ch/mazajfm-192.mp3' },
  { f: 99.5, ar: 'بلاي إف إم', en: 'Play FM', url: 'https://play995.radioca.st//stream' },
  { f: 101.5, ar: 'ناي إف إم', en: 'Nai FM', url: 'https://naifm.radioca.st/;' },
  { f: 102.1, ar: 'راديو هلا', en: 'Hala FM', url: 'https://hala-alrayamedia.radioca.st/;' },
  { f: 102.9, ar: 'إذاعة فصحى', en: 'Fusha FM', url: 'https://eu9.fastcast4u.com/proxy/arabicla?mp=/1' },
  { f: 103.1, ar: 'راديو نون', en: 'Noon FM', url: 'https://radionoon.radioca.st/;' },
  { f: 104.3, ar: 'بلِس إف إم', en: 'Bliss FM', url: 'https://bliss1-alrayamedia.radioca.st/;' },
  { f: 104.7, ar: 'حياة إف إم', en: 'Hayat FM', url: 'https://dc1.serverse.com/proxy/kjxwtpdt/stream' },
  { f: 107.9, ar: 'جيش إف إم', en: 'Jaysh FM', url: 'https://jeishfm-alrayamedia.radioca.st/;' }
];
const near = (f) => STATIONS.find((s) => Math.abs(s.f - f) < 0.16);

let au = null, hls = null, hlsLib = null, cur = null, inCar = false;
function audioEl() {
  if (au) return au;
  au = new Audio(); au.preload = 'none';
  au.addEventListener('playing', () => status(S.sound ? L('📻 بث مباشر', '📻 Live') : L('🔇 صوت اللعبة مطفي: شغّله من القائمة', '🔇 Game sound is off: turn it on in the menu')));
  au.addEventListener('waiting', () => status(L('جارٍ الاتصال…', 'Connecting…')));
  au.addEventListener('error', () => { if (cur) status(L('تعذّر تشغيل هذه المحطة الآن', 'This station is not available now')); });
  return au;
}
const status = (t) => { const e = $('#rStat'); if (e) e.textContent = t; };
/* المعاينة تمنع البث داخلها: نعطي رابط المحطة ليفتح في صفحة ثانية */
function outside(st) {
  const e = $('#rStat'); if (!e) return; e.textContent = L('المعاينة ما بتسمح بالبث داخلها. ', 'The preview cannot stream. ');
  const a = document.createElement('a'); a.href = st.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = L('▶ اسمع المحطة بصفحة ثانية', '▶ Listen in a new tab'); a.style.cssText = 'display:block;color:#7dd3fc;font-weight:800;font-size:13px;padding:4px'; e.appendChild(a);
}
function loadHls() {
  if (!hlsLib) hlsLib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('../lib/hls.light.min.js', import.meta.url).href; s.onload = () => ok(window.Hls); s.onerror = no; document.head.appendChild(s); });
  return hlsLib;
}
function stopStream() { cur = null; if (hls) { hls.destroy(); hls = null; } if (au) { au.pause(); au.removeAttribute('src'); au.load(); } }
function playStation(st) {
  if (cur === st) { if (au && au.paused) au.play().catch(() => {}); return; }
  stopStream(); cur = st; const a = audioEl(); a.volume = S.sound ? 0.85 * S.vol.master * S.vol.music : 0; status(L('جارٍ الاتصال…', 'Connecting…'));
  if (window.__SC_OFFLINE) return outside(st);
  const go = () => a.play().catch((e) => { if (e && e.name === 'NotAllowedError') status(L('اضغط زر تشغيل', 'Press Play')); });
  if (st.hls && !a.canPlayType('application/vnd.apple.mpegurl')) {
    loadHls().then((H) => { if (cur !== st) return; if (!H || !H.isSupported()) return status(L('هذا المتصفح لا يدعم هذه المحطة', 'This browser cannot play this station')); hls = new H(); hls.on(H.Events.ERROR, (ev, d) => { if (d.fatal) status(L('تعذّر تشغيل هذه المحطة الآن', 'This station is not available now')); }); hls.loadSource(st.url); hls.attachMedia(a); go(); }).catch(() => status(L('تعذّر تشغيل هذه المحطة الآن', 'This station is not available now')));
  } else { a.src = st.url; go(); }
}
/* تطبيق الحالة: تشغيل المحطة المضبوطة، أو تشويش، أو صمت */
function apply() {
  const on = inCar && S.radioOn, f = S.radio || 95.3, st = near(f);
  musicDuck(on ? 0 : 1);
  if (!on) { if (au) au.pause(); radioNoise(0); return; }
  if (st) { radioNoise(0); playStation(st); }
  else { stopStream(); radioNoise(S.sound ? 0.06 : 0); status(L('…تشويش', '…static')); }
}
function draw() {
  const f = S.radio || 95.3, st = near(f);
  const e = $('#rName'); if (!e) return;
  e.textContent = st ? L(st.ar, st.en) : L('لا محطة', 'No station'); $('#rFreq').textContent = f.toFixed(1); $('#rDial').value = Math.round(f * 10);
  $('#bRadio').classList.toggle('on', !!S.radioOn); $('#rPlay').textContent = S.radioOn ? L('إيقاف', 'Stop') : L('تشغيل', 'Play');
  $('#rPrev').textContent = L('السابقة', 'Previous'); $('#rNext').textContent = L('التالية', 'Next');
  for (const id of ['#rPrev', '#rPlay', '#rNext']) $(id).style.cssText = 'width:82px;font-size:13px;font-weight:800';
}
export function tune(f) { S.radio = Math.round(clamp(f, 87.5, 108) * 10) / 10; S.radioOn = true; save(); draw(); apply(); }
export function seek(dir) { const f = S.radio || 95.3, list = dir > 0 ? STATIONS.filter((s) => s.f > f + 0.05) : STATIONS.filter((s) => s.f < f - 0.05).reverse(); tune((list[0] || STATIONS[dir > 0 ? 0 : STATIONS.length - 1]).f); }
export function toggleRadio() { S.radioOn = !S.radioOn; save(); draw(); apply(); if (S.radioOn) show(true); }
export function show(v) { const p = $('#radio'); if (!p) return; p.hidden = v === undefined ? !p.hidden : !v; draw(); }
export function setInCar(v) { if (v === inCar) return; inCar = v; if (!v) show(false); apply(); }
export function syncSound() { if (au) au.volume = S.sound ? 0.85 * S.vol.master * S.vol.music : 0; apply(); }
export function initRadio() {
  const dial = $('#rDial'), marks = $('#rMarks');
  for (const s of STATIONS) { const i = document.createElement('i'); i.style.left = ((s.f - 87.5) / 20.5 * 100) + '%'; marks.appendChild(i); }
  dial.addEventListener('input', () => tune(dial.value / 10));
  $('#rPrev').onclick = () => seek(-1); $('#rNext').onclick = () => seek(1); /* إن منع المتصفح التشغيل التلقائي فزر التشغيل يبدأ البث بدل أن يطفئ الراديو */
  $('#rPlay').onclick = () => { if (S.radioOn && cur && au && au.paused && !window.__SC_OFFLINE) au.play().catch(() => {}); else toggleRadio(); }; $('#rClose').onclick = () => show(false);
  $('#bRadio').onclick = () => { if (!S.radioOn) { S.radioOn = true; save(); apply(); show(true); } else show(); };
  draw();
}
