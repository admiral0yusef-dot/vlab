/* ============================================================
   JG Shop — متجر أجهزة الإطلاق: تُشترى بالنقاط وتُرقّى (الضرر، سرعة الإطلاق، المدى)
   مظهر واقعي دون أي دم أو عنف دموي: طلقات أيونية ملوّنة فقط، وقواعد الحمض/القاعدة كما هي
   «الرصيد» = النقاط المكتسبة ناقص المصروف؛ الشراء لا ينقص ترتيبك. زر 🛒 أو B
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.STYLE) return;
  var G = JG.G, U = JG.UI, E = JG.Ent, NET = JG.NET, GB = JG.GB, M4 = JG.M4, A = JG.Audio;
  var W = [
    { id: 'w0', n: 'جهاز المعادلة', d: 'جهازك الأساسي', cost: 0, pellets: 1, spread: 0, dmg: 1, cd: 1, speed: 1, life: 1 },
    { id: 'w1', n: 'القاذف المزدوج', d: 'طلقتان معاً', cost: 600, pellets: 2, spread: .07, dmg: .65, cd: 1, speed: 1, life: 1 },
    { id: 'w2', n: 'رشاش الأيونات', d: 'إطلاق سريع جداً', cost: 1500, pellets: 1, spread: .04, dmg: .72, cd: .52, speed: 1.1, life: .95 },
    { id: 'w3', n: 'القاذف الثلاثي', d: 'ثلاث طلقات منتشرة', cost: 3000, pellets: 3, spread: .17, dmg: .62, cd: 1.2, speed: 1, life: .85 },
    { id: 'w4', n: 'قنّاص الليزر', d: 'بعيد المدى وقوي', cost: 5000, pellets: 1, spread: 0, dmg: 3, cd: 2.2, speed: 1.9, life: 1.1 },
    { id: 'w5', n: 'مدفع البلازما', d: 'كرة كبيرة شديدة', cost: 8000, pellets: 1, spread: 0, dmg: 3.8, cd: 2.4, speed: .8, life: 1.1, big: true }
  ];
  var UPG = [['d', 'الضرر', '+15%'], ['r', 'سرعة الإطلاق', '+10%'], ['g', 'المدى', '+20%']];
  function byId(id) { return W.filter(function (w) { return w.id === id; })[0] || W[0]; }
  function gear() {
    var s = G.save, g = s.gear || (s.gear = { own: { w0: 1 }, cur: 'w0', up: {}, spent: 0 });
    g.own = g.own || {}; g.own.w0 = 1; g.up = g.up || {}; if (!g.own[g.cur]) g.cur = 'w0'; return g;
  }
  function wallet() { return Math.max(0, (G.save.score || 0) - (gear().spent || 0)); }
  function lv(id, k) { return ((gear().up[id] || {})[k]) || 0; }
  var SH = JG.SHOP = { list: W, wallet: wallet, current: function () { return G.save ? gear().cur : 'w0'; } };
  function save() { G.persist(); if (JG.STYLE.send) JG.STYLE.send(); }
  SH.buy = function (id) { var w = byId(id), g = gear(); if (g.own[id] || wallet() < w.cost) return false; g.spent += w.cost; g.own[id] = 1; g.cur = id; save(); return true; };
  SH.upgrade = function (id, k) { var g = gear(), n = lv(id, k), c = 350 * (n + 1); if (!g.own[id] || n >= 3 || wallet() < c) return false; g.spent += c; (g.up[id] = g.up[id] || {})[k] = n + 1; save(); return true; };
  SH.equip = function (id) { var g = gear(); if (!g.own[id]) return false; g.cur = id; save(); return true; };

  /* ---------- الإطلاق: نعترض طلقة الجهاز الأساسي ونعيد تشكيلها حسب الجهاز المختار ---------- */
  var origShoot = G.shoot;
  G.shoot = function () {
    var w = byId(gear().cur), P = G.player, fire = E.fire, shot = null;
    E.fire = function () { shot = [].slice.call(arguments); };
    try { origShoot.apply(G, arguments); } finally { E.fire = fire; }
    if (!shot) return;
    var x = shot[0], y = shot[1], z = shot[2], dx = shot[3], dz = shot[4], base = Math.atan2(dx, dz);
    for (var i = 0; i < w.pellets; i++) {
      var a = base + (i - (w.pellets - 1) / 2) * w.spread + (w.id === 'w2' ? (Math.random() - .5) * w.spread : 0);
      E.fire(x, y, z, Math.sin(a), Math.cos(a), shot[5] * w.speed, shot[6] * w.dmg * (1 + .15 * lv(w.id, 'd')), shot[7], shot[8], shot[9], shot[10] || !!w.big);
      E.shots[E.shots.length - 1].l *= w.life * (1 + .2 * lv(w.id, 'g'));
    }
    P.fireCd *= w.cd * (1 - .1 * lv(w.id, 'r'));
  };

  /* ---------- شكل الجهاز في يد اللاعب ---------- */
  var cache = {};
  function mesh(R, id) {
    if (cache[id]) return cache[id]; var g = new GB(), body = '#475569', dark = '#1f2937';
    var len = { w0: .3, w1: .38, w2: .5, w3: .4, w4: .85, w5: .55 }[id] || .3, acc = { w0: '#38bdf8', w1: '#22c55e', w2: '#f97316', w3: '#a855f7', w4: '#ef4444', w5: '#06b6d4' }[id] || '#38bdf8';
    /* الذراع تتجه للأسفل محلياً؛ فيُبنى الجهاز على امتداد المحور ‎-y */
    g.box(0, -.58, .02, .13, .2, .15, body); g.box(0, -.5, .1, .08, .1, .12, dark);
    var bar = function (x, z) { g.box(x, -.66 - len / 2, z, .055, len, .055, dark); g.sphere(x, -.68 - len, z, .045, acc, 8); };
    if (id === 'w1') { bar(-.045, .03); bar(.045, .03); } else if (id === 'w3') { bar(-.08, .03); bar(0, .03); bar(.08, .03); } else if (id === 'w5') { g.box(0, -.66 - len / 2, .03, .2, len, .2, body); g.sphere(0, -.7 - len, .03, .13, acc, 12); } else bar(0, .03);
    if (id === 'w4') { g.box(0, -.78, .12, .06, .3, .07, body); g.sphere(0, -.94, .12, .04, acc, 8); }
    if (id === 'w2') { g.box(0, -.72, -.07, .09, .12, .14, acc); }
    g.box(0, -.6, .105, .135, .07, .03, acc);
    return (cache[id] = R.mesh(g));
  }
  SH.gun = function (P, R, armM) { var id = P.remote ? (byId(P.weapon).id) : (G.save ? gear().cur : 'w0'); R.draw(mesh(R, id), armM, { spec: .7 }); };

  /* ---------- الرمي والإعطاء للزميل ---------- */
  function addOwn(id) { var g = gear(); g.own[id] = 1; g.cur = id; save(); }
  function removeOwn(id) { var g = gear(); delete g.own[id]; if (g.cur === id) g.cur = 'w0'; save(); }
  SH.collect = function (p) {
    if (G.save && gear().own[p.w]) return; /* يملكه: يبقى على الأرض لغيره */
    p.taken = true; addOwn(p.w); if (p.up) gear().up[p.w] = p.up; if (A) A.play('pick'); U.toast('🔫 التقطتَ: ' + byId(p.w).n);
  };
  if (JG.TEAM) JG.TEAM.giveKinds.gear = {
    list: function () { var g = gear(); return Object.keys(g.own).filter(function (i) { return i !== 'w0'; }).map(function (i) { return { w: i, label: '🔫 ' + byId(i).n, n: 1 }; }); },
    drop: function (it, m) { m.w = it.w; m.up = gear().up[it.w] || null; delete gear().up[it.w]; removeOwn(it.w); },
    take: function (it, m) { m.w = it.w; m.up = gear().up[it.w] || null; delete gear().up[it.w]; removeOwn(it.w); },
    pick: function (m) { return { kind: 'gear', w: byId(m.w).id, up: m.up, mesh: 'ball', s: .34, col: '#fbbf24', em: .5, y: .5 }; },
    receive: function (m) { var id = byId(m.w).id; if (gear().own[id]) { gear().spent = Math.max(0, gear().spent - byId(id).cost); save(); U.toast('تملك هذا الجهاز؛ أُضيفت قيمته إلى رصيدك'); return; } addOwn(id); if (m.up) gear().up[id] = m.up; }
  };

  function open() {
    U.modal({ title: 'متجر الأجهزة', icon: '🛒', render: function (el, close) {
      function paint() {
        var g = gear(), money = wallet();
        el.innerHTML = '<div class="pz-q">رصيدك: <b>' + money.toLocaleString('en') + '</b> نقطة</div><div style="max-height:48vh;overflow:auto">' + W.map(function (w) {
          var own = g.own[w.id], cur = g.cur === w.id;
          return '<div style="border:1px solid ' + (cur ? '#facc15' : 'rgba(148,163,184,.35)') + ';border-radius:12px;padding:9px;margin:7px 0"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><div><b>' + w.n + '</b><br><small style="opacity:.8">' + w.d + '</small></div>' +
            (cur ? '<b style="color:#facc15">في يدك ✓</b>' : own ? '<button type="button" class="sbtn" style="width:auto" data-e="' + w.id + '">استعمل</button>' : '<button type="button" class="sbtn" style="width:auto" data-b="' + w.id + '"' + (money < w.cost ? ' disabled' : '') + '>' + (money < w.cost ? '🔒 ' : 'اشترِ ') + w.cost + '</button>') + '</div>' +
            (own ? '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px">' + UPG.map(function (u) { var n = lv(w.id, u[0]), c = 350 * (n + 1); return '<button type="button" class="sbtn" style="width:auto;font-size:12px;padding:5px 8px" data-u="' + w.id + ':' + u[0] + '"' + (n >= 3 || money < c ? ' disabled' : '') + '>' + u[1] + ' ' + n + '/3' + (n < 3 ? ' · ' + c : '') + '</button>'; }).join('') + '</div>' : '') + '</div>';
        }).join('') + '</div><p style="opacity:.75;font-size:13px">اجمع النقاط بحلّ المهام والأسئلة. يمكنك رمي جهاز أو إعطاءه لزميل من الحقيبة 🎒.</p>';
        el.querySelectorAll('[data-b]').forEach(function (b) { b.onclick = function () { if (SH.buy(b.dataset.b)) { A.play('ok'); paint(); } }; });
        el.querySelectorAll('[data-e]').forEach(function (b) { b.onclick = function () { SH.equip(b.dataset.e); A.play('ui'); paint(); }; });
        el.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { var p = b.dataset.u.split(':'); if (SH.upgrade(p[0], p[1])) { A.play('ok'); paint(); } }; });
      }
      paint();
    } });
  }
  SH.open = open;
  JG.addTool('jgShopBtn', '🛒', 'متجر الأجهزة (B)', open);
  addEventListener('keydown', function (e) { if (G.mode !== 'play' || U.open || /INPUT|TEXTAREA/.test((e.target || {}).tagName)) return; if (e.code === 'KeyB') { open(); e.preventDefault(); } });
})();
