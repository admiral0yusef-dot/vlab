/* محركات السيارات: لكل فئة أسطوانات ودورات وغيارات وصوت خاص، مع تيربو وطقطقة عادم وتشغيل وإطفاء،
   وأصوات سيارات الشارع من حولك حسب بُعدها واتجاهها. العيّنات تسجيلات حقيقية CC0 (audio/sfx/CREDITS.md) والباقي مولّد في المتصفح. */
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

/* cyl أسطوانات، idle/red دورات، tune نبرة العيّنة، smp قوة العيّنة، syn قوة الصوت المولّد، lump خشونة، bright لمعان، turbo، pops، gears نسب السرعة القصوى لكل غيار */
const G5 = [0.2, 0.36, 0.54, 0.76, 1.15], G6 = [0.17, 0.29, 0.43, 0.59, 0.77, 1.15], G8 = [0.11, 0.2, 0.29, 0.39, 0.5, 0.63, 0.8, 1.15];
const E = (cyl, idle, red, tune, smp, syn, lump, bright, gears, x) => Object.assign({ cyl, idle, red, tune, smp, syn, lump, bright, gears, turbo: 0, pops: 0, kind: 'petrol' }, x);
export const ENGINES = {
  eco: E(3, 850, 6000, 1.16, 0.85, 0.018, 0.25, 0.7, G5),
  hybrid: E(4, 800, 5600, 1.04, 0.45, 0.012, 0.1, 0.6, G5, { kind: 'hybrid' }),
  sedan: E(4, 800, 6400, 1.0, 1.0, 0.035, 0.2, 1.0, G6),
  lux: E(6, 700, 6500, 0.88, 0.8, 0.05, 0.15, 0.75, G8, { turbo: 0.5 }),
  sport: E(6, 950, 7600, 1.24, 0.7, 0.085, 0.3, 1.7, G6, { turbo: 1, pops: 1 }),
  flat6: E(6, 950, 8000, 1.32, 0.6, 0.095, 0.55, 1.9, G6, { turbo: 0.8, pops: 0.8 }),
  super: E(12, 1100, 8600, 1.3, 0.5, 0.1, 0.15, 2.2, G8, { pops: 0.7 }),
  v8: E(8, 750, 6200, 0.7, 0.9, 0.12, 0.95, 0.8, G6, { pops: 0.9 }),
  bigv: E(8, 700, 5600, 0.66, 0.95, 0.075, 0.7, 0.6, G6),
  diesel: E(4, 780, 4200, 1.0, 1.0, 0.03, 0.6, 0.55, G6, { kind: 'diesel', turbo: 0.7 }),
  heavy: E(6, 620, 2600, 0.74, 1.15, 0.06, 0.8, 0.4, G6, { kind: 'diesel', turbo: 0.5 }),
  ev: E(2, 0, 9000, 1, 0, 0.0, 0, 1.0, [1.15], { kind: 'ev' }),
};
const BY_TYPE = { hatch: 'eco', prius: 'hybrid', hybrid: 'hybrid', sedan: 'sedan', taxi: 'sedan', servees: 'sedan', police: 'sport', lux: 'lux', suv: 'lux', sport: 'sport', p911: 'flat6', super: 'super', muscle: 'v8', box4: 'v8', bigsuv: 'bigv', x4: 'bigv', lc70: 'diesel', rover: 'diesel', rescue: 'diesel', pickup: 'diesel', van: 'diesel', ambulance: 'diesel', coaster: 'heavy', citybus: 'heavy', ev: 'ev', evx: 'ev', evpick: 'ev', cyber: 'ev' };
export const engineOf = (type) => ENGINES[BY_TYPE[type] || 'sedan'];

