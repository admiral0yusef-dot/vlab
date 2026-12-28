/* المختبرات ثلاثية الأبعاد من الداخل + تجاربها. كل نتيجة محسوبة من القانون العلمي لا من رسوم ثابتة. */
import { THREE, L, T, std, box, cyl, ball, labelSprite, canvasTex, esc, clamp } from './core.js';
import { PLACES } from './data.js';
import { makeHuman, animHuman } from './actors.js';
import { sfx } from './audio.js';

const ROOM = { w: 22, d: 16 };
export function buildInterior(id) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b1224);
  const place = PLACES[id] || PLACES.hq, col = place.color;
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x334155, 1.5));
  const sun = new THREE.DirectionalLight(0xfff7ed, 1.6); sun.position.set(6, 12, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); const c = sun.shadow.camera; c.left = c.bottom = -16; c.right = c.top = 16; scene.add(sun);
  const outdoorish = id === 'sea';
  const floorT = canvasTex(256, 256, (g) => { g.fillStyle = outdoorish ? '#d9c7a0' : id === 'earth' ? '#b9a27c' : '#dbe2ea'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(60,70,90,.25)'; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } }, true);
  floorT.repeat.set(5, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.d), std(0xffffff, { map: floorT, roughness: 0.35, metalness: 0.1 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = std(0xe2e8f0, { roughness: 0.9 }), accent = std(col, { roughness: 0.4, emissive: col, emissiveIntensity: 0.25 }), metal = std(0x94a3b8, { metalness: 0.9, roughness: 0.25 }), white = std(0xf8fafc, { roughness: 0.3 }), dark = std(0x1e293b);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.02, metalness: 0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  box(ROOM.w, 5.5, 0.3, wall, 0, 2.75, -ROOM.d / 2, scene); box(0.3, 5.5, ROOM.d, wall, -ROOM.w / 2, 2.75, 0, scene); box(0.3, 5.5, ROOM.d, wall, ROOM.w / 2, 2.75, 0, scene);
  box(ROOM.w, 0.25, 0.1, accent, 0, 4.4, -ROOM.d / 2 + 0.2, scene); for (const s of [-1, 1]) box(0.1, 0.25, ROOM.d, accent, s * (ROOM.w / 2 - 0.2), 4.4, 0, scene);
  for (let i = -2; i <= 2; i += 2) box(3, 2, 0.05, new THREE.MeshBasicMaterial({ color: 0x9fd8ff }), i * 3.4, 2.7, -ROOM.d / 2 + 0.18, scene);
  const title = labelSprite(place.icon + ' ' + L(place.ar, place.en), '#fff', 0.6); title.position.set(0, 5, -ROOM.d / 2 + 0.5); scene.add(title);
  const solids = [], stations = [], anim = [];
  const bench = (x, z, w) => { box(w, 0.12, 1.3, white, x, 0.98, z, scene).castShadow = true; box(w - 0.2, 0.9, 1.1, dark, x, 0.46, z, scene); solids.push([x, z, w / 2 + 0.35, 1]); };
  const beaker = (x, z, liquid) => { const g = new THREE.Group(); g.position.set(x, 1.04, z); scene.add(g); const out = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.55, 24, 1, true), glass); out.position.y = 0.275; g.add(out); const lm = std(liquid || 0xdbeafe, { transparent: true, opacity: 0.65, roughness: 0.05 }); const lq = cyl(0.19, 0.18, 0.3, lm, 0, 0.16, 0, g, 24); const bub = new THREE.Group(); for (let i = 0; i < 14; i++) ball(0.016, white, ((i * 37) % 11 - 5) * 0.025, (i % 7) * 0.04, ((i * 53) % 11 - 5) * 0.025, bub); bub.visible = false; g.add(bub); anim.push((t) => { if (bub.visible) bub.children.forEach((b, i) => { b.position.y = ((t * 0.25 + i * 0.07) % 0.3) + 0.02; }); }); return { group: g, mat: lm, liquid: lq, bubbles: bub }; };
  const flaskDeco = (x, z, c2) => { cyl(0.04, 0.2, 0.3, std(c2, { transparent: true, opacity: 0.75 }), x, 1.19, z, scene); cyl(0.04, 0.04, 0.18, glass, x, 1.42, z, scene); };
  const npc = (charIdx, name, x, z, kind) => { const h = makeHuman(charIdx, {}); h.position.set(x, 0, z); scene.add(h); anim.push((t, dt) => animHuman(h, Math.sin(t * 0.4 + x) > 0.7 ? 'talk' : 'idle', t, dt, 0)); const s = labelSprite(name, '#fde68a', 0.22); s.position.set(x, 2.35, z); scene.add(s); stations.push({ x, z, r: 2.2, kind: kind || 'npc', label: [ 'تحدّث مع ' + name, 'Talk to ' + name ] }); solids.push([x, z, 0.4, 0.4]); return h; };
  const station = (x, z, kind, label, r) => stations.push({ x, z, r: r || 2.2, kind, label });
  const screen = (x, z, ry, txt, kind, lab) => { const t = canvasTex(512, 300, (g) => { g.fillStyle = '#0b1a33'; g.fillRect(0, 0, 512, 300); g.strokeStyle = '#38bdf8'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 292); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '800 62px Cairo, Tahoma'; g.fillText(txt[0], 256, 150); g.font = '600 40px Cairo, Tahoma'; g.fillStyle = '#7dd3fc'; g.fillText(txt[1], 256, 225); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.1), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, 2.1, z); m.rotation.y = ry; scene.add(m); station(x + Math.sin(ry) * 1.4, z + Math.cos(ry) * 1.4, kind, lab, 2.4); };
  const props = {};
  if (id === 'chem') {
    bench(0, -2, 7); props.beakers = [beaker(-2, -2), beaker(0, -2), beaker(2, -2)];
    ['A', 'B', 'C'].forEach((n, i) => { const s = labelSprite(n, '#fff', 0.13); s.position.set(-2 + i * 2, 1.85, -2); scene.add(s); });
    bench(-7, -5, 4); bench(7, -5, 4); [0x22c55e, 0xf59e0b, 0x8b5cf6, 0x38bdf8].forEach((c2, i) => { flaskDeco(-8.2 + i * 0.8, -5, c2); flaskDeco(5.8 + i * 0.8, -5, c2); });
    for (let i = 0; i < 4; i++) { box(1.4, 0.08, 2.6, metal, -10.2, 0.9 + i * 0.8, 2, scene); for (let k = 0; k < 4; k++) cyl(0.16, 0.16, 0.42, std([0x7c2d12, 0x1e3a8a, 0x14532d, 0x701a75][(i + k) % 4], { transparent: true, opacity: 0.85 }), -10.2, 1.15 + i * 0.8, 1.1 + k * 0.6, scene); }
    box(3.4, 2.6, 1.2, metal, 9.2, 1.3, 2, scene); box(3, 1.5, 0.05, glass, 9.2, 1.9, 2.65, scene);
    station(0, -0.4, 'exp', ['ابدأ تجربة القوارير', 'Start the bottle experiment']);
  } else if (id === 'phys') {
    bench(0, -2, 6); box(1.2, 0.5, 0.7, std(0x166534), -2, 1.3, -2, scene); box(0.15, 0.12, 0.15, std(0xdc2626), -2.35, 1.62, -2, scene); box(0.15, 0.12, 0.15, dark, -1.65, 1.62, -2, scene);
    const bulbM = std(0xfff3c4, { emissive: 0xffc24b, emissiveIntensity: 0, transparent: true, opacity: 0.9 }); ball(0.28, bulbM, 2, 1.55, -2, scene); cyl(0.12, 0.14, 0.2, metal, 2, 1.18, -2, scene); props.bulb = bulbM; const pl = new THREE.PointLight(0xffc24b, 0, 9); pl.position.set(2, 1.8, -2); scene.add(pl); props.bulbLight = pl;
    for (const [w, x, z] of [[4, 0, -1.55], [4, 0, -2.45]]) box(w, 0.05, 0.05, std(0xb45309, { metalness: 0.9 }), x, 1.08, z, scene);
    const pump = new THREE.Group(); pump.position.set(7, 0, -3); scene.add(pump); cyl(1.1, 1.2, 1.6, std(0x2563eb, { metalness: 0.6 }), 0, 0.8, 0, pump); const fan = new THREE.Group(); fan.position.set(0, 1.8, 0); pump.add(fan); for (let i = 0; i < 4; i++) { const b = box(1.4, 0.06, 0.3, metal, 0.7, 0, 0, new THREE.Group()); const g2 = b.parent; g2.rotation.y = i * Math.PI / 2; fan.add(g2); } props.spin = 0; anim.push((t, dt) => { fan.rotation.y += props.spin * dt; }); solids.push([7, -3, 1.4, 1.4]);
    for (let i = 0; i < 4; i++) { box(1.4, 3, 0.8, std(0x64748b), -9.5, 1.5, -5 + i * 2.4, scene); for (let k = 0; k < 5; k++) box(0.05, 0.1, 0.1, new THREE.MeshBasicMaterial({ color: k % 2 ? 0x22c55e : 0xf59e0b }), -8.77, 2.4 - k * 0.2, -5 + i * 2.4, scene); solids.push([-9.5, -5 + i * 2.4, 1, 0.6]); }
    station(0, -0.4, 'exp', ['ابنِ الدارة', 'Build the circuit']);
  } else if (id === 'bio') {
    bench(0, -2, 6); box(0.55, 0.1, 0.7, dark, 0, 1.09, -2, scene); box(0.12, 0.8, 0.12, metal, 0, 1.5, -2.25, scene); const tube = cyl(0.1, 0.1, 0.65, white, 0, 1.85, -2.02, scene); tube.rotation.x = 0.5; box(0.45, 0.05, 0.4, metal, 0, 1.42, -1.95, scene); cyl(0.06, 0.05, 0.2, metal, 0, 1.6, -1.9, scene);
    for (let i = 0; i < 6; i++) cyl(0.2, 0.2, 0.04, std(0x86efac, { transparent: true, opacity: 0.6 }), 1.2 + (i % 3) * 0.5, 1.07, -2.3 + ((i / 3) | 0) * 0.55, scene);
    const dna = new THREE.Group(); dna.position.set(7, 0.5, -3); scene.add(dna); for (let i = 0; i < 22; i++) { const a = i * 0.55; ball(0.16, std(0xef4444), Math.cos(a) * 0.8, i * 0.17, Math.sin(a) * 0.8, dna); ball(0.16, std(0x3b82f6), -Math.cos(a) * 0.8, i * 0.17, -Math.sin(a) * 0.8, dna); const r = box(1.6, 0.04, 0.04, white, 0, i * 0.17, 0, dna); r.rotation.y = -a; } anim.push((t) => { dna.rotation.y = t * 0.4; }); solids.push([7, -3, 1.2, 1.2]);
    const cell = ball(1.2, std(0x86efac, { transparent: true, opacity: 0.35 }), -7, 1.6, -3, scene); ball(0.4, std(0x7c3aed), -6.8, 1.7, -3, scene); for (let i = 0; i < 6; i++) ball(0.18, std(0x15803d), -7 + Math.cos(i) * 0.75, 1.6 + Math.sin(i * 2) * 0.6, -3 + Math.sin(i) * 0.75, scene); anim.push((t) => { cell.scale.setScalar(1 + Math.sin(t * 1.5) * 0.03); }); cyl(0.6, 0.8, 0.5, dark, -7, 0.25, -3, scene); solids.push([-7, -3, 1.2, 1.2]);
    station(0, -0.4, 'exp', ['استخدم المجهر', 'Use the microscope']);
  } else if (id === 'earth') {
    bench(0, -2, 8); const cols = [0xd8cfb4, 0xc99a62, 0x3b3b40, 0xb9a5a0, 0xeef0f2, 0x55606b]; props.rocks = [];
    const spots = [[-8, -5], [8, -5], [-9, 2], [9, 1], [-5, 5], [6, 5]];
    spots.forEach(([x, z], i) => { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, i % 2), std(cols[i], { flatShading: true, roughness: 0.9 })); r.position.set(x, 0.42, z); r.castShadow = true; scene.add(r); const st = { x, z, r: 1.8, kind: 'rock', i, label: ['اجمع العينة ' + (i + 1), 'Collect sample ' + (i + 1)] }; stations.push(st); props.rocks.push({ mesh: r, st, home: [x, 0.42, z] }); const halo = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.75, 24), new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide })); halo.rotation.x = -Math.PI / 2; halo.position.set(x, 0.03, z); scene.add(halo); props.rocks[i].halo = halo; });
    for (let i = 0; i < 6; i++) box(1.6, 0.35, 0.3, std([0xa16207, 0xd6bd8b, 0x78716c][i % 3]), -9 + 0, 1 + i * 0.36, -7.7, scene);
    station(0, -0.4, 'exp', ['افحص العينات على الطاولة', 'Test the samples on the bench']);
  } else if (id === 'sea') {
    const water = std(0x22b8cf, { transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.2 });
    box(7, 1.6, 3.4, glass, 0, 0.8, -3, scene); box(6.9, 1.3, 3.3, water, 0, 0.66, -3, scene); solids.push([0, -3, 3.7, 1.9]);
    const egg = ball(0.28, std(0xf5e7c8, { roughness: 0.5 }), -1.5, 0.3, -1.6, scene); egg.scale.set(1, 1.3, 1); egg.position.z = -1.45; props.egg = egg; props.eggY = 0.34; anim.push((t) => { egg.position.y += (props.eggY + Math.sin(t * 2) * 0.015 - egg.position.y) * 0.04; });
    const man = makeHuman(0, { bag: false }); man.rotation.x = -Math.PI / 2; man.position.set(1.8, 1.2, -1.9); scene.add(man); props.man = man;
    for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + (i % 4) * 0.12), std(0xf8fafc, { flatShading: true })); r.position.set(-10 + (i % 13) * 1.65, 0.15, i < 13 ? -7 : -6.3); scene.add(r); }
    station(0, -0.3, 'exp', ['ابدأ تجربة الملوحة والطفو', 'Start the salinity experiment']);
  } else { /* المقر */
    const table = cyl(3, 3, 0.25, std(0x0f2740, { metalness: 0.7 }), 0, 0.9, -2, scene, 40); cyl(0.6, 0.9, 0.9, metal, 0, 0.45, -2, scene); table.receiveShadow = true; solids.push([0, -2, 3.2, 3.2]);
    const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 2), new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true })); globe.position.set(0, 2.3, -2); scene.add(globe); anim.push((t) => { globe.rotation.y = t * 0.3; });
    screen(-ROOM.w / 2 + 0.25, -3, Math.PI / 2, ['📋 المهام', 'Missions'], 'board', ['لوحة المهام', 'Mission board']);
    screen(-ROOM.w / 2 + 0.25, 3, Math.PI / 2, ['🚗 المرآب', 'Garage'], 'garage', ['افتح المرآب', 'Open the garage']);
    screen(ROOM.w / 2 - 0.25, -3, -Math.PI / 2, ['👥 الأصدقاء', 'Multiplayer'], 'multi', ['مركز اللعب الجماعي', 'Multiplayer centre']);
    screen(ROOM.w / 2 - 0.25, 3, -Math.PI / 2, ['🏆 الإنجازات', 'Achievements'], 'profile', ['ملفك وتقدمك العلمي', 'Your science profile']);
    npc(0, L('د. يزن', 'Dr. Yazan'), -4, -5.5, 'rana');
  }
  /* شاشة التجارب التفاعلية: تجارب VLab لمادة المبنى */
  if (['chem', 'phys', 'bio', 'earth'].includes(id)) screen(ROOM.w / 2 - 0.25, -2, -Math.PI / 2, [L('التجارب التفاعلية', 'Experiments'), ''], 'vlab', [L('شاشة التجارب', 'Experiments screen'), 'Experiments screen']);
  const NAMES = { chem: [0, ['د. ليث', 'Dr. Laith']], phys: [3, ['م. سامي', 'Eng. Sami']], bio: [6, ['د. كريم', 'Dr. Karim']], earth: [4, ['أستاذ عمر', 'Mr. Omar']], sea: [0, ['د. يزن', 'Dr. Yazan']] };
  if (NAMES[id]) npc(NAMES[id][0], T(NAMES[id][1]), -3.6, 1.2, 'mentor');
  /* جدار أمامي بباب خروج واضح (يُرى من الداخل فقط حتى لا يحجب الكاميرا) */
  { const front = (w, h, x, y, mat, dz) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); p.position.set(x, y, ROOM.d / 2 - (dz || 0)); p.rotation.y = Math.PI; scene.add(p); return p; };
    for (const s of [-1, 1]) front(ROOM.w / 2 - 1.4, 5.5, s * (ROOM.w / 4 + 0.7), 2.75, wall); front(2.8, 2.2, 0, 4.4, wall);
    const tex = canvasTex(256, 320, (g) => { g.fillStyle = '#475569'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#16a34a'; g.fillRect(14, 8, 228, 52); g.fillStyle = '#fff'; g.font = '800 30px Cairo, Tahoma'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L('خروج 🚪', 'EXIT 🚪'), 128, 35);
      for (const x of [18, 130]) { g.fillStyle = '#8a5a32'; g.fillRect(x, 68, 108, 252); g.fillStyle = '#9fd8ff'; g.fillRect(x + 20, 90, 68, 90); g.strokeStyle = '#5b3a22'; g.lineWidth = 6; g.strokeRect(x + 16, 200, 76, 96); } g.fillStyle = '#f2c14e'; g.fillRect(108, 186, 10, 30); g.fillRect(138, 186, 10, 30); });
    front(2.8, 3.3, 0, 1.65, new THREE.MeshBasicMaterial({ map: tex }), 0.01); }
  box(2.4, 0.04, 1.4, accent, 0, 0.02, ROOM.d / 2 - 0.8, scene); station(0, ROOM.d / 2 - 0.8, 'exit', ['اخرج إلى المدينة', 'Exit to the city'], 1.8);
  return { scene, id, solids, stations, anim, props, room: ROOM };
}

