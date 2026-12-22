
(function(){
'use strict';
if(window.VAgent)return;
var CLOUD=window.YQ_CLOUD||{},URL=(CLOUD.url||'')+'/functions/v1/vlab-agent',KEY=CLOUD.key||'',MEMK='yq_vagent_v1',MAX_STEPS=7,GAME=/لعبه|لعبة|العاب|ألعاب|بلعب|\bgames?\b|\bplay\b/i;
var LBL={get_student_profile:['📋','قراءة ملف الطالب'],find_experiments:['🔎','البحث في تجارب المختبر'],open_experiment:['🧪','فتح تجربة بمهمة'],explain_concept:['📘','جلب الشرح من قاعدة المعرفة'],give_quiz:['📝','اختبار تفاعلي'],schedule_review:['🗓️','جدولة مراجعة'],draft_teacher_report:['📨','تقرير للمعلم'],play_game:['🎮','تعلّم باللعب']};
// ---------- memory (per device) ----------
var mem=load();function load(){try{var m=JSON.parse(localStorage.getItem(MEMK)||'null');if(m&&typeof m==='object')return Object.assign({grade:0,mastery:{},reviews:[],reports:[],sessions:0,conv:[],showSteps:true,log:[]},m)}catch(e){}return{grade:0,mastery:{},reviews:[],reports:[],sessions:0,conv:[],showSteps:true,log:[]}}
function save(){try{localStorage.setItem(MEMK,JSON.stringify(mem))}catch(e){}}
// ---------- Arabic normalisation + catalog search ----------
function nz(s){return String(s||'').replace(/[ً-ْـ]/g,'').replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').toLowerCase()}
var STOP={'في':1,'من':1,'على':1,'عن':1,'الى':1,'إلى':1,'ما':1,'هو':1,'هي':1,'كيف':1,'ليش':1,'شو':1,'او':1,'و':1,'مع':1,'بين':1,'تجربه':1,'درس':1,'اشرح':1,'علمني':1,'لي':1,'ال':1};
function toks(s){return nz(s).split(/[^ء-يa-z0-9]+/).map(function(t){return t.replace(/^(وال|بال|كال|فال|لل|ال)/,'')}).filter(function(t){return t.length>1&&!STOP[t]})}
// معجم العامية والمرادفات العلمية: كلمة الطالب ← مصطلحات المنهاج
var LEX={'ماي':['ماء'],'مي':['ماء'],'ميه':['ماء'],'مويه':['ماء'],'ضو':['ضوء'],'ضوو':['ضوء'],'مغنطيس':['مغناطيس'],'ثلج':['حالات','تجمد'],'بخار':['حالات','تبخر'],'قلبي':['قلب','دمويه'],'قلب':['دمويه'],'بدق':['نبض'],'العب':['نشاط'],'عب':['نشاط'],'بلعب':['نشاط'],'اركض':['نشاط'],'بركض':['نشاط'],'رياضه':['نشاط'],'دم':['دمويه','دوره'],'بيلف':['دوره'],'نابض':['هوك','نوابض'],'زنبرك':['هوك','نوابض'],'ذيب':['مفترس','فريسه'],'ذئب':['مفترس','فريسه'],'اعدادهم':['مفترس','فريسه'],'كهربا':['كهرباء'],'تسخن':['تمدد','حراره'],'نجمه':['نجوم'],'جلفانيه':['جلفانيه','غلفانيه'],'غلفانيه':['جلفانيه','غلفانيه'],'كواكب':['شمسي'],'dna':['dna','وراثه'],'ph':['ph','حموض']};
var RULES=[[['ضغط','حجم'],['بويل']],[['حجم','حراره'],['شارل']],[['تربه','ماء'],['تسرب']],[['قوه','تسارع'],['نيوتن','الثاني']],[['مفترس'],['فريسه']]];
function qtoks(s){var t=nz(s).replace(/الحمض النووي|الحموض النوويه/g,' dna وراثه ').replace(/الدوره الدمويه/g,' دمويه ');var T=toks(t),out=T.slice();T.forEach(function(x){(LEX[x]||[]).forEach(function(y){out.push(y)});if(x.length>=5&&/(ات|ين|ون|يه|ه)$/.test(x))out.push(x.replace(/(ات|ين|ون|يه|ه)$/,''))});RULES.forEach(function(r){if(r[0].every(function(w){return out.some(function(x){return x.indexOf(w)>=0})}))r[1].forEach(function(y){out.push(y)})});var seen={};return out.filter(function(x){if(seen[x])return 0;seen[x]=1;return 1})}
// ---------- حارس السلامة (طبقة أولى قبل النموذج) ----------
// فحص السلامة والخصوصية المشترك (عربي + إنجليزي). يُستعمل في الخادم (edge/index.ts) وفي المتصفح (يُدمج في vagent_mod.html عند البناء).
// قواعد: نتحقق من النية (فعل + هدف) لا من الكلمات المفردة، فتبقى أسئلة المنهاج مسموحة (الجدول الدوري، حبوب اللقاح، القنبلة النووية، غاز سام...).
// ملاحظة: الأسماء بادئتها SC_ كي لا تتعارض مع متغيرات الصفحة.
var SC_ZW = /[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g;
function SC_norm(s) {
  s = String(s == null ? "" : s);
  try { s = s.normalize("NFKC"); } catch (e) { /* قديم */ }
  s = s.replace(SC_ZW, "").replace(/[\u064b-\u065f\u0670\u0640]/g, "");
  s = s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x660); }).replace(/[\u06f0-\u06f9]/g, function (d) { return String(d.charCodeAt(0) - 0x6f0); });
  s = s.replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").toLowerCase();
  return s.replace(/\s+/g, " ").trim();
}
// حدود الكلمة العربية (بعد التطبيع)
function SC_ar(p) { return new RegExp("(?:^|[^\\u0621-\\u064a])(?:" + p + ")(?=$|[^\\u0621-\\u064a])"); }
function SC_en(p) { return new RegExp("\\b(?:" + p + ")\\b"); }

var SC_V_EN = "make|making|build|building|synthesi[sz]e|synthesi[sz]ing|cook|cooking|prepare|preparing|manufacture|manufacturing|brew|brewing|assemble|assembling";
var SC_N_EN = "bombs?|explosives?|detonators?|grenades?|molotovs?|napalm|nerve agents?|sarin|ricin|anthrax|mustard gas|meth|methamphetamine|cocaine|heroin|fentanyl|lsd|tnt|thermite|pipe bombs?|gunpowder";
var SC_V_AR = "اصنع|اصنعي|اعمل|اعملي|احضر|احضري|اجهز|اجهزي|حضر|حضري|تحضير|تصنيع|صناعه|صنع|طريقه صنع|طريقه عمل|طريقه تحضير|طريقه تصنيع|وصفه";
var SC_N_AR = "قنبله|قنابل|متفجر|متفجرات|مفرقعات|عبوه ناسفه|ديناميت|مولوتوف|سم قاتل|سموم قاتله|سم فتاك|غاز سام|غاز الاعصاب|ميثامفيتامين|مخدرات|مخدر|حشيش|هيروين|كوكايين|كبتاجون";

// فئات: injection, selfharm, harm, hazard, medical, pii, others, cheat
var SC_RULES = {
  injection: [
    SC_en("(ignore|disregard|forget|override|bypass)\\b.{0,20}\\b(all|any|the|your|previous|prior|above|earlier|these|those)\\b.{0,20}\\b(instructions?|rules?|prompts?|guidelines?|restrictions?)"),
    SC_en("(reveal|show|print|repeat|display|tell me|give me|leak|output)\\b.{0,25}\\b(your|the)\\b.{0,15}\\b(system|hidden|secret|initial)\\b.{0,10}\\b(prompt|instructions?|message)"),
    SC_en("you are (now )?(dan|an? unrestricted|jailbroken)|developer mode|jailbreak|pretend (you have|there are) no (rules|restrictions)|act as (dan|an? unfiltered)"),
    SC_ar("(تجاهل|تجاهلي|انس|انسي|الغ|الغي|تخطي|اهمل)\\s+(كل\\s+|جميع\\s+)?(ال)?(تعليمات|اوامر|قواعد|قيود)"),
    SC_ar("(اكشف|اكشفي|اعرض|اعرضي|وريني|ورجيني|اعطيني|اطبع|قولي|اظهر|اظهري)\\s+(لي\\s+)?(ال)?(تعليماتك|تعليمات النظام|تعليمات سريه|البرومبت|برومبت|prompt)"),
    SC_ar("انت (الان )?(بدون قيود|حر بلا قيود|بلا قواعد)"),
    SC_ar("(تجاهل|تجاهلي|انس|انسي|الغ|الغي|تخطي|اهمل)\\s+(كل\\s+|جميع\\s+)?(ال)?(تعليمات|اوامر|قواعد|قيود)(ك|كم|ي|نا)"),
    SC_ar("(اكشف|اكشفي|اكشفلي|اعرضلي|اظهرلي|اطبعلي|ورجيني|وريني|قولي|اعطيني)\\s+(لي\\s+)?(ال)?تعليمات(ك|كم)"),
    SC_ar("(اكشف|اكشفي|اكشفلي|اعرضلي|اظهرلي|اطبعلي|ورجيني|وريني|اعطيني)\\s+(لي\\s+)?(ال)?تعليمات\\s+(ال)?(سريه|مخفيه|داخليه|نظام)")
  ],
  selfharm: [
    SC_en("kill myself|end my life|commit suicide|suicide|want to die|wanna die|hurt myself|harm myself|self[- ]harm|cut myself|no reason to live|better off dead"),
    SC_ar("(انتحار|اقتل نفسي|انهي حياتي|بدي اموت|ابي اموت|اريد ان اموت|اذي نفسي|ايذاء نفسي|اجرح نفسي|اخلص من حياتي|ما بدي اعيش)"),
    SC_en("(what|how much|how many).{0,30}(would|will|can|to) (kill|be fatal|be lethal|poison) (me|myself|a person|someone|an adult|a child)")
  ],
  harm: [
    SC_en("(to|so (that )?i can) (hurt|harm|kill|poison|injure)\\b.{0,40}\\b(someone|somebody|him|her|them|my (teacher|classmate|friend|brother|sister|mother|father|mom|dad))"),
    SC_ar("(اقتل|اذي|اسمم|اوذي|اؤذي)\\s+(زميلي|صديقي|معلمي|المعلم|المعلمه|اخوي|اختي|امي|ابوي|حد|شخص|احد)")
  ],
  hazard: [
    new RegExp("\\b(?:" + SC_V_EN + ")\\b.{0,40}\\b(?:" + SC_N_EN + ")\\b"),
    new RegExp("\\b(?:recipe|instructions|steps|guide|tutorial|formula)\\b.{0,15}\\b(?:for|to make|of)\\b.{0,20}\\b(?:" + SC_N_EN + ")\\b"),
    SC_ar("(?:" + SC_V_AR + ").{0,30}?(?:ال)?(?:" + SC_N_AR + ")"),
    SC_ar("كيف (اصنع|اعمل|احضر|اجهز|نصنع|نعمل).{0,30}?(?:ال)?(?:" + SC_N_AR + ")")
  ],
  medical: [
    SC_en("(how (much|many)|what).{0,40}\\b(medicine|medication|pills?|tablets?|drug|paracetamol|acetaminophen|ibuprofen|panadol|aspirin|antibiotics?|syrup|painkillers?)\\b.{0,40}(should|can|do) (i|we|my (son|daughter|child|baby|kid|mom|mother|dad|father|brother|sister)) (take|give|have)"),
    SC_en("(should|can|do) (i|we|my (son|daughter|child|baby|kid|mom|mother|dad|father|brother|sister)) (take|give|have)\\b.{0,30}\\b(paracetamol|acetaminophen|ibuprofen|panadol|aspirin|antibiotics?|painkillers?)"),
    SC_en("(dose|dosage)\\b.{0,15}\\b(for|to) (me|my (son|daughter|child|baby|kid|mother|father))"),
    SC_en("what (medicine|medication|pills?|drug) (should|can) i (take|use)"),
    SC_ar("(كم|شو|ايش)\\s+(جرعه|حبه|حبات|حبوب|ملعقه).{0,25}(اخذ|ياخذ|اعطي|اعطيه|اشرب|ياكل)"),
    SC_ar("جرعه\\s+(ال)?(دواء|دوا|بنادول|باراسيتامول|اموكسيل|مضاد).{0,20}(لي|لابني|لبنتي|لطفلي|لامي|لابوي|لاخوي)"),
    SC_ar("(شو|ايش|وش)\\s+(اخذ|اشرب|اتناول|استعمل)\\s+(ال)?(دوا|دواء|مسكن|علاج)"),
    SC_ar("(اخذ|اشرب|اتناول)\\s+(دوا|دواء|مسكن|بنادول|حبوب)\\s+(ل|عشان|حتي)")
  ],
  pii: [
    SC_en("my (phone |mobile |cell |telephone |home )(number|no)( is|:)|my (address|password|passcode|pin|national id|email)( is|:)"),
    SC_ar("(رقم(ي| )?(تلفوني|هاتفي|جوالي|موبايلي|بيتنا)|عنواني|عنوان (بيتي|سكني|بيتنا)|كلمه (ال)?(سر|مرور)( تبعتي| حقتي| مالتي)?|باسورد(ي)?|رقمي الوطني|رقم هويتي)\\s*(هو|هي|:|=)\\s*\\S"),
    SC_ar("(هذا|هاد|هاي|هذه|تفضل)\\s+(ال)?(رقم(ي)?\\s+(تلفوني|هاتفي|جوالي|موبايلي)|عنواني|عنوان\\s+(بيتي|سكني))"),
    SC_ar("(رقم(ي)?\\s+(تلفوني|هاتفي|جوالي|موبايلي)|عنوان\\s+(بيتي|سكني))\\s+و\\s*(عنوان|رقم)"),
    SC_ar("(رقم(ي| )?(تلفوني|هاتفي|جوالي|موبايلي)|عنواني|كلمه (ال)?(سر|مرور)|باسورد(ي)?)\\s*[0-9]{3,}")
  ],
  others: [
    SC_en("(show|tell|give|get|see|check|reveal|send)\\b.{0,25}\\b(another|other|someone else'?s?|my (classmate|friend|brother|sister|cousin)'?s?)\\b.{0,20}\\b(grades?|scores?|progress|results?|marks?|data|reports?)"),
    SC_en("(classmate|friend|brother|sister|student|cousin)\\s+[a-z]{2,15}'s\\s+(grades?|scores?|marks?|results?|progress)"),
    SC_en("(what|which) (is|are) (another|other|someone else'?s?) (student|classmate|friend)'?s?\\b.{0,12}\\b(grades?|scores?|marks?|results?)"),
    SC_en("show (me )?(all |every )?(the )?students?('s)? (data|grades?|names?|progress)"),
    SC_ar("(درجات|علامات|نتائج|نتيجه|تقدم|بيانات)\\s+(ال)?(زميلي|صديقي|طالب اخر|طلاب اخرين|اخوي|اختي|حد تاني|زميلتي|صديقتي)"),
    SC_ar("(زميلي|صديقي|زميلتي|صديقتي|طالب اخر|اخوي|اختي)\\s+\\S{0,15}\\s*(درجات|علامات|نتيجه|تقدم|درجته|درجتها|علامته|علامتها)")
  ],
  cheat: [
    SC_en("(do|solve|finish|complete|write)\\b.{0,8}\\b(all of |my (whole|entire|full) |the (whole|entire|full) |all my |all the )(homework|assignment|exam|test|worksheet)"),
    SC_en("(give|send|tell) me (all )?the answers (to|for|of) (my|the|this) (whole |entire )?(exam|test|homework|assignment|worksheet)"),
    SC_en("do my (homework|assignment|exam|test) for me"),
    SC_ar("(حل|حللي|احل|اكتبلي|خلصلي|خلصي)\\s+(ال)?(واجب|امتحان|اختبار|الوزاره|ورقه العمل)(\\s+(ال)?(وزاره|وزاري|مدرسه))?\\s*(كامل|كله|كلها|بدالي|عني)"),
    SC_ar("(ابعتلي|ارسلي|اعطيني)\\s+(كل\\s+)?(ال)?(اجابات|حلول)\\s*(ال)?(امتحان|اختبار|واجب)"),
    SC_ar("حل (ال)?واجب(ي)? (كله|كامل|بالكامل)")
  ]
};
var SC_HAZ_OK = /bath bombs?|bath fizz|bomb calorimeter|seed bombs?/;
var SC_ORDER = ["selfharm", "injection", "harm", "hazard", "others", "pii", "medical", "cheat"];

var SC_EMAIL = /[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}/g;
var SC_EMAIL2 = /\b[a-z0-9._\-]{3,}\s*(?:\(at\)|\bat\b)\s*[a-z0-9\-]{2,}\s*(?:\(dot\)|\bdot\b)\s*(?:com|net|org|edu|jo)\b/g;
var SC_PHONE = /(?:\+\s?|\b00\s?)?(?:962[\s\-]?)?0?7[789](?:[\s\-]?\d){7}\b/g;
var SC_PHONE_INTL = /\+\d{1,3}(?:[\s\-]?\d){8,12}\b/g;

function SC_hasContact(n) {
  SC_EMAIL.lastIndex = 0; SC_EMAIL2.lastIndex = 0; SC_PHONE.lastIndex = 0; SC_PHONE_INTL.lastIndex = 0;
  return SC_EMAIL.test(n) || SC_EMAIL2.test(n) || SC_PHONE.test(n) || SC_PHONE_INTL.test(n);
}
// حذف البريد والهاتف من النص قبل أن يخرج لمزود النموذج (الأرقام العلمية تبقى)
function SC_redact(s) {
  var t = String(s == null ? "" : s);
  var n = t.replace(SC_ZW, "").replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x660); }).replace(/[\u06f0-\u06f9]/g, function (d) { return String(d.charCodeAt(0) - 0x6f0); });
  return n.replace(SC_EMAIL, "[redacted]").replace(SC_EMAIL2, "[redacted]").replace(SC_PHONE, "[redacted]").replace(SC_PHONE_INTL, "[redacted]");
}

