/* شخصيات بشرية واقعية: Microsoft Rocketbox (رخصة MIT، انظر chars/LICENSE-rocketbox.txt)
   كل شخصية: هيكل 22 مفصلاً + خامة واحدة، وحركات مسجّلة من أشخاص حقيقيين. */
import { surf } from './surface.js';
import { THREE } from './core.js';

const PARENT = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 9, 3, 11, 12, 13, 14, 0, 16, 17, 0, 19, 20];
export const BONE = { pelvis: 0, spine: 1, spine1: 2, spine2: 3, neck: 4, head: 5, armL: 7, foreL: 8, handL: 9, armR: 12, foreR: 13, handR: 14 };
const NB = PARENT.length;
const b64 = (s) => { const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u.buffer; };
const url = (f) => new URL('../chars/' + f, import.meta.url).href;

/* ---------- الحركات ---------- */
const anims = {};
function loadAnims(g) {
  if (!anims[g]) anims[g] = import('../chars/anim_' + g + '.js').then((m) => {
    const out = {};
    for (const k in m.default) {
      const c = m.default[k], raw = new Int16Array(b64(c.d)), st = 3 + NB * 4, pos = new Float32Array(c.n * 3), q = new Float32Array(c.n * NB * 4);
      for (let f = 0; f < c.n; f++) {
        for (let a = 0; a < 3; a++) pos[f * 3 + a] = raw[f * st + a] / 10000;
        for (let a = 0; a < NB * 4; a++) q[f * NB * 4 + a] = raw[f * st + 3 + a] / 32767;
      }
      out[k] = { n: c.n, dur: c.dur, speed: c.speed, hip: c.hip, pos, q };
    }
    return out;
  });
  return anims[g];
}

/* ---------- النماذج ---------- */
const avatars = {};
const texLoader = new THREE.TextureLoader();
function loadAvatar(key) {
  if (!avatars[key]) avatars[key] = Promise.all([import('../chars/' + key + '.js'), texLoader.loadAsync(url(key + '.webp'))]).then(([m, tex]) => {
    const d = m.default, buf = b64(d.d), n = d.n;
    let off = 0; const take = (T, len) => { const a = new T(buf, off, len); off += Math.ceil(len * T.BYTES_PER_ELEMENT / 4) * 4; return a; };
    const P = take(Int16Array, n * 3), N = take(Int8Array, n * 3), UV = take(Uint16Array, n * 2), SI = take(Uint8Array, n * 4), SW = take(Uint8Array, n * 4), IDX = take(Uint16Array, d.i);
    const pos = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) pos[i] = P[i] / 10000;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(N, 3, true));
    geo.setAttribute('uv', new THREE.BufferAttribute(UV, 2, true));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(Uint16Array.from(SI), 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4, true));
    geo.setIndex(new THREE.BufferAttribute(IDX, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, d.h / 2, 0), d.h * 0.75);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0, alphaTest: 0.4, side: THREE.DoubleSide }); surf(mat, 'cloth', { SURF_LOCAL: '', SURF_BUMP: '0.006' });
    const bindInv = d.b.map((q) => new THREE.Quaternion(q[0], q[1], q[2], q[3]).invert());
    return { key, g: d.g, h: d.h, geo, mat, joints: d.j.map((j) => new THREE.Vector3(j[0], j[1], j[2])), bindInv };
  });
  return avatars[key];
}
export const preload = (keys) => Promise.all(keys.map((k) => loadAvatar(k).then((a) => loadAnims(a.g))));