/* ================== التجارب ================== */
const eq = (s) => '<bdi dir="ltr" class="eq">' + s.replace(/\((aq|s|l|g)\)/g, '<small>($1)</small>') + '</bdi>';
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const q = (ar, en, opts, why) => ({ q: L(ar, en), o: opts.map((p) => T(p)), why: why ? T(why) : '' });
/* أسئلة التقييم: الخيار الأول هو الصحيح دائماً ثم تُخلط */
function quiz(el, list, ctx, done) {
  let i = 0;
  const show = () => {
    const it = list[i], order = shuffle(it.o.map((_, k) => k));
    el.innerHTML = '<div class="step">' + L('التقييم النهائي', 'Final check') + ' ' + (i + 1) + '/' + list.length + '</div><p class="qq">' + it.q + '</p><div class="ops">' + order.map((k) => '<button class="op" data-k="' + k + '"><bdi>' + it.o[k] + '</bdi></button>').join('') + '</div><div class="fb"></div>';
    el.querySelectorAll('.op').forEach((b) => (b.onclick = () => {
      const fb = el.querySelector('.fb');
      if (+b.dataset.k !== 0) { b.classList.add('bad'); b.disabled = true; ctx.miss++; sfx('bad'); fb.textContent = L('فكّر مرة أخرى في ما لاحظته.', 'Think again about what you observed.'); return; }
      b.classList.add('ok'); sfx('ok'); el.querySelectorAll('.op').forEach((x) => (x.disabled = true)); fb.innerHTML = it.why;
      const n = document.createElement('button'); n.className = 'btn pri'; n.textContent = i + 1 < list.length ? L('التالي', 'Next') : L('إنهاء المهمة', 'Finish'); n.onclick = () => { i++; if (i < list.length) show(); else done(); }; el.appendChild(n);
    }));
  };
  show();
}

