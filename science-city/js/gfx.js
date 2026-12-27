/* خامات إجرائية عالية الدقة، وسماء تعكس على المعادن والزجاج، وتوهّج سينمائي */
import { THREE, rng, canvasTex } from './core.js';

const tex = (w, h, draw, aniso = 8) => { const t = canvasTex(w, h, draw, true); t.anisotropy = aniso; return t; };
/* خريطة نتوءات من خريطة ارتفاع رمادية */
export function normalFrom(t, strength = 2) {
  const src = t.image, w = src.width, h = src.height, d = src.getContext('2d').getImageData(0, 0, w, h).data;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), out = g.createImageData(w, h);
  const H = (x, y) => d[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const nx = (H(x - 1, y) - H(x + 1, y)) * strength, ny = (H(x, y + 1) - H(x, y - 1)) * strength, l = Math.hypot(nx, ny, 1), k = (y * w + x) * 4; out.data[k] = (nx / l * 0.5 + 0.5) * 255; out.data[k + 1] = (ny / l * 0.5 + 0.5) * 255; out.data[k + 2] = (1 / l * 0.5 + 0.5) * 255; out.data[k + 3] = 255; }
  g.putImageData(out, 0, 0); const n = new THREE.CanvasTexture(c); n.wrapS = n.wrapT = THREE.RepeatWrapping; n.anisotropy = 4; return n;
}
const speckle = (g, w, h, n, lo, hi, a, s, seed) => { const r = rng(seed); for (let i = 0; i < n; i++) { const v = lo + r() * (hi - lo) | 0; g.fillStyle = `rgba(${v},${v},${v},${a})`; g.fillRect(r() * w, r() * h, s * (0.5 + r()), s * (0.5 + r())); } };
export const asphaltTex = (hi) => tex(hi ? 512 : 256, hi ? 512 : 256, (g) => { const w = g.canvas.width; g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, w); speckle(g, w, w, w * w / (hi ? 22 : 60), 140, 250, hi ? 0.55 : 0.22, 2, 11); const r = rng(5); g.strokeStyle = 'rgba(70,70,70,.35)'; g.lineWidth = 1; for (let i = 0; i < 14; i++) { let x = r() * w, y = r() * w; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 34; y += r() * 26; g.lineTo(x, y); } g.stroke(); } });
export const pavingTex = () => tex(256, 256, (g) => { g.fillStyle = '#8f8a80'; g.fillRect(0, 0, 256, 256); const r = rng(9); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { const v = 205 + r() * 45 | 0; g.fillStyle = `rgb(${v},${v - 4},${v - 12})`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); if (x === 3 && y % 2) g.fillRect(-30, y * 32 + 2, 60, 28); } speckle(g, 256, 256, 2500, 90, 255, 0.25, 2, 3); });
export const groundTex = () => tex(512, 512, (g) => { g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, 512, 512); const r = rng(21); for (let i = 0; i < 60; i++) { const x = r() * 512, y = r() * 512, rad = 20 + r() * 60, v = r() < 0.5 ? 185 : 255, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(${v},${v},${v},.18)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); } speckle(g, 512, 512, 14000, 150, 255, 0.4, 2, 4); });

