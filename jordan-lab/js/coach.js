/* ============================================================
   JG Coach — «مرشد المهمة»: اللعبة أسهل للفهم، لا أسهل للعب (ديسمبر 2026)
   - بطاقة ثابتة تقول للطالب بكلمات بسيطة حسب عمره: ما هدفي؟ ماذا أفعل الآن بالضبط؟ وأين أذهب؟
   - سهم اتجاه ومسافة نحو الهدف التالي، وزر «ليش؟» يشرح الفكرة العلمية ومعاني الكلمات الصعبة.
   - عند أول لقاء بشيء جديد (باب، محطة، برميل، وحش، بلورة…) بطاقة قصيرة: ما هذا؟ وماذا أفعل به؟
   - تلميح الأزرار يناسب الجهاز: E و J على الكمبيوتر، و«✋ تفاعل» و«إطلاق» على اللمس.
   لا تغيّر صعوبة المهام ولا شروط النجاح.
   الأستاذ يوسف القاق · VLab
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.G) return;
  var G = JG.G, U = JG.UI, E = JG.Ent;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var touch = function () { try { return matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window; } catch (e) { return false; } };
  var KEY = function (k) { var t = touch(); return { E: t ? 'زر ✋ «تفاعل»' : 'حرف <kbd>E</kbd>', J: t ? 'زر «إطلاق»' : 'حرف <kbd>J</kbd>', JUMP: t ? 'زر القفز' : '<kbd>Space</kbd>', SW: t ? 'زر تبديل الحمض/القاعدة' : 'حرف <kbd>Q</kbd>' }[k]; };
  var band = function () { var g = (JG.GRADE && JG.GRADE.g) || 12; return g <= 6 ? 'kid' : g <= 9 ? 'mid' : 'top'; };

  /* ---------- معاني الكلمات الصعبة ---------- */
  var TERMS = {
    'كاشف': 'مادة يتغير لونها حسب نوع المحلول، فتخبرنا هل هو حمض أم قاعدة.',
    'حمض': 'مادة طعمها لاذع مثل الليمون والخل، تجعل ورقة تبّاع الشمس حمراء. pH أقل من 7.',
    'قاعدة': 'مادة ملمسها صابوني مثل الصابون والمنظفات. pH أكبر من 7.',
    'متعادل': 'ليس حمضاً ولا قاعدة، مثل الماء النقي. pH = 7.',
    'pH': 'رقم من 0 إلى 14 يقيس قوة الحمض أو القاعدة: أقل من 7 حمض، 7 متعادل، أكبر من 7 قاعدة.',
    'ملح': 'مادة تنتج عندما يتفاعل حمض مع قاعدة، مثل ملح الطعام.',
    'سرعة التفاعل': 'كم بسرعة تتحول المواد إلى مواد جديدة. الحرارة والتركيز والعامل المساعد تزيدها.',
    'طاقة التنشيط': 'أقل طاقة تحتاجها الجسيمات لتبدأ التفاعل، مثل التلة التي يجب صعودها أولاً.',
    'ΔH': 'الفرق في الطاقة بين المواد في البداية والنهاية: سالب يعني حرارة خارجة، وموجب حرارة داخلة.',
    'مثبّط': 'مادة تبطئ التفاعل.',
    'اتزان': 'حالة يسير فيها التفاعل في الاتجاهين بالسرعة نفسها، فتبقى الكميات ثابتة.',
    'لوشاتلييه': 'قاعدة تقول: إذا غيّرنا شيئاً في الاتزان، يتحرك التفاعل ليقاوم هذا التغيير.',
    'Kc': 'رقم يخبرنا كم من النواتج مقارنة بالمتفاعلات عند الاتزان.',
    'ذرة': 'أصغر جزء من العنصر، مثل C للكربون وH للهيدروجين وO للأكسجين.',
    'جزيء': 'مجموعة ذرات مرتبطة معاً، مثل الماء H₂O.',
    'المجموعات الوظيفية': 'أجزاء صغيرة في الجزيء العضوي تحدد خصائصه، مثل مجموعة الكحول OH.',
    'بوليمر': 'جزيء عملاق مصنوع من وحدات صغيرة مكررة، مثل البلاستيك.',
    'الخلية الجلفانية': 'بطارية بسيطة: فلزّان في محلولين ينتجان كهرباء من تفاعل كيميائي.',
    'التحليل الكهربائي': 'استخدام الكهرباء لتفكيك مادة إلى عناصرها.',
    'إلكترون': 'جسيم صغير سالب الشحنة يدور حول نواة الذرة، وحركته هي الكهرباء.',
    'بلورة': 'جائزة كل مختبر: تجمعها بعد هزيمة الزعيم لتفتح الطريق التالي.'
  };

  /* ---------- المهام بلغة بسيطة: [للصغار, للمتوسط, ليش؟, كلمات] ---------- */
  var M = [
    ['افتح الباب الأول: خذ قارورة ملوّنة واعرف هل المحلول عند الباب حمض أم قاعدة.', 'افتح باب مختبر الأحماض: استخدم كاشفاً لتعرف نوع محلول الباب.', 'الكاشف يتغير لونه في الحمض والقاعدة، فنعرف نوع المحلول من اللون.', ['كاشف', 'حمض', 'قاعدة']],
    ['الحوض فيه حمض قوي. اسكب فيه براميل القاعدة حتى يصير الماء متعادلاً (pH = 7).', 'عادِل حوض الحمض: اسكب براميل القاعدة حتى يصل pH إلى 7.', 'الحمض والقاعدة يلغي كل منهما الآخر، فإذا أضفنا القاعدة بالكمية الصحيحة يصبح المحلول متعادلاً.', ['حمض', 'قاعدة', 'متعادل', 'pH']],
    ['رتّب الأملاح في الخزانة: هل كل ملح حمضي أم قاعدي أم متعادل؟', 'صنّف الأملاح في خزانة الأملاح: حمضي أو قاعدي أو متعادل.', 'نوع الملح يعتمد على قوة الحمض والقاعدة اللذين صنعاه.', ['ملح', 'حمض', 'قاعدة', 'متعادل']],
    ['جاء الزعيم «الحمض الأعظم»! استعمل وضع القاعدة، واكسر درعه من المحطات المضيئة، ثم التقط البلورة.', 'اهزم الحمض الأعظم: وضع القاعدة يؤذيه، واكسر دروعه في محطات الإضعاف.', 'القاعدة تعادل الحمض، لذلك هي سلاحك ضده.', ['حمض', 'قاعدة', 'بلورة']],
    ['شغّل المفاعل واجعل التفاعل أسرع حتى يصل العدّاد إلى 80 قبل انتهاء الوقت.', 'مختبر سرعة التفاعلات: فعّل العوامل التي ترفع السرعة إلى 80.', 'التفاعل يسرع عندما تتصادم الجسيمات أكثر وبطاقة أكبر: بالتسخين وزيادة التركيز والعامل المساعد.', ['سرعة التفاعل']],
    ['انظر إلى رسم الطاقة وحدّد الأسهم الصحيحة.', 'اقرأ منحنى الطاقة: حدّد طاقة التنشيط وΔH.', 'منحنى الطاقة يرسم «التلة» التي يصعدها التفاعل قبل أن يكتمل.', ['طاقة التنشيط', 'ΔH']],
    ['الزعيم «المثبّط» يبطئك! اقفز فوق الشعاع الدوّار وابتعد عن الهالة، ثم التقط البلورة.', 'اهزم المثبّط: اقفز فوق الشعاع الدوّار وتجنّب هالة الإبطاء.', 'المثبّط في الكيمياء يبطئ التفاعل، وهنا يبطئ حركتك.', ['مثبّط', 'بلورة']],
    ['افتح بوابة الاتزان: غيّر الظروف حتى يتحرك التفاعل نحو النواتج.', 'افتح بوابة الاتزان: أزِح الاتزان نحو النواتج.', 'حسب قاعدة لوشاتلييه، التفاعل يتحرك ليقاوم أي تغيير نفعله.', ['اتزان', 'لوشاتلييه']],
    ['استعمل الحاسبة في مختبر الاتزان لتجد الرقم Kc.', 'احسب ثابت الاتزان Kc في مختبر الاتزان.', 'Kc يقارن كمية النواتج بالمتفاعلات عند الاتزان.', ['Kc', 'اتزان']],
    ['الزعيم يطلق موجات ضغط! اقفز فوقها في الوقت المناسب، ثم التقط البلورة.', 'اهزم حارس لوشاتلييه: اقفز فوق موجات الضغط.', 'تغيير الضغط يحرّك الاتزان، وهنا يتحول إلى موجات تقفز فوقها.', ['لوشاتلييه', 'بلورة']],
    ['اجمع كرات الذرات (C و H و O) بالعدد المطلوب، ثم ضعها في آلة الجزيئات.', 'اصنع جزيئين في آلة الجزيئات: اجمع ذرات C وH وO بالعدد المطلوب.', 'كل جزيء له عدد محدد من الذرات، مثل الماء: ذرتا هيدروجين وذرة أكسجين.', ['ذرة', 'جزيء']],
    ['أجب عن سؤالين صحيحين في محطة المجموعات.', 'أجب إجابتين صحيحتين في محطة المجموعات الوظيفية.', 'المجموعة الوظيفية تحدد عائلة المركّب العضوي وخصائصه.', ['المجموعات الوظيفية']],
    ['الزعيم «البوليمر العملاق» طويل مثل السلسلة! اضرب رأسه، ثم التقط البلورة.', 'اهزم البوليمر العملاق: الرأس نقطة الضعف.', 'البوليمر سلسلة طويلة من وحدات صغيرة مكررة.', ['بوليمر', 'بلورة']],
    ['شغّل البطارية الكيميائية: اختر الفلزين والمحلولين الصحيحين.', 'شغّل الخلية الجلفانية في مختبر الخلايا الكهروكيميائية.', 'في الخلية الجلفانية تنتقل الإلكترونات من فلز لآخر فتنتج كهرباء.', ['الخلية الجلفانية', 'إلكترون']],
    ['استعمل الكهرباء لتفكيك المادة المنصهرة إلى عناصرها.', 'حلّل المصهور كهربائياً في خلية التحليل.', 'الكهرباء تعطي الطاقة اللازمة لتفكيك المركّب.', ['التحليل الكهربائي']],
    ['زعيم العاصفة يرمي صواعق! راقب الدوائر على الأرض وابتعد عنها، ثم التقط البلورة.', 'اهزم عاصفة الإلكترونات: راقب دوائر الصواعق.', 'الصواعق حركة إلكترونات كثيرة دفعة واحدة.', ['إلكترون', 'بلورة']],
    ['فعّل المفاتيح الثلاثة في المختبر المركزي.', 'فعّل مفاتيح المفاعل الثلاثة في المختبر المركزي.', 'كل مفتاح يحتاج ما تعلمته في المختبرات السابقة.', []],
    ['المواجهة الأخيرة: اهزم الخيميائي المظلم بكل ما تعلمته!', 'اهزم الخيميائي المظلم.', 'الخيميائي يستعمل كل أفكار المختبرات، فراجع ما تعلمته.', ['بلورة']]
  ];

  /* في كل الصفوف غير «توجيهي كيمياء» تصبح الألغاز التخصصية بوابات أسئلة من بنك الصف (grades.js) */
  var GATE = { 0: 'باب المختبر', 2: 'خزانة الأسئلة', 5: 'شاشة الطاقة', 7: 'مفاعل الاتزان', 8: 'حاسوب المختبر', 10: 'آلة الجزيئات', 13: 'محطة الكهرباء', 14: 'فرن المصاهير' };
  var gateOn = function (i) { return !!(JG.GRADE && JG.GRADE.active) && GATE[i] != null; };
  var gateGoal = function (i) { return i === 10 ? 'أجب في «آلة الجزيئات» مرتين: كل مرة سؤال من أسئلة صفّك.' : 'افتح «' + GATE[i] + '»: أجب عن سؤال من أسئلة صفّك.'; };
  var GATE_WHY = 'هذه بوابة أسئلة: كل سؤال من دروس صفّك في موقع VLab. أجب لتفتح الطريق وتجمع نقاطاً.';

  /* ---------- الخطوة التالية بالضبط (حسب حالة اللعبة) ---------- */
  function nextStep(i) {
    var P = G.player || {}, c = P.carry, near = G.curInter;
    if (G.boss && G.boss.alive) return G.boss.shield ? 'درع الزعيم مرفوع: اذهب لمحطة الإضعاف المضيئة (اتبع السهم) واضغط ' + KEY('E') + ' وأجب.' : 'الدرع انكسر! اضربه بـ ' + KEY('J') + '. بدّل نوع الطلقة بـ ' + KEY('SW') + ' إذا لم تؤثر.';
    if (near) return 'أنت قريب من: «' + esc(stripTags(near.name())) + '» — اضغط ' + KEY('E') + '.';
    var pz = JG.LABS && JG.LABS.pending && JG.LABS.pending(); if (pz) return 'اذهب إلى جهاز لغز بوابة «' + pz.n + '» (اتبع السهم الذهبي) واضغط ' + KEY('E') + ' وحلّ اللغز.';
    if (gateOn(i)) return 'اذهب إلى «' + GATE[i] + '» (اتبع السهم الذهبي) واضغط ' + KEY('E') + '، ثم اقرأ السؤال واختر إجابة.';
    if (i === 0) return c && c.ind ? 'معك قارورة ' + esc(c.name || '') + '. اذهب إلى الباب (اتبع السهم) واضغط ' + KEY('E') + ' لتضعها في محلول الباب.' : 'اذهب إلى رف القوارير الملوّنة (اتبع السهم) واضغط ' + KEY('E') + ' لتأخذ قارورة.';
    if (i === 1) return c && c.kind === 'barrel' ? 'معك ' + esc(c.name || 'برميل') + '. اذهب إلى صمام الحوض واضغط ' + KEY('E') + ' لتسكبه.' : 'اذهب إلى البراميل (اتبع السهم) واضغط ' + KEY('E') + ' لتحمل برميل قاعدة.';
    if (i === 10) return 'اجمع الكرات الملوّنة على الأرض بالمشي فوقها، ثم اذهب إلى الآلة واضغط ' + KEY('E') + '.';
    return 'اتبع السهم الذهبي حتى تصل، ثم اضغط ' + KEY('E') + '.';
  }
  function stripTags(s) { return String(s || '').replace(/<[^>]+>/g, ''); }
  function curIdx() { try { var L = G.missionList(); for (var k = 0; k < L.length; k++) if (L[k].cur) return { i: k, n: L.length, t: L[k].t, d: L[k].d }; return { i: L.length, n: L.length }; } catch (e) { return null; } }

  /* ---------- البطاقة ---------- */
  var box = null, open = ls('jg_coach_min') !== '1', lastHTML = '';
  function css() {
    if (document.getElementById('jgCoachCss')) return;
    var s = document.createElement('style'); s.id = 'jgCoachCss';
    s.textContent = '#jgCoach{position:fixed;z-index:29;left:max(10px,env(safe-area-inset-left));bottom:84px;width:min(360px,calc(100vw - 20px));direction:rtl;background:rgba(15,23,42,.88);color:#fff;border:1px solid rgba(250,204,21,.55);border-radius:16px;padding:10px 12px;font-size:14.5px;line-height:1.7;box-shadow:0 8px 30px rgba(0,0,0,.45);backdrop-filter:blur(6px)}' +
      '#jgCoach .hd{display:flex;align-items:center;gap:8px;font-weight:700;color:#fde047;font-size:13px}#jgCoach .hd .sp{flex:1}#jgCoach .bar{height:5px;background:rgba(255,255,255,.15);border-radius:9px;overflow:hidden;margin:4px 0 6px}#jgCoach .bar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#fde047)}' +
      '#jgCoach .goal{font-size:15.5px;font-weight:700}#jgCoach .now{margin-top:6px;background:rgba(34,211,238,.12);border-right:3px solid #22d3ee;padding:5px 8px;border-radius:8px}#jgCoach .now b{color:#67e8f9}' +
      '#jgCoach .dir{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px;opacity:.95}#jgCoach .arr{display:inline-block;width:26px;height:26px;border-radius:50%;background:#fde047;color:#111;text-align:center;line-height:26px;font-size:16px;transition:transform .2s}' +
      '#jgCoach .btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:9px;padding:2px 9px;cursor:pointer;font-size:12.5px}#jgCoach kbd{background:#fff;color:#111;border-radius:5px;padding:0 5px;font-size:12px}' +
      '#jgCoach .terms{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}#jgCoach .terms span{background:rgba(250,204,21,.18);border:1px solid rgba(250,204,21,.5);border-radius:999px;padding:0 8px;font-size:12.5px;cursor:pointer}' +
      '#jgCoachMini{position:fixed;z-index:29;left:max(10px,env(safe-area-inset-left));bottom:84px;background:#fde047;color:#111;border:0;border-radius:999px;padding:7px 12px;font-weight:700;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.4)}' +
      '.jgMeet{position:fixed;z-index:41;left:50%;top:24%;transform:translateX(-50%);width:min(420px,92vw);direction:rtl;background:#0f172a;color:#fff;border:2px solid #fde047;border-radius:16px;padding:14px 16px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.6);font-size:15.5px;line-height:1.8}.jgMeet .ic{font-size:40px}.jgMeet button{margin-top:8px;background:#fde047;color:#111;border:0;border-radius:10px;padding:6px 18px;font-weight:700;cursor:pointer}' +
      'body.touch-on #jgCoach,body.touch-on #jgCoachMini{top:190px;bottom:auto}' +
      '@media (max-width:640px){#jgCoach{top:max(84px,calc(env(safe-area-inset-top) + 74px));bottom:auto;left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right));width:auto;font-size:13px;padding:7px 10px;line-height:1.6}#jgCoach .goal{font-size:13.5px}#jgCoach .bar{margin:3px 0 4px}#jgCoach .now{margin-top:4px;padding:4px 7px}#jgCoach .dir{margin-top:4px}#jgCoach .terms{margin-top:4px}body.jgCoachOn #obj{display:none}body.jgCoachOn.touch-on #atom{top:auto;bottom:250px}#jgCoachMini{top:max(84px,calc(env(safe-area-inset-top) + 74px));bottom:auto}.jgMeet{top:auto;bottom:250px}}';
    document.head.appendChild(s);
  }
  function render() {
    if (G.mode !== 'play') { hide(); return; }
    css(); var ci = curIdx(); if (!ci) return;
    if (!open) { hide(true); mini(true); return; } mini(false);
    if (!box) { box = document.createElement('div'); box.id = 'jgCoach'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box);
      box.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); box.addEventListener('click', onClick); }
    box.hidden = false; document.body.classList.add('jgCoachOn');
    var b = band(), done = ci.i >= ci.n, m = M[ci.i] || null, goal, terms = [];
    if (done) goal = 'أنهيتَ كل المهام! 🎉 استكشف المختبر، واجمع النقاط، وتحدَّ زملاءك.';
    else if (gateOn(ci.i)) goal = esc(gateGoal(ci.i));
    else if (m) { goal = b === 'top' ? esc(ci.t) : esc(b === 'kid' ? m[0] : m[1]); terms = m[3] || []; }
    else goal = esc(ci.t || '');
    var now = done ? 'افتح 🏆 لترى ترتيبك، أو العب مع زملائك من «اللعب الجماعي».' : nextStep(ci.i);
    var dist = dirInfo();
    var html = '<div class="hd"><span>🧭 مرشد المهمة</span><span class="sp">' + (done ? '' : 'المهمة ' + (ci.i + 1) + ' من ' + ci.n) + '</span><button class="btn" data-a="why" aria-label="ليش؟ اشرح لي">📖 ليش؟</button><button class="btn" data-a="min" aria-label="تصغير">—</button></div>' +
      '<div class="bar"><i style="width:' + Math.round(100 * Math.min(ci.i, ci.n) / ci.n) + '%"></i></div>' +
      '<div class="goal">🎯 ' + goal + '</div><div class="now"><b>▶ الآن:</b> ' + now + '</div>' +
      (dist ? '<div class="dir"><span class="arr" style="transform:rotate(' + dist.deg + 'deg)">⬆</span><span>الهدف ' + dist.word + ' — على بعد ' + dist.m + ' خطوة</span></div>' : '') +
      (terms.length ? '<div class="terms">' + terms.map(function (t) { return '<span data-t="' + esc(t) + '">❔ ' + esc(t) + '</span>'; }).join('') + '</div>' : '');
    if (html !== lastHTML) { box.innerHTML = html; lastHTML = html; }
  }
  function dirInfo() {
    var P = G.player, T = G.target; if (!P || !T || !G.cam) return null;
    var ci = curIdx(); if (ci && ci.i === 1 && !(P.carry && P.carry.kind === 'barrel')) { var best = null, bd = 1e9; (G.inter || []).forEach(function (o) { if (o.kind === 'barrel' && (!o.can || o.can())) { var dd = Math.hypot(o.x - P.pos[0], o.z - P.pos[2]); if (dd < bd) { bd = dd; best = [o.x, o.z]; } } }); if (best) T = best; }
    var dx = T[0] - P.pos[0], dz = T[1] - P.pos[2], d = Math.hypot(dx, dz); if (d < 1.6) return null;
    var ang = Math.atan2(dx, dz) - G.cam.yaw; ang = Math.atan2(Math.sin(ang), Math.cos(ang));
    var deg = Math.round(-ang * 180 / Math.PI), a = Math.abs(deg);
    var word = a < 25 ? 'أمامك' : a > 155 ? 'خلفك — استدر' : deg > 0 ? (a < 90 ? 'أمامك إلى اليمين' : 'خلفك إلى اليمين') : (a < 90 ? 'أمامك إلى اليسار' : 'خلفك إلى اليسار');
    return { deg: deg, m: Math.round(d), word: word };
  }
  function onClick(e) {
    var a = e.target.closest('[data-a]'), t = e.target.closest('[data-t]');
    if (t) { meet('❔', t.getAttribute('data-t'), TERMS[t.getAttribute('data-t')] || ''); return; }
    if (!a) return; var k = a.getAttribute('data-a');
    if (k === 'min') { open = false; ls('jg_coach_min', '1'); render(); }
    else if (k === 'why') { var ci = curIdx(), m = ci && M[ci.i]; if (ci && gateOn(ci.i)) { meet('📖', 'ليش نفعل هذا؟', esc(GATE_WHY)); return; } if (m) meet('📖', 'ليش نفعل هذا؟', m[2] + (m[3] && m[3].length ? '<br><br>' + m[3].map(function (w) { return '<b>' + esc(w) + ':</b> ' + esc(TERMS[w] || ''); }).join('<br>') : '')); }
  }
  function hide(keepMini) { if (box) box.hidden = true; document.body.classList.remove('jgCoachOn'); if (!keepMini) mini(false); }
  function mini(show) {
    var b = document.getElementById('jgCoachMini');
    if (show && G.mode === 'play') { if (!b) { b = document.createElement('button'); b.id = 'jgCoachMini'; b.type = 'button'; b.textContent = '🧭 ماذا أفعل الآن؟'; b.onclick = function (e) { e.stopPropagation(); open = true; ls('jg_coach_min', '0'); render(); }; b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); document.body.appendChild(b); } b.hidden = false; }
    else if (b) b.hidden = true;
  }

  /* ---------- أول لقاء بالأشياء ---------- */
  var MEET = {
    door: ['🚪', 'هذا باب مختبر', 'الباب مقفل. يفتح عندما تحل التحدي العلمي المكتوب عليه. اقترب واضغط ' + 'E' + '.'],
    station: ['💡', 'محطة معرفة', 'تقترب منها وتضغط زر التفاعل، فيظهر سؤال. الإجابة الصحيحة تعطيك نقاطاً، وفي معركة الزعيم تكسر درعه.'],
    barrel: ['🛢️', 'برميل', 'تقدر تحمله وتنقله. وأنت تحمل شيئاً لا تستطيع الإطلاق حتى تضعه.'],
    valve: ['🚰', 'صمام الحوض', 'اسكب فيه ما تحمله من براميل.'],
    rack: ['🧪', 'رف القوارير', 'كل قارورة كاشف بلون مختلف. خذ واحدة واستعملها عند الباب.'],
    machine: ['⚙️', 'آلة', 'تحتاج مواد أو إجابات صحيحة لتعمل. اقرأ ما تطلبه فوقها.'],
    foe: ['👾', 'وحش المختبر', 'يقترب ويضربك فتنقص طاقتك. أطلق عليه، وبدّل بين الحمض والقاعدة إذا لم يتأثر.'],
    crystal: ['💎', 'بلورة المعرفة', 'تظهر بعد هزيمة الزعيم. امشِ إليها لتأخذها، فيفتح الطريق إلى المختبر التالي.'],
    energy: ['🧃', 'قارورة طاقة', 'امشِ فوقها لتملأ شريط الطاقة أعلى الشاشة.'],
    coin: ['🪙', 'عملة نقاط', 'امشِ فوقها لتجمع نقاطاً إضافية.'],
    atom: ['⚛️', 'كرة ذرة', 'امشِ فوقها لتجمعها. تحتاجها لتركيب الجزيئات في الآلة.'],
    card: ['📘', 'بطاقة معلومة', 'امشِ إليها لتقرأ معلومة علمية مفيدة للمهمة.']
  };
  var shown = {}; try { shown = JSON.parse(ls('jg_meet') || '{}') || {}; } catch (e) {}
  var meetOpen = false;
  function meet(ic, title, body, key) {
    if (meetOpen) return; meetOpen = true;
    var d = document.createElement('div'); d.className = 'jgMeet'; d.setAttribute('role', 'dialog');
    d.innerHTML = '<div class="ic">' + ic + '</div><b style="font-size:17px">' + esc(title) + '</b><div style="margin-top:4px">' + body + '</div><button type="button">فهمت ✓</button>';
    var bye = function () { meetOpen = false; if (d.parentNode) d.parentNode.removeChild(d); };
    d.querySelector('button').onclick = bye; d.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    document.body.appendChild(d); setTimeout(bye, key ? 9000 : 15000);
  }
  var playT = 0;
  function firstMeet(kind) {
    if (playT < 40 || !MEET[kind] || shown[kind] || meetOpen || (U && U.open)) return;
    shown[kind] = 1; ls('jg_meet', JSON.stringify(shown));
    var m = MEET[kind]; meet(m[0], m[1], m[2].replace('E', touch() ? 'زر ✋' : 'E'), kind);
  }
  function scanMeet() {
    var P = G.player; if (!P) return;
    if (G.curInter) { var k = G.curInter.kind; k = { bottle: 'rack', shelf: 'rack', ind: 'rack', console: 'machine', lever: 'machine', 'switch': 'machine' }[k] || k; firstMeet(k); }
    var px = P.pos[0], pz = P.pos[2];
    (E.foes || []).some(function (f) { if (!f.dead && Math.hypot(f.x - px, f.z - pz) < 9) { firstMeet('foe'); return true; } });
    (E.picks || []).some(function (p) { if (!p.taken && MEET[p.kind] && Math.hypot(p.x - px, p.z - pz) < 5) { firstMeet(p.kind); return true; } });
  }

  /* تلميح زر التفاعل يناسب الجهاز (اللمس: ✋ بدل E) */
  if (U && U.prompt && !U.__coachPrompt) { U.__coachPrompt = 1; var bp = U.prompt; U.prompt = function (t, x, y) { bp.apply(this, arguments); if (t && touch()) { var p = document.getElementById('prompt'); if (p) { var k = p.querySelector('kbd'); if (k) k.textContent = '✋'; } } }; }

  /* ---------- «كيف أستعمل هذه الشاشة؟» فوق كل لغز (طريقة الاستعمال فقط، بلا إجابات) ---------- */
  var HOW = [
    [/باب الدليل|محطة الحموض والقواعد/, 'كل كاشف جرّبته يظهر لونه هنا. إذا لم يكفِك كاشف واحد ارجع إلى الرف وجرّب آخر، ثم اختر: حمضي أو قاعدي أو متعادل.'],
    [/الأملاح/, 'لكل ملح ثلاثة أزرار: حمضي، قاعدي، متعادل. اختر لكل ملح ثم اضغط «تحقق». الخطأ يرجع وحده لتعيد اختياره.'],
    [/منحنى الطاقة/, 'اقرأ الرسم من اليسار إلى اليمين: البداية المتفاعلات، والقمة في الوسط، والنهاية النواتج. ثم اختر الإجابة.'],
    [/لوتشاتلييه|بوابة الاتزان/, 'كل زر مؤثر واحد (تركيز أو ضغط أو حرارة). تحتاج مؤثرين صحيحين حتى يمتلئ خزان النواتج وتفتح البوابة.'],
    [/ثابت الاتزان|Kc/, 'استعمل المعادلة والتراكيز المعروضة لحساب Kc، ثم أدخل جوابك وتحقق.'],
    [/آلة الجزيئات/, 'الآلة تطلب جزيئاً. عدّ الذرات المطلوبة (C وH وO) وقارنها بما في حقيبتك. إذا نقصك شيء اخرج واجمع الكرات.'],
    [/الجلفانية/, 'اختر فلزاً للمصعد (−) وآخر للمهبط (+)، فيظهر الجهد في الوسط. يجب أن يصل إلى الرقم المطلوب، ثم اضغط «شغّل الخلية».'],
    [/التحليل الكهربائي|خلية التحليل/, 'اقرأ ما يطلبه الجهاز عن كل قطب، واختر جوابك، ثم تحقق. الخطأ يعطيك تلميحاً وتعيد المحاولة.'],
    [/محطة الإضعاف/, 'أجب إجابة صحيحة لتكسر جزءاً من درع الزعيم. بعد كسر الدرع كله، أطلق عليه.'],
    [/مفتاح المفاعل/, 'كل مفتاح سؤال من مختبر سابق. الإجابة الصحيحة تشعل المفتاح.'],
    [/محطة|مراجعة|مكتبة/, 'اقرأ السؤال واختر إجابة واحدة. إذا أخطأت تساعدك «ذرّة» بتلميح، وتقدر تحاول مرة أخرى.']
  ];
  if (U && U.modal && !U.__coachModal) { U.__coachModal = 1; var bm = U.modal; U.modal = function (o) {
    var r = bm.apply(this, arguments);
    try { var m = document.getElementById('modal'), old = document.getElementById('jgHow'); if (old) old.remove();
      var t = String(o && o.title || ''), h = null; for (var k = 0; k < HOW.length; k++) if (HOW[k][0].test(t)) { h = HOW[k][1]; break; }
      if (h && m) { var d = document.createElement('div'); d.id = 'jgHow'; d.setAttribute('style', 'direction:rtl;margin:6px 12px 0;background:rgba(34,211,238,.12);border:1px dashed #22d3ee;border-radius:10px;padding:5px 10px;font-size:13px;line-height:1.7;color:inherit'); d.innerHTML = '<b style="color:#22d3ee">🛈 كيف أستعمل هذه الشاشة؟</b> ' + esc(h);
        var b = m.querySelector('.mbody'); if (b && b.parentNode) b.parentNode.insertBefore(d, b); } } catch (e) {}
    return r; }; }

  /* في وضع بوابات الأسئلة لا حاجة لقارورة الكاشف: السهم يشير إلى الباب مباشرة */
  if (G.updObjective && !G.__coachObj) { G.__coachObj = 1; var bo = G.updObjective; G.updObjective = function () { var r = bo.apply(this, arguments); try { var ci = curIdx(); if (ci && ci.i === 0 && gateOn(0) && G.d1 && G.save.flags.pg_d1) G.target = [G.d1.x + 2.3, G.d1.z]; } catch (e) {} return r; }; }
  if (JG.Atom && JG.Atom.say && !JG.Atom.__coach) { JG.Atom.__coach = 1; var bs = JG.Atom.say; JG.Atom.say = function (txt, kind) {
    if (gateOn(0) && /خذ كاشف/.test(String(txt || '')) && /مهمتك الأولى/.test(String(txt))) txt = 'مرحباً! أنا ذرّة، مساعدتك في المختبر. ' + (touch() ? 'تحرّك بالعصا، واقفز بزر القفز.' : 'تحرّك بـ WASD، واقفز بالمسافة.') + ' مهمتك الأولى: اتبع السهم الذهبي إلى باب المختبر، واضغط ' + (touch() ? 'زر ✋' : 'E') + '، وأجب عن السؤال ليفتح.';
    return bs.call(this, txt, kind); }; }

  /* عصا التحرك ظاهرة دائماً على شاشات اللمس (كانت تظهر فقط بعد اللمس، فلا يعرف الطالب كيف يتحرك) */
  (function () {
    var st = document.createElement('style'); st.id = 'jgJoyHint';
    st.textContent = 'body.touch-on #joyB:not(.on){display:block;left:26px!important;left:max(26px,env(safe-area-inset-left))!important;top:auto!important;bottom:60px;bottom:max(60px,env(safe-area-inset-bottom));opacity:.6}' +
      'body.touch-on #joyB:not(.on)::after{content:"اسحب هنا للتحرك";position:absolute;left:50%;top:-26px;transform:translateX(-50%);white-space:nowrap;font:700 13px system-ui,sans-serif;color:#fff;text-shadow:0 1px 3px #000;direction:rtl}' +
      'body.touch-on.jgMoved #joyB:not(.on)::after{display:none}';
    document.head.appendChild(st);
    var z = document.getElementById('joyZ'); if (z) z.addEventListener(window.PointerEvent ? 'pointerdown' : 'touchstart', function () { document.body.classList.add('jgMoved'); }, { passive: true });
  })();
  /* متصفحات قديمة (شاشات السيارات وأجهزة قديمة) بلا Pointer Events: نحوّل اللمس إلى pointer */
  if (!window.PointerEvent) {
    var mk = function (type, t, target) { var ev; try { ev = new Event(type, { bubbles: true, cancelable: true }); } catch (e) { ev = document.createEvent('Event'); ev.initEvent(type, true, true); }
      ev.pointerId = t.identifier; ev.clientX = t.clientX; ev.clientY = t.clientY; ev.pointerType = 'touch'; ev.button = 0; ev.isPrimary = true; target.dispatchEvent(ev); return ev; };
    ['joyZ', 'tbJump', 'tbAct', 'tbFire', 'tbSwap', 'tbRun', 'tbBoost', 'tbShield', 'cv'].forEach(function (id) {
      var el = document.getElementById(id) || (id === 'cv' ? document.querySelector('canvas') : null); if (!el) return;
      el.addEventListener('touchstart', function (e) { for (var i = 0; i < e.changedTouches.length; i++) mk('pointerdown', e.changedTouches[i], el); e.preventDefault(); }, { passive: false });
      el.addEventListener('touchmove', function (e) { for (var i = 0; i < e.changedTouches.length; i++) mk('pointermove', e.changedTouches[i], el); e.preventDefault(); }, { passive: false });
      var end = function (e) { for (var i = 0; i < e.changedTouches.length; i++) mk('pointerup', e.changedTouches[i], el); };
      el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    });
  }

  /* ---------- الحلقة ---------- */
  (function tick() { try { render(); if (G.mode === 'play') playT++; else playT = 0; if (G.mode === 'play' && !(U && U.open)) scanMeet(); } catch (e) {} setTimeout(tick, 300); })();
  JG.COACH = { render: render, meet: meet, terms: TERMS, missions: M };
})();
