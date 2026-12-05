/* ============================================================
   JG Team — شاشة الفريق الموحّدة + حقيبة الأدوات (ديسمبر 2026)
   1) أي تحدٍّ يفتحه لاعب في الغرفة يظهر للفريق كله بنفس السؤال والخيارات،
      ويقترح الزملاء إجابة (تظهر للاعب الذي يحل)، ثم يرى الجميع النتيجة والإجابة الصحيحة.
   2) «شاهد شاشة زميل»: الكاميرا تتبع أي لاعب في الفريق، فيرى الجميع الشاشة نفسها.
   3) حقيبة 🎒: ارمِ ما تحمله على الأرض (يراه الفريق ويلتقطه أي لاعب) أو أعطه لزميل:
      القارورة/البرميل المحمول، ذرات C/H/O، والطاقة. (الأسلحة تُضاف لاحقاً بنفس الطريقة: JG.TEAM.giveKinds)
   الأستاذ يوسف القاق · VLab
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.NET || !JG.Cam) return;
  var G = JG.G, U = JG.UI, NET = JG.NET, E = JG.Ent, Z = JG.Puz;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var inRoom = function () { return !!(NET.room && NET.link); };
  var nameOf = function (id) { var p = NET.peers[id]; return (p && p.name) || 'زميلك'; };
  var ext = NET.ext = NET.ext || {};
  var TEAM = JG.TEAM = { follow: null, giveKinds: {} };

  /* ---------- 1) التحدي المشترك ---------- */
  var cur = null; /* التحدي الذي أحله أنا الآن: {k, votes:{i:n}} */
  if (Z && Z.mcq && !Z.__team) {
    Z.__team = 1; var baseMcq = Z.mcq;
    Z.mcq = function (Gm, o, cb) {
      o = o || {};
      if (inRoom() && !o.q && JG.DB && JG.DB.pick) { try { o = Object.assign({}, o, { q: JG.DB.pick({ lessons: o.lessons, diff: JG.Atom.diffFor(o.lessons), avoid: Gm.session.asked }) }); } catch (e) {} }
      var q = o.q;
      if (inRoom() && q) {
        var k = 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
        cur = { k: k, votes: {} };
        var send = function () { /* نفس ترتيب الخيارات الظاهر عند من يحل */
          var ord = [].map.call(document.querySelectorAll('#modal .pz-op'), function (b) { return +b.dataset.i; }); if (ord.length !== (q.options || []).length) ord = (q.options || []).map(function (_, i) { return i; });
          NET.send('tq', { k: k, title: o.title || 'محطة المعرفة', icon: o.icon || '🧪', lesson: q.lesson || '', question: String(q.question || '').slice(0, 600), ord: ord, options: ord.map(function (i) { return String(q.options[i]).slice(0, 200); }) }); };
        setTimeout(send, 60);
        var cb0 = cb; cb = function (ok, info) { try { NET.send('tr', { k: k, ok: !!ok, ans: q.answer }); } catch (e) {} cur = null; if (cb0) cb0(ok, info); };
        setTimeout(function watch() { if (!cur || cur.k !== k) return; if (!U.open) { NET.send('tx', { k: k }); cur = null; return; } setTimeout(watch, 1500); }, 1500);
      }
      return baseMcq.call(this, Gm, o, cb);
    };
  }
  /* لوحة الزملاء: نفس السؤال والخيارات */
  var panel = null, pk = null, closeT = 0;
  function fmt(s) { return (Z && Z.fmt) ? Z.fmt(s) : esc(s); }
  function showPanel(m, from) {
    hidePanel(); pk = m.k;
    panel = document.createElement('div'); panel.id = 'jgTeamQ'; panel.dir = 'rtl';
    panel.style.cssText = 'position:fixed;z-index:40;left:50%;top:58px;transform:translateX(-50%);width:min(560px,94vw);max-height:70vh;overflow:auto;background:rgba(15,23,42,.94);color:#fff;border:2px solid #22d3ee;border-radius:16px;padding:12px 14px;box-shadow:0 10px 40px rgba(0,0,0,.5);font-size:15px';
    panel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>👥 ' + esc(nameOf(from)) + ' يحل الآن: ' + esc(m.icon || '') + ' ' + esc(m.title || '') + '</b><button type="button" data-x style="background:none;border:0;color:#fff;font-size:20px;cursor:pointer" aria-label="إغلاق">✕</button></div>' +
      (m.lesson ? '<div style="opacity:.7;font-size:12px;margin:2px 0 6px">' + esc(m.lesson) + '</div>' : '') +
      '<div class="pz-q" style="margin:6px 0 10px">' + fmt(m.question) + '</div>' +
      '<div style="display:grid;gap:6px">' + (m.options || []).map(function (o, j) { var i = m.ord ? m.ord[j] : j; return '<button type="button" data-v="' + i + '" style="text-align:right;padding:9px 11px;border-radius:10px;border:1px solid rgba(148,163,184,.4);background:rgba(30,41,59,.9);color:#fff;cursor:pointer;font-size:15px"><b>' + 'أبجدهوزح'[j] + '</b> · ' + fmt(o) + '</button>'; }).join('') + '</div>' +
      '<div data-msg style="margin-top:8px;opacity:.85;font-size:13px">اضغط خياراً لتقترحه على زميلك — هو من يجيب.</div>';
    document.body.appendChild(panel);
    panel.querySelector('[data-x]').onclick = hidePanel;
    [].forEach.call(panel.querySelectorAll('[data-v]'), function (b) { b.onclick = function () {
      NET.send('tv', { k: m.k, i: +b.dataset.v, to: from });
      [].forEach.call(panel.querySelectorAll('[data-v]'), function (x) { x.style.outline = ''; }); b.style.outline = '3px solid #facc15';
      panel.querySelector('[data-msg]').textContent = 'أرسلتَ اقتراحك ✓ انتظر إجابة ' + nameOf(from) + '…';
    }; });
    clearTimeout(closeT); closeT = setTimeout(hidePanel, 180000);
  }
  function hidePanel() { if (panel && panel.parentNode) panel.parentNode.removeChild(panel); panel = null; pk = null; }
  ext.tq = function (m, p) { if (G.mode === 'play') showPanel(m, m.from); };
  ext.tx = function (m) { if (pk === m.k) hidePanel(); };
  ext.tr = function (m) {
    if (!panel || pk !== m.k) return;
    [].forEach.call(panel.querySelectorAll('[data-v]'), function (b) { b.disabled = true; if (+b.dataset.v === m.ans) { b.style.background = '#166534'; b.style.borderColor = '#22c55e'; } });
    panel.querySelector('[data-msg]').innerHTML = m.ok ? '✔ أجاب ' + esc(nameOf(m.from)) + ' إجابة صحيحة! الإجابة الصحيحة مظللة بالأخضر.' : '✖ لم ينجح هذه المرة. الإجابة الصحيحة مظللة بالأخضر.';
    clearTimeout(closeT); closeT = setTimeout(hidePanel, 5000);
  };
  /* اقتراحات الزملاء تظهر على أزرار اللاعب الذي يحل */
  ext.tv = function (m) {
    if (!cur || cur.k !== m.k || (m.to && m.to !== NET.me.id)) return;
    cur.votes[m.from] = m.i; var cnt = {}; Object.keys(cur.votes).forEach(function (id) { var i = cur.votes[id]; cnt[i] = (cnt[i] || 0) + 1; });
    [].forEach.call(document.querySelectorAll('#modal .pz-op'), function (b) {
      var i = +b.dataset.i, n = cnt[i] || 0, tag = b.querySelector('.jgVote');
      if (!n) { if (tag) tag.remove(); return; }
      if (!tag) { tag = document.createElement('span'); tag.className = 'jgVote'; tag.style.cssText = 'flex:0 0 auto;width:auto;max-width:none;margin-inline-start:auto;background:#facc15;color:#111;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:700'; b.appendChild(tag); }
      tag.textContent = '👥 ' + n;
    });
    var ob = document.querySelector('#modal .pz-op[data-i="' + m.i + '"] span'); if (U.toast) U.toast('💡 ' + nameOf(m.from) + ' يقترح: ' + (ob ? ob.textContent.slice(0, 60) : 'خياراً'));
  };

  /* ---------- 2) شاهد شاشة زميل ---------- */
  var CP = JG.Cam.prototype, upd = CP.update;
  CP.update = function (dt, p, R) {
    var f = TEAM.follow && NET.peers[TEAM.follow];
    if (f && f.x !== undefined && !this.cine) return upd.call(this, dt, { pos: [f.x, f.y || 0, f.z], h: f.h || 0, speed: f.sp || 0 }, R);
    if (TEAM.follow && !f) { TEAM.follow = null; if (U.toast) U.toast('رجعتَ لشاشتك — غادر الزميل'); }
    return upd.call(this, dt, p, R);
  };
  function watch(id) {
    TEAM.follow = id || null; var b = document.getElementById('jgWatchTag');
    if (id) {
      if (!b) { b = document.createElement('div'); b.id = 'jgWatchTag'; b.style.cssText = 'position:fixed;z-index:31;top:56px;left:50%;transform:translateX(-50%);background:#0e7490;color:#fff;padding:6px 12px;border-radius:999px;font-size:14px;cursor:pointer'; b.onclick = function () { watch(null); }; document.body.appendChild(b); }
      b.textContent = '👁️ تشاهد شاشة ' + nameOf(id) + ' — اضغط للرجوع لشاشتك';
    } else if (b) b.remove();
  }

  /* ---------- 3) الحقيبة: ارمِ أو أعطِ ---------- */
  var drops = {};
  function myItems() {
    var P = G.player || {}, out = [];
    if (P.carry) out.push({ kind: 'carry', label: '🧴 ' + (P.carry.name || 'ما تحمله'), n: 1 });
    Object.keys(G.inv || {}).forEach(function (el) { if (G.inv[el] > 0) out.push({ kind: 'atom', el: el, label: '⚛️ ذرة ' + el, n: G.inv[el] }); });
    if ((P.energy || 0) > 30) out.push({ kind: 'energy', label: '⚡ طاقة (20)', n: 1 });
    Object.keys(TEAM.giveKinds).forEach(function (k) { var d = TEAM.giveKinds[k]; try { (d.list() || []).forEach(function (it) { out.push(Object.assign({ kind: k }, it)); }); } catch (e) {} });
    return out;
  }
  function atomLook(el) { var a = (E.picks || []).filter(function (p) { return p.kind === 'atom' && p.el === el; })[0]; return a ? { mesh: a.mesh, s: a.s, col: a.col, em: a.em, lab: a.lab, labW: a.labW, labA: a.labA } : { mesh: 'ball', s: .28, col: '#e5e7eb' }; }
  function spawnDrop(m) {
    if (drops[m.did]) return; var o = { id: m.did, x: m.x, z: m.z, taken: false, dropped: 1 };
    if (m.kind === 'atom') Object.assign(o, { kind: 'atom', el: m.el }, atomLook(m.el));
    else if (m.kind === 'energy') Object.assign(o, { kind: 'energy', mesh: 'flask', col: '#22c55e', y: .45 });
    else if (TEAM.giveKinds[m.kind] && TEAM.giveKinds[m.kind].pick) Object.assign(o, TEAM.giveKinds[m.kind].pick(m));
    else return; drops[m.did] = E.pick(o);
  }
  function drop(it) {
    var P = G.player; if (!P) return; var x = P.pos[0] + Math.sin(P.h || 0) * 1.4, z = P.pos[2] + Math.cos(P.h || 0) * 1.4;
    if (it.kind === 'carry') { P.carry = null; if (U.toast) U.toast('وضعتَ ما تحمله ✓'); return; }
    var did = 'dr' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), m = { did: did, kind: it.kind, el: it.el, x: x, z: z };
    if (it.kind === 'atom') { G.inv[it.el] = Math.max(0, (G.inv[it.el] || 0) - 1); }
    else if (it.kind === 'energy') { P.energy = Math.max(10, P.energy - 20); }
    else if (TEAM.giveKinds[it.kind] && TEAM.giveKinds[it.kind].drop) { TEAM.giveKinds[it.kind].drop(it, m); }
    spawnDrop(m); if (inRoom()) NET.send('drop', m); if (U.toast) U.toast('رميتَ ' + it.label + ' على الأرض');
  }
  function give(it, to) {
    if (!inRoom() || !NET.peers[to]) { if (U.toast) U.toast('الإعطاء يعمل داخل غرفة اللعب الجماعي'); return; }
    var P = G.player, m = { to: to, kind: it.kind, el: it.el, label: it.label };
    if (it.kind === 'carry') { m.carry = P.carry; P.carry = null; }
    else if (it.kind === 'atom') G.inv[it.el] = Math.max(0, (G.inv[it.el] || 0) - 1);
    else if (it.kind === 'energy') P.energy = Math.max(10, P.energy - 20);
    else if (TEAM.giveKinds[it.kind] && TEAM.giveKinds[it.kind].take) TEAM.giveKinds[it.kind].take(it, m);
    NET.send('give', m); if (U.toast) U.toast('🎁 أعطيتَ ' + nameOf(to) + ': ' + it.label);
  }
  ext.drop = function (m) { spawnDrop(m); };
  ext.dpick = function (m) { var p = drops[m.did]; if (p) { p.taken = true; p.remoteTaken = true; } };
  ext.give = function (m) {
    if (m.to !== NET.me.id) return; var P = G.player; if (!P) return;
    if (m.kind === 'carry' && m.carry) { if (!P.carry) P.carry = m.carry; else { if (U.toast) U.toast('يداك مشغولتان — لم تستلم ' + (m.carry.name || '')); return; } }
    else if (m.kind === 'atom') G.inv[m.el] = (G.inv[m.el] || 0) + 1;
    else if (m.kind === 'energy') P.energy = Math.min(P.maxE || 100, (P.energy || 0) + 20);
    else if (TEAM.giveKinds[m.kind] && TEAM.giveKinds[m.kind].receive) TEAM.giveKinds[m.kind].receive(m);
    if (JG.Audio) JG.Audio.play('pick'); if (U.toast) U.toast('🎁 ' + nameOf(m.from) + ' أعطاك: ' + (m.label || ''));
  };
  function bag() {
    if (!U.modal) return;
    U.modal({ title: 'حقيبتي', icon: '🎒', render: function (el, close) {
      function paint() {
        var L = myItems(), mates = Object.keys(NET.peers || {}).filter(function (id) { return NET.peers[id].name && NET.peers[id].name !== '...'; });
        el.innerHTML = (L.length ? L.map(function (it, i) {
          return '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(148,163,184,.25)"><b style="flex:1 1 140px">' + esc(it.label) + (it.n > 1 ? ' ×' + it.n : '') + '</b>' +
            '<button class="sbtn" data-d="' + i + '">⬇️ ارمِ</button>' +
            (inRoom() && mates.length ? mates.map(function (id) { return '<button class="sbtn" data-g="' + i + '" data-to="' + esc(id) + '">🎁 أعطِ ' + esc(nameOf(id)) + '</button>'; }).join('') : '') + '</div>';
        }).join('') : '<p style="text-align:center;opacity:.8">حقيبتك فارغة الآن. اجمع ذرات أو احمل قارورة أو برميلاً.</p>') +
          (!inRoom() ? '<p style="text-align:center;opacity:.75;font-size:13px">زر «أعطِ» يظهر عندما تلعب مع زملائك في غرفة واحدة.</p>' : '') +
          '<div class="btns"><button class="sbtn" data-c>رجوع للعب</button></div>';
        el.querySelector('[data-c]').onclick = close;
        [].forEach.call(el.querySelectorAll('[data-d]'), function (b) { b.onclick = function () { drop(L[+b.dataset.d]); paint(); }; });
        [].forEach.call(el.querySelectorAll('[data-g]'), function (b) { b.onclick = function () { give(L[+b.dataset.g], b.dataset.to); paint(); }; });
      }
      paint();
    } });
  }
  function teamMenu() {
    if (!U.modal) return;
    U.modal({ title: 'شاشة الفريق', icon: '👥', render: function (el, close) {
      var ids = Object.keys(NET.peers || {}).filter(function (id) { return NET.peers[id].x !== undefined; });
      el.innerHTML = (inRoom() ? '' : '<p style="text-align:center">ادخل «اللعب الجماعي» من القائمة لتلعب مع زملائك.</p>') +
        '<p style="text-align:center;opacity:.85">كل تحدٍّ يفتحه أي زميل يظهر عند الجميع بنفس السؤال، ويمكنكم اقتراح الإجابة عليه. ويمكنك أيضاً مشاهدة شاشة أي زميل.</p>' +
        (ids.length ? ids.map(function (id) { return '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid rgba(148,163,184,.25)"><b>' + esc(nameOf(id)) + '</b><button class="sbtn" data-w="' + esc(id) + '">👁️ شاهد شاشته</button></div>'; }).join('') : (inRoom() ? '<p style="text-align:center;opacity:.75">لا يوجد زملاء داخل المختبر الآن.</p>' : '')) +
        '<div class="btns">' + (TEAM.follow ? '<button class="sbtn" data-me>↩️ رجوع لشاشتي</button>' : '') + '<button class="sbtn" data-c>رجوع للعب</button></div>';
      el.querySelector('[data-c]').onclick = close; var me = el.querySelector('[data-me]'); if (me) me.onclick = function () { watch(null); close(); };
      [].forEach.call(el.querySelectorAll('[data-w]'), function (b) { b.onclick = function () { watch(b.dataset.w); close(); }; });
    } });
  }

  /* ---------- الأزرار والمتابعة الدورية ---------- */
  function addButtons() {
    var bar = document.getElementById('jgPlusBar'); if (!bar || document.getElementById('jgBagBtn')) return;
    [['jgTeamBtn', '👥', 'شاشة الفريق (T)', teamMenu], ['jgBagBtn', '🎒', 'الحقيبة: ارمِ أو أعطِ (G)', bag]].forEach(function (b) {
      var x = document.createElement('button'); x.id = b[0]; x.type = 'button'; x.textContent = b[1]; x.title = b[2]; x.setAttribute('aria-label', b[2]);
      x.style.cssText = 'width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(15,23,42,.7);color:#fff;font-size:19px;cursor:pointer';
      x.addEventListener('click', function (e) { e.stopPropagation(); b[3](); }); x.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      bar.appendChild(x);
    });
  }
  addEventListener('keydown', function (e) {
    if (G.mode !== 'play' || U.open) return; var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    if (e.code === 'KeyG') { bag(); e.preventDefault(); } else if (e.code === 'KeyT') { teamMenu(); e.preventDefault(); }
  });
  (function tick() {
    addButtons();
    Object.keys(drops).forEach(function (id) { var p = drops[id]; if (p.taken && !p.remoteTaken && !p.sent) { p.sent = 1; if (inRoom()) NET.send('dpick', { did: id }); } });
    if (G.mode !== 'play') { hidePanel(); if (TEAM.follow) watch(null); }
    setTimeout(tick, 400);
  })();
  TEAM.watch = watch; TEAM.bag = bag; TEAM.menu = teamMenu; TEAM._drop = drop; TEAM._give = give; TEAM._spawn = spawnDrop;
})();
