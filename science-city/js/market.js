/* المطاعم والمحلات: شراء أكل وملابس بعملات اللعبة (ليست نقوداً حقيقية)، وبيع الملابس، وحقيبة.
   أسماء المحلات نصّ فقط بلا شعارات. */
import { THREE, S, save, L, T, std, labelSprite, canvasTex } from './core.js';
import { geo } from './data.js';
import { logoMat } from './fronts.js';
import { UI } from './ui.js';
import { sfx } from './audio.js';
import { sidewalk, nearestRoad, roadDist, groundY, collide } from './world.js';

export const ITEMS = {
  falafel: { ar: 'سندويشة فلافل', en: 'Falafel sandwich', price: 8, fact: ['الحمص والفول فيهما بروتين نباتي وألياف.', 'Chickpeas and fava beans give plant protein and fibre.'] },
  hummus: { ar: 'صحن حمص', en: 'Hummus plate', price: 12, fact: ['الطحينة من السمسم، وفيها دهون غير مشبعة.', 'Tahini comes from sesame and has unsaturated fats.'] },
  kunafa: { ar: 'كنافة نابلسية', en: 'Kunafa', price: 15, fact: ['الجبنة فيها كالسيوم، والقطر سكر يعطي طاقة سريعة، فكُلها باعتدال.', 'Cheese has calcium; the syrup is quick energy, so enjoy it in moderation.'] },
  kaak: { ar: 'كعك بالسمسم', en: 'Sesame kaak', price: 6, fact: ['الخميرة تنتج غاز ثاني أكسيد الكربون فينتفخ العجين.', 'Yeast releases carbon dioxide, which makes dough rise.'] },
  shawarma: { ar: 'سندويشة شاورما', en: 'Shawarma', price: 14, fact: ['الحرارة تغيّر بنية البروتين: هذا تغيّر في خصائص اللحم عند الطبخ.', 'Heat changes the structure of proteins as meat cooks.'] },
  mansaf: { ar: 'صحن منسف', en: 'Mansaf plate', price: 35, fact: ['الجميد لبن مجفّف: قلة الماء تبطّئ نمو البكتيريا فيُحفظ طويلاً.', 'Jameed is dried yogurt: little water slows bacteria, so it keeps.'] },
  juice: { ar: 'عصير برتقال', en: 'Orange juice', price: 7, fact: ['البرتقال غني بفيتامين C.', 'Oranges are rich in vitamin C.'] },
  water: { ar: 'قنينة ماء', en: 'Water bottle', price: 3, fact: ['الماء يساعد الجسم على تنظيم حرارته.', 'Water helps the body control its temperature.'] },
  shemagh: { ar: 'شماغ أردني', en: 'Jordanian shemagh', price: 60, slot: 'head' },
  cap: { ar: 'طاقية', en: 'Cap', price: 30, slot: 'head' },
  straw: { ar: 'قبعة قش', en: 'Straw hat', price: 35, slot: 'head' },
  hard: { ar: 'خوذة مهندس', en: 'Engineer helmet', price: 50, slot: 'head' },
  shades: { ar: 'نظارة شمسية', en: 'Sunglasses', price: 40, slot: 'face' },
  apron: { ar: 'مريول مختبر أخضر', en: 'Green lab apron', price: 45, slot: 'body' }
};
export const STORES = [
  { id: 'habibah', ar: 'كنافة حبيبة', en: 'Habibah Sweets', at: [31.9516, 35.9346], items: ['kunafa', 'water'], color: 0xb45309 },
  { id: 'hashem', ar: 'مطعم هاشم', en: 'Hashem Restaurant', at: [31.9527, 35.9332], items: ['falafel', 'hummus', 'water'], color: 0x15803d, board: ['#14909f', '#ffe9b0', 'مطعم هاشم', 'HASHEM REST.'] },
  { id: 'alquds', ar: 'فلافل القدس', en: 'Al Quds Falafel', at: [31.9507, 35.9243], items: ['falafel', 'water'], color: 0x991b1b, board: ['#121216', '#ef2b33', 'فلافل القدس', 'Al Quds Falafel 1966'] },
  { id: 'kaak', ar: 'مخبز صلاح الدين', en: 'Salahuddin Bakery', at: [31.9506, 35.9240], items: ['kaak', 'water'], color: 0x92400e },
  { id: 'shawarma', ar: 'شاورما الدوار الثاني', en: '2nd Circle Shawarma', at: [31.9515, 35.9157], items: ['shawarma', 'juice', 'water'], color: 0xb91c1c },
  { id: 'mansaf', ar: 'مطعم المنسف', en: 'Mansaf House', at: [31.9573, 35.8608], items: ['mansaf', 'juice', 'water'], color: 0x1d4ed8 },
  { id: 'souq', ar: 'محل الشماغ والتراثيات', en: 'Heritage shop', at: [31.9509, 35.9337], items: ['shemagh', 'straw'], color: 0x7f1d1d },
  { id: 'taj', ar: 'ملابس — تاج مول', en: 'Clothes — Taj Mall', at: [31.94106, 35.88812], items: ['cap', 'shades', 'apron'], color: 0x9a6b1f },
  { id: 'mecca', ar: 'ملابس — مكة مول', en: 'Clothes — Mecca Mall', at: [31.97765, 35.84369], items: ['cap', 'straw', 'shades'], color: 0x0f766e },
  { id: 'city', ar: 'ملابس — سيتي مول', en: 'Clothes — City Mall', at: [31.9805, 35.83773], items: ['shades', 'hard', 'shemagh'], color: 0xbe123c }
];