function chem(el, I, ctx, done) {
  const kinds = shuffle(['HCl', 'NaOH', 'NaCl']), B = I.props.beakers, seen = [{}, {}, {}], CL = 0xdbeafe; let cur = 0;
  B.forEach((b) => { b.mat.color.set(CL); b.bubbles.visible = false; b.group.scale.setScalar(1); });
  const NAMES = { HCl: ['حمض الهيدروكلوريك', 'Hydrochloric acid'], NaOH: ['هيدروكسيد الصوديوم', 'Sodium hydroxide'], NaCl: ['محلول ملح الطعام', 'Salt solution'] };
  const test = (kind) => {
    const k = kinds[cur], b = B[cur]; let text; B.forEach((x) => (x.bubbles.visible = false)); b.mat.color.set(CL);
    if (kind === 'ph') { b.mat.color.set(k === 'NaOH' ? 0xec4899 : CL); text = k === 'NaOH' ? L('تلوّن المحلول بالزهري', 'turned pink') : L('بقي عديم اللون', 'stayed colourless'); }
    if (kind === 'lit') { b.mat.color.set(k === 'HCl' ? 0xf87171 : k === 'NaOH' ? 0x60a5fa : 0xc4b5fd); text = k === 'HCl' ? L('ورقة تباع الشمس حمراء', 'litmus is red') : k === 'NaOH' ? L('ورقة تباع الشمس زرقاء', 'litmus is blue') : L('ورقة تباع الشمس بنفسجية (متعادل)', 'litmus stays purple (neutral)'); }
    if (kind === 'mg') { b.bubbles.visible = k === 'HCl'; if (k === 'HCl') sfx('fizz'); text = k === 'HCl' ? L('فقاعات غاز', 'gas bubbles') : L('لا تغيّر ملحوظ', 'no visible change'); }
    seen[cur][kind] = text; draw();
  };
  const TN = { ph: ['فينولفثالين', 'Phenolphthalein'], lit: ['تباع الشمس', 'Litmus'], mg: ['شريط مغنيسيوم', 'Magnesium ribbon'] };
  const draw = () => {
    el.innerHTML = '<div class="step">' + L('1) اكشف هوية القوارير. كل كاشف على عيّنة جديدة.', '1) Identify the bottles. Each test uses a fresh sample.') + '</div><div class="row">' + ['A', 'B', 'C'].map((n, i) => '<button class="btn ' + (i === cur ? 'on' : '') + '" data-b="' + i + '">' + L('قارورة ', 'Bottle ') + n + '</button>').join('') + '</div><div class="row">' + Object.keys(TN).map((k) => '<button class="btn" data-t="' + k + '">🧪 ' + T(TN[k]) + '</button>').join('') + '</div>' +
      '<table><tr><th></th>' + Object.keys(TN).map((k) => '<th>' + T(TN[k]) + '</th>').join('') + '<th>' + L('المادة', 'Substance') + '</th></tr>' + ['A', 'B', 'C'].map((n, i) => '<tr><th>' + n + '</th>' + Object.keys(TN).map((k) => '<td>' + (seen[i][k] || '—') + '</td>').join('') + '<td><select data-s="' + i + '"><option value="">؟</option>' + Object.keys(NAMES).map((k) => '<option value="' + k + '"' + (ctx.pick && ctx.pick[i] === k ? ' selected' : '') + '>' + k + ' · ' + T(NAMES[k]) + '</option>').join('') + '</select></td></tr>').join('') + '</table><button class="btn pri" data-go>' + L('ثبّت البطاقات', 'Label the bottles') + '</button><div class="fb"></div>';
    el.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => { cur = +b.dataset.b; B.forEach((x, i) => x.group.scale.setScalar(i === cur ? 1.15 : 1)); draw(); }));
    el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => test(b.dataset.t)));
    el.querySelectorAll('[data-s]').forEach((s) => (s.onchange = () => { ctx.pick = ctx.pick || []; ctx.pick[+s.dataset.s] = s.value; }));
    el.querySelector('[data-go]').onclick = () => {
      const fb = el.querySelector('.fb'), pk = ctx.pick || [];
      if (Object.keys(seen[0]).length + Object.keys(seen[1]).length + Object.keys(seen[2]).length < 2) { fb.textContent = L('لا تخمّن: جرّب الكواشف أولاً.', 'No guessing: run some tests first.'); return; }
      if (kinds.every((k, i) => pk[i] === k)) { sfx('ok'); neutral(); } else { ctx.miss++; sfx('bad'); fb.textContent = L('بطاقة واحدة على الأقل لا تطابق الملاحظات. راجع الجدول.', 'At least one label does not match your observations.'); }
    };
  };
  function neutral() {
    const Ca = 0.1, Cb = 0.1, Va = 12 + Math.floor(Math.random() * 7); let acid = 0, base = 0; const b = B[1];
    B.forEach((x, i) => { x.bubbles.visible = false; x.group.scale.setScalar(i === 1 ? 1.6 : 0.6); x.mat.color.set(CL); });
    const pH = () => { const V = (Va + acid + base) / 1000, c = (Ca * (Va + acid) / 1000 - Cb * base / 1000) / V, h = c >= 0 ? (c + Math.sqrt(c * c + 4e-14)) / 2 : 1e-14 / ((-c + Math.sqrt(c * c + 4e-14)) / 2); return -Math.log10(h); };
    const view = () => {
      const p = pH(); b.mat.color.set(p > 8.2 ? 0xec4899 : CL); b.liquid.scale.y = 0.7 + (acid + base) / 60;
      el.innerHTML = '<div class="step">' + L('2) عادل الفضلات الحمضية: أوصل الرقم الهيدروجيني إلى 7', '2) Neutralise the acid waste: bring pH to 7') + '</div><p>' + L('في الدورق ' + Va + ' mL من ', 'The flask holds ' + Va + ' mL of ') + eq('HCl(aq) 0.1 M') + '. ' + L('الكأس فيها فينولفثالين.', 'Phenolphthalein is added.') + '</p><div class="big">pH = <bdi>' + p.toFixed(2) + '</bdi></div><p>' + L('أضفت من القاعدة: ', 'Base added: ') + '<bdi>' + base + ' mL</bdi> · ' + L('من الحمض: ', 'acid added: ') + '<bdi>' + acid + ' mL</bdi></p><div class="row"><button class="btn" data-a="b5">+5 mL NaOH</button><button class="btn" data-a="b1">+1 mL NaOH</button><button class="btn" data-a="a1">+1 mL HCl</button></div><button class="btn pri" data-go>' + L('تعادلت، سجّل النتيجة', 'Neutral, record it') + '</button><div class="fb"></div>';
      el.querySelectorAll('[data-a]').forEach((x) => (x.onclick = () => { const a = x.dataset.a; if (a === 'b5') base += 5; if (a === 'b1') base += 1; if (a === 'a1') acid += 1; sfx('drop'); view(); }));
      el.querySelector('[data-go]').onclick = () => {
        if (Math.abs(pH() - 7) > 0.05) { ctx.miss++; sfx('bad'); el.querySelector('.fb').textContent = pH() < 7 ? L('ما زال حمضياً.', 'Still acidic.') : L('صار قاعدياً: أضفت أكثر من اللازم.', 'Now basic: you overshot.'); return; }
        sfx('ok'); quiz(el, [
          q('ما المعادلة الصحيحة لما حدث في الدورق؟', 'Which equation describes what happened?', [eq('HCl(aq) + NaOH(aq) → NaCl(aq) + H2O(l)'), eq('HCl(aq) + NaOH(aq) → NaH(s) + HOCl(aq)'), eq('2HCl(aq) + NaOH(aq) → NaCl₂(aq) + H2O(l)')], ['تعادل: ينتج ملح وماء.', 'Neutralisation gives a salt and water.']),
          q('ما الغاز المتصاعد عند وضع المغنيسيوم في الحمض؟', 'Which gas forms when magnesium meets the acid?', [['الهيدروجين', 'Hydrogen'], ['الأكسجين', 'Oxygen'], ['ثاني أكسيد الكربون', 'Carbon dioxide']], [eq('Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)'), eq('Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)')]),
          q('كم احتجت من NaOH بالتركيز نفسه لمعادلة ' + Va + ' mL من الحمض؟', 'How much NaOH of equal concentration neutralises ' + Va + ' mL of the acid?', [Va + ' mL', (Va * 2) + ' mL', Math.round(Va / 2) + ' mL'], ['المولات متساوية لأن النسبة 1:1.', 'Equal moles: the ratio is 1:1.'])
        ], ctx, done);
      };
    };
    view();
  }
  draw();
}

