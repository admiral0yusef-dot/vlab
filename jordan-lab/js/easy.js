/* ============================================================
   JG Easy — المرحلة 2: لعبة أبسط وأوضح للطلاب (ديسمبر 2026)
   المشكلة: مهام المختبرات صيغت بلغة التوجيهي (pH، Kc، خلية جلفانية) فلا يفهمها الصغار، والطالب لا يعرف «ماذا أفعل الآن؟».
   الحل:
   1) «وضع سهل» تلقائي للصفوف 1–8 (ويمكن تشغيله لأي صف): كل مهمة تُشرح بجملة طفل واحدة + خطوات صغيرة مصوّرة.
   2) بطاقة «ماذا أفعل الآن؟» ثابتة أسفل الشاشة: رقم المهمة، الجملة البسيطة، وكم خطوة باقي للهدف.
   3) علامة «⬇️ هنا» فوق الهدف نفسه، وسهم على حافة الشاشة إذا كان الهدف خارج الرؤية.
   4) زر كبير «✋ …» يظهر عند الاقتراب من أي شيء يمكن التفاعل معه (بدل حفظ حرف E).
   الأستاذ يوسف القاق · VLab
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.G) return;
  var G = JG.G, U = JG.UI;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* شرح مبسّط لكل مهمة (بنفس ترتيب MISSIONS في main.js) — جملة واحدة + خطوات */
  var KID = [
    { i: '🚪', s: 'افتح أول باب!', st: ['امشِ نحو الرف الذي عليه قوارير ملوّنة', 'خذ قارورة (✋)', 'اذهب للباب واسكبها في محلول الباب'] },
    { i: '🛢️', s: 'اجعل الحوض «متعادلاً»', st: ['احمل برميلاً من البراميل', 'اذهب للصنبور الأحمر بجانب الحوض', 'اسكب حتى يصير الرقم 7'] },
    { i: '🧂', s: 'رتّب الأملاح في أماكنها', st: ['اذهب لخزانة الأملاح', 'اختر لكل ملح: حمضي أو قاعدي أو متعادل'] },
    { i: '👾', s: 'اهزم الوحش الكبير!', st: ['اضغط زر الإطلاق لتضربه', 'إذا ظهر عليه درع: اذهب للمحطة المضيئة وأجب عن السؤال', 'التقط البلورة اللامعة'] },
    { i: '⚗️', s: 'اجعل التفاعل أسرع', st: ['اذهب لآلة المفاعل', 'شغّل الأزرار التي تسرّع التفاعل حتى يصل العدّاد إلى 80'] },
    { i: '📈', s: 'اقرأ الرسم', st: ['اذهب للوحة الرسم', 'اختر السهم الصحيح على المنحنى'] },
    { i: '👾', s: 'اهزم الوحش الثاني!', st: ['اقفز فوق الشعاع الدوّار (Space أو زر القفز)', 'اضربه حتى ينهزم', 'التقط البلورة'] },
    { i: '🚪', s: 'افتح البوابة التالية', st: ['اذهب لمختبر الاتزان', 'اختر التغيير الذي يحرّك التفاعل للأمام'] },
    { i: '🧮', s: 'احسب الرقم المطلوب', st: ['اذهب لآلة الحاسبة في نفس المختبر', 'أدخل الأرقام واضغط تحقّق'] },
    { i: '👾', s: 'اهزم الوحش الثالث!', st: ['اقفز فوق الموجات', 'اضربه حتى ينهزم', 'التقط البلورة'] },
    { i: '⚛️', s: 'اجمع الكرات الملوّنة واصنع جزيئاً', st: ['اجمع كرات C وH وO بالعدد المكتوب', 'اذهب لآلة الجزيئات وضعها'] },
    { i: '❓', s: 'أجب عن سؤالين', st: ['اذهب للمحطة', 'أجب إجابتين صحيحتين'] },
    { i: '👾', s: 'اهزم الوحش العملاق!', st: ['اضرب رأسه (نقطة الضعف)', 'التقط البلورة'] },
    { i: '🔋', s: 'شغّل البطارية', st: ['اذهب لآلة البطارية', 'رتّب القطع حتى تضيء'] },
    { i: '⚡', s: 'شغّل جهاز الكهرباء', st: ['اذهب للجهاز التالي', 'اختر ما يحدث عند كل قطب'] },
    { i: '👾', s: 'اهزم وحش البرق!', st: ['ابتعد عن الدوائر المضيئة على الأرض', 'اضربه حتى ينهزم', 'التقط البلورة'] },
    { i: '🔑', s: 'شغّل المفاتيح الثلاثة', st: ['اذهب للمختبر الكبير في الشمال', 'فعّل المفاتيح الثلاثة واحداً واحداً'] },
    { i: '🏆', s: 'المواجهة الأخيرة!', st: ['اهزم الخيميائي المظلم', 'أنت بطل المختبر!'] }
  ];

  var EZ = JG.EASY = {
    on: function () { var v = ls('jg_easy'); if (v === '1') return true; if (v === '0') return false; var g = JG.GRADE && JG.GRADE.g; return !g || g <= 8; },
    set: function (b) { ls('jg_easy', b ? '1' : '0'); paintToggle(); render(true); if (U.toast) U.toast(b ? '🟢 الوضع السهل: شرح بسيط وخطوات واضحة' : 'الوضع العادي'); }
  };

  function curIdx() { try { var L = G.missionList ? G.missionList() : []; for (var i = 0; i < L.length; i++) if (L[i].cur) return { i: i, n: L.length, m: L[i] }; return { i: L.length, n: L.length, m: null }; } catch (e) { return null; } }

  /* ---------- البطاقة السفلية ---------- */
  var card = null, lastKey = '', stepI = 0;
  function ensureCard() {
    if (card) return card;
    card = document.createElement('div'); card.id = 'jgEasyCard'; card.dir = 'rtl';
    card.style.cssText = 'position:fixed;z-index:29;left:50%;bottom:max(64px,calc(env(safe-area-inset-bottom) + 64px));transform:translateX(-50%);width:min(520px,92vw);background:rgba(15,23,42,.88);color:#fff;border:2px solid #facc15;border-radius:18px;padding:10px 14px;box-shadow:0 8px 30px rgba(0,0,0,.45);font-size:16px;line-height:1.6;display:none';
    document.body.appendChild(card); return card;
  }
  function render(force) {
    var c = ensureCard(), show = EZ.on() && G.mode === 'play' && !G.paused && !(U && U.open);
    if (!show) { c.style.display = 'none'; return; }
    var cur = curIdx(), boss = G.boss && G.boss.alive, k, html;
    if (boss) {
      k = 'boss' + (G.boss.shield ? 1 : 0);
      html = '<div style="display:flex;gap:10px;align-items:center"><span style="font-size:34px">' + (G.boss.shield ? '🛡️' : '👾') + '</span><div style="flex:1"><b>' + (G.boss.shield ? 'الوحش عليه درع!' : 'اضرب الوحش الآن!') + '</b><div style="opacity:.9;font-size:14px">' +
        (G.boss.shield ? 'اذهب للمحطة المضيئة ⬇️ وأجب عن السؤال لتكسر الدرع.' : 'اضغط زر الإطلاق (J) وأنت تنظر إليه. ابتعد عن هجماته.') + '</div></div>' + dist() + '</div>';
    } else if (!cur || !cur.m) {
      k = 'free'; html = '<div style="display:flex;gap:10px;align-items:center"><span style="font-size:34px">🏆</span><div><b>أنهيت كل المختبرات!</b><div style="opacity:.9;font-size:14px">تجوّل بحرية، واجمع العملات، وحسّن نقاطك.</div></div></div>';
    } else {
      var K = KID[cur.i] || { i: '🎯', s: cur.m.t, st: [cur.m.d] };
      k = 'm' + cur.i; if (k !== lastKey) stepI = 0;
      html = '<div style="display:flex;gap:10px;align-items:center"><span style="font-size:34px">' + K.i + '</span><div style="flex:1;min-width:0">' +
        '<div style="font-size:12px;opacity:.75">المهمة ' + (cur.i + 1) + ' من ' + cur.n + '</div><b style="font-size:18px">' + esc(K.s) + '</b>' +
        '<ol style="margin:4px 0 0;padding-inline-start:20px;font-size:14px;opacity:.95">' + K.st.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' + dist() + '</div>';
    }
    if (force || k !== lastKey || (Date.now() % 1000) < 260) { c.innerHTML = html; lastKey = k; }
    c.style.display = 'block';
  }
  function dist() {
    var t = G.target, P = G.player; if (!t || !P) return '';
    var d = Math.round(Math.hypot(t[0] - P.pos[0], t[1] - P.pos[2]));
    return '<div style="text-align:center;min-width:64px"><div style="font-size:24px;font-weight:800;color:#facc15">' + d + '</div><div style="font-size:11px;opacity:.8">خطوة للهدف</div></div>';
  }

  /* ---------- علامة «هنا» فوق الهدف + سهم الحافة ---------- */
  var mark = null;
  function ensureMark() {
    if (mark) return mark; mark = document.createElement('div'); mark.id = 'jgEasyMark';
    mark.style.cssText = 'position:fixed;z-index:28;pointer-events:none;transform:translate(-50%,-100%);font:800 15px system-ui,sans-serif;color:#111;background:#facc15;padding:4px 10px;border-radius:999px;box-shadow:0 0 0 4px rgba(250,204,21,.35);white-space:nowrap;display:none;transition:left .08s linear,top .08s linear';
    document.body.appendChild(mark); return mark;
  }
  function placeMark() {
    var m = ensureMark(), t = G.target, R = G.R;
    if (!EZ.on() || G.mode !== 'play' || G.paused || (U && U.open) || !t || !R || !R.project) { m.style.display = 'none'; return; }
    var p = null; try { p = R.project(t[0], 2.4, t[1]); } catch (e) {}
    var W = innerWidth, H = innerHeight, pulse = (Math.sin(Date.now() / 220) + 1) / 2;
    if (p && p[0] > 30 && p[0] < W - 30 && p[1] > 70 && p[1] < H - 40) {
      m.textContent = '⬇️ هنا'; m.style.left = p[0] + 'px'; m.style.top = (p[1] - 6 - pulse * 8) + 'px';
    } else {
      /* خارج الشاشة: سهم على الحافة باتجاه الهدف */
      var P = G.player, cam = G.cam; if (!P || !cam) { m.style.display = 'none'; return; }
      var dx = t[0] - P.pos[0], dz = t[1] - P.pos[2], ang = Math.atan2(dx, dz) - cam.yaw; /* 0 = أمام الكاميرا */
      var sx = Math.sin(ang), sy = -Math.cos(ang), r = Math.min(W, H) * .42;
      m.textContent = (Math.abs(sx) > Math.abs(sy) ? (sx > 0 ? '⬅️' : '➡️') : (sy < 0 ? '⬆️' : '⬇️')) + ' الهدف';
      m.style.left = (W / 2 - sx * r) + 'px'; m.style.top = (H / 2 + sy * r) + 'px';
    }
    m.style.display = 'block';
  }

  /* ---------- زر التفاعل الكبير ---------- */
  var act = null;
  function ensureAct() {
    if (act) return act; act = document.createElement('button'); act.id = 'jgEasyAct'; act.type = 'button';
    act.style.cssText = 'position:fixed;z-index:30;left:50%;transform:translateX(-50%);bottom:max(196px,calc(env(safe-area-inset-bottom) + 196px));background:#22c55e;color:#06210f;border:0;border-radius:16px;padding:12px 22px;font:800 18px system-ui,sans-serif;box-shadow:0 6px 0 #15803d,0 10px 24px rgba(0,0,0,.35);cursor:pointer;display:none;max-width:90vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    act.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    act.addEventListener('click', function (e) { e.stopPropagation(); if (G.interact) G.interact(); });
    document.body.appendChild(act); return act;
  }
  function placeAct() {
    var a = ensureAct(), ci = G.curInter;
    if (G.mode !== 'play' || G.paused || (U && U.open) || !ci) { a.style.display = 'none'; return; }
    var nm = ''; try { nm = ci.name ? ci.name() : ''; } catch (e) {}
    a.textContent = '✋ ' + (nm || 'تفاعل'); a.title = 'أو اضغط E'; a.style.display = 'block';
  }

  /* ---------- مفتاح الوضع السهل في الشاشة الرئيسية وقائمة الإيقاف ---------- */
  function paintToggle() {
    [].forEach.call(document.querySelectorAll('.jgEasyT'), function (b) { b.textContent = (EZ.on() ? '🟢 الوضع السهل: مُفعّل' : '⚪ الوضع السهل: متوقف'); });
  }
  function addToggle() {
    var scr = document.getElementById('screen'); if (!scr || scr.querySelector('.jgEasyT')) return;
    var host = scr.querySelector('.btns') || scr.querySelector('.card') || scr.firstElementChild; if (!host) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sbtn jgEasyT';
    b.style.cssText = 'margin:6px auto;display:block';
    b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); EZ.set(!EZ.on()); };
    host.appendChild(b); paintToggle();
  }

  (function loop() {
    try { render(false); placeMark(); placeAct(); addToggle(); } catch (e) {}
    requestAnimationFrame(function () { setTimeout(loop, 120); });
  })();
})();
