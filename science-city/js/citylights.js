/* أجواء عمّان: إنارة الأبراج والمعالم ليلاً، ضوء الطيران الأحمر، كوابل جسر عبدون الملوّنة، وبياض الثلج */
import { THREE, canvasTex } from './core.js';

export function createCityLights(scene, W) {
  const glow = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const points = (list, color, size) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(list, 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ map: glow, color, size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.visible = false; scene.add(p); return p; };
  const tops = [], crowns = [], bases = [];
  for (const t of W.towers || []) {
    tops.push(t.x, t.top + 1.2, t.z);
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.785; crowns.push(t.x + Math.cos(a) * t.r * 0.55, t.top - 2, t.z + Math.sin(a) * t.r * 0.55); bases.push(t.x + Math.cos(a) * t.r, t.y + 2, t.z + Math.sin(a) * t.r); }
  }
  const beacon = points(tops, 0xff2a1a, 9), crown = points(crowns, 0xcfe4ff, 9), flood = points(bases, 0xffb65c, 8);
  const snowCol = new THREE.Color(0xdfe6ee), cab = new THREE.Color();
  let white = 0;
  return {
    update(night, t, snowK, day) {
      const on = night > 0.45;
      beacon.visible = on && Math.sin(t * 3.2) > -0.2; beacon.material.sizeAttenuation = false; crown.visible = flood.visible = on;
      /* إضاءة غامرة دافئة على حجر المعالم */
      for (const m of W.floodMats || []) { m.emissive.set(0xffb56a); m.emissiveIntensity = on ? 0.3 : 0; }
      if (W.cableMat) { if (on) W.cableMat.color.copy(cab.setHSL((t * 0.03) % 1, 0.85, 0.62)); else W.cableMat.color.set(0xf2f2f2); }
      if (W.pylonMat) { W.pylonMat.emissive.set(on ? 0x6f86ff : 0x000000); W.pylonMat.emissiveIntensity = on ? 0.45 : 0; }
      /* الثلج يتراكم ببطء على الأرض والأسطح ويذوب ببطء */
      white += (snowK - white) * 0.02; const k = Math.max(0, white - 0.02);
      for (const m of W.snowMats || []) { m.emissive.copy(snowCol); m.emissiveIntensity = k * (0.08 + day * 0.62); }
    },
    setSnow(v) { white = v; },
  };
}