/* ---------- الأشخاص ---------- */
const D = Array.from({ length: NB }, () => new THREE.Quaternion()), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), inv = new THREE.Quaternion();
const sample = { p: new THREE.Vector3(), q: Array.from({ length: NB }, () => new THREE.Quaternion()) };
const prevS = { p: new THREE.Vector3(), q: Array.from({ length: NB }, () => new THREE.Quaternion()) };
function read(clip, time, out) {
  const f = ((time / clip.dur) * clip.n) % clip.n, i0 = f < 0 ? Math.floor(f + clip.n) : Math.floor(f), k = f - Math.floor(f), i1 = (i0 + 1) % clip.n;
  const p = clip.pos; out.p.set(p[i0 * 3] + (p[i1 * 3] - p[i0 * 3]) * k, p[i0 * 3 + 1] + (p[i1 * 3 + 1] - p[i0 * 3 + 1]) * k, p[i0 * 3 + 2] + (p[i1 * 3 + 2] - p[i0 * 3 + 2]) * k);
  const q = clip.q;
  for (let b = 0; b < NB; b++) { const a = (i0 * NB + b) * 4, c = (i1 * NB + b) * 4; qa.set(q[a], q[a + 1], q[a + 2], q[a + 3]); qb.set(q[c], q[c + 1], q[c + 2], q[c + 3]); out.q[b].slerpQuaternions(qa, qb, k); }
}
export function makePerson(key, onReady) {
  const root = new THREE.Group();
  root.userData = { person: true, key, rig: null, clip: '', time: Math.random() * 10, prev: '', prevTime: 0, fade: 0, items: [] };
  const ready = loadAvatar(key).then((a) => loadAnims(a.g).then((set) => {
    const u = root.userData;
    const bones = a.joints.map(() => new THREE.Bone());
    bones.forEach((b, i) => { const par = PARENT[i]; b.position.copy(a.joints[i]); if (par >= 0) { b.position.sub(a.joints[par]); bones[par].add(b); } });
    const mesh = new THREE.SkinnedMesh(a.geo, a.mat);
    mesh.add(bones[0]); mesh.updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    mesh.castShadow = true; mesh.receiveShadow = false;
    mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, a.h / 2, 0), a.h * 0.8);
    root.add(mesh);
    u.rig = { a, set, bones, mesh };
    for (const it of u.items.splice(0)) attach(root, it.bone, it.obj);
    drive(root, u.want || 'idle', 0, u.wantSpeed || 0);
    if (onReady) onReady(root);
    return root;
  }));
  root.userData.ready = ready;
  return root;
}
/* إلحاق غرض بمفصل (نظارة، حقيبة، دورق...): الموضع بإحداثيات الجسم في وضعية الأصل */
export function attach(h, bone, obj) {
  const u = h.userData;
  if (!u.rig) { u.items.push({ bone, obj }); return obj; }
  obj.position.sub(u.rig.a.joints[bone]);
  u.rig.bones[bone].add(obj);
  return obj;
}
const CLIP = { idle: 'idle', interact: 'talk', talk: 'talk', wave: 'wave', victory: 'cheer', experiment: 'work', drive: 'sit', sit: 'sit', phone: 'phone' };
function pick(state, speed) {
  if (state === 'walk' || state === 'run') return speed < 2.2 ? 'walk' : speed < 5.5 ? 'run' : 'sprint';
  if (state === 'jump') return 'run';
  return CLIP[state] || 'idle';
}
/* state: idle | walk | run | jump | drive | interact | experiment | victory | wave | phone */
export function drive(h, state, dt, speed) {
  const u = h.userData; u.want = state; u.wantSpeed = speed || 0;
  const r = u.rig; if (!r) return;
  const name = pick(state, speed || 0), clip = r.set[name];
  if (name !== u.clip) {
    u.prev = u.clip; u.prevTime = u.time; u.fade = u.clip ? 1 : 0; u.clip = name;
    const pv = u.prev && r.set[u.prev];
    if (clip.speed) u.time = pv && pv.speed ? (u.prevTime % pv.dur) / pv.dur * clip.dur : 0;
    else if (name !== 'idle') u.time = 0;
  }
  let rate = 1;
  if (clip.speed) rate = Math.min(1.7, Math.max(0.7, (speed || clip.speed) / clip.speed));
  if (state === 'jump') u.time = clip.dur * 0.18; else u.time += dt * rate;
  read(clip, u.time, sample);
  if (u.fade > 0) {
    u.fade = Math.max(0, u.fade - dt / 0.22);
    const pc = r.set[u.prev]; u.prevTime += dt; read(pc, u.prevTime, prevS);
    sample.p.lerp(prevS.p, u.fade);
    for (let b = 0; b < NB; b++) sample.q[b].slerp(prevS.q[b], u.fade);
  }
  const { bones, a } = r;
  for (let b = 0; b < NB; b++) {
    D[b].multiplyQuaternions(sample.q[b], a.bindInv[b]);
    const par = PARENT[b];
    if (par < 0) bones[b].quaternion.copy(D[b]);
    else bones[b].quaternion.multiplyQuaternions(inv.copy(D[par]).invert(), D[b]);
  }
  const k = a.joints[0].y / clip.hip;
  bones[0].position.set(sample.p.x * k, sample.p.y * k, sample.p.z * k);
}

