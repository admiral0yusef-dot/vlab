/* لوحة منصة «حصص أونلاين» على المبنى المطل على دوار الداخلية */
import * as THREE from '../lib/three.module.min.js';

/* موقع مبنى حصص أونلاين: جنوب دوار الداخلية على شرق شارع الملك حسين (من خرائط الأستاذ) */
export const HISAS_AT = { x: 0, z: 468 };

/* أكبر مبنى عند الموقع، وواجهته المطلة على الشارع (غرباً) */
export function pickBuilding(list) {
  let b = null, bs = -1e9;
  for (const q of list) { const d = Math.hypot(q.x - HISAS_AT.x, q.z - HISAS_AT.z); if (d > 40) continue; const s = q.w * q.d - d * 12; if (s > bs) { bs = s; b = q; } }
  if (!b) return null;
  const C = Math.cos(b.a), S = Math.sin(b.a);
  let best = null, f = -2;
  for (const [nx, nz, half, len] of [[C, -S, b.w / 2, b.d], [-C, S, b.w / 2, b.d], [S, C, b.d / 2, b.w], [-S, -C, b.d / 2, b.w]]) if (-nx > f) { f = -nx; best = { b, nx, nz, half, len }; }
  return best;
}

function signTexture(renderer) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c), img = new Image();
  const draw = () => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1024, 512);
    g.strokeStyle = '#253a75'; g.lineWidth = 16; g.strokeRect(8, 8, 1008, 496);
    if (img.complete && img.naturalWidth) g.drawImage(img, 34, 56, 400, 400);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    g.fillStyle = '#253a75'; g.font = '900 120px Cairo, Tahoma, sans-serif'; g.fillText('حصص أونلاين', 718, 180, 500);
    g.fillStyle = '#c42340'; g.fillRect(468, 288, 500, 104);
    g.direction = 'ltr'; g.fillStyle = '#ffffff'; g.font = '800 68px Cairo, Arial, sans-serif'; g.fillText('hisas.online', 718, 342);
    tex.needsUpdate = true;
  };
  img.onload = draw; img.src = new URL('../img/hisas.png', import.meta.url).href;
  draw(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

export function hisasSign(scene, pick, groundY) {
  const { b, nx, nz, half, len } = pick, yaw = Math.atan2(nx, nz), top = groundY + b.h;
  const mat = new THREE.MeshBasicMaterial({ map: signTexture(), color: 0xd8d8d8 });
  const frame = new THREE.MeshStandardMaterial({ color: 0x253a75, roughness: 0.5, metalness: 0.4 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = yaw; scene.add(o); return o; };
  /* لوحة على الواجهة */
  const w = Math.min(len - 0.6, 13), h = w / 2, fy = top - h / 2 - 0.5, off = half + 0.22;
  add(new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.2), frame, b.x + nx * (off - 0.1), fy, b.z + nz * (off - 0.1));
  add(new THREE.PlaneGeometry(w, h), mat, b.x + nx * (off + 0.02), fy, b.z + nz * (off + 0.02));
  /* لوحة على السطح تُرى من بعيد */
  const rw = w, rh = rw / 2, ry = top + 1.4 + rh / 2, o2 = half - 0.6;
  for (const q of [-rw * 0.35, rw * 0.35]) add(new THREE.BoxGeometry(0.25, 1.8, 0.25), frame, b.x + nx * o2 + nz * q, top + 0.8, b.z + nz * o2 - nx * q);
  add(new THREE.BoxGeometry(rw + 0.3, rh + 0.3, 0.2), frame, b.x + nx * (o2 - 0.12), ry, b.z + nz * (o2 - 0.12));
  add(new THREE.PlaneGeometry(rw, rh), mat, b.x + nx * (o2 + 0.01), ry, b.z + nz * (o2 + 0.01));
}