/* ---------- علبة الغيارات (محاكاة): دورات المحرك من السرعة والغيار ---------- */
export const newBox = () => ({ gear: 0, rpm: 800, shift: 0, boost: 0, thr: 0 });
export function gearStep(st, prof, speed, top, thr, load, dt) {
  const n = prof.gears.length, at = (g) => prof.red * speed / (prof.gears[g] * top);
  if (st.gear >= n) st.gear = n - 1; /* بدّل لسيارة غياراتها أقل */
  if (!Number.isFinite(st.rpm)) st.rpm = prof.idle;
  if (!Number.isFinite(st.thr)) st.thr = 0;
  if (!Number.isFinite(st.boost)) st.boost = 0;
  st.shift = Math.max(0, st.shift - dt); st.thr += (thr - st.thr) * Math.min(1, dt * 9);
  let event = null;
  const up = prof.red * (0.5 + 0.42 * clamp(thr, 0, 1)), down = prof.red * (0.3 + 0.12 * clamp(thr, 0, 1));
  if (st.shift <= 0) {
    if (st.gear < n - 1 && at(st.gear) > up) { st.gear++; st.shift = 0.22; event = 'up'; }
    else if (st.gear > 0 && at(st.gear) < down && at(st.gear - 1) < up) { st.gear--; st.shift = 0.14; event = 'down'; }
  }
  let want = Math.max(prof.idle, at(st.gear));
  if (speed < 3) want = Math.max(want, prof.idle + thr * (prof.red - prof.idle) * 0.35); /* انطلاقة: الكلتش */
  want += load * (prof.red - want) * 0.75; /* العجلات تلف على الفاضي: الدورات تصعد */
  want = Math.min(want, prof.red * 1.04); /* قاطع الدورات: ما بتتجاوز الخط الأحمر */
  st.rpm += (want - st.rpm) * Math.min(1, dt * (st.shift > 0 ? 9 : 14));
  const bw = prof.turbo ? clamp(thr * (st.rpm / prof.red - 0.25) * 2, 0, 1) : 0, was = st.boost;
  st.boost += (bw - st.boost) * Math.min(1, dt * (bw > st.boost ? 2.2 : 7));
  if (!event && was > 0.45 && thr < 0.15 && st.boost < 0.45) event = 'blowoff';
  return event;
}

