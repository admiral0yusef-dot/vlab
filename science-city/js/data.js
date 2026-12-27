/* بيانات اللعبة. الخريطة من OpenStreetMap (© المساهمون في OpenStreetMap، ODbL) بمقياس 1:2. */
import { META } from './amman.js';
export const geo = (lat, lon) => [(lon - 35.91) * 47244, -(lat - 31.98) * 55450];
const P = (id, ar, en, lat, lon) => { const [x, z] = geo(lat, lon); return { id, ar, en, x, z }; };
export const AREAS = [
  P('c1', 'الدوار الأول', '1st Circle', 31.95071, 35.92299), P('c2', 'الدوار الثاني', '2nd Circle', 31.95155, 35.91568), P('c3', 'الدوار الثالث', '3rd Circle', 31.95399, 35.91067), P('c4', 'الدوار الرابع', '4th Circle', 31.95599, 35.89623), P('c5', 'الدوار الخامس', '5th Circle', 31.9596, 35.8848), P('c6', 'الدوار السادس', '6th Circle', 31.9606, 35.8703), P('c7', 'الدوار السابع', '7th Circle', 31.9588, 35.8580), P('c8', 'الدوار الثامن', '8th Circle', 31.95663, 35.8472),
  P('mecca', 'شارع مكة', 'Mecca Street', 31.97457, 35.86542), P('madina', 'شارع المدينة المنورة', 'Madina St.', 31.9850, 35.8680), P('gardens', 'شارع الجاردنز', 'Gardens Street', 31.99109, 35.86829), P('unist', 'شارع الملكة رانيا', 'Queen Rania Street', 31.9990, 35.8830), P('uj', 'الجامعة الأردنية', 'University of Jordan', 32.0125, 35.8735),
  P('abdoun', 'دوار عبدون', 'Abdoun Circle', 31.94886, 35.89253), P('sweifieh', 'الصويفية', 'Sweifieh', 31.9573, 35.8608), P('shmeisani', 'الشميساني', 'Shmeisani', 31.9700, 35.9010), P('dakhliya', 'دوار الداخلية', 'Interior Circle', 31.9729, 35.9095), P('weibdeh', 'جبل اللويبدة', 'Jabal Al-Weibdeh', 31.9580, 35.9200), P('jabal', 'شارع الرينبو', 'Rainbow Street', 31.9495, 35.9287), P('balad', 'وسط البلد', 'Downtown', 31.9505, 35.9340), P('ashrafieh', 'الأشرفية', 'Ashrafieh', 31.93835, 35.9332),
  P('theatre', 'المدرج الروماني', 'Roman Theatre', 31.9522, 35.9390), P('citadel', 'جبل القلعة', 'Citadel Hill', 31.9546, 35.9345), P('boulevard', 'البوليفارد', 'Boulevard', 31.9651, 35.9052), P('sports', 'المدينة الرياضية', 'Sports City', 31.9853, 35.8982), P('marka', 'ماركا', 'Marka', 31.9725, 35.9720), P('tabarbour', 'طبربور', 'Tabarbour', 32.0010, 35.9360), P('jubeiha', 'الجبيهة', 'Jubeiha', 32.0230, 35.8690), P('khalda', 'خلدا', 'Khalda', 31.9947, 35.8303), P('sweileh', 'صويلح', 'Sweileh', 32.0239, 35.8422), P('tlaa', 'تلاع العلي', 'Tlaa Al-Ali', 31.9890, 35.8570), P('hparks', 'حدائق الحسين', 'King Hussein Park', 31.9842, 35.8265), P('jara', 'سوق جارا', 'Souk Jara', 31.94939, 35.93032), P('mahatta', 'المحطة', 'Al-Mahatta', 31.9668, 35.9632)
];
export const area = (id) => AREAS.find((a) => a.id === id);
export const CHARS = [
  { ar: 'عالم كيمياء', en: 'Chemist', coat: 0xf4f6f8, shirt: 0x2563eb, skin: 0xd9a071, hair: 0x1f1714, style: 'short', gear: 'flask' },
  { ar: 'عالمة فيزياء', en: 'Physicist', coat: 0xf4f6f8, shirt: 0x7c3aed, skin: 0xe3b08a, hair: 0x2b1a12, style: 'long', gear: 'glasses' },
  { ar: 'عالمة أحياء', en: 'Biologist', coat: 0xf4f6f8, shirt: 0x0f766e, skin: 0xdba67c, hair: 0x0e7490, style: 'hijab', gear: 'bag' },
  { ar: 'مهندس طاقة', en: 'Energy engineer', coat: 0xf59e0b, shirt: 0x1e3a8a, skin: 0xc88c60, hair: 0x14100e, style: 'helmet', gear: 'tool' },
  { ar: 'عالم جيولوجيا', en: 'Geologist', coat: 0x6b7a3a, shirt: 0x7c5c3b, skin: 0xbd8256, hair: 0x241a14, style: 'beard', gear: 'bag' },
  { ar: 'عالمة استكشاف', en: 'Explorer', coat: 0x9a6b3f, shirt: 0x334155, skin: 0xe0ab83, hair: 0x7c2d12, style: 'hijab', gear: 'bag' },
  { ar: 'مهندس روبوتات', en: 'Robotics engineer', coat: 0x334155, shirt: 0x0ea5e9, skin: 0xd59b6d, hair: 0x111827, style: 'short', gear: 'glasses' },
  { ar: 'باحثة بيئية', en: 'Environment researcher', coat: 0x3f8f5a, shirt: 0xf1f5f9, skin: 0xcf9467, hair: 0x3b2418, style: 'long', gear: 'bag' },
  { ar: 'الأستاذ يوسف', en: 'Mr. Yousef', coat: 0x25262c, shirt: 0xf8fafc, skin: 0xf2c4a0, hair: 0x3a2a20, style: 'short', gear: 'none', suit: true, face: 'img/yousef-face.webp', card: 'img/yousef-card.webp' }
];
export const COATS = [null, 0xf4f6f8, 0x1d4ed8, 0x0f766e, 0x7e22ce, 0x111827, 0xbe123c];
export const CARS = [
  { id: 'sedan', ar: 'سيدان', en: 'Sedan', price: 0, top: 28, acc: 9, type: 'sedan' },
  { id: 'suv', ar: 'SUV عائلية', en: 'Family SUV', price: 150, top: 29, acc: 9.5, type: 'suv' },
  { id: 'ev', ar: 'كهربائية', en: 'Electric', price: 300, top: 33, acc: 13, type: 'ev' },
  { id: 'x4', ar: 'دفع رباعي', en: '4x4', price: 350, top: 30, acc: 11, type: 'x4' },
  { id: 'sport', ar: 'رياضية', en: 'Sports', price: 600, top: 42, acc: 15, type: 'sport', req: 'phys' },
  { id: 'lab', ar: 'مختبر متنقل', en: 'Mobile lab', price: 500, top: 27, acc: 8, type: 'van', req: 'chem' },
  { id: 'explore', ar: 'مركبة استكشاف', en: 'Explorer rover', price: 450, top: 31, acc: 11, type: 'rover', req: 'earth' },
  { id: 'rescue', ar: 'إنقاذ علمي', en: 'Science rescue', price: 550, top: 34, acc: 12, type: 'rescue', req: 'bio' },
  { id: 'hatch', ar: 'هاتشباك صغيرة', en: 'City hatchback', price: 80, top: 27, acc: 10.5, type: 'hatch' },
  { id: 'evx', ar: 'كروس أوفر كهربائية', en: 'Electric crossover', price: 320, top: 34, acc: 13, type: 'evx' },
  { id: 'lux', ar: 'سيدان فاخرة', en: 'Luxury sedan', price: 500, top: 40, acc: 12, type: 'lux' },
  { id: 'box4', ar: 'جيب مربع فاخر', en: 'Boxy luxury 4x4', price: 650, top: 31, acc: 10, type: 'box4' },
  { id: 'bigsuv', ar: 'SUV أمريكية كبيرة', en: 'Full-size SUV', price: 450, top: 32, acc: 10, type: 'bigsuv' },
  { id: 'evpick', ar: 'بيك أب كهربائي', en: 'Electric pickup', price: 600, top: 35, acc: 14, type: 'evpick' },
  { id: 'muscle', ar: 'كوبيه أمريكية', en: 'Muscle coupe', price: 700, top: 44, acc: 15, type: 'muscle' },
  { id: 'super', ar: 'سوبر كار', en: 'Supercar', price: 1200, top: 55, acc: 20, type: 'super' }
];
export const PAINTS = [0x1d4ed8, 0xf1f5f9, 0xb91c1c, 0x111827, 0x0f766e, 0xf59e0b, 0x7c3aed, 0x94a3b8];
export const NPCS = [
  { id: 'rana', ar: 'د. رنا — كيميائية', en: 'Dr. Rana — chemist', char: 2, at: 'hq', say: [['أهلاً بك في Science City! ابدأ من لوحة المهام: عندنا مشكلة في مختبر الكيمياء قرب الجامعة.', 'Welcome to Science City! Start at the mission board: there is a problem at the chemistry lab near the university.'], ['الكاشف لا يغيّر المادة التي تبحث عنها، بل يكشف طبيعة المحلول بلونه.', 'An indicator does not look for a substance; its colour reveals whether a solution is acidic or basic.']] },
  { id: 'sami', ar: 'م. سامي — مهندس طاقة', en: 'Eng. Sami — energy', char: 3, at: 'sports', say: [['في التوالي التيار واحد، وفي التوازي الجهد واحد. احفظها وستنقذ أي محطة.', 'In series the current is the same; in parallel the voltage is the same.'], ['طاقة الشمس في الأردن ممتازة: أكثر من 300 يوم مشمس في السنة.', 'Jordan has excellent solar energy: around 300 sunny days a year.']] },
  { id: 'abu', ar: 'أبو محمد — سائق تاكسي', en: 'Abu Mohammad — taxi driver', char: 0, model: 'abu', at: 'balad', say: [['من وسط البلد إلى المدرج خمس دقائق مشياً. وقف على الإشارة الحمراء يا دكتور!', 'The theatre is five minutes away on foot. And stop at red lights, doctor!'], ['سمعت عن ذرّات ذهبية مخبأة في المدينة… عشرون ذرّة!', 'I heard there are golden atoms hidden in the city… twenty of them!']] },
  { id: 'lina', ar: 'لينا — طالبة جامعية', en: 'Lina — university student', char: 7, at: 'uj', say: [['المجهر الضوئي يريني النواة والبلاستيدات، أما الرايبوسومات فتحتاج مجهراً إلكترونياً.', 'A light microscope shows nuclei and chloroplasts; ribosomes need an electron microscope.']] },
  { id: 'omar', ar: 'أستاذ عمر — جيولوجي', en: 'Mr. Omar — geologist', char: 4, at: 'khalda', say: [['حجر بيوت عمّان في معظمه حجر جيري: صخر رسوبي يفور إذا وضعت عليه حمضاً.', 'Much of Amman\'s building stone is limestone: a sedimentary rock that fizzes with acid.']] },
  { id: 'hind', ar: 'هند — مرشدة المدرج', en: 'Hind — theatre guide', char: 5, at: 'theatre', say: [['بُني المدرج الروماني في القرن الثاني الميلادي، وتصميمه نصف الدائري يوصل الصوت إلى المقاعد العليا.', 'The Roman Theatre dates to the 2nd century; its half-circle shape carries sound to the top seats.']] },
  { id: 'zaid', ar: 'زيد — الرجل الذي يعدّ النجوم', en: 'Zaid — the star counter', char: 6, at: 'citadel', say: [['تعال ليلاً! من القلعة أعدّ النجوم… الضوء الذي تراه الآن غادر نجمه منذ سنين.', 'Come at night! The starlight you see left its star years ago.']] }
];
/* المهمات الرئيسية (فصول القصة) */
export const MISSIONS = [
  { id: 'chem', ch: ['الفصل 1: أسرار عمّان', 'Chapter 1: Secrets of Amman'], icon: '⚗️', sub: 'chem', xp: 200, coins: 150, lab: 'chem', npc: ['د. ليث', 'Dr. Laith'], exp: '7|chem 7|الكشف عن الحموض والقواعد بالكواشف',
    title: ['لغز القوارير الثلاث', 'The three-bottle mystery'], story: ['سقطت البطاقات عن ثلاث قوارير في مختبر الكيمياء، وهناك دورق فضلات حمضية يجب معادلته قبل التخلص منه.', 'Three bottles lost their labels at the chemistry lab, and a flask of acidic waste must be neutralised before disposal.'], goals: [['قد السيارة إلى مختبر الكيمياء قرب الجامعة', 'Drive to the chemistry lab near the university'], ['ادخل وتحدّث مع د. ليث', 'Go in and talk to Dr. Laith'], ['اكشف هوية القوارير وعادل الفضلات الحمضية', 'Identify the bottles and neutralise the acid waste']] },
  { id: 'phys', ch: ['الفصل 2: الطاقة المفقودة', 'Chapter 2: The missing power'], icon: '⚡', sub: 'phys', xp: 250, coins: 180, lab: 'phys', npc: ['م. سامي', 'Eng. Sami'], exp: '7|phys 7|دوائر التوالي والتوازي',
    title: ['إنقاذ محطة الطاقة', 'Save the power station'], story: ['توقفت مضخة المياه في محطة ماركا. الدارة مقطوعة والمقاومات غير مناسبة.', 'The water pump at the Marka station stopped. The circuit is broken and the resistors are wrong.'], goals: [['توجّه إلى محطة الطاقة في ماركا', 'Go to the Marka power station'], ['تحدّث مع م. سامي', 'Talk to Eng. Sami'], ['ابنِ الدارة بالتيار المطلوب', 'Build the circuit with the required current']] },
  { id: 'bio', ch: ['الفصل 3: لغز المياه', 'Chapter 3: The water puzzle'], icon: '🔬', sub: 'bio', xp: 250, coins: 180, lab: 'bio', npc: ['د. سلمى', 'Dr. Salma'], exp: '7|bio 7|المجهر: خلية نباتية',
    title: ['سر المختبر البيولوجي', 'The secret of the bio lab'], story: ['في عينة من خزان مياه خلايا مجهولة. هل هي نباتية أم حيوانية؟', 'A water-tank sample holds unknown cells. Plant or animal?'], goals: [['اذهب إلى مركز الأبحاث في تلاع العلي', 'Go to the research centre in Tlaa Al-Ali'], ['تحدّث مع د. سلمى', 'Talk to Dr. Salma'], ['افحص العينة بالمجهر وحدّد العضيات', 'Examine the sample and identify organelles']] },
  { id: 'earth', ch: ['الفصل 4: أسرار الصخور', 'Chapter 4: Secrets of the rocks'], icon: '🪨', sub: 'earth', xp: 250, coins: 180, lab: 'earth', npc: ['أستاذ عمر', 'Mr. Omar'], exp: '10|earth 10|تعرّف الصخور',
    title: ['سر الصخور الأردنية', 'Jordanian rocks'], story: ['وصلت ست عينات مختلطة. يجب جمعها وتصنيفها قبل إغلاق المتحف.', 'Six samples got mixed up. Collect and classify them before the museum closes.'], goals: [['توجّه إلى الموقع الجيولوجي في خلدا', 'Go to the geology site in Khalda'], ['تحدّث مع أستاذ عمر', 'Talk to Mr. Omar'], ['افحص العينات وصنّفها', 'Test and classify the samples']] },
  { id: 'sea', ch: ['الفصل 5: أسرار البحر الميت', 'Chapter 5: Dead Sea secrets'], icon: '🌊', sub: 'chem', xp: 300, coins: 220, lab: 'sea', npc: ['د. رنا', 'Dr. Rana'], exp: '9|phys 9|الطفو — نموذج محلي تفاعلي', need: 2,
    title: ['مشروع البحر الميت', 'The Dead Sea project'], story: ['لماذا يطفو الإنسان في البحر الميت؟ أثبت ذلك بالأرقام.', 'Why do people float in the Dead Sea? Prove it with numbers.'], goals: [['اذهب إلى بوابة البحر الميت عند الدوار السابع', 'Go to the Dead Sea gate at the 7th Circle'], ['تحدّث مع د. رنا', 'Talk to Dr. Rana'], ['اضبط الملوحة وتوقّع الطفو', 'Set the salinity and predict flotation']] }
];
export const PLACES = {
  hq: { ar: 'مقر Science City', en: 'Science City HQ', x: META.places.hq[0], z: META.places.hq[1], color: 0x38bdf8, icon: '🏛️' },
  chem: { ar: 'مختبر الكيمياء', en: 'Chemistry lab', x: META.places.chem[0], z: META.places.chem[1], color: 0x22c55e, icon: '⚗️' },
  phys: { ar: 'محطة طاقة ماركا', en: 'Marka power station', x: META.places.phys[0], z: META.places.phys[1], color: 0xf59e0b, icon: '⚡' },
  bio: { ar: 'مركز الأبحاث الحيوية', en: 'Bio research centre', x: META.places.bio[0], z: META.places.bio[1], color: 0xa855f7, icon: '🔬' },
  earth: { ar: 'الموقع الجيولوجي', en: 'Geology site', x: META.places.earth[0], z: META.places.earth[1], color: 0xb45309, icon: '🪨' },
  sea: { ar: 'بوابة البحر الميت', en: 'Dead Sea gate', x: META.places.sea[0], z: META.places.sea[1], color: 0x06b6d4, icon: '🌊' }
};
