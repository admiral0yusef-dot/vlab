/* مباني العلوم: فروع موزّعة على الخريطة لكل مادة، وعلى كل مبنى (ومنها الأربعة الأصلية) يافطة ترحيب كبيرة بصورة الأستاذ يوسف */
import { THREE, L, canvasTex, std, box, cyl, labelSprite } from './core.js';
import { AREAS, PLACES } from './data.js';

export const SCI = [];       /* {sub, x, z, yaw, door:{x,z}, ar, en} */
export const SUBS = ['chem', 'phys', 'bio', 'earth'];
const ANCHORS = { chem: ['sweifieh', 'c2'], phys: ['abdoun', 'gardens'], bio: ['shmeisani', 'mecca'], earth: ['c7', 'weibdeh'] };
const TINT = { chem: 0x22c55e, phys: 0xf59e0b, bio: 0xa855f7, earth: 0xb45309 };
const HEAD = { chem: 'مبنى الكيمياء', phys: 'مبنى الفيزياء', bio: 'مبنى الأحياء', earth: 'مبنى علوم الأرض' };
const HEAD_EN = { chem: 'Chemistry building', phys: 'Physics building', bio: 'Biology building', earth: 'Earth science building' };

let face = null; const waiting = [];
function portrait(draw) {
  if (!face) { face = new Image(); face.onload = () => waiting.splice(0).forEach((f) => f()); face.src = 'img/yousef-labcoat.webp?2'; }
  if (face.complete && face.naturalWidth) draw(); else waiting.push(draw);
}
/* يافطة 2:1 على عمودين فوق واجهة المبنى */
function billboard(sub, w) {
  const g = new THREE.Group(), h = w / 2, color = '#' + TINT[sub].toString(16).padStart(6, '0');
  let ctx; const tex = canvasTex(1024, 512, (c) => { ctx = c; paint(c, false); });
  function paint(c, pic) {
    c.fillStyle = '#0b1b33'; c.fillRect(0, 0, 1024, 512); c.fillStyle = color; c.fillRect(0, 0, 1024, 22); c.fillRect(0, 490, 1024, 22);
    if (pic) c.drawImage(face, 0, 0, face.naturalWidth, face.naturalHeight, 24, 36, 264, 440);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = L('rtl', 'ltr');
    const x = 660, put = (t, y, size, col, weight) => { c.fillStyle = col; c.font = (weight || 800) + ' ' + size + 'px Cairo, Tahoma'; c.fillText(t, x, y, 700); };
    put(L('أهلاً وسهلاً بكم في', 'Welcome to the'), 96, 54, '#e2e8f0');
    put(L(HEAD[sub], HEAD_EN[sub]), 210, 108, color, 900);
    put(L('ادخل وجرّب التجارب بنفسك', 'Come in and run the experiments'), 328, 46, '#ffffff');
    put(L('مع الأستاذ يوسف القاق', 'with Mr. Yousef Al-Qaaq'), 420, 42, '#fde68a');
  }
  portrait(() => { paint(ctx, true); tex.needsUpdate = true; });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); g.add(panel);
  const metal = std(0x475569, { metalness: 0.7, roughness: 0.4 });
  box(w + 0.5, h + 0.5, 0.25, metal, 0, 0, -0.16, g);
  for (const s of [-1, 1]) cyl(0.18, 0.18, 3, metal, s * w * 0.3, -h / 2 - 1.3, -0.3, g, 8);
  return g;
}

/* مكان على جانب شارع قريب من المنطقة، بعيد عن الإسفلت وعن أي مبنى صلب */
function findSpot(a, { nearestRoad, roadDist, collide, taken }) {
  for (let r = 0; r <= 420; r += 14) for (let k = 0; k < (r ? Math.ceil(r / 9) : 1); k++) {
    const t = k / Math.max(1, Math.ceil(r / 9)) * 6.2832, road = nearestRoad(a.x + Math.cos(t) * r, a.z + Math.sin(t) * r); if (!road || road.e.el || road.e.tunnel || road.e.c > 5) continue;
    for (const side of [1, -1]) {
      const nx = Math.cos(road.h) * side, nz = -Math.sin(road.h) * side, off = road.e.w / 2 + 12, x = road.x + nx * off, z = road.z + nz * off;
      if (roadDist(x, z) < 9 || taken(x, z)) continue;
      if (collide({ x, z }, 9) || collide({ x: x - nx * 7, z: z - nz * 7 }, 2)) continue;
      return { x, z, yaw: Math.atan2(-nx, -nz) };
    }
  }
  return null;
}

export function buildScience(scene, W, env) {
  const { terrainH, addSolid, roadDist } = env;
  const taken = (x, z) => SCI.some((s) => Math.hypot(s.x - x, s.z - z) < 120) || Object.values(PLACES).some((p) => Math.hypot(p.x - x, p.z - z) < 70);
  /* يافطات المباني الأصلية */
  for (const sub of SUBS) {
    const p = PLACES[sub], b = billboard(sub, 15); b.position.set(p.x, terrainH(p.x, p.z) + 13.6, p.z + 8.4); scene.add(b);
  }
  const white = std(0xf1f5f9, { roughness: 0.55 }), glass = std(0x12304f, { roughness: 0.12, metalness: 0.8 });
  for (const sub of SUBS) {
    ANCHORS[sub].forEach((id) => {
      const a = AREAS.find((q) => q.id === id); if (!a) return;
      const spot = findSpot(a, { ...env, roadDist, taken }); if (!spot) return;
      const { x, z, yaw } = spot, y = terrainH(x, z), g = new THREE.Group(), c = std(TINT[sub], { roughness: 0.4, metalness: 0.35 });
      g.position.set(x, y, z); g.rotation.y = yaw;
      box(17, 4, 12.4, std(0x64748b, { roughness: 0.9 }), 0, -1.8, 0, g); /* قاعدة تغطي ميل الأرض */
      box(16, 9, 12, white, 0, 4.5, 0, g); box(16.3, 1.8, 12.3, glass, 0, 6.4, 0, g); box(16.6, 0.7, 12.6, c, 0, 9.35, 0, g);
      for (const s of [-1, 1]) box(4, 2.6, 0.2, glass, s * 5, 2.4, 6.05, g);
      box(3, 3.8, 0.3, new THREE.MeshBasicMaterial({ color: TINT[sub] }), 0, 1.9, 6.1, g);
      const b = billboard(sub, 14); b.position.set(0, 13.4, 6.2); g.add(b);
      const tag = labelSprite(PLACES[sub].icon + ' ' + L(PLACES[sub].ar, PLACES[sub].en), '#fff', 1.1); tag.position.set(0, 19.5, 0); g.add(tag);
      scene.add(g); addSolid(x, z, 8, 6, -yaw);
      SCI.push({ sub, x, z, yaw, door: { x: x + Math.sin(yaw) * 9, z: z + Math.cos(yaw) * 9 }, ar: PLACES[sub].ar + ' - ' + a.ar, en: PLACES[sub].en + ' - ' + a.en });
    });
  }
}
