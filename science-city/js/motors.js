/* أصوات الطيارة وسيارة السباق والدبابة: مولّدة داخل المتصفح (أصلية، بلا ملفات) */
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export function createMotors(ac, out) {
  const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  const filt = (type, f, q, to) => { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.connect(to); return n; };
  const osc = (type, f, to) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(); return o; };
  const loop = (buf, to) => { const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(to); s.start(); return s; };
  const made = {};
  const BUILD = {
    /* طيارة مروحية: هدير محرك عميق، نبض المروحة، ورياح */
    plane(g) {
      const am = gain(0.7, g), lp = filt('lowpass', 480, 0.7, am), a = osc('sawtooth', 62, lp), b = osc('sawtooth', 62.6, lp), sub = osc('sine', 31, gain(0.9, lp));
      const lfo = osc('sine', 31, gain(0.3, am.gain)), wg = gain(0, g); loop(noise, filt('bandpass', 650, 0.5, wg));
      return (sp, thr, t) => { const f = 58 + sp * 0.4; a.frequency.setTargetAtTime(f, t, 0.3); b.frequency.setTargetAtTime(f * 1.011, t, 0.3); sub.frequency.setTargetAtTime(f / 2, t, 0.3); lfo.frequency.setTargetAtTime(f / 2, t, 0.3); lp.frequency.setTargetAtTime(380 + sp * 3, t, 0.3); wg.gain.setTargetAtTime(0.03 + sp * 0.0012, t, 0.3); return 0.2; };
    },
    /* محرك نفاث: زئير منخفض مع صفير توربين */
    jet(g) {
      const roar = gain(1.1, g); loop(noise, filt('lowpass', 700, 0.6, roar)); const hiss = gain(0.25, g); loop(noise, filt('highpass', 2600, 0.5, hiss));
      const wg = gain(0.05, g), a = osc('sine', 900, wg), b = osc('sine', 1340, gain(0.4, wg)), lg = gain(0.3, g), low = osc('sawtooth', 48, filt('lowpass', 160, 1, lg));
      return (sp, thr, t) => { const k = clamp(sp / 150, 0, 1); a.frequency.setTargetAtTime(800 + k * 1500, t, 0.5); b.frequency.setTargetAtTime(1190 + k * 2100, t, 0.5); low.frequency.setTargetAtTime(44 + k * 30, t, 0.4); return 0.1 + k * 0.14; };
    },
    /* سيارة سباق: صراخ عالي الدورات مع تبديل غيارات سريع */
    race(g) {
      const sh = ac.createWaveShaper(), c = new Float32Array(256); for (let i = 0; i < 256; i++) c[i] = Math.tanh((i / 127.5 - 1) * 3.2); sh.curve = c;
      const lp = filt('lowpass', 3200, 1.2, g); sh.connect(lp); const pre = gain(0.5, sh), a = osc('sawtooth', 140, pre), b = osc('sawtooth', 210, gain(0.5, pre)), low = osc('square', 70, gain(0.35, pre));
      return (sp, thr, t) => { const gear = (sp % 11) / 11, rpm = sp < 0.6 && !thr ? 2800 : 5200 + gear * 4800 + Math.min(sp, 66) * 28 + (thr ? 500 : 0), f = rpm / 36; a.frequency.setTargetAtTime(f, t, 0.035); b.frequency.setTargetAtTime(f * 1.503, t, 0.035); low.frequency.setTargetAtTime(f / 2, t, 0.035); lp.frequency.setTargetAtTime(1200 + rpm * 0.28, t, 0.05); return thr ? 0.24 : 0.15; };
    },
    /* دبابة: ديزل ثقيل جداً مع قرقعة الجنزير */
    tank(g) {
      const am = gain(0.65, g), lp = filt('lowpass', 210, 1, am), a = osc('sawtooth', 36, lp), b = osc('square', 18.2, gain(0.6, lp)), ng = gain(1.6, lp); loop(noise, ng);
      const lfo = osc('sine', 9, gain(0.35, am.gain));
      const sr = ac.sampleRate, tr = ac.createBuffer(1, sr, sr), d = tr.getChannelData(0);
      for (let k = 0; k < 9; k++) { const at = (k / 9 * sr + Math.random() * 500) | 0, f = 900 + Math.random() * 700, v = 0.6 + Math.random() * 0.4; for (let i = 0; i < sr * 0.05 && at + i < sr; i++) d[at + i] += v * Math.exp(-i / (sr * 0.008)) * (Math.sin(i / sr * f * 6.2832) * 0.6 + (Math.random() - 0.5)); }
      const cg = gain(0, g), clat = loop(tr, filt('bandpass', 1300, 0.8, cg));
      return (sp, thr, t) => { const f = 33 + Math.min(sp, 20) * 1.3 + (thr ? 6 : 0); a.frequency.setTargetAtTime(f, t, 0.25); b.frequency.setTargetAtTime(f / 2 + 0.4, t, 0.25); lfo.frequency.setTargetAtTime(f / 4, t, 0.25); lp.frequency.setTargetAtTime(170 + sp * 6 + (thr ? 60 : 0), t, 0.2); clat.playbackRate.setTargetAtTime(clamp(sp / 8, 0.35, 2), t, 0.2); cg.gain.setTargetAtTime(sp > 0.4 ? clamp(0.5 + sp * 0.06, 0, 1.4) : 0, t, 0.15); return thr ? 0.26 : 0.2; };
    },
  };
  /* kind = null يُسكت الثلاثة */
  return (kind, speed, throttle, t) => {
    if (BUILD[kind] && !made[kind]) { const g = gain(0, out); made[kind] = { g, set: BUILD[kind](g) }; }
    for (const k in made) { const m = made[k]; m.g.gain.setTargetAtTime(k === kind ? m.set(Math.abs(speed), throttle, t) : 0, t, k === kind ? 0.15 : 0.08); }
  };
}
