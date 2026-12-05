/* ============================================================
   JG Sync — عالم مشترك موثوق لغرفة اللعب الجماعي
   - كل الغرفة تلعب «المهمة نفسها»: الصف نفسه، والأبواب والمحطات والزعماء والبلورات نفسها
   - المضيف يملك النسخة المرجعية (st) برقم تسلسلي seq وحقبة ep (لكل تحدٍّ جديد)
   - اللاعب يرسل «نيّة» تغيير (sx) والمضيف يدمجها ويبثّ لقطة (snap) للجميع
   - الدمج أحادي الاتجاه (التقدم لا يتراجع أبداً) فلا تتعارض النسخ ولا تختلف المهمات
   - لقطة دورية كل 4 ثوانٍ + عند الدخول المتأخر/إعادة الاتصال، وأي لاعب يحمل اللقطة يسلّمها لمضيف جديد
   - تقدّم اللاعب الفردي (الخبرة والمستوى والإنجازات) يُحفظ دائماً، وعالمه الفردي يُستعاد عند مغادرة الغرفة
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG, G = JG.G, U = JG.UI, W = JG.World, E = JG.Ent, A = JG.Audio, NET = JG.NET, GR = JG.GRADE;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ZN = new Proxy({}, { get: function (o, z) { var r = W.rooms && W.rooms['z' + z]; return r && r.name ? r.name : 'المختبر ' + z; } });
  var SY = JG.SYNC = { st: null, applying: false, entered: false, waitT: 0 };
  var PERSONAL = ['xp', 'level', 'score', 'ach', 'coins', 'cards', 'kills', 'deaths', 'time', 'log', 'name', 'vis', 'subj', 'gear', 'daily', 'exdone', 'labsDone'];

  function blank(ep) { return { ep: ep, seq: 0, g: GR.g, s: GR.s, flags: {}, cr: {}, sec: 0, who: {} }; }
  /* دمج أحادي: الأعداد تأخذ الأكبر، والقيم المنطقية تبقى صحيحة متى صارت صحيحة */
  function merge(a, b) {
    var ch = false;
    Object.keys(b.flags || {}).forEach(function (k) { var v = b.flags[k], o = a.flags[k], nv;
      if (typeof v === 'number' && typeof o === 'number') nv = Math.max(v, o); else nv = o ? o : v;
      if (nv && nv !== o) { a.flags[k] = nv; ch = true; } });
    Object.keys(b.cr || {}).forEach(function (z) { if (b.cr[z] && !a.cr[z]) { a.cr[z] = 1; ch = true; } });
    if (b.sec && !a.sec) { a.sec = 1; ch = true; }
    Object.keys(b.who || {}).forEach(function (k) { if (!a.who[k]) a.who[k] = b.who[k]; });
    return ch;
  }
  function inPlay() { return !!NET.room && NET.phase === 'play'; }
  function broadcast() { if (!SY.st) return; if (!SY.st.ep) { if (!NET.host) return; SY.st.ep = Date.now(); } NET.send('snap', { st: SY.st }); }
  SY.newEpoch = function () { SY.st = blank(Date.now()); SY.entered = false; saveTeam(); };

  /* ---------- رسائل الغرفة ---------- */
  SY.onMsg = function (m, p) {
    switch (m.t) {
      case 'snap': {
        var s = m.st; if (!s || !s.ep) return;
        if (!SY.st || s.ep > SY.st.ep) { SY.st = JSON.parse(JSON.stringify(s)); if (SY.entered) { SY.entered = false; if (G.mode === 'play' && inPlay()) SY.enter(); } else apply(); saveTeam(); return; }
        if (s.ep < SY.st.ep) { if (NET.host) broadcast(); return; }   // لقطة قديمة: صحّح المرسل
        var ch = merge(SY.st, s); SY.st.seq = Math.max(SY.st.seq, s.seq || 0) + (ch && NET.host ? 1 : 0);
        if (ch) { apply(); saveTeam(); if (NET.host) broadcast(); }
        break; }
      case 'sx': {                                  // نيّة تغيير من لاعب
        if (!SY.st || !m.d || m.ep !== SY.st.ep) { if (NET.host && SY.st) broadcast(); return; }
        if (NET.host) { if (merge(SY.st, m.d)) { SY.st.seq++; apply(); saveTeam(); } broadcast(); }
        break; }
      case 'need': if (SY.st && (NET.host || !NET.peers[NET.hostId])) broadcast(); break;
      case 'ev': if (inPlay() && m.m && G.mode === 'play') U.toast(esc(m.m), 3200); break;
    }
  };
  function ev(txt) { NET.send('ev', { m: txt }); }

  /* ---------- التقاط التغييرات المحلية عند كل حفظ ---------- */
  var origPersist = G.persist;
  G.persist = function () {
    origPersist.apply(G, arguments);
    if (SY.applying || !inPlay() || !SY.st || !SY.entered || !G.save) return;
    var S = G.save, d = { flags: {}, cr: {}, sec: 0, who: {} }, any = false, me = NET.me.name || 'زميلك';
    Object.keys(S.flags || {}).forEach(function (k) { var v = S.flags[k], o = SY.st.flags[k]; if (v && (o === undefined || (typeof v === 'number' && typeof o === 'number' && v > o) || (!o))) { d.flags[k] = v; any = true; } });
    Object.keys(S.crystals || {}).forEach(function (z) { if (S.crystals[z] && !SY.st.cr[z]) { d.cr[z] = 1; d.who['c' + z] = me; any = true; ev('💎 ' + me + ' التقط بلورة ' + (ZN[z] || ('المختبر ' + z)) + ' — المكافأة للفريق كله!'); } });
    Object.keys(d.flags).forEach(function (k) { if (/^bd\d$/.test(k)) { d.who[k] = me; ev('⚔️ ' + me + ' هزم زعيم ' + (ZN[k.slice(2)] || '') + '!'); } if (k === 'd1') ev('🔓 ' + me + ' فتح بوابة الدليل للفريق'); });
    if (W.secretOpen && !SY.st.sec) { d.sec = 1; any = true; ev('🗝️ ' + me + ' اكتشف الممر السري!'); }
    if (!any) return;
    if (NET.host) { merge(SY.st, d); SY.st.seq++; broadcast(); saveTeam(); }
    else { merge(SY.st, d); NET.send('sx', { ep: SY.st.ep, d: d }); }
  };

  /* ---------- تطبيق الحالة المشتركة على عالم هذا اللاعب ---------- */
  function apply() {
    if (!SY.st || !SY.entered || !G.save || G.mode === 'title' || G.mode === 'boot') return;
    var S = G.save, st = SY.st; SY.applying = true;
    try {
      var doorsBefore = W.doors.map(function (d) { return d.locked; });
      Object.keys(st.flags).forEach(function (k) { var v = st.flags[k], o = S.flags[k]; if (typeof v === 'number' && typeof o === 'number') S.flags[k] = Math.max(v, o); else if (!o) S.flags[k] = v; });
      if (st.sec && !W.secretOpen) { W.secretOpen = true; S.flags.secret = 1; }
      /* زعيم هزمه زميل: يختفي هنا أيضاً وتظهر بلورته */
      for (var z = 1; z <= 6; z++) {
        if (S.flags['bd' + z] && G.boss && G.boss.alive && G.boss.z === z) { try { G.bossDie(G.boss); } catch (e) { G.boss = null; G.lockZoneDoors(false); } }
        if (st.cr[z] && !S.crystals[z]) {
          E.picks.forEach(function (p) { if (p.kind === 'crystal' && p.z0 === z) p.taken = true; });
          try { G.takeCrystal(z); } catch (e) { S.crystals[z] = 1; }
          G.addScore && G.addScore(200, 80); U.toast('🎁 مكافأة الفريق: +80 خبرة', 2200);
        } else if (S.flags['bd' + z] && !S.crystals[z] && !st.cr[z] && !(G.boss && G.boss.alive && G.boss.z === z) && !E.picks.some(function (p) { return p.kind === 'crystal' && p.z0 === z && !p.taken; })) {
          var c = W.at('z' + z, .5, .5); E.pick({ id: 'crystal' + z, kind: 'crystal', z0: z, x: c[0], z: c[1], mesh: 'crystal', col: G.ZC[z], s: 1.2, y: 1.3, em: .6 });
        }
      }
      G.refreshDoors(true);
      W.doors.forEach(function (d, i) { if (doorsBefore[i] && !d.locked && !d.secret) { d.target = 1; A.play('door'); } });
      if (G.mode === 'play') { var zn = G.zoneNow(); if (zn >= 1 && zn <= 6 && G.checkBoss) G.checkBoss(zn); }
      origPersist.call(G);
    } finally { SY.applying = false; }
    hudTeam();
  }

  /* ---------- الدخول إلى عالم الغرفة ---------- */
  function backupSolo() { if (ls('jg_save_solo_v1') == null) { var cur = ls('jg_save_v1'); ls('jg_save_solo_v1', cur || '__none__'); } }
  SY.enter = function (cb) {
    if (!SY.st) { NET.send('need', {}); clearTimeout(SY.waitT); var tries = (SY._tries = (SY._tries || 0) + 1);
      if (tries < 12) { SY.waitT = setTimeout(function () { SY.enter(cb); }, 500); return; }
      SY.st = blank(NET.host ? Date.now() : 0); }   // لم تصل لقطة (اتصال ضعيف): عالم مؤقت (حقبة 0) تحلّ محلّه أول لقطة حقيقية
    SY._tries = 0;
    var st = SY.st, go = function () {
      backupSolo();
      var S = G.save; S.flags = {}; S.crystals = {}; S.tools = {}; S.check = null; S.pos = null; S.maxE = 100; S.energy = 100; W.secretOpen = false; S.grade = GR.g; S.subj = GR.s;
      SY.entered = true; G.save.name = G.save.name || NET.me.name;
      G.start(true); U.screen(null); G.paused = false;
      apply();
      U.banner('غرفة ' + NET.room + ' — مهمة الفريق', (GR.label() || '') + ' · افتحوا البوابات وأنجزوا المهام معاً', '#a855f7');
      if (cb) cb();
    };
    if (st.g && (st.g !== GR.g || st.s !== GR.s)) { GR.g = st.g; GR.s = st.s || 'all'; ls('jg_grade', GR.g); ls('jg_subj', GR.s); U.toast('صف الغرفة: ' + GR.label()); }
    if (GR.g) GR.ensure(go); else go();
  };
  /* مغادرة الغرفة: يبقى ما كسبه اللاعب (الخبرة والإنجازات) ويُستعاد عالمه الفردي */
  SY.leave = function () {
    var bak = ls('jg_save_solo_v1'); SY.entered = false; SY.st = null;
    if (bak == null) return;
    var keep = {}; if (G.save) PERSONAL.forEach(function (k) { if (G.save[k] !== undefined) keep[k] = G.save[k]; });
    if (bak === '__none__') ls('jg_save_v1', null); else ls('jg_save_v1', bak);
    ls('jg_save_solo_v1', null);
    if (G.loadSave && G.loadSave()) Object.assign(G.save, keep); else { if (G.save) { G.save.flags = {}; G.save.crystals = {}; G.save.tools = {}; G.save.pos = null; } }
    try { localStorage.setItem('jg_save_v1', JSON.stringify({ save: G.save, atom: JG.Atom.save(), secret: W.secretOpen })); } catch (e) {}
    if (G.mode === 'play' || G.mode === 'dead' || G.mode === 'win') { G.start(false); U.toast('عدت إلى عالمك الفردي — نقاط خبرتك من الغرفة محفوظة'); }
  };

  /* ---------- تقدّم الفريق المحفوظ ---------- */
  function teamN() { return SY.st ? Object.keys(SY.st.cr).length : 0; }
  function saveTeam() { if (!NET.room || !SY.st) return; try { var all = JSON.parse(ls('jg_teams') || '{}'); all[NET.room] = { ep: SY.st.ep, n: teamN(), g: SY.st.g, t: Date.now() }; var ks = Object.keys(all).sort(function (a, b) { return all[b].t - all[a].t; }).slice(0, 10), o = {}; ks.forEach(function (k) { o[k] = all[k]; }); ls('jg_teams', JSON.stringify(o)); } catch (e) {} }
  SY.goal = function () { if (!SY.st) return ''; for (var z = 1; z <= 6; z++) if (!SY.st.cr[z]) return (SY.st.flags['bd' + z] ? 'التقطوا بلورة ' : 'أنجزوا مهام ') + (ZN[z] || ('المختبر ' + z)); return 'أنجزتم كل المختبرات! 🏆'; };
  function hudTeam() { var b = document.getElementById('mpBar'); if (!b || b.hidden || !SY.st) return; var t = b.querySelector('.tm'); if (!t) { t = document.createElement('span'); t.className = 'tm'; b.appendChild(t); } t.innerHTML = ' · 💎 بلورات الفريق <b>' + teamN() + '</b>/6 · 🎯 ' + esc(SY.goal()); }
  setInterval(hudTeam, 1000);

  /* لقطة دورية من المضيف (تصحّح أي رسالة ضائعة وتخدم الداخلين المتأخرين) */
  setInterval(function () { if (NET.host && inPlay() && SY.st) broadcast(); }, 4000);
  /* إن لم تصل لقطة منذ مدة: اطلبها */
  setInterval(function () { if (inPlay() && !NET.host && (!SY.st || !SY.entered)) NET.send('need', {}); }, 6000);

  /* ---------- إعادة الاتصال بعد تحديث الصفحة أو انقطاع الشبكة ---------- */
  SY.remember = function () { try { if (NET.room) sessionStorage.setItem('jg_room', JSON.stringify({ c: NET.room, t: Date.now(), h: NET.host })); else sessionStorage.removeItem('jg_room'); } catch (e) {} };
  setInterval(SY.remember, 3000);
  addEventListener('online', function () { if (NET.room && NET.status !== 'online') U.toast('عاد الاتصال — جارٍ مزامنة الفريق…'); if (inPlay()) NET.send('need', {}); });
  (function autoRejoin() {
    var r = null; try { r = JSON.parse(sessionStorage.getItem('jg_room') || 'null'); } catch (e) {}
    if (!r || !r.c || Date.now() - r.t > 2 * 3600e3 || /[?&]room=/.test(location.search)) return;
    var w = setInterval(function () { if (G.mode === 'title' && document.getElementById('screen') && !document.getElementById('screen').hidden) { clearInterval(w); NET.me.name = ls('jg_mpname') || NET.me.name || ''; if (!NET.me.name) return; if (NET.join(r.c)) { U.screen('multi', G); U.toast('أُعيد اتصالك بالغرفة ' + r.c); } } }, 500);
  })();
})();
