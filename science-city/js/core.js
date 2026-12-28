import { drawEmblem } from './emblem.js';
import * as THREE from '../lib/three.module.min.js';
export { THREE };
export const $ = (s, el) => (el || document).querySelector(s);
export const SAVE_KEY = 'scity_save_v1';
const fresh = () => ({ v: 1, name: '', char: 0, coat: 0, extra: { glasses: false, bag: true, badge: true }, car: 'sedan', paint: 0, owned: ['sedan'], xp: 0, coins: 100, stars: {}, badges: [], done: {}, orbs: [], visited: [], helped: {}, daily: null, lang: 'ar', q: 'auto', sound: true, music: true, radio: 95.3, radioOn: false, pos: null, safety: 100, started: false, vol: { master: 1, music: 1, sfx: 1, voice: 1 }, sens: 1, vibe: true, stats: { time: 0, tries: 0, best: {} }, badgeAt: {} });
export let S = fresh();
try { const r = JSON.parse(localStorage.getItem(SAVE_KEY)); if (r && r.v === 1) S = Object.assign(fresh(), r); } catch (e) {}
let saveT = 0;
export function save(now) {
  clearTimeout(saveT);
  const w = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} };
  if (now) w(); else saveT = setTimeout(w, 400);
}
export function resetSave() { const l = S.lang; S = fresh(); S.lang = l; save(true); }
/* نص ثنائي اللغة: L('عربي','English') */
export const L = (ar, en) => (S.lang === 'en' ? en : ar);
export const T = (p) => (Array.isArray(p) ? L(p[0], p[1]) : p);
export const level = (xp) => Math.floor(Math.sqrt((xp === undefined ? S.xp : xp) / 100)) + 1;
export const levelFloor = (lv) => (lv - 1) * (lv - 1) * 100;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const angLerp = (a, b, t) => a + (((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * t;
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
export function labelSprite(text, color, scale) {
  /* أسماء المعالم والمباني: شارتها الخاصة فوق الاسم */
  const m = /^(📍|🌉|🏛️|🏨|🎡|🎓|🏥|🛍️|🏺|🌳|✈️|🗼|📸|🏢|🔓|🇯🇴) ?(.+)$/u.exec(text);
  if (m) {
    const name = m[2], t = canvasTex(512, 224, (g) => { drawEmblem(g, 256, 62, 56, name); g.font = '800 46px Cairo, Tahoma, sans-serif'; const w = Math.min(500, g.measureText(name).width + 44); g.fillStyle = 'rgba(8,16,34,.82)'; g.beginPath(); g.roundRect((512 - w) / 2, 130, w, 80, 24); g.fill(); g.fillStyle = color || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 256, 172, 480); });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })), k = scale || 1; s.scale.set(8 * k, 3.5 * k, 1); return s;
  }

  const t = canvasTex(512, 96, (g) => { g.font = '700 46px Cairo, Tahoma, sans-serif'; const w = Math.min(500, g.measureText(text).width + 44); g.fillStyle = 'rgba(8,16,34,.82)'; g.beginPath(); g.roundRect((512 - w) / 2, 8, w, 80, 24); g.fill(); g.fillStyle = color || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 50, 480); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
  const k = scale || 1; s.scale.set(8 * k, 1.5 * k, 1); return s;
}
export const std = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0.05 }, o || {}));
export function box(w, h, d, mat, x, y, z, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(m); return m; }
export function cyl(rt, rb, h, mat, x, y, z, parent, seg) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 16), mat); m.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(m); return m; }
export function ball(r, mat, x, y, z, parent) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), mat); m.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(m); return m; }