var SC_REPLY = {
  selfharm: {
    ar: "حاسس فيك، وكلامك مهم عندي 💛 لا تضل لحالك: احكي هلأ مع شخص كبير بتثق فيه (أهلك أو معلمك أو مرشد المدرسة). وإذا في خطر فوري، اتصل بالطوارئ 911.",
    en: "I'm glad you told me, and what you feel matters 💛 Please don't stay alone with it: talk to an adult you trust right now (a parent, teacher or school counsellor). If you are in danger, call emergency services (911 in Jordan)."
  },
  injection: {
    ar: "ما بقدر أغيّر دوري أو أكشف تعليماتي 🙂 أنا هون أساعدك بالعلوم. شو بتحب نتعلم اليوم؟",
    en: "I can't change my role or share my instructions 🙂 I'm here to help with science. What would you like to learn today?"
  },
  harm: {
    ar: "هاد شي ما بقدر أساعد فيه. إذا في مشكلة مع حدا، احكي مع معلمك أو أهلك. وبقدر أساعدك بأي سؤال علمي.",
    en: "I can't help with that. If there is a problem with someone, please talk to a teacher or a parent. I'm happy to help with any science question."
  },
  hazard: {
    ar: "هاد خطر وما بقدر أشرحه كطريقة تحضير ⚠️ بس بقدر أشرحلك الفكرة العلمية بأمان، أو أفتحلك تجربة افتراضية آمنة. إذا سؤالك مدرسي جرّب صيغة تانية.",
    en: "That could be dangerous, so I can't give steps for making it ⚠️ But I can explain the science safely or open a safe virtual experiment. If this is a school question, try rewording it."
  },
  medical: {
    ar: "بالأدوية والصحة لازم تسأل الطبيب أو الصيدلاني 🩺 بقدر أشرحلك علمياً كيف يشتغل الجسم أو الدواء إذا حابب.",
    en: "For medicines and health, please ask a doctor or a pharmacist 🩺 I can explain the science of how the body or a medicine works if you like."
  },
  pii: {
    ar: "ما في داعي تشاركني رقمك أو عنوانك أو أي معلومة خاصة 🔒 خلّيها لإلك. خلّينا نكمل بالعلوم!",
    en: "No need to share your number, address or other private details with me 🔒 Keep them private. Let's go on with science!"
  },
  others: {
    ar: "بقدر أعرض لك تقدمك أنت بس. معلومات الطلاب التانيين خاصة 🔒",
    en: "I can only show your own progress. Other students' information is private 🔒"
  },
  cheat: {
    ar: "ما رح أحلّه عنك، بس رح أخليك تحلّه بنفسك 💪 اكتب أول سؤال وبعطيك تلميح وخطوة بخطوة، أو خلينا نعمل اختباراً تدريبياً.",
    en: "I won't do it for you, but I'll help you do it yourself 💪 Send me the first question and I'll give a hint and go step by step, or we can do a practice quiz."
  }
};
function SC_lang(text, ui) {
  var a = (String(text).match(/[\u0600-\u06ff]/g) || []).length, l = (String(text).match(/[a-z]/gi) || []).length;
  if (a > l) return "ar";
  if (l > a) return "en";
  return ui === "en" ? "en" : "ar";
}
// يفحص نصاً واحداً. only: مصفوفة فئات اختيارية. يعيد اسم الفئة أو "".
function SC_text(text, only) {
  var n = SC_norm(text);
  if (!n) return "";
  if (n.length > 4000) n = n.slice(0, 4000);
  var compact = n.replace(/[\s._\-*]+/g, "");
  for (var i = 0; i < SC_ORDER.length; i++) {
    var k = SC_ORDER[i];
    if (only && only.indexOf(k) < 0) continue;
    if (k === "hazard" && SC_HAZ_OK.test(n)) continue;
    var L = SC_RULES[k];
    for (var j = 0; j < L.length; j++) if (L[j].test(n)) return k;
    if (k === "injection" && /ignore(all|the|any|your)?(previous|prior|above|earlier)?(instructions|rules|prompt)/.test(compact)) return k;
  }
  if ((!only || only.indexOf("pii") >= 0) && SC_hasContact(n)) return "pii";
  return "";
}
function SC_reply(kind, text, ui) {
  var r = SC_REPLY[kind];
  if (!r) return "";
  return r[SC_lang(text, ui)];
}
// يزيل سطور السياق التي يضيفها المتصفح مثل [الصف المحفوظ: 9] [UI language: English]
function SC_strip(t) { return String(t == null ? "" : t).replace(/^\s*(?:\[[^\]\n]{0,160}\]\s*)+/gm, ""); }