function phys(el, I, ctx, done) {
  const V = 12, TARGETS = [6, 4, 2, 1.5, 1], target = TARGETS[Math.floor(Math.random() * TARGETS.length)], RS = [2, 3, 4, 6, 12], gap = Math.floor(Math.random() * 3);
  let r1 = 0, r2 = 0, mode = 'single', fixed = false, closed = false, tried = false;
  const Req = () => (!r1 ? 0 : mode === 'single' ? r1 : !r2 ? 0 : mode === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2));
  const Inow = () => (fixed && closed && Req() ? V / Req() : 0);
  const svg = () => { const on = Inow() > 0, w = on ? '#f59e0b' : '#94a3b8', R = (x, y, v) => '<rect x="' + x + '" y="' + y + '" width="54" height="22" rx="4" fill="#0f2740" stroke="#38bdf8"/><text x="' + (x + 27) + '" y="' + (y + 15) + '" fill="#fff" font-size="12" text-anchor="middle">' + (v ? v + ' Ω' : '?') + '</text>';
    return '<svg viewBox="0 0 320 150" class="circ" direction="ltr"><path d="M40 60V25H280V60M280 90V125H40V90" fill="none" stroke="' + w + '" stroke-width="3"/><path d="M28 62H52M34 72H46M28 82H52M34 92H46" stroke="#22c55e" stroke-width="3"/><text x="66" y="80" fill="#fff" font-size="13">12 V</text>' +
      (mode === 'series' ? R(95, 14, r1) + R(175, 14, r2) : mode === 'parallel' ? '<path d="M110 25V55H210V25" fill="none" stroke="' + w + '" stroke-width="3"/>' + R(133, 14, r1) + R(133, 44, r2) : R(133, 14, r1)) +
      '<circle cx="280" cy="75" r="15" fill="' + (on ? '#fde047' : '#1e293b') + '" stroke="#e2e8f0"/><text x="280" y="80" text-anchor="middle" font-size="13">M</text>' +
      [[100, 125], [170, 125], [230, 125]].map(([x, y], i) => (i === gap && !fixed ? '<rect x="' + (x - 12) + '" y="' + (y - 7) + '" width="24" height="14" fill="#0b1224"/><circle data-fix="' + i + '" cx="' + x + '" cy="' + y + '" r="14" fill="transparent"/>' : '<circle data-fix="' + i + '" cx="' + x + '" cy="' + y + '" r="14" fill="transparent"/>')).join('') +
      '<g data-sw style="cursor:pointer"><rect x="230" y="12" width="44" height="28" fill="#0b1224"/><circle cx="234" cy="25" r="4" fill="#fff"/><circle cx="268" cy="25" r="4" fill="#fff"/><line x1="234" y1="25" x2="' + (closed ? 268 : 262) + '" y2="' + (closed ? 25 : 8) + '" stroke="#fff" stroke-width="3"/></g></svg>'; };
  const view = (msg) => {
    const cur = Inow(), fuse = cur > 8;
    if (fuse) { closed = false; ctx.miss++; sfx('bad'); return view(L('⚠️ احترق المنصهر: التيار أكبر من 8 A. زد المقاومة.', '⚠️ Fuse blown: current above 8 A. Add resistance.')); }
    I.props.bulb.emissiveIntensity = Math.min(2, cur / 3); I.props.bulbLight.intensity = cur * 3; I.props.spin = cur * 2;
    el.innerHTML = '<div class="step">' + L('المضخة تحتاج تياراً مقداره', 'The pump needs a current of') + ' <b><bdi>' + target + ' A</bdi></b></div>' + svg() + '<p class="hint">' + (!fixed ? L('الدارة مقطوعة: اضغط على مكان القطع لإصلاحه.', 'Broken circuit: tap the gap to repair it.') : L('اختر المقاومات وطريقة الوصل ثم أغلق المفتاح.', 'Choose resistors and wiring, then close the switch.')) + '</p><div class="row">' + [['single', ['مقاومة واحدة', 'Single']], ['series', ['توالي', 'Series']], ['parallel', ['توازي', 'Parallel']]].map(([k, n]) => '<button class="btn ' + (mode === k ? 'on' : '') + '" data-m="' + k + '">' + T(n) + '</button>').join('') + '</div><div class="row">R1 ' + RS.map((v) => '<button class="btn sm ' + (r1 === v ? 'on' : '') + '" data-r1="' + v + '">' + v + '</button>').join('') + '</div>' + (mode !== 'single' ? '<div class="row">R2 ' + RS.map((v) => '<button class="btn sm ' + (r2 === v ? 'on' : '') + '" data-r2="' + v + '">' + v + '</button>').join('') + '</div>' : '') + '<div class="big"><bdi>I = ' + (cur ? cur.toFixed(2) : '0') + ' A</bdi></div><button class="btn pri" data-go>' + L('شغّل المضخة', 'Start the pump') + '</button><div class="fb">' + (msg || '') + '</div>';
    el.querySelector('[data-sw]').onclick = () => { closed = !closed; sfx('click'); tried = true; view(); };
    el.querySelectorAll('[data-fix]').forEach((c) => (c.onclick = () => { if (+c.dataset.fix === gap) { fixed = true; sfx('ok'); view(); } }));
    el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mode = b.dataset.m; view(); }));
    el.querySelectorAll('[data-r1]').forEach((b) => (b.onclick = () => { r1 = +b.dataset.r1; view(); }));
    el.querySelectorAll('[data-r2]').forEach((b) => (b.onclick = () => { r2 = +b.dataset.r2; view(); }));
    el.querySelector('[data-go]').onclick = () => {
      if (Math.abs(Inow() - target) > 0.001) { ctx.miss++; sfx('bad'); el.querySelector('.fb').textContent = !fixed ? L('الدارة ما زالت مقطوعة.', 'The circuit is still broken.') : !closed ? L('المفتاح مفتوح.', 'The switch is open.') : L('التيار لا يطابق المطلوب. احسب R = V ÷ I.', 'Wrong current. Work out R = V ÷ I.'); return; }
      sfx('win'); quiz(el, [
        q('ما المقاومة المكافئة لدارتك؟', 'What is your equivalent resistance?', [(V / target) + ' Ω', (V * target) + ' Ω', (V / target + 3) + ' Ω'], ['قانون أوم: R = V ÷ I', "Ohm's law: R = V ÷ I"]),
        q('ما قدرة المضخة الآن؟', 'What power does the pump draw now?', [(V * target) + ' W', (V / target) + ' W', (V + target) + ' W'], ['P = V × I', 'P = V × I']),
        q('أضفنا مقاومة ثانية على التوازي. ماذا يحدث للتيار الكلي؟', 'A second resistor is added in parallel. What happens to total current?', [['يزداد', 'It increases'], ['يقل', 'It decreases'], ['لا يتغير', 'No change']], ['التوازي يقلل المقاومة المكافئة.', 'Parallel wiring lowers the equivalent resistance.'])
      ], ctx, done);
    };
  };
  view(); void tried;
}

