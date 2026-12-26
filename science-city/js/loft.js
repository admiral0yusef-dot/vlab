/* سطح أملس يمر بمقاطع عرضية متتالية (لهياكل السيارات وأجسام الشخصيات) */
import { THREE } from './core.js';

const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
/* مفاتيح [[t, v...], ...] ← قيم مستوفاة بنعومة */
export function spline(keys, t) {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[Math.max(0, i - 1)], b = keys[i], c = keys[i + 1], d = keys[Math.min(keys.length - 1, i + 2)];
  const u = Math.min(1, Math.max(0, (t - b[0]) / (c[0] - b[0] || 1)));
  return b.slice(1).map((_, k) => cr(a[k + 1], b[k + 1], c[k + 1], d[k + 1], u));
}
/* rings: مصفوفة حلقات، كل حلقة نقاط [x,y,z] بالعدد نفسه. closed: تغلق الحلقة، caps: أغطية الطرفين */
export function loft(rings, closed = true, caps = true) {
  const n = rings[0].length, pos = [], uv = [], idx = [];
  rings.forEach((r, j) => r.forEach((p, i) => { pos.push(...p); uv.push(i / (n - 1), j / (rings.length - 1)); }));
  const m = closed ? n : n - 1;
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < m; i++) { const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, d = b + n; idx.push(a, b, c, b, d, c); }
  if (caps) for (const [j, flip] of [[0, true], [rings.length - 1, false]]) {
    const r = rings[j], c = [0, 0, 0]; for (const p of r) for (let k = 0; k < 3; k++) c[k] += p[k] / n;
    const base = pos.length / 3; pos.push(...c); uv.push(0.5, 0.5); for (const p of r) { pos.push(...p); uv.push(0.5, 0.5); }
    for (let i = 0; i < n; i++) { const a = base + 1 + i, b = base + 1 + (i + 1) % n; if (flip) idx.push(base, b, a); else idx.push(base, a, b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* مقطع "مستطيل ناعم" في المستوى الأفقي: نصف عرض a ونصف عمق b */
export function oval(a, b, y, cz = 0, n = 24, p = 2.4) {
  const out = []; for (let i = 0; i < n; i++) { const t = -i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); out.push([Math.sign(c) * Math.abs(c) ** (2 / p) * a, y, Math.sign(s) * Math.abs(s) ** (2 / p) * b + cz]); } return out;
}

/* دمج القطع الثابتة ذات المادة نفسها داخل كل مجموعة: نداءات رسم أقل على الهاتف */
export function mergeStatic(root, keep) {
  const groups = []; root.traverse((o) => groups.push(o));
  for (const g of groups) {
    const by = new Map();
    for (const m of g.children) {
      if (!m.isMesh || m.isInstancedMesh || m.children.length || !m.visible || Array.isArray(m.material) || keep.has(m)) continue;
      const k = m.material.uuid + (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '') + m.renderOrder;
      if (!by.has(k)) by.set(k, []); by.get(k).push(m);
    }
    for (const list of by.values()) {
      if (list.length < 2) continue;
      const parts = list.map((m) => { m.updateMatrix(); const x = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); x.applyMatrix4(m.matrix); return x; });
      const out = new THREE.BufferGeometry();
      for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]]) {
        let n = 0; for (const p of parts) n += p.attributes.position.count * size;
        const a = new Float32Array(n); let at = 0; for (const p of parts) { if (p.attributes[name]) a.set(p.attributes[name].array, at); at += p.attributes.position.count * size; }
        out.setAttribute(name, new THREE.BufferAttribute(a, size));
      }
      const f = list[0], m = new THREE.Mesh(out, f.material); m.castShadow = f.castShadow; m.receiveShadow = f.receiveShadow; m.renderOrder = f.renderOrder;
      for (const x of list) g.remove(x); for (const p of parts) p.dispose(); g.add(m);
    }
  }
  return root;
}