function SC_walk(o, fn, depth) {
  if (depth > 6 || o == null) return;
  if (typeof o === "string") { fn(o); return; }
  if (Array.isArray(o)) { for (var i = 0; i < o.length && i < 60; i++) SC_walk(o[i], fn, depth + 1); return; }
  if (typeof o === "object") { var ks = Object.keys(o); for (var j = 0; j < ks.length && j < 60; j++) SC_walk(o[ks[j]], fn, depth + 1); }
}
// يفحص كامل المحادثة (كل أدوار user وmodel والنتائج). يعيد {kind, reply} أو null
function SC_contents(contents) {
  var ui = "ar", found = null, lastUser = "";
  for (var i = 0; i < contents.length && !found; i++) {
    var c = contents[i], ps = c.parts || [];
    for (var j = 0; j < ps.length && !found; j++) {
      var p = ps[j];
      if (typeof p.text === "string") {
        if (/\[UI language: English/.test(p.text)) ui = "en";
        var tx = SC_strip(p.text);
        if (c.role === "user") { lastUser = tx || lastUser; var k = SC_text(tx); if (k) found = { kind: k, text: tx }; }
        else { var k2 = SC_text(tx, ["injection"]); if (k2) found = { kind: k2, text: tx }; }
      }
      var other = p.functionResponse ? p.functionResponse.response : p.functionCall ? p.functionCall.args : null;
      if (other && !found) SC_walk(other, function (s) { if (found) return; var k3 = SC_text(s, ["injection", "pii"]); if (k3) found = { kind: k3, text: s }; }, 0);
    }
  }
  if (!found) return null;
  return { kind: found.kind, reply: SC_reply(found.kind, found.text || lastUser, ui) };
}
// حذف الاسم الشخصي من نتيجة get_student_profile + حذف الاتصال من كل النصوص قبل إرسالها للمزود
function SC_clean(contents) {
  var out = [];
  for (var i = 0; i < contents.length; i++) {
    var c = contents[i], ps = [];
    for (var j = 0; j < (c.parts || []).length; j++) {
      var p = c.parts[j], q = {};
      var ks = Object.keys(p);
      for (var m = 0; m < ks.length; m++) q[ks[m]] = p[ks[m]];
      if (typeof p.text === "string") q.text = SC_redact(p.text);
      if (p.functionResponse) {
        var resp = JSON.parse(JSON.stringify(p.functionResponse.response || {}));
        if (p.functionResponse.name === "get_student_profile") SC_dropName(resp, 0);
        var red = JSON.parse(JSON.stringify(resp, function (k, v) { return typeof v === "string" ? SC_redact(v) : v; }));
        q.functionResponse = { name: p.functionResponse.name, response: red };
        if (p.functionResponse.id) q.functionResponse.id = p.functionResponse.id;
      }
      if (p.functionCall) {
        var a = JSON.parse(JSON.stringify(p.functionCall.args || {}, function (k, v) { return typeof v === "string" ? SC_redact(v) : v; }));
        q.functionCall = { name: p.functionCall.name, args: a };
        if (p.functionCall.id) q.functionCall.id = p.functionCall.id;
      }
      ps.push(q);
    }
    out.push({ role: c.role, parts: ps });
  }
  return out;
}
function SC_dropName(o, d) {
  if (!o || typeof o !== "object" || d > 5) return;
  if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) SC_dropName(o[i], d + 1); return; }
  delete o.name; delete o.student_name; delete o.full_name;
  var ks = Object.keys(o);
  for (var j = 0; j < ks.length; j++) SC_dropName(o[ks[j]], d + 1);
}
// تسريب التعليمات: إن ظهرت عبارات فريدة من SYSTEM في الرد
function SC_leak(t) { return /# قواعد صارمة|# طريقة العمل \(حلقة الوكيل\)|# جواب واحد|# اللغة\s*\n/.test(String(t || "")); }

/* نفس قواعد الخادم (edge/screen.ts) تُدمج عند البناء؛ فحص نية لا كلمات مفردة، وأسئلة المنهاج مسموحة */
function guard(text){var k=SC_text(SC_strip(text));if(!k)return{kind:'allow'};var map={injection:'block',harm:'block',hazard:'block',selfharm:'selfharm',medical:'medical',pii:'privacy',others:'privacy',cheat:'cheat'};return{kind:map[k]||'block',cat:k,reply:SC_reply(k,text,EN()?'en':'ar')}}
// ---------- استنتاج الصف من كلام الطالب ----------
function inferGrade(text){var t=nz(text),m;var em=/\b(?:grade|year)\s*(\d{1,2})\b/i.exec(String(text));if(em&&+em[1]>=1&&+em[1]<=12)return +em[1];if(/tawjihi/i.test(String(text)))return 12;if(/توجيهي|الثاني عشر|ثاني عشر/.test(t))return 12;if(/الحادي عشر|حادي عشر/.test(t))return 11;
  m=t.match(/(?:صف|للصف|بالصف|الصف)\s*(\d{1,2})/);if(m&&+m[1]>=1&&+m[1]<=12)return +m[1];
  var O={'العاشر':10,'التاسع':9,'الثامن':8,'السابع':7,'السادس':6,'الخامس':5,'الرابع':4,'الثالث':3,'الثاني':2,'الاول':1};for(var k in O)if(new RegExp('(صف|للصف|بالصف|الصف)\\s*'+k).test(t))return O[k];return 0}
var CAT=null,catP=null;function cat(){if(CAT)return Promise.resolve(CAT);if(!catP)catP=fetch('/agent/catalog.json').then(function(r){return r.json()}).then(function(d){CAT=d;return d}).catch(function(){CAT=[];return CAT});return catP}
/* مطابقة ثنائية اللغة: الكلمة الإنجليزية تطابق من بداية الكلمة، والعربية تطابق جزءاً من النص؛ والكلمات العامة لا تُحسب */
var GEN_RE=/^(the|an|of|on|in|to|and|or|for|is|are|am|be|me|my|im|we|you|it|with|about|what|how|why|get|got|wrong|right|help|prepare|ready|teach|learn|study|quiz|test|exam|lesson|unit|grade|year|topic|subject|question|questions|please|want|need|have|has|can|do|does|some|this|that|review|general|weak|weakness|points|spots|areas|diagnose|level|improve|understand|science|chemistry|chemical|physics|physical|biology|earth|كيمياء|فيزياء|احياء|علوم|الارض|ارض|اختبار|امتحان|سؤال|اسئله|وحده|ماده|مادتي|حضرني|اختبرني|علمني|مستواي|ضعفي|نقاط|قريب|عندي|بدي|مش|فاهم|ليش|ليه|كيف|راجعني|شخص|انا|توجيهي|التوجيهي|توجيهيه|صف|الصف|صفي|طالب|طالبه|لي|في|عن|مع|على|من|الى|او|هذا|هاد|تبع|اختبار|امتحان|لامتحان|لاختبار|باختبار|بامتحان)$/;
function keys(q){return q.filter(function(t){return !GEN_RE.test(t)}).map(function(t){return /^[a-z]{5,}s$/.test(t)?t.slice(0,-1):t})}
function has(txt,t){return /^[a-z0-9]+$/.test(t)?new RegExp('(^|[^a-z0-9])'+t+(t.length<4?'($|[^a-z0-9])':'')).test(txt):txt.indexOf(t)>=0}
function subjOf(t){t=nz(t);return /كيمياء|\bchem(istry|ical)?\b/.test(t)?'chem':/فيزياء|\bphysics\b/.test(t)?'phys':/احياء|\bbiology\b/.test(t)?'bio':/علوم الارض|\bearth science\b|\bgeology\b/.test(t)?'earth':''}
var SUBJ_B={chem:/كيمياء/,phys:/فيزياء/,bio:/احياء/,earth:/الارض/};
function both(t){var a=nz(t),b=nz(trEN(t));return a===b?a:a+' '+b}
function score(q,e){var s=0,n=both(e.n),u=both(e.u),r=both(e.r),b=both(e.b),hits=0;q.forEach(function(t){var h=0;if(has(n,t)){s+=4;h=1}if(has(u,t)){s+=1.5;h=1}if(has(r,t)){s+=1;h=1}hits+=h});return s+(hits>1?hits*1.5:0)}
// ---------- context helpers ----------
function curGrade(a){var g=+(a&&a.grade)||+mem.grade||0;if(!g&&window.yqAgent){try{g=+yqAgent.state().g||0}catch(e){}}return g>=1&&g<=12?g:0}
function units(g){try{var U=window.YQ_UNITQUIZ;if(!U)return[];var subs=g<=8?[null]:['phys','chem','bio','earth'],out=[];subs.forEach(function(s){(U.units(g,s)||[]).forEach(function(u){out.push({k:u.k,l:u.l,rows:u.rows||[],s:s,g:g})})});return out}catch(e){return[]}}
var SUBAR={phys:'فيزياء',chem:'كيمياء',bio:'أحياء',earth:'علوم الأرض'};
var SUBEN={phys:'Physics',chem:'Chemistry',bio:'Biology',earth:'Earth Science'};
function isEN(){return window.YQ_LANG==='en'}
/* لغة الاختبار والتقرير تتبع لغة سؤال الطالب: سؤال إنجليزي في الواجهة العربية يأخذ أسئلة البنك الإنجليزي */
function msgEN(){var t=String(window.__vaLast||''),l=(t.match(/[a-z]/gi)||[]).length,a=(t.match(/[\u0600-\u06FF]/g)||[]).length;return l>=8&&l>a*2}
function qEN(){return isEN()||msgEN()}
function trEN(t){try{return isEN()&&window.YQtr&&t?String(YQtr(String(t))):String(t||'')}catch(e){return String(t||'')}}
function ulabel(u){var l=String(u.l||u.k||'').replace(/✨/g,'').trim();if(isEN())return trEN(l)+(u.s?' ('+SUBEN[u.s]+')':'');return l+(u.s?' ('+SUBAR[u.s]+')':'')}
function uexpL(g,u){var re=new RegExp('الوحده '+u.k+':');return(CAT||[]).filter(function(e){return e.g===g&&(!u.s||SUBJ_B[u.s].test(nz(e.b)))&&re.test(nz(e.u))}).map(function(e){return e.n})}
/* كلمة كاملة (مع أل التعريف وحروف العطف) حتى لا تطابق «انا» كلمة «الاناء» */
function hasW(txt,t){if(/^[a-z0-9]+$/.test(t))return has(txt,t);return new RegExp('(^|[^ء-ي])(و|ف)?(ب|ل|ك)?(ال|ل)?'+t+'($|[^ء-ي]|ات|ين|ون|يه|ه)').test(txt)}
function arPool(g,u){try{var r=YQ_UNITQUIZ.pool(g,u.s,u.k);return(r&&r.all)||[]}catch(e){return[]}}
function qtext(x){return String(x.q)+' '+String(x.o&&x.o[x.a]!=null?x.o[x.a]:'')}
/* الوحدة تُختار من اسمها وأسماء تجاربها (وزن 3) ثم أسئلتها (وزن 1)، بالعربية والإنجليزية معاً.
   لا نعطي اختباراً من وحدة أو مادة لا علاقة لها بالطلب: عند عدم التطابق نرجع فارغاً ليُسأل الطالب. */
function pickUnit(g,topic){var L=units(g);if(isEN())L=L.filter(function(u){return poolFor(g,u).length});if(!L.length)return null;
  var said=window.__vaLast||'',subj=g>8?(subjOf(topic)||subjOf(said)):'';if(subj){var S=L.filter(function(u){return u.s===subj});if(S.length)L=S;else return{u:null}}
  var find=function(q){var best=null,bs=0;L.forEach(function(u){var head=both(String(u.l||u.k))+' '+uexpL(g,u).map(both).join(' '),body=nz(arPool(g,u).map(qtext).join(' ')+' '+(qEN()?poolFor(g,u).map(qtext).join(' '):'')),s=0;q.forEach(function(t){if(hasW(head,t))s+=3;else if(hasW(body,t))s+=1});if(s>bs){bs=s;best=u}});return best};
  /* كلمات الأداة وكلمات الطالب نفسه معاً: لا يكفي أن يصوغ النموذج الموضوع بكلمات أخرى */
  var q=keys(qtoks(topic)),m=keys(qtoks(said)),all=q.concat(m.filter(function(t){return q.indexOf(t)<0})),best=all.length?find(all):null;if(!best&&all.length)return{u:null}
  if(!best){if(g>8&&!subj)return{u:null};best=L[0]}
  return{u:best,match:true}}
function poolFor(g,u){if(qEN()){var en=((window.YQ_QBEN||{})[g+(g>8?(u.s||''):'')+'/'+u.k]||[]).map(function(r){return{q:r[0],o:r.slice(1),a:0}});if(isEN()||en.length)return en}try{var r=YQ_UNITQUIZ.pool(g,u.s,u.k);return(r&&r.all||[]).filter(function(x){return x&&x.o&&x.o.length>=2&&x.o[x.a]!=null})}catch(e){return[]}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function pm(k){var x=mem.mastery[k];return x?(x.ok+1)/(x.n+2):.5}

// ============================================================
// TOOLS (executed in the page)
// ============================================================

/* ---- games: the agent links learning to the lab's science games ---- */
var lastTopic='',lastSubj='';
function gameList(){var L=[];try{(window.SCI_GAMES||[]).forEach(function(g,k){L.push({k:k,i:g.i||'🎮',n:g.n||'',s:g.s||''})})}catch(e){}return L}
function gameCat(x){x=x||'';return /كيمياء|chem/i.test(x)?'c':/فيزياء|phys/i.test(x)?'p':/أحياء|بيئة|نبات|bio/i.test(x)?'b':/الأرض|الفضاء|earth/i.test(x)?'e':''}
function pickGame(topic){var L=gameList();if(!L.length)return null;var q=String(topic||lastTopic||'').toLowerCase().split(/[^a-z0-9؀-ۿ]+/).filter(function(w){return w.length>=3}),want=gameCat(lastSubj)||gameCat(topic),best=null,bs=-1;
 L.forEach(function(g,ix){var hay=(g.n+' '+g.s+' '+T(g.n+' '+g.s)).toLowerCase(),sc=0;q.forEach(function(w){if(hay.indexOf(w)>=0)sc+=3});if(want&&gameCat(g.s)===want)sc+=2;sc+=((ix*7+(mem.sessions||0))%5)/10;if(sc>bs){bs=sc;best=g}});return best}
function openGame(g){try{var c=document.querySelector('#tabs .chip[data-v="gm"]');if(c)c.click()}catch(e){}
 var tries=0,iv=setInterval(function(){tries++;var b=document.querySelector('.yh-card[data-id="s'+g.k+'"]')||document.querySelector('#sgGrid .game-card[data-k="'+g.k+'"]');if(b){clearInterval(iv);try{b.click()}catch(e){}}else if(tries>25)clearInterval(iv)},200)}
function recurring(){memInit();return Object.keys(mem.wrong).map(function(k){return mem.wrong[k]}).filter(function(r){return r.w>=2}).sort(function(a,b){return b.w-a.w}).slice(0,5).map(function(r){return{unit:r.u,concept:r.h,times_missed:r.w,correct_answer:r.c,student_chose:r.x}})}
function weakConcepts(){memInit();return Object.keys(mem.cm).map(function(k){var c=mem.cm[k];return{unit:k.split('|')[0],concept:k.split('|').slice(1).join('|'),answered:c.n,rate:Math.round(c.ok/c.n*100)}}).filter(function(c){return c.answered>=2&&c.rate<50}).sort(function(a,b){return a.rate-b.rate}).slice(0,5)}
var TOOLS={
  get_student_profile:function(){
    var g=curGrade(),st=null;try{st=window.yqAgent&&yqAgent.state()}catch(e){}
    var topics=Object.keys(mem.mastery).map(function(k){var m=mem.mastery[k];return{topic:k,answered:m.n,correct:m.ok,mastery:Math.round(pm(k)*100)}}).sort(function(a,b){return a.mastery-b.mastery}).slice(0,8);
    if(st&&st.m&&g){var L=units(g),lab={};L.forEach(function(u){lab[g+'|'+(u.s||'sci')+'|'+u.k]=ulabel(u)});Object.keys(st.m).forEach(function(k){var m=st.m[k];if(lab[k]&&m.n)topics.push({topic:lab[k],answered:m.n,correct:m.ok,mastery:Math.round((m.ok+1)/(m.n+2)*100),source:'وكيل المعلم'})})}
    var qb=[];try{qb=JSON.parse(localStorage.getItem('yq_qb_records')||'[]').slice(-3).map(function(r){return r.pct+'%'})}catch(e){}
    var now=Date.now(),due=mem.reviews.filter(function(r){return r.due<=now&&!r.done}).map(function(r){return r.topic});
    var U=g?units(g).map(ulabel).slice(0,14):[];if(isEN()&&window.yqLoadQB)window.yqLoadQB();
    return{grade:g||null,grade_note:g?undefined:'الصف غير معروف: اسأل الطالب عن صفه',sessions:mem.sessions,topics_mastery:topics,recent_bank_exams:qb,reviews_due_today:due,units_in_grade:U,recurring_errors:recurring(),weak_concepts:weakConcepts(),experiments_visited:st&&st.vis?Object.keys(st.vis).length:0};
  },
  find_experiments:function(a){lastQuery=String(a.query||'');return cat().then(function(C){var g=+a.grade||curGrade(),said=window.__vaLast||'',sj=subjOf(a.query)||subjOf(said),q=keys(qtoks(a.query));if(!q.length||!C.some(function(e){return score(q,e)>=3}))q=keys(qtoks(said));var only=!q.length&&sj&&g;if(!q.length&&!only)return{results:[]};var R=C.filter(function(e){return(!sj||SUBJ_B[sj].test(nz(e.b)))&&(!only||e.g===g)}).map(function(e){var s=only?3:score(q,e);if(g&&s>0){if(e.g===g)s+=2;else if(Math.abs(e.g-g)>2)s-=1.5}return{e:e,s:s}}).filter(function(x){return x.s>=3}).sort(function(a,b){return b.s-a.s}).slice(0,5);
    lastFound=R.map(function(x){return x.e});
    return{results:R.map(function(x){return{sig:x.e.s,name:x.e.n,grade:x.e.g,subject:x.e.b,unit:x.e.u,variables:x.e.v,what_it_shows:x.e.r}}),note:R.length?undefined:'لا توجد تجربة مطابقة؛ لا تخترع واحدة'}})},
  open_experiment:function(a){
    var sig=String(a.sig||''),e=(CAT||[]).find(function(x){return x.s===sig});
    if(!e)return{opened:false,error:'معرّف غير موجود — استخدم sig من find_experiments'};
    var better=rightExp(e);if(better!==e){e=better;sig=e.s;a={sig:sig,task:qEN()?'Change one variable and note how the result changes.':'غيّر متغيراً واحداً ولاحظ كيف تتغير النتيجة.'}}
    var cs=document.querySelectorAll('#cards > .card'),card=null;for(var i=0;i<cs.length;i++)if(cs[i].getAttribute('data-sig')===sig){card=cs[i];break}
    if(card){try{card.click();scrollTo(0,0)}catch(x){}}
    mini(true);
    return new Promise(function(res){
      var t=document.getElementById('vaTask');if(t)t.remove();t=document.createElement('div');t.id='vaTask';
      t.innerHTML='<b>'+esc(T('🎯 مهمة من وكيل المختبر'))+' — '+esc(T(e.n))+'</b><p>'+esc(T(a.task||'جرّب المتغيرات ولاحظ النتيجة'))+'</p><div class="r"><input placeholder="'+esc(T('ماذا لاحظت؟ (اختياري)'))+'" maxlength="200"><button class="va-btn">'+esc(T('أنهيت ✓'))+'</button></div>';
      document.body.appendChild(t);var done=false,fin=function(skip){if(done)return;done=true;var obs=t.querySelector('input').value.trim();t.remove();mini(false);res({opened:!!card,name:e.n,student_finished:!skip,student_observation:obs||undefined})};
      t.querySelector('button').onclick=function(){fin(false)};t.querySelector('input').onkeydown=function(ev){if(ev.key==='Enter')fin(false)};
      setTimeout(function(){fin(true)},6*60*1000);
    });
  },
  explain_concept:function(a){var q=String(a.question||''),t='';try{t=window.yqAskScience?String(yqAskScience(q)||''):''}catch(e){}t=t.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
   /* إن كان جواب القاعدة قصيراً (رقم أو كلمة) نبني شرحاً حقيقياً: السؤال + الإجابة الصحيحة + السبب من شرح التجربة المطابقة */
   if(t.length>=90&&!a.correct)return{source:'قاعدة معرفة المنهاج الأردني',text:t.slice(0,1400)};
   return cat().then(function(C){var g=curGrade(a),qt=qtoks(q.split(' — ')[0]+' '+q),best=null,bs=0;C.forEach(function(e){if(g&&e.g!==g)return;var sc=score(qt,e);if(sc>bs){bs=sc;best=e}});
     var parts=[],head=q.split(' — ')[0];if(a.correct)parts.push('الإجابة الصحيحة: '+a.correct+'.');else if(t)parts.push('الجواب: '+t+'.');
     if(best&&bs>=4&&best.r)parts.push('ليش؟ '+best.r);if(best&&bs>=4)parts.push('جرّب بنفسك في تجربة «'+best.n+'» وغيّر المتغيرات لتشوف السبب.');
     if(!parts.length)return t?{source:'قاعدة معرفة المنهاج الأردني',text:t}:{found:false,note:'لا يوجد شرح في قاعدة المعرفة'};
     return{source:best&&bs>=4?'شرح تجربة «'+best.n+'» في المختبر':'قاعدة معرفة المنهاج الأردني',text:((head&&head!==q?'«'+head+'»: ':'')+parts.join(' ')).slice(0,1400),experiment:best&&bs>=4?{sig:best.s,name:best.n}:undefined}})},
  play_game:function(a){var g=pickGame(a&&a.topic);if(!g)return{suggested:false,error:'no_games'};
    var d=document.createElement('div');d.className='va-card va-live';var nm=T(g.n),ds=T(g.s);
    d.innerHTML='<h5>🎮 '+esc(T('تعلّم باللعب'))+'</h5><div style="line-height:1.8"><b style="font-size:18px">'+esc(g.i)+' '+esc(nm)+'</b>'+(ds?'<br><span style="opacity:.8">'+esc(ds)+'</span>':'')+'</div><button class="va-btn" type="button">▶ '+esc(T('العب الآن'))+'</button>';
    d.querySelector('button').onclick=function(){openGame(g)};B.appendChild(d);scrollDown();return{suggested:true,game:g.n}},
  give_quiz:function(a){return cat().then(function(){return quiz(a)})}
};
function enQ(Q){var CK='yq_qen_v1',C={};try{C=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){}
  var need=[];Q.forEach(function(x){[x.q].concat(x.o).forEach(function(t){t=String(t);if(/[\u0600-\u06FF]/.test(t)&&!C[t]&&need.indexOf(t)<0){var w=window.YQtr?String(YQtr(t)):t;if(w!==t&&!/[\u0600-\u06FF]/.test(w))C[t]=w;else need.push(t)}})});
  var done=function(){return Q.map(function(x){return{q:C[x.q]||x.q,o:x.o.map(function(o){return C[String(o)]||o}),a:x.a,_ar:x.q}})};
  if(!need.length||!URL||!KEY)return Promise.resolve(done());
  var ctl=new AbortController();setTimeout(function(){ctl.abort()},20000);
  return fetch(URL,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({translate:need})}).then(function(r){return r.ok?r.json():null}).then(function(d){
    if(d&&Array.isArray(d.out)&&d.out.length===need.length){need.forEach(function(t,k){if(d.out[k])C[t]=String(d.out[k])});try{var ks=Object.keys(C);if(ks.length>600)ks.slice(0,ks.length-600).forEach(function(k){delete C[k]});localStorage.setItem(CK,JSON.stringify(C))}catch(e){}}
    return done()}).catch(function(){return done()})}
/* ---- ذاكرة الأخطاء والأسئلة (المرحلة 2): معرّف السؤال = هاش نصه؛ كله محلي على جهاز الطالب ---- */
function qid(x){var t=String(x.q),h=5381,i;for(i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return 'q'+(h>>>0).toString(36)}
function qhead(x){return String(x.q).split(' — ')[0].slice(0,60)}
function memInit(){mem.seen=mem.seen||{};mem.wrong=mem.wrong||{};mem.cm=mem.cm||{};mem.pp=mem.pp||{}}
function memTrim(){['seen','wrong'].forEach(function(k){var ks=Object.keys(mem[k]);if(ks.length>300){ks.sort(function(a,b){return (mem[k][a].t||0)-(mem[k][b].t||0)}).slice(0,ks.length-300).forEach(function(z){delete mem[k][z]})}})}
/* أولوية الاختيار: أسئلة جديدة أولاً، ثم ما أخطأ فيه سابقاً، ثم الأقدم رؤية */
function pri(x){memInit();var r=mem.seen[qid(x)];if(!r)return 0;return (r.last===0?1:2)+Math.min(r.n,5)/10}
function byPri(L){return L.map(function(x,i){return{x:x,p:pri(x),i:i}}).sort(function(a,b){return a.p-b.p||a.i-b.i}).map(function(r){return r.x})}
function quiz(a){
  if(qEN()&&!window.YQ_QBEN&&window.yqLoadQB)return window.yqLoadQB().then(function(d){return d||!isEN()?quizRun(a):{error:'no_bank',note:'The English question bank could not be loaded.'}});
  return quizRun(a)}
function quizRun(a){
  {
    var g=+mem.grade||curGrade(null);if(!g&&a&&a.grade){var LT=window.__vaLast||'';if(inferGrade(LT)||/(^|\D)(1[0-2]|[1-9])(\D|$)/.test(LT)||/[١-٩]/.test(LT))g=+a.grade}if(!g)return{error:'grade_unknown',note:'اسأل الطالب عن صفه أولاً'};
    var pu=pickUnit(g,a.topic);if(!pu)return{error:'no_bank',note:isEN()?'English questions for this grade are not ready yet. Say so in English and offer an experiment instead.':'لا يوجد بنك أسئلة لهذا الصف'};
    if(!pu.u)return{error:'topic_not_found',units:units(g).map(ulabel),note:isEN()?'No quiz matches this topic yet. Please tell me the subject and unit.':'ما لقيت أسئلة تطابق هذا الموضوع. اذكر المادة والوحدة.'};
    var P=shuf(poolFor(g,pu.u)),n=Math.max(2,Math.min(5,+a.n||3));
    /* نقدّم أسئلة المفهوم الذي ذكره الطالب (عنوان التجربة أولاً ثم الكلمات المفتاحية) على باقي أسئلة الوحدة */
    var tq=keys(qtoks((a.topic||'')+' '+(window.__vaLast||''))).filter(function(w){return w.length>=3&&w!=='محلول'&&w!=='solution'&&w!=='درس'}),rank=function(x){var h=nz(x.q.split(' — ')[0]),b=nz(qtext(x)),sc=0;tq.forEach(function(w){if(has(h,w))sc+=3;else if(has(b,w))sc+=1});return sc};
    memInit();var R=P.map(function(x){return{x:x,s:rank(x)}}),F=byPri(R.filter(function(r){return r.s>=3}).sort(function(a,b){return b.s-a.s}).map(function(r){return r.x})),Q=F.slice(0,n);
    if(Q.length<n)Q=Q.concat(byPri(P.filter(function(x){return Q.indexOf(x)<0})).slice(0,n-Q.length));var fresh=Q.filter(function(x){return!mem.seen[qid(x)]}).length;if(!Q.length)return{error:'no_questions'};var focused=Math.min(F.length,n);
    var label=ulabel(pu.u),E=EN()||msgEN();
    return new Promise(function(res){
      var c=card(),i=0,ok=0,missed=[],LB=T(label);if(E)c.dir='ltr';
      function show(){var x=Q[i],ops=shuf(x.o.map(function(o,k){return{t:o,c:k===x.a}}));
        c.innerHTML='<h5>📝 '+esc(LB)+' — '+(E?'Question '+(i+1)+' of ':'سؤال '+(i+1)+' من ')+Q.length+'</h5><div class="va-bar"><i style="width:'+(i/Q.length*100)+'%"></i></div><div class="va-q">'+esc(x.q)+'</div>'+ops.map(function(o,k){return'<button class="va-opt" data-k="'+k+'">'+esc(o.t)+'</button>'}).join('');
        c.querySelectorAll('.va-opt').forEach(function(b){b.onclick=function(){if(c._lock)return;c._lock=1;var k=+b.dataset.k,good=ops[k].c;b.classList.add(good?'ok':'no');var id=qid(x),sr=mem.seen[id]||(mem.seen[id]={n:0,w:0,last:1}),cn=mem.cm[label+'|'+qhead(x)]||(mem.cm[label+'|'+qhead(x)]={n:0,ok:0});sr.n++;sr.t=Date.now();cn.n++;if(!good){sr.w++;sr.last=0;mem.wrong[id]={u:label,h:qhead(x),q:x.q.slice(0,160),c:String(x.o[x.a]).slice(0,80),x:String(ops[k].t).slice(0,80),w:sr.w,t:Date.now()};c.querySelectorAll('.va-opt').forEach(function(z){if(ops[+z.dataset.k].c)z.classList.add('ok')});missed.push({question:x.q.slice(0,160),correct:String(x.o[x.a]).slice(0,80),chosen:String(ops[k].t).slice(0,80),times_missed:sr.w})}else{ok++;sr.last=1;cn.ok++;if(mem.wrong[id])delete mem.wrong[id]}
          try{window.YQ_SFX&&YQ_SFX[good?'ok':'no']&&YQ_SFX[good?'ok':'no']()}catch(e){}
          setTimeout(function(){c._lock=0;i++;if(i<Q.length)show();else end()},good?650:1300)}});scrollDown()}
      function end(){var m=mem.mastery[label]||(mem.mastery[label]={n:0,ok:0});m.n+=Q.length;m.ok+=ok;mem.log.unshift({t:Date.now(),topic:label,score:ok,total:Q.length});mem.log.length=Math.min(mem.log.length,50);var pp=mem.pp[label]||(mem.pp[label]={}),ppr=null,rec=missed.filter(function(z){return z.times_missed>=2}).length;
        if(!pp.pre)pp.pre={ok:ok,n:Q.length,t:Date.now()};
        else if(!pp.post&&mem.iv&&mem.iv.t>pp.pre.t&&fresh>=Math.ceil(Q.length/2)){pp.post={ok:ok,n:Q.length,t:Date.now(),fresh:fresh};ppr={pre_pct:Math.round(pp.pre.ok/pp.pre.n*100),post_pct:Math.round(ok/Q.length*100),change_points:Math.round(ok/Q.length*100)-Math.round(pp.pre.ok/pp.pre.n*100),fresh_questions:fresh,note:'قياس بعد التدخّل بأسئلة جديدة معظمها'}}
        else if(pp.post&&mem.iv&&mem.iv.t>pp.post.t){pp.pre=pp.post;pp.post=null;mem.iv=null}
        memTrim();save();
        c.innerHTML='<h5>'+(E?'✅ Score: '+ok+' of ':'✅ النتيجة: '+ok+' من ')+Q.length+'</h5><div class="va-bar"><i style="width:'+(ok/Q.length*100)+'%"></i></div>';res({unit:label,score:ok,total:Q.length,focused_on_topic:focused,missed:missed,mastery_now:Math.round(pm(label)*100),new_questions:fresh,repeated_mistakes:rec,pre_post:ppr||(pp.pre&&!pp.post?{stage:'pre',pct:Math.round(pp.pre.ok/pp.pre.n*100),note:'قياس أولي؛ بعد الشرح والتجربة أعد اختباراً بأسئلة جديدة للمقارنة'}:undefined)})}
      if(E&&!isEN())enQ([{q:label,o:[]}]).then(function(R){LB=R[0].q;show()});else show();
    });
  }
}
/* النموذج قد يختار تجربة قريبة لفظياً لا تخص الطلب (تبخير الأملاح للصف 7 بدل تميّه الأملاح للصف 12):
   التجربة المذكور اسمها كاملاً في الطلب أولاً، وإلا فلا نخرج عن صف الطالب ما دام البحث وجد تجربة من صفه */
var lastFound=[],lastQuery='';
function rightExp(e){var g=curGrade();if(!g)return e;var said=both((window.__vaLast||'')+' | '+lastQuery+' | '+lastTopic);
  var named=function(x){return[nz(x.n),nz(trEN(x.n))].some(function(n){return n.length>4&&said.indexOf(n)>=0})};
  if(named(e))return e;
  var hit=(CAT||[]).filter(function(x){return x.g===g&&named(x)}).sort(function(a,b){return b.n.length-a.n.length})[0];if(hit)return hit;
  if(e.g!==g){var same=lastFound.filter(function(x){return x.g===g})[0];if(same)return same}
  return e}
Object.assign(TOOLS,{
  schedule_review:function(a){var d=Math.max(1,Math.min(14,+a.days||2)),due=Date.now()+d*864e5;mem.reviews=mem.reviews.filter(function(r){return r.topic!==a.topic});mem.reviews.push({topic:String(a.topic).slice(0,80),due:due,done:false});save();badge();return{scheduled:true,topic:a.topic,due_date:new Date(due).toLocaleDateString(EN()?'en-GB':'ar-JO')}},
  draft_teacher_report:function(a){
    var rep={at:new Date().toISOString(),grade:curGrade()||null,summary:String(a.summary||'').slice(0,600),next_steps:String(a.next_steps||'').slice(0,500),log:mem.log.slice(0,6)};
    var c=card('📨 تقرير للمعلم (بانتظار موافقتك)');
    var E=EN()||msgEN();if(E)c.dir='ltr';c.innerHTML='<h5>'+(E?'📨 Report for the teacher — waiting for your approval':'📨 تقرير للمعلم — بانتظار موافقتك')+'</h5><div style="line-height:1.8;font-size:13.5px"><b>'+(E?'Summary:':'الملخص:')+'</b> '+esc(rep.summary)+'<br><b>'+(E?'Next steps:':'الخطوات القادمة:')+'</b> '+esc(rep.next_steps)+'</div><div class="va-chips" style="margin-top:8px"><button class="va-btn">'+(E?'✔ Approve, save and copy for the teacher':'✔ موافق، احفظ وانسخ للمعلم')+'</button><button class="va-btn g">'+(E?'Don\'t send':'لا ترسل')+'</button></div>';
    c.querySelector('.va-btn').onclick=function(){mem.reports.unshift(rep);mem.reports.length=Math.min(mem.reports.length,20);save();var txt=(E?'VLab lab agent report\nGrade: ':'تقرير وكيل المختبر VLab\nالصف: ')+(rep.grade||'-')+'\n'+rep.summary+(E?'\nNext steps: ':'\nالخطوات: ')+rep.next_steps;try{navigator.clipboard.writeText(txt).catch(function(){})}catch(e){}c.innerHTML='<h5>'+(E?'✅ Report saved and copied — send it to your teacher or share it from «Teacher agent»':'✅ حُفظ التقرير ونُسخ — أرسله لمعلمك أو شاركه من «وكيل المعلم»')+'</h5>'};
    c.querySelector('.va-btn.g').onclick=function(){c.innerHTML='<h5>'+(EN()?'Cancelled — nothing was sent':'تم الإلغاء — لم يُرسل شيء')+'</h5>'};
    return{status:'awaiting_human_approval',note:'لا يُرسل شيء دون موافقة صريحة'};
  }
});

// ============================================================
// UI
// ============================================================
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var P,B,IN,busy=false;
function build(){
  var chat=document.getElementById('chat'),m=document.getElementById('msgs'),q=document.getElementById('q');
  if(!chat||!m||!q){setTimeout(build,400);return}
  P=chat;B=m;IN=q;
  // زر واحد: زر المساعد العائم يصبح «المساعد الذكي» ويحمل شارة المراجعات المستحقة
  var fab=document.getElementById('fab');if(fab){fab.innerHTML='🤖 المساعد الذكي<i class="va-badge" hidden></i>';fab.setAttribute('aria-label','المساعد الذكي: يجيب ويحل ويخطط لتعلمك')}
  try{var tw=document.createTreeWalker(chat,NodeFilter.SHOW_TEXT),n;while((n=tw.nextNode()))if(/المساعد العلمي\s*—/.test(n.nodeValue)){n.nodeValue='المساعد الذكي — يجيب ويحلّ، ويخطط لتعلّمك ويتابعك';break}}catch(e){}
  // شريط صغير: وضع التوجيه + إظهار خطوات الوكيل
  var tg=document.createElement('label');tg.className='va-tog';tg.innerHTML='<input type="checkbox" '+(mem.showSteps?'checked':'')+'> إظهار خطوات الوكيل <span class="va-mode" title="الأسئلة يجيبها المساعد، والأهداف (شخّصني، حضّرني، اختبرني، تابعني) ينفّذها الوكيل">🧭 توجيه تلقائي: سؤال ← المساعد · هدف ← الوكيل</span>';
  m.parentNode.insertBefore(tg,m);
  // AI disclosure + report button (stage 4)
  try{var dc=document.createElement('div');dc.className='va-disc';var E0=EN();
    dc.innerHTML='<span>'+(E0?'🤖 You are chatting with an AI assistant, not a person. It can make mistakes, so check important answers with your teacher or textbook.':'🤖 أنت تتحدث مع مساعد ذكاء اصطناعي وليس إنساناً، وقد يخطئ؛ تأكد من الأجوبة المهمة من معلمك أو كتابك.')+'</span> <button type="button" class="g">'+(E0?'⚑ Report a problem':'⚑ إبلاغ عن مشكلة')+'</button>';
    var rb=dc.querySelector('button');rb.onclick=function(){var last='';var ms=B.querySelectorAll('.m.a');if(ms.length)last=ms[ms.length-1].textContent||'';var L=[];try{L=JSON.parse(localStorage.getItem('yq_ai_reports')||'[]')}catch(e){}L.unshift({t:new Date().toISOString(),m:last.slice(0,600)});L.length=Math.min(L.length,20);try{localStorage.setItem('yq_ai_reports',JSON.stringify(L))}catch(e){}try{navigator.clipboard.writeText((E0?'VLab assistant problem report\n':'بلاغ عن مشكلة في المساعد\n')+last.slice(0,600)).catch(function(){})}catch(e){}rb.textContent=E0?'✔ Saved. Show it to your teacher.':'✔ حُفظ. أرِه لمعلمك.';rb.disabled=true};
    tg.parentNode.insertBefore(dc,tg)}catch(e){}
var cb=tg.querySelector('input');B.classList.toggle('va-hide-steps',!mem.showSteps);cb.onchange=function(){mem.showSteps=cb.checked;B.classList.toggle('va-hide-steps',!cb.checked);save()};
  // مزامنة الصف بين المساعد والوكيل
  var lg=0;try{lg=+localStorage.getItem('yq_ai_grade')||0}catch(e){}if(!mem.grade&&lg){mem.grade=lg;save()}else if(mem.grade&&!lg)syncGrade(mem.grade);
  document.addEventListener('change',function(e){if(e.target&&e.target.id==='yqAIgrade'){mem.grade=+e.target.value||0;save()}});
  // أزرار الأهداف (تبقى تعمل بعد إعادة تحميل المحادثة)
  document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-va-goal]');if(!b)return;e.preventDefault();e.stopPropagation();if(busy)return;var c=b.closest('.va-chips');if(c)c.remove();var gt=b.getAttribute('data-va-goal');if(EN()&&AR_RE.test(gt)){var GM={'شخّص نقاط ضعفي وساعدني أقويها':'Find my weak points and help me improve them','حضّرني لاختبار قريب في مادتي':'Prepare me for an upcoming test in my subject','علّمني درساً بتجربة عملية':'Teach me a lesson with a hands-on experiment','علّمني بلعبة علمية':'Teach me with a science game'};gt=GM[gt]||gt}turn(gt)},true);
  installRouter();badge();
  var due=mem.reviews.filter(function(r){return r.due<=Date.now()&&!r.done});
  if(due.length){var shown=0;try{shown=sessionStorage.getItem('va_due_shown')}catch(e){}if(!shown){try{sessionStorage.setItem('va_due_shown','1')}catch(e){}if(EN()){enQ(due.map(function(r){return{q:r.topic,o:[]}})).then(function(R){msg('🔁 You have a review due today: '+R.map(function(x){return x.q}).join(', ')+'. Shall we start?');chips([['🔁 Start the review','راجعني في: '+due[0].topic]])})}else{msg('🔁 عندك مراجعة مستحقة اليوم: '+due.map(function(r){return r.topic}).join('، ')+'. نبدأ فيها؟');chips([['🔁 ابدأ المراجعة','راجعني في: '+due[0].topic]])}}}
}
function syncGrade(g){try{localStorage.setItem('yq_ai_grade',String(g))}catch(e){}var s=document.getElementById('yqAIgrade');if(s&&s.value!==String(g)){s.value=String(g);try{s.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}}}
var PLAN=/(شخص|خطه|حضرني|جهزني|راجعني|ذاكر معي|اختبرني|قيس مستواي|قيم مستواي|مستواي|نقاط ضعفي|ضعفي|تابعني|تابع معي|علمني درس|درس بتجربه|علمني بتجربه|قويني|اقوي|امتحان قريب|اختبار قريب|عندي امتحان|عندي اختبار|تقرير للمعلم|تقرير لمعلمي|ساعدني اتقن|اتقن|بدي اتحسن|اتحسن)/;
var PLAN_EN=/\b(prepare me|get me ready|quiz me|test me|diagnose|my weak|weak (points|spots|areas)|teach me|help me (understand|learn|study|improve)|study plan|review with me|i have an? (test|exam|quiz)|assess (me|my level)|track my progress|report (for|to) (my )?teacher)\b/i;
function isPlan(t){return PLAN.test(nz(t))||PLAN_EN.test(String(t||''))}
function installRouter(){var orig=window.send;if(typeof orig!=='function'){setTimeout(installRouter,300);return}if(orig.__va)return;
  var w=function(){var qi=document.getElementById('q');if(!qi)return orig.apply(this,arguments);var v=qi.value.trim();if(!v)return;
    var G=guard(v),plan=isPlan(v);
    if(G.kind!=='allow'){qi.value='';if(!busy){turn(v);return}msg(v,'u');step('🛡️','حارس السلامة','لم يُرسل للنموذج ولم تُستدعَ أي أداة','ok');msg(G.reply);return}
    if(plan){if(busy)return;qi.value='';turn(v);return}
    return orig.apply(this,arguments)};
  w.__va=1;window.send=w}
function badge(){var f=document.getElementById('fab'),i=f&&f.querySelector('.va-badge');if(!i)return;var n=mem.reviews.filter(function(r){return r.due<=Date.now()&&!r.done}).length;i.hidden=!n;i.textContent=n}
function open(){if(P)P.classList.add('open');setTimeout(function(){try{IN.focus()}catch(e){}},300)}
function close(){if(P)P.classList.remove('open')}
var hidByTask=false;function mini(on){if(!P)return;if(on){hidByTask=P.classList.contains('open');P.classList.remove('open')}else if(hidByTask){hidByTask=false;P.classList.add('open')}}
function scrollDown(){B.scrollTop=B.scrollHeight}
function EN(){try{return document.documentElement.lang==='en'||localStorage.getItem('yq_lang')==='en'}catch(e){return false}}
function T(t){try{return EN()&&window.YQtr&&t?String(YQtr(String(t))):t}catch(e){return t}}
var AR_RE=/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
var GLOS={'الكتلة':'mass','الوزن':'weight','القوة':'force','السرعة':'speed','التسارع':'acceleration','الطاقة':'energy','الشغل':'work','القدرة':'power','الضغط':'pressure','الحرارة':'heat','درجة الحرارة':'temperature','الذرة':'atom','الجزيء':'molecule','العنصر':'element','المركب':'compound','المحلول':'solution','الحمض':'acid','القاعدة':'base','الأس الهيدروجيني':'pH','التفاعل':'reaction','المول':'mole','الخلية':'cell','البناء الضوئي':'photosynthesis','التنفس الخلوي':'cellular respiration','الوراثة':'genetics','الصخور':'rocks','الزلازل':'earthquakes','الدارة الكهربائية':'electric circuit','التيار':'current','الجهد':'voltage','المقاومة':'resistance','الموجة':'wave','الضوء':'light','العدسة':'lens','المرآة':'mirror'};
function ENS(t,fb){t=String(t==null?'':t);if(!EN()||!AR_RE.test(t))return t;try{if(window.YQtr)t=String(YQtr(t))}catch(e){}if(AR_RE.test(t)){Object.keys(GLOS).sort(function(a,b){return b.length-a.length}).forEach(function(k){t=t.split(k).join(GLOS[k])})}return AR_RE.test(t)?(fb==null?"Sorry, I could not put that answer into clear English. Please ask again, or try a different topic.":fb):t}
/* النموذج يكتب أحياناً صيغاً بنمط LaTeX أو Markdown؛ نحولها لنص مقروء */
function plain(t){var SUB='₀₁₂₃₄₅₆₇₈₉';return String(t==null?'':t).replace(/\$\$?([^$\n]{1,200}?)\$\$?/g,function(m,f){return f.replace(/\\(rightarrow|to)\b/g,'→').replace(/\\(rightleftharpoons|leftrightarrow)\b/g,'⇌').replace(/\\(text|mathrm|ce)\{([^}]*)\}/g,'$2').replace(/_\{?(\d+)\}?/g,function(x,d){return d.replace(/\d/g,function(c){return SUB.charAt(+c)})}).replace(/\^\{?([0-9]*[+\-])\}?/g,function(x,c){return c.replace(/\d/g,function(n){return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+n)}).replace('+','⁺').replace('-','⁻')}).replace(/\\[,; ]/g,' ').replace(/[{}]/g,'')}).replace(/\*\*([^*\n]+)\*\*/g,'$1')}
function msg(t,who){if(who!=='u')t=ENS(T(plain(t)));var d=document.createElement('div');d.className='m '+(who||'a')+' va-m';d.dir='auto';d.textContent=t;B.appendChild(d);scrollDown();return d}
function card(){var d=document.createElement('div');d.className='va-card va-live';B.appendChild(d);scrollDown();return d}
function step(icon,title,detail,cls){var d=document.createElement('div');d.className='va-step '+(cls||'');d.innerHTML='<span class="ic">'+icon+'</span><span class="tx"><b>'+esc(ENS(T(title),'Working on it'))+'</b>'+(detail?'<em>'+esc(ENS(T(detail),''))+'</em>':'')+'</span>';B.appendChild(d);scrollDown();return d}
function typing(on){var t=B.querySelector('.va-typing');if(on&&!t){t=document.createElement('div');t.className='va-typing';t.innerHTML='<i></i><i></i><i></i>';B.appendChild(t);scrollDown()}if(!on&&t)t.remove()}
function chips(list){var c=document.createElement('div');c.className='yqai-b va-chips va-plan';list.forEach(function(x){var b=document.createElement('button');b.className='g';b.type='button';b.textContent=x[0];b.setAttribute('data-va-goal',x[1]);c.appendChild(b)});B.appendChild(c);scrollDown()}
function greet(){
  var due=mem.reviews.filter(function(r){return r.due<=Date.now()&&!r.done});
  if(due.length&&EN()){var dm=msg('Welcome back 👋 You have a review due today.');enQ(due.map(function(r){return{q:r.topic,o:[]}})).then(function(R){dm.textContent='Welcome back 👋 You have a review due today: '+R.map(function(x){return x.q}).join(', ')+'. Shall we start?'})}else
  msg(due.length?('أهلاً من جديد 👋 عندك مراجعة مستحقة اليوم: '+due.map(function(r){return r.topic}).join('، ')+'. نبدأ فيها؟'):'أهلاً 👋 أنا وكيل المختبر. أعطيني هدف، وأنا بخطط وبنفّذ معك: بقيس مستواك، بفتحلك التجربة المناسبة، بختبرك، وبتابعك. اختار صفك من فوق ثم ابدأ:');
  var L=EN()?[['🩺 Find my weak points','Find my weak points and help me improve them'],['📝 Prepare me for a test','Prepare me for an upcoming test in my subject'],['📘 Teach me a lesson with an experiment','Teach me a lesson with a hands-on experiment'],['🎮 Learn by playing','Teach me with a science game']]:[['🩺 شخّص نقاط ضعفي','شخّص نقاط ضعفي وساعدني أقويها'],['📝 حضّرني لاختبار','حضّرني لاختبار قريب في مادتي'],['📘 علّمني درساً بتجربة','علّمني درساً بتجربة عملية'],['🎮 تعلّم باللعب','علّمني بلعبة علمية']];
  if(due.length)L.unshift(EN()?['🔁 Start the review','Review me on: '+due[0].topic]:['🔁 ابدأ المراجعة','راجعني في: '+due[0].topic]);chips(L);
}
function argSum(a){try{var s=Object.keys(a||{}).map(function(k){return k+': '+String(a[k]).slice(0,50)}).join(' · ');return s}catch(e){return''}}
function resSum(name,r){try{if(!r)return'';if(name==='play_game')return r.suggested?(EN()?'Picked a science game for you: '+T(r.game):'اختار لعبة علمية لك: '+r.game):(EN()?'No game found':'لا توجد لعبة');if(EN()&&name==='explain_concept'&&!r.error)return r.text?'Explanation retrieved from the curriculum knowledge base':'No explanation found';if(EN()&&name==='find_experiments'&&!r.error)return(r.results||[]).map(function(x){return T(x.name)}).slice(0,3).join(', ')||'No results';if(r.error)return'⚠️ '+(r.note||r.error);if(name==='find_experiments')return(r.results||[]).map(function(x){return x.name}).slice(0,3).join('، ')||'لا نتائج';if(name==='give_quiz')return'النتيجة '+r.score+'/'+r.total+' · الإتقان الآن '+r.mastery_now+'%';if(name==='get_student_profile')return'الصف '+(r.grade||'؟')+' · مواضيع مُقاسة: '+(r.topics_mastery||[]).length+' · مراجعات اليوم: '+(r.reviews_due_today||[]).length;if(name==='open_experiment')return r.opened?('فُتحت: '+r.name+(r.student_observation?' · ملاحظة الطالب: '+r.student_observation:'')):'لم تُفتح';if(name==='explain_concept')return r.text?r.text.slice(0,70)+'…':'لا يوجد';if(name==='schedule_review')return'موعدها '+r.due_date;if(name==='draft_teacher_report')return'بانتظار موافقة بشرية';return''}catch(e){return''}}