const bag = () => S.food || (S.food = {});
const clothes = () => S.clothes || (S.clothes = []);
const wear = () => S.wear || (S.wear = {});
/* ما يلبسه اللاعب الآن (يمرّر لصانع الشخصية) */
export const worn = () => Object.values(wear()).filter(Boolean);

/* لافتات الجهات التي وافقت، على الرصيف: [الشعار، نسبة العرض إلى الارتفاع، خط العرض، خط الطول] */
const ORGS = [
  ['uj', 0.797, 32.01255, 35.87255], ['psut', 0.844, 32.02309, 35.87690], ['ahliyya', 0.805, 32.04694, 35.77860], ['khcc', 1.962, 32.00405, 35.87690],
  ['gam', 1.101, 31.9490, 35.9246], ['ssc', 1.004, 31.9668, 35.9048], ['potash', 1.108, 31.9704, 35.9001], ['jtv', 0.83, 31.9118, 35.9185],
  ['cab', 0.912, 31.9524, 35.9334], ['cab', 0.912, 31.9690, 35.9030], ['housing', 3.066, 31.9710, 35.9066],
  ['zain', 0.707, 31.9560, 35.8480], ['zain', 0.707, 31.9634, 35.9076], ['umniah', 0.73, 31.9569, 35.8622], ['umniah', 0.73, 31.9750, 35.8950],
  ['orange', 1.002, 31.9640, 35.9022], ['orange', 1.002, 31.9515, 35.9296]
];
export const boards = [];
function buildOrgs(scene) {
  const post = std(0x475569, { metalness: 0.6, roughness: 0.4 });
  for (const [name, ar, la, lo] of ORGS) {
    const [x, z] = geo(la, lo); let p = null;
    for (let ring = 0; ring < 16 && !p; ring++) for (let k = 0; k < (ring ? 10 : 1) && !p; k++) {
      const a = k * 0.628 + ring, q = sidewalk(x + Math.cos(a) * ring * 5, z + Math.sin(a) * ring * 5);
      if (roadDist(q.x, q.z) > 0.6 && !collide({ x: q.x, z: q.z }, 1.6)) p = q;
    }
    if (!p) continue;
    const r = nearestRoad(p.x, p.z), g = new THREE.Group(), w = ar >= 1 ? 3.6 : 3 * ar, h = w / ar;
    g.position.set(p.x, groundY(p.x, p.z), p.z); g.rotation.y = Math.atan2(r.x - p.x, r.z - p.z);
    const add = (geo_, m, ax, ay, az) => { const o = new THREE.Mesh(geo_, m); o.position.set(ax, ay, az); g.add(o); return o; };
    add(new THREE.BoxGeometry(w + 0.22, h + 0.22, 0.16), post, 0, 1.8 + h / 2, 0);
    for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.07, 0.07, 1.8, 8), post, s * w * 0.35, 0.9, 0);
    for (const s of [1, -1]) add(new THREE.PlaneGeometry(w, h), logoMat(name), 0, 1.8 + h / 2, s * 0.09).rotation.y = s > 0 ? 0 : Math.PI;
    scene.add(g); boards.push({ g, x: p.x, z: p.z, name });
  }
}

