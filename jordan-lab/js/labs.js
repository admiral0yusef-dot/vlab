/* ============================================================
   JG Labs — جناح المختبرات
   - أجهزة لوحية في كل مختبر تفتح تجارب VLab الحقيقية داخل اللعبة
   - على كل بوابة جهاز ألغاز: حلّ اللغز ثم أجب سؤالاً من أسئلة الصف لتُفتح
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.Puz || !JG.World || !JG.GRADE) return;
  var G = JG.G, U = JG.UI, W = JG.World, Z = JG.Puz, A = JG.Audio, GR = JG.GRADE, DB = JG.DB;
  var L = JG.LABS = { open: false };
  var GATES = { dl: { f: 'lgl', n: 'جناح المختبرات', p: 'memory' }, dp: { f: 'lgp', n: 'مختبر الفيزياء', p: 'lever' }, dc: { f: 'lgc', n: 'مختبر الكيمياء', p: 'chem' },
    db: { f: 'lgb', n: 'مختبر الأحياء', p: 'bio' }, de: { f: 'lge', n: 'مختبر علوم الأرض', p: 'earth' },
    /* البوابات الأصلية: اللغز يُضاف إلى شرطها الأصلي ولا يحلّ محلّه */
    d1: { f: 'pg_d1', n: 'مختبر الأحماض والقواعد', p: 'ph', old: 1, at: [51.4, 97.5] },
    d2: { f: 'pg_d2', n: 'مختبر سرعة التفاعلات', p: 'atoms', old: 1, at: [78.6, 97.8] },
    dh: { f: 'pg_dh', n: 'ممر المختبرات', p: 'series', old: 1, at: [60.3, 81.6] },
    d3: { f: 'pg_d3', n: 'مختبر الاتزان', p: 'chem', old: 1, at: [43.4, 52.4] },
    d4: { f: 'pg_d4', n: 'مختبر الكيمياء العضوية', p: 'molecule', old: 1, at: [86.6, 52.4] },
    d5: { f: 'pg_d5', n: 'مختبر الخلايا الكهروكيميائية', p: 'symbols', old: 1, at: [15.6, 45.6] },
    d6: { f: 'pg_d6', n: 'المختبر المركزي النهائي', p: 'lamps', old: 1, at: [60.6, 49.2] } };
  var young = function () { return GR.g > 0 && GR.g <= 6; };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var mix = function (a) { var b = a.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } if (b.length > 1 && b.join() === a.join()) b.push(b.shift()); return b; };
  var BTN = 'style="font:800 16px inherit;font-family:inherit;color:inherit;background:rgba(99,102,241,.16);border:1px solid rgba(148,163,184,.45);border-radius:12px;padding:12px 14px;margin:4px;min-width:64px;cursor:pointer"';
  var MSG = '<p class="lbMsg" style="min-height:1.6em;font-weight:800"></p>';

  /* ---------- الألغاز ---------- */
  function memory(el, done, pairs) {
    var P = pairs || (young() ? [['☀️', 'الشمس'], ['🌙', 'القمر'], ['🌱', 'نبات'], ['💧', 'ماء']] : [['H₂O', 'ماء'], ['O₂', 'غاز الأكسجين'], ['CO₂', 'ثاني أكسيد الكربون'], ['NaCl', 'ملح الطعام']]);
    var C = []; P.forEach(function (p, i) { C.push({ t: p[0], k: i }, { t: p[1], k: i }); }); C = mix(C);
    el.innerHTML = '<div class="pz-q">لغز الذاكرة: اقلب بطاقتين متطابقتين حتى تجد كل الأزواج.</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">' + C.map(function (c, i) { return '<button type="button" data-i="' + i + '" ' + BTN.replace('min-width:64px', 'min-width:0;min-height:68px;margin:0') + '>❔</button>'; }).join('') + '</div>' + MSG;
    var up = [], left = P.length, busy = false;
    el.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () {
      var c = C[+b.dataset.i]; if (busy || c.ok || up.indexOf(b) >= 0) return; b.textContent = c.t; up.push(b); if (up.length < 2) return;
      var a = C[+up[0].dataset.i]; if (a.k === c.k) { a.ok = c.ok = 1; up.forEach(function (x) { x.style.background = 'rgba(34,197,94,.35)'; }); up = []; A.play('ok'); if (!--left) done(); }
      else { busy = true; setTimeout(function () { up.forEach(function (x) { x.textContent = '❔'; }); up = []; busy = false; }, 900); }
    }; });
  }
  function order(el, text, items, done) {
    el.innerHTML = '<div class="pz-q">' + text + '</div><div class="lbPool">' + mix(items).map(function (t) { return '<button type="button" ' + BTN + '>' + t + '</button>'; }).join('') + '</div>' + MSG;
    var n = 0, m = el.querySelector('.lbMsg');
    el.querySelectorAll('.lbPool button').forEach(function (b) { b.onclick = function () {
      if (b.disabled) return;
      if (b.textContent === items[n]) { b.disabled = true; b.style.background = 'rgba(34,197,94,.35)'; b.textContent = (n + 1) + '. ' + items[n]; n++; A.play('ok'); m.textContent = ''; if (n === items.length) done(); }
      else { n = 0; A.play('locked'); m.textContent = 'ترتيب غير صحيح، ابدأ من الأول.'; el.querySelectorAll('.lbPool button').forEach(function (x) { x.disabled = false; x.style.background = 'rgba(99,102,241,.16)'; x.textContent = x.textContent.replace(/^\d+\. /, ''); }); }
    }; });
  }
  function stepper(el, text, labels, check, done, draw) {
    var v = labels.map(function () { return 1; });
    el.innerHTML = '<div class="pz-q">' + text + '</div><div class="lbDraw"></div>' + labels.map(function (t, i) { return '<div style="display:flex;align-items:center;justify-content:center;gap:6px"><b style="min-width:110px">' + t + '</b><button type="button" data-d="-1" data-i="' + i + '" ' + BTN + '>−</button><b class="lbV" style="min-width:32px;text-align:center;font-size:22px">1</b><button type="button" data-d="1" data-i="' + i + '" ' + BTN + '>+</button></div>'; }).join('') + MSG + '<button type="button" class="pz-go">تحقّق</button>';
    var redraw = function () { if (draw) el.querySelector('.lbDraw').innerHTML = draw(v); };
    el.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.i; v[i] = Math.max(1, Math.min(9, v[i] + +b.dataset.d)); el.querySelectorAll('.lbV')[i].textContent = v[i]; redraw(); }; });
    el.querySelector('.pz-go').onclick = function () { if (check(v)) done(); else { A.play('locked'); el.querySelector('.lbMsg').textContent = 'لم تتزن بعد، جرّب قيماً أخرى.'; } };
    redraw();
  }
  function lever(el, done) {
    var c = pick(young() ? [[2, 3, 3], [4, 2, 2], [3, 4, 6]] : [[6, 4, 3], [8, 3, 4], [5, 6, 10], [9, 4, 6]]), w1 = c[0], d1 = c[1], w2 = c[2];
    stepper(el, 'لغز الرافعة: على اليسار ثقل <b>' + w1 + ' N</b> على بعد <b>' + d1 + ' m</b>. أين تضع ثقلاً مقداره <b>' + w2 + ' N</b> على اليمين لتتزن؟', ['البعد (m)'],
      function (v) { return w2 * v[0] === w1 * d1; }, done, function (v) {
        var a = Math.max(-14, Math.min(14, (w2 * v[0] - w1 * d1) * 1.4)), X = function (d) { return 160 + d * 15; };
        return '<svg viewBox="0 0 320 110" style="width:100%;max-height:140px;direction:ltr"><path d="M160 62l-16 34h32z" fill="#94a3b8"/><g transform="rotate(' + a + ' 160 60)"><rect x="15" y="57" width="290" height="6" rx="3" fill="#38bdf8"/><rect x="' + (X(-d1) - 13) + '" y="31" width="26" height="26" fill="#f97316"/><text x="' + X(-d1) + '" y="49" text-anchor="middle" font-size="13" fill="#000">' + w1 + '</text><rect x="' + (X(v[0]) - 13) + '" y="31" width="26" height="26" fill="#a855f7"/><text x="' + X(v[0]) + '" y="49" text-anchor="middle" font-size="13" fill="#fff">' + w2 + '</text></g></svg>';
      });
  }
  function chem(el, done) {
    if (young()) return order(el, 'لغز الحالات: رتّب ما يحدث عند تسخين قطعة جليد.', ['🧊 جليد صلب', '💧 ماء سائل', '🌡️ ماء يغلي', '♨️ بخار ماء'], done);
    var e = pick([{ s: ['H₂', 'O₂', 'H₂O'], a: [2, 1, 2], t: 'H₂ + O₂ → H₂O' }, { s: ['N₂', 'H₂', 'NH₃'], a: [1, 3, 2], t: 'N₂ + H₂ → NH₃' }, { s: ['CH₄', 'O₂', 'CO₂', 'H₂O'], a: [1, 2, 1, 2], t: 'CH₄ + O₂ → CO₂ + H₂O' }]);
    stepper(el, 'لغز الموازنة: وازن المعادلة بأبسط معاملات صحيحة<br><b dir="ltr" style="display:inline-block">' + e.t + '</b>', e.s.map(function (x) { return 'معامل ' + x; }), function (v) { return v.join() === e.a.join(); }, done);
  }
  function bio(el, done) { young() ? order(el, 'لغز النمو: رتّب دورة حياة النبات.', ['🌰 بذرة', '🌱 بادرة', '🌿 نبتة', '🌼 زهرة', '🍎 ثمرة'], done) : order(el, 'لغز البناء: رتّب مستويات التنظيم من الأصغر إلى الأكبر.', ['خلية', 'نسيج', 'عضو', 'جهاز', 'كائن حي'], done); }
  function earth(el, done) { young() ? order(el, 'لغز الفضاء: رتّب الكواكب من الأقرب إلى الشمس.', ['عطارد', 'الزهرة', 'الأرض', 'المريخ', 'المشتري'], done) : order(el, 'لغز الأعماق: رتّب طبقات الأرض من السطح إلى المركز.', ['القشرة', 'الستار', 'اللب الخارجي', 'اللب الداخلي'], done); }
  function phOrder(el, done) { order(el, 'لغز الأس الهيدروجيني: رتّب من الأكثر حمضية إلى الأكثر قاعدية.', young() ? ['🍋 عصير الليمون', '💧 الماء النقي', '🧼 ماء وصابون'] : ['🍋 عصير الليمون', '🥛 الحليب', '💧 الماء النقي', '🧼 ماء وصابون', '🧴 مبيّض الملابس'], done); }
  function atoms(el, done) {
    if (young()) { var n = pick([2, 3, 4]), k = pick([2, 2, 1]); return stepper(el, 'قفل العد: عدد الدوارق في الصندوق ' + n + '، وعدد الكرات في كل دورق ' + k + '. كم كرة في الصندوق كله؟', ['عدد الكرات'], function (v) { return v[0] === n * k; }, done); }
    var c = pick([{ f: 'H₂SO₄', e: ['H', 'S', 'O'], a: [2, 1, 4] }, { f: 'Ca(OH)₂', e: ['Ca', 'O', 'H'], a: [1, 2, 2] }, { f: 'C₂H₅OH', e: ['C', 'H', 'O'], a: [2, 6, 1] }, { f: 'Al₂(SO₄)₃', e: ['Al', 'S'], a: [2, 3] }]);
    stepper(el, 'قفل الذرات: كم ذرة من كل عنصر في الصيغة <b dir="ltr" style="display:inline-block">' + c.f + '</b>؟', c.e.map(function (x) { return 'ذرات ' + x; }), function (v) { return v.join() === c.a.join(); }, done);
  }
  function series(el, done) {
    var s = young() ? pick([{ t: '1 ، 3 ، 5 ، ؟ ، ؟', a: [7, 9] }, { t: '2 ، 3 ، 4 ، ؟ ، ؟', a: [5, 6] }, { t: '1 ، 2 ، 3 ، ؟ ، ؟', a: [4, 5] }]) : pick([{ t: '1 ، 1 ، 2 ، 3 ، ؟ ، ؟', a: [5, 8] }, { t: '1 ، 3 ، 2 ، 4 ، 3 ، ؟ ، ؟', a: [5, 4] }, { t: '2 ، 4 ، 3 ، 6 ، 4 ، ؟ ، ؟', a: [8, 5] }]);
    stepper(el, 'قفل النمط: أكمل المتتالية<br><b style="display:inline-block">' + s.t + '</b>', ['العدد الأول', 'العدد الثاني'], function (v) { return v.join() === s.a.join(); }, done);
  }
  function molecule(el, done) {
    if (young()) return memory(el, done, [['🐟', 'يعيش في الماء'], ['🐦', 'له ريش'], ['🐝', 'تصنع العسل'], ['🐪', 'يعيش في الصحراء']]);
    var c = pick([{ n: 'الميثان', e: ['C', 'H'], a: [1, 4] }, { n: 'الإيثان', e: ['C', 'H'], a: [2, 6] }, { n: 'الإيثانول', e: ['C', 'H', 'O'], a: [2, 6, 1] }, { n: 'البروبان', e: ['C', 'H'], a: [3, 8] }]);
    stepper(el, 'ركّب جزيء <b>' + c.n + '</b>: حدّد عدد ذرات كل عنصر.', c.e.map(function (x) { return 'ذرات ' + x; }), function (v) { return v.join() === c.a.join(); }, done);
  }
  function symbols(el, done) { memory(el, done, young() ? [['🧲', 'مغناطيس'], ['🔋', 'بطارية'], ['💡', 'مصباح'], ['🔌', 'قابس']] : [['Zn', 'خارصين'], ['Cu', 'نحاس'], ['Fe', 'حديد'], ['Ag', 'فضة']]); }
  function lamps(el, done) {
    var n = young() ? 3 : 4, on = [], i; for (i = 0; i < n; i++) on.push(0);
    el.innerHTML = '<div class="pz-q">لغز المصابيح: أضئ كل المصابيح. كل ضغطة تغيّر المصباح والمصباحين المجاورين له.</div><div style="display:flex;justify-content:center;flex-wrap:wrap">' + on.map(function (_, i) { return '<button type="button" data-l="' + i + '" ' + BTN + '>⚫</button>'; }).join('') + '</div>' + MSG + '<button type="button" ' + BTN + ' id="lbReset">↺ من جديد</button>';
    var all = false, bs = el.querySelectorAll('[data-l]'), paint = function () { bs.forEach(function (b, i) { b.textContent = on[i] ? '💡' : '⚫'; }); };
    bs.forEach(function (b) { b.onclick = function () { if (all) return; var k = +b.dataset.l; [k - 1, k, k + 1].forEach(function (j) { if (j >= 0 && j < n) on[j] ^= 1; }); A.play('ui'); paint(); if (on.every(Boolean)) { all = true; el.querySelector('#lbReset').remove(); done(); } }; });
    el.querySelector('#lbReset').onclick = function () { on = on.map(function () { return 0; }); paint(); };
  }
  var PZ = { ph: phOrder, atoms: atoms, series: series, molecule: molecule, symbols: symbols, lamps: lamps, memory: memory, lever: lever, chem: chem, bio: bio, earth: earth };

  var solved = {};
  function question(cb) {
    var pool = DB.items.filter(function (q) { return G.session.asked.indexOf(q.id) < 0; }); if (!pool.length) pool = DB.items;
    var q = pick(pool); if (!q) return cb(true);
    Z.mcq(G, { q: q, retry: false, title: 'سؤال البوابة', icon: '🔐', okText: 'متابعة ←' }, cb);
  }
  function unlock(id) {
    var g = GATES[id]; if (G.save.flags[g.f]) return;
    G.save.flags[g.f] = 1; G.addScore(150, 30); A.play('level');
    var d = W.doors.find(function (x) { return x.id === id; });
    if (id === 'd1') { U.toast('🧩 حُلّ اللغز! والآن افتح باب الدليل نفسه.', 4500); G.updObjective(); }
    else { G.refreshDoors(true); if (d) G.openDoor(d, true); G.updObjective(); }
    G.persist();
  }
  function gate(id) {
    var g = GATES[id];
    document.querySelectorAll('.jgMeet button').forEach(function (b) { b.click(); });
    if (g.old && id !== 'd1') { var d = W.doors.find(function (x) { return x.id === id; }), r = origReq.call(G, d); if (!r.ok) return U.toast('🔒 أولاً: ' + r.msg, 3500); }
    var ask = function () {
      if (id === 'd1') return unlock(id); question(function (ok) { if (ok) unlock(id); else U.toast('لم تُفتح البوابة. ارجع إلى جهاز الألغاز لسؤال جديد.', 3500); }); };
    if (solved[id]) return ask();
    U.modal({ title: 'جهاز ألغاز: ' + g.n, icon: '🧩', render: function (el, close) {
      PZ[g.p](el, function () { solved[id] = 1; var b = document.createElement('button'); b.type = 'button'; b.className = 'pz-go'; b.textContent = id === 'd1' ? 'حُلّ اللغز! متابعة ←' : 'حُلّ اللغز! إلى سؤال البوابة ←'; b.onclick = function () { close(); ask(); }; el.appendChild(b); var c = el.querySelector('.pz-go'); if (c !== b) c.remove(); b.scrollIntoView({ block: 'nearest' }); });
    } });
  }
  var origReq = G.doorReq;
  G.doorReq = function (d) {
    var g = GATES[d.id]; if (!g || d.id === 'd1') return origReq.apply(G, arguments);
    if (g.old) { var r = origReq.apply(G, arguments); if (!r.ok) return r; }
    return { ok: !!(G.save && G.save.flags[g.f]), msg: 'حُلّ اللغز على الجهاز المجاور' };
  };
  /* من تجاوز البوابة في حفظ سابق لا تُغلق عليه من جديد */
  function migrate() {
    var S = G.save; if (!S) return;
    W.CORR.forEach(function (c) { var g = GATES[c.id]; if (!g || !g.old || S.flags[g.f]) return; if ((S.seen && S.seen[c.to]) || (c.id === 'd1' && S.flags.d1)) S.flags[g.f] = 1; });
    if (S.flags.secret) S.flags.pg_ds = 1;
  }
  /* البوابة التي تنتظر لغزها في الطريق إلى المهمة الحالية */
  var PATH = [['d1'], ['d1'], ['d1'], ['d1'], ['d2'], ['d2'], ['d2'], ['dh', 'd3'], ['dh', 'd3'], ['dh', 'd3'], ['dh', 'd4'], ['dh', 'd4'], ['dh', 'd4'], ['dh', 'd3', 'd5'], ['dh', 'd3', 'd5'], ['dh', 'd3', 'd5'], ['dh', 'd6'], ['dh', 'd6']];
  L.pending = function () {
    if (!G.save || !G.missionList || (G.boss && G.boss.alive)) return null;
    var i = G.missionList().findIndex(function (m) { return m.cur; }), chain = PATH[i] || [];
    for (var k = 0; k < chain.length; k++) { var id = chain[k], g = GATES[id]; if (G.save.flags[g.f]) continue; var d = W.doors.find(function (x) { return x.id === id; }); if (id !== 'd1' && !origReq.call(G, d).ok) return null; return { id: id, n: g.n, at: g.at }; }
    return null;
  };
  var origObj = G.updObjective;
  G.updObjective = function () { var r = origObj.apply(this, arguments); var p = L.pending(); if (p) { U.objective('حلّ لغز بوابة ' + p.n); G.target = p.at.slice(); } return r; };
  var origCrystal = G.takeCrystal;
  G.takeCrystal = function (z) { var r = origCrystal.apply(this, arguments); if (z < 6) setTimeout(function () { var p = L.pending(); if (p) U.toast('🧩 اتبع السهم إلى جهاز لغز بوابة ' + p.n, 4500); }, 3000); return r; };

  /* ---------- الأجهزة اللوحية والتجارب ---------- */
  var SUB = { phys: 'الفيزياء', chem: 'الكيمياء', bio: 'الأحياء', earth: 'علوم الأرض' };
  var gname = function (n) { return n === 910 ? 'التاسع والعاشر' : 'الصف ' + n; };
  function list(sub, band) {
    var all = (window.JG_EXPS || []).filter(function (e) { return e[1] === sub; });
    var grades = []; all.forEach(function (e) { if (grades.indexOf(e[0]) < 0) grades.push(e[0]); });
    var val = function (n) { return n === 910 ? 9.5 : n; }; grades.sort(function (a, b) { return val(a) - val(b); });
    if (band === 'low') grades = grades.filter(function (n) { return val(n) <= 6; }); else if (band === 'high') grades = grades.filter(function (n) { return val(n) >= 7; });
    var mine = GR.g || 12, cur = grades.slice().sort(function (a, b) { return Math.abs(val(a) - mine) - Math.abs(val(b) - mine); })[0];
    U.modal({ title: 'جهاز لوحي: تجارب ' + SUB[sub], icon: '📱', render: function (el, close) {
      var paint = function () {
        var items = all.filter(function (e) { return e[0] === cur; });
        el.innerHTML = grades.length ? '<div style="display:flex;flex-wrap:wrap">' + grades.map(function (n) { return '<button type="button" data-g="' + n + '" ' + BTN.replace('padding:12px 14px', 'padding:7px 10px') + '>' + gname(n) + '</button>'; }).join('') + '</div><div>' + items.map(function (e, i) { return '<button type="button" data-e="' + i + '" ' + BTN + '>🧪 ' + e[2].split('|')[1].replace(/</g, '&lt;') + '</button>'; }).join('') + '</div>' : '<p>لا توجد تجارب لهذا القسم.</p>';
        el.querySelectorAll('[data-g]').forEach(function (b) { if (+b.dataset.g === cur) b.style.background = 'rgba(34,197,94,.4)'; b.onclick = function () { cur = +b.dataset.g; paint(); }; });
        el.querySelectorAll('[data-e]').forEach(function (b) { b.style.display = 'block'; b.style.width = '100%'; b.style.margin = '5px 0'; b.style.textAlign = 'right'; b.onclick = function () { close(); run(items[+b.dataset.e][2]); }; });
      };
      paint();
    } });
  }
  function run(sig) {
    if (L.open) return; L.open = true; G.paused = true; var t0 = Date.now();
    var base = location.protocol === 'file:' ? 'https://www.vlabjo.com/' : '/';
    var box = document.createElement('div'); box.id = 'jgTablet'; box.setAttribute('dir', 'rtl');
    box.style.cssText = 'position:fixed;inset:0;z-index:9000;background:#05070f;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
    box.innerHTML = '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:6px 10px;color:#fff;font-weight:800"><span style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis"></span><button type="button" style="font:900 15px inherit;font-family:inherit;border:0;border-radius:10px;padding:9px 14px;background:#22c55e;color:#04210f;flex:none">✕ العودة إلى اللعبة</button></div><iframe title="التجربة" sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-downloads" allow="fullscreen" style="flex:1;border:0;width:100%;background:#fff"></iframe>';
    box.querySelector('span').textContent = '📱 ' + sig.split('|')[1];
    var fr = box.querySelector('iframe'); fr.src = base + '?exp=' + encodeURIComponent(sig) + '&embed=1';
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'wheel', 'keydown', 'keyup'].forEach(function (n) { box.addEventListener(n, function (e) { e.stopPropagation(); }); });
    box.querySelector('button').onclick = function () {
      box.remove(); L.open = false; G.paused = false; G.input.reset();
      var S = G.save, seen = S.labsDone || (S.labsDone = {});
      if (Date.now() - t0 >= 45000 && !seen[sig]) { seen[sig] = 1; question(function (ok) { if (ok) { G.addScore(80, 15); U.toast('📱 أحسنت التجربة (+80)'); } G.persist(); }); }
    };
    document.body.appendChild(box);
  }
  L.run = run; L.list = list; L.gate = gate;
  var origRender = G.render;
  G.render = function () { if (L.open) return; return origRender.apply(G, arguments); };

  function station(id, p, col, title, name, act, can) {
    G.cols.push({ x0: p[0] - .65, z0: p[1] - .65, x1: p[0] + .65, z1: p[1] + .65, h: 1.2, top: true });
    G.inter.push({ id: id, kind: 'station', x: p[0], z: p[1], r: 1.9, rot: 0, col: col, title: title, name: name, can: can || function () { return true; }, act: act });
  }
  var origSetup = G.setup;
  G.setup = function () {
    origSetup.apply(G, arguments); solved = {};
    migrate(); G.refreshDoors(true);
    var d1i = G.inter.find(function (i) { return i.id === 'door1'; });
    if (d1i) { var d1Act = d1i.act; d1i.act = function () { if (G.save.flags.pg_d1) return d1Act.apply(d1i, arguments); gate('d1'); }; }
    var sw = G.inter.find(function (i) { return i.id === 'secret'; });
    if (sw) { var swAct = sw.act; sw.act = function () {
      if (G.save.flags.pg_ds) return swAct.apply(sw, arguments);
      U.modal({ title: 'لغز اللوحة الغامضة', icon: '🧩', render: function (el, close) { earth(el, function () { G.save.flags.pg_ds = 1; G.persist(); var b = document.createElement('button'); b.type = 'button'; b.className = 'pz-go'; b.textContent = 'حُلّ اللغز! إلى قفل المختبر ←'; b.onclick = function () { close(); swAct.apply(sw, []); }; el.appendChild(b); }); } });
    }; }
    var pos = { dl: W.at('hub', .59, .93), dp: [55.4, 122.4], dc: [55.4, 129.6], db: [72.6, 122.4], de: [72.6, 129.6] };
    Object.keys(GATES).forEach(function (id) { if (GATES[id].at) pos[id] = GATES[id].at; });
    Object.keys(GATES).forEach(function (id) { var g = GATES[id]; station('lg_' + id, pos[id], '#facc15', 'لغز ' + g.n, function () { return '🧩 حلّ اللغز لفتح ' + g.n; }, function () { gate(id); }, function () { return !G.save.flags[g.f]; }); });
    [['lphys', 'phys', '#3b82f6'], ['lchem', 'chem', '#a855f7'], ['lbio', 'bio', '#22c55e'], ['learth', 'earth', '#f59e0b']].forEach(function (r) {
      [['mine', 'تجارب صفّي', .25], ['low', 'الصفوف 1–6', .5], ['high', 'الصفوف 7–12', .75]].forEach(function (t) {
        station('tab_' + r[0] + t[0], W.at(r[0], t[2], .35), r[2], '📱 ' + t[1], function () { return 'افتح الجهاز اللوحي: ' + t[1]; }, function () { list(r[1], t[0]); });
      });
    });
  };
})();
