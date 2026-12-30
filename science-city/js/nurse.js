/* الممرض أحمد القاق (المدير التنفيذي) واقف على باب «الوردة البيضاء» ويرحّب بالزوار */
import * as THREE from '../lib/three.module.min.js';
import { $, S, L, labelSprite, canvasTex } from './core.js';
import { makePerson, attach, drive, BONE } from './people.js';
import { voice, hush } from './audio.js';

const Y0 = 0.14;                 /* فوق درجة الباب */
let N = null;

export function uniform(h) {
  const tube = new THREE.MeshStandardMaterial({ color: 0x0f1115, roughness: 0.45, metalness: 0.2 }), metal = new THREE.MeshStandardMaterial({ color: 0xd5d9e0, roughness: 0.25, metalness: 0.85 });
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const curve = new THREE.CatmullRomCurve3([V(0.085, 1.24, 0.175), V(0.095, 1.38, 0.165), V(0.085, 1.50, 0.10), V(0.075, 1.565, 0.01), V(0, 1.575, -0.075), V(-0.075, 1.565, 0.01), V(-0.085, 1.49, 0.105), V(-0.07, 1.40, 0.16), V(-0.052, 1.35, 0.17)]);
  attach(h, BONE.spine2, new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.008, 6), tube));
  const piece = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.018, 18), metal); piece.rotation.x = Math.PI / 2; piece.position.set(0.085, 1.22, 0.177); attach(h, BONE.spine2, piece);
  const tex = canvasTex(512, 288, (g) => { g.scale(2, 2); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 144); g.fillStyle = '#2a2a86'; g.fillRect(0, 0, 256, 48); g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillStyle = '#fff'; g.font = '800 30px Cairo, Tahoma, sans-serif'; g.fillText('الوردة البيضاء', 128, 25, 240); g.fillStyle = '#111827'; g.font = '900 36px Cairo, Tahoma, sans-serif'; g.fillText('أحمد القاق', 128, 82, 240); g.fillStyle = '#4b5563'; g.font = '700 24px Cairo, Tahoma, sans-serif'; g.fillText('ممرض', 128, 122, 240); });
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.051), new THREE.MeshBasicMaterial({ map: tex, color: 0xd0d0d0 })); badge.position.set(-0.085, 1.33, 0.178); badge.rotation.y = -0.3; attach(h, BONE.spine2, badge);
}

export function buildNurse(root, lx, lz) {
  const h = makePerson('ahmad'); h.position.set(lx, Y0, lz); root.add(h); uniform(h);
  const tag = labelSprite('الممرض أحمد القاق', '#fff', 0.17); tag.position.set(lx, Y0 + 2.12, lz); root.add(tag);
  root.updateMatrixWorld(true);
  const at = new THREE.Vector3(lx, 0, lz).applyMatrix4(root.matrixWorld);
  N = { h, tag, x: at.x, z: at.z, yaw: root.rotation.y, near: false, t: 0, pop: 0 };
  const el = $('#rose'); if (el) el.addEventListener('click', (e) => { N.pop = 0; el.hidden = true; if (e.target.closest('button')) hush('nurse-1'); });
}

/* تُستدعى كل إطار: يلتفت للزائر القريب، يلوّح ثم يتكلم، وتظهر بطاقة الترحيب مرة لكل زيارة */
export function updateNurse(dt, pos, inside, sfx) {
  if (!N) return;
  const el = $('#rose'), dx = pos.x - N.x, dz = pos.z - N.z, d = inside ? 1e9 : Math.hypot(dx, dz);
  N.h.visible = d < 220; N.tag.visible = d < 45;
  if (!N.near && d < 16) {
    N.near = true; N.t = 0; N.pop = 14;
    if (S.lang === 'ar' && S.sound) voice('nurse-1', 1, 0, true); else if (sfx) sfx('coin');   /* بصوت أحمد نفسه */
    if (el) { el.querySelector('b').textContent = L('أهلاً وسهلاً بشركة الوردة البيضاء', 'Welcome to White Rose'); el.querySelector('p').textContent = L('أنا الممرض أحمد القاق، المدير التنفيذي. بنوفر ممرضين وممرضات لرعاية المرضى بالبيت على مدار الساعة، ومرخصين من وزارة الصحة.', 'I am nurse Ahmad Al-Qaq, the executive director. We provide licensed home nursing around the clock.'); el.hidden = false; }
  } else if (N.near && d > 30) { N.near = false; hush('nurse-1'); N.pop = 0; if (el) el.hidden = true; }
  if (N.pop > 0) { N.pop -= dt; if ((N.pop <= 0 || inside) && el) { N.pop = 0; el.hidden = true; } }
  if (!N.h.visible) return;
  N.t += dt;
  let turn = 0;
  if (d < 25) { turn = Math.atan2(dx, dz) - N.yaw; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); turn = Math.max(-1.3, Math.min(1.3, turn)); }
  N.h.rotation.y += (turn - N.h.rotation.y) * Math.min(1, dt * 4);
  /* يلوّح مع «أهلاً وسهلاً»، يحكي مع باقي تسجيله (13 ثانية)، ثم يرجع يلوّح ويحكي */
  const c = N.t % 17;
  drive(N.h, N.near ? (c < 4 ? 'wave' : c < 13 ? 'talk' : 'wave') : 'idle', dt, 0);
}
