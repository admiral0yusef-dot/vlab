/* أسئلة علوم عامة تظهر عند ركوب سيارة أو بدء شغل أو توصيل. الجواب الأول هو الصحيح، ويُخلط الترتيب عند العرض. */
const Q = [
['كيمياء', 'ما الرمز الكيميائي للماء؟', ['H₂O', 'CO₂', 'O₂'], 'What is the chemical formula of water?', ['H₂O', 'CO₂', 'O₂'], 'جزيء الماء ذرتا هيدروجين وذرة أكسجين.', 'A water molecule has two hydrogen atoms and one oxygen atom.'],
['كيمياء', 'ما حالة الثلج؟', ['صلبة', 'سائلة', 'غازية'], 'What state of matter is ice?', ['Solid', 'Liquid', 'Gas'], 'الثلج ماء في الحالة الصلبة.', 'Ice is water in the solid state.'],
['كيمياء', 'أي غاز نحتاجه لنتنفس؟', ['الأكسجين', 'الهيليوم', 'الهيدروجين'], 'Which gas do we need to breathe?', ['Oxygen', 'Helium', 'Hydrogen'], 'الجسم يستخدم الأكسجين لإنتاج الطاقة.', 'The body uses oxygen to release energy.'],
['كيمياء', 'ماذا يحدث للسكر إذا حركناه في الماء؟', ['يذوب', 'يتبخر', 'يتجمد'], 'What happens to sugar stirred in water?', ['It dissolves', 'It evaporates', 'It freezes'], 'السكر يذوب ويبقى موجوداً في المحلول.', 'Sugar dissolves and stays in the solution.'],
['كيمياء', 'تحول الماء إلى بخار يسمى', ['تبخراً', 'تكاثفاً', 'انصهاراً'], 'Water turning into vapour is called', ['Evaporation', 'Condensation', 'Melting'], 'التبخر تحول السائل إلى غاز.', 'Evaporation changes a liquid into a gas.'],
['كيمياء', 'أي مما يلي خليط؟', ['ماء وملح', 'ذهب نقي', 'أكسجين نقي'], 'Which of these is a mixture?', ['Salt water', 'Pure gold', 'Pure oxygen'], 'الماء المالح مادتان مخلوطتان يمكن فصلهما.', 'Salt water is two substances that can be separated.'],
['كيمياء', 'كيف نفصل الملح عن الماء؟', ['بالتبخير', 'بالمغناطيس', 'بالغربال'], 'How can we get salt out of salt water?', ['Evaporation', 'A magnet', 'A sieve'], 'يتبخر الماء ويبقى الملح.', 'The water evaporates and the salt stays behind.'],
['كيمياء', 'صدأ الحديد تغير', ['كيميائي', 'فيزيائي', 'لا يعد تغيراً'], 'Iron rusting is a', ['Chemical change', 'Physical change', 'Not a change'], 'تتكون مادة جديدة هي الصدأ.', 'A new substance, rust, is formed.'],
['كيمياء', 'طعم الليمون الحامض سببه', ['حمض', 'قاعدة', 'ملح'], 'The sour taste of lemon comes from', ['An acid', 'A base', 'A salt'], 'في الليمون حمض الستريك.', 'Lemons contain citric acid.'],
['كيمياء', 'ما الغاز الذي يخرج مع الزفير بكمية أكبر مما دخل؟', ['ثاني أكسيد الكربون', 'الأكسجين', 'النيتروجين'], 'Which gas do we breathe out more of than we breathe in?', ['Carbon dioxide', 'Oxygen', 'Nitrogen'], 'خلايا الجسم تنتج ثاني أكسيد الكربون.', 'Body cells produce carbon dioxide.'],
['كيمياء', 'أي مادة موصلة للكهرباء؟', ['النحاس', 'البلاستيك', 'الخشب الجاف'], 'Which material conducts electricity?', ['Copper', 'Plastic', 'Dry wood'], 'الفلزات مثل النحاس موصلة جيدة.', 'Metals such as copper are good conductors.'],
['كيمياء', 'أصغر جزء من العنصر يحمل صفاته', ['الذرة', 'الخلية', 'الحبيبة'], 'The smallest unit of an element is the', ['Atom', 'Cell', 'Grain'], 'العنصر مكون من ذرات من النوع نفسه.', 'An element is made of one kind of atom.'],
['فيزياء', 'ما الذي يجذبه المغناطيس؟', ['مسمار حديد', 'ملعقة خشب', 'ورقة'], 'What does a magnet attract?', ['An iron nail', 'A wooden spoon', 'Paper'], 'المغناطيس يجذب الحديد.', 'Magnets attract iron.'],
['فيزياء', 'القوة التي تسحب الأشياء نحو الأرض', ['الجاذبية', 'الاحتكاك', 'المغناطيسية'], 'The force that pulls things to the ground is', ['Gravity', 'Friction', 'Magnetism'], 'الأرض تجذب كل جسم نحوها.', 'The Earth pulls every object towards it.'],
['فيزياء', 'ماذا يساعد السيارة على التوقف؟', ['الاحتكاك', 'الضوء', 'الصوت'], 'What helps a car stop?', ['Friction', 'Light', 'Sound'], 'الاحتكاك في المكابح والعجلات يبطئ السيارة.', 'Friction in the brakes and tyres slows the car.'],
['فيزياء', 'أيهما أسرع؟', ['الضوء', 'الصوت', 'السيارة'], 'Which is fastest?', ['Light', 'Sound', 'A car'], 'لذلك نرى البرق قبل أن نسمع الرعد.', 'That is why we see lightning before we hear thunder.'],
['فيزياء', 'يتكون الظل عندما', ['يحجب جسم معتم الضوء', 'يمر الضوء من الزجاج', 'ينطفئ الضوء'], 'A shadow forms when', ['An opaque object blocks light', 'Light passes through glass', 'The light is off'], 'الجسم المعتم لا يمرر الضوء.', 'An opaque object does not let light through.'],
['فيزياء', 'لماذا نضع حزام الأمان؟', ['لأن الجسم يستمر بالحركة عند التوقف المفاجئ', 'ليزيد سرعة السيارة', 'ليقلل وزننا'], 'Why do we wear a seat belt?', ['The body keeps moving in a sudden stop', 'To make the car faster', 'To weigh less'], 'هذا هو القصور الذاتي.', 'This is inertia.'],
['فيزياء', 'أي جسم يطفو على الماء غالباً؟', ['قطعة خشب', 'حجر', 'مفتاح'], 'Which usually floats on water?', ['A piece of wood', 'A stone', 'A key'], 'كثافة معظم الخشب أقل من كثافة الماء.', 'Most wood is less dense than water.'],
['فيزياء', 'الصوت ينتج عن', ['اهتزاز الأجسام', 'ثبات الأجسام', 'الظلام'], 'Sound is made by', ['Vibrating objects', 'Still objects', 'Darkness'], 'عندما يهتز الجسم يهتز الهواء حوله.', 'A vibrating object makes the air vibrate.'],
['فيزياء', 'لكي يضيء المصباح يجب أن تكون الدارة', ['مغلقة', 'مفتوحة', 'بلا بطارية'], 'For a bulb to light, the circuit must be', ['Closed', 'Open', 'Without a battery'], 'التيار يحتاج مساراً مغلقاً.', 'Current needs a closed path.'],
['فيزياء', 'أداة قياس درجة الحرارة', ['ميزان الحرارة', 'المسطرة', 'الساعة'], 'Which tool measures temperature?', ['A thermometer', 'A ruler', 'A clock'], 'المسطرة للطول والساعة للزمن.', 'A ruler measures length and a clock measures time.'],
['فيزياء', 'اللون الذي يعني «قف» على الإشارة', ['الأحمر', 'الأخضر', 'الأصفر'], 'Which traffic light means stop?', ['Red', 'Green', 'Yellow'], 'الأحمر قف، والأصفر استعد، والأخضر انطلق.', 'Red is stop, yellow is get ready, green is go.'],
['فيزياء', 'من أين نحصل على الطاقة الشمسية؟', ['من ضوء الشمس', 'من الرياح', 'من النفط'], 'Solar energy comes from', ['Sunlight', 'Wind', 'Oil'], 'الخلايا الشمسية تحول الضوء إلى كهرباء.', 'Solar cells turn light into electricity.'],
['أحياء', 'ما العضو الذي يضخ الدم؟', ['القلب', 'الرئة', 'المعدة'], 'Which organ pumps blood?', ['The heart', 'The lungs', 'The stomach'], 'القلب عضلة تضخ الدم لكل الجسم.', 'The heart is a muscle that pumps blood around the body.'],
['أحياء', 'بماذا نتنفس؟', ['الرئتين', 'الكليتين', 'الكبد'], 'What do we breathe with?', ['The lungs', 'The kidneys', 'The liver'], 'في الرئتين يدخل الأكسجين إلى الدم.', 'In the lungs oxygen enters the blood.'],
['أحياء', 'كيف يصنع النبات غذاءه؟', ['بالبناء الضوئي', 'بالصيد', 'بالنوم'], 'How do plants make food?', ['Photosynthesis', 'Hunting', 'Sleeping'], 'يستخدم الضوء والماء وثاني أكسيد الكربون.', 'They use light, water and carbon dioxide.'],
['أحياء', 'أي جزء من النبات يمتص الماء؟', ['الجذر', 'الزهرة', 'الثمرة'], 'Which part of a plant takes in water?', ['The root', 'The flower', 'The fruit'], 'الجذور تمتص الماء والأملاح من التربة.', 'Roots take water and minerals from the soil.'],
['أحياء', 'أي حيوان من الثدييات؟', ['الحوت', 'السمكة الذهبية', 'الضفدع'], 'Which animal is a mammal?', ['The whale', 'The goldfish', 'The frog'], 'الحوت يتنفس الهواء ويرضع صغاره.', 'Whales breathe air and feed their young milk.'],
['أحياء', 'كم حاسة رئيسية عند الإنسان؟', ['خمس', 'ثلاث', 'سبع'], 'How many main senses do humans have?', ['Five', 'Three', 'Seven'], 'البصر والسمع والشم والتذوق واللمس.', 'Sight, hearing, smell, taste and touch.'],
['أحياء', 'أي غذاء يقوي العظام؟', ['الحليب', 'المشروب الغازي', 'السكاكر'], 'Which food helps build strong bones?', ['Milk', 'Soft drinks', 'Sweets'], 'الحليب غني بالكالسيوم.', 'Milk is rich in calcium.'],
['أحياء', 'متى يجب أن نغسل أيدينا؟', ['قبل الأكل وبعد الحمام', 'مرة في الأسبوع', 'فقط إذا بانت وسخة'], 'When should we wash our hands?', ['Before eating and after the toilet', 'Once a week', 'Only if they look dirty'], 'الجراثيم لا ترى بالعين.', 'Germs cannot be seen.'],
['أحياء', 'ما وحدة بناء الكائن الحي؟', ['الخلية', 'الذرة', 'العضلة'], 'What is the basic unit of living things?', ['The cell', 'The atom', 'The muscle'], 'كل الكائنات الحية مكونة من خلايا.', 'All living things are made of cells.'],
['أحياء', 'تتحول اليرقة إلى فراشة بعد مرحلة', ['الشرنقة', 'البذرة', 'الجنين'], 'A caterpillar becomes a butterfly after the', ['Chrysalis stage', 'Seed stage', 'Embryo stage'], 'الدورة: بيضة ثم يرقة ثم شرنقة ثم فراشة.', 'Egg, caterpillar, chrysalis, butterfly.'],
['أحياء', 'العضو المسؤول عن التفكير', ['الدماغ', 'القلب', 'المعدة'], 'Which organ do we think with?', ['The brain', 'The heart', 'The stomach'], 'الدماغ يتحكم بالجسم ويحفظ الذكريات.', 'The brain controls the body and stores memories.'],
['أحياء', 'أي غاز يطلقه النبات في البناء الضوئي؟', ['الأكسجين', 'ثاني أكسيد الكربون', 'النيتروجين'], 'Which gas do plants release in photosynthesis?', ['Oxygen', 'Carbon dioxide', 'Nitrogen'], 'لذلك الأشجار مهمة للهواء.', 'This is why trees matter for our air.'],
['أرض', 'ما أقرب نجم إلى الأرض؟', ['الشمس', 'القمر', 'المريخ'], 'What is the closest star to Earth?', ['The Sun', 'The Moon', 'Mars'], 'القمر ليس نجماً، والمريخ كوكب.', 'The Moon is not a star, and Mars is a planet.'],
['أرض', 'يحدث الليل والنهار بسبب', ['دوران الأرض حول نفسها', 'دوران الأرض حول الشمس', 'حركة الغيوم'], 'Day and night happen because', ['The Earth spins on its axis', 'The Earth orbits the Sun', 'Clouds move'], 'تدور الأرض حول نفسها مرة كل 24 ساعة تقريباً.', 'The Earth spins about once every 24 hours.'],
['أرض', 'أخفض منطقة يابسة على سطح الأرض', ['شاطئ البحر الميت', 'وادي رم', 'العقبة'], 'The lowest land on Earth is', ['The Dead Sea shore', 'Wadi Rum', 'Aqaba'], 'البحر الميت أخفض من مستوى البحر بأكثر من 400 متر.', 'The Dead Sea is over 400 m below sea level.'],
['أرض', 'لماذا نطفو بسهولة في البحر الميت؟', ['لأن ملوحته عالية', 'لأنه ضحل', 'لأنه بارد'], 'Why do we float easily in the Dead Sea?', ['It is very salty', 'It is shallow', 'It is cold'], 'الملح يزيد كثافة الماء.', 'Salt makes the water denser.'],
['أرض', 'ينزل المطر من', ['الغيوم', 'القمر', 'الجبال'], 'Rain falls from', ['Clouds', 'The Moon', 'Mountains'], 'يتكاثف بخار الماء في الغيوم ثم يهطل.', 'Water vapour condenses into clouds and falls.'],
['أرض', 'كم كوكباً في المجموعة الشمسية؟', ['ثمانية', 'تسعة', 'سبعة'], 'How many planets are in the solar system?', ['Eight', 'Nine', 'Seven'], 'بلوتو يعد كوكباً قزماً منذ 2006.', 'Pluto has been classed as a dwarf planet since 2006.'],
['أرض', 'ماذا يدور حول الأرض؟', ['القمر', 'الشمس', 'المشتري'], 'What orbits the Earth?', ['The Moon', 'The Sun', 'Jupiter'], 'القمر تابع طبيعي للأرض.', 'The Moon is the Earth’s natural satellite.'],
['أرض', 'أكثر ما يغطي سطح الأرض', ['الماء', 'اليابسة', 'الغابات'], 'What covers most of the Earth?', ['Water', 'Land', 'Forests'], 'الماء يغطي نحو 71% من السطح.', 'Water covers about 71% of the surface.'],
['أرض', 'ما الذي يسبب الرياح؟', ['اختلاف تسخين الهواء', 'دوران المراوح', 'حركة السيارات'], 'What causes wind?', ['Uneven heating of the air', 'Turning fans', 'Moving cars'], 'الهواء الدافئ يصعد ويحل محله هواء أبرد.', 'Warm air rises and cooler air moves in.'],
['أرض', 'بقايا كائنات قديمة محفوظة في الصخور', ['الأحافير', 'البلورات', 'الرمال'], 'Remains of ancient life kept in rocks are', ['Fossils', 'Crystals', 'Sand'], 'تساعدنا على معرفة تاريخ الأرض.', 'They tell us about the Earth’s past.'],
['أرض', 'كيف نحافظ على الماء؟', ['نغلق الحنفية عند عدم الحاجة', 'نغسل السيارة بالخرطوم دائماً', 'نترك التسريب'], 'How can we save water?', ['Turn off the tap when not needed', 'Always wash cars with a hose', 'Ignore leaks'], 'الأردن من أفقر دول العالم بالمياه.', 'Jordan is one of the world’s most water-scarce countries.'],
['أرض', 'اهتزاز مفاجئ في القشرة الأرضية', ['الزلزال', 'المد', 'الخسوف'], 'A sudden shaking of the Earth’s crust is an', ['Earthquake', 'Tide', 'Eclipse'], 'يحدث عند تحرك الصخور على الصدوع.', 'It happens when rocks move along faults.']
];
const NAMES = { 'كيمياء': 'Chemistry', 'فيزياء': 'Physics', 'أحياء': 'Biology', 'أرض': 'Earth science' };
const GAP = 120000; /* دقيقتان على الأقل بين سؤالين حتى لا تزعج */

