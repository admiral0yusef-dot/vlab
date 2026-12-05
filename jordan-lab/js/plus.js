/* ============================================================
   JG Plus — المرحلة 1 من تطوير مختبر الأردن (ديسمبر 2026)
   1) زوايا كاميرا متعددة: خلف اللاعب (الافتراضي) · منظور أول · منظور علوي — زر 🎥 أو حرف V
   2) لوحة ترتيب حيّة للفريق: النقاط، المتصدر 🥇 والأخير — زر 🏆 أو Tab
   3) «كيف ألعب؟»: شرح مصوّر قصير يظهر أول مرة ومتاح دائماً من زر ❓ — بلغة تناسب كل الأعمار
   الأستاذ يوسف القاق · VLab
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.Cam) return;
  var G = JG.G, U = JG.UI, NET = JG.NET;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- 1) زوايا الكاميرا ---------- */
  var MODES = [
    { id: 'third', name: 'خلف اللاعب', icon: '🎥' },
    { id: 'first', name: 'منظور أول (من عيون اللاعب)', icon: '👁️' },
    { id: 'top', name: 'منظور علوي', icon: '🛰️' }
  ];
  var CP = JG.Cam.prototype, baseUpd = CP.update;
  CP.update = function (dt, p, R) {
    var m = this.mode || 'third';
    if (m === 'top') {
      var od = this.dist, op = this.pitch; this.dist = Math.max(16, od); this.pitch = 1.32;
      baseUpd.call(this, dt, p, R); this.dist = od; this.pitch = op; return;
    }
    if (m !== 'first' || this.cine) return baseUpd.call(this, dt, p, R);
    /* منظور أول: العين عند رأس اللاعب، والنظر باتجاه الكاميرا (السحب يدوّر، والسحب عمودياً ينظر للأعلى والأسفل) */
    var ex = p.pos[0], ey = p.pos[1] + 1.55, ez = p.pos[2];
    var look = (this.pitch - .75) * 1.1; /* موجب = نظر للأسفل */
    var dx = Math.sin(this.yaw) * Math.cos(look), dz = Math.cos(this.yaw) * Math.cos(look), dy = -Math.sin(look);
    this.eye[0] = ex; this.eye[1] = ey; this.eye[2] = ez; this.tgt[0] = ex + dx; this.tgt[1] = ey + dy; this.tgt[2] = ez + dz;
    var e = [ex, ey, ez], t = [ex + dx * 4, ey + dy * 4, ez + dz * 4];
    if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 2); var s = this.shake * .12; e[0] += (Math.random() - .5) * s; e[1] += (Math.random() - .5) * s; }
    R.setCamera(e, t, 1.05);
  };
  function camMode() { return (G.cam && G.cam.mode) || 'third'; }
  function setCam(id, quiet) {
    if (!G.cam) return; G.cam.mode = id; ls('jg_cam', id);
    var M = MODES.filter(function (x) { return x.id === id; })[0] || MODES[0];
    var b = document.getElementById('jgCamBtn'); if (b) { b.textContent = M.icon; b.title = 'زاوية الكاميرا: ' + M.name + ' (V)'; }
    if (!quiet && U && U.toast) U.toast(M.icon + ' الكاميرا: ' + M.name);
  }
  function nextCam() { var i = MODES.map(function (x) { return x.id; }).indexOf(camMode()); setCam(MODES[(i + 1) % MODES.length].id); }
  /* إخفاء جسم اللاعب نفسه في المنظور الأول (يبقى ظاهراً في الانعكاس) */
  function wrapPlayerDraw() {
    var P = G.player; if (!P || P.__plus) return !!P; P.__plus = 1; var d = P.draw;
    P.draw = function (R, t, refl) { if (camMode() === 'first' && !refl && !(G.cam && G.cam.cine)) return; return d.apply(this, arguments); };
    return true;
  }

  /* ---------- 2) لوحة الترتيب ---------- */
  function rows() {
    var me = NET && NET.me ? NET.me.id : 'me', out = [];
    if (NET && NET.room && NET.board && Object.keys(NET.board).length) {
      Object.keys(NET.board).forEach(function (id) { var b = NET.board[id]; out.push({ id: id, name: b.name, team: b.team, pts: b.pts || 0, ok: b.ok || 0, n: b.n || 0 }); });
      if (!NET.board[me]) out.push({ id: me, name: NET.me.name || 'أنت', pts: 0, ok: 0, n: 0 });
      Object.keys(NET.peers || {}).forEach(function (id) { if (!NET.board[id]) out.push({ id: id, name: NET.peers[id].name, team: NET.peers[id].team, pts: 0, ok: 0, n: 0 }); });
    } else {
      var S = G.save || {}; out.push({ id: me, name: (S.name || (NET && NET.me && NET.me.name) || 'أنت'), pts: S.score || 0, ok: 0, n: 0, solo: true });
      Object.keys((NET && NET.peers) || {}).forEach(function (id) { out.push({ id: id, name: NET.peers[id].name, pts: NET.peers[id].pts || 0 }); });
    }
    out.sort(function (a, b) { return (b.pts - a.pts) || (b.ok - a.ok); });
    return { list: out, me: me };
  }
  function boardHTML() {
    var r = rows(), L = r.list, med = ['🥇', '🥈', '🥉'];
    var h = '<div style="max-height:56vh;overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:15px">' +
      '<tr style="opacity:.75"><th style="text-align:right;padding:6px">الترتيب</th><th style="text-align:right;padding:6px">اللاعب</th><th style="padding:6px">النقاط</th></tr>';
    L.forEach(function (x, i) {
      var last = L.length > 1 && i === L.length - 1, mine = x.id === r.me;
      h += '<tr style="border-top:1px solid rgba(148,163,184,.25);' + (mine ? 'background:rgba(250,204,21,.14);font-weight:700' : '') + '">' +
        '<td style="padding:7px 6px;font-size:18px">' + (med[i] || (i + 1)) + '</td>' +
        '<td style="padding:7px 6px">' + esc(x.name || 'لاعب') + (mine && x.name !== 'أنت' ? ' <small>(أنت)</small>' : '') + (i === 0 && L.length > 1 ? ' <small style="color:#facc15">المتصدر</small>' : '') + (last ? ' <small style="opacity:.7">الأخير — يقدر يلحق!</small>' : '') + '</td>' +
        '<td style="padding:7px 6px;text-align:center;font-weight:700">' + (x.pts || 0) + '</td></tr>';
    });
    h += '</table></div>';
    if (L[0] && L[0].solo) h += '<p style="text-align:center;opacity:.8;margin-top:10px">العب مع زملائك من «اللعب الجماعي» لترى ترتيبكم معاً.</p>';
    else h += '<p style="text-align:center;opacity:.8;margin-top:10px">النقاط تأتي من حلّ المهام والأسئلة الصحيحة وهزيمة الوحوش. الفائز يُعلن في نهاية الجولة.</p>';
    return h;
  }
  function showBoard() { if (!U || !U.modal) return; U.modal({ title: 'ترتيب اللاعبين', icon: '🏆', render: function (el, close) { el.innerHTML = boardHTML() + '<div class="btns"><button class="sbtn" id="jgBdClose">رجوع للعب</button></div>'; var b = el.querySelector('#jgBdClose'); if (b) b.onclick = close; } }); }

  /* ---------- 3) كيف ألعب؟ ---------- */
  var STEPS = [
    { i: '🎯', t: 'ما هدف اللعبة؟', d: 'أنت عالِم صغير داخل مختبر كبير. افتح المختبرات واحداً بعد الآخر: حلّ التحديات العلمية، واهزم «زعيم» كل مختبر لتحصل على بلورة المعرفة التي تفتح الباب التالي.' },
    { i: '🕹️', t: 'كيف أتحرك؟', d: 'الكمبيوتر: الأسهم أو W A S D للمشي، Shift للجري، Space للقفز، واسحب بالفأرة لتدوير الكاميرا.<br>الجوال واللوح: العصا على اليسار للمشي، واسحب بإصبعك يميناً لتدوير الكاميرا.' },
    { i: '✋', t: 'كيف أحل المهام؟', d: 'اتبع الأسهم الذهبية على الأرض. عندما تقترب من محطة أو باب يظهر اسمها: اضغط E أو زر «تفاعل». أجب عن السؤال؛ إذا أخطأت يعطيك «ذرّة» تلميحاً ثم شرحاً.' },
    { i: '⚡', t: 'الوحوش والطاقة', d: 'اضغط J أو زر «إطلاق» لمواجهة الوحوش. راقب شريط الطاقة أعلى الشاشة واجمع القوارير الخضراء لتعبئته. كل إنجاز يعطيك نقاطاً.' },
    { i: '👥', t: 'اللعب مع الفريق', d: 'من القائمة اختر «اللعب الجماعي» وشارك رمز الغرفة مع زملائك. كل الفريق يلعب المهمة نفسها، وزر 🏆 يعرض ترتيبكم بالنقاط والفائز.' },
    { i: '🎥', t: 'غيّر زاوية الرؤية', d: 'زر 🎥 أعلى الشاشة (أو حرف V) يبدّل بين: خلف اللاعب، والمنظور الأول من عيونك، والمنظور العلوي.' }
  ];
  function showHelp() {
    if (!U || !U.modal) return; var k = 0;
    U.modal({ title: 'كيف ألعب؟', icon: '📖', render: function (el, close) {
      function draw() {
        var s = STEPS[k];
        el.innerHTML = '<div style="text-align:center;font-size:54px;line-height:1.2">' + s.i + '</div>' +
          '<h3 style="text-align:center;margin:6px 0 10px">' + s.t + '</h3>' +
          '<p style="font-size:16px;line-height:1.9;text-align:center;margin:0 6px">' + s.d + '</p>' +
          '<div style="text-align:center;margin:12px 0;letter-spacing:4px">' + STEPS.map(function (_, j) { return j === k ? '●' : '○'; }).join('') + '</div>' +
          '<div class="btns">' + (k > 0 ? '<button class="sbtn" data-h="p">→ السابق</button>' : '') +
          (k < STEPS.length - 1 ? '<button class="sbtn" data-h="n">التالي ←</button>' : '<button class="sbtn" data-h="x">يلا نلعب! 🚀</button>') + '</div>';
        el.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { var a = b.getAttribute('data-h'); if (a === 'n') k++; else if (a === 'p') k--; else { ls('jg_help_seen', '1'); close(); return; } draw(); }; });
      }
      draw();
    } });
  }

  /* ---------- أزرار الواجهة ---------- */
  function addButtons() {
    if (document.getElementById('jgPlusBar')) return;
    var bar = document.createElement('div'); bar.id = 'jgPlusBar';
    bar.style.cssText = 'position:fixed;z-index:25;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:6px;direction:rtl';
    [['jgCamBtn', '🎥', 'زاوية الكاميرا (V)', nextCam], ['jgBoardBtn', '🏆', 'ترتيب اللاعبين (Tab)', showBoard], ['jgHelpBtn', '❓', 'كيف ألعب؟ (H)', showHelp]].forEach(function (b) {
      var x = document.createElement('button'); x.id = b[0]; x.type = 'button'; x.textContent = b[1]; x.title = b[2]; x.setAttribute('aria-label', b[2]);
      x.style.cssText = 'width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(15,23,42,.7);color:#fff;font-size:19px;cursor:pointer;backdrop-filter:blur(4px)';
      x.addEventListener('click', function (e) { e.stopPropagation(); b[3](); }); x.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      bar.appendChild(x);
    });
    document.body.appendChild(bar);
    var css = document.createElement('style'); css.textContent = '@media (max-width:600px) and (orientation:portrait){#jgPlusBar{top:calc(138px + env(safe-area-inset-top))!important}}'; document.head.appendChild(css);
  }
  function syncBar() { var bar = document.getElementById('jgPlusBar'); if (bar) bar.style.display = (G.mode === 'play') ? 'flex' : 'none'; }

  addEventListener('keydown', function (e) {
    if (G.mode !== 'play' || (U && U.open)) return; var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    if (e.code === 'KeyV') { nextCam(); e.preventDefault(); }
    else if (e.code === 'Tab') { showBoard(); e.preventDefault(); }
    else if (e.code === 'KeyH') { showHelp(); e.preventDefault(); }
  });

  var helped = false;
  (function tick() {
    if (G.cam && !G.cam.__plusInit) { G.cam.__plusInit = 1; setCam(ls('jg_cam') || 'third', true); }
    wrapPlayerDraw(); addButtons(); syncBar();
    if (!helped && G.mode === 'play' && !(U && U.open) && ls('jg_help_seen') !== '1') { helped = true; setTimeout(showHelp, 900); }
    setTimeout(tick, 500);
  })();
  JG.PLUS = { setCam: setCam, showBoard: showBoard, showHelp: showHelp };
})();
