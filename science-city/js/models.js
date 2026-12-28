/* مجسمات سيارات مرخصة (CC BY 4.0، vinish.dev) بصيغة مضغوطة من tools/vehicles/bake.py.
   كل مجسم بثلاث دقات: hi لسيارة اللاعب، lo للسير القريب، far للبعيد والمركون. إذا تعذّر التحميل تبقى الأشكال المرسومة. */
import { THREE } from './core.js';

const BASE = new URL('../assets/vehicles/', import.meta.url);
export const MODEL_OF = {
  sedan: 'electric-luxury-fastback', taxi: 'electric-luxury-fastback', servees: 'electric-luxury-fastback', police: 'electric-luxury-fastback', lux: 'flagship-luxury-saloon',
  hybrid: 'electric-luxury-fastback', ev: 'electric-luxury-fastback',
  suv: 'luxury-suv', x4: 'luxury-suv', bigsuv: 'luxury-suv', rover: 'luxury-suv',
  pickup: 'luxury-crew-cab-pickup', evpick: 'desert-performance-pickup',
  sport: 'v12-grand-tourer', muscle: 'v12-grand-tourer', race: 'v12-grand-tourer', super: 'mid-engine-supercar',
  van: 'vip-luxury-van', ambulance: 'vip-luxury-van', rescue: 'vip-luxury-van',
  hatch: 'electric-luxury-fastback', prius: 'electric-luxury-fastback', evx: 'luxury-suv', box4: 'luxury-suv', lc70: 'luxury-crew-cab-pickup', cyber: 'desert-performance-pickup', p911: 'mid-engine-supercar'
};
const data = new Map(), wait = new Map();

async function fetchLevel(name, level) {
  const res = await fetch(new URL(`${name}.${level}.vgz`, BASE));
  if (!res.ok) throw new Error(res.status);
  let buf = await res.arrayBuffer();
  const u = new Uint8Array(buf, 0, 2);
  if (u[0] === 0x1f && u[1] === 0x8b) buf = await new Response(new Response(buf).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(buf).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), at = 4 + n;
  meta.parts = meta.parts.map((p) => ({
    part: p.part, g: p.g, nv: p.nv,
    p: new Int16Array(buf, at + p.p, p.nv * 3), n: new Int8Array(buf, at + p.n, p.nv * 3), c: new Uint8Array(buf, at + p.c, p.nv * 3), r: new Uint8Array(buf, at + p.r, p.nv * 2),
    i: p.nv < 65536 ? new Uint16Array(buf, at + p.i, p.ni) : new Uint32Array(buf, at + p.i, p.ni)
  }));
  return meta;
}
function load(name, level) {
  const key = name + '.' + level;
  if (!wait.has(key)) wait.set(key, fetchLevel(name, level).then((m) => (data.set(key, m), true), (e) => { console.warn('vehicle model', key, e.message); return false; }));
  return wait.get(key);
}
/* تحميل دقة السير قبل بناء المدينة، بمهلة حتى لا تعلق اللعبة على شبكة بطيئة */
export function loadModels(ms = 20000, onStep) {
  const names = [...new Set(Object.values(MODEL_OF))]; let done = 0;
  return Promise.race([Promise.all(names.map((n) => Promise.resolve(load(n, 'lo')).then((r) => { if (onStep) onStep(++done, names.length); return r; }))), new Promise((r) => setTimeout(r, ms))]);
}
export const loadHi = (type) => (MODEL_OF[type] ? load(MODEL_OF[type], 'hi') : Promise.resolve(false));
export const model = (type, level = 'lo') => (MODEL_OF[type] ? data.get(MODEL_OF[type] + '.' + level) : undefined);

/* دمج أجزاء في هندسة واحدة: match(part, group) يختار، وoffset(part) يزيحها، ثم تكبير s وتوسيط الطول */
export function merge(m, match, s, offset) {
  const list = m.parts.filter((p) => match(p.part, p.g));
  let nv = 0, ni = 0; for (const p of list) { nv += p.nv; ni += p.i.length; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), R = new Float32Array(nv * 2), I = new (nv > 65535 ? Uint32Array : Uint16Array)(ni);
  let v = 0, i = 0;
  for (const p of list) {
    const o = offset ? offset(p.part) : null;
    for (let k = 0; k < p.nv * 3; k++) { P[v * 3 + k] = (p.p[k] / 4000 + (o ? o[k % 3] : 0)) * s; N[v * 3 + k] = p.n[k] / 127; const c = p.c[k] / 255; C[v * 3 + k] = c * c; }
    /* ناظم صفري يعطي NaN في التظليل فيسوّد المشهد كله مع الوهج */
    for (let k = v * 3; k < (v + p.nv) * 3; k += 3) if (!N[k] && !N[k + 1] && !N[k + 2]) N[k + 1] = 1;
    for (let k = 0; k < p.nv * 2; k++) R[v * 2 + k] = p.r[k] / 255;
    for (let k = 0; k < p.i.length; k++) I[i++] = p.i[k] + v;
    v += p.nv;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.setAttribute('rm', new THREE.BufferAttribute(R, 2)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nv * 2), 2));
  g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}
