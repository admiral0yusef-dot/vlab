/* شغل السواقة: تاكسي يوصل راكب لمشواره، وباص كوستر على خط فيه مواقف يحمّل وينزّل */
import { THREE, canvasTex } from './core.js';
import { voice } from './audio.js';
import { CHAR_KEYS, makeHuman, animHuman } from './actors.js';
import { groundY } from './world.js';
import { pickStops } from './delivery.js';

const KIND = {
  taxi: { stats: { id: 'job-taxi', type: 'taxi', top: 28, acc: 9 }, color: 0xf5bf00, seats: 1 },
  coaster: { stats: { id: 'job-coaster', type: 'coaster', top: 20, acc: 6.5 }, color: 0xf4f4f2, seats: 16 }
};

export function createJobs({ S, save, L, UI, sfx, scene, player, dest, reroute, takeCar, restoreCar, ownType }) {
  let job = null;
  const walkers = [];

  /* علامة الموقف: حلقة على الشارع وعمود عليه لافتة */
  const mark = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.4, 4, 48), new THREE.MeshBasicMaterial({ color: 0x22e0ff, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), new THREE.MeshStandardMaterial({ color: 0x9aa4ad, metalness: 0.6, roughness: 0.4 }));
  post.position.y = 1.4;
  const signTex = (t) => canvasTex(256, 128, (g) => { g.fillStyle = '#0b4f8a'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(8, 8, 240, 112); g.fillStyle = '#fff'; g.font = '800 54px Cairo, Tahoma'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(t, 128, 66); });
  const sign = new THREE.Sprite(new THREE.SpriteMaterial({ depthWrite: false }));
  sign.scale.set(1.8, 0.9, 1); sign.position.y = 3.2;
  const pole = new THREE.Group(); pole.add(post, sign);
  mark.add(ring, pole); mark.visible = false; scene.add(mark);

  /* لوحة على السيارة نفسها: الخط «من - إلى» على الكوستر، و«عمّان» على التاكسي */
  let boards = [];
  const bare = () => { boards.forEach((b) => { b.parent && b.parent.remove(b); b.material.map.dispose(); b.material.dispose(); b.geometry.dispose(); }); boards = []; };
  const plate = (text, w, h, bg, fg) => {
    const tex = canvasTex(1024, Math.round(1024 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; let px = H * 0.62; do { g.font = '800 ' + px + 'px Cairo, Tahoma'; px -= 4; } while (g.measureText(text).width > W - 60 && px > 20); g.fillText(text, W / 2, H * 0.54); });
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  };
  const dress = () => {
    bare();
    const car = player.car, u = car.userData, bus = job.kind === 'coaster';
    const box = new THREE.Box3(), inv = new THREE.Matrix4(), b = new THREE.Box3();
    car.updateMatrixWorld(true); inv.copy(car.matrixWorld).invert();
    car.traverse((o) => { if (o.isMesh && o.visible) { o.geometry.computeBoundingBox(); box.union(b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(inv)); } });
    const line = bus ? job.list[0].ar + '  -  ' + job.list[job.list.length - 1].ar : 'تاكسي عمّان';
    const top = bus ? plate(line, 1.75, 0.34, '#0d1b2a', '#ffd34d') : plate('عمّان', 0.62, 0.22, '#f7c61b', '#111');
    const tz = bus ? box.max.z - 0.75 : -0.25, ty = box.max.y + (bus ? 0.12 : 0.13);
    for (const k of [1, -1]) {
      const t = k > 0 ? top : top.clone(); t.position.set(0, ty, tz + k * 0.02); t.rotation.y = k > 0 ? 0 : Math.PI; car.add(t); boards.push(t);
      const side = plate(line, bus ? 2.6 : 0.9, bus ? 0.34 : 0.2, bus ? '#ffffff' : '#f7c61b', bus ? '#0b4f2f' : '#111');
      side.position.set(k * (u.W / 2 + 0.05), box.min.y + (box.max.y - box.min.y) * (bus ? 0.34 : 0.42), bus ? -0.3 : -0.2); side.rotation.y = k * Math.PI / 2; car.add(side); boards.push(side);
    }
  };

  const person = (x, z, face) => {
    const m = makeHuman(CHAR_KEYS[Math.random() * CHAR_KEYS.length | 0], {});
    m.position.set(x, groundY(x, z) + 0.15, z); m.rotation.y = face; scene.add(m);
    const w = { m, to: null, after: null }; walkers.push(w); return w;
  };
  const drop = (w) => { scene.remove(w.m); const i = walkers.indexOf(w); if (i >= 0) walkers.splice(i, 1); };
  const clear = () => { [...walkers].forEach(drop); mark.visible = false; };

  const door = () => { const h = player.carH; return { x: player.pos.x - Math.cos(h) * 1.5 + Math.sin(h) * 0.9, z: player.pos.z + Math.sin(h) * 1.5 + Math.cos(h) * 0.9 }; };

  /* يجهّز المحطة: الشارع، الرصيف، والناس المنتظرين */
  /* أصوات الركاب والسائق: كل عبارة بوقتها، ولا تتكرر قبل دقيقة ونص */
  const spoke = {};
  const talk = (ids, ms) => { const now = performance.now() / 1000, free = ids.filter((i) => !spoke[i] || now - spoke[i] > 90); if (!free.length || S.lang !== 'ar') return; const id = free[Math.random() * free.length | 0]; spoke[id] = now; setTimeout(() => voice(id, 1, 0), ms || 0); };
  const prepare = () => {
    const a = job.list[job.i], r = a, sw = { x: a.wx, z: a.wz }, ux = Math.sin(a.h), uz = Math.cos(a.h), face = Math.atan2(a.x - a.wx, a.z - a.wz);
    Object.assign(a, { sx: a.x, sz: a.z });
    clear();
    let n = 0;
    if (job.kind === 'taxi') n = job.on ? 0 : 1;
    else if (job.i < job.list.length - 1) n = Math.min(1 + (Math.random() * 4 | 0), KIND.coaster.seats - job.on);
    job.waiting = [];
    for (let k = 0; k < n; k++) job.waiting.push(person(sw.x + ux * (k - (n - 1) / 2) * 0.85, sw.z + uz * (k - (n - 1) / 2) * 0.85, face));
    pole.position.set(sw.x + ux * 3, groundY(sw.x, sw.z), sw.z + uz * 3);
    ring.position.set(r.x, groundY(r.x, r.z) + 0.14, r.z);
    sign.material.map && sign.material.map.dispose();
    sign.material.map = signTex(job.kind === 'taxi' ? (job.on ? 'التنزيل' : 'تاكسي') : 'موقف'); sign.material.needsUpdate = true;
    mark.visible = true; job.served = false; job.wait = 0; job.d = null; aim();
  };
  const aim = () => {
    const a = job.list[job.i];
    const text = job.kind === 'taxi'
      ? (job.on ? L('وصّل الراكب إلى ' + a.ar, 'Drop the rider at ' + a.en) : L('راكب بستناك: ' + a.ar, 'Rider waiting: ' + a.en))
      : L('موقف ' + (job.i + 1) + ' من ' + job.list.length + ': ' + a.ar + ' · الركاب ' + job.on, 'Stop ' + (job.i + 1) + '/' + job.list.length + ': ' + a.en + ' · riders ' + job.on);
    if (job.d && dest.set === job.d) { job.d.name = text; return; }
    job.d = { x: a.sx, z: a.sz, name: text, keep: true }; dest.set = job.d; reroute();
  };

  const nextStop = () => {
    const a = job.list[job.i];
    if (job.kind === 'taxi') {
      /* بعد الطلوع: مشوار جديد للراكب. بعد النزول: راكب جديد */
      const to = pickStops(a, 1)[0]; job.dist = Math.hypot(to.x - a.sx, to.z - a.sz); job.list.push(to); job.i++;
      if (job.on && /السابع/.test(to.ar)) talk(['q-2'], 1200);
    } else if (job.i < job.list.length - 1) job.i++;
    else {
      S.coins += 20; save(); sfx('win'); UI.toast(L('خلص الخط، مكافأة 20 عملة. بلش خط جديد', 'Line done: +20 coins. New line'), 4000);
      job.list = pickStops(player.pos, 5); job.i = 0; dress();
    }
    prepare();
  };

  /* وقفت بالموقف: ينزلوا ويطلعوا */
  const serve = () => {
    const a = job.list[job.i], p = door();
    job.served = true; job.wait = 1.2; sfx('door');
    let off = 0;
    if (job.kind === 'taxi') off = job.on;
    else off = job.i === job.list.length - 1 ? job.on : Math.random() * (job.on + 1) / 1.6 | 0;
    for (let k = 0; k < off; k++) {
      if (k > 3) break;
      const w = person(p.x + k * 0.3, p.z + k * 0.3, 0);
      w.to = { x: a.wx + (Math.random() - 0.5) * 5, z: a.wz + (Math.random() - 0.5) * 5 }; w.after = 'leave';
    }
    job.on -= off;
    if (job.kind === 'taxi') { if (off) { talk(['q-3'], 200); talk(['q-4'], 2200); } else { talk([/عبدون/.test(a.ar) ? 'r-1' : /صويلح/.test(a.ar) ? 'r-2' : 'q-1'], 200); } }
    else talk(off ? ['r-3', 'r-4'] : ['r-5', 'n-2'], 200);
    if (off && job.kind === 'taxi') { const fare = 8 + Math.round(job.dist / 60); S.coins += fare; save(); sfx('coin'); UI.toast(L('وصل الراكب، الأجرة ' + fare + ' عملة', 'Fare: ' + fare + ' coins'), 3500); }
    else if (off) UI.toast(L('نزل ' + off, off + ' got off'), 2000);
    for (const w of job.waiting) { w.to = p; w.after = 'board'; }
  };

  const cancel = (quiet) => {
    if (!job) return;
    const kind = job.kind;
    if (dest.set === job.d) dest.set = null;
    job = null; clear(); bare(); reroute();
    if (ownType() === kind) restoreCar();
    if (!quiet) UI.toast(L('خلص الشغل، رجعت سيارتك', 'Shift over, your car is back'));
  };

  return {
    get kind() { return job && job.kind; },
    get walkers() { return walkers.map((w) => [w.m.position.x, w.m.position.y, w.m.position.z, w.m.visible]); },
    get riders() { return job ? job.on : 0; },
    cancel,
    start(kind) {
      cancel(true);
      takeCar(KIND[kind].stats, KIND[kind].color);
      job = { kind, i: 0, on: 0, dist: 0, waiting: [], list: pickStops(player.pos, kind === 'taxi' ? 1 : 5) };
      prepare(); dress(); UI.closeAll();
      if (kind === 'taxi') UI.banner(L('شغل التاكسي', 'Taxi shift'), L('روح للراكب ووقّف جنبه', 'Drive to the rider and stop'));
      else UI.banner(L('باص الكوستر', 'Coaster line'), L('وقّف بكل موقف حتى يطلعوا وينزلوا', 'Stop at every stop'));
    },
    update(dt) {
      for (const w of [...walkers]) {
        if (!w.to) { animHuman(w.m, 'idle', 0, dt, 0); continue; }
        const g = w.m.position, dx = w.to.x - g.x, dz = w.to.z - g.z, d = Math.hypot(dx, dz), step = 2.4 * dt;
        if (d <= Math.max(step, 0.5)) {
          if (w.after === 'board' && job) { job.on++; drop(w); job.waiting = job.waiting.filter((q) => q !== w); if (!job.waiting.length) talk(job.kind === 'taxi' ? ['k-3'] : ['k-2'], 900); if (job.kind === 'coaster') { S.coins += 3; save(); sfx('coin'); } aim(); }
          else drop(w);
          continue;
        }
        g.x += dx / d * step; g.z += dz / d * step; g.y = groundY(g.x, g.z) + 0.15; w.m.rotation.y = Math.atan2(dx, dz); animHuman(w.m, 'walk', 0, dt, 2);
      }
      if (!job) return;
      if (ownType() !== job.kind) { if (dest.set === job.d) dest.set = null; job = null; clear(); bare(); reroute(); return; }
      if (job.on && player.inCar && Math.abs(player.carV) > 17) talk(['k-4']);
      if (dest.set !== job.d) { if (dest.set) return cancel(); dest.set = job.d; reroute(); }
      const a = job.list[job.i], near = Math.hypot(player.pos.x - a.sx, player.pos.z - a.sz) < 14;
      const stopped = player.inCar && player.veh && player.veh.own && near && Math.abs(player.carV) < 1.5;
      if (stopped && !job.served) { serve(); aim(); }
      else if (stopped) {
        for (const w of job.waiting) { w.to = door(); w.after = 'board'; }
        if (!job.waiting.length && (job.wait -= dt) <= 0) {
          nextStop();
        }
      } else if (job.served) for (const w of job.waiting) w.to = null;
    }
  };
}