/* كشك على الرصيف لكل محل */
export function buildStores(scene) {
  buildOrgs(scene);
  const post = std(0x334155, { metalness: 0.4 });
  for (const s of STORES) {
    /* أقرب نقطة على رصيف حقيقي خالية من المباني والأعمدة */
    const [x, z] = geo(...s.at); let p = null;
    for (let ring = 0; ring < 14 && !p; ring++) for (let k = 0; k < (ring ? 10 : 1) && !p; k++) {
      const a = k * 0.628 + ring, q = sidewalk(x + Math.cos(a) * ring * 5, z + Math.sin(a) * ring * 5);
      if (roadDist(q.x, q.z) > 0.35 && !collide({ x: q.x, z: q.z }, 1)) p = q;
    }
    if (!p) p = sidewalk(x, z);
    const r = nearestRoad(p.x, p.z);
    s.x = p.x; s.z = p.z; s.y = groundY(p.x, p.z);
    const g = new THREE.Group(); g.position.set(s.x, s.y, s.z); g.rotation.y = Math.atan2(r.x - p.x, r.z - p.z);
    const add = (geo_, m, ax, ay, az) => { const o = new THREE.Mesh(geo_, m); o.position.set(ax, ay, az); o.castShadow = true; g.add(o); return o; };
    const col = std(s.color, { roughness: 0.6 }), white = std(0xf1f5f9);
    add(new THREE.BoxGeometry(1.7, 0.85, 0.6), col, 0, 0.43, -0.25); add(new THREE.BoxGeometry(1.82, 0.07, 0.72), white, 0, 0.89, -0.25);
    for (const sx of [-0.82, 0.82]) add(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 8), post, sx, 1.15, -0.5);
    for (let i = 0; i < 6; i++) { const a = add(new THREE.BoxGeometry(0.32, 0.05, 0.95), i % 2 ? white : col, -0.8 + i * 0.32, 2.28, -0.2); a.rotation.x = 0.22; }
    for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.1, 10, 8), std([0xf59e0b, 0xd97706, 0x84cc16, 0xef4444][i]), -0.55 + i * 0.36, 1.02, -0.22);
    if (s.board) { /* لافتة المحل بألوانها المعروفة */
      const [bg, fg, l1, l2] = s.board, t = canvasTex(1024, 300, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 1024, 300); c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 130px Cairo, Tahoma'; c.fillText(l1, 512, 100, 980); c.font = '800 80px Georgia, serif'; c.fillText(l2, 512, 232, 980); });
      add(new THREE.PlaneGeometry(3.4, 1), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }), 0, 2.95, -0.48);
    }
    const sign = labelSprite(L(s.ar, s.en), '#fde68a', 0.55); sign.position.set(0, s.board ? 4 : 2.9, -0.2); g.add(sign);
    scene.add(g); s.g = g;
  }
}
export const nearStore = (p, r) => STORES.find((s) => s.g && Math.hypot(p.x - s.x, p.z - s.z) < (r || 4));
/* الكشك يختفي بعيداً عن اللاعب */
export function cullStores(p) { for (const b of boards) b.g.visible = Math.hypot(p.x - b.x, p.z - b.z) < 240; for (const s of STORES) if (s.g) s.g.visible = Math.hypot(p.x - s.x, p.z - s.z) < 220; }

