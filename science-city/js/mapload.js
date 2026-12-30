/* تنزيل خريطة عمّان: نسبة حقيقية على الشاشة، إعادة محاولة عند ضعف الشبكة، ثم فك الضغط */
const say = (v, label) => { if (typeof window !== 'undefined' && window.ldSet) window.ldSet(v, v + 1, label); };
const mb = (n) => (n / 1048576).toFixed(1);

async function download(url, size) {
  const ctl = new AbortController(); let idle;
  /* لا مهلة على التنزيل كله (الشبكة قد تكون بطيئة)، بل على توقفه 25 ثانية */
  const poke = () => { clearTimeout(idle); idle = setTimeout(() => ctl.abort(), 25000); };
  try {
    poke();
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    if (!res.body || !res.body.getReader) return new Uint8Array(await res.arrayBuffer());
    const rd = res.body.getReader(), parts = []; let got = 0;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      poke(); parts.push(value); got += value.length;
      const k = Math.min(1, got / size);
      say(Math.round(5 + 27 * k), 'جارٍ تنزيل خريطة عمّان… ' + mb(Math.min(got, size)) + ' من ' + mb(size) + ' ميغا');
    }
    const all = new Uint8Array(got); let o = 0; for (const p of parts) { all.set(p, o); o += p.length; }
    return all;
  } finally { clearTimeout(idle); }
}

async function gunzip(u, rawSize) {
  if (u[0] !== 0x1f || u[1] !== 0x8b) return u; /* الخادم فكّ الضغط */
  if (typeof DecompressionStream === 'function') return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const { gunzipSync } = await import('../lib/fflate.js'); /* متصفحات قديمة */
  return gunzipSync(u, { out: new Uint8Array(rawSize) });
}

/* عكس ترتيب tools/pack.py: البايتات مرصوفة عمودياً، والقيم فروق بين السطور */
function decode(u, sec, enc) {
  const out = new ArrayBuffer(u.length), o8 = new Uint8Array(out); o8.set(u);
  sec.forEach(([off, len], s) => {
    const [w, st, d] = enc[s]; if (w === 1 && st === 1 && !d) return;
    const n = len / w, rows = n / st, A = w === 2 ? new Uint16Array(out, off, n) : new Uint8Array(out, off, n);
    for (let c = 0; c < st; c++) {
      const base = c * rows; let acc = 0;
      for (let r = 0; r < rows; r++) {
        const i = base + r; let v = w === 2 ? u[off + i] | (u[off + n + i] << 8) : u[off + i];
        if (d) { acc = (acc + v) & (w === 2 ? 0xffff : 0xff); v = acc; }
        A[r * st + c] = v;
      }
    }
  });
  return out;
}

export async function loadMap(path, size, rawSize, sec, enc) {
  const url = new URL(path, import.meta.url);
  let err;
  for (let k = 0; k < 4; k++) {
    try {
      const u = await gunzip(await download(url, size), rawSize);
      if (u.length !== rawSize) throw new Error('size ' + u.length);
      say(33, 'جارٍ تجهيز شوارع عمّان…');
      await new Promise((r) => setTimeout(r, 30));
      return decode(u, sec, enc);
    } catch (e) {
      err = e; console.warn('map download', k + 1, e && e.message);
      say(5, 'الإنترنت ضعيف، نعيد المحاولة…');
      await new Promise((r) => setTimeout(r, 1500 * (k + 1)));
    }
  }
  if (window.ldFail) window.ldFail('تعذّر تنزيل الخريطة. تأكد من الإنترنت.');
  throw err;
}