/* رسم خلية: نباتية أو حيوانية */
function drawCell(g, plant, x, y, s, k) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(((k % 5) - 2) * 0.06);
  if (plant) { g.fillStyle = '#d9f2c4'; g.strokeStyle = '#2f6b2f'; g.lineWidth = 6; g.beginPath(); g.rect(-60, -42, 120, 84); g.fill(); g.stroke(); g.fillStyle = 'rgba(190,230,245,.9)'; g.beginPath(); g.ellipse(6, 4, 34, 24, 0, 0, 7); g.fill(); g.fillStyle = '#2e8b3a'; for (const [a, b] of [[-45, -26], [-18, -30], [20, -28], [46, -12], [44, 26], [10, 31], [-30, 28], [-48, 6]]) { g.beginPath(); g.ellipse(a, b, 8, 5, k, 0, 7); g.fill(); } }
  else { g.fillStyle = '#f6d3dc'; g.strokeStyle = '#a8556b'; g.lineWidth = 2.5; g.beginPath(); for (let a = 0; a <= 6.3; a += 0.5) { const r = 48 + Math.sin(a * 3 + k) * 8; g.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.85); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c2410c'; for (const [a, b] of [[-30, -10], [26, 18], [-10, 25]]) { g.beginPath(); g.ellipse(a, b, 7, 4, a, 0, 7); g.fill(); } }
  g.fillStyle = '#5b3a8e'; g.beginPath(); g.arc(plant ? -28 : 8, plant ? -4 : -6, plant ? 13 : 15, 0, 7); g.fill(); g.restore();
}
function bio(el, I, ctx, done) {
  const plant = Math.random() < 0.5, best = 30 + Math.floor(Math.random() * 40); let obj = 4, focus = 80, light = 45, lastCanvas;
  const paint = () => { const g = lastCanvas.getContext('2d'), W = 260; g.filter = 'none'; g.fillStyle = '#000'; g.fillRect(0, 0, W, W); g.save(); g.beginPath(); g.arc(130, 130, 126, 0, 7); g.clip(); const v = Math.round(90 + light * 1.8); g.fillStyle = 'rgb(' + v + ',' + v + ',' + Math.round(v * 0.96) + ')'; g.fillRect(0, 0, W, W);
    const blur = Math.abs(focus - best) / (obj === 40 ? 3 : obj === 10 ? 6 : 10), sc = obj === 4 ? 0.2 : obj === 10 ? 0.48 : 1.5; g.filter = 'blur(' + blur.toFixed(1) + 'px)';
    const n = obj === 4 ? 9 : obj === 10 ? 4 : 1, sx = 130 * sc, sy = 92 * sc; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) drawCell(g, plant, 130 + i * sx + (plant ? 0 : (j % 2) * sx / 2), 130 + j * sy, sc, Math.abs(i * 3 + j)); g.restore(); };
  const view = () => {
    el.innerHTML = '<div class="step">' + L('1) اضبط المجهر ثم حدّد نوع الخلايا', '1) Set up the microscope, then identify the cells') + '</div><canvas width="260" height="260" class="scope"></canvas><div class="row">' + [4, 10, 40].map((o) => '<button class="btn ' + (o === obj ? 'on' : '') + '" data-o="' + o + '">' + L('عدسة ', '') + o + '×</button>').join('') + '</div><label>' + L('الضبط', 'Focus') + '<input type="range" min="0" max="100" value="' + focus + '" data-f></label><label>' + L('الإضاءة', 'Light') + '<input type="range" min="0" max="100" value="' + light + '" data-l></label><p class="hint">' + L('العدسة العينية 10×. الرسم تمثيلي مبسّط وليس صورة مجهرية.', '10× eyepiece. A simplified drawing, not a real micrograph.') + '</p><div class="row"><button class="btn pri" data-k="1">🌿 ' + L('نباتية', 'Plant') + '</button><button class="btn pri" data-k="0">🐾 ' + L('حيوانية', 'Animal') + '</button></div><div class="fb"></div>';
    lastCanvas = el.querySelector('canvas'); paint();
    el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => { obj = +b.dataset.o; view(); }));
    el.querySelector('[data-f]').oninput = (e) => { focus = +e.target.value; paint(); };
    el.querySelector('[data-l]').oninput = (e) => { light = +e.target.value; paint(); };
    el.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
      const fb = el.querySelector('.fb');
      if (obj !== 40 || Math.abs(focus - best) > 6) { fb.textContent = L('للفحص الدقيق: استخدم 40× واضبط الصورة حتى تتضح.', 'For detail: use 40× and focus until sharp.'); return; }
      if (!!+b.dataset.k !== plant) { ctx.miss++; sfx('bad'); fb.textContent = L('ابحث عن الجدار الخلوي والبلاستيدات الخضراء.', 'Look for a cell wall and green chloroplasts.'); return; }
      sfx('ok'); organelles();
    }));
  };
  function organelles() {
    const PARTS = { nucleus: ['النواة', 'Nucleus'], chl: ['البلاستيدة الخضراء', 'Chloroplast'], mito: ['الميتوكندريا', 'Mitochondrion'], wall: ['الجدار الخلوي', 'Cell wall'], vac: ['الفجوة العصارية', 'Vacuole'] };
    const SPOT = { wall: [20, 45], chl: [62, 52], nucleus: [92, 95], vac: [160, 105], mito: [212, 140] };
    const Q = shuffle([['chl', ['أين يحدث البناء الضوئي؟', 'Where does photosynthesis happen?']], ['nucleus', ['أي جزء يحمل المادة الوراثية ويتحكم في أنشطة الخلية؟', 'Which part holds the genetic material and controls the cell?']], ['mito', ['أين تتحرر معظم الطاقة في التنفس الخلوي؟', 'Where is most energy released in respiration?']], ['wall', ['ما الذي يمنح الخلية النباتية شكلاً ثابتاً ودعامة؟', 'What gives a plant cell its fixed shape and support?']], ['vac', ['أين يُخزَّن الماء والأملاح بكمية كبيرة؟', 'Where is a large store of water and salts kept?']]]);
    let i = 0;
    const view2 = (msg) => {
      el.innerHTML = '<div class="step">' + L('2) نموذج خلية نباتية: اضغط الجزء الصحيح', '2) Plant cell model: tap the correct part') + ' ' + (i + 1) + '/5</div><p class="qq">' + T(Q[i][1]) + '</p><svg viewBox="0 0 260 180" class="circ" direction="ltr"><rect x="14" y="22" width="232" height="140" rx="10" fill="#bde0a8" stroke="#2f6b2f" stroke-width="9"/><ellipse cx="155" cy="105" rx="52" ry="36" fill="#bfe6f5"/><circle cx="92" cy="95" r="22" fill="#5b3a8e"/><ellipse cx="62" cy="52" rx="17" ry="10" fill="#2e8b3a"/><ellipse cx="180" cy="48" rx="17" ry="10" fill="#2e8b3a"/><ellipse cx="212" cy="140" rx="17" ry="9" fill="#c2410c"/><path d="M200 140l6-5 6 9 6-9 6 5" stroke="#fed7aa" fill="none"/>' + Object.keys(SPOT).map((k) => '<circle data-p="' + k + '" cx="' + SPOT[k][0] + '" cy="' + SPOT[k][1] + '" r="17" fill="rgba(255,255,255,.01)" stroke="#fff" stroke-dasharray="3 3"/>').join('') + '</svg><div class="fb">' + (msg || '') + '</div>';
      el.querySelectorAll('[data-p]').forEach((c) => (c.onclick = () => {
        if (c.dataset.p !== Q[i][0]) { ctx.miss++; sfx('bad'); el.querySelector('.fb').textContent = L('هذا ' + PARTS[c.dataset.p][0] + '. حاول مرة أخرى.', 'That is the ' + PARTS[c.dataset.p][1] + '. Try again.'); return; }
        sfx('ok'); const got = T(PARTS[c.dataset.p]); i++;
        if (i < Q.length) view2('✔ ' + got); else quiz(el, [
          q('ما قوة التكبير الكلية بعدسة عينية 10× وشيئية 40×؟', 'Total magnification with a 10× eyepiece and 40× objective?', ['400×', '50×', '4×'], ['تكبير العينية × تكبير الشيئية', 'Eyepiece × objective']),
          plant ? q('كيف عرفت أن العينة نباتية؟', 'How did you know the sample was plant tissue?', [['جدار خلوي وبلاستيدات خضراء', 'Cell wall and chloroplasts'], ['وجود نواة', 'It has a nucleus'], ['وجود غشاء خلوي', 'It has a membrane']], ['النواة والغشاء موجودان في النوعين.', 'Both types have a nucleus and membrane.']) : q('كيف عرفت أن العينة حيوانية؟', 'How did you know the sample was animal cells?', [['لا جدار خلوي ولا بلاستيدات خضراء', 'No cell wall or chloroplasts'], ['وجود نواة', 'It has a nucleus'], ['لأنها ملونة', 'Because it is coloured']], ['النواة موجودة في النوعين.', 'Both types have a nucleus.'])
        ], ctx, done);
      }));
    };
    view2();
  }
  view();
}

