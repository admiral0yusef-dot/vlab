/* ============================================================
   JG Explore — ساحات الاستكشاف المفتوحة: حديقة الاكتشاف وقبة الفضاء
   في كل ساحة 3 اكتشافات (معلومة ثم سؤال)، ومكافأة عند إكمالها
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.Puz || !JG.World) return;
  var G = JG.G, U = JG.UI, W = JG.World, Z = JG.Puz, A = JG.Audio;
  var D = {
    garden: { n: 'حديقة الاكتشاف', col: '#22c55e', list: [
      { t: 'ورقة النبات', i: '🍃', f: 'يصنع النبات الأخضر غذاءه بالبناء الضوئي: يأخذ ثاني أكسيد الكربون والماء، وبمساعدة ضوء الشمس ينتج سكر الغلوكوز ويطلق الأكسجين.', q: 'أي غاز يأخذه النبات من الهواء في البناء الضوئي؟', o: ['ثاني أكسيد الكربون', 'النيتروجين', 'الهيليوم'] },
      { t: 'الخلية', i: '🔬', f: 'الخلية وحدة بناء الكائن الحي. وللخلية النباتية جدار خلوي وبلاستيدات خضراء لا توجد في الخلية الحيوانية.', q: 'أي تركيب يوجد في الخلية النباتية ولا يوجد في الحيوانية؟', o: ['الجدار الخلوي', 'النواة', 'الغشاء الخلوي'] },
      { t: 'دورة الماء', i: '💧', f: 'تبخّر الشمس ماء البحار، ثم يبرد بخار الماء في الأعلى ويتكاثف فيكوّن الغيوم، ويعود إلى الأرض هطلاً.', q: 'ماذا تسمى عملية تحوّل بخار الماء إلى قطرات ماء؟', o: ['التكاثف', 'التبخر', 'الانصهار'] }
    ] },
    space: { n: 'قبة الفضاء', col: '#818cf8', list: [
      { t: 'الشمس', i: '☀️', f: 'الشمس نجم، وهي أقرب النجوم إلى الأرض، ويصلنا ضوؤها في نحو 8 دقائق.', q: 'ما الشمس؟', o: ['نجم', 'كوكب', 'قمر'] },
      { t: 'القمر', i: '🌙', f: 'القمر لا يُصدر ضوءاً من نفسه، بل نراه لأنه يعكس ضوء الشمس.', q: 'لماذا نرى القمر مضيئاً؟', o: ['لأنه يعكس ضوء الشمس', 'لأنه مشتعل', 'لأنه نجم صغير'] },
      { t: 'دوران الأرض', i: '🌍', f: 'تدور الأرض حول محورها مرة كل يوم تقريباً فيتعاقب الليل والنهار، وتدور حول الشمس مرة كل سنة تقريباً.', q: 'ما سبب تعاقب الليل والنهار؟', o: ['دوران الأرض حول محورها', 'دوران الأرض حول الشمس', 'دوران القمر حول الأرض'] }
    ] }
  };
  function found() { return G.save.flags.explore || (G.save.flags.explore = {}); }
  function ask(rid, k) {
    var R = D[rid], it = R.list[k], key = rid + k;
    U.modal({ title: it.t, icon: it.i, render: function (el, close) {
      el.innerHTML = '<div class="pz-q">' + it.f + '</div><button type="button" class="pz-go" id="exGo">اختبر نفسي ←</button>';
      el.querySelector('#exGo').onclick = function () {
        close();
        var q = { id: 'ex-' + key, question: it.q, options: it.o.slice(), answer: 0, explanation: it.f, difficulty: 1, skill: 'فهم', lesson: R.n, lessonId: 'explore' };
        Z.mcq(G, { q: q, retry: false, title: it.t, icon: it.i, okText: 'متابعة الاستكشاف ←' }, function (ok) {
          if (!ok || G.save.exdone && G.save.exdone[key]) return;
          (G.save.exdone || (G.save.exdone = {}))[key] = 1; found()[key] = 1;
          var all = R.list.every(function (_, j) { return G.save.exdone[rid + j]; });
          if (all) { G.addScore(500, 60); A.play('level'); U.banner('أكملت ' + R.n, '+500 نقطة', R.col); } else { G.addScore(120, 20); U.toast('🧭 اكتشاف جديد (+120)'); }
          G.persist();
        });
      };
    } });
  }
  var origSetup = G.setup;
  G.setup = function () {
    origSetup.apply(G, arguments);
    Object.keys(D).forEach(function (rid) {
      D[rid].list.forEach(function (it, k) {
        var p = W.at(rid, [.28, .5, .72][k], k === 1 ? .3 : .5);
        G.cols.push({ x0: p[0] - .65, z0: p[1] - .65, x1: p[0] + .65, z1: p[1] + .65, h: 1.2, top: true });
        G.inter.push({ id: 'ex_' + rid + k, kind: 'station', x: p[0], z: p[1], r: 1.9, rot: 0, col: D[rid].col, title: it.t, name: function () { return 'اكتشف: ' + it.t; }, can: function () { return true; }, act: function () { ask(rid, k); } });
      });
    });
  };
})();