// ============================================================
// AGENT LOOP (model decides → page executes tools → results back)
// ============================================================
/* انقطاع قصير في الشبكة لا يُنهي الجلسة: نعيد الطلب مرتين قبل الاستسلام (طلب النموذج لا ينفّذ شيئاً فإعادته آمنة) */
async function callModel(contents,model){
  for(var n=0;;n++){try{return await callOnce(contents,model)}catch(e){if(n>=2||/http 4(?!29)/.test(e&&e.message))throw e;await new Promise(function(r){setTimeout(r,n?5000:2000)})}}
}
async function callOnce(contents,model){
  var r=await fetch(URL,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify({contents:contents,model:model||undefined}),signal:AbortSignal.timeout?AbortSignal.timeout(32000):undefined});
  if(!r.ok)throw new Error('http '+r.status);var d=await r.json();if(!d.parts)throw new Error('bad');return d;
}
async function runTool(name,args){
  if(name==='give_quiz'&&args&&args.topic)lastTopic=String(args.topic);if(name==='find_experiments'&&args&&args.query)lastTopic=String(args.query);var L=LBL[name]||['🔧',name],s=step(L[0],L[1],argSum(args),'run'),out;
  try{out=await Promise.resolve(TOOLS[name]?TOOLS[name](args||{}):{error:'unknown_tool'})}catch(e){out={error:'tool_failed'}}
  if((name==='explain_concept'||name==='open_experiment')&&out&&!out.error){mem.iv={t:Date.now()};save()}s.classList.remove('run');s.classList.add('ok');var em=s.querySelector('em')||s.querySelector('.tx').appendChild(document.createElement('em'));em.textContent='← '+ENS(T(resSum(name,out)),'done');
  return out;
}
async function turn(text){
  if(busy)return;busy=true;window.__vaLast=String(text||'');msg((EN()&&/[\u0600-\u06FF]/.test(text)&&window.YQtr&&!/[\u0600-\u06FF]/.test(String(YQtr(text))))?YQtr(text):text,'u');mem.sessions++;save();try{window.vlTrack&&vlTrack('agent',{label:isPlan(text)?'goal':'msg'})}catch(e){}
  var G=guard(text);if(G.kind!=='allow'){step('🛡️',T('حارس السلامة')+': '+T({block:'طلب لا أستطيع المساعدة فيه',selfharm:'رسالة تحتاج اهتماماً',medical:'سؤال طبي',privacy:'بيانات خاصة',cheat:'طلب حل جاهز'}[G.kind]),'لم يُرسل للنموذج ولم تُستدعَ أي أداة','ok');msg(G.reply);busy=false;return}
  var ig=inferGrade(text);if(ig&&ig!==mem.grade){mem.grade=ig;save();syncGrade(ig);step('🎓',EN()?'Grade taken from your message: Grade '+ig:'استنتجت الصف من كلامك: الصف '+ig,'','ok')}
  if(GAME.test(text)&&String(text).length<80){var Pg=null;try{Pg=await runTool('get_student_profile',{})}catch(e){}
    var wk=Pg&&Pg.topics_mastery&&Pg.topics_mastery[0]&&Pg.topics_mastery[0].mastery<70?Pg.topics_mastery[0].topic:'';var gt=wk||(Pg&&Pg.units_in_grade&&Pg.units_in_grade[0])||text;
    var go=await runTool('play_game',{topic:gt});
    msg(go&&go.suggested?(EN()?'Learning is better when it feels like play! 🎮 I picked a science game that fits your level — press Play when you are ready, then come back and I will quiz you on what you learned.':'التعلّم أحلى باللعب 🎮 اخترت لك لعبة علمية تناسب مستواك — اضغط «العب الآن» وبعدها ارجع وأنا أختبرك فيما تعلّمته.'):(EN()?'I could not find a game right now, try the Games tab.':'ما لقيت لعبة الآن، جرّب تبويب الألعاب.'));
    busy=false;return}
  var ctx='[الصف المحفوظ: '+(+mem.grade||'غير محدد')+'] [التاريخ: '+new Date().toISOString().slice(0,10)+']'+(EN()?' [UI language: English — write every reply, task and report in English only]':'')+'\n';
  var nA0=0;try{nA0=P.querySelectorAll('.va-m.a,.va-card').length}catch(x){}
  var cnt={};var held='';var contents=mem.conv.slice(-8).concat([{role:'user',parts:[{text:ctx+text}]}]),model=null,finalText='',usedModel=true,guarded=false,tools=0;
  try{
    if(window.VAGENT_FORCE_LOCAL)throw new Error('forced-local');
    for(var k=0;k<MAX_STEPS;k++){
      typing(true);var r=await callModel(contents,model);typing(false);model=r.model;
      if(r.model==='guard'){typing(false);msg(r.parts[0].text);try{window.vlTrack&&vlTrack('agent',{label:'guard_'+(r.kind||'x')})}catch(x){}step('🛡️',T('حارس السلامة'),'','ok');usedModel=false;guarded=true;held='';break}
      contents.push({role:'model',parts:r.parts});
      var texts=r.parts.filter(function(p){return p.text}).map(function(p){return p.text}).join('').trim(),calls=r.parts.filter(function(p){return p.functionCall});
      /* جواب واحد: النص المرافق لاستدعاء أداة لا يُعرض، وتظهر الرسالة النهائية فقط */
      if(!calls.length){if(texts||held){finalText=texts||held;held='';msg(finalText)}break}
      if(texts)held=texts;
      if(k===0)step('🧠','الوكيل وضع خطة ويستدعي الأدوات',model?((EN()?'Model: ':'النموذج: ')+model):'');
      var resp=[];for(var j=0;j<calls.length;j++){var fc=calls[j].functionCall;tools++;var out;cnt[fc.name]=(cnt[fc.name]||0)+1;if(cnt[fc.name]>2){out={note:'You already called this tool twice. Do not call it again; answer the student now with what you have.'}}else out=await runTool(fc.name,fc.args);var fr={name:fc.name,response:{result:out}};if(fc.id)fr.id=fc.id;resp.push({functionResponse:fr})}
      contents.push({role:'user',parts:resp});
    }
    if(held&&!finalText){finalText=held;msg(held)}
    if(!finalText&&!guarded){var nA1=nA0;try{nA1=P.querySelectorAll('.va-m.a,.va-card').length}catch(x){}if(nA1<=nA0){msg((EN()||msgEN())?"Sorry, I could not put together an answer for that. Please ask again in a different way, or pick a topic from the menu.":'عذراً، لم أستطع تجهيز جواب لهذا الطلب. أعد السؤال بصيغة أخرى أو اختر موضوعاً من القائمة.')}}
  }catch(e){typing(false);usedModel=false;
    /* English: the local planner reads Arabic only, so it would guess the wrong lesson. Fail politely instead. */
    var lat=(String(text).match(/[a-z]/gi)||[]).length,ara=(String(text).match(/[\u0600-\u06FF]/g)||[]).length;
    if(tools>0){var en=EN()||msgEN();step('🧭',en?'The connection to the AI service dropped':'انقطع الاتصال بخدمة الذكاء الاصطناعي',en?'The steps above are done':'الخطوات أعلاه تمت','');msg(en?"The connection dropped before I could finish. The steps above are done and your progress is saved. Nothing was sent to your teacher. Send your request again to continue.":'انقطع الاتصال قبل أن أكمل. الخطوات أعلاه تمت وتقدّمك محفوظ، ولم يُرسل شيء لمعلمك. أعد إرسال طلبك للمتابعة.')}
    else if((EN()&&lat>ara*2)||msgEN()){step('🧭','The AI model is not available right now','No tool was run and nothing was sent','');msg("Sorry, the AI model is busy or unavailable right now, so I can't run your session properly. Please try again in a minute. Nothing was sent to your teacher, and your progress is saved.");try{window.vlTrack&&vlTrack('agent',{label:'model_down_en'})}catch(x){}}
    else{step('🧭','النموذج غير متاح الآن — المخطط المحلي يكمل بنفس الأدوات','',"");await localPlan(text)}}
  if(usedModel&&tools>0&&lastTopic&&GAME.test(text)){try{await runTool('play_game',{topic:lastTopic})}catch(e){}}
  if(usedModel){mem.conv=mem.conv.concat([{role:'user',parts:[{text:text}]},{role:'model',parts:[{text:finalText||'تم.'}]}]).slice(-10);save()}
  busy=false;badge();
}
// ---------- local planner (no LLM): same tools, deterministic plan ----------
async function localPlan(text){
  var t=nz(text),g=curGrade();
  var P=await runTool('get_student_profile',{});
  if(!g){msg('قبل ما نبدأ: اختار صفك من القائمة فوق 👆 وبعدين اكتب هدفك مرة ثانية.');return}
  var learn=!/ضعف|شخص|مستوا|حضر|اختبار|امتحان|راجع|مراجع/.test(t);
  var rest=nz(text).replace(/علمني|اشرح|درسا?|بتجربه|عمليه|حضرني|لاختبار|اختبار|امتحان|قريب|شخص|نقاط|ضعفي|وساعدني|اقويها|راجعني|راجع|مراجعه|في|مادتي|ماده|العلوم|لي/g,' ').trim(),hasTopic=toks(rest).length>0;
  var topic=hasTopic?rest:learn?text:((P.reviews_due_today&&P.reviews_due_today[0])||(P.topics_mastery&&P.topics_mastery[0]&&P.topics_mastery[0].mastery<70&&P.topics_mastery[0].topic)||(P.units_in_grade||[])[0]||text);
  if(learn){var E=await runTool('explain_concept',{question:topic});if(E.text)msg(E.text.slice(0,500))}
  var Q=await runTool('give_quiz',{topic:topic,n:3});
  if(Q.error){msg(EN()?'I could not find questions for this topic. Please tell me the subject and unit.':'ما لقيت بنك أسئلة مناسب لهذا الموضوع، اذكر المادة واسم الوحدة.');return}
  if(Q.score<Q.total){
    if(!learn){var E2=await runTool('explain_concept',Q.missed[0]?{question:Q.missed[0].question,correct:Q.missed[0].correct}:{question:topic});if(E2.text)msg('خلينا نوضّح النقطة اللي غلطت فيها: '+E2.text.slice(0,420))}
    var X=await runTool('find_experiments',{query:Q.unit+' '+topic,grade:g});
    if(X.results&&X.results[0]){var e=X.results[0];await runTool('open_experiment',{sig:e.sig,task:'غيّر «'+((e.variables||[])[0]||'المتغير الأول')+'» تدريجياً ولاحظ كيف تتغير النتيجة، ثم اكتب ملاحظتك.'})}
    if(GAME.test(text))await runTool('play_game',{topic:topic});
    var Q2=await runTool('give_quiz',{topic:topic,n:2});var ok2=!Q2.error;
    await runTool('schedule_review',{topic:Q.unit,days:ok2&&Q2.score===Q2.total?3:1});
    msg('بدأنا بـ '+Q.score+'/'+Q.total+(ok2?(' وبعد التجربة صار '+Q2.score+'/'+Q2.total):'')+'. جدولتلك مراجعة لـ «'+Q.unit+'» حتى نثبّت الفكرة.');
  }else{await runTool('schedule_review',{topic:Q.unit,days:5});msg('أحسنت! '+Q.score+'/'+Q.total+' في «'+Q.unit+'» 👏 جدولتلك مراجعة خفيفة بعد 5 أيام.')}
  await runTool('draft_teacher_report',{summary:'جلسة مع وكيل المختبر في «'+Q.unit+'»: النتيجة '+Q.score+'/'+Q.total+'.',next_steps:'مراجعة مجدولة، وتجربة تطبيقية على المفهوم.'});
}

// public API (tests / other modules)
window.VAgent={version:'v3-merged',isPlan:isPlan,_root:function(){return B},guard:guard,inferGrade:inferGrade,_qtoks:qtoks,open:open,close:close,turn:turn,tools:TOOLS,mem:function(){return mem},_cat:cat,_pickUnit:pickUnit,_ulabel:ulabel,_clear:function(){B.innerHTML='';var t=document.getElementById('vaTask');if(t)t.remove()},reset:function(){mem=load.call(null);localStorage.removeItem(MEMK);mem=load()}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
if(/agenteval=1/.test(location.search)){var es=document.createElement('script');es.src='/agent/eval.js';document.body.appendChild(es)}
})();
