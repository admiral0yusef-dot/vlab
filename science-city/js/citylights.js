/* أجواء عمّان: إنارة الأبراج والمعالم ليلاً، ضوء الطيران الأحمر، كوابل جسر عبدون الملوّنة، وبياض الثلج */
import { THREE, canvasTex } from './core.js';

export function createCityLights(scene, W) {
  const glow = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const points = (list, color, size) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(list, 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ map: glow, color, size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.visible = false; scene.add(p); return p; };
  /* النقطة الضوئية للمشهد البعيد فقط: قرب الكاميرا تتحول إلى كرة مغبّشة كبيرة وسط الشارع، فتتلاشى */
  const farOnly = (p, a, b) => { p.material.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <fog_vertex>', `#include <fog_vertex>
    float farK = smoothstep(${a}.0, ${b}.0, -mvPosition.z); gl_PointSize *= farK; if (farK <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);`); }; p.material.customProgramCacheKey = () => 'far' + a + '-' + b; };
  const tops = [], crowns = [], bases = [];
  for (const t of W.towers || []) {
    tops.push(t.x, t.top + 1.2, t.z);
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.785; crowns.push(t.x + Math.cos(a) * t.r * 0.55, t.top - 2, t.z + Math.sin(a) * t.r * 0.55); bases.push(t.x + Math.cos(a) * t.r, t.y + 2, t.z + Math.sin(a) * t.r); }
  }
  const beacon = points(tops, 0xff2a1a, 9), crown = points(crowns, 0xcfe4ff, 9), flood = points(bases, 0xffb65c, 8);
  farOnly(crown, 40, 110); farOnly(flood, 60, 150);
  /* أضوية المدينة */
  let carpet = null;
  if (W.lights) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(W.lights.P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(W.lights.C, 3));
    carpet = new THREE.Points(geo, new THREE.PointsMaterial({ map: glow, vertexColors: true, size: 2.6, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); carpet.visible = false; scene.add(carpet); farOnly(carpet, 70, 140); }
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 20, 64, 64, 63); r.addColorStop(0, '#fff7df'); r.addColorStop(0.46, '#f4e9c4'); r.addColorStop(0.5, 'rgba(244,233,196,.25)'); r.addColorStop(1, 'rgba(244,233,196,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(150,140,110,.35)'; for (const [x, y, q] of [[52, 54, 8], [74, 68, 10], [60, 80, 5], [76, 48, 4]]) { g.beginPath(); g.arc(x, y, q, 0, 6.29); g.fill(); } }), transparent: true, depthWrite: false, fog: false }));
  moon.scale.set(34, 34, 1); moon.visible = false; scene.add(moon);
  /* لو رويال: البرج كله مضوي بلون يتبدّل بين الزهري والبنفسجي والأزرق */
  const lm = W.lm || {}, extra = [];
  const veil = new THREE.MeshBasicMaterial({ color: 0xc63cff, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
  if (lm.leroyal) { for (const [r, y, h] of [[13.2, 6.2, 19.6], [11.1, 32, 30.6]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 32, 1, true), veil); m.position.y = y + h / 2; lm.leroyal.add(m); extra.push(m); } }
  /* روتانا: خط أحمر طولي */
  if (lm.rotana) { const red = new THREE.MeshBasicMaterial({ color: 0xff2430 });
    for (let i = 0; i < 16; i++) { const t = (i + 0.5) / 18, k = t < 0.5 ? 1 + 0.06 * Math.sin(t / 0.5 * 3.1416) : Math.sqrt(1 - ((t - 0.5) / 0.51) ** 2.3); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 113 / 18 + 0.1, 0.25), red); m.position.set(0, t * 113, s * (6.8 * k + 0.2)); lm.rotana.add(m); extra.push(m); } } }
  /* الفنادق الحجرية: إنارة دافية من أسفل */
  const warm = new Set();
  for (const id of ['fourseasons', 'ritz', 'fairmont', 'iskan']) if (lm[id]) lm[id].traverse((o) => { const m = o.material; if (m && m.emissive && !m.emissiveMap && m.color && m.color.r > 0.45 && m.color.b < m.color.r) warm.add(m); });
  const snowCol = new THREE.Color(0xdfe6ee), cab = new THREE.Color();
  let white = 0;
  return {
    update(night, t, snowK, day, camera) {
      const on = night > 0.45;
      beacon.visible = on && Math.sin(t * 3.2) > -0.2; beacon.material.sizeAttenuation = false; crown.visible = flood.visible = on;
      if (carpet) carpet.visible = on;
      moon.visible = on && !!camera; if (moon.visible) moon.position.set(camera.position.x - 380, camera.position.y + 330, camera.position.z - 620);
      for (const m of extra) m.visible = on;
      veil.color.setHSL(0.64 + 0.28 * (0.5 + 0.5 * Math.sin(t * 0.35)), 0.95, 0.55);
      for (const m of warm) { m.emissive.set(0xffb45a); m.emissiveIntensity = on ? 0.5 : 0; }
      /* إضاءة غامرة دافئة على حجر المعالم */
      for (const m of W.floodMats || []) { m.emissive.set(0xffb56a); m.emissiveIntensity = on ? 0.3 : 0; }
      /* عبدون: أبراج صفرا دافية دائماً، والكوابل تتبدّل ألوانها بهدوء */
      if (W.cableMat) { if (on) W.cableMat.color.copy(cab.setHSL((0.12 + t * 0.025) % 1, 1, 0.52)); else W.cableMat.color.set(0xf2f2f2); }
      if (W.pylonMat) { W.pylonMat.emissive.set(on ? 0xffd66b : 0x000000); W.pylonMat.emissiveIntensity = on ? 0.62 : 0; }
      /* الثلج يتراكم ببطء على الأرض والأسطح ويذوب ببطء */
      white += (snowK - white) * 0.02; const k = Math.max(0, white - 0.02);
      for (const m of W.snowMats || []) { m.emissive.copy(snowCol); m.emissiveIntensity = k * (0.08 + day * 0.62); }
    },
    setSnow(v) { white = v; },
  };
}