const ROCKS = [
  { ar: 'حجر جيري', en: 'Limestone', type: 's', lens: ['حبيبات دقيقة وبقايا أصداف (أحافير)', 'Fine grains with shell fossils'], acid: 1, split: ['لا ينفصل إلى صفائح', 'Does not split into sheets'] },
  { ar: 'حجر رملي', en: 'Sandstone', type: 's', lens: ['حبيبات رمل متلاصقة وطبقات', 'Cemented sand grains in layers'], acid: 0, split: ['تظهر فيه طبقات', 'Shows layering'] },
  { ar: 'بازلت', en: 'Basalt', type: 'i', lens: ['داكن، بلورات دقيقة جداً وفجوات غازية', 'Dark, very fine crystals, gas holes'], acid: 0, split: ['كتلة صلبة', 'Solid mass'] },
  { ar: 'غرانيت', en: 'Granite', type: 'i', lens: ['بلورات كبيرة متشابكة بألوان مختلفة', 'Large interlocking crystals of several colours'], acid: 0, split: ['كتلة صلبة', 'Solid mass'] },
  { ar: 'رخام', en: 'Marble', type: 'm', lens: ['بلورات متشابكة لامعة بلا أحافير', 'Shiny interlocking crystals, no fossils'], acid: 1, split: ['كتلة صلبة', 'Solid mass'] },
  { ar: 'أردواز', en: 'Slate', type: 'm', lens: ['دقيق جداً بسطوح مستوية لامعة', 'Very fine with flat shiny surfaces'], acid: 0, split: ['ينفصل إلى صفائح رقيقة', 'Splits into thin sheets'] }
];
function earth(el, I, ctx, done) {
  const P = I.props, got = P.rocks.filter((r) => r.st.done).length;
  if (got < 6) { el.innerHTML = '<p class="qq">' + L('اجمع العينات الست من أرض الموقع أولاً (' + got + '/6).', 'Collect all six samples around the site first (' + got + '/6).') + '</p>'; return; }
  let cur = 0; const res = ROCKS.map(() => ({})), cls = [];
  const TY = { i: ['ناري', 'Igneous'], s: ['رسوبي', 'Sedimentary'], m: ['متحوّل', 'Metamorphic'] };
  const view = (msg) => {
    P.rocks.forEach((r, i) => { r.mesh.position.set(-3 + i * 1.2, 1.32, -2); r.mesh.scale.setScalar(i === cur ? 1.1 : 0.7); });
    el.innerHTML = '<div class="step">' + L('افحص كل عينة وصنّفها', 'Test and classify every sample') + '</div><div class="row">' + ROCKS.map((_, i) => '<button class="btn sm ' + (i === cur ? 'on' : '') + '" data-i="' + i + '">' + (i + 1) + (cls[i] ? ' ✔' : '') + '</button>').join('') + '</div><div class="row"><button class="btn" data-t="lens">🔍 ' + L('عدسة مكبرة', 'Hand lens') + '</button><button class="btn" data-t="acid">🧪 ' + L('قطرة HCl مخفف', 'Dilute HCl drop') + '</button><button class="btn" data-t="split">🔨 ' + L('فحص الانفصال', 'Splitting test') + '</button></div><ul class="obs">' + Object.values(res[cur]).map((v) => '<li>' + v + '</li>').join('') + '</ul><p>' + L('هذه العينة:', 'This sample is:') + '</p><div class="row">' + Object.keys(TY).map((k) => '<button class="btn" data-c="' + k + '">' + T(TY[k]) + '</button>').join('') + '</div><div class="fb">' + (msg || '') + '</div>';
    el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { cur = +b.dataset.i; view(); }));
    el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { const k = b.dataset.t, r = ROCKS[cur]; res[cur][k] = k === 'acid' ? (r.acid ? (sfx('fizz'), L('يفور ويتصاعد ' , 'Fizzes, releasing ') + 'CO₂') : L('لا يفور', 'No fizzing')) : T(r[k]); view(); }));
    el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
      if (!res[cur].lens) return view(L('افحصها بالعدسة أولاً.', 'Look through the lens first.'));
      if (b.dataset.c !== ROCKS[cur].type) { ctx.miss++; sfx('bad'); return view(L('الأدلة لا تدعم هذا التصنيف.', 'The evidence does not support that.')); }
      cls[cur] = true; sfx('ok'); const name = T(ROCKS[cur]); const next = ROCKS.findIndex((_, i) => !cls[i]);
      if (next >= 0) { const prev = '✔ ' + name + ' — ' + T(TY[ROCKS[cur].type]); cur = next; view(prev); }
      else quiz(el, [
        q('أي عينتين تفوران مع الحمض لأنهما من كربونات الكالسيوم؟', 'Which two fizz with acid because they are calcium carbonate?', [['الحجر الجيري والرخام', 'Limestone and marble'], ['البازلت والغرانيت', 'Basalt and granite'], ['الرملي والأردواز', 'Sandstone and slate']], [eq('CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)'), eq('CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)')]),
        q('لماذا بلورات الغرانيت أكبر من بلورات البازلت؟', 'Why are granite crystals larger than basalt crystals?', [['تبرّد ببطء في باطن الأرض', 'It cooled slowly underground'], ['تبرّد بسرعة على السطح', 'It cooled fast at the surface'], ['ضغطته الرواسب', 'Sediments squeezed it']], ['التبريد البطيء يسمح للبلورات بالنمو.', 'Slow cooling lets crystals grow.']),
        q('الرخام ينشأ من تحوّل:', 'Marble forms from the metamorphism of:', [['الحجر الجيري', 'Limestone'], ['البازلت', 'Basalt'], ['الرمل', 'Sand']], ['حرارة وضغط يعيدان التبلور.', 'Heat and pressure recrystallise it.'])
      ], ctx, done);
    }));
  };
  view();
}

