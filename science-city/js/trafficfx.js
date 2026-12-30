/* مشهد السير: أضواء الفرامل والغمّازات وإنارة الليل على الإسفلت. رسمتان فقط لكل السيارات مهما كثرت. */
import { THREE } from './core.js';
const MAXG = 420, MAXP = 72;
export function createTrafficFx(scene) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(MAXG * 3), col = new Float32Array(MAXG * 4), size = new Float32Array(MAXG);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aColor', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aSize', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { scale: { value: 600 } }, vertexShader: 'attribute float aSize; attribute vec4 aColor; uniform float scale; varying vec4 vC; void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(aSize * scale / max(0.4, -mv.z), 64.0); gl_Position = projectionMatrix * mv; }', fragmentShader: 'varying vec4 vC; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = (1.0 - smoothstep(0.15, 1.0, r)) * vC.a; if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb * (1.0 + (1.0 - smoothstep(0.0, 0.4, r))), a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 5; scene.add(pts);
  /* بقعة ضوء ناعمة على الأرض */
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'), gr = c.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
  const pm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.3, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), pm, MAXP); pools.instanceMatrix.setUsage(THREE.DynamicDrawUsage); pools.frustumCulled = false; pools.renderOrder = 3; scene.add(pools);
  const o = new THREE.Object3D(), tint = new THREE.Color(); o.rotation.order = 'YXZ';
  let n = 0, p = 0;
  const dot = (x, y, z, r, gg, b, a, s) => { if (n >= MAXG) return; pos[n * 3] = x; pos[n * 3 + 1] = y; pos[n * 3 + 2] = z; col[n * 4] = r; col[n * 4 + 1] = gg; col[n * 4 + 2] = b; col[n * 4 + 3] = a; size[n] = s; n++; };
  return {
    begin() { n = 0; p = 0; },
    /* v: المركبة، brake، blink: -1 يسار، 1 يمين، 2 الأربعة، night، pool: ارسم إنارة الأرض */
    car(v, brake, blink, night, pool, t) {
      const m = v.m, sy = Math.sin(v.yaw), cy = Math.cos(v.yaw), pitch = m.rotation.x, w = v.W / 2 - 0.22, L = v.L, big = v.L > 3.2;
      const at = (lx, ly, lz) => [v.x + cy * lx + sy * lz, m.position.y + ly - Math.sin(pitch) * lz, v.z - sy * lx + cy * lz]; /* lx موجب = يسار السيارة */
      const ry = big ? 1.05 : 0.82;
      for (const k of [1, -1]) {
        if (brake || night) { const [x, y, z] = at(k * w, ry, -L - 0.04); dot(x, y, z, 1, 0.06, 0.02, brake ? 0.95 : 0.4, brake ? (night ? 0.75 : 0.5) : 0.34); }
        if (night) { const [x, y, z] = at(k * w, big ? 0.85 : 0.66, L + 0.04); dot(x, y, z, 1, 0.93, 0.72, 0.6, 0.46); }
      }
      if (blink && Math.floor(t * 2.8) % 2 === 0) for (const k of blink === 2 ? [1, -1] : [-blink]) for (const lz of [L + 0.03, -L - 0.05]) { const [x, y, z] = at(k * (w + 0.1), ry - 0.06, lz); dot(x, y, z, 1, 0.55, 0.02, 0.95, 0.46); }
      if (pool && night && p < MAXP - 1) {
        for (const [lz, sx, sz, hex] of [[L + 4.2, v.W + 1.6, 8, 0xfff0c8], [-L - 0.9, v.W + 0.4, 2.2, brake ? 0xff1a0a : 0x801008]]) {
          const [x, y, z] = at(0, 0.09, lz); o.position.set(x, y, z); o.rotation.set(pitch, v.yaw, 0); o.scale.set(sx, 1, sz); o.updateMatrix(); pools.setMatrixAt(p, o.matrix); pools.setColorAt(p, tint.setHex(hex)); p++;
        }
      }
    },
    end(height, wet) {
      mat.uniforms.scale.value = height; pm.opacity = 0.24 + wet * 0.3;
      g.setDrawRange(0, n); for (const k of ['position', 'aColor', 'aSize']) g.attributes[k].needsUpdate = true;
      pools.count = p; pools.visible = p > 0; pools.instanceMatrix.needsUpdate = true; if (pools.instanceColor) pools.instanceColor.needsUpdate = true;
    },
    get count() { return { dots: n, pools: p }; },
  };
}