export function createMarket(ctx) {
  const row = (title, sub, btns) => '<div class="li"><div><b>' + title + '</b>' + (sub ? '<div class="hint">' + sub + '</div>' : '') + '</div><div>' + btns + '</div></div>';
  const coins = () => '<div class="big">' + L('معك ', 'You have ') + '<bdi>' + S.coins + '</bdi> ' + L('عملة', 'coins') + '</div>';

  function open(store) {
    UI.panel(T([store.ar, store.en]), (el) => {
      const draw = () => {
        el.innerHTML = coins() + store.items.map((id) => {
          const it = ITEMS[id], own = it.slot && clothes().includes(id);
          return row(L(it.ar, it.en), it.price + L(' عملة', ' coins'), own ? '<span class="hint">' + L('عندك', 'Owned') + '</span>' : '<button class="btn pri" data-b="' + id + '"' + (S.coins < it.price ? ' disabled' : '') + '>' + L('اشتري', 'Buy') + '</button>');
        }).join('') + '<button class="btn wide" data-bag>' + L('حقيبتي', 'My bag') + '</button>';
        el.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => {
          const id = b.dataset.b, it = ITEMS[id]; if (S.coins < it.price) return;
          S.coins -= it.price;
          if (it.slot) { clothes().push(id); wear()[it.slot] = id; ctx.redress(); } else bag()[id] = (bag()[id] || 0) + 1;
          save(true); sfx('coin'); UI.toast(L('اشتريت: ', 'Bought: ') + L(it.ar, it.en) + (it.slot ? L(' ولبستها', ' and put it on') : L(' (بالحقيبة)', ' (in your bag)'))); draw();
        }));
        el.querySelector('[data-bag]').onclick = openBag;
      };
      draw();
    });
  }

  function openBag() {
    UI.panel(L('حقيبتي', 'My bag'), (el) => {
      const draw = () => {
        const food = Object.entries(bag()).filter(([, n]) => n > 0), cl = clothes();
        el.innerHTML = coins() + '<h3>' + L('الأكل', 'Food') + '</h3>' + (food.map(([id, n]) => row(L(ITEMS[id].ar, ITEMS[id].en) + ' × ' + n, '', '<button class="btn pri" data-e="' + id + '">' + L('كُل', 'Eat') + '</button>')).join('') || '<p class="hint">' + L('فاضية. اشتري من المطاعم.', 'Empty. Buy from a restaurant.') + '</p>') +
          '<h3>' + L('ملابسي', 'My clothes') + '</h3>' + (cl.map((id) => { const it = ITEMS[id], on = wear()[it.slot] === id; return row(L(it.ar, it.en), '', '<button class="btn' + (on ? ' on' : '') + '" data-w="' + id + '">' + (on ? L('اشلح', 'Take off') : L('البس', 'Wear')) + '</button><button class="btn" data-s="' + id + '">' + L('بيع بـ', 'Sell for ') + Math.floor(it.price / 2) + '</button>'); }).join('') || '<p class="hint">' + L('ما عندك ملابس مشتراة.', 'No clothes bought yet.') + '</p>');
        el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => { const id = b.dataset.e; if (!(bag()[id] > 0)) return; bag()[id]--; save(true); sfx('ok'); UI.toast(L('صحتين. ', 'Enjoy. ') + T(ITEMS[id].fact), 6000); draw(); }));
        el.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { const id = b.dataset.w, slot = ITEMS[id].slot; wear()[slot] = wear()[slot] === id ? null : id; save(true); ctx.redress(); draw(); }));
        el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { const id = b.dataset.s, i = clothes().indexOf(id); if (i < 0) return; clothes().splice(i, 1); if (wear()[ITEMS[id].slot] === id) wear()[ITEMS[id].slot] = null; S.coins += Math.floor(ITEMS[id].price / 2); save(true); sfx('coin'); ctx.redress(); draw(); }));
      };
      draw();
    });
  }

  function openList() {
    UI.panel(L('المطاعم والمحلات', 'Restaurants and shops'), (el, close) => {
      const p = ctx.pos();
      el.innerHTML = STORES.map((s, i) => [s, i, Math.round(Math.hypot(p.x - s.x, p.z - s.z) * 2)]).sort((a, b) => a[2] - b[2]).map(([s, i, d]) => row(L(s.ar, s.en), s.items.map((id) => L(ITEMS[id].ar, ITEMS[id].en)).join('، ') + ' · ' + (d > 999 ? (d / 1000).toFixed(1) + L(' كم', ' km') : d + L(' م', ' m')), '<button class="btn pri" data-go="' + i + '">' + L('دلّني', 'Guide me') + '</button>')).join('');
      el.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { const s = STORES[+b.dataset.go]; close(); UI.closeAll(); ctx.guide({ name: L(s.ar, s.en), x: s.x, z: s.z }); }));
    });
  }
  return { open, openBag, openList };
}