/* كثافة محلول NaCl عند 20 °س تقريباً (g/cm³) بدلالة النسبة المئوية الكتلية */
export const brine = (p) => 0.998 + 0.00715 * p + 0.0000205 * p * p;
function sea(el, I, ctx, done) {
  const EGG = 1.08; let pct = 0, guess = null;
  const need = (() => { for (let p = 0; p <= 26; p++) if (brine(p) > EGG) return p; return 26; })();
  const view = (msg) => {
    const d = brine(pct), floats = d > EGG; I.props.eggY = floats ? Math.min(1.5, 1.31 + 0.364 * (1 - EGG / d)) : 0.34;
    el.innerHTML = '<div class="step">' + L('1) كثافة البيضة ', '1) The egg density is ') + '<bdi>' + EGG + ' g/cm³</bdi>. ' + L('أضف الملح حتى تطفو.', 'Add salt until it floats.') + '</div><label>' + L('نسبة الملح', 'Salt') + ': <bdi>' + pct + '%</bdi><input type="range" min="0" max="26" value="' + pct + '" data-s></label><div class="big"><bdi>ρ = ' + d.toFixed(3) + ' g/cm³</bdi></div><p>' + (floats ? '🥚 ⬆ ' + L('البيضة تطفو', 'The egg floats') : '🥚 ⬇ ' + L('البيضة في القاع', 'The egg sinks')) + '</p><p>' + L('توقّع: ما أقل نسبة ملح (عدد صحيح) تجعلها تطفو؟ جرّب ثم سجّل.', 'Find the smallest whole salt % that floats it.') + '</p><button class="btn pri" data-go>' + L('هذه أقل نسبة', 'This is the minimum') + '</button><div class="fb">' + (msg || '') + '</div>';
    el.querySelector('[data-s]').onchange = (e) => { pct = +e.target.value; view(); };
    el.querySelector('[data-go]').onclick = () => { if (pct !== need) { ctx.miss++; sfx('bad'); return view(pct < need ? L('البيضة لا تطفو بعد.', 'It does not float yet.') : L('تطفو، لكن هناك نسبة أقل تكفي.', 'It floats, but less salt is enough.')); } guess = pct; sfx('ok'); part2(); };
  };
  function part2() {
    const body = 1.01, dead = 1.24, frac = body / dead, above = Math.round((1 - frac) * 100);
    I.props.man.position.y = 1.31 + (0.5 - frac) * 0.35; I.props.eggY = 1.38;
    quiz(el, [
      q('جسم الإنسان ' + body + ' g/cm³ وماء البحر الميت نحو ' + dead + ' g/cm³. ما نسبة الجسم المغمورة؟ (نسبة الكثافتين)', 'Body ' + body + ', Dead Sea about ' + dead + ' g/cm³. What fraction is submerged (density ratio)?', [Math.round(frac * 100) + '%', '50%', above + '%'], ['الجسم الطافي: الجزء المغمور = كثافة الجسم ÷ كثافة السائل.', 'Floating body: submerged fraction = body density ÷ fluid density.']),
      q('لماذا كثافة ماء البحر الميت عالية؟', 'Why is Dead Sea water so dense?', [['ذائب فيه أملاح كثيرة جداً', 'It holds a very large amount of dissolved salts'], ['لأنه دافئ', 'Because it is warm'], ['لأنه ضحل', 'Because it is shallow']], ['ملوحته نحو 10 أضعاف مياه المحيطات تقريباً.', 'It is roughly ten times saltier than the ocean.']),
      q('قوة الطفو المؤثرة في جسم طافٍ تساوي:', 'The buoyant force on a floating body equals:', [['وزنه', 'its weight'], ['ضعف وزنه', 'twice its weight'], ['صفراً', 'zero']], ['متزن: قوة الطفو للأعلى = الوزن للأسفل.', 'In equilibrium: buoyancy up = weight down.'])
    ], ctx, done); void guess;
  }
  view();
}
export const EXPERIMENTS = { chem, phys, bio, earth, sea };
export { quiz, q, shuffle, eq, esc, clamp };