/* ---------- جالسون داخل المركبات: نفس الشخصيات المعتمدة بوضعية القعود، مخبوزة في شكل ثابت ---------- */
const seats = {};
const EMPTY = new THREE.BufferGeometry();
EMPTY.setAttribute('position', new THREE.Float32BufferAttribute([], 3));
function bake(a, set) {
  const bones = a.joints.map(() => new THREE.Bone());
  bones.forEach((b, i) => { const par = PARENT[i]; b.position.copy(a.joints[i]); if (par >= 0) { b.position.sub(a.joints[par]); bones[par].add(b); } });
  const mesh = new THREE.SkinnedMesh(a.geo, a.mat);
  mesh.add(bones[0]); mesh.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton(bones));
  const h = new THREE.Group(); h.userData = { rig: { a, set, bones, mesh }, clip: '', time: 0, fade: 0 };
  drive(h, 'drive', 0, 0);
  mesh.updateMatrixWorld(true); mesh.skeleton.update();
  const src = a.geo.attributes.position, pos = new Float32Array(src.count * 3), v = new THREE.Vector3(), head = new THREE.Vector3().setFromMatrixPosition(bones[BONE.head].matrixWorld);
  const K = 0.95;
  for (let i = 0; i < src.count; i++) { mesh.applyBoneTransform(i, v.fromBufferAttribute(src, i)); v.sub(head).multiplyScalar(K); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y + 0.22; pos[i * 3 + 2] = v.z + 0.01; }
  /* ما تحت مستوى المقعد لا يُرى فلا يُرسم (حتى لا تبرز الأرجل من أسفل السيارة) */
  const idx = a.geo.index.array, keep = [];
  for (let i = 0; i < idx.length; i += 3) if (Math.max(pos[idx[i] * 3 + 1], pos[idx[i + 1] * 3 + 1], pos[idx[i + 2] * 3 + 1]) > -0.3) keep.push(idx[i], idx[i + 1], idx[i + 2]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', a.geo.attributes.uv); geo.setIndex(keep);
  geo.computeVertexNormals(); geo.computeBoundingSphere();
  return { geo, mat: a.mat };
}
/* يضع الشخصية `key` في الشبكة `mesh`؛ تبقى فارغة حتى يكتمل التحميل */
export function sitIn(mesh, key) {
  mesh.userData.want = key;
  const s = seats[key] || (seats[key] = { ready: null, job: null });
  if (s.ready) { mesh.geometry = s.ready.geo; mesh.material = s.ready.mat; return; }
  mesh.geometry = EMPTY;
  if (!s.job) s.job = loadAvatar(key).then((a) => loadAnims(a.g).then((set) => (s.ready = bake(a, set))));
  s.job.then((r) => { if (mesh.userData.want === key) { mesh.geometry = r.geo; mesh.material = r.mat; } });
}