export function createScienceQ({ UI, S, L, save, sfx }) {
  let last = -GAP;
  return function ask() {
    if (UI.open || performance.now() - last < GAP) return;
    last = performance.now();
    const st = S.sq || (S.sq = { seen: [], asked: 0, right: 0 });
    let free = Q.map((_, i) => i).filter((i) => !st.seen.includes(i)); if (!free.length) { st.seen = []; free = Q.map((_, i) => i); }
    const i = free[Math.random() * free.length | 0], [sub, qa, oa, qe, oe, xa, xe] = Q[i], ar = S.lang === 'ar', opts = ar ? oa : oe;
    const order = [0, 1, 2].sort(() => Math.random() - 0.5);
    st.seen.push(i); st.asked++; save();
    UI.panel(L('سؤال علوم', 'Science question') + ' · ' + (ar ? sub : NAMES[sub]), (el, close) => {
      el.innerHTML = '<p class="qq">' + (ar ? qa : qe) + '</p>' + order.map((k) => '<button class="btn wide" data-o="' + k + '">' + opts[k] + '</button>').join('') + '<div data-res></div>';
      el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => {
        const ok = b.dataset.o === '0'; if (ok) { st.right++; S.coins += 5; } save(); sfx(ok ? 'ok' : 'bad');
        el.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (x.dataset.o === '0') x.classList.add('pri'); });
        el.querySelector('[data-res]').innerHTML = '<p class="qq">' + (ok ? L('صح، +5 عملات. ', 'Correct, +5 coins. ') : L('الجواب الصحيح باللون المميز. ', 'The highlighted answer is correct. ')) + (ar ? xa : xe) + '</p><button class="btn pri wide" data-go>' + L('تابع اللعب', 'Keep playing') + '</button>';
        el.querySelector('[data-go]').onclick = close;
      }));
    });
  };
}