/* واجهة حجر عمّاني: 4 طوابق × 4 نوافذ. kind: day | night | rough (أخضر = الخشونة، أزرق = المعدنية) | height */
export function facadeTex(kind, variant, size) {
  return tex(size, size, (g) => {
    const k = size / 1024; g.scale(k, k);
    const r = rng(7 + variant * 13), o = rng(100 + variant);
    const fill = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    if (kind === 'night') fill('#000', 0, 0, 1024, 1024); else if (kind === 'rough') fill('rgb(0,235,0)', 0, 0, 1024, 1024); else if (kind === 'height') fill('#8a8a8a', 0, 0, 1024, 1024); else fill(variant ? '#d9ccb0' : '#e4d9c2', 0, 0, 1024, 1024);
    if (kind === 'day' || kind === 'height') { /* مداميك الحجر */
      for (let y = 0, row = 0; y < 1024; y += 32, row++) for (let x = -(row % 2) * 34; x < 1024;) { const w = 52 + r() * 40, v = r(); if (kind === 'day') { const b = (variant ? 188 : 200) + v * 44; fill(`rgb(${b + 8},${b - 4},${b - 30})`, x + 2, y + 2, w - 3, 29); fill('rgba(255,255,255,.22)', x + 2, y + 2, w - 3, 2); fill('rgba(70,50,20,.20)', x + 2, y + 29, w - 3, 2); } else { const b = 140 + v * 60 | 0; fill(`rgb(${b},${b},${b})`, x + 2, y + 2, w - 3, 29); } x += w; }
      if (kind === 'day') speckle(g, 1024, 1024, 12000, 80, 255, 0.18, 2, 77 + variant);
    }
    for (let fy = 0; fy < 4; fy++) {
      const Y = fy * 256;
      if (kind === 'day') { fill('#f1e9d6', 0, Y + 240, 1024, 12); fill('rgba(80,60,30,.3)', 0, Y + 252, 1024, 4); } if (kind === 'height') fill('#fff', 0, Y + 240, 1024, 12);
      for (let fx = 0; fx < 4; fx++) {
        const x = fx * 256 + 66, y = Y + 56, w = 124, h = 150, arch = variant === 0 && fy === 3, lit = o() < 0.42, curtain = o(), shutter = o() < 0.3, balcony = fx % 2 === variant && fy < 3 && o() < 0.75;
        const hole = (c, pad) => { g.fillStyle = c; g.fillRect(x - pad, y - pad, w + pad * 2, h + pad * 2); if (arch) { g.beginPath(); g.arc(x + w / 2, y - pad, w / 2 + pad, Math.PI, 0); g.fill(); } };
        if (kind === 'night') { if (lit) { hole(o() < 0.8 ? '#ffd58a' : '#cfe8ff', -6); fill('#000', x + w / 2 - 4, y - 40, 8, h + 40); fill('rgba(0,0,0,.45)', x, y, w, h * curtain * 0.5); } continue; }
        if (kind === 'rough') { hole('rgb(0,20,230)', -6); continue; }
        if (kind === 'height') { hole('#fff', 14); hole('#222', 0); fill('#ddd', x + w / 2 - 4, y, 8, h); if (balcony) fill('#fff', x - 34, y + h - 4, w + 68, 30); continue; }
        hole('#f3ecdb', 14); hole('#5b4a34', 3);
        const gr = g.createLinearGradient(x, y - 40, x + w, y + h); gr.addColorStop(0, '#a9c6dd'); gr.addColorStop(0.45, '#4f6f8c'); gr.addColorStop(1, '#1d2b3a'); hole(gr, -4);
        if (curtain < 0.45) fill('rgba(236,224,200,.75)', x + 6, y + 6, w - 12, 30 + curtain * 110);
        fill('#e9e2d2', x + w / 2 - 3, y - (arch ? 40 : 0), 6, h + (arch ? 40 : 0)); fill('#e9e2d2', x, y + 50, w, 5);
        if (shutter) { for (const sx of [x - 36, x + w + 12]) { fill(variant ? '#6b4a32' : '#3f5d52', sx, y, 24, h); for (let q = y + 6; q < y + h; q += 12) fill('rgba(0,0,0,.28)', sx + 3, q, 18, 3); } }
        fill('#f6f1e3', x - 20, y + h + 3, w + 40, 12); fill('rgba(60,40,20,.35)', x - 16, y + h + 15, w + 32, 9);
        if (balcony) { fill('#cabb9a', x - 34, y + h + 2, w + 68, 18); fill('rgba(30,20,10,.35)', x - 30, y + h + 20, w + 60, 16); fill('#2b2f36', x - 34, y + h - 58, w + 68, 7); for (let q = x - 30; q <= x + w + 30; q += 17) fill('#2b2f36', q, y + h - 56, 4, 58); }
        else if (!arch && o() < 0.28) { fill('#e8edf0', x + w - 56, y + h + 20, 60, 30); fill('#9aa4ac', x + w - 48, y + h + 26, 30, 18); }
      }
    }
  });
}

/* خريطة بيئة من ألوان السماء الحالية: تعطي الزجاج والدهان انعكاساً حقيقياً */
export function makeEnv(renderer) {
  const scene = new THREE.Scene(), U = { top: { value: new THREE.Color(0x4f8fe0) }, hor: { value: new THREE.Color(0xbfd9f5) }, gnd: { value: new THREE.Color(0x8a7a62) }, sun: { value: new THREE.Vector3(0.4, 0.6, 0.6).normalize() }, sunC: { value: new THREE.Color(1, 0.9, 0.7) } };
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: U, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform vec3 top,hor,gnd,sun,sunC;varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=d.y>0.0?mix(hor,top,pow(d.y,0.5)):mix(hor,gnd,min(1.0,-d.y*6.0));c+=sunC*(pow(max(dot(d,sun),0.0),400.0)*12.0+pow(max(dot(d,sun),0.0),8.0)*0.35);float b=step(0.55,fract(atan(d.z,d.x)*9.0))*step(abs(d.y-0.04),0.05+0.04*sin(atan(d.z,d.x)*23.0));c=mix(c,gnd*1.5,b*0.6);gl_FragColor=vec4(c,1.0);}' })));
  const pm = new THREE.PMREMGenerator(renderer); let rt = null;
  return (top, hor, day, sunDir) => { U.top.value.copy(top); U.hor.value.copy(hor); U.gnd.value.setHex(0x8a7a62).multiplyScalar(0.12 + 0.88 * day); U.sun.value.copy(sunDir).normalize(); U.sunC.value.setRGB(1, 0.78 + 0.15 * day, 0.55 + 0.3 * day).multiplyScalar(day); const old = rt; rt = pm.fromScene(scene, 0.02); if (old) old.dispose(); return rt.texture; };
}