/* ---------- الصوت ---------- */
export function createEngines(ac, out, load, clips) {
  const noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const filt = (type, f, q, to) => { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; if (to) n.connect(to); return n; };
  const osc = (type, f, to) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(); return o; };
  const set = (p, v, t, k) => p.setTargetAtTime(v, t, k || 0.05);

  /* وصلة حلقة بلا طقّة */
  const loopBufs = {};
  const looped = (name, cb) => {
    if (loopBufs[name]) return loopBufs[name].then(cb);
    loopBufs[name] = load('sfx/' + name).then((b) => { if (!b) return null; const n = Math.floor(b.sampleRate * 0.08), len = b.length - n, o = ac.createBuffer(1, len, b.sampleRate), x = b.getChannelData(0), y = o.getChannelData(0);
      y.set(x.subarray(0, len)); for (let i = 0; i < n; i++) { const f = i / n; y[i] = x[i] * Math.sqrt(f) + x[len + i] * Math.sqrt(1 - f); } return o; });
    return loopBufs[name].then(cb);
  };
  const source = (name, to) => { const h = { s: null }; looped(name, (b) => { if (!b) return; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.connect(to); s.start(0, Math.random() * b.duration); h.s = s; }); return h; };
  const SMP = { idle: ['i4s_idle', 877], rev: ['i4_rev', 2274], diesel: ['diesel', 1400] };
  const file = (k) => SMP[k][0];

  /* مخرج المحرك: من جوّا السيارة مكتوم، ومن الخلف العادم أثقل */
  const bus = gain(1), bass = ac.createBiquadFilter(), cab = filt('lowpass', 16000, 0.4, out); bass.type = 'lowshelf'; bass.frequency.value = 180; bus.connect(bass); bass.connect(cab);
  let me = null;
  const build = () => {
    const smp = {}; for (const k in SMP) { const g = gain(0, bus); smp[k] = { g, h: source(file(k), g) }; }
    const sh = ac.createWaveShaper(), c = new Float32Array(256); for (let i = 0; i < 256; i++) c[i] = Math.tanh((i / 127.5 - 1) * 2.4); sh.curve = c;
    const sg = gain(0, bus), lp = filt('lowpass', 900, 0.9, sg), peak = filt('peaking', 900, 1.2, lp); peak.gain.value = 6; sh.connect(peak);
    const pre = gain(0.55, sh), a = osc('sawtooth', 60, pre), b = osc('square', 30, gain(0.5, pre)), lumpG = gain(0, pre), l = osc('sawtooth', 15, lumpG);
    const wg = gain(0, bus), w = osc('sine', 2600, gain(0.55, wg)), wn = ac.createBufferSource(), wf = filt('bandpass', 3400, 7, wg); wn.buffer = noise; wn.loop = true; wn.connect(wf); wn.start();
    const eg = gain(0, bus), e1 = osc('sine', 200, eg), e2 = osc('triangle', 405, gain(0.35, eg));
    return { smp, sg, lp, peak, a, b, l, lumpG, wg, w, wf, eg, e1, e2 };
  };
  const burst = (type, f, q, dur, vol, at, to) => { const t = at || ac.currentTime, s = ac.createBufferSource(), fl = filt(type, f, q), g = gain(0.0001, to || bus); s.buffer = noise; s.connect(fl); fl.connect(g); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02); };
  const starter = (prof) => { /* مارش التشغيل */
    const t = ac.currentTime + 0.02; if (prof.kind === 'ev') { const o = ac.createOscillator(), g = gain(0.0001, bus); o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.35); o.connect(g); g.gain.exponentialRampToValueAtTime(0.07, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); o.start(t); o.stop(t + 0.55); return; }
    for (let i = 0; i < 4; i++) burst('bandpass', 520 + i * 18, 2.2, 0.09, 0.22, t + i * 0.12);
    burst('lowpass', 240 + prof.cyl * 12, 1, 0.55, 0.55, t + 0.48);
  };
  const stopper = (prof) => { if (prof.kind !== 'ev') { burst('lowpass', 190, 1.4, 0.3, 0.3); burst('bandpass', 1400, 2, 0.08, 0.05, ac.currentTime + 0.22); } };

  let on = false, type = 'sedan', last = 0, popT = 0, cam = 0; const box = newBox(), info = { rpm: 800, gear: 1, kind: 'sedan' };
  function player(run, speed, thr, t_, top, extra) {
    const t = ac.currentTime, prof = engineOf(t_), dt = clamp(t - last, 0, 0.1); last = t;
    if (run !== on) { on = run; if (!me && run) me = build(); if (run) { type = t_; box.gear = 0; box.rpm = prof.idle; starter(prof); } else stopper(engineOf(type)); }
    if (run) type = t_;
    if (!me) return;
    if (!run) { for (const k in me.smp) set(me.smp[k].g.gain, 0, t, 0.08); set(me.sg.gain, 0, t, 0.08); set(me.wg.gain, 0, t, 0.08); set(me.eg.gain, 0, t, 0.08); return; }
    const sp = Math.abs(speed) || 0, ld = clamp(extra || 0, 0, 1), th = thr ? 1 : 0;
    const ev = gearStep(box, prof, sp, Math.max(12, top || 30), Math.max(th, ld), ld, dt), r = box.rpm, rk = clamp(r / prof.red, 0, 1.05);
    const cut = box.shift > 0.08 ? 0.55 : 1, loud = (0.7 + box.thr * 0.5 + ld * 0.45) * cut;
    info.rpm = Math.round(r); info.gear = box.gear + 1;
    /* العيّنات */
    const want = {};
    if (prof.kind === 'diesel') want.diesel = [clamp((0.82 + (r - 780) / 3600) * prof.tune, 0.55, 1.7), 0.34 * loud * prof.smp];
    else if (prof.kind !== 'ev') {
      const mix = clamp((r - 1100) / 1500, 0, 1), soft = prof.kind === 'hybrid' && sp < 6 && !th ? 0.15 : 1;
      want.idle = [clamp(r / 877, 0.9, 2.1) * prof.tune, 0.5 * (1 - mix) * prof.smp * soft];
      want.rev = [clamp(r / 2900, 0.6, 1.95) * prof.tune, 0.46 * mix * loud * prof.smp * soft];
    }
    for (const k in me.smp) { const q = me.smp[k], w = want[k]; if (q.h.s && w) set(q.h.s.playbackRate, w[0], t, 0.04); set(q.g.gain, w ? w[1] : 0, t, box.shift > 0.08 ? 0.025 : 0.06); }
    /* نبضات الاحتراق المولّدة: هي التي تميّز V8 عن أربع أسطوانات */
    const fire = r / 60 * prof.cyl / 2, f = fire > 420 ? fire / 2 : fire;
    set(me.a.frequency, f, t, 0.03); set(me.b.frequency, f / 2, t, 0.03); set(me.l.frequency, Math.max(8, f / 4), t, 0.03); set(me.lumpG.gain, prof.lump * (1.1 - rk * 0.6), t);
    set(me.lp.frequency, (260 + rk * 1500 + box.thr * 900) * prof.bright, t, 0.06); set(me.peak.frequency, 420 * prof.bright + rk * 900, t, 0.1);
    set(me.sg.gain, prof.syn * (0.45 + rk * 0.4 + box.thr * 0.55 + ld * 0.4) * cut, t, 0.04);
    /* تيربو */
    set(me.w.frequency, 2100 + box.boost * 3100 + rk * 500, t, 0.08); set(me.wf.frequency, 2600 + box.boost * 2600, t, 0.1); set(me.wg.gain, prof.turbo * box.boost * box.boost * 0.05, t, 0.08);
    /* الكهربائية والهايبرد: أزيز يعلو مع السرعة */
    const evK = prof.kind === 'ev' ? 1 : prof.kind === 'hybrid' ? (sp < 7 ? 0.7 : 0.15) : 0;
    set(me.e1.frequency, 140 + sp * 34, t, 0.05); set(me.e2.frequency, (140 + sp * 34) * 2.03, t, 0.05); set(me.eg.gain, evK * (0.012 + clamp(sp / 30, 0, 1) * 0.03 + th * 0.016), t, 0.08);
    /* أحداث: تبديل الغيار، تنفيسة التيربو، طقطقة العادم */
    if (ev === 'up' || ev === 'down') { if (prof.kind !== 'ev') burst('lowpass', 260, 1, 0.09, 0.2 + prof.lump * 0.15); if (ev === 'up' && prof.pops && box.thr > 0.6) popT = 0.12; if (ev === 'down' && prof.pops) popT = 0.45; }
    if (ev === 'blowoff') { burst('highpass', 2300, 0.8, 0.28, 0.14 * prof.turbo); if (prof.pops) popT = 0.6; }
    if (popT > 0) { popT -= dt; if (rk > 0.45 && Math.random() < dt * 14 * prof.pops) burst('bandpass', 700 + Math.random() * 1100, 1.6, 0.05 + Math.random() * 0.04, 0.3 * prof.pops); }
    if (prof.pops && box.thr > 0.7) me.lifted = true; else if (me.lifted && box.thr < 0.2) { me.lifted = false; if (rk > 0.55) popT = Math.max(popT, 0.5); }
  }
  function camera(mode) {
    if (mode === cam) return; cam = mode; const t = ac.currentTime;
    set(cab.frequency, mode === 2 ? 1500 : mode === 3 ? 16000 : 9000, t, 0.15); set(bass.gain, mode === 2 ? 5 : mode === 3 ? 0 : 3, t, 0.15);
  }

  /* ---------- سيارات الشارع من حولك ---------- */
  const trafficOut = gain(1, out), voices = [];
  const nz = ac.createBufferSource(), roarF = filt('lowpass', 380, 0.5), roar = gain(0, trafficOut); nz.buffer = noise; nz.loop = true; nz.connect(roarF); roarF.connect(roar); nz.start();
  const voice = () => { const g = gain(0), f = filt('lowpass', 900, 0.6, g), pan = ac.createStereoPanner ? ac.createStereoPanner() : null; if (pan) { g.connect(pan); pan.connect(trafficOut); } else g.connect(trafficOut); return { id: null, g, f, pan, smp: {} }; };
  /* list: [{ id, type, d, pan, v (سرعة), radial (سرعة الاقتراب), acc }] مرتبة بالأقرب. vol: مستوى أصوات السير */
  function traffic(list, moving, vol, max, inside) {
    const t = ac.currentTime; while (voices.length < max) voices.push(voice());
    set(trafficOut.gain, vol, t, 0.2);
    const want = list.slice(0, max), ids = new Set(want.map((q) => q.id));
    for (const x of voices) if (x.id !== null && !ids.has(x.id)) { x.id = null; set(x.g.gain, 0, t, 0.15); }
    for (const q of want) {
      let x = voices.find((y) => y.id === q.id); if (!x) x = voices.find((y) => y.id === null); if (!x) continue; x.id = q.id;
      const prof = engineOf(q.type), kind = prof.kind === 'diesel' ? 'diesel' : 'idle';
      if (!x.smp[kind]) { const sg = gain(0, x.f); x.smp[kind] = { g: sg, h: source(file(kind), sg) }; }
      for (const k in x.smp) set(x.smp[k].g.gain, k === kind ? 1 : 0, t, 0.05);
      const gear = (q.v % 6.5) / 6.5, base = kind === 'diesel' ? 0.85 + gear * 0.35 + q.v * 0.015 : 1 + gear * 0.5 + q.v * 0.035 + Math.max(0, q.acc) * 0.04;
      const dop = clamp(1 + q.radial / 110, 0.86, 1.16), h = x.smp[kind].h.s; if (h) set(h.playbackRate, clamp(base * prof.tune * dop, 0.5, 2.4), t, 0.08);
      const near = clamp(1 - q.d / 48, 0, 1), loud = prof.kind === 'ev' ? 0.12 : prof.kind === 'hybrid' ? 0.25 : kind === 'diesel' ? 0.5 : 0.36;
      set(x.g.gain, near * near * loud * (0.55 + clamp(q.v / 12, 0, 0.6) + Math.max(0, q.acc) * 0.06), t, 0.1);
      set(x.f.frequency, (300 + near * 1700) * (inside ? 0.45 : 1), t, 0.1);
      if (x.pan) set(x.pan.pan, q.pan, t, 0.08);
    }
    set(roar.gain, clamp(moving / 22, 0, 1) * (inside ? 0.035 : 0.07), t, 0.8);
  }
  const airBrake = (vol, pan) => { const p = ac.createStereoPanner ? ac.createStereoPanner() : null; if (p) { p.pan.value = pan; p.connect(trafficOut); } burst('highpass', 3000, 0.7, 0.5, 0.18 * vol, 0, p || trafficOut); };
  return { player, camera, traffic, airBrake, info, voices };
}
