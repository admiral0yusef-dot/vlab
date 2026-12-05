/* ============================================================
   JG Quests — غرف مهام المباحث في الردهة + تحديات يومية
   - منصات في الردهة: لكل مبحث متاح لصفك مهمة من 3 أسئلة (من بنك الصف)
   - 3 تحديات تتجدد كل يوم. زر 📅 أو N
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.GRADE || !JG.Puz) return;
  var G = JG.G, U = JG.UI, W = JG.World, Z = JG.Puz, GR = JG.GRADE, DB = JG.DB, A = JG.Audio;
  var COL = ['#22c55e', '#f97316', '#a855f7', '#eab308'];
  function subjects() { var o = []; DB.items.forEach(function (q) { var s = q.subject || 'الكيمياء'; if (o.indexOf(s) < 0) o.push(s); }); return o.slice(0, 4); }
  function questions(sub, n) {
    var pool = DB.items.filter(function (q) { return (q.subject || 'الكيمياء') === sub; }), fresh = pool.filter(function (q) { return G.session.asked.indexOf(q.id) < 0; });
    if (fresh.length < n) fresh = pool.slice(); var out = [];
    while (out.length < n && fresh.length) out.push(fresh.splice(Math.floor(Math.random() * fresh.length), 1)[0]);
    return out;
  }
  var cool = {};
  function mission(sub) {
    var qs = questions(sub, 3), i = 0, good = 0;
    (function next() {
      if (i >= qs.length) { cool[sub] = G.t + 45; var bonus = good * 60; if (bonus) G.addScore(bonus, good * 10); A.play(good ? 'level' : 'ui'); U.banner('انتهت مهمة ' + sub, good + ' من ' + qs.length + ' صحيحة · مكافأة ' + bonus + ' نقطة', '#22c55e'); G.persist(); return; }
      var q = qs[i++];
      Z.mcq(G, { q: q, retry: false, title: 'مهمة ' + sub + ' (' + i + '/' + qs.length + ')', icon: '🚀', okText: i < qs.length ? 'السؤال التالي ←' : 'استلم المكافأة ←' }, function (ok) { if (ok) good++; next(); });
    })();
  }
  var origSetup = G.setup;
  G.setup = function () {
    origSetup.apply(G, arguments);
    var spots = [[.2, .66], [.8, .66], [.2, .86], [.8, .86]];
    subjects().forEach(function (sub, i) {
      var p = W.at('hub', spots[i][0], spots[i][1]), o = { id: 'quest' + i, kind: 'station', x: p[0], z: p[1], r: 1.9, rot: 0, col: COL[i], title: 'مهمة ' + sub,
        name: function () { return 'ابدأ مهمة ' + sub + ' (3 أسئلة)'; }, can: function () { return !(cool[sub] > G.t); }, act: function () { mission(sub); } };
      G.cols.push({ x0: p[0] - .65, z0: p[1] - .65, x1: p[0] + .65, z1: p[1] + .65, h: 1.2, top: true }); G.inter.push(o);
    });
  };

  /* ---------- التحديات اليومية ---------- */
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var KINDS = { ok: { n: 'أجب إجابات صحيحة', goals: [5, 8, 10], pts: 400 }, kills: { n: 'عادِل أو اهزم أعداء', goals: [5, 10, 15], pts: 300 }, coins: { n: 'اجمع ذرات ذهبية', goals: [10, 15, 20], pts: 250 } };
  function day() {
    var S = G.save, d = S.daily;
    if (!d || d.date !== today()) { var seed = new Date().getDate(); d = S.daily = { date: today(), have: { ok: 0, kills: 0, coins: 0 }, goal: {}, done: {}, last: { kills: S.kills || 0, coins: S.coins || 0 } }; Object.keys(KINDS).forEach(function (k, i) { d.goal[k] = KINDS[k].goals[(seed + i) % 3]; }); }
    return d;
  }
  function check() {
    if (!G.save || G.mode !== 'play') return; var d = day(), S = G.save;
    ['kills', 'coins'].forEach(function (k) { var v = S[k] || 0; if (v > d.last[k]) d.have[k] += v - d.last[k]; d.last[k] = v; });
    Object.keys(KINDS).forEach(function (k) { if (!d.done[k] && d.have[k] >= d.goal[k]) { d.done[k] = 1; G.addScore(KINDS[k].pts, 40); A.play('level'); U.toast('📅 أنجزت تحدياً يومياً: ' + KINDS[k].n + ' (+' + KINDS[k].pts + ')', 3500); G.persist(); } });
  }
  var origLog = G.log;
  G.log = function (r) { if (r && r.ok && G.save) day().have.ok++; return origLog.apply(G, arguments); };
  setInterval(check, 1000);
  function open() {
    check();
    U.modal({ title: 'تحديات اليوم', icon: '📅', render: function (el, close) {
      var d = day();
      el.innerHTML = Object.keys(KINDS).map(function (k) { var h = Math.min(d.have[k], d.goal[k]); return '<div style="margin:9px 0;padding:10px;border-radius:12px;border:1px solid rgba(148,163,184,.35)"><b>' + (d.done[k] ? '✅ ' : '🎯 ') + KINDS[k].n + '</b> — ' + h + '/' + d.goal[k] + ' <span style="opacity:.8">· المكافأة ' + KINDS[k].pts + '</span><div style="height:8px;background:#334155;border-radius:9px;margin-top:6px"><div style="height:8px;border-radius:9px;background:#22c55e;width:' + (h / d.goal[k] * 100) + '%"></div></div></div>'; }).join('') +
        '<p style="opacity:.8;font-size:13px">تتجدد التحديات كل يوم. وفي الردهة منصات «مهمة» لكل مبحث متاح لصفك.</p><button type="button" class="pz-go" id="dqOk">هيا نلعب</button>';
      el.querySelector('#dqOk').onclick = close;
    } });
  }
  JG.QUESTS = { open: open, day: day, mission: mission, subjects: subjects };
  JG.addTool && JG.addTool('jgDayBtn', '📅', 'تحديات اليوم (N)', open);
  addEventListener('keydown', function (e) { if (G.mode !== 'play' || U.open || /INPUT|TEXTAREA/.test((e.target || {}).tagName)) return; if (e.code === 'KeyN') { open(); e.preventDefault(); } });
})();
