/* ============================================================
   JG Style — شكل اللاعب: لون المعطف والبنطال والبشرة والشعر وغطاء الرأس
   يُحفظ على الجهاز ويراه بقية لاعبي الغرفة. زر 👕
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.Player) return;
  var G = JG.G, U = JG.UI, NET = JG.NET, GB = JG.GB, M4 = JG.M4;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var OPT = {
    coat: { n: 'المعطف', list: [['لون وضع الجهاز', null], ['أبيض', [1.08, 1.08, 1.08]], ['أخضر', [.3, .85, .45]], ['بنفسجي', [.72, .45, 1]], ['ذهبي', [1.05, .8, .2]], ['أسود', [.22, .23, .28]], ['وردي', [1.05, .55, .78]]] },
    pants: { n: 'البنطال', list: [['كحلي', '#1e3a8a'], ['أسود', '#1f2937'], ['بني', '#78350f'], ['زيتي', '#3f6212'], ['أحمر', '#991b1b']] },
    skin: { n: 'البشرة', list: [['فاتحة', '#f0c19a'], ['حنطية', '#d9a070'], ['سمراء', '#a86f47'], ['داكنة', '#75482d']] },
    hair: { n: 'لون الشعر', list: [['بني', '#2b1d14'], ['أسود', '#0b0b0f'], ['أشقر', '#d6a642'], ['أحمر', '#9a3412'], ['أزرق', '#2563eb']] },
    hat: { n: 'غطاء الرأس', list: [['بدون', ''], ['خوذة أمان', 'helmet'], ['قبعة', 'cap'], ['حجاب', 'scarf'], ['تاج', 'crown']] }
  };
  var DEF = { coat: 0, pants: 0, skin: 0, hair: 0, hat: 0 };
  function clean(l) { var o = {}; Object.keys(DEF).forEach(function (k) { var v = l && +l[k]; o[k] = v >= 0 && v < OPT[k].list.length && v === Math.floor(v) ? v : 0; }); return o; }
  var mine = clean(null); try { mine = clean(JSON.parse(ls('jg_look') || 'null')); } catch (e) {}
  var cache = {};
  function mesh(R, key, f) { if (!cache[key]) { var g = new GB(); f(g); cache[key] = R.mesh(g); } return cache[key]; }
  var S = JG.STYLE = { OPT: OPT, get: function () { return mine; } };
  S.prep = function (P, R) {
    var l = P.remote ? clean(P.look) : mine, key = [l.pants, l.skin, l.hair, l.coat].join('.');
    P._hat = OPT.hat.list[l.hat][1];
    if (P._lk === key) return; P._lk = key;
    var skin = OPT.skin.list[l.skin][1], hair = OPT.hair.list[l.hair][1], pants = OPT.pants.list[l.pants][1];
    P.coatTint = OPT.coat.list[l.coat][1];
    P.m.head = mesh(R, 'h' + l.skin + '.' + l.hair, function (g) {
      g.sphere(0, 0, 0, .27, skin, 14); g.sphere(0, .07, -.03, .285, hair, 12, null, .85); g.box(0, .2, .02, .5, .14, .46, hair);
      g.box(0, .03, .18, .44, .07, .14, '#0e7490'); g.box(-.1, .03, .25, .14, .1, .04, '#a5f3fc'); g.box(.1, .03, .25, .14, .1, .04, '#a5f3fc');
      g.sphere(-.1, .03, .265, .03, '#082f49', 6); g.sphere(.1, .03, .265, .03, '#082f49', 6); g.box(0, -.12, .25, .1, .03, .02, '#9a3412');
      g.sphere(-.27, 0, 0, .06, skin, 6); g.sphere(.27, 0, 0, .06, skin, 6);
    });
    P.m.arm = mesh(R, 'a' + l.skin, function (g) { g.box(0, -.22, 0, .17, .48, .17, '#f1f5f9'); g.box(0, -.43, 0, .18, .06, .18, '#cbd5e1'); g.sphere(0, -.52, 0, .085, skin, 8); });
    P.m.leg = mesh(R, 'l' + l.pants, function (g) { g.box(0, -.26, 0, .2, .52, .21, pants); g.box(0, -.56, .05, .22, .1, .32, '#111827'); });
  };
  S.hat = function (P, R, M) {
    var h = P._hat; if (!h) return;
    var m = mesh(R, 'hat' + h, function (g) {
      if (h === 'helmet') { g.sphere(0, .16, 0, .31, '#facc15', 14, null, .72); g.cyl(0, .13, 0, .35, .04, '#eab308', 18); g.box(0, .37, 0, .08, .06, .4, '#fde68a'); }
      else if (h === 'cap') { g.sphere(0, .17, 0, .29, '#dc2626', 12, null, .65); g.box(0, .19, .31, .3, .04, .22, '#b91c1c'); }
      else if (h === 'scarf') { g.sphere(0, .05, -.07, .33, '#0f766e', 14); g.box(0, .24, .06, .54, .14, .44, '#0f766e'); g.box(-.28, -.1, .02, .09, .36, .34, '#0f766e'); g.box(.28, -.1, .02, .09, .36, .34, '#0f766e'); g.box(0, -.32, -.1, .56, .2, .36, '#115e59'); }
      else { g.cyl(0, .27, 0, .22, .09, '#fbbf24', 14); [-.17, 0, .17].forEach(function (x) { g.box(x, .41, .05, .07, .13, .07, '#fde047'); }); g.sphere(0, .31, .22, .035, '#ef4444', 6); }
    });
    R.draw(m, M, { spec: .5 });
  };
  /* ---------- مزامنة الشكل مع الغرفة ---------- */
  function send() { if (NET && NET.room) NET.send('look', { look: mine, weapon: JG.SHOP ? JG.SHOP.current() : 'w0' }); }
  if (NET) { NET.ext = NET.ext || {}; NET.ext.look = function (m, p) { if (p) { p.look = clean(m.look); p.weapon = String(m.weapon || 'w0'); } }; setInterval(send, 3000); }
  S.send = send;
  function open() {
    U.modal({ title: 'شكلي', icon: '👕', render: function (el, close) {
      function paint() {
        el.innerHTML = Object.keys(OPT).map(function (k) {
          return '<div style="margin:8px 0"><b>' + OPT[k].n + '</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:5px">' + OPT[k].list.map(function (o, i) {
            return '<button type="button" class="sbtn" data-k="' + k + '" data-i="' + i + '" style="width:auto;padding:7px 12px;' + (mine[k] === i ? 'outline:3px solid #facc15;' : '') + '">' + o[0] + '</button>'; }).join('') + '</div></div>';
        }).join('') + '<p style="opacity:.8;font-size:13px">يظهر شكلك الجديد على شخصيتك وعند زملائك في الغرفة. الحلقة تحت قدميك تبقى بلون وضع الجهاز (حمض / قاعدة).</p><button type="button" class="pz-go" id="lkOk">تم ✓</button>';
        el.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { mine[b.dataset.k] = +b.dataset.i; ls('jg_look', JSON.stringify(mine)); if (JG.Audio) JG.Audio.play('ui'); send(); paint(); }; });
        el.querySelector('#lkOk').onclick = close;
      }
      paint();
    } });
  }
  S.open = open;
  JG.addTool = function (id, icon, title, fn) {
    (function put() {
      var bar = document.getElementById('jgPlusBar');
      if (!bar) return setTimeout(put, 400);
      if (Math.min(innerWidth, innerHeight) < 600) {   /* الهاتف: أزرار الإضافات في عمود جانبي كي لا تزدحم الشريط العلوي */
        var main = bar; bar = document.getElementById('jgSideBar');
        if (!bar) { bar = document.createElement('div'); bar.id = 'jgSideBar'; bar.style.cssText = 'position:fixed;z-index:30;left:6px;top:45%;display:flex;flex-direction:column;gap:6px'; document.body.appendChild(bar);
          setInterval(function () { bar.style.display = main.style.display === 'none' ? 'none' : 'flex'; }, 300); }
      }
      if (document.getElementById(id)) return;
      var x = document.createElement('button'); x.id = id; x.type = 'button'; x.textContent = icon; x.title = title; x.setAttribute('aria-label', title);
      x.style.cssText = 'width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(15,23,42,.7);color:#fff;font-size:19px;cursor:pointer';
      x.addEventListener('click', function (e) { e.stopPropagation(); fn(); }); x.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
      bar.appendChild(x);
    })();
  };
  JG.addTool('jgLookBtn', '👕', 'شكلي (O)', open);
  addEventListener('keydown', function (e) { if (G.mode !== 'play' || U.open || /INPUT|TEXTAREA/.test((e.target || {}).tagName)) return; if (e.code === 'KeyO') { open(); e.preventDefault(); } });
})();
