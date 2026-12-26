
(function(){
var KB=null,DOCS=null,DF={},ND=0,FQ=[];
var STOP={};'ما ماذا هو هي من في على عن الى إلى هل كيف لماذا متى اين أين كم التي الذي هذا هذه ذلك تلك او أو ثم ان أن إن كان يكون بين مع عند لي اشرح عرف عرّف تعريف معنى يعني وضح اذكر اريد أريد ممكن لو سمحت شو ايش هاي هاد ليش وين عن ماهو ماهي يحدث نقصد المقصود ب قل اعطني أعطني مثال بدي يعني طيب هيك اشي شي كتير كثير جدا بس انو انه اللي الي احكيلي خبرني قلي قولي بالله تحكيلي عندي سؤال سوال لو يا هاد هاظ هذي هدا منشان عشان علشان مشان'.split(' ').forEach(function(w){STOP[nz(w)]=1});
function nz(s){return String(s||'').toLowerCase().replace(/[ً-ْٰـ‎‏]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^ء-ي0-9a-z]+/g,' ').replace(/\s+/g,' ').replace(/^ | $/g,'')}
function stem(w){if(/^[a-z0-9]+$/.test(w))return w;var m;if(w.length>4&&(m=w.match(/^(وال|بال|فال|كال|لل|ال)(.+)$/)))w=m[2];else if(w.length>4&&/^[وفبل]/.test(w)&&w.charAt(1)!=='ا')w=w;if(w.length>4)w=w.replace(/(ات|ون|ين|يه|ها|هم)$/,'');if(w.length>3)w=w.replace(/[هي]$/,'');return w}
function toks(s,keep){var a=nz(s).split(' '),o=[];for(var i=0;i<a.length;i++){var w=a[i];if(!w||(!keep&&STOP[w]))continue;if(w.length<2&&!/[0-9a-z]/.test(w))continue;o.push(stem(w))}return o}
var FST={};'في على عن الى هل هو هي يا لو سمحت ممكن طيب يعني بدي اريد بالله انو انه اللي الي هاد هذا هذه ان و او'.split(' ').forEach(function(w){FST[nz(w)]=1});var SYN={'ايش':'شو','ماذا':'شو','ماهو':'شو','ماهي':'شو','لماذا':'ليش','لي':'ليش','اين':'وين','فين':'وين','منو':'مين','شلون':'كيف','ازاي':'كيف','جوال':'رقم','موبايل':'رقم','تلفون':'رقم','هاتف':'رقم','معلم':'استاذ','مستر':'استاذ','مدرس':'استاذ','صاحب':'مصمم'};
function ftoks(s){var a=nz(s).split(' '),o=[];for(var i=0;i<a.length;i++){var w=a[i];if(!w||FST[w])continue;w=SYN[w]||w;w=stem(w);w=SYN[w]||w;o.push(w)}return o}
function bag(s){var o={},t=toks(s);for(var i=0;i<t.length;i++)o[t[i]]=1;return o}
function load(){if(DOCS)return;try{KB=JSON.parse(document.getElementById('yqKB').textContent)}catch(e){KB={g:[],t:[],r:[],q:[],f:[]}}DOCS=[];var i,d;
 for(i=0;i<KB.g.length;i++){d=KB.g[i];DOCS.push({y:'g',i:i,nt:nz(d[0]),f:[[bag(d[0]),7],[bag(d[1]),5],[bag(d[2]),1]]})}
 for(i=0;i<KB.r.length;i++){d=KB.r[i];var t=KB.t[d[5]]||['',''];DOCS.push({y:'e',i:i,nt:nz(d[0]),f:[[bag(d[0]),5],[bag(d[3]),1.5],[bag(t[1]),1.5],[bag(t[0]),1]]})}
 for(i=0;i<KB.q.length;i++){d=KB.q[i];DOCS.push({y:'q',i:i,nt:nz(d[0]),f:[[bag(d[0]),3.5],[bag(d[1]),1.5]]})}
 FQ=[];for(i=0;i<(KB.f||[]).length;i++){var vs=KB.f[i][0],o=[],su={};for(var j=0;j<vs.length;j++){var tk=ftoks(vs[j]);if(tk.length){o.push(tk);tk.forEach(function(x){su[x]=1})}}FQ.push(o);for(var kk in su)DF[kk]=(DF[kk]||0)+1}
 ND=DOCS.length;for(i=0;i<ND;i++){var s={};DOCS[i].f.forEach(function(f){for(var k in f[0])s[k]=1});DOCS[i].all=s;for(var k in s)DF[k]=(DF[k]||0)+1}}
function idf(t){return Math.log(1+ND/(1+(DF[t]||0)))}
function search(q,only){load();var qt=toks(q),nq=nz(q),res=[];if(!qt.length)return res;var u={};qt=qt.filter(function(t){if(u[t])return 0;u[t]=1;return 1});var tot=0;qt.forEach(function(t){tot+=idf(t)||3});
 for(var i=0;i<ND;i++){var D=DOCS[i];if(only&&D.y!==only)continue;var sc=0,cov=0;for(var j=0;j<qt.length;j++){var t=qt[j],best=0,f,k;for(f=0;f<D.f.length;f++){if(D.f[f][0][t]){if(D.f[f][1]>best)best=D.f[f][1]}}
   if(!best&&t.length>=3){for(k in D.all){if(k.length>=3&&(k.indexOf(t)===0||t.indexOf(k)===0)&&Math.abs(k.length-t.length)<=2){for(f=0;f<D.f.length;f++)if(D.f[f][0][k]&&D.f[f][1]*.6>best)best=D.f[f][1]*.6}}}
   if(best){var w=idf(t)||3;sc+=w*best;cov+=w}}
  if(!sc)continue;var c=cov/tot;sc*=(.35+.65*c);if(D.nt&&nq.length>2&&(nq.indexOf(D.nt)>=0||(' '+D.nt+' ').indexOf(' '+nq+' ')>=0))sc*=(nq===D.nt?3.2:1.8);if(D.y==='g')sc*=1.15;res.push({d:D,s:sc,c:c})}
 res.sort(function(a,b){return b.s-a.s});return res}
function feq(a,b){if(a===b)return 1;if(a.length<3||b.length<3)return 0;var d=Math.abs(a.length-b.length);return d<=2&&(a.indexOf(b)===0||b.indexOf(a)===0||(d<=1&&a.length>=4&&(a.slice(1)===b||b.slice(1)===a)))?1:0}
function faq(q){load();var qt=ftoks(q),best=-1,bs=0;if(!qt.length)return null;var wq=0;qt.forEach(function(t){wq+=idf(t)||3});
 for(var i=0;i<FQ.length;i++){for(var j=0;j<FQ[i].length;j++){var v=FQ[i][j],mq=0,wv=0,mv=0,a,b;for(a=0;a<qt.length;a++){for(b=0;b<v.length;b++)if(feq(qt[a],v[b])){mq+=idf(qt[a])||3;break}}
   for(b=0;b<v.length;b++){var w=idf(v[b])||3;wv+=w;for(a=0;a<qt.length;a++)if(feq(qt[a],v[b])){mv+=w;break}}
   var sc=(mq/wq)*(.5+.5*(wv?mv/wv:0));if(sc>bs){bs=sc;best=i}}}
 return best<0?null:{i:best,s:bs}}
function btns(list){if(!list||!list.length)return'';var h='<span class="yb-b">';list.forEach(function(b){var l=esc(b[0]),v=esc(b[2]).replace(/"/g,'&quot;');if(b[1]==='url')h+='<a class="yb-a" href="'+v+'" target="_blank" rel="noopener">'+l+' ↗</a>';else if(b[1]==='go')h+='<button type="button" data-yb-go="'+v+'">'+l+'</button>';else h+='<button type="button" data-yb-ask="'+v+'">'+l+'</button>'});return h+'</span>'}
function roleNote(g){var n=g&&g[4];if(!n)return '';var r='student';try{r=localStorage.getItem('yq_ai_role')||'student'}catch(e){}var o='';if(r==='teacher'&&n[0])o='<span class="yb-s">👨‍🏫 للمعلم:</span><p>'+esc(n[0])+'</p>';else if(r==='parent'&&n[1])o='<span class="yb-s">👪 لولي الأمر:</span><p>'+esc(n[1])+'</p>';else if(r==='student'&&n[1])o='<span class="yb-s">🧪 جرّبها بنفسك:</span><p>'+esc(n[1])+'</p>';return o}
function faqAns(i){var f=KB.f[i];return {h:'<p>'+esc(f[1])+'</p>'+btns(f[2]),x:f[1]}}
function elem(raw,n){try{if(typeof EL==='undefined'||!EL||!EL.length)return null}catch(e){return null}var qt=toks(raw),trig=/رمز|عدد ذري|العدد الذري|كتله ذريه|الكتله الذريه|عنصر|توزيع|تكافو|بروتون|الكترون|نيوترون|عدد كتلي/.test(n),hit=null,i,j;
 var sym=raw.match(/(?:^|[^A-Za-z])([A-Z][a-z]?)(?![A-Za-z0-9])/);
 for(i=0;i<EL.length&&!hit;i++){var en=stem(nz(EL[i].n));for(j=0;j<qt.length;j++)if(qt[j]===en){hit=EL[i];break}}
 if(hit&&!trig&&qt.length>1)return null;
 if(!hit&&sym&&(trig||raw.replace(/\s/g,'').length<=3)){for(i=0;i<EL.length;i++)if(EL[i].s===sym[1]){hit=EL[i];break}}
 if(!hit)return null;var z=hit.z,A=Math.round(hit.m),cf='';try{var o=cfg(z),a=[];for(var k in o)if(o[k]>0)a.push(k+'^'+o[k]);cf=a.join(' ')}catch(e){}
 var t='العنصر '+hit.n+' ('+hit.s+'): العدد الذري '+z+'، الكتلة الذرية '+hit.m+'. في ذرته المتعادلة '+z+' بروتونًا و'+z+' إلكترونًا، وعدد النيوترونات في نظيره الأكثر شيوعًا تقريبًا '+(A-z)+' (العدد الكتلي '+A+').'+(cf?' التوزيع الإلكتروني: '+cf.replace(/\^/g,'')+'.':'');
 return {h:'<span class="yb-t">⚛️ '+esc(hit.n)+' — '+hit.s+'</span><p>'+esc(t)+'</p><span class="yb-b"><button type="button" data-yb-el="'+z+'">افتح بطاقة العنصر في الجدول الدوري</button></span>',x:t}}
var GR={1:'الأول',2:'الثاني',3:'الثالث',4:'الرابع',5:'الخامس',6:'السادس',7:'السابع',8:'الثامن',9:'التاسع',10:'العاشر',11:'الحادي عشر',12:'الثاني عشر'};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function expBtns(rows){if(!rows.length)return'';var h='<span class="yb-s">🔬 جرّبها في المختبر:</span><span class="yb-b">';rows.forEach(function(i){var r=KB.r[i];h+='<button type="button" data-yb-open="'+r[4]+'">'+esc(r[0])+' · الصف '+(GR[r[1]]||r[1])+'</button>'});return h+'</span>'}
function relExp(res,max,skip){var o=[],seenT={};for(var i=0;i<res.length&&o.length<max;i++){var D=res[i].d;if(D.y!=='e'||res[i].c<.5)continue;var r=KB.r[D.i];if(seenT[r[0]]||r[4]===skip)continue;seenT[r[0]]=1;o.push(D.i)}return o}
function curRow(){try{var lab=document.getElementById('lab');if(!lab||getComputedStyle(lab).display==='none'||typeof cur==='undefined'||!cur)return -1;var i=E.indexOf(cur);if(i<0)return -1;for(var j=0;j<KB.r.length;j++)if(KB.r[j][4]===i)return j}catch(e){}return -1}
function explainRow(j){var r=KB.r[j],t=KB.t[r[5]]||[''];var live='';try{var o=document.getElementById('out');if(o&&curRow()===j)live=(o.innerText||'').replace(/\s+/g,' ').trim()}catch(e){}
 return {h:'<span class="yb-t">🔬 تجربة «'+esc(r[0])+'»</span><p>'+esc(live||t[0]||'افتح التجربة وحرّك المتغيرات لملاحظة النتيجة.')+'</p>'+(live&&t[0]&&live.indexOf(t[0].slice(0,25))<0?'<p>'+esc(t[0])+'</p>':''),x:'تجربة «'+r[0]+'»: '+(live||t[0])}}
function one(q,res){var top=res[0],D=top.d,h='',x='';
 if(D.y==='g'){var g=KB.g[D.i];h='<span class="yb-t">📘 '+esc(g[0])+'</span><p>'+esc(g[2])+'</p>'+roleNote(g);x=g[2];
  var ex=relExp(search(g[0]+' '+g[1].split(' ').slice(0,3).join(' '),'e'),3,-1);if(ex.length){var t=KB.t[KB.r[ex[0]][5]];if(t&&t[0]&&t[0].length>40){h+='<span class="yb-s">🧪 من تجربة «'+esc(KB.r[ex[0]][0])+'»:</span><p>'+esc(t[0])+'</p>'}h+=expBtns(ex)}}
 else if(D.y==='q'){var qq=KB.q[D.i];h='<span class="yb-t">❓ '+esc(qq[0])+'</span><p>✅ '+esc(qq[1])+'</p>';x=qq[1];
  var gg=res.filter(function(r){return r.d.y==='g'&&r.c>=.5})[0];if(gg){h+='<span class="yb-s">📘 '+esc(KB.g[gg.d.i][0])+':</span><p>'+esc(KB.g[gg.d.i][2])+'</p>'}
  var rr=[];for(var j=0;j<KB.r.length;j++)if(KB.r[j][4]===qq[2]){rr.push(j);break}h+=expBtns(rr)}
 else{var e=explainRow(D.i);h=e.h;x=e.x;var g2=res.filter(function(r){return r.d.y==='g'&&r.c>=.6})[0];if(g2){h+='<span class="yb-s">📘 '+esc(KB.g[g2.d.i][0])+':</span><p>'+esc(KB.g[g2.d.i][2])+'</p>'}
  h+=expBtns([D.i].concat(relExp(res,2,KB.r[D.i][4]).filter(function(k){return k!==D.i&&KB.r[k][0]!==KB.r[D.i][0]})))}
 return {h:h,x:x}}
var prior=typeof window.yqAskScience==='function'?window.yqAskScience:null;
function priorAns(q){if(!prior)return'';try{var p=prior(q);if(typeof p==='string'&&p&&!/المجال الأقرب لسؤالك|يمكن تناول سؤالك|سأفسر السؤال ضمن|أرسل المصطلح|اكتب المصطلح/.test(p))return p.split('\n\nسياق المختبر الحالي')[0]}catch(e){}return''}
function core(q){load();var raw=String(q||'').trim(),n=nz(raw);if(!raw)return {h:'اكتب سؤالك العلمي.',x:''};
 if(/^[\d\s.+\-*\/=()?]+$/.test(raw)){var pa=priorAns(raw);if(pa)return {h:'<p>'+esc(pa)+'</p>',x:pa}}
 if(/^(مرحبا|اهلا|السلام عليكم|هلا|hi|hello|صباح الخير|مساء الخير)( .*)?$/.test(n))return {greet:1,h:'<p>أهلًا بك 👋 أنا المساعد العلمي في مختبر الأستاذ يوسف القاق. اسألني عن أي مفهوم أو قانون أو تجربة، مثل: «ما تأثير تندال؟»، «قانون أوم»، «الفرق بين الانشطار والاندماج».</p>',x:'أهلًا بك'};
 var cr=curRow();
 if(cr>=0&&/(هذه|هذي|هاي|الحاليه) ?التجربه|^(اشرح|فسر|لخص|ماذا يحدث|ما النتيجه|ليش|لماذا)( لي)?( التجربه| النتيجه| هذا| ذلك)?$/.test(n)){var e0=explainRow(cr);return e0}
 var fa=faq(raw);if(fa&&fa.s>=.8)return faqAns(fa.i);var el=elem(raw,n);if(el)return el;
 // مقارنة بين مفهومين
 var m=n.match(/(?:فرق|قارن|مقارنه)\s+(?:بين\s+)?(.+?)\s+و\s*(.+)$/);var w0=m?search(raw,'g')[0]:null;if(w0&&w0.c>=.6&&/فرق|مقارن/.test(nz(KB.g[w0.d.i][0]+' '+KB.g[w0.d.i][1])))m=null;if(m){var a=search(m[1],'g')[0],b=search(m[2],'g')[0];if(a&&b&&a.c>=.5&&b.c>=.5&&a.d!==b.d){var ga=KB.g[a.d.i],gb=KB.g[b.d.i];return {h:'<span class="yb-t">⚖️ مقارنة: '+esc(ga[0])+' ↔ '+esc(gb[0])+'</span><p><b>'+esc(ga[0])+':</b> '+esc(ga[2])+'</p><p><b>'+esc(gb[0])+':</b> '+esc(gb[2])+'</p>',x:ga[2]+'\n'+gb[2]}}}
 var res=search(raw),top=res[0];
 var strong=top&&top.c>=.6&&top.s>=9;
 if(strong&&top.d.y==='g')return one(raw,res);
 var pa2=priorAns(raw);
 if(strong&&(!pa2||top.c>=.99))return one(raw,res);
 if(fa&&fa.s>=.55&&!(strong&&top.c>=.99))return faqAns(fa.i);
 if(pa2)return {partial:!(top&&top.c>=.6),top:top?topLabel(top):'',h:'<p>'+esc(pa2).replace(/\n/g,'<br>')+'</p>'+expBtns(relExp(res,3,-1)),x:pa2};
 if(top&&top.c>=.45&&top.s>=5)return one(raw,res);
 if(top&&top.c>=.3&&top.s>=3.2){var pr=one(raw,res);pr.partial=1;pr.top=topLabel(top);return pr}
 // لا يوجد تطابق كافٍ: اقتراحات صادقة بدل إجابة عامة
 var h='<p>لم أجد في قاعدة معرفتي إجابة موثوقة عن «'+esc(raw)+'»، ولن أخمّن إجابة قد تكون خطأ.</p>',sug=[];
 for(var i=0;i<res.length&&sug.length<5;i++){var D=res[i].d,lab=D.y==='g'?KB.g[D.i][0]:D.y==='e'?KB.r[D.i][0]:KB.q[D.i][0];if(sug.indexOf(lab)<0)sug.push(lab)}
 if(sug.length){h+='<span class="yb-s">هل تقصد أحد هذه المواضيع؟</span><span class="yb-b">';sug.forEach(function(s){h+='<button type="button" data-yb-ask="'+esc(s).replace(/"/g,'&quot;')+'">'+esc(s)+'</button>'});h+='</span>'}
 else h+='<p>جرّب كتابة اسم المفهوم أو القانون أو التجربة بكلمة أو كلمتين، مثل: «الكثافة»، «قانون أوم»، «البناء الضوئي».</p>';
 if(cr>=0)h+=expBtns([cr]);
 return {h:h,x:'لم أجد إجابة موثوقة عن هذا السؤال في قاعدة المعرفة. جرّب اسم المفهوم أو القانون مباشرة.',miss:1,sug:sug}}
/* ===== طبقة المساعد البشرية: تصحيح الأخطاء، العامية، هوية السائل، الأسئلة التوضيحية، الإجابة الجزئية، تسجيل الثغرات ===== */
function topLabel(t){var D=t.d;return D.y==='g'?KB.g[D.i][0]:D.y==='e'?KB.r[D.i][0]:KB.q[D.i][0]}
var COL={'ماي':'ماء','مي':'ماء','ميه':'ماء','مويه':'ماء','مايه':'ماء','كهربا':'كهرباء','الكهربا':'الكهرباء','سما':'سماء','السما':'السماء','شتا':'شتاء','الشتا':'الشتاء','هوا':'هواء','الهوا':'الهواء','صدي':'صدا','صدى':'صدا','بيصدي':'صدا','بيصدى':'صدا','اوكسجين':'اكسجين','الاوكسجين':'الاكسجين','اليكترون':'الكترون','اليكترونات':'الكترونات','مغنطيس':'مغناطيس','كيميا':'كيمياء','فيزيا':'فيزياء','احيا':'احياء','عضويه':'العضويه','بطاريه':'البطاريه','فلزات':'الفلزات','سخونه':'حراره','سخن':'حراره','بيسخن':'حراره','بيبرد':'تبريد','دم':'الدم','بنعطس':'العطس','بنتاوب':'التثاؤب','بنتثاوب':'التثاؤب','حازوقه':'الحازوقه','فواق':'الحازوقه','زغطه':'الحازوقه','بالون':'البالون','طياره':'الطائره','الطياره':'الطائره','سياره':'السياره','موبايل':'الهاتف','جوال':'الهاتف','تلفون':'الهاتف','مكيف':'التكييف','براد':'الثلاجه','تلاجه':'الثلاجه','ميكروويف':'الميكروويف','مايكرويف':'الميكروويف','بسكليت':'الدراجه','بيسكليت':'الدراجه','غيم':'الغيوم','الغيم':'الغيوم','شتي':'المطر','قزح':'قوس','زلزال':'الزلازل','بركان':'البراكين','ديناصور':'الديناصورات','دينوصورات':'الديناصورات','مطعوم':'اللقاح','تطعيم':'اللقاح','فيروس':'الفيروس','جراثيم':'البكتيريا','ph':'الرقم الهيدروجيني','بي اتش':'الرقم الهيدروجيني'};
var VOC=null;function vocab(){if(VOC)return VOC;VOC=[];for(var k in DF)if(k.length>=3)VOC.push(k);return VOC}
function lev(a,b,mx){if(Math.abs(a.length-b.length)>mx)return mx+1;var p=[],c,i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];var mn=i;for(j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<mn)mn=c[j]}if(mn>mx)return mx+1;p=c}return p[b.length]}
function fixQ(raw){var w=nz(raw).split(' '),out=[],ch=0;for(var i=0;i<w.length;i++){var x=w[i];if(!x)continue;if(COL[x]){out.push(COL[x]);ch=1;continue}
  var st=stem(x);if(st.length>=4&&!DF[st]&&!STOP[x]){var mx=st.length>=7?2:1,best=null,bd=9,bf=-1;var V=vocab();for(var j=0;j<V.length;j++){var d=lev(st,V[j],mx);if(d<=mx&&(d<bd||(d===bd&&(DF[V[j]]||0)>bf))){bd=d;best=V[j];bf=DF[V[j]]||0}}if(best){out.push(best);ch=1;continue}}
  out.push(x)}return ch?out.join(' '):raw}
var META=/(^| )(كيف|شلون)? ?(اشرح|ادرس|اعلم|افهم|اوصل|افهّم)( ها| هاي| هذا| فكره| مفهوم)?( ل| لل)?(طلابي|الطلاب|طلبتي|الطلبه|ولادي|ابني|بنتي)?( |$)|(^| )(لطلابي|للطلاب|طلابي|طلبتي|بالحصه|الحصه|بالصف|ابني|بنتي|ولدي|ابنتي|طفلي|بيسالني|بتسالني|بيسال|بتسال|سالني|عن|بدي|ممكن|لو سمحت|يا استاذ|استاذ|مستر)( |$)/g;
function stripMeta(raw){var n=nz(raw),o=n,k=0;while(k++<4){var m=o.replace(META,' ').replace(/\s+/g,' ').trim();if(m===o)break;o=m}return o.length>=3?o:''}
function unknownWords(q){var w=nz(q).split(' '),o=[];for(var i=0;i<w.length;i++){var x=w[i];if(!x||x.length<4||STOP[x]||COL[x])continue;var st=stem(x);if(DF[st])continue;var hit=0;for(var k in DF){if(k.length>=4&&(k.indexOf(st)===0||st.indexOf(k)===0)&&Math.abs(k.length-st.length)<=2){hit=1;break}}if(!hit&&fixQ(x)===x)o.push(x)}return o}
function roleOf(raw){var n=nz(raw);if(/(^| )(ابني|بنتي|ولدي|اولادي|ابنتي|طفلي|ابنائي|ابني|بنتي)( |$)/.test(n))return 'parent';if(/طلابي|طلبتي|الحصه|كيف اشرح|اشرحها للطلاب|للطلاب|لطلابي|صفي|خطه درس|تحضير درس/.test(n))return 'teacher';var r='student';try{r=localStorage.getItem('yq_ai_role')||'student'}catch(e){}return r}
var PH={student:{o:['سؤال حلو يا صديقي 👌','ممتاز سؤالك يا بطل!','أحسنت إنك سألت 🌟','يا هلا بطالبنا الغالي، خلّيني أوضّحلك:','سؤال ذكي، تعال نفهمها سوا:'],s:['تمام، هاي الخلاصة:','خلّيني أختصرها إلك:','باختصار:'],c:'إذا في نقطة مش واضحة، احكيلي وين بالزبط ووضّحلك أكثر 💪',m:'سامحني يا صديقي، هالسؤال لسّا مش موجود عندي بمعلومة موثوقة، وما بدي أعطيك إشي غلط. سجّلته عشان نضيفه قريباً إن شاء الله 🙏',t:['العفو يا بطل، بالتوفيق دايماً 🌟','ولا يهمك، أنا موجود لأي سؤال ثاني 💪']},
 teacher:{o:['أهلاً أستاذنا الفاضل،','يعطيك العافية أستاذنا،','معلمنا الغالي، إليك الفكرة باختصار:','سؤال في محلّه أستاذنا،'],s:['إليك الفكرة:','باختصار علمي:'],c:'إذا بتحب، «وكيل المعلم» بجهّزلك خطة حصة علاجية واختباراً قصيراً حسب نتائج صفك.',m:'اعذرني أستاذنا الفاضل، هذا السؤال غير مغطّى في قاعدة المعرفة حالياً بمعلومة موثوقة، وسجّلته ليُضاف ضمن التحديث القادم بإذن الله.',t:['يعطيك العافية أستاذنا، بالتوفيق 🌷','شكراً لك أستاذنا، وبخدمتك دائماً.']},
 parent:{o:['يعطيك العافية على حرصك ومتابعتك 🌷','أهلاً فيك، واهتمامك بابنك أو بنتك بيفرق كثير.','سؤال مهم، وخلّيني أوضّحلك ببساطة:'],s:['ببساطة:','الفكرة باختصار:'],c:'نصيحة صغيرة: خلّي ابنك يشرحلك الفكرة بكلماته، هاي من أقوى طرق تثبيت الفهم.',m:'سامحني، هالسؤال لسّا مش موجود عندي بمعلومة موثوقة، وما بدي أعطيك إشي غير دقيق. سجّلته عشان يُضاف قريباً إن شاء الله 🌷',t:['العفو، وربنا يوفّق أولادك 🌷','يسعدني إني ساعدتك، وأهلاً فيك بأي وقت.']}};
var ENP={o:['Great question! 👌','Good thinking, let\'s work it out:','Nice question, here is the idea:'],s:['Here is the summary:','In short:'],c:'If any point is not clear, tell me exactly where and I will explain more 💪',m:'Sorry, I don\'t have a reliable answer for this yet, and I don\'t want to give you something wrong. I logged your question so we can add it soon 🙏',t:'You\'re welcome! 🌟 Ask me anything else.',hi:'Hello 👋 I\'m the science assistant of Mr. Yousef\'s Virtual Science Lab. Ask me about any concept, law or experiment, for example: “Ohm\'s law”, “Density”, “Photosynthesis”.',ask:'Sure 😊 What exactly about? Type the lesson, concept or experiment name.',tip:'Try typing the concept or law in one or two words, for example: “Density”, “Ohm\'s law”, “Photosynthesis”.',sug:'Did you mean one of these?',part:'🔎 This is the closest thing I found; it may cover only part of your question.'};
function isEN(){return document.documentElement.lang==='en'}
function pick(a,key){var i=0;try{i=+(sessionStorage.getItem(key)||0)}catch(e){}try{sessionStorage.setItem(key,String(i+1))}catch(e){}return a[i%a.length]}
function turn(){var n=0;try{n=+(sessionStorage.getItem('yb_turn')||0)+1;sessionStorage.setItem('yb_turn',String(n))}catch(e){}return n}
var LOGGED={};function logGap(q,kind,role,matched){try{var C=window.YQ_CLOUD;if(!C||!C.url||!C.key)return;var k=kind+'|'+q;if(LOGGED[k])return;LOGGED[k]=1;
 fetch(C.url.replace(/\/$/,'')+'/rest/v1/kb_gaps',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({q:String(q).slice(0,300),kind:kind,role:role,matched:matched?String(matched).slice(0,200):null,page:(location.pathname||'/').slice(0,120)})}).catch(function(){})}catch(e){}}
var LASTQ={};
function fb(q,title){var id='yb'+Math.random().toString(36).slice(2,8);LASTQ[id]={q:q,t:title||''};return '<span class="yb-b yb-fb" id="'+id+'"><button type="button" data-yb-fb="good" data-id="'+id+'">'+(isEN()?'👍 Helpful':'👍 أفادتني')+'</button><button type="button" data-yb-fb="bad" data-id="'+id+'">'+(isEN()?'👎 Not helpful':'👎 ما أفادتني')+'</button></span>'}
/* ===== أسئلة وأجوبة إنجليزية جاهزة: تُجيب من الموقع بلا Gemini ===== */
var QAEN=null;
var QSTOP={the:1,a:1,an:1,is:1,are:1,was:1,of:1,please:1,can:1,could:1,you:1,tell:1,me:1,explain:1,define:1,definition:1,meaning:1,mean:1,means:1,what:1,does:1,do:1,to:1,in:1,it:1,its:1,i:1,we:1,my:1,briefly:1,simply:1,about:1,simple:1,words:1,word:1,term:1,by:1};
function qnorm(q){return String(q).toLowerCase().replace(/[’`]/g,"'").replace(/\bwhat's\b|\bwhats\b|\bwat is\b/g,'what is').replace(/\bi'm\b|\bim\b/g,'i am').replace(/\bcan't\b/g,'can not').replace(/n't\b/g,' not').replace(/\b(dont|doesnt|didnt)\b/g,function(w){return w.slice(0,-2)+' not'}).replace(/'s\b/g,' is').replace(/'re\b/g,' are').replace(/\br u\b/g,'are you').replace(/\bu\b/g,'you').replace(/\br\b/g,'are').replace(/\b(please|plz|pls)\b/g,' ').replace(/[^a-z0-9]+/g,' ').replace(/ (my friend|teacher|sir|bro|miss)$/,'').trim()}
function qtoks(n){var s={},c=0;n.split(' ').forEach(function(w){if(!w||QSTOP[w])return;if(w.length>3)w=w.replace(/ies$/,'y').replace(/([^su])s$/,'$1');if(!s[w]){s[w]=1;c++}});return {s:s,n:c}}
function qload(){if(QAEN)return QAEN;var el=document.getElementById('yqQAEN');if(!el)return null;var d;try{d=JSON.parse(el.textContent)}catch(e){return null}QAEN={x:{},l:[]};d.forEach(function(e){e[0].forEach(function(k){var n=qnorm(k);if(!QAEN.x[n])QAEN.x[n]=e[1];if(e[2]!=='c'){var t=qtoks(n);if(t.n)QAEN.l.push([t,e[1],e[2]])}})});return QAEN}
function yqEN(q){q=String(q||'').trim();if(!q||q.length>200||/[\u0600-\u06FF]/.test(q))return null;var K=qload();if(!K)return null;var n=qnorm(q),a=K.x[n]||K.x[n.replace(/^(ok|okay|so|and|well|hey|hello|hi) /,'')];
 if(!a&&!/\d/.test(n)){var t=qtoks(n),bs=0;if(t.n)for(var i=0;i<K.l.length;i++){var e=K.l[i],c=0,w;for(w in t.s)if(e[0].s[w])c++;var sc=c/(t.n+e[0].n-c);if(sc>bs&&(sc===1||(e[2]!=='t'&&c>=3&&sc>=.75&&!!t.s.why===!!e[0].s.why&&!!t.s.how===!!e[0].s.how&&!!t.s.not===!!e[0].s.not))){bs=sc;a=e[1];if(sc===1)break}}}
 return a?{h:'<p data-noai="1">'+esc(a)+'</p>',x:a,noai:1}:null}
window.yqEN=yqEN;
function brain(q){var _e=yqEN(q);if(_e)return _e;
 var raw=String(q||'').trim(),n=nz(raw),role=roleOf(raw),P=PH[role]||PH.student;load();
 if(/^(شكرا|شكرا لك|شكرا كتير|يسلمو|يسلموا|مشكور|يعطيك العافيه|الله يعطيك العافيه|thanks|thank you|جزاك الله خير)( .*)?$/.test(n))return {h:'<p>'+(isEN()?ENP.t:pick(P.t,'yb_t_'+role))+'</p>',x:P.t[0],noai:1};
 if(!document.getElementById('lab')||getComputedStyle(document.getElementById('lab')).display==='none'){if(/^(ما فهمت|مش فاهم|مو فاهم|مش فاهمه|اشرح|اشرحلي|اشرح لي|فسر|ساعدني|سؤال|عندي سؤال|بدي اسال|ممكن سؤال|حل|حللي|قانون|تجربه|درس|مساله|ممكن تساعدني)$/.test(n)){
  var ex=role==='teacher'?['أخطاء شائعة في الاتزان الكيميائي','كيف استخدم المختبر الافتراضي بالحصة','قانون أوم']:role==='parent'?['كيف اساعد ابني بالعلوم','بكرة امتحان علوم شو ادرس','ليش لازم ندرس علوم']:['شو يعني مول','ليش السما زرقا','كيف بحل المسائل الحسابية بالعلوم'];
  if(isEN())return {h:'<p>'+ENP.ask+'</p>',x:ENP.ask,noai:1};
  return {h:'<p>أكيد، من عيوني 😊 بس احكيلي عن شو بالزبط؟ اكتب اسم الدرس أو المفهوم أو التجربة، أو اختار واحد من هدول:</p><span class="yb-b">'+ex.map(function(e){return '<button type="button" data-yb-ask="'+esc(e)+'">'+esc(e)+'</button>'}).join('')+'</span>',x:'وضّح سؤالك أكثر.',noai:1}}}
 var r=core(raw),fixed=null,q0=stripMeta(raw);
 if(q0&&q0!==n){var r0=core(q0);if(!r0.miss&&!r0.partial&&!r0.greet)r=r0}
 var unk=unknownWords(q0||raw);if(unk.length&&!r.miss&&!r.greet&&!r.partial){r.partial=1;r.unk=unk}
 if(r.miss||r.partial){var q2=fixQ(raw);if(q2&&q2!==raw&&nz(q2)!==n){var r2=core(q2);if(!r2.miss&&(!r2.partial||r.miss)){r=r2;fixed=q2}}}
 if(r.greet&&isEN())return {h:'<p>'+ENP.hi+'</p>',x:ENP.hi,noai:1};
 if(r.greet){var g={student:'أهلاً وسهلاً يا صديقي 👋',teacher:'أهلاً وسهلاً أستاذنا الفاضل 🌷',parent:'أهلاً وسهلاً فيك، ونوّرت 🌷'}[role];return {h:'<p>'+g+'</p>'+r.h,x:r.x,noai:1}}
 if(r.miss&&isEN()){logGap(raw,'miss',role,null);var he='<p>'+ENP.m+'</p>';if(r.sug&&r.sug.length){he+='<span class="yb-s">'+ENP.sug+'</span><span class="yb-b">';r.sug.forEach(function(s){he+='<button type="button" data-yb-ask="'+esc(s).replace(/"/g,'&quot;')+'">'+esc(s)+'</button>'});he+='</span>'}else he+='<p>'+ENP.tip+'</p>';return {h:he,x:r.x,miss:1}}
 if(r.miss){logGap(raw,'miss',role,null);var h='<p>'+P.m+'</p>';if(r.sug&&r.sug.length){h+='<span class="yb-s">يمكن قصدك واحد من هدول؟</span><span class="yb-b">';r.sug.forEach(function(s){h+='<button type="button" data-yb-ask="'+esc(s).replace(/"/g,'&quot;')+'">'+esc(s)+'</button>'});h+='</span>'}else h+='<p>جرّب تكتب اسم المفهوم أو القانون بكلمة أو كلمتين، مثل: «الكثافة»، «قانون أوم»، «البناء الضوئي».</p>';return {h:h,x:r.x,miss:1}}
 var EN=isEN(),PP=EN?ENP:P,t=turn(),open=(t===1||t%3===0)?pick(PP.o,'yb_o_'+role):pick(PP.s,'yb_s_'+role),pre='<p class="yb-hi">'+open+'</p>';
 var title0=(r.h.match(/class="yb-t">(?:\S+\s)?([^<]{2,80})<\/span>/)||[])[1]||'';if(fixed&&title0&&!EN)pre+='<p class="yb-note">✍️ صحّحت الكتابة تلقائياً، وفهمت إنك بتسأل عن: «'+esc(title0)+'»</p>';
 if(r.partial&&EN){logGap(raw,'partial',role,r.top||title0);pre+='<p class="yb-note">'+ENP.part+'</p>'}
 else if(r.partial){logGap(raw,'partial',role,r.top||title0);pre+=r.unk?'<p class="yb-note">🔎 ما لقيت معلومة موثوقة عن «'+esc(r.unk.join('، '))+'» بالتحديد، وهاد أقرب إشي عندي مرتبط بسؤالك. سجّلت سؤالك عشان نضيفه قريباً 🙏</p>':'<p class="yb-note">🔎 هاد أقرب إشي لقيته لسؤالك، وممكن يغطي جزء منه بس. إذا قصدك إشي ثاني وضّحلي أكثر 🙏</p>'}
 var title=(r.h.match(/class="yb-t">[^<]*?([^<]{2,80})<\/span>/)||[])[1]||'';
 return {h:pre+r.h+'<p class="yb-end">'+PP.c+'</p>'+(role==='teacher'?'<span class="yb-b"><button type="button" data-yb-go="ag">'+(EN?'🤖 Open the Teacher agent':'🤖 افتح وكيل المعلم')+'</button></span>':'')+fb(raw,title),x:r.x,partial:r.partial}}
document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest?ev.target.closest('[data-yb-fb]'):null;if(!b)return;var id=b.getAttribute('data-id'),o=LASTQ[id];if(!o)return;logGap(o.q,b.getAttribute('data-yb-fb'),roleOf(o.q),o.t);var s=document.getElementById(id);if(s)s.innerHTML='<span class="yb-note">'+(isEN()?'Thanks for your feedback 🌷 '+(b.getAttribute('data-yb-fb')==='bad'?'We will improve this answer soon.':''):'شكراً لتقييمك 🌷 '+(b.getAttribute('data-yb-fb')==='bad'?'رح نحسّن هالإجابة قريباً.':''))+'</span>'},true);
(function(){var st=document.createElement('style');st.textContent='.yb-hi{font-weight:800;margin:0 0 4px}.yb-note{font-size:.9em;opacity:.85;margin:2px 0 6px}.yb-end{font-size:.92em;opacity:.9;margin-top:8px}.yb-fb button{font-size:12px!important;padding:3px 9px!important}';document.head.appendChild(st)})();
/* ===== صياغة الرد بـClaude عبر دالة Supabase (المفتاح على الخادم فقط) ===== */
var AIOK=true,HIST=[];
function kbFor(q,r){var o=[],seen={};function push(t,a){t=String(t||'');a=String(a||'');if(!a||seen[t])return;seen[t]=1;o.push({t:t,a:a})}
 try{var fa=faq(q);if(fa&&fa.s>=.5){var f=KB.f[fa.i];push(f[0][0],f[1])}}catch(e){}
 var res=search(q).slice(0,10);for(var i=0;i<res.length&&o.length<7;i++){var D=res[i].d;
  if(D.y==='g'){var g=KB.g[D.i],n=g[4]||[];push(g[0],g[2]+(n[0]?' | ملاحظة للمعلم: '+n[0]:'')+(n[1]?' | نشاط منزلي: '+n[1]:''))}
  else if(D.y==='e'){var rr=KB.r[D.i];push('تجربة في المختبر: '+rr[0],(KB.t[rr[5]]||[''])[0])}
  else{var qq=KB.q[D.i];push('سؤال: '+qq[0],'الإجابة: '+qq[1])}}
 if(r&&r.x&&!r.miss)push('الإجابة المحلية',r.x);return o}
function fmtAI(t){return esc(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n{2,}/g,'</p><p>').replace(/\n/g,'<br>')}
function aiUpgrade(q,r,a){var C=window.YQ_CLOUD;if(!AIOK||!a||!r||r.noai||a.querySelector('[data-noai]')||!C||!C.url||!C.key||!/^https?:$/.test(location.protocol))return;
 var role=roleOf(q),kb=kbFor(stripMeta(q)||q,r),w=document.createElement('p');w.className='yb-note yb-wait';w.textContent=(document.documentElement.lang==='en'?'✨ Checking the answer and preparing a clearer explanation…':'✨ عم براجع الإجابة وبجهّزلك شرح أدق…');a.appendChild(w);
 var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}},26000);
 var grade='';try{grade=localStorage.getItem('yq_ai_grade')||''}catch(e){}
 fetch(C.url.replace(/\/$/,'')+'/functions/v1/science-assistant',{method:'POST',signal:ctl?ctl.signal:undefined,headers:{apikey:C.key,'Content-Type':'application/json'},
  body:JSON.stringify({q:q,role:role,grade:grade,lang:(document.documentElement.lang==='en'?'en':'ar'),page:(location.pathname||'/'),turn:+(sessionStorage.getItem('yb_turn')||1),kb:kb,hist:HIST.slice(-4)})})
 .then(function(res){return res.json().then(function(j){return {s:res.status,j:j}})}).then(function(o){clearTimeout(tm);if(w.parentNode)w.remove();
  if(o.s!==200||!o.j||!o.j.text){if(o.j&&(o.j.error==='no_key'||o.j.error==='origin'))AIOK=false;return}
  var keep='';a.querySelectorAll('.yb-b,.yqai-b,.yqai-q').forEach(function(b){if(!(b.parentElement&&b.parentElement.closest('.yb-b,.yqai-b,.yqai-q')))keep+=b.outerHTML});
  a.innerHTML='<div class="yb-ai"><p>'+fmtAI(o.j.text)+'</p></div>'+keep+'<p class="yb-note">'+(document.documentElement.lang==='en'?'🤖 Reviewed by AI based on the Jordanian curriculum and the site content; check your school textbook if in doubt.':'🤖 راجعها الذكاء الاصطناعي اعتماداً على المنهاج الأردني ومحتوى الموقع؛ ارجع لكتابك المدرسي عند الشك.')+'</p>';try{if(window.yqAISaved)window.yqAISaved()}catch(e){}a.setAttribute('data-ai','1');
  HIST.push({r:'u',t:q});HIST.push({r:'a',t:o.j.text});if(HIST.length>8)HIST=HIST.slice(-8)})
 .catch(function(){clearTimeout(tm);if(w.parentNode)w.remove()})}
window.yqAIState=function(){return {ok:AIOK,hist:HIST.length}};
window.yqAIUpgrade=function(q,el,localText){try{aiUpgrade(q,{x:String(localText||'').slice(0,1400)},el)}catch(e){}};
/* ربط الترقية بأي واجهة دردشة تعرض نتيجة المساعد (المساعد الرئيسي يعرضها بنفسه) */
var LASTR=null;
(function(){var _b=brain;brain=function(q){var r=_b(q);LASTR={q:String(q||'').trim(),r:r,t:Date.now(),used:0};return r}})();
(function(){function hook(){var m=document.getElementById('msgs');if(!m||m.__ybHook)return;m.__ybHook=1;
 new MutationObserver(function(ms){ms.forEach(function(mu){mu.addedNodes.forEach(function(n){if(!n.classList||!n.classList.contains('a')||n.classList.contains('yqai-th'))return;
  if(window.yqAssistant||!LASTR||LASTR.used||Date.now()-LASTR.t>6000)return;var txt=n.innerText||'';if(/حل المسأله|حل المسألة خطوة|سؤال سريع للتأكد/.test(txt))return;
  var u=n.previousElementSibling;while(u&&!(u.classList&&u.classList.contains('u')))u=u.previousElementSibling;if(!u||(u.textContent||'').trim()!==LASTR.q)return;
  LASTR.used=1;try{aiUpgrade(LASTR.q,LASTR.r,n)}catch(e){}})})}).observe(m,{childList:true})}
 hook();setInterval(hook,2000)})();

window.yqBrain=brain;
window.yqAskScience=function(q){return brain(q).x};
function add(cls,html,txt){var m=document.getElementById('msgs');if(!m)return null;var d=document.createElement('div');d.className='m '+cls;if(html!=null)d.innerHTML=html;else d.textContent=txt;m.appendChild(d);m.scrollTop=m.scrollHeight;return d}
function ask(q){q=String(q||'').trim();if(!q)return;var uu=add('u',null,q);var r;try{r=brain(q)}catch(e){r={h:'<p>تعذّر تحليل السؤال، أعد صياغته من فضلك.</p>'}}var a=add('a',r.h);if(a){var m=document.getElementById('msgs');m.scrollTop+=(uu||a).getBoundingClientRect().top-m.getBoundingClientRect().top-6}}
window.send=function(){var qi=document.getElementById('q');if(!qi)return;var q=qi.value;qi.value='';ask(q)};
document.addEventListener('click',function(ev){var t=ev.target&&ev.target.closest?ev.target.closest('[data-yb-open],[data-yb-ask],[data-yb-go],[data-yb-el],#yqBackTop button'):null;if(!t)return;
 if(t.hasAttribute('data-yb-go')||t.hasAttribute('data-yb-el')){try{if(window.innerWidth<900){var cx=document.querySelector('#chat .x,#chat [onclick*="chat"]');if(cx)cx.click()}}catch(e){}try{if(t.hasAttribute('data-yb-el')){go('pt');showEl(+t.getAttribute('data-yb-el'))}else go(t.getAttribute('data-yb-go'));window.scrollTo(0,0)}catch(e){}return}
 if(t.hasAttribute('data-yb-ask')){ask(t.getAttribute('data-yb-ask'));return}
 if(t.hasAttribute('data-yb-open')){var i=+t.getAttribute('data-yb-open');try{var c=document.getElementById('chat');if(c&&window.innerWidth<900){var x=document.querySelector('#chat .x,#chat [onclick*="chat"]');if(x)x.click()}}catch(e){}try{open_(i);window.scrollTo(0,0)}catch(e){}return}
 try{go('home');window.scrollTo(0,0)}catch(e){}},true);
// زر الرجوع أعلى هدف التعلّم في كل التجارب
function back(){var p=document.getElementById('yqExperimentPurpose'),lab=document.getElementById('lab');if(!lab)return;var b=document.getElementById('yqBackTop');if(!b){b=document.createElement('div');b.id='yqBackTop';b.innerHTML='<button type="button" aria-label="رجوع إلى التجارب">→ رجوع إلى التجارب</button><span>العودة إلى الصفحة الرئيسة وقائمة التجارب</span>'}
 var ref=p&&p.parentNode===lab?p:lab.firstChild;if(b.parentNode!==lab||b.nextSibling!==ref)lab.insertBefore(b,ref)}
setInterval(function(){try{back()}catch(e){}},900);try{back()}catch(e){}
/* قاعدة المساعد تُحمَّل عند أول سؤال */
})();
