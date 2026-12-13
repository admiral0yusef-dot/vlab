if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { r = Math.min(typeof r === 'object' ? (r[0] || 0) : (r || 0), Math.abs(w) / 2, Math.abs(h) / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
}
const $ = id => document.getElementById(id), cx = $('cv').getContext('2d'), W = 640, H = 320;
/* === ترقية الرسوم الواقعية: استبدال الخلفيات الداكنة المسطحة بمشهد المختبر الواقعي (الأستاذ يوسف القاق) === */
(function () {
    try {
        const GP = CanvasGradient.prototype;
        if (!GP.__yq) {
            const ad = GP.addColorStop;
            GP.addColorStop = function (o, c) { (this.__st || (this.__st = [])).push(c); return ad.call(this, o, c); };
            GP.__yq = 1;
        }
    }
    catch (e) { }
    const lum = c => { if (typeof c !== 'string')
        return 1; let m = /^#([0-9a-f]{6})/i.exec(c), r, g, b, a = 1; if (m) {
        r = parseInt(m[1].slice(0, 2), 16);
        g = parseInt(m[1].slice(2, 4), 16);
        b = parseInt(m[1].slice(4, 6), 16);
    }
    else if (m = /^#([0-9a-f]{3})$/i.exec(c)) {
        r = parseInt(m[1][0] + m[1][0], 16);
        g = parseInt(m[1][1] + m[1][1], 16);
        b = parseInt(m[1][2] + m[1][2], 16);
    }
    else if (m = /rgba?\(([^)]+)\)/.exec(c)) {
        const q = m[1].split(',').map(parseFloat);
        r = q[0];
        g = q[1];
        b = q[2];
        a = q[3] == null ? 1 : q[3];
    }
    else
        return 1; if (a < .9)
        return 1; return (.2126 * r + .7152 * g + .0722 * b) / 255; };
    window.__yqDark = fs => { if (fs && typeof fs === 'object' && fs.__st && fs.__st.length) {
        return fs.__st.every(c => lum(c) < .28);
    } return lum(fs) < .22; };
    const F = cx.fillRect.bind(cx);
    let busy = 0;
    cx.fillRect = function (x, y, w, h) { if (!busy && x <= 1 && y <= 1 && w >= W - 2 && h >= H - 2 && window.YQART && !window.__yqNoBG && window.__yqDark(this.fillStyle)) {
        busy = 1;
        this.save();
        this.shadowBlur = 0;
        this.shadowOffsetY = 0;
        this.globalAlpha = 1;
        this.setTransform(this.getTransform());
        this.fillStyle = '#000';
        F(x, y, w, h);
        this.restore();
        busy = 0;
        return;
    } return F(x, y, w, h); };
})();
const SUB = { all: 'الكل', phys: '⚡ فيزياء', chem: '⚗️ كيمياء', bio: '🧬 أحياء', earth: '🌍 علوم الأرض' };
// الدليل: [الصف, المبحث, العنوان, نوع المحاكاة, قيم افتراضية]
const E = [
    [1, 'phys', 'يطفو أم يغرق؟', 'float', { d: 600 }], [1, 'bio', 'ماذا يحتاج النبات ليعيش؟', 'photo', { d: 10 }],
    [2, 'chem', 'حالات الماء الثلاث', 'states', { T: 20 }], [2, 'phys', 'الحرارة وحركة الجسيمات', 'states', { T: 60 }],
    [3, 'bio', 'الضوء والنبات', 'photo', { d: 20 }], [3, 'phys', 'الطفو في السوائل', 'float', { d: 1200 }],
    [4, 'phys', 'البندول وزمنه الدوري', 'pend', { L: 0.5 }], [4, 'chem', 'انصهار وتبخر المواد', 'states', { T: 100 }],
    [5, 'phys', 'الطفو وكثافة الأجسام', 'float', { d: 900 }], [5, 'phys', 'انكسار الضوء', 'refr', { a: 30, n: 1.33 }],
    [6, 'phys', 'حركة المقذوف', 'proj', { a: 45, v: 15 }], [6, 'bio', 'البناء الضوئي والضوء', 'photo', { d: 30 }],
    [7, 'chem', 'النظرية الحركية للجسيمات', 'states', { T: 120 }], [7, 'phys', 'البندول والجاذبية', 'pend', { L: 1, g: 9.8 }],
    [8, 'phys', 'قانون بويل', 'boyle', { V: 50 }], [8, 'phys', 'قاعدة أرخميدس', 'float', { d: 2700 }],
    [9, 'phys', 'قانون أوم', 'ohm', { V: 6, R: 10 }], [9, 'phys', 'انكسار الضوء وقانون سنيل', 'refr', { a: 50, n: 1.5 }], [9, 'bio', 'معدل البناء الضوئي', 'photo', { d: 8 }], [9, 'chem', 'الحموض والقواعد: معايرة', 'ph', { Vb: 10 }],
    [10, 'phys', 'المقذوفات', 'proj', { a: 30, v: 20 }], [10, 'phys', 'قانون أوم والمقاومة', 'ohm', { V: 12, R: 4 }], [10, 'chem', 'الغازات والضغط', 'boyle', { V: 30 }], [10, 'earth', 'نفاذية التربة (الكثافة والطفو)', 'float', { d: 1800 }],
    [11, 'chem', 'معايرة حمض قوي بقاعدة قوية', 'ph', { Vb: 24 }], [11, 'phys', 'المقذوف بزوايا مختلفة', 'proj', { a: 60, v: 25 }], [11, 'bio', 'الوراثة: مربع بانيت', 'pun', { p: 1, q: 1 }],
    [12, 'chem', 'منحنى المعايرة ونقطة التكافؤ', 'ph', { Vb: 25 }], [12, 'phys', 'البندول على كواكب مختلفة', 'pend', { L: 1, g: 3.7 }], [12, 'bio', 'تجارب مندل', 'pun', { p: 1, q: 2 }],
    [7, 'chem', 'الحموض والقواعد: مقياس pH والكواشف', 'acid', { p: 3 }], [7, 'phys', 'العدسات وتكوّن الصور', 'lens', { u: 30, f: 10 }], [7, 'phys', 'التوصيل على التسلسل والتوازي', 'circ', { n: 2, m: 0 }], [7, 'earth', 'أطوار القمر', 'moon', { d: 7 }],
    [8, 'phys', 'قانون هوك والنوابض', 'spring', { m: 200, k: 20 }], [8, 'phys', 'الموجات: التردد والطول الموجي', 'wave', { fq: 2, l: 2 }], [8, 'chem', 'تركيز المحاليل', 'mol', { m: 10, V: 500 }],
    [9, 'phys', 'المقاومة في التسلسل والتوازي', 'circ', { n: 3, m: 1 }], [9, 'chem', 'مقياس pH للمحاليل', 'acid', { p: 11 }], [9, 'chem', 'عوامل سرعة التفاعل الكيميائي', 'rate', { c: 1, T: 45 }],
    [10, 'chem', 'المولارية وتحضير المحاليل', 'mol', { m: 30, V: 250 }], [10, 'phys', 'العدسات وتكوّن الصور', 'lens', { u: 20, f: 10 }], [10, 'phys', 'الحث الكهرومغناطيسي (فاراداي)', 'faraday', { N: 200, s: 1.5 }], [10, 'earth', 'أطوار القمر والمد والجزر', 'moon', { d: 15 }],
    [11, 'phys', 'الحث الكهرومغناطيسي', 'faraday', { N: 400, s: 2 }], [11, 'phys', 'الموجات والصوت', 'wave', { fq: 5, l: 1 }], [11, 'chem', 'سرعة التفاعل والحرارة', 'rate', { c: 1.5, T: 60 }], [11, 'phys', 'قانون هوك وطاقة الوضع', 'spring', { m: 300, k: 50 }],
    [12, 'phys', 'النشاط الإشعاعي وعمر النصف', 'decay', { T: 8 }], [12, 'phys', 'العدسات الرقيقة', 'lens', { u: 35, f: 15 }], [12, 'chem', 'المحاليل والتركيز', 'mol', { m: 45, V: 800 }], [12, 'phys', 'الحث وتوليد التيار', 'faraday', { N: 500, s: 2.5 }],
    [1, 'bio', 'النبات يحتاج الماء', 'growth', { w: 60, l: 60 }], [1, 'phys', 'المغناطيس يجذب أم لا؟', 'magnet', { d: 3 }], [1, 'phys', 'كيف يتكوّن الظل؟', 'shadow', { o: 50 }], [1, 'earth', 'أنواع التربة وتسرب الماء', 'soil', { k: 1 }],
    [2, 'bio', 'النبات والماء والضوء', 'growth', { w: 80, l: 30 }], [2, 'phys', 'حجم الظل', 'shadow', { o: 20 }], [2, 'phys', 'الصوت واهتزازه', 'wave', { fq: 6, l: .8 }], [2, 'bio', 'الجسم والقلب والنشاط', 'heart', { a: 3 }],
    [3, 'earth', 'التربة: حصى ورمل وطين', 'soil', { k: 0 }], [3, 'phys', 'المغناطيس والمسافة', 'magnet', { d: 8 }], [3, 'bio', 'رحلة الغذاء في الجسم', 'digest', { p: 30 }], [3, 'chem', 'صودا الخبز والخل', 'react', { r: 0 }],
    [4, 'bio', 'القلب والدورة الدموية', 'heart', { a: 6 }], [4, 'earth', 'طبقات الأرض', 'layers', { d: 500 }], [4, 'phys', 'الاحتكاك والسطح المائل', 'ramp', { a: 25, u: .4 }], [4, 'bio', 'نمو النبات والضوء', 'growth', { w: 60, l: 100 }],
    [5, 'bio', 'الجهاز الهضمي', 'digest', { p: 60 }], [5, 'bio', 'الخلية تحت المجهر', 'micro', { t: 0, z: 10 }], [5, 'earth', 'نفاذية الطين', 'soil', { k: 3 }], [5, 'chem', 'التفاعل الكيميائي وتصاعد الغاز', 'react', { r: 1 }],
    [6, 'earth', 'الزلازل والموجات الزلزالية', 'quake', { d: 400 }], [6, 'bio', 'الخلية النباتية', 'micro', { t: 1, z: 40 }], [6, 'earth', 'باطن الأرض', 'layers', { d: 3000 }], [6, 'phys', 'السطح المائل', 'ramp', { a: 35, u: .2 }],
    [7, 'bio', 'المجهر: خلية نباتية', 'micro', { t: 1, z: 60 }], [7, 'bio', 'الجهاز الدوري والنبض', 'heart', { a: 8 }], [7, 'earth', 'الزلازل: موجتا P وS', 'quake', { d: 900 }], [7, 'chem', 'تفاعل الفلزات مع الحمض', 'react', { r: 2 }],
    [8, 'bio', 'الجهاز الهضمي والإنزيمات', 'digest', { p: 45 }], [8, 'bio', 'الأسموزية في الخلية', 'osmo', { s: .3 }], [8, 'earth', 'نفاذية الطمي', 'soil', { k: 2 }], [8, 'earth', 'الطبقات الداخلية للأرض', 'layers', { d: 4000 }], [8, 'chem', 'التعادل بين حمض وقاعدة', 'react', { r: 4 }],
    [9, 'bio', 'الخلية الحيوانية والمجهر', 'micro', { t: 0, z: 80 }], [9, 'bio', 'الانتشار والأسموزية', 'osmo', { s: 2 }], [9, 'bio', 'الدورة الدموية والجهد', 'heart', { a: 10 }], [9, 'earth', 'الزلازل وبعد المركز', 'quake', { d: 1500 }], [9, 'chem', 'النحاس والحمض: لا تفاعل', 'react', { r: 3 }],
    [10, 'bio', 'المجهر والخلية', 'micro', { t: 1, z: 100 }], [10, 'bio', 'الهضم الكيميائي', 'digest', { p: 70 }], [10, 'earth', 'التربة والمسامية', 'soil', { k: 1 }], [10, 'earth', 'القشرة والستار واللب', 'layers', { d: 6000 }],
    [11, 'bio', 'النقل عبر الغشاء الخلوي', 'osmo', { s: 1.5 }], [11, 'bio', 'عوامل نمو النبات', 'growth', { w: 40, l: 80 }], [11, 'bio', 'القلب والتحمل', 'heart', { a: 5 }],
    [12, 'bio', 'الخلية والمجهر', 'micro', { t: 0, z: 50 }], [12, 'earth', 'الزلازل وقياس الموجات', 'quake', { d: 1800 }],
    [10, 'bio', 'المفترس والفريسة', 'pred', { a: .6, b: .04 }], [11, 'bio', 'العلاقات في النظام البيئي', 'pred', { a: .8, b: .05 }], [12, 'bio', 'ديناميكية الجماعات', 'pred', { a: .4, b: .03 }], [9, 'bio', 'الحرارة ونشاط الخميرة', 'yeast', { T: 37 }], [10, 'bio', 'التنفس اللاهوائي في الخميرة', 'yeast', { T: 50 }], [8, 'bio', 'التنفس الخلوي', 'yeast', { T: 25 }],
    [6, 'phys', 'الحرارة النوعية', 'heat', { m: 1, s: 0, dT: 20 }], [8, 'phys', 'انتقال الحرارة والمواد', 'heat', { m: 2, s: 2, dT: 30 }], [10, 'phys', 'الطاقة الحرارية Q=mcΔT', 'heat', { m: .5, s: 1, dT: 50 }], [9, 'chem', 'قانون شارل', 'charles', { T: 100 }], [10, 'chem', 'الغازات والحرارة', 'charles', { T: -50 }], [11, 'chem', 'الحجم ودرجة الحرارة (شارل)', 'charles', { T: 150 }],
    [910, 'earth', 'خصائص المعادن الفيزيائية', 'mineral', { i: 2, k: 2 }], [910, 'earth', 'المسامية والنفاذية', 'soil', { k: 0 }], [910, 'earth', 'علاقة مياه الأمطار بالمياه الجوفية', 'soil', { k: 1 }],
    [910, 'phys', 'قياس الكثافة', 'dens', { m: 80, r: 2, l: 8 }], [910, 'phys', 'قانون هوك', 'spring', { m: 200, k: 20 }], [910, 'phys', 'القوة والحركة: أثر الاحتكاك', 'ramp', { a: 20, u: .5 }], [910, 'phys', 'العلاقة بين الشغل والطاقة', 'wepend', { h: 20, m: 50, M: 200, u: .3 }], [910, 'phys', 'الشغل والقدرة: صعود الدرج', 'stair', { m: 50, n: 20, t: 10 }], [910, 'phys', 'الكفاءة للمستوى المائل', 'incl', { a: 25, m: 500, u: .1, L: .8 }], [910, 'phys', 'قانون الرافعة', 'lever', { m1: 50, m2: 100, d1: 20, d2: 10 }],
    [910, 'chem', 'التفريغ الكهربائي والأشعة المهبطية', 'cathode', { V: 8, P: 2, B: 0 }], [910, 'chem', 'التحليل الكهربائي لمحلول كلوريد النحاس', 'elec', { V: 6, c: 1, t: 10 }], [910, 'chem', 'الخصائص الحمضية والقاعدية: مقياس pH', 'acid', { p: 2 }], [910, 'chem', 'قوة الحموض والقواعد', 'strength', { s: 0, c: .1 }], [910, 'chem', 'الرقم الهيدروجيني لمحاليل الأملاح', 'salt', { s: 0, c: .1 }], [910, 'chem', 'حمض HCl مع المغنيسيوم وكربونات الكالسيوم', 'react', { r: 1 }],
    [910, 'bio', 'أثر الحرارة في نمو عفن الخبز', 'mold', { T: 25, h: 70, l: 10, d: 5 }], [910, 'bio', 'أثر الضوء في اتجاه نمو النبات', 'photot', { a: 45, i: 60, d: 4 }], [910, 'bio', 'خلايا نباتية وحيوانية بالمجهر', 'micro', { t: 1, z: 40 }], [910, 'bio', 'أثر الحرارة في الانتشار', 'diffuse', { T: 40, t: 5 }], [910, 'bio', 'الكشف عن النشا', 'starch', { f: 1, d: 3 }], [910, 'bio', 'استهلاك البذور النابتة للأكسجين', 'oxy', { m: 20, t: 10, T: 25 }],
    [910, 'bio', 'نقل فصائل الدم والعامل الريزيسي (Rh)', 'blood', { d: 3, r: 0, x: 0, y: 1 }], [11, 'bio', 'التوافق بين فصائل الدم', 'blood', { d: 0, r: 1, x: 1, y: 0 }], [910, 'bio', 'البناء الضوئي والتنفس الخلوي: الآلية', 'ps', { L: 60, C: 50, T: 25 }], [11, 'bio', 'العوامل المحدّدة للبناء الضوئي', 'ps', { L: 20, C: 80, T: 30 }],
    [11, 'bio', 'الخلايا المناعية B وT والممرضات', 'imm', { p: 0, s: 0, h: 1 }], [12, 'bio', 'T القاتلة والخلايا المصابة بفيروس', 'imm', { p: 1, s: 0, h: 1 }],
    [11, 'bio', 'النيفرون: الامتصاص والطرح في الكلية', 'neph', { bp: 100, adh: 50, g: 100 }], [12, 'bio', 'وظيفة الكلية وهرمون ADH', 'neph', { bp: 120, adh: 90, g: 250 }],
    [8, 'bio', 'جسم الإنسان: مجسمات 3D للأعضاء', 'anat', { o: 3, a: 30, z: 1, sk: 1 }], [910, 'bio', 'تشريح الأعضاء الداخلية (3D)', 'anat', { o: 4, a: 60, z: 1.2, sk: 1 }],
    [910, 'bio', 'الانقسام الخلوي المتساوي (ميتوز)', 'div', { t: 0, s: 0, k: 2 }], [11, 'bio', 'الانقسام المنصّف (ميوز)', 'div', { t: 1, s: 0, k: 2 }], [12, 'bio', 'مقارنة الميتوز والميوز', 'div', { t: 1, s: 2, k: 3 }],
    [7, 'bio', 'وظائف عضيات الخلية الحيوانية', 'orgn', { t: 0, o: 2 }], [910, 'bio', 'عضيات الخلية النباتية ووظائفها', 'orgn', { t: 1, o: 9 }],
    [11, 'bio', 'الانتخاب الطبيعي لدارون', 'nat', { e: 80, p: 60, i: 10, g: 0 }], [12, 'bio', 'التكيّف والتطور بالانتخاب الطبيعي', 'nat', { e: 20, p: 80, i: 5, g: 5 }],
    [910, 'bio', 'الانشطار الثنائي في البكتيريا', 'fiss', { T: 37, n: 80, t: 60, N: 1 }], [12, 'bio', 'النمو الأسي للبكتيريا', 'fiss', { T: 30, n: 60, t: 180, N: 2 }],
    [11, 'chem', 'مبدأ لوتشاتلييه: العوامل المؤثرة في الاتزان', 'lech', { rx: 0, dT: 0, P: 1, aR: 0, aP: 0 }], [12, 'chem', 'التفاعلات المنعكسة: الأمامي والعكسي (N₂O₄ ⇌ 2NO₂)', 'lech', { rx: 0, dT: 30, P: 1, aR: 0, aP: 0 }], [12, 'chem', 'اتزان هابر لتصنيع الأمونيا', 'lech', { rx: 1, dT: 0, P: 4, aR: 0, aP: 0 }], [12, 'chem', 'لوتشاتلييه: تفاعل H₂ + I₂ (الضغط لا يؤثر)', 'lech', { rx: 2, dT: 0, P: 4, aR: 0, aP: 0 }],
    [10, 'chem', 'نموذج دالتون: الذرة كرة صلبة وقانون النسب', 'dalton', { c: 0, n: 3 }],
    [10, 'chem', 'تجربة طومسون: الأشعة المهبطية واكتشاف الإلكترون', 'thomson', { V: 3, E: 10, B: 0 }],
    [10, 'chem', 'تجربة رذرفورد: تشتت جسيمات ألفا بصفيحة الذهب', 'ruth', { E: 5, Z: 79, n: 120 }],
    [10, 'chem', 'نموذج بور: مستويات الطاقة وطيف الهيدروجين', 'bohr', { ni: 3, nf: 2, Z: 1 }],
    [10, 'chem', 'مكونات الذرة: البروتونات والنيوترونات والإلكترونات', 'atomparts', { Z: 6, N: 6, ch: 0 }],
    [10, 'phys', 'المتجهات: تحليل المتجه إلى مركّبتين', 'vcomp', { A: 8, th: 35 }],
    [10, 'phys', 'جمع المتجهات بالمركّبات وبزوايا مختلفة', 'vadd', { A: 8, tA: 20, B: 6, tB: 110 }],
    [10, 'phys', 'الضرب القياسي للمتجهات (النقطي)', 'vdot', { A: 8, B: 6, th: 50 }],
    [10, 'phys', 'الضرب الاتجاهي للمتجهات (الصليبي)', 'vcross', { A: 8, B: 6, th: 60, o: 0 }]
];
const gl = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];
let G = 0, SB = 'all', cur = null, vals = {}, P = [], t0 = 0;
const R = (k, l, a, b, s, d) => ({ k, l, a, b, s, d });
const S = {
    dalton: { c: [R('c', 'المركب (0 H₂O، 1 NH₃، 2 CH₄، 3 CO، 4 CO₂)', 0, 4, 1, 0), R('n', 'عدد الجزيئات', 1, 6, 1, 3)],
        f(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, EL = { H: ['#cbd5e1', 9, 1], C: ['#475569', 14, 12], N: ['#3b82f6', 13, 14], O: ['#ef4444', 13, 16] }, CP = [['الماء H₂O', { H: 2, O: 1 }, [['O', 0, -4], ['H', -15, 12], ['H', 15, 12]]], ['الأمونيا NH₃', { N: 1, H: 3 }, [['N', 0, -6], ['H', -18, 12], ['H', 0, 17], ['H', 18, 12]]], ['الميثان CH₄', { C: 1, H: 4 }, [['C', 0, 0], ['H', -17, -17], ['H', 17, -17], ['H', -17, 17], ['H', 17, 17]]], ['أول أكسيد الكربون CO', { C: 1, O: 1 }, [['C', -13, 0], ['O', 13, 0]]], ['ثاني أكسيد الكربون CO₂', { C: 1, O: 2 }, [['O', -27, 0], ['C', 0, 0], ['O', 27, 0]]]], c = CP[v.c | 0], n = v.n | 0;
            h.bg(W, H, '#0f172a', '#0a1226');
            h.T('ذرات منفصلة (كرات صلبة غير قابلة للتجزئة)', 170, 28, '#bff3ff', 11);
            let k = 0;
            const tot = [];
            Object.entries(c[1]).forEach(([s, q]) => { for (let i = 0; i < q * n; i++)
                tot.push(s); });
            tot.forEach((s, i) => { const col = i % 12, row = Math.floor(i / 12), x = 40 + col * 24 + Math.sin(T0 * 1.4 + i) * 3, y = 64 + row * 26 + Math.cos(T0 * 1.1 + i * 2) * 3; X.sphere(cx, x, y, EL[s][1] * .78, EL[s][0], s); });
            X.arrow(cx, 170, 112, 170, 138, '#fbbf24', 3);
            h.T('تتحد بنسب عددية بسيطة', 170, 126, '#fde68a', 10);
            h.T(`${n} جزيء من ${c[0]}`, 170, 150, '#bff3ff', 11);
            cx.fillStyle = 'rgba(255,255,255,.04)';
            cx.fillRect(14, 158, 312, 110);
            const cols = Math.min(3, n), rows = Math.ceil(n / cols);
            for (let i = 0; i < n; i++) {
                const mx = 60 + (i % cols) * 100 + (rows == 1 ? (3 - cols) * 50 : 0), my = 190 + Math.floor(i / cols) * 58;
                c[2].forEach(([s, dx, dy]) => X.sphere(cx, mx + dx * .95, my + dy * .95, EL[s][1] * .78, EL[s][0], s));
            }
            const masses = Object.entries(c[1]).map(([s, q]) => [s, q * EL[s][2]]);
            h.T(`نسبة الكتل: ${masses.map(m => m[0] + ' = ' + m[1]).join('  :  ')}`, 170, 286, '#86efac', 11);
            h.T(v.c >= 3 ? 'قانون النسب المتضاعفة: مع 12 g كربون، الأكسجين 16 g في CO و32 g في CO₂ (نسبة 1:2)' : 'قانون النسب الثابتة: لكل مركب نسبة كتلية ثابتة بين عناصره', 170, 306, '#fde68a', 9);
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(345, 18, 285, 300);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(345, 18, 285, 300);
            h.T('فرضيات دالتون (1803)', 487, 40, '#fde68a', 13);
            ['1. المادة تتكون من ذرات صغيرة جدًا غير قابلة للتجزئة', '2. ذرات العنصر الواحد متماثلة في الكتلة والخواص', '3. تختلف ذرات العناصر المختلفة عن بعضها', '4. تتحد الذرات بنسب عددية صحيحة بسيطة لتكوين المركبات', '5. التفاعل الكيميائي إعادة ترتيب للذرات ولا تُفنى ولا تُستحدث'].forEach((l, i) => { const y = 70 + i * 46; h.T(l, 620, y, '#e2e8f0', 10.5, 'right'); if (i == 3 || i == 4)
                cx.fillStyle = 'rgba(251,191,36,.15)', cx.fillRect(352, y - 14, 272, 32); });
            h.T('تم تعديل النموذج لاحقًا: الذرة قابلة للتجزئة (إلكترون، بروتون، نيوترون)', 487, 306, '#94a3b8', 9);
            return `نموذج دالتون: الذرة كرة صلبة مصمتة لا تتجزأ، وذرات العنصر الواحد متماثلة، وتتحد بنسب عددية بسيطة لتكوين المركبات. هنا ${n} جزيء من ${c[0]}: عدد الذرات ${Object.entries(c[1]).map(([s, q]) => q * n + ' ذرة ' + s).join(' و')}، ونسبة الكتل ${masses.map(m => m[0] + ':' + m[1]).join(' : ')}. يفسّر النموذج قانون حفظ الكتلة (إعادة ترتيب الذرات) وقانون النسب الثابتة وقانون النسب المتضاعفة (مثل CO وCO₂). لكنه عجز عن تفسير الكهرباء والطيف وتركيب الذرة، فجاءت نماذج طومسون ورذرفورد وبور.`;
        } },
    thomson: { c: [R('V', 'جهد التسريع (kV)', 1, 10, .5, 3), R('E', 'المجال الكهربائي بين اللوحين (kV/m)', 0, 30, 1, 0), R('B', 'المجال المغناطيسي (mT) داخل الصفحة', 0, 5, .1, 0)],
        f(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, e = 1.602e-19, m = 9.109e-31, vx = Math.sqrt(2 * e * v.V * 1000 / m), Ef = v.E * 1000, Bf = v.B * 1e-3, l = .05, Ls = .15;
            h.bg(W, H, '#0b1220', '#070d18');
            const gx = 60, gw = 500, sx = gx + gw, pyc = 150, px = x => gx + x * (180 / l) * .0 + x / (l + Ls) * 0;
            const sc = 3000; // px per m أفقيًا للمنطقة
            let x = 0, y = 0, vxs = vx, vys = 0;
            const path = [[0, 0]], dt = l / vx / 160;
            for (let i = 0; i < 160; i++) {
                const ay = (e / m) * (Ef - vxs * Bf * 0) - (e / m) * (vxs * Bf);
                const ax = (e / m) * (vys * Bf);
                vxs += ax * dt;
                vys += ay * dt;
                x += vxs * dt;
                y += vys * dt;
                if (i % 8 == 0)
                    path.push([x, y]);
            }
            const slope = vys / vxs, yEnd = y, xEnd = x, yS = yEnd + slope * (l + Ls - xEnd), yE = (e * Ef / (m * vx * vx)) * l * (l / 2 + Ls), yB = (() => { if (Bf < 1e-9)
                return 0; const r = m * vx / (e * Bf), s = Math.min(.98, l / r), th = Math.asin(s); return -(r * (1 - Math.cos(th)) + Ls * Math.tan(th)); })();
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.fillStyle = 'rgba(120,170,220,.06)';
            cx.beginPath();
            cx.rect(gx, 70, gw, 160);
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#94a3b8';
            cx.fillRect(gx + 4, pyc - 14, 8, 28);
            h.T('المهبط', gx + 8, pyc + 30, '#cbd5e1', 10);
            cx.fillStyle = '#64748b';
            cx.fillRect(gx + 60, pyc - 20, 6, 40);
            cx.fillRect(gx + 60, pyc - 20, 6, 12);
            h.T('المصعد', gx + 63, pyc - 26, '#cbd5e1', 10);
            const px0 = gx + 150, pw = 120, pyT = pyc - 48, pyB = pyc + 48;
            cx.fillStyle = Ef > 0 ? '#ef4444' : '#475569';
            cx.fillRect(px0, pyT - 6, pw, 6);
            cx.fillStyle = Ef > 0 ? '#3b82f6' : '#475569';
            cx.fillRect(px0, pyB, pw, 6);
            if (Ef > 0) {
                h.T('+', px0 + pw / 2, pyT - 10, '#fca5a5', 14);
                h.T('−', px0 + pw / 2, pyB + 20, '#93c5fd', 16);
                for (let i = 0; i < 4; i++)
                    X.arrow(cx, px0 + 14 + i * 30, pyT + 6, px0 + 14 + i * 30, pyT + 30, 'rgba(253,186,116,.8)', 1.6);
            }
            if (Bf > 0)
                for (let i = 0; i < 4; i++)
                    for (let j = 0; j < 3; j++) {
                        h.T('⊗', px0 + 14 + i * 30, pyc - 26 + j * 26, 'rgba(167,139,250,.8)', 13);
                    }
            const vscale = Math.min(7500, Math.max(1, 1)), mapY = yy => pyc - yy * (100 / .06), mapX = xx => px0 + xx / l * pw;
            const pts = [[gx + 14, pyc], [gx + 66, pyc], [px0, pyc]];
            path.forEach(p => pts.push([mapX(p[0]), mapY(p[1])]));
            pts.push([sx - 6, Math.max(80, Math.min(220, mapY(yS)))]);
            cx.strokeStyle = 'rgba(134,239,172,.7)';
            cx.lineWidth = 2.4;
            cx.beginPath();
            pts.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]));
            cx.stroke();
            h.dots(pts, 10, T0 * .4, '#bef264', 3);
            cx.fillStyle = '#d1d5db';
            cx.fillRect(sx - 6, 76, 8, 148);
            const spy = Math.max(80, Math.min(220, mapY(yS)));
            cx.fillStyle = 'rgba(190,255,150,.95)';
            cx.shadowColor = '#bef264';
            cx.shadowBlur = 14;
            cx.beginPath();
            cx.arc(sx - 2, spy, 6, 0, 7);
            cx.fill();
            cx.shadowBlur = 0;
            h.T('الشاشة', sx - 2, 246, '#cbd5e1', 10);
            const bal = Ef > 0 && Bf > 0 && Math.abs(Ef / Bf - vx) / vx < .03;
            h.T(bal ? 'متوازن: eE = evB فلا انحراف ⟹ v = E/B' : Ef > 0 && Bf > 0 ? 'القوتان متعاكستان: الكهربائية للأعلى والمغناطيسية للأسفل' : '', (gx + sx) / 2, 258, '#fde68a', 11);
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(66, 292, 22, 0, 7);
            cx.globalAlpha = .25;
            cx.fill();
            cx.globalAlpha = 1;
            cx.strokeStyle = '#fde68a';
            cx.stroke();
            h.T('+', 66, 298, '#fde68a', 20);
            [[-10, -6], [8, -10], [12, 8], [-8, 10], [0, 0]].forEach(p => { cx.fillStyle = '#38bdf8'; cx.beginPath(); cx.arc(66 + p[0], 292 + p[1], 3.5, 0, 7); cx.fill(); });
            h.T('نموذج طومسون (كعكة البرقوق): كرة موجبة تتخللها إلكترونات', 270, 296, '#bff3ff', 10.5);
            h.T(`v = √(2eV/m) = ${(vx / 1e7).toFixed(2)}×10⁷ m/s`, 580, 40, '#fde68a', 11, 'right');
            h.T(`انحراف بالمجال الكهربائي فقط: ${(yE * 100).toFixed(1)} cm`, 580, 56, '#fdba74', 11, 'right');
            h.T(`انحراف بالمجال المغناطيسي فقط: ${(yB * 100).toFixed(1)} cm`, 580, 274, '#c4b5fd', 11, 'right');
            return `تجربة طومسون (1897): أنبوب أشعة مهبطية مفرغ تُسرَّع فيه الإلكترونات بجهد V فتكتسب سرعة v = √(2eV/m) = ${(vx / 1e7).toFixed(2)}×10⁷ m/s. المجال الكهربائي بين اللوحين يحرف الحزمة نحو اللوح الموجب (الأشعة سالبة الشحنة) بمقدار ${(yE * 100).toFixed(1)} cm، والمجال المغناطيسي يحرفها في الاتجاه المعاكس بمقدار ${(Math.abs(yB) * 100).toFixed(1)} cm. عند ضبط المجالين بحيث eE = evB لا تنحرف الحزمة فنحصل على السرعة v = E/B، ومنها حسب طومسون نسبة الشحنة إلى الكتلة e/m = 1.76×10¹¹ C/kg، وهي نفسها مهما كان الغاز أو مادة المهبط، فاستنتج أن الإلكترونات مكوّن مشترك في جميع الذرات. فاقترح نموذج «كعكة البرقوق»: ذرة كروية موجبة الشحنة تتوزع فيها إلكترونات سالبة. ثم نقض رذرفورد هذا النموذج.`;
        } },
    ruth: { c: [R('E', 'طاقة جسيمات ألفا (MeV)', 2, 9, .5, 5), R('Z', 'العدد الذري لنواة الهدف', 13, 79, 1, 79), R('n', 'عدد جسيمات ألفا المرسومة', 20, 300, 10, 120)],
        f(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, K = 1.44 * v.Z / v.E, Kpx = Math.max(5, K * .5), nx = 360, ny = 165, cache = window.__yqR = window.__yqR || {};
            const key = v.E + '|' + v.Z + '|' + v.n;
            if (cache.key !== key) {
                cache.key = key;
                cache.P = [];
                const nn = v.n | 0;
                for (let i = 0; i < nn; i++) {
                    const b = ((i + .5) / nn * 2 - 1) * 150 + (Math.sin(i * 91.7) * 3);
                    let px = 50, py = ny + b, vx = 1, vy = 0;
                    const pts = [[px, py]];
                    let ok = true;
                    for (let s = 0; s < 900; s++) {
                        const dx = px - nx, dy = py - ny, r2 = dx * dx + dy * dy, r = Math.sqrt(r2) + 1e-6, a = Kpx / r2, ax = a * dx / r, ay = a * dy / r;
                        vx += ax * .5;
                        vy += ay * .5;
                        px += vx * .5;
                        py += vy * .5;
                        if (s % 5 == 0)
                            pts.push([px, py]);
                        if (px > 620 || px < 30 || py < 10 || py > 320)
                            break;
                    }
                    const ang = Math.atan2(vy, vx) * 180 / Math.PI;
                    cache.P.push({ pts, ang: Math.abs(ang) });
                }
                [-8, -5, 5, 8].forEach(b => { let px = 50, py = ny + b, vx = 1, vy = 0; const pts = [[px, py]]; for (let s = 0; s < 1400; s++) {
                    const dx = px - nx, dy = py - ny, r2 = dx * dx + dy * dy, r = Math.sqrt(r2) + 1e-6, a = Kpx / r2, ax = a * dx / r, ay = a * dy / r;
                    vx += ax * .25;
                    vy += ay * .25;
                    px += vx * .25;
                    py += vy * .25;
                    if (s % 4 == 0)
                        pts.push([px, py]);
                    if (px > 620 || px < 30 || py < 10 || py > 320)
                        break;
                } const ang = Math.atan2(vy, vx) * 180 / Math.PI; cache.P.push({ pts, ang: Math.abs(ang), back: 1 }); });
            }
            window.__yqNoBG = 1;
            cx.save();
            cx.setTransform(1, 0, 0, 1, 0, 0);
            cx.fillStyle = '#000';
            cx.fillRect(0, 0, cx.canvas.width, cx.canvas.height);
            cx.restore();
            window.__yqNoBG = 0;
            cx.fillStyle = '#475569';
            cx.fillRect(20, ny - 18, 30, 36);
            h.T('مصدر α', 35, ny + 34, '#94a3b8', 9);
            {
                const g = cx.createLinearGradient(nx - 8, 0, nx + 8, 0);
                g.addColorStop(0, 'rgba(180,120,10,.55)');
                g.addColorStop(.5, 'rgba(253,224,71,.85)');
                g.addColorStop(1, 'rgba(180,120,10,.55)');
                cx.fillStyle = g;
                cx.fillRect(nx - 8, 20, 16, 290);
                cx.strokeStyle = 'rgba(253,230,138,.9)';
                cx.lineWidth = 1;
                cx.strokeRect(nx - 8, 20, 16, 290);
            }
            for (let k = 0; k < 18; k++) {
                cx.fillStyle = '#facc15';
                cx.strokeStyle = '#a16207';
                cx.lineWidth = .8;
                cx.beginPath();
                cx.arc(nx, 28 + k * 16, 4.2, 0, 7);
                cx.fill();
                cx.stroke();
            }
            cache.P.forEach((p, i) => { const col = p.ang > 90 ? '#ef4444' : p.ang > 20 ? '#fb923c' : 'rgba(125,211,252,.55)'; cx.strokeStyle = col; cx.lineWidth = p.back ? 2.6 : p.ang > 20 ? 1.6 : .8; cx.beginPath(); p.pts.forEach((q, j) => j ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke(); const L = p.pts.length, ph = ((T0 * .5 + i * .137) % 1) * L, j = Math.floor(ph), q = p.pts[Math.min(L - 1, j)]; if (!q)
                return; cx.fillStyle = p.back ? '#fecaca' : p.ang > 20 ? '#fde047' : '#e0f2fe'; cx.beginPath(); cx.arc(q[0], q[1], p.back ? 3.2 : 2.4, 0, 7); cx.fill(); });
            cx.fillStyle = 'rgba(0,0,0,.78)';
            cx.fillRect(96, ny - 48, 108, 20);
            cx.strokeStyle = '#f87171';
            cx.strokeRect(96, ny - 48, 108, 20);
            h.T('ارتداد للخلف (نادر)', 150, ny - 34, '#f87171', 10.5);
            cx.fillStyle = 'rgba(0,0,0,.78)';
            cx.fillRect(nx + 12, ny + 56, 96, 20);
            cx.strokeStyle = '#facc15';
            cx.strokeRect(nx + 12, ny + 56, 96, 20);
            h.T('صفيحة الذهب الرقيقة', nx + 60, ny + 70, '#fde68a', 10.5);
            cx.shadowColor = '#ef4444';
            cx.shadowBlur = 18;
            cx.fillStyle = '#ef4444';
            cx.beginPath();
            cx.arc(nx, ny, 5, 0, 7);
            cx.fill();
            cx.shadowBlur = 0;
            h.T('النواة (موجبة، صغيرة جدًا)', nx + 80, ny + 4, '#fca5a5', 10);
            const N = 1389, A = Math.pow(2.88e5, 2), frac = th => Math.min(1, N * Math.PI * Math.pow(K / Math.tan(th * Math.PI / 360) / 2 * 1, 2) * 4 / 4 / A), bins = [['>1°', 1], ['>10°', 10], ['>45°', 45], ['>90°', 90], ['>150°', 150]];
            const f2 = th => Math.min(1, N * Math.PI * Math.pow((K) / Math.tan(th * Math.PI / 360), 2) / A);
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(448, 20, 184, 196);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(448, 20, 184, 196);
            h.T('نسبة الجسيمات المنحرفة (تقدير)', 540, 38, '#bff3ff', 10.5);
            bins.forEach((b, i) => { const y = 56 + i * 30, fr = f2(b[1]), lg = fr > 0 ? Math.max(0, Math.min(1, (Math.log10(fr) + 6) / 6)) : 0; h.T(b[0], 466, y + 10, '#e2e8f0', 10, 'left'); cx.fillStyle = '#1e293b'; cx.fillRect(496, y, 128, 12); cx.fillStyle = b[1] >= 90 ? '#ef4444' : b[1] >= 45 ? '#fb923c' : '#38bdf8'; cx.fillRect(496, y, 128 * lg, 12); h.T(fr >= .01 ? (fr * 100).toFixed(0) + '%' : '1 من ' + Math.round(1 / Math.max(fr, 1e-12)).toLocaleString('en'), 620, y + 22, '#94a3b8', 8.5, 'right'); });
            h.T('مستقيم: معظم الجسيمات تنفذ دون انحراف ⟹ الذرة معظمها فراغ', 320, H - 26, '#86efac', 11);
            h.T('انحراف حاد: نادر ⟹ مركز صغير ثقيل موجب (النواة)', 320, H - 8, '#fca5a5', 11);
            const frac90 = f2(90);
            return `تجربة رذرفورد (غايغر ومارسدن 1909): قصفت جسيمات ألفا (موجبة، طاقتها ${v.E} MeV) صفيحة ذهب رقيقة جدًا. المشاهدات: (1) معظم الجسيمات نفذت دون انحراف يُذكر؛ (2) بعضها انحرف زوايا صغيرة؛ (3) عدد ضئيل جدًا ارتدّ بزاوية أكبر من 90° (نحو 1 من 8000 في التجربة الأصلية). الاستنتاج: الذرة معظمها فراغ، وفي مركزها نواة صغيرة جدًا (≈10⁻¹⁵ m مقابل ≈10⁻¹⁰ m للذرة) موجبة الشحنة تتركز فيها معظم الكتلة، والإلكترونات تدور حولها. دليل الحساب: مسافة الاقتراب الأعظمي للجسيمات تتناسب مع Z/E، وهنا نسبة التشتت فوق 90° المقدّرة ${frac90 >= 1e-3 ? (frac90 * 100).toFixed(2) + '%' : '1 من ' + Math.round(1 / Math.max(frac90, 1e-12)).toLocaleString('en')} للهدف ذي العدد الذري ${v.Z}. زيادة Z أو إنقاص الطاقة تزيد التشتت. الرسم مكبّر جدًا قرب نواة واحدة لتظهر المسارات.`;
        } },
    bohr: { c: [R('ni', 'المستوى الابتدائي n_i', 1, 7, 1, 3), R('nf', 'المستوى النهائي n_f', 1, 7, 1, 2), R('Z', 'العدد الذري للأيون الشبيه بالهيدروجين', 1, 3, 1, 1)],
        f(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, Z = v.Z | 0;
            let ni = v.ni | 0, nf = v.nf | 0;
            if (ni === nf)
                nf = ni > 1 ? ni - 1 : ni + 1;
            const En = n => -13.6 * Z * Z / (n * n), dE = Math.abs(En(ni) - En(nf)), lam = 1239.84 / dE, emit = ni > nf, cxo = 170, cyo = 165, rr = n => 3.4 * n * n + 10;
            h.bg(W, H, '#0b1020', '#080c18');
            for (let n = 1; n <= 7; n++) {
                cx.strokeStyle = n === ni || n === nf ? 'rgba(125,211,252,.7)' : 'rgba(148,163,184,.25)';
                cx.lineWidth = n === ni || n === nf ? 1.6 : 1;
                cx.beginPath();
                cx.arc(cxo, cyo, rr(n), 0, 7);
                cx.stroke();
                h.T(String(n), cxo + rr(n) * .72 + 4, cyo - rr(n) * .7, '#64748b', 9);
            }
            X.sphere(cx, cxo, cyo, 9, '#ef4444', '+', null);
            const cyc = T0 % 5, state = cyc < 1.6 ? 0 : cyc < 1.9 ? 1 : 2;
            let n = state === 0 ? ni : state === 2 ? nf : (ni + nf) / 2, ang = T0 * (2.2 / n) + .5;
            const ex = cxo + rr(n) * Math.cos(ang), ey = cyo + rr(n) * Math.sin(ang);
            X.sphere(cx, ex, ey, 6, '#38bdf8', '−');
            const col = X.wl(lam);
            if (state === 1) {
                cx.fillStyle = col;
                cx.globalAlpha = .45;
                cx.beginPath();
                cx.arc(ex, ey, 18, 0, 7);
                cx.fill();
                cx.globalAlpha = 1;
            }
            if (state === 2 && emit) {
                const u = (cyc - 1.9) / 3.1;
                const px = ex + u * 190 * Math.cos(ang), py = ey + u * 190 * Math.sin(ang);
                cx.strokeStyle = col;
                cx.lineWidth = 2.6;
                cx.beginPath();
                for (let k = 0; k < 26; k++) {
                    const q = px - k * Math.cos(ang) * 3, w = Math.sin(k * .9) * 5;
                    const ox = q - w * Math.sin(ang), oy = py - k * Math.sin(ang) * 3 + w * Math.cos(ang);
                    k ? cx.lineTo(ox, oy) : cx.moveTo(ox, oy);
                }
                cx.stroke();
                h.T(`فوتون ${lam.toFixed(0)} nm`, Math.max(40, Math.min(300, px)), Math.max(30, Math.min(300, py)) - 10, col, 10);
            }
            if (!emit && state === 0) {
                const u = 1 - cyc / 1.6, px = cxo + rr(ni) + u * 150, py = cyo - 40 * u;
                cx.strokeStyle = col;
                cx.lineWidth = 2.6;
                cx.beginPath();
                for (let k = 0; k < 26; k++) {
                    const q = px + k * 3, w = Math.sin(k * .9) * 5;
                    k ? cx.lineTo(q, py + w) : cx.moveTo(q, py + w);
                }
                cx.stroke();
                h.T('فوتون ممتص', px + 40, py - 10, col, 10);
            }
            const lx = 370, top = 40, bot = 250, yv = n => bot - (1 - 1 / (n * n)) * (bot - top);
            cx.fillStyle = 'rgba(255,255,255,.05)';
            cx.fillRect(350, 20, 150, 250);
            h.T('مستويات الطاقة (eV)', 425, 34, '#bff3ff', 10);
            for (let n = 1; n <= 7; n++) {
                const y = yv(n);
                cx.strokeStyle = n === ni || n === nf ? '#fde68a' : '#64748b';
                cx.lineWidth = n === ni || n === nf ? 2.4 : 1.2;
                cx.beginPath();
                cx.moveTo(lx, y);
                cx.lineTo(lx + 90, y);
                cx.stroke();
                h.T(`n=${n}: ${En(n).toFixed(2)}`, lx + 94, y + 4, n === ni || n === nf ? '#fde68a' : '#94a3b8', 9, 'left');
            }
            X.arrow(cx, lx + 45, yv(ni), lx + 45, yv(nf), col, 2.8);
            const sy = 290, sx0 = 350, sw = 270;
            cx.fillStyle = '#0b1020';
            cx.fillRect(sx0, sy - 18, sw, 22);
            for (let i = 0; i < sw; i++) {
                cx.fillStyle = X.wl(380 + i / sw * 400);
                cx.fillRect(sx0 + i, sy - 18, 1, 22);
            }
            const lp = lam >= 380 && lam <= 780 ? sx0 + (lam - 380) / 400 * sw : null;
            cx.fillStyle = 'rgba(0,0,0,.55)';
            if (emit && lp !== null) {
                cx.fillRect(sx0, sy - 18, sw, 22);
                cx.fillStyle = col;
                cx.fillRect(lp - 2, sy - 18, 4, 22);
            }
            else if (!emit && lp !== null) {
                cx.fillStyle = '#000';
                cx.fillRect(lp - 2, sy - 18, 4, 22);
            }
            h.T('380', sx0, sy + 16, '#94a3b8', 9);
            h.T('780 nm', sx0 + sw, sy + 16, '#94a3b8', 9);
            h.T(lp === null ? (lam < 380 ? 'الأشعة فوق البنفسجية (خارج المرئي)' : 'الأشعة تحت الحمراء (خارج المرئي)') : 'طيف ' + (emit ? 'الانبعاث' : 'الامتصاص'), sx0 + sw / 2, sy - 24, '#cbd5e1', 10);
            const ser = nf < ni ? nf : ni, sn = ser === 1 ? 'ليمان (فوق بنفسجي)' : ser === 2 ? 'بالمر (مرئي)' : ser === 3 ? 'باشن (تحت أحمر)' : 'سلسلة أخرى';
            h.T(`${emit ? 'انتقال انبعاث' : 'انتقال امتصاص'}: n=${ni} → n=${nf}  ·  ΔE = ${dE.toFixed(2)} eV  ·  λ = ${lam.toFixed(0)} nm  ·  سلسلة ${sn}`, W / 2, H - 8, '#f8fafc', 10.5);
            return `نموذج بور (1913): الإلكترون يدور في مدارات (مستويات) محددة طاقتها Eₙ = −13.6·Z²/n² eV. عند انتقال الإلكترون من المستوى ${ni} إلى ${nf} ${emit ? 'يُطلق فوتونًا' : 'يمتص فوتونًا'} طاقته ΔE = |E_i − E_f| = ${dE.toFixed(2)} eV وطوله الموجي λ = hc/ΔE = 1240/ΔE = ${lam.toFixed(0)} nm (${lam < 380 ? 'فوق بنفسجي' : lam > 780 ? 'تحت أحمر' : 'ضوء مرئي'}). ولهذا يعطي كل عنصر طيف خطوط محددًا؛ سلسلة ليمان (n_f=1) فوق بنفسجية، وبالمر (n_f=2) مرئية، وباشن (n_f=3) تحت حمراء. نصف قطر المدار r = 0.529·n²/Z Å. نجح النموذج في تفسير طيف الهيدروجين لكنه لم ينجح مع الذرات متعددة الإلكترونات، فتطور إلى النموذج الكمي.`;
        } },
    atomparts: { c: [R('Z', 'العدد الذري Z (عدد البروتونات)', 1, 20, 1, 6), R('N', 'عدد النيوترونات N', 0, 25, 1, 6), R('ch', 'الشحنة الصافية', -3, 3, 1, 0)],
        f(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, Z = v.Z | 0, N = v.N | 0, ch = v.ch | 0, E = Math.max(0, Z - ch), A = Z + N, NM = ['', 'هيدروجين', 'هيليوم', 'ليثيوم', 'بيريليوم', 'بورون', 'كربون', 'نيتروجين', 'أكسجين', 'فلور', 'نيون', 'صوديوم', 'مغنيسيوم', 'ألمنيوم', 'سيليكون', 'فسفور', 'كبريت', 'كلور', 'أرغون', 'بوتاسيوم', 'كالسيوم'], SY = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'], CN = [0, 0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20], SUP = { '1': '⁺', '2': '²⁺', '3': '³⁺', '-1': '⁻', '-2': '²⁻', '-3': '³⁻', '0': '' };
            h.bg(W, H, '#0b1424', '#070d19');
            const cxo = 170, cyo = 165, sh = [];
            let r = E;
            [2, 8, 8, 2].forEach(k => { const m = Math.min(r, k); if (m > 0)
                sh.push(m); r -= m; });
            const R0 = [40, 72, 104, 132];
            sh.forEach((m, i) => { cx.strokeStyle = 'rgba(125,211,252,.3)'; cx.setLineDash([4, 5]); cx.beginPath(); cx.arc(cxo, cyo, R0[i], 0, 7); cx.stroke(); cx.setLineDash([]); for (let j = 0; j < m; j++) {
                const a = T0 * (1.4 - i * .28) + j * 6.2832 / m + i;
                X.sphere(cx, cxo + R0[i] * Math.cos(a), cyo + R0[i] * Math.sin(a), 5.5, '#38bdf8', '−');
            } });
            const tot = Z + N, seq = [];
            for (let i = 0, p = 0, n = 0; i < tot; i++) {
                if ((i % 2 == 0 && p < Z) || n >= N) {
                    seq.push('p');
                    p++;
                }
                else {
                    seq.push('n');
                    n++;
                }
            }
            const nr = Math.max(8, 4.6 * Math.sqrt(tot) + 6);
            cx.fillStyle = 'rgba(248,113,113,.14)';
            cx.beginPath();
            cx.arc(cxo, cyo, nr + 5, 0, 7);
            cx.fill();
            seq.forEach((k, i) => { const a = i * 2.39996, rr = 4.7 * Math.sqrt(i + .5); X.sphere(cx, cxo + rr * Math.cos(a), cyo + rr * Math.sin(a), 5.4, k === 'p' ? '#ef4444' : '#94a3b8', k === 'p' ? '+' : ''); });
            h.T('النواة: بروتونات (+) ونيوترونات', cxo, cyo + nr + 22, '#cbd5e1', 10);
            const rx = 360;
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(rx, 18, 272, 300);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(rx, 18, 272, 300);
            cx.fillStyle = '#fde68a';
            cx.font = '800 56px Cairo';
            cx.textAlign = 'center';
            cx.direction = 'ltr';
            cx.fillText(SY[Z] + (SUP[String(ch)] || ''), rx + 150, 92);
            cx.font = '800 18px Cairo';
            cx.textAlign = 'right';
            cx.fillStyle = '#fca5a5';
            cx.fillText(String(A), rx + 70, 52);
            cx.fillStyle = '#86efac';
            cx.fillText(String(Z), rx + 70, 88);
            h.T(`${NM[Z]}${ch ? (ch > 0 ? ' (أيون موجب)' : ' (أيون سالب)') : ' (ذرة متعادلة)'}`, rx + 136, 118, '#e2e8f0', 13);
            h.T(`النظير: ${NM[Z]}-${A}${N === CN[Z] ? ' (الأشيع)' : ' (نظير نادر)'}`, rx + 136, 138, '#bff3ff', 11);
            [['البروتونات (p⁺)', Z, '#fca5a5', 'كتلة 1.673×10⁻²⁷ kg · شحنة +1'], ['النيوترونات (n⁰)', N, '#cbd5e1', 'كتلة 1.675×10⁻²⁷ kg · شحنة 0'], ['الإلكترونات (e⁻)', E, '#7dd3fc', 'كتلة 9.11×10⁻³¹ kg · شحنة −1']].forEach((l, i) => { const y = 168 + i * 44; h.T(l[0], rx + 262, y, l[2], 12, 'right'); h.T(String(l[1]), rx + 22, y + 2, '#fff', 20, 'left'); h.T(l[3], rx + 262, y + 17, '#94a3b8', 9, 'right'); });
            h.T(`العدد الكتلي A = Z + N = ${A}  ·  الشحنة = ${Z} − ${E} = ${ch > 0 ? '+' : ''}${ch}`, rx + 136, 306, '#fde68a', 11);
            h.T(`التوزيع الإلكتروني: ${sh.join(' , ') || '—'}`, rx + 136, 280, '#86efac', 10);
            return `مكونات الذرة: النواة تحوي البروتونات (+1، كتلتها ≈ 1 u) والنيوترونات (0، كتلتها ≈ 1 u)، وتدور حولها الإلكترونات (−1، كتلتها أقل بنحو 1836 مرة) في مستويات طاقة. العدد الذري Z = عدد البروتونات يحدد العنصر (هنا ${NM[Z]} Z=${Z})، والعدد الكتلي A = البروتونات + النيوترونات = ${A}. في الذرة المتعادلة عدد الإلكترونات = عدد البروتونات؛ وعند فقد إلكترونات تصبح أيونًا موجبًا، وعند اكتسابها أيونًا سالبًا: الإلكترونات الآن ${E} والشحنة ${ch > 0 ? '+' : ''}${ch}. النظائر ذرات للعنصر نفسه تختلف في عدد النيوترونات (مثل ${NM[Z]}-${A}).`;
        } },
    vcomp: { c: [R('A', 'مقدار المتجه A', 1, 10, .5, 8), R('th', 'زاوية المتجه θ عن محور x الموجب (°)', 0, 360, 5, 35)],
        f(v, t) {
            const h = YQH, hh = YQH(cx), X = YQX, th = v.th * Math.PI / 180, Ax = v.A * Math.cos(th), Ay = v.A * Math.sin(th), u = 12, ox = 200, oy = 170, q = Ax >= 0 && Ay >= 0 ? 1 : Ax < 0 && Ay >= 0 ? 2 : Ax < 0 ? 3 : 4, QN = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع'];
            hh.bg(W, H);
            X.grid(cx, ox, oy, u, 16, 13);
            const hx = ox + Ax * u, hy = oy - Ay * u;
            if (Math.abs(Ax) > .01)
                X.arrow(cx, ox, oy, hx, oy, '#38bdf8', 3);
            if (Math.abs(Ay) > .01)
                X.arrow(cx, hx, oy, hx, hy, '#f472b6', 3);
            cx.strokeStyle = 'rgba(255,255,255,.3)';
            cx.setLineDash([3, 4]);
            cx.beginPath();
            cx.moveTo(hx, hy);
            cx.lineTo(hx, oy);
            cx.moveTo(hx, hy);
            cx.lineTo(ox, hy);
            cx.stroke();
            cx.setLineDash([]);
            X.arrow(cx, ox, oy, hx, hy, '#fbbf24', 3.6);
            cx.strokeStyle = '#fde68a';
            cx.lineWidth = 1.6;
            cx.beginPath();
            cx.arc(ox, oy, 26, 0, -th, true);
            cx.stroke();
            hh.T('θ = ' + v.th + '°', ox + 40, oy - (th > 0 && th < Math.PI ? 12 : -24) * (th > Math.PI ? -1 : 1), '#fde68a', 11);
            hh.T('A = ' + v.A, hx + (Ax >= 0 ? 14 : -14), hy + (Ay >= 0 ? -8 : 14), '#fbbf24', 12, Ax >= 0 ? 'left' : 'right');
            hh.T('Aₓ = ' + Ax.toFixed(2), (ox + hx) / 2, oy + (Ay >= 0 ? 26 : -12), '#7dd3fc', 11);
            hh.T('A_y = ' + Ay.toFixed(2), hx + (Ax >= 0 ? 44 : -44), (oy + hy) / 2, '#f9a8d4', 11);
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(440, 18, 192, 296);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(440, 18, 192, 296);
            hh.T('تحليل المتجه إلى مركّبتين', 536, 38, '#fde68a', 12);
            [['Aₓ = A cosθ', '#7dd3fc'], [`= ${v.A}×cos ${v.th}° = ${Ax.toFixed(2)}`, '#e2e8f0'], ['A_y = A sinθ', '#f9a8d4'], [`= ${v.A}×sin ${v.th}° = ${Ay.toFixed(2)}`, '#e2e8f0'], ['A = √(Aₓ² + A_y²)', '#fbbf24'], [`= √(${Ax.toFixed(2)}² + ${Ay.toFixed(2)}²) = ${Math.hypot(Ax, Ay).toFixed(2)}`, '#e2e8f0'], ['tanθ = A_y / Aₓ', `#fbbf24`], [`= ${Math.abs(Ax) < 1e-9 ? '∞' : (Ay / Ax).toFixed(2)}`, '#e2e8f0']].forEach((l, i) => hh.T(l[0], 536, 66 + i * 24, l[1], 11));
            hh.T(`الربع ${QN[q]}: Aₓ ${Ax >= 0 ? 'موجبة (+)' : 'سالبة (−)'} · A_y ${Ay >= 0 ? 'موجبة (+)' : 'سالبة (−)'}`, 536, 276, '#86efac', 10.5);
            hh.T(Math.abs(Ax) < 1e-9 ? 'المتجه على محور y' : Math.abs(Ay) < 1e-9 ? 'المتجه على محور x' : '', 536, 296, '#94a3b8', 10);
            return `يُحلَّل أي متجه A يصنع الزاوية θ مع محور x الموجب إلى مركّبتين متعامدتين: Aₓ = A cosθ (على محور x) وA_y = A sinθ (على محور y). تتغير إشارة المركّبتين حسب الربع الذي يقع فيه المتجه: الأول (+،+)، الثاني (−،+)، الثالث (−،−)، الرابع (+،−). هنا A = ${v.A} وθ = ${v.th}° (الربع ${QN[q]}) فتكون Aₓ = ${Ax.toFixed(2)} وA_y = ${Ay.toFixed(2)}، ويمكن استرجاع المقدار من A = √(Aₓ² + A_y²) والاتجاه من tanθ = A_y/Aₓ مع مراعاة الربع.`;
        } },
    vadd: { c: [R('A', 'مقدار المتجه A', 1, 10, .5, 8), R('tA', 'زاوية A (°)', 0, 360, 5, 20), R('B', 'مقدار المتجه B', 1, 10, .5, 6), R('tB', 'زاوية B (°)', 0, 360, 5, 110)],
        f(v, t) {
            const hh = YQH(cx), X = YQX, r = d => d * Math.PI / 180, Ax = v.A * Math.cos(r(v.tA)), Ay = v.A * Math.sin(r(v.tA)), Bx = v.B * Math.cos(r(v.tB)), By = v.B * Math.sin(r(v.tB)), Rx = Ax + Bx, Ry = Ay + By, Rm = Math.hypot(Rx, Ry);
            let tR = Math.atan2(Ry, Rx) * 180 / Math.PI;
            if (tR < 0)
                tR += 360;
            const mx = Math.max(v.A, v.B, Rm, Math.abs(Ax) + Math.abs(Bx)), u = Math.min(12, 150 / Math.max(mx, 6)), ox = 200, oy = 170;
            hh.bg(W, H);
            X.grid(cx, ox, oy, u, Math.floor(190 / u), Math.floor(155 / u), u < 8 ? 5 : 2);
            const P = (x, y) => [ox + x * u, oy - y * u];
            const [a1, a2] = P(Ax, Ay), [b1, b2] = P(Bx, By), [r1, r2] = P(Rx, Ry);
            cx.strokeStyle = 'rgba(255,255,255,.28)';
            cx.setLineDash([4, 4]);
            cx.beginPath();
            cx.moveTo(a1, a2);
            cx.lineTo(r1, r2);
            cx.moveTo(b1, b2);
            cx.lineTo(r1, r2);
            cx.stroke();
            cx.setLineDash([]);
            X.arrow(cx, ox, oy, a1, a2, '#38bdf8', 3);
            X.arrow(cx, ox, oy, b1, b2, '#f87171', 3);
            X.arrow(cx, a1, a2, r1, r2, '#f87171', 1.8, true);
            X.arrow(cx, ox, oy, r1, r2, '#4ade80', 4);
            cx.strokeStyle = 'rgba(74,222,128,.7)';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(ox, oy + 6);
            cx.lineTo(r1, oy + 6);
            cx.lineTo(r1, r2);
            cx.stroke();
            hh.T('Rₓ', (ox + r1) / 2, oy + 22, '#86efac', 10);
            hh.T('R_y', r1 + (Rx >= 0 ? 16 : -16), (oy + r2) / 2, '#86efac', 10);
            hh.T('A', a1 + 8, a2 - 6, '#7dd3fc', 12);
            hh.T('B', b1 + 8, b2 - 6, '#fca5a5', 12);
            hh.T('R = A + B', r1 + (Rx >= 0 ? 10 : -10), r2 - 10, '#4ade80', 12, Rx >= 0 ? 'left' : 'right');
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(430, 18, 202, 296);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(430, 18, 202, 296);
            hh.T('الجمع بالمركّبات', 531, 38, '#fde68a', 12);
            [[`Aₓ = ${Ax.toFixed(2)}   A_y = ${Ay.toFixed(2)}`, '#7dd3fc'], [`Bₓ = ${Bx.toFixed(2)}   B_y = ${By.toFixed(2)}`, '#fca5a5'], ['Rₓ = Aₓ + Bₓ = ' + Rx.toFixed(2), '#86efac'], ['R_y = A_y + B_y = ' + Ry.toFixed(2), '#86efac'], ['R = √(Rₓ² + R_y²) = ' + Rm.toFixed(2), '#fde68a'], ['θ_R = tan⁻¹(R_y/Rₓ) = ' + tR.toFixed(1) + '°', '#fde68a']].forEach((l, i) => hh.T(l[0], 531, 70 + i * 30, l[1], 10.5));
            hh.T(`R يقع في الربع ${Rx >= 0 && Ry >= 0 ? 'الأول' : Rx < 0 && Ry >= 0 ? 'الثاني' : Rx < 0 ? 'الثالث' : 'الرابع'}`, 531, 262, '#c4b5fd', 11);
            hh.T(Math.abs(v.tA - v.tB) % 360 === 180 && Math.abs(v.A - v.B) < .01 ? 'متجهان متعاكسان متساويان: R = 0' : Math.abs(v.tA - v.tB) % 360 === 0 ? 'في الاتجاه نفسه: R = A + B' : '', 531, 284, '#94a3b8', 10);
            return `جمع المتجهات بالمركّبات: نحلل كل متجه إلى مركّبتيه ثم نجمع المركّبات المتشابهة: Rₓ = Aₓ + Bₓ = ${Rx.toFixed(2)} وR_y = A_y + B_y = ${Ry.toFixed(2)}، فيكون المقدار R = √(Rₓ² + R_y²) = ${Rm.toFixed(2)} والاتجاه θ = tan⁻¹(R_y/Rₓ) = ${tR.toFixed(1)}° مع مراعاة الربع (نستخدم قيم الإشارات لتحديد الزاوية الصحيحة من 0° إلى 360°). يوضح الرسم طريقتي الجمع الهندسيتين: متوازي الأضلاع، وطريقة الذيل بالرأس (المتجه المنقط). غيّر زاوية كل متجه لترى كيف تتغير المحصلة؛ فإذا كانا في الاتجاه نفسه كانت R = A + B، وإذا كانا متعاكسين كانت R = |A − B|.`;
        } },
    vdot: { c: [R('A', 'مقدار المتجه A', 1, 10, .5, 8), R('B', 'مقدار المتجه B', 1, 10, .5, 6), R('th', 'الزاوية بين المتجهين θ (°)', 0, 180, 5, 50)],
        f(v, t) {
            const hh = YQH(cx), X = YQX, th = v.th * Math.PI / 180, dot = v.A * v.B * Math.cos(th), proj = v.B * Math.cos(th), u = 12, ox = 120, oy = 190;
            hh.bg(W, H);
            {
                const _ft = cx.fillText;
                cx.fillText = function (a, x, y, m) { if (x >= 8 && x <= 372)
                    return m == null ? _ft.call(this, a, x, y) : _ft.call(this, a, x, y, m); };
                cx.save();
                cx.beginPath();
                cx.rect(0, 0, 376, H);
                cx.clip();
                X.grid(cx, ox, oy, u, Math.floor(100 / u * 1.4) + 6, 14, 2);
                cx.restore();
                cx.fillText = _ft;
            }
            const Bx = v.B * Math.cos(th), By = v.B * Math.sin(th), bx = ox + Bx * u, by = oy - By * u, ax = ox + v.A * u;
            cx.strokeStyle = 'rgba(74,222,128,.9)';
            cx.lineWidth = 7;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(ox, oy + 0);
            cx.lineTo(ox + proj * u, oy);
            cx.stroke();
            cx.strokeStyle = 'rgba(255,255,255,.4)';
            cx.setLineDash([4, 4]);
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(bx, oy);
            cx.stroke();
            cx.setLineDash([]);
            X.arrow(cx, ox, oy, ax, oy, '#fbbf24', 3.4);
            X.arrow(cx, ox, oy, bx, by, '#38bdf8', 3.4);
            cx.strokeStyle = '#fde68a';
            cx.lineWidth = 1.6;
            cx.beginPath();
            cx.arc(ox, oy, 30, 0, -th, true);
            cx.stroke();
            hh.T('θ = ' + v.th + '°', ox + 48, oy - 16, '#fde68a', 11);
            hh.T('A', ax + 10, oy - 8, '#fbbf24', 13);
            hh.T('B', bx + 10, by - 6, '#7dd3fc', 13);
            hh.T('B cosθ = ' + proj.toFixed(2), ox + proj * u / 2, oy + 26, '#86efac', 11);
            const cx0 = 380;
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(cx0, 18, 252, 296);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(cx0, 18, 252, 296);
            hh.T('الضرب القياسي (النقطي) A · B', cx0 + 126, 38, '#fde68a', 12);
            [['A · B = A B cosθ', '#fde68a'], [`= ${v.A} × ${v.B} × cos ${v.th}°`, '#e2e8f0'], [`= ${dot.toFixed(2)}`, '#4ade80'], ['بالمركّبات: Aₓ Bₓ + A_y B_y', '#7dd3fc'], [`= ${v.A}×${Bx.toFixed(2)} + 0×${By.toFixed(2)} = ${(v.A * Bx).toFixed(2)}`, '#e2e8f0'], ['A · B = A × (مسقط B على A)', '#86efac']].forEach((l, i) => hh.T(l[0], cx0 + 126, 70 + i * 32, l[1], 10.5));
            hh.T(v.th < 90 ? 'θ < 90°: الناتج موجب (قياسي)' : v.th === 90 ? 'θ = 90°: متعامدان، الناتج صفر' : 'θ > 90°: الناتج سالب', cx0 + 126, 268, v.th < 90 ? '#86efac' : v.th === 90 ? '#fde68a' : '#fca5a5', 11);
            hh.T('الناتج كمية قياسية (عدد) وليس متجهًا', cx0 + 126, 290, '#94a3b8', 10);
            return `الضرب القياسي (النقطي): A·B = A B cosθ = ${dot.toFixed(2)}، ويساوي أيضًا Aₓ Bₓ + A_y B_y. هو مسقط أحد المتجهين على الآخر مضروبًا في مقدار الآخر. الناتج كمية قياسية: موجب عندما θ < 90°، وصفر عندما يتعامد المتجهان (θ = 90°)، وسالب عندما θ > 90°، وأكبر قيمة A B عند θ = 0°. من تطبيقاته الشغل W = F·d = F d cosθ؛ فالقوة المتعامدة مع الإزاحة لا تبذل شغلًا. ويصلح لإيجاد الزاوية بين متجهين: cosθ = A·B/(A B).`;
        } },
    vcross: { c: [R('A', 'مقدار المتجه A', 1, 10, .5, 8), R('B', 'مقدار المتجه B', 1, 10, .5, 6), R('th', 'الزاوية بين المتجهين θ (°)', 0, 180, 5, 60), R('o', 'الترتيب (0 A×B، 1 B×A)', 0, 1, 1, 0)],
        f(v, t) {
            const hh = YQH(cx), X = YQX, th = v.th * Math.PI / 180, sn = Math.sin(th), mag = v.A * v.B * sn, sg = v.o === 1 ? -1 : 1, u = 11, ox = 110, oy = 215;
            hh.bg(W, H);
            X.grid(cx, ox, oy, u, 9, 14, 5);
            const Bx = v.B * Math.cos(th), By = v.B * Math.sin(th);
            cx.fillStyle = 'rgba(244,114,182,.28)';
            cx.beginPath();
            cx.moveTo(ox, oy);
            cx.lineTo(ox + v.A * u, oy);
            cx.lineTo(ox + (v.A + Bx) * u, oy - By * u);
            cx.lineTo(ox + Bx * u, oy - By * u);
            cx.closePath();
            cx.fill();
            cx.strokeStyle = 'rgba(244,114,182,.9)';
            cx.lineWidth = 1.4;
            cx.stroke();
            X.arrow(cx, ox, oy, ox + v.A * u, oy, '#fbbf24', 3.2);
            X.arrow(cx, ox, oy, ox + Bx * u, oy - By * u, '#38bdf8', 3.2);
            hh.T('A', ox + v.A * u + 10, oy - 6, '#fbbf24', 13);
            hh.T('B', ox + Bx * u + 10, oy - By * u - 6, '#7dd3fc', 13);
            hh.T('المساحة = A B sinθ = ' + mag.toFixed(1), ox + (v.A + Bx) * u / 2 + 30, oy - By * u * .5 - 8, '#f9a8d4', 10.5);
            cx.strokeStyle = '#fde68a';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.arc(ox, oy, 26, 0, -th, true);
            cx.stroke();
            hh.T(v.th + '°', ox + 38, oy - 14, '#fde68a', 10.5);
            const tx = 470, ty = 225, ux = 26, uyx = 14, uyy = -8, uz = Math.min(110, mag * 1.1 + 4);
            cx.fillStyle = 'rgba(255,255,255,.05)';
            cx.fillRect(330, 18, 302, 296);
            hh.T('منظور ثلاثي الأبعاد', 480, 38, '#bff3ff', 11);
            const proj = (x, y, z) => [tx + x * ux * .1 * 1 + y * uyx * .1 * 1, ty - z - 0 + (y * uyy * .1) * 1];
            const sx = (x, y, z) => [tx + x * 7 + y * 3.2, ty - y * 2.2 - z];
            X.arrow(cx, ...sx(0, 0, 0), ...sx(12, 0, 0), '#64748b', 1.4);
            X.arrow(cx, ...sx(0, 0, 0), ...sx(0, 12, 0), '#64748b', 1.4);
            X.arrow(cx, ...sx(0, 0, 0), ...sx(0, 0, 0).map((q, i) => i ? q - 150 : q), '#64748b', 1.4);
            hh.T('x', ...sx(12.8, 0, 0).map((q, i) => i ? q + 4 : q), '#94a3b8', 11);
            hh.T('y', ...sx(0, 13, 0).map((q, i) => i ? q - 4 : q), '#94a3b8', 11);
            hh.T('z', sx(0, 0, 0)[0] + 10, ty - 150, '#94a3b8', 11);
            const A3 = sx(v.A * .9, 0, 0), B3 = sx(v.B * .9 * Math.cos(th), v.B * .9 * Math.sin(th), 0);
            X.arrow(cx, ...sx(0, 0, 0), ...A3, '#fbbf24', 3);
            X.arrow(cx, ...sx(0, 0, 0), ...B3, '#38bdf8', 3);
            if (mag > .01) {
                const Z = sx(0, 0, sg * Math.min(130, mag * 2.2));
                X.arrow(cx, ...sx(0, 0, 0), ...Z, '#4ade80', 4);
                hh.T(v.o === 1 ? 'B × A' : 'A × B', Z[0] + 22, Z[1], '#86efac', 12);
            }
            hh.T(mag < .01 ? 'الناتج = 0 (المتجهان متوازيان)' : sg > 0 ? '⊙ باتجاه +z (خارج الصفحة)' : '⊗ باتجاه −z (داخل الصفحة)', 480, 296, '#fde68a', 11);
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(330, 40, 0, 0);
            hh.T(`|${v.o === 1 ? 'B × A' : 'A × B'}| = A B sinθ = ${mag.toFixed(2)}`, 480, 310, '#4ade80', 11);
            return `الضرب الاتجاهي (الصليبي): A × B متجه مقداره A B sinθ = ${mag.toFixed(2)} (يساوي مساحة متوازي الأضلاع المبني على المتجهين)، واتجاهه عمودي على المستوى الذي يحويهما بحسب قاعدة اليد اليمنى: نلفّ أصابع اليد اليمنى من الأول نحو الثاني عبر الزاوية الصغرى فيشير الإبهام إلى اتجاه الناتج (${sg > 0 ? 'خارج الصفحة +z' : 'داخل الصفحة −z'} هنا). الضرب الاتجاهي ليس إبداليًا: A × B = −(B × A). الناتج صفر عندما يكون المتجهان متوازيين (θ = 0° أو 180°)، وأكبر قيمة عند θ = 90°. من تطبيقاته: العزم τ = r × F، والقوة المغناطيسية F = qv × B.`;
        } },
    float: { c: [R('d', 'كثافة الجسم (kg/m³)', 200, 8000, 50, 900), R('f', 'كثافة السائل (kg/m³)', 700, 1400, 50, 1000)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, rho = v.f || 1000, d = v.d, g = 9.8, Vb = .001, box = 70, bx0 = 130, bx1 = 510, by = 278, base = 182, sub = Math.min(1, d / rho), flo = d < rho * .975, neu = Math.abs(d - rho) <= rho * .025;
            const st = window.__yqF = window.__yqF || { y: 90, vy: 0, tl: T0 }, dt = Math.min(.05, Math.max(0, T0 - st.tl));
            st.tl = T0;
            const rise = box * box * (flo ? sub : 1) / (bx1 - bx0), surf = base - rise, tgt = flo ? surf - (1 - sub) * box + box / 2 : neu ? (surf + by) / 2 : by - box / 2 - 2, inW = st.y + box / 2 > surf;
            if (!inW) {
                st.vy += 520 * dt;
                st.y += st.vy * dt;
            }
            else if (flo || neu) {
                st.vy = 0;
                const dy = tgt - st.y;
                st.y += Math.sign(dy) * Math.min(Math.abs(dy), Math.max(30, Math.abs(dy) * 6) * dt);
            }
            else {
                const vt = Math.min(190, 45 + Math.sqrt((d - rho) / rho) * 95);
                st.vy = Math.min(Math.max(st.vy, 30) + 300 * dt, vt);
                st.y = Math.min(tgt, st.y + st.vy * dt);
            }
            h.bg(W, H);
            const wg = cx.createLinearGradient(0, surf, 0, by);
            wg.addColorStop(0, 'rgba(56,189,248,.6)');
            wg.addColorStop(1, 'rgba(14,116,144,.85)');
            cx.fillStyle = wg;
            cx.beginPath();
            cx.moveTo(bx0, by);
            cx.lineTo(bx0, surf);
            for (let x = bx0; x <= bx1; x += 8)
                cx.lineTo(x, surf + Math.sin(T0 * 2 + x * .05) * 1.4);
            cx.lineTo(bx1, by);
            cx.closePath();
            cx.fill();
            cx.strokeStyle = 'rgba(224,249,255,.85)';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bx0, 90);
            cx.lineTo(bx0, by);
            cx.lineTo(bx1, by);
            cx.lineTo(bx1, 90);
            cx.stroke();
            const cxm = 320, top = st.y - box / 2, lt = Math.max(28, Math.min(66, 88 - d / 110));
            cx.fillStyle = `hsl(32,${d > 1500 ? 6 : 70}%,${lt}%)`;
            cx.fillRect(cxm - box / 2, top, box, box);
            cx.strokeStyle = 'rgba(255,255,255,.8)';
            cx.lineWidth = 2;
            cx.strokeRect(cxm - box / 2, top, box, box);
            cx.fillStyle = 'rgba(255,255,255,.18)';
            cx.fillRect(cxm - box / 2, top, box, 10);
            h.T(d + ' kg/m³', cxm, st.y + 4, d > 1500 ? '#0f172a' : '#1e293b', 12);
            const Wn = d * Vb * g, Fb = rho * g * Vb * (flo ? sub : 1), arr = (x, y, len, col, l) => { h.L([[x, y], [x, y + len]], col, 4); h.arrow(x, y + len, 0, len > 0 ? 1 : -1, col); h.T(l, x + (x > cxm ? 20 : -20), y + len / 2, col, 12); };
            arr(cxm + 52, st.y, Math.min(40, Wn * 4), '#f87171', 'W');
            arr(cxm - 52, st.y, -Math.min(40, Fb * 4), '#38bdf8', 'F_b');
            h.T(`ρ الجسم = ${d} kg/m³`, W - 24, 28, '#fde68a', 13, 'right');
            h.T(`ρ السائل = ${rho} kg/m³`, W - 24, 48, '#7dd3fc', 13, 'right');
            const stt = neu ? 'الجسم معلّق: كثافته تساوي كثافة السائل تقريبًا' : flo ? `يطفو: الجزء المغمور ${(sub * 100).toFixed(0)}% من حجمه` : 'يغوص حتى القاع: وزنه أكبر من قوة الطفو';
            h.T(stt, W / 2, H - 26, '#f8fafc', 13);
            h.T(`W = ${Wn.toFixed(2)} N · F_b = ${Fb.toFixed(2)} N · القوة المحصلة = ${(Wn - Fb).toFixed(2)} N ${Wn > Fb + .05 ? '↓' : Wn < Fb - .05 ? '↑' : ''}`, W / 2, H - 6, '#cbd5e1', 12);
            return `قوة الطفو F_b = ρ_السائل · g · V_المغمور. وزن الجسم W = ρ_الجسم · g · V (حجم الجسم هنا 1 L = 0.001 m³). إذا كانت ρ_الجسم < ρ_السائل يطفو والجزء المغمور = ρ_الجسم/ρ_السائل؛ وإذا تساوتا يبقى معلّقًا؛ وإذا زادت ρ_الجسم عن ρ_السائل يغوص حتى القاع لأن W أكبر من F_b القصوى (عند الغمر الكامل). الآن: W = ${Wn.toFixed(2)} N وF_b = ${Fb.toFixed(2)} N، فالجسم ${neu ? 'معلّق' : flo ? 'يطفو' : 'يغوص'}. جرّب تغيير كثافة السائل (ماء عذب، ماء مالح 1025، زيت 800) لترى تغيّر الجزء المغمور.`;
        } },
    states: { c: [R('T', 'درجة الحرارة (°س)', -20, 150, 1, 20)],
        f(v, t) { const solid = v.T <= 0, liquid = v.T > 0 && v.T < 100, phase = solid ? 'صلب' : liquid ? 'سائل' : 'غاز', speed = Math.max(.3, Math.sqrt(v.T + 273) / 9); cx.fillStyle = 'rgba(8,24,35,.38)'; cx.fillRect(150, 55, 340, 245); cx.strokeStyle = 'rgba(220,245,250,.78)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(150, 55); cx.lineTo(150, 290); cx.quadraticCurveTo(150, 302, 165, 302); cx.lineTo(475, 302); cx.quadraticCurveTo(490, 302, 490, 290); cx.lineTo(490, 55); cx.stroke(); cx.lineWidth = 1; cx.fillStyle = 'rgba(56,189,248,.12)'; if (liquid)
            cx.fillRect(153, 178, 334, 121); if (!P.length) {
            for (let i = 0; i < 40; i++)
                P.push({ x: solid ? 190 + (i % 8) * 37 : liquid ? 170 + Math.random() * 300 : 165 + Math.random() * 310, y: solid ? 100 + Math.floor(i / 8) * 34 : liquid ? 185 + Math.random() * 105 : 65 + Math.random() * 225, a: Math.random() * 6.3 });
        } P.forEach((p, i) => { if (solid) {
            p.x = 190 + (i % 8) * 37 + Math.cos(t * 3 + i) * 1.5;
            p.y = 100 + Math.floor(i / 8) * 34 + Math.sin(t * 3 + i) * 1.5;
        }
        else {
            p.x += Math.cos(p.a) * speed * (liquid ? .65 : 1.4);
            p.y += Math.sin(p.a) * speed * (liquid ? .65 : 1.4);
            p.a += Math.sin(t + i) * .012;
            if (liquid) {
                if (p.x < 160 || p.x > 480)
                    p.a = Math.PI - p.a;
                if (p.y < 180 || p.y > 292)
                    p.a = -p.a;
                p.y = Math.max(180, Math.min(292, p.y));
            }
            else {
                if (p.x < 160 || p.x > 480)
                    p.a = Math.PI - p.a;
                if (p.y < 65 || p.y > 292)
                    p.a = -p.a;
            }
        } cx.fillStyle = solid ? '#a5b4fc' : liquid ? '#38bdf8' : '#fb7185'; cx.shadowColor = cx.fillStyle; cx.shadowBlur = solid ? 2 : 5; cx.beginPath(); cx.arc(p.x, p.y, solid ? 5 : 6, 0, 7); cx.fill(); }); cx.shadowBlur = 0; cx.fillStyle = '#eafaff'; cx.font = '12px Cairo'; cx.fillText(`T = ${v.T}°س`, 20, 28); return `الحالة: ${phase} · حركة الجسيمات ${solid ? 'اهتزاز حول مواضع ثابتة' : liquid ? 'تنزلق وتتبادل المواقع' : 'سريعة ومتباعدة'} · عند الضغط الجوي التقريبي: الانصهار 0°س والغليان 100°س`; } },
    photo: { c: [R('d', 'بعد المصباح (سم)', 5, 50, 1, 10)],
        f(v, t) { const intensity = Math.round(100 * Math.pow(5 / v.d, 2)), rate = Math.round(60 / Math.pow(v.d / 5, 2) * 10) / 10; const lamp = cx.createRadialGradient(82, 145, 5, 82, 145, 65); lamp.addColorStop(0, 'rgba(255,250,180,.95)'); lamp.addColorStop(1, 'rgba(255,210,70,0)'); cx.fillStyle = lamp; cx.fillRect(15, 75, 140, 140); cx.fillStyle = '#fff7c2'; cx.beginPath(); cx.arc(82, 145, 17, 0, 7); cx.fill(); cx.strokeStyle = '#e5e7eb'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(82, 163); cx.lineTo(82, 190); cx.stroke(); cx.fillStyle = 'rgba(34,197,94,.12)'; cx.fillRect(420, 135, 40, 125); cx.strokeStyle = '#86efac'; cx.lineWidth = 2; cx.strokeRect(420, 135, 40, 125); cx.fillStyle = '#854d0e'; cx.fillRect(411, 254, 58, 12); cx.strokeStyle = '#22c55e'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(440, 255); cx.quadraticCurveTo(435, 210, 440, 165); cx.stroke(); cx.fillStyle = '#4ade80'; for (const q of [[-16, -35], [15, -54], [-18, -72], [18, -92]]) {
            cx.beginPath();
            cx.ellipse(440 + q[0], 165 + q[1] * .65, 13, 6, q[0] * .02, 0, 7);
            cx.fill();
        } for (let i = 0; i < Math.min(14, Math.ceil(rate / 5)); i++) {
            const y = 244 - ((t * 45 + i * 31) % 100);
            cx.fillStyle = 'rgba(224,242,254,.95)';
            cx.beginPath();
            cx.arc(440 + (i % 3 - 1) * 10, y, 3 + (i % 3), 0, 7);
            cx.fill();
        } cx.strokeStyle = 'rgba(255,244,180,.20)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(105, 145); cx.lineTo(410, 145); cx.stroke(); return `شدة الضوء النسبية ≈ ${intensity}٪ · معدل الفقاعات النموذجي ≈ ${rate} فقاعة/دقيقة · العلاقة التقريبية: الشدة ∝ 1/المسافة²`; } },
    pend: { c: [R('L', 'الطول (م)', .2, 2, .05, 1), R('g', 'الجاذبية (م/ث²)', 1.6, 24, .1, 9.8)],
        f(v, t) {
            const T = 2 * Math.PI * Math.sqrt(v.L / v.g), a = .5 * Math.cos(2 * Math.PI * t / T), L = v.L * 130, x = 320 + L * Math.sin(a), y = 40 + L * Math.cos(a);
            cx.strokeStyle = '#e2e8f0';
            cx.beginPath();
            cx.moveTo(320, 40);
            cx.lineTo(x, y);
            cx.stroke();
            cx.fillStyle = '#f472b6';
            cx.beginPath();
            cx.arc(x, y, 16, 0, 7);
            cx.fill();
            return `T = 2π√(L/g) = ${T.toFixed(2)} ث`;
        } },
    boyle: { c: [R('V', 'الحجم (مل)', 20, 100, 1, 50)],
        f(v, t) {
            const w = v.V * 5.6;
            if (P.length != 30) {
                P = [];
                for (let i = 0; i < 30; i++)
                    P.push({ x: Math.random() * w, y: Math.random() * 240, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5 });
            }
            cx.strokeStyle = '#94a3b8';
            cx.strokeRect(40, 40, w + 10, 250);
            cx.fillStyle = '#64748b';
            cx.fillRect(40 + w + 10, 40, 16, 250);
            P.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w)
                p.vx *= -1, p.x = Math.max(0, Math.min(w, p.x)); if (p.y < 0 || p.y > 240)
                p.vy *= -1; cx.fillStyle = '#34d399'; cx.beginPath(); cx.arc(48 + p.x, 48 + p.y, 5, 0, 7); cx.fill(); });
            return `P·V = ثابت → P = ${(10000 / v.V).toFixed(0)} كيلوباسكال`;
        } },
    ohm: { c: [R('V', 'الجهد V (V)', 1, 24, .5, 6), R('R', 'المقاومة R (Ω)', 1, 50, 1, 10), R('I', 'التيار I (A)', .1, 10, .1, 1), R('mode', 'المتغير المحسوب (0 التيار I، 1 الجهد V، 2 المقاومة R)', 0, 2, 1, 0)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, md = v.mode | 0;
            let V = v.V, R = v.R, I = v.I;
            if (md == 0)
                I = V / R;
            else if (md == 1)
                V = I * R;
            else
                R = V / I;
            const P = V * I, L = 70, Rr = 410, Tp = 100, Bt = 250, cy = 175, mx = 240, heat = Math.min(1, P / 80);
            h.bg(W, H);
            const pts = [[L, cy - 24], [L, Tp], [Rr, Tp], [Rr, Bt], [L, Bt], [L, cy + 24]];
            h.L([[L, cy - 24], [L, Tp], [mx - 42, Tp]]);
            h.L([[mx + 42, Tp], [Rr, Tp], [Rr, Bt], [mx + 22, Bt]]);
            h.L([[mx - 22, Bt], [L, Bt], [L, cy + 24]]);
            h.L([[mx - 42, Tp], [mx - 42, 50], [mx - 20, 50]], '#93c5fd', 3);
            h.L([[mx + 42, Tp], [mx + 42, 50], [mx + 20, 50]], '#93c5fd', 3);
            [[mx - 42, Tp], [mx + 42, Tp]].forEach(q => { cx.fillStyle = '#e2e8f0'; cx.beginPath(); cx.arc(q[0], q[1], 4.5, 0, 7); cx.fill(); });
            h.dots(pts.slice().reverse(), 22, T0 * (.03 + Math.min(.5, I * .012)), '#38bdf8', 3.2);
            h.cell(L, cy, V.toFixed(1));
            h.res(mx, Tp, heat, 'R = ' + R.toFixed(1) + ' Ω');
            h.meter(mx, Bt, 'A', I.toFixed(2) + ' A', '#34d399');
            h.meter(mx, 50, 'V', null, '#93c5fd');
            h.T(V.toFixed(1) + ' V', mx, 16, '#93c5fd', 12);
            h.arrow(340, Tp, 1, 0);
            h.T('I', 340, Tp - 14, '#fbbf24', 13);
            h.T('التيار الاصطلاحي (+ → −)', 350, Bt + 44, '#fbbf24', 10);
            h.T('● حركة الإلكترونات', 150, Bt + 44, '#7dd3fc', 10);
            const gx = 450, gy = 60, gw = 170, gh = 170;
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(gx, gy, gw, gh);
            cx.strokeStyle = '#64748b';
            cx.strokeRect(gx, gy, gw, gh);
            const Vm = 24, Im = Math.max(5, Math.ceil(24 / Math.max(R, 1)) + 1);
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(gx, gy + gh);
            cx.lineTo(gx + gw, gy + gh - Math.min(gh, Vm / R / Im * gh));
            cx.stroke();
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(gx + V / Vm * gw, gy + gh - Math.min(gh, I / Im * gh), 5, 0, 7);
            cx.fill();
            h.T('V (V) →', gx + gw - 4, gy + gh + 14, '#94a3b8', 10, 'right');
            h.T('↑ I (A)', gx + 6, gy - 6, '#94a3b8', 10, 'left');
            h.T('ميل الخط = 1/R', gx + gw / 2, gy + 14, '#7dd3fc', 10);
            h.T('علاقة V–I (خط مستقيم)', gx + gw / 2, gy - 18, '#bff3ff', 11);
            h.T(`${['I = V/R', 'V = I·R', 'R = V/I'][md]}  ·  V = ${V.toFixed(1)} V · I = ${I.toFixed(2)} A · R = ${R.toFixed(1)} Ω · P = ${P.toFixed(1)} W`, W / 2, H - 10, '#f8fafc', 12);
            return `قانون أوم: V = I·R. اختر المتغير الذي تريد حسابه: (0) التيار I = V/R، (1) الجهد V = I·R، (2) المقاومة R = V/I، وحرّك المتغيرين الآخرين. الآن V = ${V.toFixed(1)} V وI = ${I.toFixed(2)} A وR = ${R.toFixed(1)} Ω والقدرة P = V·I = ${P.toFixed(1)} W. عند ثبات R يتناسب I طرديًا مع V (خط مستقيم ميله 1/R)، وعند ثبات V يتناسب I عكسيًا مع R. يُوصل الأميتر على التوالي والفولتميتر على التوازي.`;
        } },
    refr: { c: [R('a', 'زاوية السقوط (°)', 0, 85, 1, 30), R('n', 'معامل الانكسار', 1, 2.4, .01, 1.5)],
        f(v) {
            const a = v.a * Math.PI / 180, r = Math.asin(Math.sin(a) / v.n);
            cx.fillStyle = '#38bdf833';
            cx.fillRect(0, 160, W, 160);
            cx.strokeStyle = '#64748b';
            cx.beginPath();
            cx.moveTo(320, 20);
            cx.lineTo(320, 300);
            cx.stroke();
            cx.strokeStyle = '#f87171';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(320 - 150 * Math.sin(a), 160 - 150 * Math.cos(a));
            cx.lineTo(320, 160);
            cx.lineTo(320 + 150 * Math.sin(r), 160 + 150 * Math.cos(r));
            cx.stroke();
            cx.lineWidth = 1;
            return `n₁sinθ₁ = n₂sinθ₂ → θ₂ = ${(r * 180 / Math.PI).toFixed(1)}°`;
        } },
    proj: { c: [R('a', 'زاوية الإطلاق (°)', 5, 85, 1, 45), R('v', 'السرعة (م/ث)', 5, 35, 1, 15)],
        f(v, t) {
            const a = v.a * Math.PI / 180, g = 9.8, T = 2 * v.v * Math.sin(a) / g, Rg = v.v * v.v * Math.sin(2 * a) / g, k = Math.min(60, 560 / Math.max(Rg, 1));
            cx.strokeStyle = '#475569';
            cx.beginPath();
            cx.moveTo(30, 290);
            cx.lineTo(620, 290);
            cx.stroke();
            cx.strokeStyle = '#38bdf8';
            cx.beginPath();
            for (let s = 0; s <= T; s += T / 60) {
                cx.lineTo(30 + v.v * Math.cos(a) * s * k, 290 - (v.v * Math.sin(a) * s - .5 * g * s * s) * k);
            }
            cx.stroke();
            const s = (t % (T + .6)), q = Math.min(s, T);
            cx.fillStyle = '#fbbf24';
            cx.beginPath();
            cx.arc(30 + v.v * Math.cos(a) * q * k, 290 - (v.v * Math.sin(a) * q - .5 * g * q * q) * k, 8, 0, 7);
            cx.fill();
            return `المدى = ${Rg.toFixed(1)} م · زمن التحليق = ${T.toFixed(2)} ث`;
        } },
    ph: { c: [R('Vb', 'حجم NaOH 0.1 M المضاف من السحاحة (mL)', 0, 50, .1, 10), R('ind', 'الكاشف (0 فينولفثالين، 1 ميثيل البرتقال)', 0, 1, 1, 0)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, Vb = v.Vb, fn = x => { const n = 2.5 - .1 * x, V = 25 + x; return Math.abs(n) < 1e-9 ? 7 : n > 0 ? -Math.log10(n / V) : 14 + Math.log10((-n) / V); }, pH = fn(Vb), mo = v.ind === 1;
            const col = mo ? (pH < 3.1 ? [220, 38, 38, .85] : pH < 4.4 ? [251, 146, 60, .85] : [250, 204, 21, .8]) : (pH < 8.2 ? [200, 230, 245, .25] : pH < 10 ? [236, 100, 170, Math.min(.9, .45 + (pH - 8.2) * .25)] : [217, 28, 128, .88]);
            const cn = mo ? (pH < 3.1 ? 'أحمر' : pH < 4.4 ? 'برتقالي' : 'أصفر') : (pH < 8.2 ? 'عديم اللون' : pH < 10 ? 'وردي فاتح' : 'وردي غامق (أرجواني)');
            const S0 = window.__yqT = window.__yqT || { last: Vb, t0: -9 };
            if (Math.abs(Vb - S0.last) > .04) {
                S0.t0 = T0;
                S0.last = Vb;
            }
            h.bg(W, H);
            const bx = 105, y0 = 50, y1 = 178, yl = y0 + Vb / 50 * (y1 - y0);
            cx.fillStyle = 'rgba(160,200,255,.35)';
            cx.fillRect(bx - 10, yl, 20, 184 - yl);
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 2.2;
            cx.strokeRect(bx - 11, 42, 22, 142);
            for (let m = 0; m <= 50; m += 5) {
                const y = y0 + m / 50 * (y1 - y0);
                cx.strokeStyle = '#9fb8cc';
                cx.lineWidth = 1;
                cx.beginPath();
                cx.moveTo(bx - 11, y);
                cx.lineTo(bx - (m % 10 ? 5 : 1), y);
                cx.stroke();
                if (m % 10 == 0)
                    h.T(String(m), bx - 16, y + 4, '#9fb8cc', 9, 'right');
            }
            cx.fillStyle = '#64748b';
            cx.fillRect(bx - 9, 186, 18, 8);
            cx.fillStyle = '#f59e0b';
            cx.fillRect(bx + 9, 188, 16, 4);
            h.L([[bx, 194], [bx, 205]], '#cfe8ff', 3);
            h.T('NaOH 0.1 M', bx + 22, 70, '#93c5fd', 11, 'left');
            h.T('سحاحة', bx + 22, 86, '#94a3b8', 10, 'left');
            const dt = T0 - S0.t0;
            if (dt < 1.1 && dt >= 0)
                for (let i = 0; i < 3; i++) {
                    const y = 205 + ((dt * 130 + i * 22) % 36);
                    cx.fillStyle = 'rgba(147,197,253,.9)';
                    cx.beginPath();
                    cx.arc(bx, y, 2.4, 0, 7);
                    cx.fill();
                }
            const fp = () => { cx.beginPath(); cx.moveTo(bx - 12, 242); cx.lineTo(bx + 12, 242); cx.lineTo(bx + 12, 258); cx.lineTo(bx + 52, 312); cx.lineTo(bx - 52, 312); cx.lineTo(bx - 12, 258); cx.closePath(); };
            cx.save();
            fp();
            cx.clip();
            cx.fillStyle = 'rgba(190,225,245,.3)';
            cx.fillRect(bx - 60, 276, 120, 40);
            cx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${col[3]})`;
            cx.fillRect(bx - 60, 276, 120, 40);
            cx.restore();
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 2.4;
            fp();
            cx.stroke();
            h.T('25 mL HCl 0.1 M + كاشف', bx + 20, H - 1, '#e2e8f0', 9);
            const x0 = 232, wd = 380, top = 36, bt = 236, X = m => x0 + m / 50 * wd, Y = p => bt - p / 14 * (bt - top);
            cx.fillStyle = 'rgba(255,255,255,.04)';
            cx.fillRect(x0, top, wd, bt - top);
            cx.fillStyle = mo ? 'rgba(251,146,60,.2)' : 'rgba(236,72,153,.2)';
            cx.fillRect(x0, Y(mo ? 4.4 : 10), wd, Y(mo ? 3.1 : 8.2) - Y(mo ? 4.4 : 10));
            h.T(mo ? 'مدى تغير لون ميثيل البرتقال (3.1–4.4)' : 'مدى تغير لون الفينولفثالين (8.2–10)', x0 + wd - 4, Y(mo ? 4.4 : 10) - 3, mo ? '#fdba74' : '#f9a8d4', 9, 'right');
            cx.strokeStyle = '#64748b';
            cx.lineWidth = 1.2;
            cx.strokeRect(x0, top, wd, bt - top);
            for (let p = 0; p <= 14; p += 2) {
                cx.beginPath();
                cx.moveTo(x0, Y(p));
                cx.lineTo(x0 - 4, Y(p));
                cx.stroke();
                h.T(String(p), x0 - 8, Y(p) + 3, '#94a3b8', 9, 'right');
            }
            for (let m = 0; m <= 50; m += 10)
                h.T(String(m), X(m), bt + 13, '#94a3b8', 9);
            h.T('pH', x0 - 8, top - 8, '#94a3b8', 10);
            h.T('V(NaOH) (mL)', x0 + wd / 2, bt + 27, '#94a3b8', 10);
            cx.setLineDash([4, 4]);
            cx.strokeStyle = '#a3e635';
            cx.beginPath();
            cx.moveTo(X(25), top);
            cx.lineTo(X(25), bt);
            cx.stroke();
            cx.setLineDash([]);
            h.T('نقطة التكافؤ 25.0 mL (pH = 7)', X(25) + 4, top + 12, '#bef264', 10, 'left');
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 2;
            cx.beginPath();
            for (let m = 0; m <= 50; m += .25) {
                const q = m ? cx.lineTo(X(m), Y(fn(m))) : cx.moveTo(X(m), Y(fn(m)));
            }
            cx.stroke();
            cx.fillStyle = '#fff';
            cx.strokeStyle = '#0ea5e9';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.arc(X(Vb), Y(pH), 6, 0, 7);
            cx.fill();
            cx.stroke();
            const stg = Vb < 24.5 ? 'قبل التكافؤ: الحمض زائد' : Vb <= 25.3 ? 'قرب نقطة التكافؤ: n(NaOH) ≈ n(HCl)' : 'بعد التكافؤ: القاعدة زائدة';
            h.T(`قراءة السحاحة: ${Vb.toFixed(1)} mL · pH = ${pH.toFixed(2)} · اللون: ${cn}`, x0 + wd / 2, bt + 46, '#f8fafc', 12);
            h.T(stg, x0 + wd / 2, bt + 62, '#fde68a', 12);
            return `المعايرة: تُضاف القاعدة NaOH (0.1 M) من السحاحة تدريجيًا إلى 25 mL من الحمض HCl (0.1 M) في الدورق مع الكاشف، ويُحرَّك الدورق باستمرار. نقطة التكافؤ تتحقق عندما n(H⁺) = n(OH⁻) أي عند 25.0 mL (pH = 7 لحمض وقاعدة قويين). ${mo ? 'ميثيل البرتقال يتحول من الأحمر إلى الأصفر عند pH ≈ 3.1–4.4 فيتغير لونه قبل نقطة التكافؤ بقليل.' : 'الفينولفثالين عديم اللون في الحمض ويصبح وردي عند pH ≥ 8.2، فتكون نقطة نهاية المعايرة أول قطرة تعطي لونًا ورديًا يثبت 30 ثانية.'} الآن أضيف ${Vb.toFixed(1)} mL فصار pH = ${pH.toFixed(2)} ولون المحلول ${cn}. لاحظ أن pH يقفز بسرعة قرب نقطة التكافؤ، لذلك حرّك المؤشر بخطوات صغيرة (0.1 mL) عند اقترابك من 25 mL. المعادلة: HCl + NaOH → NaCl + H₂O.`;
        } },
    pun: { c: [R('t', 'الصفة (0 طول الساق، 1 لون الأزهار، 2 لون البذور، 3 ملمس البذور)', 0, 3, 1, 0), R('p', 'الأب (0 نقي سائد، 1 خليط، 2 نقي متنحٍّ)', 0, 2, 1, 1), R('q', 'الأم (0 نقي سائد، 1 خليط، 2 نقي متنحٍّ)', 0, 2, 1, 1), R('di', 'التهجين (0 أحادي، 1 ثنائي مع صفة ثانية)', 0, 1, 1, 0), R('g', 'الجيل (1 = F1 من الأبوين، 2 = F2 من تزاوج أفراد F1)', 1, 2, 1, 1), R('n', 'عدد النسل المحاكى', 8, 200, 8, 48)],
        f(v, t) {
            const h = YQH(cx), TR = [{ A: 'T', n: ['ساق طويلة', 'ساق قصيرة'], g: ['T', 't'] }, { A: 'P', n: ['أزهار بنفسجية', 'أزهار بيضاء'], g: ['P', 'p'] }, { A: 'Y', n: ['بذور صفراء', 'بذور خضراء'], g: ['Y', 'y'] }, { A: 'R', n: ['بذور ملساء (مستديرة)', 'بذور مجعّدة'], g: ['R', 'r'] }], t1 = v.t | 0, t2 = t1 == 3 ? 2 : 3, di = v.di === 1, hs = i => { const q = Math.sin(i * 43.7 + v.p * 7 + v.q * 3.1 + t1 * 5) * 43758.5453; return q - Math.floor(q); };
            const GN = ['TT', 'Tt', 'tt'];
            const gt = (tr, k) => [TR[tr].g[0] + TR[tr].g[0], TR[tr].g[0] + TR[tr].g[1], TR[tr].g[1] + TR[tr].g[1]][k];
            const icon = (tr, dom, x, y, z) => {
                cx.save();
                cx.translate(x, y);
                cx.scale(z, z);
                if (tr == 0) {
                    const L = dom ? 34 : 15;
                    cx.strokeStyle = '#4ade80';
                    cx.lineWidth = 3.5;
                    cx.lineCap = 'round';
                    cx.beginPath();
                    cx.moveTo(0, 16);
                    cx.lineTo(0, 16 - L);
                    cx.stroke();
                    cx.fillStyle = '#22c55e';
                    for (let i = 0; i < (dom ? 3 : 2); i++) {
                        cx.beginPath();
                        cx.ellipse(-7, 12 - i * 11, 7, 3, -.5, 0, 7);
                        cx.ellipse(7, 6 - i * 11, 7, 3, .5, 0, 7);
                        cx.fill();
                    }
                    cx.fillStyle = '#92400e';
                    cx.fillRect(-9, 16, 18, 5);
                }
                else if (tr == 1) {
                    for (let i = 0; i < 5; i++) {
                        const a = i * 1.2566;
                        cx.fillStyle = dom ? '#8b5cf6' : '#f8fafc';
                        cx.strokeStyle = dom ? '#6d28d9' : '#cbd5e1';
                        cx.beginPath();
                        cx.arc(Math.cos(a) * 9, Math.sin(a) * 9 - 2, 7, 0, 7);
                        cx.fill();
                        cx.stroke();
                    }
                    cx.fillStyle = '#fde047';
                    cx.beginPath();
                    cx.arc(0, -2, 4, 0, 7);
                    cx.fill();
                }
                else if (tr == 2) {
                    cx.fillStyle = '#4d7c0f';
                    cx.beginPath();
                    cx.ellipse(0, 0, 22, 8, 0, 0, 7);
                    cx.fill();
                    for (let i = -1; i <= 1; i++) {
                        cx.fillStyle = dom ? '#facc15' : '#4ade80';
                        cx.strokeStyle = '#14532d';
                        cx.beginPath();
                        cx.arc(i * 12, 0, 5.5, 0, 7);
                        cx.fill();
                        cx.stroke();
                    }
                }
                else {
                    cx.fillStyle = '#d6b36b';
                    cx.strokeStyle = '#92400e';
                    cx.lineWidth = 1.5;
                    cx.beginPath();
                    if (dom)
                        cx.arc(0, 0, 12, 0, 7);
                    else {
                        for (let a = 0; a <= 6.28; a += .35) {
                            const r = 11 + 2.6 * Math.sin(a * 5);
                            cx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                        }
                    }
                    cx.closePath();
                    cx.fill();
                    cx.stroke();
                    if (!dom) {
                        cx.beginPath();
                        cx.moveTo(-8, -3);
                        cx.lineTo(6, 1);
                        cx.moveTo(-6, 5);
                        cx.lineTo(8, -5);
                        cx.stroke();
                    }
                    else {
                        cx.fillStyle = 'rgba(255,255,255,.5)';
                        cx.beginPath();
                        cx.arc(-4, -4, 3, 0, 7);
                        cx.fill();
                    }
                }
                cx.restore();
            };
            const gam = (g1, g2) => { const a = g1[0] === g1[1] ? [g1[0]] : [g1[0], g1[1]], b = g2 ? (g2[0] === g2[1] ? [g2[0]] : [g2[0], g2[1]]) : [null]; const o = []; (g1[0] === g1[1] ? [g1[0], g1[0]] : [g1[0], g1[1]]).forEach(x => (g2 ? (g2[0] === g2[1] ? [g2[0], g2[0]] : [g2[0], g2[1]]) : [null]).forEach(y => o.push([x, y]))); return o; };
            let p1 = [gt(t1, v.p | 0), di ? gt(t2, v.p | 0) : null], p2 = [gt(t1, v.q | 0), di ? gt(t2, v.q | 0) : null];
            const cross = (a, b) => { const ga = gam(a[0], a[1]), gb = gam(b[0], b[1]), cells = []; ga.forEach((x, i) => gb.forEach((y, j) => { const mk = (u, w) => [u, w].sort((m, n) => m === m.toUpperCase() ? -1 : 1).join(''); cells.push({ g1: mk(x[0], y[0]), g2: di ? mk(x[1], y[1]) : null, i, j }); })); return { ga, gb, cells }; };
            let C = cross(p1, p2), gen2 = false;
            if (v.g === 2) {
                const cnt = {};
                C.cells.forEach(c => { const k = c.g1 + '|' + c.g2; cnt[k] = (cnt[k] || 0) + 1; });
                const best = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0].split('|');
                p1 = p2 = [best[0], di ? best[1] : null];
                C = cross(p1, p2);
                gen2 = true;
            }
            const dom = g => g[0] === g[0].toUpperCase(), cls = c => (dom(c.g1) ? 0 : 1) + (di ? (dom(c.g2) ? 0 : 2) : 0), NC = di ? 4 : 2, tot = C.cells.length, cnt = [0, 0, 0, 0];
            C.cells.forEach(c => cnt[cls(c)]++);
            h.bg(W, H, '#102a1a', '#09170e');
            h.T(gen2 ? 'الآباء: أفراد F1' : 'الآباء (P)', 160, 22, '#bbf7d0', 12);
            [[p1, 60], [p2, 260]].forEach(([p, x], k) => { const g = p[0] + (di ? p[1] : ''); h.T((k ? '♀ ' : '♂ ') + g, x + 30, 66, '#fcd34d', 12); icon(t1, dom(p[0]), x, 46, .9); if (di)
                icon(t2, dom(p[1]), x + 34, 46, .9); h.T((dom(p[0]) ? TR[t1].n[0] : TR[t1].n[1]) + (di ? ' + ' + (dom(p[1]) ? TR[t2].n[0] : TR[t2].n[1]) : ''), x + (di ? 16 : 0), 86, '#cbd5e1', 9); });
            h.T('×', 210, 56, '#fff', 18);
            const cs = di ? 40 : 62, ox = 48, oy = 122;
            C.ga.forEach((x, i) => h.T(x[0] + (di ? x[1] : ''), ox + cs / 2 + i * cs, oy - 6, '#86efac', di ? 11 : 15));
            C.gb.forEach((y, j) => h.T(y[0] + (di ? y[1] : ''), ox - 20, oy + cs / 2 + j * cs + 4, '#fde68a', di ? 11 : 15));
            C.cells.forEach(c => { const x = ox + c.i * cs, y = oy + c.j * cs, k = cls(c); cx.fillStyle = ['rgba(74,222,128,.26)', 'rgba(250,204,21,.26)', 'rgba(96,165,250,.26)', 'rgba(244,114,182,.26)'][k]; cx.fillRect(x, y, cs, cs); cx.strokeStyle = '#cbd5e1'; cx.strokeRect(x, y, cs, cs); if (di) {
                h.T(c.g1 + c.g2, x + cs / 2, y + 14, '#fff', 10);
                icon(t1, dom(c.g1), x + 11, y + 30, .42);
                icon(t2, dom(c.g2), x + 29, y + 30, .42);
            }
            else {
                h.T(c.g1, x + cs / 2, y + 16, '#fff', 14);
                icon(t1, dom(c.g1), x + cs / 2, y + 38, .6);
            } });
            h.T(gen2 ? 'الجيل الثاني F2' : 'الجيل الأول F1 (النسل)', ox + cs * C.ga.length / 2, oy + cs * C.gb.length + 16, '#bff3ff', 11);
            const names = di ? [`${TR[t1].n[0]} + ${TR[t2].n[0]}`, `${TR[t1].n[0]} + ${TR[t2].n[1]}`, `${TR[t1].n[1]} + ${TR[t2].n[0]}`, `${TR[t1].n[1]} + ${TR[t2].n[1]}`] : [TR[t1].n[0], TR[t1].n[1]], obs = [0, 0, 0, 0];
            for (let i = 0; i < v.n; i++) {
                const c = C.cells[Math.floor(hs(i) * tot) % tot];
                obs[cls(c)]++;
            }
            const rx = 330;
            h.T('الطرز الشكلية للنسل', rx + 150, 22, '#bff3ff', 12);
            for (let k = 0; k < NC; k++) {
                const y = 48 + k * (di ? 46 : 78), col = ['#4ade80', '#facc15', '#60a5fa', '#f472b6'][k];
                cx.fillStyle = 'rgba(255,255,255,.06)';
                cx.fillRect(rx, y - 18, 300, di ? 40 : 70);
                icon(t1, k % 2 == 0, rx + 22, y + (di ? 2 : 10), di ? .7 : 1);
                if (di)
                    icon(t2, k < 2, rx + 54, y + 2, .7);
                h.T(names[k], rx + (di ? 84 : 60), y + (di ? -2 : -2), '#e2e8f0', 10, 'left');
                const e = cnt[k] / tot;
                h.T(`متوقع ${cnt[k]}/${tot} (${(e * 100).toFixed(1)}%)`, rx + (di ? 84 : 60), y + 12, col, 10, 'left');
                cx.fillStyle = '#1e293b';
                cx.fillRect(rx + (di ? 84 : 60), y + (di ? 18 : 22), 200, 6);
                cx.fillStyle = col;
                cx.fillRect(rx + (di ? 84 : 60), y + (di ? 18 : 22), 200 * e, 6);
                cx.fillStyle = '#fff';
                cx.fillRect(rx + (di ? 84 : 60) + 200 * obs[k] / v.n - 1, y + (di ? 15 : 19), 3, 12);
                if (!di)
                    h.T(`في عينة من ${v.n}: ${obs[k]} (${(obs[k] / v.n * 100).toFixed(0)}%)`, rx + 60, y + 42, '#94a3b8', 10, 'left');
            }
            const ratio = cnt.slice(0, NC).filter(x => x > 0).join(' : ');
            h.T(`النسبة المظهرية المتوقعة = ${ratio}`, rx + 150, H - 30, '#fde68a', 13);
            h.T('الخط الأبيض = ما ظهر في العينة العشوائية', rx + 150, H - 12, '#94a3b8', 10);
            const gs = C.cells.reduce((o, c) => { const k = c.g1 + (c.g2 || ''); o[k] = (o[k] || 0) + 1; return o; }, {});
            return `قوانين مندل: لكل صفة أليلان؛ الأليل السائد (${TR[t1].g[0]}: ${TR[t1].n[0]}) يُخفي المتنحي (${TR[t1].g[1]}: ${TR[t1].n[1]}) في الحالة الخليطة، فيظهر المتنحي فقط في النقي المتنحي. تنفصل الأليلات عند تكوين الأمشاج (قانون الفصل) فتنتج أمشاج مختلفة. ${gen2 ? 'تزاوج أفراد الجيل الأول F1 ينتج الجيل الثاني F2.' : 'الجيل الأول F1 ناتج عن تزاوج الأبوين.'} الطرز الجينية المتوقعة: ${Object.entries(gs).map(([k, x]) => k + '×' + x).join('، ')} (من ${tot}). النسبة المظهرية المتوقعة ${ratio}${di ? ' — في التهجين الثنائي لـ AaBb × AaBb تظهر النسبة 9:3:3:1 لأن الصفتين تتوزعان باستقلال (قانون التوزيع المستقل)' : ' — لتزاوج الخليطين Tt × Tt تظهر النسبة 3:1'}. العينة العشوائية قد تنحرف عن النسبة المتوقعة، وتقترب منها كلما زاد عدد النسل.`;
        } }
};
Object.assign(S, {
    circ: { c: [R('n', 'عدد المصابيح', 1, 4, 1, 2), R('m', 'التوصيل (0 تسلسل، 1 توازٍ)', 0, 1, 1, 0)],
        f(v, t) {
            const h = YQH(cx), n = v.n, par = !!v.m, Vb = 6, Rl = 12, Rt = par ? Rl / n : Rl * n, I = Vb / Rt, Il = par ? Vb / Rl : I, b = Math.min(1, Il * Il * Rl / 3), L = 100, Tp = 96, Bt = 250, cy = 173;
            h.bg(W, H);
            if (!par) {
                const xs = [...Array(n)].map((_, i) => 190 + (i + .5) * (300 / n));
                let top = [[L, cy - 24], [L, Tp]];
                xs.forEach((x, i) => { top.push([x - 18, Tp]); h.L(top); top = [[x + 18, Tp]]; });
                top.push([540, Tp], [540, Bt], [342, Bt]);
                h.L(top);
                h.L([[298, Bt], [L, Bt], [L, cy + 24]]);
                xs.forEach(x => h.lamp(x, Tp, b));
                h.dots([[L, cy - 24], [L, Tp], [540, Tp], [540, Bt], [L, Bt], [L, cy + 24]].reverse(), 20, (t || performance.now() / 1000) * (.03 + I * .1), '#38bdf8', 3);
            }
            else {
                const xs = [...Array(n)].map((_, i) => 270 + i * 80), xe = xs[n - 1];
                h.L([[L, cy - 24], [L, Tp], [xe, Tp]]);
                h.L([[xe, Bt], [200, Bt]]);
                h.L([[142, Bt], [L, Bt], [L, cy + 24]]);
                xs.forEach(x => { h.L([[x, Tp], [x, cy - 18]]); h.L([[x, cy + 18], [x, Bt]]); h.lamp(x, cy, b); [[x, Tp], [x, Bt]].forEach(q => { cx.fillStyle = '#e2e8f0'; cx.beginPath(); cx.arc(q[0], q[1], 4, 0, 7); cx.fill(); }); });
                h.dots([[L, cy - 24], [L, Tp], [xe, Tp], [xe, Bt], [L, Bt], [L, cy + 24]].reverse(), 20, (t || performance.now() / 1000) * (.03 + I * .06), '#38bdf8', 3);
            }
            h.cell(L, cy, Vb);
            h.meter(par ? 171 : 320, Bt, 'A', I.toFixed(2) + ' A', '#34d399');
            h.T(`${par ? 'توصيل على التوازي' : 'توصيل على التوالي'} · عدد المصابيح = ${n} · R_total = ${Rt.toFixed(1)} Ω · I = ${I.toFixed(2)} A`, W / 2, H - 14, '#f8fafc', 13);
            return `${par ? 'في التوصيل على التوازي يتساوى الجهد على كل مصباح (6 V) فيبقى سطوعها عاليًا، ويزداد التيار الكلي بزيادة عدد المصابيح لأن المقاومة المكافئة تقل: 1/R = 1/R₁ + 1/R₂ + …' : 'في التوصيل على التوالي يمر التيار نفسه في كل المصابيح ويتوزع الجهد بينها، فيقل سطوع كل مصباح كلما زاد عددها، وتزداد المقاومة الكلية: R = R₁ + R₂ + …'} هنا R_total = ${Rt.toFixed(1)} Ω والتيار I = ${I.toFixed(2)} A (كل مصباح 12 Ω والبطارية 6 V). إذا احترق مصباح في التوالي ينقطع التيار عن الجميع، أما في التوازي فتبقى بقية المصابيح مضيئة.`;
        } },
    lens: { c: [R('u', 'بعد الجسم عن العدسة (سم)', 5, 60, 1, 30), R('f', 'البعد البؤري (سم)', 5, 25, 1, 10), R('kind', 'نوع العدسة (0 محدبة، 1 مقعرة)', 0, 1, 1, 0)],
        f(v) {
            const convex = v.kind === 0, F = convex ? v.f : -v.f, u = v.u, AY = H / 2, x0 = W / 2 + 10, h = 46, den = 1 / F - 1 / u, inf = Math.abs(den) < 1e-6, q = inf ? Infinity : 1 / den, m = inf ? Infinity : -q / u, fa = v.f;
            const L = Math.max(u, q < 0 && isFinite(q) ? -q : 0, 2 * fa) + 3, Rr = Math.max(q > 0 && isFinite(q) ? q : 0, 2 * fa) + 3, sc = Math.max(1.4, Math.min(5, (x0 - 18) / L, (W - 18 - x0) / Rr));
            const g = cx.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, '#06182b');
            g.addColorStop(1, '#0c2b45');
            cx.fillStyle = g;
            cx.fillRect(0, 0, W, H);
            const ln = (a, b, c2, d, col, dash, w) => { cx.strokeStyle = col; cx.lineWidth = w || 1.8; cx.setLineDash(dash ? [6, 5] : []); cx.beginPath(); cx.moveTo(a, b); cx.lineTo(c2, d); cx.stroke(); cx.setLineDash([]); };
            const tx = (t, x, y, col, al, sz) => { cx.fillStyle = col; cx.font = `700 ${sz || 11}px Cairo,Tahoma`; cx.textAlign = al || 'center'; cx.fillText(t, x, y); };
            ln(12, AY, W - 12, AY, '#64809a', 0, 1.2);
            ln(x0, AY - 92, x0, AY + 92, 'rgba(139,229,247,.22)', 1, 1);
            const step = sc >= 3 ? 5 : 10;
            for (let d = step; d * sc < Math.max(x0, W - x0) - 20; d += step) {
                [-1, 1].forEach(s => { const X = x0 + s * d * sc; ln(X, AY - 3, X, AY + 3, '#64809a', 0, 1); if (d % (step * 2) == 0)
                    tx(String(d), X, AY + 16, '#7f98ae'); });
            }
            tx('سم', W - 22, AY + 16, '#7f98ae');
            const top = AY - 82, bot = AY + 82;
            cx.beginPath();
            if (convex) {
                cx.moveTo(x0, top);
                cx.bezierCurveTo(x0 + 24, top + 32, x0 + 24, bot - 32, x0, bot);
                cx.bezierCurveTo(x0 - 24, bot - 32, x0 - 24, top + 32, x0, top);
            }
            else {
                cx.moveTo(x0 - 14, top);
                cx.lineTo(x0 + 14, top);
                cx.bezierCurveTo(x0 + 3, top + 32, x0 + 3, bot - 32, x0 + 14, bot);
                cx.lineTo(x0 - 14, bot);
                cx.bezierCurveTo(x0 - 3, bot - 32, x0 - 3, top + 32, x0 - 14, top);
            }
            const lg = cx.createLinearGradient(x0 - 24, 0, x0 + 24, 0);
            lg.addColorStop(0, 'rgba(120,215,245,.45)');
            lg.addColorStop(.5, 'rgba(190,240,255,.25)');
            lg.addColorStop(1, 'rgba(120,215,245,.45)');
            cx.fillStyle = lg;
            cx.fill();
            cx.strokeStyle = '#9be8fa';
            cx.lineWidth = 2;
            cx.stroke();
            [[top, -1], [bot, 1]].forEach(([y, s]) => { const o = convex ? s : -s; cx.fillStyle = '#9be8fa'; cx.beginPath(); cx.moveTo(x0, y + o * 8); cx.lineTo(x0 - 6, y - o * 3); cx.lineTo(x0 + 6, y - o * 3); cx.closePath(); cx.fill(); });
            tx(convex ? 'عدسة محدبة' : 'عدسة مقعرة', x0, top - 8, '#bff3ff', 'center', 12);
            [[-1, 'F₁'], [1, 'F₂']].forEach(([s, l]) => { const X = x0 + s * fa * sc; cx.fillStyle = '#fbbf24'; cx.beginPath(); cx.arc(X, AY, 4.5, 0, 7); cx.fill(); tx(l, X, AY - 9, '#fde68a'); tx('f=' + (convex ? '+' : '−') + fa, X, AY + 30, '#fde68a', 'center', 10); const X2 = x0 + s * 2 * fa * sc; if (X2 > 10 && X2 < W - 10) {
                cx.fillStyle = '#f59e0b';
                cx.beginPath();
                cx.arc(X2, AY, 3, 0, 7);
                cx.fill();
                tx('2' + l, X2, AY - 9, '#fcd34d', 'center', 10);
            } });
            const ox = x0 - u * sc, ty = AY - h, arrow = (X, Y, col, dash) => { ln(X, AY, X, Y, col, dash, 3); const s = Y < AY ? 1 : -1; cx.fillStyle = col; cx.beginPath(); cx.moveTo(X, Y); cx.lineTo(X - 6, Y + 10 * s); cx.lineTo(X + 6, Y + 10 * s); cx.closePath(); cx.fill(); };
            arrow(ox, ty, '#fbbf24');
            tx('الجسم', ox, AY + 46, '#fbbf24');
            let ix = 0, iy = 0;
            if (!inf) {
                ix = x0 + q * sc;
                iy = AY - h * m;
                const right = (px, py, dx, dy) => { if (dx <= 0.001)
                    return; const t = (W - 8 - px) / dx; ln(px, py, px + dx * t, py + dy * t, ''); };
                const ray = (py, dirx, diry, col) => {
                    ln(ox, ty, x0, py, col);
                    const real = q > 0;
                    if (dirx === null) { }
                    let dx, dy;
                    if (diry === 0) {
                        dx = 1;
                        dy = 0;
                    }
                    else {
                        dx = dirx;
                        dy = diry;
                    }
                    const t = (W - 8 - x0) / dx;
                    ln(x0, py, x0 + dx * t, py + dy * t, col);
                    if (!real)
                        ln(x0, py, ix, iy, col, 1, 1.4);
                };
                // 1) موازٍ للمحور 2) عبر المركز 3) عبر البؤرة
                const real = q > 0, r1 = real ? [ix - x0, iy - (AY - h)] : [x0 - ix, (AY - h) - iy];
                ray(AY - h, r1[0], r1[1], '#38bdf8');
                ln(ox, ty, x0, AY, '#a78bfa');
                {
                    const dx = x0 - ox, dy = AY - ty, t = (W - 8 - x0) / dx;
                    ln(x0, AY, x0 + dx * t, AY + dy * t, '#a78bfa');
                }
                if (!real)
                    ln(x0, AY, ix, iy, '#a78bfa', 1, 1.4);
                if (Math.abs(iy - AY) < 78)
                    ray(iy, 1, 0, '#34d399');
                if (ix > 6 && ix < W - 6 && Math.abs(iy - AY) < 175) {
                    arrow(ix, iy, real ? '#34d399' : '#fb7185', !real);
                    tx('الصورة', ix, iy > AY ? iy + 22 : iy - 14, real ? '#34d399' : '#fb7185');
                }
            }
            else {
                const dx = fa * sc, dy = h;
                [[AY - h, dx, dy], [AY, x0 - ox, AY - ty]].forEach(([py, a, b], i) => { ln(ox, ty, x0, py, i ? '#a78bfa' : '#38bdf8'); const t = (W - 8 - x0) / a; ln(x0, py, x0 + a * t, py + b * t, i ? '#a78bfa' : '#38bdf8'); });
                tx('الأشعة تخرج متوازية: لا تتكون صورة', W / 2, H - 10, '#fde68a', 'center', 12);
            }
            const sg = n => n > 0 ? '+' + n : String(n), P = 100 / F, mm = Math.abs(m);
            let nat, loc, rule;
            if (!convex) {
                nat = 'تقديرية، معتدلة، مصغّرة';
                loc = `على جانب الجسم نفسه، بين العدسة والبؤرة F₁ (على بعد ${Math.abs(q).toFixed(1)} سم من العدسة)`;
                rule = 'العدسة المقعرة تعطي دائمًا صورة تقديرية معتدلة مصغّرة بين العدسة والبؤرة، مهما كان موضع الجسم.';
            }
            else if (inf) {
                nat = 'لا تتكوّن صورة (الأشعة المنكسرة متوازية)';
                loc = 'تقع في اللانهاية';
                rule = 'الجسم عند البؤرة (u = f).';
            }
            else if (q < 0) {
                nat = 'تقديرية، معتدلة، مكبّرة';
                loc = `على جانب الجسم نفسه، أبعد من الجسم (على بعد ${(-q).toFixed(1)} سم من العدسة)`;
                rule = 'الجسم بين العدسة والبؤرة (u < f): تعمل العدسة كعدسة مكبّرة.';
            }
            else {
                const nm = Math.abs(u - 2 * fa) < .5 ? 'مساوية للجسم' : mm < 1 ? 'مصغّرة' : 'مكبّرة';
                nat = 'حقيقية، مقلوبة، ' + nm;
                loc = Math.abs(u - 2 * fa) < .5 ? `عند 2F₂ تمامًا (v = ${q.toFixed(1)} سم)` : u > 2 * fa ? `بين F₂ و2F₂ (v = ${q.toFixed(1)} سم)` : `بعد 2F₂ (v = ${q.toFixed(1)} سم)`;
                rule = u > 2 * fa ? 'الجسم أبعد من 2F (u > 2f): صورة حقيقية مقلوبة مصغّرة بين F₂ و2F₂.' : Math.abs(u - 2 * fa) < .5 ? 'الجسم عند 2F: صورة حقيقية مقلوبة مساوية للجسم عند 2F₂.' : 'الجسم بين F و2F: صورة حقيقية مقلوبة مكبّرة أبعد من 2F₂.';
            }
            return `📐 ${convex ? 'عدسة محدبة (مجمِّعة)' : 'عدسة مقعرة (مفرِّقة)'}: البعد البؤري f = ${sg(F)} سم (القدرة ${P.toFixed(1)} ديوبتر). البؤرتان F₁ وF₂ على بعد ${fa} سم من مركز العدسة على جانبيها (الإشارة ${convex ? 'موجبة لأن البؤرة حقيقية' : 'سالبة لأن البؤرة تقديرية'}).\n📍 مكان الصورة: ${loc}.\n🔍 صفات الصورة: ${nat}${inf ? '' : `، التكبير m = ${m.toFixed(2)} (طول الصورة ${(mm * 100).toFixed(0)}% من طول الجسم)`}.\n✏️ العلاقات: 1/f = 1/u + 1/v ⟹ ${inf ? '1/v = 0' : `v = ${q.toFixed(1)} سم`}، m = −v/u. ${rule}\n🎨 الأشعة: الأزرق موازٍ للمحور، البنفسجي عبر المركز، الأخضر عبر البؤرة. الخط المتقطع امتداد وهمي للأشعة (صورة تقديرية).`;
        } },
    acid: { c: [R('p', 'قيمة pH', 0, 14, .1, 7)],
        f(v) { const p = v.p, h = p < 7 ? p / 7 * 120 : 120 + (p - 7) / 7 * 150; const color = `hsl(${h},85%,55%)`; const g = cx.createLinearGradient(0, 90, 0, 285); g.addColorStop(0, color.replace(')', ',.82)').replace('hsl', 'hsla')); g.addColorStop(1, color); cx.fillStyle = 'rgba(220,244,250,.12)'; cx.beginPath(); cx.moveTo(265, 62); cx.lineTo(375, 62); cx.lineTo(375, 100); cx.lineTo(435, 265); cx.quadraticCurveTo(440, 282, 420, 286); cx.lineTo(220, 286); cx.quadraticCurveTo(200, 282, 205, 265); cx.lineTo(265, 100); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(230,250,255,.85)'; cx.lineWidth = 3; cx.stroke(); cx.fillStyle = color; cx.beginPath(); cx.moveTo(235, 190); cx.quadraticCurveTo(320, 184, 405, 190); cx.lineTo(430, 265); cx.quadraticCurveTo(434, 278, 416, 279); cx.lineTo(224, 279); cx.quadraticCurveTo(207, 278, 212, 263); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(273, 75); cx.lineTo(273, 115); cx.stroke(); cx.fillStyle = '#eafaff'; cx.font = '700 16px Cairo'; cx.fillText('pH ' + p.toFixed(1), 20, 30); return `[H⁺] = ${sciH(p)} مول/لتر · pOH = ${(14 - p).toFixed(1)} · المحلول ${p < 6.95 ? 'حمضي' : p > 7.05 ? 'قاعدي' : 'متعادل'} · كل وحدة pH تعني تغيّر [H⁺] عشرة أضعاف`; } },
    spring: { c: [R('m', 'الكتلة (جم)', 0, 500, 10, 100), R('k', 'ثابت النابض (N/m)', 5, 100, 1, 20)],
        f(v) {
            const x = v.m / 1000 * 9.8 / v.k, len = 60 + Math.min(x, .6) * 350;
            cx.strokeStyle = '#e2e8f0';
            cx.beginPath();
            cx.moveTo(320, 20);
            for (let i = 1; i <= 14; i++)
                cx.lineTo(320 + (i % 2 ? 18 : -18), 20 + len * i / 14);
            cx.stroke();
            cx.fillStyle = '#f59e0b';
            cx.fillRect(295, 20 + len, 50, 34);
            return `F = k·x → x = mg/k = ${(x * 100).toFixed(1)} سم (قوة الشد ${(v.m / 1000 * 9.8).toFixed(2)} نيوتن)`;
        } },
    wave: { c: [R('fq', 'التردد (هرتز)', 1, 10, .5, 2), R('l', 'الطول الموجي (م)', .5, 5, .1, 2)],
        f(v, t) { cx.strokeStyle = '#38bdf8'; cx.lineWidth = 3; cx.beginPath(); for (let x = 0; x <= 640; x += 4) {
            const y = 160 - 70 * Math.sin(2 * Math.PI * (x / (v.l * 60) - v.fq * t * .15));
            x ? cx.lineTo(x, y) : cx.moveTo(x, y);
        } cx.stroke(); cx.lineWidth = 1; return `v = f·λ = ${v.fq} × ${v.l} = ${(v.fq * v.l).toFixed(2)} م/ث`; } },
    mol: { c: [R('m', 'كتلة NaCl (جم)', 1, 60, 1, 10), R('V', 'حجم المحلول (مل)', 100, 1000, 50, 500)],
        f(v) {
            const M = v.m / 58.5 / (v.V / 1000), h = v.V / 1000 * 200;
            cx.fillStyle = `rgba(56,189,248,${Math.min(.9, .15 + M * .4)})`;
            cx.fillRect(250, 290 - h, 140, h);
            cx.strokeStyle = '#e2e8f0';
            cx.strokeRect(250, 60, 140, 230);
            return `n = m/M = ${(v.m / 58.5).toFixed(3)} مول · التركيز = n/V = ${M.toFixed(3)} مول/لتر`;
        } },
    rate: { c: [R('c', 'التركيز (م)', .1, 2, .1, 1), R('T', 'الحرارة (°س)', 10, 80, 1, 25)],
        f(v, t) {
            const r = v.c * Math.pow(2, (v.T - 25) / 10), n = Math.min(25, Math.ceil(r * 4));
            for (let i = 0; i < n; i++) {
                const y = 280 - ((t * (40 + r * 15) + i * 47) % 230);
                cx.fillStyle = '#bae6fd';
                cx.beginPath();
                cx.arc(200 + (i * 37) % 240, y, 5, 0, 7);
                cx.fill();
            }
            return `سرعة التفاعل النسبية ≈ ${r.toFixed(2)} (تتناسب طردياً مع التركيز، وتتضاعف تقريباً لكل ارتفاع 10°س)`;
        } },
    faraday: { c: [R('N', 'عدد لفات الملف', 10, 1000, 10, 200), R('s', 'سرعة حركة المغناطيس / الدوران', .1, 3, .1, 1), R('B', 'شدة المجال المغناطيسي B (T)', .05, .5, .05, .2), R('m', 'التجربة (0 مغناطيس متحرك، 1 مولد: ملف يدور)', 0, 1, 1, 0)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, st = window.__yqF3 = window.__yqF3 || { b: [], tl: T0, ph: 0 }, dt = Math.min(.05, Math.max(0, T0 - st.tl));
            st.tl = T0;
            const gen = v.m === 1, fr = (gen ? 1 : .5) * v.s, w = 2 * Math.PI * fr;
            st.ph += dt * w;
            const A0 = gen ? .01 : .002, Am = .12, x0 = .04, Rc = v.N * .02, RL = 10;
            const emfAt = ph => { if (gen)
                return v.N * v.B * A0 * w * Math.sin(ph); const x = Am * Math.sin(ph), vx = Am * w * Math.cos(ph), q = 1 + Math.pow(x / x0, 2); return v.N * 3 * v.B * A0 * x / (x0 * x0 * Math.pow(q, 2.5)) * vx; };
            let pk = 0;
            for (let i = 0; i < 72; i++)
                pk = Math.max(pk, Math.abs(emfAt(i / 72 * 2 * Math.PI)));
            const e = emfAt(st.ph), I = e / (Rc + RL), Vt = e - I * Rc;
            st.b.push(Vt);
            if (st.b.length > 240)
                st.b.shift();
            const RG = [.02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100], rng = RG.find(r => r >= pk * 1.05) || 200, fmt = x => Math.abs(x) < 1 ? (x * 1000).toFixed(1) + ' mV' : x.toFixed(2) + ' V';
            h.bg(W, H);
            const LX = 130, RX = 540, TY = 70, BY = 272, CXc = 260;
            h.L([[CXc - 48, TY], [LX, TY], [LX, BY], [220, BY]]);
            h.L([[300, BY], [395, BY]]);
            h.L([[465, BY], [RX, BY], [RX, TY], [CXc + 48, TY]]);
            h.L([[LX, 205], [312, 205]], '#93c5fd', 3);
            h.L([[RX, 205], [358, 205]], '#93c5fd', 3);
            [[LX, 205], [RX, 205]].forEach(q => { cx.fillStyle = '#e2e8f0'; cx.beginPath(); cx.arc(q[0], q[1], 4.5, 0, 7); cx.fill(); });
            h.dots([[LX, TY], [LX, BY], [RX, BY], [RX, TY]], 14, st.ph * .35 * (e > 0 ? 1 : -1) * Math.min(1, Math.abs(I) * 3 + .1), '#38bdf8', 2.6);
            const loops = Math.min(26, Math.round(v.N / 40) + 4), lw = 70;
            if (!gen) {
                for (let i = 0; i < loops; i++) {
                    const dx = -lw / 2 + i * lw / (loops - 1);
                    cx.strokeStyle = i % 2 ? '#d97706' : '#f59e0b';
                    cx.lineWidth = 2.2;
                    cx.beginPath();
                    cx.ellipse(CXc + dx, TY, 9, 32, 0, 0, 7);
                    cx.stroke();
                }
                h.T(`ملف: ${v.N} لفة`, CXc, TY + 50, '#fcd34d', 11);
                const mx = CXc + Am * Math.sin(st.ph) * 1000 * 1.1;
                cx.fillStyle = '#ef4444';
                cx.fillRect(mx - 48, TY - 12, 48, 24);
                cx.fillStyle = '#3b82f6';
                cx.fillRect(mx, TY - 12, 48, 24);
                h.T('N', mx - 24, TY + 4, '#fff', 13);
                h.T('S', mx + 24, TY + 4, '#fff', 13);
                cx.strokeStyle = 'rgba(148,163,184,.4)';
                cx.lineWidth = 1;
                for (let k = 1; k <= 3; k++) {
                    cx.beginPath();
                    cx.ellipse(mx, TY, 60 + k * 14, 18 + k * 14, 0, -Math.PI / 2.2, Math.PI / 2.2);
                    cx.stroke();
                    cx.beginPath();
                    cx.ellipse(mx, TY, 60 + k * 14, 18 + k * 14, 0, Math.PI - Math.PI / 2.2, Math.PI + Math.PI / 2.2);
                    cx.stroke();
                }
            }
            else {
                cx.fillStyle = '#ef4444';
                cx.fillRect(CXc - 92, TY - 42, 26, 84);
                cx.fillStyle = '#3b82f6';
                cx.fillRect(CXc + 66, TY - 42, 26, 84);
                h.T('N', CXc - 79, TY + 4, '#fff', 14);
                h.T('S', CXc + 79, TY + 4, '#fff', 14);
                cx.strokeStyle = 'rgba(148,163,184,.4)';
                for (let k = -2; k <= 2; k++) {
                    cx.beginPath();
                    cx.moveTo(CXc - 64, TY + k * 14);
                    cx.lineTo(CXc + 64, TY + k * 14);
                    cx.stroke();
                    h.arrow(CXc + 10, TY + k * 14, 1, 0, 'rgba(148,163,184,.6)');
                }
                const wd = Math.abs(Math.cos(st.ph)) * 34, sg = Math.cos(st.ph) >= 0;
                cx.strokeStyle = '#f59e0b';
                cx.lineWidth = 3;
                cx.strokeRect(CXc - wd, TY - 28, 2 * wd, 56);
                cx.fillStyle = 'rgba(245,158,11,.15)';
                cx.fillRect(CXc - wd, TY - 28, 2 * wd, 56);
                h.T(`ملف مستطيل ${v.N} لفة`, CXc, TY + 50, '#fcd34d', 11);
                cx.fillStyle = '#94a3b8';
                cx.fillRect(CXc - 48, TY - 3, 8, 6);
                cx.fillRect(CXc + 40, TY - 3, 8, 6);
            }
            const ga = Math.max(-1, Math.min(1, Vt / rng)), dx = 335, dy = 205;
            cx.fillStyle = '#0b1f2e';
            cx.strokeStyle = '#e2e8f0';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.arc(dx, dy, 24, 0, 7);
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.arc(dx, dy, 22, 0, 7);
            cx.clip();
            for (let k = -5; k <= 5; k++) {
                const a = -Math.PI / 2 + k * .25;
                cx.strokeStyle = '#64748b';
                cx.beginPath();
                cx.moveTo(dx + 14 * Math.cos(a), dy + 14 * Math.sin(a));
                cx.lineTo(dx + 20 * Math.cos(a), dy + 20 * Math.sin(a));
                cx.stroke();
            }
            const na = -Math.PI / 2 + ga * 1.25;
            cx.strokeStyle = '#fb7185';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(dx, dy);
            cx.lineTo(dx + 18 * Math.cos(na), dy + 18 * Math.sin(na));
            cx.stroke();
            cx.restore();
            h.T('V', dx, dy + 38, '#93c5fd', 12);
            h.T(fmt(Vt), dx, dy - 34, '#93c5fd', 12);
            h.T(`المدى ±${rng} V`, dx, dy + 52, '#94a3b8', 9);
            h.meter(310, BY, 'A', null, '#34d399');
            h.T((Math.abs(I) < 1 ? (I * 1000).toFixed(1) + ' mA' : I.toFixed(2) + ' A'), 310, BY + 34, '#34d399', 11);
            h.lamp(430, BY, Math.min(1, I * I * RL / .6));
            h.T('مصباح R = 10 Ω', 430, BY + 34, '#fde68a', 10);
            const sx = 380, sy = 30, sw = 250, sh = 100;
            cx.fillStyle = '#071827';
            cx.fillRect(sx, sy, sw, sh);
            cx.strokeStyle = '#475569';
            cx.strokeRect(sx, sy, sw, sh);
            cx.strokeStyle = '#334155';
            cx.beginPath();
            cx.moveTo(sx, sy + sh / 2);
            cx.lineTo(sx + sw, sy + sh / 2);
            cx.stroke();
            cx.strokeStyle = '#facc15';
            cx.lineWidth = 1.6;
            cx.beginPath();
            st.b.forEach((q, i) => { const X = sx + i * sw / 240, Y = sy + sh / 2 - Math.max(-1, Math.min(1, q / rng)) * sh / 2 * .9; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); });
            cx.stroke();
            h.T('الجهد على الملف مع الزمن', sx + sw / 2, sy - 4, '#fde68a', 10);
            h.T(`ε = ${fmt(e)} · الجهد الطرفي V = ε − I·r = ${fmt(Vt)} · r = ${Rc.toFixed(1)} Ω`, W / 2, H - 3, '#f8fafc', 11);
            return `قانون فاراداي: ε = −N·ΔΦ/Δt حيث التدفق Φ = B·A·cosθ. ${gen ? 'في المولد يدور الملف في مجال منتظم فيتغير التدفق جيبيًا وتتولد قوة دافعة متناوبة ε = N·B·A·ω·sinωt قيمتها العظمى ' + fmt(pk) + '.' : 'عند اقتراب القطب N من الملف يزداد التدفق فيتولد تيار يعاكس هذا الزيادة (قانون لنز)، وعند الابتعاد ينعكس اتجاه التيار؛ والقيمة العظمى هنا ' + fmt(pk) + '.'} تزداد القوة الدافعة بزيادة عدد اللفات N=${v.N} (بالتناسب)، وبزيادة سرعة الحركة ${v.s}، وبزيادة شدة المجال B=${v.B} T. الدارة مغلقة: الملف مصدر بمقاومة داخلية r = ${Rc.toFixed(1)} Ω (تزداد بزيادة اللفات) موصول بمصباح 10 Ω وأميتر على التوالي، ومقياس الجهد (فولتميتر) موصول على التوازي بين طرفي الملف فيقرأ الجهد الطرفي V = ε − I·r، ويتغير مداه تلقائيًا للحصول على قراءة أدق.`;
        } },
    decay: { c: [R('T', 'عمر النصف (ث)', 1, 20, 1, 5)],
        f(v, t) { const tt = t % 60; cx.strokeStyle = '#38bdf8'; cx.beginPath(); for (let s = 0; s <= 60; s += .5) {
            const X = 40 + s * 9.5, Y = 290 - Math.pow(.5, s / v.T) * 250;
            s ? cx.lineTo(X, Y) : cx.moveTo(X, Y);
        } cx.stroke(); const N = Math.pow(.5, tt / v.T) * 100; cx.fillStyle = '#f472b6'; cx.beginPath(); cx.arc(40 + tt * 9.5, 290 - N * 2.5, 7, 0, 7); cx.fill(); return `N = N₀(½)^(t/T½) → عند t=${tt.toFixed(0)} ث يتبقى ${N.toFixed(1)}٪ من النواة`; } },
    moon: { c: [R('d', 'اليوم من الشهر القمري (day)', 0, 29.5, .5, 7)],
        f(v, t) {
            const h = YQH(cx), d = v.d, th = 2 * Math.PI * d / 29.5, ex = 300, ey = 170, OR = 105, sx = 62, k = Math.cos(th), ill = (1 - k) / 2 * 100;
            h.bg(W, H, '#050d1a', '#0a1a30');
            const sg = cx.createRadialGradient(sx, ey, 4, sx, ey, 40);
            sg.addColorStop(0, '#fff7c2');
            sg.addColorStop(1, '#f59e0b');
            cx.fillStyle = sg;
            cx.beginPath();
            cx.arc(sx, ey, 34, 0, 7);
            cx.fill();
            h.T('الشمس', sx, ey + 56, '#fde68a', 12);
            cx.strokeStyle = 'rgba(253,224,71,.28)';
            cx.lineWidth = 1.5;
            for (let j = -3; j <= 3; j++) {
                const y = ey + j * 30;
                cx.beginPath();
                cx.moveTo(sx + 44, y);
                cx.lineTo(448, y);
                cx.stroke();
                h.arrow(448, y, 1, 0, 'rgba(253,224,71,.5)');
            }
            h.T('أشعة الشمس', 330, 36, '#fde68a', 11);
            cx.setLineDash([4, 6]);
            cx.strokeStyle = 'rgba(148,163,184,.5)';
            cx.beginPath();
            cx.arc(ex, ey, OR, 0, 7);
            cx.stroke();
            cx.setLineDash([]);
            const mx = ex + OR * Math.cos(Math.PI + th), my = ey - OR * Math.sin(Math.PI + th), al = Math.atan2(my - ey, mx - ex), amp = .65 + .35 * Math.cos(2 * th);
            cx.fillStyle = 'rgba(56,189,248,.5)';
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 1.5;
            cx.beginPath();
            for (let a = 0; a <= 6.29; a += .1) {
                const r = 33 + amp * 9 * Math.cos(2 * (a - al));
                cx.lineTo(ex + r * Math.cos(a), ey + r * Math.sin(a));
            }
            cx.closePath();
            cx.fill();
            cx.stroke();
            const eg = cx.createRadialGradient(ex - 8, ey - 8, 3, ex, ey, 26);
            eg.addColorStop(0, '#4ade80');
            eg.addColorStop(1, '#1d4ed8');
            cx.fillStyle = eg;
            cx.beginPath();
            cx.arc(ex, ey, 25, 0, 7);
            cx.fill();
            h.T('الأرض', ex, ey + 4, '#fff', 11);
            cx.fillStyle = '#334155';
            cx.beginPath();
            cx.arc(mx, my, 15, 0, 7);
            cx.fill();
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(mx, my, 15, Math.PI / 2, Math.PI * 1.5);
            cx.fill();
            cx.strokeStyle = '#94a3b8';
            cx.lineWidth = 1;
            cx.beginPath();
            cx.arc(mx, my, 15, 0, 7);
            cx.stroke();
            h.T('القمر', mx + (mx < ex ? -26 : 26) * Math.abs(Math.cos(al)) * 1.1, my + (my < ey ? -22 : 30), '#e2e8f0', 11);
            h.T('النصف المواجه للشمس مضيء دائمًا', ex, H - 14, '#fde68a', 11);
            const vx = 548, vy = 104, r = 46;
            cx.fillStyle = '#1e293b';
            cx.beginPath();
            cx.arc(vx, vy, r, 0, 7);
            cx.fill();
            const wax = d < 14.75;
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(vx, vy, r, wax ? -Math.PI / 2 : Math.PI / 2, wax ? Math.PI / 2 : Math.PI * 1.5);
            cx.fill();
            cx.fillStyle = k > 0 ? '#1e293b' : '#fde68a';
            cx.beginPath();
            cx.ellipse(vx, vy, Math.max(.1, r * Math.abs(k)), r, 0, 0, 7);
            cx.fill();
            cx.strokeStyle = '#64748b';
            cx.beginPath();
            cx.arc(vx, vy, r, 0, 7);
            cx.stroke();
            const nm = d < 1 || d > 28.5 ? 'محاق (قمر جديد)' : d < 6.5 ? 'هلال متزايد' : d < 8.5 ? 'تربيع أول' : d < 13.5 ? 'أحدب متزايد' : d < 16 ? 'بدر' : d < 21 ? 'أحدب متناقص' : d < 23 ? 'تربيع أخير' : 'هلال متناقص', tide = Math.abs(k) > .8 ? 'مد ربيعي (أعلى مد وأدنى جزر)' : Math.abs(k) < .35 ? 'مد ميتي (أضعف مد)' : 'مد متوسط';
            h.T('كما نراه من الأرض', vx, 34, '#7dd3fc', 12);
            h.T(nm, vx, 176, '#fde68a', 14);
            h.T('الإضاءة ' + ill.toFixed(0) + '%', vx, 196, '#e2e8f0', 12);
            h.T('المد: ' + tide, vx, 222, '#7dd3fc', 11);
            h.T('اليوم ' + d.toFixed(1), vx, 244, '#94a3b8', 11);
            return `🌙 القمر لا يضيء بذاته؛ هو جسم معتم يعكس ضوء الشمس، ونصفه المواجه للشمس مضيء دائمًا. أطوار القمر تنتج لأن القمر يدور حول الأرض مرة كل 29.5 يومًا فنرى من هذا النصف المضيء أجزاءً مختلفة: عند المحاق يقع القمر بين الأرض والشمس فنرى نصفه المظلم، وعند البدر تكون الأرض بين الشمس والقمر فنرى نصفه المضيء كاملًا. اليوم ${d.toFixed(1)}: الطور «${nm}» ونسبة الإضاءة ${ill.toFixed(0)}%.\n🌊 المد والجزر: تجذب جاذبية القمر مياه المحيطات فتنتفخ نحو القمر وفي الجهة المقابلة منه (مدّان يوميًا)، وتضيف جاذبية الشمس أثرها. عند المحاق والبدر تكون الشمس والأرض والقمر على استقامة واحدة فيحدث المد الربيعي الأقوى، وعند التربيعين تتعامد جاذبيتا القمر والشمس فيحدث المد الميتي الأضعف. الآن: ${tide}.`;
        } }
});
Object.assign(S, {
    micro: { c: [R('t', 'نوع الخلية (0 حيوانية، 1 نباتية)', 0, 1, 1, 0), R('z', 'قوة العدسة الشيئية (×)', 4, 100, 1, 10)],
        f(v) {
            const plant = !!v.t, scale = .72 + Math.min(v.z, 100) / 100 * .48;
            const grad = (x, y, r1, r2, stops) => { const g = cx.createRadialGradient(x - r1 * .25, y - r1 * .3, r1 * .05, x, y, r2); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; };
            const label = (txt, x, y, tx, ty, color = '#dbeafe') => { cx.strokeStyle = color; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = color; cx.beginPath(); cx.arc(x, y, 2, 0, Math.PI * 2); cx.fill(); cx.font = 'bold 10px Tahoma'; cx.textAlign = tx < x ? 'right' : 'left'; cx.fillText(txt, tx + (tx < x ? -4 : 4), ty - 3); };
            const mito = (x, y, rx, ry, rot = 0) => { cx.save(); cx.translate(x, y); cx.rotate(rot); cx.fillStyle = '#f59e0b'; cx.strokeStyle = '#b45309'; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); cx.fill(); cx.stroke(); cx.strokeStyle = '#fff1b8'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(-rx * .65, -ry * .15); cx.bezierCurveTo(-rx * .35, -ry * 1.1, rx * .1, ry * 1.1, rx * .35, -ry * .1); cx.bezierCurveTo(rx * .55, -ry * .7, rx * .65, ry * .4, rx * .7, ry * .25); cx.stroke(); cx.restore(); };
            const nucleus = (x, y, r) => { cx.fillStyle = grad(x, y, r * .4, r, [[0, '#c4b5fd'], [.55, '#8b5cf6'], [1, '#5b21b6']]); cx.beginPath(); cx.ellipse(x, y, r * 1.08, r * .92, -.18, 0, Math.PI * 2); cx.fill(); cx.strokeStyle = '#ddd6fe'; cx.lineWidth = 2; cx.stroke(); cx.fillStyle = '#4c1d95'; cx.beginPath(); cx.arc(x + r * .18, y - r * .05, r * .28, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#ddd6fe'; for (let k = 0; k < 18; k++) {
                let a = k * 2.4, rr = r * (.48 + (k % 3) * .09);
                cx.beginPath();
                cx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .7, 1.1, 0, Math.PI * 2);
                cx.fill();
            } };
            // Microscopy field and subtle scale marks
            cx.clearRect(0, 0, W, H);
            cx.fillStyle = '#071525';
            cx.fillRect(0, 0, W, H);
            cx.strokeStyle = '#183349';
            cx.lineWidth = 1;
            for (let x = 20; x < W; x += 20) {
                cx.beginPath();
                cx.moveTo(x, 18);
                cx.lineTo(x, H - 18);
                cx.stroke();
            }
            for (let y = 20; y < H; y += 20) {
                cx.beginPath();
                cx.moveTo(12, y);
                cx.lineTo(W - 12, y);
                cx.stroke();
            }
            cx.fillStyle = '#d8f3ff';
            cx.font = 'bold 12px Tahoma';
            cx.textAlign = 'center';
            cx.fillText(plant ? 'نموذج مجهري توضيحي — خلية نباتية' : 'نموذج مجهري توضيحي — خلية حيوانية', 320, 20);
            cx.save();
            cx.translate(320, 164);
            cx.scale(scale, scale);
            cx.translate(-320, -164);
            if (plant) {
                // Cell wall, membrane, cytoplasm
                cx.fillStyle = '#6b9e63';
                cx.strokeStyle = '#b7e4a5';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.roundRect(205, 48, 230, 220, 17);
                cx.fill();
                cx.stroke();
                cx.fillStyle = '#d9efc5';
                cx.beginPath();
                cx.roundRect(214, 57, 212, 202, 12);
                cx.fill();
                cx.strokeStyle = '#4d9a75';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.roundRect(220, 63, 200, 190, 10);
                cx.stroke();
                cx.fillStyle = grad(320, 160, 20, 135, [[0, '#e4f5d7'], [1, '#a9d8a4']]);
                cx.beginPath();
                cx.roundRect(220, 63, 200, 190, 10);
                cx.fill();
                // Large central vacuole with tonoplast
                cx.fillStyle = grad(320, 155, 30, 95, [[0, '#d9f5ff'], [1, '#78c9e8']]);
                cx.strokeStyle = '#4a9fc2';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.roundRect(274, 91, 125, 137, 16);
                cx.fill();
                cx.stroke();
                // Chloroplasts with internal grana
                [[242, 88], [398, 91], [242, 228], [398, 225], [251, 158]].forEach(([x, y], i) => { cx.save(); cx.translate(x, y); cx.rotate(i % 2 ? .5 : -.35); cx.fillStyle = '#2e9d62'; cx.strokeStyle = '#166534'; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(0, 0, 17, 9, 0, 0, Math.PI * 2); cx.fill(); cx.stroke(); for (let k = -2; k <= 2; k++) {
                    cx.strokeStyle = '#a7f3b7';
                    cx.lineWidth = 1.5;
                    cx.beginPath();
                    cx.moveTo(k * 4, -5);
                    cx.lineTo(k * 4, 5);
                    cx.stroke();
                } cx.restore(); });
                // nucleus and organelles
                nucleus(278, 148, 22);
                mito(245, 190, 13, 7, .5);
                mito(390, 180, 12, 6, -.4);
                cx.strokeStyle = '#397caa';
                cx.lineWidth = 2;
                for (let k = 0; k < 4; k++) {
                    cx.beginPath();
                    cx.moveTo(285 + k * 4, 188 + k * 2);
                    cx.bezierCurveTo(300 + k * 3, 177 + k * 2, 306 + k * 3, 201 + k * 2, 320 + k * 3, 190 + k * 2);
                    cx.stroke();
                }
                cx.fillStyle = '#8b5cf6';
                [[298, 181], [307, 185], [315, 179], [322, 184], [329, 179], [335, 185], [342, 181]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 2, 0, Math.PI * 2); cx.fill(); });
                label('الجدار الخلوي', 218, 66, 153, 48, '#b7e4a5');
                label('الغشاء البلازمي', 222, 112, 130, 105);
                label('الفجوة العصارية', 363, 132, 458, 112);
                label('النواة', 278, 148, 158, 164, '#ddd6fe');
                label('بلاستيدة خضراء', 398, 91, 463, 68, '#86efac');
                label('الميتوكوندريا', 245, 190, 151, 211, '#fcd34d');
            }
            else {
                // Animal cell: flexible irregular membrane and cytoplasm
                cx.fillStyle = '#e6a6a6';
                cx.strokeStyle = '#f8c8c8';
                cx.lineWidth = 4;
                cx.beginPath();
                cx.moveTo(208, 151);
                cx.bezierCurveTo(198, 104, 236, 62, 281, 70);
                cx.bezierCurveTo(315, 42, 364, 69, 383, 81);
                cx.bezierCurveTo(430, 87, 444, 127, 429, 161);
                cx.bezierCurveTo(444, 199, 406, 239, 370, 238);
                cx.bezierCurveTo(332, 266, 290, 243, 269, 239);
                cx.bezierCurveTo(226, 236, 197, 199, 208, 151);
                cx.closePath();
                cx.fill();
                cx.stroke();
                cx.fillStyle = grad(320, 160, 20, 140, [[0, '#f9dfd0'], [1, '#d68f9e']]);
                cx.beginPath();
                cx.moveTo(214, 151);
                cx.bezierCurveTo(205, 108, 241, 71, 282, 78);
                cx.bezierCurveTo(316, 52, 361, 77, 380, 89);
                cx.bezierCurveTo(420, 94, 433, 128, 420, 161);
                cx.bezierCurveTo(434, 196, 401, 229, 368, 229);
                cx.bezierCurveTo(333, 254, 293, 234, 271, 231);
                cx.bezierCurveTo(233, 228, 205, 196, 214, 151);
                cx.closePath();
                cx.fill();
                nucleus(314, 151, 34);
                mito(255, 123, 18, 9, .4);
                mito(370, 130, 16, 8, -.4);
                mito(370, 202, 16, 8, .5);
                mito(263, 207, 14, 7, -.5);
                // Endoplasmic reticulum and Golgi
                cx.strokeStyle = '#397caa';
                cx.lineWidth = 3;
                for (let k = 0; k < 5; k++) {
                    cx.beginPath();
                    cx.moveTo(339, 145 + k * 7);
                    cx.bezierCurveTo(354, 135 + k * 7, 361, 158 + k * 7, 377, 147 + k * 7);
                    cx.stroke();
                }
                cx.strokeStyle = '#fbbf24';
                cx.lineWidth = 4;
                for (let k = 0; k < 4; k++) {
                    cx.beginPath();
                    cx.moveTo(292 + k * 2, 199 + k * 5);
                    cx.quadraticCurveTo(315, 190 + k * 5, 330 + k * 2, 201 + k * 5);
                    cx.stroke();
                }
                cx.fillStyle = '#38bdf8';
                [[286, 103], [300, 101], [346, 105], [397, 169], [294, 224], [340, 224], [391, 191]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 4, 0, Math.PI * 2); cx.fill(); });
                cx.fillStyle = '#be123c';
                [[235, 166], [248, 180], [393, 112]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 6, 0, Math.PI * 2); cx.fill(); });
                label('الغشاء البلازمي', 218, 151, 135, 130);
                label('النواة والنوية', 314, 151, 316, 105, '#ddd6fe');
                label('الميتوكوندريا', 370, 202, 452, 215, '#fcd34d');
                label('جهاز جولجي', 315, 209, 348, 249, '#fcd34d');
                label('الشبكة الإندوبلازمية', 369, 151, 455, 151);
                label('حويصلات', 397, 169, 454, 177, '#7dd3fc');
            }
            cx.restore();
            // Scale indicator and microscopy note
            cx.fillStyle = '#dbeafe';
            cx.font = '10px Tahoma';
            cx.textAlign = 'right';
            cx.fillText(`العدسة الشيئية: ${v.z}×  |  التكبير الكلي التقريبي: ${v.z * 10}×`, 625, 294);
            cx.fillStyle = '#9fb8ca';
            cx.font = '9px Tahoma';
            cx.textAlign = 'center';
            cx.fillText('رسم تعليمي توضيحي؛ الألوان والتفاصيل ليست صورة مجهرية فعلية', 320, 309);
            return `التكبير الكلي التقريبي = 10× × ${v.z} = ${v.z * 10}×. ${plant ? 'الخلية النباتية تتميز بجدار خلوي وفجوة عصارية كبيرة وبلاستيدات خضراء؛ وتظهر النواة والميتوكوندريا أيضًا.' : 'الخلية الحيوانية محاطة بغشاء بلازمي مرن ولا تمتلك جدارًا خلويًا أو بلاستيدات خضراء؛ وتظهر النواة والميتوكوندريا والشبكة الإندوبلازمية وجهاز جولجي.'} ملاحظة: المحاكاة رسم علمي وليست صورة مأخوذة من مجهر حقيقي.`;
        } },
    digest: { c: [R('p', 'تقدّم رحلة الطعام (%)', 0, 100, 1, 30), R('m', 'حجم الوجبة (غرام)', 100, 900, 50, 450), R('f', 'نوع الوجبة (0 متوازنة، 1 عالية البروتين، 2 عالية الدهون)', 0, 2, 1, 0)],
        f(v, t) {
            const p = v.p, meal = v.m, kind = v.f;
            const stages = [
                { a: 0, b: 5, name: 'الفم والبلع', time: 'ثوانٍ إلى دقائق', desc: 'المضغ يفتّت الطعام، واللعاب يرطّبه ويبدأ إنزيم الأميلاز هضم النشا.', organ: 0 },
                { a: 5, b: 10, name: 'المريء', time: 'نحو 8–10 ثوانٍ للبلعة غالبًا', desc: 'انقباضات عضلية متتابعة (الحركة الدودية) تدفع البلعة نحو المعدة؛ الجاذبية ليست العامل الوحيد.', organ: 1 },
                { a: 10, b: 35, name: 'المعدة', time: kind === 2 ? 'قد تطول 4–6 ساعات أو أكثر مع الوجبات الدسمة' : 'نحو 2–4 ساعات غالبًا، ويتغيّر ذلك بحسب تركيب الوجبة', desc: 'تخلط المعدة الطعام بالعصارة الحمضية؛ يساعد الحمض والبيبسين في هضم البروتينات، ويخرج الكيموس تدريجيًا عبر البواب.', organ: 2 },
                { a: 35, b: 80, name: 'الأمعاء الدقيقة', time: 'نحو 3–6 ساعات تقريبًا', desc: 'تُكمل إنزيمات البنكرياس والأمعاء الهضم. تساعد الصفراء على استحلاب الدهون، وتمتص الزغابات معظم المغذيات إلى الدم أو اللمف.', organ: 3 },
                { a: 80, b: 100, name: 'الأمعاء الغليظة والمستقيم', time: 'قد يستغرق العبور ساعات طويلة إلى أيام', desc: 'تمتص الأمعاء الغليظة الماء والأملاح، وتساهم الميكروبات المعوية في معالجة بعض البقايا، ثم تتكوّن البرازات وتُخزّن في المستقيم قبل الإخراج.', organ: 4 }
            ];
            let st = stages.find(x => p >= x.a && p < x.b) || stages[4];
            const rr = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
            const glow = (x, y, r, color, alpha) => { let g = cx.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, color.replace('ALPHA', alpha)); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill(); };
            // A dedicated anatomical viewing field, independent of the decorative laboratory backdrop.
            const bg = cx.createLinearGradient(0, 0, 640, 320);
            bg.addColorStop(0, 'rgba(5,17,31,.98)');
            bg.addColorStop(1, 'rgba(12,35,51,.98)');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, 640, 320);
            for (let x = 0; x < 640; x += 32) {
                cx.strokeStyle = 'rgba(125,190,220,.055)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, 320);
                cx.stroke();
            }
            // Body silhouette and neck.
            let skin = cx.createLinearGradient(190, 0, 445, 0);
            skin.addColorStop(0, 'rgba(151,178,190,.08)');
            skin.addColorStop(.5, 'rgba(207,222,225,.19)');
            skin.addColorStop(1, 'rgba(122,159,175,.08)');
            cx.fillStyle = skin;
            cx.strokeStyle = 'rgba(185,216,225,.35)';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(285, 32);
            cx.quadraticCurveTo(260, 35, 250, 54);
            cx.lineTo(211, 70);
            cx.quadraticCurveTo(193, 80, 204, 113);
            cx.lineTo(226, 151);
            cx.lineTo(231, 221);
            cx.quadraticCurveTo(235, 265, 253, 300);
            cx.lineTo(391, 300);
            cx.quadraticCurveTo(409, 265, 413, 221);
            cx.lineTo(417, 151);
            cx.lineTo(439, 113);
            cx.quadraticCurveTo(450, 80, 432, 70);
            cx.lineTo(393, 54);
            cx.quadraticCurveTo(382, 35, 357, 32);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = 'rgba(190,210,218,.14)';
            cx.fillRect(303, 20, 36, 32);
            cx.strokeStyle = 'rgba(200,225,235,.24)';
            cx.strokeRect(303, 20, 36, 32);
            // Oral cavity, pharynx and oesophagus.
            glow(322, 51, 35, 'rgba(255,80,115,ALPHA)', st.organ === 0 ? '.22' : '.04');
            cx.fillStyle = '#8b3049';
            cx.beginPath();
            cx.ellipse(321, 47, 12, 4, 0, 0, Math.PI * 2);
            cx.fill();
            cx.strokeStyle = '#713c53';
            cx.lineWidth = 17;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(321, 51);
            cx.bezierCurveTo(315, 62, 328, 69, 321, 81);
            cx.bezierCurveTo(314, 92, 325, 100, 323, 113);
            cx.stroke();
            cx.strokeStyle = '#e5a3a8';
            cx.lineWidth = 5;
            cx.beginPath();
            cx.moveTo(321, 51);
            cx.bezierCurveTo(315, 62, 328, 69, 321, 81);
            cx.bezierCurveTo(314, 92, 325, 100, 323, 113);
            cx.stroke();
            // Liver and gallbladder.
            glow(272, 133, 70, 'rgba(225,91,75,ALPHA)', st.organ === 2 ? '.25' : '.08');
            let liver = cx.createLinearGradient(230, 108, 310, 158);
            liver.addColorStop(0, '#b64e4d');
            liver.addColorStop(.5, '#8e3540');
            liver.addColorStop(1, '#5f2839');
            cx.fillStyle = liver;
            cx.strokeStyle = '#df8a82';
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(231, 121);
            cx.quadraticCurveTo(249, 103, 278, 112);
            cx.quadraticCurveTo(307, 113, 315, 128);
            cx.quadraticCurveTo(304, 149, 278, 155);
            cx.quadraticCurveTo(252, 158, 235, 145);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#4c9b72';
            cx.beginPath();
            cx.ellipse(293, 151, 5, 10, .25, 0, Math.PI * 2);
            cx.fill();
            // Stomach with rugae.
            glow(347, 143, 65, 'rgba(244,126,85,ALPHA)', st.organ === 2 ? '.28' : '.08');
            let stomach = cx.createLinearGradient(322, 111, 382, 177);
            stomach.addColorStop(0, '#f2a07d');
            stomach.addColorStop(.48, '#c65c62');
            stomach.addColorStop(1, '#7e304c');
            cx.fillStyle = stomach;
            cx.strokeStyle = '#f5b7a1';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(323, 111);
            cx.bezierCurveTo(337, 108, 345, 117, 349, 128);
            cx.bezierCurveTo(355, 137, 375, 127, 382, 142);
            cx.bezierCurveTo(392, 163, 371, 181, 349, 178);
            cx.bezierCurveTo(330, 176, 319, 159, 326, 145);
            cx.bezierCurveTo(333, 132, 317, 122, 323, 111);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.ellipse(353, 149, 25, 22, -.25, 0, Math.PI * 2);
            cx.clip();
            cx.strokeStyle = 'rgba(255,210,190,.52)';
            cx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                cx.beginPath();
                cx.moveTo(333, 133 + i * 7);
                cx.bezierCurveTo(345, 127 + i * 7, 358, 145 + i * 5, 374, 136 + i * 7);
                cx.stroke();
            }
            cx.restore();
            // Pancreas and duodenum.
            cx.strokeStyle = '#e7bd7b';
            cx.lineWidth = 9;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(300, 171);
            cx.bezierCurveTo(315, 164, 328, 170, 340, 169);
            cx.stroke();
            cx.strokeStyle = '#d99c69';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(300, 171);
            cx.bezierCurveTo(315, 164, 328, 170, 340, 169);
            cx.stroke();
            cx.strokeStyle = '#d98e63';
            cx.lineWidth = 12;
            cx.beginPath();
            cx.moveTo(376, 158);
            cx.bezierCurveTo(402, 158, 398, 184, 378, 184);
            cx.bezierCurveTo(362, 184, 362, 170, 370, 167);
            cx.stroke();
            // Large intestine: broad haustrated colon around the small bowel.
            glow(322, 229, 92, 'rgba(90,191,160,ALPHA)', st.organ === 4 ? '.24' : '.05');
            cx.strokeStyle = '#a56d51';
            cx.lineWidth = 21;
            cx.lineCap = 'round';
            cx.lineJoin = 'round';
            cx.beginPath();
            cx.moveTo(267, 202);
            cx.bezierCurveTo(250, 198, 247, 213, 249, 235);
            cx.lineTo(249, 253);
            cx.quadraticCurveTo(251, 269, 269, 269);
            cx.lineTo(365, 269);
            cx.quadraticCurveTo(386, 267, 386, 249);
            cx.lineTo(386, 214);
            cx.quadraticCurveTo(384, 199, 369, 202);
            cx.stroke();
            cx.strokeStyle = '#e3ae82';
            cx.lineWidth = 13;
            cx.beginPath();
            cx.moveTo(267, 202);
            cx.bezierCurveTo(250, 198, 247, 213, 249, 235);
            cx.lineTo(249, 253);
            cx.quadraticCurveTo(251, 269, 269, 269);
            cx.lineTo(365, 269);
            cx.quadraticCurveTo(386, 267, 386, 249);
            cx.lineTo(386, 214);
            cx.quadraticCurveTo(384, 199, 369, 202);
            cx.stroke();
            for (let y = 218; y < 260; y += 11) {
                cx.strokeStyle = 'rgba(111,59,51,.72)';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.moveTo(243, y);
                cx.lineTo(258, y + 2);
                cx.moveTo(379, y);
                cx.lineTo(393, y + 2);
                cx.stroke();
            }
            for (let x = 275; x < 362; x += 15) {
                cx.beginPath();
                cx.moveTo(x, 262);
                cx.lineTo(x + 1, 276);
                cx.stroke();
            }
            // Small intestine: many individual loops, not a generic coil icon.
            glow(319, 226, 68, 'rgba(245,173,83,ALPHA)', st.organ === 3 ? '.32' : '.07');
            cx.lineCap = 'round';
            cx.lineJoin = 'round';
            cx.strokeStyle = '#7f394a';
            cx.lineWidth = 13;
            const loops = [[[270, 208], [286, 198], [309, 208], [292, 220], [270, 211]], [[305, 211], [327, 199], [350, 210], [331, 223], [305, 211]], [[270, 225], [291, 214], [313, 228], [293, 240], [270, 225]], [[309, 230], [330, 216], [352, 231], [332, 244], [309, 230]], [[272, 244], [291, 234], [311, 246], [292, 258], [272, 244]], [[311, 249], [331, 236], [352, 250], [334, 260], [311, 249]]];
            loops.forEach((l, i) => { cx.beginPath(); cx.moveTo(...l[0]); for (let j = 1; j < l.length; j++)
                cx.quadraticCurveTo(l[j][0] - 4, l[j][1] - 5, l[j][0], l[j][1]); cx.stroke(); });
            cx.strokeStyle = '#efb18b';
            cx.lineWidth = 7;
            loops.forEach(l => { cx.beginPath(); cx.moveTo(...l[0]); for (let j = 1; j < l.length; j++)
                cx.quadraticCurveTo(l[j][0] - 4, l[j][1] - 5, l[j][0], l[j][1]); cx.stroke(); });
            // Rectum.
            cx.strokeStyle = '#a56d51';
            cx.lineWidth = 13;
            cx.beginPath();
            cx.moveTo(320, 268);
            cx.bezierCurveTo(319, 280, 323, 286, 320, 296);
            cx.stroke();
            cx.strokeStyle = '#e3ae82';
            cx.lineWidth = 7;
            cx.stroke();
            // Labels and leader lines.
            const label = (txt, x, y, tx, ty, color) => { cx.strokeStyle = color; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = color; cx.beginPath(); cx.arc(tx, ty, 2.5, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#eaf4fa'; cx.font = '11px Cairo'; cx.textAlign = 'left'; cx.fillText(txt, x, y); };
            label('المريء', 28, 72, 315, 78, '#e7a5b0');
            label('الكبد', 28, 132, 254, 130, '#d67b76');
            label('المعدة', 430, 130, 369, 146, '#f1a58d');
            label('الأمعاء الدقيقة', 430, 220, 346, 232, '#f6bd72');
            label('الأمعاء الغليظة', 430, 263, 384, 250, '#d8a17c');
            // Food bolus travels through a route that follows the anatomy.
            const paths = [[[321, 48], [321, 60], [321, 72], [323, 85], [323, 100], [323, 113]], [[323, 113], [327, 125], [339, 134], [351, 145], [363, 155], [365, 166]], [[365, 166], [354, 177], [335, 183], [313, 192], [293, 204], [278, 212]], [[278, 212], [293, 220], [314, 224], [333, 230], [347, 240], [334, 250]], [[334, 250], [324, 260], [320, 270], [320, 281], [320, 295]]];
            const routeEnds = [5, 10, 35, 80, 100];
            let idx = routeEnds.findIndex(e => p < e);
            if (idx < 0)
                idx = 4;
            let prev = idx === 0 ? 0 : routeEnds[idx - 1], local = (p - prev) / (routeEnds[idx] - prev);
            local = Math.max(0, Math.min(1, local));
            const pp = paths[idx], seg = local * (pp.length - 1), si = Math.min(pp.length - 2, Math.floor(seg)), u = seg - si;
            const fx = pp[si][0] + (pp[si + 1][0] - pp[si][0]) * u, fy = pp[si][1] + (pp[si + 1][1] - pp[si][1]) * u;
            glow(fx, fy, 28, 'rgba(255,196,75,ALPHA)', '.55');
            cx.fillStyle = '#ffe7a3';
            cx.beginPath();
            cx.arc(fx, fy, 7 + Math.sin(t * 5) * 1.2, 0, Math.PI * 2);
            cx.fill();
            cx.strokeStyle = '#ff9d42';
            cx.lineWidth = 2;
            cx.stroke();
            for (let j = 1; j <= 3; j++) {
                const trail = Math.max(0, local - j * .035), ss = trail * (pp.length - 1), ii = Math.min(pp.length - 2, Math.floor(ss)), uu = ss - ii;
                cx.fillStyle = `rgba(255,175,72,${.42 - j * .1})`;
                cx.beginPath();
                cx.arc(pp[ii][0] + (pp[ii + 1][0] - pp[ii][0]) * uu, pp[ii][1] + (pp[ii + 1][1] - pp[ii][1]) * uu, 4 - j * .7, 0, Math.PI * 2);
                cx.fill();
            }
            // Header and progress rail.
            cx.fillStyle = '#dcebf3';
            cx.font = '700 14px Cairo';
            cx.textAlign = 'right';
            cx.fillText('رحلة الطعام داخل الجهاز الهضمي', 620, 22);
            cx.textAlign = 'left';
            cx.fillStyle = 'rgba(170,207,225,.2)';
            rr(20, 286, 170, 8, 4);
            cx.fill();
            cx.fillStyle = '#f5b44c';
            rr(20, 286, 170 * p / 100, 8, 4);
            cx.fill();
            cx.fillStyle = '#e6f2f7';
            cx.font = '11px Cairo';
            cx.fillText(`${p}%`, 20, 279);
            const fat = kind === 2, protein = kind === 1;
            const extra = meal > 600 ? 'الوجبة كبيرة؛ قد يطول إفراغ المعدة. ' : '';
            const result = `${st.name} — ${st.time}. ${st.desc} ${extra}${fat ? 'الوجبة عالية الدهون؛ وقد يتباطأ إفراغ المعدة. ' : protein ? 'تركيب الوجبة الغني بالبروتين قد يغيّر سرعة الإفراغ والشعور بالشبع. ' : ''}العبور الكلي عبر الجهاز الهضمي غالبًا نحو 24–72 ساعة، مع تفاوت كبير بين الأشخاص والوجبات. المؤشر يوضح مسارًا تعليميًا لا ساعة زمنية دقيقة.`;
            cx.textAlign = 'start';
            return result;
        } },
    heart: { c: [R('a', 'شدة النشاط (0 راحة — 10 مجهود)', 0, 10, 1, 0)],
        f(v, t) {
            const activity = v.a, hr = Math.round(68 + 8.5 * activity), sv = Math.round(70 + 3.5 * activity), co = hr * sv / 1000, beat = Math.sin(t * hr / 60 * Math.PI * 2), squeeze = 1 + 0.035 * beat;
            const bg = cx.createLinearGradient(0, 0, 640, 320);
            bg.addColorStop(0, 'rgba(5,15,29,.99)');
            bg.addColorStop(1, 'rgba(14,33,49,.99)');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, 640, 320);
            for (let x = 0; x < 640; x += 32) {
                cx.strokeStyle = 'rgba(110,177,208,.05)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, 320);
                cx.stroke();
            }
            for (let y = 0; y < 320; y += 32) {
                cx.strokeStyle = 'rgba(110,177,208,.05)';
                cx.beginPath();
                cx.moveTo(0, y);
                cx.lineTo(640, y);
                cx.stroke();
            }
            const grad = (x, y, r, c1, c2) => { let g = cx.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
            const path = (pts, color, width) => { cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++)
                cx.lineTo(pts[i][0], pts[i][1]); cx.strokeStyle = color; cx.lineWidth = width; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.stroke(); };
            // Great vessels behind the myocardium.
            cx.save();
            cx.lineCap = 'round';
            cx.strokeStyle = '#752d42';
            cx.lineWidth = 28;
            cx.beginPath();
            cx.moveTo(329, 109);
            cx.bezierCurveTo(321, 79, 326, 53, 350, 45);
            cx.bezierCurveTo(379, 34, 403, 51, 401, 72);
            cx.lineTo(399, 111);
            cx.stroke();
            cx.strokeStyle = '#df7777';
            cx.lineWidth = 17;
            cx.beginPath();
            cx.moveTo(329, 109);
            cx.bezierCurveTo(321, 79, 326, 53, 350, 45);
            cx.bezierCurveTo(379, 34, 403, 51, 401, 72);
            cx.lineTo(399, 111);
            cx.stroke();
            cx.strokeStyle = '#174f82';
            cx.lineWidth = 24;
            cx.beginPath();
            cx.moveTo(254, 89);
            cx.bezierCurveTo(243, 61, 249, 42, 271, 39);
            cx.lineTo(286, 39);
            cx.lineTo(286, 111);
            cx.stroke();
            cx.strokeStyle = '#63b9e8';
            cx.lineWidth = 13;
            cx.stroke();
            cx.strokeStyle = '#174f82';
            cx.lineWidth = 20;
            cx.beginPath();
            cx.moveTo(274, 119);
            cx.bezierCurveTo(247, 106, 227, 94, 209, 80);
            cx.bezierCurveTo(199, 72, 188, 78, 190, 90);
            cx.stroke();
            cx.strokeStyle = '#55a9dc';
            cx.lineWidth = 10;
            cx.stroke();
            // Pulmonary veins entering left atrium (oxygenated blood).
            path([[365, 123], [402, 112], [426, 115]], '#a83c53', 15);
            path([[365, 137], [402, 143], [426, 146]], '#d65d68', 12);
            cx.restore();
            // Outer myocardium silhouette, with anatomical apex and broad base.
            cx.save();
            cx.translate(0, 4);
            cx.scale(1, squeeze);
            cx.shadowColor = 'rgba(235,55,82,.35)';
            cx.shadowBlur = 20;
            let myo = cx.createLinearGradient(210, 85, 385, 250);
            myo.addColorStop(0, '#f18b8b');
            myo.addColorStop(.24, '#bb3f58');
            myo.addColorStop(.58, '#84243f');
            myo.addColorStop(1, '#43172f');
            cx.fillStyle = myo;
            cx.strokeStyle = '#f19b9a';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(304, 105);
            cx.bezierCurveTo(282, 77, 245, 83, 228, 110);
            cx.bezierCurveTo(202, 151, 233, 197, 282, 238);
            cx.quadraticCurveTo(301, 256, 316, 270);
            cx.quadraticCurveTo(332, 250, 356, 224);
            cx.bezierCurveTo(394, 182, 410, 140, 386, 108);
            cx.bezierCurveTo(365, 80, 332, 83, 314, 107);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.shadowBlur = 0;
            // Right atrium and ventricle (deoxygenated side), viewer's left.
            cx.fillStyle = grad(260, 142, 53, '#66bce7', '#174b79');
            cx.strokeStyle = '#9cdcf3';
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(246, 112);
            cx.bezierCurveTo(226, 119, 226, 145, 244, 161);
            cx.quadraticCurveTo(256, 174, 274, 163);
            cx.lineTo(293, 145);
            cx.quadraticCurveTo(279, 118, 246, 112);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = grad(270, 197, 67, '#4ba5d6', '#123d6a');
            cx.beginPath();
            cx.moveTo(246, 159);
            cx.bezierCurveTo(224, 181, 251, 219, 300, 256);
            cx.bezierCurveTo(307, 239, 311, 209, 304, 176);
            cx.quadraticCurveTo(282, 155, 246, 159);
            cx.closePath();
            cx.fill();
            cx.stroke();
            // Left atrium and thick-walled left ventricle (viewer right).
            cx.fillStyle = grad(352, 137, 53, '#f6a0a0', '#9e3049');
            cx.beginPath();
            cx.moveTo(323, 112);
            cx.bezierCurveTo(342, 95, 374, 102, 382, 124);
            cx.bezierCurveTo(389, 145, 368, 164, 344, 162);
            cx.quadraticCurveTo(329, 151, 323, 112);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = grad(351, 195, 70, '#e66d78', '#651d3b');
            cx.beginPath();
            cx.moveTo(307, 164);
            cx.quadraticCurveTo(329, 148, 354, 159);
            cx.bezierCurveTo(388, 173, 371, 216, 317, 265);
            cx.bezierCurveTo(306, 236, 301, 194, 307, 164);
            cx.closePath();
            cx.fill();
            cx.stroke();
            // Septum separating the ventricles.
            path([[302, 155], [306, 190], [312, 230], [317, 258]], '#f5b0a4', 5);
            // Valve leaflets at atrioventricular and semilunar openings.
            path([[272, 158], [282, 170], [293, 158]], '#ffd0b8', 3);
            path([[333, 158], [343, 169], [354, 157]], '#ffd0b8', 3);
            path([[316, 111], [327, 122], [338, 111]], '#ffd0b8', 3);
            // Coronary arteries on the surface.
            path([[306, 112], [300, 137], [308, 158], [299, 183], [306, 210], [316, 233]], '#ffb4a4', 4);
            path([[307, 137], [285, 143], [270, 157]], '#ffb4a4', 3);
            path([[309, 160], [333, 173], [347, 194], [357, 212]], '#ffb4a4', 3);
            cx.restore();
            // Animated red/blue blood-flow particles follow the major circulation routes.
            const dots = (pts, color, count, phase) => { for (let i = 0; i < count; i++) {
                const z = (t * .22 + i / count + phase) % 1, seg = z * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(seg)), u = seg - j, x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u;
                cx.fillStyle = color;
                cx.shadowColor = color;
                cx.shadowBlur = 8;
                cx.beginPath();
                cx.arc(x, y, 2.5, 0, Math.PI * 2);
                cx.fill();
            } cx.shadowBlur = 0; };
            dots([[260, 77], [262, 107], [261, 138], [271, 171], [287, 204], [312, 250]], '#72d8ff', 9, 0);
            dots([[351, 239], [372, 202], [383, 163], [374, 130], [360, 92], [355, 48]], '#ff8b91', 9, .25);
            dots([[228, 80], [257, 96], [286, 110], [318, 109], [349, 94], [390, 72]], '#72d8ff', 7, .5);
            // Labels, with leader lines and contrast-safe text.
            const lab = (txt, x, y, tx, ty, col, align = 'left') => { cx.strokeStyle = col; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = col; cx.beginPath(); cx.arc(tx, ty, 2.5, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#eaf4fa'; cx.font = '11px Cairo'; cx.textAlign = align; cx.fillText(txt, x, y); };
            cx.textAlign = 'right';
            cx.fillStyle = '#eaf4fa';
            cx.font = '700 14px Cairo';
            cx.fillText('القلب البشري — مقطع تعليمي لأربع حجرات', 620, 22);
            lab('الوريد الأجوف', 24, 60, 254, 63, '#6fc8f0');
            lab('الأذين الأيمن', 24, 125, 251, 137, '#6fc8f0');
            lab('البطين الأيمن', 24, 201, 269, 199, '#6fc8f0');
            lab('الأبهر', 424, 53, 384, 54, '#ff9d9f');
            lab('الأذين الأيسر', 433, 120, 359, 133, '#ff9d9f');
            lab('البطين الأيسر', 433, 203, 350, 203, '#ff9d9f');
            // ECG monitor top:educational;right:waveform,;bottom:not;left:a;inset:educational waveform, not a diagnostic trace.
            cx.fillStyle = 'rgba(2,10,20,.8)';
            cx.strokeStyle = 'rgba(118,195,220,.5)';
            cx.lineWidth = 1;
            cx.beginPath();
            cx.roundRect(435, 229, 184, 68, 8);
            cx.fill();
            cx.stroke();
            for (let x = 443; x < 615; x += 10) {
                cx.strokeStyle = 'rgba(100,190,210,.11)';
                cx.beginPath();
                cx.moveTo(x, 236);
                cx.lineTo(x, 290);
                cx.stroke();
            }
            for (let y = 237; y < 291; y += 10) {
                cx.beginPath();
                cx.moveTo(443, y);
                cx.lineTo(613, y);
                cx.stroke();
            }
            cx.strokeStyle = '#5af0b0';
            cx.lineWidth = 1.7;
            cx.beginPath();
            for (let x = 0; x <= 170; x++) {
                const phase = ((x + t * hr * 1.9) % 52) / 52;
                let yy = 263;
                if (phase < .18)
                    yy = 263 - 4 * Math.sin(phase / .18 * Math.PI);
                else if (phase < .35)
                    yy = 263;
                else if (phase < .43)
                    yy = 263 + 7 * (phase - .35) / .08;
                else if (phase < .48)
                    yy = 270 - 34 * (phase - .43) / .05;
                else if (phase < .54)
                    yy = 236 + 42 * (phase - .48) / .06;
                else if (phase < .61)
                    yy = 278 - 15 * (phase - .54) / .07;
                else if (phase < .78)
                    yy = 263 - 8 * Math.sin((phase - .61) / .17 * Math.PI);
                cx.lineTo(444 + x, yy);
            }
            cx.stroke();
            cx.fillStyle = '#9ae6c5';
            cx.font = '10px Cairo';
            cx.textAlign = 'left';
            cx.fillText('ECG تعليمي', 444, 244);
            // Compact live metrics on the left-bottom side.
            cx.fillStyle = 'rgba(4,16,27,.83)';
            cx.strokeStyle = 'rgba(130,195,220,.28)';
            cx.beginPath();
            cx.roundRect(18, 235, 190, 67, 8);
            cx.fill();
            cx.stroke();
            cx.textAlign = 'left';
            cx.fillStyle = '#b9d4e1';
            cx.font = '10px Cairo';
            cx.fillText('مؤشرات النموذج', 29, 250);
            cx.fillStyle = '#fff';
            cx.font = '700 13px Cairo';
            cx.fillText(`HR  ${hr} نبضة/د`, 29, 267);
            cx.fillText(`SV  ${sv} مل/ضربة`, 29, 282);
            cx.fillText(`CO  ${co.toFixed(2)} لتر/د`, 29, 297);
            const level = activity === 0 ? 'راحة' : activity < 4 ? 'نشاط خفيف' : activity < 7 ? 'نشاط متوسط' : 'مجهود مرتفع';
            return `الحالة: ${level}. معدل القلب النموذجي ${hr} نبضة/د، وحجم الضربة المفترض ${sv} مل، لذا النتاج القلبي = HR × SV ÷ 1000 = ${co.toFixed(2)} لتر/دقيقة. هذه معادلة صحيحة حسابيًا لكن قيم HR وSV هنا ناتجة عن نموذج مبسّط تعليمي، وليست توقعًا فرديًا أو قياسًا طبيًا. مسار الدم: الجسم → الأذين الأيمن → البطين الأيمن → الرئتان → الأذين الأيسر → البطين الأيسر → الأبهر والجسم.`;
        } },
    osmo: { c: [R('s', 'تركيز الملح خارج الخلية (%)', 0, 3, .1, .9), R('P', 'ضغط معاكس مطبّق (atm) — الأسموزية المعاكسة', 0, 40, 1, 0)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, s = v.s, ci = .9, diff = ci - s, hs = i => { const q = Math.sin(i * 31.7 + 2.3) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H, '#0d1f3a', '#07101f');
            const vol = Math.max(.55, Math.min(1.25, 1 + diff * .28)), r = 52 * vol, cxl = 160, cyl = 165, lysis = s < .2;
            cx.fillStyle = `rgba(125,211,252,${.1 + Math.min(.2, s * .06)})`;
            cx.fillRect(20, 70, 280, 200);
            cx.strokeStyle = '#38bdf8';
            cx.strokeRect(20, 70, 280, 200);
            h.T(`محلول الملح الخارجي ${s.toFixed(1)}%`, 160, 62, '#7dd3fc', 12);
            const g = cx.createRadialGradient(cxl - 10, cyl - 10, 5, cxl, cyl, r);
            g.addColorStop(0, '#fca5a5');
            g.addColorStop(1, '#b91c1c');
            cx.fillStyle = g;
            cx.strokeStyle = lysis ? '#fde68a' : '#fecaca';
            cx.lineWidth = lysis ? 1.5 : 3;
            cx.setLineDash(lysis ? [5, 4] : []);
            cx.beginPath();
            if (s > 1.6) {
                for (let a = 0; a <= 6.28; a += .1) {
                    const rr = r * (1 + .1 * Math.sin(a * 9));
                    cx.lineTo(cxl + rr * Math.cos(a), cyl + rr * Math.sin(a));
                }
            }
            else
                cx.arc(cxl, cyl, r, 0, 7);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.setLineDash([]);
            for (let i = 0; i < 26; i++) {
                const out = hs(i) < .5, a = hs(i + 3) * 6.28, rr = out ? r + 10 + hs(i + 6) * (120 - r * .5) : hs(i + 8) * (r - 8);
                cx.fillStyle = out ? '#f8fafc' : '#fde68a';
                cx.beginPath();
                cx.arc(cxl + rr * Math.cos(a), cyl + rr * Math.sin(a), 2.2, 0, 7);
                cx.fill();
            }
            const nw = Math.min(10, Math.round(Math.abs(diff) * 7));
            for (let i = 0; i < nw; i++) {
                const a = i * 6.28 / Math.max(nw, 1), ph = (T0 * .9 + i * .31) % 1, d = diff > 0 ? 1 - ph : ph, rr = r + 34 * d;
                cx.fillStyle = '#38bdf8';
                cx.beginPath();
                cx.arc(cxl + rr * Math.cos(a), cyl + rr * Math.sin(a), 3.6, 0, 7);
                cx.fill();
                h.arrow(cxl + (r + 16) * Math.cos(a), cyl + (r + 16) * Math.sin(a), (diff > 0 ? -1 : 1) * Math.cos(a), (diff > 0 ? -1 : 1) * Math.sin(a), '#38bdf8');
            }
            h.T(Math.abs(diff) < .05 ? 'محلول متساوي التوتر: لا صافي حركة للماء' : diff > 0 ? 'الخارج مخفّف (ناقص التوتر): يدخل الماء فتنتفخ' + (lysis ? ' وتنفجر' : '') : 'الخارج مركّز (زائد التوتر): يخرج الماء فتنكمش', 160, 292, diff > 0 ? '#7dd3fc' : '#fca5a5', 12);
            const pi = (c) => c * 10 / 58.5 * 2 * .0821 * 310, pin = pi(ci), pout = pi(s);
            h.T(`الضغط الأسموزي: داخل الخلية ≈ ${pin.toFixed(1)} atm · خارجها ≈ ${pout.toFixed(1)} atm`, 160, 310, '#fde68a', 11);
            const ux = 380, PA = v.P, pisw = 27, net = pisw - PA;
            h.T('الأسموزية المعاكسة (تحلية)', 500, 62, '#bff3ff', 12);
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 3;
            cx.strokeRect(ux, 90, 230, 170);
            cx.fillStyle = 'rgba(30,64,175,.4)';
            const lvL = 170 - (net < 0 ? (PA - pisw) * .9 : -net * .5) * .3 + 0, lvR = 170 + (net < 0 ? (PA - pisw) * .9 : -net * .5) * .3;
            cx.fillRect(ux + 3, Math.max(100, Math.min(240, lvL)), 107, 260 - Math.max(100, Math.min(240, lvL)));
            cx.fillStyle = 'rgba(56,189,248,.45)';
            cx.fillRect(ux + 120, Math.max(100, Math.min(240, lvR)), 107, 260 - Math.max(100, Math.min(240, lvR)));
            cx.strokeStyle = '#fde68a';
            cx.setLineDash([4, 3]);
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(ux + 115, 100);
            cx.lineTo(ux + 115, 260);
            cx.stroke();
            cx.setLineDash([]);
            h.T('غشاء شبه منفذ', ux + 115, 84, '#fde68a', 10);
            h.T('ماء البحر 3.5%', ux + 56, 246, '#bfdbfe', 11);
            h.T('ماء عذب', ux + 172, 246, '#bae6fd', 11);
            {
                const pyL = Math.max(96, Math.min(240, lvL)) - 12;
                cx.fillStyle = '#94a3b8';
                cx.fillRect(ux + 6, pyL, 101, 8);
                cx.strokeStyle = '#94a3b8';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(ux + 56, pyL);
                cx.lineTo(ux + 56, 76);
                cx.stroke();
                h.T('مكبس: ' + PA + ' atm', ux + 56, 72, '#e2e8f0', 10);
            }
            const flow = net > 0 ? 'يتجه الماء العذب نحو ماء البحر (أسموزية طبيعية)' : 'الماء يعبر من ماء البحر إلى العذب: تحلية!';
            h.T(flow, 500, 282, net > 0 ? '#fca5a5' : '#86efac', 11);
            for (let i = 0; i < 5; i++) {
                const y = 130 + i * 22, ph = (T0 * .8 + i * .2) % 1, dir = net < 0 ? 1 : -1, x = ux + 115 - dir * (-35 + ph * 70) * -1;
                if (Math.abs(net) > 1) {
                    cx.fillStyle = '#38bdf8';
                    cx.beginPath();
                    cx.arc(ux + 115 + dir * (ph * 60 - 30), y, 3.4, 0, 7);
                    cx.fill();
                }
            }
            h.T(`الضغط الأسموزي لماء البحر ≈ ${pisw} atm`, 500, 306, '#fde68a', 10);
            return `الأسموزية انتشار الماء عبر غشاء شبه منفذ من المحلول الأقل تركيزًا إلى الأعلى تركيزًا. الخلايا الحمراء في ${s.toFixed(1)}% ملح: ${Math.abs(diff) < .05 ? 'متساوية التوتر فلا يتغير حجمها' : diff > 0 ? 'ناقصة التوتر فينتفخ حجمها وقد تنفجر (انحلال)' : 'زائدة التوتر فتنكمش وتتجعد'}. الضغط الأسموزي π = i·C·R·T هو الضغط اللازم لمنع دخول الماء (نحو 7.8 atm داخل الخلية). الأسموزية المعاكسة: إذا طُبّق على ماء البحر ضغط أكبر من ضغطه الأسموزي (≈ ${pisw} atm) انعكس اتجاه الماء فيعبر الماء النقي ويبقى الملح، وهذه هي تقنية تحلية المياه.`;
        } },
    growth: { c: [R('w', 'الماء (%)', 0, 100, 5, 60), R('l', 'الضوء (%)', 0, 100, 5, 60)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, wf = v.w <= 70 ? v.w / 70 : Math.max(.35, 1 - (v.w - 70) / 50), lf = Math.min(1, v.l / 80), rate = Math.min(wf, lf), day = (T0 * 1.6) % 28, gr = rate * (1 - Math.exp(-day / 9)), ht = gr * 150, lim = wf < lf ? 'الماء' : lf < wf ? 'الضوء' : 'متوازنان';
            h.bg(W, H, '#0e2a3d', '#0a1a2a');
            cx.fillStyle = `rgba(253,224,71,${.15 + v.l / 150})`;
            cx.beginPath();
            cx.arc(70, 60, 18 + v.l / 6, 0, 7);
            cx.fill();
            for (let i = 0; i < 8; i++) {
                const a = i * .785;
                cx.strokeStyle = `rgba(253,224,71,${v.l / 160})`;
                cx.beginPath();
                cx.moveTo(70 + (30 + v.l / 6) * Math.cos(a), 60 + (30 + v.l / 6) * Math.sin(a));
                cx.lineTo(70 + (40 + v.l / 5) * Math.cos(a), 60 + (40 + v.l / 5) * Math.sin(a));
                cx.stroke();
            }
            cx.fillStyle = '#7c4a2a';
            cx.fillRect(215, 250, 150, 60);
            cx.fillStyle = '#5b3a1f';
            cx.fillRect(215, 250, 150, 60 * (1 - .0));
            cx.fillStyle = `rgba(56,130,200,${v.w / 180})`;
            cx.fillRect(215, 250, 150, 60);
            cx.strokeStyle = '#a16207';
            cx.lineWidth = 3;
            cx.strokeRect(215, 250, 150, 60);
            const rl = 20 + rate * 45;
            cx.strokeStyle = '#e5d3b3';
            cx.lineWidth = 2;
            for (let i = -3; i <= 3; i++) {
                cx.beginPath();
                cx.moveTo(290, 252);
                cx.quadraticCurveTo(290 + i * 10, 252 + rl * .5, 290 + i * 18, 252 + rl);
                cx.stroke();
            }
            const green = `hsl(${70 + lf * 55},${40 + lf * 30}%,${30 + lf * 14}%)`, droop = (1 - wf) * .9;
            cx.strokeStyle = lf < .4 ? '#c7d27a' : green;
            cx.lineWidth = 5;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(290, 250);
            cx.quadraticCurveTo(290, 250 - ht * .5, 290 + droop * 18, 250 - ht);
            cx.stroke();
            const nl = Math.floor(gr * 8);
            for (let i = 0; i < nl; i++) {
                const y = 250 - (i + 1) * ht / (nl + 1), s = i % 2 ? 1 : -1;
                cx.save();
                cx.translate(290 + droop * 18 * (i / nl), y);
                cx.rotate(s * (.5 + droop * 1.1));
                cx.fillStyle = green;
                cx.beginPath();
                cx.ellipse(s * 18, 0, 20, 7, 0, 0, 7);
                cx.fill();
                cx.restore();
            }
            if (rate < .08)
                h.T('لا نمو', 290, 230, '#fca5a5', 12);
            for (let i = 0; i < Math.round(v.w / 20); i++) {
                const y = (T0 * 60 + i * 40) % 80;
                cx.fillStyle = 'rgba(125,211,252,.8)';
                cx.beginPath();
                cx.arc(245 + i * 18, 175 + y, 2.5, 0, 7);
                cx.fill();
            }
            [['الماء', wf, '#38bdf8'], ['الضوء', lf, '#fde047'], ['معدل النمو', rate, '#4ade80']].forEach((b, i) => { const y = 60 + i * 34; h.T(b[0], W - 14, y, '#e2e8f0', 12, 'right'); cx.fillStyle = '#1e293b'; cx.fillRect(W - 210, y + 6, 190, 9); cx.fillStyle = b[2]; cx.fillRect(W - 210, y + 6, 190 * b[1], 9); });
            h.T('العامل المحدِّد: ' + lim, W - 14, 176, '#fca5a5', 13, 'right');
            h.T(`اليوم ${day.toFixed(0)} من 28 · الارتفاع ≈ ${(gr * 30).toFixed(1)} cm`, W - 14, 200, '#fde68a', 12, 'right');
            cx.strokeStyle = '#475569';
            cx.strokeRect(400, 222, 220, 86);
            cx.strokeStyle = '#4ade80';
            cx.beginPath();
            for (let d = 0; d <= 28; d += 1) {
                const y = 308 - rate * (1 - Math.exp(-d / 9)) * 82;
                d ? cx.lineTo(400 + d / 28 * 220, y) : cx.moveTo(400, y);
            }
            cx.stroke();
            cx.fillStyle = '#fff';
            cx.beginPath();
            cx.arc(400 + day / 28 * 220, 308 - gr * 82, 4, 0, 7);
            cx.fill();
            return `النمو يتحدد بالعامل الأقل توفرًا (قانون العامل المحدِّد): الماء ${v.w}% (استجابة ${(wf * 100).toFixed(0)}%) والضوء ${v.l}% (استجابة ${(lf * 100).toFixed(0)}%) فالعامل المحدِّد الآن: ${lim}. قلة الماء تُذبل النبات، وزيادته الشديدة تختنق بها الجذور لنقص الأكسجين، وقلة الضوء تُضعف البناء الضوئي فيصفرّ الورق ويطول الساق شاحبًا. أفضل نمو عند ماء معتدل (نحو 60–70%) وضوء كافٍ.`;
        } },
    soil: { c: [R('k', 'نوع التربة (0 حصى،1 رمل،2 طمي،3 طين)', 0, 3, 1, 1)],
        f(v, t) {
            const por = [25, 35, 45, 50][v.k], sp = [8, 4, 1.2, .15][v.k], nm = ['حصى', 'رمل', 'طمي', 'طين'][v.k], lv = Math.max(0, 1 - (t % 12) * sp / 10);
            cx.fillStyle = ['#a8a29e', '#fbbf24', '#a16207', '#7c2d12'][v.k];
            cx.fillRect(230, 120, 180, 170);
            cx.fillStyle = '#38bdf8';
            cx.fillRect(230, 50 + (1 - lv) * 70, 180, 70 * lv + 1);
            return `${nm}: المسامية ≈ ${por}٪ · النفاذية ${v.k < 2 ? 'عالية' : v.k == 2 ? 'متوسطة' : 'ضعيفة جداً'} (الطين مسامي لكنه ضعيف النفاذية)`;
        } },
    layers: { c: [R('d', 'العمق (كم)', 0, 6371, 50, 0)],
        f(v) {
            const L = [[35, 'القشرة (صلبة)', '#a16207'], [2900, 'الستار (صخور شبه لدنة)', '#ea580c'], [5150, 'اللب الخارجي (سائل)', '#facc15'], [6372, 'اللب الداخلي (صلب)', '#fef9c3']], c = [[150, '#facc15', 0], [100, '#facc15', 0]];
            let s;
            for (const q of L) {
                if (v.d < q[0]) {
                    s = q;
                    break;
                }
            }
            [[150, '#a16207'], [148, '#ea580c'], [85, '#facc15'], [40, '#fef9c3']].forEach(q => { cx.fillStyle = q[1]; cx.beginPath(); cx.arc(320, 160, q[0], 0, 7); cx.fill(); });
            cx.fillStyle = '#fff';
            cx.beginPath();
            cx.arc(320, 160 - 150 * (1 - v.d / 6371), 7, 0, 7);
            cx.fill();
            return `على عمق ${v.d} كم: ${s[1]} · تزداد الحرارة والضغط مع العمق`;
        } },
    quake: { c: [R('d', 'المسافة عن البؤرة (km)', 50, 2000, 50, 500)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, d = v.d, vp = 6, vs = 3.5, vl = 3, tp = d / vp, ts = d / vs, tl = d / vl, tmax = tl + 40, tau = (T0 * 14) % (tmax + 25), sc = 420 / 2000, hs = i => { const q = Math.sin(i * 12.9898) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H, '#1a1410', '#0e0a07');
            cx.fillStyle = '#2a1f16';
            cx.fillRect(10, 40, 620, 120);
            cx.strokeStyle = '#5b4632';
            cx.strokeRect(10, 40, 620, 120);
            const ex = 60, ey = 100, sx = ex + d * sc, sy = ey;
            h.T('خريطة: انتشار الموجات', 320, 32, '#e7d4bb', 11);
            [[vp, '#38bdf8', 'P'], [vs, '#f97316', 'S']].forEach(([vv, c, l]) => { const r = Math.max(0, vv * tau * sc); cx.strokeStyle = c; cx.lineWidth = 2; cx.beginPath(); cx.arc(ex, ey, r, -1.2, 1.2); cx.stroke(); });
            cx.fillStyle = '#ef4444';
            cx.beginPath();
            cx.arc(ex, ey, 6, 0, 7);
            cx.fill();
            h.T('البؤرة', ex, ey + 20, '#fca5a5', 10);
            cx.fillStyle = '#22c55e';
            cx.fillRect(sx - 5, sy - 5, 10, 10);
            h.T('المحطة', sx, sy + 20, '#86efac', 10);
            cx.strokeStyle = '#e7d4bb';
            cx.setLineDash([3, 3]);
            cx.beginPath();
            cx.moveTo(ex, ey + 34);
            cx.lineTo(sx, ey + 34);
            cx.stroke();
            cx.setLineDash([]);
            h.T(d + ' km', (ex + sx) / 2, ey + 30, '#e7d4bb', 11);
            cx.fillStyle = '#1b140e';
            cx.fillRect(10, 176, 620, 134);
            cx.strokeStyle = '#5b4632';
            cx.strokeRect(10, 176, 620, 134);
            const tx = tt => 26 + tt / tmax * 590, ya = 243;
            cx.strokeStyle = '#6b543d';
            cx.beginPath();
            cx.moveTo(26, ya);
            cx.lineTo(616, ya);
            cx.stroke();
            cx.strokeStyle = '#e5e7eb';
            cx.lineWidth = 1.2;
            cx.beginPath();
            for (let x = 26; x <= tx(Math.min(tau, tmax)); x += 1) {
                const tt = (x - 26) / 590 * tmax;
                let a = (hs(x) - .5) * 3;
                if (tt > tp)
                    a += Math.sin(tt * 5) * 13 * Math.exp(-(tt - tp) / 9) * (hs(x * 3) + .5);
                if (tt > ts)
                    a += Math.sin(tt * 2.6) * 26 * Math.exp(-(tt - ts) / 14) * (hs(x * 7) + .5);
                if (tt > tl)
                    a += Math.sin(tt * 1.3) * 40 * Math.exp(-(tt - tl) / 22);
                x == 26 ? cx.moveTo(x, ya + a) : cx.lineTo(x, ya + a);
            }
            cx.stroke();
            [[tp, 'P', '#38bdf8'], [ts, 'S', '#f97316'], [tl, 'سطحية', '#a3e635']].forEach(([tt, l, c]) => { const x = tx(tt); cx.strokeStyle = c; cx.setLineDash([3, 4]); cx.beginPath(); cx.moveTo(x, 182); cx.lineTo(x, 304); cx.stroke(); cx.setLineDash([]); h.T(l + ' ' + tt.toFixed(0) + ' s', x, 194, c, 11); });
            h.T('زمن التسجيل (s)', 320, 306, '#94a3b8', 10);
            const dt = ts - tp;
            h.T(`فارق الوصول S−P = ${dt.toFixed(0)} s ⟹ المسافة ≈ ${(dt / (1 / vs - 1 / vp)).toFixed(0)} km`, W / 2, 168, '#fde68a', 12);
            return `الموجة P (ابتدائية، سرعتها نحو 6 km/s) طولية تضغط وتخلخل المادة وتصل أولًا وتمر عبر الصلب والسائل؛ والموجة S (ثانوية، نحو 3.5 km/s) مستعرضة تهز المادة عموديًا على اتجاه الانتشار وتصل بعدها ولا تمر في السوائل؛ ثم الموجات السطحية الأبطأ والأشد تدميرًا. على بعد ${d} km تصل P بعد ${tp.toFixed(0)} s وS بعد ${ts.toFixed(0)} s. فارق الزمن بينهما يحدد بعد البؤرة (≈ ${(dt / (1 / vs - 1 / vp)).toFixed(0)} km)، ولتحديد موقع البؤرة نحتاج 3 محطات على الأقل: تتقاطع دوائر أنصاف أقطارها المسافات الثلاث عند البؤرة (التثليث).`;
        } },
    react: { c: [R('r', 'التفاعل (0–4)', 0, 4, 1, 0)],
        f(v, t) { const D = [['NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑', 'صودا الخبز + الخل: فوران وغاز CO₂', 5], ['Mg + 2HCl → MgCl₂ + H₂↑', 'المغنيسيوم + HCl: تفاعل سريع وغاز H₂', 9], ['Zn + 2HCl → ZnCl₂ + H₂↑', 'الخارصين + HCl: تفاعل أبطأ وغاز H₂', 4], ['Cu + HCl ← لا يحدث تفاعل', 'النحاس أقل نشاطاً من الهيدروجين', 0], ['NaOH + HCl → NaCl + H₂O', 'تعادل: ينتج ملح وماء وحرارة (بلا غاز)', 0]][v.r]; const liquid = cx.createLinearGradient(0, 145, 0, 290); liquid.addColorStop(0, 'rgba(125,211,252,.65)'); liquid.addColorStop(1, 'rgba(14,116,144,.92)'); cx.fillStyle = 'rgba(226,248,255,.10)'; cx.fillRect(225, 65, 190, 230); cx.fillStyle = liquid; cx.fillRect(235, 150, 170, 135); cx.strokeStyle = 'rgba(226,248,255,.88)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(225, 65); cx.lineTo(225, 282); cx.quadraticCurveTo(225, 295, 240, 295); cx.lineTo(400, 295); cx.quadraticCurveTo(415, 295, 415, 282); cx.lineTo(415, 65); cx.stroke(); cx.lineWidth = 1; cx.strokeStyle = 'rgba(255,255,255,.42)'; cx.beginPath(); cx.moveTo(240, 160); cx.quadraticCurveTo(320, 154 + Math.sin(t * 2) * 3, 400, 160); cx.stroke(); for (let i = 0; i < D[2] * 3; i++) {
            const y = 280 - ((t * (30 + D[2] * 7) + i * 31) % 130), x = 250 + (i * 29) % 130;
            cx.fillStyle = 'rgba(239,250,255,.88)';
            cx.beginPath();
            cx.arc(x, y, 2 + (i % 4), 0, 7);
            cx.fill();
            cx.strokeStyle = 'rgba(255,255,255,.35)';
            cx.stroke();
        } cx.fillStyle = 'rgba(245,250,252,.12)'; cx.fillRect(240, 75, 8, 70); cx.fillStyle = '#eafaff'; cx.font = '12px Cairo'; cx.fillText('وعاء تفاعل', 275, 48); return D[0] + ' · ' + D[1]; } },
    magnet: { c: [R('d', 'المسافة (سم)', 1, 15, .5, 5)],
        f(v) {
            const n = Math.max(0, Math.min(8, Math.round(14 / (v.d * v.d))));
            cx.fillStyle = '#ef4444';
            cx.fillRect(100, 130, 50, 40);
            cx.fillStyle = '#3b82f6';
            cx.fillRect(150, 130, 50, 40);
            for (let i = 0; i < 8; i++) {
                const x = 218 + v.d * 22 + i * 17, y = 145 + (i % 2) * 8;
                cx.save();
                cx.strokeStyle = i < n ? '#dbeafe' : '#64748b';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(x, y - 9);
                cx.lineTo(x, y + 7);
                cx.bezierCurveTo(x, y + 14, x + 13, y + 14, x + 13, y + 5);
                cx.lineTo(x + 13, y - 8);
                cx.bezierCurveTo(x + 13, y - 15, x + 4, y - 15, x + 4, y - 7);
                cx.lineTo(x + 4, y + 5);
                cx.stroke();
                cx.restore();
            }
            return `عدد مشابك الورق المنجذبة ≈ ${n} · تضعف القوة المغناطيسية بزيادة المسافة`;
        } },
    shadow: { c: [R('o', 'بعد الجسم عن المصدر (cm)', 10, 90, 5, 30), R('s', 'حجم المصدر (cm، 0 = نقطي)', 0, 8, .5, 0)],
        f(v, t) {
            const h = YQH(cx), D = 100, ho = 10, o = v.o, s = v.s, sc = 4.2, x0 = 40, ox = x0 + o * sc, sx = x0 + D * sc, yc = 170, k = 2.2;
            h.bg(W, H);
            const um = Math.max(0, (ho * D - s * (D - o)) / o), pen = (ho * D + s * (D - o)) / o;
            const tri = (ya, yb, col) => { cx.fillStyle = col; cx.beginPath(); cx.moveTo(x0, yc - s * k / 2); cx.lineTo(sx, yc - ya); cx.lineTo(sx, yc + yb); cx.lineTo(x0, yc + s * k / 2); cx.closePath(); cx.fill(); };
            const clamp = v2 => Math.max(-150, Math.min(150, v2));
            cx.fillStyle = 'rgba(253,230,138,.10)';
            cx.beginPath();
            cx.moveTo(x0, yc - s * k / 2);
            cx.lineTo(sx, yc - clamp(pen / 2 * k));
            cx.lineTo(sx, yc + clamp(pen / 2 * k));
            cx.lineTo(x0, yc + s * k / 2);
            cx.fill();
            cx.fillStyle = 'rgba(2,6,23,.55)';
            cx.beginPath();
            cx.moveTo(ox, yc - ho / 2 * k);
            cx.lineTo(sx, yc - clamp(pen / 2 * k));
            cx.lineTo(sx, yc + clamp(pen / 2 * k));
            cx.lineTo(ox, yc + ho / 2 * k);
            cx.fill();
            if (um > 0) {
                cx.fillStyle = 'rgba(0,0,0,.65)';
                cx.beginPath();
                cx.moveTo(ox, yc - ho / 2 * k);
                cx.lineTo(sx, yc - clamp(um / 2 * k));
                cx.lineTo(sx, yc + clamp(um / 2 * k));
                cx.lineTo(ox, yc + ho / 2 * k);
                cx.fill();
            }
            cx.strokeStyle = 'rgba(253,224,71,.8)';
            cx.lineWidth = 1.2;
            [[-1, -1], [1, 1], [-1, 1], [1, -1]].forEach(([a, b]) => { if (s == 0 && a !== b)
                return; cx.beginPath(); cx.moveTo(x0, yc + a * s * k / 2); cx.lineTo(ox, yc + b * ho / 2 * k); cx.lineTo(sx, yc + b * (ho / 2 * k + (ho / 2 * k + a * s * k / 2 * (a == b ? 0 : 1) * 0) * 0) * 0 + b * clamp((a == b ? (ho * D - (a == b ? 0 : 0)) / (2 * o) : 0) * k)); cx.stroke(); });
            cx.fillStyle = '#fde047';
            cx.beginPath();
            if (s == 0)
                cx.arc(x0, yc, 6, 0, 7);
            else
                cx.ellipse(x0, yc, 6, Math.max(4, s * k / 2), 0, 0, 7);
            cx.fill();
            h.T('المصدر', x0, yc + 38, '#fde68a', 11);
            cx.fillStyle = '#64748b';
            cx.fillRect(ox - 4, yc - ho / 2 * k, 8, ho * k);
            h.T('الجسم 10 cm', ox, yc + ho / 2 * k + 16, '#cbd5e1', 11);
            cx.fillStyle = '#e5e7eb';
            cx.fillRect(sx, 20, 6, 290);
            const a1 = clamp(um / 2 * k), a2 = clamp(pen / 2 * k);
            cx.fillStyle = 'rgba(253,230,138,.35)';
            cx.fillRect(sx, yc - a2, 6, 2 * a2);
            cx.fillStyle = '#000';
            cx.fillRect(sx, yc - a1, 6, 2 * a1);
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(sx + 14, yc - a1);
            cx.lineTo(sx + 14, yc + a1);
            cx.moveTo(sx + 9, yc - a1);
            cx.lineTo(sx + 19, yc - a1);
            cx.moveTo(sx + 9, yc + a1);
            cx.lineTo(sx + 19, yc + a1);
            cx.stroke();
            h.T(um.toFixed(0) + ' cm', sx + 26, yc + 4, '#7dd3fc', 12, 'left');
            h.T('الحاجز', sx + 3, 310, '#cbd5e1', 11);
            cx.strokeStyle = '#64748b';
            cx.beginPath();
            cx.moveTo(x0, 294);
            cx.lineTo(sx, 294);
            cx.stroke();
            h.T(`المصدر–الجسم = ${o} cm`, (x0 + ox) / 2, 288, '#fde68a', 11);
            h.T(`المصدر–الحاجز = ${D} cm`, (x0 + sx) / 2, 308, '#94a3b8', 11);
            h.T(`حجم الظل = ${um.toFixed(1)} cm${s > 0 ? ` · شبه الظل ${pen.toFixed(1)} cm` : ''}`, W / 2, 24, '#f8fafc', 13);
            return `بالتشابه بين المثلثات: حجم الظل ÷ حجم الجسم = بعد الحاجز ÷ بعد الجسم عن المصدر، أي ${um.toFixed(1)} = 10 × ${D} ÷ ${o} لمصدر نقطي. كلما اقترب الجسم من المصدر كبر ظله، وكلما ابتعد صغر. المصدر الممتد (غير النقطي) يعطي ظلًا كاملًا (umbra) محاطًا بشبه ظل (penumbra) أقل عتمة؛ زد حجم المصدر لتراه يتسع.`;
        } },
    ramp: { c: [R('a', 'زاوية السطح (°)', 0, 60, 1, 20), R('u', 'معامل الاحتكاك μ', 0, 1, .05, .3)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, g = 9.8, m = 1, th = v.a * Math.PI / 180, Wt = m * g, Fp = Wt * Math.sin(th), N = Wt * Math.cos(th), fmax = v.u * N, slide = Fp > fmax + 1e-9, acc = slide ? g * (Math.sin(th) - v.u * Math.cos(th)) : 0, cs = Math.cos(th), sn = Math.sin(th);
            h.bg(W, H);
            const bx = 60, by = 290, L = 360, ex = bx + L * cs, ey = by - L * sn;
            cx.fillStyle = '#475569';
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(ex, ey);
            cx.lineTo(ex, by);
            cx.closePath();
            cx.fill();
            cx.strokeStyle = '#cbd5e1';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(ex, ey);
            cx.stroke();
            cx.strokeStyle = '#64748b';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(bx - 10, by);
            cx.lineTo(ex + 16, by);
            cx.stroke();
            cx.strokeStyle = '#fde68a';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.arc(bx, by, 46, -th, 0);
            cx.stroke();
            h.T('θ = ' + v.a + '°', bx + 68, by - 8, '#fde68a', 12);
            const per = 2.6, sp = 40 + (slide ? Math.min(.5 * acc * Math.pow(T0 % per, 2) * 16, L - 130) : 0), px = ex - sp * cs, py = ey + sp * sn, ccx = px - 17 * sn, ccy = py - 17 * cs;
            cx.save();
            cx.translate(px, py);
            cx.rotate(-th);
            cx.fillStyle = '#f59e0b';
            cx.fillRect(-26, -34, 52, 34);
            cx.strokeStyle = '#fff';
            cx.lineWidth = 2;
            cx.strokeRect(-26, -34, 52, 34);
            cx.restore();
            h.T('1 kg', ccx, ccy + 4, '#1f1300', 11);
            const ar = (dx, dy, len, col, l, dash) => { const x2 = ccx + dx * len, y2 = ccy + dy * len; cx.strokeStyle = col; cx.lineWidth = dash ? 2 : 3.2; cx.setLineDash(dash ? [4, 3] : []); cx.beginPath(); cx.moveTo(ccx, ccy); cx.lineTo(x2, y2); cx.stroke(); cx.setLineDash([]); if (!dash)
                h.arrow(x2, y2, dx, dy, col); h.T(l, x2 + dx * 14, y2 + dy * 14 + 4, col, 11); };
            ar(0, 1, Wt * 4.6, '#f87171', 'W');
            ar(-sn, -cs, N * 4.6, '#38bdf8', 'N');
            if (fmax > .02)
                ar(cs, -sn, Math.min(Fp, fmax) * 4.6, '#fb923c', 'f');
            ar(-cs, sn, Fp * 4.6, '#fca5a5', 'mg sinθ', 1);
            cx.fillStyle = 'rgba(255,255,255,.07)';
            cx.fillRect(452, 24, 178, 242);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(452, 24, 178, 242);
            [['W = mg = ' + Wt.toFixed(1) + ' N', '#f87171'], ['mg·sinθ = ' + Fp.toFixed(2) + ' N (المحرّكة)', '#fca5a5'], ['N = mg·cosθ = ' + N.toFixed(2) + ' N', '#38bdf8'], ['f_max = μN = ' + fmax.toFixed(2) + ' N', '#fb923c'], [slide ? 'a = g(sinθ − μcosθ) = ' + acc.toFixed(2) + ' m/s²' : 'ساكن: f = mg·sinθ', '#86efac'], ['tanθ = ' + Math.tan(th).toFixed(2) + (Math.tan(th) > v.u ? ' > μ' : ' ≤ μ'), '#fde68a']].forEach((l, i) => h.T(l[0], 541, 52 + i * 38, l[1], 11));
            h.T(slide ? 'ينزلق: القوة المحرّكة أكبر من الاحتكاك' : 'لا ينزلق: الاحتكاك يعادل المركّبة المحرّكة', W / 2, H - 10, slide ? '#fca5a5' : '#86efac', 13);
            return `على سطح مائل بزاوية θ: يتحلل الوزن إلى مركّبة موازية للسطح mg·sinθ تحرّك الجسم وأخرى عمودية mg·cosθ توازنها قوة رد الفعل N. الاحتكاك الأقصى f = μN يعاكس الحركة. ينزلق الجسم فقط إذا كان mg·sinθ > μ·mg·cosθ أي tanθ > μ (الزاوية الحرجة θ = tan⁻¹μ = ${(Math.atan(v.u) * 57.3).toFixed(1)}°). الآن θ = ${v.a}° وμ = ${v.u}، فالجسم ${slide ? 'ينزلق بتسارع ' + acc.toFixed(2) + ' m/s²' : 'ساكن'}. زيادة الزاوية تزيد التسارع، وزيادة μ تقلّله.`;
        } }
});
Object.assign(S, {
    pred: { c: [R('a', 'معدل تكاثر الفرائس', .2, 1.2, .05, .6), R('b', 'معدل الافتراس', .01, .1, .005, .04)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, e = .5, mm = .4, dtS = .02, tr = [];
            let R0 = 40, F0 = 9;
            const T = 40;
            for (let i = 0; i <= T / dtS; i++) {
                if (i % 10 == 0)
                    tr.push([i * dtS, R0, F0]);
                const k = (r, f) => [v.a * r - v.b * r * f, e * v.b * r * f - mm * f], k1 = k(R0, F0), k2 = k(R0 + dtS / 2 * k1[0], F0 + dtS / 2 * k1[1]), k3 = k(R0 + dtS / 2 * k2[0], F0 + dtS / 2 * k2[1]), k4 = k(R0 + dtS * k3[0], F0 + dtS * k3[1]);
                R0 += dtS / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
                F0 += dtS / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
                if (!(R0 > 0 && F0 > 0) || R0 > 1e4 || F0 > 1e4)
                    break;
            }
            const mxR = Math.max(...tr.map(p => p[1]), 1), mxF = Math.max(...tr.map(p => p[2]), 1), mx = Math.max(mxR, mxF), cur0 = Math.floor(((T0 * 3) % T) / T * tr.length), cur = Math.max(0, Math.min(tr.length - 1, isFinite(cur0) ? cur0 : 0)), c = tr[cur] || tr[tr.length - 1] || [0, 40, 9], Req = mm / (e * v.b), Feq = v.a / v.b;
            h.bg(W, H, '#102a1c', '#0a170f');
            const gx = 24, gy = 48, gw = 360, gh = 170;
            cx.strokeStyle = '#475569';
            cx.strokeRect(gx, gy, gw, gh);
            [[1, '#f8fafc'], [2, '#f97316']].forEach(([k, col]) => { cx.strokeStyle = col; cx.lineWidth = 2; cx.beginPath(); tr.forEach((p, i) => { const X = gx + p[0] / T * gw, Y = gy + gh - Math.min(1, p[k] / mx) * (gh - 6); i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.stroke(); });
            cx.strokeStyle = 'rgba(253,224,71,.5)';
            cx.beginPath();
            cx.moveTo(gx + c[0] / T * gw, gy);
            cx.lineTo(gx + c[0] / T * gw, gy + gh);
            cx.stroke();
            h.T('عدد الأفراد مع الزمن', gx + gw / 2, gy - 8, '#bff3ff', 11);
            h.T('● الفرائس (أرانب)', gx + 80, gy + gh + 16, '#f8fafc', 11);
            h.T('● المفترسات (ثعالب)', gx + 250, gy + gh + 16, '#f97316', 11);
            const px0 = 410, py0 = 48, pw = 210, ph = 170;
            cx.strokeStyle = '#475569';
            cx.strokeRect(px0, py0, pw, ph);
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 1.6;
            cx.beginPath();
            tr.forEach((p, i) => { const X = px0 + Math.min(1, p[1] / mxR) * pw, Y = py0 + ph - Math.min(1, p[2] / mxF) * (ph - 4); i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); });
            cx.stroke();
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(px0 + Math.min(1, c[1] / mxR) * pw, py0 + ph - Math.min(1, c[2] / mxF) * (ph - 4), 5, 0, 7);
            cx.fill();
            cx.fillStyle = '#86efac';
            cx.beginPath();
            cx.arc(px0 + Math.min(1, Req / mxR) * pw, py0 + ph - Math.min(1, Feq / mxF) * (ph - 4), 4, 0, 7);
            cx.fill();
            h.T('مستوى الطور: مفترس مقابل فريسة', px0 + pw / 2, py0 - 8, '#bff3ff', 11);
            h.T('نقطة الاتزان', px0 + pw / 2, py0 + ph + 16, '#86efac', 10);
            cx.font = '15px serif';
            for (let i = 0; i < Math.min(28, Math.round(c[1] / mxR * 28)); i++)
                cx.fillText('🐇', 24 + (i % 14) * 24, 256 + Math.floor(i / 14) * 24);
            for (let i = 0; i < Math.min(14, Math.round(c[2] / mxF * 14)); i++)
                cx.fillText('🦊', 400 + (i % 7) * 30, 256 + Math.floor(i / 7) * 28);
            return `نموذج لوتكا–فولتيرا للمفترس والفريسة: dR/dt = aR − bRF وdF/dt = e·bRF − mF. تتذبذب أعداد الفرائس والمفترسات دوريًا: تزداد الفرائس فيزداد الغذاء للمفترسات، فتزداد المفترسات وتأكل الفرائس فتقل، ثم تجوع المفترسات فتقل، فتتعافى الفرائس. قمة المفترسات تتأخر عن قمة الفرائس. نقطة الاتزان R = ${Req.toFixed(0)} وF = ${Feq.toFixed(0)} (النقطة الخضراء) يدور حولها المسار. زيادة معدل تكاثر الفرائس a ترفع عدد المفترسات المتوازن، وزيادة معدل الافتراس b تخفض الفرائس المتوازنة.`;
        } },
    yeast: { c: [R('T', 'درجة الحرارة (°C)', 0, 70, 1, 37)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, Tm = v.T, act = Tm > 58 ? 0 : Math.exp(-Math.pow((Tm - 37) / 13, 2)), st = window.__yqY = window.__yqY || { g: 0, tl: T0 }, dt = Math.min(.05, Math.max(0, T0 - st.tl));
            st.tl = T0;
            st.g = Math.min(60, st.g + act * dt * 4.5);
            h.bg(W, H, '#12202e', '#0a141d');
            cx.fillStyle = '#e9c46a';
            cx.globalAlpha = .55;
            cx.beginPath();
            cx.moveTo(130, 150);
            cx.lineTo(175, 150);
            cx.lineTo(220, 285);
            cx.lineTo(85, 285);
            cx.closePath();
            cx.fill();
            cx.globalAlpha = 1;
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(128, 110);
            cx.lineTo(128, 150);
            cx.lineTo(80, 285);
            cx.lineTo(225, 285);
            cx.lineTo(177, 150);
            cx.lineTo(177, 110);
            cx.stroke();
            const br = 12 + st.g * 1.45;
            cx.fillStyle = 'rgba(248,113,113,.8)';
            cx.beginPath();
            cx.ellipse(152, 92 - br * .2, br, br * 1.25, 0, 0, 7);
            cx.fill();
            cx.strokeStyle = '#fecaca';
            cx.stroke();
            h.T('بالون CO₂', 152, 60 - br * .7, '#fecaca', 10);
            const nb = Math.round(act * 10);
            for (let i = 0; i < nb; i++) {
                const y = 280 - ((T0 * 40 * act + i * 37) % 125), x = 100 + ((i * 29) % 80) + Math.sin(T0 * 3 + i) * 3;
                cx.strokeStyle = 'rgba(255,255,255,.85)';
                cx.beginPath();
                cx.arc(x, y, 2 + (i % 3), 0, 7);
                cx.stroke();
            }
            cx.fillStyle = '#fef3c7';
            for (let i = 0; i < 14; i++) {
                cx.beginPath();
                cx.arc(100 + ((i * 37) % 100), 255 + ((i * 13) % 25), 3.2, 0, 7);
                cx.fill();
            }
            h.T('محلول سكر + خميرة', 152, 302, '#fde68a', 11);
            const th = cx;
            cx.fillStyle = '#e5e7eb';
            cx.fillRect(250, 110, 10, 150);
            cx.fillStyle = '#ef4444';
            cx.fillRect(252, 260 - Tm * 2, 6, Tm * 2);
            cx.beginPath();
            cx.arc(255, 266, 10, 0, 7);
            cx.fill();
            h.T(Tm + ' °C', 255, 100, '#fca5a5', 12);
            const gx = 300, gy = 60, gw = 320, gh = 130;
            cx.strokeStyle = '#475569';
            cx.strokeRect(gx, gy, gw, gh);
            cx.strokeStyle = '#4ade80';
            cx.lineWidth = 2;
            cx.beginPath();
            for (let T = 0; T <= 70; T += 2) {
                const a = T > 58 ? 0 : Math.exp(-Math.pow((T - 37) / 13, 2)), x = gx + T / 70 * gw, y = gy + gh - a * (gh - 10);
                T ? cx.lineTo(x, y) : cx.moveTo(x, y);
            }
            cx.stroke();
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(gx + Tm / 70 * gw, gy + gh - act * (gh - 10), 6, 0, 7);
            cx.fill();
            h.T('درجة الحرارة (°C)', gx + gw / 2, gy + gh + 14, '#94a3b8', 10);
            h.T('معدل النشاط الإنزيمي', gx + gw / 2, gy - 6, '#bff3ff', 11);
            h.T('الأمثل ≈ 37', gx + 37 / 70 * gw, gy + gh + 28, '#86efac', 10);
            h.T('C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ATP (لاهوائي)', 470, 244, '#fde68a', 11);
            h.T('C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36–38 ATP (هوائي)', 470, 264, '#bef264', 11);
            h.T(`حجم CO₂ المتجمّع ≈ ${(st.g * 1.2).toFixed(0)} mL`, 470, 292, '#fca5a5', 12);
            return `التنفس الخلوي يحرر الطاقة من الغلوكوز. الخميرة تتنفس لاهوائيًا (تخمّر) في المحلول المغلق فتنتج CO₂ وإيثانولًا وATP قليلًا (2 ATP)، بينما التنفس الهوائي في الميتوكوندريا ينتج 36–38 ATP. معدل التفاعل تتحكم فيه إنزيمات: يزداد مع ارتفاع الحرارة حتى المثلى (نحو 37 °C) ثم يهبط بسرعة لأن الإنزيمات تتمسخ (فوق ≈ 55 °C)، ويقلّ في البرد. الآن ${Tm} °C فالنشاط ${(act * 100).toFixed(0)}% من أقصاه.`;
        } },
    heat: { c: [R('m', 'الكتلة (كجم)', .1, 5, .1, 1), R('s', 'المادة (0 ماء، 1 ألمنيوم، 2 نحاس)', 0, 2, 1, 0), R('dT', 'التغير في الحرارة (°س)', 1, 80, 1, 20)],
        f(v) {
            const mats = [['الماء', 4186, '#38bdf8'], ['الألمنيوم', 900, '#cbd5e1'], ['النحاس', 385, '#f59e0b']], mat = mats[v.s], Q = v.m * mat[1] * v.dT, maxQ = 5 * 4186 * 80, bar = (q) => Math.max(3, q / maxQ * 170);
            cx.fillStyle = '#071827';
            cx.fillRect(0, 0, W, H);
            // Laboratory bench, hot plate, beaker and thermometer.
            cx.fillStyle = '#253746';
            cx.fillRect(35, 272, 570, 20);
            cx.fillStyle = '#64748b';
            cx.fillRect(80, 248, 150, 22);
            cx.fillStyle = '#1e293b';
            cx.fillRect(95, 242, 120, 7);
            cx.fillStyle = 'rgba(56,189,248,.18)';
            cx.fillRect(120, 138, 72, 104);
            cx.strokeStyle = '#d7e7f0';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(115, 130);
            cx.lineTo(115, 228);
            cx.quadraticCurveTo(115, 242, 130, 242);
            cx.lineTo(182, 242);
            cx.quadraticCurveTo(197, 242, 197, 228);
            cx.lineTo(197, 130);
            cx.stroke();
            cx.fillStyle = mat[2] + '99';
            cx.fillRect(118, 178, 76, 62);
            cx.fillStyle = '#e2e8f0';
            cx.font = '12px Cairo';
            cx.fillText(mat[0], 120, 120);
            cx.fillStyle = '#f87171';
            cx.fillRect(250, 92, 12, 150);
            cx.fillStyle = '#fb7185';
            cx.beginPath();
            cx.arc(256, 247, 13, 0, Math.PI * 2);
            cx.fill();
            cx.fillStyle = '#e2e8f0';
            cx.font = '11px Cairo';
            cx.fillText(`ΔT ${v.dT}°س`, 272, 105);
            cx.fillStyle = '#e2e8f0';
            cx.font = 'bold 14px Cairo';
            cx.fillText('الطاقة الحرارية المطلوبة للمادة المختارة', 300, 45);
            mats.forEach((m, i) => { const q = v.m * m[1] * v.dT, y = 88 + i * 63; cx.fillStyle = '#203546'; cx.fillRect(300, y, 280, 25); cx.fillStyle = m[2]; cx.fillRect(300, y, bar(q), 25); cx.fillStyle = '#f8fafc'; cx.font = '11px Cairo'; cx.fillText(`${m[0]} · ${(q / 1000).toFixed(2)} kJ`, 300, y - 7); });
            return `Q = mcΔT = ${v.m} × ${mat[1]} × ${v.dT} = ${Q.toFixed(0)} J (${(Q / 1000).toFixed(2)} kJ). عند ثبات الكتلة والتغير الحراري، تحتاج المادة ذات الحرارة النوعية الأعلى طاقة أكبر. قيم c: الماء 4186، الألمنيوم 900، النحاس 385 J/(kg·°C).`;
        } },
    charles: { c: [R('T', 'درجة الحرارة (°س)', -100, 200, 5, 25)],
        f(v) { const V = 50 * (v.T + 273.15) / 298.15; cx.fillStyle = '#fb7185aa'; cx.beginPath(); cx.arc(320, 160, 18 + Math.cbrt(V) * 14, 0, 7); cx.fill(); return `V ∝ T (كلفن، P ثابت) → V ≈ ${V.toFixed(1)} مل عند ${v.T}°س (${(v.T + 273.15).toFixed(0)} K)`; } }
});
const Cl = (x, a, b) => Math.max(a, Math.min(b, x)), PH = p => p < 7 ? p / 7 * 120 : 120 + (p - 7) / 7 * 150, T_ = (s, x, y, c) => { cx.fillStyle = c || '#e2e8f0'; cx.font = '700 16px Cairo'; cx.fillText(s, x, y); };
Object.assign(S, {
    lever: { c: [R('m1', 'كتلة القوة (g)', 20, 300, 10, 50), R('m2', 'كتلة المقاومة (g)', 20, 300, 10, 100), R('d1', 'ذراع القوة (cm)', 5, 50, 1, 20), R('d2', 'ذراع المقاومة (cm)', 5, 50, 1, 10)],
        f(v, t) {
            const h = YQH(cx), g = 9.8e-3, t1 = v.m1 * v.d1, t2 = v.m2 * v.d2, net = t1 - t2, tgt = Math.max(-.32, Math.min(.32, net / Math.max(t1, t2) * .6)), st = window.__yqLv = window.__yqLv || { a: 0, tl: t || 0 };
            const dt = Math.min(.05, Math.max(0, (t || 0) - st.tl));
            st.tl = t || 0;
            st.a += (tgt - st.a) * Math.min(1, dt * 3);
            const a = st.a, CX = 320, CY = 165, pc = 3.4;
            h.bg(W, H);
            cx.fillStyle = '#475569';
            cx.beginPath();
            cx.moveTo(CX, CY);
            cx.lineTo(CX - 34, CY + 90);
            cx.lineTo(CX + 34, CY + 90);
            cx.closePath();
            cx.fill();
            cx.fillStyle = '#334155';
            cx.fillRect(CX - 120, CY + 88, 240, 8);
            cx.save();
            cx.translate(CX, CY);
            cx.rotate(a);
            cx.fillStyle = '#d6a35c';
            cx.fillRect(-55 * pc, -6, 110 * pc, 12);
            cx.strokeStyle = '#7c4a1d';
            cx.strokeRect(-55 * pc, -6, 110 * pc, 12);
            for (let d = -50; d <= 50; d += 10) {
                cx.fillStyle = '#78350f';
                cx.fillRect(d * pc - 1, -6, 2, d % 50 ? 7 : 12);
            }
            cx.restore();
            const wt = (side, d, m, col, lab) => { const u = side * d * pc, px = CX + u * Math.cos(a), py = CY + u * Math.sin(a), w = 14 + m / 12, hh = 12 + m / 14; cx.strokeStyle = '#cbd5e1'; cx.beginPath(); cx.moveTo(px, py + 6); cx.lineTo(px, py + 30); cx.stroke(); cx.fillStyle = col; cx.fillRect(px - w / 2, py + 30, w, hh); cx.strokeStyle = '#fff'; cx.strokeRect(px - w / 2, py + 30, w, hh); h.T(m + ' g', px, py + 30 + hh / 2 + 4, '#06202f', 11); const F = m * g; cx.strokeStyle = col; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(px, py + 30 + hh); cx.lineTo(px, py + 30 + hh + Math.min(40, F * 40)); cx.stroke(); h.arrow(px, py + 30 + hh + Math.min(40, F * 40), 0, 1, col); h.T(lab, px, py - 12, col, 12); };
            wt(1, v.d1, v.m1, '#fca5a5', 'القوة F₁');
            wt(-1, v.d2, v.m2, '#93c5fd', 'المقاومة F₂');
            h.T(`عزم القوة = F₁·d₁ = ${(v.m1 * g).toFixed(2)} × ${v.d1} = ${(t1 * g).toFixed(1)} N·cm`, W - 14, 26, '#fca5a5', 12, 'right');
            h.T(`عزم المقاومة = F₂·d₂ = ${(v.m2 * g).toFixed(2)} × ${v.d2} = ${(t2 * g).toFixed(1)} N·cm`, W - 14, 46, '#93c5fd', 12, 'right');
            h.T(Math.abs(net) < 1e-6 ? '⚖ متزنة: F₁·d₁ = F₂·d₂' : net > 0 ? 'الرافعة تميل نحو جهة القوة (عزم القوة أكبر)' : 'الرافعة تميل نحو جهة المقاومة', W / 2, H - 30, '#fde68a', 13);
            h.T(`الفائدة الآلية MA = d₁/d₂ = ${(v.d1 / v.d2).toFixed(2)}`, W / 2, H - 10, '#86efac', 13);
            return `قانون الرافعة: تتزن عندما يتساوى عزم القوة مع عزم المقاومة: F₁ × d₁ = F₂ × d₂. هنا ${(t1 * g).toFixed(1)} N·cm مقابل ${(t2 * g).toFixed(1)} N·cm، فـ${Math.abs(net) < 1e-6 ? 'هي متزنة' : net > 0 ? 'تميل جهة القوة' : 'تميل جهة المقاومة'}. الفائدة الآلية = ذراع القوة ÷ ذراع المقاومة = ${(v.d1 / v.d2).toFixed(2)}: كلما طال ذراع القوة قلّت القوة اللازمة لرفع المقاومة، لكن المسافة التي تتحركها القوة تزداد (الشغل لا يُوفَّر).`;
        } },
    wepend: { c: [R('h', 'ارتفاع الكرة (سم)', 5, 40, 1, 20), R('m', 'كتلة الكرة (جم)', 20, 200, 10, 50), R('M', 'كتلة الصندوق (جم)', 50, 500, 10, 200), R('u', 'احتكاك الطاولة μ', .1, .8, .05, .3)],
        f(v, t) {
            const E = v.m / 1000 * 9.8 * v.h / 100, d = v.m * v.h / (v.u * v.M), k = (t % 4) / 4, x = Math.max(0, Math.min(d, 200) * Math.min(1, k * 2) * 1.5);
            cx.fillStyle = '#64748b';
            cx.fillRect(40, 260, 560, 6);
            cx.fillStyle = '#f59e0b';
            cx.fillRect(300 + x, 222, 50, 38);
            cx.strokeStyle = '#e2e8f0';
            cx.beginPath();
            cx.moveTo(160, 40);
            const bx = k < .15 ? 160 - v.h * 3.2 * (1 - k / .15) : 300 - 12, by = k < .15 ? 40 + (240 - 40) * 0 + Math.min(200, 60 + v.h * 2) * (1 - Math.sin(Math.PI / 2 * k / .15) * 0) : 220;
            cx.lineTo(bx, k < .15 ? 60 + v.h : 240);
            cx.stroke();
            cx.fillStyle = '#38bdf8';
            cx.beginPath();
            cx.arc(bx, k < .15 ? 60 + v.h : 240, 14, 0, 7);
            cx.fill();
            return `الطاقة E = mgh = ${(E * 1000).toFixed(1)} مللي جول · المسافة التي يقطعها الصندوق ≈ ${d.toFixed(1)} سم`;
        } },
    incl: { c: [R('a', 'زاوية المستوى (°)', 10, 50, 1, 25), R('m', 'كتلة العربة (g)', 100, 1000, 50, 500), R('u', 'معامل الاحتكاك', 0, .5, .01, .1), R('L', 'طول المستوى (m)', .3, 1.5, .1, .8)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, g = 9.8, th = v.a * Math.PI / 180, m = v.m / 1000, Wt = m * g, F = Wt * (Math.sin(th) + v.u * Math.cos(th)), hh = v.L * Math.sin(th), Win = F * v.L, Wout = Wt * hh, eta = Wout / Win * 100, MA = Wt / F;
            h.bg(W, H);
            const bx = 50, by = 280, sc = 330 / 1.5, Lp = v.L * sc, ex = bx + Lp * Math.cos(th), ey = by - Lp * Math.sin(th);
            cx.fillStyle = '#475569';
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(ex, ey);
            cx.lineTo(ex, by);
            cx.closePath();
            cx.fill();
            cx.strokeStyle = '#94a3b8';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(ex, ey);
            cx.stroke();
            cx.strokeStyle = '#38bdf8';
            cx.setLineDash([4, 4]);
            cx.beginPath();
            cx.moveTo(ex, ey);
            cx.lineTo(ex, by);
            cx.stroke();
            cx.setLineDash([]);
            h.T('h = ' + hh.toFixed(2) + ' m', ex + 34, (ey + by) / 2, '#7dd3fc', 11);
            h.T('L = ' + v.L + ' m', (bx + ex) / 2 - 26, (by + ey) / 2 - 14, '#fde68a', 11);
            const u = (T0 % 3) / 3, px = bx + (ex - bx) * u, py = by - (by - ey) * u;
            cx.save();
            cx.translate(px, py);
            cx.rotate(-th);
            cx.fillStyle = '#22d3ee';
            cx.fillRect(-18, -22, 36, 18);
            cx.fillStyle = '#0f172a';
            cx.beginPath();
            cx.arc(-10, -3, 4, 0, 7);
            cx.arc(10, -3, 4, 0, 7);
            cx.fill();
            cx.restore();
            const fx = px + Math.cos(th) * 60, fy = py - Math.sin(th) * 60;
            cx.strokeStyle = '#fb923c';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(px + Math.cos(th) * 8, py - Math.sin(th) * 8 - 14);
            cx.lineTo(fx, fy - 14);
            cx.stroke();
            h.arrow(fx, fy - 14, Math.cos(th), -Math.sin(th), '#fb923c');
            h.T('F = ' + F.toFixed(2) + ' N', fx + 8, fy - 24, '#fdba74', 11);
            const bars = [['الشغل المبذول W_in = F·L', Win, '#fb923c'], ['الشغل المفيد W_out = mgh', Wout, '#4ade80'], ['المفقود (احتكاك)', Win - Wout, '#f87171']], mx = Math.max(Win, .01);
            bars.forEach((b, i) => { const y = 70 + i * 52; h.T(b[0], W - 14, y, '#e2e8f0', 11, 'right'); cx.fillStyle = '#1e293b'; cx.fillRect(W - 200, y + 6, 186, 12); cx.fillStyle = b[2]; cx.fillRect(W - 200, y + 6, 186 * b[1] / mx, 12); h.T(b[1].toFixed(2) + ' J', W - 206, y + 16, '#fde68a', 10, 'right'); });
            h.T(`الكفاءة η = W_out/W_in = ${eta.toFixed(0)}%   ·   الفائدة الآلية MA = ${MA.toFixed(2)}`, W / 2, H - 12, '#f8fafc', 13);
            return `المستوى المائل آلة بسيطة تقلّل القوة اللازمة لرفع الجسم على حساب المسافة. القوة اللازمة لسحب العربة بسرعة ثابتة F = mg(sinθ + μcosθ) = ${F.toFixed(2)} N بدلًا من الوزن ${Wt.toFixed(2)} N، فالفائدة الآلية MA = ${MA.toFixed(2)}. الشغل المبذول = F·L = ${Win.toFixed(2)} J والشغل المفيد = mgh = ${Wout.toFixed(2)} J، فتكون الكفاءة η = ${eta.toFixed(0)}% (الباقي يضيع احتكاكًا). تقلّ الكفاءة بزيادة الاحتكاك، وتقلّ القوة اللازمة بتقليل الزاوية.`;
        } },
    stair: { c: [R('m', 'الكتلة (kg)', 20, 90, 1, 50), R('n', 'عدد الدرجات', 5, 40, 1, 20), R('t', 'الزمن (s)', 3, 30, 1, 10)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, g = 9.8, n = v.n | 0, sh = .18, sw = .28, hh = n * sh, Wk = v.m * g * hh, P = Wk / v.t, pxm = Math.min(70, 262 / (hh + 1.9), 380 / (n * sw)), ps = sh * pxm, pw = sw * pxm, x0 = 34, y0 = 292;
            h.bg(W, H);
            cx.fillStyle = '#5b6b7d';
            for (let i = 1; i <= n; i++) {
                cx.fillRect(x0 + (i - 1) * pw, y0 - i * ps, pw + 1, i * ps);
            }
            cx.strokeStyle = '#9fb3c8';
            cx.lineWidth = 1.2;
            cx.beginPath();
            cx.moveTo(x0 - 30, y0);
            cx.lineTo(x0 + n * pw + 30, y0);
            for (let i = 1; i <= n; i++) {
                cx.moveTo(x0 + (i - 1) * pw, y0 - i * ps);
                cx.lineTo(x0 + i * pw, y0 - i * ps);
                cx.lineTo(x0 + i * pw, y0 - (i + 1) * ps);
            }
            cx.stroke();
            for (let i = 5; i <= n; i += 5) {
                h.T(String(i), x0 + (i - .5) * pw, y0 - i * ps - 5, '#fde68a', Math.max(8, Math.min(11, pw * .9)));
            }
            h.T('الدرجة 1', x0 + pw * .5, y0 + 14, '#94a3b8', 9);
            const cyc = Math.max(3, Math.min(v.t, 12)), ph = T0 % (cyc + 1.6), pr = Math.min(1, ph / cyc), phi = pr * n, el = pr * v.t;
            const Hh = 1.7 * pxm, Lu = Hh * .245, Lt = Hh * .30, lw = Math.max(3.4, Hh * .058);
            const ft = q => { const u = (phi + 1 - q) / 2, k = Math.floor(u), f = u - k; let s = q + 2 * k, lift = 0; if (f > .5) {
                const w = (f - .5) * 2;
                s = q + 2 * k + 2 * w;
                lift = Math.sin(Math.PI * w) * (ps * 1.4 + Hh * .05);
            } s = Math.max(0, Math.min(n, s)); return [x0 + (s - .5) * pw, y0 - s * ps - lift]; };
            const F0 = ft(0), F1 = ft(1), low = Math.max(F0[1], F1[1]), bob = Math.abs(Math.sin(phi * Math.PI)) * Hh * .02, hipX = (F0[0] + F1[0]) / 2 - pw * .1, hipY = low - Lu * 1.9 + bob;
            const knee = (hx, hy, fx, fy) => { const dx = fx - hx, dy = fy - hy, d = Math.min(Math.hypot(dx, dy), 2 * Lu - .01) || 1, a = Math.sqrt(Math.max(0, Lu * Lu - d * d / 4)), L2 = Math.hypot(dx, dy) || 1; return [hx + dx / 2 + dy / L2 * a, hy + dy / 2 - dx / L2 * a]; };
            const limb = (p, col, w) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); p.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke(); };
            const lean = .2, shx = hipX + Math.sin(lean) * Lt, shy = hipY - Math.cos(lean) * Lt, swing = Math.sin(phi * Math.PI) * .75, ua = Hh * .17, fa = Hh * .15;
            const arm = (th, bend, col) => { const ex = shx + Math.sin(th) * ua, ey = shy + Math.cos(th) * ua, hx = ex + Math.sin(th + bend) * fa, hy = ey + Math.cos(th + bend) * fa; limb([[shx, shy], [ex, ey], [hx, hy]], col, lw * .8); };
            const leg = (F, col) => { const k = knee(hipX, hipY, F[0], F[1]); limb([[hipX, hipY], k, [F[0], F[1]]], col, lw); limb([[F[0], F[1]], [F[0] + Hh * .07, F[1]]], col, lw * .8); };
            const back = F0[1] > F1[1] ? F1 : F0, front = F0[1] > F1[1] ? F0 : F1;
            arm(-swing, .5, '#64748b');
            leg(front === F0 ? F1 : F0, '#64748b');
            limb([[hipX, hipY], [shx, shy]], '#f59e0b', lw * 1.55);
            cx.fillStyle = '#fcd9b6';
            cx.beginPath();
            cx.arc(shx + Math.sin(lean) * Hh * .085, shy - Hh * .105, Hh * .062, 0, 7);
            cx.fill();
            leg(front === F0 ? F0 : F1, '#cbd5e1');
            arm(swing, .9, '#fbbf24');
            const rx = 470;
            cx.fillStyle = 'rgba(255,255,255,.07)';
            cx.fillRect(rx, 24, 160, 238);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(rx, 24, 160, 238);
            [['عدد الدرجات n = ' + n, '#fde68a'], ['الارتفاع h = n × 0.18 = ' + hh.toFixed(2) + ' m', '#7dd3fc'], ['الوزن mg = ' + (v.m * g).toFixed(0) + ' N', '#fca5a5'], ['الشغل W = mgh = ' + Wk.toFixed(0) + ' J', '#86efac'], ['القدرة P = W/t = ' + P.toFixed(0) + ' W', '#fdba74'], ['الزمن: ' + el.toFixed(1) + ' / ' + v.t + ' s', '#cbd5e1'], ['الدرجات المقطوعة: ' + Math.floor(phi) + ' / ' + n, '#cbd5e1']].forEach((l, i) => h.T(l[0], rx + 80, 52 + i * 33, l[1], 11));
            h.T('يتكرر المشهد كل دورة: ارتفاع الشخص يزيد بزيادة عدد الدرجات', W / 2 - 70, H - 10, '#94a3b8', 10);
            return `عند صعود الدرج يبذل الشخص شغلًا ضد الجاذبية W = m·g·h، حيث h = عدد الدرجات × ارتفاع الدرجة الواحدة (0.18 m تقريبًا). الدرجات في الرسم (${n} درجة) تطابق قيمة التجربة. هنا W = ${v.m} × 9.8 × ${hh.toFixed(2)} = ${Wk.toFixed(0)} J. القدرة P = W/t = ${P.toFixed(0)} W عند زمن ${v.t} s: كلما قلّ الزمن لنفس الشغل ازدادت القدرة، فالركض يتطلب قدرة أكبر من المشي رغم أن الشغل واحد.`;
        } },
    dens: { c: [R('m', 'الكتلة (g)', 20, 200, 1, 80), R('r', 'نصف القطر (cm)', 1, 4, .1, 2), R('l', 'الطول (cm)', 3, 15, .5, 8)],
        f(v, t) {
            const h = YQH(cx), V = Math.PI * v.r * v.r * v.l, rho = v.m / V, flo = rho < 1, sub = Math.min(1, rho), sc = Math.min(6, 110 / v.l, 46 / v.r), cw = 2 * v.r * sc, ch = v.l * sc;
            h.bg(W, H);
            const cyl = (x, yb, col) => { const g = cx.createLinearGradient(x - cw / 2, 0, x + cw / 2, 0); g.addColorStop(0, col[0]); g.addColorStop(.5, col[1]); g.addColorStop(1, col[0]); cx.fillStyle = g; cx.fillRect(x - cw / 2, yb - ch, cw, ch); cx.beginPath(); cx.ellipse(x, yb, cw / 2, 5, 0, 0, 7); cx.fill(); cx.fillStyle = col[1]; cx.beginPath(); cx.ellipse(x, yb - ch, cw / 2, 5, 0, 0, 7); cx.fill(); };
            const col = rho < 1 ? ['#a16207', '#d6a25b'] : rho < 4 ? ['#94a3b8', '#e2e8f0'] : ['#a85a2a', '#e8935b'];
            cx.fillStyle = '#334155';
            cx.fillRect(30, 248, 140, 22);
            cx.fillStyle = '#64748b';
            cx.fillRect(48, 238, 104, 10);
            cx.fillStyle = '#052e1c';
            cx.fillRect(66, 252, 68, 14);
            h.T(v.m.toFixed(0) + ' g', 100, 263, '#4ade80', 11);
            cyl(100, 238, col);
            h.T('الميزان: الكتلة m', 100, 286, '#93c5fd', 11);
            const bx0 = 215, bx1 = 385, by = 268, w0 = 170, lvl0 = 185, rise = Math.min(42, V * .08), lvl = lvl0 - rise;
            cx.fillStyle = 'rgba(56,189,248,.5)';
            cx.fillRect(bx0 + 2, lvl, w0 - 4, by - lvl);
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bx0, 110);
            cx.lineTo(bx0, by);
            cx.lineTo(bx1, by);
            cx.lineTo(bx1, 110);
            cx.stroke();
            const oy = flo ? lvl - (1 - sub) * ch + ch : by - 2;
            cyl(300, oy, col);
            cx.strokeStyle = 'rgba(255,255,255,.7)';
            cx.setLineDash([4, 4]);
            cx.beginPath();
            cx.moveTo(bx0, lvl0);
            cx.lineTo(bx1, lvl0);
            cx.stroke();
            cx.setLineDash([]);
            h.T('مستوى الماء قبل الغمر', bx1 + 4, lvl0 + 4, '#93c5fd', 9, 'left');
            h.T('الماء المزاح = ' + V.toFixed(0) + ' cm³', 300, by + 16, '#7dd3fc', 11);
            const M = [['خشب الصنوبر', .55], ['الجليد', .92], ['الألمنيوم', 2.7], ['الحديد', 7.87], ['النحاس', 8.96], ['الرصاص', 11.3]], near = M.reduce((a, b) => Math.abs(b[1] - rho) < Math.abs(a[1] - rho) ? b : a);
            cx.fillStyle = 'rgba(255,255,255,.07)';
            cx.fillRect(412, 40, 216, 240);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(412, 40, 216, 240);
            h.T('V = π r² l', 520, 64, '#bff3ff', 13);
            h.T(`= 3.14 × ${v.r.toFixed(1)}² × ${v.l} = ${V.toFixed(1)} cm³`, 520, 84, '#e2e8f0', 12);
            h.T('ρ = m / V', 520, 114, '#bff3ff', 13);
            h.T(`= ${v.m} / ${V.toFixed(1)} = ${rho.toFixed(2)} g/cm³`, 520, 134, '#fde68a', 14);
            h.T(rho < .99 ? 'ρ < 1: يطفو على الماء' : rho > 1.01 ? 'ρ > 1: يغوص في الماء' : 'ρ ≈ 1: معلّق في الماء', 520, 162, rho < 1 ? '#86efac' : '#fca5a5', 12);
            h.T('أقرب مادة: ' + near[0] + ' (' + near[1] + ' g/cm³)', 520, 186, '#93c5fd', 11);
            M.forEach((m, i) => { const y = 206 + i * 12; h.T(m[0], 424, y + 8, '#94a3b8', 9, 'left'); cx.fillStyle = Math.abs(m[1] - near[1]) < .01 ? '#facc15' : '#475569'; cx.fillRect(500, y, Math.min(120, m[1] * 10.5), 8); });
            return `الكثافة ρ = الكتلة m ÷ الحجم V. نقيس الكتلة بالميزان (${v.m} g) ونحسب حجم الأسطوانة V = π r² l = ${V.toFixed(1)} cm³ (أو نقيسه من الماء المزاح). فتكون الكثافة ${rho.toFixed(2)} g/cm³، وأقرب مادة معروفة ${near[0]}. إذا كانت الكثافة أقل من كثافة الماء (1 g/cm³) يطفو الجسم، وإلا يغوص. الكثافة صفة مميزة للمادة لا تتغير بتغير الكتلة أو الحجم معًا.`;
        } },
    mineral: { c: [R('i', 'المعدن (0 غالينا،1 بيريت،2 كوارتز،3 كالسيت،4 جبس،5 ملاكيت،6 كبريت)', 0, 6, 1, 0), R('k', 'أداة الخدش (0 ظفر،1 عملة،2 زجاج،3 سكين)', 0, 3, 1, 2)],
        f(v) { const M = [['غالينا', 2.5, 'معدني رصاصي', 'أسود رصاصي', '#64748b'], ['بيريت', 6, 'معدني ذهبي', 'أسود مخضر', '#ca8a04'], ['كوارتز', 7, 'زجاجي', 'أبيض', '#e2e8f0'], ['كالسيت', 3, 'زجاجي', 'أبيض', '#fde68a'], ['جبس', 2, 'لؤلؤي', 'أبيض', '#f1f5f9'], ['ملاكيت', 3.75, 'حريري', 'أخضر فاتح', '#16a34a'], ['كبريت', 2, 'راتنجي', 'أصفر باهت', '#facc15']][v.i], H = [2.5, 3.5, 5.5, 5.5][v.k], col = M[4]; cx.fillStyle = '#071827'; cx.fillRect(0, 0, W, H); cx.fillStyle = '#132c3e'; cx.fillRect(35, 55, 285, 235); cx.fillStyle = '#dce8ef'; cx.font = 'bold 15px Cairo'; cx.save(); cx.textAlign = 'right'; cx.fillText('عينة معدنية — شكل بلوري توضيحي', 312, 40); cx.restore(); const poly = (pts, color) => { cx.fillStyle = color; cx.beginPath(); pts.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 1.5; cx.stroke(); }; poly([[90, 225], [112, 126], [178, 84], [250, 120], [269, 205], [220, 258], [130, 260]], col); poly([[112, 126], [178, 84], [168, 165], [90, 225]], 'rgba(255,255,255,.30)'); poly([[178, 84], [250, 120], [216, 175], [168, 165]], 'rgba(255,255,255,.12)'); poly([[168, 165], [216, 175], [269, 205], [220, 258], [130, 260], [90, 225]], 'rgba(0,0,0,.18)'); cx.fillStyle = '#f8fafc'; cx.font = '12px Cairo'; cx.fillText(`المعدن: ${M[0]}`, 350, 80); cx.fillText(`القساوة: ${M[1]} على مقياس موس`, 350, 112); cx.fillText(`البريق: ${M[2]}`, 350, 144); cx.fillText(`لون المخدش: ${M[3]}`, 350, 176); cx.fillStyle = '#203546'; cx.fillRect(350, 200, 235, 38); cx.fillStyle = H > M[1] ? '#86efac' : '#fca5a5'; cx.font = 'bold 12px Cairo'; cx.fillText(`أداة الخدش: ${H} موس — ${H > M[1] ? 'تخدش العينة' : 'لا تخدش العينة'}`, 360, 223); return `${M[0]}: القساوة ${M[1]} (مقياس موس) · البريق ${M[2]} · لون المخدش ${M[3]}. صلادة الأداة المختارة ${H}؛ ${H > M[1] ? 'يمكنها خدش المعدن' : 'لا تخدش المعدن وفق هذا النموذج'}. الشكل البلوري توضيحي وليس نموذجًا بلوريًا تشخيصيًا دقيقًا.`; } },
    cathode: { c: [R('V', 'الجهد V (kV)', 1, 15, 1, 8), R('P', 'الضغط داخل الأنبوب (نسبي)', 1, 10, 1, 2), R('B', 'المجال المغناطيسي B (0 لا يوجد)', -5, 5, 1, 0)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, x0 = 120, x1 = 470, yc = 165, glow = Math.max(0, 1 - v.P / 9) * Math.min(1, v.V / 8), k = v.B * .0016, yAt = x => yc + k * (x - x0) * (x - x0) * (v.B > 0 ? -1 : -1) * (-1) * (v.B > 0 ? 1 : 1) * (-1);
            h.bg(W, H, '#0b1c30', '#050c18');
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.fillStyle = 'rgba(120,170,220,.08)';
            cx.beginPath();
            cx.rect(80, 95, 430, 140);
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#94a3b8';
            cx.fillRect(100, 135, 14, 60);
            h.T('المهبط (−)', 107, 125, '#7dd3fc', 11);
            cx.fillRect(440, 120, 12, 90);
            h.T('المصعد (+)', 446, 112, '#fca5a5', 11);
            h.L([[40, 165], [100, 165]], '#93c5fd', 3);
            h.L([[452, 205], [452, 262], [40, 262], [40, 165]], '#fca5a5', 3);
            h.cell(40, 214, null);
            h.T(v.V + ' kV', 40, 260, '#fde68a', 12);
            const path = [];
            for (let i = 0; i <= 40; i++) {
                const x = x0 + (x1 - x0) * i / 40, y = yc + (v.B * .0011) * (x - x0) * (x - x0) * -1;
                path.push([x, y]);
            }
            cx.save();
            cx.lineWidth = 7 + glow * 8;
            cx.strokeStyle = `rgba(120,240,170,${.12 + .4 * glow})`;
            cx.lineCap = 'round';
            cx.beginPath();
            path.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]));
            cx.stroke();
            cx.restore();
            h.dots(path, Math.round(8 + v.V * 2 * (1 - v.P / 12)), T0 * (.1 + v.V * .03), '#bef264', 2.8);
            const ey = path[path.length - 1][1];
            cx.fillStyle = `rgba(190,255,150,${.25 + .6 * glow})`;
            cx.beginPath();
            cx.arc(505, Math.max(100, Math.min(230, ey)), 10, 0, 7);
            cx.fill();
            if (v.B != 0) {
                h.T('B ' + (v.B > 0 ? '⊗ (داخل الصفحة)' : '⊙ (خارج الصفحة)'), 300, 84, '#fde68a', 12);
            }
            h.T(v.P > 6 ? 'ضغط مرتفع: تصطدم الإلكترونات بالغاز فلا يظهر توهج واضح' : 'ضغط منخفض: تنطلق الأشعة المهبطية بحرية فيظهر التوهج', W / 2, H - 12, '#f8fafc', 12);
            return `الأشعة المهبطية: عند تطبيق جهد عالٍ بين مهبط ومصعد داخل أنبوب مفرغ تنطلق من المهبط حزمة إلكترونات. كلما قل الضغط ازداد وضوح التوهج لقلة تصادمات الإلكترونات مع جزيئات الغاز، وتتسارع الإلكترونات أكثر بزيادة الجهد. تنحرف الحزمة في مجال مغناطيسي (القوة F = qv×B) نحو اتجاه يدل على أن شحنتها سالبة، وهذا ما قاد طومسون لاكتشاف الإلكترون. الجهد ${v.V} kV والضغط ${v.P} (نسبي) والمجال B = ${v.B}.`;
        } },
    elec: { c: [R('V', 'الجهد V (V)', 1, 12, 1, 6), R('c', 'تركيز المحلول (نسبي)', 1, 10, 1, 5), R('t', 'زمن التحليل (min)', 1, 30, 1, 10)], f(v, t) { return YQ_ELECF(cx, W, H, { v: v.V, c: v.c, t: v.t }, t, 1); } },
    strength: { c: [R('s', 'المحلول (0 HCl حمض قوي، 1 CH₃COOH حمض ضعيف، 2 NaOH قاعدة قوية، 3 NH₃ قاعدة ضعيفة)', 0, 3, 1, 0), R('c', 'التركيز (M)', .01, 1, .01, .1)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, s = v.s, c = v.c, acid = s < 2, strong = s == 0 || s == 2, x = strong ? c : Math.min(c, Math.sqrt(1.8e-5 * c)), al = x / c, pH = acid ? -Math.log10(x) : 14 + Math.log10(x), b = Math.min(1, x / .3), nm = ['HCl', 'CH₃COOH', 'NaOH', 'NH₃'][s], hs = i => { const q = Math.sin(i * 61.3 + 9.1) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H);
            const bkx = 225, bky = 160, bw = 160;
            cx.fillStyle = `hsla(${Math.max(0, Math.min(280, pH * 20))},80%,52%,.55)`;
            cx.fillRect(bkx + 3, bky + 22, bw - 6, 103);
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bkx, bky);
            cx.lineTo(bkx + 4, bky + 127);
            cx.lineTo(bkx + bw - 4, bky + 127);
            cx.lineTo(bkx + bw, bky);
            cx.stroke();
            cx.fillStyle = '#cbd5e1';
            cx.fillRect(262, 150, 10, 100);
            cx.fillRect(338, 150, 10, 100);
            const loop = [[70, 166], [70, 95], [267, 95], [267, 150]], lp = [[343, 150], [343, 95], [462, 95]], rt = [[498, 95], [560, 95], [560, 300], [70, 300], [70, 214]];
            h.L(loop);
            h.L(lp);
            h.L(rt);
            const spd = T0 * (.02 + b * .35);
            h.dots([[70, 214], [70, 300], [560, 300], [560, 95], [498, 95]], 6, spd, '#38bdf8', 3);
            h.dots([[462, 95], [343, 95], [343, 150]], 3, spd, '#38bdf8', 3);
            h.dots([[267, 150], [267, 95], [70, 95], [70, 166]], 5, spd, '#38bdf8', 3);
            h.cell(70, 190, 6);
            h.lamp(480, 95, b);
            h.T('المصباح', 480, 134, '#fde68a', 11);
            const N = 16, k = Math.max(1, Math.round(al * N)), ix = 470, iy = 232, R0 = 56;
            h.T('مكبّر: الجسيمات في المحلول', ix, iy - R0 - 8, '#7dd3fc', 10);
            cx.fillStyle = '#071827';
            cx.strokeStyle = '#7dd3fc';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.arc(ix, iy, R0, 0, 7);
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.arc(ix, iy, R0 - 2, 0, 7);
            cx.clip();
            for (let i = 0; i < N; i++) {
                const px = ix - 38 + hs(i) * 76 + Math.sin(T0 * 1.5 + i) * 3, py = iy - 38 + hs(i + 20) * 76 + Math.cos(T0 * 1.3 + i * 2) * 3;
                if (i < k) {
                    const p1 = acid ? ['H⁺', '#f87171'] : [s == 2 ? 'Na⁺' : 'NH₄⁺', '#f87171'], p2 = acid ? [s == 0 ? 'Cl⁻' : 'A⁻', '#60a5fa'] : ['OH⁻', '#60a5fa'];
                    cx.fillStyle = p1[1];
                    cx.beginPath();
                    cx.arc(px - 6, py, 5, 0, 7);
                    cx.fill();
                    cx.fillStyle = p2[1];
                    cx.beginPath();
                    cx.arc(px + 6, py + 3, 5, 0, 7);
                    cx.fill();
                    h.T(p1[0], px - 6, py + 3, '#fff', 6);
                    h.T(p2[0], px + 6, py + 6, '#fff', 6);
                }
                else {
                    cx.fillStyle = '#94a3b8';
                    cx.beginPath();
                    cx.arc(px, py, 6.5, 0, 7);
                    cx.fill();
                    h.T(acid ? 'HA' : s == 3 ? 'NH₃' : 'MOH', px, py + 3, '#0f172a', 6);
                }
            }
            cx.restore();
            h.T(`${k * 2} أيون من ${N} وحدات مرسومة`, ix, iy + R0 + 16, '#fde68a', 10);
            h.T(`${nm} · ${c.toFixed(2)} M`, 306, bky - 34, '#bff3ff', 12);
            h.T('● أيون موجب  ● أيون سالب  ● جزيء غير متأين', W / 2, H - 2, '#94a3b8', 10);
            const cd = b > .6 ? 'جيد' : b > .1 ? 'متوسط' : 'ضعيف';
            return `${nm} ${strong ? (acid ? 'حمض قوي' : 'قاعدة قوية') + ' يتأين كليًا تقريبًا في الماء، فتكثر أيوناته (كل الوحدات في الرسم متأينة) ويضيء المصباح بقوة.' : (acid ? 'حمض ضعيف' : 'قاعدة ضعيفة') + ' يتأين جزئيًا فقط (نحو ' + (al * 100).toFixed(1) + '% عند هذا التركيز)، فتبقى معظم جسيماته جزيئات غير متأينة وعدد أيوناته قليل، فيكون المصباح خافتًا.'} عند التركيز ${c.toFixed(2)} M: ${acid ? '[H⁺]' : '[OH⁻]'} = ${x.toExponential(2)} M وpH = ${pH.toFixed(2)}، والتوصيل الكهربائي ${cd}. القوة تعتمد على نسبة التأين وليس على التركيز؛ فحمض ضعيف مركّز قد يحتوي أيونات أكثر من حمض قوي مخفف جدًا. ${acid ? 'يتفاعل Zn مع الحمض القوي أسرع منه مع الضعيف المساوي له في التركيز لأن [H⁺] أكبر.' : ''}`;
        } },
    salt: { c: [R('s', 'الملح (0 NH₄Cl،1 NaCl،2 CH₃COONa)', 0, 2, 1, 0), R('c', 'التركيز (م)', .01, 1, .01, .1)],
        f(v) {
            const p = [-Math.log10(Math.sqrt(5.6e-10 * v.c)), 7, 14 + Math.log10(Math.sqrt(5.6e-10 * v.c))][v.s];
            cx.fillStyle = `hsl(${PH(p)},80%,55%)`;
            cx.fillRect(240, 100, 160, 150);
            cx.strokeStyle = '#e2e8f0';
            cx.strokeRect(240, 100, 160, 150);
            return `pH = ${p.toFixed(2)} · محلول ${p < 6.95 ? 'حمضي (ملح حمضي)' : p > 7.05 ? 'قاعدي (ملح قاعدي)' : 'متعادل'}`;
        } },
    mold: { c: [R('T', 'الحرارة (°س)', 0, 40, 1, 25), R('h', 'الرطوبة (%)', 0, 100, 5, 70), R('l', 'الإضاءة (%)', 0, 100, 5, 10), R('d', 'عدد الأيام', 1, 10, 1, 5)],
        f(v) {
            const r = Math.exp(-Math.pow((v.T - 27) / 10, 2)) * (v.h / 100) * (1 - .5 * v.l / 100), n = Math.round(r * v.d * 14);
            cx.fillStyle = '#fcd34d';
            cx.fillRect(220, 90, 200, 170);
            for (let i = 0; i < n; i++) {
                cx.fillStyle = i % 2 ? '#14532d' : '#4d7c0f';
                cx.beginPath();
                cx.arc(230 + (i * 73) % 180, 100 + (i * 47) % 150, 4 + (i % 4), 0, 7);
                cx.fill();
            }
            return `عدد بقع العفن ≈ ${n} · أفضل نمو في دفء ورطوبة وظلام`;
        } },
    photot: { c: [R('a', 'زاوية الضوء (°، موجبة = من اليمين)', -80, 80, 5, 45), R('i', 'شدة الضوء (%)', 10, 100, 5, 60), R('d', 'الأيام', 1, 10, 1, 4)],
        f(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, a = v.a * Math.PI / 180, prog = 1 - Math.exp(-v.d / 3), th = Math.max(-1.0, Math.min(1.0, Math.sin(a) * v.i / 100 * 1.25)) * prog, px = 300, py = 290, Lh = 150;
            h.bg(W, H, '#0d1f33', '#07111e');
            const lx = px + Math.sin(a) * 250, ly = 140 - Math.cos(a) * 90;
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(lx, ly, 16, 0, 7);
            cx.fill();
            cx.strokeStyle = `rgba(253,224,71,${.15 + v.i / 200})`;
            cx.lineWidth = 1.5;
            for (let k = -2; k <= 2; k++) {
                cx.beginPath();
                cx.moveTo(lx + k * 8, ly + k * 5);
                cx.lineTo(px + k * 22 + Math.sin(a) * 10, py - Lh * .8);
                cx.stroke();
            }
            h.T('مصدر الضوء', lx, ly - 24, '#fde68a', 11);
            cx.fillStyle = '#6b4423';
            cx.fillRect(210, py, 180, 26);
            const tx = px + Lh * Math.sin(th) * 1.0, ty = py - Lh * Math.cos(th * .9);
            cx.strokeStyle = '#6dbb5a';
            cx.lineWidth = 7;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(px, py);
            cx.quadraticCurveTo(px, py - Lh * .55, tx, ty);
            cx.stroke();
            [[-1], [1]].forEach(([s]) => { cx.save(); cx.translate(tx, ty); cx.rotate(s * .7 + th); cx.fillStyle = '#4ea03f'; cx.beginPath(); cx.ellipse(s * 14, 0, 16, 6, 0, 0, 7); cx.fill(); cx.restore(); });
            const sh = Math.sign(a) || 1, aux = Math.round(14 * Math.abs(Math.sin(a)) * v.i / 100 * (.4 + prog));
            cx.fillStyle = 'rgba(16,40,26,.85)';
            cx.fillRect(470, 170, 150, 120);
            cx.strokeStyle = '#86efac';
            cx.strokeRect(470, 170, 150, 120);
            h.T('مقطع في الساق (مكبّر)', 545, 164, '#bbf7d0', 11);
            for (let r = 0; r < 6; r++)
                for (let c = 0; c < 2; c++) {
                    const side = c == 0 ? -sh : sh, shaded = side < 0, wdt = shaded ? 18 + aux * 1.6 * prog : 14;
                    const x = shaded ? (sh > 0 ? 470 : 620 - wdt - 4) : (sh > 0 ? 620 - wdt - 4 : 470), xx = c == 0 ? (sh > 0 ? 476 : 614 - wdt) : (sh > 0 ? 614 - wdt : 476);
                }
            const cellW = (sd) => sd ? 16 + aux * 1.4 * prog : 14, xl = 476, xr = 550;
            [0, 1].forEach(c => { const lightSide = (c == 1) == (sh > 0), wd = lightSide ? 14 : cellW(1); for (let r = 0; r < 5; r++) {
                const x = c ? xr : xl;
                cx.fillStyle = lightSide ? '#bbf7d0' : '#fde68a';
                cx.strokeStyle = '#14532d';
                cx.fillRect(x, 178 + r * 21, wd + 20, 18);
                cx.strokeRect(x, 178 + r * 21, wd + 20, 18);
            } });
            for (let i = 0; i < aux; i++) {
                const lightSide = false, ax = (sh > 0 ? 476 : 550) + 10 + (i % 4) * 8, ay = 182 + ((i * 17 + Math.floor(T0 * 8)) % 100);
                cx.fillStyle = '#facc15';
                cx.beginPath();
                cx.arc(ax, ay, 2.4, 0, 7);
                cx.fill();
            }
            h.T('● أوكسين يتراكم في الجهة المظللة فتستطيل خلاياها', 545, 306, '#fde68a', 10);
            h.T(`زاوية الانحناء ≈ ${(th * 57.3).toFixed(0)}° نحو الضوء`, W / 2, H - 10, '#f8fafc', 13);
            return `الانتحاء الضوئي: ينحني الساق نحو الضوء لأن هرمون الأوكسين ينتقل إلى الجهة المظللة فتستطيل خلاياها أكثر من خلايا الجهة المضاءة، فيميل الساق نحو المصدر. كلما زادت شدة الضوء وزاوية سقوطه (غير العمودي) وزادت الأيام ازداد الانحناء. هنا: الزاوية ${v.a}° والشدة ${v.i}% بعد ${v.d} أيام فينحني الساق نحو ${(th * 57.3).toFixed(0)}°. إذا جاء الضوء من الأعلى مباشرة (0°) ينمو الساق مستقيمًا.`;
        } },
    diffuse: { c: [R('T', 'درجة الحرارة (°س)', 10, 95, 1, 25), R('t', 'الزمن (دقيقة)', 1, 10, 1, 5)],
        f(v, t) {
            const r = Math.min(130, 22 * Math.sqrt(DR(v.T) * v.t) * (1 + Math.sin(t) * .01));
            cx.fillStyle = '#38bdf833';
            cx.fillRect(60, 60, 520, 200);
            const g = cx.createRadialGradient(320, 160, 2, 320, 160, r);
            g.addColorStop(0, '#ec4899');
            g.addColorStop(1, '#ec489900');
            cx.fillStyle = g;
            cx.beginPath();
            cx.arc(320, 160, r, 0, 7);
            cx.fill();
            return `سرعة الانتشار ≈ ${(DR(v.T) * 100).toFixed(0)}٪ من سرعتها عند 25°س · يزداد الانتشار بارتفاع الحرارة لزيادة طاقة الجسيمات ونقص لزوجة الماء`;
        } },
    starch: { c: [R('f', 'الغذاء (0 خبز،1 بطاطا،2 تفاح،3 بيضة،4 أرز)', 0, 4, 1, 0), R('d', 'قطرات اليود', 1, 10, 1, 3)],
        f(v) {
            const s = [.6, .7, .05, 0, .8][v.f], k = Cl(s * v.d / 4, 0, 1);
            cx.fillStyle = `rgb(${Math.round(200 - 190 * k)},${Math.round(120 - 100 * k)},${Math.round(30 + 10 * k)})`;
            cx.beginPath();
            cx.arc(320, 160, 90, 0, 7);
            cx.fill();
            return s > .3 ? `اللون أزرق مسود: النشا موجود (${['خبز', 'بطاطا', '', '', 'أرز'][v.f]})` : 'يبقى اللون بني محمراً: لا يوجد نشا';
        } },
    oxy: { c: [R('m', 'كتلة البذور (جم)', 5, 50, 1, 20), R('t', 'الزمن (دقيقة)', 1, 20, 1, 10), R('T', 'الحرارة (°س)', 5, 40, 1, 25)],
        f(v) {
            const d = .0016 * v.m * v.t * Math.pow(2, (v.T - 25) / 10);
            cx.fillStyle = '#a16207';
            for (let i = 0; i < 20; i++) {
                cx.beginPath();
                cx.arc(160 + (i * 13) % 60, 230 + (i * 7) % 20, 6, 0, 7);
                cx.fill();
            }
            cx.strokeStyle = '#e2e8f0';
            cx.strokeRect(150, 100, 80, 150);
            cx.strokeRect(380, 70, 30, 200);
            cx.fillStyle = '#38bdf8';
            cx.fillRect(381, 150 + d * 60, 28, 120 - d * 60);
            return `استهلاك O₂ ≈ ${d.toFixed(2)} سم³ (يمتص KOH غاز CO₂ فيرتفع الماء في الأنبوب)`;
        } }
});
const pl = (m, x, y, k, vt) => { for (let i = 0; i < m; i++) {
    const o = (i - (m - 1) / 2) * 16, px = vt ? x : x + o, py = vt ? y + o : y;
    cx.strokeStyle = ['#f87171', '#38bdf8'][i % 2];
    cx.lineWidth = 5;
    cx.beginPath();
    if (k) {
        cx.moveTo(px - 3, py - 9);
        cx.lineTo(px + 3, py + 9);
        cx.moveTo(px + 3, py - 9);
        cx.lineTo(px - 3, py + 9);
    }
    else {
        cx.moveTo(px, py - 9);
        cx.lineTo(px, py + 9);
    }
    cx.stroke();
} cx.lineWidth = 1; }, ce = (x, y, a, b) => { cx.strokeStyle = '#cbd5e1'; cx.beginPath(); cx.ellipse(x, y, a, b, 0, 0, 7); cx.stroke(); }, dot = (x, y, r, c) => { cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); };
Object.assign(S, {
    blood: { c: [R('d', 'فصيلة المتبرع (0 A،1 B،2 AB،3 O)', 0, 3, 1, 3), R('r', 'فصيلة المستقبل', 0, 3, 1, 0), R('x', 'Rh المتبرع (0 سالب،1 موجب)', 0, 1, 1, 0), R('y', 'Rh المستقبل', 0, 1, 1, 1)],
        f(v) {
            const G = [[1, 0], [0, 1], [1, 1], [0, 0]], a = G[v.d], b = G[v.r], bad = (a[0] && !b[0]) || (a[1] && !b[1]), rh = v.x && !v.y, N = ['A', 'B', 'AB', 'O'];
            for (let i = 0; i < 36; i++) {
                const c = bad ? [[250, 110], [320, 200], [400, 120]][i % 3] : [0, 0], px = bad ? c[0] + (i * 7) % 34 - 17 : 60 + (i * 53) % 520, py = bad ? c[1] + (i * 11) % 30 - 15 : 60 + (i * 37) % 200;
                dot(px, py, bad ? 9 : 7, '#dc2626');
            }
            return `${N[v.d]}${v.x ? '+' : '−'} ← ${N[v.r]}${v.y ? '+' : '−'}: ${bad ? 'غير متوافق — تلازن بسبب الأجسام المضادة' : 'متوافق في نظام ABO — خلايا منفصلة'}${rh ? ' · تحذير: Rh⁺ إلى Rh⁻ يحفز تكوين أجسام مضادة' : ''}`;
        } },
    ps: { c: [R('L', 'شدة الضوء (%)', 0, 100, 5, 60), R('C', 'تركيز CO₂ (%)', 0, 100, 5, 50), R('T', 'الحرارة (°س)', 5, 45, 1, 25)],
        f(v, t) {
            const P = Math.min(v.L, v.C) / 100 * Math.exp(-Math.pow((v.T - 30) / 12, 2)) * 10, Rr = 1.2 * Math.pow(2, (v.T - 25) / 10), n = P - Rr;
            cx.fillStyle = '#16a34a';
            cx.beginPath();
            cx.ellipse(150, 150, 95, 60, 0, 0, 7);
            cx.fill();
            cx.fillStyle = '#fb923c';
            cx.beginPath();
            cx.ellipse(500, 150, 80, 45, 0, 0, 7);
            cx.fill();
            T_('بلاستيدة: ضوء+CO₂+H₂O → جلوكوز+O₂', 40, 250);
            T_('ميتوكوندريا: جلوكوز+O₂ → CO₂+H₂O+ATP', 330, 250);
            for (let i = 0; i < Math.ceil(P); i++) {
                const k = ((t * .5 + i * .13) % 1);
                dot(250 + k * 160, 150 - k * 30, 4, '#bef264');
            }
            for (let i = 0; i < Math.ceil(Rr); i++) {
                const k = ((t * .4 + i * .17) % 1);
                dot(420 - k * 160, 170, 4, '#fde68a');
            }
            return `البناء الضوئي ≈ ${P.toFixed(1)} · التنفس ≈ ${Rr.toFixed(1)} · الصافي ${n > 0 ? '+' : ''}${n.toFixed(1)} — ${n > 0 ? 'يطلق النبات O₂ ويخزّن غذاء' : 'يستهلك غذاءه المخزّن'}`;
        } },
    imm: { c: [R('p', 'الممرض (0 بكتيريا،1 خلية مصابة بفيروس)', 0, 1, 1, 0), R('s', 'المرحلة', 0, 4, 1, 0), R('h', 'وجود T المساعدة', 0, 1, 1, 1)],
        f(v, t) {
            const B = ['مستقبل خلية B يرتبط بالمستضد على البكتيريا', 'ابتلاع المستضد وعرضه على T المساعدة', 'تنشيط B بإشارات T المساعدة', 'تكاثر B وتحوّلها إلى خلايا بلازمية وخلايا ذاكرة', 'إفراز أجسام مضادة تلتصق بالمستضدات وتحيّدها'], T = ['الخلية المصابة تعرض مستضداً فيروسياً على MHC-I', 'مستقبل TCR في T القاتلة يرتبط بالمستضد', 'تنشيط T القاتلة (بمساعدة T المساعدة)', 'إفراز البيرفورين والجرانزايم', 'موت الخلية المصابة المبرمج (apoptosis)'], x = 120 + Math.min(v.s, 1) * 150;
            dot(500, 160, v.p && v.s == 4 ? 40 : 55, v.p ? '#a78bfa' : '#84cc16');
            cx.fillStyle = '#f97316';
            cx.beginPath();
            cx.moveTo(440, 150);
            cx.lineTo(425, 170);
            cx.lineTo(455, 170);
            cx.fill();
            dot(x, 160, 48, v.p ? '#38bdf8' : '#f472b6');
            cx.fillStyle = '#facc15';
            cx.beginPath();
            cx.moveTo(x + 48, 150);
            cx.lineTo(x + 62, 170);
            cx.lineTo(x + 34, 170);
            cx.fill();
            T_(v.p ? 'خلية T القاتلة' : 'خلية B', x - 40, 235);
            T_(v.p ? 'خلية مصابة بفيروس' : 'بكتيريا', 455, 235);
            if (!v.p && v.s >= 4)
                for (let i = 0; i < 8; i++)
                    T_('Y', 300 + (i * 13) % 140, 100 + (i * 29) % 110, '#facc15');
            if (v.p && v.s >= 3)
                for (let i = 0; i < 8; i++)
                    dot(300 + i * 20, 150 + Math.sin(t * 3 + i) * 10, 3, '#fb7185');
            return `مرحلة ${v.s + 1}/5: ${(v.p ? T : B)[v.s]}${!v.h && v.s >= 1 && v.s <= 2 ? ' · غياب T المساعدة يضعف التنشيط' : ''}`;
        } },
    neph: { c: [R('bp', 'ضغط الدم (mmHg)', 40, 200, 5, 100), R('adh', 'هرمون ADH (%)', 0, 100, 5, 50), R('g', 'سكر الدم (mg/dL)', 70, 400, 10, 100)],
        f(v) {
            const F = v.bp < 60 ? 0 : v.bp < 80 ? 125 * (v.bp - 60) / 20 : 125, fe = .12 * Math.pow(.0125, v.adh / 100), U = F * fe;
            dot(110, 160, 38, '#fda4af');
            dot(110, 160, 22, '#dc2626');
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 14;
            cx.beginPath();
            cx.moveTo(150, 160);
            cx.bezierCurveTo(230, 60, 300, 60, 330, 160);
            cx.lineTo(330, 250);
            cx.lineTo(430, 250);
            cx.lineTo(430, 150);
            cx.lineTo(520, 150);
            cx.stroke();
            cx.lineWidth = 1;
            T_('كبيبة بومان + كبة', 50, 225);
            T_('الأنبوب القريب: يُمتص الجلوكوز', 160, 50);
            T_('القناة الجامعة: ADH', 360, 235);
            T_('البول ' + U.toFixed(1) + ' مل/د', 500, 135, '#facc15');
            return `الترشيح ≈ ${F.toFixed(0)} مل/د · البول ≈ ${U.toFixed(1)} مل/د (يُعاد امتصاص ${(100 - fe * 100).toFixed(1)}٪ من الماء) · الجلوكوز: ${v.g > 180 ? 'يتجاوز العتبة (~180) فيظهر في البول' : 'يُعاد امتصاصه كاملاً'}`;
        } },
    anat: { c: [R('o', 'العضو (0 الدماغ، 1 الرئة اليمنى، 2 الرئة اليسرى، 3 القلب، 4 الكبد، 5 المعدة، 6 الكلية اليمنى، 7 الكلية اليسرى، 8 الأمعاء)', 0, 8, 1, 3), R('a', 'زاوية التدوير (°)', 0, 360, 5, 30), R('z', 'التكبير', .6, 1.6, .1, 1), R('sk', 'خريطة الموضع في الجسم (0 مخفية، 1 ظاهرة)', 0, 1, 1, 1), R('auto', 'تدوير تلقائي (0 إيقاف، 1 تشغيل)', 0, 1, 1, 0)],
        f(v, t) {
            const h = YQH(cx), o = Math.max(0, Math.min(8, v.o | 0)), C = window.YQ_ORGC || (window.YQ_ORGC = {}), M = C[o] || (C[o] = window.YQ_ORGB[o]()), I = window.YQ_ORGI[o];
            h.bg(W, H, '#0a1a2c', '#050d18');
            const sc = Math.min(380 / I[7][0], 225 / I[7][1]) * v.z, x0 = v.sk ? 395 : W / 2, y0 = 152;
            const gl = cx.createRadialGradient(x0, y0, 10, x0, y0, 210);
            gl.addColorStop(0, 'rgba(56,189,248,.15)');
            gl.addColorStop(1, 'rgba(56,189,248,0)');
            cx.fillStyle = gl;
            cx.fillRect(0, 0, W, H);
            const st = window.__yqA = window.__yqA || { t: 0, c: 60, oc: null, k: '' }, now = performance.now(), key = o + '|' + v.a + '|' + v.z + '|' + v.sk + '|' + (v.auto ? 1 : 0), iv = Math.max(120, st.c * 4);
            if (!st.oc || st.oc.width !== cx.canvas.width || st.oc.height !== cx.canvas.height) {
                st.oc = document.createElement('canvas');
                st.oc.width = cx.canvas.width;
                st.oc.height = cx.canvas.height;
                st.t = 0;
            }
            if ((v.auto && now - st.t > iv) || (st.k !== key && now - st.t > 45)) {
                const t0 = performance.now(), oc = st.oc.getContext('2d');
                oc.setTransform(1, 0, 0, 1, 0, 0);
                oc.clearRect(0, 0, st.oc.width, st.oc.height);
                oc.setTransform(cx.getTransform());
                YQ3D.render(oc, M.F, { x0, y0, sc, ay: (v.a + (v.auto ? t * 7 : 0)) * Math.PI / 180, ax: -.28 });
                st.c = st.c * .6 + (performance.now() - t0) * .4;
                st.t = now;
                st.k = key;
            }
            cx.drawImage(st.oc, 0, 0, W, H);
            cx.strokeStyle = '#e2e8f0';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(W - 24 - 5 * sc, 282);
            cx.lineTo(W - 24, 282);
            cx.moveTo(W - 24 - 5 * sc, 278);
            cx.lineTo(W - 24 - 5 * sc, 286);
            cx.moveTo(W - 24, 278);
            cx.lineTo(W - 24, 286);
            cx.stroke();
            h.T('5 cm', W - 24 - 2.5 * sc, 272, '#e2e8f0', 11);
            if (v.sk) {
                const s = 2.05, ox = 64, oy = 96, X = x => ox + x * s, Y = y => oy - y * s;
                cx.fillStyle = 'rgba(201,177,153,.13)';
                cx.strokeStyle = 'rgba(235,220,205,.6)';
                cx.lineWidth = 1.5;
                cx.beginPath();
                cx.ellipse(X(0), Y(19), 8.2 * s, 11 * s, 0, 0, 7);
                cx.fill();
                cx.stroke();
                const hf = [[4.5, 8], [4.5, 0], [20, -2], [18, -8], [16.5, -18], [15, -30], [14, -40], [15.5, -50], [17, -60]];
                cx.beginPath();
                hf.forEach((p, i) => i ? cx.lineTo(X(p[0]), Y(p[1])) : cx.moveTo(X(p[0]), Y(p[1])));
                hf.slice().reverse().forEach(p => cx.lineTo(X(-p[0]), Y(p[1])));
                cx.closePath();
                cx.fill();
                cx.stroke();
                cx.fillStyle = I[5];
                cx.globalAlpha = .9;
                cx.beginPath();
                cx.ellipse(X(I[4][0]), Y(I[4][1]), I[6][0] / 2 * s, I[6][1] / 2 * s, 0, 0, 7);
                cx.fill();
                cx.globalAlpha = 1;
                cx.strokeStyle = '#fff';
                cx.setLineDash([3, 3]);
                cx.stroke();
                cx.setLineDash([]);
                h.T('الموضع والحجم الحقيقيان', 64, Y(-66) + 10, '#94a3b8', 9);
            }
            h.T(`${I[0]} · ${I[2]} · ${I[3]}`, x0, 306, '#f1f5f9', 12);
            return `${I[0]}: ${I[1]} الأبعاد التقريبية لشخص بالغ: ${I[2]}، والكتلة: ${I[3]}. النموذج ثلاثي الأبعاد مبني بنسب حقيقية تقريبية (المسطرة 5 cm)، وتبيّن الخريطة اليسرى موضع العضو وحجمه بالنسبة للجسم. تختلف الأعضاء قليلًا بين الأشخاص.`;
        } },
    div: { c: [R('t', 'النوع (0 انقسام متساوٍ، 1 منصّف)', 0, 1, 1, 0), R('s', 'المرحلة', 0, 5, 1, 0), R('k', 'أزواج الصبغيات (n)', 1, 4, 1, 2)],
        f(v, t) {
            const h = YQH(cx), n = v.k, s = v.s, mei = v.t === 1, hs = i => { const q = Math.sin(i * 57.3 + 11.7) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H, '#12102a', '#0a0a1c');
            const cell = (x, y, w, hh, a) => { const g = cx.createRadialGradient(x, y, 10, x, y, Math.max(w, hh)); g.addColorStop(0, 'rgba(120,200,160,.30)'); g.addColorStop(1, 'rgba(60,140,110,.10)'); cx.fillStyle = g; cx.strokeStyle = a || '#86efac'; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(x, y, w, hh, 0, 0, 7); cx.fill(); cx.stroke(); };
            const ch = (x, y, ang, col, dbl, sz) => { cx.save(); cx.translate(x, y); cx.rotate(ang); cx.strokeStyle = col; cx.lineWidth = 4; cx.lineCap = 'round'; const L = sz || 13; if (dbl) {
                cx.beginPath();
                cx.moveTo(-L, -L * .9);
                cx.quadraticCurveTo(0, -1, L, L * .9);
                cx.moveTo(L, -L * .9);
                cx.quadraticCurveTo(0, 1, -L, L * .9);
                cx.stroke();
            }
            else {
                cx.beginPath();
                cx.moveTo(0, -L);
                cx.lineTo(0, L);
                cx.stroke();
            } cx.fillStyle = '#fde68a'; cx.beginPath(); cx.arc(0, 0, 2.4, 0, 7); cx.fill(); cx.restore(); };
            const col = i => i % 2 ? '#60a5fa' : '#f87171', N = 2 * n, rowY = (i, m, gap) => 165 + (i - (m - 1) / 2) * gap;
            const cent = (x, y) => { cx.fillStyle = '#fbbf24'; cx.fillRect(x - 3, y - 3, 6, 6); };
            const fiber = (a, b) => { cx.strokeStyle = 'rgba(250,204,21,.35)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); };
            let lab = '', dna = '';
            if (!mei) {
                if (s == 0) {
                    cell(320, 165, 170, 120);
                    cx.setLineDash([]);
                    cx.strokeStyle = '#c4b5fd';
                    cx.lineWidth = 2;
                    cx.beginPath();
                    cx.arc(320, 165, 62, 0, 7);
                    cx.stroke();
                    for (let i = 0; i < N * 5; i++) {
                        const a = hs(i) * 6.28, r = hs(i + 9) * 52;
                        cx.fillStyle = i % 2 ? 'rgba(96,165,250,.55)' : 'rgba(248,113,113,.55)';
                        cx.beginPath();
                        cx.arc(320 + r * Math.cos(a), 165 + r * Math.sin(a), 2, 0, 7);
                        cx.fill();
                    }
                    dna = 'DNA: 2C → 4C (يتضاعف)';
                }
                if (s == 1) {
                    cell(320, 165, 170, 120);
                    cx.setLineDash([5, 5]);
                    cx.strokeStyle = '#c4b5fd';
                    cx.beginPath();
                    cx.arc(320, 165, 64, 0, 7);
                    cx.stroke();
                    cx.setLineDash([]);
                    for (let i = 0; i < N; i++)
                        ch(280 + hs(i) * 80, 130 + hs(i + 5) * 70, hs(i + 3) * 3, col(i), 1);
                    cent(180, 165);
                    cent(460, 165);
                    dna = 'DNA: 4C';
                }
                if (s == 2) {
                    cell(320, 165, 170, 120);
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 22);
                        fiber([190, 165], [320, y]);
                        fiber([450, 165], [320, y]);
                        ch(320, y, 1.57, col(i), 1);
                    }
                    cent(190, 165);
                    cent(450, 165);
                    dna = 'DNA: 4C';
                }
                if (s == 3) {
                    cell(320, 165, 215, 115);
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 22);
                        fiber([150, 165], [250, y]);
                        fiber([490, 165], [390, y]);
                        ch(250, y, 0, col(i), 0);
                        ch(390, y, 0, col(i), 0);
                    }
                    cent(150, 165);
                    cent(490, 165);
                    dna = 'DNA: 4C → 2C لكل قطب';
                }
                if (s == 4) {
                    cell(215, 165, 100, 110);
                    cell(425, 165, 100, 110);
                    cx.strokeStyle = '#fde68a';
                    cx.setLineDash([4, 4]);
                    cx.beginPath();
                    cx.moveTo(320, 70);
                    cx.lineTo(320, 260);
                    cx.stroke();
                    cx.setLineDash([]);
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 17);
                        ch(200 + hs(i) * 30, y, 0, col(i), 0, 9);
                        ch(410 + hs(i + 2) * 30, y, 0, col(i), 0, 9);
                    }
                    dna = 'DNA: 2C لكل نواة';
                }
                if (s == 5) {
                    cell(210, 165, 85, 100);
                    cell(430, 165, 85, 100);
                    cx.strokeStyle = '#c4b5fd';
                    cx.lineWidth = 2;
                    [[210], [430]].forEach(p => { cx.beginPath(); cx.arc(p[0], 165, 46, 0, 7); cx.stroke(); });
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 17);
                        ch(195 + hs(i) * 28, y, 0, col(i), 0, 9);
                        ch(415 + hs(i + 2) * 28, y, 0, col(i), 0, 9);
                    }
                    dna = 'خليتان بنتان، كل منهما 2n = ' + N;
                }
                lab = ['الطور البيني: تضاعف DNA', 'الطور التمهيدي: تكثّف الصبغيات واختفاء الغلاف النووي', 'الطور الاستوائي: اصطفاف الصبغيات على خط الاستواء', 'الطور الانفصالي: انفصال الكروماتيدات الشقيقة نحو القطبين', 'الطور النهائي وانقسام السيتوبلازم', 'خليتان بنتان متطابقتان وراثيًا'][s];
            }
            else {
                const pair = (x, y, i, cross) => { ch(x - 8, y, 0, '#f87171', 1, 12); ch(x + 8, y, 0, '#60a5fa', 1, 12); if (cross) {
                    cx.strokeStyle = '#fde68a';
                    cx.lineWidth = 2;
                    cx.beginPath();
                    cx.moveTo(x - 8, y - 2);
                    cx.lineTo(x + 8, y + 2);
                    cx.stroke();
                } };
                if (s == 0) {
                    cell(320, 165, 170, 120);
                    cx.setLineDash([5, 5]);
                    cx.strokeStyle = '#c4b5fd';
                    cx.beginPath();
                    cx.arc(320, 165, 64, 0, 7);
                    cx.stroke();
                    cx.setLineDash([]);
                    for (let i = 0; i < n; i++)
                        pair(285 + hs(i) * 70, 125 + hs(i + 4) * 80, i, 1);
                    h.T('العبور (تبادل أجزاء بين الكروماتيدات)', 320, 262, '#fde68a', 11);
                    dna = '4C: أزواج متماثلة متقاربة';
                }
                if (s == 1) {
                    cell(320, 165, 170, 120);
                    for (let i = 0; i < n; i++) {
                        const y = rowY(i, n, 34);
                        fiber([190, 165], [312, y]);
                        fiber([450, 165], [328, y]);
                        pair(320, y, i, 0);
                    }
                    cent(190, 165);
                    cent(450, 165);
                    dna = '4C';
                }
                if (s == 2) {
                    cell(320, 165, 215, 115);
                    for (let i = 0; i < n; i++) {
                        const y = rowY(i, n, 34);
                        fiber([150, 165], [250, y]);
                        fiber([490, 165], [390, y]);
                        ch(250, y, 0, '#f87171', 1, 12);
                        ch(390, y, 0, '#60a5fa', 1, 12);
                    }
                    cent(150, 165);
                    cent(490, 165);
                    dna = 'انفصال الصبغيات المتماثلة (لا الكروماتيدات)';
                }
                if (s == 3) {
                    cell(215, 165, 100, 110);
                    cell(425, 165, 100, 110);
                    for (let i = 0; i < n; i++) {
                        const y = rowY(i, n, 34);
                        ch(215, y, 0, '#f87171', 1, 12);
                        ch(425, y, 0, '#60a5fa', 1, 12);
                    }
                    dna = 'خليتان أحاديتا المجموعة n، كل صبغي مضاعف (2C)';
                }
                if (s == 4) {
                    cell(215, 165, 100, 110);
                    cell(425, 165, 100, 110);
                    for (let i = 0; i < n; i++) {
                        const x = 215, y = rowY(i, n, 34);
                        ch(x - 0, y - 18, 0, '#f87171', 0, 9);
                        ch(x, y + 18, 0, '#f87171', 0, 9);
                        ch(425, y - 18, 0, '#60a5fa', 0, 9);
                        ch(425, y + 18, 0, '#60a5fa', 0, 9);
                    }
                    dna = 'انفصال الكروماتيدات الشقيقة في كل خلية';
                }
                if (s == 5) {
                    [[150, 95], [490, 95], [150, 235], [490, 235]].forEach((p, j) => { cell(p[0], p[1], 72, 62); for (let i = 0; i < n; i++)
                        ch(p[0] - 14 + i * 10, p[1], 0, j % 2 ? '#60a5fa' : '#f87171', 0, 10); });
                    dna = '4 خلايا أحادية n، لكل منها تركيب وراثي مختلف';
                }
                lab = ['الطور التمهيدي I: تزاوج الصبغيات المتماثلة والعبور', 'الطور الاستوائي I: الأزواج على خط الاستواء', 'الطور الانفصالي I: انفصال الصبغيات المتماثلة', 'الطور النهائي I: خليتان n', 'الطور الانفصالي II: انفصال الكروماتيدات', '4 خلايا أحادية n'][s];
            }
            h.T(lab, W - 14, 24, '#bff3ff', 13, 'right');
            h.T(`${mei ? 'الانقسام المنصّف' : 'الانقسام المتساوي'} · 2n = ${N} · ${dna}`, 320, H - 10, '#fde68a', 12);
            h.T('● أحمر: صبغي من الأم · ● أزرق: صبغي من الأب · ▪ سنترومير', 320, H - 28, '#94a3b8', 10);
            return mei ? 'الانقسام المنصّف يختزل عدد الصبغيات إلى النصف (2n → n) عبر انقسامين متتاليين، وينتج 4 خلايا مختلفة وراثيًا بفضل العبور والتوزيع العشوائي للصبغيات المتماثلة؛ وهو أساس تكوين الأمشاج. ' + lab + '.' : 'الانقسام المتساوي ينتج خليتين بنتين متطابقتين لهما العدد نفسه من الصبغيات (2n)، ويُستخدم في النمو وتعويض الخلايا التالفة. المراحل: بيني ← تمهيدي ← استوائي ← انفصالي ← نهائي. المرحلة الآن: ' + lab + '.';
        } },
    orgn: { c: [R('t', 'الخلية (0 حيوانية،1 نباتية)', 0, 1, 1, 0), R('o', 'العضي (0–8)', 0, 8, 1, 0)],
        f(v) {
            const D = [['النواة', 'تحتوي DNA وتتحكم بأنشطة الخلية', 320, 150, 40, '#a78bfa', 3], ['الميتوكوندريا', 'إنتاج الطاقة (ATP) بالتنفس الخلوي', 450, 110, 22, '#fb923c', 3], ['الشبكة الإندوبلازمية', 'تصنيع ونقل البروتينات والدهون', 250, 205, 26, '#38bdf8', 3], ['جهاز جولجي', 'تعديل وتعبئة وإفراز المواد', 400, 215, 22, '#f472b6', 3], ['الريبوسومات', 'بناء البروتينات', 200, 130, 10, '#facc15', 3], ['الليسوسوم', 'هضم النفايات داخل الخلية (حيوانية فقط)', 480, 200, 14, '#ef4444', 0], ['البلاستيدات الخضراء', 'البناء الضوئي (نباتية فقط)', 430, 185, 24, '#16a34a', 1], ['الفجوة العصارية', 'تخزين الماء والمواد (نباتية كبيرة)', 210, 160, 55, '#38bdf866', 1], ['الجدار الخلوي', 'دعم وحماية الخلية (نباتية فقط)', 320, 160, 0, '#16a34a', 1]];
            cx.strokeStyle = v.t ? '#16a34a' : '#f9a8d4';
            cx.lineWidth = v.t ? 8 : 4;
            cx.fillStyle = '#fde68a22';
            if (v.t) {
                cx.fillRect(70, 40, 500, 240);
                cx.strokeRect(70, 40, 500, 240);
            }
            else {
                cx.beginPath();
                cx.ellipse(320, 160, 250, 130, 0, 0, 7);
                cx.fill();
                cx.stroke();
            }
            cx.lineWidth = 1;
            D.forEach((d, i) => { if (d[6] == 0 && v.t || d[6] == 1 && !v.t || d[4] == 0)
                return; dot(d[2], d[3], d[4], d[5]); if (v.o == i) {
                cx.strokeStyle = '#fff';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.arc(d[2], d[3], d[4] + 6, 0, 7);
                cx.stroke();
                cx.lineWidth = 1;
            } });
            const d = D[v.o], ok = !(d[6] == 0 && v.t || d[6] == 1 && !v.t);
            return `${d[0]}: ${d[1]}${ok ? '' : ' — غير موجود في هذا النوع من الخلايا'}`;
        } },
    nat: { c: [R('e', 'سواد البيئة (%)', 0, 100, 5, 80), R('p', 'شدة الافتراس (%)', 0, 100, 5, 60), R('i', 'الفراشات الداكنة الأولية (%)', 1, 50, 1, 10), R('g', 'الجيل', 0, 30, 1, 0)],
        f(v) {
            const F = [], s = v.p / 100 * .6;
            let q = v.i / 100;
            for (let g = 0; g <= 30; g++) {
                F.push(q);
                const wd = 1 - s * (1 - v.e / 100), wl = 1 - s * v.e / 100;
                q = q * wd / (q * wd + (1 - q) * wl);
            }
            cx.fillStyle = 'rgb(' + Math.round(230 - v.e * 1.8) + ',' + Math.round(220 - v.e * 1.8) + ',' + Math.round(200 - v.e * 1.7) + ')';
            cx.fillRect(30, 30, 270, 260);
            for (let i = 0; i < 40; i++)
                dot(55 + (i % 8) * 32, 60 + Math.floor(i / 8) * 45, 10, i / 40 < F[v.g] ? '#1e293b' : '#f1f5f9');
            cx.strokeStyle = '#38bdf8';
            cx.beginPath();
            F.forEach((q, i) => { const X = 340 + i * 9, Y = 290 - q * 250; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); });
            cx.stroke();
            dot(340 + v.g * 9, 290 - F[v.g] * 250, 6, '#f472b6');
            return `الجيل ${v.g}: الداكنة ${(F[v.g] * 100).toFixed(0)}٪ — تباين + وراثة + بقاء الأصلح → تكيّف النوع`;
        } },
    fiss: { c: [R('T', 'الحرارة (°س)', 5, 45, 1, 37), R('n', 'المغذيات (%)', 10, 100, 5, 80), R('t', 'الزمن (دقيقة)', 0, 240, 10, 60), R('N', 'العدد الأولي', 1, 10, 1, 1)],
        f(v, t) {
            const fr = Math.exp(-Math.pow((v.T - 37) / 9, 2)) * v.n / 100, tau = fr < .05 ? 1e9 : 20 / fr, gn = v.t / tau, N = v.N * Math.pow(2, gn), k = (t % 4) / 4, L = 60 + Math.min(k, .4) / .4 * 50, gap = k > .7 ? (k - .7) / .3 * 30 : 0;
            cx.fillStyle = '#84cc16';
            [[-1], [1]].forEach(q => { const x = 320 + (k > .7 ? q[0] * (L / 4 + gap / 2) : 0); if (k > .7 || q[0] < 0) {
                cx.beginPath();
                cx.roundRect(x - (k > .7 ? L / 4 : L / 2), 130, k > .7 ? L / 2 : L, 60, 28);
                cx.fill();
            } });
            if (k > .4 && k <= .7) {
                cx.fillStyle = '#365314';
                cx.fillRect(316, 130, 8, 60);
            }
            dot(320 - (k > .1 ? L / 4 : 0), 160, 8, '#fff');
            if (k > .1)
                dot(320 + L / 4, 160, 8, '#fff');
            return `زمن الجيل ≈ ${tau > 1e8 ? 'لا نمو' : tau.toFixed(0) + ' دقيقة'} · عدد الأجيال n = ${gn.toFixed(1)} · N = N₀×2ⁿ = ${N < 1e6 ? N.toFixed(0) : N.toExponential(2)}`;
        } }
});
Object.assign(S, { digest: { c: [R('p', 'موضع الغذاء في الجهاز (%)', 0, 100, 1, 0), R('a', 'زاوية التدوير (°)', 0, 360, 5, 20), R('z', 'التكبير', .7, 1.5, .1, 1.1), R('r', 'دوران تلقائي (0 إيقاف، 1 تشغيل)', 0, 1, 1, 1), R('l', 'أسماء الأعضاء (0 إخفاء، 1 إظهار)', 0, 1, 1, 1)],
        f(v, t) {
            cx.shadowBlur = 0;
            const G = [[15, 'الفم', 'أميليز اللعاب يبدأ هضم النشا'], [35, 'المريء', 'حركة تمعجية تدفع الغذاء نحو المعدة'], [55, 'المعدة', 'حمض HCl (pH≈2) وإنزيم الببسين يهضم البروتين'], [85, 'الأمعاء الدقيقة', 'عصارة الصفراء والبنكرياس ثم امتصاص الغذاء الذائب'], [101, 'الأمعاء الغليظة', 'امتصاص الماء وتكوين الفضلات']], W = [[0, 15, 13, '#f9a8d4', [[0, -150, 0], [0, -143, 5]]], [15, 35, 6, '#fdba74', [[0, -143, 0], [0, -112, 0], [0, -80, 0]]], [35, 55, 17, '#fb923c', [[-5, -80, 2], [-18, -65, 8], [-20, -45, 10], [-5, -30, 10], [18, -28, 8], [32, -34, 5]]], [55, 85, 7, '#f9a8a8', [[32, -34, 5], [-30, -20, 12], [30, -8, -10], [-30, 6, 12], [30, 20, -10], [-30, 32, 12], [-28, 46, 4]]], [85, 100, 10, '#a8a29e', [[-46, 50, 0], [-48, 15, 0], [-46, -8, 0], [0, -6, -6], [46, -8, 0], [48, 20, 0], [44, 50, 0], [20, 62, 0], [0, 72, 0]]]], cur = G.findIndex(g => v.p < g[0]), a = (v.a + (v.r ? t * 18 : 0)) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), L = [], add = (x, y, z, r, c, s, rx, ry, rot) => L.push({ x, y, z, r, c, s, rx, ry, rot });
            W.forEach((w, i) => { const P = w[4]; for (let j = 0; j < P.length - 1; j++) {
                const A = P[j], B = P[j + 1], d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), n = Math.max(1, Math.ceil(d / (w[2] * .6)));
                for (let k = 0; k < n; k++) {
                    const u = k / n;
                    add(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u, w[2], w[3], i);
                }
            } });
            add(0, -146, 9, 6, '#ef4444', 0);
            add(-32, -48, 10, 0, '#92400e', 9, 40, 20, 0);
            add(14, -20, -14, 0, '#fde047', 9, 34, 9, -.15);
            const fp = W.find(w => v.p <= w[1]) || W[4], ix = (v.p - fp[0]) / (fp[1] - fp[0]) * (fp[4].length - 1), i0 = Math.min(Math.floor(ix), fp[4].length - 2), u = ix - i0, A = fp[4][i0], B = fp[4][i0 + 1];
            add(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 14, 9, '#fbbf24', -1);
            L.forEach(o => { o.X = o.x * co + o.z * si; o.Z = -o.x * si + o.z * co; });
            L.sort((p, q) => q.Z - p.Z);
            cx.save();
            cx.translate(320, 190);
            cx.scale(v.z, v.z);
            L.forEach(o => { const sc = 1 + o.Z / 600, x = o.X, y = o.y, d = Math.max(0, Math.min(1, (o.Z + 150) / 300)), sh = () => { cx.beginPath(); o.rx ? cx.ellipse(x, y, o.rx * sc, o.ry * sc, o.rot, 0, 7) : cx.arc(x, y, o.r * sc, 0, 7); }; cx.fillStyle = o.c; if (o.s == -1) {
                cx.shadowColor = '#fbbf24';
                cx.shadowBlur = 20;
            } sh(); cx.fill(); cx.shadowBlur = 0; cx.fillStyle = '#ffffff40'; cx.beginPath(); cx.arc(x - (o.rx || o.r) * .3 * sc, y - (o.ry || o.r) * .3 * sc, (o.ry || o.r) * .4 * sc, 0, 7); cx.fill(); cx.fillStyle = `rgba(0,0,0,${(1 - d) * .4})`; sh(); cx.fill(); if (o.s == cur) {
                cx.fillStyle = '#ffffff26';
                sh();
                cx.fill();
            } });
            cx.restore();
            const LB = [['الفم', 0, -150, 0, 0, 0], ['المريء', 0, -112, 0, 1, 1], ['الكبد', -32, -48, 10, 0, 9], ['المعدة', -8, -45, 10, 1, 2], ['البنكرياس', 14, -20, -14, 1, 9], ['الأمعاء الغليظة', -48, 10, 0, 0, 4], ['الأمعاء الدقيقة', 20, 20, -10, 1, 3]];
            if (v.l)
                LB.forEach(b => { const X = b[1] * co + b[3] * si, Z = -b[1] * si + b[3] * co, sc = 1 + Z / 600, px = 320 + X * sc * v.z, py = 190 + b[2] * sc * v.z, x2 = b[4] ? 600 : 40; cx.strokeStyle = b[5] == cur ? '#fbbf24' : '#ffffff88'; cx.beginPath(); cx.moveTo(px, py); cx.lineTo(x2, py); cx.stroke(); cx.fillStyle = b[5] == cur ? '#fbbf24' : '#e2e8f0'; cx.font = '700 14px Cairo'; cx.textAlign = b[4] ? 'right' : 'left'; cx.fillText(b[0], x2, py - 4); });
            cx.textAlign = 'start';
            return `${G[cur][1]}: ${G[cur][2]} — مجسّم 3D دوّار، حرّك موضع الغذاء لتتبّع رحلته`;
        } } });
Object.assign(S, { digest: { c: [R('p', 'تقدّم رحلة الطعام (%)', 0, 100, 1, 30), R('m', 'حجم الوجبة (غرام)', 100, 900, 50, 450), R('f', 'نوع الوجبة (0 متوازنة، 1 عالية البروتين، 2 عالية الدهون)', 0, 2, 1, 0)],
        f(v, t) {
            const p = v.p, meal = v.m, kind = v.f;
            const stages = [
                { a: 0, b: 5, name: 'الفم والبلع', time: 'ثوانٍ إلى دقائق', desc: 'المضغ يفتّت الطعام، واللعاب يرطّبه ويبدأ إنزيم الأميلاز هضم النشا.', organ: 0 },
                { a: 5, b: 10, name: 'المريء', time: 'نحو 8–10 ثوانٍ للبلعة غالبًا', desc: 'انقباضات عضلية متتابعة (الحركة الدودية) تدفع البلعة نحو المعدة؛ الجاذبية ليست العامل الوحيد.', organ: 1 },
                { a: 10, b: 35, name: 'المعدة', time: kind === 2 ? 'قد تطول 4–6 ساعات أو أكثر مع الوجبات الدسمة' : 'نحو 2–4 ساعات غالبًا، ويتغيّر ذلك بحسب تركيب الوجبة', desc: 'تخلط المعدة الطعام بالعصارة الحمضية؛ يساعد الحمض والبيبسين في هضم البروتينات، ويخرج الكيموس تدريجيًا عبر البواب.', organ: 2 },
                { a: 35, b: 80, name: 'الأمعاء الدقيقة', time: 'نحو 3–6 ساعات تقريبًا', desc: 'تُكمل إنزيمات البنكرياس والأمعاء الهضم. تساعد الصفراء على استحلاب الدهون، وتمتص الزغابات معظم المغذيات إلى الدم أو اللمف.', organ: 3 },
                { a: 80, b: 100, name: 'الأمعاء الغليظة والمستقيم', time: 'قد يستغرق العبور ساعات طويلة إلى أيام', desc: 'تمتص الأمعاء الغليظة الماء والأملاح، وتساهم الميكروبات المعوية في معالجة بعض البقايا، ثم تتكوّن البرازات وتُخزّن في المستقيم قبل الإخراج.', organ: 4 }
            ];
            let st = stages.find(x => p >= x.a && p < x.b) || stages[4];
            const rr = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
            const glow = (x, y, r, color, alpha) => { let g = cx.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, color.replace('ALPHA', alpha)); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill(); };
            // A dedicated anatomical viewing field, independent of the decorative laboratory backdrop.
            const bg = cx.createLinearGradient(0, 0, 640, 320);
            bg.addColorStop(0, 'rgba(5,17,31,.98)');
            bg.addColorStop(1, 'rgba(12,35,51,.98)');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, 640, 320);
            for (let x = 0; x < 640; x += 32) {
                cx.strokeStyle = 'rgba(125,190,220,.055)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, 320);
                cx.stroke();
            }
            // Body silhouette and neck.
            let skin = cx.createLinearGradient(190, 0, 445, 0);
            skin.addColorStop(0, 'rgba(151,178,190,.08)');
            skin.addColorStop(.5, 'rgba(207,222,225,.19)');
            skin.addColorStop(1, 'rgba(122,159,175,.08)');
            cx.fillStyle = skin;
            cx.strokeStyle = 'rgba(185,216,225,.35)';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(285, 32);
            cx.quadraticCurveTo(260, 35, 250, 54);
            cx.lineTo(211, 70);
            cx.quadraticCurveTo(193, 80, 204, 113);
            cx.lineTo(226, 151);
            cx.lineTo(231, 221);
            cx.quadraticCurveTo(235, 265, 253, 300);
            cx.lineTo(391, 300);
            cx.quadraticCurveTo(409, 265, 413, 221);
            cx.lineTo(417, 151);
            cx.lineTo(439, 113);
            cx.quadraticCurveTo(450, 80, 432, 70);
            cx.lineTo(393, 54);
            cx.quadraticCurveTo(382, 35, 357, 32);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = 'rgba(190,210,218,.14)';
            cx.fillRect(303, 20, 36, 32);
            cx.strokeStyle = 'rgba(200,225,235,.24)';
            cx.strokeRect(303, 20, 36, 32);
            // Oral cavity, pharynx and oesophagus.
            glow(322, 51, 35, 'rgba(255,80,115,ALPHA)', st.organ === 0 ? '.22' : '.04');
            cx.fillStyle = '#8b3049';
            cx.beginPath();
            cx.ellipse(321, 47, 12, 4, 0, 0, Math.PI * 2);
            cx.fill();
            cx.strokeStyle = '#713c53';
            cx.lineWidth = 17;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(321, 51);
            cx.bezierCurveTo(315, 62, 328, 69, 321, 81);
            cx.bezierCurveTo(314, 92, 325, 100, 323, 113);
            cx.stroke();
            cx.strokeStyle = '#e5a3a8';
            cx.lineWidth = 5;
            cx.beginPath();
            cx.moveTo(321, 51);
            cx.bezierCurveTo(315, 62, 328, 69, 321, 81);
            cx.bezierCurveTo(314, 92, 325, 100, 323, 113);
            cx.stroke();
            // Liver and gallbladder.
            glow(272, 133, 70, 'rgba(225,91,75,ALPHA)', st.organ === 2 ? '.25' : '.08');
            let liver = cx.createLinearGradient(230, 108, 310, 158);
            liver.addColorStop(0, '#b64e4d');
            liver.addColorStop(.5, '#8e3540');
            liver.addColorStop(1, '#5f2839');
            cx.fillStyle = liver;
            cx.strokeStyle = '#df8a82';
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(231, 121);
            cx.quadraticCurveTo(249, 103, 278, 112);
            cx.quadraticCurveTo(307, 113, 315, 128);
            cx.quadraticCurveTo(304, 149, 278, 155);
            cx.quadraticCurveTo(252, 158, 235, 145);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#4c9b72';
            cx.beginPath();
            cx.ellipse(293, 151, 5, 10, .25, 0, Math.PI * 2);
            cx.fill();
            // Stomach with rugae.
            glow(347, 143, 65, 'rgba(244,126,85,ALPHA)', st.organ === 2 ? '.28' : '.08');
            let stomach = cx.createLinearGradient(322, 111, 382, 177);
            stomach.addColorStop(0, '#f2a07d');
            stomach.addColorStop(.48, '#c65c62');
            stomach.addColorStop(1, '#7e304c');
            cx.fillStyle = stomach;
            cx.strokeStyle = '#f5b7a1';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(323, 111);
            cx.bezierCurveTo(337, 108, 345, 117, 349, 128);
            cx.bezierCurveTo(355, 137, 375, 127, 382, 142);
            cx.bezierCurveTo(392, 163, 371, 181, 349, 178);
            cx.bezierCurveTo(330, 176, 319, 159, 326, 145);
            cx.bezierCurveTo(333, 132, 317, 122, 323, 111);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.ellipse(353, 149, 25, 22, -.25, 0, Math.PI * 2);
            cx.clip();
            cx.strokeStyle = 'rgba(255,210,190,.52)';
            cx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                cx.beginPath();
                cx.moveTo(333, 133 + i * 7);
                cx.bezierCurveTo(345, 127 + i * 7, 358, 145 + i * 5, 374, 136 + i * 7);
                cx.stroke();
            }
            cx.restore();
            // Pancreas and duodenum.
            cx.strokeStyle = '#e7bd7b';
            cx.lineWidth = 9;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(300, 171);
            cx.bezierCurveTo(315, 164, 328, 170, 340, 169);
            cx.stroke();
            cx.strokeStyle = '#d99c69';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(300, 171);
            cx.bezierCurveTo(315, 164, 328, 170, 340, 169);
            cx.stroke();
            cx.strokeStyle = '#d98e63';
            cx.lineWidth = 12;
            cx.beginPath();
            cx.moveTo(376, 158);
            cx.bezierCurveTo(402, 158, 398, 184, 378, 184);
            cx.bezierCurveTo(362, 184, 362, 170, 370, 167);
            cx.stroke();
            // Large intestine: broad haustrated colon around the small bowel.
            glow(322, 229, 92, 'rgba(90,191,160,ALPHA)', st.organ === 4 ? '.24' : '.05');
            cx.strokeStyle = '#a56d51';
            cx.lineWidth = 21;
            cx.lineCap = 'round';
            cx.lineJoin = 'round';
            cx.beginPath();
            cx.moveTo(267, 202);
            cx.bezierCurveTo(250, 198, 247, 213, 249, 235);
            cx.lineTo(249, 253);
            cx.quadraticCurveTo(251, 269, 269, 269);
            cx.lineTo(365, 269);
            cx.quadraticCurveTo(386, 267, 386, 249);
            cx.lineTo(386, 214);
            cx.quadraticCurveTo(384, 199, 369, 202);
            cx.stroke();
            cx.strokeStyle = '#e3ae82';
            cx.lineWidth = 13;
            cx.beginPath();
            cx.moveTo(267, 202);
            cx.bezierCurveTo(250, 198, 247, 213, 249, 235);
            cx.lineTo(249, 253);
            cx.quadraticCurveTo(251, 269, 269, 269);
            cx.lineTo(365, 269);
            cx.quadraticCurveTo(386, 267, 386, 249);
            cx.lineTo(386, 214);
            cx.quadraticCurveTo(384, 199, 369, 202);
            cx.stroke();
            for (let y = 218; y < 260; y += 11) {
                cx.strokeStyle = 'rgba(111,59,51,.72)';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.moveTo(243, y);
                cx.lineTo(258, y + 2);
                cx.moveTo(379, y);
                cx.lineTo(393, y + 2);
                cx.stroke();
            }
            for (let x = 275; x < 362; x += 15) {
                cx.beginPath();
                cx.moveTo(x, 262);
                cx.lineTo(x + 1, 276);
                cx.stroke();
            }
            // Small intestine: many individual loops, not a generic coil icon.
            glow(319, 226, 68, 'rgba(245,173,83,ALPHA)', st.organ === 3 ? '.32' : '.07');
            cx.lineCap = 'round';
            cx.lineJoin = 'round';
            cx.strokeStyle = '#7f394a';
            cx.lineWidth = 13;
            const loops = [[[270, 208], [286, 198], [309, 208], [292, 220], [270, 211]], [[305, 211], [327, 199], [350, 210], [331, 223], [305, 211]], [[270, 225], [291, 214], [313, 228], [293, 240], [270, 225]], [[309, 230], [330, 216], [352, 231], [332, 244], [309, 230]], [[272, 244], [291, 234], [311, 246], [292, 258], [272, 244]], [[311, 249], [331, 236], [352, 250], [334, 260], [311, 249]]];
            loops.forEach((l, i) => { cx.beginPath(); cx.moveTo(...l[0]); for (let j = 1; j < l.length; j++)
                cx.quadraticCurveTo(l[j][0] - 4, l[j][1] - 5, l[j][0], l[j][1]); cx.stroke(); });
            cx.strokeStyle = '#efb18b';
            cx.lineWidth = 7;
            loops.forEach(l => { cx.beginPath(); cx.moveTo(...l[0]); for (let j = 1; j < l.length; j++)
                cx.quadraticCurveTo(l[j][0] - 4, l[j][1] - 5, l[j][0], l[j][1]); cx.stroke(); });
            // Rectum.
            cx.strokeStyle = '#a56d51';
            cx.lineWidth = 13;
            cx.beginPath();
            cx.moveTo(320, 268);
            cx.bezierCurveTo(319, 280, 323, 286, 320, 296);
            cx.stroke();
            cx.strokeStyle = '#e3ae82';
            cx.lineWidth = 7;
            cx.stroke();
            // Labels and leader lines.
            const label = (txt, x, y, tx, ty, color) => { cx.strokeStyle = color; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = color; cx.beginPath(); cx.arc(tx, ty, 2.5, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#eaf4fa'; cx.font = '11px Cairo'; cx.textAlign = 'left'; cx.fillText(txt, x, y); };
            label('المريء', 28, 72, 315, 78, '#e7a5b0');
            label('الكبد', 28, 132, 254, 130, '#d67b76');
            label('المعدة', 430, 130, 369, 146, '#f1a58d');
            label('الأمعاء الدقيقة', 430, 220, 346, 232, '#f6bd72');
            label('الأمعاء الغليظة', 430, 263, 384, 250, '#d8a17c');
            // Food bolus travels through a route that follows the anatomy.
            const paths = [[[321, 48], [321, 60], [321, 72], [323, 85], [323, 100], [323, 113]], [[323, 113], [327, 125], [339, 134], [351, 145], [363, 155], [365, 166]], [[365, 166], [354, 177], [335, 183], [313, 192], [293, 204], [278, 212]], [[278, 212], [293, 220], [314, 224], [333, 230], [347, 240], [334, 250]], [[334, 250], [324, 260], [320, 270], [320, 281], [320, 295]]];
            const routeEnds = [5, 10, 35, 80, 100];
            let idx = routeEnds.findIndex(e => p < e);
            if (idx < 0)
                idx = 4;
            let prev = idx === 0 ? 0 : routeEnds[idx - 1], local = (p - prev) / (routeEnds[idx] - prev);
            local = Math.max(0, Math.min(1, local));
            const pp = paths[idx], seg = local * (pp.length - 1), si = Math.min(pp.length - 2, Math.floor(seg)), u = seg - si;
            const fx = pp[si][0] + (pp[si + 1][0] - pp[si][0]) * u, fy = pp[si][1] + (pp[si + 1][1] - pp[si][1]) * u;
            glow(fx, fy, 28, 'rgba(255,196,75,ALPHA)', '.55');
            cx.fillStyle = '#ffe7a3';
            cx.beginPath();
            cx.arc(fx, fy, 7 + Math.sin(t * 5) * 1.2, 0, Math.PI * 2);
            cx.fill();
            cx.strokeStyle = '#ff9d42';
            cx.lineWidth = 2;
            cx.stroke();
            for (let j = 1; j <= 3; j++) {
                const trail = Math.max(0, local - j * .035), ss = trail * (pp.length - 1), ii = Math.min(pp.length - 2, Math.floor(ss)), uu = ss - ii;
                cx.fillStyle = `rgba(255,175,72,${.42 - j * .1})`;
                cx.beginPath();
                cx.arc(pp[ii][0] + (pp[ii + 1][0] - pp[ii][0]) * uu, pp[ii][1] + (pp[ii + 1][1] - pp[ii][1]) * uu, 4 - j * .7, 0, Math.PI * 2);
                cx.fill();
            }
            // Header and progress rail.
            cx.fillStyle = '#dcebf3';
            cx.font = '700 14px Cairo';
            cx.textAlign = 'right';
            cx.fillText('رحلة الطعام داخل الجهاز الهضمي', 620, 22);
            cx.textAlign = 'left';
            cx.fillStyle = 'rgba(170,207,225,.2)';
            rr(20, 286, 170, 8, 4);
            cx.fill();
            cx.fillStyle = '#f5b44c';
            rr(20, 286, 170 * p / 100, 8, 4);
            cx.fill();
            cx.fillStyle = '#e6f2f7';
            cx.font = '11px Cairo';
            cx.fillText(`${p}%`, 20, 279);
            const fat = kind === 2, protein = kind === 1;
            const extra = meal > 600 ? 'الوجبة كبيرة؛ قد يطول إفراغ المعدة. ' : '';
            const result = `${st.name} — ${st.time}. ${st.desc} ${extra}${fat ? 'الوجبة عالية الدهون؛ وقد يتباطأ إفراغ المعدة. ' : protein ? 'تركيب الوجبة الغني بالبروتين قد يغيّر سرعة الإفراغ والشعور بالشبع. ' : ''}العبور الكلي عبر الجهاز الهضمي غالبًا نحو 24–72 ساعة، مع تفاوت كبير بين الأشخاص والوجبات. المؤشر يوضح مسارًا تعليميًا لا ساعة زمنية دقيقة.`;
            cx.textAlign = 'start';
            return result;
        } } });
Object.assign(S, {
    heart: { c: [R('a', 'شدة النشاط (0 راحة — 10 مجهود)', 0, 10, 1, 0)],
        f(v, t) {
            const activity = v.a, hr = Math.round(68 + 8.5 * activity), sv = Math.round(70 + 3.5 * activity), co = hr * sv / 1000, beat = Math.sin(t * hr / 60 * Math.PI * 2), squeeze = 1 + 0.035 * beat;
            const bg = cx.createLinearGradient(0, 0, 640, 320);
            bg.addColorStop(0, 'rgba(5,15,29,.99)');
            bg.addColorStop(1, 'rgba(14,33,49,.99)');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, 640, 320);
            for (let x = 0; x < 640; x += 32) {
                cx.strokeStyle = 'rgba(110,177,208,.05)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, 320);
                cx.stroke();
            }
            for (let y = 0; y < 320; y += 32) {
                cx.strokeStyle = 'rgba(110,177,208,.05)';
                cx.beginPath();
                cx.moveTo(0, y);
                cx.lineTo(640, y);
                cx.stroke();
            }
            const grad = (x, y, r, c1, c2) => { let g = cx.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
            const path = (pts, color, width) => { cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++)
                cx.lineTo(pts[i][0], pts[i][1]); cx.strokeStyle = color; cx.lineWidth = width; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.stroke(); };
            // Great vessels behind the myocardium.
            cx.save();
            cx.lineCap = 'round';
            cx.strokeStyle = '#752d42';
            cx.lineWidth = 28;
            cx.beginPath();
            cx.moveTo(329, 109);
            cx.bezierCurveTo(321, 79, 326, 53, 350, 45);
            cx.bezierCurveTo(379, 34, 403, 51, 401, 72);
            cx.lineTo(399, 111);
            cx.stroke();
            cx.strokeStyle = '#df7777';
            cx.lineWidth = 17;
            cx.beginPath();
            cx.moveTo(329, 109);
            cx.bezierCurveTo(321, 79, 326, 53, 350, 45);
            cx.bezierCurveTo(379, 34, 403, 51, 401, 72);
            cx.lineTo(399, 111);
            cx.stroke();
            cx.strokeStyle = '#174f82';
            cx.lineWidth = 24;
            cx.beginPath();
            cx.moveTo(254, 89);
            cx.bezierCurveTo(243, 61, 249, 42, 271, 39);
            cx.lineTo(286, 39);
            cx.lineTo(286, 111);
            cx.stroke();
            cx.strokeStyle = '#63b9e8';
            cx.lineWidth = 13;
            cx.stroke();
            cx.strokeStyle = '#174f82';
            cx.lineWidth = 20;
            cx.beginPath();
            cx.moveTo(274, 119);
            cx.bezierCurveTo(247, 106, 227, 94, 209, 80);
            cx.bezierCurveTo(199, 72, 188, 78, 190, 90);
            cx.stroke();
            cx.strokeStyle = '#55a9dc';
            cx.lineWidth = 10;
            cx.stroke();
            // Pulmonary veins entering left atrium (oxygenated blood).
            path([[365, 123], [402, 112], [426, 115]], '#a83c53', 15);
            path([[365, 137], [402, 143], [426, 146]], '#d65d68', 12);
            cx.restore();
            // Outer myocardium silhouette, with anatomical apex and broad base.
            cx.save();
            cx.translate(0, 4);
            cx.scale(1, squeeze);
            cx.shadowColor = 'rgba(235,55,82,.35)';
            cx.shadowBlur = 20;
            let myo = cx.createLinearGradient(210, 85, 385, 250);
            myo.addColorStop(0, '#f18b8b');
            myo.addColorStop(.24, '#bb3f58');
            myo.addColorStop(.58, '#84243f');
            myo.addColorStop(1, '#43172f');
            cx.fillStyle = myo;
            cx.strokeStyle = '#f19b9a';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(304, 105);
            cx.bezierCurveTo(282, 77, 245, 83, 228, 110);
            cx.bezierCurveTo(202, 151, 233, 197, 282, 238);
            cx.quadraticCurveTo(301, 256, 316, 270);
            cx.quadraticCurveTo(332, 250, 356, 224);
            cx.bezierCurveTo(394, 182, 410, 140, 386, 108);
            cx.bezierCurveTo(365, 80, 332, 83, 314, 107);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.shadowBlur = 0;
            // Right atrium and ventricle (deoxygenated side), viewer's left.
            cx.fillStyle = grad(260, 142, 53, '#66bce7', '#174b79');
            cx.strokeStyle = '#9cdcf3';
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(246, 112);
            cx.bezierCurveTo(226, 119, 226, 145, 244, 161);
            cx.quadraticCurveTo(256, 174, 274, 163);
            cx.lineTo(293, 145);
            cx.quadraticCurveTo(279, 118, 246, 112);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = grad(270, 197, 67, '#4ba5d6', '#123d6a');
            cx.beginPath();
            cx.moveTo(246, 159);
            cx.bezierCurveTo(224, 181, 251, 219, 300, 256);
            cx.bezierCurveTo(307, 239, 311, 209, 304, 176);
            cx.quadraticCurveTo(282, 155, 246, 159);
            cx.closePath();
            cx.fill();
            cx.stroke();
            // Left atrium and thick-walled left ventricle (viewer right).
            cx.fillStyle = grad(352, 137, 53, '#f6a0a0', '#9e3049');
            cx.beginPath();
            cx.moveTo(323, 112);
            cx.bezierCurveTo(342, 95, 374, 102, 382, 124);
            cx.bezierCurveTo(389, 145, 368, 164, 344, 162);
            cx.quadraticCurveTo(329, 151, 323, 112);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = grad(351, 195, 70, '#e66d78', '#651d3b');
            cx.beginPath();
            cx.moveTo(307, 164);
            cx.quadraticCurveTo(329, 148, 354, 159);
            cx.bezierCurveTo(388, 173, 371, 216, 317, 265);
            cx.bezierCurveTo(306, 236, 301, 194, 307, 164);
            cx.closePath();
            cx.fill();
            cx.stroke();
            // Septum separating the ventricles.
            path([[302, 155], [306, 190], [312, 230], [317, 258]], '#f5b0a4', 5);
            // Valve leaflets at atrioventricular and semilunar openings.
            path([[272, 158], [282, 170], [293, 158]], '#ffd0b8', 3);
            path([[333, 158], [343, 169], [354, 157]], '#ffd0b8', 3);
            path([[316, 111], [327, 122], [338, 111]], '#ffd0b8', 3);
            // Coronary arteries on the surface.
            path([[306, 112], [300, 137], [308, 158], [299, 183], [306, 210], [316, 233]], '#ffb4a4', 4);
            path([[307, 137], [285, 143], [270, 157]], '#ffb4a4', 3);
            path([[309, 160], [333, 173], [347, 194], [357, 212]], '#ffb4a4', 3);
            cx.restore();
            // Animated red/blue blood-flow particles follow the major circulation routes.
            const dots = (pts, color, count, phase) => { for (let i = 0; i < count; i++) {
                const z = (t * .22 + i / count + phase) % 1, seg = z * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(seg)), u = seg - j, x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u;
                cx.fillStyle = color;
                cx.shadowColor = color;
                cx.shadowBlur = 8;
                cx.beginPath();
                cx.arc(x, y, 2.5, 0, Math.PI * 2);
                cx.fill();
            } cx.shadowBlur = 0; };
            dots([[260, 77], [262, 107], [261, 138], [271, 171], [287, 204], [312, 250]], '#72d8ff', 9, 0);
            dots([[351, 239], [372, 202], [383, 163], [374, 130], [360, 92], [355, 48]], '#ff8b91', 9, .25);
            dots([[228, 80], [257, 96], [286, 110], [318, 109], [349, 94], [390, 72]], '#72d8ff', 7, .5);
            // Labels, with leader lines and contrast-safe text.
            const lab = (txt, x, y, tx, ty, col, align = 'left') => { cx.strokeStyle = col; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = col; cx.beginPath(); cx.arc(tx, ty, 2.5, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#eaf4fa'; cx.font = '11px Cairo'; cx.textAlign = align; cx.fillText(txt, x, y); };
            cx.textAlign = 'right';
            cx.fillStyle = '#eaf4fa';
            cx.font = '700 14px Cairo';
            cx.fillText('القلب البشري — مقطع تعليمي لأربع حجرات', 620, 22);
            lab('الوريد الأجوف', 24, 60, 254, 63, '#6fc8f0');
            lab('الأذين الأيمن', 24, 125, 251, 137, '#6fc8f0');
            lab('البطين الأيمن', 24, 201, 269, 199, '#6fc8f0');
            lab('الأبهر', 424, 53, 384, 54, '#ff9d9f');
            lab('الأذين الأيسر', 433, 120, 359, 133, '#ff9d9f');
            lab('البطين الأيسر', 433, 203, 350, 203, '#ff9d9f');
            // ECG monitor top:educational;right:waveform,;bottom:not;left:a;inset:educational waveform, not a diagnostic trace.
            cx.fillStyle = 'rgba(2,10,20,.8)';
            cx.strokeStyle = 'rgba(118,195,220,.5)';
            cx.lineWidth = 1;
            cx.beginPath();
            cx.roundRect(435, 229, 184, 68, 8);
            cx.fill();
            cx.stroke();
            for (let x = 443; x < 615; x += 10) {
                cx.strokeStyle = 'rgba(100,190,210,.11)';
                cx.beginPath();
                cx.moveTo(x, 236);
                cx.lineTo(x, 290);
                cx.stroke();
            }
            for (let y = 237; y < 291; y += 10) {
                cx.beginPath();
                cx.moveTo(443, y);
                cx.lineTo(613, y);
                cx.stroke();
            }
            cx.strokeStyle = '#5af0b0';
            cx.lineWidth = 1.7;
            cx.beginPath();
            for (let x = 0; x <= 170; x++) {
                const phase = ((x + t * hr * 1.9) % 52) / 52;
                let yy = 263;
                if (phase < .18)
                    yy = 263 - 4 * Math.sin(phase / .18 * Math.PI);
                else if (phase < .35)
                    yy = 263;
                else if (phase < .43)
                    yy = 263 + 7 * (phase - .35) / .08;
                else if (phase < .48)
                    yy = 270 - 34 * (phase - .43) / .05;
                else if (phase < .54)
                    yy = 236 + 42 * (phase - .48) / .06;
                else if (phase < .61)
                    yy = 278 - 15 * (phase - .54) / .07;
                else if (phase < .78)
                    yy = 263 - 8 * Math.sin((phase - .61) / .17 * Math.PI);
                cx.lineTo(444 + x, yy);
            }
            cx.stroke();
            cx.fillStyle = '#9ae6c5';
            cx.font = '10px Cairo';
            cx.textAlign = 'left';
            cx.fillText('ECG تعليمي', 444, 244);
            // Compact live metrics on the left-bottom side.
            cx.fillStyle = 'rgba(4,16,27,.83)';
            cx.strokeStyle = 'rgba(130,195,220,.28)';
            cx.beginPath();
            cx.roundRect(18, 235, 190, 67, 8);
            cx.fill();
            cx.stroke();
            cx.textAlign = 'left';
            cx.fillStyle = '#b9d4e1';
            cx.font = '10px Cairo';
            cx.fillText('مؤشرات النموذج', 29, 250);
            cx.fillStyle = '#fff';
            cx.font = '700 13px Cairo';
            cx.fillText(`HR  ${hr} نبضة/د`, 29, 267);
            cx.fillText(`SV  ${sv} مل/ضربة`, 29, 282);
            cx.fillText(`CO  ${co.toFixed(2)} لتر/د`, 29, 297);
            const level = activity === 0 ? 'راحة' : activity < 4 ? 'نشاط خفيف' : activity < 7 ? 'نشاط متوسط' : 'مجهود مرتفع';
            return `الحالة: ${level}. معدل القلب النموذجي ${hr} نبضة/د، وحجم الضربة المفترض ${sv} مل، لذا النتاج القلبي = HR × SV ÷ 1000 = ${co.toFixed(2)} لتر/دقيقة. هذه معادلة صحيحة حسابيًا لكن قيم HR وSV هنا ناتجة عن نموذج مبسّط تعليمي، وليست توقعًا فرديًا أو قياسًا طبيًا. مسار الدم: الجسم → الأذين الأيمن → البطين الأيمن → الرئتان → الأذين الأيسر → البطين الأيسر → الأبهر والجسم.`;
        } },
    proj: { c: [R('a', 'زاوية الإطلاق (°)', 5, 85, 1, 45), R('v', 'السرعة (م/ث)', 5, 35, 1, 15), R('g', 'الجاذبية (م/ث²)', 1.6, 24, .1, 9.8), R('h', 'ارتفاع الإطلاق (م)', 0, 20, 1, 0)],
        f(v, t) {
            const a = v.a * Math.PI / 180, g = v.g, vy = v.v * Math.sin(a), vx = v.v * Math.cos(a), T = (vy + Math.sqrt(vy * vy + 2 * g * v.h)) / g, Rg = vx * T, hm = v.h + vy * vy / (2 * g), sc = Math.min(4, 560 / Math.max(Rg, 1), 215 / Math.max(hm, 1)), X = m => 40 + m * sc, Y = m => 290 - m * sc, st = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(s => s * sc >= 45) || 500;
            cx.strokeStyle = '#ffffff22';
            cx.fillStyle = '#94a3b8';
            cx.font = '11px Cairo';
            for (let m = 0; m <= 600 / sc; m += st) {
                cx.beginPath();
                cx.moveTo(X(m), 60);
                cx.lineTo(X(m), 296);
                cx.stroke();
                cx.fillText(m + 'م', X(m) - 8, 309);
            }
            cx.fillStyle = '#14532d';
            cx.fillRect(0, 290, 640, 30);
            cx.fillStyle = '#78716c';
            cx.fillRect(18, Y(v.h), 24, v.h * sc + 2);
            cx.setLineDash([6, 5]);
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 2.5;
            cx.beginPath();
            for (let s = 0; s <= T; s += T / 80) {
                const x = X(vx * s), y = Y(v.h + vy * s - .5 * g * s * s);
                s ? cx.lineTo(x, y) : cx.moveTo(x, y);
            }
            cx.stroke();
            cx.setLineDash([]);
            cx.lineWidth = 1;
            dot(X(Rg), 290, 6, '#f87171');
            T_(Rg.toFixed(1) + ' م', Math.max(10, X(Rg) - 20), 280, '#fca5a5');
            const tp = vy / g;
            cx.strokeStyle = '#fbbf2488';
            cx.setLineDash([3, 4]);
            cx.beginPath();
            cx.moveTo(X(vx * tp), Y(hm));
            cx.lineTo(X(vx * tp), 290);
            cx.stroke();
            cx.setLineDash([]);
            T_('أقصى ارتفاع ' + hm.toFixed(1) + ' م', X(vx * tp) + 6, Math.min(Y(hm) - 6, 262), '#fde68a');
            const s = t % (T + .8), q = Math.min(s, T);
            dot(X(vx * q), Y(v.h + vy * q - .5 * g * q * q), 8, '#fbbf24');
            return `المدى الأفقي = ${Rg.toFixed(1)} م · أقصى ارتفاع = ${hm.toFixed(1)} م · زمن التحليق = ${T.toFixed(2)} ث · المقياس ثابت فتتغيّر المسافة مع الزاوية والسرعة`;
        } }
});
const DEF = { digest: 'huge', anat: 'huge', heart: 'huge', proj: 'huge', div: 'huge', quake: 'big', layers: 'big', pred: 'big', orgn: 'big', neph: 'big', nat: 'big', imm: 'big', micro: 'big', ps: 'big', blood: 'big', elec: 'big', cathode: 'big', lever: 'big', incl: 'big', pend: 'big', fiss: 'big', mold: 'big', photot: 'big' }, SZ = ['mid', 'big', 'huge'];
function setSz(s) { $('rw').className = 'row ' + s; }
function szCycle() { const c = $('rw').className.split(' ')[1]; setSz(SZ[(SZ.indexOf(c) + 1) % 3]); tone(500, .05, 'triangle', .05); }
function fsT() { const e = $('lab'), pf = e.classList.contains('pfs'); if (pf) {
    e.classList.remove('pfs');
    document.body.style.overflow = '';
    return;
} if (document.fullscreenElement || document.webkitFullscreenElement) {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    return;
} const rq = e.requestFullscreen || e.webkitRequestFullscreen; if (rq) {
    try {
        const r = rq.call(e);
        if (r && r.catch)
            r.catch(() => { e.classList.add('pfs'); document.body.style.overflow = 'hidden'; });
    }
    catch (_) {
        e.classList.add('pfs');
        document.body.style.overflow = 'hidden';
    }
}
else {
    e.classList.add('pfs');
    document.body.style.overflow = 'hidden';
} }
const o0 = open_;
open_ = function (i) { o0(i); setSz(DEF[E[i][3]] || 'mid'); };
Object.assign(S, { orgn: { c: [R('t', 'نوع الخلية (0 حيوانية، 1 نباتية)', 0, 1, 1, 0), R('o', 'العضي (0–13)', 0, 13, 1, 0), R('im', 'العرض (0 مجسّم 3D، 1 الصورة التوضيحية)', 0, 1, 1, 0), R('l', 'أسماء العضيات (0 إخفاء، 1 إظهار)', 0, 1, 1, 1)],
        f(v, t) {
            const pl = v.t, N = ['نواة', 'نوية', 'ميتوكوندريا', 'شبكة خشنة', 'شبكة ملساء', 'جهاز جولجي', 'ريبوسومات', 'ليسوسوم', 'جسم مركزي', 'بلاستيدة خضراء', 'فجوة عصارية', 'جدار خلوي', 'غشاء بلازمي', 'سيتوبلازم'], D = [['النواة', 'تحتوي DNA وتتحكم بأنشطة الخلية، ويحيط بها غشاء نووي مزدوج'], ['النوية', 'تصنّع وحدات الريبوسومات'], ['الميتوكوندريا', 'التنفس الخلوي وإنتاج الطاقة ATP'], ['الشبكة الإندوبلازمية الخشنة', 'تحمل ريبوسومات وتصنّع البروتينات وتنقلها'], ['الشبكة الإندوبلازمية الملساء', 'تصنيع الدهون وتحييد السموم وتخزين الكالسيوم'], ['جهاز جولجي', 'تعديل البروتينات وتعبئتها وإفرازها'], ['الريبوسومات', 'بناء البروتينات'], ['الجسيمات الحالّة (ليسوسوم)', 'هضم النفايات والعضيات التالفة (خلية حيوانية)'], ['الجسم المركزي', 'ينظّم الخيوط المغزلية أثناء الانقسام (خلية حيوانية)'], ['البلاستيدات الخضراء', 'البناء الضوئي (خلية نباتية)'], ['الفجوة العصارية', 'تخزين الماء والأملاح وحفظ ضغط الامتلاء (خلية نباتية)'], ['الجدار الخلوي', 'دعم وحماية من السيللوز (خلية نباتية)'], ['الغشاء البلازمي', 'ينظّم دخول المواد وخروجها (نفاذية اختيارية)'], ['السيتوبلازم', 'وسط التفاعلات الحيوية وتعلّق العضيات']];
            const AA = { 0: [350, 148, 1, 130], 1: [322, 165, 1, 165], 2: [215, 95, 0, 70], 3: [235, 135, 0, 115], 4: [295, 238, 0, 250], 5: [458, 140, 1, 90], 6: [262, 126, 0, 155], 7: [400, 265, 1, 245], 8: [395, 145, 1, 50], 12: [523, 190, 1, 285], 13: [360, 215, 1, 205] }, PP = { 0: [440, 95, 1, 60], 1: [440, 92, 1, 90], 2: [390, 150, 1, 130], 3: [375, 52, 1, 30], 4: [300, 236, 0, 200], 5: [330, 262, 0, 270], 6: [470, 190, 1, 165], 9: [440, 225, 1, 205], 10: [240, 160, 0, 150], 11: [150, 31, 0, 40], 12: [125, 100, 0, 75], 13: [470, 262, 1, 245] };
            const mito = (x, y, r, s, c) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y, 34 * s, 16 * s, r, 0, 7); cx.fill(); cx.strokeStyle = '#f9a8d4'; cx.lineWidth = 2; cx.stroke(); cx.save(); cx.translate(x, y); cx.rotate(r); cx.strokeStyle = '#fbcfe8'; cx.lineWidth = 1.5; cx.beginPath(); for (let i = -3; i <= 3; i++) {
                cx.moveTo(i * 8 * s, -10 * s);
                cx.lineTo(i * 8 * s + 3, -3 * s);
                cx.lineTo(i * 8 * s - 3, 3 * s);
                cx.lineTo(i * 8 * s, 10 * s);
            } cx.stroke(); cx.restore(); }, wav = (x, y, w, n, c, d) => { cx.strokeStyle = c; cx.lineWidth = 3; for (let k = 0; k < n; k++) {
                cx.beginPath();
                for (let i = 0; i <= w; i += 4) {
                    const yy = y + k * 9 + 3 * Math.sin(i / 6 + k);
                    i ? cx.lineTo(x + i, yy) : cx.moveTo(x + i, yy);
                }
                cx.stroke();
                if (d)
                    for (let i = 0; i <= w; i += 11)
                        dot(x + i, y + k * 9 + 3 * Math.sin(i / 6 + k) - 4, 1.8, '#111');
            } }, golgi = (x, y, s, c) => { cx.strokeStyle = c; cx.lineWidth = 4; for (let k = 0; k < 4; k++) {
                cx.beginPath();
                cx.arc(x, y + k * 10 * s, (30 - k * 3) * s, Math.PI * 1.1, Math.PI * 1.9);
                cx.stroke();
            } }, cen = (x, y, r) => { cx.save(); cx.translate(x, y); cx.rotate(r); cx.fillStyle = '#7c2d12'; cx.fillRect(-14, -6, 28, 12); cx.fillStyle = '#fdba74'; for (let i = -12; i <= 12; i += 6)
                cx.fillRect(i, -1, 2, 2); cx.restore(); }, ch = (x, y, r) => { cx.save(); cx.translate(x, y); cx.rotate(r); cx.fillStyle = '#15803d'; cx.beginPath(); cx.ellipse(0, 0, 30, 15, 0, 0, 7); cx.fill(); cx.strokeStyle = '#052e16'; cx.lineWidth = 2; cx.stroke(); cx.fillStyle = '#86efac'; for (let i = -18; i <= 18; i += 9)
                cx.fillRect(i - 2, -7, 4, 14); cx.restore(); };
            if (!pl) {
                const g = cx.createRadialGradient(320, 150, 20, 320, 165, 220);
                g.addColorStop(0, '#fbbf24');
                g.addColorStop(1, '#ea580c');
                cx.fillStyle = g;
                cx.beginPath();
                cx.ellipse(320, 165, 205, 135, -.08, 0, 7);
                cx.fill();
                cx.strokeStyle = '#9a3412';
                cx.lineWidth = 5;
                cx.stroke();
                for (let i = 0; i < 24; i++) {
                    const x = 150 + (i * 47) % 340, y = 60 + (i * 61) % 210;
                    if (Math.pow((x - 320) / 195, 2) + Math.pow((y - 165) / 125, 2) < 1)
                        dot(x, y, 2, '#1c1917');
                }
                dot(320, 170, 50, '#bae6fd');
                cx.strokeStyle = '#0ea5e9';
                cx.lineWidth = 3;
                cx.stroke();
                cx.beginPath();
                cx.arc(320, 170, 43, 0, 7);
                cx.stroke();
                dot(322, 165, 11, '#ec4899');
                mito(410, 85, .3, 1, '#be185d');
                mito(215, 95, -.5, 1, '#be185d');
                mito(205, 220, -.7, 1, '#be185d');
                mito(430, 225, .5, 1, '#be185d');
                wav(215, 128, 80, 4, '#d9f99d', 1);
                wav(250, 232, 90, 3, '#fef08a', 0);
                golgi(455, 150, 1, '#ef4444');
                cen(385, 140, .3);
                cen(395, 155, -1.2);
                dot(180, 160, 9, '#2563eb');
                dot(400, 265, 9, '#2563eb');
                dot(300, 95, 9, '#2563eb');
            }
            else {
                cx.fillStyle = '#4ade80';
                cx.fillRect(110, 30, 420, 260);
                cx.strokeStyle = '#15803d';
                cx.lineWidth = 10;
                cx.strokeRect(110, 30, 420, 260);
                cx.strokeStyle = '#bbf7d0';
                cx.lineWidth = 2;
                cx.strokeRect(120, 40, 400, 240);
                for (let i = 0; i < 22; i++)
                    dot(135 + (i * 53) % 380, 55 + (i * 67) % 210, 2, '#14532d');
                cx.fillStyle = '#93c5fd';
                cx.beginPath();
                cx.ellipse(240, 160, 95, 100, 0, 0, 7);
                cx.fill();
                cx.strokeStyle = '#2563eb';
                cx.lineWidth = 3;
                cx.stroke();
                dot(440, 95, 38, '#c4b5fd');
                cx.strokeStyle = '#7c3aed';
                cx.lineWidth = 3;
                cx.stroke();
                dot(440, 92, 9, '#6d28d9');
                ch(150, 70, .3);
                ch(165, 245, -.4);
                ch(440, 225, .2);
                ch(490, 150, 1.1);
                mito(390, 150, .4, .6, '#ea580c');
                mito(300, 262, 0, .6, '#ea580c');
                wav(345, 45, 70, 2, '#fef08a', 1);
                wav(270, 232, 70, 2, '#fef08a', 0);
                golgi(330, 252, .7, '#f97316');
            }
            const A = pl ? PP : AA, s = A[v.o];
            Object.keys(A).forEach(k => { const a = A[k], x2 = a[2] ? 536 : 104, se = k == v.o; if (!v.l && !se)
                return; cx.strokeStyle = se ? '#fde047' : '#ffffffcc'; cx.lineWidth = se ? 2.5 : 1.2; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(x2, a[3]); cx.stroke(); dot(a[0], a[1], 3, '#fff'); cx.font = `700 ${se ? 14 : 12}px Cairo`; cx.textAlign = a[2] ? 'left' : 'right'; cx.lineWidth = 3; cx.strokeStyle = '#000b'; const tx = x2 + (a[2] ? 4 : -4); cx.strokeText(N[k], tx, a[3] + 4); cx.fillStyle = se ? '#fde047' : '#fff'; cx.fillText(N[k], tx, a[3] + 4); });
            cx.textAlign = 'start';
            if (s) {
                cx.strokeStyle = '#fde047';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.arc(s[0], s[1], 14 + 4 * Math.sin(t * 5), 0, 7);
                cx.stroke();
            }
            IMD(v, pl);
            return `${D[v.o][0]}: ${D[v.o][1]}${s ? '' : ' — غير موجود في هذا النوع من الخلايا'}`;
        } } });
const IM = [new Image(), new Image()];
IM[0].src = 'data:image/webp;base64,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';
IM[1].src = 'data:image/webp;base64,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';
function IMD(v, pl) { const i = IM[pl]; if (!v.im || !i.complete || !i.naturalWidth)
    return; cx.shadowBlur = 0; cx.fillStyle = '#0b3a6b'; cx.fillRect(0, 0, 640, 320); const sc = Math.min(640 / i.naturalWidth, 320 / i.naturalHeight), w = i.naturalWidth * sc, hh = i.naturalHeight * sc; cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = 'high'; cx.drawImage(i, (640 - w) / 2, (320 - hh) / 2, w, hh); }
Object.assign(S, { lech: { c: [R('rx', 'التفاعل (0 N₂O₄⇌2NO₂،1 هابر NH₃،2 H₂+I₂⇌2HI)', 0, 2, 1, 0), R('dT', 'تغيّر الحرارة عن المرجع (°س)', -100, 100, 5, 0), R('P', 'الضغط الكلي (ضعف)', 1, 8, .5, 1), R('aR', 'إضافة متفاعل (مول)', 0, 2, .1, 0), R('aP', 'إضافة ناتج (مول)', 0, 2, .1, 0)],
        f(v, t) {
            const X = [{ e: 'N₂O₄ ⇌ 2NO₂', s: ['N₂O₄', 'NO₂'], nu: [-1, 2], n0: [1, 0], dH: 57, K0: .0059, T0: 298, Tr: 25, c: ['#d1d5db', '#b45309'] }, { e: 'N₂ + 3H₂ ⇌ 2NH₃', s: ['N₂', 'H₂', 'NH₃'], nu: [-1, -3, 2], n0: [1, 3, 0], dH: -92, K0: .5, T0: 673, Tr: 400, c: ['#60a5fa', '#f9a8d4', '#34d399'] }, { e: 'H₂ + I₂ ⇌ 2HI', s: ['H₂', 'I₂', 'HI'], nu: [-1, -1, 2], n0: [1, 1, 0], dH: -9.6, K0: 50, T0: 721, Tr: 448, c: ['#e2e8f0', '#a855f7', '#fb7185'] }][v.rx], Kf = T => X.K0 * Math.exp(-X.dH * 1000 / 8.314 * (1 / T - 1 / X.T0)), lnQ = (n, V) => n.reduce((a, x, i) => a + X.nu[i] * Math.log(Math.max(x, 1e-12) / V), 0), eq = (n, V, K) => { let lo = -1e9, hi = 1e9; n.forEach((x, i) => { if (X.nu[i] > 0)
                lo = Math.max(lo, -x / X.nu[i]);
            else
                hi = Math.min(hi, x / -X.nu[i]); }); lo += 1e-12; hi -= 1e-12; const lk = Math.log(K); for (let k = 0; k < 80; k++) {
                const m = (lo + hi) / 2;
                if (lnQ(n.map((x, i) => x + X.nu[i] * m), V) < lk)
                    lo = m;
                else
                    hi = m;
            } return (lo + hi) / 2; }, V0 = 10, nb = X.n0.map((x, i) => x + X.nu[i] * eq(X.n0, V0, Kf(X.Tr + 273.15))), T = X.Tr + v.dT + 273.15, K = Kf(T), V = V0 / v.P, n1 = nb.slice(), L = X.s.length - 1;
            n1[0] += v.aR;
            n1[L] += v.aP;
            const lq = lnQ(n1, V), lk = Math.log(K), sh = lq < lk - .02 ? 1 : lq > lk + .02 ? -1 : 0, n2 = n1.map((x, i) => x + X.nu[i] * eq(n1, V, K));
            const md = (a, m) => ((a % m) + m) % m, fr = Cl(V / V0, .12, 1), bt = 275, ht = 210 * fr, top = bt - ht;
            cx.fillStyle = `rgba(180,83,9,${v.rx == 0 ? Cl(n2[1] / V * .9, 0, .75) : 0})`;
            cx.fillRect(40, top, 250, ht);
            cx.strokeStyle = '#cbd5e1';
            cx.lineWidth = 3;
            cx.strokeRect(40, top, 250, ht);
            cx.fillStyle = '#94a3b8';
            cx.fillRect(36, top - 12, 258, 12);
            cx.fillRect(160, top - 48, 10, 38);
            n2.forEach((x, i) => { const cnt = Math.min(45, Math.round(x * 9)), sp = (1 + (T - 273) / 400) * 40, hh = Math.max(ht - 16, 10); for (let k = 0; k < cnt; k++)
                dot(50 + md((k * 53 + i * 17) * 7 + t * sp * (k % 2 ? 1 : -1) + 300 * Math.sin(k + i), 230), top + 8 + md((k * 37 + i * 29) * 5 + t * sp * .8 * (k % 3 ? 1 : -1), hh), 4.5, X.c[i]); });
            const th = Cl((T - 273) / 600, 0, 1) * 190;
            cx.strokeStyle = '#e2e8f0';
            cx.lineWidth = 2;
            cx.strokeRect(318, 80, 16, 200);
            cx.fillStyle = `hsl(${240 - th * 1.2},85%,55%)`;
            cx.fillRect(320, 278 - th, 12, th);
            T_(Math.round(T - 273) + '°س', 304, 72);
            const mx = Math.max(...n2.map(x => x / V), ...nb.map(x => x / V0), .01);
            X.s.forEach((s, i) => { const bx = 385 + i * 72, h2 = n2[i] / V / mx * 150, hb = nb[i] / V0 / mx * 150; cx.fillStyle = X.c[i]; cx.fillRect(bx, 275 - h2, 44, h2); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.setLineDash([4, 3]); cx.beginPath(); cx.moveTo(bx - 4, 275 - hb); cx.lineTo(bx + 48, 275 - hb); cx.stroke(); cx.setLineDash([]); T_(s, bx + 4, 295); T_((n2[i] / V).toFixed(2), bx + 2, 268 - h2); });
            T_('التركيز (M) — المنقط: قبل المؤثر', 330, 60, '#93c5fd');
            const fx = [v.aR > 0 && 'زيادة تركيز المتفاعل', v.aP > 0 && 'زيادة تركيز الناتج', v.P > 1 && 'زيادة الضغط', v.dT > 0 && 'رفع الحرارة', v.dT < 0 && 'خفض الحرارة'].filter(Boolean).join(' + ') || 'لا مؤثر (اتزان مرجعي)', dn = X.nu.reduce((a, b) => a + b, 0);
            return `${X.e} (ΔH ${X.dH > 0 ? '+' : ''}${X.dH} kJ — ${X.dH > 0 ? 'ماص' : 'طارد'}) · Kc = ${K < .01 || K > 1e4 ? K.toExponential(2) : K.toFixed(3)} · المؤثر: ${fx} · النتيجة: ${sh > 0 ? 'ينزاح الاتزان نحو النواتج (الأمام)' : sh < 0 ? 'ينزاح الاتزان نحو المتفاعلات (العكس)' : 'لا ينزاح الاتزان'} · Δn (مولات الغاز) = ${dn}${dn == 0 ? ' (الضغط لا يؤثر)' : ''}`;
        } } });
DEF.lech = 'big';
function mk() {
    const gs = $('gr'), sb = $('sb');
    gs.innerHTML = '';
    [0, ...Array(12).keys()].forEach(i => { if (i == 0) { } });
    for (let i = 0; i <= 12; i++) {
        const b = document.createElement('button');
        b.className = 'chip' + (G == i ? ' on' : '');
        b.textContent = i ? 'الصف ' + gl[i] : 'الكل';
        b.onclick = () => { G = i; mk(); };
        gs.appendChild(b);
    }
    sb.innerHTML = '';
    for (const k in SUB) {
        const b = document.createElement('button');
        b.className = 'chip' + (SB == k ? ' on' : '');
        b.textContent = SUB[k];
        b.onclick = () => { SB = k; mk(); };
        sb.appendChild(b);
    }
    const c = $('cards');
    c.innerHTML = '';
    E.map((e, i) => [e, i]).filter(([e, i]) => !(window.YQ_HIDE && window.YQ_HIDE.has(i)) && (!G || e[0] == G || (e[0] == 910 && (G == 9 || G == 10))) && (SB == 'all' || e[1] == SB)).forEach(([e, i]) => {
        const d = document.createElement('div');
        d.className = 'card';
        d.innerHTML = `<span class="tag"></span><h3></h3>`;
        d.children[0].textContent = SUB[e[1]] + ' · ' + (e[0] > 12 ? 'الصف التاسع والعاشر (مشتركة)' : 'الصف ' + gl[e[0]]);
        d.children[1].textContent = e[2];
        d.dataset.s = e[1];
        d.onclick = () => open_(i);
        c.appendChild(d);
    });
    if (!c.children.length)
        c.innerHTML = '<p style="color:var(--mu)">لا توجد تجارب مطابقة لهذا الاختيار.</p>';
}
function open_(i) {
    cur = E[i];
    P = [];
    vals = {};
    const s = S[cur[3]];
    s.c.forEach(c => { var _a; return vals[c.k] = (_a = cur[4][c.k]) !== null && _a !== void 0 ? _a : c.d; });
    $('home').style.display = 'none';
    $('lab').style.display = 'block';
    $('lt').textContent = cur[2];
    $('gd').textContent = 'اضبط المتغيرات وراقب النموذج والقراءات لحظيًا. الرسوم توضيحية تعليمية ولا تغني عن التجربة الحقيقية بإشراف المعلم.';
    $('ctls').innerHTML = '';
    s.c.forEach(c => {
        const d = document.createElement('div');
        d.className = 'ctl';
        d.innerHTML = `<label><span>${c.l}</span><b id="v_${c.k}"></b></label><input type="range" min="${c.a}" max="${c.b}" step="${c.s}" value="${vals[c.k]}">`;
        const r = d.querySelector('input'), o = d.querySelector('b');
        o.textContent = vals[c.k];
        r.oninput = () => { vals[c.k] = +r.value; o.textContent = r.value; if (cur[3] == 'boyle')
            P = []; lastLoopSig = ''; startLabLoop(); tone(400 + r.value % 50 * 8, .04, 'triangle', .05); };
        $('ctls').appendChild(d);
    });
    scrollTo(0, 0);
    t0 = performance.now();
    lastLoopSig = '';
    startLabLoop();
    tone(523, .12, 'sine', .08);
    setTimeout(() => tone(784, .18, 'sine', .08), 110);
}
function back() { $('lab').style.display = 'none'; $('home').style.display = 'block'; cur = null; stopLabLoop(); }
function labBackground(now) {
    cx.save();
    cx.clearRect(0, 0, W, H);
    if (window.YQART) {
        YQART.labScene(cx, W, H, { dpr: 2 });
        const t = (now || 0) / 1000;
        cx.fillStyle = 'rgba(220,240,255,.35)';
        for (let i = 0; i < 14; i++) {
            const px = (i * 97 + t * 6 * (1 + i % 3)) % W, py = 40 + ((i * 53 + t * 4 * (1 + i % 2)) % 180);
            cx.globalAlpha = .25 + .25 * Math.sin(t + i);
            cx.beginPath();
            cx.arc(px, py, .9 + (i % 3) * .4, 0, 6.283);
            cx.fill();
        }
        cx.globalAlpha = 1;
    }
    cx.restore();
}
let labRaf = 0, lastLoopSig = '', lastFrameAt = 0;
const STATIC_LABS = new Set(['micro', 'phet']);
function loop(now) {
    labRaf = 0;
    if (!cur || document.hidden)
        return;
    const sig = cur[3] + '|' + JSON.stringify(vals);
    if (STATIC_LABS.has(cur[3]) && sig === lastLoopSig)
        return;
    const frameMs = cur[3] === 'micro' ? 1000 / 30 : 1000 / 30;
    if (now - lastFrameAt < frameMs) {
        labRaf = requestAnimationFrame(loop);
        return;
    }
    cx.shadowBlur = 0;
    labBackground(now);
    cx.shadowColor = 'rgba(0,0,0,.45)';
    cx.shadowBlur = 7;
    cx.shadowOffsetY = 2;
    const result = S[cur[3]].f(vals, (now - t0) / 1000);
    cx.shadowBlur = 0;
    cx.shadowOffsetY = 0;
    const bw = Math.min(310, Math.max(190, (window.__yqT && window.__yqT[0] === cur ? window.__yqT[1] : cur[2]).length * 10));
    cx.fillStyle = 'rgba(5,17,25,.74)';
    cx.fillRect(12, 12, bw, 27);
    cx.strokeStyle = 'rgba(179,224,235,.24)';
    cx.strokeRect(12, 12, bw, 27);
    cx.fillStyle = '#e8f7fb';
    cx.font = '600 12px Cairo, sans-serif';
    cx.textAlign = 'right';
    cx.fillText('مختبر تفاعلي  •  ' + (window.__yqT && window.__yqT[0] === cur ? window.__yqT[1] : cur[2]), bw + 5, 30);
    cx.textAlign = 'start';
    renderOut(result);
    sfx(cur[3], vals, now);
    lastLoopSig = sig;
    lastFrameAt = now;
    if (!STATIC_LABS.has(cur[3]))
        labRaf = requestAnimationFrame(loop);
}
function startLabLoop() { if (cur && !document.hidden && !labRaf)
    labRaf = requestAnimationFrame(loop); }
function stopLabLoop() { if (labRaf) {
    cancelAnimationFrame(labRaf);
    labRaf = 0;
} }
document.addEventListener('visibilitychange', () => document.hidden ? stopLabLoop() : startLabLoop());
function tg() { $('chat').classList.toggle('open'); }
function askAbout() { $('chat').classList.add('open'); $('q').value = 'اشرح لي الفكرة العلمية وراء تجربة: ' + cur[2] + ' (الصف ' + (cur[0] > 12 ? 'التاسع والعاشر' : gl[cur[0]]) + ')'; $('q').focus(); }
let hist = [];
async function send() {
    const q = $('q').value.trim();
    if (!q)
        return;
    $('q').value = '';
    const m = $('msgs');
    const u = document.createElement('div');
    u.className = 'm u';
    u.textContent = q;
    m.appendChild(u);
    const a = document.createElement('div');
    a.className = 'm a';
    a.textContent = '…';
    m.appendChild(a);
    m.scrollTop = m.scrollHeight;
    try {
        const sample = await claude.use('sample');
        if (!sample) {
            a.textContent = 'المساعد غير متاح في هذا العرض.';
            return;
        }
        hist.push({ role: 'user', content: q });
        const sys = 'أنت معلم علوم خبير بالمنهاج الأردني للصفوف 1-12 (فيزياء، كيمياء، أحياء، علوم أرض). أجب بالعربية الفصحى وبدقة علمية. اذكر القانون والوحدات وحل المسائل خطوة بخطوة. صحّح أي مفهوم خاطئ في السؤال. إذا لم تكن متأكداً من معلومة فاذكر ذلك صراحة ولا تخمّن. اجعل الجواب موجزاً ومناسباً لمستوى الطالب.';
        const r = await sample([{ role: 'user', content: sys + '\n\n' + hist.map(h => (h.role == 'user' ? 'الطالب: ' : 'المعلم: ') + h.content).join('\n') + '\nالمعلم:' }], { cache: false, modelTier: 'complex', onText: ({ text }) => { a.textContent = text; m.scrollTop = m.scrollHeight; } });
        a.textContent = r.text;
        hist.push({ role: 'assistant', content: r.text });
        hist = hist.slice(-8);
    }
    catch (e) {
        a.textContent = 'تعذّر الحصول على إجابة (' + (e.code || 'خطأ') + '). حاول مجدداً.';
    }
}
const SL = [['👨‍🏫', 'المعلم المبدع', 'الأستاذ يوسف القاق - مدرّس مادة الكيمياء', '#4f46e5,#0ea5e9'], ['⚗️', 'تفاعل كيميائي', 'محاكاة الحموض والقواعد وسرعة التفاعل', '#7c3aed,#ec4899'], ['🧬', 'أحياء وعلوم الأرض', 'الخلية والمجهر والجهاز الهضمي والدوري والتربة والزلازل', '#059669,#0ea5e9'], ['⚡', 'فيزياء', 'الدوائر الكهربائية والحث الكهرومغناطيسي والضوء', '#d97706,#ef4444']];
let si = 0;
$('car').innerHTML = SL.map((s, i) => `<div class="sl${i ? '' : ' on'}" style="background:linear-gradient(135deg,${s[3]})"><span>${s[0]}</span><div><b style="background:#fff3;padding:2px 10px;border-radius:99px;font-size:11px">${s[1]}</b><h3>${s[2].split(' - ')[0]}</h3><p>${s[2]}</p></div></div>`).join('');
setInterval(() => { const a = document.querySelectorAll('.sl'); a[si].classList.remove('on'); si = (si + 1) % a.length; a[si].classList.add('on'); }, 3500);
let AC = null, mute = false, nx = 0;
function A() { if (!AC)
    try {
        AC = new (window.AudioContext || window.webkitAudioContext)();
    }
    catch (e) { } if (AC && AC.state == 'suspended')
    AC.resume(); return AC; }
function tone(f, d, ty, v) { const c = A(); if (!c || mute)
    return; const o = c.createOscillator(), g = c.createGain(); o.type = ty || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v || .08, c.currentTime); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + d); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d); }
function noise(d, v, hp) { const c = A(); if (!c || mute)
    return; const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++)
    a[i] = (Math.random() * 2 - 1) * (1 - i / a.length); const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'highpass'; f.frequency.value = hp || 2000; g.gain.value = v || .05; s.buffer = b; s.connect(f); f.connect(g); g.connect(c.destination); s.start(); }
function sfx(s, v, now) {
    if (mute || now < nx || !AC)
        return;
    let d = 0;
    if (s == 'heart') {
        const hr = 70 + v.a * 10;
        tone(55, .18, 'sine', .35);
        setTimeout(() => tone(45, .14, 'sine', .25), 170);
        d = 60000 / hr;
    }
    else if (s == 'pend') {
        tone(900, .04, 'square', .03);
        d = Math.PI * Math.sqrt(v.L / v.g) * 1000;
    }
    else if (s == 'decay') {
        noise(.012, .18, 3000);
        d = 30 + Math.random() * 600 * Math.pow(.5, ((now - t0) / 1000 % 60) / v.T);
    }
    else if (s == 'react') {
        const n = [5, 9, 4, 0, 0][v.r];
        if (n) {
            noise(.05, .05, 3500);
            d = 260 / n;
        }
    }
    else if (s == 'rate' || s == 'yeast') {
        const n = s == 'rate' ? v.c * Math.pow(2, (v.T - 25) / 10) : Math.exp(-Math.pow((v.T - 37) / 12, 2)) * 4;
        if (n > .1) {
            noise(.05, .04, 3500);
            d = Math.min(900, 240 / n);
        }
    }
    else if (s == 'ohm' || s == 'circ') {
        tone(90 + (v.V || 6) * 8, .16, 'sawtooth', .015);
        d = 150;
    }
    else if (s == 'wave') {
        tone(150 + v.fq * 70 + 40 / v.l, .14, 'sine', .06);
        d = 130;
    }
    else if (s == 'faraday') {
        tone(300 + v.N, .03, 'square', .02);
        d = Math.max(80, 600 / v.s);
    }
    else if (s == 'cathode') {
        tone(900 + v.V * 40, .05, 'sawtooth', .012);
        d = 90;
    }
    else if (s == 'elec') {
        noise(.05, .04, 3000);
        d = 220;
    }
    else if (s == 'strength' && v.s < 2) {
        noise(.05, .05, 3500);
        d = Math.max(60, 350 / (v.c * 8));
    }
    nx = now + d;
}
{
    const cv = $('cv');
    const cvDpr = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1));
    cv.width = Math.round(W * cvDpr);
    cv.height = Math.round(H * cvDpr);
    cx.setTransform(cvDpr, 0, 0, cvDpr, 0, 0);
    cx.imageSmoothingEnabled = true;
}
const EL = (() => { const S = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' '), N = 'هيدروجين هيليوم ليثيوم بريليوم بورون كربون نيتروجين أكسجين فلور نيون صوديوم مغنيسيوم ألومنيوم سيليكون فوسفور كبريت كلور أرغون بوتاسيوم كالسيوم سكانديوم تيتانيوم فاناديوم كروم منغنيز حديد كوبالت نيكل نحاس خارصين غاليوم جرمانيوم زرنيخ سيلينيوم بروم كريبتون روبيديوم سترونتيوم إتريوم زركونيوم نيوبيوم موليبدنوم تكنيشيوم روثينيوم روديوم بلاديوم فضة كادميوم إنديوم قصدير أنتيمون تيلوريوم يود زينون سيزيوم باريوم لانثانوم سيريوم براسيوديميوم نيوديميوم بروميثيوم ساماريوم يوروبيوم غادولينيوم تيربيوم ديسبروسيوم هولميوم إربيوم ثوليوم إتربيوم لوتيتيوم هافنيوم تنتالوم تنغستن رينيوم أوزميوم إيريديوم بلاتين ذهب زئبق ثاليوم رصاص بزموت بولونيوم أستاتين رادون فرانسيوم راديوم أكتينيوم ثوريوم بروتأكتينيوم يورانيوم نبتونيوم بلوتونيوم أمريسيوم كوريوم بيركيليوم كاليفورنيوم أينشتاينيوم فيرميوم مندليفيوم نوبليوم لورنسيوم رذرفورديوم دوبنيوم سيبورغيوم بوهريوم هاسيوم مايتنيريوم دارمشتاتيوم رونتجينيوم كوبرنيسيوم نيهونيوم فليروفيوم موسكوفيوم ليفرموريوم تينيسين أوغانيسون'.split(' '), M = '1.008 4.0026 6.94 9.0122 10.81 12.011 14.007 15.999 18.998 20.18 22.99 24.305 26.982 28.085 30.974 32.06 35.45 39.948 39.098 40.078 44.956 47.867 50.942 51.996 54.938 55.845 58.933 58.693 63.546 65.38 69.723 72.63 74.922 78.971 79.904 83.798 85.468 87.62 88.906 91.224 92.906 95.95 98 101.07 102.91 106.42 107.87 112.41 114.82 118.71 121.76 127.6 126.9 131.29 132.91 137.33 138.91 140.12 140.91 144.24 145 150.36 151.96 157.25 158.93 162.5 164.93 167.26 168.93 173.05 174.97 178.49 180.95 183.84 186.21 190.23 192.22 195.08 196.97 200.59 204.38 207.2 208.98 209 210 222 223 226 227 232.04 231.04 238.03 237 244 243 247 247 251 252 257 258 259 266 267 268 269 270 277 278 281 282 285 286 289 290 293 294 294'.split(' '); return S.map((s, i) => ({ z: i + 1, s, n: N[i], m: +M[i] })); })();
const ORD = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'], CAP = { s: 2, p: 6, d: 10, f: 14 }, LV = { s: 0, p: 1, d: 2, f: 3 };
const EX = { 24: { '4s': 1, '3d': 5 }, 29: { '4s': 1, '3d': 10 }, 41: { '5s': 1, '4d': 4 }, 42: { '5s': 1, '4d': 5 }, 44: { '5s': 1, '4d': 7 }, 45: { '5s': 1, '4d': 8 }, 46: { '5s': 0, '4d': 10 }, 47: { '5s': 1, '4d': 10 }, 57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 }, 78: { '6s': 1, '5d': 9 }, 79: { '6s': 1, '5d': 10 }, 89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 }, 92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 } };
function cfg(z) { let r = z; const o = {}; for (const k of ORD) {
    const c = Math.min(r, CAP[k[1]]);
    if (c > 0) {
        o[k] = c;
        r -= c;
    }
} Object.assign(o, EX[z] || {}); return o; }
const has = (a, z) => a.includes(z);
function cat(z) { if (has([2, 10, 18, 36, 54, 86, 118], z))
    return 5; if (has([3, 11, 19, 37, 55, 87], z))
    return 0; if (has([4, 12, 20, 38, 56, 88], z))
    return 1; if (has([9, 17, 35, 53, 85, 117], z))
    return 4; if (has([5, 14, 32, 33, 51, 52], z))
    return 3; if (has([1, 6, 7, 8, 15, 16, 34], z))
    return 2; if (z >= 57 && z <= 71)
    return 6; if (z >= 89 && z <= 103)
    return 7; if ((z >= 21 && z <= 30) || (z >= 39 && z <= 48) || (z >= 72 && z <= 80) || (z >= 104 && z <= 112))
    return 8; return 9; }
const CN = ['فلز قلوي', 'فلز قلوي ترابي', 'لافلز', 'شبه فلز', 'هالوجين', 'غاز نبيل', 'لانثانيدات', 'أكتينيدات', 'فلز انتقالي', 'فلز ما بعد الانتقالية'], CC = ['#ef4444', '#f97316', '#16a34a', '#0d9488', '#ca8a04', '#9333ea', '#db2777', '#e11d48', '#2563eb', '#64748b'];
function pos(z) { if (z == 1)
    return [1, 1]; if (z == 2)
    return [1, 18]; if (z <= 4)
    return [2, z - 2]; if (z <= 10)
    return [2, z + 8]; if (z <= 12)
    return [3, z - 10]; if (z <= 18)
    return [3, z]; if (z <= 36)
    return [4, z - 18]; if (z <= 54)
    return [5, z - 36]; if (z <= 56)
    return [6, z - 54]; if (z <= 71)
    return [9, z - 54]; if (z <= 86)
    return [6, z - 68]; if (z <= 88)
    return [7, z - 86]; if (z <= 103)
    return [10, z - 86]; return [7, z - 100]; }
let AE = 0;
function buildPT() { const g = $('ptg'); EL.forEach(e => { const p = pos(e.z), b = document.createElement('button'); b.className = 'el'; b.style.cssText = `grid-row:${p[0]};grid-column:${p[1]};background:${CC[cat(e.z)]}`; b.innerHTML = `<small>${e.z}</small><b>${e.s}</b>`; b.onclick = () => showEl(e.z); g.appendChild(b); }); $('lg').innerHTML = CN.map((n, i) => `<span class='tag' style='background:${CC[i]};color:#fff'>${n}</span>`).join(''); }
function showEl(z) {
    AE = z;
    const e = EL[z - 1], A = Math.round(e.m), o = cfg(z), sh = [];
    for (const k in o)
        sh[k[0] - 1] = (sh[k[0] - 1] || 0) + o[k];
    const f = Object.entries(o).filter(c => c[1] > 0).sort((a, b) => a[0][0] - b[0][0] || LV[a[0][1]] - LV[b[0][1]]).map(c => `${c[0]}<sup>${c[1]}</sup>`).join(' '), st = has([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86], z) ? 'غاز' : has([35, 80], z) ? 'سائل' : z >= 104 ? 'غير معروفة' : 'صلب', p = pos(z), K = 'KLMNOPQ';
    $('pi').innerHTML = `<h2 style='margin:6px 0;text-align:center;color:${CC[cat(z)]}'>${e.n} (${e.s})</h2>` + [['العدد الذري (Z)', z], ['العدد الكتلي (A)', A], ['البروتونات', z], ['النيوترونات', A - z], ['الإلكترونات (ذرة متعادلة)', z], ['الكتلة الذرية', e.m], ['التصنيف', CN[cat(z)]], ['الحالة (25°س)', st], ['الدورة / المجموعة', p[0] > 7 ? (p[0] == 9 ? 'لانثانيدات' : 'أكتينيدات') : p[0] + ' / ' + p[1]], ['توزيع المستويات', sh.map((n, i) => K[i] + ':' + n).join(' · ')]].map(r => `<div class='row2'><span>${r[0]}</span><b>${r[1]}</b></div>`).join('') + `<div class='out' style='direction:ltr;text-align:left;line-height:2'>${f}</div>`;
    $('pp').style.display = 'block';
    tone(300 + z * 6, .12, 'sine', .07);
}
function bohr(t) { if (!AE)
    return; const x = $('bc').getContext('2d'), o = cfg(AE), sh = []; x.clearRect(0, 0, 240, 240); for (const k in o)
    sh[k[0] - 1] = (sh[k[0] - 1] || 0) + o[k]; const c = CC[cat(AE)]; x.fillStyle = c; x.shadowColor = c; x.shadowBlur = 18; x.beginPath(); x.arc(120, 120, 10 + Math.min(10, AE / 12), 0, 7); x.fill(); x.shadowBlur = 0; x.strokeStyle = '#ffffff30'; sh.forEach((n, i) => { if (!n)
    return; const r = 26 + i * 13; x.beginPath(); x.arc(120, 120, r, 0, 7); x.stroke(); for (let j = 0; j < n; j++) {
    const a = j / n * 6.283 + t / 1000 * (1.3 - i * .15);
    x.fillStyle = '#38bdf8';
    x.beginPath();
    x.arc(120 + r * Math.cos(a), 120 + r * Math.sin(a), 3, 0, 7);
    x.fill();
} }); }
var bohrOn = 0;
function bohrRun() { if (bohrOn)
    return; bohrOn = 1; requestAnimationFrame(function L(t) { var p = document.getElementById('pp'); if (!AE || !p || !p.getClientRects().length) {
    bohrOn = 0;
    return;
} bohr(t); requestAnimationFrame(L); }); }
setInterval(function () { if (AE)
    bohrRun(); }, 500);
const V_ = ['home', 'lab', 'pt', 'gm', 'qz', 'ab'];
function show(v) { V_.forEach(i => $(i).style.display = i == v ? 'block' : 'none'); document.querySelectorAll('#tabs .chip').forEach(b => b.classList.toggle('on', b.dataset.v == v)); }
function go(v) { show(v); scrollTo(0, 0); tone(600, .05, 'triangle', .05); if (v == 'qz')
    genQuiz(); }
$('tabs').innerHTML = [['home', '🧪 التجارب'], ['pt', '⚛️ الجدول الدوري'], ['gm', '🎮 الألعاب'], ['qz', '📝 اختبر نفسك'], ['ab', 'ℹ️ من نحن']].map(t => `<button class='chip${t[0] == 'home' ? ' on' : ''}' data-v='${t[0]}' onclick='go(this.dataset.v)'>${t[1]}</button>`).join('');
buildPT();
const rnd = a => a[Math.floor(Math.random() * a.length)], shf = a => a.sort(() => Math.random() - .5);
function mq(q, c, u, d) { const f = x => (+x).toFixed(d) + (u ? ' ' + u : ''), ds = new Set([f(c)]); for (const k of [.5, 2, 1.5, .75, 3, 1.25]) {
    if (ds.size >= 4)
        break;
    ds.add(f(c * k));
} const o = shf([...ds]); return { q, o, a: o.indexOf(f(c)) }; }
const TQ = { ohm: () => { const V = rnd([6, 12, 24]), R = rnd([2, 3, 4, 6, 8]); return mq(`مقاومة ${R} Ω موصولة بجهد ${V} V. ما شدة التيار؟`, V / R, 'A', 2); }, pend: () => { const L = rnd([.25, .5, 1, 2]); return mq(`ما الزمن الدوري لبندول طوله ${L} م عند g = 9.8 م/ث²؟`, 2 * Math.PI * Math.sqrt(L / 9.8), 'ث', 2); }, proj: () => { const v = rnd([10, 20, 30]), a = rnd([30, 45, 60]); return mq(`مقذوف بسرعة ${v} م/ث وزاوية ${a}°. ما مداه الأفقي؟`, v * v * Math.sin(2 * a * Math.PI / 180) / 9.8, 'م', 1); }, lever: () => { const m = rnd([50, 100, 200]), d = rnd([10, 20, 40]), e = rnd([10, 20, 25]); return mq(`ثقل ${m} جم على بعد ${d} سم من نقطة الارتكاز. ما الثقل المتزن على بعد ${e} سم في الجهة الأخرى؟`, m * d / e, 'جم', 1); }, dens: () => { const m = rnd([60, 120, 240]), V = rnd([20, 30, 40]); return mq(`كتلة جسم ${m} جم وحجمه ${V} سم³. ما كثافته؟`, m / V, 'جم/سم³', 2); }, spring: () => { const m = rnd([100, 200, 300]), k = rnd([10, 20, 50]); return mq(`نابض ثابته ${k} N/m علّقت به كتلة ${m} جم. ما استطالته؟`, m * 9.8 / 1000 / k * 100, 'سم', 1); }, heat: () => { const m = rnd([1, 2, 5]), T = rnd([10, 20, 40]); return mq(`ما الطاقة اللازمة لرفع حرارة ${m} كجم ماء ${T}°س؟ (c = 4186)`, m * 4186 * T / 1000, 'kJ', 1); }, mol: () => { const m = rnd([29.25, 58.5, 117]), V = rnd([250, 500, 1000]); return mq(`أُذيب ${m} جم NaCl (الكتلة المولية 58.5) في ${V} مل محلول. ما التركيز؟`, m / 58.5 / (V / 1000), 'M', 2); } };
const CB = [['شرط اتزان الرافعة:', ['F₁·d₁ = F₂·d₂', 'F₁ + d₁ = F₂ + d₂', 'F₁ / d₁ = F₂ · d₂'], 0], ['لون ورقة تبّاع الشمس الزرقاء في محلول حمضي:', ['أحمر', 'أزرق', 'أخضر'], 0], ['الأشعة المهبطية هي تيار من:', ['الإلكترونات', 'البروتونات', 'النيوترونات'], 0], ['عند المصعد في تحليل CuCl₂ كهربائياً يتصاعد غاز:', ['الكلور', 'الهيدروجين', 'الأكسجين'], 0], ['يطفو الجسم في سائل إذا كانت كثافته:', ['أقل من كثافة السائل', 'أكبر من كثافة السائل', 'تساوي صفراً'], 0], ['الرقم الهيدروجيني للمحلول المتعادل عند 25°س:', ['7', '1', '14'], 0], ['يتحول لون اليود مع النشا إلى:', ['أزرق مسود', 'أحمر', 'أخضر'], 0], ['كلما ارتفعت درجة الحرارة فإن سرعة الانتشار:', ['تزداد', 'تقل', 'تبقى ثابتة'], 0], ['أي الموجات الزلزالية تصل أولاً؟', ['P', 'S', 'السطحية'], 0], ['تربة عالية المسامية ضعيفة النفاذية:', ['الطين', 'الحصى', 'الرمل'], 0], ['كفاءة الآلة البسيطة الحقيقية:', ['أقل من 100%', 'تساوي 100%', 'أكبر من 100%'], 0], ['ينمو عفن الخبز أفضل في:', ['دفء ورطوبة وظلام', 'برودة وجفاف وضوء', 'برودة وإضاءة'], 0]].map(c => () => { const o = shf(c[1].map((t, i) => ({ t, i }))); return { q: c[0], o: o.map(x => x.t), a: o.findIndex(x => x.i == c[2]) }; });
const EQ = () => { const e = rnd(EL.slice(0, 36)), w = shf(EL.slice(0, 36).filter(x => x != e)).slice(0, 3), o = shf([e, ...w]), t = Math.random() * 3 | 0; return t == 0 ? { q: `ما رمز عنصر ${e.n}؟`, o: o.map(x => x.s), a: o.indexOf(e) } : t == 1 ? { q: `ما العدد الذري لعنصر ${e.n}؟`, o: o.map(x => x.z + ''), a: o.indexOf(e) } : { q: `أي عنصر فيه ${e.z} بروتوناً؟`, o: o.map(x => x.n), a: o.indexOf(e) }; };
let QS = {};
function startQ(list, title) { QS = { l: list, i: 0, s: 0, t: title }; show('qz'); nextQ(); }
function nextQ() { const b = $('qb'); if (QS.i >= QS.l.length) {
    const p = QS.s / QS.l.length;
    b.innerHTML = `<h2>${window.YQ_LANG === 'en' ? (p >= .8 ? '🏆 Excellent!' : p >= .5 ? '👍 Good' : '📚 Try again') : (p >= .8 ? '🏆 ممتاز!' : p >= .5 ? '👍 جيد' : '📚 حاول مجدداً')}</h2><p>${window.YQ_LANG === 'en' ? 'Your score: ' + QS.s + ' out of ' + QS.l.length : 'نتيجتك: ' + QS.s + ' من ' + QS.l.length}</p><button class='btn' onclick='go("qz")'>${window.YQ_LANG === 'en' ? 'New quiz' : 'اختبار جديد'}</button>`;
    fin(p >= .6);
    return;
} const q = QS.l[QS.i]; b.innerHTML = `<small>${QS.t} · ${window.YQ_LANG === 'en' ? 'Question' : 'سؤال'} ${QS.i + 1}/${QS.l.length}</small><h3>${q.q}</h3>` + q.o.map((t, i) => `<button class='op' onclick='ans(${i},this)'>${t}</button>`).join(''); }
function ans(i, el) { const q = QS.l[QS.i]; document.querySelectorAll('#qb .op').forEach((b, k) => { b.disabled = true; if (k == q.a)
    b.classList.add('ok'); }); if (i == q.a) {
    QS.s++;
    tone(880, .15, 'sine', .1);
}
else {
    el.classList.add('no');
    tone(140, .3, 'sawtooth', .06);
} QS.i++; setTimeout(nextQ, 1100); }
function genQuiz() { const k = Object.keys(TQ), l = [...shf([...CB]).slice(0, 3).map(f => f()), ...[1, 2, 3].map(EQ), ...[1, 2].map(() => TQ[rnd(k)]())]; startQ(shf(l), 'اختبار عام'); }
function labQuiz() { const l = []; if (TQ[cur[3]])
    for (let i = 0; i < 3; i++)
        l.push(TQ[cur[3]]()); shf([...CB]).slice(0, 5 - l.length).forEach(f => l.push(f())); startQ(l, cur[2]); }
function clap() { if (!A() || mute)
    return; for (let i = 0; i < 28; i++)
    setTimeout(() => noise(.06, .09, 1200 + Math.random() * 1500), i * 70 + Math.random() * 60); [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .25, 'triangle', .1), i * 140)); }
function sad() { [392, 370, 349, 294].forEach((f, i) => setTimeout(() => tone(f, .4, 'sawtooth', .06), i * 280)); }
function fin(w) { if (window.__yqRoundOk) {
    window.__yqRoundOk = 0;
    [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, .18, 'triangle', .07), i * 110));
    return;
} w ? clap() : sad(); }
document.addEventListener('click', e => { if (e.target.closest('button'))
    noise(.03, .05, 2500); });
const prs = s => s.split(';').map(x => x.split(':')), cls_ = s => prs(s).map(x => [x[0], +x[1]]);
function pg(P, rev) { return () => { const a = rnd(P), o = shf([a, ...shf(P.filter(x => x != a)).slice(0, 3)]); return { q: rev ? a[1] : a[0], o: o.map(x => rev ? x[0] : x[1]), a: o.indexOf(a) }; }; }
const E54 = EL.slice(0, 54), eg = f => () => { const e = rnd(E54), w = shf(E54.filter(x => x != e)).slice(0, 3), o = shf([e, ...w]); return f(e, o); };
mk();
