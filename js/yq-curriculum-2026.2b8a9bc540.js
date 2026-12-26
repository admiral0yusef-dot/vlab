window.__yqX=window.__yqX||{};window.__yqP=window.__yqP||{};window.__yqLoad=window.__yqLoad||function(id){return window.__yqP[id]||(window.__yqP[id]=new Promise(function(ok,no){var s=document.createElement('script');s.src='/js/x/'+id+'.js';s.onload=function(){ok()};s.onerror=function(){s.remove();setTimeout(function(){delete window.__yqP[id]},3000);no()};document.head.appendChild(s)}))};window.__yqL=window.__yqL||function(id,env){var r=null;(window.__yqIds=window.__yqIds||{})[id]=1;return function(){if(!r){var F=window.__yqX[id];if(!F){window.__yqLoad(id).catch(function(){});return document.documentElement.lang==='en'?'Loading the experiment…':'جارٍ تحميل التجربة…'}r=F(env)}return r.apply(this,arguments)}};

(function(){/* ===== منهاج العلوم الأردني: مكتبة رسم + تجارب الصفوف 1–4 ===== */
const QY=YQH(cx);
const QL=(l,a)=>l+' ('+a.map((x,i)=>i+' '+x).join('، ')+')';
const Qs=(a,i)=>a[Math.max(0,Math.min(a.length-1,Math.round(i)))];
const QT=(s,x,y,c,z,a)=>QY.T(s,x,y,c,z,a);
function Qrr(x,y,w,h,r,f,s,lw){cx.beginPath();cx.roundRect(x,y,w,h,r);if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=lw||1.5;cx.stroke()}}
function Qpanel(x,y,w,h,title){Qrr(x,y,w,h,12,'rgba(8,20,36,.78)','rgba(125,211,252,.35)');if(title)QT(title,x+w/2,y+18,'#fde68a',12)}
function Qbar(x,y,w,h,f,col,lab,val){Qrr(x,y,w,h,h/2,'rgba(255,255,255,.12)');Qrr(x,y,Math.max(h,w*Cl(f,0,1)),h,h/2,col||'#22d3ee');if(lab)QT(lab,x+w,y-5,'#cbd5e1',11,'right');if(val!=null)QT(val,x,y-5,'#fde68a',11,'left')}
function Qemo(e,x,y,z){cx.save();cx.font=(z||28)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(e,x,y);cx.restore()}
function Qsky(a,b,gy){const g=cx.createLinearGradient(0,0,0,gy||H);g.addColorStop(0,a||'#7dd3fc');g.addColorStop(1,b||'#e0f2fe');cx.fillStyle=g;cx.fillRect(0,0,W,gy||H)}
function Qground(y,c1,c2){const g=cx.createLinearGradient(0,y,0,H);g.addColorStop(0,c1||'#65a30d');g.addColorStop(1,c2||'#3f6212');cx.fillStyle=g;cx.fillRect(0,y,W,H-y)}
function Qbg(a,b){QY.bg(W,H,a,b)}
function Qarrow(x1,y1,x2,y2,c,w,lab){const a=Math.atan2(y2-y1,x2-x1);cx.save();cx.strokeStyle=c||'#fde047';cx.fillStyle=c||'#fde047';cx.lineWidth=w||3;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2-Math.cos(a)*8,y2-Math.sin(a)*8);cx.stroke();cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x2-Math.cos(a-.45)*13,y2-Math.sin(a-.45)*13);cx.lineTo(x2-Math.cos(a+.45)*13,y2-Math.sin(a+.45)*13);cx.closePath();cx.fill();cx.restore();if(lab)QT(lab,(x1+x2)/2,(y1+y2)/2-9,c||'#fde047',11)}
function Qbeaker(x,y,w,h,f,col,lab){const ly=y+h-(h-6)*Cl(f,0,1);if(f>0){const g=cx.createLinearGradient(0,ly,0,y+h);g.addColorStop(0,col||'rgba(56,189,248,.55)');g.addColorStop(1,col||'rgba(14,116,144,.75)');cx.fillStyle=g;cx.fillRect(x+3,ly,w-6,y+h-ly-3)}cx.strokeStyle='rgba(226,232,240,.85)';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(x-4,y);cx.lineTo(x,y+4);cx.lineTo(x,y+h-6);cx.quadraticCurveTo(x,y+h,x+6,y+h);cx.lineTo(x+w-6,y+h);cx.quadraticCurveTo(x+w,y+h,x+w,y+h-6);cx.lineTo(x+w,y+4);cx.lineTo(x+w+4,y);cx.stroke();cx.fillStyle='rgba(255,255,255,.12)';cx.fillRect(x+6,y+8,5,h-18);if(lab)QT(lab,x+w/2,y+h+16,'#cbd5e1',11)}
function Qflame(x,y,s,t){for(let i=0;i<3;i++){const hh=(30-i*8)*s*(1+.12*Math.sin(t*14+i)),w=(10-i*3)*s;cx.fillStyle=['rgba(249,115,22,.85)','rgba(250,204,21,.9)','rgba(255,255,255,.9)'][i];cx.beginPath();cx.moveTo(x-w,y);cx.quadraticCurveTo(x-w*.7,y-hh*.55,x,y-hh);cx.quadraticCurveTo(x+w*.7,y-hh*.55,x+w,y);cx.closePath();cx.fill()}}
function Qthermo(x,y,h,T,mx,mn){mn=mn||0;const f=Cl((T-mn)/((mx||100)-mn),0,1);Qrr(x-6,y,12,h,6,'rgba(255,255,255,.18)','#e2e8f0');Qrr(x-3,y+h-(h-8)*f,6,(h-8)*f+4,3,'#ef4444');cx.fillStyle='#ef4444';cx.beginPath();cx.arc(x,y+h+6,9,0,7);cx.fill();QT(T.toFixed(0)+' °C',x,y-8,'#fecaca',11)}
function Qgraph(x,y,w,h,pts,o){o=o||{};cx.save();Qrr(x,y,w,h,8,'rgba(8,20,36,.75)','rgba(148,163,184,.4)');cx.strokeStyle='#94a3b8';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(x+30,y+10);cx.lineTo(x+30,y+h-22);cx.lineTo(x+w-8,y+h-22);cx.stroke();const xm=o.xm||Math.max(...pts.map(p=>p[0]),1),ym=o.ym||Math.max(...pts.map(p=>p[1]),1),px=v=>x+30+(w-44)*v/xm,py=v=>y+h-22-(h-38)*v/ym;cx.strokeStyle=o.c||'#22d3ee';cx.lineWidth=2.4;cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(px(p[0]),py(p[1])):cx.moveTo(px(p[0]),py(p[1])));cx.stroke();if(o.dot){cx.fillStyle='#fde047';cx.beginPath();cx.arc(px(o.dot[0]),py(o.dot[1]),5,0,7);cx.fill()}cx.restore();if(o.t)QT(o.t,x+w/2,y+14,'#e2e8f0',11);if(o.xl)QT(o.xl,x+w-8,y+h-6,'#94a3b8',10,'right');if(o.yl)QT(o.yl,x+34,y+22,'#94a3b8',10,'left')}
function Qplant(x,y,hg,hl,leaves,flower,t){const g=Cl(hl,0,1),stem=`rgb(${Math.round(160-100*g)},${Math.round(110+80*g)},${Math.round(40+20*g)})`,lf=`rgb(${Math.round(180-130*g)},${Math.round(150+60*g)},${Math.round(40+30*g)})`;cx.save();cx.strokeStyle=stem;cx.lineWidth=5;cx.lineCap='round';const sw=Math.sin((t||0)*1.5)*3*g;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+sw,y-hg/2,x+sw*1.5,y-hg);cx.stroke();const n=leaves==null?Math.max(1,Math.round(hg/22)):leaves;for(let i=0;i<n;i++){const ly=y-hg*(i+1)/(n+1),d=i%2?1:-1,dr=(1-g)*.8;cx.fillStyle=lf;cx.beginPath();cx.ellipse(x+d*14+sw*(i/n),ly+dr*6,14,6,d*(.5+dr),0,7);cx.fill()}if(flower&&g>.45){cx.fillStyle='#f472b6';for(let k=0;k<6;k++){cx.beginPath();cx.arc(x+sw*1.5+Math.cos(k)*7,y-hg+Math.sin(k)*7,5,0,7);cx.fill()}cx.fillStyle='#fde047';cx.beginPath();cx.arc(x+sw*1.5,y-hg,4,0,7);cx.fill()}cx.restore()}
function Qpart(x,y,w,h,n,mode,t,col,r){const R0=r||5;for(let i=0;i<n;i++){const s1=Math.sin(i*12.9898)*43758.5,s2=Math.sin(i*78.233)*12543.1,fx=s1-Math.floor(s1),fy=s2-Math.floor(s2);let px,py;if(mode===0){const c=Math.ceil(Math.sqrt(n*w/h)),cc=i%c,rr=Math.floor(i/c);px=x+(cc+.5)*w/c+Math.sin(t*9+i)*1.4;py=y+h-(rr+.5)*2.2*R0-2+Math.cos(t*9+i)*1.4}else if(mode===1){px=x+R0+fx*(w-2*R0)+Math.sin(t*2+i)*6;py=y+h*.45+fy*(h*.55-R0)+Math.cos(t*2.3+i)*4}else{px=x+R0+((fx*w+t*60*(1+fy))%(w-2*R0));py=y+R0+((fy*h+t*45*(1+fx))%(h-2*R0))}cx.fillStyle=col||'#38bdf8';cx.beginPath();cx.arc(px,py,R0,0,7);cx.fill()}}
function QW(str,x,y,mw,c,z,lh){cx.save();cx.font='700 '+(z||12)+'px Cairo,Tahoma';const w=String((window.YQtr||String)(str)).split(' ');let line='',yy=y;for(const wd of w){const tt=line?line+' '+wd:wd;if(cx.measureText(tt).width>mw&&line){QT(line,x,yy,c,z);line=wd;yy+=lh||(z||12)*1.6}else line=tt}if(line)QT(line,x,yy,c,z);cx.restore();return yy}
const QB={};const QBank=(k,rows)=>{QB[k]=rows};

Object.assign(S,{
/* ---------- الصف الأول ---------- */
c_hand:{c:[R('s',QL('طريقة الغسل',['ماء فقط','ماء وصابون']),0,1,1,1),R('d','مدة الفرك (s)',0,30,1,20)],
 f:__yqL("93eb92b8e7",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
c_habit:{c:[R('sl','ساعات النوم',4,12,1,9),R('fd',QL('الطعام',['حلويات','متوازن','خضار وفواكه']),0,2,1,1),R('ex','الحركة واللعب (min)',0,120,10,60),R('vn',QL('المسكن',['مغلق مظلم','مضاء جيدًا','مضاء ومهوّى ونظيف']),0,2,1,2)],
 f:__yqL("558c19a374",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_plantparts:{c:[R('p',QL('الجزء',['الجذر','الساق','الورقة','الزهرة','الثمرة']),0,4,1,0)],
 f:__yqL("a8995e3508",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
c_carnation:{c:[R('c',QL('لون الماء',['أزرق','أحمر','أخضر']),0,2,1,0),R('h','الزمن (ساعة)',0,24,1,8)],
 f:__yqL("b6144f50c5",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_animalparts:{c:[R('a',QL('الحيوان',['قطة','عصفور','سمكة','بقرة']),0,3,1,0),R('p',QL('الجزء',['الرأس','الجسم','الأطراف','الغطاء الخارجي']),0,3,1,0)],
 f:__yqL("23b712931b",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_chick:{c:[R('f','الغذاء (0 لا،1 نعم)',0,1,1,1),R('w','الماء (0 لا،1 نعم)',0,1,1,1),R('h','الدفء (0 لا،1 نعم)',0,1,1,1),R('a','الهواء (0 لا،1 نعم)',0,1,1,1)],
 f:__yqL("1c754ad493",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_tree:{c:[R('z',QL('ابحث في',['أغصان الشجرة','الجذع','الأوراق','حول الجذور']),0,3,1,0),R('s',QL('الفصل',['الربيع','الصيف','الخريف','الشتاء']),0,3,1,0)],
 f:__yqL("078ca382b2",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_habitat:{c:[R('h',QL('البيئة',['صحراء','غابة','بحر','قطب متجمد']),0,3,1,0),R('a',QL('الكائن',['جمل','دب قطبي','سمكة','سنجاب','صبار']),0,4,1,0)],
 f:__yqL("bef92a51e8",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_terrarium:{c:[R('w','كمية الماء',0,10,1,5),R('l',QL('الضوء',['ظلام','ضوء خافت','ضوء الشمس']),0,2,1,2),R('d','الأيام',0,30,1,10)],
 f:__yqL("ed262cd4b9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qplant(){return Qplant},set Qplant(_v_){Qplant=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
/* ---------- الصف الثاني ---------- */
c_lifecycle:{c:[R('o',QL('الكائن',['دجاجة','عصفور','أرنب','ضفدع','فراشة','نبات فول']),0,5,1,0),R('s','المرحلة',0,3,1,0)],
 f:__yqL("3c26a749e3",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}}),ttl(v){return 'دورة حياة '+['الدجاجة','العصفور','الأرنب','الضفدع','الفراشة','نبات الفول'][Math.round(v.o)||0]}},
c_adapt:{c:[R('a',QL('الكائن',['البطة','الجمل','النسر','الدب القطبي','الحرباء','القنفذ']),0,5,1,0)],
 f:__yqL("c21a4e7821",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_erosion:{c:[R('w','غزارة الماء',1,10,1,5),R('sl','ميل السطح (°)',0,40,5,20),R('g',QL('الغطاء',['تربة عارية','عشب ونباتات']),0,1,1,0)],
 f:__yqL("4b19794715",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_apparent:{c:[R('d','المسافة عن العين (m)',2,200,2,20),R('o',QL('الجسم',['كرة قدم','شجرة','بناية']),0,2,1,0)],
 f:__yqL("ebff3aa94d",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
/* ---------- الصف الثالث ---------- */
c_foodchain:{c:[R('c',QL('السلسلة',['عشب ← أرنب ← ثعلب','نبات ← جرادة ← عصفور ← نسر','طحالب ← سمكة صغيرة ← سمكة كبيرة']),0,2,1,0),R('x','أزل حلقة (0 لا شيء، 1 الأولى، 2 الثانية…)',0,4,1,0)],
 f:__yqL("eed7f2e164",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_}})},
c_matter:{c:[R('o',QL('الجسم',['كرة مطاطية','قطعة خشب','ماء','حجر','بالون هواء','عصير']),0,5,1,0)],
 f:__yqL("d53f91068f",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_balance:{c:[R('a',QL('الكفة اليمنى',['تفاحة','كرة','كتاب','قلم','حجر']),0,4,1,0),R('m','الكتل في الكفة اليسرى (g)',0,500,10,100)],
 f:__yqL("74f365f63c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_separate:{c:[R('m',QL('المخلوط',['برادة حديد ورمل','رمل وماء','ملح وماء','حصى ورمل']),0,3,1,0),R('w',QL('الطريقة',['المغناطيس','الترشيح','التبخير','الغربال']),0,3,1,0),R('p','التقدم %',0,100,5,60)],
 f:__yqL("685bad0c4f",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_gravity:{c:[R('o',QL('الجسم',['كرة','ريشة','تفاحة']),0,2,1,0),R('h','الارتفاع (m)',1,20,1,5),R('a',QL('الهواء',['يوجد هواء','بلا هواء (فراغ)']),0,1,1,0)],
 f:__yqL("bac080f495",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_springscale:{c:[R('o',QL('الجسم',['قلم','تفاحة','كتاب','زجاجة ماء','حقيبة']),0,4,1,1),R('p',QL('المكان',['الأرض','القمر']),0,1,1,0)],
 f:__yqL("68d68a474b",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
/* ---------- الصف الرابع ---------- */
c_classify:{c:[R('g',QL('المجموعة',['أزرار','حيوانات','كائنات حية','نباتات']),0,3,1,1),R('k',QL('معيار التصنيف',['الصفة الأولى','الصفة الثانية']),0,1,1,0)],
 f:__yqL("2bbc7ae2a2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_}})},
c_germ:{c:[R('w',QL('الماء',['جافة','رطبة','مغمورة بالماء']),0,2,1,1),R('T','درجة الحرارة (°C)',0,40,1,22),R('d','الأيام',0,14,1,6)],
 f:__yqL("14500da65e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qplant(){return Qplant},set Qplant(_v_){Qplant=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_veg:{c:[R('k',QL('طريقة التكاثر',['البصل (أبصال)','البطاطا (درنات)','الفراولة (مدادات)','النعناع (عُقَل)']),0,3,1,0),R('d','الأسابيع',0,8,1,4)],
 f:__yqL("40516eb77c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qplant(){return Qplant},set Qplant(_v_){Qplant=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_compete:{c:[R('f','كمية الغذاء المتاح',10,100,5,50),R('a','عدد الطيور',2,30,1,10),R('b','عدد السناجب',2,30,1,10)],
 f:__yqL("41cc57c326",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_decomp:{c:[R('m',QL('المادة',['ورقة شجر','قشر فاكهة','كيس بلاستيك','علبة ألمنيوم','ورق جرائد']),0,4,1,1),R('T','الحرارة (°C)',5,40,1,25),R('h',QL('الرطوبة',['جاف','رطب']),0,1,1,1),R('d','الأسابيع',0,24,1,6)],
 f:__yqL("72d170260a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_senses:{c:[R('s',QL('الحاسة',['البصر','السمع','الشم','التذوق','اللمس']),0,4,1,0)],
 f:__yqL("10b1567dc2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_diet:{c:[R('c','الحبوب (حصص)',0,10,1,6),R('v','الخضار والفواكه (حصص)',0,10,1,5),R('p','البروتين (حصص)',0,6,1,2),R('s','الحلويات والدهون (حصص)',0,8,1,1),R('e','الرياضة (min)',0,120,10,45)],
 f:__yqL("8a56928dfe",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
c_displace:{c:[R('o',QL('الجسم',['حجر صغير','مكعب حديد','بلية زجاج','كرة طين']),0,3,1,0),R('v0','حجم الماء الابتدائي (mL)',20,60,5,40)],
 f:__yqL("c0e1bb03ab",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_candle:{c:[R('s',QL('العملية',['تسخين الشمع (انصهار)','إشعال الشمعة (احتراق)']),0,1,1,0),R('m','الزمن (min)',0,30,1,10)],
 f:__yqL("7c116e9ac4",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}
});
QBank('c_hand',[['لماذا نستخدم الصابون عند غسل اليدين؟','لأنه يزيل الجراثيم والدهون','لأنه يغيّر لون اليدين','لأنه يجعل الماء باردًا'],['ما أقل مدة يُنصح بفرك اليدين فيها؟','20 ثانية','ثانيتان','5 دقائق'],['متى يجب أن نغسل أيدينا؟','قبل الأكل وبعد استخدام الحمام','مرة واحدة في الأسبوع','عند النوم فقط']]);
QBank('c_habit',[['أي العادات التالية صحية؟','النوم مبكرًا ساعات كافية','السهر أمام الشاشات','تناول الحلويات بكثرة'],['المسكن الصحي يكون:','مضاءً ومهوّى ونظيفًا','مغلقًا ومظلمًا','بلا نوافذ'],['ماذا يحتاج الجسم ليبقى نشيطًا؟','غذاء متوازن ونشاط بدني','الجلوس طوال اليوم','الحلويات فقط']]);
QBank('c_plantparts',[['أي أجزاء النبات يمتص الماء من التربة؟','الجذر','الزهرة','الثمرة'],['أي أجزاء النبات يصنع الغذاء؟','الورقة','الجذر','الساق'],['وظيفة الزهرة:','تكوين البذور','امتصاص الماء','تثبيت النبات']]);
QBank('c_carnation',[['ماذا يحدث لزهرة القرنفل البيضاء في الماء الملوّن؟','تتلوّن بتلاتها','تذبل فورًا','لا يحدث شيء'],['ما الجزء الذي ينقل الماء إلى الزهرة؟','الساق','الجذر فقط','البتلة'],['تثبت التجربة أن:','الماء ينتقل في النبات من الأسفل إلى الأعلى','النبات لا يحتاج الماء','الزهرة تصنع الماء']]);
QBank('c_animalparts',[['ما الغطاء الخارجي لجسم السمكة؟','حراشف','ريش','فرو'],['ما الغطاء الخارجي لجسم العصفور؟','ريش','حراشف','صدفة'],['يتكون جسم الحيوان من:','رأس وجسم وأطراف','جذر وساق وأوراق','بتلات وسبلات']]);
QBank('c_chick',[['ماذا يحتاج الصوص لكي يعيش؟','الغذاء والماء والهواء والدفء','الماء فقط','الضوء فقط'],['ماذا يحدث للصوص إن لم يجد الهواء؟','لا يستطيع العيش','ينمو أسرع','يصبح أكبر'],['الكائنات الحية جميعها تحتاج إلى:','الغذاء والماء والهواء','الألعاب','الكهرباء']]);
QBank('c_tree',[['ما الكائن الذي يبني عشه على أغصان الشجرة؟','الطائر','السمكة','الحلزون'],['الشجرة مهمة للكائنات الحية لأنها:','مأوى ومصدر غذاء','تسبب التلوث','لا فائدة منها'],['في الخريف:','تتساقط أوراق كثير من الأشجار','تزهر جميع الأشجار','تختفي الشجرة']]);
QBank('c_habitat',[['أي الكائنات يعيش في الصحراء؟','الجمل','الدب القطبي','السمكة'],['ما الذي يساعد الدب القطبي على العيش في البرد؟','الفرو الكثيف','الأشواك','الزعانف'],['يعيش الكائن الحي في البيئة:','التي تناسب صفاته','أيًّا كانت','الحارة فقط']]);
QBank('c_terrarium',[['لماذا يتكون الماء على جدران المربى المغلق؟','لتبخر الماء ثم تكاثفه','لأن الزجاج يصنع الماء','لأن النباتات تشرب الزجاج'],['تحتاج نباتات المربى إلى:','الضوء والماء بكمية مناسبة','الظلام التام','الماء الكثير جدًا'],['المربى في وعاء هو نموذج:','لبيئة صغيرة','لمحرك','لبركان']]);
QBank('c_lifecycle',[['ما المرحلة الأولى في دورة حياة الدجاجة؟','البيضة','الصوص','الدجاجة'],['يمر الضفدع بمرحلة:','الشرغوف (أبي ذنيبة)','العذراء','البذرة'],['يولد الأرنب:','صغيرًا يرضع من أمه','من بيضة','من بذرة'],['مراحل الفراشة بالترتيب:','بيضة ← يرقة ← عذراء ← فراشة','يرقة ← بيضة ← فراشة ← عذراء','فراشة ← عذراء ← بيضة ← يرقة']]);
QBank('c_adapt',[['ما التركيب الذي يساعد البطة على السباحة؟','الأرجل الغشائية','الأشواك','الفرو الكثيف'],['يخزن الجمل الدهون في:','السنام','الذيل','الأذن'],['تغيّر الحرباء لونها من أجل:','التخفي','الطيران','الغطس']]);
QBank('c_erosion',[['متى يزداد انجراف التربة؟','عندما تكون عارية من النباتات','عند زراعة العشب','عندما يكون السطح مستويًا'],['ما الذي يقلل التعرية؟','الغطاء النباتي','قطع الأشجار','الرعي الجائر'],['من عوامل التعرية:','الماء والرياح','الضوء','الصوت']]);
QBank('c_apparent',[['لماذا تبدو الشمس صغيرة؟','لأنها بعيدة جدًا','لأنها أصغر من القمر','لأنها باردة'],['كلما ابتعد الجسم عنا:','بدا أصغر','بدا أكبر','لم يتغير'],['الحجم الحقيقي للجسم عند ابتعاده:','يبقى كما هو','يصغر فعلًا','يختفي']]);
QBank('c_foodchain',[['ماذا تكون أول حلقة في السلسلة الغذائية؟','المنتج (النبات)','المستهلك الثاني','المفترس'],['في السلسلة: عشب ← أرنب ← ثعلب، المستهلك الأول هو:','الأرنب','العشب','الثعلب'],['من أين تبدأ الطاقة في السلسلة الغذائية؟','من الشمس','من الثعلب','من التربة']]);
QBank('c_matter',[['المادة هي كل شيء:','له كتلة ويشغل حيزًا','نراه فقط','يلمع'],['السوائل:','تأخذ شكل الإناء','لها شكل ثابت','لا تُصب'],['الغاز داخل البالون:','يملأ البالون كله','يتجمع في الأسفل','ليس له حجم']]);
QBank('c_balance',[['يستخدم الميزان ذو الكفتين لقياس:','الكتلة','الطول','درجة الحرارة'],['عندما تتوازن الكفتان فإن:','الكتلتين متساويتان','الكفة اليمنى أثقل','الميزان معطل'],['وحدة قياس الكتلة:','الغرام (g)','المتر (m)','اللتر (L)']]);
QBank('c_separate',[['أنسب طريقة لفصل برادة الحديد عن الرمل:','المغناطيس','التبخير','الترشيح'],['نفصل الملح عن الماء بـ:','التبخير','المغناطيس','الغربال'],['نفصل الرمل عن الماء بـ:','الترشيح','المغناطيس','التسخين الشديد']]);
QBank('c_gravity',[['لماذا تسقط الأجسام نحو الأرض؟','بسبب قوة الجاذبية الأرضية','بسبب الرياح','بسبب الضوء'],['في الفراغ تسقط الريشة والكرة:','معًا في الوقت نفسه','الكرة أولًا دائمًا','الريشة لا تسقط'],['ما الذي يبطئ سقوط الريشة في الهواء؟','مقاومة الهواء','الجاذبية','الضوء']]);
QBank('c_springscale',[['يقاس الوزن بوحدة:','النيوتن (N)','الغرام (g)','المتر (m)'],['أداة قياس الوزن:','الميزان النابضي','المسطرة','الميزان الحراري'],['وزن الجسم على القمر:','أقل من وزنه على الأرض','أكبر من وزنه على الأرض','يساوي صفرًا']]);
QBank('c_classify',[['التصنيف هو:','وضع الأشياء المتشابهة في مجموعات','عدّ الأشياء','رسم الأشياء'],['أي الكائنات التالية يطير؟','النسر','السمكة','الأفعى'],['الكائن الذي يصنع غذاءه بنفسه:','النبات','الفطر','الحيوان']]);
QBank('c_germ',[['ما شروط إنبات البذور؟','الماء والهواء والحرارة المناسبة','الضوء فقط','التربة الجافة'],['أول ما يظهر من البذرة عند الإنبات:','الجذير','الزهرة','الثمرة'],['لماذا لا تنبت البذور المغمورة بالماء؟','لا تحصل على الهواء الكافي','لأنها باردة جدًا','لأنها كبيرة']]);
QBank('c_veg',[['التكاثر الخضري ينتج نباتًا:','مطابقًا للنبات الأم','مختلفًا تمامًا','من بذرة'],['يتكاثر البصل بـ:','الأبصال','البذور فقط','الجراثيم'],['تتكاثر البطاطا خضريًا بـ:','الدرنات','الأزهار','الأوراق']]);
QBank('c_compete',[['التنافس يحدث عندما:','تحتاج كائنات المورد نفسه','يتعاون كائنان','يكثر الغذاء جدًا'],['يشتد التنافس عندما:','يقل الغذاء ويكثر عدد الكائنات','يكثر الغذاء','تختفي الكائنات'],['من أمثلة التنافس:','طيور وسناجب على البذور','نحلة وزهرة','بقرة وعشب']]);
QBank('c_decomp',[['المحللات هي:','البكتيريا والفطريات','الأسود والنمور','النباتات الخضراء'],['أي المواد لا يتحلل بسرعة؟','البلاستيك','قشر الفاكهة','أوراق الشجر'],['يزداد التحلل في الجو:','الدافئ الرطب','البارد الجاف','المتجمد']]);
QBank('c_senses',[['عضو حاسة الشم:','الأنف','الأذن','اللسان'],['بأي حاسة نميز المذاق الحامض؟','التذوق','السمع','البصر'],['الجلد عضو حاسة:','اللمس','الشم','السمع']]);
QBank('c_diet',[['أي مجموعة نتناول منها أكبر عدد من الحصص؟','الحبوب','الحلويات','الدهون'],['الغذاء المتوازن يحتوي على:','مجموعات الغذاء كلها بكميات مناسبة','الحلويات فقط','اللحوم فقط'],['النشاط البدني اليومي المناسب للطفل نحو:','60 دقيقة','5 دقائق','8 ساعات']]);
QBank('c_displace',[['كيف نقيس حجم حجر غير منتظم الشكل؟','بإزاحة الماء في مخبار مدرّج','بالمسطرة فقط','بالميزان'],['ارتفع الماء من 40 mL إلى 52 mL، فحجم الجسم:','12 cm³','52 cm³','92 cm³'],['1 mL يساوي:','1 cm³','1 m³','1 L']]);
QBank('c_candle',[['انصهار الشمع تغيّر:','فيزيائي','كيميائي','نووي'],['احتراق الشمعة تغيّر كيميائي لأنه:','تتكون مواد جديدة','يتغير الشكل فقط','يمكن إرجاعه بسهولة'],['من نواتج احتراق الشمعة:','ثاني أكسيد الكربون وبخار الماء','الحديد','الملح']]);

/* دراجة هوائية مرسومة بالمتجهات: تتجه يميناً، والعجلات والدواسات تدور مع اتجاه الحركة */
function QBike(x,gy,a,sp){const R=15,rx=x-22,fx=x+24,wy=gy-R,bx=x-1,by=wy+2,sx=x-8,sy=wy-24,hx=x+16,hy=wy-26;cx.save();cx.lineCap='round';cx.lineJoin='round';
 for(const wx of [rx,fx]){cx.strokeStyle='#1f2937';cx.lineWidth=3.2;cx.beginPath();cx.arc(wx,wy,R,0,7);cx.stroke();cx.strokeStyle='#94a3b8';cx.lineWidth=.9;for(let k=0;k<6;k++){const q=a+k*Math.PI/3;cx.beginPath();cx.moveTo(wx,wy);cx.lineTo(wx+Math.cos(q)*R,wy+Math.sin(q)*R);cx.stroke()}cx.fillStyle='#475569';cx.beginPath();cx.arc(wx,wy,2,0,7);cx.fill()}
 cx.strokeStyle='#dc2626';cx.lineWidth=3;cx.beginPath();cx.moveTo(rx,wy);cx.lineTo(bx,by);cx.lineTo(hx-2,hy+6);cx.lineTo(sx,sy+3);cx.lineTo(bx,by);cx.moveTo(rx,wy);cx.lineTo(sx,sy+3);cx.moveTo(hx-2,hy+6);cx.lineTo(fx,wy);cx.stroke();
 cx.strokeStyle='#111827';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(hx-2,hy+6);cx.lineTo(hx,hy);cx.lineTo(hx+6,hy-1);cx.stroke();cx.fillStyle='#111827';cx.fillRect(sx-6,sy-1,11,3);
 const ca=a*.8,p1=[bx+Math.cos(ca)*6,by+Math.sin(ca)*6],p2=[bx-Math.cos(ca)*6,by-Math.sin(ca)*6];
 const hip=[sx,sy-3],sh=[sx+9,sy-22],hand=[hx+4,hy];
 const leg=(p,c)=>{const dx=p[0]-hip[0],dy=p[1]-hip[1],d=Math.hypot(dx,dy),L=14,h=Math.sqrt(Math.max(0,L*L-d*d/4)),mx=hip[0]+dx/2+(-dy/d)*h*-1,my=hip[1]+dy/2+(dx/d)*h*-1;cx.strokeStyle=c;cx.lineWidth=3.6;cx.beginPath();cx.moveTo(hip[0],hip[1]);cx.lineTo(mx,my);cx.lineTo(p[0],p[1]);cx.stroke()};
 leg(p2,'#1e40af');cx.strokeStyle='#374151';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(p1[0],p1[1]);cx.lineTo(p2[0],p2[1]);cx.stroke();
 cx.strokeStyle='#0ea5e9';cx.lineWidth=5;cx.beginPath();cx.moveTo(hip[0],hip[1]);cx.lineTo(sh[0],sh[1]);cx.stroke();cx.lineWidth=2.6;cx.strokeStyle='#f0c19a';cx.beginPath();cx.moveTo(sh[0],sh[1]);cx.lineTo(hand[0],hand[1]);cx.stroke();
 cx.fillStyle='#f0c19a';cx.beginPath();cx.arc(sh[0]+4,sh[1]-7,5.5,0,7);cx.fill();cx.fillStyle='#f59e0b';cx.beginPath();cx.arc(sh[0]+3.5,sh[1]-9,6,Math.PI,0);cx.fill();
 leg(p1,'#2563eb');if(sp>0){cx.strokeStyle='rgba(15,23,42,.25)';cx.lineWidth=1.2;for(let k=0;k<3;k++){cx.beginPath();cx.moveTo(rx-R-6-k*6,wy-8+k*7);cx.lineTo(rx-R-14-k*6,wy-8+k*7);cx.stroke()}}cx.restore()}
/* ===== تجارب الصفوف 5–7 ===== */
Object.assign(S,{
/* ---------- الصف الخامس ---------- */
c_ecosys:{c:[R('k',QL('أظهر',['الكل','العوامل الحية','العوامل غير الحية']),0,2,1,0)],
 f:__yqL("58bbb0440e",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_envchange:{c:[R('c',QL('التغيّر',['لا تغيّر','جفاف','تلوث الماء','قطع الأشجار','حريق']),0,4,1,0),R('y','السنوات',0,10,1,3)],
 f:__yqL("151e0fe58b",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
c_seeds:{c:[R('s',QL('البذرة',['فول (فلقتان)','حمص (فلقتان)','قمح (فلقة واحدة)','ذرة (فلقة واحدة)']),0,3,1,0)],
 f:__yqL("7094baa3c3",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qplant(){return Qplant},set Qplant(_v_){Qplant=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_hydro:{c:[R('h','ارتفاع سقوط الماء (m)',1,20,1,8),R('q','تدفق الماء',1,10,1,5)],
 f:__yqL("e10ee6322a",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get QY(){return QY},set QY(_v_){QY=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_resources:{c:[R('r',QL('المورد',['الشمس','الرياح','الماء','النفط','الفحم','الغاز الطبيعي']),0,5,1,0)],
 f:__yqL("958a1d3d72",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
c_oil:{c:[R('c','الاستهلاك السنوي (وحدة)',1,10,1,5),R('y','السنوات',0,50,5,20)],
 f:__yqL("d386c0f36e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
c_balloon:{c:[R('a','حجم الهواء في البالون',1,10,1,6),R('m','كتلة السيارة (g)',20,200,10,60)],
 f:__yqL("252ec89156",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_elemcomp:{c:[R('m',QL('المادة',['أكسجين O₂','نيتروجين N₂','حديد Fe','ماء H₂O','ثاني أكسيد الكربون CO₂','ملح NaCl']),0,5,1,3)],
 f:__yqL("c6e3cf9a7d",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_metalprop:{c:[R('m',QL('المادة',['نحاس','ألمنيوم','حديد','كبريت','كربون (فحم)','خشب']),0,5,1,0),R('x',QL('الاختبار',['التوصيل الكهربائي','التوصيل الحراري','اللمعان والطرق']),0,2,1,0)],
 f:__yqL("091ee1f590",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QY(){return QY},set QY(_v_){QY=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_prism:{c:[R('a','زاوية سقوط الضوء (°)',20,70,1,45),R('w',QL('الضوء',['أبيض','أحمر فقط','أزرق فقط']),0,2,1,0)],
 f:__yqL("831a6b9199",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_sound:{c:[R('m',QL('الوسط',['هواء','ماء','حديد','فراغ']),0,3,1,0),R('d','المسافة (m)',10,1000,10,340)],
 f:__yqL("d5197d59f9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
/* ---------- الصف السادس ---------- */
c_bioenergy:{c:[R('m','كتلة الجسم (kg)',20,80,5,40),R('v','سرعة الجري (m/s)',1,8,.5,3),R('d','مدة النشاط (min)',5,60,5,20)],
 f:__yqL("b03b464b72",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_gears:{c:[R('a','أسنان الترس القائد',8,40,1,12),R('b','أسنان الترس المقود',8,40,1,24),R('r','سرعة القائد (دورة/دقيقة)',10,120,5,60)],
 f:__yqL("38e8a7b1d4",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_ke:{c:[R('m','الكتلة (kg)',1,20,1,5),R('v','السرعة (m/s)',0,10,.5,4)],
 f:__yqL("0145da31fa",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_weather:{c:[R('k',QL('عامل التجوية',['تجمد الماء في الشقوق','جذور النباتات','تغيّر الحرارة','الماء الحمضي']),0,3,1,0),R('y','الزمن (سنوات ×100)',0,10,1,3)],
 f:__yqL("96bb9e1e70",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qplant(){return Qplant},set Qplant(_v_){Qplant=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_rockacid:{c:[R('r',QL('الصخر',['حجر جيري (كلسي)','رخام','جرانيت','بازلت']),0,3,1,0),R('a',QL('السائل',['ماء','خل (حمض ضعيف)','حمض HCl مخفف']),0,2,1,1),R('m','الزمن (min)',0,30,1,10)],
 f:__yqL("682a8dd597",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
/* ---------- الصف السابع ---------- */
c_sediment:{c:[R('y','الزمن (ملايين السنين)',0,100,5,60),R('f','أظهر الأحافير (0 لا،1 نعم)',0,1,1,1)],
 f:__yqL("0be119925e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_}})},
c_geotime:{c:[R('e',QL('الدهر/الحقب',['ما قبل الكامبري','الحياة القديمة','الحياة المتوسطة','الحياة الحديثة']),0,3,1,3)],
 f:__yqL("3d42a57355",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_earthmotion:{c:[R('m',QL('الحركة',['حول محورها (اليوم)','حول الشمس (السنة)']),0,1,1,1),R('d','اليوم من السنة',0,365,5,80)],
 f:__yqL("96ca3e142b",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_telescope:{c:[R('fo','البعد البؤري للشيئية (cm)',30,120,5,80),R('fe','البعد البؤري للعينية (cm)',2,20,1,5)],
 f:__yqL("edd983cdcb",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_microbes:{c:[R('p',QL('مصدر العينة',['مقبض الباب','لوحة المفاتيح','الهاتف','يدان بعد الغسل','هواء الصف']),0,4,1,0),R('d','أيام الحضن',0,5,1,3)],
 f:__yqL("c313659e3f",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_conduct:{c:[R('s',QL('المحلول',['ماء مقطر','ماء صنبور','محلول سكر','محلول ملح','خل','ماء البحر']),0,5,1,3)],
 f:__yqL("b440364f4a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QY(){return QY},set QY(_v_){QY=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpart(){return Qpart},set Qpart(_v_){Qpart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_dissolution:{c:[R('T','درجة حرارة الماء (°C)',5,90,5,25),R('st',QL('التحريك',['دون تحريك','مع تحريك']),0,1,1,0),R('g',QL('حجم الحبيبات',['قطعة كبيرة','حبيبات','مسحوق']),0,2,1,1)],
 f:__yqL("260e3f2300",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpart(){return Qpart},set Qpart(_v_){Qpart=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_solub:{c:[R('s',QL('المذاب',['ملح الطعام NaCl','سكر','نترات البوتاسيوم KNO₃']),0,2,1,2),R('T','درجة الحرارة (°C)',0,100,5,40),R('m','الكتلة المضافة لكل 100 g ماء (g)',0,250,5,60)],
 f:__yqL("f3a02edb69",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
c_speed:{c:[R('d','المسافة (m)',10,200,10,100),R('tt','الزمن (s)',2,40,1,20)],
 f:__yqL("b76a452736",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get QBike(){return QBike},set QBike(_v_){QBike=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_forces:{c:[R('a','قوة الفريق الأيسر (N)',0,500,10,300),R('b','قوة الفريق الأيمن (N)',0,500,10,300)],
 f:__yqL("6852076034",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})}
});
QBank('c_ecosys',[['أي مما يلي عامل غير حي في النظام البيئي؟','ضوء الشمس','الأرنب','العشب'],['يتكوّن النظام البيئي من:','عوامل حية وغير حية','عوامل حية فقط','صخور فقط'],['أي مما يلي عامل حي؟','البكتيريا','الماء','الحرارة']]);
QBank('c_envchange',[['ما أثر قطع الأشجار في الحيوانات؟','فقدان المأوى والغذاء','زيادة أعدادها دائمًا','لا أثر له'],['من أسباب تغيّر البيئة:','الجفاف والتلوث','الألوان','الأصوات فقط'],['عند حدوث الجفاف يقل عدد الكائنات لأن:','الماء والغذاء يقلان','الضوء يزداد','الهواء يختفي']]);
QBank('c_seeds',[['بذرة الفول من:','ذوات الفلقتين','ذوات الفلقة الواحدة','النباتات اللازهرية'],['عروق أوراق القمح:','متوازية','شبكية','غير موجودة'],['تخزن البذرة الغذاء في:','الفلقات أو السويداء','الجذر','الثمرة فقط']]);
QBank('c_hydro',[['تتحول طاقة الماء الساقط في المحطة الكهرومائية إلى:','طاقة كهربائية','طاقة نووية','طاقة صوتية فقط'],['تزداد الطاقة الكهرومائية بزيادة:','ارتفاع السقوط وكمية الماء','لون الماء','درجة حرارة الهواء'],['طاقة الماء مورد:','متجدد','غير متجدد','ينفد سريعًا']]);
QBank('c_resources',[['أي الموارد التالية متجدد؟','الرياح','النفط','الفحم'],['أي الموارد التالية غير متجدد؟','الغاز الطبيعي','الشمس','الماء'],['لماذا نرشد استهلاك النفط؟','لأنه ينفد ويلوث البيئة','لأنه متجدد','لأنه رخيص جدًا']]);
QBank('c_oil',[['إذا زاد استهلاك النفط فإن مدة كفاية المخزون:','تقل','تزداد','لا تتغير'],['يُصنّف النفط موردًا:','غير متجدد','متجددًا','دائمًا'],['من طرق الترشيد:','استخدام وسائل النقل العام','ترك السيارة تعمل','زيادة الاستهلاك']]);
QBank('c_balloon',[['تتحرك السيارة الهوائية إلى الأمام لأن الهواء:','يندفع إلى الخلف','يندفع إلى الأمام','لا يتحرك'],['تفسر السيارة الهوائية قانون نيوتن:','الثالث','الأول','الصفري'],['يزداد تسارع السيارة الهوائية عند:','تقليل كتلتها','زيادة كتلتها','تفريغ البالون قبل البدء']]);
QBank('c_elemcomp',[['أي مما يلي مركّب؟','الماء H₂O','الأكسجين O₂','الحديد Fe'],['العنصر يتكوّن من:','نوع واحد من الذرات','ذرات مختلفة','جزيئات ماء'],['ثاني أكسيد الكربون CO₂ يتكوّن من عنصري:','الكربون والأكسجين','الكالسيوم والأكسجين','الكربون والهيدروجين']]);
QBank('c_metalprop',[['أي المواد التالية موصل جيد للكهرباء؟','النحاس','الكبريت','الخشب'],['من خصائص الفلزات:','اللمعان وقابلية الطرق','الهشاشة','رداءة التوصيل'],['الكبريت مادة:','لافلزية','فلزية','سبيكة']]);
QBank('c_prism',[['عند مرور الضوء الأبيض في منشور:','يتحلل إلى ألوان الطيف','يختفي','يتحول إلى لون أسود'],['أكثر ألوان الطيف انكسارًا:','البنفسجي','الأحمر','الأصفر'],['عدد ألوان الطيف المرئي:','7','3','12']]);
QBank('c_sound',[['ينتقل الصوت بأكبر سرعة في:','المواد الصلبة','الغازات','الفراغ'],['لا ينتقل الصوت في:','الفراغ','الماء','الحديد'],['سرعة الصوت في الهواء تقريبًا:','343 m/s','3 m/s','300000 km/s']]);
QBank('c_bioenergy',[['يحصل الجسم على الطاقة من:','الغذاء','الهواء فقط','الماء فقط'],['تتحرر الطاقة في الخلايا بعملية:','التنفس الخلوي','البناء الضوئي','الهضم فقط'],['كلما زادت كتلة الجسم وسرعته:','زادت طاقته الحركية','قلت طاقته الحركية','لم تتغير']]);
QBank('c_gears',[['الترسان المتعشقان يدوران:','باتجاهين متعاكسين','بالاتجاه نفسه','لا يدوران'],['الترس الأكبر عدد أسنان يدور:','أبطأ','أسرع','بالسرعة نفسها دائمًا'],['ترس قائد 12 سنًا وترس مقود 24 سنًا، فسرعة المقود:','نصف سرعة القائد','ضعف سرعة القائد','مساوية']]);
QBank('c_ke',[['قانون الطاقة الحركية:','KE = ½ m v²','KE = m g h','KE = F × d'],['إذا تضاعفت السرعة تصبح الطاقة الحركية:','أربعة أضعاف','ضعفين','نصفها'],['جسم كتلته 2 kg وسرعته 3 m/s، طاقته الحركية:','9 J','6 J','18 J']]);
QBank('c_weather',[['تجمد الماء في شقوق الصخور مثال على تجوية:','فيزيائية','كيميائية','حيوية'],['نمو جذور النباتات في الشقوق تجوية:','حيوية','كيميائية','نووية'],['الماء الحمضي يسبب تجوية:','كيميائية','فيزيائية فقط','لا يسبب']]);
QBank('c_rockacid',[['الغاز المتصاعد عند وضع الحجر الجيري في حمض:','ثاني أكسيد الكربون','الأكسجين','الهيدروجين'],['أي الصخور يذوب في الحموض بفوران؟','الحجر الجيري','الجرانيت','البازلت'],['المكوّن الرئيس للحجر الجيري:','كربونات الكالسيوم CaCO₃','كلوريد الصوديوم','ثاني أكسيد السيليكون']]);
QBank('c_sediment',[['في الطبقات الرسوبية غير المضطربة تكون الطبقة الأقدم:','في الأسفل','في الأعلى','في الوسط'],['تتكون الصخور الرسوبية من:','ترسب الفتات وتماسكه','تبريد الصهارة','الضغط والحرارة فقط'],['تحفظ الأحافير غالبًا في الصخور:','الرسوبية','النارية','المتحولة فقط']]);
QBank('c_geotime',[['عمر الأرض تقريبًا:','4600 مليون سنة','6000 سنة','100 مليون سنة'],['عاشت الديناصورات في حقب:','الحياة المتوسطة','الحياة الحديثة','ما قبل الكامبري'],['أطول فترات تاريخ الأرض:','ما قبل الكامبري','الحياة الحديثة','الحياة المتوسطة']]);
QBank('c_earthmotion',[['سبب تعاقب الليل والنهار:','دوران الأرض حول محورها','دوران الأرض حول الشمس','دوران القمر'],['سبب تعاقب الفصول الأربعة:','ميل محور الأرض ودورانها حول الشمس','بعد القمر','دوران الأرض حول محورها فقط'],['تكمل الأرض دورة حول الشمس في:','365.25 يومًا','24 ساعة','29.5 يومًا']]);
QBank('c_telescope',[['تكبير المقراب الكاسر يساوي:','fo / fe','fo × fe','fo + fe'],['عدسات المقراب الكاسر:','محدبة','مقعرة','مرايا مستوية'],['لزيادة التكبير نستخدم عينية بعدها البؤري:','أصغر','أكبر','مساوٍ للشيئية']]);
QBank('c_microbes',[['أي الأماكن أكثر تلوثًا بالأحياء الدقيقة عادة؟','الهاتف ومقبض الباب','اليدان بعد الغسل','الطبق المعقم'],['الوسط الغذائي لتنمية البكتيريا في المختبر:','الآغار','الملح','الرمل'],['يقلل غسل اليدين:','أعداد الأحياء الدقيقة','الأكسجين','الحرارة']]);
QBank('c_conduct',[['أي المحاليل التالية يوصل الكهرباء؟','محلول الملح','الماء المقطر','محلول السكر'],['يوصل المحلول الكهرباء لوجود:','أيونات حرة','جزيئات سكر','فقاعات هواء'],['الماء المقطر:','رديء التوصيل للكهرباء','موصل ممتاز','مادة فلزية']]);
QBank('c_dissolution',[['تزداد سرعة ذوبان السكر عند:','التحريك ورفع الحرارة','التبريد','استخدام قطعة كبيرة'],['المسحوق يذوب أسرع من القطعة لأن:','مساحة سطحه أكبر','كتلته أكبر','لونه أبيض'],['المذيب في محلول السكر:','الماء','السكر','الهواء']]);
QBank('c_solub',[['الذائبية هي:','أكبر كتلة من المذاب تذوب في 100 g مذيب عند درجة حرارة معينة','سرعة الذوبان','حجم المحلول'],['المحلول الذي لا يذيب كمية إضافية من المذاب عند الحرارة نفسها:','مشبع','غير مشبع','مخفف جدًا'],['تزداد ذائبية معظم المواد الصلبة في الماء:','بارتفاع درجة الحرارة','بانخفاضها','لا تتأثر']]);
QBank('c_speed',[['السرعة المتوسطة =','المسافة ÷ الزمن','الزمن ÷ المسافة','المسافة × الزمن'],['قطعت دراجة 100 m في 20 s، سرعتها:','5 m/s','2000 m/s','0.2 m/s'],['وحدة السرعة في النظام الدولي:','m/s','N','kg']]);
QBank('c_forces',[['عندما تكون القوى متزنة فإن المحصلة:','صفر','أكبر قوة','مجموع القوى'],['قوتان 300 N يمينًا و200 N يسارًا، المحصلة:','100 N يمينًا','500 N','100 N يسارًا'],['القوى غير المتزنة:','تغيّر حركة الجسم','لا تؤثر في الجسم','تجعل الجسم ساكنًا دائمًا']]);

/* ===== تجارب الصفين 8–9 ===== */
const QEL=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
const QELN=['هيدروجين','هيليوم','ليثيوم','بيريليوم','بورون','كربون','نيتروجين','أكسجين','فلور','نيون','صوديوم','مغنيسيوم','ألمنيوم','سيليكون','فسفور','كبريت','كلور','أرغون','بوتاسيوم','كالسيوم'];
function Qshells(z){const s=[];let r=z;[2,8,8,2].forEach(c=>{if(r>0){const k=Math.min(c,r);s.push(k);r-=k}});return s}
Object.assign(S,{
/* ---------- الصف الثامن ---------- */
c_dna_ext:{c:[R('s','الخطوة (1 هرس، 2 محلول الاستخلاص، 3 الترشيح، 4 الكحول البارد)',1,4,1,4),R('f',QL('الفاكهة',['فراولة','موز','كيوي']),0,2,1,0)],
 f:__yqL("d1659dee33",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
c_dna:{c:[R('n','عدد أزواج القواعد',4,16,1,10),R('sh','أظهر الترتيب (0 لولب، 1 سلم مفرود)',0,1,1,0)],
 f:__yqL("11c812f842",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_blackbox:{c:[R('b',QL('الصندوق',['كرة','مكعب','حلقة','قضيب']),0,3,1,0),R('p','عدد المسبارات',2,30,1,12),R('o',QL('اكشف المحتوى',['لا','نعم']),0,1,1,0)],
 f:__yqL("9b381cf333",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
c_ptpos:{c:[R('z','العدد الذري',1,20,1,11)],
 f:__yqL("a5c5bf8621",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qshells(){return Qshells},set Qshells(_v_){Qshells=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QEL(){return QEL},set QEL(_v_){QEL=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QELN(){return QELN},set QELN(_v_){QELN=_v_}})},
c_flame:{c:[R('e',QL('العنصر',['ليثيوم Li','صوديوم Na','بوتاسيوم K','كالسيوم Ca','نحاس Cu','باريوم Ba','سترونشيوم Sr']),0,6,1,1)],
 f:__yqL("4772b0c54e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_diver:{c:[R('p','الضغط على الزجاجة (%)',0,100,5,0)],
 f:__yqL("d8120c34e5",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_pressure:{c:[R('h','العمق (cm)',0,100,5,40),R('l',QL('السائل',['ماء','ماء مالح','زيت','زئبق']),0,3,1,0)],
 f:__yqL("1d43842f56",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_plates:{c:[R('k',QL('نوع الحدود',['متباعدة','متقاربة (محيطية–قارية)','متقاربة (قارية–قارية)','تحويلية']),0,3,1,1),R('y','الزمن (مليون سنة)',0,20,1,8)],
 f:__yqL("2c0579b13a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_}})},
/* ---------- الصف التاسع ---------- */
c_oxides:{c:[R('o',QL('الأكسيد',['أكسيد الصوديوم Na₂O','أكسيد المغنيسيوم MgO','أكسيد الكالسيوم CaO','ثاني أكسيد الكربون CO₂','ثاني أكسيد الكبريت SO₂','خماسي أكسيد الفسفور P₄O₁₀']),0,5,1,1)],
 f:__yqL("4895ea5d16",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_units:{c:[R('q',QL('الكمية',['الطول','الكتلة','الزمن','الحجم']),0,3,1,0),R('x','القيمة',1,1000,1,250)],
 f:__yqL("ec1abd50a8",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})},
c_vernier:{c:[R('k',QL('الأداة',['الورنية','الميكرومتر']),0,1,1,0),R('x','القياس الحقيقي (mm)',.5,25,.01,12.34)],
 f:__yqL("b8074028b7",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_drag:{c:[R('a','مساحة المظلة (m²)',0,30,1,10),R('m','الكتلة (kg)',20,120,5,80)],
 f:__yqL("414f174af3",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_crystal:{c:[R('s',QL('النظام البلوري',['المكعب (هاليت)','السداسي (كوارتز)','الرباعي','المعيني القائم (كبريت)','أحادي الميل (جبس)']),0,4,1,0)],
 f:__yqL("e78688679a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_minprod:{c:[R('m',QL('المعدن',['الفوسفات','البوتاس','النحاس','الحديد','الذهب']),0,4,1,0)],
 f:__yqL("5202350464",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})},
c_rain:{c:[R('r','شدة المطر (mm/h)',0,50,1,12),R('h','المدة (h)',0,12,.5,3),R('d','قطر فوهة المقياس (cm)',10,30,1,20)],
 f:__yqL("b2a28877e7",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_waterbal:{c:[R('p','الهطول (mm/سنة)',0,1000,25,400),R('e','التبخر (mm/سنة)',0,2500,50,1600),R('i','التدفق الداخل (mm)',0,2000,50,900),R('o','التدفق الخارج والاستهلاك (mm)',0,2000,50,100)],
 f:__yqL("ddd88844b1",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_porosity:{c:[R('r',QL('الصخر',['حجر رملي','حجر جيري','طين صفحي','جرانيت','بازلت حويصلي']),0,4,1,0),R('Vr','حجم العينة (cm³)',20,200,10,100)],
 f:__yqL("e9742704f1",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})}
});
QBank('c_dna_ext',[['لماذا نضيف الكحول البارد عند استخلاص DNA؟','لأن DNA لا يذوب فيه فيترسب','لتلوين DNA','لتسخين المحلول'],['وظيفة سائل الجلي في الاستخلاص:','تفكيك الأغشية الدهنية للخلايا','ترسيب الملح','تبريد الخليط'],['يظهر DNA المستخلص على شكل:','خيوط بيضاء','بلورات زرقاء','غاز']]);
QBank('c_dna',[['القاعدة التي ترتبط مع الأدينين A:','الثايمين T','الجوانين G','السايتوسين C'],['شكل جزيء DNA:','لولب مزدوج','حلقة مفردة','خط مستقيم واحد'],['يتكون عمودا جزيء DNA من:','السكر والفوسفات','القواعد النيتروجينية','البروتينات']]);
QBank('c_blackbox',[['يستدل العلماء على تركيب الذرة بطريقة:','غير مباشرة','الرؤية المباشرة بالعين','اللمس'],['زيادة عدد المسبارات في الصندوق المغلق تجعل الاستنتاج:','أدق','أقل دقة','مستحيلًا'],['التجربة التي استنتج منها رذرفورد وجود النواة:','تشتت جسيمات ألفا','التحليل الكهربائي','كشف اللهب']]);
QBank('c_ptpos',[['رقم دورة العنصر يساوي:','عدد مستويات الطاقة المشغولة','عدد البروتونات','عدد النيوترونات'],['العنصر الذي توزيعه 2,8,1 يقع في:','الدورة 3 المجموعة 1','الدورة 1 المجموعة 3','الدورة 2 المجموعة 8'],['عناصر المجموعة 18:','الغازات النبيلة','الفلزات القلوية','الهالوجينات']]);
QBank('c_flame',[['لون لهب الصوديوم:','أصفر برتقالي','أخضر','بنفسجي'],['لون لهب النحاس:','أخضر مزرق','أحمر قرمزي','أصفر'],['سبب ظهور اللون في كشف اللهب:','عودة الإلكترونات المثارة إلى مستوياتها وإطلاق ضوء','احتراق الفلز كليًا','تبخر الماء']]);
QBank('c_diver',[['يغوص الغواص عند الضغط على الزجاجة لأن:','الهواء داخله ينضغط فتزداد كثافته','كتلته تقل','الماء يتبخر'],['ينتقل الضغط في السائل المحصور بالتساوي وفق قاعدة:','باسكال','أرخميدس','نيوتن'],['يطفو الجسم عندما تكون كثافته:','أقل من كثافة السائل','أكبر من كثافة السائل','تساوي صفرًا']]);
QBank('c_pressure',[['يزداد ضغط السائل بزيادة:','العمق والكثافة','مساحة الإناء','شكل الإناء'],['قانون ضغط السائل:','P = ρ g h','P = m a','P = F × d'],['الضغط عند عمق 10 m في الماء (ρ=1000, g=10) يساوي:','100000 Pa','1000 Pa','10 Pa']]);
QBank('c_plates',[['عند الحدود المتباعدة:','تتكون قشرة محيطية جديدة','تتكون الجبال الالتوائية','تندس صفيحة تحت أخرى'],['تكوّنت جبال الهيمالايا بسبب:','تصادم صفيحتين قاريتين','تباعد صفيحتين','انزلاق جانبي'],['صدع البحر الميت مثال على حدود:','تحويلية','متباعدة','متقاربة']]);
QBank('c_oxides',[['أكاسيد الفلزات تذوب في الماء مكوّنة محاليل:','قاعدية','حمضية','متعادلة دائمًا'],['ثاني أكسيد الكبريت SO₂ أكسيد:','حمضي','قاعدي','متعادل'],['MgO + H₂O ←','Mg(OH)₂','MgH₂','MgCO₃']]);
QBank('c_units',[['الوحدة الأساسية للكتلة في النظام الدولي:','الكيلوغرام','الغرام','الطن'],['250 cm تساوي:','2.5 m','25 m','0.25 m'],['الوحدة الأساسية للزمن:','الثانية','الدقيقة','الساعة']]);
QBank('c_vernier',[['دقة الورنية الشائعة:','0.1 mm','1 mm','0.01 mm'],['أنسب أداة لقياس قطر سلك رفيع:','الميكرومتر','المسطرة المترية','شريط القياس'],['دقة الميكرومتر:','0.01 mm','0.1 mm','1 cm']]);
QBank('c_drag',[['تزداد مقاومة الهواء بزيادة:','السرعة ومساحة السطح','الكتلة فقط','درجة الحرارة فقط'],['عند السرعة الحدية تكون محصلة القوى:','صفرًا','أكبر ما يمكن','تساوي الوزن'],['تفتح المظلة لـ:','زيادة مقاومة الهواء وتقليل السرعة','زيادة الوزن','زيادة التسارع']]);
QBank('c_crystal',[['من عناصر الشكل الخارجي للبلورة:','الأوجه والأحرف والزوايا','اللون والرائحة','الكتلة والحجم'],['يتبلور الهاليت (ملح الصخر) في النظام:','المكعب','السداسي','أحادي الميل'],['يتبلور الكوارتز في النظام:','السداسي','المكعب','الرباعي']]);
QBank('c_minprod',[['يشتهر الأردن بإنتاج:','الفوسفات والبوتاس','الذهب والماس','النحاس والفضة'],['يستخرج البوتاس في الأردن من:','البحر الميت','خليج العقبة','وادي رم'],['من استخدامات الفوسفات:','صناعة الأسمدة','صناعة الزجاج فقط','صناعة الوقود']]);
QBank('c_rain',[['تقاس كمية الأمطار بوحدة:','mm','kg','°C'],['مطر شدته 10 mm/h لمدة 3 ساعات، كمية الهطول:','30 mm','13 mm','3.3 mm'],['أداة قياس الأمطار:','مقياس المطر','البارومتر','الأنيمومتر']]);
QBank('c_waterbal',[['الموازنة المائية =','المدخلات − المخرجات','المدخلات + المخرجات','التبخر فقط'],['ينخفض مستوى البحر الميت لأن:','التبخر والاستهلاك أكبر من المدخلات','الهطول كبير','لا يوجد تبخر'],['من مدخلات المسطح المائي:','الهطول والتدفق الداخل','التبخر','التسرب للخارج']]);
QBank('c_porosity',[['المسامية هي:','نسبة حجم الفراغات إلى حجم الصخر','سرعة مرور الماء','كتلة الصخر'],['صخر حجمه 100 cm³ امتص 25 cm³ ماء، مساميته:','25%','4%','75%'],['الصخر الأقل مسامية:','الجرانيت','الحجر الرملي','الحجر الجيري']]);

/* ===== تجارب الصف العاشر ===== */
const QZ=[['H',1],['He',2],['Li',3],['Be',4],['B',5],['C',6],['N',7],['O',8],['F',9],['Ne',10],['Na',11],['Mg',12],['Al',13],['Si',14],['P',15],['S',16],['Cl',17],['Ar',18],['K',19],['Ca',20],['Sc',21],['Ti',22],['V',23],['Cr',24],['Mn',25],['Fe',26],['Co',27],['Ni',28],['Cu',29],['Zn',30],['Ga',31],['Ge',32],['As',33],['Se',34],['Br',35],['Kr',36]];
function Qaufbau(z){const O=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6]];let r=z;const out=[];for(const[o,c]of O){if(r<=0)break;const k=Math.min(c,r);out.push([o,k,c]);r-=k}if(z===24){out[out.length-2]=['4s',1,2];out[out.length-1]=['3d',5,10]}if(z===29){out[out.length-2]=['4s',1,2];out[out.length-1]=['3d',10,10]}return out}
function Qstar(x,y,r,col){const g=cx.createRadialGradient(x,y,1,x,y,r*2.4);g.addColorStop(0,'#fff');g.addColorStop(.3,col);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*2.4,0,7);cx.fill()}
function QstarCol(T){const t=Cl((T-3000)/27000,0,1);if(T<5000)return`rgb(255,${Math.round(120+100*(T-3000)/2000)},${Math.round(60+60*(T-3000)/2000)})`;if(T<7500)return`rgb(255,${Math.round(230+25*(T-5000)/2500)},${Math.round(150+90*(T-5000)/2500)})`;return`rgb(${Math.round(240-80*t)},${Math.round(240-40*t)},255)`}
Object.assign(S,{
/* ---------- أحياء ---------- */
c_fossil:{c:[R('k',QL('نوع الأحفورة',['قالب','طابع (أثر)','متحجرة','محفوظة في الكهرمان']),0,3,1,0),R('y','الزمن (مليون سنة)',0,100,5,50)],
 f:__yqL("061d88c581",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_virus:{c:[R('r','عدد من يعديهم المصاب الواحد (R₀)',.5,5,.1,2.5),R('vac','نسبة الملقحين (%)',0,90,5,0),R('d','الأيام',0,120,5,40)],
 f:__yqL("166457de90",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
c_prion:{c:[R('n','عدد البريونات الشاذة الابتدائي',1,10,1,1),R('t2','الزمن (أشهر)',0,24,1,6)],
 f:__yqL("4a8559c941",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_protist:{c:[R('p',QL('الطلائعي',['الأميبا','البراميسيوم','اليوغلينا','الدياتومات']),0,3,1,0)],
 f:__yqL("ff68678f04",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
/* ---------- فيزياء ---------- */
c_forcetable:{c:[R('F1','القوة الأولى (N)',0,10,.5,4),R('a1','زاويتها (°)',0,360,5,0),R('F2','القوة الثانية (N)',0,10,.5,3),R('a2','زاويتها (°)',0,360,5,90)],
 f:__yqL("2db380f5c2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_airtrack:{c:[R('v0','السرعة الابتدائية (m/s)',0,2,.1,.4),R('a','التسارع (m/s²)',-.5,.5,.05,.2)],
 f:__yqL("9bcff1d98b",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
c_freefall:{c:[R('h','الارتفاع (m)',.5,3,.1,1.5)],
 f:__yqL("e764123f93",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_fma:{c:[R('F','القوة المحصلة (N)',0,20,.5,6),R('m','الكتلة (kg)',.5,10,.5,2)],
 f:__yqL("c242e3633f",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_crash:{c:[R('v','السرعة قبل التصادم (km/h)',10,100,5,50),R('m','كتلة الدمية (kg)',20,90,5,70),R('b',QL('الحماية',['دون حزام','حزام أمان','حزام + وسادة هوائية']),0,2,1,1)],
 f:__yqL("f2700064e2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
/* ---------- كيمياء ---------- */
c_spectrum:{c:[R('e',QL('العنصر',['هيدروجين','هيليوم','صوديوم','زئبق','نيون']),0,4,1,0),R('k',QL('نوع الطيف',['طيف انبعاث','طيف امتصاص']),0,1,1,0)],
 f:__yqL("34f86f456d",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
c_orbitals:{c:[R('o',QL('الفلك',['1s','2s','2pₓ','2p_y','2p_z','3d (dxy)','3d (dz²)']),0,6,1,2)],
 f:__yqL("4cf5dbb65b",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_photoelec:{c:[R('l','الطول الموجي للضوء (nm)',200,700,10,400),R('I','شدة الضوء',1,10,1,5),R('m',QL('الفلز',['سيزيوم (2.1 eV)','صوديوم (2.3 eV)','زنك (4.3 eV)']),0,2,1,1)],
 f:__yqL("5aeeb51ad8",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QY(){return QY},set QY(_v_){QY=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_config:{c:[R('z','العدد الذري',1,36,1,8)],
 f:__yqL("bb9da867dc",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qaufbau(){return Qaufbau},set Qaufbau(_v_){Qaufbau=_v_},get QZ(){return QZ},set QZ(_v_){QZ=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_trends:{c:[R('p',QL('الخاصية',['نصف القطر الذري','طاقة التأين الأولى','السالبية الكهربائية']),0,2,1,0),R('z','العنصر المختار (Z)',1,20,1,11)],
 f:__yqL("82c66e73bf",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QZ(){return QZ},set QZ(_v_){QZ=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_formula:{c:[R('c',QL('الأيون الموجب',['Na⁺','K⁺','Mg²⁺','Ca²⁺','Al³⁺','NH₄⁺']),0,5,1,2),R('a',QL('الأيون السالب',['Cl⁻','O²⁻','S²⁻','OH⁻','NO₃⁻','SO₄²⁻','PO₄³⁻','CO₃²⁻']),0,7,1,0)],
 f:__yqL("deeee229ef",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_alloy:{c:[R('a',QL('السبيكة',['البرونز (نحاس + قصدير)','النحاس الأصفر (نحاس + خارصين)','الفولاذ (حديد + كربون)','الفولاذ المقاوم للصدأ (حديد + كروم + نيكل)']),0,3,1,2),R('p','نسبة العنصر المضاف (%)',0,40,1,10)],
 f:__yqL("745237efca",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
/* ---------- علوم الأرض ---------- */
c_rocks:{c:[R('r',QL('العينة',['جرانيت','بازلت','حجر رملي','حجر جيري','رخام','نايس','حجر الخفاف']),0,6,1,0)],
 f:__yqL("95d1553bd1",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})},
c_cooling:{c:[R('r','معدل التبريد (سريع ← بطيء)',1,10,1,8)],
 f:__yqL("d3029ad4cd",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_evap:{c:[R('s',QL('المحلول',['ماء البحر (هاليت)','محلول الجبس','محلول كربونات الكالسيوم']),0,2,1,0),R('e','نسبة التبخر (%)',0,100,5,60)],
 f:__yqL("fc10c1b51e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_stars:{c:[R('c',QL('الكوكبة',['الدب الأكبر','الجبار','ذات الكرسي','الحمل','الثور','الأسد']),0,5,1,0),R('l','أظهر الخطوط (0 لا،1 نعم)',0,1,1,1)],
 f:__yqL("3b9e957155",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstar(){return Qstar},set Qstar(_v_){Qstar=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
c_starcolor:{c:[R('T','درجة حرارة سطح النجم (K)',3000,30000,500,5800)],
 f:__yqL("5fc7d22243",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QstarCol(){return QstarCol},set QstarCol(_v_){QstarCol=_v_},get Qstar(){return Qstar},set Qstar(_v_){Qstar=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_magnitude:{c:[R('L','لمعان النجم الحقيقي (× الشمس)',.01,10000,.01,1),R('d','بعده عن الأرض (سنة ضوئية)',1,1000,1,10)],
 f:__yqL("8c08237746",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstar(){return Qstar},set Qstar(_v_){Qstar=_v_},get QY(){return QY},set QY(_v_){QY=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_blackhole:{c:[R('M','كتلة الجسم المركزي',1,10,1,4),R('d','بعد الكرة عن المركز',1,10,.5,6)],
 f:__yqL("e1a26d0f61",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
c_starlife:{c:[R('m',QL('كتلة النجم',['مثل الشمس','أكبر من الشمس بكثير (>8 مرات)']),0,1,1,0),R('s','المرحلة',0,4,1,0)],
 f:__yqL("81937c9851",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QW(){return QW},set QW(_v_){QW=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})}
});
QBank('c_fossil',[['الأحفورة هي:','بقايا أو آثار كائن حي قديم محفوظة في الصخور','صخر ناري','معدن نقي'],['أثر قدم ديناصور على صخر تصلب مثال على:','الطابع (الأثر)','الكهرمان','القالب الداخلي'],['تعد الأحافير دليلًا على:','تغيّر الكائنات عبر الزمن (التطور)','ثبات الكائنات','عمر النجوم']]);
QBank('c_virus',[['يقل انتشار الفيروس عندما:','يزداد عدد الملقحين','يزداد R₀','يقل غسل اليدين'],['الفيروس لا يتكاثر إلا:','داخل خلية حية','في الماء','في الهواء الجاف'],['إذا كان R₀ أكبر من 1 فإن العدوى:','تنتشر','تتوقف فورًا','لا تتأثر']]);
QBank('c_prion',[['البريونات هي:','بروتينات مطوية بشكل شاذ','فيروسات','بكتيريا'],['تتكاثر البريونات عن طريق:','تحويل البروتينات السليمة إلى شاذة','الانقسام الثنائي','حقن مادتها الوراثية'],['تحتوي البريونات على مادة وراثية:','لا تحتوي','DNA فقط','RNA فقط']]);
QBank('c_protist',[['تتحرك الأميبا بـ:','الأقدام الكاذبة','الأهداب','السوط'],['يتحرك البراميسيوم بـ:','الأهداب','الأقدام الكاذبة','الأجنحة'],['اليوغلينا تحتوي على:','بلاستيدات خضراء وسوط','أهداب فقط','جدار سيليكوني']]);
QBank('c_forcetable',[['محصلة قوتين 3 N و4 N متعامدتين:','5 N','7 N','1 N'],['القوة الموازنة تساوي المحصلة مقدارًا و:','تعاكسها اتجاهًا','توازيها اتجاهًا','تتعامد معها'],['تُستخدم طاولة القوى لإيجاد:','محصلة قوتين أو أكثر عمليًا','الكتلة','الكثافة']]);
QBank('c_airtrack',[['يستخدم المدرج الهوائي لـ:','تقليل الاحتكاك','زيادة الاحتكاك','قياس الكتلة'],['ميل منحنى (السرعة–الزمن) يمثل:','التسارع','الإزاحة','القوة'],['إذا كان التسارع صفرًا فإن الحركة:','بسرعة ثابتة','متسارعة','متباطئة دائمًا']]);
QBank('c_freefall',[['قيمة تسارع السقوط الحر قرب سطح الأرض تقريبًا:','9.8 m/s²','1.6 m/s²','98 m/s²'],['يحسب g من الارتفاع والزمن بالعلاقة:','g = 2h / t²','g = h × t','g = h / 2t'],['في السقوط الحر تزداد المسافة المقطوعة في كل ثانية لأن:','الحركة متسارعة','السرعة ثابتة','الكتلة تزداد']]);
QBank('c_fma',[['القانون الثاني لنيوتن:','F = m a','F = m v','F = m g h'],['إذا تضاعفت القوة وثبتت الكتلة فإن التسارع:','يتضاعف','يقل للنصف','لا يتغير'],['قوة 10 N على كتلة 2 kg تكسبها تسارعًا:','5 m/s²','20 m/s²','0.2 m/s²']]);
QBank('c_crash',[['حزام الأمان يقلل القوة المؤثرة على الراكب لأنه:','يزيد زمن التوقف','يزيد السرعة','يقلل الكتلة'],['الدفع يساوي:','التغير في الزخم','الكتلة × التسارع × الزمن²','الطاقة الحركية'],['الوسادة الهوائية:','تزيد زمن التصادم فتقل القوة','تزيد القوة','لا تؤثر']]);
QBank('c_spectrum',[['ينتج الطيف الخطي عن:','انتقال الإلكترونات بين مستويات الطاقة','احتراق الغاز','انعكاس الضوء'],['الطيف الخطي لكل عنصر:','مميز له كبصمة الإصبع','متشابه لكل العناصر','متصل دائمًا'],['يقع اللون الأحمر عند أطوال موجية:','أطول من البنفسجي','أقصر من البنفسجي','مساوية للأزرق']]);
QBank('c_orbitals',[['شكل الفلك s:','كروي','فصّان','أربعة فصوص'],['عدد أفلاك تحت المستوى p:','3','1','5'],['أقصى عدد من الإلكترونات في الفلك الواحد:','2','8','6']]);
QBank('c_photoelec',[['تتحرر الإلكترونات في الظاهرة الكهروضوئية عندما تكون طاقة الفوتون:','أكبر من اقتران الشغل','أقل من اقتران الشغل','صفرًا'],['زيادة شدة الضوء (فوق التردد الحرج) تزيد:','عدد الإلكترونات المتحررة','طاقة كل إلكترون','اقتران الشغل'],['الضوء ذو الطول الموجي الأقصر طاقته:','أكبر','أصغر','مساوية']]);
QBank('c_config',[['التوزيع الإلكتروني للأكسجين (8O):','1s² 2s² 2p⁴','1s² 2s² 2p⁶','1s² 2p⁶'],['ينص مبدأ أوفباو على أن الإلكترونات تملأ:','الأفلاك الأقل طاقة أولًا','الأفلاك الأعلى طاقة أولًا','عشوائيًا'],['تنص قاعدة هوند على:','توزيع الإلكترونات منفردة في الأفلاك المتساوية الطاقة أولًا','وضع 3 إلكترونات في الفلك','ملء d قبل s دائمًا']]);
QBank('c_trends',[['يقل نصف القطر الذري عبر الدورة لأن:','شحنة النواة الفعالة تزداد','عدد المستويات يزداد','الكتلة تقل'],['العنصر الأعلى سالبية كهربائية:','الفلور','الصوديوم','الهيليوم'],['تقل طاقة التأين بالنزول في المجموعة لأن:','بعد الإلكترون الخارجي عن النواة يزداد','شحنة النواة تقل','عدد البروتونات يقل']]);
QBank('c_formula',[['صيغة كلوريد المغنيسيوم:','MgCl₂','MgCl','Mg₂Cl'],['صيغة أكسيد الألمنيوم:','Al₂O₃','AlO','Al₃O₂'],['صيغة كبريتات الصوديوم:','Na₂SO₄','NaSO₄','Na(SO₄)₂']]);
QBank('c_alloy',[['البرونز سبيكة من:','النحاس والقصدير','الحديد والكربون','النحاس والخارصين'],['السبيكة أصلب من الفلز النقي لأن:','الذرات المختلفة تمنع انزلاق الطبقات','ذراتها متماثلة','تحتوي ماء'],['الفولاذ المقاوم للصدأ يحتوي على:','الكروم والنيكل','القصدير','الذهب']]);
QBank('c_rocks',[['الرخام صخر متحول أصله:','الحجر الجيري','الجرانيت','البازلت'],['الجرانيت صخر:','ناري جوفي','رسوبي','متحول'],['يطفو حجر الخفاف على الماء بسبب:','الفراغات الغازية الكثيرة','كثافته العالية','بلوراته الكبيرة']]);
QBank('c_cooling',[['التبريد البطيء للصهارة ينتج بلورات:','كبيرة','دقيقة جدًا','لا يكوّن بلورات'],['البازلت بلوراته دقيقة لأنه:','تبرد بسرعة على السطح','تبرد ببطء في الأعماق','رسوبي'],['التبريد المفاجئ جدًا قد ينتج:','زجاجًا بركانيًا','رخامًا','حجرًا جيريًا']]);
QBank('c_evap',[['تتكون الصخور الرسوبية الكيميائية بـ:','ترسب المعادن من محاليلها بالتبخر','تبريد الصهارة','تراكم الفتات'],['من أمثلة الصخور الرسوبية الكيميائية:','الهاليت والجبس','الجرانيت','البازلت'],['تتبلور المعادن عندما يصبح المحلول:','مشبعًا','مخففًا جدًا','باردًا جدًا فقط']]);
QBank('c_stars',[['الكوكبة هي:','مجموعة نجوم تبدو متجاورة من الأرض','كوكب كبير','مجرة'],['عدد كوكبات البروج:','12','88','7'],['تساعد كوكبة الدب الأكبر على تحديد:','النجم القطبي','الشمس','القمر']]);
QBank('c_starcolor',[['النجوم الأسخن لونها:','أزرق','أحمر','برتقالي'],['تصنف الشمس نجمًا لونه:','أصفر','أزرق','أحمر'],['درجة حرارة سطح الشمس تقريبًا:','5800 K','30000 K','1000 K']]);
QBank('c_magnitude',[['يعتمد السطوع الظاهري للنجم على:','لمعانه الحقيقي وبعده عنا','لونه فقط','عمره فقط'],['كلما قل القدر الظاهري للنجم كان:','ألمع','أخفت','أبعد'],['إذا تضاعف بعد النجم يقل سطوعه الظاهري إلى:','الربع','النصف','الثلث']]);
QBank('c_blackhole',[['الثقب الأسود:','كتلة هائلة في حجم صغير لا يفلت منها الضوء','نجم بارد','كوكب مظلم'],['يمثّل الغشاء المطاطي في النموذج:','انحناء الزمكان','سطح الأرض','الغلاف الجوي'],['يتكون الثقب الأسود من:','انهيار نجم ضخم جدًا','قزم أبيض','سديم صغير']]);
QBank('c_starlife',[['تبدأ حياة النجم في:','سديم','مستعر أعظم','ثقب أسود'],['تنتهي النجوم المشابهة للشمس بـ:','قزم أبيض','ثقب أسود','نجم نيوتروني'],['النجوم الضخمة جدًا تنتهي بـ:','مستعر أعظم','قزم أبيض فقط','سديم كوكبي فقط']]);

/* ===== تجارب كيمياء التوجيهي ===== */
Object.assign(S,{
c_evaprate:{c:[R('l',QL('السائل',['ماء','إيثانول','أسيتون','زيت']),0,3,1,0),R('T','درجة الحرارة (°C)',10,60,1,25),R('A','مساحة السطح (cm²)',5,100,5,30),R('w',QL('تيار الهواء',['ساكن','مروحة']),0,1,1,0)],
 f:__yqL("93aa8077b0",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_solids:{c:[R('k',QL('نوع المادة الصلبة',['أيونية (NaCl)','جزيئية (ثلج H₂O)','تساهمية شبكية (الماس)','فلزية (Cu)']),0,3,1,0)],
 f:__yqL("a33ca9abd3",{__proto__:null,get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_colligative:{c:[R('m','التركيز المولالي (mol/kg)',0,3,.1,1),R('i',QL('المذاب',['سكر (i=1)','NaCl (i=2)','CaCl₂ (i=3)']),0,2,1,1)],
 f:__yqL("afb5b909ef",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpart(){return Qpart},set Qpart(_v_){Qpart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_sublime:{c:[R('T','درجة الحرارة (°C)',20,110,5,60),R('c',QL('الوعاء',['مفتوح','مغلق']),0,1,1,1)],
 f:__yqL("24ee049628",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_kc:{c:[R('a','[A]₀ ابتدائي (M)',.1,2,.1,1),R('b','[B]₀ ابتدائي (M)',.1,2,.1,1),R('K','ثابت الاتزان Kc',.1,50,.1,4)],
 f:__yqL("83dee7b3fb",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_weakacid:{c:[R('a',QL('الحمض',['HF (Ka=6.8×10⁻⁴)','CH₃COOH (Ka=1.8×10⁻⁵)','HCN (Ka=4.9×10⁻¹⁰)','HCl (قوي)']),0,3,1,1),R('c','التركيز (M)',.001,1,.001,.1)],
 f:__yqL("85fa7ad0e3",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_buffer:{c:[R('r','نسبة [CH₃COO⁻] / [CH₃COOH]',.1,10,.1,1),R('add',QL('أضف',['لا شيء','0.01 mol حمض HCl','0.01 mol قاعدة NaOH']),0,2,1,0),R('s',QL('النظام',['محلول منظم (0.1 M)','ماء نقي']),0,1,1,0)],
 f:__yqL("bd80a9b980",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
c_ratelaw:{c:[R('a','[A] (M)',.1,1,.05,.4),R('b','[B] (M)',.1,1,.05,.4),R('m','رتبة A (m)',0,2,1,1),R('n','رتبة B (n)',0,2,1,2)],
 f:__yqL("ca110d5dad",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
c_redox:{c:[R('r',QL('التفاعل',['Zn + Cu²⁺ → Zn²⁺ + Cu','Mg + 2H⁺ → Mg²⁺ + H₂','2Na + Cl₂ → 2NaCl','Fe²⁺ + Ce⁴⁺ → Fe³⁺ + Ce³⁺']),0,3,1,0),R('s','الخطوة',0,2,1,2)],
 f:__yqL("cc517e89cd",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})}
});
QBank('c_evaprate',[['أي العوامل التالية يزيد سرعة التبخر؟','زيادة مساحة السطح','خفض درجة الحرارة','تغطية الإناء'],['يتبخر الأسيتون أسرع من الماء لأن:','قوى التجاذب بين جزيئاته أضعف','كثافته أكبر','لونه مختلف'],['التبخر يحدث:','عند سطح السائل وعند أي درجة حرارة','عند درجة الغليان فقط','داخل السائل فقط']]);
QBank('c_solids',[['الماس مثال على المواد الصلبة:','التساهمية الشبكية','الجزيئية','الأيونية'],['المواد الصلبة الأيونية موصلة للكهرباء:','في الحالة المنصهرة','في الحالة الصلبة','لا توصل أبدًا'],['الصلب الجزيئي له درجة انصهار:','منخفضة نسبيًا','عالية جدًا دائمًا','لا ينصهر']]);
QBank('c_colligative',[['الخصائص الجامعة تعتمد على:','عدد دقائق المذاب','نوع المذاب الكيميائي','لون المحلول'],['أي المحاليل التالية (بالمولالية نفسها) له أقل درجة تجمد؟','CaCl₂','NaCl','السكر'],['يرش الملح على الطرق في الشتاء لأنه:','يخفض درجة تجمد الماء','يرفع درجة تجمد الماء','يذيب الإسفلت']]);
QBank('c_sublime',[['التسامي هو تحول المادة من:','الصلبة إلى الغازية مباشرة','السائلة إلى الغازية','الغازية إلى السائلة'],['في الوعاء المغلق يصل تسامي اليود إلى:','اتزان ديناميكي','توقف تام للتفاعل','تحول كامل إلى غاز'],['من خصائص الاتزان الديناميكي:','تساوي سرعتي التفاعلين المتعاكسين','توقف الجزيئات عن الحركة','عدم وجود نواتج']]);
QBank('c_kc',[['في تفاعل A + B ⇌ 2C يكون تعبير Kc:','[C]² / ([A][B])','[A][B] / [C]²','[C] / [A][B]'],['يُستخدم جدول ICE لحساب:','التراكيز عند الاتزان','درجة الغليان','الكتلة المولية'],['إذا كانت قيمة Kc كبيرة جدًا فإن الاتزان يميل نحو:','النواتج','المتفاعلات','لا يميل']]);
QBank('c_weakacid',[['الحمض الضعيف:','يتأين جزئيًا في الماء','يتأين كليًا','لا يذوب'],['[H₃O⁺] لحمض ضعيف يُحسب تقريبًا بـ:','√(Ka × C)','Ka × C','C / Ka'],['كلما زادت قيمة Ka كان الحمض:','أقوى','أضعف','متعادلًا']]);
QBank('c_buffer',[['المحلول المنظم:','يقاوم التغير في pH','يغير pH بشدة','لا يحتوي على حمض'],['يتكون محلول الأسيتات المنظم من:','حمض ضعيف وملحه','حمض قوي وقاعدة قوية','ماء وملح الطعام'],['معادلة هندرسون:','pH = pKa + log([A⁻]/[HA])','pH = −log[OH⁻]','pH = Ka × C']]);
QBank('c_ratelaw',[['تُحدد رتبة التفاعل:','تجريبيًا','من المعادلة الموزونة فقط','من لون المواد'],['إذا تضاعف [A] فتضاعفت السرعة 4 مرات فإن رتبة A:','2','1','0'],['الرتبة الكلية للتفاعل تساوي:','مجموع رتب المتفاعلات','حاصل ضرب الرتب','عدد النواتج']]);
QBank('c_redox',[['التأكسد هو:','فقد إلكترونات وزيادة عدد التأكسد','كسب إلكترونات','نقصان عدد التأكسد'],['في التفاعل Zn + Cu²⁺ → Zn²⁺ + Cu العامل المؤكسد:','Cu²⁺','Zn','Zn²⁺'],['عدد تأكسد العنصر في حالته الحرة:','صفر','+1','−1']]);

/* ===== طبقة الجودة البصرية v2: أدوات رسم واقعية مشتركة (تتجاوز التعريفات السابقة) ===== */
function Qshade(c,a){if(typeof c!=='string')return c;let m=c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!m)return c;let h=m[1];if(h.length===3)h=h.split('').map(x=>x+x).join('');let r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);const f=a<0?0:255,p=Math.abs(a);r=Math.round(r+(f-r)*p);g=Math.round(g+(f-g)*p);b=Math.round(b+(f-b)*p);return 'rgb('+r+','+g+','+b+')'}
function Qrr(x,y,w,h,r,f,s,lw){cx.beginPath();cx.roundRect(x,y,w,h,Math.max(0,Math.min(r||0,Math.abs(w)/2,Math.abs(h)/2)));if(f){if(typeof f==='string'&&/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(f)&&Math.abs(h)>7&&Math.abs(w)>7){const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,Qshade(f,.22));g.addColorStop(.5,f);g.addColorStop(1,Qshade(f,-.18));cx.fillStyle=g}else cx.fillStyle=f;cx.fill();if(typeof f==='string'&&f[0]==='#'&&Math.abs(h)>12&&Math.abs(w)>12){cx.save();cx.clip();cx.fillStyle='rgba(255,255,255,.14)';cx.fillRect(x,y,w,Math.min(4,h*.15));cx.restore();cx.beginPath();cx.roundRect(x,y,w,h,Math.max(0,Math.min(r||0,Math.abs(w)/2,Math.abs(h)/2)))}}if(s){cx.strokeStyle=s;cx.lineWidth=lw||1.5;cx.stroke()}}
function Qpanel(x,y,w,h,title){cx.save();cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.roundRect(x+1,y+4,w,h,12);cx.fill();const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(22,42,68,.92)');g.addColorStop(1,'rgba(6,16,30,.92)');cx.fillStyle=g;cx.beginPath();cx.roundRect(x,y,w,h,12);cx.fill();cx.restore();cx.save();cx.beginPath();cx.roundRect(x,y,w,h,12);cx.clip();const gl=cx.createLinearGradient(0,y,0,y+26);gl.addColorStop(0,'rgba(125,211,252,.22)');gl.addColorStop(1,'rgba(125,211,252,0)');cx.fillStyle=gl;cx.fillRect(x,y,w,26);cx.restore();cx.save();const sg=cx.createLinearGradient(x,y,x+w,y+h);sg.addColorStop(0,'rgba(125,211,252,.65)');sg.addColorStop(.5,'rgba(125,211,252,.18)');sg.addColorStop(1,'rgba(167,139,250,.5)');cx.strokeStyle=sg;cx.lineWidth=1.4;cx.beginPath();cx.roundRect(x+.5,y+.5,w-1,h-1,12);cx.stroke();cx.restore();if(title){QT(title,x+w/2,y+18,'#fde68a',12);cx.fillStyle='rgba(253,230,138,.35)';cx.fillRect(x+w*.2,y+25,w*.6,1)}}
function Qbar(x,y,w,h,f,col,lab,val){cx.save();cx.beginPath();cx.roundRect(x,y,w,h,h/2);cx.fillStyle='rgba(2,8,20,.6)';cx.fill();cx.strokeStyle='rgba(255,255,255,.14)';cx.lineWidth=1;cx.stroke();const fw=Math.max(h,w*Cl(f,0,1)),c=col||'#22d3ee';cx.beginPath();cx.roundRect(x,y,fw,h,h/2);const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,Qshade(c,.35));g.addColorStop(.55,c);g.addColorStop(1,Qshade(c,-.25));cx.fillStyle=/^#/.test(c)?g:c;cx.fill();cx.shadowBlur=0;cx.fillStyle='rgba(255,255,255,.28)';cx.beginPath();cx.roundRect(x+2,y+1,Math.max(0,fw-4),Math.max(1,h*.35),h/3);cx.fill();cx.restore();if(lab)QT(lab,x+w,y-5,'#cbd5e1',11,'right');if(val!=null)QT(val,x,y-5,'#fde68a',11,'left')}
function Qemo(e,x,y,z){z=z||28;cx.save();if(z>=22){cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(x,y+z*.48,z*.36,z*.08,0,0,7);cx.fill()}cx.font=z+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(e,x,y);cx.restore()}
function Qsky(a,b,gy){gy=gy||H;const g=cx.createLinearGradient(0,0,0,gy);g.addColorStop(0,Qshade(a||'#7dd3fc',-.12));g.addColorStop(.6,a||'#7dd3fc');g.addColorStop(1,b||'#e0f2fe');cx.fillStyle=g;cx.fillRect(0,0,W,gy);const s=cx.createRadialGradient(W*.85,gy*.12,4,W*.85,gy*.12,gy*.9);s.addColorStop(0,'rgba(255,250,220,.55)');s.addColorStop(.25,'rgba(255,250,220,.12)');s.addColorStop(1,'rgba(255,250,220,0)');cx.fillStyle=s;cx.fillRect(0,0,W,gy);cx.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<3;i++){const cxp=(90+i*210+(performance.now()/90)%W)%(W+120)-60,cy=24+i*14;cx.beginPath();cx.ellipse(cxp,cy,30,8,0,0,7);cx.ellipse(cxp+18,cy-5,20,8,0,0,7);cx.ellipse(cxp-16,cy-2,16,6,0,0,7);cx.fill()}}
function Qground(y,c1,c2){c1=c1||'#65a30d';c2=c2||'#3f6212';const g=cx.createLinearGradient(0,y,0,H);g.addColorStop(0,Qshade(c1,.12));g.addColorStop(.12,c1);g.addColorStop(1,c2);cx.fillStyle=g;cx.fillRect(0,y,W,H-y);cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(0,y,W,1.5);cx.fillStyle='rgba(0,0,0,.10)';for(let i=0;i<60;i++){const px=(i*97.3)%W,py=y+8+((i*53.7)%(Math.max(10,H-y-10)));cx.beginPath();cx.ellipse(px,py,3+(i%4),1.2,0,0,7);cx.fill()}}
function Qbg(a,b){window.__yqBg(cx,W,H,a,b)}
function Qbeaker(x,y,w,h,f,col,lab){f=Cl(f||0,0,1);cx.save();cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(x+w/2,y+h+3,w*.55,5,0,0,7);cx.fill();const body=()=>{cx.beginPath();cx.moveTo(x,y+4);cx.lineTo(x,y+h-8);cx.quadraticCurveTo(x,y+h,x+8,y+h);cx.lineTo(x+w-8,y+h);cx.quadraticCurveTo(x+w,y+h,x+w,y+h-8);cx.lineTo(x+w,y+4);cx.closePath()};body();const gb=cx.createLinearGradient(x,0,x+w,0);gb.addColorStop(0,'rgba(186,230,253,.16)');gb.addColorStop(.5,'rgba(186,230,253,.04)');gb.addColorStop(1,'rgba(186,230,253,.14)');cx.fillStyle=gb;cx.fill();if(f>0){cx.save();body();cx.clip();const ly=y+h-(h-8)*f,c=col||'rgba(56,189,248,.6)',lg=cx.createLinearGradient(0,ly,0,y+h);lg.addColorStop(0,c);lg.addColorStop(1,c);cx.fillStyle=lg;cx.fillRect(x,ly,w,y+h-ly);const dk=cx.createLinearGradient(x,0,x+w,0);dk.addColorStop(0,'rgba(0,0,0,.22)');dk.addColorStop(.35,'rgba(0,0,0,0)');dk.addColorStop(.7,'rgba(0,0,0,0)');dk.addColorStop(1,'rgba(0,0,0,.25)');cx.fillStyle=dk;cx.fillRect(x,ly,w,y+h-ly);cx.fillStyle='rgba(255,255,255,.35)';cx.beginPath();cx.ellipse(x+w/2,ly,w/2-1,Math.min(5,w*.05),0,0,7);cx.fill();cx.fillStyle=c;cx.beginPath();cx.ellipse(x+w/2,ly+1.5,w/2-3,Math.min(4,w*.04),0,0,7);cx.fill();cx.restore()}cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1;for(let i=1;i<6;i++){const ty=y+h-(h-10)*i/6;cx.beginPath();cx.moveTo(x+w-4,ty);cx.lineTo(x+w-(i%2?10:15),ty);cx.stroke()}body();cx.strokeStyle='rgba(226,240,250,.9)';cx.lineWidth=2.2;cx.stroke();cx.beginPath();cx.ellipse(x+w/2,y+4,w/2+3,4,0,0,7);cx.strokeStyle='rgba(226,240,250,.75)';cx.lineWidth=2;cx.stroke();cx.beginPath();cx.moveTo(x-3,y+3);cx.lineTo(x-7,y-2);cx.stroke();const sh=cx.createLinearGradient(x+5,0,x+15,0);sh.addColorStop(0,'rgba(255,255,255,.5)');sh.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=sh;cx.fillRect(x+5,y+10,9,h-24);cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(x+w-12,y+14,3,h-34);cx.restore();if(lab)QT(lab,x+w/2,y+h+17,'#cbd5e1',11)}
function Qflame(x,y,s,t){cx.save();cx.globalCompositeOperation='lighter';const gl=cx.createRadialGradient(x,y-14*s,2,x,y-14*s,40*s);gl.addColorStop(0,'rgba(255,170,60,.45)');gl.addColorStop(1,'rgba(255,120,30,0)');cx.fillStyle=gl;cx.beginPath();cx.arc(x,y-14*s,40*s,0,7);cx.fill();const L=[['rgba(239,68,68,.55)',34,12],['rgba(249,115,22,.8)',30,10],['rgba(250,204,21,.85)',22,7],['rgba(255,255,240,.95)',12,3.6]];L.forEach(([c,hh0,w0],i)=>{const hh=hh0*s*(1+.12*Math.sin(t*14+i*1.7)),w=w0*s,sw=Math.sin(t*9+i)*2*s;cx.fillStyle=c;cx.beginPath();cx.moveTo(x-w,y);cx.bezierCurveTo(x-w*1.1,y-hh*.45,x-w*.3+sw,y-hh*.7,x+sw,y-hh);cx.bezierCurveTo(x+w*.3+sw,y-hh*.7,x+w*1.1,y-hh*.45,x+w,y);cx.closePath();cx.fill()});cx.fillStyle='rgba(96,165,250,.55)';cx.beginPath();cx.ellipse(x,y-2*s,6*s,3*s,0,0,7);cx.fill();cx.restore()}
function Qthermo(x,y,h,T,mx,mn){mn=mn||0;mx=mx||100;const f=Cl((T-mn)/(mx-mn),0,1);cx.save();Qrr(x-17,y-4,34,h+26,10,'rgba(15,30,50,.75)','rgba(148,163,184,.35)',1);const tg=cx.createLinearGradient(x-6,0,x+6,0);tg.addColorStop(0,'rgba(255,255,255,.35)');tg.addColorStop(.5,'rgba(255,255,255,.08)');tg.addColorStop(1,'rgba(255,255,255,.3)');cx.fillStyle=tg;cx.beginPath();cx.roundRect(x-6,y,12,h,6);cx.fill();cx.strokeStyle='rgba(226,232,240,.8)';cx.lineWidth=1.3;cx.stroke();const top=y+h-(h-8)*f,lg=cx.createLinearGradient(x-3,0,x+3,0);lg.addColorStop(0,'#b91c1c');lg.addColorStop(.5,'#f87171');lg.addColorStop(1,'#b91c1c');cx.fillStyle=lg;cx.beginPath();cx.roundRect(x-3,top,6,y+h-top+4,3);cx.fill();const bg=cx.createRadialGradient(x-3,y+h+3,1,x,y+h+6,10);bg.addColorStop(0,'#fecaca');bg.addColorStop(.35,'#ef4444');bg.addColorStop(1,'#7f1d1d');cx.fillStyle=bg;cx.beginPath();cx.arc(x,y+h+6,9,0,7);cx.fill();cx.strokeStyle='rgba(226,232,240,.8)';cx.stroke();cx.strokeStyle='rgba(226,232,240,.7)';cx.lineWidth=1;for(let i=0;i<=10;i++){const ty=y+h-4-(h-8)*i/10;cx.beginPath();cx.moveTo(x+7,ty);cx.lineTo(x+(i%5?11:14),ty);cx.stroke()}cx.restore();QT((+T).toFixed(0)+' °C',x,y-10,'#fecaca',11)}
function Qgraph(x,y,w,h,pts,o){o=o||{};cx.save();Qpanel(x,y,w,h);const X0=x+30,Y0=y+h-22,xm=o.xm||Math.max(...pts.map(p=>p[0]),1),ym=o.ym||Math.max(...pts.map(p=>p[1]),1),px=v=>X0+(w-44)*v/xm,py=v=>Y0-(h-38)*v/ym;cx.strokeStyle='rgba(148,163,184,.12)';cx.lineWidth=1;for(let i=1;i<=4;i++){const gy=Y0-(h-38)*i/4;cx.beginPath();cx.moveTo(X0,gy);cx.lineTo(x+w-8,gy);cx.stroke();const gx=X0+(w-44)*i/4;cx.beginPath();cx.moveTo(gx,y+10);cx.lineTo(gx,Y0);cx.stroke()}cx.strokeStyle='#94a3b8';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(X0,y+10);cx.lineTo(X0,Y0);cx.lineTo(x+w-8,Y0);cx.stroke();if(pts.length>1){const c=o.c||'#22d3ee';cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(px(p[0]),py(p[1])):cx.moveTo(px(p[0]),py(p[1])));cx.lineTo(px(pts[pts.length-1][0]),Y0);cx.lineTo(px(pts[0][0]),Y0);cx.closePath();const ag=cx.createLinearGradient(0,y,0,Y0);ag.addColorStop(0,'rgba(34,211,238,.28)');ag.addColorStop(1,'rgba(34,211,238,0)');cx.fillStyle=ag;cx.fill();cx.strokeStyle=c;cx.lineWidth=2.4;cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(px(p[0]),py(p[1])):cx.moveTo(px(p[0]),py(p[1])));cx.stroke();cx.shadowBlur=0}if(o.dot){cx.fillStyle='rgba(253,224,71,.3)';cx.beginPath();cx.arc(px(o.dot[0]),py(o.dot[1]),9,0,7);cx.fill();cx.fillStyle='#fde047';cx.beginPath();cx.arc(px(o.dot[0]),py(o.dot[1]),5,0,7);cx.fill()}cx.restore();if(o.t)QT(o.t,x+w/2,y+14,'#e2e8f0',11);if(o.xl)QT(o.xl,x+w-8,y+h-6,'#94a3b8',10,'right');if(o.yl)QT(o.yl,x+34,y+22,'#94a3b8',10,'left')}
/* أدوات معدنية واقعية */
function Qmetal(x,y,w,h,r,base){const g=cx.createLinearGradient(x,y,x,y+h);base=base||'#94a3b8';g.addColorStop(0,Qshade(base,.55));g.addColorStop(.45,base);g.addColorStop(.55,Qshade(base,-.2));g.addColorStop(1,Qshade(base,.15));cx.fillStyle=g;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1;cx.stroke()}
function QmetalV(x,y,w,h,r,base){const g=cx.createLinearGradient(x,y,x+w,y);base=base||'#94a3b8';g.addColorStop(0,Qshade(base,-.25));g.addColorStop(.35,Qshade(base,.55));g.addColorStop(.6,base);g.addColorStop(1,Qshade(base,-.35));cx.fillStyle=g;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1;cx.stroke()}
function Qweight(x,yb,m,lab){const s=Cl(Math.cbrt(m/100),.45,1.35),w=26*s,h=22*s;cx.save();cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(x,yb,w*.6,3,0,0,7);cx.fill();QmetalV(x-w/2,yb-h,w,h,3,'#d4a017');QmetalV(x-w*.18,yb-h-6*s,w*.36,6*s,2,'#d4a017');cx.beginPath();cx.arc(x,yb-h-7*s,4*s,0,7);cx.fillStyle='#e8c25a';cx.fill();cx.strokeStyle='rgba(0,0,0,.35)';cx.stroke();cx.restore();if(lab)QT(lab,x,yb-h*.38,'#422006',Math.round(9*s+1))}
Object.assign(S,{c_balance:{c:[R('a',QL('الكفة اليمنى',['تفاحة','كرة','كتاب','قلم','حجر']),0,4,1,0),R('m','الكتل في الكفة اليسرى (g)',0,500,10,100)],
 f:__yqL("a0d188e82a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qweight(){return Qweight},set Qweight(_v_){Qweight=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}});

/* ===== إعادة تصميم التجارب الأصلية الأضعف بصريًا بجودة محاكي الروابط والفلزات ===== */
const __QBC=new Map();function Qball(x,y,r,c,glow){if(!glow&&r<=16&&typeof c==='string'){const rk=Math.max(1,Math.round(r*2)/2),key=c+'|'+rk;let sp=__QBC.get(key);if(!sp){const S2=3,sz=Math.ceil(rk*2+2);sp=document.createElement('canvas');sp.width=sp.height=sz*S2;const g2=sp.getContext('2d');g2.scale(S2,S2);const cxx=sz/2,g=g2.createRadialGradient(cxx-rk*.35,cxx-rk*.4,rk*.1,cxx,cxx,rk);g.addColorStop(0,'#ffffff');g.addColorStop(.25,Qshade(c,.35));g.addColorStop(.75,c);g.addColorStop(1,Qshade(c,-.45));g2.fillStyle=g;g2.beginPath();g2.arc(cxx,cxx,rk,0,7);g2.fill();sp.__s=sz;if(__QBC.size<400)__QBC.set(key,sp)}const sz=sp.__s,k=r/rk;cx.drawImage(sp,x-sz*k/2,y-sz*k/2,sz*k,sz*k);return}cx.save();if(glow){cx.shadowColor=c;cx.shadowBlur=glow}const g=cx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.25,Qshade(c,.35));g.addColorStop(.75,c);g.addColorStop(1,Qshade(c,-.45));cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.restore()}
function Qstand(x,yb,h){cx.save();cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(x+30,yb+4,70,6,0,0,7);cx.fill();Qmetal(x-40,yb-12,140,14,4,'#334155');QmetalV(x-4,yb-h,9,h-10,3,'#cbd5e1');cx.restore()}
function Qclamp(x,y,len){QmetalV(x,y-4,len,8,3,'#94a3b8');Qmetal(x-6,y-9,14,18,3,'#475569')}
function Qtube(x,y,w,h,f,col){cx.save();const P=()=>{cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y+h-w/2);cx.arc(x+w/2,y+h-w/2,w/2,Math.PI,0,true);cx.lineTo(x+w,y)};P();cx.fillStyle='rgba(186,230,253,.08)';cx.fill();if(f>0){cx.save();P();cx.closePath();cx.clip();const ly=y+h-h*f;cx.fillStyle=col;cx.fillRect(x,ly,w,h);cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(x,ly,w,2);cx.restore()}P();cx.strokeStyle='rgba(226,240,250,.85)';cx.lineWidth=1.8;cx.stroke();cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(x+3,y+6,2.5,h-w);cx.beginPath();cx.ellipse(x+w/2,y,w/2+2,2.5,0,0,7);cx.stroke();cx.restore()}
function Qflask(x,yb,w,h,f,col,lab){cx.save();const nw=w*.26,nh=h*.32,P=()=>{cx.beginPath();cx.moveTo(x-nw/2,yb-h);cx.lineTo(x-nw/2,yb-h+nh);cx.lineTo(x-w/2,yb-8);cx.quadraticCurveTo(x-w/2,yb,x-w/2+8,yb);cx.lineTo(x+w/2-8,yb);cx.quadraticCurveTo(x+w/2,yb,x+w/2,yb-8);cx.lineTo(x+nw/2,yb-h+nh);cx.lineTo(x+nw/2,yb-h)};cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(x,yb+3,w*.55,5,0,0,7);cx.fill();P();cx.fillStyle='rgba(186,230,253,.08)';cx.fill();if(f>0){cx.save();P();cx.closePath();cx.clip();const ly=yb-(h-nh)*f;const g=cx.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,Qshade(col,-.25));g.addColorStop(.45,col);g.addColorStop(1,Qshade(col,-.3));cx.fillStyle=/^#/.test(col)?g:col;cx.fillRect(x-w/2,ly,w,yb-ly);cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(x-w/2,ly,w,1.6);cx.restore()}P();cx.strokeStyle='rgba(226,240,250,.9)';cx.lineWidth=2;cx.stroke();cx.beginPath();cx.ellipse(x,yb-h,nw/2+3,3,0,0,7);cx.stroke();cx.fillStyle='rgba(255,255,255,.3)';cx.beginPath();cx.moveTo(x-nw/2+4,yb-h+nh+4);cx.lineTo(x-w/2+10,yb-14);cx.lineTo(x-w/2+16,yb-14);cx.lineTo(x-nw/2+8,yb-h+nh+4);cx.fill();cx.restore();if(lab)QT(lab,x,yb+17,'#cbd5e1',11)}
function Qdial(x,y,r,f,lab,val,col){cx.save();cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(x,y+r+4,r*.9,4,0,0,7);cx.fill();const rg=cx.createLinearGradient(0,y-r,0,y+r);rg.addColorStop(0,'#f1f5f9');rg.addColorStop(.5,'#64748b');rg.addColorStop(1,'#1e293b');cx.fillStyle=rg;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();const fg=cx.createRadialGradient(x-r*.3,y-r*.3,2,x,y,r*.85);fg.addColorStop(0,'#ffffff');fg.addColorStop(1,'#cbd5e1');cx.fillStyle=fg;cx.beginPath();cx.arc(x,y,r*.84,0,7);cx.fill();cx.strokeStyle='#334155';cx.lineWidth=1;for(let i=0;i<=20;i++){const a=Math.PI*(.75+1.5*i/20);cx.beginPath();cx.moveTo(x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78);cx.lineTo(x+Math.cos(a)*r*(i%5?.7:.62),y+Math.sin(a)*r*(i%5?.7:.62));cx.stroke()}cx.strokeStyle=col||'#16a34a';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,r*.74,Math.PI*1.95,Math.PI*2.25);cx.stroke();const a=Math.PI*(.75+1.5*Cl(f,0,1));cx.strokeStyle='#dc2626';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-Math.cos(a)*r*.12,y-Math.sin(a)*r*.12);cx.lineTo(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7);cx.stroke();Qball(x,y,r*.1,'#334155');cx.restore();if(lab)QT(lab,x,y+r*.42,'#0f172a',Math.max(8,r*.2));if(val!=null)QT(val,x,y+r+18,'#fde68a',12)}
function Qruler(x,y,len,step,lab,vert){cx.save();if(vert){Qrr(x,y,22,len,3,'#fef3c7','rgba(0,0,0,.4)',1)}else Qrr(x,y,len,20,3,'#fef3c7','rgba(0,0,0,.4)',1);cx.strokeStyle='#422006';cx.lineWidth=1;const n=Math.round(len/step);for(let i=0;i<=n;i++){const d=i*step,l=i%10?(i%5?4:7):10;cx.beginPath();if(vert){cx.moveTo(x,y+d);cx.lineTo(x+l,y+d)}else{cx.moveTo(x+d,y);cx.lineTo(x+d,y+l)}cx.stroke();if(i%10===0&&lab){cx.restore();if(vert)QT(String(i/10*lab),x+15,y+d+4,'#422006',8);else QT(String(i/10*lab),x+d,y+17,'#422006',8);cx.save()}}cx.restore()}
function Qbubbles(x,y,w,h,n,t,sp,r){cx.save();for(let i=0;i<n;i++){const s1=Math.sin(i*91.7)*4373.1,fx=s1-Math.floor(s1),ph=(t*(sp||1)*(.6+fx*.8)+i*.137)%1,bx=x+fx*w+Math.sin(t*3+i)*2,by=y+h-ph*h,br=(r||2.4)*(.6+fx*.8);cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=1;cx.fillStyle='rgba(255,255,255,.18)';cx.beginPath();cx.arc(bx,by,br,0,7);cx.fill();cx.stroke()}cx.restore()}
function Qlamp2(x,y,b,ang){cx.save();cx.translate(x,y);cx.rotate(ang||0);if(b>0){cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(0,26,4,0,80,150);g.addColorStop(0,`rgba(255,240,180,${.55*b})`);g.addColorStop(1,'rgba(255,240,180,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(-22,22);cx.lineTo(-90,200);cx.lineTo(90,200);cx.lineTo(22,22);cx.fill();cx.globalCompositeOperation='source-over'}const sh=cx.createLinearGradient(-30,0,30,0);sh.addColorStop(0,'#1e293b');sh.addColorStop(.4,'#64748b');sh.addColorStop(1,'#0f172a');cx.fillStyle=sh;cx.beginPath();cx.moveTo(-12,-14);cx.lineTo(12,-14);cx.lineTo(30,24);cx.lineTo(-30,24);cx.closePath();cx.fill();const bl=cx.createRadialGradient(0,22,2,0,22,18);bl.addColorStop(0,`rgba(255,255,255,${.3+.7*b})`);bl.addColorStop(1,`rgba(253,224,71,${.15+.6*b})`);cx.fillStyle=bl;cx.beginPath();cx.ellipse(0,24,24,7,0,0,7);cx.fill();cx.restore()}
function Qhotplate(x,yb,w,on,t){cx.save();cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(x,yb+3,w*.6,5,0,0,7);cx.fill();Qmetal(x-w/2,yb-22,w,22,5,'#e2e8f0');const pg=cx.createLinearGradient(0,yb-30,0,yb-22);pg.addColorStop(0,on>0?`rgb(${Math.round(70+185*on)},${Math.round(60+40*on)},50)`:'#334155');pg.addColorStop(1,'#1e293b');cx.fillStyle=pg;cx.beginPath();cx.roundRect(x-w/2+8,yb-30,w-16,8,3);cx.fill();if(on>0){cx.globalCompositeOperation='lighter';const gl=cx.createRadialGradient(x,yb-28,2,x,yb-28,w*.6);gl.addColorStop(0,`rgba(255,90,40,${.45*on})`);gl.addColorStop(1,'rgba(255,90,40,0)');cx.fillStyle=gl;cx.fillRect(x-w,yb-90,w*2,70);cx.globalCompositeOperation='source-over'}Qball(x+w/2-16,yb-11,5,'#1f2937');cx.fillStyle=on>0?'#ef4444':'#475569';cx.beginPath();cx.arc(x-w/2+14,yb-11,3,0,7);cx.fill();cx.restore()}

Object.assign(S,{
magnet:{c:[R('d','المسافة (cm)',1,15,.5,5)],
 f:__yqL("e7565771e5",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qruler(){return Qruler},set Qruler(_v_){Qruler=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
states:{c:[R('T','درجة الحرارة (°C)',-20,150,1,20)],
 f:__yqL("148fa09b8a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
layers:{c:[R('d','العمق (km)',0,6371,50,0)],
 f:__yqL("8b5ef8c989",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QW(){return QW},set QW(_v_){QW=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})},
pend:{c:[R('L','الطول (m)',.2,2,.05,1),R('g','الجاذبية (m/s²)',1.6,24,.1,9.8)],
 f:__yqL("e4b4d4aa78",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Qclamp(){return Qclamp},set Qclamp(_v_){Qclamp=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
mold:{c:[R('T','الحرارة (°C)',0,40,1,25),R('h','الرطوبة (%)',0,100,5,70),R('l','الإضاءة (%)',0,100,5,10),R('d','عدد الأيام',1,10,1,5)],
 f:__yqL("0ff1700ae6",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
refr:{c:[R('a','زاوية السقوط (°)',0,85,1,30),R('n','معامل الانكسار',1,2.4,.01,1.5)],
 f:__yqL("b7d1ef4074",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}
});
Object.assign(S,{
wepend:{c:[R('h','ارتفاع الكرة (cm)',5,40,1,20),R('m','كتلة الكرة (g)',20,200,10,50),R('M','كتلة الصندوق (g)',50,500,10,200),R('u','احتكاك الطاولة μ',.1,.8,.05,.3)],
 f:__yqL("4eee3c2de2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Qclamp(){return Qclamp},set Qclamp(_v_){Qclamp=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qruler(){return Qruler},set Qruler(_v_){Qruler=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
fiss:{c:[R('T','الحرارة (°C)',5,45,1,37),R('n','المغذيات (%)',10,100,5,80),R('t','الزمن (min)',0,240,10,60),R('N','العدد الأولي',1,10,1,1)],
 f:__yqL("fad1535da7",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
mol:{c:[R('m','كتلة NaCl (g)',1,60,1,10),R('V','حجم المحلول (mL)',100,1000,50,500)],
 f:__yqL("56d95715ed",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
spring:{c:[R('m','الكتلة (g)',0,500,10,100),R('k','ثابت النابض (N/m)',5,100,1,20)],
 f:__yqL("6507455944",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Qclamp(){return Qclamp},set Qclamp(_v_){Qclamp=_v_},get Qruler(){return Qruler},set Qruler(_v_){Qruler=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
boyle:{c:[R('V','الحجم (mL)',20,100,1,50)],
 f:__yqL("d78fea6a58",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qdial(){return Qdial},set Qdial(_v_){Qdial=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
diffuse:{c:[R('T','درجة الحرارة (°C)',10,95,1,25),R('t','الزمن (min)',1,10,1,5)],
 f:__yqL("448637ac54",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})}
});
Object.assign(S,{
starch:{c:[R('f',QL('الغذاء',['خبز','بطاطا','تفاح','بيضة','أرز']),0,4,1,0),R('d','قطرات اليود',1,10,1,3)],
 f:__yqL("eb72db37f0",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
oxy:{c:[R('m','كتلة البذور (g)',5,50,1,20),R('t','الزمن (min)',1,20,1,10),R('T','الحرارة (°C)',5,40,1,25)],
 f:__yqL("f4e40a18c9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Qclamp(){return Qclamp},set Qclamp(_v_){Qclamp=_v_},get Qtube(){return Qtube},set Qtube(_v_){Qtube=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qruler(){return Qruler},set Qruler(_v_){Qruler=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
ps:{c:[R('L','شدة الضوء (%)',0,100,5,60),R('C','تركيز CO₂ (%)',0,100,5,50),R('T','الحرارة (°C)',5,45,1,25)],
 f:__yqL("c471161530",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qlamp2(){return Qlamp2},set Qlamp2(_v_){Qlamp2=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
salt:{c:[R('s',QL('الملح',['NH₄Cl','NaCl','CH₃COONa']),0,2,1,0),R('c','التركيز (M)',.01,1,.01,.1)],
 f:__yqL("2ea2ba6eea",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
rate:{c:[R('c','التركيز (M)',.1,2,.1,1),R('T','الحرارة (°C)',10,80,1,25)],
 f:__yqL("0bb63392b3",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
charles:{c:[R('T','درجة الحرارة (°C)',-100,200,5,25)],
 f:__yqL("9b6c0a6c56",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}
});
Object.assign(S,{
decay:{c:[R('T','عمر النصف (s)',1,20,1,5)],
 f:__yqL("5706e21fce",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
wave:{c:[R('fq','التردد (Hz)',1,10,.5,2),R('l','الطول الموجي (m)',.5,5,.1,2)],
 f:__yqL("6d24d47e0d",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
nat:{c:[R('e','سواد البيئة (%)',0,100,5,80),R('p','شدة الافتراس (%)',0,100,5,60),R('i','الفراشات الداكنة الأولية (%)',1,50,1,10),R('g','الجيل',0,30,1,0)],
 f:__yqL("3e25f8b626",{__proto__:null,get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})}
});

/* ===== الدفعة الثالثة: إعادة تصميم باقي التجارب الأصلية ===== */
function Qtable(y){const tb=cx.createLinearGradient(0,y,0,H);tb.addColorStop(0,'#8a5a2b');tb.addColorStop(.05,'#6b4423');tb.addColorStop(1,'#3b2412');cx.fillStyle=tb;cx.fillRect(0,y,W,H-y);cx.fillStyle='rgba(255,220,170,.22)';cx.fillRect(0,y,W,2);cx.strokeStyle='rgba(0,0,0,.12)';for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(0,y+10+i*9);cx.bezierCurveTo(W*.3,y+6+i*9,W*.6,y+16+i*9,W,y+10+i*9);cx.stroke()}}
function Qpot(x,yb,w,h){cx.save();cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(x,yb+3,w*.6,5,0,0,7);cx.fill();const g=cx.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,'#7c2d12');g.addColorStop(.4,'#c2410c');g.addColorStop(1,'#7c2d12');cx.fillStyle=g;cx.beginPath();cx.moveTo(x-w/2,yb-h);cx.lineTo(x+w/2,yb-h);cx.lineTo(x+w*.38,yb);cx.lineTo(x-w*.38,yb);cx.closePath();cx.fill();Qmetal(x-w/2-4,yb-h-8,w+8,10,3,'#c2410c');cx.fillStyle='#3f2a17';cx.beginPath();cx.ellipse(x,yb-h-3,w/2,4,0,0,7);cx.fill();cx.restore()}
function Qleaf(x,y,l,w,a,c){cx.save();cx.translate(x,y);cx.rotate(a);const g=cx.createLinearGradient(0,-w,0,w);g.addColorStop(0,Qshade(c,.25));g.addColorStop(1,Qshade(c,-.25));cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(l*.5,-w,l,0);cx.quadraticCurveTo(l*.5,w,0,0);cx.fill();cx.strokeStyle='rgba(255,255,255,.3)';cx.lineWidth=.8;cx.beginPath();cx.moveTo(0,0);cx.lineTo(l*.92,0);cx.stroke();cx.restore()}
function Qplant2(x,yb,hgt,health,t,lean){const g=Cl(health,0,1),stem=`rgb(${Math.round(150-90*g)},${Math.round(120+60*g)},${Math.round(50)})`,lc=`#${[Math.round(170-120*g),Math.round(150+50*g),Math.round(40+20*g)].map(v=>v.toString(16).padStart(2,'0')).join('')}`;lean=lean||0;const sw=Math.sin(t*1.4)*2*g,tx=x+lean*hgt*.5+sw,ty=yb-hgt;cx.save();cx.strokeStyle=stem;cx.lineWidth=4.5;cx.lineCap='round';cx.beginPath();cx.moveTo(x,yb);cx.quadraticCurveTo(x+lean*hgt*.05,yb-hgt*.55,tx,ty);cx.stroke();const n=Math.max(2,Math.round(hgt/20));for(let i=1;i<=n;i++){const u=i/(n+1),px=x+(tx-x)*u*u,py=yb-hgt*u,d=i%2?1:-1,dr=(1-g)*.9;Qleaf(px,py,14+hgt*.08,5+hgt*.02,d>0?-.5+dr+lean*.4:Math.PI+.5-dr+lean*.4,lc)}Qleaf(tx,ty,12,5,-Math.PI/2+lean,lc);cx.restore()}
Object.assign(S,{
photo:{c:[R('d','بعد المصباح (cm)',5,50,1,10)],
 f:__yqL("4167626797",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qlamp2(){return Qlamp2},set Qlamp2(_v_){Qlamp2=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qleaf(){return Qleaf},set Qleaf(_v_){Qleaf=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qruler(){return Qruler},set Qruler(_v_){Qruler=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
growth:{c:[R('w','الماء (%)',0,100,5,60),R('l','الضوء (%)',0,100,5,60)],
 f:__yqL("f28f45e819",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qpot(){return Qpot},set Qpot(_v_){Qpot=_v_},get Qplant2(){return Qplant2},set Qplant2(_v_){Qplant2=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_}})},
shadow:{c:[R('o','بعد الجسم عن المصدر (cm)',10,90,5,30),R('s','حجم المصدر (cm، 0 = نقطي)',0,8,.5,0)],
 f:__yqL("3494c2d358",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qruler(){return Qruler},set Qruler(_v_){Qruler=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
react:{c:[R('r',QL('التفاعل',['صودا الخبز والخل','HCl مع CaCO₃','Mg مع HCl','النحاس مع HCl','حمض + قاعدة']),0,4,1,0)],
 f:__yqL("df5f836433",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
proj:{c:[R('a','زاوية الإطلاق (°)',5,85,1,45),R('v','السرعة (m/s)',5,35,1,15),R('g','الجاذبية (m/s²)',1.6,24,.1,9.8),R('h','ارتفاع الإطلاق (m)',0,20,1,0)],
 f:__yqL("7e46e1d4a6",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
acid:{c:[R('p','قيمة pH',0,14,.1,7)],
 f:__yqL("e0d198b23c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
float:{c:[R('d','كثافة الجسم (kg/m³)',200,8000,50,900),R('f','كثافة السائل (kg/m³)',700,1400,50,1000)],
 f:__yqL("152d06ce3f",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}
});
function Qcell(x,y,r,c,nuc,t,wob){cx.save();cx.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,rr=r*(1+(wob||0)*Math.sin(a*5+t*2)*.08);i?cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):cx.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();const g=cx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,Qshade(c,.45));g.addColorStop(.8,c);g.addColorStop(1,Qshade(c,-.35));cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1.2;cx.stroke();if(nuc){Qball(x+r*.12,y+r*.05,r*.38,nuc)}cx.restore()}
function Qantibody(x,y,s,a,c){cx.save();cx.translate(x,y);cx.rotate(a||0);cx.strokeStyle=c||'#fde047';cx.lineWidth=2.4*s;cx.lineCap='round';cx.beginPath();cx.moveTo(0,8*s);cx.lineTo(0,0);cx.lineTo(-6*s,-7*s);cx.moveTo(0,0);cx.lineTo(6*s,-7*s);cx.stroke();cx.restore()}
Object.assign(S,{
imm:{c:[R('p',QL('الممرض',['بكتيريا','خلية مصابة بفيروس']),0,1,1,0),R('s',QL('المرحلة',['دخول الممرض','البلعمة وعرض المستضد','تنشيط T المساعدة','الاستجابة (أجسام مضادة/T قاتلة)','خلايا الذاكرة']),0,4,1,0),R('h',QL('خلايا T المساعدة',['غير موجودة','موجودة']),0,1,1,1)],
 f:__yqL("99d84b6850",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qcell(){return Qcell},set Qcell(_v_){Qcell=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qantibody(){return Qantibody},set Qantibody(_v_){Qantibody=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
neph:{c:[R('bp','ضغط الدم (mmHg)',40,200,5,100),R('adh','هرمون ADH (%)',0,100,5,50),R('g','سكر الدم (mg/dL)',70,400,10,100)],
 f:__yqL("9fd02e7a49",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qcell(){return Qcell},set Qcell(_v_){Qcell=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
catalyst:{c:[R('c',QL('العامل المساعد MnO₂',['بلا','كمية قليلة','كمية أكبر']),0,2,1,1),R('T','درجة الحرارة (°C)',20,80,5,40),R('a','مساحة السطح (نسبية)',1,10,1,5)],
 f:__yqL("f0fb3c0af1",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
organic:{c:[R('r',QL('اختبار كيميائي',['ماء البروم + ألكين','تولينز + ألدهيد','فهلنج + ألدهيد','Na + كحول','Na₂CO₃ + حمض كربوكسيلي']),0,4,1,0),R('a','كمية العينة (نسبية)',1,10,1,5),R('t','زمن الملاحظة (s)',1,20,1,8)],
 f:__yqL("66892f18b9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qtube(){return Qtube},set Qtube(_v_){Qtube=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QW(){return QW},set QW(_v_){QW=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
lech:{c:[R('rx',QL('التفاعل',['N₂O₄ ⇌ 2NO₂','هابر N₂ + 3H₂ ⇌ 2NH₃','H₂ + I₂ ⇌ 2HI']),0,2,1,0),R('dT','تغيّر الحرارة عن المرجع (°C)',-100,100,5,0),R('P','الضغط الكلي (ضعف)',1,8,.5,1),R('aR','إضافة متفاعل (mol)',0,2,.1,0),R('aP','إضافة ناتج (mol)',0,2,.1,0)],
 f:__yqL("3c2908cbbd",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
photot:{c:[R('a','زاوية الضوء (°، موجبة = من اليمين)',-80,80,5,45),R('i','شدة الضوء (%)',10,100,5,60),R('d','الأيام',1,10,1,4)],
 f:__yqL("2e72f33de9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpot(){return Qpot},set Qpot(_v_){Qpot=_v_},get Qplant2(){return Qplant2},set Qplant2(_v_){Qplant2=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
yeast:{c:[R('T','درجة الحرارة (°C)',0,70,1,37)],
 f:__yqL("2d35d64d03",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}
});
Object.assign(S,{
quake:{c:[R('d','المسافة عن البؤرة (km)',50,2000,50,500)],
 f:__yqL("578fdd8f0a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
soil:{c:[R('k',QL('نوع التربة',['حصى','رمل','طمي','طين']),0,3,1,1),R('compact','انضغاط التربة (%)',0,80,10,10),R('water','كمية الماء المضافة (mL)',50,250,10,150)],
 f:__yqL("85d842dd98",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Qclamp(){return Qclamp},set Qclamp(_v_){Qclamp=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})},
dens:{c:[R('m','الكتلة (g)',20,200,1,80),R('r','نصف القطر (cm)',1,4,.1,2),R('l','الطول (cm)',3,15,.5,8)],
 f:__yqL("f63df0d9e2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
heat:{c:[R('m','الكتلة (kg)',.1,5,.1,1),R('s',QL('المادة',['ماء','ألمنيوم','نحاس']),0,2,1,0),R('dT','التغير في الحرارة (°C)',1,80,1,20)],
 f:__yqL("3a37d7874a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
circ:{c:[R('n','عدد المصابيح',1,4,1,2),R('m',QL('التوصيل',['تسلسل','توازٍ']),0,1,1,0)],
 f:__yqL("54fcb6c479",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
pred:{c:[R('a','معدل تكاثر الفرائس',.2,1.2,.05,.6),R('b','معدل الافتراس',.01,.1,.005,.04)],
 f:__yqL("dfdd4469c9",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})},
moon:{c:[R('d','اليوم من الشهر القمري (day)',0,29.5,.5,7)],
 f:__yqL("d7e8ac4d8c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})}
});
Object.assign(S,{
blood:{c:[R('d',QL('فصيلة المتبرع',['A','B','AB','O']),0,3,1,3),R('r',QL('فصيلة المستقبل',['A','B','AB','O']),0,3,1,0),R('x',QL('Rh المتبرع',['سالب','موجب']),0,1,1,0),R('y',QL('Rh المستقبل',['سالب','موجب']),0,1,1,1)],
 f:__yqL("ddf70099d9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
lever:{c:[R('m1','كتلة القوة (g)',20,300,10,50),R('m2','كتلة المقاومة (g)',20,300,10,100),R('d1','ذراع القوة (cm)',5,50,1,20),R('d2','ذراع المقاومة (cm)',5,50,1,10)],
 f:__yqL("c64dd09f7c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
ramp:{c:[R('a','زاوية السطح (°)',0,60,1,20),R('u','معامل الاحتكاك μ',0,1,.05,.3)],
 f:__yqL("213eac2b7d",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
incl:{c:[R('a','زاوية المستوى (°)',10,50,1,25),R('m','كتلة العربة (g)',100,1000,50,500),R('u','معامل الاحتكاك',0,.5,.01,.1),R('L','طول المستوى (m)',.3,1.5,.1,.8)],
 f:__yqL("84375e5eed",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
stair:{c:[R('m','الكتلة (kg)',20,90,1,50),R('n','عدد الدرجات',5,40,1,20),R('t','الزمن (s)',3,30,1,10)],
 f:__yqL("b02c9c6f27",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})},
cathode:{c:[R('V','الجهد (kV)',1,15,1,8),R('P','الضغط داخل الأنبوب (نسبي)',1,10,1,2),R('B','المجال المغناطيسي B (0 لا يوجد)',-5,5,1,0)],
 f:__yqL("11be09d8b6",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})},
strength:{c:[R('s',QL('المحلول',['HCl حمض قوي','CH₃COOH حمض ضعيف','NaOH قاعدة قوية','NH₃ قاعدة ضعيفة']),0,3,1,0),R('c','التركيز (M)',.01,1,.01,.1)],
 f:__yqL("b523e5a80f",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get QW(){return QW},set QW(_v_){QW=_v_}})},
boil:{c:[R('p','الضغط الجوي (kPa)',30,120,1,101),R('h','مستوى التسخين (نسبي)',1,10,1,7)],
 f:__yqL("382dc064bc",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qbubbles(){return Qbubbles},set Qbubbles(_v_){Qbubbles=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qdial(){return Qdial},set Qdial(_v_){Qdial=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})}
});

/* ===== ملصقات متجهة موحدة بدل الإيموجي (أطلس واحد، لا يعتمد على خط الجهاز) ===== */
const __QEA=(()=>{if(window.__QEA)return window.__QEA;const A={"L": ["🦠", "😀", "🙂", "😟", "🍭", "🍱", "🥗", "⚽", "📺", "🛏", "🐈", "🐦", "🐟", "🐄", "💡", "🐥", "🐤", "🐣", "🌾", "💧", "🔥", "🌬", "🪺", "🐿", "🐜", "🐞", "🍄", "🐛", "🦋", "🐝", "🪱", "🐌", "🍂", "🐪", "🐻‍❄", "🐠", "🌵", "☀", "🏜", "🌳", "🌲", "🌊", "🪸", "🐚", "❄", "🧊", "🏔", "✅", "❌", "⛅", "🥚", "🐔", "🫘", "🐁", "🐇", "🐰", "🫧", "🦎", "🐸", "🌱", "🌿", "🪴", "🦆", "🐫", "🦅", "🦔", "👁", "🏢", "🦊", "🦗", "🟢", "🐋", "🏀", "🪵", "🪨", "🎈", "🧃", "🍎", "📘", "✏", "⚖", "🧲", "🧪", "🧺", "🪶", "🌍", "🍼", "🎒", "🔴", "🔵", "🟡", "🔺", "🔷", "⭕", "🟠", "🐍", "🐢", "🌻", "🌴", "🍀", "🌷", "🧅", "🥔", "🍓", "🌰", "🍌", "🛍", "🥫", "📰", "🌈", "🚦", "📖", "👂", "🔔", "🎵", "🚨", "👃", "🌹", "🍞", "👅", "🍯", "🧂", "🍋", "✋", "🍬", "🥩", "🥦", "💨", "🌡", "🛢", "🦌", "⛏", "♻", "🔨", "🏃", "➡", "🔋", "🌙", "🦴", "🦕", "🦣", "🌕", "🚲", "🧍", "🥝", "🧴", "🤚", "⬇", "⬆", "🧱", "🪂", "🐾", "🦟", "🤒", "💉", "🌫", "💥", "⚪", "🌀", "🚿", "⏱", "✈", "🏭", "🚚", "🚜", "🌌", "🏠", "☢", "✂", "⚛", "💬", "🎮", "📝", "🤖", "🖨", "🔬", "🎓", "🫀", "📱", "⚡", "⚗", "🧬", "🔗", "🔇", "🔊", "📐", "📍", "🔍", "🎨", "👨‍🏫", "🏆", "👍", "📚", "✨", "🔎", "🛣", "🔦", "🎯", "🧠", "⭐", "😢", "❤", "😎", "👤", "👥", "⚔", "🤝", "🔁", "⚙", "☄", "🛡", "🚀", "⏸", "☠", "🔄", "🖤", "🚓", "🎉", "🗑", "🚩", "💎", "🔓", "🏹", "🌧", "⏬", "🏎", "🏁", "🎲", "🕹", "🌟", "🎖", "🏅", "🏖", "🛑", "🚗", "🥎", "💦", "🪲", "🌸", "🔭", "📄", "🍾", "📦", "🫙", "🔩", "📋", "📈", "🪐", "🛟", "🪀", "🔌", "📊", "🖐", "📌", "⏭", "⏳", "📏", "🎛", "📲", "🪜"], "C": 128, "COLS": 14, "url": "assets/emoji-atlas.e247017837.webp"},m={};A.L.forEach((e,i)=>m[e]=i);const im=new Image();const o={m,C:A.C,COLS:A.COLS,im,ok:false};im.onload=()=>{o.ok=true};im.src=A.url;let sg=null;try{sg=new Intl.Segmenter('ar',{granularity:'grapheme'})}catch(e){}o.sg=sg;return window.__QEA=o})();
function QemoKeys(e){const k=String(e).replace(/️/g,'');if(__QEA.m[k]!=null)return[k];if(!__QEA.sg)return null;const out=[];for(const s of __QEA.sg.segment(k)){const t=s.segment;if(t===' ')continue;if(__QEA.m[t]==null)return null;out.push(t)}return out.length?out:null}
function Qemo(e,x,y,z){z=z||28;const ks=__QEA.ok?QemoKeys(e):null;
 if(!ks){cx.save();cx.font=z+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(e,x,y);cx.restore();return}
 const C=__QEA.C,d=z*1.42,st=z*1.16,x0=x-(ks.length-1)*st/2,sm=cx.imageSmoothingQuality;cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
 for(let i=0;i<ks.length;i++){const n=__QEA.m[ks[i]];cx.drawImage(__QEA.im,(n%__QEA.COLS)*C,Math.floor(n/__QEA.COLS)*C,C,C,x0+i*st-d/2,y-d/2-z*.03,d,d)}
 cx.imageSmoothingQuality=sm}

/* ===== الجولة الثانية: إعادة رسم متجهة لتجارب كانت تعتمد على الإيموجي ===== */
const __rf=(k,f)=>{if(S[k])S[k].f=f};
function Qlg(x1,y1,x2,y2,a,b,m){const g=cx.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,a);if(m)g.addColorStop(.5,m);g.addColorStop(1,b);return g}
function Qblob(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
function Qtree3(x,yb,h,season,t,sc){sc=sc||1;const tw=h*.13,top=yb-h;cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(x,yb+2,h*.34,h*.05,0,0,7);cx.fill();
 cx.fillStyle=Qlg(x-tw,0,x+tw,0,'#4a2c12','#3b2210','#8b5a2b');cx.beginPath();cx.moveTo(x-tw,yb);cx.quadraticCurveTo(x-tw*.5,yb-h*.3,x-tw*.55,yb-h*.55);cx.lineTo(x+tw*.55,yb-h*.55);cx.quadraticCurveTo(x+tw*.5,yb-h*.3,x+tw,yb);cx.closePath();cx.fill();
 cx.strokeStyle='#5b3716';cx.lineCap='round';[[-.62,-.86,.07],[.6,-.9,.07],[-.3,-1,.05],[.28,-1.02,.05],[0,-1.06,.06]].forEach(b=>{cx.lineWidth=h*b[2];cx.beginPath();cx.moveTo(x,yb-h*.5);cx.quadraticCurveTo(x+b[0]*h*.25,yb-h*.7,x+b[0]*h*.55,yb+b[1]*h);cx.stroke()});
 cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=1;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(x-tw*.3+i*tw*.22,yb-4);cx.lineTo(x-tw*.2+i*tw*.18,yb-h*.45);cx.stroke()}
 if(season===3){cx.fillStyle='rgba(248,250,252,.9)';[[-.55,-.86],[.55,-.9],[0,-1.06]].forEach(p=>{cx.beginPath();cx.ellipse(x+p[0]*h*.52,yb+p[1]*h-2,h*.06,h*.025,0,0,7);cx.fill()});return}
 const P=[['#166534','#22c55e','#86efac'],['#14532d','#15803d','#4ade80'],['#9a3412','#f59e0b','#fde047']][season],sw=Math.sin(t*1.3)*2,B=[[-.5,-.72,.3],[.5,-.74,.3],[-.25,-.95,.32],[.27,-.97,.32],[0,-.8,.36],[0,-1.12,.28],[-.62,-.9,.22],[.63,-.92,.22]];
 B.forEach(b=>Qblob(x+b[0]*h*.62+sw,yb+b[1]*h+6,b[2]*h*.62,P[0]));B.forEach(b=>Qblob(x+b[0]*h*.62+sw,yb+b[1]*h,b[2]*h*.56,P[1]));B.forEach((b,i)=>{if(i%2===0)Qblob(x+b[0]*h*.62+sw-b[2]*h*.16,yb+b[1]*h-b[2]*h*.2,b[2]*h*.26,P[2])});
 if(season===2)for(let i=0;i<5;i++){const fy=((t*26+i*47)%(h*.9));cx.save();cx.translate(x-h*.5+i*h*.25+Math.sin(t*2+i)*8,yb-h*.6+fy);cx.rotate(t*2+i);cx.fillStyle=i%2?'#f59e0b':'#dc2626';cx.beginPath();cx.ellipse(0,0,5,2.6,0,0,7);cx.fill();cx.restore()}}
function Qbadge(x,y,r,ok){cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.arc(x+1,y+3,r,0,7);cx.fill();const g=cx.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);g.addColorStop(0,ok?'#86efac':'#fca5a5');g.addColorStop(1,ok?'#15803d':'#b91c1c');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();cx.lineWidth=r*.24;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();if(ok){cx.moveTo(x-r*.42,y+r*.02);cx.lineTo(x-r*.1,y+r*.36);cx.lineTo(x+r*.46,y-r*.32)}else{cx.moveTo(x-r*.36,y-r*.36);cx.lineTo(x+r*.36,y+r*.36);cx.moveTo(x+r*.36,y-r*.36);cx.lineTo(x-r*.36,y+r*.36)}cx.stroke()}
function Qsun2(x,y,r,t){const g=cx.createRadialGradient(x,y,r*.2,x,y,r*2.6);g.addColorStop(0,'rgba(253,224,71,.55)');g.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*2.6,0,7);cx.fill();cx.strokeStyle='rgba(253,224,71,.85)';cx.lineWidth=r*.16;cx.lineCap='round';for(let i=0;i<10;i++){const a=i*Math.PI/5+t*.3;cx.beginPath();cx.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25);cx.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6);cx.stroke()}const s=cx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);s.addColorStop(0,'#fffbeb');s.addColorStop(.5,'#fde047');s.addColorStop(1,'#f59e0b');cx.fillStyle=s;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
function Qcloud(x,y,s,a){cx.fillStyle='rgba(255,255,255,'+(a||.9)+')';[[0,0,1],[-1.1,.25,.7],[1.1,.2,.75],[.4,-.45,.75],[-.5,-.35,.6]].forEach(p=>{cx.beginPath();cx.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,7);cx.fill()})}
function Qstarglow(x,y,r,c,t,spk){const g=cx.createRadialGradient(x,y,r*.3,x,y,r*2.4);g.addColorStop(0,c);g.addColorStop(.35,c.replace(/[\d.]+\)$/,'.35)'));g.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*2.4,0,7);cx.fill();const s=cx.createRadialGradient(x-r*.3,y-r*.3,r*.05,x,y,r);s.addColorStop(0,'#ffffff');s.addColorStop(.45,c);s.addColorStop(1,c.replace(/[\d.]+\)$/,'.75)'));cx.fillStyle=s;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();if(spk){cx.strokeStyle='rgba(255,255,255,.65)';cx.lineWidth=1.2;const L=r*(2+Math.sin(t*3)*.25);cx.beginPath();cx.moveTo(x-L,y);cx.lineTo(x+L,y);cx.moveTo(x,y-L);cx.lineTo(x,y+L);cx.stroke()}}
function Qnebula(x,y,r,t,ring){if(ring){for(let i=0;i<3;i++){cx.strokeStyle=['rgba(56,189,248,.55)','rgba(232,121,249,.5)','rgba(52,211,153,.4)'][i];cx.lineWidth=r*.22-i*2;cx.beginPath();cx.ellipse(x,y,r*(.75+i*.16)+Math.sin(t+i)*1.5,r*(.6+i*.14),.4,0,7);cx.stroke()}Qstarglow(x,y,r*.14,'rgba(241,245,249,1)',t,true);return}
 [[-.35,-.1,.7,'rgba(232,121,249,.30)'],[.3,.15,.75,'rgba(56,189,248,.30)'],[0,-.3,.6,'rgba(251,146,60,.26)'],[.1,.3,.55,'rgba(167,139,250,.30)']].forEach((b,i)=>{const bx=x+b[0]*r+Math.cos(t*.5+i)*3,by=y+b[1]*r+Math.sin(t*.6+i)*3,g=cx.createRadialGradient(bx,by,1,bx,by,b[2]*r);g.addColorStop(0,b[3]);g.addColorStop(1,b[3].replace(/[\d.]+\)$/,'0)'));cx.fillStyle=g;cx.beginPath();cx.arc(bx,by,b[2]*r,0,7);cx.fill()});
 cx.fillStyle='#fff';for(let i=0;i<9;i++){const a=i*2.4,d=(.2+((i*37)%60)/100)*r;cx.globalAlpha=.5+.5*Math.sin(t*3+i);cx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*.8,1.6,1.6)}cx.globalAlpha=1}
function Qnova(x,y,r,t){const k=(t*.7)%1;for(let i=0;i<14;i++){const a=i*Math.PI/7+.2,L=r*(.5+k*1.2)*(i%2?1:.7);cx.strokeStyle=i%2?'rgba(253,224,71,'+(1-k)+')':'rgba(248,113,113,'+(1-k)+')';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.moveTo(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3);cx.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);cx.stroke()}cx.strokeStyle='rgba(125,211,252,'+(1-k)+')';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r*(.3+k*1.1),0,7);cx.stroke();Qstarglow(x,y,r*.3,'rgba(254,249,195,1)',t,true)}

/* --- المسكن الصحي --- */
__rf('c_habit',function(v,t){Qsky('#7dd3fc','#e0f2fe',232);Qcloud(120,48,16,.85);Qcloud(380,70,12,.7);Qsun2(585,38,15,t);Qground(232,'#86efac','#16a34a');
 const sc=Cl((Math.min(v.sl,10)-4)/5,0,1)*.3+[.05,.25,.3][v.fd]+Cl(v.ex/60,0,1)*.2+[.0,.1,.2][v.vn],ok=sc>.7;
 cx.fillStyle='rgba(0,0,0,.2)';cx.beginPath();cx.ellipse(150,236,115,9,0,0,7);cx.fill();
 Qrr(58,122,180,112,5,Qlg(58,0,238,0,['#a8a29e','#fde68a','#fef3c7'][v.vn],['#78716c','#f5d06a','#fde68a'][v.vn]),'#57534e',2);cx.strokeStyle='rgba(87,83,78,.25)';cx.lineWidth=1;for(let i=1;i<6;i++){cx.beginPath();cx.moveTo(58,122+i*19);cx.lineTo(238,122+i*19);cx.stroke()}
 Qrr(196,74,20,40,2,'#7f1d1d','#450a0a',1.5);cx.fillStyle=Qlg(0,60,0,126,'#ef4444','#991b1b');cx.beginPath();cx.moveTo(40,126);cx.lineTo(148,56);cx.lineTo(256,126);cx.closePath();cx.fill();cx.strokeStyle='#7f1d1d';cx.lineWidth=2.5;cx.stroke();cx.strokeStyle='rgba(69,10,10,.35)';cx.lineWidth=1;for(let i=1;i<5;i++){cx.beginPath();cx.moveTo(148-i*21.6,56+i*14);cx.lineTo(148+i*21.6,56+i*14);cx.stroke()}
 const lit=v.vn>0;Qrr(76,144,54,46,4,lit?Qlg(76,144,130,190,'#fef9c3','#fde047'):'#1e293b','#f8fafc',3);cx.strokeStyle='#f8fafc';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(103,144);cx.lineTo(103,190);cx.moveTo(76,167);cx.lineTo(130,167);cx.stroke();
 if(v.vn===2){cx.fillStyle='#7dd3fc';cx.beginPath();cx.moveTo(130,144);cx.lineTo(146,138);cx.lineTo(146,196);cx.lineTo(130,190);cx.closePath();cx.fill();cx.strokeStyle='#f8fafc';cx.stroke();for(let i=0;i<3;i++){const ph=(t*.9+i*.33)%1;cx.strokeStyle='rgba(14,165,233,'+(1-ph)+')';cx.lineWidth=2.2;cx.beginPath();cx.moveTo(150+ph*38,152+i*14);cx.quadraticCurveTo(162+ph*38,144+i*14,174+ph*38,152+i*14);cx.stroke()}for(let i=0;i<4;i++){cx.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(t*4+i*2))+')';cx.beginPath();cx.arc(70+i*46,112+((i*29)%14),2,0,7);cx.fill()}}
 if(lit){const g=cx.createRadialGradient(103,167,5,103,167,70);g.addColorStop(0,'rgba(253,224,71,.35)');g.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=g;cx.fillRect(40,100,140,140)}
 Qrr(170,168,44,66,4,Qlg(170,0,214,0,'#92400e','#78350f'),'#451a03',2);Qball(206,202,3,'#facc15');
 Qemo(ok?'😀':sc>.45?'🙂':'😟',330,160+Math.sin(t*2.4)*(ok?5:1.5),70);
 [[['🍭','🍱','🥗'][v.fd],108,'الغذاء'],[v.ex>40?'⚽':'📺',166,'الحركة'],['🛏️',224,'النوم']].forEach((r,i)=>{Qrr(392,r[1]-24,58,50,12,'rgba(8,20,36,.55)','rgba(255,255,255,.35)',1.5);Qemo(r[0],421,r[1]-3,30);QT(r[2],421,r[1]+21,'#f8fafc',9)});
 Qpanel(470,60,155,170,'مؤشر الصحة');Qbar(485,105,125,12,sc,ok?'#22c55e':sc>.45?'#facc15':'#ef4444');QT(Math.round(sc*100)+'%',548,140,'#fde68a',22);QT('نوم '+v.sl+' h',548,170,'#cbd5e1',11);QT('حركة '+v.ex+' min',548,190,'#cbd5e1',11);
 return ok?'عادات صحية ممتازة: نوم كافٍ وغذاء متوازن وحركة ومسكن مضاء ومهوّى.':'حسّن عاداتك: نم 9–11 ساعة، وتناول غذاءً متوازنًا، والعب ساعة يوميًا، وافتح النوافذ للتهوية.'});

/* --- ملاحظة شجرة --- */
__rf('c_tree',function(v,t){Qsky(['#7dd3fc','#38bdf8','#fdba74','#cbd5e1'][v.s],'#f8fafc',240);if(v.s<2)Qsun2(70,50,16,t);Qcloud(520,44,14,.8);Qground(240,v.s==3?'#e2e8f0':'#65a30d',v.s==3?'#94a3b8':'#3f6212');
 if(v.s===3)for(let i=0;i<22;i++){cx.fillStyle='rgba(255,255,255,.9)';cx.beginPath();cx.arc((i*97+Math.sin(t+i)*12)%440,((t*30+i*41)%240),1.8,0,7);cx.fill()}
 Qtree3(310,246,190,v.s,t);
 const L=[[['🐦',262,82],['🪺',352,104],['🐿️',250,128]],[['🐜',305,205],['🐞',318,178],['🍄',280,238]],[['🐛',370,112],['🦋',232,92],['🐝',362,64]],[['🪱',270,262],['🐌',352,258],['🍂',302,270]]][v.z];L.forEach(([e,x,y],i)=>Qemo(e,x+Math.sin(t*2+i)*3,y+Math.cos(t*2.3+i)*1.5,28));
 const hl=[[310,100,100],[310,196,48],[310,95,96],[310,262,64]][v.z];cx.strokeStyle='#fde047';cx.lineWidth=3;cx.setLineDash([7,5]);cx.lineDashOffset=-t*14;cx.beginPath();cx.ellipse(hl[0],hl[1],hl[2],hl[2]*.5,0,0,7);cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0;
 Qpanel(450,70,175,120,'ماذا لاحظت؟');QT(['الطيور تبني أعشاشها','الحشرات تعيش على الجذع','يرقات وفراشات ونحل','ديدان وحلزون تحت الأوراق'][v.z],537,115,'#e2e8f0',11);QT(['أوراق خضراء جديدة','أوراق كثيفة وظل','تتساقط الأوراق','الأغصان عارية'][v.s],537,150,'#a5f3fc',11);
 return 'الشجرة مأوى ومصدر غذاء لكائنات كثيرة: '+L.map(x=>x[0]).join(' ')+'. وتتغير الشجرة مع الفصول.'});

/* --- نموذج بيئة --- */
__rf('c_habitat',function(v,t){const B=[['صحراء','حارة وجافة'],['غابة','أشجار ورطوبة'],['بحر','ماء مالح'],['قطب متجمد','باردة جدًا']][v.h],Ae=['🐪','🐻‍❄️','🐠','🐿️','🌵'][v.a],fit=[[0,4],[3],[2],[1]][v.h].includes(v.a);
 if(v.h===0){Qsky('#fdba74','#fef3c7',236);Qsun2(80,58,20,t);cx.fillStyle='#f59e0b';cx.beginPath();cx.moveTo(0,190);cx.quadraticCurveTo(120,130,260,185);cx.quadraticCurveTo(380,140,460,190);cx.lineTo(460,H);cx.lineTo(0,H);cx.fill();cx.fillStyle=Qlg(0,180,0,H,'#fcd34d','#d97706');cx.beginPath();cx.moveTo(0,215);cx.quadraticCurveTo(170,170,330,222);cx.quadraticCurveTo(500,180,W,215);cx.lineTo(W,H);cx.lineTo(0,H);cx.fill();cx.strokeStyle='rgba(180,83,9,.35)';cx.lineWidth=1.2;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(20+i*110,250+i*8);cx.quadraticCurveTo(70+i*110,243+i*8,120+i*110,250+i*8);cx.stroke()}Qemo('🌵',95,232,46);Qemo('🌵',238,205,26)}
 else if(v.h===1){Qsky('#7dd3fc','#dcfce7',190);Qsun2(80,48,15,t);cx.fillStyle='#166534';for(let i=0;i<9;i++){cx.beginPath();cx.moveTo(i*60-10,195);cx.lineTo(i*60+25,120-(i%3)*14);cx.lineTo(i*60+60,195);cx.fill()}Qground(190,'#4ade80','#166534');Qtree3(70,268,150,1,t);Qtree3(232,238,104,0,t+1);Qemo('🍄',150,282,24);Qemo('🍄',400,290,18)}
 else if(v.h===2){Qsky('#38bdf8','#bae6fd',70);cx.fillStyle=Qlg(0,70,0,H,'#0ea5e9','#082f49','#0369a1');cx.fillRect(0,70,W,H-70);cx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<8;i++){cx.beginPath();cx.ellipse(i*90+((t*20)%90),72+Math.sin(t*2+i)*2,26,3,0,0,7);cx.fill()}for(let i=0;i<5;i++){cx.fillStyle='rgba(186,230,253,.10)';cx.beginPath();cx.moveTo(60+i*100,70);cx.lineTo(90+i*100,70);cx.lineTo(40+i*100+Math.sin(t+i)*10,H);cx.lineTo(-10+i*100+Math.sin(t+i)*10,H);cx.fill()}cx.fillStyle='#fcd34d';cx.beginPath();cx.moveTo(0,290);cx.quadraticCurveTo(160,270,320,292);cx.quadraticCurveTo(480,275,W,290);cx.lineTo(W,H);cx.lineTo(0,H);cx.fill();Qemo('🪸',90,272,44);Qemo('🐚',250,296,22);for(let i=0;i<3;i++){cx.strokeStyle='#16a34a';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(170+i*12,300);cx.quadraticCurveTo(160+i*12+Math.sin(t*2+i)*10,265,172+i*12+Math.sin(t*2+i)*14,235+i*8);cx.stroke()}Qbubbles(60,90,380,190,7,t,26,3)}
 else{Qsky('#bae6fd','#f8fafc',190);cx.fillStyle='#cbd5e1';cx.beginPath();cx.moveTo(-10,195);cx.lineTo(90,80);cx.lineTo(170,150);cx.lineTo(240,60);cx.lineTo(360,195);cx.fill();cx.fillStyle='#f8fafc';cx.beginPath();cx.moveTo(90,80);cx.lineTo(62,112);cx.lineTo(88,104);cx.lineTo(104,118);cx.lineTo(118,108);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(240,60);cx.lineTo(206,104);cx.lineTo(234,94);cx.lineTo(252,110);cx.lineTo(272,96);cx.closePath();cx.fill();cx.fillStyle=Qlg(0,190,0,H,'#f8fafc','#bae6fd');cx.fillRect(0,190,W,H-190);cx.fillStyle='#0ea5e9';cx.beginPath();cx.ellipse(120,270,95,20,0,0,7);cx.fill();cx.fillStyle='#e0f2fe';cx.beginPath();cx.moveTo(90,268);cx.lineTo(110,238);cx.lineTo(140,246);cx.lineTo(150,268);cx.closePath();cx.fill();for(let i=0;i<18;i++){cx.fillStyle='rgba(255,255,255,.9)';cx.beginPath();cx.arc((i*83+Math.sin(t+i)*14)%440,((t*28+i*37)%300),1.8,0,7);cx.fill()}}
 const ay=(v.h===2?190:238)+(v.h===2?Math.sin(t*1.6)*8:Math.abs(Math.sin(t*2.2))*-5),ax=330+Math.sin(t*1.1)*(v.h===2?26:8);if(v.h!==2){cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(ax,274,34,6,0,0,7);cx.fill()}Qemo(Ae,ax,ay,80);Qbadge(404,168,17,fit);
 Qpanel(450,60,175,130,'البيئة: '+B[0]);QT(B[1],537,100,'#e2e8f0',12);QT(fit?'الكائن مناسب لهذه البيئة':'الكائن لا يناسب هذه البيئة',537,140,fit?'#86efac':'#fca5a5',12);
 return fit?'كل كائن حي يعيش في البيئة التي تناسب صفاته: '+Ae+' يتكيّف مع '+B[0]+'.':Ae+' لا يستطيع العيش في '+B[0]+' لأن صفاته لا تناسبها. ابحث عن بيئته المناسبة.'});

/* --- كيف يتغير شكل الصخور؟ --- */
__rf('c_weather',function(v,t){const day=v.k!==2||Math.sin(t)>0;Qsky(day?'#7dd3fc':'#1e293b',day?'#e2e8f0':'#475569',232);if(v.k===2){if(day)Qsun2(560,52,17,t);else{cx.fillStyle='#f8fafc';cx.beginPath();cx.arc(560,52,16,0,7);cx.fill();cx.fillStyle='#1e293b';cx.beginPath();cx.arc(567,47,14,0,7);cx.fill()}}else Qcloud(540,50,15,.85);
 Qground(232,'#a8a29e','#57534e');const k=Cl(v.y/10,0,1);
 cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(285,236,150,10,0,0,7);cx.fill();
 const P=[[150,232],[168,150],[196,96],[262,70],[330,74],[372,128],[402,186],[420,232]];cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fillStyle=Qlg(150,70,420,232,'#d6d3d1','#57534e','#a8a29e');cx.fill();cx.strokeStyle='#44403c';cx.lineWidth=2;cx.stroke();
 cx.save();cx.clip();cx.strokeStyle='rgba(68,64,60,.35)';cx.lineWidth=1.5;for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(140,110+i*24);cx.bezierCurveTo(230,100+i*24,330,124+i*24,430,108+i*24);cx.stroke()}cx.fillStyle='rgba(255,255,255,.14)';cx.beginPath();cx.moveTo(196,96);cx.lineTo(262,70);cx.lineTo(250,150);cx.lineTo(180,170);cx.fill();
 if(v.k===3){cx.fillStyle='rgba(132,204,22,'+(.05+.14*k)+')';cx.fillRect(140,60,300,180);for(let i=0;i<Math.round(k*9);i++){cx.fillStyle='rgba(41,37,36,.45)';cx.beginPath();cx.ellipse(190+(i*53)%190,110+(i*37)%100,6+i%4,4+i%3,i,0,7);cx.fill()}}
 if(v.k===2){cx.fillStyle=day?'rgba(248,113,113,'+(.10+.1*Math.sin(t))+')':'rgba(96,165,250,.14)';cx.fillRect(140,60,300,180)}cx.restore();
 const cw=2+7*k,C=[[272,72],[262+8*k,128],[288,176+26*k],[278,232]];cx.fillStyle='#1c1917';cx.beginPath();cx.moveTo(C[0][0]-cw,C[0][1]);cx.lineTo(C[1][0]-cw*.7,C[1][1]);cx.lineTo(C[2][0]-cw*.4,C[2][1]);cx.lineTo(C[2][0]+cw*.4,C[2][1]);cx.lineTo(C[1][0]+cw*.7,C[1][1]);cx.lineTo(C[0][0]+cw,C[0][1]);cx.closePath();cx.fill();
 if(v.k===2&&k>.2){cx.strokeStyle='#1c1917';cx.lineWidth=1+2*k;cx.beginPath();cx.moveTo(210,110);cx.lineTo(228,150);cx.lineTo(216,190);cx.moveTo(340,100);cx.lineTo(352,150);cx.lineTo(372,180);cx.stroke()}
 if(v.k===0){cx.fillStyle=Qlg(0,72,0,130,'rgba(224,242,254,.95)','rgba(125,211,252,.85)');cx.beginPath();cx.moveTo(C[0][0]-cw*.9,C[0][1]+2);cx.lineTo(C[1][0]-cw*.6,C[1][1]-4);cx.lineTo(C[1][0]+cw*.6,C[1][1]-4);cx.lineTo(C[0][0]+cw*.9,C[0][1]+2);cx.closePath();cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1;cx.stroke();const e=4+k*8+Math.sin(t*3)*2;Qarrow(C[0][0]-cw-2,100,C[0][0]-cw-10-e,100,'#38bdf8',2);Qarrow(C[0][0]+cw+2,100,C[0][0]+cw+10+e,100,'#38bdf8',2)}
 else if(v.k===1){cx.strokeStyle='#78350f';cx.lineCap='round';cx.lineWidth=2+3*k;cx.beginPath();cx.moveTo(272,74);cx.quadraticCurveTo(264,110,266+6*k,120+50*k);cx.stroke();cx.lineWidth=1.5+k;cx.beginPath();cx.moveTo(268,100);cx.lineTo(258-6*k,112+14*k);cx.moveTo(268,112);cx.lineTo(280+6*k,124+18*k);cx.stroke();Qplant2(272,74,26+34*k,1,t)}
 else if(v.k===3){for(let i=0;i<12;i++){const y=((t*110+i*29)%190);cx.strokeStyle='rgba(163,230,53,.8)';cx.lineWidth=2;cx.beginPath();cx.moveTo(170+i*22,30+y);cx.lineTo(167+i*22,40+y);cx.stroke()}cx.fillStyle='#64748b';[[300,40,22],[336,34,26],[376,42,22]].forEach(c=>Qblob(c[0],c[1],c[2]*.6,'#64748b'))}
 for(let i=0;i<Math.round(k*14);i++){const r=4+(i%4)*1.6,x=318+(i*23)%126,y=228-(i%3)*5;cx.fillStyle=Qlg(x-r,y-r,x+r,y+r,'#d6d3d1','#57534e');cx.beginPath();cx.moveTo(x-r,y+r*.5);cx.lineTo(x-r*.5,y-r*.8);cx.lineTo(x+r*.6,y-r*.7);cx.lineTo(x+r,y+r*.4);cx.lineTo(x+r*.2,y+r);cx.closePath();cx.fill()}
 Qpanel(450,90,175,110,['تجوية فيزيائية','تجوية حيوية','تجوية فيزيائية','تجوية كيميائية'][v.k]);QT('تفتت '+Math.round(k*100)+'%',537,140,'#fde68a',15);Qbar(468,160,140,9,k,'#f59e0b');
 return ['يتمدد الماء عند تجمده في الشقوق فيوسعها ويفتت الصخر.','تنمو الجذور داخل الشقوق فتوسعها وتفتت الصخر.','يتمدد الصخر بالحرارة وينكمش بالبرودة فيتشقق.','يتفاعل الماء الحمضي مع معادن الصخر فيذيبها.'][v.k]+' هكذا يتغير شكل الصخور.'});

/* --- اختبار دمى التصادم --- */
__rf('c_crash',function(v,t){Qbg();const vms=v.v/3.6,dt=[.01,.1,.18][v.b],F=v.m*vms/dt,tt=t%3,crash=tt>1.2,cp=Cl((tt-1.2)*5,0,1),X=crash?372:60+tt/1.2*312,gy=262;
 cx.fillStyle='#1e293b';cx.fillRect(0,gy,W,H-gy);cx.strokeStyle='rgba(250,204,21,.6)';cx.lineWidth=3;cx.setLineDash([22,16]);cx.lineDashOffset=crash?0:(tt*vms*8);cx.beginPath();cx.moveTo(0,gy+26);cx.lineTo(W,gy+26);cx.stroke();cx.setLineDash([]);cx.lineDashOffset=0;
 for(let r=0;r<7;r++)for(let c=0;c<2;c++){Qrr(446+c*24-(r%2)*12,122+r*20,23,19,2,Qlg(0,122+r*20,0,141+r*20,'#b45309','#7c2d12'),'#431407',1)}
 if(!crash){cx.strokeStyle='rgba(226,232,240,.5)';cx.lineWidth=2;for(let i=0;i<4;i++){const L=10+v.v*.35;cx.beginPath();cx.moveTo(X-104-i*6,196+i*14);cx.lineTo(X-104-i*6-L,196+i*14);cx.stroke()}}
 const cr=crash?cp*14:0;cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(X-22,gy+2,92,7,0,0,7);cx.fill();
 cx.fillStyle=Qlg(0,150,0,250,'#f87171','#991b1b','#dc2626');cx.beginPath();cx.moveTo(X-100,244);cx.lineTo(X-100,206);cx.quadraticCurveTo(X-96,196,X-78,194);cx.lineTo(X-56,160);cx.quadraticCurveTo(X-50,152,X-38,152);cx.lineTo(X+2,152);cx.quadraticCurveTo(X+14,153,X+22,166);cx.lineTo(X+34,194);cx.lineTo(X+58-cr,200);cx.quadraticCurveTo(X+68-cr,204,X+68-cr,216);cx.lineTo(X+68-cr,244);cx.closePath();cx.fill();cx.strokeStyle='#7f1d1d';cx.lineWidth=2;cx.stroke();
 cx.fillStyle='rgba(186,230,253,.55)';cx.beginPath();cx.moveTo(X-72,194);cx.lineTo(X-52,163);cx.lineTo(X-2,160);cx.lineTo(X+12,166);cx.lineTo(X+26,194);cx.closePath();cx.fill();cx.strokeStyle='rgba(15,23,42,.6)';cx.lineWidth=1.5;cx.stroke();
 Qrr(X+56-cr,214,12,9,3,'#fef08a');Qrr(X-100,212,7,10,2,'#fca5a5');
 const lur=crash?[58,20,10][v.b]*cp:0,hx=X-18+lur,hy=174+lur*.12;
 cx.strokeStyle='#ca8a04';cx.lineWidth=9;cx.lineCap='round';cx.beginPath();cx.moveTo(X-26,204);cx.lineTo(hx-2,hy+12);cx.stroke();cx.strokeStyle='#eab308';cx.lineWidth=5;cx.beginPath();cx.moveTo(hx-2,hy+18);cx.lineTo(X+10+lur*.5,196);cx.stroke();
 cx.fillStyle='#facc15';cx.beginPath();cx.arc(hx,hy,10,0,7);cx.fill();cx.strokeStyle='#111827';cx.lineWidth=1.5;cx.stroke();cx.fillStyle='#111827';cx.beginPath();cx.moveTo(hx,hy);cx.arc(hx,hy,6,0,Math.PI/2);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(hx,hy);cx.arc(hx,hy,6,Math.PI,Math.PI*1.5);cx.closePath();cx.fill();
 if(v.b>=1){cx.strokeStyle='#0f172a';cx.lineWidth=3.5;cx.beginPath();cx.moveTo(X-40,170);cx.lineTo(X-14+lur*.4,206);cx.stroke()}
 if(v.b===2&&crash){const r=24*cp;const g=cx.createRadialGradient(X+22-r*.3,180-r*.3,2,X+22,182,r+1);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#cbd5e1');cx.fillStyle=g;cx.beginPath();cx.arc(X+22,182,r,0,7);cx.fill();cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.stroke()}
 [[X-64,246],[X+30-cr*.4,246]].forEach(w=>{cx.fillStyle='#0f172a';cx.beginPath();cx.arc(w[0],w[1],15,0,7);cx.fill();cx.fillStyle='#94a3b8';cx.beginPath();cx.arc(w[0],w[1],7,0,7);cx.fill();const a=crash?0:tt*vms*.9;cx.strokeStyle='#334155';cx.lineWidth=2;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(w[0],w[1]);cx.lineTo(w[0]+Math.cos(a+i*2.09)*7,w[1]+Math.sin(a+i*2.09)*7);cx.stroke()}});
 if(crash&&cp<1){const R=18+cp*34;for(let i=0;i<10;i++){const a=i*.63;cx.strokeStyle=i%2?'rgba(253,224,71,'+(1-cp)+')':'rgba(248,113,113,'+(1-cp)+')';cx.lineWidth=3;cx.beginPath();cx.moveTo(444+Math.cos(a)*R*.4,206+Math.sin(a)*R*.4);cx.lineTo(444+Math.cos(a)*R,206+Math.sin(a)*R);cx.stroke()}}
 Qpanel(40,40,320,100,'الدفع = التغير في الزخم');QT('Δp = m v = '+(v.m*vms).toFixed(0)+' kg·m/s',200,76,'#e2e8f0',12);QT('زمن التوقف ≈ '+dt+' s',200,99,'#a5f3fc',12);QT('القوة ≈ '+(F/1000).toFixed(1)+' kN',200,124,F>30000?'#fca5a5':'#86efac',15);
 Qpanel(500,60,125,74,'مقياس القوة');Qbar(514,104,97,11,Cl(F/250000,0.02,1),F>30000?'#ef4444':'#22c55e');QT(F>30000?'خطر':'آمن نسبيًا',562,128,F>30000?'#fca5a5':'#86efac',11);
 return 'الحزام والوسادة الهوائية يزيدان زمن التوقف فتقل القوة المؤثرة: F = Δp / Δt = '+(F/1000).toFixed(1)+' kN.'});

/* --- دورة حياة النجوم --- */
__rf('c_starlife',function(v,t){Qbg('#020617','#0b1120');for(let i=0;i<40;i++){cx.fillStyle='rgba(255,255,255,'+(.25+.35*Math.sin(t*2+i*1.7)+.2)+')';cx.fillRect((i*163)%W,(i*71)%250,1.4,1.4)}
 const L=v.m?[['سديم','n'],['نجم أولي','rgba(248,113,113,1)'],['نجم ضخم أزرق','rgba(96,165,250,1)'],['عملاق أحمر فائق','rgba(239,68,68,1)'],['مستعر أعظم ← نجم نيوتروني أو ثقب أسود','x']]:[['سديم','n'],['نجم أولي','rgba(251,146,60,1)'],['نجم متوسط (التتابع الرئيس)','rgba(250,204,21,1)'],['عملاق أحمر','rgba(239,68,68,1)'],['سديم كوكبي ← قزم أبيض','p']],s=Math.round(v.s),R=v.m?[0,9,15,25,0]:[0,8,11,21,0];
 L.forEach((p,i)=>{const x=70+i*125,on=i===s,y=140;Qrr(x-52,84,104,112,18,on?'rgba(250,204,21,.14)':'rgba(15,23,42,.55)',on?'#facc15':'#334155',on?3:1);cx.save();cx.beginPath();cx.roundRect(x-50,86,100,108,16);cx.clip();cx.globalAlpha=on?1:.6;
  if(p[1]==='n')Qnebula(x,y,44,t);else if(p[1]==='x')Qnova(x,y,44,on?t:0.4);else if(p[1]==='p')Qnebula(x,y,40,t,true);else Qstarglow(x,y,R[i]*(on?1+Math.sin(t*3)*.05:1),p[1],t,on);cx.restore();
  QW(p[0],x,215,112,on?'#fde68a':'#94a3b8',10,15);if(i<4)Qarrow(x+54,140,x+71,140,i<s?'#facc15':'#64748b',2)});
 Qpanel(120,262,400,48,'');QT(v.m?'النجوم الضخمة تعيش ملايين السنين فقط وتنتهي بانفجار':'النجوم مثل الشمس تعيش نحو 10 مليارات سنة',320,290,'#e2e8f0',12);
 return 'دورة حياة النجم تعتمد على كتلته: '+L.map(x=>x[0]).join(' ← ')+'.'});

/* --- أكاسيد العناصر --- */
__rf('c_oxides',function(v,t){Qbg();const O=[['Na₂O',13.5,'NaOH','فلز'],['MgO',10.4,'Mg(OH)₂','فلز'],['CaO',12.4,'Ca(OH)₂','فلز'],['CO₂',5.6,'H₂CO₃','لافلز'],['SO₂',2.5,'H₂SO₃','لافلز'],['P₄O₁₀',1.5,'H₃PO₄','لافلز']][v.o],pH=O[1],col=pH<7?`hsl(${pH*15},85%,55%)`:`hsl(${120+(pH-7)*22},70%,50%)`;
 Qtable(282);Qbeaker(200,110,160,170,.7,col,'ماء + كاشف عام');
 if(v.o<3||v.o===5){const sx=292,sy=84+Math.sin(t*2)*3;cx.save();cx.translate(sx,sy);cx.rotate(-.35);Qrr(-4,-5,96,7,3,Qlg(0,-5,0,2,'#e2e8f0','#64748b'));cx.fillStyle=Qlg(-30,-8,-30,8,'#f1f5f9','#94a3b8');cx.beginPath();cx.ellipse(-16,0,22,8,0,0,7);cx.fill();cx.fillStyle='#f8fafc';cx.beginPath();cx.moveTo(-32,-2);cx.quadraticCurveTo(-16,-22,0,-2);cx.closePath();cx.fill();cx.restore();
  for(let i=0;i<7;i++){const y=((t*46+i*23)%120);cx.fillStyle='rgba(248,250,252,'+(1-y/120)+')';cx.beginPath();cx.arc(262+((i*13)%24),100+y,2.2-(y/120),0,7);cx.fill()}}
 else{cx.strokeStyle=Qlg(366,0,378,0,'#cbd5e1','#64748b');cx.lineWidth=7;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(392,70);cx.lineTo(300,70);cx.lineTo(300,236);cx.stroke();cx.strokeStyle='rgba(255,255,255,.4)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(390,68);cx.lineTo(302,68);cx.stroke();QT(O[0],372,56,'#e2e8f0',11);Qbubbles(262,170,76,96,9,t,34,3.2)}
 for(let i=0;i<14;i++){cx.fillStyle=`hsl(${i<7?i*15:120+(i-7)*22},80%,52%)`;cx.fillRect(400+i*16,90,16,20);if(i%2==0)QT(String(i),408+i*16,126,'#94a3b8',9)}cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=1;cx.strokeRect(400,90,224,20);const px=400+pH*16;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(px,88);cx.lineTo(px-6,76);cx.lineTo(px+6,76);cx.closePath();cx.fill();cx.fillRect(px-1,88,2,24);
 Qpanel(400,150,225,130,O[0]+' — أكسيد '+O[3]);QT('pH ≈ '+pH,512,190,'#fde68a',16);QT('يكوّن '+O[2],512,220,'#e2e8f0',12);QT(pH>7?'أكسيد قاعدي':'أكسيد حمضي',512,250,pH>7?'#93c5fd':'#fca5a5',13);
 return 'أكاسيد الفلزات قاعدية تكوّن قواعد في الماء، وأكاسيد اللافلزات حمضية تكوّن حموضًا. '+O[0]+' + H₂O ← '+O[2]+'.'});

/* ===== الجولة الثالثة: محرك ثلاثي الأبعاد خفيف + فيزياء حقيقية + رسوم بيانية حية (بلا مكتبات خارجية، يعمل دون إنترنت) ===== */
const Q3=(()=>{if(window.Q3)return window.Q3;const o={yaw:.7,pitch:.38,zoom:1,drag:0,idle:9,on:false,hint:0};let px=0,py=0,pd=0;
 const el=()=>document.getElementById('cv');
 const tp=e=>e.touches?e.touches[0]:e;
 document.addEventListener('pointerdown',e=>{const c=el();if(!o.on||!c||e.target!==c)return;o.drag=1;px=e.clientX;py=e.clientY;o.idle=0;o.hint=1;try{c.setPointerCapture(e.pointerId)}catch(x){}},true);
 document.addEventListener('pointermove',e=>{if(!o.drag||!o.on)return;o.yaw+=(e.clientX-px)*.011;o.pitch=Math.max(-1.45,Math.min(1.45,o.pitch+(e.clientY-py)*.011));px=e.clientX;py=e.clientY;o.idle=0},true);
 const up=()=>{o.drag=0};document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
 document.addEventListener('wheel',e=>{const c=el();if(!o.on||!c||e.target!==c)return;e.preventDefault();o.zoom=Math.max(.6,Math.min(2.2,o.zoom*(e.deltaY>0?.92:1.08)))},{passive:false,capture:true});
 document.addEventListener('touchstart',e=>{const c=el();if(o.on&&c&&e.target===c&&e.touches.length===2){const a=e.touches[0],b=e.touches[1];pd=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}},{passive:true,capture:true});
 document.addEventListener('touchmove',e=>{const c=el();if(o.on&&c&&e.target===c&&e.touches.length===2&&pd){const a=e.touches[0],b=e.touches[1],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);o.zoom=Math.max(.6,Math.min(2.2,o.zoom*d/pd));pd=d}},{passive:true,capture:true});
 o.use=function(){const c=el();if(c&&c.style.touchAction!=='none')c.style.touchAction='none';if(c&&c.style.cursor!=='grab')c.style.cursor='grab';o.on=true};
 o.off=function(){const c=el();o.on=false;o.noAuto=false;if(c){c.style.touchAction='';c.style.cursor=''}};
 o.tick=function(dt){if(!o.drag){o.idle+=dt;if(o.idle>2.2&&!o.noAuto)o.yaw+=dt*.35}};
 /* إسقاط منظوري: محور y للأعلى */
 o.view=function(cx0,cy0,sc){const a=o.yaw,b=o.pitch,cy=Math.cos(a),sy=Math.sin(a),cp=Math.cos(b),sp=Math.sin(b),f=sc*o.zoom,D=7;
  return (x,y,z)=>{const x1=cy*x+sy*z,z1=-sy*x+cy*z,y1=cp*y-sp*z1,z2=sp*y+cp*z1,k=D/(D+z2);return [cx0+x1*f*k,cy0-y1*f*k,z2,f*k]}};
 /* كرات مظللة مخزّنة كصور (أداء عالٍ) */
 const SP={};o.sprite=function(c){if(SP[c])return SP[c];const R=64,cv=document.createElement('canvas');cv.width=cv.height=R*2+4;const g=cv.getContext('2d'),gr=g.createRadialGradient(R*.62,R*.58,R*.08,R+2,R+2,R);gr.addColorStop(0,'#ffffff');gr.addColorStop(.18,Q3c(c,.45));gr.addColorStop(.62,c);gr.addColorStop(1,Q3c(c,-.62));g.fillStyle=gr;g.beginPath();g.arc(R+2,R+2,R,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.stroke();return SP[c]=cv};
 o.ball=function(x,y,r,c,al){if(r<.5)return;const s=o.sprite(c);if(al!=null&&al<1){cx.globalAlpha=al}cx.drawImage(s,x-r-r/32,y-r-r/32,r*2+r/16,r*2+r/16);cx.globalAlpha=1};
 /* إعادة الضبط عند فتح تجربة أخرى */
 let __wn=0;setTimeout(function wrap(){if(typeof window.open_!=='function'){if(++__wn<40)setTimeout(wrap,300);return}const f0=window.open_;if(f0.__q3)return;const f=function(){o.off();o.zoom=1;o.idle=9;return f0.apply(this,arguments)};f.__q3=1;window.open_=f},0);
 return window.Q3=o})();
function Q3c(hex,a){let h=String(hex).replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);let r=n>>16&255,g=n>>8&255,b=n&255;if(a>=0){r+=(255-r)*a;g+=(255-g)*a;b+=(255-b)*a}else{r*=1+a;g*=1+a;b*=1+a}return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'}
/* حالة لكل تجربة: زمن الإطار وإعادة الضبط عند تغيّر المتغيرات */
const __q3st={};function Q3state(k,v,t,init){let s=__q3st[k];const key=JSON.stringify(v);if(!s||s.key!==key||t<s.lt-.5||t-s.lt>3){s=__q3st[k]=Object.assign({key,lt:t,age:0},init?init(v):{});s.dt=0}else{s.dt=Math.min(.05,Math.max(0,t-s.lt))}s.lt=t;s.age+=s.dt;return s}
/* رسم بياني حي */
function Qchart(x,y,w,h,o){Qrr(x,y,w,h,10,'rgba(2,8,23,.72)','rgba(125,211,252,.35)',1);const L=x+34,R=x+w-10,T=y+(o.title?24:10),B=y+h-22;if(o.title)QT(o.title,x+w/2,y+13,'#fde68a',11);
 const X=v=>L+(v-o.x0)/(o.x1-o.x0||1)*(R-L),Y=v=>B-(v-o.y0)/(o.y1-o.y0||1)*(B-T);cx.save();cx.strokeStyle='rgba(148,163,184,.18)';cx.lineWidth=1;
 for(let i=0;i<=4;i++){const yy=T+(B-T)*i/4;cx.beginPath();cx.moveTo(L,yy);cx.lineTo(R,yy);cx.stroke()}cx.strokeStyle='rgba(226,232,240,.7)';cx.beginPath();cx.moveTo(L,T-4);cx.lineTo(L,B);cx.lineTo(R+4,B);cx.stroke();
 const fm=v=>Math.abs(v)>=100?v.toFixed(0):Math.abs(v)>=10?v.toFixed(0):v.toFixed(1);QT(fm(o.y1),L-4,T,'#cbd5e1',9,'right');QT(fm(o.y0),L-4,B,'#cbd5e1',9,'right');QT(fm(o.x0),L,B+11,'#cbd5e1',9);QT(fm(o.x1),R,B+11,'#cbd5e1',9);
 if(o.xl)QT(o.xl,(L+R)/2,B+11,'#94a3b8',9);if(o.yl)QT(o.yl,L+4,T-2,'#94a3b8',9,'left');
 cx.beginPath();cx.rect(L,T-6,R-L+2,B-T+7);cx.clip();
 (o.fn||[]).forEach(fn=>{cx.strokeStyle=fn.c;cx.lineWidth=fn.w||1.5;cx.setLineDash(fn.dash||[]);cx.beginPath();for(let i=0;i<=60;i++){const xv=o.x0+(o.x1-o.x0)*i/60,yv=fn.f(xv);if(!isFinite(yv))continue;i?cx.lineTo(X(xv),Y(yv)):cx.moveTo(X(xv),Y(yv))}cx.stroke();cx.setLineDash([])});
 (o.series||[]).forEach(se=>{const d=se.d;if(!d.length)return;if(se.dots){cx.fillStyle=se.c;d.forEach(p=>{cx.beginPath();cx.arc(X(p[0]),Y(p[1]),se.r||2.6,0,7);cx.fill()})}else{cx.strokeStyle=se.c;cx.lineWidth=se.w||2;cx.beginPath();d.forEach((p,i)=>i?cx.lineTo(X(p[0]),Y(p[1])):cx.moveTo(X(p[0]),Y(p[1])));cx.stroke();const p=d[d.length-1];cx.fillStyle=se.c;cx.beginPath();cx.arc(X(p[0]),Y(p[1]),3,0,7);cx.fill()}});
 cx.restore();if(o.leg){let lx=R;o.leg.forEach(l=>{QT(l[0],lx,T+2,l[1],9,'right');lx-=cx.measureText(l[0]).width+12})}}
function Qhint3(s,x){if(Q3.hint)return;x=x||W/2;cx.save();cx.globalAlpha=.75+.25*Math.sin(performance.now()/300);Qrr(x-120,H-30,240,22,11,'rgba(15,23,42,.8)','rgba(167,139,250,.6)',1);QT(s,x,H-19,'#e9d5ff',10.5);cx.restore()}
function Qbar3(x,y,w,h,f,c,lab,val){Qrr(x,y,w,h,5,'rgba(15,23,42,.8)','rgba(148,163,184,.3)',1);const hh=Math.max(0,Math.min(1,f))*(h-4);if(hh>0.5)Qrr(x+2,y+h-2-hh,w-4,hh,4,c);QT(lab,x+w/2,y+h+11,'#cbd5e1',9);if(val!=null)QT(val,x+w/2,y-8,c,9)}

/* ================= 1) أشكال الجزيئات ثلاثية الأبعاد (VSEPR) ================= */
(()=>{const d2r=Math.PI/180;
 const EL={H:['#f1f5f9',.3],C:['#334155',.45],N:['#3b82f6',.43],O:['#ef4444',.42],F:['#a3e635',.38],Cl:['#22c55e',.52],B:['#fb7185',.42],Be:['#d6d3d1',.4],P:['#f97316',.53],S:['#facc15',.53]};
 const dir=(th,ph,r)=>[r*Math.sin(th*d2r)*Math.cos(ph*d2r),r*Math.cos(th*d2r),r*Math.sin(th*d2r)*Math.sin(ph*d2r)];
 const tet=[[0,1,0],[0.9428,-0.3333,0],[-0.4714,-0.3333,0.8165],[-0.4714,-0.3333,-0.8165]];
 const sc=(v,r)=>[v[0]*r,v[1]*r,v[2]*r];
 function bent(ang,r){const h=ang/2*d2r;return[[Math.sin(h)*r,-Math.cos(h)*r,0],[-Math.sin(h)*r,-Math.cos(h)*r,0]]}
 function pyr(ang,r){/* ثلاث روابط بزاوية ang حول محور y السالب */const a=ang*d2r,c=(Math.cos(a)-1)/1.5+1,/* cos بين المتجه والمحور */ct=Math.sqrt(Math.max(0,(1+2*Math.cos(a))/3)),st=Math.sqrt(1-ct*ct);return[0,120,240].map(p=>[st*Math.cos(p*d2r)*r,-ct*r,st*Math.sin(p*d2r)*r])}
 const M=[
  {n:'BeCl₂',sh:'خطي',ang:'180°',hy:'sp',pol:'غير قطبي',A:['Be',[0,0,0]],L:[['Cl',[1.8,0,0],1],['Cl',[-1.8,0,0],1]],lp:[]},
  {n:'CO₂',sh:'خطي',ang:'180°',hy:'sp',pol:'غير قطبي',A:['C',[0,0,0]],L:[['O',[1.55,0,0],2],['O',[-1.55,0,0],2]],lp:[]},
  {n:'BF₃',sh:'مثلث مستوٍ',ang:'120°',hy:'sp²',pol:'غير قطبي',A:['B',[0,0,0]],L:[0,120,240].map(p=>['F',[1.6*Math.cos(p*d2r),0,1.6*Math.sin(p*d2r)],1]),lp:[]},
  {n:'CH₄',sh:'رباعي الأوجه',ang:'109.5°',hy:'sp³',pol:'غير قطبي',A:['C',[0,0,0]],L:tet.map(v=>['H',sc(v,1.45),1]),lp:[]},
  {n:'NH₃',sh:'هرم ثلاثي',ang:'107°',hy:'sp³',pol:'قطبي',A:['N',[0,.25,0]],L:pyr(107,1.4).map(v=>['H',[v[0],v[1]+.25,v[2]],1]),lp:[[0,1,0]]},
  {n:'H₂O',sh:'منحنٍ (زاوي)',ang:'104.5°',hy:'sp³',pol:'قطبي',A:['O',[0,.25,0]],L:bent(104.5,1.35).map(v=>['H',[v[0],v[1]+.25,v[2]],1]),lp:[[0,.58,.81],[0,.58,-.81]]},
  {n:'PCl₅',sh:'ثنائي الهرم المثلثي',ang:'120° و 90°',hy:'sp³d',pol:'غير قطبي',A:['P',[0,0,0]],L:[['Cl',[0,1.9,0],1],['Cl',[0,-1.9,0],1]].concat([0,120,240].map(p=>['Cl',[1.8*Math.cos(p*d2r),0,1.8*Math.sin(p*d2r)],1])),lp:[]},
  {n:'SF₆',sh:'ثماني الأوجه',ang:'90°',hy:'sp³d²',pol:'غير قطبي',A:['S',[0,0,0]],L:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(v=>['F',sc(v,1.7),1]),lp:[]},
  {n:'C₂H₄ (الإيثين)',sh:'مستوٍ حول كل C',ang:'≈120°',hy:'sp²',pol:'غير قطبي',A:null,
   atoms:[['C',[.67,0,0]],['C',[-.67,0,0]],['H',[1.25,.95,0]],['H',[1.25,-.95,0]],['H',[-1.25,.95,0]],['H',[-1.25,-.95,0]]],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],lp:[]},
  {n:'SO₂',sh:'منحنٍ (زاوي)',ang:'≈119°',hy:'sp²',pol:'قطبي',A:['S',[0,.2,0]],L:bent(119,1.5).map(v=>['O',[v[0],v[1]+.2,v[2]],2]),lp:[[0,1,0]]}];
 M.forEach(m=>{if(!m.atoms){m.atoms=[m.A].concat(m.L.map(l=>[l[0],l[1]]));m.bonds=m.L.map((l,i)=>[0,i+1,l[2]])}m.bp=m.A?m.L.length:3;m.dom=m.A?m.L.length+m.lp.length:3});
 S.x3_mol={c:[R('m','الجزيء (0 BeCl₂، 1 CO₂، 2 BF₃، 3 CH₄، 4 NH₃، 5 H₂O، 6 PCl₅، 7 SF₆، 8 C₂H₄، 9 SO₂)',0,9,1,5),R('s','طريقة العرض (0 كرات وعصي، 1 ملء فراغي)',0,1,1,0),R('p','أزواج الإلكترونات غير الرابطة (0 إخفاء، 1 إظهار)',0,1,1,1)],
 f:__yqL("d0d3990a08",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get M(){return M},set M(_v_){M=_v_},get EL(){return EL},set EL(_v_){EL=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q3c(){return Q3c},set Q3c(_v_){Q3c=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qhint3(){return Qhint3},set Qhint3(_v_){Qhint3=_v_}})};
 QBank('x3_mol',[['شكل جزيء الماء H₂O حسب نظرية VSEPR:','منحنٍ (زاوي)','خطي','مثلث مستوٍ'],['زاوية الرابطة في جزيء الميثان CH₄:','109.5°','120°','90°'],['شكل جزيء الأمونيا NH₃:','هرم ثلاثي','رباعي الأوجه منتظم','مستوٍ'],['سبب صغر زاوية H–O–H (104.5°) عن 109.5°:','تنافر أزواج الإلكترونات غير الرابطة','وجود رابطة ثنائية','صغر حجم ذرة الهيدروجين'],['نوع التهجين في ذرة الكربون في CO₂:','sp','sp³','sp²'],['الشكل الهندسي لجزيء SF₆:','ثماني الأوجه','رباعي الأوجه','ثنائي الهرم المثلثي'],['أي الجزيئات الآتية قطبي؟','H₂O','CO₂','CH₄'],['شكل جزيء BF₃:','مثلث مستوٍ','هرم ثلاثي','خطي']]);
})();

/* ================= 2) الأفلاك الذرية ثلاثية الأبعاد (سحابة احتمالية حقيقية |ψ|²) ================= */
(()=>{const C={};const D=[['1s',0,1,0,'كروي'],['2s',1,2,0,'كروي (بعقدة كروية داخلية)'],['2pₓ',2,2,1,'فصّان على المحور x'],['2p_y',3,2,1,'فصّان على المحور y'],['2p_z',4,2,1,'فصّان على المحور z'],['3d_xy',5,3,2,'أربعة فصوص بين المحورين x و y'],['3d_z²',6,3,2,'فصّان على z مع حلقة حول المركز']];
 const psi=[(x,y,z,r)=>Math.exp(-r),(x,y,z,r)=>(2-r)*Math.exp(-r/2),(x,y,z,r)=>x*Math.exp(-r/2),(x,y,z,r)=>y*Math.exp(-r/2),(x,y,z,r)=>z*Math.exp(-r/2),(x,y,z,r)=>x*y*Math.exp(-r/3),(x,y,z,r)=>(3*z*z-r*r)*Math.exp(-r/3)];
 const RM=[4.5,13,11,11,11,19,20];
 function sample(i){if(C[i])return C[i];let s=1234+i*97;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647*2-1};const f=psi[i],Rm=RM[i];let mx=0;for(let k=0;k<20000;k++){const x=rnd()*Rm,y=rnd()*Rm,z=rnd()*Rm,r=Math.hypot(x,y,z);const p=f(x,y,z,r);mx=Math.max(mx,p*p)}
  const out=[];let guard=0;while(out.length<1500&&guard<900000){guard++;const x=rnd()*Rm,y=rnd()*Rm,z=rnd()*Rm,r=Math.hypot(x,y,z),p=f(x,y,z,r);if(p*p>(rnd()*.5+.5)*mx*.9){const k=2.3/Rm*1.15;out.push([x*k,z*k,y*k,p>=0?1:0])}}return C[i]=out}
 S.c_orbitals={c:[R('o',QL('الفلك',['1s','2s','2pₓ','2p_y','2p_z','3d (dxy)','3d (dz²)']),0,6,1,2)],
 f:__yqL("3ff43c3598",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get D(){return D},set D(_v_){D=_v_},get sample(){return sample},set sample(_v_){sample=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qhint3(){return Qhint3},set Qhint3(_v_){Qhint3=_v_}})};
})();

/* ================= 3) السطح المائل بفيزياء حقيقية + رسم v–t حي ================= */
(()=>{S.ramp={c:[R('a','زاوية السطح (°)',0,60,1,20),R('u','معامل الاحتكاك μ',0,1,.05,.3)],
 f:__yqL("278435dc0c",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar3(){return Qbar3},set Qbar3(_v_){Qbar3=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ================= 4) المقذوف: تحدي إصابة الهدف + رسم السرعات الحي ================= */
(()=>{let G={D:0,hits:0,shots:0,flash:0,miss:0,lastC:-1};
 S.proj={c:[R('a','زاوية الإطلاق (°)',5,85,1,45),R('v','السرعة (m/s)',5,35,1,15),R('g','الجاذبية (m/s²)',1.6,24,.1,9.8),R('h','ارتفاع الإطلاق (m)',0,20,1,0)],
 f:__yqL("f05246f25b",{__proto__:null,get G(){return G},set G(_v_){G=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('proj',(window.__qbProjExtra=[['في المقذوف، المركّبة الأفقية للسرعة (بإهمال مقاومة الهواء):','ثابتة','تتزايد','تتناقص'],['أقصى مدى للمقذوف على أرض مستوية يكون عند زاوية:','45°','30°','60°'],['تكون المركّبة الرأسية للسرعة صفرًا عند:','أقصى ارتفاع','لحظة الإطلاق','لحظة الاصطدام']]));
})();

/* ================= 5) قانون بويل: جسيمات تتصادم فعلًا وقياس الضغط من الدفع على الجدران ================= */
(()=>{const N=36,r=4.5,rc=1.5;
 S.boyle={c:[R('V','الحجم (mL)',20,100,1,50)],
 f:__yqL("caecfb0a15",{__proto__:null,get r(){return r},set r(_v_){r=_v_},get __q3st(){return __q3st},set __q3st(_v_){__q3st=_v_},get N(){return N},set N(_v_){N=_v_},get rc(){return rc},set rc(_v_){rc=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ================= 6) البندول: تكامل عددي RK4 + طاقة + قياس الزمن الدوري ================= */
(()=>{S.pend={c:[R('L','الطول (m)',.2,2,.05,1),R('g','الجاذبية (m/s²)',1.6,24,.1,9.8)],
 f:__yqL("8e2331a23b",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ===== الدفعة الثانية: فيزياء حقيقية + ثلاثي الأبعاد (النوابض، أطوار القمر، حالات المادة، شارل، الطفو) ===== */
function Q2g(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)}
function Q2spring(x,y1,y2,coils,w,col){const n=coils*2,L=y2-y1;cx.strokeStyle=col||'#cbd5e1';cx.lineWidth=2.2;cx.lineJoin='round';cx.beginPath();cx.moveTo(x,y1);cx.lineTo(x,y1+6);for(let i=1;i<n;i++){cx.lineTo(x+(i%2?w:-w),y1+6+(L-12)*i/n)}cx.lineTo(x,y2-6);cx.lineTo(x,y2);cx.stroke();cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=.8;cx.beginPath();cx.moveTo(x,y1+6);for(let i=1;i<n;i++){cx.lineTo(x+(i%2?w:-w)-1,y1+6+(L-12)*i/n-1)}cx.stroke()}
function Q2rod(x,y,w,h){const g=cx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#475569');g.addColorStop(.45,'#e2e8f0');g.addColorStop(1,'#334155');cx.fillStyle=g;cx.fillRect(x,y,w,h)}
function Q2hrod(x,y,w,h){const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#475569');g.addColorStop(.45,'#e2e8f0');g.addColorStop(1,'#334155');cx.fillStyle=g;cx.fillRect(x,y,w,h)}
function Q2thermo(x,y,h,f,lab){Qrr(x-9,y-6,18,h+30,9,'rgba(15,23,42,.85)','rgba(226,232,240,.5)',1);const fh=Math.max(2,Math.min(1,Math.max(0,f))*h);const c=f<.35?'#60a5fa':f<.7?'#f59e0b':'#ef4444';Qrr(x-3,y+h-fh,6,fh+8,3,c);cx.fillStyle=c;cx.beginPath();cx.arc(x,y+h+12,8,0,7);cx.fill();if(lab)QT(lab,x,y-16,'#fde68a',11)}

/* ================= 1) قانون هوك: اهتزاز حقيقي + منحنى F–x مقيس ================= */
(()=>{let st=null;
 S.spring={c:[R('m','الكتلة (g)',0,500,10,100),R('k','ثابت النابض (N/m)',5,100,1,20)],
 f:__yqL("98ca26c091",{__proto__:null,get st(){return st},set st(_v_){st=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rod(){return Q2rod},set Q2rod(_v_){Q2rod=_v_},get Q2hrod(){return Q2hrod},set Q2hrod(_v_){Q2hrod=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Q2spring(){return Q2spring},set Q2spring(_v_){Q2spring=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('spring',[['ميل الخط المستقيم في منحنى القوة مقابل الاستطالة يساوي:','ثابت النابض k','الكتلة','الجاذبية'],['يزداد الزمن الدوري لنظام كتلة-نابض عند:','زيادة الكتلة','زيادة ثابت النابض','تقليل الكتلة'],['إذا ضاعفنا القوة المؤثرة في نابض ضمن حد المرونة فإن استطالته:','تتضاعف','تبقى ثابتة','تقل للنصف']]);
})();

/* ================= 2) أطوار القمر ثلاثية الأبعاد بإضاءة حقيقية ================= */
(()=>{const SZ=96,cache={};function cnv(k){return cache[k]||(cache[k]=(()=>{const c=document.createElement('canvas');c.width=c.height=SZ;return c})())}
 function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
 function noise(x,y){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),w=fy*fy*(3-2*fy);return hash(i,j)*(1-u)*(1-w)+hash(i+1,j)*u*(1-w)+hash(i,j+1)*(1-u)*w+hash(i+1,j+1)*u*w}
 function fbm(x,y){return noise(x,y)*.5+noise(x*2.1,y*2.1)*.25+noise(x*4.3,y*4.3)*.15+noise(x*8.7,y*8.7)*.1}
 /* تظليل كرة بكسلًا بكسلًا: L ضوء في فضاء الكاميرا، inv يحوّل العمودي إلى العالم */
 function shade(key,L,inv,tex){const c=cnv(key),g=c.getContext('2d'),im=g.createImageData(SZ,SZ),d=im.data,R=SZ/2-1;
  for(let j=0;j<SZ;j++)for(let i=0;i<SZ;i++){const nx=(i+.5-SZ/2)/R,ny=-(j+.5-SZ/2)/R,q=nx*nx+ny*ny,o=(j*SZ+i)*4;if(q>1){d[o+3]=0;continue}const nz=-Math.sqrt(1-q);let lam=nx*L[0]+ny*L[1]+nz*L[2];const w=inv(nx,ny,nz),col=tex(w);const lit=Math.max(0,lam),amb=.1,e=Math.min(1,amb+lit*1.05);const edge=q>.92?(1-(q-.92)/.08):1;
   d[o]=col[0]*e;d[o+1]=col[1]*e;d[o+2]=col[2]*e;d[o+3]=255*Math.max(0,Math.min(1,edge+.2))}
  g.putImageData(im,0,0);return c}
 const TW=192,TH=96;function tab(fn){const a=new Uint8ClampedArray(TW*TH*3);for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){const lat=(.5-(j+.5)/TH)*Math.PI,lon=(i+.5)/TW*6.2832-Math.PI,c=fn(lat,lon),o=(j*TW+i)*3;a[o]=c[0];a[o+1]=c[1];a[o+2]=c[2]}return a}
 let ET=null,MT=null;const look=(T,lat,lon)=>{let i=Math.floor(((lon+Math.PI)/6.2832%1+1)%1*TW),j=Math.floor((.5-lat/Math.PI)*TH);j=j<0?0:j>=TH?TH-1:j;const o=(j*TW+i)*3;return[T[o],T[o+1],T[o+2]]};
 const earthRaw=(lat,lon)=>{const n=fbm(Math.cos(lon)*2.2+5,lat*2.2+Math.sin(lon)*2.2);if(Math.abs(lat)>1.25)return[235,240,245];if(n>.56){const gg=n>.66?[170,140,90]:[70,140,70];return gg}const cl=fbm(lon*3+9,lat*4);if(cl>.68)return[240,244,248];return[30,90,190]};
 const moonRaw=(lat,lon)=>{const n=fbm(lon*2.5+20,lat*3+3),cr=noise(lon*9,lat*9);let v=150+n*80-(cr>.82?40:0)-(n<.42?45:0);return[v,v,v*1.02]};
 const earthTex=rot=>w=>{if(!ET)ET=tab(earthRaw);return look(ET,Math.asin(Math.max(-1,Math.min(1,w[1]))),Math.atan2(w[2],w[0])+rot)},moonTex=w=>{if(!MT)MT=tab(moonRaw);return look(MT,Math.asin(Math.max(-1,Math.min(1,w[1]))),Math.atan2(w[2],w[0]))};
 const SC={};function shadeC(key,sig,L,inv,tex){const c=SC[key];if(c&&c.sig===sig)return c.cv;const cv=shade(key,L,inv,tex);SC[key]={sig,cv};return cv}
 const T=29.53;const NAMES=[[0,'محاق'],[1.8,'هلال متزايد'],[6.4,'تربيع أول'],[9,'أحدب متزايد'],[13.8,'بدر'],[15.8,'أحدب متناقص'],[21.1,'تربيع أخير'],[23.6,'هلال متناقص'],[27.7,'محاق']];
 S.moon={c:[R('d','اليوم من الشهر القمري (day)',0,29.5,.5,7)],
 f:__yqL("3172ea2472",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get T(){return T},set T(_v_){T=_v_},get hash(){return hash},set hash(_v_){hash=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get shadeC(){return shadeC},set shadeC(_v_){shadeC=_v_},get earthTex(){return earthTex},set earthTex(_v_){earthTex=_v_},get moonTex(){return moonTex},set moonTex(_v_){moonTex=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get NAMES(){return NAMES},set NAMES(_v_){NAMES=_v_},get Qhint3(){return Qhint3},set Qhint3(_v_){Qhint3=_v_}})};
})();

/* ================= 3) حالات المادة: ديناميكا جزيئية بجهد لينارد-جونز (وحدات مختزلة) ================= */
(()=>{const N=48,SG=13.5,BXW=18.5,BYH=14.5,cut2=2.5*2.5;let st=null;
 S.states={c:[R('T','درجة الحرارة (°C)',-20,150,1,20)],
 f:__yqL("50cf225104",{__proto__:null,get BXW(){return BXW},set BXW(_v_){BXW=_v_},get SG(){return SG},set SG(_v_){SG=_v_},get BYH(){return BYH},set BYH(_v_){BYH=_v_},get st(){return st},set st(_v_){st=_v_},get N(){return N},set N(_v_){N=_v_},get Q2g(){return Q2g},set Q2g(_v_){Q2g=_v_},get cut2(){return cut2},set cut2(_v_){cut2=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2thermo(){return Q2thermo},set Q2thermo(_v_){Q2thermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ================= 4) قانون شارل: مكبس حر الحركة وجدار حراري ================= */
(()=>{const N=40,r=4.2;let st=null;
 S.charles={c:[R('T','درجة الحرارة (°C)',-100,200,5,25)],
 f:__yqL("a0290b5195",{__proto__:null,get N(){return N},set N(_v_){N=_v_},get st(){return st},set st(_v_){st=_v_},get r(){return r},set r(_v_){r=_v_},get Q2g(){return Q2g},set Q2g(_v_){Q2g=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2rod(){return Q2rod},set Q2rod(_v_){Q2rod=_v_},get Q2thermo(){return Q2thermo},set Q2thermo(_v_){Q2thermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ================= 5) الطفو: ميزان نابضي + ديناميكا حقيقية وارتفاع مستوى الماء ================= */
(()=>{let st=null;
 S.float={c:[R('d','كثافة الجسم (kg/m³)',200,8000,50,900),R('f','كثافة السائل (kg/m³)',700,1400,50,1000)],
 f:__yqL("87160e1f32",{__proto__:null,get st(){return st},set st(_v_){st=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2hrod(){return Q2hrod},set Q2hrod(_v_){Q2hrod=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ===== الدفعة الثالثة: الموجات (معادلة الموجة عدديًا) · الدوائر الكهربائية ثلاثية الأبعاد · النظام الشمسي بمدارات كبلر ===== */

/* ================= 1) الموجات: سلسلة جسيمات تحقق معادلة الموجة + طول موجي مقيس ================= */
(()=>{const N=150,Lm=6,dx=Lm/(N-1);let st=null;
 S.wave={c:[R('fq','التردد (Hz)',1,10,.5,2),R('l','الطول الموجي (m)',.5,5,.1,2),R('m','نوع الموجة (0 مستعرضة، 1 طولية)',0,1,1,0)],
 f:__yqL("fc99e02189",{__proto__:null,get st(){return st},set st(_v_){st=_v_},get N(){return N},set N(_v_){N=_v_},get dx(){return dx},set dx(_v_){dx=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Lm(){return Lm},set Lm(_v_){Lm=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
})();

/* ================= 2) الدوائر الكهربائية ثلاثية الأبعاد: توالٍ وتوازٍ مع حركة الإلكترونات ================= */
(()=>{const VB=6,RB=6;let ph=0;
 S.circ={c:[R('n','عدد المصابيح',1,4,1,2),R('m','التوصيل (0 تسلسل، 1 توازٍ)',0,1,1,0),R('b','فكّ المصباح الأول (0 لا، 1 نعم)',0,1,1,0)],
 f:__yqL("f3e9cbeba7",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get VB(){return VB},set VB(_v_){VB=_v_},get RB(){return RB},set RB(_v_){RB=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qhint3(){return Qhint3},set Qhint3(_v_){Qhint3=_v_}})};
 QBank('circ',[['عند فكّ مصباح في دائرة توالٍ فإن بقية المصابيح:','تنطفئ','تزداد إضاءتها','لا تتأثر'],['في دائرة التوازي يكون الجهد على كل مصباح:','مساويًا لجهد البطارية','نصف جهد البطارية','صفرًا'],['بزيادة عدد المصابيح على التوالي فإن التيار الكلي:','يقل','يزداد','يبقى ثابتًا']]);
})();

/* ================= 3) النظام الشمسي ثلاثي الأبعاد: مدارات كبلر الحقيقية ================= */
(()=>{const PL=[['عطارد',.387,.206,7.0,87.97,'#a8a29e',.5],['الزهرة',.723,.007,3.4,224.7,'#fcd34d',.85],['الأرض',1,.017,0,365.26,'#3b82f6',.9],['المريخ',1.524,.093,1.85,686.98,'#ef4444',.6],['المشتري',5.203,.049,1.3,4332.6,'#d6a86b',1.7],['زحل',9.537,.057,2.5,10759,'#e9d8a6',1.45],['أورانوس',19.19,.046,.8,30687,'#67e8f9',1.1],['نبتون',30.07,.009,1.8,60190,'#6366f1',1.1]];
 const M0=[2.1,.9,4.6,0,.35,5.5,3.2,1.2];let day=0;
 function kepler(Mm,e){let E=Mm;for(let i=0;i<6;i++)E=E-(E-e*Math.sin(E)-Mm)/(1-e*Math.cos(E));return E}
 S.x3_solar={c:[R('v','سرعة الزمن (يوم لكل ثانية)',1,400,1,40),R('s','العرض (0 كل الكواكب، 1 الكواكب الداخلية)',0,1,1,0),R('o','إظهار المدارات (0 لا، 1 نعم)',0,1,1,1)],
 f:__yqL("dc004d6dff",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get day(){return day},set day(_v_){day=_v_},get PL(){return PL},set PL(_v_){PL=_v_},get M0(){return M0},set M0(_v_){M0=_v_},get kepler(){return kepler},set kepler(_v_){kepler=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qhint3(){return Qhint3},set Qhint3(_v_){Qhint3=_v_}})};
 QBank('x3_solar',[['أقرب الكواكب إلى الشمس:','عطارد','الزهرة','المريخ'],['أكبر كواكب المجموعة الشمسية:','المشتري','زحل','الأرض'],['شكل مدارات الكواكب حول الشمس حسب قانون كبلر الأول:','إهليلجي','دائري تمامًا','مستقيم'],['كلما ابتعد الكوكب عن الشمس فإن زمن دورانه حولها:','يزداد','يقل','لا يتغير']]);
})();

/* ===== غسل اليدين: يد بشرية ثلاثية الأبعاد (شبكة مضلعات مظللة) + جراثيم ورغوة ومنحنى الإزالة ===== */
(()=>{const M=10,HC=new Map();
 const V=(x,y,z)=>[x,y,z],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
 /* كبسولة من A إلى B بنصفي قطر: تُرجع حلقات نقاط */
 function capsule(A,B,ra,rb,out,tag){const ax=nrm(sub(B,A)),tmp=Math.abs(ax[1])<.9?[0,1,0]:[1,0,0],u=nrm(crs(ax,tmp)),w=crs(ax,u),rings=[];
  const capR=[[-1,.0],[-.75,.66],[-.35,.94]];capR.forEach(([o,s])=>rings.push([add(A,mul(ax,o*ra)),ra*s]));[0,.5,1].forEach(k=>rings.push([add(A,mul(sub(B,A),k)),ra+(rb-ra)*k]));[[.35,.94],[.75,.66],[1,.0]].forEach(([o,s])=>rings.push([add(B,mul(ax,o*rb)),rb*s]));
  const R=rings.map(([c,r])=>{const ring=[];for(let j=0;j<M;j++){const a=j/M*6.2832,d=add(mul(u,Math.cos(a)),mul(w,Math.sin(a)));ring.push(add(c,mul(d,r)))}return ring});
  for(let i=0;i<R.length-1;i++)for(let j=0;j<M;j++){const j2=(j+1)%M;out.push({p:[R[i][j],R[i][j2],R[i+1][j2],R[i+1][j]],tag})}return{u,w,ax}}
 /* راحة اليد: صندوق بزوايا مستديرة (سوبر-إهليلجي) */
 function palm(out){const a=.92,b=1.02,c=.3,e=.55,NT=14,NP=10,sg=(v,p)=>Math.sign(v)*Math.pow(Math.abs(v),p),P=[];for(let i=0;i<=NP;i++){const ph=-Math.PI/2+Math.PI*i/NP,row=[];for(let j=0;j<NT;j++){const th=j/NT*6.2832;row.push([a*sg(Math.cos(ph),e)*sg(Math.cos(th),e),b*sg(Math.sin(ph),e),c*sg(Math.cos(ph),e)*sg(Math.sin(th),e)])}P.push(row)}for(let i=0;i<NP;i++)for(let j=0;j<NT;j++){const j2=(j+1)%NT;out.push({p:[P[i][j],P[i][j2],P[i+1][j2],P[i+1][j]],tag:'palm'})}}
 const rot=(p,ax,ang)=>{const c=Math.cos(ang),s=Math.sin(ang);if(ax==='x')return[p[0],p[1]*c-p[2]*s,p[1]*s+p[2]*c];if(ax==='y')return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c];return[p[0]*c-p[1]*s,p[0]*s+p[1]*c,p[2]]};
 function build(curl,spread){const out=[],nails=[];palm(out);
  const F=[[-.64,.86,.98,.165,-.13],[-.22,.95,1.17,.18,-.04],[.22,.94,1.07,.175,.05],[.62,.84,.8,.15,.15]];
  F.forEach(([x0,y0,L,r,sp0],fi)=>{let p=[x0,y0,0],dir=rot([0,1,0],'z',-(sp0*(1+spread))),seg=[.46,.3,.24],rr=r;for(let k=0;k<3;k++){dir=nrm(rot(dir,'x',-(curl*(k===0?.7:1.1))));const q=add(p,mul(dir,L*seg[k])),r2=rr*.88;const fr=capsule(p,q,rr,r2,out,'f');if(k===2)nails.push({c:add(q,mul(fr.ax,-.07)),ax:fr.ax,r:r2});p=q;rr=r2}});
  /* الإبهام */let p=[.78,-.25,-.05],dir=nrm([.62,.62,-.45]),rr=.21;[.5,.42].forEach((Ls,k)=>{dir=nrm(rot(dir,'z',.18+curl*.25));const q=add(p,mul(dir,Ls)),r2=rr*.86;const fr=capsule(p,q,rr,r2,out,'f');if(k===1)nails.push({c:add(q,mul(fr.ax,-.06)),ax:fr.ax,r:r2});p=q;rr=r2});
  capsule([0,-.95,.02],[0,-2.9,.06],.56,.62,out,'arm');return{out,nails}}
 /* نقاط ثابتة للجراثيم على السطح المواجه (الراحة والأصابع) */
 let G0=null;function germs(){if(G0)return G0;let s=11;const rn=()=>{s=(s*16807)%2147483647;return s/2147483647};const g=[];for(let i=0;i<70;i++){const z=rn();if(z<.55)g.push({t:'p',x:(rn()*1.6-.8),y:(rn()*1.7-.85)});else g.push({t:'f',f:Math.floor(rn()*4),k:rn()})}return G0=g}
 const STEPS=['بلّل اليدين بالماء','ضع الصابون','افرك الراحتين معًا','افرك ظهر اليدين','بين الأصابع','الإبهامين','أطراف الأصابع والأظافر','اشطف وجفّف'];
 S.c_hand={c:[R('s',QL('طريقة الغسل',['ماء فقط','ماء وصابون']),0,1,1,1),R('d','مدة الفرك (s)',0,30,1,20)],
 f:__yqL("a6f88e6bae",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get nrm(){return nrm},set nrm(_v_){nrm=_v_},get rot(){return rot},set rot(_v_){rot=_v_},get HC(){return HC},set HC(_v_){HC=_v_},get build(){return build},set build(_v_){build=_v_},get crs(){return crs},set crs(_v_){crs=_v_},get sub(){return sub},set sub(_v_){sub=_v_},get dot(){return dot},set dot(_v_){dot=_v_},get germs(){return germs},set germs(_v_){germs=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get STEPS(){return STEPS},set STEPS(_v_){STEPS=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qhint3(){return Qhint3},set Qhint3(_v_){Qhint3=_v_}})};
})();

/* ===== إعادة رسم الأشكال الضعيفة (سحابة مظلَّلة بلا فواصل، حامل معدني بقاعدة ومشبك) ===== */
const __QCL=new Map();
function Qcloud(x,y,s,a){s=Math.max(2,s||20);const k=Math.round(s*2)/2;let c=__QCL.get(k);
 if(!c){const P=3,w=Math.ceil(k*4.6)+8,h=Math.ceil(k*3)+8;c=document.createElement('canvas');c.width=w*P;c.height=h*P;const g=c.getContext('2d');g.scale(P,P);const ox=w/2,oy=h/2+k*.25;
  const B=[[0,0,1],[-1.1,.25,.7],[1.1,.2,.75],[.4,-.45,.75],[-.5,-.35,.6]];
  const path=(dy,gr)=>{g.beginPath();B.forEach(p=>{g.moveTo(ox+p[0]*k+p[2]*k*gr,oy+p[1]*k+dy);g.arc(ox+p[0]*k,oy+p[1]*k+dy,p[2]*k*gr,0,7)});g.rect(ox-1.1*k,oy+.25*k+dy,2.2*k,.7*k*gr)};
  g.fillStyle='rgba(15,23,42,.22)';path(k*.14,1.03);g.fill();
  const gr=g.createLinearGradient(0,oy-1.2*k,0,oy+1*k);gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,'#f1f5f9');gr.addColorStop(1,'#b6c4d8');g.fillStyle=gr;path(0,1);g.fill();
  g.save();path(0,1);g.clip();const hl=g.createRadialGradient(ox-.3*k,oy-.6*k,1,ox-.3*k,oy-.5*k,k*1.3);hl.addColorStop(0,'rgba(255,255,255,.95)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(100,116,139,.18)';g.beginPath();g.ellipse(ox+.1*k,oy+.95*k,1.7*k,.34*k,0,0,7);g.fill();g.restore();
  c.__w=w;c.__h=h;c.__oy=oy;if(__QCL.size>60)__QCL.clear();__QCL.set(k,c)}
 const al=cx.globalAlpha;cx.globalAlpha=al*(a==null?.9:a);cx.drawImage(c,x-c.__w/2,y-c.__oy,c.__w,c.__h);cx.globalAlpha=al}
function Qstand(x,yb,h){cx.save();
 cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(x+30,yb+4,74,6,0,0,7);cx.fill();
 // قاعدة ثقيلة مشطوفة
 const g=cx.createLinearGradient(0,yb-14,0,yb);g.addColorStop(0,'#64748b');g.addColorStop(.25,'#475569');g.addColorStop(1,'#1e293b');cx.fillStyle=g;
 cx.beginPath();cx.moveTo(x-36,yb-14);cx.lineTo(x+96,yb-14);cx.quadraticCurveTo(x+102,yb-13,x+103,yb-4);cx.lineTo(x+103,yb-1);cx.lineTo(x-43,yb-1);cx.lineTo(x-43,yb-4);cx.quadraticCurveTo(x-42,yb-13,x-36,yb-14);cx.closePath();cx.fill();
 cx.fillStyle='rgba(255,255,255,.28)';cx.fillRect(x-35,yb-13.5,130,1.4);
 cx.fillStyle='#0f172a';[x-34,x+84].forEach(fx=>{cx.beginPath();cx.rect(fx,yb-1,12,3);cx.fill()});
 // طوق تثبيت العمود
 const g2=cx.createLinearGradient(x-8,0,x+13,0);g2.addColorStop(0,'#475569');g2.addColorStop(.4,'#e2e8f0');g2.addColorStop(1,'#334155');cx.fillStyle=g2;cx.beginPath();cx.rect(x-8,yb-20,21,7);cx.fill();
 // العمود
 const g3=cx.createLinearGradient(x-4,0,x+5,0);g3.addColorStop(0,'#64748b');g3.addColorStop(.3,'#f8fafc');g3.addColorStop(.55,'#cbd5e1');g3.addColorStop(1,'#475569');cx.fillStyle=g3;
 cx.beginPath();cx.moveTo(x-4,yb-20);cx.lineTo(x-4,yb-h+4);cx.quadraticCurveTo(x-4,yb-h,x+.5,yb-h);cx.quadraticCurveTo(x+5,yb-h,x+5,yb-h+4);cx.lineTo(x+5,yb-20);cx.closePath();cx.fill();
 cx.restore()}

/* ===== تجارب الفصل الثاني — الصف السابع (الحموض والقواعد · الضوء · الكهرباء · السلوك والتكيف · البيئة) ===== */
function Q2rnd(i){const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function Q2mix(st,x){if(x<=st[0][0])return st[0][1];for(let i=1;i<st.length;i++)if(x<=st[i][0]){const a=st[i-1],b=st[i],f=(x-a[0])/(b[0]-a[0]);return a[1].map((v,j)=>v+(b[1][j]-v)*f)}return st[st.length-1][1]}
function Q2rgba(c,a){return 'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+(a==null?(c[3]==null?1:c[3]):a)+')'}
function Q2txt(s,x,y,mw,c,z,lh){const w=String((window.YQtr||String)(s)).split(' ');let line='',yy=y;cx.font='600 '+(z||11)+'px "IBM Plex Sans Arabic",Tahoma,sans-serif';for(const wd of w){const tt=line?line+' '+wd:wd;if(cx.measureText(tt).width>mw&&line){QT(line,x,yy,c,z,'right');line=wd;yy+=lh||(z||11)*1.45}else line=tt}if(line)QT(line,x,yy,c,z,'right');return yy}
function Q2tube(x,y,w,h,col,lab,hi){cx.save();if(hi){cx.shadowColor='#fde047';cx.shadowBlur=14}cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y+h-w/2);cx.arc(x+w/2,y+h-w/2,w/2,Math.PI,0,true);cx.lineTo(x+w,y);cx.fillStyle='rgba(186,230,253,.08)';cx.fill();cx.restore();cx.save();cx.beginPath();cx.moveTo(x,y+h*.3);cx.lineTo(x,y+h-w/2);cx.arc(x+w/2,y+h-w/2,w/2,Math.PI,0,true);cx.lineTo(x+w,y+h*.3);cx.closePath();cx.fillStyle=col;cx.fill();cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(x+2,y+h*.3,w*.22,h*.6);cx.restore();cx.strokeStyle=hi?'#fde047':'rgba(226,232,240,.75)';cx.lineWidth=hi?2:1.3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y+h-w/2);cx.arc(x+w/2,y+h-w/2,w/2,Math.PI,0,true);cx.lineTo(x+w,y);cx.stroke();if(lab)QT(lab,x+w/2,y+h+11,hi?'#fde047':'#cbd5e1',9)}

/* ================= 1) الكواشف الطبيعية والصناعية (21 كاشفًا) ================= */
(()=>{const SUB=[['حمض HCl 0.1 M',1.0],['حمض المعدة',1.4],['عصير الليمون',2.2],['مشروب غازي',2.5],['الخل',2.9],['عصير الطماطم',4.2],['القهوة',5.0],['الحليب',6.6],['الماء المقطر',7.0],['الدم',7.4],['ماء البحر',8.1],['صودا الخبز',8.3],['مسحوق الخبيز',9.0],['الصابون',10.0],['الأمونيا المنزلية',11.0],['المبيّض',12.6],['NaOH 0.1 M',13.0],['منظف الأفران',13.6]];
 const hx=h=>{h=h.replace('#','');const a=h.length>6?parseInt(h.slice(6,8),16)/255:1;return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),a]};
 const T=a=>a.map(q=>[q[0],hx(q[1])]);
 /* id, الاسم، نوع(n طبيعي، s صناعي، p ورقة)، المادة الفعالة، المدى، بيانات */
 const IND=[
  ['الملفوف الأحمر','n','الأنثوسيانين (سيانيدين)','1–14 متعدد الألوان',T([[1,'#D7263D'],[2,'#E0315A'],[3,'#E4508B'],[4,'#B54A9E'],[5,'#9B59B6'],[6,'#8452A8'],[7,'#6A4FA8'],[8,'#3C5BB8'],[9,'#2E8B9A'],[10,'#2FA37A'],[11,'#4CAF50'],[12,'#A4C639'],[13,'#E3D23A'],[14,'#F2D43A']])],
  ['الشاي الأسود','n','الثيافلافينات والثياروبيجينات','تدريجي (يتغير السطوع)',T([[1,'#E8C46A'],[3,'#DDAE4E'],[5,'#B87A2C'],[7,'#7A3B12'],[10,'#3B1F0E'],[14,'#24130A']])],
  ['ورد الجوري','n','الأنثوسيانين','≈ 2 → 9',T([[1,'#C92A5E'],[3,'#D63A6E'],[5,'#EBA0B8'],[6.5,'#F2C6D3'],[8,'#C9DDB0'],[9.5,'#A8CF8E'],[12,'#8E9A4A'],[14,'#7A7F3A']])],
  ['الكركم','n','الكركمين','7.4 – 8.6',T([[1,'#F2C200'],[7.4,'#F2C200'],[8,'#E8871E'],[8.6,'#B22222'],[11,'#9E2A1C'],[14,'#8B2A1A']])],
  ['الكركديه','n','أنثوسيانين (دلفينيدين)','5.9 – 9.6',T([[1,'#A3124A'],[4,'#C2185B'],[6,'#B24A7A'],[7.5,'#8E6C8A'],[9.6,'#4E8F3A'],[12,'#7FA43A'],[14,'#9DB23A']])],
  ['البصل الأحمر','n','أنثوسيانين القشور','تدريجي',T([[1,'#E07A94'],[4,'#E8A0B0'],[7,'#C9A9B8'],[9,'#9DBE6A'],[10.5,'#7CB342'],[13,'#D4C24A'],[14,'#D4C24A']])],
  ['التوت / العنب الأحمر','n','أنثوسيانين (دلفينيدين)','متعدد',T([[1,'#B0124F'],[4,'#C2185B'],[5.5,'#7B3F99'],[7,'#5E3C99'],[8.5,'#3A55A8'],[10.5,'#3E8E5E'],[12.5,'#D9C440'],[14,'#D9C440']])],
  ['الفجل الأحمر','n','أنثوسيانين (بيلارجونيدين)','متعدد',T([[1,'#E2492F'],[3,'#E05A6A'],[5,'#C0508A'],[7,'#8E4FA8'],[9,'#4A5FB0'],[10.5,'#4A8F9A'],[12,'#D8C24A'],[14,'#D8C24A']])],
  ['الشمندر','n','البيتانين (ليس أنثوسيانين)','ثابت 1–7 تقريبًا',T([[1,'#9B1B30'],[7,'#9B1B30'],[9,'#6B2D5C'],[11.5,'#7A4A3A'],[14,'#B8860B']])],
  ['ورق تباع الشمس الأزرق','p','صبغات الأشنات (أزوليتمين)','يحمرّ تحت pH 7',null],
  ['ورق تباع الشمس الأحمر','p','صبغات الأشنات (أزوليتمين)','يزرقّ فوق pH 7',null],
  ['محلول تباع الشمس','s','صبغات الأشنات','4.5 – 8.3',{pk:6.4,c:[hx('#D32F2F'),hx('#7B3F99'),hx('#1F5FBF')],w:1.9}],
  ['الفينولفثالين','s','حمض عضوي ضعيف HIn','8.2 – 10.0',{pk:9.1,c:[hx('#FFFFFF1F'),hx('#F7A8D0D0'),hx('#D6247FF2')],w:.9}],
  ['الميثيل البرتقالي','s','صبغة آزو','3.1 – 4.4',{pk:3.75,c:[hx('#E8302B'),hx('#F58220'),hx('#F9C51C')],w:.65}],
  ['الميثيل الأحمر','s','صبغة آزو','4.4 – 6.2',{pk:5.3,c:[hx('#E0301E'),hx('#F28C28'),hx('#F4D03F')],w:.9}],
  ['البروموثايمول الأزرق','s','صبغة سلفونفثالين','6.0 – 7.6',{pk:6.8,c:[hx('#F2D21B'),hx('#4CA64C'),hx('#1F4FA8')],w:.8}],
  ['البروموكريزول الأخضر','s','صبغة سلفونفثالين','3.8 – 5.4',{pk:4.6,c:[hx('#F1D500'),hx('#6DB33F'),hx('#1D5FA6')],w:.8}],
  ['الثيمول الأزرق','s','حمض ثنائي البروتون (مديان)','1.2–2.8 و 8.0–9.6',{two:1}],
  ['الثيمولفثالين','s','حمض عضوي ضعيف','9.4 – 10.6',{pk:10,c:[hx('#FFFFFF1F'),hx('#9DB8E8C0'),hx('#1E5AA8F0')],w:.6}],
  ['الأليزارين الأصفر R','s','صبغة آزو','10.1 – 12.0',{pk:11.05,c:[hx('#F4D03F'),hx('#EE8A2A'),hx('#C0392B')],w:.95}],
  ['الكاشف العام','s','مزيج كواشف (صيغة يامادا)','0 – 14 (±1)',T([[0,'#C1121F'],[2,'#E8202A'],[3,'#EF4A24'],[4,'#F47B20'],[5,'#F9A61A'],[6,'#F5E31A'],[7,'#4CB848'],[8,'#1E9F6E'],[9,'#1F76B8'],[10,'#2E3192'],[11,'#4B2C8F'],[12,'#662D91'],[13,'#5E1F86'],[14,'#4A1468']])]];
 const mixC=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f);
 const syn=(d,p)=>{const f=1/(1+Math.pow(10,(d.pk-p)/d.w*.9));return f<.5?mixC(d.c[0],d.c[1],f*2):mixC(d.c[1],d.c[2],(f-.5)*2)};
 function col(k,p){const I=IND[k],d=I[4];if(k===9||k===10){const L=syn(IND[11][4],p);return k===9?(p<7?L:hx('#6FA8DC')):(p>7?L:hx('#E57373'))}
  if(d&&d.two){return p<5.5?syn({pk:2,c:[hx('#D7263D'),hx('#F08A24'),hx('#F4D03F')],w:.8},p):syn({pk:8.8,c:[hx('#F4D03F'),hx('#5FA55A'),hx('#2050A8')],w:.8},p)}
  if(d&&d.pk!=null){let c=syn(d,p);if(k===12&&p>13.3){const fd=Math.min(1,(p-13.3)/.8);c=mixC(c,hx('#FFFFFF1F'),fd*.55)}return c}return Q2mix(d,p)}
 const paper=(x,y,w,h,c,hi,dip)=>{cx.save();if(hi){cx.shadowColor='#fde047';cx.shadowBlur=12}Qrr(x,y,w,h,3,'#f5f5f4',hi?'#fde047':'rgba(0,0,0,.25)',hi?2:1);cx.restore();Qrr(x+1,y+h*(1-dip),w-2,h*dip-1,2,Q2rgba(c,1));cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(x+2,y+2,3,h-4)};
 const PREP={0:['تقطيع أوراق الملفوف','نقعها في ماء ساخن 10 min','الترشيح','كاشف بنفسجي pH ≈ 7'],1:['كيس شاي في ماء ساخن','النقع 3–5 min','التبريد','كاشف عنبري'],2:['تقطيع بتلات ورد جوري','نقعها في ماء ساخن 10 min','الترشيح','كاشف وردي باهت'],3:['½ ملعقة كركم','إذابته في كحول أو ماء','تشريب ورق ترشيح','ورق كركم أصفر'],4:['كؤوس كركديه مجففة','النقع 10 min في ماء ساخن','الترشيح والتخفيف','كاشف نبيذي'],5:['قشور بصل أحمر','غليها 10–15 min','الترشيح','كاشف وردي باهت'],6:['هرس التوت أو العنب','إضافة قليل من الماء','الترشيح والتخفيف','كاشف أحمر بنفسجي'],7:['تقشير الفجل الأحمر','نقع القشور في ماء ساخن','الترشيح','كاشف وردي'],8:['بشر الشمندر','النقع 10–15 min','الترشيح','صبغة حمراء ثابتة']};
 const NOTE={1:'الشاي يغيّر سطوع لونه فقط: يفتح في الحمض ويغمق في القاعدة.',3:'الكركم لا يميز الحمض من المتعادل: يبقى أصفر حتى pH 7.4 ثم يحمرّ في القواعد ويتحلل فيها مع الوقت.',8:'الشمندر صبغته البيتانين ثابتة تقريبًا بين pH 1 و7؛ ليس كل لون نباتي كاشفًا جيدًا.',9:'ورقة تباع الشمس الزرقاء تحمرّ في الحمض فقط، ولا تتغير في المتعادل والقاعدة.',10:'ورقة تباع الشمس الحمراء تزرقّ في القاعدة فقط، ولا تتغير في المتعادل والحمض.',12:'الفينولفثالين عديم اللون تحت 8.2 ويصبح زهريًا في القواعد، ويبهت ببطء في القاعدية الشديدة جدًا.',17:'الثيمول الأزرق حمض ثنائي البروتون فيتغير لونه مرتين: أحمر ← أصفر ← أزرق.',20:'الكاشف العام مزيج كواشف يعطي لونًا لكل قيمة pH بدقة ±1 تقريبًا، ولا يصلح للمعايرة.'};
 const VIEWN=['المواد كلها مع كاشف واحد','الكواشف كلها مع مادة واحدة','تحضير الكاشف الطبيعي'];
 S.s2_indic={c:[R('k',QL('الكاشف',IND.map(i=>i[0])),0,20,1,0),R('s',QL('المادة المختبرة',SUB.map(s=>s[0]+' ('+s[1]+')')),0,17,1,2),R('p',QL('العرض',VIEWN),0,2,1,0)],
 f:__yqL("5221c81d73",{__proto__:null,get SUB(){return SUB},set SUB(_v_){SUB=_v_},get IND(){return IND},set IND(_v_){IND=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get PREP(){return PREP},set PREP(_v_){PREP=_v_},get col(){return col},set col(_v_){col=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get paper(){return paper},set paper(_v_){paper=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get NOTE(){return NOTE},set NOTE(_v_){NOTE=_v_},get Q2tube(){return Q2tube},set Q2tube(_v_){Q2tube=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_}})};
 QBank('s2_indic',[['لون عصير الملفوف الأحمر في محلول قاعدي قوي:','أخضر مصفر','أحمر','بنفسجي'],['الفينولفثالين في محلول حمضي يكون:','عديم اللون','زهريًا','أزرق'],['ورقة تباع الشمس الحمراء في محلول قاعدي:','تتحول إلى الأزرق','تبقى حمراء','تصبح عديمة اللون'],['البروموثايمول الأزرق عند pH = 7 لونه:','أخضر','أصفر','أحمر'],['الكاشف الطبيعي الذي لا يكاد يتغير لونه بين pH 1 و7:','الشمندر','الملفوف الأحمر','الكركديه']]);
})();

/* ================= 2) التعادل وتكوين الأملاح ================= */
(()=>{const RX=[['HCl','NaOH','NaCl',1,'HCl + NaOH → NaCl + H₂O',[255,255,255]],['HNO₃','KOH','KNO₃',1,'HNO₃ + KOH → KNO₃ + H₂O',[226,232,240]],['H₂SO₄','NaOH','Na₂SO₄',2,'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O',[241,245,249]]];
 const UNI=[[1,[220,38,38]],[3,[249,115,22]],[5,[250,204,21]],[7,[34,197,94]],[9,[20,184,166]],[11,[37,99,235]],[13,[124,58,237]]];
 const pHof=(r,vb)=>{const na=.1*20*r[3]/1000,nb=.1*vb/1000,V=(20+vb)/1000;if(Math.abs(na-nb)<1e-9)return 7;if(na>nb)return -Math.log10((na-nb)/V);return 14+Math.log10((nb-na)/V)};
 S.s2_salt={c:[R('a',QL('التفاعل',RX.map(r=>r[0]+' + '+r[1])),0,2,1,0),R('v','حجم القاعدة المضافة (mL)',0,50,.5,10),R('e',QL('المرحلة',['المعايرة','تبخير المحلول المتعادل']),0,1,1,0)],
 f:__yqL("add1425d14",{__proto__:null,get RX(){return RX},set RX(_v_){RX=_v_},get pHof(){return pHof},set pHof(_v_){pHof=_v_},get Q2mix(){return Q2mix},set Q2mix(_v_){Q2mix=_v_},get UNI(){return UNI},set UNI(_v_){UNI=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_salt',[['ناتجا تفاعل حمض مع قاعدة:','ملح وماء','غاز وماء','حمض جديد'],['قيمة pH عند نقطة التعادل لحمض قوي مع قاعدة قوية:','7','1','14'],['للحصول على بلورات الملح من المحلول المتعادل نقوم بـ:','تبخير الماء','إضافة حمض','التبريد الشديد فقط']]);
})();

/* ================= 3) قانونا الانعكاس والانعكاس المنتظم وغير المنتظم ================= */
(()=>{S.s2_reflect={c:[R('a','زاوية السقوط (°)',0,80,1,35),R('s',QL('السطح العاكس',['مرآة مستوية ملساء','سطح خشن (ورق، جدار)']),0,1,1,0),R('n','عدد الأشعة',1,7,1,1)],
 f:__yqL("ae8bbbeb23",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_reflect',[['إذا كانت زاوية السقوط 40° فإن زاوية الانعكاس:','40°','50°','80°'],['الانعكاس عن جدار مدهون بلون مطفأ يكون:','غير منتظم','منتظمًا','غير موجود'],['تُقاس زاويتا السقوط والانعكاس من:','العمود المقام','سطح المرآة','الشعاع الساقط']]);
})();

/* ================= 4) المرايا المستوية والكروية ومخطط الأشعة ================= */
(()=>{S.s2_mirror={c:[R('k',QL('نوع المرآة',['مستوية','مقعرة','محدبة']),0,2,1,1),R('u','بعد الجسم عن المرآة (cm)',4,60,1,30),R('f','البعد البؤري (cm)',5,25,1,10)],
 f:__yqL("2d11449441",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_mirror',[['صورة الجسم في المرآة المستوية:','وهمية معتدلة مساوية للجسم','حقيقية مقلوبة','مكبّرة دائمًا'],['المرآة التي تعطي دائمًا صورة وهمية مصغّرة:','المحدبة','المقعرة','المستوية'],['الشعاع الموازي للمحور الرئيسي ينعكس عن المرآة المقعرة مارًا بـ:','البؤرة','مركز التكور','القطب']]);
})();

/* ================= 5) طرق الشحن والكشاف الكهربائي ================= */
(()=>{const MAT=[['بالون','صوف',-1,'#ef4444','#e7e5e4'],['ساق زجاج','حرير',1,'#bae6fd','#fbcfe8'],['ساق بلاستيك','فرو',-1,'#a78bfa','#a16207']];
 const ST=[['جسمان متعادلان','الدلك','انتقال الإلكترونات','تقريب الجسم المشحون من قصاصات ورق'],['ساق مشحونة سالبًا وكشاف متعادل','لمس قرص الكشاف','انتقال الإلكترونات إلى الكشاف','إبعاد الساق: الكشاف مشحون سالبًا'],['كشاف متعادل','تقريب ساق سالبة دون لمس','توصيل القرص بالأرض (لمسه باليد)','إبعاد اليد ثم الساق: الكشاف موجب']];
 function scope(x,y,q,qk,leafSep){/* كشاف */cx.fillStyle='rgba(186,230,253,.08)';cx.beginPath();cx.moveTo(x-50,y+150);cx.lineTo(x-50,y+70);cx.quadraticCurveTo(x-50,y+40,x,y+40);cx.quadraticCurveTo(x+50,y+40,x+50,y+70);cx.lineTo(x+50,y+150);cx.closePath();cx.fill();cx.strokeStyle='rgba(226,232,240,.6)';cx.lineWidth=1.5;cx.stroke();Qmetal(x-58,y+150,116,10,3,'#475569');
  QmetalV(x-3,y+6,6,96,2,'#d97706');cx.fillStyle='#f59e0b';cx.beginPath();cx.ellipse(x,y+4,20,7,0,0,7);cx.fill();cx.strokeStyle='#92400e';cx.stroke();
  const ang=Math.min(.75,leafSep);[-1,1].forEach(sd=>{cx.save();cx.translate(x,y+100);cx.rotate(sd*ang);cx.fillStyle='rgba(253,224,71,.92)';cx.fillRect(sd>0?0:-5,0,5,42);cx.restore()});
  const sym=(sx,sy,s)=>QT(s>0?'+':'−',sx,sy,s>0?'#f87171':'#60a5fa',13);
  for(let i=0;i<Math.min(6,Math.abs(qk));i++)sym(x-15+i*6,y-8,Math.sign(qk));/* القرص */
  const ql=q-qk;for(let i=0;i<Math.min(6,Math.abs(ql));i++){const sd=i%2?1:-1,j=Math.floor(i/2);cx.save();cx.translate(x,y+100);cx.rotate(sd*ang);QT(ql>0?'+':'−',sd*(sd>0?10:-5)+(sd<0?0:0)-2*sd+sd*4,12+j*12,ql>0?'#f87171':'#60a5fa',11);cx.restore()}}
 S.s2_charge={c:[R('k',QL('طريقة الشحن',['الدلك','التوصيل (اللمس)','الحث (التأثير)']),0,2,1,0),R('s','المرحلة',0,3,1,0),R('m',QL('المادتان (للدلك)',MAT.map(q=>q[0]+' + '+q[1])),0,2,1,0)],
 f:__yqL("5cbac2b0bf",{__proto__:null,get MAT(){return MAT},set MAT(_v_){MAT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get scope(){return scope},set scope(_v_){scope=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get ST(){return ST},set ST(_v_){ST=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_charge',[['الجسيمات التي تنتقل عند شحن الأجسام:','الإلكترونات','البروتونات','النيوترونات'],['في الشحن بالحث تكون شحنة الكشاف النهائية:','مخالفة لشحنة الساق','مماثلة لشحنة الساق','صفرًا'],['انفراج ورقتي الكشاف يدل على أنهما:','تحملان شحنتين متشابهتين','تحملان شحنتين مختلفتين','متعادلتان']]);
})();

/* ================= 6) التيار الكهربائي وكمية الشحنة Q = I t ================= */
(()=>{S.s2_qit={c:[R('V','جهد البطارية (V)',1.5,12,1.5,6),R('R','المقاومة (Ω)',2,30,1,12),R('t','زمن التشغيل (s)',0,120,5,30),R('d',QL('ما يظهر في الأسلاك',['التيار الاصطلاحي','حركة الإلكترونات','كلاهما']),0,2,1,2)],
 f:__yqL("1afa4fb855",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qdial(){return Qdial},set Qdial(_v_){Qdial=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_qit',[['يمر تيار 2 A مدة 10 s، فإن كمية الشحنة:','20 C','5 C','0.2 C'],['اتجاه التيار الاصطلاحي خارج البطارية:','من القطب الموجب إلى السالب','من السالب إلى الموجب','لا اتجاه له'],['وحدة قياس كمية الشحنة:','الكولوم','الأمبير','الفولت']]);
})();

/* ================= 7) السلوك الفطري والسلوك المتعلَّم ================= */
(()=>{const MZ=['#########','#S..#...#','#.#.#.#.#','#.#...#.#','#.###.#.#','#...#...#','###.#.#E#','#.....#.#','#########'];
 const OPT=[[1,1],[2,1],[3,1],[3,2],[3,3],[4,3],[5,3],[5,4],[5,5],[6,5],[7,5],[7,6]];
 S.s2_behav={c:[R('k',QL('التجربة',['تعلّم بالمحاولة والخطأ: فأر في متاهة','سلوك فطري: عنكبوت ينسج شبكته','تعلّم بالارتباط: طائر ويرقة مُرّة']),0,2,1,0),R('n','رقم المحاولة',1,15,1,1)],
 f:__yqL("f065a6a68c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get MZ(){return MZ},set MZ(_v_){MZ=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get OPT(){return OPT},set OPT(_v_){OPT=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qleaf(){return Qleaf},set Qleaf(_v_){Qleaf=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_behav',[['نسج العنكبوت لشبكته منذ ولادته مثال على السلوك:','الفطري','المتعلَّم','المكتسب بالتقليد'],['تحسّن أداء الفأر في المتاهة مع تكرار المحاولات يدل على:','سلوك متعلَّم','سلوك فطري','تكيف تركيبي'],['السلوك الذي ينتقل بالوراثة ولا يحتاج إلى خبرة:','الفطري','المتعلَّم','التعلّم بالارتباط']]);
})();

/* ================= 8) التكيف والتمويه والانقراض ================= */
(()=>{function simu(env,gens,vr,chg){let pop=[];for(let i=0;i<60;i++)pop.push(Math.min(1,Math.max(0,.18+(Q2rnd(i+1)-.5)*.5*vr)));const hist=[[0,avg(pop)*100,pop.length]];let N=pop.length;
  for(let g=1;g<=gens;g++){const bg=chg?.18+(env-.18)*Math.min(1,g/4):env;const surv=pop.filter((p,i)=>Q2rnd(g*131+i*7)>Math.abs(p-bg)*.9);let nxt=[];const cap=60;if(surv.length>=2){while(nxt.length<Math.min(cap,Math.round(surv.length*1.9))){const j=nxt.length,par=surv[Math.floor(Q2rnd(g*977+j*13)*surv.length)];nxt.push(Math.min(1,Math.max(0,par+(Q2rnd(g*51+j*3)-.5)*.3*vr)))}}pop=nxt;hist.push([g,pop.length?avg(pop)*100:0,pop.length])}
  return{pop,hist}}
 function avg(a){return a.reduce((s,x)=>s+x,0)/(a.length||1)}
 S.s2_camo={c:[R('e',QL('لون لحاء الأشجار',['فاتح (هواء نقي)','داكن (تلوث بالسخام)']),0,1,1,1),R('g','عدد الأجيال',0,20,1,0),R('v','التنوع الوراثي في الجماعة (%)',5,100,5,60),R('c',QL('سرعة تغيّر البيئة',['تدريجية','مفاجئة']),0,1,1,0)],
 f:__yqL("825c6fc326",{__proto__:null,get simu(){return simu},set simu(_v_){simu=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_camo',[['التمويه تكيف يساعد الكائن على:','الاختباء من المفترسات','زيادة سرعته','تخزين الماء'],['الجماعة الأكثر عرضة للانقراض عند تغير بيئتها بسرعة هي التي:','تنوعها الوراثي قليل','تنوعها كبير','عدد أفرادها كبير'],['تحول لون الفراشات إلى الداكن في المناطق الصناعية مثال على:','التكيف بالانتخاب الطبيعي','السلوك المتعلّم','الشحن بالحث']]);
})();

/* ================= 9) المناطق الحيوية في الأردن والأنظمة المائية ================= */
(()=>{const BI=[['إقليم البحر المتوسط','المرتفعات الشمالية والغربية (عجلون، دبين)',450,16,[22,101,52],'البلوط، الصنوبر الحلبي، البطم، القيقب','السنجاب الفارسي، الخنزير البري، الثعلب',['🌳','🌲','🐿','🦊']],
  ['الإقليم الإيراني الطوراني','شريط السهوب شرق المرتفعات',200,17,[132,148,72],'الشيح، الرتم، النباتات العشبية الموسمية','الذئب، الضبع المخطط، القنفذ',['🌿','🌾','🦔','🦎']],
  ['الإقليم الصحراوي العربي','البادية الشرقية والجنوبية (نحو 80% من مساحة الأردن)',60,20,[214,170,96],'الرمث، الغضا، الشجيرات الشوكية','المها العربي، الجربوع، الحبارى',['🌵','🏜','🐪','🦎']],
  ['الإقليم السوداني','الأغوار ووادي عربة والعقبة',80,25,[180,120,60],'الطلح (الأكاسيا)، السدر، الأراك','الوعل النوبي، الأفاعي، طيور مهاجرة',['🌴','🌵','🦌','🐍']],
  ['نظام بحري مرجاني','خليج العقبة',0,24,[14,116,144],'المرجان، الأعشاب البحرية، العوالق النباتية','أسماك الشعاب الملونة، السلاحف، الدلافين',['🪸','🐠','🐢','🐚']],
  ['أراضٍ رطبة','محمية الأزرق المائية',70,18,[34,139,120],'القصب، البردي، الطحالب','الطيور المهاجرة، سمك السرحاني (الأزرق)، الضفادع',['🌾','🦆','🐟','🐸']],
  ['نظام مائي مالح جدًا','البحر الميت (أخفض بقعة على اليابسة)',60,26,[96,165,250],'بكتيريا وطحالب محبة للملوحة فقط','لا توجد أسماك بسبب الملوحة الشديدة',['🧂','🦠','🌊','🪨']]];
 const POLY=[[78,30],[110,26],[150,52],[205,70],[262,92],[228,118],[210,160],[214,210],[180,262],[118,290],[100,284],[88,236],[78,170],[70,110],[74,60]];
 S.s2_biome={c:[R('r',QL('المنطقة',BI.map(b=>b[0])),0,6,1,0)],
 f:__yqL("18801ef3df",{__proto__:null,get BI(){return BI},set BI(_v_){BI=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get POLY(){return POLY},set POLY(_v_){POLY=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_biome',[['المنطقة الحيوية التي تشغل معظم مساحة الأردن:','الصحراوية العربية','البحر المتوسط','السودانية'],['العاملان الرئيسان في تحديد المنطقة الحيوية:','الأمطار ودرجة الحرارة','نوع التربة واللون','عدد السكان'],['يعيش المرجان في الأردن في:','خليج العقبة','البحر الميت','محمية الأزرق']]);
})();

/* ================= 10) تدفق الطاقة في الأنظمة البيئية ================= */
(()=>{const LV=[['المنتجات','🌾','#16a34a'],['المستهلك الأول','🦗','#65a30d'],['المستهلك الثاني','🐸','#ca8a04'],['المستهلك الثالث','🐍','#ea580c'],['المستهلك الرابع','🦅','#dc2626']];
 S.s2_energy={c:[R('E','طاقة المنتجات (kJ)',1000,50000,1000,10000),R('e','نسبة الطاقة المنتقلة لكل مستوى (%)',5,20,1,10),R('n','عدد المستويات الغذائية',3,5,1,4)],
 f:__yqL("8883744b77",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qshade(){return Qshade},set Qshade(_v_){Qshade=_v_},get LV(){return LV},set LV(_v_){LV=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_energy',[['إذا كانت طاقة المنتجات 10000 kJ فإن طاقة المستهلك الأول تقريبًا:','1000 kJ','5000 kJ','100 kJ'],['معظم الطاقة في كل مستوى غذائي:','تُفقد على شكل حرارة','تنتقل إلى المستوى التالي','تُخزن في التربة'],['مصدر الطاقة الأساسي في معظم الأنظمة البيئية:','الشمس','المحللات','الماء']]);
})();

/* ================= 11) دورات المادة: الماء · الكربون · النيتروجين ================= */
(()=>{const CY=[
  ['دورة الماء','#38bdf8',[['التبخر',[420,250],[440,70]],['النتح',[150,205],[300,70]],['التكاثف',[300,60],[430,48]],['الهطل',[330,80],[150,170]],['الجريان السطحي',[110,236],[400,262]],['التسرب إلى المياه الجوفية',[200,250],[260,296]]]],
  ['دورة الكربون','#a3a3a3',[['البناء الضوئي (امتصاص CO₂)',[300,58],[150,170]],['التنفس الخلوي',[160,190],[280,60]],['الاحتراق',[560,170],[460,52]],['التحلل',[230,272],[340,60]],['ذوبان CO₂ في المحيط',[420,60],[440,240]],['تكوّن الوقود الأحفوري',[240,282],[560,296]]]],
  ['دورة النيتروجين','#c084fc',[['التثبيت بالبرق',[360,40],[300,250]],['التثبيت ببكتيريا العقد الجذرية',[200,60],[160,262]],['النترتة (تكوين النترات)',[160,270],[260,272]],['امتصاص النبات للنترات',[260,262],[150,200]],['التحلل (تكوين الأمونيا)',[240,240],[170,282]],['عكس النترتة (إطلاق N₂)',[330,282],[420,60]]]]];
 S.s2_cycles={c:[R('k',QL('الدورة',CY.map(c=>c[0])),0,2,1,0),R('h','العملية المميزة (0 = الكل)',0,6,1,0)],
 f:__yqL("f40044ca45",{__proto__:null,get CY(){return CY},set CY(_v_){CY=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qcloud(){return Qcloud},set Qcloud(_v_){Qcloud=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})};
 QBank('s2_cycles',[['العملية التي تسحب CO₂ من الغلاف الجوي:','البناء الضوئي','التنفس','الاحتراق'],['تحويل N₂ الجوي إلى مركبات يستطيع النبات استعمالها يسمى:','تثبيت النيتروجين','عكس النترتة','التكاثف'],['فقدان النباتات للماء على شكل بخار من أوراقها:','النتح','الهطل','التسرب']]);
})();

/* ================= 12) الإثراء الغذائي (التخثث) في البحيرات ================= */
(()=>{function run(F,D){let N=1,A=1,O=9,Fi=20;const h=[];for(let d=0;d<=60;d++){if(d<=D||d===0)h.push([d,N,A,O,Fi]);const nut=F*.6;N+=nut-.25*A*N/(N+2)-.05*N+0.05;A+=.32*A*N/(N+2)-.06*A-0.012*A*A;const dec=.06*A;O+=.6*(9-O)*.25-dec*.9-0.02*Fi*.05;O=Math.max(0,Math.min(10,O));Fi+=O<4?-(4-O)*1.1:O>6?.15:0;Fi=Math.max(0,Math.min(20,Fi));N=Math.max(0,N);A=Math.max(.2,A)}return h}
 S.s2_eutro={c:[R('f','كمية الأسمدة المتسربة (0–10)',0,10,1,6),R('d','عدد الأيام',0,60,1,20)],
 f:__yqL("d7f4bff67f",{__proto__:null,get run(){return run},set run(_v_){run=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_eutro',[['السبب الرئيس للإثراء الغذائي في البحيرات:','تسرب الأسمدة الغنية بالنترات والفوسفات','زيادة الأكسجين','انخفاض درجة الحرارة'],['تموت الأسماك في البحيرة المتخثثة بسبب:','نقص الأكسجين الذائب','زيادة الضوء','قلة الطحالب'],['المسؤول عن استهلاك الأكسجين عند موت الطحالب:','البكتيريا المحللة','الأسماك','النباتات الأرضية']]);
})();

/* ===== مختبر الكواشف ثلاثي الأبعاد (Three.js) — يُعرض في إطار ind3d.html فوق مساحة التجربة ===== */
(()=>{const ST={t:'مختبر الكواشف ثلاثي الأبعاد: سبعة محاليل تعليمية (0.10 M) وأربعة كواشف (البروموثايمول الأزرق، الفينولفثالين، الميثيل البرتقالي، الكاشف العام) وورقتا تباع الشمس وجهاز pH. اسحب قطارة كاشف إلى كأس لتبدأ.'};window.__ind3dST=ST;
S.ind3d={c:[],f(v,t){Qbg('#0e2238','#060f1b');QT('🧪 مختبر الكواشف ثلاثي الأبعاد',320,150,'#e2e8f0',18);QT('يُحمَّل المختبر التفاعلي…',320,185,'#93c5fd',13);return ST.t}};
QBank('ind3d',[
 ['لون الفينولفثالين في محلول حمض قوي:','عديم اللون','زهري','أزرق'],
 ['مدى تغيّر لون الميثيل البرتقالي تقريبًا:','2.9 – 4.0','6.0 – 7.6','8.2 – 10.0'],
 ['لون البروموثايمول الأزرق في محلول ملح متعادل مثل NaCl:','أخضر','أصفر','أزرق'],
 ['ورقة تباع الشمس الحمراء تتحول إلى الأزرق في:','محلول قاعدي','محلول حمضي','الماء المقطر'],
 ['لماذا لا يميّز الميثيل البرتقالي الملح الحمضي NH₄Cl (pH ≈ 5.1) من الملح المتعادل؟','لأنه أصفر في كليهما؛ مداه 2.9 – 4.0','لأنه لا يتأثر بالأملاح','لأنه عديم اللون فيهما'],
 ['الكاشف الأنسب للتمييز بين الملح الحمضي والمتعادل والقاعدي:','البروموثايمول الأزرق','الميثيل البرتقالي','الفينولفثالين'],
 ['محلولان تركيز كل منهما 0.10 M: HCl له pH = 1 وCH₃COOH له pH ≈ 2.9، والسبب:','CH₃COOH يتأين جزئيًا','CH₃COOH أكثر تركيزًا','HCl لا يتأين'],
 ['محلول CH₃COONa قاعدي لأن:','أيون CH₃COO⁻ يتميّه فيُنتج OH⁻','أيون Na⁺ يتميّه فيُنتج OH⁻','الملح لا يذوب في الماء']]);
})();

/* ===== تجارب الفصل الثاني — الصف التاسع (نشاط الفلزات · الكيمياء الكهربائية · الموائع · انكسار الضوء) ===== */
const Q2MET={Mg:{n:'المغنيسيوم',q:2,a:9,c:'#d4d4d8',E:-2.37,M:24.3},Al:{n:'الألمنيوم',q:3,a:8,c:'#cbd5e1',E:-1.66,M:27},Zn:{n:'الخارصين',q:2,a:7,c:'#9ca3af',E:-.76,M:65.4},Fe:{n:'الحديد',q:2,a:6,c:'#71717a',E:-.44,M:55.8},Pb:{n:'الرصاص',q:2,a:5,c:'#64748b',E:-.13,M:207.2},Cu:{n:'النحاس',q:2,a:3,c:'#c2703d',E:.34,M:63.5},Ag:{n:'الفضة',q:1,a:2,c:'#e5e7eb',E:.8,M:107.9}};
const Q2ION={Mg:[255,255,255,.08],Al:[255,255,255,.08],Zn:[255,255,255,.08],Fe:[163,230,53,.35],Pb:[255,255,255,.08],Cu:[37,99,235,.6],Ag:[255,255,255,.08]};
function Q2gcd(a,b){return b?Q2gcd(b,a%b):a}
function Q2sub(n){return String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])}
function Q2sup(q){return (q>1?'⁰¹²³⁴⁵⁶⁷⁸⁹'[q]:'')+'⁺'}

/* ================= 1) سلسلة النشاط الكيميائي وتفاعلات الإحلال ================= */
(()=>{const MS=['Mg','Al','Zn','Fe','Pb','Cu','Ag'],SOL=[['MgSO₄','Mg'],['Al₂(SO₄)₃','Al'],['ZnSO₄','Zn'],['FeSO₄','Fe'],['Pb(NO₃)₂','Pb'],['CuSO₄','Cu'],['AgNO₃','Ag'],['Fe₂O₃ صلب (ثيرميت)','FeOx']];
 const SER=['K','Na','Ca','Mg','Al','Zn','Fe','Pb','(H)','Cu','Ag','Au'];
 S.s2_displace={c:[R('m',QL('الفلز',MS),0,6,1,2),R('s',QL('المحلول / المادة',SOL.map(s=>s[0])),0,7,1,5),R('t','الزمن (min)',0,20,1,10)],
 f:__yqL("541edb49b5",{__proto__:null,get MS(){return MS},set MS(_v_){MS=_v_},get SOL(){return SOL},set SOL(_v_){SOL=_v_},get Q2MET(){return Q2MET},set Q2MET(_v_){Q2MET=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get SER(){return SER},set SER(_v_){SER=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Q2ION(){return Q2ION},set Q2ION(_v_){Q2ION=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2gcd(){return Q2gcd},set Q2gcd(_v_){Q2gcd=_v_},get Q2sup(){return Q2sup},set Q2sup(_v_){Q2sup=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_}})};
 QBank('s2_displace',[['عند وضع شريط خارصين في محلول كبريتات النحاس:','يترسب النحاس ويبهت اللون الأزرق','لا يحدث تفاعل','يتصاعد غاز الأكسجين'],['أيّ الفلزات التالية لا يحل محل الهيدروجين في الحمض المخفف؟','النحاس','الخارصين','المغنيسيوم'],['تفاعل الثيرميت هو تفاعل الألمنيوم مع:','أكسيد الحديد الثلاثي','كبريتات النحاس','الماء']]);
})();

/* ================= 2) صدأ الحديد: العوامل وطرق الحماية ================= */
(()=>{const PROT=[['بدون حماية',1,'#71717a'],['طلاء بالدهان',0,'#2563eb'],['تزييت',.06,'#a16207'],['جلفنة بالخارصين',0,'#d1d5db'],['حماية مهبطية بالمغنيسيوم',0,'#71717a'],['قصدرة مخدوشة',1.5,'#e5e7eb']];
 S.s2_rust={c:[R('d','عدد الأيام',0,10,1,5),R('p',QL('طريقة الحماية (الأنبوب E)',PROT.map(p=>p[0])),0,5,1,1)],
 f:__yqL("4365c674c8",{__proto__:null,get PROT(){return PROT},set PROT(_v_){PROT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_rust',[['شرطا صدأ الحديد:','الأكسجين والماء','الضوء والحرارة','النيتروجين والماء'],['يتسارع الصدأ في:','الماء المالح','الهواء الجاف','الزيت'],['الجلفنة هي طلاء الحديد بطبقة من:','الخارصين','القصدير','النحاس']]);
})();

/* ================= 3) الخلية الجلفانية وفرق الجهد حسب نشاط الفلزات ================= */
(()=>{const MS=['Mg','Al','Zn','Fe','Pb','Cu','Ag'];
 S.s2_galv={c:[R('a',QL('الفلز الأول (الكأس الأيسر)',MS),0,6,1,2),R('c',QL('الفلز الثاني (الكأس الأيمن)',MS),0,6,1,5),R('b',QL('القنطرة الملحية (NaCl)',['غير موصولة','موصولة']),0,1,1,1),R('t','زمن التشغيل (min)',0,60,5,20)],
 f:__yqL("4e84c4491a",{__proto__:null,get MS(){return MS},set MS(_v_){MS=_v_},get Q2MET(){return Q2MET},set Q2MET(_v_){Q2MET=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Q2ION(){return Q2ION},set Q2ION(_v_){Q2ION=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2sup(){return Q2sup},set Q2sup(_v_){Q2sup=_v_},get Qdial(){return Qdial},set Qdial(_v_){Qdial=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_galv',[['في الخلية الجلفانية Zn–Cu يكون المصعد:','الخارصين','النحاس','القنطرة الملحية'],['يزداد فرق جهد الخلية الجلفانية كلما:','زاد الفرق في نشاط الفلزين','تقارب نشاط الفلزين','أُزيلت القنطرة'],['وظيفة القنطرة الملحية:','إكمال الدائرة والمحافظة على تعادل المحلولين','توليد الإلكترونات','زيادة كتلة المصعد']]);
})();

/* ================= 4) الطلاء الكهربائي واستخلاص الفلزات وتنقيتها ================= */
(()=>{const PL=[['طلاء مفتاح بالنحاس','Cu','CuSO₄',63.5,2,'#c2703d',[37,99,235,.55]],['طلاء ملعقة بالفضة','Ag','AgNO₃',107.9,1,'#f1f5f9',[226,232,240,.25]],['طلاء بالنيكل','Ni','NiSO₄',58.7,2,'#a1a1aa',[34,197,94,.45]],['تنقية النحاس (مصعد نحاس خام)','Cu','CuSO₄',63.5,2,'#c2703d',[37,99,235,.55]]];
 S.s2_plate={c:[R('k',QL('العملية',PL.map(p=>p[0])),0,3,1,0),R('I','شدة التيار (A)',.2,3,.1,1),R('t','الزمن (min)',0,30,1,10)],
 f:__yqL("d535a79618",{__proto__:null,get PL(){return PL},set PL(_v_){PL=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2sup(){return Q2sup},set Q2sup(_v_){Q2sup=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_plate',[['في الطلاء الكهربائي يوضع الجسم المراد طلاؤه عند:','المهبط','المصعد','القنطرة الملحية'],['لطلاء مفتاح بالنحاس يُستخدم محلول:','كبريتات النحاس','كلوريد الصوديوم','نترات الفضة'],['تزداد كتلة الفلز المترسب بزيادة:','شدة التيار وزمن التحليل','حجم الكأس','لون المحلول']]);
})();

/* ================= 5) الضغط الجوي: البارومتر الزئبقي والمانومتر ================= */
(()=>{S.s2_baro={c:[R('k',QL('الجهاز',['البارومتر الزئبقي','المانومتر (أنبوب U)','بارومتر مائي (تصميم)']),0,2,1,0),R('z','الارتفاع عن سطح البحر (m)',0,3000,100,0),R('a','ميل أنبوب البارومتر (°)',0,60,5,0),R('g','ضغط الغاز في الخزان (kPa)',80,130,1,110)],
 f:__yqL("e1946cf8a9",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_}})};
 QBank('s2_baro',[['ارتفاع عمود الزئبق في البارومتر عند سطح البحر تقريبًا:','760 mm','76 mm','10.3 m'],['عند الصعود إلى قمة جبل فإن قراءة البارومتر:','تقل','تزداد','لا تتغير'],['الجهاز المستخدم لقياس ضغط غاز محصور:','المانومتر','البارومتر','الأميتر']]);
})();

/* ================= 6) الانعكاس الكلي الداخلي والزاوية الحرجة والألياف البصرية ================= */
(()=>{const MED=[['ماء',1.33],['زجاج',1.5],['ألماس',2.42]];
 S.s2_tir={c:[R('n',QL('الوسط',MED.map(m=>m[0]+' n = '+m[1])),0,2,1,1),R('a','زاوية السقوط داخل الوسط (°)',0,89,1,30),R('k',QL('العرض',['قالب نصف دائري','ليف بصري']),0,1,1,0)],
 f:__yqL("c4c642d5dd",{__proto__:null,get MED(){return MED},set MED(_v_){MED=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_tir',[['الزاوية الحرجة للزجاج (n = 1.5) تقريبًا:','42°','30°','60°'],['يحدث الانعكاس الكلي الداخلي عندما ينتقل الضوء:','من وسط أكبر معامل انكسار بزاوية أكبر من الحرجة','من الهواء إلى الزجاج','بزاوية سقوط صفرية'],['من تطبيقات الانعكاس الكلي الداخلي:','الألياف البصرية','العدسة المكبرة','البارومتر']]);
})();

/* ================= 7) عيوب الإبصار وتصحيحها بالنظارات ================= */
(()=>{S.s2_eye={c:[R('k',QL('العين',['سليمة','قصر النظر','طول النظر']),0,2,1,1),R('u','بعد الجسم عن العين (cm)',25,600,5,400),R('g',QL('النظارة',['بدون','نظارة مصححة']),0,1,1,0)],
 f:__yqL("d302e99291",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_eye',[['يُصحَّح قصر النظر باستخدام عدسة:','مقعرة','محدبة','أسطوانية فقط'],['في طول النظر تتجمع أشعة الأجسام القريبة:','خلف الشبكية','أمام الشبكية','على القرنية'],['المصاب بقصر النظر يرى بوضوح الأجسام:','القريبة','البعيدة','البعيدة والقريبة معًا']]);
})();

/* ===== تجارب الفصل الثاني — الصف العاشر (التفاعلات والحسابات الكيميائية · الطاقة الكيميائية) ===== */
const Q2AM={H:1.008,C:12.01,N:14.01,O:16,Na:22.99,Mg:24.31,Al:26.98,S:32.07,Cl:35.45,K:39.1,Ca:40.08,Fe:55.85,Cu:63.55,Zn:65.38};
const Q2CPK={H:'#f1f5f9',C:'#334155',O:'#ef4444',N:'#3b82f6',Cl:'#22c55e',Mg:'#a3e635',Zn:'#94a3b8',Cu:'#c2703d',S:'#facc15',Ca:'#e5e7eb',Na:'#a78bfa',Fe:'#f97316'};
function Q2sci(x,d){if(!x)return '0';const e=Math.floor(Math.log10(Math.abs(x))),m=x/Math.pow(10,e);return m.toFixed(d==null?2:d)+' × 10^'+e}
function Q2bal(x,y,w,val,lab){Qmetal(x-w/2,y,w,16,4,'#e2e8f0');Qrr(x-w/2+10,y+16,w-20,30,6,'#1e293b','#94a3b8',1);Qrr(x-40,y+21,80,20,4,'#052e16');QT(val,x,y+31,'#4ade80',13);if(lab)QT(lab,x,y+56,'#94a3b8',9)}

/* ================= 1) قانون حفظ الكتلة ================= */
(()=>{const RX=[['خل + صودا الخبز','NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂',-1.32],['نترات الفضة + كلوريد الصوديوم','AgNO₃ + NaCl → AgCl↓ + NaNO₃',0],['احتراق شريط مغنيسيوم','2Mg + O₂ → 2MgO',.66]];
 S.s2_mass={c:[R('r',QL('التفاعل',RX.map(r=>r[0])),0,2,1,0),R('s',QL('النظام',['مفتوح','مغلق']),0,1,1,1),R('p','تقدم التفاعل (%)',0,100,5,0)],
 f:__yqL("d8c1e9d342",{__proto__:null,get RX(){return RX},set RX(_v_){RX=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Q2bal(){return Q2bal},set Q2bal(_v_){Q2bal=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_mass',[['تنقص قراءة الميزان عند تفاعل الخل مع صودا الخبز في دورق مفتوح بسبب:','خروج غاز CO₂','فناء جزء من المادة','تبخر الصودا'],['تزداد كتلة شريط المغنيسيوم بعد احتراقه لأن:','الأكسجين اتحد معه','المغنيسيوم تمدد','الماء التصق به'],['ينص قانون حفظ الكتلة على أن:','كتلة المتفاعلات تساوي كتلة النواتج','الكتلة تزداد دائمًا','الغازات لا كتلة لها']]);
})();

/* ================= 2) أنواع التفاعلات الكيميائية (نموذج جسيمي) ================= */
(()=>{const RX=[
  ['احتراق','CH₄ + 2O₂ → CO₂ + 2H₂O',[[['C',0,0],['H',-.9,-.6],['H',.9,-.6],['H',-.9,.6],['H',.9,.6]],[['O',-.5,0],['O',.5,0]],[['O',-.5,0],['O',.5,0]]],[[['C',0,0],['O',-1.1,0],['O',1.1,0]],[['O',0,0],['H',-.8,.6],['H',.8,.6]],[['O',0,0],['H',-.8,.6],['H',.8,.6]]],'تفاعل مادة مع الأكسجين بسرعة وانطلاق طاقة حرارية وضوئية.'],
  ['اتحاد','2Mg + O₂ → 2MgO',[[['Mg',0,0]],[['Mg',0,0]],[['O',-.5,0],['O',.5,0]]],[[['Mg',-.55,0],['O',.55,0]],[['Mg',-.55,0],['O',.55,0]]],'اتحاد مادتين أو أكثر لتكوين مادة واحدة: A + B → AB.'],
  ['تفكك (تحلل)','CaCO₃ → CaO + CO₂',[[['Ca',-1.1,0],['C',.3,0],['O',.3,-1],['O',1.2,.5],['O',-.4,.8]]],[[['Ca',-.55,0],['O',.55,0]],[['C',0,0],['O',-1.1,0],['O',1.1,0]]],'تفكك مادة واحدة إلى مادتين أو أكثر، غالبًا بالتسخين: AB → A + B.'],
  ['إحلال أحادي','Zn + CuCl₂ → ZnCl₂ + Cu',[[['Zn',0,0]],[['Cu',0,0],['Cl',-1,0],['Cl',1,0]]],[[['Zn',0,0],['Cl',-1,0],['Cl',1,0]],[['Cu',0,0]]],'فلز أنشط يحل محل فلز أقل نشاطًا في مركبه: A + BC → AC + B.']];
 function layout(mols,cx0,cy0,span){const n=mols.length,out=[];mols.forEach((m,i)=>{const ox=cx0+(i-(n-1)/2)*span;m.forEach(a=>out.push({e:a[0],x:ox+a[1]*22,y:cy0+a[2]*22,mol:i}))});return out}
 S.s2_rxtype={c:[R('k',QL('نوع التفاعل',RX.map(r=>r[0])),0,3,1,0),R('p','تقدم التفاعل (%)',0,100,1,0),R('a',QL('التشغيل',['يدوي','تلقائي']),0,1,1,1)],
 f:__yqL("562f9cb80c",{__proto__:null,get RX(){return RX},set RX(_v_){RX=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get layout(){return layout},set layout(_v_){layout=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2CPK(){return Q2CPK},set Q2CPK(_v_){Q2CPK=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_rxtype',[['التفاعل 2Mg + O₂ → 2MgO من نوع:','اتحاد','تفكك','إحلال أحادي'],['التفاعل CaCO₃ → CaO + CO₂ من نوع:','تفكك','احتراق','اتحاد'],['Zn + CuCl₂ → ZnCl₂ + Cu مثال على:','الإحلال الأحادي','الاحتراق','التفكك']]);
})();

/* ================= 3) النظائر والكتلة الذرية النسبية ================= */
(()=>{const EL=[['الكلور','Cl',17,35.45,[[35,34.969,75.78],[37,36.966,24.22]]],['البورون','B',5,10.81,[[10,10.013,19.9],[11,11.009,80.1]]],['المغنيسيوم','Mg',12,24.31,[[24,23.985,78.99],[25,24.986,10],[26,25.983,11.01]]],['النحاس','Cu',29,63.55,[[63,62.93,69.15],[65,64.928,30.85]]],['النيون','Ne',10,20.18,[[20,19.992,90.48],[21,20.994,.27],[22,21.991,9.25]]]];
 S.s2_isotope={c:[R('k',QL('العنصر',EL.map(e=>e[0])),0,4,1,0),R('a','نسبة وفرة النظير الأخف (%)',0,100,.5,75.78),R('n',QL('الوفرة',['الطبيعية','حسب المؤشر']),0,1,1,0)],
 f:__yqL("a4a931f0b0",{__proto__:null,get EL(){return EL},set EL(_v_){EL=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_isotope',[['تختلف نظائر العنصر الواحد في عدد:','النيوترونات','البروتونات','الإلكترونات في الذرة المتعادلة'],['الكتلة الذرية النسبية للكلور 35.45 أقرب إلى 35 لأن:','نظير Cl-35 أكثر وفرة','نظير Cl-37 أكثر وفرة','الكلور غاز'],['الكتلة الذرية النسبية هي:','متوسط موزون لكتل النظائر','كتلة أثقل نظير','عدد البروتونات']]);
})();

/* ================= 4) المول وعدد أفوجادرو والكتلة المولية ================= */
(()=>{const SB=[['ماء','H₂O',{H:2,O:1},'جزيء','#7dd3fc'],['ملح الطعام','NaCl',{Na:1,Cl:1},'وحدة صيغة','#f8fafc'],['سكر','C₁₂H₂₂O₁₁',{C:12,H:22,O:11},'جزيء','#fef3c7'],['حديد','Fe',{Fe:1},'ذرة','#71717a'],['كربون (فحم)','C',{C:1},'ذرة','#1f2937'],['ثاني أكسيد الكربون','CO₂',{C:1,O:2},'جزيء','#cbd5e1']];
 S.s2_mole={c:[R('k',QL('المادة',SB.map(s=>s[0]+' '+s[1])),0,5,1,0),R('m','الكتلة (g)',1,200,1,18)],
 f:__yqL("c50dabcd04",{__proto__:null,get SB(){return SB},set SB(_v_){SB=_v_},get Q2AM(){return Q2AM},set Q2AM(_v_){Q2AM=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Q2bal(){return Q2bal},set Q2bal(_v_){Q2bal=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2sci(){return Q2sci},set Q2sci(_v_){Q2sci=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_}})};
 QBank('s2_mole',[['عدد أفوجادرو يساوي:','6.022 × 10²³','3.0 × 10⁸','1.6 × 10⁻¹⁹'],['الكتلة المولية للماء H₂O تقريبًا:','18 g/mol','16 g/mol','10 g/mol'],['عدد مولات 36 g من الماء:','2 mol','0.5 mol','36 mol']]);
})();

/* ================= 5) النسبة المئوية بالكتلة والصيغة الأولية والجزيئية ================= */
(()=>{const CMP=[['جلوكوز: C 40% · H 6.7% · O 53.3% (M = 180)',{C:40,H:6.7,O:53.3},180],['أكسيد حديد: Fe 69.9% · O 30.1%',{Fe:69.9,O:30.1},null],['هيدروكربون: C 85.7% · H 14.3% (M = 56)',{C:85.7,H:14.3},56],['أكسيد نيتروجين: N 30.4% · O 69.6% (M = 92)',{N:30.4,O:69.6},92]];
 const sub=n=>n===1?'':Q2sub(n);
 S.s2_empir={c:[R('k',QL('التجربة',['احتراق المغنيسيوم في بوتقة','الصيغة من النسب المئوية']),0,1,1,0),R('m','كتلة شريط Mg (g)',.5,3,.1,1.2),R('q','نسبة اكتمال الاحتراق (%)',60,100,5,100),R('c',QL('المركب',CMP.map(c=>c[0].split(':')[0])),0,3,1,0)],
 f:__yqL("33f025ff47",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get CMP(){return CMP},set CMP(_v_){CMP=_v_},get Q2AM(){return Q2AM},set Q2AM(_v_){Q2AM=_v_},get sub(){return sub},set sub(_v_){sub=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})};
 QBank('s2_empir',[['الصيغة الأولية للمركب C₆H₁₂O₆:','CH₂O','C₂H₄O₂','C₆H₁₂O₆'],['عند حساب الصيغة الأولية نقسم عدد مولات كل عنصر على:','أصغر عدد مولات','الكتلة المولية للمركب','100'],['النسبة المئوية بالكتلة للأكسجين في الماء تقريبًا:','89 %','11 %','50 %']]);
})();

/* ================= 6) الحسابات الكيميائية والمردود المئوي ================= */
(()=>{S.s2_stoich={c:[R('k',QL('التفاعل',['تفكك CaCO₃ بالتسخين','Mg + 2HCl → MgCl₂ + H₂ (حقنة غاز)']),0,1,1,0),R('m','كتلة المادة المتفاعلة (g)',.1,10,.1,5),R('y','نسبة ما يُجمع فعليًا من الناتج (%)',50,100,1,85),R('p','تقدم التسخين/التفاعل (%)',0,100,5,100)],
 f:__yqL("2a7e8b83c8",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Q2bal(){return Q2bal},set Q2bal(_v_){Q2bal=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qflask(){return Qflask},set Qflask(_v_){Qflask=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_stoich',[['المردود المئوي = :','(المردود الفعلي ÷ المردود النظري) × 100','(النظري ÷ الفعلي) × 100','الفعلي − النظري'],['عند تسخين 100 g من CaCO₃ ينتج من CO₂ نظريًا نحو:','44 g','56 g','100 g'],['أول خطوة في الحسابات الكيميائية عادة:','تحويل الكتلة إلى مولات','حساب المردود المئوي','وزن المعادلة بعد الحل']]);
})();

/* ================= 7) منحنى التسخين والحرارة الكامنة ================= */
(()=>{const cI=2.1,cW=4.18,cS=2.0,Lf=334,Lv=2260;
 function TofQ(Q,m){const q1=m*cI*20,q2=q1+m*Lf,q3=q2+m*cW*100,q4=q3+m*Lv;if(Q<q1)return[-20+Q/(m*cI),'ice',0];if(Q<q2)return[0,'melt',(Q-q1)/(m*Lf)];if(Q<q3)return[(Q-q2)/(m*cW),'water',1];if(Q<q4)return[100,'boil',(Q-q3)/(m*Lv)];return[100+(Q-q4)/(m*cS),'steam',1]}
 S.s2_heatcurve={c:[R('m','كتلة الجليد (g)',20,200,10,50),R('P','قدرة المسخن (W)',100,1000,50,500),R('s','سرعة العرض',1,20,1,6)],
 f:__yqL("8413c5fab9",{__proto__:null,get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get cI(){return cI},set cI(_v_){cI=_v_},get Lf(){return Lf},set Lf(_v_){Lf=_v_},get cW(){return cW},set cW(_v_){cW=_v_},get Lv(){return Lv},set Lv(_v_){Lv=_v_},get cS(){return cS},set cS(_v_){cS=_v_},get TofQ(){return TofQ},set TofQ(_v_){TofQ=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qhotplate(){return Qhotplate},set Qhotplate(_v_){Qhotplate=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_heatcurve',[['أثناء انصهار الجليد تبقى درجة الحرارة:','ثابتة عند 0 °C','ترتفع بسرعة','تنخفض'],['الحرارة اللازمة لتحويل 1 g من سائل إلى غاز عند درجة غليانه تسمى:','الحرارة الكامنة للتبخر','الحرارة النوعية','حرارة الاحتراق'],['كمية الحرارة اللازمة لرفع حرارة 100 g ماء بمقدار 10 °C (c = 4.18 J/g°C):','4180 J','418 J','41.8 J']]);
})();

/* ================= 8) التفاعلات الطاردة والماصة · طاقة الروابط · قانون هس ================= */
(()=>{const CAL=[['إذابة NaOH في الماء',-44.5,'NaOH(s) → Na⁺ + OH⁻'],['إذابة نترات الأمونيوم NH₄NO₃',25.7,'NH₄NO₃(s) → NH₄⁺ + NO₃⁻'],['تعادل HCl مع NaOH',-57.1,'H⁺ + OH⁻ → H₂O']];
 const BE={'H–H':436,'Cl–Cl':242,'H–Cl':431,'C–H':413,'O=O':498,'C=O':799,'O–H':463,'N≡N':945,'N–H':391};
 const BR=[['H₂ + Cl₂ → 2HCl',{'H–H':1,'Cl–Cl':1},{'H–Cl':2}],['CH₄ + 2O₂ → CO₂ + 2H₂O',{'C–H':4,'O=O':2},{'C=O':2,'O–H':4}],['N₂ + 3H₂ → 2NH₃',{'N≡N':1,'H–H':3},{'N–H':6}]];
 const HS=[['C + O₂ → CO₂','C','CO₂','CO','C + ½O₂ → CO',-110.5,'CO + ½O₂ → CO₂',-283.0],['S + 3/2O₂ → SO₃','S','SO₃','SO₂','S + O₂ → SO₂',-296.8,'SO₂ + ½O₂ → SO₃',-98.9],['N₂ + 2O₂ → 2NO₂','N₂','2NO₂','2NO','N₂ + O₂ → 2NO',180.5,'2NO + O₂ → 2NO₂',-114.1]];
 S.s2_enthalpy={c:[R('k',QL('الموضوع',['طارد وماص للحرارة (المسعر)','طاقة الروابط','قانون هس']),0,2,1,0),R('r','التفاعل (0، 1، 2)',0,2,1,0)],
 f:__yqL("ce5735e3ff",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get CAL(){return CAL},set CAL(_v_){CAL=_v_},get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get BR(){return BR},set BR(_v_){BR=_v_},get BE(){return BE},set BE(_v_){BE=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get HS(){return HS},set HS(_v_){HS=_v_}})};
 QBank('s2_enthalpy',[['إشارة ΔH في التفاعل الطارد للحرارة:','سالبة','موجبة','صفر'],['ΔH بطاقة الروابط تساوي:','مجموع طاقات الروابط المكسورة − المتكونة','المتكونة + المكسورة','المتكونة − المكسورة دائمًا موجبة'],['ينص قانون هس على أن حرارة التفاعل:','لا تعتمد على المسار','تعتمد على عدد الخطوات','تساوي صفرًا دائمًا']]);
})();

/* ===== تجارب الفصل الثاني — الدفعة الثانية (الصفوف 4، 5، 6، 8) ===== */

/* ================= 1) المواد الموصلة والعازلة للكهرباء ================= */
(()=>{const MAT=[['مسمار حديد',1,'#71717a','m'],['سلك نحاس',1,'#c2703d','m'],['ملعقة ألمنيوم',1,'#cbd5e1','m'],['قلم رصاص (جرافيت)',.45,'#334155','g'],['ماء مالح',.3,'#7dd3fc','w'],['ماء مقطر',0,'#bae6fd','w'],['ممحاة',0,'#f9a8d4','i'],['مسطرة بلاستيك',0,'#38bdf8','i'],['عود خشب',0,'#a16207','i'],['قطعة زجاج',0,'#e0f2fe','i'],['ورقة',0,'#f8fafc','i']];
 S.s2_conductors={c:[R('m',QL('المادة بين الطرفين',MAT.map(q=>q[0])),0,10,1,0),R('k',QL('المفتاح',['مفتوح','مغلق']),0,1,1,1)],
 f:__yqL("f4826dee96",{__proto__:null,get MAT(){return MAT},set MAT(_v_){MAT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Q2mix(){return Q2mix},set Q2mix(_v_){Q2mix=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_conductors',[['أيّ المواد التالية موصلة للكهرباء؟','سلك النحاس','المسطرة البلاستيكية','الممحاة'],['تُغلّف الأسلاك الكهربائية بالبلاستيك لأنه:','عازل','موصل جيد','فلز'],['لكي يضيء المصباح يجب أن تكون الدارة:','مغلقة','مفتوحة','بلا بطارية']]);
})();

/* ================= 2) خصائص الضوء: المواد الشفافة وشبه الشفافة والمعتمة · سير الضوء في خطوط مستقيمة ================= */
(()=>{const MAT=[['زجاج شفاف',.92,'#bae6fd','شفافة'],['ماء صافٍ',.85,'#7dd3fc','شفافة'],['زجاج مصنفر',.45,'#e0f2fe','شبه شفافة'],['ورق زبدة',.35,'#fef3c7','شبه شفافة'],['منديل ورقي',.3,'#f8fafc','شبه شفافة'],['كرتون',0,'#a16207','معتمة'],['خشب',0,'#78350f','معتمة'],['صفيحة فلز',0,'#94a3b8','معتمة']];
 S.s2_lightmat={c:[R('k',QL('التجربة',['الضوء والمواد','الضوء يسير في خطوط مستقيمة']),0,1,1,0),R('m',QL('المادة',MAT.map(q=>q[0])),0,7,1,0),R('a','إزاحة البطاقة الوسطى (cm)',-3,3,.5,0)],
 f:__yqL("47724cee11",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get MAT(){return MAT},set MAT(_v_){MAT=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_}})};
 QBank('s2_lightmat',[['الزجاج الشفاف مادة:','شفافة','معتمة','شبه شفافة'],['يتكوّن الظل لأن الضوء:','يسير في خطوط مستقيمة','ينحني حول الأجسام','لا ينتقل في الهواء'],['ورق الزبدة مادة:','شبه شفافة','شفافة','معتمة']]);
})();

/* ================= 3) الكشف عن مكونات الغذاء ================= */
(()=>{const FD=[['خبز',[1,0,.3,.1]],['بطاطا',[1,0,.1,0]],['زيت زيتون',[0,0,0,1]],['حليب',[0,.6,.6,.4]],['بياض بيض',[0,0,1,0]],['عسل',[0,1,0,0]],['تفاح',[0,.8,0,0]],['جبنة',[0,0,.9,.7]],['مكسرات',[.2,.1,.6,1]],['ماء (عينة ضابطة)',[0,0,0,0]]];
 const TS=[['محلول اليود (الكشف عن النشا)','نشا'],['محلول بندكت + تسخين (الكشف عن السكر)','سكر'],['محلول بيوريت (الكشف عن البروتين)','بروتين'],['ورق بني (الكشف عن الدهون)','دهون']];
 const tc=(ti,a)=>ti===0?Q2mix([[0,[217,140,40]],[1,[20,20,60]]],a):ti===1?Q2mix([[0,[37,99,235]],[.3,[34,160,80]],[.6,[234,140,30]],[1,[178,34,34]]],a):ti===2?Q2mix([[0,[59,130,246]],[1,[126,34,206]]],a):null;
 S.s2_foodtest={c:[R('f',QL('الغذاء',FD.map(q=>q[0])),0,9,1,0),R('k',QL('الكاشف',TS.map(q=>q[0])),0,3,1,0)],
 f:__yqL("a09a8bca9f",{__proto__:null,get FD(){return FD},set FD(_v_){FD=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Q2tube(){return Q2tube},set Q2tube(_v_){Q2tube=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get tc(){return tc},set tc(_v_){tc=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get TS(){return TS},set TS(_v_){TS=_v_}})};
 QBank('s2_foodtest',[['يتحول لون محلول اليود إلى الأزرق الداكن عند وجود:','النشا','البروتين','الدهون'],['للكشف عن البروتين نستخدم محلول:','بيوريت','بندكت','اليود'],['البقعة الشفافة على الورق البني تدل على وجود:','الدهون','السكر','النشا']]);
})();

/* ================= 4) الجهاز التنفسي: نموذج الرئتين (الناقوس) ================= */
(()=>{S.s2_lungs={c:[R('a',QL('الحالة',['راحة','نشاط رياضي']),0,1,1,0),R('m',QL('التحكم',['تنفس تلقائي','سحب الحجاب الحاجز يدويًا']),0,1,1,0),R('d','موضع الحجاب الحاجز (يدوي)',0,1,.05,.5)],
 f:__yqL("8a773a934c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_lungs',[['عند الشهيق فإن الحجاب الحاجز:','ينقبض ويهبط','يرتفع','لا يتحرك'],['نسبة CO₂ في هواء الزفير مقارنة بالشهيق:','أكبر','أقل','متساوية'],['يمثل الغشاء المطاطي في نموذج الناقوس:','الحجاب الحاجز','الرئتين','القصبة الهوائية']]);
})();

/* ================= 5) محطة الأرصاد الجوية ================= */
(()=>{S.s2_weather={c:[R('T','درجة الحرارة (°C)',-5,45,1,22),R('h','الرطوبة النسبية (%)',5,100,5,55),R('P','الضغط الجوي (hPa)',980,1040,1,1013),R('w','سرعة الرياح (km/h)',0,80,1,15)],
 f:__yqL("9b65336671",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qcloud(){return Qcloud},set Qcloud(_v_){Qcloud=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qdial(){return Qdial},set Qdial(_v_){Qdial=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qtube(){return Qtube},set Qtube(_v_){Qtube=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_weather',[['الأداة التي تقيس الضغط الجوي:','البارومتر','الأنيمومتر','الثرمومتر'],['انخفاض الضغط الجوي يرافقه غالبًا:','غيوم وأمطار','طقس صحو','رياح معدومة'],['يقيس الأنيمومتر:','سرعة الرياح','الرطوبة','كمية المطر']]);
})();

/* ================= 6) المخاليط وطرائق فصلها ================= */
(()=>{const MX=[['رمل + ماء',0,'#d6a86b'],['ملح + ماء',1,'#e2e8f0'],['برادة حديد + رمل',2,'#52525b'],['زيت + ماء',3,'#eab308'],['حبر ألوان',4,'#1e293b'],['كحول + ماء',5,'#bae6fd']];
 const MT=['الترشيح','التبخير','المغناطيس','قمع الفصل','الكروماتوغرافيا الورقية','التقطير'];
 S.s2_mixsep={c:[R('m',QL('المخلوط',MX.map(q=>q[0])),0,5,1,0),R('k',QL('طريقة الفصل',MT),0,5,1,0)],
 f:__yqL("ceade5c889",{__proto__:null,get MX(){return MX},set MX(_v_){MX=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get MT(){return MT},set MT(_v_){MT=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_mixsep',[['لفصل الرمل عن الماء نستخدم:','الترشيح','المغناطيس','التبخير'],['لفصل ألوان الحبر نستخدم:','الكروماتوغرافيا الورقية','قمع الفصل','الترشيح'],['تعتمد طريقة التقطير على اختلاف:','درجة الغليان','اللون','المغناطيسية']]);
})();

/* ================= 7) الصوت: درجة الصوت وشدته ================= */
(()=>{const MED=[['الهواء',343],['الماء',1480],['الفولاذ',5960]];
 S.s2_pitch={c:[R('f','التردد (Hz)',100,1000,10,300),R('a','السعة (شدة الصوت)',.1,1,.05,.5),R('m',QL('الوسط',MED.map(q=>q[0])),0,2,1,0)],
 f:__yqL("aa00670691",{__proto__:null,get MED(){return MED},set MED(_v_){MED=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
 QBank('s2_pitch',[['تعتمد درجة الصوت (حدته) على:','التردد','السعة','لون مصدر الصوت'],['ينتقل الصوت أسرع في:','الفولاذ','الهواء','الفراغ'],['تعتمد شدة الصوت على:','السعة','التردد','الطول الموجي فقط']]);
})();

/* ================= 8) طرائق انتقال الحرارة: التوصيل والحمل والإشعاع ================= */
(()=>{const RD=[['نحاس',1,'#c2703d'],['ألمنيوم',.6,'#cbd5e1'],['حديد',.2,'#71717a'],['زجاج',.03,'#bae6fd'],['خشب',.005,'#a16207']];
 S.s2_heattransfer={c:[R('k',QL('طريقة الانتقال',['التوصيل','الحمل','الإشعاع']),0,2,1,0),R('m',QL('مادة الساق (للتوصيل)',RD.map(q=>q[0])),0,4,1,0),R('t','زمن التسخين (s)',0,120,5,40)],
 f:__yqL("a11101d67b",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get RD(){return RD},set RD(_v_){RD=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_heattransfer',[['تنتقل الحرارة من الشمس إلى الأرض بـ:','الإشعاع','التوصيل','الحمل'],['أسرع الساقات التالية توصيلًا للحرارة:','النحاس','الحديد','الخشب'],['تيارات الحمل تحدث في:','السوائل والغازات','المواد الصلبة فقط','الفراغ']]);
})();

/* ================= 9) المجرات وأنواعها ================= */
(()=>{const GT=[['حلزونية','مثل مجرة درب التبانة وأندروميدا: نواة مضيئة وأذرع حلزونية غنية بالغاز والنجوم الفتية'],['حلزونية بقضيب','قضيب من النجوم يمر بالمركز وتخرج الأذرع من طرفيه؛ ويُعتقد أن درب التبانة منها'],['إهليلجية','شكل بيضوي، نجومها مسنة، وغازها قليل فتكوّن النجوم فيها ضعيف'],['غير منتظمة','لا شكل محدد لها، مثل سحابتي ماجلان التابعتين لدرب التبانة']];
 S.s2_galaxy={c:[R('k',QL('نوع المجرة',GT.map(q=>q[0])),0,3,1,0),R('r','سرعة الدوران (للعرض)',0,3,.1,1),R('s',QL('إظهار موقع الشمس',['لا','نعم']),0,1,1,1)],
 f:__yqL("fa78687e23",{__proto__:null,get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get GT(){return GT},set GT(_v_){GT=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_galaxy',[['مجرة درب التبانة من النوع:','الحلزوني','الإهليلجي','غير المنتظم'],['السنة الضوئية وحدة لقياس:','المسافة','الزمن','الكتلة'],['سحابتا ماجلان مثال على المجرات:','غير المنتظمة','الحلزونية','الإهليلجية']]);
})();

/* ================= 10) الضبط والتنظيم: القوس الانعكاسي وزمن رد الفعل ================= */
(()=>{S.s2_reflex={c:[R('k',QL('التجربة',['القوس الانعكاسي','زمن رد الفعل (سقوط المسطرة)']),0,1,1,0),R('d','مسافة سقوط المسطرة قبل الإمساك (cm)',3,35,.5,15)],
 f:__yqL("4a6c1a55c7",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_reflex',[['يمر الفعل المنعكس البسيط عبر:','الحبل الشوكي','المعدة','القلب'],['العصبون الذي ينقل السيالة إلى العضلة:','الحركي','الحسي','الموصل'],['إذا سقطت المسطرة مسافة أكبر قبل إمساكها فإن زمن رد الفعل:','أكبر','أصغر','لا يتغير']]);
})();

/* ================= 11) درجة الحرارة وتدريجاتها · التمدد الحراري ================= */
(()=>{S.s2_thermo={c:[R('k',QL('التجربة',['تدريجات الحرارة: سلسيوس وفهرنهايت وكلفن','التمدد الحراري: الكرة والحلقة','الشريحة ثنائية الفلز']),0,2,1,0),R('T','درجة الحرارة (°C)',-40,250,1,25)],
 f:__yqL("0f41bede8c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qstand(){return Qstand},set Qstand(_v_){Qstand=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_thermo',[['درجة غليان الماء بتدريج فهرنهايت:','212 °F','100 °F','373 °F'],['K = :','°C + 273','°C − 273','°F + 32'],['عند تسخين الكرة الفلزية فإن حجمها:','يزداد','يقل','لا يتغير']]);
})();

/* ===== تجارب الفصل الثاني — الدفعة الثانية (الصفوف 8، 9، 10) ===== */

/* ================= 1) المجال المغناطيسي والمغناطيس الكهربائي ================= */
(()=>{S.s2_magfield={c:[R('k',QL('التجربة',['مجال المغناطيس المستقيم','مغناطيسان: تجاذب وتنافر','المغناطيس الكهربائي']),0,2,1,0),R('o',QL('القطبان المتقابلان',['شمالي–جنوبي','شمالي–شمالي']),0,1,1,0),R('n','عدد اللفات',5,50,5,20),R('I','التيار (A)',0,3,.1,1.5)],
 f:__yqL("74e7b17d99",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get QmetalV(){return QmetalV},set QmetalV(_v_){QmetalV=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})};
 QBank('s2_magfield',[['تخرج خطوط المجال المغناطيسي من القطب:','الشمالي','الجنوبي','الأوسط'],['لزيادة قوة المغناطيس الكهربائي:','نزيد عدد اللفات أو التيار','نستخدم قلبًا خشبيًا','نقلل التيار'],['القطبان الشماليان المتقابلان:','يتنافران','يتجاذبان','لا يتأثران']]);
})();

/* ================= 2) الكتل الهوائية والجبهات وأنظمة الضغط ================= */
(()=>{S.s2_airmass={c:[R('k',QL('العرض',['الجبهة الباردة','الجبهة الدافئة','أنظمة الضغط: المرتفع والمنخفض']),0,2,1,0),R('p','تقدم الجبهة / الزمن',0,1,.02,.4)],
 f:__yqL("f6750a4326",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qcloud(){return Qcloud},set Qcloud(_v_){Qcloud=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_}})};
 QBank('s2_airmass',[['الجبهة التي تسبب أمطارًا غزيرة قصيرة وغيومًا ركامية:','الباردة','الدافئة','المستقرة'],['في المنخفض الجوي يكون الهواء:','صاعدًا','هابطًا','ساكنًا'],['يرافق المرتفع الجوي غالبًا:','طقس صحو','عواصف رعدية','أمطار غزيرة']]);
})();

/* ================= 3) دراسة الجماعات الحيوية بالمربعات (الكوادرات) ================= */
(()=>{const SP=[['شقائق النعمان','#dc2626',220],['الأقحوان','#facc15',380],['نبات الخبيزة','#a855f7',140]];
 S.s2_quadrat={c:[R('s',QL('النوع',SP.map(q=>q[0])),0,2,1,0),R('n','عدد المربعات',1,30,1,6),R('q','طول ضلع المربع (m)',.5,2,.5,1)],
 f:__yqL("621f440145",{__proto__:null,get SP(){return SP},set SP(_v_){SP=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_quadrat',[['كثافة الجماعة الحيوية = :','عدد الأفراد ÷ المساحة','المساحة ÷ عدد الأفراد','عدد الأفراد × المساحة'],['لتقليل الخطأ في طريقة المربعات:','نزيد عدد العينات العشوائية','نختار مكانًا واحدًا كثيفًا','نقلل عدد المربعات'],['تُستخدم طريقة المربعات لدراسة:','النباتات والكائنات بطيئة الحركة','الطيور المهاجرة','الأسماك']]);
})();

/* ================= 4) نمو الجماعات الحيوية والتعاقب البيئي ================= */
(()=>{const SUC=[['صخر عارٍ','#78716c'],['الأشنات','#a3e635'],['الحزازيات','#65a30d'],['الأعشاب','#4d7c0f'],['الشجيرات','#3f6212'],['الأشجار (مجتمع الذروة)','#14532d']];
 S.s2_popgrowth={c:[R('k',QL('العرض',['نمو الجماعة (أسي ولوجستي)','التعاقب البيئي الأولي']),0,1,1,0),R('r','معدل النمو r',.1,1,.05,.5),R('K','السعة الحملية K',100,1000,50,500),R('t','الزمن (سنة / جيل)',0,30,1,12)],
 f:__yqL("b34a3ef49c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get SUC(){return SUC},set SUC(_v_){SUC=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})};
 QBank('s2_popgrowth',[['منحنى النمو اللوجستي يأخذ شكل الحرف:','S','J','L'],['أول الكائنات التي تستوطن الصخر العاري (الرائدة):','الأشنات','الأشجار','الأعشاب'],['السعة الحملية هي:','أكبر عدد من الأفراد تستطيع البيئة إعالته','عدد المواليد في السنة','معدل النمو']]);
})();

/* ================= 5) النفايات الصلبة وطرق التخلص منها ================= */
(()=>{const IT=[['قشرة موز','عضوية',.1,'#facc15'],['ورق صحف','ورق',.15,'#e2e8f0'],['علبة ألمنيوم','فلز',200,'#94a3b8'],['قارورة بلاستيك','بلاستيك',450,'#38bdf8'],['كيس بلاستيك','بلاستيك',20,'#e0f2fe'],['قارورة زجاج','زجاج',1e6,'#22c55e'],['حفاضة','مختلطة',500,'#f8fafc']];
 const MT=['طمر صحي','حرق','إعادة تدوير','تحويل إلى سماد (كمبوست)'];
 S.s2_waste={c:[R('i',QL('المادة',IT.map(q=>q[0])),0,6,1,3),R('m',QL('طريقة التخلص',MT),0,3,1,2)],
 f:__yqL("9d7991dade",{__proto__:null,get IT(){return IT},set IT(_v_){IT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qflame(){return Qflame},set Qflame(_v_){Qflame=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get MT(){return MT},set MT(_v_){MT=_v_}})};
 QBank('s2_waste',[['أكبر نسبة من النفايات المنزلية:','المواد العضوية','الزجاج','الفلزات'],['تحويل النفايات العضوية إلى سماد يسمى:','الكمبوست','الطمر','الحرق'],['الغاز الناتج من تحلل النفايات في المكبات:','الميثان','الأكسجين','النيتروجين']]);
})();

/* ================= 6) الغلاف الجوي: طبقاته وتسخينه ================= */
(()=>{function Tz(z){if(z<=11)return 15-6.5*z;if(z<=20)return -56.5;if(z<=50)return -56.5+(z-20)*1.9;if(z<=85)return 0.5-(z-50)*2.6;return -90+(z-85)*8}
 S.s2_atmos={c:[R('k',QL('العرض',['طبقات الغلاف الجوي','الاحتباس الحراري']),0,1,1,0),R('z','الارتفاع (km)',0,110,1,10),R('c','تركيز CO₂ (ppm)',280,800,10,420)],
 f:__yqL("c0c057a876",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Tz(){return Tz},set Tz(_v_){Tz=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_}})};
 QBank('s2_atmos',[['الطبقة التي تحدث فيها ظواهر الطقس:','التروبوسفير','الستراتوسفير','الثيرموسفير'],['تقع طبقة الأوزون في:','الستراتوسفير','التروبوسفير','الميزوسفير'],['تمتص غازات الدفيئة:','الأشعة تحت الحمراء الصادرة من الأرض','الضوء المرئي فقط','الصوت']]);
})();

/* ================= 7) الحركة الدائرية والقوة المركزية · قانون الجذب العام ================= */
(()=>{S.s2_centri={c:[R('k',QL('التجربة',['القوة المركزية (كرة بخيط)','قانون الجذب العام']),0,1,1,0),R('m','الكتلة (kg) / كتلة الجسم الثاني (×10²⁴ kg)',.1,6,.1,.5),R('r','نصف القطر (m) / المسافة (×10⁶ m)',.3,40,.1,1),R('v','السرعة (m/s)',.5,10,.1,4),R('c',QL('الخيط',['متصل','مقطوع']),0,1,1,0)],
 f:__yqL("604cc1513a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q3state(){return Q3state},set Q3state(_v_){Q3state=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2sci(){return Q2sci},set Q2sci(_v_){Q2sci=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('s2_centri',[['اتجاه القوة المركزية دائمًا:','نحو مركز الدائرة','مماسي للدائرة','بعيدًا عن المركز'],['عند مضاعفة السرعة في الحركة الدائرية فإن القوة المركزية:','تتضاعف أربع مرات','تتضاعف مرتين','لا تتغير'],['عند مضاعفة المسافة بين جسمين فإن قوة الجذب:','تصبح الربع','تتضاعف','تصبح النصف']]);
})();

/* ================= 8) الموائع: مبدأ باسكال · معادلة الاستمرارية · مبدأ برنولي ================= */
(()=>{S.s2_bernoulli={c:[R('k',QL('التجربة',['المكبس الهيدروليكي (باسكال)','الاستمرارية وبرنولي']),0,1,1,1),R('a','نسبة المساحتين A₂/A₁ (باسكال) أو A₁/A₂ (برنولي)',1,10,.5,3),R('f','القوة على المكبس الصغير (N) / سرعة الدخول (m/s)',1,100,1,20)],
 f:__yqL("ff8eb0f890",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qmetal(){return Qmetal},set Qmetal(_v_){Qmetal=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_}})};
 QBank('s2_bernoulli',[['في الأنبوب الضيق تكون سرعة المائع:','أكبر والضغط أقل','أقل والضغط أكبر','مساوية للجزء الواسع'],['ينص مبدأ باسكال على أن الضغط في السائل المحصور:','ينتقل بالتساوي إلى جميع أجزائه','يقل مع المسافة','يتركز في المكبس الصغير'],['معادلة الاستمرارية:','A₁v₁ = A₂v₂','P = ρgh','F = ma']]);
})();

/* ================= 9) المحيطات: الكثافة والأمواج والتيارات ================= */
(()=>{const rho=(S,T)=>1000+.78*S-.0065*Math.pow(T-4,2)*1.1;
 S.s2_ocean={c:[R('k',QL('العرض',['الملوحة والحرارة والكثافة','حركة الجسيمات في الموجة','التيارات المحيطية والمناخ']),0,2,1,0),R('s','الملوحة (g/kg)',0,45,1,35),R('T','درجة الحرارة (°C)',0,30,1,15),R('h','ارتفاع الموجة (m)',.5,4,.1,1.5)],
 f:__yqL("be0082dc5c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get rho(){return rho},set rho(_v_){rho=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Q2mix(){return Q2mix},set Q2mix(_v_){Q2mix=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_}})};
 QBank('s2_ocean',[['تزداد كثافة ماء البحر عند:','زيادة الملوحة وانخفاض الحرارة','زيادة الحرارة','نقصان الملوحة'],['في الموجة المائية ينتقل:','الطاقة لا الماء','الماء إلى الشاطئ','الملح فقط'],['التيارات المحيطية الدافئة تجعل مناخ السواحل:','ألطف (أدفأ)','أبرد','أكثر جفافًا دائمًا']]);
})();

/* ================= 10) معالجة المياه العادمة ================= */
(()=>{const ST=[['المياه العادمة الخام',300,350,'#78350f'],['المصافي (إزالة المواد الكبيرة)',280,250,'#92400e'],['حوض الترسيب الأولي',190,120,'#a16207'],['حوض التهوية (معالجة حيوية)',40,60,'#65a30d'],['حوض الترسيب الثانوي',20,25,'#0e7490'],['التعقيم (الكلور أو الأشعة فوق البنفسجية)',10,10,'#0284c7']];
 S.s2_wastewater={c:[R('s','مرحلة المعالجة',0,5,1,0)],
 f:__yqL("1f6ac9e220",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get ST(){return ST},set ST(_v_){ST=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Q2rgba(){return Q2rgba},set Q2rgba(_v_){Q2rgba=_v_},get Q2mix(){return Q2mix},set Q2mix(_v_){Q2mix=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 QBank('s2_wastewater',[['في حوض التهوية تحلل المواد العضوية بواسطة:','البكتيريا الهوائية','الكلور','المصافي'],['الهدف من مرحلة التعقيم:','قتل الكائنات الممرضة','ترسيب الرمل','زيادة BOD'],['يُستخدم الماء المعالج في الأردن غالبًا في:','الري الزراعي','الشرب مباشرة','تعبئة القوارير']]);
})();

/* ===== الصف الثاني عشر — علوم الأرض والبيئة (الوحدات 1–7) ===== */
function G12P(title,rows,note,y0,x0,w0){const y=y0||16,x=x0||400,w=w0||230,h=28+rows.length*23;Qpanel(x,y,w,h,title);rows.forEach((q,i)=>{QT(q[0],x+w-10,y+42+i*23,'#94a3b8',10,'right');QT(q[1],x+10,y+42+i*23,q[2]||'#fde047',11,'left')});
 if(note){const ny=y+h+8,nh=Math.max(40,312-ny);Qpanel(x,ny,w,nh,null);Q2txt(note,x+w-10,ny+18,w-18,'#e2e8f0',10.5)}}
function G12dash(x1,y1,x2,y2,c,w){cx.save();cx.setLineDash([5,4]);cx.strokeStyle=c||'#fde047';cx.lineWidth=w||1.2;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.restore()}
function G12poly(p,f,s,lw){cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.closePath();if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=lw||1.2;cx.stroke()}}
const G12LAY=['#b45309','#d6a45c','#94a3b8','#7c8f5a','#c2410c','#e7d3a1','#64748b'];

/* 1) الاحتباس الحراري وغازات الدفيئة */
S.g12_ghg={c:[R('c','تركيز CO₂ في الجو (ppm)',280,800,10,420),R('a','الألبيدو (نسبة الانعكاس)',.1,.5,.01,.3)],
 f:__yqL("2a6fd0c669",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_ghg',[['أيّ الغازات الآتية من غازات الدفيئة؟','ثاني أكسيد الكربون','النيتروجين','الأكسجين'],['غازات الدفيئة تمتص أساسًا:','الأشعة تحت الحمراء المنبعثة من الأرض','الأشعة فوق البنفسجية فقط','الضوء المرئي فقط']]);

/* 2) مزيج الطاقة والانبعاثات والتغير المناخي */
S.g12_mix={c:[R('f','حصة الوقود الأحفوري من الطاقة (%)',0,100,5,80),R('g','نمو الطلب على الطاقة (%/سنة)',0,3,.1,1),R('y','السنة',2025,2100,5,2100)],
 f:__yqL("ec8f67171e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_mix',[['أكثر مصادر الطاقة إطلاقًا لغاز CO₂:','الفحم الحجري','الرياح','الطاقة الشمسية'],['من إجراءات الحد من التغير المناخي:','التحول إلى مصادر الطاقة المتجددة','زيادة حرق الفحم','إزالة الغابات']]);

/* 3) الخريطة الجيولوجية والمقطع العرضي */
S.g12_geomap={c:[R('d','زاوية ميل الطبقات (°)',5,90,5,30),R('h','سماكة الطبقة الحقيقية (m)',50,300,10,120),R('r',QL('اتجاه الميل',['نحو الشرق','نحو الغرب']),0,1,1,0)],
 f:__yqL("fa48718fc5",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12LAY(){return G12LAY},set G12LAY(_v_){G12LAY=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_geomap',[['خط تقاطع سطح الطبقة مع المستوى الأفقي يسمى:','المضرب','الميل','الرمية'],['إذا قلّت زاوية ميل الطبقة فإن عرض مكشفها على سطح أفقي:','يزداد','يقل','لا يتغير']]);

/* 4) المسح السيزمي الانعكاسي */
S.g12_seismic={c:[R('z','عمق السطح العاكس (m)',200,3000,50,1200),R('u','سرعة الموجات في الصخر (m/s)',1500,6000,100,3000),R('x','بعد اللاقط عن المصدر (m)',0,2000,50,800)],
 f:__yqL("16d13a4bd1",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_seismic',[['تعتمد الطريقة السيزمية الانعكاسية على:','انعكاس الموجات عن الحدود بين الطبقات','قياس المجال المغناطيسي','قياس الجاذبية الأرضية'],['إذا كان زمن الذهاب والإياب 2 s والسرعة 3000 m/s فإن العمق:','3000 m','6000 m','1500 m']]);

/* 5) المسح الجاذبي */
S.g12_gravity={c:[R('z','عمق مركز الجسم (m)',60,600,10,200),R('r','نصف قطر الجسم (m)',20,150,5,60),R('p','فرق الكثافة عن الصخور المحيطة (kg/m³)',-1500,3000,100,2000)],
 f:__yqL("f1e267d881",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_gravity',[['وجود خام فلزي عالي الكثافة تحت السطح يعطي شذوذ جاذبية:','موجبًا','سالبًا','معدومًا'],['الجهاز المستخدم في المسح الجاذبي:','الغرافيميتر','الماغنيتوميتر','السيزموغراف']]);

/* 6) التعدين وأثره في البيئة */
S.g12_mining={c:[R('m',QL('طريقة التعدين',['سطحي (منجم مفتوح)','تحت سطحي (أنفاق)']),0,1,1,0),R('g','نسبة الفلز في الخام (%)',.2,10,.1,1),R('r','نسبة إعادة تأهيل الموقع (%)',0,100,5,20)],
 f:__yqL("ddea497d85",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_mining',[['من آثار التعدين السطحي في البيئة:','إزالة الغطاء النباتي والتربة','زيادة خصوبة التربة','زيادة التنوع الحيوي'],['كلما قلت نسبة الفلز في الخام فإن كمية المخلفات:','تزداد','تقل','لا تتغير']]);

/* 7) تشوّه الصخور: الإجهاد والمطاوعة */
S.g12_stress={c:[R('k',QL('نوع الإجهاد',['ضغط','شد','قص']),0,2,1,0),R('s','مقدار الإجهاد (%)',0,100,1,30),R('c',QL('ظروف الصخر',['قرب السطح: بارد (هش)','في الأعماق: حار وضغط عالٍ (لدن)']),0,1,1,0)],
 f:__yqL("563f65ef2d",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get G12LAY(){return G12LAY},set G12LAY(_v_){G12LAY=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_stress',[['الإجهاد الذي يؤدي إلى تقصير الصخور هو:','الضغط','الشد','القص'],['تتشوه الصخور تشوهًا لدنًا مكوّنة الطيات عندما تكون:','حارة وتحت ضغط عالٍ في الأعماق','باردة قرب السطح','مفككة على السطح']]);

/* 8) الصدوع */
S.g12_fault={c:[R('k',QL('نوع الصدع',['عادي','عكسي','جانبي (مضربي)']),0,2,1,0),R('d','مقدار الإزاحة على مستوى الصدع (m)',0,60,1,25),R('a','ميل مستوى الصدع (°)',30,85,5,60)],
 f:__yqL("21aace9b20",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get G12LAY(){return G12LAY},set G12LAY(_v_){G12LAY=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_fault',[['الصدع الذي يهبط فيه الجدار المعلّق بالنسبة إلى الجدار القاعدي:','العادي','العكسي','الجانبي'],['ينتج الصدع العكسي عن قوى:','ضغط','شد','قص']]);

/* 9) الطيات */
S.g12_fold={c:[R('k',QL('نوع الطية',['محدبة','مقعرة']),0,1,1,0),R('s','مقدار التقصير بالضغط (%)',0,50,1,25),R('e','مستوى التعرية (%)',0,80,5,0)],
 f:__yqL("60851e09fe",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get G12LAY(){return G12LAY},set G12LAY(_v_){G12LAY=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_fold',[['في الطية المحدبة تكون الصخور في المركز بعد التعرية:','الأقدم','الأحدث','متساوية العمر'],['تنتج الطيات عن قوى:','ضغط في صخور لدنة','شد في صخور هشة','قص على السطح']]);

/* 10) انجراف القارات */
(()=>{const C=[['أمريكا الشمالية','#84cc16',[150,150],[95,110],34,24],['أمريكا الجنوبية','#22c55e',[170,205],[125,215],22,34],['إفريقيا','#eab308',[212,195],[215,185],28,36],['أوراسيا','#f97316',[215,135],[265,105],58,26],['الهند','#ec4899',[245,225],[285,160],11,14],['أستراليا','#06b6d4',[280,240],[335,225],20,14],['القارة القطبية الجنوبية','#e2e8f0',[235,262],[215,285],48,11]];
 const EV=['تطابق حواف القارات (إفريقيا وأمريكا الجنوبية)','أحافير متشابهة (ميزوصورس، غلوسوبترس) في قارات متباعدة','تشابه أنواع الصخور والسلاسل الجبلية عبر الأطلسي','أدلة المناخ القديم (رواسب جليدية قرب خط الاستواء، فحم في القطب)'];
 S.g12_drift={c:[R('m','الزمن (مليون سنة مضت)',0,250,5,250),R('e',QL('دليل فيجنر',['تطابق الحواف','الأحافير','الصخور والجبال','المناخ القديم']),0,3,1,0)],
 f:__yqL("b52d7c5c0c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get C(){return C},set C(_v_){C=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get EV(){return EV},set EV(_v_){EV=_v_}})};
 QBank('g12_drift',[['صاحب فرضية انجراف القارات:','ألفرد فيجنر','هاري هيس','إدوين هابل'],['القارة العملاقة التي كانت تضم القارات جميعها:','بانجيا','غندوانا','لوراسيا']]);})();

/* 11) توسّع قاع المحيط */
(()=>{const CH=[0,.78,.99,1.07,1.78,1.95,2.58,3.04,3.11,3.22,3.33,3.6,4.19,4.3,4.49,4.63,4.8,4.9,5,5.24,6.03,6.3,6.6,7.1,7.4,8,8.3,9,9.3,10];
 S.g12_spread={c:[R('r','معدل التوسع لكل جانب (cm/سنة)',1,10,.5,3),R('x','بعد العينة عن ظهر المحيط (km)',0,300,5,100)],
 f:__yqL("6f62ee985a",{__proto__:null,get CH(){return CH},set CH(_v_){CH=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_spread',[['أحدث صخور قاع المحيط توجد:','عند ظهر المحيط','عند الأخاديد البحرية','قرب القارات'],['من أدلة توسع قاع المحيط:','تماثل الأشرطة المغناطيسية على جانبي الظهر','تطابق حواف القارات','تشابه الأحافير']]);})();

/* 12) قانون هابل وتوسّع الكون */
S.g12_hubble={c:[R('d','بعد المجرة (Mpc)',10,1000,10,300),R('h','ثابت هابل H₀ (km/s لكل Mpc)',60,80,1,70)],
 f:__yqL("71e900ec73",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_hubble',[['ينص قانون هابل على أن سرعة ابتعاد المجرة:','تتناسب طرديًا مع بعدها','تتناسب عكسيًا مع بعدها','ثابتة لجميع المجرات'],['انزياح أطياف المجرات نحو الأحمر يدل على:','ابتعادها عنا وتوسع الكون','اقترابها منا','ثبات الكون']]);

/* 13) تسارع توسّع الكون */
S.g12_accel={c:[R('m','كثافة المادة Ωm',.1,1,.05,.3),R('l','كثافة الطاقة المظلمة ΩΛ',0,.9,.05,.7)],
 f:__yqL("05f7721457",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_accel',[['يُفسَّر تسارع توسع الكون بوجود:','الطاقة المظلمة','المادة العادية','الثقوب السوداء'],['الدليل الرصدي على تسارع توسع الكون:','المستعرات العظمى من النوع Ia','الأشرطة المغناطيسية','البقع الشمسية']]);

/* 14) نظرية الانفجار العظيم */
(()=>{const ER=[['لحظة الانفجار العظيم والتضخم','10⁻³⁵ s','10²⁷ K','تمدد هائل وسريع جدًا للكون في جزء ضئيل من الثانية.'],['تكوّن البروتونات والنيوترونات','10⁻⁶ s','10¹³ K','تتحد الكواركات مكوّنة البروتونات والنيوترونات.'],['التخليق النووي الأولي','3 دقائق','10⁹ K','تتكوّن أنوية الهيدروجين (نحو 75%) والهيليوم (نحو 25%) وقليل من الليثيوم.'],['إعادة الاتحاد وتحرر الضوء','380 ألف سنة','3000 K','ترتبط الإلكترونات بالأنوية فيصبح الكون شفافًا وينطلق إشعاع الخلفية الكونية.'],['النجوم والمجرات الأولى','مئات ملايين السنين','عشرات K','تتكاثف سحب الغاز بالجاذبية مكوّنة النجوم والمجرات.'],['الكون اليوم','13.8 مليار سنة','2.725 K','يستمر التوسع، وإشعاع الخلفية الكونية يملأ الكون بدرجة 2.725 K.']];
 S.g12_bigbang={c:[R('e',QL('المرحلة',ER.map(e=>e[0])),0,5,1,3)],
 f:__yqL("2925c99b94",{__proto__:null,get ER(){return ER},set ER(_v_){ER=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_bigbang',[['من أدلة نظرية الانفجار العظيم:','إشعاع الخلفية الكونية الميكروي','الأشرطة المغناطيسية','المد والجزر'],['درجة حرارة إشعاع الخلفية الكونية اليوم تقريبًا:','2.7 K','3000 K','300 K']]);})();

/* 15) الأعاصير المدارية */
S.g12_cyclone={c:[R('s','حرارة سطح البحر (°C)',24,32,.5,28.5),R('h',QL('نصف الكرة',['الشمالي','الجنوبي']),0,1,1,0),R('l',QL('موقع الإعصار',['فوق المحيط','فوق اليابسة']),0,1,1,0)],
 f:__yqL("bfb8a411c6",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_cyclone',[['أدنى حرارة لسطح البحر لازمة لتكوّن الإعصار المداري تقريبًا:','26.5 °C','15 °C','35 °C'],['يضعف الإعصار المداري عند وصوله اليابسة بسبب:','انقطاع إمداد بخار الماء الدافئ','زيادة حرارة السطح','زيادة قوة كوريوليس']]);

/* 16) الأعاصير القمعية (التورنادو) */
S.g12_tornado={c:[R('i','عدم استقرار الهواء CAPE (J/kg)',0,4000,100,2000),R('s','قص الرياح الرأسي (m/s)',0,40,1,20)],
 f:__yqL("02408e9c9c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_tornado',[['يصنَّف الإعصار القمعي بحسب شدته على مقياس:','فوجيتا المحسّن','ريختر','سفير–سمبسون'],['مقارنة بالإعصار المداري، الإعصار القمعي:','أصغر قطرًا وأقصر عمرًا','أكبر قطرًا وأطول عمرًا','يتكوّن فوق المحيطات فقط']]);

/* 17) التغير المناخي وأنماط الطقس القاسية */
S.g12_extreme={c:[R('w','ارتفاع متوسط الحرارة (°C)',0,4,.1,1.5),R('d','زيادة تقلب الطقس (%)',0,50,5,0),R('h','عتبة اليوم شديد الحرارة (°C)',34,42,1,38)],
 f:__yqL("7ed0675633",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_extreme',[['يزيد التغير المناخي شدة هطل الأمطار الغزيرة لأن الهواء الأدفأ:','يحمل بخار ماء أكثر','أكثر كثافة','أقل حركة'],['من أنماط الطقس القاسية المرتبطة بالتغير المناخي:','موجات الحر والجفاف','ثبات درجات الحرارة','قلة الأعاصير دائمًا']]);

/* 18) التأريخ النسبي للصخور */
(()=>{const EV=[['ترسيب الطبقات 1 ثم 2 ثم 3','مبدأ التعاقب الطبقي: الأقدم في الأسفل، ومبدأ الأفقية الأصلية: الطبقات تترسب أفقية.'],['إمالة الطبقات بقوى تكتونية','الطبقات المائلة تعرضت لتشوه بعد ترسيبها (مبدأ الأفقية الأصلية).'],['صدع يقطع الطبقات 1–3','مبدأ القاطع والمقطوع: الصدع أحدث من الطبقات التي يقطعها.'],['اندساس ناري يقطع الصدع والطبقات','مبدأ القاطع والمقطوع: القاطع الناري أحدث من الصدع والطبقات.'],['تعرية تكوّن سطح عدم توافق','سطح عدم التوافق يمثل فترة انقطاع في الترسيب وتعرية (ثغرة زمنية).'],['ترسيب الطبقتين 4 و5 أفقيًا','الطبقات الأفقية فوق سطح عدم التوافق أحدث من كل ما تحتها.']];
 S.g12_relative={c:[R('s','الحدث الجيولوجي (بالترتيب الزمني)',1,6,1,6)],
 f:__yqL("091af665e6",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get G12LAY(){return G12LAY},set G12LAY(_v_){G12LAY=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get EV(){return EV},set EV(_v_){EV=_v_},get Q2txt(){return Q2txt},set Q2txt(_v_){Q2txt=_v_}})};
 QBank('g12_relative',[['بحسب مبدأ القاطع والمقطوع، الصدع الذي يقطع طبقة يكون:','أحدث منها','أقدم منها','بعمرها نفسه'],['سطح عدم التوافق يدل على:','انقطاع في الترسيب وحدوث تعرية','ترسيب مستمر','نشاط بركاني فقط']]);})();

/* 19) التأريخ المطلق (الإشعاعي) */
(()=>{const ISO=[['كربون-14 → نيتروجين-14',5730,'yr','مواد عضوية حتى نحو 50 ألف سنة'],['بوتاسيوم-40 → أرغون-40',1.25e9,'yr','صخور بركانية ومعادن الميكا والفلسبار'],['يورانيوم-238 → رصاص-206',4.47e9,'yr','معدن الزركون وأقدم صخور الأرض'],['يورانيوم-235 → رصاص-207',7.04e8,'yr','معدن الزركون (مع U-238)'],['روبيديوم-87 → سترونشيوم-87',4.88e10,'yr','صخور قديمة جدًا ونيازك']];
 const fmt=y=>y>=1e9?(y/1e9).toFixed(2)+' مليار سنة':y>=1e6?(y/1e6).toFixed(1)+' مليون سنة':y>=1e3?(y/1e3).toFixed(1)+' ألف سنة':y.toFixed(0)+' سنة';
 S.g12_absolute={c:[R('i',QL('النظير المشع',ISO.map(x=>x[0])),0,4,1,0),R('p','نسبة النظير الأم المتبقية (%)',1,100,1,25)],
 f:__yqL("d5c690cb9d",{__proto__:null,get ISO(){return ISO},set ISO(_v_){ISO=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get fmt(){return fmt},set fmt(_v_){fmt=_v_}})};
 QBank('g12_absolute',[['إذا بقي 25% من النظير الأم فإن عدد أعمار النصف المنقضية:','2','4','1'],['النظير المناسب لتأريخ عظام عمرها 10 آلاف سنة:','كربون-14','يورانيوم-238','روبيديوم-87']]);})();

/* 20) جيولوجية الأردن */
(()=>{const U=[['صخور القاعدة (معقد العقبة)','ما قبل الكامبري','جرانيت وصخور متحولة','جنوب الأردن: العقبة ووادي عربة','#be123c','فلسبار وحجارة زينة'],['الحجر الرملي (مجموعة رم)','الكامبري – الأوردوفيشي','حجر رملي','وادي رم والبترا وجنوب الأردن','#d97706','رمل زجاجي (سيليكا) وخزان الديسي المائي'],['صخور الترياسي والجوراسي','الترياسي – الجوراسي','حجر جيري ودولوميت وجبس','وادي الزرقاء وشمال شرق البحر الميت','#a3a3a3','الجبس'],['حجر رملي الكرنب','الكريتاسي السفلي','حجر رملي','وادي الزرقاء والبقعة','#eab308','خزان مياه جوفية'],['مجموعة عجلون','الكريتاسي العلوي','حجر جيري ودولوميت ومارل','المرتفعات الغربية: عجلون وعمّان والكرك','#cbd5e1','حجر البناء وخامات الإسمنت ومياه جوفية'],['مجموعة البلقاء','الكريتاسي العلوي – الإيوسين','فوسفات وصخر زيتي وطباشير وصوان','الحسا والأبيض والشيدية واللجون','#78716c','الفوسفات والصخر الزيتي'],['البازلت (حرّة الشام)','النيوجين – الرباعي','بازلت','شمال شرق الأردن','#1f2937','البازلت والتف البركاني (الزيولايت)'],['رسوبيات حفرة الانهدام','الرباعي','مارل وأملاح وطمي','وادي الأردن والبحر الميت ووادي عربة','#0ea5e9','البوتاس والبرومين وأملاح البحر الميت']];
 S.g12_jordan={c:[R('u',QL('الوحدة الصخرية',U.map(x=>x[0])),0,7,1,5)],
 f:__yqL("8757c7747b",{__proto__:null,get U(){return U},set U(_v_){U=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_jordan',[['توجد خامات الفوسفات والصخر الزيتي في الأردن ضمن:','مجموعة البلقاء','معقد العقبة','بازلت حرّة الشام'],['أقدم صخور الأردن (صخور القاعدة) تتكشف في:','منطقة العقبة جنوبًا','شمال شرق الأردن','مرتفعات عجلون']]);})();

/* ===== الصف الثاني عشر — الفيزياء (الوحدات 1–8) ===== */
function G12cart(x,y,w,c,lab){Qrr(x-w/2,y-26,w,26,5,c,'rgba(255,255,255,.5)',1);Qball(x-w/3,y+4,5,'#1f2937');Qball(x+w/3,y+4,5,'#1f2937');if(lab)QT(lab,x,y-13,'#fff',10)}
function G12res(x1,y,x2,lab){const n=6,L=x2-x1;cx.strokeStyle='#fde047';cx.lineWidth=2;cx.beginPath();cx.moveTo(x1,y);for(let i=0;i<n;i++){cx.lineTo(x1+L*(i+.25)/n,y-6);cx.lineTo(x1+L*(i+.75)/n,y+6)}cx.lineTo(x2,y);cx.stroke();if(lab)QT(lab,(x1+x2)/2,y-14,'#fde68a',10)}
function G12resV(x,y1,y2,lab){const n=6,L=y2-y1;cx.strokeStyle='#fde047';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y1);for(let i=0;i<n;i++){cx.lineTo(x-6,y1+L*(i+.25)/n);cx.lineTo(x+6,y1+L*(i+.75)/n)}cx.lineTo(x,y2);cx.stroke();if(lab)QT(lab,x+12,(y1+y2)/2,'#fde68a',10,'left')}
function G12bat(x,y,lab,vert){cx.strokeStyle='#e2e8f0';cx.lineWidth=2;cx.beginPath();if(vert){cx.moveTo(x-12,y-4);cx.lineTo(x+12,y-4);cx.stroke();cx.lineWidth=4;cx.beginPath();cx.moveTo(x-6,y+4);cx.lineTo(x+6,y+4)}else{cx.moveTo(x-4,y-12);cx.lineTo(x-4,y+12);cx.stroke();cx.lineWidth=4;cx.beginPath();cx.moveTo(x+4,y-6);cx.lineTo(x+4,y+6)}cx.stroke();if(lab)QT(lab,vert?x-18:x,vert?y:y-20,'#86efac',10,vert?'right':'center')}
function G12wire(p,c){cx.strokeStyle=c||'#94a3b8';cx.lineWidth=2;cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.stroke()}
function G12flow(p,t,I,c){if(Math.abs(I)<1e-4)return;let L=0;const sg=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);sg.push(d);L+=d}const n=Math.max(3,Math.round(L/34)),sp=Cl(Math.abs(I)*40,14,140);for(let k=0;k<n;k++){let s=(((t*sp*Math.sign(I)+k*L/n)%L)+L)%L,i=0;while(s>sg[i]&&i<sg.length-1){s-=sg[i];i++}const f=s/sg[i];Qball(p[i][0]+(p[i+1][0]-p[i][0])*f,p[i][1]+(p[i+1][1]-p[i][1])*f,3,c||'#38bdf8')}}
const G12f=(x,d)=>Math.abs(x)>=1e4||(Math.abs(x)<1e-2&&x!==0)?x.toExponential(2):x.toFixed(d==null?2:d);

/* 1) التصادمات وحفظ الزخم الخطي */
S.g12_collide={c:[R('m1','كتلة العربة الأولى (kg)',.5,5,.5,2),R('u1','سرعة الأولى قبل التصادم (m/s)',0,10,.5,6),R('m2','كتلة العربة الثانية (kg)',.5,5,.5,1),R('u2','سرعة الثانية قبل التصادم (m/s)',-10,5,.5,0),R('e',QL('نوع التصادم',['عديم المرونة (يلتحمان)','غير مرن','مرن تمامًا']),0,2,1,2)],
 f:__yqL("d28ba51809",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get G12cart(){return G12cart},set G12cart(_v_){G12cart=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_collide',[['الكمية المحفوظة في جميع أنواع التصادمات في نظام معزول:','الزخم الخطي','الطاقة الحركية','السرعة'],['في التصادم عديم المرونة:','يلتحم الجسمان ويتحركان معًا','تُحفظ الطاقة الحركية','يرتد الجسمان بالسرعة نفسها']]);

/* 2) الدفع وتغير الزخم */
S.g12_impulse={c:[R('m','كتلة الكرة (kg)',.05,2,.05,.4),R('u','سرعتها قبل الاصطدام (m/s)',2,40,1,20),R('d','زمن التلامس (s)',.005,.5,.005,.02)],
 f:__yqL("150322b2f0",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_}})};
QBank('g12_impulse',[['وحدة قياس الدفع:','N·s','N/s','J'],['تقلل الوسادة الهوائية الإصابة لأنها:','تطيل زمن التصادم فتقل القوة','تزيد الدفع','تقلل كتلة الراكب']]);

/* 3) العزم والاتزان السكوني */
S.g12_torque={c:[R('f','القوة F (N)',0,50,1,20),R('r','بعد نقطة التأثير عن المحور (m)',.1,1,.05,.6),R('a','الزاوية بين القوة والذراع (°)',0,180,5,90),R('w','الثقل المعلّق في الجهة الأخرى (N)',0,50,1,15),R('d','بعد الثقل عن المحور (m)',.1,1,.05,.8)],
 f:__yqL("cd5d4bad4e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qtable(){return Qtable},set Qtable(_v_){Qtable=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_torque',[['يكون العزم أكبر ما يمكن عندما تكون الزاوية بين القوة والذراع:','90°','0°','180°'],['شرطا الاتزان السكوني:','محصلة القوى = صفر ومحصلة العزوم = صفر','محصلة القوى = صفر فقط','السرعة ثابتة']]);

/* 4) ديناميكا الحركة الدورانية */
(()=>{const SH=[['قرص مصمت','½ M R²',.5],['حلقة رقيقة','M R²',1],['كرة مصمتة','⅖ M R²',.4],['قضيب حول مركزه (L = 2R)','⅓ M R²',1/3]];
 S.g12_rotdyn={c:[R('k',QL('الجسم',SH.map(s=>s[0])),0,3,1,0),R('m','الكتلة M (kg)',.5,10,.5,2),R('r','نصف القطر R (m)',.1,1,.05,.5),R('f','القوة المماسية F (N)',0,50,1,10)],
 f:__yqL("1f510e7958",{__proto__:null,get SH(){return SH},set SH(_v_){SH=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_}})};
 QBank('g12_rotdyn',[['لجسمين لهما الكتلة ونصف القطر نفساهما، الأكبر عزم قصور ذاتي:','الحلقة','القرص المصمت','الكرة المصمتة'],['القانون الثاني لنيوتن في الحركة الدورانية:','τ = I α','F = m a','L = I ω']]);})();

/* 5) حفظ الزخم الزاوي */
S.g12_angmom={c:[R('r','بعد الثقلين عن محور الدوران (m)',.2,1,.05,1),R('w','السرعة الزاوية الابتدائية عند r = 1 m (rad/s)',1,5,.5,2),R('m','كتلة كل ثقل (kg)',1,5,.5,3)],
 f:__yqL("b1a05be06e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_angmom',[['عندما تضم المتزلجة ذراعيها فإن سرعتها الزاوية:','تزداد','تقل','لا تتغير'],['شرط حفظ الزخم الزاوي لنظام:','انعدام محصلة العزوم الخارجية','انعدام الكتلة','ثبات نصف القطر']]);

/* 6) المجال الكهربائي والجهد لشحنتين نقطيتين */
S.g12_efield={c:[R('a','الشحنة الأولى q₁ (μC)',-5,5,.5,3),R('b','الشحنة الثانية q₂ (μC)',-5,5,.5,-3),R('d','البعد بينهما (cm)',10,60,2,30)],
 f:__yqL("017e41286c",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_}})};
QBank('g12_efield',[['خطوط المجال الكهربائي تتجه:','من الشحنة الموجبة إلى السالبة','من السالبة إلى الموجبة','في دوائر مغلقة دائمًا'],['إذا تضاعف البعد بين شحنتين فإن القوة بينهما:','تقل إلى الربع','تقل إلى النصف','تتضاعف']]);

/* 7) المواسع ذو اللوحين المتوازيين */
(()=>{const DI=[['هواء',1],['ورق',3.7],['زجاج',5.6],['ميكا',7]];
 S.g12_capacitor={c:[R('a','مساحة اللوح (cm²)',10,400,10,100),R('d','البعد بين اللوحين (mm)',.5,10,.5,2),R('u','فرق الجهد (V)',1,24,1,12),R('k',QL('المادة العازلة',DI.map(x=>x[0]+' κ = '+x[1])),0,3,1,0)],
 f:__yqL("eea192a252",{__proto__:null,get DI(){return DI},set DI(_v_){DI=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12wire(){return G12wire},set G12wire(_v_){G12wire=_v_},get G12bat(){return G12bat},set G12bat(_v_){G12bat=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_}})};
 QBank('g12_capacitor',[['تزداد مواسعة المواسع ذي اللوحين عند:','زيادة مساحة اللوحين','زيادة البعد بين اللوحين','إزالة المادة العازلة'],['الطاقة المختزنة في مواسع:','½ C V²','C V','C/V']]);})();

/* 8) مقاومة موصل فلزي */
(()=>{const MT=[['نحاس',1.68e-8,'#d97706'],['ألمنيوم',2.65e-8,'#cbd5e1'],['تنغستن',5.6e-8,'#94a3b8'],['حديد',9.7e-8,'#78716c'],['نيكروم',1.1e-6,'#a8a29e']];
 S.g12_resist={c:[R('k',QL('مادة السلك',MT.map(m=>m[0])),0,4,1,4),R('l','طول السلك (m)',.1,10,.1,2),R('d','قطر السلك (mm)',.1,2,.05,.4),R('u','فرق الجهد بين طرفيه (V)',.5,12,.5,3)],
 f:__yqL("15fd8e253e",{__proto__:null,get MT(){return MT},set MT(_v_){MT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12wire(){return G12wire},set G12wire(_v_){G12wire=_v_},get G12bat(){return G12bat},set G12bat(_v_){G12bat=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_}})};
 QBank('g12_resist',[['إذا تضاعف طول سلك مع ثبات مساحة مقطعه فإن مقاومته:','تتضاعف','تقل إلى النصف','لا تتغير'],['إذا تضاعف قطر السلك فإن مقاومته:','تقل إلى الربع','تقل إلى النصف','تتضاعف']]);})();

/* 9) القوة الدافعة الكهربائية والمقاومة الداخلية */
S.g12_emf={c:[R('e','القوة الدافعة ε (V)',1.5,24,.5,12),R('r','المقاومة الداخلية r (Ω)',0,5,.1,1),R('R','المقاومة الخارجية R (Ω)',.5,50,.5,5)],
 f:__yqL("f796f49920",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get G12wire(){return G12wire},set G12wire(_v_){G12wire=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12bat(){return G12bat},set G12bat(_v_){G12bat=_v_},get G12resV(){return G12resV},set G12resV(_v_){G12resV=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12flow(){return G12flow},set G12flow(_v_){G12flow=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_emf',[['فرق الجهد بين قطبي بطارية يمر فيها تيار:','أقل من قوتها الدافعة','أكبر من قوتها الدافعة','يساوي صفرًا'],['تكون القدرة المنقولة إلى المقاومة الخارجية أكبر ما يمكن عندما:','R = r','R أكبر كثيرًا من r','R = 0']]);

/* 10) قاعدتا كيرشوف */
S.g12_kirch={c:[R('a','ε₁ (V)',0,24,1,12),R('b','ε₂ (V)',0,24,1,6),R('p','R₁ (Ω)',1,20,1,4),R('q','R₂ (Ω)',1,20,1,6),R('s','R₃ (Ω)',1,20,1,3)],
 f:__yqL("744baeb9f2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get G12wire(){return G12wire},set G12wire(_v_){G12wire=_v_},get G12resV(){return G12resV},set G12resV(_v_){G12resV=_v_},get G12bat(){return G12bat},set G12bat(_v_){G12bat=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12flow(){return G12flow},set G12flow(_v_){G12flow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_kirch',[['قاعدة الوصلة لكيرشوف تعبّر عن مبدأ حفظ:','الشحنة','الطاقة','الزخم'],['قاعدة العروة لكيرشوف تعبّر عن مبدأ حفظ:','الطاقة','الشحنة','الكتلة']]);

/* 11) حركة جسيم مشحون في مجال مغناطيسي */
(()=>{const PT=[['بروتون',1.673e-27,1.602e-19,1,'#ef4444'],['إلكترون',9.109e-31,1.602e-19,-1,'#3b82f6'],['جسيم ألفا',6.645e-27,3.204e-19,1,'#f59e0b']];
 S.g12_lorentz={c:[R('k',QL('الجسيم',PT.map(p=>p[0])),0,2,1,0),R('u','السرعة (×10⁶ m/s)',.5,10,.5,2),R('b','المجال المغناطيسي B (T)',.01,1,.01,.1)],
 f:__yqL("d3c158878a",{__proto__:null,get PT(){return PT},set PT(_v_){PT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_lorentz',[['القوة المغناطيسية المؤثرة في شحنة متحركة تكون:','عمودية على السرعة والمجال','موازية للسرعة','موازية للمجال'],['الشغل الذي تبذله القوة المغناطيسية على شحنة متحركة:','صفر','موجب دائمًا','سالب دائمًا']]);})();

/* 12) القوة المغناطيسية على موصل يحمل تيارًا */
S.g12_wireforce={c:[R('i','التيار I (A)',-10,10,.5,5),R('b','المجال المغناطيسي B (T)',0,1,.05,.4),R('l','طول الموصل داخل المجال (m)',.05,.5,.05,.2),R('a','الزاوية بين الموصل والمجال (°)',0,90,5,90)],
 f:__yqL("20c62c1f60",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_wireforce',[['تنعدم القوة المغناطيسية على موصل يحمل تيارًا عندما يكون:','موازيًا لخطوط المجال','عموديًا على خطوط المجال','طويلًا جدًا'],['عند عكس اتجاه التيار في الموصل فإن اتجاه القوة:','ينعكس','لا يتغير','ينعدم']]);

/* 13) المجال المغناطيسي الناشئ عن تيار */
S.g12_bsource={c:[R('k',QL('شكل الموصل',['سلك مستقيم طويل','ملف دائري','ملف لولبي']),0,2,1,0),R('i','التيار I (A)',.5,20,.5,5),R('r','البعد عن السلك / نصف قطر الملف (cm)',1,20,1,5),R('n','عدد اللفات N',1,500,1,100)],
 f:__yqL("192bedf270",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_bsource',[['المجال المغناطيسي حول سلك مستقيم يحمل تيارًا يتناسب:','عكسيًا مع البعد عن السلك','طرديًا مع البعد عن السلك','عكسيًا مع التيار'],['المجال داخل ملف لولبي طويل:','منتظم وموازٍ لمحوره','معدوم','يتزايد نحو الأطراف']]);

/* 14) القوة الدافعة الحثية الحركية وقانون لنز */
S.g12_motional={c:[R('b','المجال المغناطيسي B (T)',.1,2,.1,.5),R('l','طول الموصل L (m)',.1,1,.05,.5),R('u','سرعة الموصل (m/s)',-10,10,.5,4),R('R','مقاومة الدارة (Ω)',1,20,1,5)],
 f:__yqL("d515fbfe10",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12wire(){return G12wire},set G12wire(_v_){G12wire=_v_},get G12resV(){return G12resV},set G12resV(_v_){G12resV=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12flow(){return G12flow},set G12flow(_v_){G12flow=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_motional',[['بحسب قانون لنز، اتجاه التيار الحثي يكون بحيث:','يقاوم التغير في التدفق المسبب له','يزيد التغير في التدفق','يوازي المجال دائمًا'],['إذا تضاعفت سرعة الموصل فإن القوة الدافعة الحثية:','تتضاعف','تقل إلى النصف','لا تتغير']]);

/* 15) دارة التيار المتردد RLC */
S.g12_ac={c:[R('R','المقاومة R (Ω)',5,200,5,40),R('l','المحاثة L (mH)',1,500,1,100),R('c','المواسعة C (μF)',1,500,1,50),R('f','التردد f (Hz)',10,1000,5,60)],
 f:__yqL("afc78b5b49",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_ac',[['في حالة الرنين في دارة RLC على التوالي:','XL = XC','XL أكبر من XC','R = 0'],['المفاعلة الحثية تتناسب مع التردد:','طرديًا','عكسيًا','لا تعتمد عليه']]);

/* 16) المحول الكهربائي */
S.g12_transformer={c:[R('p','عدد لفات الملف الابتدائي Np',50,1000,10,500),R('s','عدد لفات الملف الثانوي Ns',10,2000,10,100),R('u','جهد الملف الابتدائي Vp (V)',6,240,2,220),R('R','مقاومة الحِمل (Ω)',5,500,5,50)],
 f:__yqL("f0e2b12478",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_transformer',[['المحول الرافع للجهد يكون فيه:','عدد لفات الثانوي أكبر من الابتدائي','عدد لفات الثانوي أقل','عدد اللفات متساويًا'],['لا يعمل المحول الكهربائي على التيار المستمر لأن:','التدفق المغناطيسي لا يتغير','مقاومته كبيرة','جهده صغير']]);

/* 17) الثنائي البلوري وتقويم التيار المتردد */
S.g12_diode={c:[R('k',QL('العرض',['منحنى (تيار — جهد) للثنائي','تقويم نصف موجة','تقويم موجة كاملة (قنطرة)']),0,2,1,0),R('u','الجهد (V) / القيمة العظمى للجهد المتردد',-6,12,.1,1)],
 f:__yqL("35af33b02a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get G12wire(){return G12wire},set G12wire(_v_){G12wire=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_diode',[['يسمح الثنائي بمرور التيار في حالة:','الانحياز الأمامي','الانحياز العكسي','الحالتين بالمقدار نفسه'],['تحويل التيار المتردد إلى تيار موحّد الاتجاه يسمى:','التقويم','التضخيم','الرنين']]);

/* 18) الظاهرة الكهرضوئية */
(()=>{const MT=[['سيزيوم',2.14],['بوتاسيوم',2.3],['صوديوم',2.36],['خارصين',4.33],['نحاس',4.7]];
 const col=l=>l<380?'#a78bfa':l<450?'#7c3aed':l<495?'#2563eb':l<570?'#22c55e':l<590?'#eab308':l<620?'#f97316':l<750?'#dc2626':'#7f1d1d';
 S.g12_photoel={c:[R('k',QL('فلز المهبط',MT.map(m=>m[0]+' φ = '+m[1]+' eV')),0,4,1,2),R('l','الطول الموجي للضوء (nm)',100,800,5,400),R('i','شدة الضوء (%)',0,100,5,60)],
 f:__yqL("67c9a36e24",{__proto__:null,get MT(){return MT},set MT(_v_){MT=_v_},get col(){return col},set col(_v_){col=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_photoel',[['زيادة شدة الضوء الساقط (مع ثبات تردده فوق العتبة) تزيد:','عدد الإلكترونات المنبعثة','الطاقة الحركية العظمى للإلكترونات','تردد العتبة'],['أقل تردد يلزم لانبعاث الإلكترونات من سطح فلز يسمى:','تردد العتبة','تردد الرنين','جهد الإيقاف']]);})();

/* 19) نموذج بور وطيف ذرة الهيدروجين */
S.g12_bohr={c:[R('a','المستوى الابتدائي n (الأعلى)',2,7,1,3),R('b','المستوى النهائي n (الأدنى)',1,6,1,2)],
 f:__yqL("c2be2b49f4",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_bohr',[['خطوط سلسلة بالمر تنتج عن انتقال الإلكترون إلى المستوى:','الثاني','الأول','الثالث'],['طاقة المستوى الأول في ذرة الهيدروجين:','−13.6 eV','−3.4 eV','0 eV']]);

/* 20) طاقة الربط النووية */
(()=>{const NU=[['²H ديوتيريوم',1,2,2.014102],['⁴He هيليوم',2,4,4.002603],['¹²C كربون',6,12,12],['¹⁶O أكسجين',8,16,15.994915],['⁵⁶Fe حديد',26,56,55.934936],['²³⁵U يورانيوم',92,235,235.04393],['²³⁸U يورانيوم',92,238,238.050788]];
 const sm=A=>{if(A<2)return 0;const Z=Math.round(A/(1.98+.0155*Math.pow(A,2/3)));return Math.max(0,(15.75*A-17.8*Math.pow(A,2/3)-.711*Z*Z/Math.pow(A,1/3)-23.7*Math.pow(A-2*Z,2)/A)/A)};
 S.g12_binding={c:[R('k',QL('النواة',NU.map(n=>n[0])),0,6,1,4)],
 f:__yqL("0c73677c76",{__proto__:null,get NU(){return NU},set NU(_v_){NU=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get sm(){return sm},set sm(_v_){sm=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_binding',[['أكثر الأنوية استقرارًا هي القريبة من:','الحديد','اليورانيوم','الهيدروجين'],['النقص الكتلي في النواة يتحول إلى:','طاقة ربط نووية','شحنة كهربائية','نيوترونات']]);})();

/* 21) الإشعاع النووي: ألفا وبيتا وغاما */
(()=>{const RD=[['ألفا α','نواة هيليوم ⁴₂He','+2','²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He','#ef4444',1],['بيتا السالبة β⁻','إلكترون سريع','−1','¹⁴₆C → ¹⁴₇N + e⁻ + ν̄','#3b82f6',2],['غاما γ','فوتون عالي الطاقة','0','⁶⁰Co* → ⁶⁰Co + γ','#a78bfa',3]],BR=[['بلا حاجز',0],['ورقة',1],['ألمنيوم 3 mm',2],['رصاص سميك',3]];
 S.g12_radiation={c:[R('k',QL('نوع الإشعاع',RD.map(r=>r[0])),0,2,1,0),R('b',QL('الحاجز',BR.map(b=>b[0])),0,3,1,1),R('e',QL('مجال كهربائي',['بدون','يعمل (اللوح الموجب في الأعلى)']),0,1,1,0)],
 f:__yqL("fa50297811",{__proto__:null,get RD(){return RD},set RD(_v_){RD=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get BR(){return BR},set BR(_v_){BR=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_radiation',[['أكثر أنواع الإشعاع قدرة على النفاذ:','غاما','ألفا','بيتا'],['جسيم ألفا هو:','نواة ذرة الهيليوم','إلكترون','فوتون']]);})();

/* 22) الانشطار النووي والتفاعل المتسلسل */
S.g12_fission={c:[R('c','إدخال قضبان التحكم (%)',0,100,5,50),R('g','عدد الأجيال',1,20,1,10)],
 f:__yqL("25f3562810",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_},get G12f(){return G12f},set G12f(_v_){G12f=_v_}})};
QBank('g12_fission',[['وظيفة قضبان التحكم في المفاعل النووي:','امتصاص النيوترونات','إبطاء النيوترونات','تبريد المفاعل'],['يكون التفاعل المتسلسل مستمرًا بمعدل ثابت عندما:','k = 1','k أكبر من 1','k أقل من 1']]);

/* ===== الصف الثاني عشر — العلوم الحياتية (الوحدات 1–9) ===== */

/* 1) الإنزيمات: العوامل المؤثرة في نشاطها */
(()=>{const EN=[['ببسين (المعدة)',2,37],['أميليز اللعاب',7,37],['تربسين (الأمعاء)',8,37],['كاتاليز',7,37]];
 S.g12_enzyme={c:[R('k',QL('الإنزيم',EN.map(e=>e[0])),0,3,1,1),R('T','درجة الحرارة (°C)',0,80,1,37),R('p','الرقم الهيدروجيني pH',1,14,.5,7),R('s','تركيز المادة المتفاعلة (mM)',0,100,1,40),R('i',QL('المثبّط',['بدون','تنافسي','غير تنافسي']),0,2,1,0)],
 f:__yqL("af30685595",{__proto__:null,get EN(){return EN},set EN(_v_){EN=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_enzyme',[['الجزء من الإنزيم الذي ترتبط به المادة المتفاعلة:','الموقع النشط','الموقع التنظيمي','الرابطة الببتيدية'],['ارتفاع الحرارة كثيرًا فوق الدرجة المثلى يسبب:','تمسّخ الإنزيم وفقدان نشاطه','زيادة مستمرة في السرعة','زيادة عدد المواقع النشطة']]);})();

/* 2) دورة الخلية */
S.g12_cellcycle={c:[R('p','موقع الخلية في الدورة (%)',0,100,1,20),R('h','مدة الدورة (ساعة)',8,30,1,24)],
 f:__yqL("b8bcc7badc",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_cellcycle',[['يتضاعف DNA في الطور:','S','G1','M'],['وظيفة نقاط الضبط في دورة الخلية:','التأكد من سلامة DNA قبل الانتقال للطور التالي','تصنيع البروتين','إنتاج الطاقة']]);

/* 3) تضاعف DNA والنسخ والترجمة */
(()=>{const GC='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',NM={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr','*':'توقف',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'},ix=b=>'UCAG'.indexOf(b),aa=c=>GC[16*ix(c[0])+4*ix(c[1])+ix(c[2])],CB={A:'#22c55e',U:'#f97316',T:'#ef4444',G:'#eab308',C:'#3b82f6'},cmp={A:'T',U:'A',G:'C',C:'G'};
 const MU=[['بدون طفرة',m=>m],['طفرة صامتة (استبدال)',m=>m.slice(0,5)+'C'+m.slice(6)],['طفرة مغلوطة (استبدال)',m=>m.slice(0,7)+'A'+m.slice(8)],['طفرة هراء (رامز توقف)',m=>m.slice(0,11)+'A'+m.slice(12)],['طفرة إزاحة (حذف قاعدة)',m=>m.slice(0,4)+m.slice(5)+'A']];
 S.g12_protein={c:[R('k',QL('العملية',['تضاعف DNA','النسخ','الترجمة']),0,2,1,2),R('s','التقدم (عدد القواعد/الروامز)',1,6,1,6),R('m',QL('الطفرة',MU.map(x=>x[0])),0,4,1,0)],
 f:__yqL("5c330cb94f",{__proto__:null,get MU(){return MU},set MU(_v_){MU=_v_},get aa(){return aa},set aa(_v_){aa=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get CB(){return CB},set CB(_v_){CB=_v_},get cmp(){return cmp},set cmp(_v_){cmp=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get NM(){return NM},set NM(_v_){NM=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_protein',[['رامز البدء في الترجمة:','AUG','UAA','UGA'],['القاعدة التي تقابل الأدنين (A) في DNA عند النسخ إلى RNA:','اليوراسيل U','الثايمين T','الغوانين G']]);})();

/* 4) الوراثة بعد مندل */
(()=>{const PT=[{n:'السيادة غير التامة (لون أزهار شب الليل)',a:[['R','R'],['R','W'],['W','W']],b:[['R','R'],['R','W'],['W','W']],ph:g=>{const s=g.join('');return s==='RR'?['أحمر','#ef4444']:s==='WW'?['أبيض','#f1f5f9']:['وردي','#f9a8d4']}},
  {n:'السيادة المشتركة والأليلات المتعددة (فصائل الدم ABO)',a:[['Iᴬ','Iᴬ'],['Iᴬ','i'],['Iᴮ','Iᴮ'],['Iᴮ','i'],['Iᴬ','Iᴮ'],['i','i']],b:[['Iᴬ','Iᴬ'],['Iᴬ','i'],['Iᴮ','Iᴮ'],['Iᴮ','i'],['Iᴬ','Iᴮ'],['i','i']],ph:g=>{const A=g.includes('Iᴬ'),B=g.includes('Iᴮ');return A&&B?['AB','#a855f7']:A?['A','#ef4444']:B?['B','#3b82f6']:['O','#94a3b8']}},
  {n:'الصفات المرتبطة بالجنس (عمى الألوان)',a:[['Xᴺ','Xᴺ'],['Xᴺ','Xⁿ'],['Xⁿ','Xⁿ']],b:[['Xᴺ','Y'],['Xⁿ','Y']],ph:g=>{const f=!g.includes('Y'),nn=g.filter(x=>x==='Xⁿ').length;return f?(nn===2?['أنثى مصابة','#ef4444']:nn===1?['أنثى حاملة','#eab308']:['أنثى سليمة','#22c55e']):(nn===1?['ذكر مصاب','#ef4444']:['ذكر سليم','#22c55e'])}}];
 S.g12_inherit={c:[R('k',QL('نمط الوراثة',['سيادة غير تامة','سيادة مشتركة (ABO)','مرتبطة بالجنس']),0,2,1,0),R('a','الطراز الجيني للأم (رقم الخيار)',0,5,1,1),R('b','الطراز الجيني للأب (رقم الخيار)',0,5,1,1)],
 f:__yqL("2f4ac753f0",{__proto__:null,get PT(){return PT},set PT(_v_){PT=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_inherit',[['فصيلة الدم AB مثال على:','السيادة المشتركة','السيادة التامة','السيادة غير التامة'],['تظهر الصفات المتنحية المرتبطة بالكروموسوم X أكثر في:','الذكور','الإناث','الجنسين بالتساوي']]);})();

/* 5) الفصل الكهربائي الهلامي وإنزيمات القطع */
(()=>{const EZ=[['EcoRI',[21226,7421,5804,5643,4878,3530]],['HindIII',[23130,9416,6557,4361,2322,2027,564]],['BamHI',[16841,7233,6770,6527,5626,5505]]],LAD=[20000,10000,7000,5000,3000,2000,1000,500];
 S.g12_gel={c:[R('k',QL('إنزيم القطع (العينة المميزة)',EZ.map(e=>e[0])),0,2,1,0),R('u','فرق الجهد (V)',50,150,5,100),R('m','زمن الفصل (دقيقة)',0,60,1,40)],
 f:__yqL("10b6d59a2a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get LAD(){return LAD},set LAD(_v_){LAD=_v_},get EZ(){return EZ},set EZ(_v_){EZ=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_gel',[['يهاجر DNA في الفصل الكهربائي الهلامي نحو:','القطب الموجب','القطب السالب','لا يتحرك'],['القطع التي تقطع أكبر مسافة في الهلام هي:','الأصغر حجمًا','الأكبر حجمًا','الأكثر شحنة موجبة']]);})();

/* 6) تفاعل البلمرة المتسلسل PCR */
S.g12_pcr={c:[R('n','عدد الدورات',0,35,1,10),R('e','كفاءة التضاعف (%)',60,100,5,100),R('c','عدد النسخ الابتدائية',1,1000,1,1)],
 f:__yqL("d0be52284a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_pcr',[['الترتيب الصحيح لخطوات دورة PCR:','فصل ثم ارتباط البادئات ثم استطالة','استطالة ثم فصل ثم ارتباط','ارتباط ثم استطالة ثم فصل'],['بعد 10 دورات مثالية من PCR يصبح عدد النسخ من جزيء واحد:','1024','20','100']]);

/* 7) جهد الفعل في العصبون */
S.g12_action={c:[R('s','شدة المنبّه (mV إزالة استقطاب)',0,30,1,20),R('m','لحظة الرصد (ms)',0,5,.1,1.2)],
 f:__yqL("1f294848ab",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_action',[['إزالة الاستقطاب في جهد الفعل تنتج عن:','دخول أيونات Na⁺','خروج أيونات K⁺','دخول أيونات Cl⁻'],['جهد الراحة للعصبون تقريبًا:','−70 mV','+30 mV','0 mV']]);

/* 8) تنظيم سكر الدم (الاتزان الداخلي) */
S.g12_glucose={c:[R('c','كربوهيدرات الوجبة (g)',0,150,5,75),R('k',QL('الحالة',['سليم','سكري النوع الأول','سكري النوع الثاني']),0,2,1,0),R('m','الزمن بعد الوجبة (دقيقة)',0,240,5,45)],
 f:__yqL("d4d4a0627d",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_glucose',[['الهرمون الذي يخفض مستوى غلوكوز الدم:','الإنسولين','الغلوكاغون','الأدرينالين'],['تُفرز خلايا ألفا في البنكرياس هرمون:','الغلوكاغون','الإنسولين','الثيروكسين']]);

/* 9) انقباض العضلة الهيكلية: نظرية الخيوط المنزلقة */
S.g12_muscle={c:[R('c','تركيز أيونات Ca²⁺ في السيتوبلازم (%)',0,100,5,60),R('a',QL('ATP',['غير متوافر','متوافر']),0,1,1,1)],
 f:__yqL("4d3777031a",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_muscle',[['عند انقباض العضلة يبقى ثابتًا طول:','الشريط A','المنطقة H','الشريط I'],['الأيون اللازم لكشف مواقع ارتباط الميوسين على الأكتين:','Ca²⁺','Na⁺','K⁺']]);

/* 10) المفاصل وحركة الهيكل العظمي */
(()=>{const J=[['كروي حُقّي','الكتف والورك','حركة في جميع الاتجاهات ودوران',1],['رزّي','المرفق والركبة','حركة في مستوى واحد (ثني وبسط)',1],['محوري (مداري)','بين الفقرتين العنقيتين الأولى والثانية','دوران حول محور',1],['منزلق','عظام الرسغ والكاحل','انزلاق محدود بين سطوح مستوية',.25],['ثابت (ليفي)','دروز عظام الجمجمة','لا حركة',0]];
 S.g12_bone={c:[R('k',QL('نوع المفصل',J.map(j=>j[0])),0,4,1,1),R('a','مقدار الحركة (%)',0,100,5,50)],
 f:__yqL("0ff935ea0d",{__proto__:null,get J(){return J},set J(_v_){J=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qball(){return Qball},set Qball(_v_){Qball=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get G12poly(){return G12poly},set G12poly(_v_){G12poly=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
 QBank('g12_bone',[['مفصل المرفق مثال على المفصل:','الرزّي','الكروي الحُقّي','الثابت'],['يربط العضلة بالعظم:','الوتر','الرباط','الغضروف']]);})();

/* 11) التنظيم الهرموني لدورة الحيض */
S.g12_cycle={c:[R('d','اليوم من الدورة',1,28,1,14)],
 f:__yqL("850a3dee51",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_cycle',[['الهرمون الذي يسبب تدفقه حدوث الإباضة:','LH','البروجسترون','الأكسيتوسين'],['يفرز الجسم الأصفر أساسًا هرمون:','البروجسترون','FSH','LH']]);

/* 12) المضادات الحيوية ومقاومة البكتيريا */
S.g12_antibio={c:[R('d','فاعلية الجرعة (%)',0,100,5,90),R('n','عدد أيام الالتزام بالعلاج (المقرر 7)',0,10,1,7),R('r','نسبة البكتيريا المقاومة في البداية (%)',0,10,.5,0)],
 f:__yqL("43125646e0",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get G12dash(){return G12dash},set G12dash(_v_){G12dash=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Q2rnd(){return Q2rnd},set Q2rnd(_v_){Q2rnd=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get G12P(){return G12P},set G12P(_v_){G12P=_v_}})};
QBank('g12_antibio',[['إيقاف المضاد الحيوي قبل إتمام الجرعة المقررة قد يؤدي إلى:','بقاء البكتيريا المقاومة وتكاثرها','القضاء على البكتيريا كلها','زيادة المناعة ضد الفيروسات'],['المضادات الحيوية تؤثر في:','البكتيريا','الفيروسات','الفيروسات والبكتيريا معًا']]);

/* ===== كتابة الأرقام مع وحداتها باتجاه صحيح: الرقم ثم الوحدة على يمينه (100 mm) ===== */
const __QUc=new Map(),__QUre=/(^|[^‎\w.])((?:[-−+]?\d[\d.,]*(?:\s?[×x]\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?\s?[×+\-−=÷\/*]\s?)*[-−+]?\d[\d.,]*(?:\s?[×x]\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?\s?(?=[A-Za-zµμΩ°%℃]))/g;
function QU(s){if(typeof s!=='string'||s.length<2)return s;let r=__QUc.get(s);if(r!==undefined)return r;
 r=s.indexOf('<')<0?s.replace(__QUre,'$1‎$2'):s.split(/(<[^>]*>)/).map((p,i)=>i%2?p:p.replace(__QUre,'$1‎$2')).join('');
 if(__QUc.size>4000)__QUc.clear();__QUc.set(s,r);return r}
window.YQ_QU=QU;
(function(){try{const P=CanvasRenderingContext2D.prototype;if(P.__yqU)return;P.__yqU=1;const ft=P.fillText,st=P.strokeText,mt=P.measureText;
 P.fillText=function(s,x,y,m){s=QU(typeof s==='number'?String(s):s);return m===undefined?ft.call(this,s,x,y):ft.call(this,s,x,y,m)};
 P.strokeText=function(s,x,y,m){s=QU(typeof s==='number'?String(s):s);return m===undefined?st.call(this,s,x,y):st.call(this,s,x,y,m)};
 P.measureText=function(s){return mt.call(this,QU(typeof s==='number'?String(s):s))}}catch(e){}})();
Object.keys(S).forEach(k=>{const o=S[k];if(!o||typeof o.f!=='function'||o.f.__yqU)return;const f=o.f;o.f=function(v,t){const r=f.call(this,v,t);return typeof r==='string'?QU(r):r};o.f.__yqU=1});

/* ===== بدائل واقعية للإيموجي داخل التجارب (YQART) — الأستاذ يوسف القاق ===== */
Qemo=(function(prev){const A=()=>window.YQART;const T=()=>performance.now()/1000;
 const M={
  '🦆':(x,y,z)=>{const c=cx;c.save();c.translate(x,y);c.scale(z/80,z/80);A().mallard(c,{ph:T()*7});c.restore()},
  '🐦':(x,y,z)=>A().bird(cx,x,y+z*.05,z/42,T()),'🕊':(x,y,z)=>A().bird(cx,x,y,z/42,T()),
  '🐟':(x,y,z)=>A().fish(cx,x,y,z/46,T()),'🐠':(x,y,z)=>A().fish(cx,x,y,z/46,T(),{col:'#38bdf8'}),
  '🌵':(x,y,z)=>A().cactus(cx,x,y+z*.55,z*1.1),'🍄':(x,y,z)=>A().mushroom(cx,x,y+z*.5,z/42),
  '🌳':(x,y,z)=>A().tree(cx,x,y+z*.6,z*1.25,{seed:Math.round(x)%7+1}),'🌲':(x,y,z)=>A().tree(cx,x,y+z*.6,z*1.25,{seed:3}),'🍂':(x,y,z)=>A().tree(cx,x,y+z*.6,z*1.2,{autumn:1}),
  '☀':(x,y,z)=>A().sun(cx,x,y,z*.38,.55,T()),'🌞':(x,y,z)=>A().sun(cx,x,y,z*.38,.55,T()),
  '☁':(x,y,z)=>A().cloud(cx,x,y+z*.3,z*1.5,{seed:2}),'🌥':(x,y,z)=>A().cloud(cx,x,y+z*.3,z*1.5,{seed:4}),
  '🌧':(x,y,z)=>{A().rain(cx,x,y+z*.25,z*1.1,z*1.2,T(),{seed:2});A().cloud(cx,x,y+z*.3,z*1.5,{seed:3,dark:.75})},
  '🪨':(x,y,z)=>A().rock(cx,x,y+z*.4,z/40,Math.round(x)%5+1),'🔥':(x,y,z)=>A().flame(cx,x,y+z*.5,z*1.1,T()),
  '💧':(x,y,z)=>A().drop(cx,x,y+z*.1,z*.3),'🌕':(x,y,z)=>A().moon(cx,x,y,z*.42),'🌍':(x,y,z)=>A().earth(cx,x,y,z*.45,T()),'🌎':(x,y,z)=>A().earth(cx,x,y,z*.45,T()),
  '🐇':(x,y,z)=>A().rabbit(cx,x,y+z*.2,z/26,T(),1),'🐰':(x,y,z)=>A().rabbit(cx,x,y+z*.2,z/26,T(),1),'🦊':(x,y,z)=>A().fox(cx,x,y+z*.1,z/36,T(),1),
  '🌱':(x,y,z)=>A().plant(cx,x,y+z*.5,z*.9,{pot:false,t:T()}),'🌿':(x,y,z)=>A().plant(cx,x,y+z*.5,z*1.1,{pot:false,t:T(),seed:7}),'🪴':(x,y,z)=>A().plant(cx,x,y+z*.55,z*.8,{t:T()}),
  '🌾':(x,y,z)=>{for(let i=-1;i<=1;i++)A().wheat(cx,x+i*z*.18,y+z*.55,z*1.1,T())},'🐿':(x,y,z)=>A().squirrel(cx,x,y+z*.35,z/34,T()),
  '🦎':(x,y,z)=>A().lizard(cx,x,y,z/40,T()),'🪱':(x,y,z)=>A().worm(cx,x,y,z/40,T()),'⚽':(x,y,z)=>A().soccer(cx,x,y,z*.42,T())};
 return function(e,x,y,z){z=z||28;const k=String(e).replace(/[️]/g,'');const f=window.YQART&&window.YQART.bird&&M[k];if(f){try{cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;f(x,y,z);cx.restore();return}catch(err){cx.restore()}}return prev(e,x,y,z)}})(Qemo);
/* ===== خلفية فضائية لتجارب الفضاء، واستوديو جيولوجي لتجارب علوم الأرض ===== */
(function(){const A=window.YQART;if(!A||A.__bgWrap||!A.labScene)return;A.__bgWrap=1;const L=A.labScene;
 const SP=new Set(['x3_solar','s2_galaxy','c_starcolor','c_stars','c_magnitude','c_starlife','c_telescope','moon','c_earthmotion','c_universe']);
 const EA=new Set(['c_plates','g12_fault','g12_spread','quake','layers','g12_stress','g12_geomap','g12_relative','g12_absolute','c_geotime','g12_jordan']);
 A.labScene=function(c,W,H,o){let t=null;try{t=(c&&c.canvas&&c.canvas.id==='cv'&&cur)?cur[3]:null}catch(e){}
  if(t&&SP.has(t)&&A.spaceScene)return A.spaceScene(c,W,H,o);if(t&&EA.has(t)&&A.geoScene)return A.geoScene(c,W,H,o);return L.apply(this,arguments)}})();
(function(){const B=window.__yqBg,A=window.YQART;if(!B||!A||window.__yqBgWrap)return;window.__yqBgWrap=1;
 window.__yqBg=function(c,W,H,a,b){let t=null;try{t=(c&&c.canvas&&c.canvas.id==='cv'&&cur)?cur[3]:null}catch(e){}
  if(t&&A.labScene&&A.__bgWrap){const sp=['x3_solar','s2_galaxy','c_starcolor','c_stars','c_magnitude','c_starlife','c_telescope','moon','c_earthmotion','c_universe'],ea=['c_plates','g12_fault','g12_spread','quake','layers','g12_stress','g12_geomap','g12_relative','g12_absolute','c_geotime','g12_jordan'];
   if(sp.indexOf(t)>=0){c.save();c.shadowBlur=0;A.spaceScene(c,W,H,{dpr:2});c.restore();return}if(ea.indexOf(t)>=0){c.save();c.shadowBlur=0;A.geoScene(c,W,H,{dpr:2});c.restore();return}}
  return B.apply(this,arguments)}})();
/* ===== حركة الصفائح التكتونية: مقطع عرضي واقعي (الأستاذ يوسف القاق) ===== */
(function(){if(typeof S==='undefined'||!S.c_plates||!window.YQART)return;const A=YQART,PT={};
 function pat(name){if(PT[name])return PT[name];const c=document.createElement('canvas');c.width=c.height=120;const g=c.getContext('2d');g.__noMat=1;const r=A.rng(name.length*13+5);
  const P={cont:['#8b6b4a','#6d533a','#a3825c'],ocean:['#3f3f46','#27272a','#52525b'],mantle:['#9a3412','#7c2d12','#c2410c'],sed:['#b59a6c','#9c8156','#cdb488']}[name];
  g.fillStyle=P[0];g.fillRect(0,0,120,120);for(let i=0;i<260;i++){g.fillStyle=P[1+(i%2)];g.globalAlpha=.25+r()*.4;g.beginPath();g.ellipse(r()*120,r()*120,1+r()*3,.6+r()*2,r()*3,0,6.283);g.fill()}g.globalAlpha=1;
  if(name!=='mantle'){g.strokeStyle='rgba(0,0,0,.18)';for(let y=8;y<120;y+=14){g.beginPath();for(let x=0;x<=120;x+=10)g.lineTo(x,y+Math.sin(x*.08+y)*2);g.stroke()}}
  return PT[name]=cx.createPattern(c,'repeat')}
 function poly(pts,fill,stroke){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fillStyle=fill;cx.fill();if(stroke){cx.strokeStyle=stroke;cx.lineWidth=1.2;cx.stroke()}}
 function shade(pts,top,bot){cx.save();cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.clip();const g=cx.createLinearGradient(0,top,0,bot);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.25,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.35)');cx.fillStyle=g;cx.fillRect(0,top-5,W,bot-top+10);cx.restore()}
 function sky(){const g=cx.createLinearGradient(0,0,0,130);g.addColorStop(0,'#3b78b5');g.addColorStop(1,'#bcd9ee');cx.fillStyle=g;cx.fillRect(0,0,W,130)}
 function mantle(t){const g=cx.createLinearGradient(0,170,0,H);g.addColorStop(0,'#f97316');g.addColorStop(.35,'#c2410c');g.addColorStop(1,'#7c2d12');cx.fillStyle=g;cx.fillRect(0,165,W,H-165);cx.save();cx.globalAlpha=.35;cx.fillStyle=pat('mantle');cx.fillRect(0,165,W,H-165);cx.restore();
  const gl=cx.createLinearGradient(0,165,0,200);gl.addColorStop(0,'rgba(255,200,120,.55)');gl.addColorStop(1,'rgba(255,200,120,0)');cx.fillStyle=gl;cx.fillRect(0,165,W,35)}
 function cells(t,list){cx.save();cx.strokeStyle='rgba(255,230,170,.75)';cx.lineWidth=2;cx.setLineDash([7,9]);cx.lineDashOffset=-t*28;list.forEach(([x0,dir])=>{cx.beginPath();cx.ellipse(x0,262,95,44,0,0,6.283,dir<0);cx.stroke()});cx.setLineDash([]);cx.restore()}
 function water(x0,x1,top,bot,t){const g=cx.createLinearGradient(0,top,0,bot);g.addColorStop(0,'rgba(56,160,214,.92)');g.addColorStop(1,'rgba(12,58,110,.95)');cx.fillStyle=g;cx.beginPath();cx.moveTo(x0,top);for(let x=x0;x<=x1;x+=8)cx.lineTo(x,top+Math.sin(x*.07+t*2.4)*1.6);cx.lineTo(x1,bot);cx.lineTo(x0,bot);cx.closePath();cx.fill();cx.strokeStyle='rgba(255,255,255,.65)';cx.lineWidth=1.2;cx.beginPath();for(let x=x0;x<=x1;x+=8)cx.lineTo(x,top+Math.sin(x*.07+t*2.4)*1.6);cx.stroke()}
 function plateArrow(x1,x2,y){Qarrow(x1,y,x2,y,'#fde047',4)}
 function mountains(x0,x1,base,h,seed,snow){const r=A.rng(seed),pts=[[x0,base]];const n=Math.max(6,Math.round((x1-x0)/15));for(let i=1;i<n;i++){const f=i/n,hh=h*Math.pow(Math.sin(f*Math.PI),1.2)*(i%2?.78+r()*.12:.92+r()*.12);pts.push([x0+f*(x1-x0)+(r()-.5)*4,base-hh])}pts.push([x1,base]);
  const g=cx.createLinearGradient(0,base-h,0,base);g.addColorStop(0,'#8a8f98');g.addColorStop(.5,'#6b5a45');g.addColorStop(1,'#4d6b3a');poly(pts,g);shade(pts,base-h,base);
  if(snow&&h>25){cx.save();cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.clip();cx.fillStyle='rgba(248,250,252,.92)';cx.fillRect(x0,base-h-5,x1-x0,h*.28);cx.restore()}
  cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=1;for(let i=1;i<pts.length-1;i++){cx.beginPath();cx.moveTo(pts[i][0],pts[i][1]);cx.lineTo(pts[i][0]+(i%2?6:-6),base);cx.stroke()}}
 function volcano(x,base,h,t,erupt){const pts=[[x-55,base],[x-8,base-h],[x+8,base-h],[x+55,base]];const g=cx.createLinearGradient(0,base-h,0,base);g.addColorStop(0,'#57534e');g.addColorStop(1,'#3f6b2f');poly(pts,g);shade(pts,base-h,base);
  if(erupt){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){cx.strokeStyle=['rgba(249,115,22,.9)','rgba(250,204,21,.8)','rgba(239,68,68,.7)'][i];cx.lineWidth=3-i*.6;cx.beginPath();cx.moveTo(x+(i-1)*4,base-h);cx.quadraticCurveTo(x+(i-1)*14,base-h*.6,x+(i-1)*26,base-h*.15);cx.stroke()}cx.restore();
   for(let i=0;i<7;i++){const ph=(t*.35+i/7)%1,px=x+Math.sin(i*2.3)*10+ph*30,py=base-h-ph*70,r=6+ph*16;cx.fillStyle=`rgba(80,80,90,${.55*(1-ph)})`;cx.beginPath();cx.arc(px,py,r,0,6.283);cx.fill()}A.flame&&A.flame(cx,x,base-h+2,18,t)}}
 function tagT(s,x,y,o){A.tag(cx,s,x,y,Object.assign({fs:11},o||{}))}
 S.c_plates.f=function(v,t){const s=v.y*3;cx.save();cx.shadowBlur=0;A.geoScene(cx,W,H,{dpr:2});sky();mantle(t);
  if(v.k===0){water(0,W,72,150,t);cells(t,[[220,1],[420,-1]]);const gap=8+s*.8,L=[[0,150],[320-gap,150],[320-gap,142],[300-gap,140],[0,150]];
   const lp=[[0,150],[W/2-gap,138],[W/2-gap,190],[0,195]],rp=[[W/2+gap,138],[W,150],[W,195],[W/2+gap,190]];
   [lp,rp].forEach(p=>{poly(p,pat('ocean'));shade(p,138,195)});
   cx.save();for(let i=0;i<6;i++){const w=8+s*.12;[-1,1].forEach(d=>{cx.fillStyle=i%2?'rgba(239,68,68,.35)':'rgba(59,130,246,.35)';cx.fillRect(W/2+d*(gap+i*w)-(d<0?w:0),140,w,48)})}cx.restore();
   const mg=cx.createLinearGradient(0,140,0,250);mg.addColorStop(0,'#fde68a');mg.addColorStop(.3,'#f97316');mg.addColorStop(1,'rgba(194,65,12,.2)');cx.fillStyle=mg;cx.beginPath();cx.moveTo(W/2-gap,140);cx.lineTo(W/2+gap,140);cx.lineTo(W/2+gap+30,250);cx.lineTo(W/2-gap-30,250);cx.closePath();cx.fill();
   for(let i=0;i<6;i++){const ph=(t*.5+i/6)%1;cx.fillStyle=`rgba(255,220,150,${1-ph})`;cx.beginPath();cx.arc(W/2+Math.sin(i*3+t)*gap*.6,240-ph*95,2.4,0,6.283);cx.fill()}
   plateArrow(250-s,170-s,120);plateArrow(390+s,470+s,120);tagT('ظهرة وسط محيطية',W/2,58);tagT('قشرة محيطية جديدة',W/2,215,{bg:'rgba(80,20,5,.75)'});tagT('تيارات الحمل في الوشاح',110,292,{bg:'rgba(80,20,5,.75)'})}
  else if(v.k===1){const jx=330;water(0,jx+10,92,150,t);cells(t,[[200,1],[470,-1]]);
   const dip=[[0,150],[jx-30+s*.0,150],[jx+10,158],[jx+140,250],[jx+120,275],[jx-10,190],[0,192]];poly(dip,pat('ocean'));shade(dip,150,275);
   cx.fillStyle='rgba(12,40,80,.95)';cx.beginPath();cx.moveTo(jx-40,150);cx.lineTo(jx+4,172);cx.lineTo(jx+22,150);cx.closePath();cx.fill();
   const cont=[[jx+6,128],[W,124],[W,200],[jx+70,205],[jx+20,170]];poly(cont,pat('cont'));shade(cont,124,205);
   mountains(jx+150,W,126,26+s*.8,4,true);volcano(jx+95,128,40+Math.min(s,30)*1.2,t,s>10);
   for(let i=0;i<5;i++){const ph=(t*.3+i/5)%1,bx=jx+120-ph*20,by=240-ph*100;cx.fillStyle=`rgba(253,186,116,${.9-ph*.6})`;cx.beginPath();cx.ellipse(bx,by,4,6,0,0,6.283);cx.fill()}
   plateArrow(120,200,118);tagT('خندق محيطي',jx-10,185,{bg:'rgba(8,30,60,.85)'});tagT('اندساس الصفيحة المحيطية',jx+150,262,{bg:'rgba(80,20,5,.75)'});tagT('بركان نشط',jx+20,128-40-Math.min(s,30)*1.2+4);tagT('صفيحة محيطية',110,170,{bg:'rgba(30,30,35,.8)'});tagT('صفيحة قارية',jx+200,170,{bg:'rgba(70,50,30,.85)'})}
  else if(v.k===2){cells(t,[[170,1],[470,-1]]);const c0=W/2,h=18+Math.min(s,30)*2.5,sh=Math.min(40,s*1.5);
   const root=[[c0-80,195],[c0,212+h*.4],[c0+80,195]];poly(root,pat('cont'));shade(root,195,212+h*.4);const lp=[[0,128],[c0+2,128],[c0+2,205],[0,200]],rp=[[c0-2,128],[W,128],[W,200],[c0-2,205]];poly(lp,pat('cont'));shade(lp,128,205);poly(rp,pat('sed'));shade(rp,128,205);cx.strokeStyle='rgba(30,15,5,.6)';cx.lineWidth=2;cx.beginPath();cx.moveTo(c0,130);for(let y=130;y<205;y+=8)cx.lineTo(c0+Math.sin(y*.4)*4,y);cx.stroke();
   mountains(c0-120,c0+120,130,h,7,true);mountains(20,150,128,14,9,false);mountains(500,630,128,12,11,false);
   cx.strokeStyle='rgba(60,40,20,.5)';cx.lineWidth=1.4;for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(c0-60,140+i*12);cx.bezierCurveTo(c0-20,120+i*12-h*.15,c0+20,160+i*12-h*.1,c0+60,140+i*12);cx.stroke()}
   plateArrow(80,170,108);plateArrow(560,470,108);tagT('سلسلة جبلية (مثل الهيمالايا)',c0+175,130-h*.55);tagT('تصادم صفيحتين قاريتين',c0,248,{bg:'rgba(80,20,5,.75)'})}
  else{const g=cx.createLinearGradient(0,0,0,H);cx.fillStyle='#4d6b3a';cx.fillRect(0,0,W,H);cx.save();cx.globalAlpha=.55;cx.fillStyle=pat('sed');cx.fillRect(0,0,W,H);cx.restore();
   cx.fillStyle='rgba(30,60,25,.45)';for(let i=0;i<40;i++){const r=A.rng(i+3);cx.beginPath();cx.arc(r()*W,r()*H,6+r()*12,0,6.283);cx.fill()}
   const off=s*2;cx.save();cx.beginPath();cx.rect(0,0,W/2,H);cx.clip();cx.translate(0,-off/2);cx.strokeStyle='#3b82f6';cx.lineWidth=9;cx.beginPath();cx.moveTo(-10,140);cx.bezierCurveTo(120,120,220,180,W/2+10,160);cx.stroke();cx.strokeStyle='#d6d3d1';cx.lineWidth=6;cx.beginPath();cx.moveTo(-10,240);cx.lineTo(W/2+10,236);cx.stroke();cx.setLineDash([8,8]);cx.strokeStyle='#fde047';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(-10,240);cx.lineTo(W/2+10,236);cx.stroke();cx.setLineDash([]);cx.restore();
   cx.save();cx.beginPath();cx.rect(W/2,0,W/2,H);cx.clip();cx.translate(0,off/2);cx.strokeStyle='#3b82f6';cx.lineWidth=9;cx.beginPath();cx.moveTo(W/2-10,160);cx.bezierCurveTo(420,140,520,110,W+10,130);cx.stroke();cx.strokeStyle='#d6d3d1';cx.lineWidth=6;cx.beginPath();cx.moveTo(W/2-10,236);cx.lineTo(W+10,232);cx.stroke();cx.setLineDash([8,8]);cx.strokeStyle='#fde047';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(W/2-10,236);cx.lineTo(W+10,232);cx.stroke();cx.setLineDash([]);cx.restore();
   cx.strokeStyle='rgba(40,20,10,.85)';cx.lineWidth=4;cx.beginPath();for(let y=0;y<=H;y+=12)cx.lineTo(W/2+Math.sin(y*.3)*3,y);cx.stroke();
   const q=(t*.6)%1;cx.strokeStyle=`rgba(254,240,138,${1-q})`;cx.lineWidth=2;[1,2,3].forEach(k=>{cx.beginPath();cx.arc(W/2,190,q*40*k,0,6.283);cx.stroke()});
   Qarrow(W/2-60,90,W/2-60,40,'#fde047',4);Qarrow(W/2+60,40,W/2+60,90,'#fde047',4);tagT('صدع تحويلي — منظر علوي · '+v.y+' مليون سنة',470,22,{fs:12,bg:'rgba(5,12,28,.85)'});tagT('نهر وطريق مُزاحان بسبب الانزلاق',W/2,296);tagT('بؤرة زلزال',W/2+70,190,{bg:'rgba(80,60,0,.8)'})}
  if(v.k!==3)tagT(['حدود متباعدة','حدود متقاربة: محيطية–قارية','حدود متقاربة: قارية–قارية'][v.k]+' · '+v.y+' مليون سنة',470,22,{fs:12,bg:'rgba(5,12,28,.85)'});
  cx.restore();return ['تتباعد الصفائح فتصعد الصهارة مكوّنة قشرة محيطية جديدة وظهرة وسط محيطية.','تندس الصفيحة المحيطية الأثقل تحت القارية فيتكوّن خندق محيطي وتنشأ براكين على القارة.','تتصادم صفيحتان قاريتان فتنضغط الصخور وتلتوي مكوّنة سلاسل جبلية عالية.','تنزلق الصفيحتان جانبيًا على امتداد الصدع فتُزاح المعالم وتحدث الزلازل (مثل صدع البحر الميت).'][v.k]}})();

/* ===== الجولة الرابعة (7 ديسمبر 2026): معايرة حمض قوي بقاعدة قوية بمشهد three.js حقيقي · قانون بويل بأسلوب JavaLab ===== */

/* ================= 1) معايرة حمض قوي بقاعدة قوية: سحاحة ودورق ثلاثيا الأبعاد (three.js مستضاف محليًا) ================= */
(function(){
 if(!S.ph||S.ph.__d3)return;
 var old=S.ph.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,m:{},last:0,lvKey:-1};
 window.YQ_3D_TITR=true; /* اجعلها false للرجوع للرسم القديم */
 var RX=0,RY=44,RW=206,RH=276; /* منطقة المشهد على لوحة 640×320 */
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D titration',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc){D.sc.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){m.dispose()})}})}
  if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=null;D.m={};D.lvKey=-1}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000); /* تفريغ الذاكرة عند إغلاق التجربة */
 function lathe(T,pts,mat){return new T.Mesh(new T.LatheGeometry(pts.map(function(p){return new T.Vector2(p[0],p[1])}),48),mat)}
 function flaskR(y){return .95-.4/1.5*y} /* نصف قطر الدورق عند الارتفاع y */
 function build(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k),Math.round(RH*k),false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
  var sc=new T.Scene();sc.background=new T.Color(0x04070c);
  var cam=new T.PerspectiveCamera(34,RW/RH,.1,60);
  sc.add(new T.HemisphereLight(0xdfeeff,0x0b1020,.75));
  var dl=new T.DirectionalLight(0xffffff,1.5);dl.position.set(4,10,7);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);var sh=dl.shadow.camera;sh.left=-6;sh.right=6;sh.top=11;sh.bottom=-2;sh.near=1;sh.far=30;sc.add(dl);
  var bl=new T.PointLight(0x7dd3fc,.8,30);bl.position.set(-5,5,-6);sc.add(bl);
  var glass=new T.MeshPhysicalMaterial({color:0xcfe8ff,transparent:true,opacity:.26,roughness:.04,metalness:0,clearcoat:1,side:T.DoubleSide,depthWrite:false});
  var steel=new T.MeshStandardMaterial({color:0x8fa3b5,metalness:.85,roughness:.35});
  /* طاولة وقاعدة الحامل */
  var bench=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({color:0x0e1623,roughness:.8}));bench.rotation.x=-Math.PI/2;bench.receiveShadow=true;sc.add(bench);
  var base=new T.Mesh(new T.BoxGeometry(4.4,.18,2.8),new T.MeshStandardMaterial({color:0xe5ecf2,roughness:.55}));base.position.set(-.1,.09,0);base.receiveShadow=true;base.castShadow=true;sc.add(base);
  var rod=new T.Mesh(new T.CylinderGeometry(.09,.09,8.6,16),steel);rod.position.set(-1.85,4.4,-.25);rod.castShadow=true;sc.add(rod);
  var arm=new T.Mesh(new T.BoxGeometry(1.75,.14,.2),steel);arm.position.set(-.95,6.4,-.12);arm.castShadow=true;sc.add(arm);
  var clamp=new T.Mesh(new T.TorusGeometry(.26,.05,8,24),steel);clamp.rotation.x=Math.PI/2;clamp.position.set(0,6.4,0);sc.add(clamp);
  /* السحاحة: ثابتة 50 mL من y=3.0 (التدريج 50) إلى y=8.0 (التدريج 0) */
  var bur=new T.Mesh(new T.CylinderGeometry(.2,.2,5.2,32,1,true),glass);bur.position.set(0,5.5,0);sc.add(bur);
  var tip=new T.Mesh(new T.CylinderGeometry(.2,.035,.38,24,1,true),glass);tip.position.set(0,2.81,0);sc.add(tip);
  var lq=new T.Mesh(new T.CylinderGeometry(.18,.18,1,28),new T.MeshPhysicalMaterial({color:0x8ec5ff,transparent:true,opacity:.55,roughness:.1,depthWrite:false}));sc.add(lq);D.m.bl=lq;
  var cap=new T.Mesh(new T.CylinderGeometry(.19,.19,.02,28),new T.MeshStandardMaterial({color:0xbfe0ff,transparent:true,opacity:.7}));D.m.menis=cap;sc.add(cap);
  var mk=new T.MeshBasicMaterial({color:0x0f172a});
  for(var m=0;m<=50;m+=5){var rg=new T.Mesh(new T.CylinderGeometry(.212,.212,m%10?.012:.022,32,1,true),mk);rg.position.set(0,8-m/10,0);sc.add(rg)}
  var sc2=new T.Mesh(new T.CylinderGeometry(.07,.07,.5,16),steel);sc2.rotation.z=Math.PI/2;sc2.position.set(0,2.95,0);sc.add(sc2);
  var hd=new T.Mesh(new T.BoxGeometry(.55,.1,.1),new T.MeshStandardMaterial({color:0xf59e0b,roughness:.5}));hd.position.set(.42,2.95,0);hd.castShadow=true;sc.add(hd);
  /* الدورق المخروطي */
  var fp=[[0,0],[.95,0],[.95,.04],[.55,1.5],[.28,1.82],[.28,2.5],[.36,2.58]];
  var fl=lathe(T,fp,glass);fl.position.y=.18;fl.castShadow=true;sc.add(fl);
  var lm=new T.MeshPhysicalMaterial({color:0xcfe9f7,transparent:true,opacity:.3,roughness:.06,depthWrite:false});D.m.lm=lm;
  var li=new T.Mesh(new T.BufferGeometry(),lm);li.position.y=.18;sc.add(li);D.m.li=li;
  var sb=new T.Mesh(new T.CylinderGeometry(.07,.07,.45,12),new T.MeshStandardMaterial({color:0xffffff,roughness:.4}));sb.rotation.z=Math.PI/2;sb.position.y=.3;D.m.sb=sb;sc.add(sb);
  /* قطرات */
  var dg=new T.SphereGeometry(.07,12,10),dm=new T.MeshPhysicalMaterial({color:0xa5d0ff,transparent:true,opacity:.85,roughness:.05}),dr=[];
  for(var i=0;i<3;i++){var d=new T.Mesh(dg,dm);d.visible=false;sc.add(d);dr.push(d)}D.m.dr=dr;
  D.r=r;D.sc=sc;D.cam=cam;D.k=k}
 function setLiquid(T,hL){ /* حجم المحلول في الدورق يرتفع بإضافة القاعدة */
  var q=Math.round(hL*100);if(q===D.lvKey)return;D.lvKey=q;var h=hL,rt=flaskR(h)*.96,pts=[new T.Vector2(0,.03),new T.Vector2(.9,.03),new T.Vector2(rt,h),new T.Vector2(0,h)];
  var g=new T.LatheGeometry(pts,40);D.m.li.geometry.dispose();D.m.li.geometry=g}
 S.ph.f=function(v,t){
  var res=old.apply(this,arguments); /* الرسم ثنائي الأبعاد القديم (الرسم البياني والقراءات) يبقى كما هو */
  if(!window.YQ_3D_TITR||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)build(D.T);
   var T=D.T,Vb=v.Vb,mo=v.ind===1,fn=function(x){var n=2.5-.1*x,V=25+x;return Math.abs(n)<1e-9?7:n>0?-Math.log10(n/V):14+Math.log10((-n)/V)},pH=fn(Vb);
   var col=mo?(pH<3.1?[220,38,38,.85]:pH<4.4?[251,146,60,.85]:[250,204,21,.8]):(pH<8.2?[200,230,245,.25]:pH<10?[236,100,170,Math.min(.9,.45+(pH-8.2)*.25)]:[217,28,128,.88]);
   var tt=(typeof t==='number'?t:performance.now()/1000);
   /* مستوى السائل في السحاحة يطابق القراءة تمامًا */
   var hl=Math.max(.001,5*(1-Vb/50));D.m.bl.scale.y=hl;D.m.bl.position.y=3+hl/2;D.m.menis.position.y=3+hl;D.m.menis.visible=Vb<49.95;D.m.bl.visible=Vb<49.95;
   setLiquid(T,.62+.3*(25+Vb)/75);
   D.m.lm.color.setRGB(col[0]/255,col[1]/255,col[2]/255);D.m.lm.opacity=Math.min(.92,.26+col[3]*.62*(col[3]>.3?1:0));
   D.m.sb.rotation.y=tt*14;
   var S0=window.__yqT,dt=S0?tt-S0.t0:99,dr=D.m.dr;
   for(var i=0;i<3;i++){var on=dt<1.1&&dt>=0,y=2.6-((dt*3.2+i*.5)%1.6);dr[i].visible=on&&y>.9;if(on)dr[i].position.set(0,y,0)}
   var a=.42*Math.sin(tt*.35),R0=17;D.cam.position.set(Math.sin(a)*R0+1.2,5.4,Math.cos(a)*R0);D.cam.lookAt(0,3.9,0);
   D.r.render(D.sc,D.cam);
   cx.save();cx.beginPath();cx.rect(RX,RY,RW,RH);cx.clip();cx.shadowBlur=0;cx.drawImage(D.r.domElement,RX,RY,RW,RH);cx.restore();
   cx.strokeStyle='rgba(125,211,252,.35)';cx.lineWidth=1;cx.strokeRect(RX+.5,RY+.5,RW-1,RH-1);
   QT('NaOH 0.1 M',RX+RW-6,RY+16,'#93c5fd',11,'right');QT('سحاحة 50 mL',RX+RW-6,RY+31,'#94a3b8',10,'right');cx.fillStyle='rgba(4,7,12,.82)';cx.fillRect(RX+1,RY+RH-17,RW-2,16);QT('25 mL HCl 0.1 M + كاشف',RX+RW/2,RY+RH-5,'#e2e8f0',9);
   QT('3D',RX+16,RY+14,'#67e8f9',10);
  }catch(e){console.warn('3D titration fallback',e);D.fail=1;kill()}
  return res};
 S.ph.__d3=1;S.ph.f0=old;
})();

/* ================= 2) قانون بويل بأسلوب JavaLab: أسطوانة وجسيمات + مقياس ضغط + منحنيان حيان + جدول بيانات ================= */
(function(){
 if(!S.boyle||S.boyle.__jl)return;
 var old=S.boyle.f,M={paused:false,off:0,frozen:0,step:0,last:-1};
 window.YQ_JL_BOYLE=true; /* false للرجوع للرسم القديم */
 var BX=[[560,14,22,'pause'],[586,14,22,'step'],[612,14,22,'reset']];
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='boyle'}catch(e){return false}}
 var cvEl=document.getElementById('cv');
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_BOYLE||!inCur())return;var r=cvEl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*640,y=(e.clientY-r.top)/r.height*320;
  for(var i=0;i<BX.length;i++){var b=BX[i];if(x>=b[0]&&x<=b[0]+b[2]&&y>=b[1]&&y<=b[1]+b[2]){
   if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
   else if(b[3]==='step'){M.paused=true;M.frozen=M.last;M.step=1}
   else{__q3st.boyle=null;M.paused=false}
   e.stopPropagation();break}}},true);
 function fmt(n,d){return n==null?'—':n.toFixed(d)}
 function graph(x,y,w,h,o){
  cx.save();cx.fillStyle='#fff';cx.fillRect(x,y,w,h);cx.strokeStyle='#cbd5e1';cx.lineWidth=1;cx.strokeRect(x+.5,y+.5,w-1,h-1);
  var L=x+34,Rr=x+w-10,Tt=y+24,B=y+h-26,X=function(a){return L+(a-o.x0)/(o.x1-o.x0)*(Rr-L)},Y=function(b){return B-(b-o.y0)/(o.y1-o.y0)*(B-Tt)};
  QT(o.title,x+w/2,y+13,'#0f172a',11);
  cx.strokeStyle='#e2e8f0';cx.lineWidth=1;for(var i=0;i<=4;i++){var yy=Tt+(B-Tt)*i/4,xx=L+(Rr-L)*i/4;cx.beginPath();cx.moveTo(L,yy);cx.lineTo(Rr,yy);cx.moveTo(xx,Tt);cx.lineTo(xx,B);cx.stroke();
   QT(String(Math.round(o.y0+(o.y1-o.y0)*(4-i)/4)),L-4,yy+3,'#475569',9,'right');QT(String(+(o.x0+(o.x1-o.x0)*i/4).toFixed(o.xd||0)),xx,B+11,'#475569',9)}
  cx.strokeStyle='#334155';cx.lineWidth=1.3;cx.beginPath();cx.moveTo(L,Tt-3);cx.lineTo(L,B);cx.lineTo(Rr+3,B);cx.stroke();
  QT(o.xl,x+w/2,y+h-4,'#475569',9);QT(o.yl,x+22,Tt-5,'#475569',9);
  cx.save();cx.beginPath();cx.rect(L,Tt,Rr-L,B-Tt);cx.clip();
  cx.setLineDash([4,3]);cx.strokeStyle='#94a3b8';cx.lineWidth=1.5;cx.beginPath();var f0=true;for(var a=o.x0;a<=o.x1+1e-9;a+=(o.x1-o.x0)/80){var bb=o.th(a);if(f0){cx.moveTo(X(a),Y(bb));f0=false}else cx.lineTo(X(a),Y(bb))}cx.stroke();cx.setLineDash([]);
  for(var j=0;j<o.pts.length;j++){cx.fillStyle='#2563eb';cx.beginPath();cx.arc(X(o.pts[j][0]),Y(o.pts[j][1]),3.2,0,7);cx.fill()}
  cx.fillStyle='#dc2626';cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.beginPath();cx.arc(X(o.cur[0]),Y(o.cur[1]),5,0,7);cx.fill();cx.stroke();cx.restore();cx.restore()}
 S.boyle.f=function(v,t){
  var tt=t;if(typeof t==='number'){if(M.paused){tt=M.frozen;if(M.step){M.frozen+=.05;tt=M.frozen;M.step=0}M.off=t-M.frozen}else tt=t-M.off;M.last=tt}
  var res=old.call(this,v,tt); /* المحاكاة والحالة تبقى من النسخة القديمة (جسيمات تتصادم فعلًا) */
  var st=__q3st.boyle;if(!window.YQ_JL_BOYLE||!st)return res;
  try{
   var r=4.5,X0=60,Y0=86,Hh=96,X1=X0+2*r+v.V*3.3,sx=function(x){return 14+(x-X0)*.74},sy=function(y){return 60+(y-Y0)},P=st.P;
   cx.save();cx.shadowBlur=0;cx.fillStyle='#f8fafc';cx.fillRect(0,0,640,320);
   /* الأسطوانة والمكبس */
   var cl=sx(X0),cr=sx(X0+349),pxv=sx(X1);cx.fillStyle='#e0f2fe';cx.fillRect(cl,60,pxv-cl,Hh);cx.strokeStyle='#334155';cx.lineWidth=2.2;cx.strokeRect(cl,60,cr-cl,Hh);
   cx.fillStyle='#64748b';cx.fillRect(pxv,57,8,Hh+6);cx.fillStyle='#475569';cx.fillRect(pxv+8,60+Hh/2-3,34,6);cx.fillStyle='#334155';cx.fillRect(pxv+42,60+Hh/2-14,7,28);
   cx.strokeStyle='#334155';cx.lineWidth=1;for(var i=0;i<=10;i++){var xx=sx(X0+2*r+i*33);cx.beginPath();cx.moveTo(xx,60+Hh);cx.lineTo(xx,60+Hh+(i%5?5:9));cx.stroke();if(i%2===0)QT(String(i*10),xx,60+Hh+19,'#475569',9)}
   QT('V = '+v.V+' mL',(cl+pxv)/2,60+Hh+33,'#2563eb',12);
   for(var k=0;k<P.length;k++){var p=P[k],sp=Math.hypot(p.vx,p.vy);cx.fillStyle=sp>260?'#ef4444':sp>170?'#16a34a':'#2563eb';cx.beginPath();cx.arc(sx(p.x),sy(p.y),3.3,0,7);cx.fill()}
   QT('T = 298 K (ثابتة) · 36 جسيمًا',(cl+cr)/2,52,'#475569',10);
   /* مقياس الضغط */
   var Pth=101.3*50/v.V,Pm=st.meas,Pd=Pm!=null?Pm:Pth,gx=66,gy=262,gr=46;
   cx.strokeStyle='#334155';cx.lineWidth=2;cx.fillStyle='#fff';cx.beginPath();cx.arc(gx,gy,gr,Math.PI,0);cx.closePath();cx.fill();cx.stroke();
   for(var q=0;q<=300;q+=50){var an=Math.PI+q/300*Math.PI,c=Math.cos(an),s=Math.sin(an);cx.beginPath();cx.moveTo(gx+c*(gr-7),gy+s*(gr-7));cx.lineTo(gx+c*gr,gy+s*gr);cx.stroke();QT(String(q),gx+c*(gr-16),gy+s*(gr-16)+3,'#475569',8)}
   var na=Math.PI+Math.min(1,Pd/300)*Math.PI;cx.strokeStyle='#dc2626';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(gx,gy);cx.lineTo(gx+Math.cos(na)*(gr-10),gy+Math.sin(na)*(gr-10));cx.stroke();cx.fillStyle='#334155';cx.beginPath();cx.arc(gx,gy,4,0,7);cx.fill();
   QT('kPa',gx,gy+14,'#475569',9);QT('مقياس الضغط',gx,gy+28,'#0f172a',10);
   /* القراءات + ساعة التوقيت */
   QT('P المقيس = '+fmt(Pm,1)+' kPa',306,196,'#dc2626',12,'right');QT('P النظري = '+Pth.toFixed(1)+' kPa',306,214,'#475569',11,'right');QT('PV = '+(Pm!=null?(Pm*v.V).toFixed(0):'—')+' kPa·mL',306,232,'#7c3aed',12,'right');
   var hp=Math.min(1,st.hold/2.2);cx.fillStyle='#e2e8f0';cx.fillRect(150,246,156,8);cx.fillStyle=hp>=1?'#16a34a':'#f59e0b';cx.fillRect(150,246,156*hp,8);QT('ثبات الحجم '+st.hold.toFixed(1)+' s'+(hp>=1?' ✔ سُجّلت نقطة':' (تسجَّل عند 2.2 s)'),306,268,'#475569',10,'right');
   QT('الأحمر = أسرع',306,288,'#ef4444',9,'right');QT('الأخضر = متوسط',230,288,'#16a34a',9,'right');QT('الأزرق = أبطأ',152,288,'#2563eb',9,'right');
   /* الرسمان البيانيان الحيان */
   var pts=st.pts;
   graph(318,46,152,152,{title:'P مقابل V',x0:20,x1:100,y0:0,y1:300,xl:'V (mL)',yl:'P (kPa)',th:function(a){return 101.3*50/a},pts:pts,cur:[v.V,Pd]});
   graph(480,46,152,152,{title:'P مقابل 1/V',x0:0,x1:50,y0:0,y1:300,xl:'1/V (×10⁻³ mL⁻¹)',yl:'P (kPa)',th:function(a){return 101.3*50*a/1000},pts:pts.map(function(e){return[1000/e[0],e[1]]}),cur:[1000/v.V,Pd]});
   /* جدول البيانات */
   var tx=318,ty=206;cx.fillStyle='#fff';cx.fillRect(tx,ty,312,102);cx.strokeStyle='#cbd5e1';cx.lineWidth=1;cx.strokeRect(tx+.5,ty+.5,311,101);cx.fillStyle='#e2e8f0';cx.fillRect(tx+1,ty+1,310,17);
   var hd=['V (mL)','P (kPa)','PV (kPa·mL)','1/V (×10⁻³)'];for(var c2=0;c2<4;c2++)QT(hd[c2],tx+c2*78+39,ty+13,'#0f172a',9);
   var rows=pts.slice(-5);for(var rw=0;rw<5;rw++){var yy2=ty+18+rw*16,e=rows[rw];if(rw%2){cx.fillStyle='#f1f5f9';cx.fillRect(tx+1,yy2,310,16)}
    if(e){var vals=[e[0].toFixed(0),e[1].toFixed(1),(e[0]*e[1]).toFixed(0),(1000/e[0]).toFixed(1)];for(var c3=0;c3<4;c3++)QT(vals[c3],tx+c3*78+39,yy2+12,c3===2?'#7c3aed':'#0f172a',10)}}
   /* أزرار الإيقاف والخطوة والإعادة */
   var lb=[M.paused?'▶':'⏸','⏭','↺'];for(var b=0;b<3;b++){var bx=BX[b];cx.fillStyle='#e2e8f0';cx.strokeStyle='#94a3b8';cx.beginPath();cx.roundRect(bx[0],bx[1],bx[2],bx[2],5);cx.fill();cx.stroke();cx.fillStyle='#0f172a';cx.font='13px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[b],bx[0]+11,bx[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
   cx.restore();
  }catch(e){console.warn('JavaLab boyle fallback',e);window.YQ_JL_BOYLE=false}
  return res};
 S.boyle.__jl=1;S.boyle.f0=old;
})();

/* ===== الجولة الخامسة (8 ديسمبر 2026): الخلية الجلفانية بمشهد three.js حقيقي · قانون شارل بأسلوب JavaLab ===== */

/* ================= 1) الخلية الجلفانية G9-CHM-17: كأسان وقنطرة ملحية وفولتميتر ثلاثية الأبعاد ================= */
(function(){
 if(!S.s2_galv||S.s2_galv.__d3)return;
 var old=S.s2_galv.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,m:{},last:0};
 window.YQ_3D_GALV=true; /* اجعلها false للرجوع للرسم القديم */
 var RX=0,RY=0,RW=436,RH=320,MS=['Mg','Al','Zn','Fe','Pb','Cu','Ag'],BXR=2.1,WY=4.25;
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D galvanic',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc){D.sc.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}})}
  if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=null;D.m={}}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 function build(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k),Math.round(RH*k),false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
  var sc=new T.Scene();sc.background=new T.Color(0x04070c);
  var cam=new T.PerspectiveCamera(31,RW/RH,.1,60);
  sc.add(new T.HemisphereLight(0xdfeeff,0x0b1020,.9));
  var dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(3,9,7);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);var sh=dl.shadow.camera;sh.left=-6;sh.right=6;sh.top=7;sh.bottom=-3;sh.near=1;sh.far=30;sc.add(dl);
  var bl=new T.PointLight(0x7dd3fc,1,30);bl.position.set(-5,4,-5);sc.add(bl);
  var glass=new T.MeshPhysicalMaterial({color:0xcfe8ff,transparent:true,opacity:.17,roughness:.04,clearcoat:1,side:T.DoubleSide,depthWrite:false});
  var rim=new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.7,roughness:.1});
  var bench=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({color:0x0e1623,roughness:.75}));bench.rotation.x=-Math.PI/2;bench.receiveShadow=true;sc.add(bench);
  var side=[];
  [-1,1].forEach(function(s){var o={},x=s*BXR;
   var bk=new T.Mesh(new T.CylinderGeometry(1.15,1.15,2.5,40,1,true),glass);bk.position.set(x,1.25,0);sc.add(bk);
   var bt=new T.Mesh(new T.CircleGeometry(1.15,40),glass);bt.rotation.x=-Math.PI/2;bt.position.set(x,.02,0);sc.add(bt);
   [2.5,.03].forEach(function(y){var t=new T.Mesh(new T.TorusGeometry(1.15,.025,8,48),rim);t.rotation.x=Math.PI/2;t.position.set(x,y,0);sc.add(t)});
   for(var g=1;g<=4;g++){var mk=new T.Mesh(new T.TorusGeometry(1.155,.008,4,16,.45),rim);mk.rotation.x=Math.PI/2;mk.rotation.z=Math.PI/2-.2;mk.position.set(x,g*.42,0);sc.add(mk)}
   o.lm=new T.MeshPhysicalMaterial({color:0xbae6fd,transparent:true,opacity:.22,roughness:.08,depthWrite:false});
   var lq=new T.Mesh(new T.CylinderGeometry(1.11,1.11,1.8,40),o.lm);lq.position.set(x,.94,0);sc.add(lq);
   o.sf=new T.MeshBasicMaterial({color:0xbae6fd,transparent:true,opacity:.18,depthWrite:false});
   var sf=new T.Mesh(new T.TorusGeometry(1.11,.014,6,48),o.sf);sf.rotation.x=Math.PI/2;sf.position.set(x,1.84,0);sc.add(sf);
   o.em=new T.MeshStandardMaterial({color:0x9ca3af,metalness:.65,roughness:.38});
   var top=new T.Mesh(new T.BoxGeometry(.46,1.36,.16),o.em);top.position.set(x,2.52,0);top.castShadow=true;sc.add(top);
   o.low=new T.Mesh(new T.BoxGeometry(.46,1.5,.16),o.em);o.low.position.set(x,1.09,0);o.low.castShadow=true;sc.add(o.low);
   var cl=new T.Mesh(new T.BoxGeometry(.3,.2,.3),new T.MeshStandardMaterial({color:s<0?0x1f2937:0xb91c1c,roughness:.45}));cl.position.set(x,3.26,0);cl.castShadow=true;sc.add(cl);
   /* راسب المهبط */
   o.dep=new T.InstancedMesh(new T.IcosahedronGeometry(.055,0),new T.MeshStandardMaterial({color:0xc2703d,metalness:.55,roughness:.45}),44);
   var q=new T.Object3D();for(var i=0;i<44;i++){var a=Q2rnd(i*3+1),b=Q2rnd(i*3+2),f=i%2?1:-1;q.position.set(x+(a-.5)*.48,.4+b*1.38,f*.1);q.scale.setScalar(.6+Q2rnd(i+9)*.9);q.updateMatrix();o.dep.setMatrixAt(i,q.matrix)}sc.add(o.dep);
   /* أيونات الفلز قرب القطب */
   o.im=new T.MeshStandardMaterial({color:0xe2e8f0,roughness:.3,emissive:0x1e293b});o.ions=[];var ig=new T.SphereGeometry(.07,10,8);
   for(var j=0;j<10;j++){var m=new T.Mesh(ig,o.im);m.visible=false;sc.add(m);o.ions.push(m)}
   side.push(o)});
  D.m.side=side;
  /* القنطرة الملحية */
  var V3=function(x,y,z){return new T.Vector3(x,y,z||0)};
  var path=new T.CurvePath(),a0=V3(-1.35,.75,.35),a1=V3(-1.35,2.65,.35),a2=V3(-.9,3.05,.35),a3=V3(.9,3.05,.35),a4=V3(1.35,2.65,.35),a5=V3(1.35,.75,.35);
  path.add(new T.LineCurve3(a0,a1));path.add(new T.QuadraticBezierCurve3(a1,V3(-1.35,3.05,.35),a2));path.add(new T.LineCurve3(a2,a3));path.add(new T.QuadraticBezierCurve3(a3,V3(1.35,3.05,.35),a4));path.add(new T.LineCurve3(a4,a5));
  var br=new T.Group();
  br.add(new T.Mesh(new T.TubeGeometry(path,90,.19,16,false),glass));
  br.add(new T.Mesh(new T.TubeGeometry(path,90,.15,12,false),new T.MeshStandardMaterial({color:0xfde7b0,transparent:true,opacity:.34,roughness:.5,depthWrite:false})));
  [a0,a5].forEach(function(p){var pl=new T.Mesh(new T.CylinderGeometry(.19,.19,.14,16),new T.MeshStandardMaterial({color:0xf1f5f9,roughness:.9}));pl.position.copy(p);br.add(pl)});
  sc.add(br);D.m.br=br;D.m.path=path;
  var sg=new T.SphereGeometry(.095,12,10),cm=new T.MeshStandardMaterial({color:0x4ade80,emissive:0x166534,roughness:.3}),nm=new T.MeshStandardMaterial({color:0xf87171,emissive:0x7f1d1d,roughness:.3});
  D.m.cl=[];D.m.na=[];for(var i=0;i<3;i++){var c1=new T.Mesh(sg,cm),n1=new T.Mesh(sg,nm);br.add(c1);br.add(n1);D.m.cl.push(c1);D.m.na.push(n1)}
  /* الأسلاك */
  var wm=new T.MeshStandardMaterial({color:0xf59e0b,metalness:.55,roughness:.35});
  [-1,1].forEach(function(s){var wp=new T.CurvePath(),p0=V3(s*BXR,3.3),p1=V3(s*BXR,WY-.2),p2=V3(s*(BXR-.2),WY),p3=V3(s*.8,WY);
   wp.add(new T.LineCurve3(p0,p1));wp.add(new T.QuadraticBezierCurve3(p1,V3(s*BXR,WY),p2));wp.add(new T.LineCurve3(p2,p3));
   var w=new T.Mesh(new T.TubeGeometry(wp,40,.045,8,false),wm);w.castShadow=true;sc.add(w)});
  /* الفولتميتر */
  var body=new T.Mesh(new T.BoxGeometry(1.7,1.18,.5),new T.MeshStandardMaterial({color:0x334155,metalness:.3,roughness:.45}));body.position.set(0,WY,-.05);body.castShadow=true;sc.add(body);
  var cvs=document.createElement('canvas');cvs.width=320;cvs.height=216;var tx=new T.CanvasTexture(cvs);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
  var face=new T.Mesh(new T.PlaneGeometry(1.55,1.045),new T.MeshBasicMaterial({map:tx,toneMapped:false}));face.position.set(0,WY,.215);sc.add(face);
  D.m.dial=cvs;D.m.tx=tx;D.m.vk=null;
  var eg=new T.SphereGeometry(.09,12,10),em=new T.MeshStandardMaterial({color:0x60a5fa,emissive:0x1d4ed8,roughness:.2});D.m.el=[];
  for(var e=0;e<6;e++){var el=new T.Mesh(eg,em);el.visible=false;sc.add(el);D.m.el.push(el)}
  D.r=r;D.sc=sc;D.cam=cam}
 function dial(V){var key=V.toFixed(2);if(D.m.vk===key)return;D.m.vk=key;
  var c=D.m.dial.getContext('2d'),cxp=160,cyp=150,R0=112;c.fillStyle='#f8fafc';c.fillRect(0,0,320,216);
  c.strokeStyle='#0f172a';c.fillStyle='#0f172a';c.lineWidth=3;c.beginPath();c.arc(cxp,cyp,R0,Math.PI*1.17,Math.PI*1.83);c.stroke();c.textAlign='center';c.textBaseline='middle';c.font='bold 20px sans-serif';
  for(var i=0;i<=16;i++){var val=i*.2,a=Math.PI*(1.17+.66*val/3.2),big=i%5===0,co=Math.cos(a),si=Math.sin(a);c.lineWidth=big?3:1.5;c.beginPath();c.moveTo(cxp+co*R0,cyp+si*R0);c.lineTo(cxp+co*(R0-(big?16:9)),cyp+si*(R0-(big?16:9)));c.stroke();if(big)c.fillText(String(Math.round(val)),cxp+co*(R0+16),cyp+si*(R0+16))}
  var an=Math.PI*(1.17+.66*Math.min(1,V/3.2));c.strokeStyle='#dc2626';c.lineWidth=5;c.beginPath();c.moveTo(cxp,cyp);c.lineTo(cxp+Math.cos(an)*(R0-8),cyp+Math.sin(an)*(R0-8));c.stroke();c.fillStyle='#0f172a';c.beginPath();c.arc(cxp,cyp,10,0,7);c.fill();
  c.fillStyle='#0f172a';c.fillRect(70,166,180,42);c.fillStyle='#67e8f9';c.font='bold 32px monospace';c.fillText(key+' V',160,189);D.m.tx.needsUpdate=true}
 function prj(x,y,z){var p=new D.T.Vector3(x,y,z||0).project(D.cam);return[RX+(p.x+1)/2*RW,RY+(1-p.y)/2*RH]}
 function tag(s,x,y,col,sz){cx.font='bold '+(sz||11)+'px sans-serif';var w=cx.measureText(s).width+12;x=Math.max(w/2+3,Math.min(RW-w/2-3,x));cx.fillStyle='rgba(4,7,12,.8)';cx.beginPath();cx.roundRect(x-w/2,y-(sz||11)/2-4,w,(sz||11)+9,6);cx.fill();QT(s,x,y,col,sz||11)}
 S.s2_galv.f=function(v,t){
  var res=old.apply(this,arguments); /* اللوحتان اليمينيتان (أنصاف التفاعلات والرسم) والقراءات كما هي */
  if(!window.YQ_3D_GALV||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)build(D.T);
   var tt=Math.abs(+t||0),A=MS[v.a|0],C=MS[v.c|0],ok=v.b>=1&&A!==C,leftAn=Q2MET[A].E<Q2MET[C].E,an=leftAn?A:C,ca=leftAn?C:A,V=ok?Q2MET[ca].E-Q2MET[an].E:0;
   var names=[A,C];
   D.m.side.forEach(function(o,i){var s=i?1:-1,m=names[i],M=Q2MET[m],isAn=(i===0)===leftAn,ion=Q2ION[m],col=ion[3]>.2?ion:[186,230,253,.25];
    o.lm.color.setRGB(col[0]/255,col[1]/255,col[2]/255,D.T.SRGBColorSpace);o.lm.opacity=ion[3]>.2?.2+ion[3]*.55:.17;o.sf.color.copy(o.lm.color);o.sf.opacity=ion[3]>.2?.8:.4;
    o.em.color.set(M.c);o.em.emissive.set(M.c).multiplyScalar(.12);
    var shrink=ok&&isAn?Math.min(.5,v.t/160):0,grow=ok&&!isAn?Math.min(6,v.t/10):0;
    o.low.scale.set(1-shrink,1,1-shrink*.8);
    o.dep.count=Math.min(44,Math.round(grow*7));o.dep.visible=o.dep.count>0;o.dep.material.color.set(M.c).multiplyScalar(.82);
    o.im.color.set(m==='Cu'?0x3b82f6:m==='Fe'?0x86efac:0xe2e8f0);
    o.ions.forEach(function(p,j){var ph=(tt*.18*Math.min(2,V)+j/10)%1,d=isAn?ph:1-ph,a=Q2rnd(j+i*17)*6.283,rr=.28+d*.6;p.visible=ok&&v.t>0&&Math.abs(V)>0;
     p.position.set(s*BXR+Math.cos(a)*rr,.45+Q2rnd(j+5+i)*1.25,Math.sin(a)*rr*.9)})});
   D.m.br.visible=v.b>=1;
   var toAn=leftAn?-1:1; /* اتجاه المصعد: -1 يسار، +1 يمين */
   var ions=[];
   for(var q=0;q<3;q++){var ph=ok?(tt*.16+q/3)%1:q/3+.1,ph2=ok?(ph+.17)%1:ph+.15;
    var uc=toAn<0?1-ph:ph,un=toAn<0?ph2:1-ph2,pc=D.m.path.getPointAt(Math.min(1,uc)),pn=D.m.path.getPointAt(Math.min(1,un));
    pc.x+=.045;pc.y+=.065;pn.x-=.045;pn.y-=.065;D.m.cl[q].position.copy(pc);D.m.na[q].position.copy(pn);ions.push([pc,pn])}
   var elp=[],Lw=(WY-3.3)+(BXR-.8);
   D.m.el.forEach(function(e,i){var ph=(tt*.5*Math.min(2,V)+i/6)%1,d=ph*2*Lw,s,up,x,y;
    if(d<Lw){s=toAn;up=d}else{s=-toAn;up=2*Lw-d}
    if(up<WY-3.3){x=s*BXR;y=3.3+up}else{x=s*(BXR-(up-(WY-3.3)));y=WY}
    e.visible=ok&&V>0;e.position.set(x,y,.02);if(e.visible&&i<6)elp.push([x,y])});
   dial(V);
   var a=.17*Math.sin(tt*.3),R0=12.3;D.cam.position.set(Math.sin(a)*R0,4.7,Math.cos(a)*R0);D.cam.lookAt(0,2.36,0);
   D.r.render(D.sc,D.cam);
   cx.save();cx.shadowBlur=0;cx.setLineDash([]);cx.beginPath();cx.rect(RX,RY,RW,RH);cx.clip();cx.drawImage(D.r.domElement,RX,RY,RW,RH);
   /* التسميات فوق المشهد */
   [-1,1].forEach(function(s,i){var m=names[i],M=Q2MET[m],isAn=(i===0)===leftAn,pe=prj(s*BXR,3.65),pb=prj(s*BXR,0,1.15);
    if(A!==C)tag(isAn?'مصعد (−)':'مهبط (+)',pe[0]+s*48,pe[1],isAn?'#93c5fd':'#fca5a5',11);
    var y=Math.min(296,pb[1]+10);tag(M.n+' '+m,pb[0],y,'#e2e8f0',11);tag('\u2066'+m+Q2sup(M.q)+'\u2069 محلول',pb[0],y+17,'#94a3b8',9)});
   if(v.b>=1){var pq=prj(0,3.05,.35);tag('قنطرة ملحية NaCl',pq[0],pq[1]+19,'#fde7b0',10);
    if(ok){var i1=prj(ions[0][0].x,ions[0][0].y,ions[0][0].z),i2=prj(ions[0][1].x,ions[0][1].y,ions[0][1].z);QT('Cl⁻',i1[0],i1[1]-11,'#86efac',10);QT('Na⁺',i2[0],i2[1]+13,'#fca5a5',10)}}
   if(ok&&elp.length){var pe2=prj(1.35,WY);QT('e⁻',pe2[0],pe2[1]+14,'#93c5fd',11)}
   var mid=prj(0,1.45,0);
   if(ok){tag('الإلكترونات في السلك:',mid[0],mid[1],'#93c5fd',9.5);tag('من المصعد إلى المهبط',mid[0],mid[1]+17,'#93c5fd',9.5)}
   else{tag(A===C?'الفلز نفسه: لا فرق جهد':'القنطرة غير موصولة',mid[0],mid[1],'#fca5a5',10);tag('لا يمر تيار',mid[0],mid[1]+17,'#fca5a5',10)}
   QT('3D',RW-16,14,'#67e8f9',10);
   cx.restore();
   cx.strokeStyle='rgba(125,211,252,.35)';cx.lineWidth=1;cx.strokeRect(RX+.5,RY+.5,RW-1,RH-1);
  }catch(e){console.warn('3D galvanic fallback',e);D.fail=1;kill()}
  return res};
 S.s2_galv.__d3=1;S.s2_galv.f0=old;
})();

/* ================= 2) قانون شارل G9-CHM-26 بأسلوب JavaLab: جسيمات ومكبس حر + منحنى V–T حي يمتد إلى الصفر المطلق ================= */
(function(){
 if(!S.charles||S.charles.__jl)return;
 var old=S.charles.f,N=90,MP=90,K=300,H0=120,r=3.1,DAMP=4,X0=62,BW=150,BB=262,GR=N*K*298/(H0*MP);
 var M={st:null,paused:false,off:0,frozen:0,step:0,last:0};
 window.YQ_JL_CHARLES=true; /* false للرجوع للرسم القديم */
 var BX=[[560,14,22,'pause'],[586,14,22,'step'],[612,14,22,'reset']];
 var cvEl=document.getElementById('cv');
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='charles'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_CHARLES||!inCur())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BX.length;i++){var b=BX[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
   else if(b[3]==='step'){if(!M.paused){M.paused=true;M.frozen=M.last}M.step=1}
   else{M.st=null;M.paused=false}
   e.stopPropagation();break}}},true);
 function init(T,t){var TK=T+273,s=Math.sqrt(K*TK),h=H0*TK/298,P=[];
  for(var i=0;i<N;i++)P.push({x:X0+r+Math.random()*(BW-2*r),y:BB-Math.random()*h,vx:Q2g()*s,vy:Q2g()*s});
  return{lt:t,T:T,P:P,h:h,vh:0,hold:0,sum:0,n:0,ema:h,pts:{},order:[],run:0}}
 function advance(st,v,dt){
  var TK=v.T+273,kT=K*TK,P=st.P;
  if(st.T!==v.T){var f=Math.sqrt(TK/(st.T+273));for(var i=0;i<N;i++){P[i].vx*=f;P[i].vy*=f}st.T=v.T;st.hold=0;st.sum=0;st.n=0}
  if(dt<=0)return;
  var ns=Math.max(1,Math.ceil(dt/.0028)),h=dt/ns,m=1;
  for(var q=0;q<ns;q++){
   var sy=0,sx=0;for(var a=0;a<N;a++){sy+=P[a].vy*P[a].vy;sx+=P[a].vx*P[a].vx}
   /* الحمام الحراري يحافظ على متوسط طاقة الحركة المناسب لدرجة الحرارة */
   var cy=Math.sqrt(Math.max(.2,1+h/.15*(kT/(sy/N)-1))),cxs=Math.sqrt(Math.max(.2,1+h/.15*(kT/(sx/N)-1)));
   st.vh-=GR*h;st.vh*=Math.exp(-DAMP*h); /* vh موجبة = المكبس يصعد */
   for(var b=0;b<N;b++){var p=P[b];p.vy*=cy;p.vx*=cxs;p.x+=p.vx*h;p.y+=p.vy*h;
    if(p.x<X0+r){p.x=X0+r;p.vx=Math.abs(p.vx)}if(p.x>X0+BW-r){p.x=X0+BW-r;p.vx=-Math.abs(p.vx)}
    if(p.y>BB){p.y=BB;p.vy=-Math.abs(p.vy)} /* جسيمات نقطية في الاتجاه الرأسي: غاز مثالي، فيطابق الحجم القانون */
    var top=BB-st.h;if(p.y<top){var u=-p.vy;if(u>st.vh){var v1=u,v2=st.vh;u=((m-MP)*v1+2*MP*v2)/(m+MP);st.vh=((MP-m)*v2+2*m*v1)/(m+MP);p.vy=-u}p.y=Math.min(top,BB)}}
   st.h+=st.vh*h;if(st.h<24){st.h=24;st.vh=Math.max(0,st.vh)}if(st.h>212){st.h=212;st.vh=Math.min(0,st.vh)}}
  st.run+=dt;st.hold+=dt;st.ema+=(st.h-st.ema)*Math.min(1,dt/.6);
  if(st.hold>3){st.sum+=st.h*dt;st.n+=dt}
  if(st.hold>=5&&st.n>1){if(!st.pts[v.T])st.order.push(v.T);st.pts[v.T]=[TK,st.sum/st.n/H0*50]}}
 function box(x,y,w,h){cx.fillStyle='#fff';cx.fillRect(x,y,w,h);cx.strokeStyle='#cbd5e1';cx.lineWidth=1;cx.strokeRect(x+.5,y+.5,w-1,h-1)}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function draw(v,st){
  var TK=v.T+273,Vm=(st.n>.5?st.sum/st.n:st.ema)/H0*50,Vth=50*TK/298;
  var nm0=cx.__noMat;cx.__noMat=1; /* رسم مسطح دقيق بأسلوب JavaLab */
  cx.save();cx.shadowBlur=0;cx.shadowColor='transparent';cx.shadowOffsetX=0;cx.shadowOffsetY=0;cx.setLineDash([]);cx.fillStyle='#f8fafc';cx.fillRect(0,0,640,320);
  /* ميزان الحرارة */
  var f=(v.T+100)/300,hot=v.T<0?'#2563eb':v.T<60?'#f59e0b':'#dc2626',Tt=76,Tb=236;
  cx.fillStyle='#fff';cx.strokeStyle='#334155';cx.lineWidth=1.3;cx.beginPath();cx.roundRect(31,Tt-8,10,Tb-Tt+14,5);cx.fill();cx.stroke();cx.fillStyle=hot;cx.fillRect(34,Tb-f*(Tb-Tt),4,f*(Tb-Tt)+10);cx.beginPath();cx.arc(36,Tb+12,9,0,7);cx.fill();
  for(var d=-100;d<=200;d+=50){var yy=Tb-(d+100)/300*(Tb-Tt);seg(26,yy,31,yy,'#334155',1);QT(String(d),24,yy+3,'#475569',8,'right')}
  QT(v.T+' °C',32,Tb+32,hot,11);
  /* الأسطوانة والمكبس الحر */
  var py=BB-st.h;
  cx.fillStyle=v.T<0?'#dbeafe':v.T<60?'#fef3c7':'#fee2e2';cx.fillRect(X0,py,BW,st.h);
  seg(X0,48,X0,BB,'#334155',2.2);seg(X0+BW,48,X0+BW,BB,'#334155',2.2);seg(X0,BB,X0+BW,BB,'#334155',2.2);
  var ref=Math.sqrt(2*K*298);
  for(var i=0;i<N;i++){var p=st.P[i],sp=Math.hypot(p.vx,p.vy)/ref;cx.fillStyle=sp>1.3?'#ef4444':sp>.75?'#16a34a':'#2563eb';cx.beginPath();cx.arc(p.x,Math.min(BB-r,Math.max(p.y,py+r)),r,0,7);cx.fill()}
  cx.fillStyle='#64748b';cx.fillRect(X0+1.5,py-9,BW-3,9);cx.fillStyle='#475569';cx.fillRect(X0+BW/2-3,py-17,6,8);cx.fillStyle='#fbbf24';cx.strokeStyle='#a16207';cx.lineWidth=1;cx.beginPath();cx.roundRect(X0+BW/2-27,py-31,54,14,3);cx.fill();cx.stroke();QT('ثقل ثابت',X0+BW/2,py-21,'#422006',9);
  for(var mL=0;mL<=80;mL+=10){var y=BB-mL/50*H0;seg(X0+BW+2,y,X0+BW+(mL%20?7:11),y,'#334155',1);if(mL%20===0)QT(String(mL),X0+BW+22,y+3,'#475569',9)}
  QT('mL',X0+BW+22,BB-80/50*H0-11,'#475569',9);
  var ym=BB-Vm/50*H0;seg(X0,ym,X0+BW+12,ym,'#7c3aed',1.2,[4,3]);
  /* الحمام الحراري */
  cx.fillStyle=hot;cx.fillRect(X0-4,BB+3,BW+8,7);
  QT(v.T<0?'حمام تبريد':v.T<30?'حمام مائي':'حمام مائي ساخن',X0+BW/2,BB+20,'#475569',9);
  QT('V = '+Vm.toFixed(1)+' mL',X0+BW/2,BB+36,'#7c3aed',13);
  var hp=Math.min(1,st.hold/5);cx.fillStyle='#e2e8f0';cx.fillRect(X0,BB+43,BW,5);cx.fillStyle=hp>=1?'#16a34a':'#f59e0b';cx.fillRect(X0,BB+43,BW*hp,5);
  QT(hp>=1?'✔ سُجّلت نقطة':'انتظر ثبات المكبس',X0+BW/2,BB+56,hp>=1?'#16a34a':'#b45309',9);
  QT('ضغط ثابت · 90 جسيمًا',388,20,'#334155',11);QT('الأزرق أبطأ · الأخضر متوسط · الأحمر أسرع',388,36,'#64748b',9);
  /* منحنى V–T */
  var gx=268,gy=46,gw=364,gh=172;box(gx,gy,gw,gh);
  var L=gx+34,R=gx+gw-14,T0=gy+24,B=gy+gh-36,X=function(a){return L+a/500*(R-L)},Y=function(b){return B-b/90*(B-T0)};
  QT('V مقابل T',gx+gw/2,gy+13,'#0f172a',11);
  for(var k=0;k<=5;k++){var K0=k*100;seg(X(K0),T0,X(K0),B,'#e2e8f0',1);QT(K0+' K',X(K0),B+12,'#0f172a',9);QT((K0-273)+' °C',X(K0),B+23,'#64748b',8)}
  for(var u=0;u<=90;u+=30){seg(L,Y(u),R,Y(u),'#e2e8f0',1);QT(String(u),L-5,Y(u)+3,'#475569',9,'right')}
  seg(L,T0-4,L,B,'#334155',1.3);seg(L,B,R+4,B,'#334155',1.3);QT('V (mL)',L+4,T0-5,'#475569',9,'left');
  seg(X(0),Y(0),X(500),Y(50*500/298),'#cbd5e1',1.5,[3,4]);
  var pts=st.order.map(function(k2){return st.pts[k2]}),fit=null;
  if(pts.length>1){var n=pts.length,sx=0,sy=0,sxx=0,sxy=0,lo=1e9,hi=-1e9;pts.forEach(function(e){sx+=e[0];sy+=e[1];sxx+=e[0]*e[0];sxy+=e[0]*e[1];lo=Math.min(lo,e[0]);hi=Math.max(hi,e[0])});
   if(hi-lo>=40){var a=(n*sxy-sx*sy)/(n*sxx-sx*sx),b=(sy-a*sx)/n;if(a>0)fit={a:a,b:b,lo:lo,hi:hi}}}
  if(fit){cx.save();cx.beginPath();cx.rect(L,T0-4,R-L,B-T0+5);cx.clip();seg(X(fit.lo),Y(fit.a*fit.lo+fit.b),X(500),Y(fit.a*500+fit.b),'#ea580c',1.8);seg(X(0),Y(fit.b),X(fit.lo),Y(fit.a*fit.lo+fit.b),'#ea580c',1.8,[6,4]);cx.restore();
   var z=-fit.b/fit.a-273;QT('امتداد الخط يقطع المحور عند \u2066≈ '+Math.round(z)+' °C\u2069',R-4,B-8,'#c2410c',10,'right')}
  else QT('غيّر الحرارة 40 درجة أو أكثر ليظهر الخط',R-4,B-8,'#64748b',9,'right');
  pts.forEach(function(e){cx.fillStyle='#2563eb';cx.beginPath();cx.arc(X(e[0]),Y(e[1]),3.4,0,7);cx.fill()});
  cx.fillStyle='#dc2626';cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.beginPath();cx.arc(X(TK),Y(Vm),5,0,7);cx.fill();cx.stroke();
  /* جدول البيانات */
  var tx=268,ty=224;box(tx,ty,364,88);cx.fillStyle='#e2e8f0';cx.fillRect(tx+1,ty+1,362,17);
  ['T (°C)','T (K)','V (mL)','V/T (mL/K)'].forEach(function(s,c){QT(s,tx+c*91+45,ty+13,'#0f172a',9)});
  var rows=st.order.slice(-4);for(var rw=0;rw<4;rw++){var y2=ty+18+rw*17;if(rw%2){cx.fillStyle='#f1f5f9';cx.fillRect(tx+1,y2,362,17)}
   if(rows[rw]!==undefined){var e2=st.pts[rows[rw]],vals=[String(rows[rw]),String(e2[0]),e2[1].toFixed(1),(e2[1]/e2[0]).toFixed(3)];for(var c3=0;c3<4;c3++)QT(vals[c3],tx+c3*91+45,y2+12,c3===3?'#7c3aed':'#0f172a',10)}}
  /* أزرار الإيقاف والخطوة والإعادة */
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(var j=0;j<3;j++){var bx=BX[j];cx.fillStyle='#e2e8f0';cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.beginPath();cx.roundRect(bx[0],bx[1],bx[2],bx[2],5);cx.fill();cx.stroke();cx.fillStyle='#0f172a';cx.font='13px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[j],bx[0]+11,bx[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm0;
  return{V:Vm,Vth:Vth}}
 S.charles.f=function(v,t){
  if(!window.YQ_JL_CHARLES)return old.apply(this,arguments);
  try{
   var real=typeof t==='number'?t:performance.now()/1000,tt=real;
   if(M.paused){if(M.step){M.frozen+=.05;M.step=0}tt=M.frozen;M.off=real-M.frozen}else tt=real-M.off;M.last=tt;
   var st=M.st;if(!st||tt<st.lt-.5||tt-st.lt>3){st=M.st=init(v.T,tt)}
   var dt=document.hidden?0:Math.min(.05,Math.max(0,tt-st.lt));st.lt=tt;
   advance(st,v,dt);var o=draw(v,st),TK=v.T+273;
   return 'المكبس حر الحركة فيبقى الضغط ثابتًا. عند '+v.T+' °C ('+TK+' K) تتحرك الجسيمات أسرع كلما ارتفعت الحرارة فتدفع المكبس للأعلى، والحجم المقيس ≈ '+o.V.toFixed(1)+' mL. الحجم يتناسب طرديًا مع درجة الحرارة المطلقة (V/T ثابت)، وامتداد الخط يمر بالصفر المطلق.';
  }catch(e){console.warn('JavaLab charles fallback',e);window.YQ_JL_CHARLES=false;return old.apply(this,arguments)}};
 S.charles.__jl=1;S.charles.f0=old;
})();

/* ===== الجولة السادسة (9 ديسمبر 2026): العين وعيوب الإبصار بمشهد three.js مقطعي · سرعة التفاعلات بأسلوب JavaLab ===== */

/* ================= 1) العين وعيوب الإبصار G12-BIO-22: عين مقطوعة ثلاثية الأبعاد وأشعة وعدسة تصحيح ================= */
(function(){
 if(!S.s2_eye||S.s2_eye.__d3)return;
 var old=S.s2_eye.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,m:{},last:0,key:''};
 window.YQ_3D_EYE=true; /* اجعلها false للرجوع للرسم القديم */
 var RW=640,RH=208,XL=.5,ER=1.5,GX=-1.15;
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D eye',e)})}catch(e){D.fail=1;D.loading=0}}
 function free(o){o.traverse(function(c){if(c.geometry)c.geometry.dispose();if(c.material)c.material.dispose()})}
 function kill(){try{if(D.sc)free(D.sc);if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=null;D.m={};D.key=''}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 /* نفس حساب التجربة الأصلي تمامًا */
 function optics(v){var k=v.k|0,u=v.u,gl=v.g>=1,far=k===1?150:Infinity,near=k===2?100:25,ue=u,lf;
  if(gl&&k===1)ue=1/(1/u+1/far);
  if(gl&&k===2){lf=1/(1/25-1/near);ue=u<near?1/(1/u-1/lf):u;if(ue<0)ue=-ue}
  var def=ue>far?(ue-far)/ue:ue<near?(near-ue)/near:0,inFront=ue>far,L=3*(k===1?1.18:k===2?.84:1);
  var xf=inFront?L-(L-XL)*Math.min(.35,def*.8):L+Math.min(.5,def)*L;
  return{k:k,u:u,gl:gl,ue:ue,def:def,inFront:inFront,L:L,xf:xf}}
 function V3(x,y,z){return new D.T.Vector3(x,y,z||0)}
 /* نصف غلاف بيضاوي (الجزء الخلفي من المقطع) محوره الأفقي هو محور العين */
 function shell(L,shrink,a0,mat){var T=D.T,pts=[],a=L/2-shrink,b=ER-shrink;for(var i=0;i<=40;i++){var th=a0+(Math.PI-a0)*i/40;pts.push(new T.Vector2(Math.max(.0001,b*Math.sin(th)),-a*Math.cos(th)))}
  var m=new T.Mesh(new T.LatheGeometry(pts,36,Math.PI/2,Math.PI),mat);m.rotation.z=-Math.PI/2;m.position.x=L/2;return m}
 /* حافة المقطع */
 function rim(L,shrink,a0,r,mat,g){var T=D.T,a=L/2-shrink,b=ER-shrink;[1,-1].forEach(function(s){var p=[];for(var i=0;i<=30;i++){var th=a0+(Math.PI-a0)*i/30;p.push(V3(L/2-a*Math.cos(th),s*b*Math.sin(th),0))}
  g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),48,r,8,false),mat))})}
 function build(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k),Math.round(RH*k),false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  var sc=new T.Scene();sc.background=new T.Color(0x04070c);
  var cam=new T.PerspectiveCamera(24,RW/RH,.1,60);
  sc.add(new T.HemisphereLight(0xeaf4ff,0x1a1020,1.05));
  var dl=new T.DirectionalLight(0xffffff,1.5);dl.position.set(-2,5,8);sc.add(dl);
  var bl=new T.PointLight(0x7dd3fc,1.2,30);bl.position.set(-4,2,-4);sc.add(bl);
  D.r=r;D.sc=sc;D.cam=cam}
 function std(c,o){var p={color:c,roughness:.5};for(var q in o)p[q]=o[q];return new D.T.MeshStandardMaterial(p)}
 function tube(pts,rad,mat,g){var T=D.T,path=new T.CurvePath();for(var i=1;i<pts.length;i++)path.add(new T.LineCurve3(pts[i-1],pts[i]));g.add(new T.Mesh(new T.TubeGeometry(path,Math.max(2,pts.length*14),rad,6,false),mat))}
 /* إعادة بناء الأجزاء التي تتغير مع المتغيرات */
 function scene(v,o){var T=D.T,key=o.k+'|'+o.u+'|'+(o.gl?1:0);if(D.key===key)return;D.key=key;
  if(D.m.g){D.sc.remove(D.m.g);free(D.m.g)}var g=new T.Group();D.m.g=g;D.sc.add(g);
  var L=o.L,a=L/2,A0=.62; /* A0 زاوية فتحة مقدمة العين */
  g.add(shell(L,0,A0,std(0xe8e4dc,{side:T.DoubleSide,roughness:.42})));
  g.add(shell(L,.075,A0+.04,std(0x6b2f23,{side:T.BackSide,roughness:.75})));
  g.add(shell(L,.12,A0+.5,std(0xd9575c,{side:T.BackSide,roughness:.55,emissive:0x4a0f14})));
  rim(L,0,A0,.045,std(0xf8fafc),g);rim(L,.075,A0+.04,.03,std(0x8a3b2a),g);rim(L,.125,A0+.5,.036,std(0xfb7185,{emissive:0x7f1d1d}),g);
  /* القرنية */
  var xa=a-a*Math.cos(A0),ya=ER*Math.sin(A0),bul=.2,cp=[];
  for(var i=-20;i<=20;i++){var s=i/20;cp.push(V3(xa-(xa+bul)*(1-s*s),ya*s,0))}
  g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cp),60,.04,8,false),std(0x93c5fd,{transparent:true,opacity:.9})));
  var dome=[];for(var j=0;j<=20;j++){var q=j/20;dome.push(new T.Vector2(Math.max(.0001,ya*q),-bul+(xa+bul)*q*q))}
  var cm=new T.Mesh(new T.LatheGeometry(dome,36,Math.PI/2,Math.PI),new T.MeshPhysicalMaterial({color:0xbfdbfe,transparent:true,opacity:.2,roughness:.05,clearcoat:1,side:T.DoubleSide,depthWrite:false}));cm.rotation.z=-Math.PI/2;g.add(cm);
  /* العدسة: تزداد تحدبًا كلما اقترب الجسم (التكيّف) */
  var th=.2+.17*Math.min(1,25/Math.max(25,o.ue));
  /* القزحية والبؤبؤ */
  var ir=new T.Mesh(new T.RingGeometry(.58,ya+.1,40,1,Math.PI/2,Math.PI),std(0x2563eb,{side:T.DoubleSide,roughness:.6}));ir.rotation.y=Math.PI/2;ir.position.x=XL-th-.05;g.add(ir);
  [1,-1].forEach(function(s){tube([V3(XL-th-.05,s*.58,0),V3(XL-th-.05,s*(ya+.1),0)],.05,std(0x3b82f6),g);
   /* الجسم الهدبي والأربطة المعلقة */
   var cb=new T.Mesh(new T.SphereGeometry(.14,14,10),std(0xb45353));cb.position.set(XL,s*(ya+.08),0);g.add(cb);
   tube([V3(XL,s*(ya+.02),0),V3(XL,s*.64,0)],.012,std(0xcbd5e1),g)});
  var lens=new T.Mesh(new T.SphereGeometry(.66,32,20),new T.MeshPhysicalMaterial({color:0x7dd3fc,transparent:true,opacity:.4,roughness:.05,clearcoat:1,emissive:0x0c4a6e,depthWrite:false}));lens.scale.set(th/.66,1,.6);lens.position.x=XL;g.add(lens);
  var lr=new T.Mesh(new T.TorusGeometry(.66,.016,8,60),std(0xbae6fd,{emissive:0x1e5f85}));lr.scale.x=th/.66;lr.position.x=XL;g.add(lr);
  /* العصب البصري */
  var nc=new T.CatmullRomCurve3([V3(L-.12,-.42,-.12),V3(L+.28,-.62,-.18),V3(L+.7,-1.05,-.22)]);g.add(new T.Mesh(new T.TubeGeometry(nc,24,.17,14,false),std(0xeab308,{roughness:.65})));
  /* الجسم المرئي: أبعد على المشهد كلما زادت المسافة */
  var ox=-2.55-2.15*Math.log(o.u/25)/Math.log(24);D.m.ox=ox;
  var ball=new T.Mesh(new T.SphereGeometry(.13,20,14),std(0x22c55e,{emissive:0x14532d}));ball.position.set(ox,0,0);g.add(ball);
  tube([V3(ox,-.1,0),V3(ox,-1.15,0)],.03,std(0x94a3b8,{metalness:.7}),g);
  var ft=new T.Mesh(new T.CylinderGeometry(.24,.28,.1,24),std(0x475569,{metalness:.6}));ft.position.set(ox,-1.18,0);g.add(ft);
  /* عدسة النظارة */
  if(o.gl){var R0=.88,pr=[],tc=o.k===1?.045:o.k===2?.17:.06,te=o.k===1?.17:o.k===2?.025:.06;
   for(var m=0;m<=14;m++){var rr=R0*m/14,h=tc+(te-tc)*(m/14)*(m/14);pr.push(new T.Vector2(Math.max(.0001,rr),h))}
   for(var n=14;n>=0;n--){var r2=R0*n/14,h2=tc+(te-tc)*(n/14)*(n/14);pr.push(new T.Vector2(Math.max(.0001,r2),-h2))}
   var col=o.k===1?0xa78bfa:o.k===2?0xfbbf24:0x94a3b8;
   var gm=new T.Mesh(new T.LatheGeometry(pr,48),new T.MeshPhysicalMaterial({color:col,transparent:true,opacity:.34,roughness:.06,clearcoat:1,side:T.DoubleSide,depthWrite:false}));gm.rotation.z=-Math.PI/2;gm.position.x=GX;g.add(gm);
   var fr=new T.Mesh(new T.TorusGeometry(R0,.04,10,56),std(col,{metalness:.5,roughness:.3}));fr.rotation.y=Math.PI/2;fr.position.x=GX;g.add(fr);
   var pf=[];for(var w=pr.length-1;w>=0;w-=1)pf.push(V3(GX+pr[w].y,pr[w].x,0));
   var pl=pf.concat(pf.slice().reverse().map(function(p){return V3(p.x,-p.y,0)}));tube(pl,.018,std(col,{emissive:col,emissiveIntensity:.5}),g)}
  /* الأشعة */
  var ym=new T.MeshBasicMaterial({color:0xfacc15}),yd=new T.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:.5}),paths=[],spot=0,hitx=L-.12;
  var af=L/2-.125,bf=ER-.125;
  [-.54,-.27,0,.27,.54].forEach(function(s){
   var y0=s*(o.u>=300?1:.15),pts=[V3(ox,y0,0)];
   if(o.gl){var line=y0+(s-y0)*(GX-ox)/(XL-ox),hg=line*(o.k===1?.72:o.k===2?1.28:1);pts.push(V3(GX,hg,0))}
   pts.push(V3(XL,s,0));
   var yAt=function(x){return s*(1-(x-XL)/(o.xf-XL))},ex=L-.12;
   for(var it=0;it<6;it++){var yy=Math.min(.95,Math.abs(yAt(ex))/bf);ex=L/2+af*Math.sqrt(1-yy*yy)}
   if(o.xf<ex-.02&&s)pts.push(V3(o.xf,0,0));
   pts.push(V3(ex,yAt(ex),0));if(!s)hitx=ex;spot=Math.max(spot,Math.abs(yAt(ex)));
   tube(pts,.017,ym,g);paths.push(pts);
   if(o.xf>ex+.06&&s){var N=Math.max(2,Math.round((o.xf-ex)/.17));for(var d=0;d<N;d++){var x1=ex+(o.xf-ex)*d/N,x2=x1+(o.xf-ex)/N*.55;tube([V3(x1,yAt(x1),0),V3(x2,yAt(x2),0)],.01,yd,g)}}});
  D.m.paths=paths;
  /* نقطة التجمع وبقعة الضوء على الشبكية */
  var fp=new T.Mesh(new T.SphereGeometry(.085,16,12),new T.MeshBasicMaterial({color:o.def<.02?0x4ade80:0xf87171}));fp.position.set(o.def<.02?hitx:o.xf,0,.02);g.add(fp);
  var sp=new T.Mesh(new T.SphereGeometry(1,20,14),new T.MeshBasicMaterial({color:o.def<.02?0x86efac:0xfef08a,transparent:true,opacity:.75,depthWrite:false}));sp.scale.set(.045,Math.max(.07,spot),Math.max(.07,spot));sp.position.set(hitx-.01,0,0);g.add(sp);
  D.m.hitx=hitx;D.m.th=th;
  var pm=new T.MeshBasicMaterial({color:0xfffbeb}),pg=new T.SphereGeometry(.042,8,6);D.m.ph=[];paths.forEach(function(){var p=new T.Mesh(pg,pm);g.add(p);D.m.ph.push(p)})}
 function photons(t){D.m.paths.forEach(function(p,i){var len=[],tot=0;for(var j=1;j<p.length;j++){var l=p[j].distanceTo(p[j-1]);len.push(l);tot+=l}
  var d=((t*2.6+i*.37)%tot);for(var k=0;k<len.length;k++){if(d<=len[k]){D.m.ph[i].position.lerpVectors(p[k],p[k+1],d/len[k]);break}d-=len[k]}})}
 function prj(x,y,z){var p=V3(x,y,z||0).project(D.cam);return[(p.x+1)/2*RW,(1-p.y)/2*RH]}
 function tag(s,x,y,col,sz){sz=sz||10;cx.font='bold '+sz+'px sans-serif';var w=cx.measureText(s).width+10;x=Math.max(w/2+2,Math.min(RW-w/2-2,x));cx.fillStyle='rgba(4,7,12,.82)';cx.beginPath();cx.roundRect(x-w/2,y-sz/2-4,w,sz+8,5);cx.fill();QT(s,x,y+sz*.36,col,sz)}
 function lead(p,lx,ly,s,col){cx.strokeStyle=col;cx.globalAlpha=.6;cx.lineWidth=1;cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(lx,ly);cx.stroke();cx.globalAlpha=1;tag(s,lx,ly,col,10)}
 S.s2_eye.f=function(v,t){
  var res=old.apply(this,arguments); /* لوحة «ما يراه الشخص» والشرح والقراءة كما هي */
  if(!window.YQ_3D_EYE||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)build(D.T);
   var tt=Math.abs(+t||0),o=optics(v);scene(v,o);photons(tt);
   var az=.1*Math.sin(tt*.35),d=8.9;D.cam.position.set(-.25+Math.sin(az)*d,1.15,Math.cos(az)*d);D.cam.lookAt(-.25,-.05,0);
   D.r.render(D.sc,D.cam);
   cx.save();cx.shadowBlur=0;cx.setLineDash([]);cx.fillStyle='#04070c';cx.fillRect(262,RH,378,24);cx.drawImage(D.r.domElement,0,0,RW,RH);
   var L=o.L,ya=ER*Math.sin(.62);
   var status=o.def<.02?'تتجمع الأشعة على الشبكية':o.inFront?'تتجمع الأشعة أمام الشبكية':'تتجمع الأشعة خلف الشبكية';
   var p=prj(-.18,-.45,0);lead(p,p[0]-30,160,'القرنية','#93c5fd');
   p=prj(XL-D.m.th-.05,-ya,0);var ix=p[0]+4;lead(p,ix,196,'القزحية','#60a5fa');
   p=prj(XL,.64,0);lead(p,p[0]+30,15,'العدسة','#7dd3fc');
   p=prj(L/2+(L/2-.1)*.62,1.12,0);lead(p,Math.min(588,p[0]+48),24,'الشبكية','#fda4af');
   p=prj(L+.55,-.92,-.2);lead(p,Math.min(598,p[0]+46),170,'العصب البصري','#fde047');
   p=prj((XL+L)/2,-ER,0);tag(status,Math.max(p[0],ix+122),Math.min(196,p[1]+8),o.def<.02?'#86efac':'#fca5a5',11);
   p=prj(D.m.ox,0,0);tag('الجسم',p[0],p[1]-20,'#86efac',10);tag('⁦'+o.u+' cm⁩',p[0],p[1]+22,'#e2e8f0',10);
   if(o.gl){p=prj(GX,-.95,0);tag(o.k===1?'عدسة مقعرة (مفرّقة)':o.k===2?'عدسة محدبة (مجمّعة)':'زجاج مستوٍ لا يغيّر الأشعة',Math.min(p[0]-16,250),196,o.k===1?'#c4b5fd':o.k===2?'#fcd34d':'#cbd5e1',10)}
   QT('3D',624,15,'#67e8f9',10);
   cx.restore();
   cx.strokeStyle='rgba(125,211,252,.35)';cx.lineWidth=1;cx.strokeRect(.5,.5,RW-1,RH-1);
  }catch(e){console.warn('3D eye fallback',e);D.fail=1;kill()}
  return res};
 S.s2_eye.__d3=1;S.s2_eye.f0=old;
})();

/* ================= 2) سرعة التفاعلات G12-CHM-23 بأسلوب JavaLab: تصادمات H⁺ مع Mg + منحنى توزيع الطاقة + V–t وجدول ================= */
(function(){
 if(!S.rate||S.rate.__jl)return;
 var old=S.rate.f,r=2.3,X0=10,BW=260,TY=46,FY=144,YT=TY+r,YB=FY-r,HR=YB-YT,S25=110,N1=100,P25=.012,EA=3,SPEED=6,
  REF=N1*S25/(HR*Math.sqrt(2*Math.PI))*P25; /* تصادمات ناجحة/ثانية عند 1 M و25 °C */
 var M={st:null,paused:false,off:0,frozen:0,step:0,last:0,hist:[],rows:[]};
 window.YQ_JL_RATE=true; /* false للرجوع للرسم القديم */
 var BX=[[282,8,19,'pause'],[304,8,19,'step'],[326,8,19,'reset']];
 var cvEl=document.getElementById('cv');
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='rate'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_RATE||!inCur())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BX.length;i++){var b=BX[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
   else if(b[3]==='step'){if(!M.paused){M.paused=true;M.frozen=M.last}M.step=1}
   else{M.st=null;M.paused=false;M.hist=[];M.rows=[]}
   e.stopPropagation();break}}},true);
 function relK(c,T){return c*Math.pow(2,(T-25)/10)}                       /* السرعة النسبية (قانون التجربة) */
 function pOK(T){return P25*Math.pow(2,(T-25)/10)*Math.sqrt(298/(T+273))} /* نسبة التصادمات الناجحة */
 function vol(k,s){return 60*(1-Math.exp(-k*.06*s))}
 /* ماكسويل–بولتزمان: المساحة بعد Ea تساوي النسبة المطلوبة */
 function erfc(x){var t=1/(1+.5*x);return t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(.37409196+t*(.09678418+t*(-.18628806+t*(.27886807+t*(-1.13520398+t*(1.48851587+t*(-.82215223+t*.17087277)))))))))}
 function frac(x){return erfc(Math.sqrt(x))+2*Math.sqrt(x/Math.PI)*Math.exp(-x)}
 function theta(T){var p=pOK(T),lo=.01,hi=30;for(var i=0;i<50;i++){var m=(lo+hi)/2;if(frac(m)>p)lo=m;else hi=m}return EA/((lo+hi)/2)}
 function dist(E,th){return 2/Math.sqrt(Math.PI)*Math.sqrt(E/th)*Math.exp(-E/th)/th}
 function init(c,T,t){var s=S25*Math.sqrt((T+273)/298),N=Math.round(N1*c),P=[];
  for(var i=0;i<N;i++)P.push({x:X0+r+Math.random()*(BW-2*r),y:YT+Math.random()*HR,vx:Q2g()*s,vy:Q2g()*s});
  return{key:c.toFixed(1)+'|'+T,c:c,T:T,k:relK(c,T),s:s,P:P,lt:t,tau:0,wait:0,run:0,hits:0,ok:0,acc:.5,fl:[],bub:[],done:false}}
 function advance(st,dt){
  if(dt<=0)return;var p=pOK(st.T),s=st.s;st.run+=dt;
  var ns=Math.max(1,Math.ceil(dt/.012)),h=dt/ns;
  for(var q=0;q<ns;q++)for(var i=0;i<st.P.length;i++){var a=st.P[i];a.x+=a.vx*h;a.y+=a.vy*h;
   if(a.x<X0+r){a.x=X0+r;a.vx=Math.abs(a.vx)}if(a.x>X0+BW-r){a.x=X0+BW-r;a.vx=-Math.abs(a.vx)}
   if(a.y<YT){a.y=YT;a.vy=Math.abs(a.vy)}
   if(a.y>YB){a.y=YB;st.hits++;st.acc+=p;a.vy=-s*Math.sqrt(-2*Math.log(1-Math.random()*.999999));a.vx=Q2g()*s; /* السطح يعيد توزيع السرعة حسب الحرارة */
    if(st.acc>=1){st.acc-=1;st.ok++;st.fl.push([a.x,0]);if(st.bub.length<60)st.bub.push([a.x,FY-6])}}}
  st.fl.forEach(function(f){f[1]+=dt});st.fl=st.fl.filter(function(f){return f[1]<.45});
  st.bub.forEach(function(b){b[1]-=38*dt});st.bub=st.bub.filter(function(b){return b[1]>TY+6});
  /* مسار التفاعل: 60 s من زمن التفاعل */
  if(st.tau<60){st.tau=Math.min(60,st.tau+dt*SPEED);var t30=Math.LN2/(.06*st.k);
   if(!st.done&&(st.tau>=t30||st.tau>=60)){st.done=true;var row={key:st.key,c:st.c,T:st.T,k:st.k,t:t30<=60?t30:null};
    M.rows=M.rows.filter(function(x){return x.key!==st.key});M.rows.push(row);if(M.rows.length>3)M.rows.shift();
    M.hist=M.hist.filter(function(x){return x.key!==st.key});M.hist.push(row);if(M.hist.length>3)M.hist.shift()}}
  else{st.wait+=dt;if(st.wait>5){st.tau=0;st.wait=0;st.done=false}}}
 function box(x,y,w,h){cx.fillStyle='#fff';cx.fillRect(x,y,w,h);cx.strokeStyle='#cbd5e1';cx.lineWidth=1;cx.strokeRect(x+.5,y+.5,w-1,h-1)}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function dot(x,y,R0,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,R0,0,7);cx.fill()}
 function L(s){return '⁦'+s+'⁩'}
 function num(x){return x>=10?x.toFixed(1):x.toFixed(2)}
 function draw(st){
  var nm0=cx.__noMat;cx.__noMat=1;
  cx.save();cx.shadowBlur=0;cx.shadowColor='transparent';cx.shadowOffsetX=0;cx.shadowOffsetY=0;cx.setLineDash([]);cx.fillStyle='#f8fafc';cx.fillRect(0,0,640,320);
  /* المشهد المكبّر */
  cx.fillStyle=st.T<35?'#eff6ff':st.T<55?'#fefce8':'#fef2f2';cx.fillRect(X0,TY,BW,FY-TY);
  st.P.forEach(function(a){dot(a.x,a.y,r,'#2563eb')});
  st.bub.forEach(function(b){cx.strokeStyle='#0891b2';cx.lineWidth=1.2;cx.beginPath();cx.arc(b[0],b[1],4.2,0,7);cx.stroke()});
  cx.fillStyle='#94a3b8';cx.fillRect(X0,FY,BW,13);for(var i=0;i<26;i++)dot(X0+5+i*10,FY+6.5,4.3,'#cbd5e1');
  cx.fillStyle='#475569';cx.fillRect(X0+BW/2-84,FY,168,13);QT('سطح Mg داخل الحمض (مكبّر)',X0+BW/2,FY+10,'#fff',9);
  st.fl.forEach(function(f){var a=1-f[1]/.45;cx.strokeStyle='rgba(220,38,38,'+a+')';cx.lineWidth=2;cx.beginPath();cx.arc(f[0],FY-2,4+f[1]*22,Math.PI,0);cx.stroke();dot(f[0],FY-2,3.4,'rgba(220,38,38,'+a+')')});
  cx.strokeStyle='#334155';cx.lineWidth=1.5;cx.strokeRect(X0,TY,BW,FY-TY+13);
  dot(30,165,2.6,'#2563eb');QT('أيون \u2066H⁺\u2069',56,168,'#334155',9);
  dot(104,165,3.4,'#dc2626');QT('تصادم ناجح',142,168,'#334155',9);
  cx.strokeStyle='#0891b2';cx.lineWidth=1.2;cx.beginPath();cx.arc(204,165,4,0,7);cx.stroke();QT('فقاعة H₂',238,168,'#334155',9);
  /* عدّاد التصادمات */
  box(10,176,260,62);
  [['كل التصادمات',String(st.hits),'#0f172a'],['الناجحة',String(st.ok),'#dc2626'],['نسبة النجاح',st.hits?L((100*st.ok/st.hits).toFixed(1)+' %'):'—','#7c3aed']].forEach(function(a,i){var x=227-i*87;QT(a[0],x,189,'#64748b',9);QT(a[1],x,205,a[2],13)});
  seg(14,212,266,212,'#e2e8f0',1);
  QT('السرعة النسبية من العدّ',205,226,'#64748b',9);QT(st.ok>=3?num(st.ok/st.run/REF):'…',130,227,'#dc2626',12);
  QT('من القانون',80,226,'#64748b',9);QT(num(st.k),32,227,'#7c3aed',12);
  /* محقن الغاز وساعة الإيقاف */
  box(10,244,260,70);var Vg=vol(st.k,st.tau),sx=24,sw=222,sy=272;
  QT('محقن الغاز',226,259,'#334155',10);QT(L('H₂ = '+Vg.toFixed(1)+' mL'),130,259,'#15803d',12);QT(L('⏱ '+st.tau.toFixed(1)+' s'),42,259,'#0f172a',11);
  cx.fillStyle='#dcfce7';cx.fillRect(sx,sy,Vg/60*sw,18);cx.strokeStyle='#334155';cx.lineWidth=1.3;cx.strokeRect(sx,sy,sw,18);
  cx.fillStyle='#64748b';cx.fillRect(sx+Vg/60*sw,sy+1,6,16);cx.fillRect(sx+Vg/60*sw+6,sy+7,Math.max(0,sw+10-Vg/60*sw),4);
  for(var m=0;m<=60;m+=5){var xx=sx+m/60*sw;seg(xx,sy+18,xx,sy+(m%10?22:25),'#334155',1);if(m%20===0)QT(String(m),xx,sy+35,'#475569',9)}
  QT('mL',256,sy+35,'#475569',9);
  /* منحنى توزيع الطاقة */
  box(278,4,354,126);var gx=296,gw=324,gB=106,gT=32,EM=5,EY=1.05,X=function(e){return gx+e/EM*gw},Y=function(f){return gB-Math.min(EY,f)/EY*(gB-gT)},th=theta(st.T),th0=theta(25);
  QT('توزيع طاقة التصادمات (رسم توضيحي)',494,21,'#0f172a',11);
  cx.fillStyle='rgba(220,38,38,.28)';cx.beginPath();cx.moveTo(X(EA),gB);for(var e=EA;e<=EM+.001;e+=.05)cx.lineTo(X(e),Y(dist(e,th)));cx.lineTo(X(EM),gB);cx.closePath();cx.fill();
  var curve=function(t0,c,w,d){cx.strokeStyle=c;cx.lineWidth=w;cx.setLineDash(d||[]);cx.beginPath();for(var e2=0;e2<=EM+.001;e2+=.04){e2?cx.lineTo(X(e2),Y(dist(e2,t0))):cx.moveTo(X(e2),Y(dist(e2,t0)))}cx.stroke();cx.setLineDash([])};
  if(st.T!==25){curve(th0,'#94a3b8',1.2,[3,3]);QT(L('25 °C'),X(1.5),40,'#94a3b8',9)}
  curve(th,'#2563eb',2);QT(L(st.T+' °C'),X(1.5),53,'#2563eb',11);
  seg(X(EA),gT-4,X(EA),gB,'#dc2626',1.6,[5,3]);QT('طاقة التنشيط Ea',X(EA)+46,40,'#b91c1c',10);
  QT('المساحة المظللة',X(4.05),64,'#b91c1c',9);QT(L((100*pOK(st.T)).toFixed(1)+' %'),X(4.05),77,'#b91c1c',11);
  seg(gx,gT-6,gx,gB,'#334155',1.2);seg(gx,gB,gx+gw+6,gB,'#334155',1.2);QT('الطاقة',455,121,'#475569',9);
  cx.save();cx.translate(289,70);cx.rotate(-Math.PI/2);QT('عدد الجسيمات',0,0,'#475569',9);cx.restore();
  /* حجم الغاز مقابل الزمن */
  box(278,136,354,106);var L0=304,R0=620,T0=158,B0=224,PX=function(s){return L0+s/60*(R0-L0)},PY=function(b){return B0-b/65*(B0-T0)};
  QT('حجم H₂ مقابل الزمن',455,149,'#0f172a',11);
  for(var a=0;a<=60;a+=10){seg(PX(a),T0,PX(a),B0,'#eef2f7',1);QT(String(a),PX(a),B0+11,'#475569',8)}
  for(var b=0;b<=60;b+=30){seg(L0,PY(b),R0,PY(b),'#e2e8f0',1);QT(String(b),L0-8,PY(b)+3,'#475569',8)}
  QT('mL',291,149,'#475569',9);QT('t (s)',612,239,'#475569',8);
  seg(L0,T0-2,L0,B0,'#334155',1.2);seg(L0,B0,R0,B0,'#334155',1.2);
  var line=function(k,to,c,w){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(var s2=0;s2<=to+.001;s2+=Math.max(.02,to/120)){s2?cx.lineTo(PX(s2),PY(vol(k,s2))):cx.moveTo(PX(0),PY(0));if(to<=0)break}cx.stroke()};
  var old3=M.hist.filter(function(x){return x.key!==st.key}).slice(-2),cols=['#a8a29e','#f59e0b'];
  old3.forEach(function(h2,i){line(h2.k,60,cols[i],1.3);cx.fillStyle=cols[i];cx.fillRect(R0-112,B0-24+i*12,10,3);QT(L(h2.c.toFixed(1)+' M , '+h2.T+' °C'),R0-55,B0-19+i*12,'#57534e',8)});
  line(st.k,st.tau,'#16a34a',2.2);dot(PX(st.tau),PY(Vg),3.6,'#15803d');
  var t30=Math.LN2/(.06*st.k);if(t30<=st.tau){seg(L0,PY(30),PX(t30),PY(30),'#7c3aed',1,[3,3]);seg(PX(t30),PY(30),PX(t30),B0,'#7c3aed',1,[3,3])}
  /* جدول البيانات */
  box(278,248,354,66);cx.fillStyle='#e2e8f0';cx.fillRect(279,249,352,16);
  var CW=[588,504,411,318];['التركيز \u2066(M)\u2069','الحرارة \u2066(°C)\u2069','زمن جمع \u206630 mL (s)\u2069','السرعة النسبية'].forEach(function(s3,c2){QT(s3,CW[c2],260,'#0f172a',9)});
  for(var rw=0;rw<3;rw++){var y2=265+rw*16,row=M.rows[rw];if(rw%2){cx.fillStyle='#f1f5f9';cx.fillRect(279,y2,352,16)}
   if(row)[row.c.toFixed(1),String(row.T),row.t==null?L('> 60'):row.t.toFixed(row.t<10?2:1),num(row.k)].forEach(function(s4,c4){QT(s4,CW[c4],y2+12,c4===3?'#7c3aed':'#0f172a',10)})}
  /* أزرار الإيقاف والخطوة والإعادة */
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(var j=0;j<3;j++){var bx=BX[j];cx.fillStyle='#e2e8f0';cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.beginPath();cx.roundRect(bx[0],bx[1],bx[2],bx[2],5);cx.fill();cx.stroke();cx.fillStyle='#0f172a';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[j],bx[0]+10,bx[1]+11);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm0}
 S.rate.f=function(v,t){
  if(!window.YQ_JL_RATE)return old.apply(this,arguments);
  try{
   var real=typeof t==='number'?t:performance.now()/1000,tt=real,c=+v.c,T=+v.T,key=c.toFixed(1)+'|'+T;
   if(M.paused){if(M.step){M.frozen+=.1;M.step=0}tt=M.frozen;M.off=real-M.frozen}else tt=real-M.off;M.last=tt;
   var st=M.st;if(!st||st.key!==key||tt<st.lt-.5||tt-st.lt>3){st=M.st=init(c,T,tt)}
   var dt=document.hidden?0:Math.min(.1,Math.max(0,tt-st.lt));st.lt=tt;
   advance(st,dt);draw(st);
   return `Mg + 2HCl → MgCl₂ + H₂. عند تركيز ${c.toFixed(1)} M وحرارة ${T} °C تكون السرعة النسبية ${st.k.toFixed(2)}؛ رفع التركيز يزيد عدد التصادمات، ورفع الحرارة 10 °C يضاعف السرعة تقريبًا.`;
  }catch(e){console.warn('JavaLab rate fallback',e);window.YQ_JL_RATE=false;return old.apply(this,arguments)}};
 S.rate.__jl=1;S.rate.f0=old;
})();

/* ===== الجولة السابعة (10 ديسمبر 2026): كشف اللهب بمشهد three.js · لوتشاتلييه بأسلوب JavaLab ===== */

/* ================= 1) كشف اللهب G8-CHM-04: موقد بنسن وسلك نيكروم ولهب ملوّن ثلاثي الأبعاد + طيف الانبعاث ================= */
(function(){
 if(!S.c_flame||S.c_flame.__d3)return;
 var old=S.c_flame.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,m:{},last:0,key:-1};
 window.YQ_3D_FLAME=true; /* اجعلها false للرجوع للرسم القديم */
 var RW=430,RH=320,FY=2.32;
 /* نفس ألوان التجربة الأصلية، مع الملح وخطوط الانبعاث الرئيسية (nm) وشدتها */
 var E=[['Li','#ef1d4c','LiCl',0xf8fafc,[[670.8,1],[610.4,.35],[460.3,.15]]],
  ['Na','#facc15','NaCl',0xf8fafc,[[589.0,1],[589.6,.9]]],
  ['K','#c084fc','KCl',0xf8fafc,[[766.5,1],[769.9,.8],[404.4,.55]]],
  ['Ca','#f97316','CaCl₂',0xf1f5f9,[[622,1],[554,.6],[422.7,.3]]],
  ['Cu','#22c55e','CuCl₂',0x5eead4,[[510.6,.8],[515.3,1],[521.8,.9],[578.2,.35]]],
  ['Ba','#a3e635','BaCl₂',0xf8fafc,[[553.5,1],[524.2,.7],[513.0,.55],[493.4,.3]]],
  ['Sr','#dc2626','SrCl₂',0xf8fafc,[[606.0,.8],[640.8,.7],[650.0,1],[460.7,.3]]]];
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D flame',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc)D.sc.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}});
  if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=null;D.m={};D.key=-1}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 function V3(x,y,z){return new D.T.Vector3(x,y,z||0)}
 function std(c,o){var p={color:c,roughness:.5};for(var q in o)p[q]=o[q];return new D.T.MeshStandardMaterial(p)}
 /* شكل اللهب: قاعدة بعرض فوهة الموقد ثم انتفاخ ثم رأس مدبب */
 function flameGeo(h,w,r0){var T=D.T,p=[];for(var i=0;i<=24;i++){var s=i/24,r=r0*(1-s)+w*Math.sin(Math.PI*Math.pow(s,.7))*Math.pow(1-s,.55);p.push(new T.Vector2(Math.max(.0001,r),s*h))}return new T.LatheGeometry(p,28)}
 function glowTex(){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);var t=new D.T.CanvasTexture(c);return t}
 function build(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k),Math.round(RH*k),false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  var sc=new T.Scene();sc.background=new T.Color(0x030508);
  var cam=new T.PerspectiveCamera(30,RW/RH,.1,60);
  sc.add(new T.HemisphereLight(0xdfeeff,0x0b1020,.55));
  var dl=new T.DirectionalLight(0xffffff,1.1);dl.position.set(4,8,6);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);var sh=dl.shadow.camera;sh.left=-5;sh.right=5;sh.top=6;sh.bottom=-2;sh.near=1;sh.far=30;sc.add(dl);
  var bench=new T.Mesh(new T.PlaneGeometry(30,30),std(0x10161f,{roughness:.8}));bench.rotation.x=-Math.PI/2;bench.receiveShadow=true;sc.add(bench);
  /* بلاطة مقاومة للحرارة */
  var tile=new T.Mesh(new T.BoxGeometry(2.2,.06,1.7),std(0x2b2f36,{roughness:.9}));tile.position.set(0,.03,0);tile.receiveShadow=true;sc.add(tile);
  /* موقد بنسن */
  var metal=std(0xb8c2cc,{metalness:.85,roughness:.28}),dark=std(0x1f2937,{metalness:.5,roughness:.45});
  var base=new T.Mesh(new T.CylinderGeometry(.55,.66,.16,40),dark);base.position.y=.14;base.castShadow=true;sc.add(base);
  var bt=new T.Mesh(new T.CylinderGeometry(.2,.55,.12,40),dark);bt.position.y=.28;bt.castShadow=true;sc.add(bt);
  var barrel=new T.Mesh(new T.CylinderGeometry(.15,.15,FY-.34,32,1,true),metal);barrel.position.y=.34+(FY-.34)/2;barrel.castShadow=true;sc.add(barrel);
  var lip=new T.Mesh(new T.TorusGeometry(.15,.02,8,32),metal);lip.rotation.x=Math.PI/2;lip.position.y=FY;sc.add(lip);
  var collar=new T.Mesh(new T.CylinderGeometry(.19,.19,.32,32),std(0x8b95a1,{metalness:.8,roughness:.35}));collar.position.y=.62;collar.castShadow=true;sc.add(collar);
  var hole=new T.Mesh(new T.CircleGeometry(.07,20),new T.MeshBasicMaterial({color:0x020304}));hole.position.set(0,.62,.192);sc.add(hole);
  var noz=new T.Mesh(new T.CylinderGeometry(.06,.06,.5,16),metal);noz.rotation.z=Math.PI/2;noz.position.set(-.42,.3,0);sc.add(noz);
  var hp=new T.CatmullRomCurve3([V3(-.65,.3,0),V3(-1.2,.22,.25),V3(-1.9,.1,.7),V3(-3,.07,1.2)]);
  var hose=new T.Mesh(new T.TubeGeometry(hp,40,.075,10,false),std(0xc2410c,{roughness:.6}));hose.castShadow=true;sc.add(hose);
  /* اللهب: مخروط داخلي أزرق + لهب ملوّن طبقات (مزج إضافي) */
  var add={transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide};
  var inner=new T.Mesh(flameGeo(.55,.05,.12),new T.MeshBasicMaterial(Object.assign({color:0x3b82f6,opacity:.75},add)));inner.position.y=FY;sc.add(inner);
  var core=new T.Mesh(flameGeo(.35,.03,.08),new T.MeshBasicMaterial(Object.assign({color:0xbfdbfe,opacity:.45},add)));core.position.y=FY;sc.add(core);
  var fl=[];[[2.1,.34,.14,.3],[1.75,.27,.13,.26],[1.4,.2,.12,.2]].forEach(function(a){var m=new T.Mesh(flameGeo(a[0],a[1],a[2]),new T.MeshBasicMaterial(Object.assign({color:0xffffff,opacity:a[3]},add)));m.position.y=FY;sc.add(m);fl.push(m)});
  var gl=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}));gl.scale.set(2.6,3.4,1);gl.position.y=FY+1.05;sc.add(gl);
  var pl=new T.PointLight(0xffffff,9,9,1.6);pl.position.set(0,FY+.8,.2);sc.add(pl);
  /* سلك النيكروم بمقبض زجاجي، والحلقة داخل اللهب */
  var hd=new T.Mesh(new T.CylinderGeometry(.055,.055,2.1,14),new T.MeshPhysicalMaterial({color:0xdbeafe,transparent:true,opacity:.55,roughness:.08,clearcoat:1}));
  var wire=new T.Mesh(new T.CylinderGeometry(.012,.012,1.1,6),std(0x9ca3af,{metalness:.9,roughness:.3}));
  var loop=new T.Mesh(new T.TorusGeometry(.085,.014,8,28),std(0xd1d5db,{metalness:.9,roughness:.3,emissive:0xff6a00,emissiveIntensity:.6}));
  var bead=new T.Mesh(new T.SphereGeometry(.05,12,10),std(0xffffff,{roughness:.6,emissive:0xffffff,emissiveIntensity:.3}));
  var arm=new T.Group();hd.position.y=1.6;wire.position.y=.03;loop.position.y=-.6;loop.rotation.y=Math.PI/2;bead.position.y=-.6;arm.add(hd);arm.add(wire);arm.add(loop);arm.add(bead);
  arm.rotation.z=.95;arm.position.set(.05,FY+.95,.05);arm.traverse(function(o){if(o.isMesh)o.castShadow=true});sc.add(arm);
  /* زجاجة ساعة فيها الملح */
  var wg=[];for(var i=0;i<=12;i++){var s=i/12;wg.push(new T.Vector2(Math.max(.0001,.55*s),.13*s*s))}
  var dish=new T.Mesh(new T.LatheGeometry(wg,36),new T.MeshPhysicalMaterial({color:0xe0f2fe,transparent:true,opacity:.35,roughness:.05,clearcoat:1,side:T.DoubleSide,depthWrite:false}));dish.position.set(-1.75,.02,.55);sc.add(dish);
  var pile=new T.Mesh(new T.SphereGeometry(.3,24,12,0,Math.PI*2,0,Math.PI/2),std(0xf8fafc,{roughness:.95}));pile.scale.y=.32;pile.position.set(-1.75,.06,.55);pile.castShadow=true;sc.add(pile);
  /* كأس صغيرة فيها HCl لتنظيف السلك */
  var bk=new T.Mesh(new T.CylinderGeometry(.32,.3,.7,32,1,true),new T.MeshPhysicalMaterial({color:0xdbeafe,transparent:true,opacity:.2,roughness:.04,clearcoat:1,side:T.DoubleSide,depthWrite:false}));bk.position.set(1.85,.35,.45);sc.add(bk);
  var lq=new T.Mesh(new T.CylinderGeometry(.29,.28,.4,32),new T.MeshPhysicalMaterial({color:0xbae6fd,transparent:true,opacity:.35,roughness:.1,depthWrite:false}));lq.position.set(1.85,.22,.45);sc.add(lq);
  var brim=new T.Mesh(new T.TorusGeometry(.32,.012,6,32),std(0xe0f2fe,{transparent:true,opacity:.7}));brim.rotation.x=Math.PI/2;brim.position.set(1.85,.7,.45);sc.add(brim);
  D.m={fl:fl,inner:inner,core:core,gl:gl,pl:pl,arm:arm,pile:pile,bead:bead,loop:loop};
  D.r=r;D.sc=sc;D.cam=cam}
 function setEl(e){if(D.key===e)return;D.key=e;var T=D.T,c=new T.Color(E[e][1]);
  var w=new T.Color(0xffffff);
  D.m.fl.forEach(function(m,i){m.material.color.copy(c).lerp(w,i===2?.12:0)});
  D.m.gl.material.color.copy(c);D.m.pl.color.copy(c);
  D.m.pile.material.color.set(E[e][3]);D.m.bead.material.color.set(E[e][3]);D.m.bead.material.emissive.copy(c)}
 function prj(x,y,z){var p=V3(x,y,z||0).project(D.cam);return[(p.x+1)/2*RW,(1-p.y)/2*RH]}
 function tag(s,x,y,col,sz){sz=sz||10;cx.font='bold '+sz+'px sans-serif';var w=cx.measureText((window.YQtr||String)(s)).width+12;x=Math.max(w/2+3,Math.min(RW-w/2-3,x));cx.fillStyle='rgba(3,5,8,.82)';cx.beginPath();cx.roundRect(x-w/2,y-sz/2-4,w,sz+9,6);cx.fill();QT(s,x,y+sz*.36,col,sz)}
 function lead(p,lx,ly,s,col){cx.strokeStyle=col;cx.globalAlpha=.55;cx.lineWidth=1;cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(lx,ly);cx.stroke();cx.globalAlpha=1;tag(s,lx,ly,col,10)}
 /* لون الطول الموجي (nm) */
 function wl(n){var r=0,g=0,b=0;if(n<440){r=-(n-440)/60;b=1}else if(n<490){g=(n-440)/50;b=1}else if(n<510){g=1;b=-(n-510)/20}else if(n<580){r=(n-510)/70;g=1}else if(n<645){r=1;g=-(n-645)/65}else r=1;
  var f=n<420?.3+.7*(n-380)/40:n>700?.3+.7*(780-n)/80:1;f=Math.max(.15,f);return 'rgb('+Math.round(255*Math.pow(r*f,.8))+','+Math.round(255*Math.pow(g*f,.8))+','+Math.round(255*Math.pow(b*f,.8))+')'}
 function spectrum(e){var x0=440,y0=190,w=185,h=118,sx=452,sw=161,sy=y0+30,X=function(n){return sx+(n-380)/400*sw};
  Qpanel(x0,y0,w,h,'طيف الانبعاث (مطياف)');
  cx.fillStyle='#000';cx.fillRect(sx,sy,sw,34);
  /* طيف مستمر باهت للمقارنة في الأعلى */
  for(var n=380;n<780;n+=2){cx.fillStyle=wl(n);cx.globalAlpha=.35;cx.fillRect(X(n),sy,sw/200+.5,8)}cx.globalAlpha=1;
  E[e][4].forEach(function(L){cx.fillStyle=wl(L[0]);cx.globalAlpha=.35+.65*L[1];cx.fillRect(X(L[0])-1.2,sy+10,2.4,24);cx.globalAlpha=1});
  cx.strokeStyle='#64748b';cx.lineWidth=1;cx.strokeRect(sx+.5,sy+.5,sw-1,33);
  for(var m=400;m<=750;m+=50){var xx=X(m);cx.strokeStyle='#94a3b8';cx.beginPath();cx.moveTo(xx,sy+34);cx.lineTo(xx,sy+(m%100?37:40));cx.stroke();if(m%100===0)QT(String(m),xx,sy+50,'#94a3b8',8)}
  QT('nm',sx+sw-4,sy+50,'#94a3b8',8);
  var top=E[e][4].slice().sort(function(a,b){return b[1]-a[1]})[0];
  QT((window.YQtr||String)('أقوى خط:')+' ⁦'+top[0].toFixed(1)+' nm⁩',x0+w/2,sy+66,wl(top[0]),10);
  QT('لكل عنصر خطوط خاصة به كالبصمة',x0+w/2,sy+82,'#cbd5e1',9)}
 S.c_flame.f=function(v,t){
  var res=old.apply(this,arguments); /* لوحة «كشف اللهب» والقراءة كما هي */
  if(!window.YQ_3D_FLAME||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)build(D.T);
   var e=Math.max(0,Math.min(6,v.e|0)),tt=Math.abs(+t||0);setEl(e);
   /* وميض اللهب */
   D.m.fl.forEach(function(m,i){var f=1+.07*Math.sin(tt*11+i*2.1)+.04*Math.sin(tt*23+i);m.scale.set(1+.04*Math.sin(tt*17+i),f,1+.04*Math.cos(tt*15+i));m.rotation.y=tt*.6*(i%2?1:-1)});
   D.m.inner.scale.y=1+.03*Math.sin(tt*19);D.m.gl.material.opacity=.5+.08*Math.sin(tt*13);D.m.pl.intensity=8+1.2*Math.sin(tt*14);
   D.m.arm.position.y=FY+.95+.02*Math.sin(tt*1.3);
   var a=.2*Math.sin(tt*.3),R0=9.4;D.cam.position.set(Math.sin(a)*R0,3.1,Math.cos(a)*R0);D.cam.lookAt(0,2.05,0);
   D.r.render(D.sc,D.cam);
   cx.save();cx.shadowBlur=0;cx.setLineDash([]);cx.beginPath();cx.rect(0,0,RW,RH);cx.clip();cx.drawImage(D.r.domElement,0,0,RW,RH);
   var p=prj(.2,1.2,.15);lead(p,p[0]+70,p[1]+40,'موقد بنسن','#cbd5e1');
   p=prj(0,.62,.19);lead(p,p[0]-70,p[1]+12,'فتحة الهواء','#94a3b8');
   p=prj(.12,FY+.2,0);lead(p,p[0]-84,p[1]+4,'المخروط الداخلي الأزرق','#93c5fd');
   var lp=prj(.05+Math.sin(.95)*.6,FY+.95-Math.cos(.95)*.6,.05),hp=prj(.05-Math.sin(.95)*1.6,FY+.95+Math.cos(.95)*1.6,.05);
   var mp=prj(.05-Math.sin(.95)*.55,FY+.95+Math.cos(.95)*.55,.05);lead(mp,Math.max(70,mp[0]-60),Math.max(58,mp[1]+26),'سلك نيكروم نظيف','#e5e7eb');
   p=prj(-1.75,.15,.55);tag((window.YQtr||String)('عينة:')+' ⁦'+E[e][2]+'⁩',p[0],Math.min(304,p[1]+22),'#f8fafc',10);
   p=prj(1.85,.75,.45);tag('⁦HCl⁩ لتنظيف السلك',p[0],p[1]-14,'#bae6fd',9);
   var fp=prj(0,FY+1.9,0);tag('لون اللهب',fp[0],Math.max(14,fp[1]-6),E[e][1],11);
   QT('3D',414,15,'#67e8f9',10);
   cx.restore();
   cx.strokeStyle='rgba(125,211,252,.3)';cx.lineWidth=1;cx.strokeRect(.5,.5,RW-1,RH-1);
   spectrum(e);
  }catch(err){console.warn('3D flame fallback',err);D.fail=1;kill()}
  return res};
 S.c_flame.__d3=1;S.c_flame.f0=old;
})();

/* ================= 2) لوتشاتلييه G12-CHM-12 بأسلوب JavaLab: جسيمات تتفاعل بالاتجاهين + منحنى التركيز–الزمن + Q و K ================= */
(function(){
 if(!S.lech||S.lech.__jl)return;
 var old=S.lech.f;
 window.YQ_JL_LECH=true; /* false للرجوع للرسم القديم */
 /* قيم توضيحية: الوعاء 1 L عند الضغط 1، وثابت الاتزان عند درجة المرجع، وΔH الحقيقية (kJ) */
 var RX=[
  {eq:'N₂O₄ ⇌ 2NO₂',sp:[['N₂O₄',-1,1,'#94a3b8'],['NO₂',2,0,'#b45309']],K0:.5,dH:57.2,T0:25,sc:14,tint:[180,83,9,1],dn:1},
  {eq:'N₂ + 3H₂ ⇌ 2NH₃',sp:[['N₂',-1,1,'#2563eb'],['H₂',-3,3,'#94a3b8'],['NH₃',2,0,'#7c3aed']],K0:.3,dH:-92.4,T0:450,sc:7,tint:null,dn:-2},
  {eq:'H₂ + I₂ ⇌ 2HI',sp:[['H₂',-1,1,'#94a3b8'],['I₂',-1,1,'#7e22ce'],['HI',2,0,'#db2777']],K0:50,dH:-9.5,T0:450,sc:12,tint:[126,34,206,0],dn:0}];
 var TS=2,TEND=14,TAU=1.6,BX0=14,BY0=84,BW0=226,BH=98,PR=3.2;
 var M={st:null,paused:false,off:0,frozen:0,step:0,last:0};
 var BX=[[562,8,19,'pause'],[584,8,19,'step'],[606,8,19,'reset']];
 var cvEl=document.getElementById('cv');
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='lech'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_LECH||!inCur())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BX.length;i++){var b=BX[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
   else if(b[3]==='step'){if(!M.paused){M.paused=true;M.frozen=M.last}M.step=1}
   else{M.st=null;M.paused=false}
   e.stopPropagation();break}}},true);
 function rnd(){return Math.random()}
 function gs(){var u=1-rnd(),v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)}
 function Kof(X,T){return X.K0*Math.exp(-X.dH*1000/8.314*(1/(T+273.15)-1/(X.T0+273.15)))} /* فانت هوف */
 function amounts(X,n0,xi){return X.sp.map(function(s,i){return n0[i]+s[1]*xi})}
 function Q(X,n,V){var q=1;X.sp.forEach(function(s,i){q*=Math.pow(Math.max(1e-12,n[i]/V),s[1])});return q}
 function bounds(X,n0){var lo=-1e9,hi=1e9;X.sp.forEach(function(s,i){var b=-n0[i]/s[1];if(s[1]<0)hi=Math.min(hi,b);else lo=Math.max(lo,b)});return[lo,hi]}
 function solve(X,n0,V,K){var b=bounds(X,n0),lo=b[0],hi=b[1],lk=Math.log(K);for(var i=0;i<80;i++){var m=(lo+hi)/2;if(Math.log(Q(X,amounts(X,n0,m),V))<lk)lo=m;else hi=m}return(lo+hi)/2}
 function Rprod(X,n,V){var r=1;X.sp.forEach(function(s,i){if(s[1]<0)r*=Math.pow(Math.max(0,n[i]/V),-s[1])});return r}
 function dlnQ(X,n){var d=0;X.sp.forEach(function(s,i){d+=s[1]*s[1]/Math.max(1e-9,n[i])});return d}
 function init(v,tt){
  var X=RX[v.rx|0],T1=X.T0+(+v.dT),V1=1/(+v.P),ref=X.sp.map(function(s){return s[2]});
  var xr=solve(X,ref,1,X.K0),nRef=amounts(X,ref,xr),add=X.sp.map(function(){return 0});
  add[0]=+v.aR;add[X.sp.length-1]=+v.aP;
  var n1=nRef.map(function(n,i){return n+add[i]}),K1=Kof(X,T1),xe=solve(X,n1,V1,K1),ne=amounts(X,n1,xe);
  var kf=1/(TAU*V1*Rprod(X,ne,V1)*Math.max(1e-6,dlnQ(X,ne)));
  var cmax=0;[[nRef,1],[n1,V1],[ne,V1]].forEach(function(a){a[0].forEach(function(n){cmax=Math.max(cmax,n/a[1])})});
  var st={key:[v.rx|0,v.dT,v.P,v.aR,v.aP].join('|'),X:X,T1:T1,V1:V1,nRef:nRef,n1:n1,ne:ne,K0:X.K0,K1:K1,kf:kf,xi:0,xe:xe,phase:0,lt:tt,run:0,
   cmax:cmax*1.15||1,hist:[],P:[],fl:[],ev:0,ex:0,pw:BW0,stress:add[0]>0||add[add.length-1]>0||+v.dT!==0||+v.P!==1,done:false};
  st.Q1=Q(X,n1,V1);
  /* الجسيمات للحالة المرجعية */
  st.base=nRef.map(function(n){return Math.round(n*X.sc)});
  st.base.forEach(function(c,i){for(var j=0;j<c;j++)spawn(st,i,BX0+PR+rnd()*(BW0-2*PR),BY0+PR+rnd()*(BH-2*PR))});
  return st}
 function spd(T){return 70*Math.sqrt((T+273)/298)}
 function spawn(st,i,x,y){var s=spd(st.phase?st.T1:st.X.T0)*(.7+.3*rnd());st.P.push({s:i,x:x,y:y,vx:gs()*s*.7,vy:gs()*s*.7})}
 function counts(st){var c=st.X.sp.map(function(){return 0});st.P.forEach(function(p){c[p.s]++});return c}
 function react(st,dir){ /* dir=+1 أمامي، -1 عكسي: تختفي جسيمات طرف وتظهر جسيمات الطرف الآخر في الموضع نفسه */
  var X=st.X,from=[],to=[];X.sp.forEach(function(s,i){var k=s[1]*dir;if(k<0)from.push([i,-k]);else if(k>0)to.push([i,k])});
  var c=counts(st);for(var a=0;a<from.length;a++)if(c[from[a][0]]<from[a][1])return false;
  var picked=[],seed=null;
  from.forEach(function(f){var pool=st.P.filter(function(p){return p.s===f[0]&&picked.indexOf(p)<0});
   if(seed)pool.sort(function(p,q){return(Math.pow(p.x-seed.x,2)+Math.pow(p.y-seed.y,2))-(Math.pow(q.x-seed.x,2)+Math.pow(q.y-seed.y,2))});else pool.sort(function(){return rnd()-.5});
   for(var j=0;j<f[1];j++){picked.push(pool[j]);if(!seed)seed=pool[j]}});
  var cx0=0,cy0=0;picked.forEach(function(p){cx0+=p.x;cy0+=p.y});cx0/=picked.length;cy0/=picked.length;
  st.P=st.P.filter(function(p){return picked.indexOf(p)<0});
  to.forEach(function(t){for(var j=0;j<t[1];j++)spawn(st,t[0],cx0+gs()*3,cy0+gs()*3)});
  st.fl.push([cx0,cy0,0,dir]);return true}
 function advance(st,dt){
  if(dt<=0)return;var X=st.X;st.run+=dt;
  if(!st.phase&&st.run>=TS){st.phase=1;
   /* لحظة التغيير: يُضاف المتفاعل/الناتج من الأعلى ويتحرك المكبس */
   var nb=st.n1.map(function(n){return Math.round(n*X.sc)}),c=counts(st);
   nb.forEach(function(b,i){for(var j=c[i];j<b;j++)spawn(st,i,BX0+PR+rnd()*(BW0*st.V1-2*PR),BY0+PR+rnd()*12)});
   st.base=nb;st.ev=0;
   var s=spd(st.T1);st.P.forEach(function(p){var f=s/spd(X.T0);p.vx*=f;p.vy*=f})}
  if(st.phase){
   /* معادلة السرعة: dξ/dt = V·kf·[متفاعلات](1 − Q/K) دون تجاوز موضع الاتزان */
   var ns=8,h=dt/ns;for(var q=0;q<ns;q++){var n=amounts(X,st.n1,st.xi),r=st.V1*st.kf*Rprod(X,n,st.V1)*(1-Q(X,n,st.V1)/st.K1),nx=st.xi+r*h;
    if((nx-st.xe)*(st.xi-st.xe)<=0)nx=st.xe;st.xi=nx}
   if(!st.done&&Math.abs(st.xi-st.xe)<=Math.max(1e-4,Math.abs(st.xe)*.01))st.done=true}
  /* عدد الجسيمات يتبع ξ تمامًا، مع تفاعلات متعاكسة متساوية تظهر الاتزان الديناميكي */
  var tgt=Math.round(st.xi*X.sc);
  for(var g=0;g<6&&st.ev!==tgt;g++){var d=tgt>st.ev?1:-1;if(react(st,d))st.ev+=d;else break}
  st.ex+=dt*1.6;if(st.ex>=1){st.ex-=1;if(react(st,1))react(st,-1)}
  /* المكبس */
  var pw=BW0*(st.phase?st.V1:1);st.pw+=(pw-st.pw)*Math.min(1,dt*6);
  var V=st.phase?st.V1:1,T=st.phase?st.T1:X.T0,sp=spd(T);
  var nsub=Math.max(1,Math.ceil(dt/.012)),hh=dt/nsub;
  for(var k=0;k<nsub;k++)st.P.forEach(function(p){p.x+=p.vx*hh;p.y+=p.vy*hh;
   if(p.x<BX0+PR){p.x=BX0+PR;p.vx=Math.abs(p.vx)}if(p.x>BX0+st.pw-PR){p.x=BX0+st.pw-PR;p.vx=-Math.abs(p.vx)}
   if(p.y<BY0+PR){p.y=BY0+PR;p.vy=Math.abs(p.vy)}if(p.y>BY0+BH-PR){p.y=BY0+BH-PR;p.vy=-Math.abs(p.vy)}});
  st.P.forEach(function(p){var v2=Math.hypot(p.vx,p.vy);if(v2>sp*2.2){p.vx*=sp*2.2/v2;p.vy*=sp*2.2/v2}});
  st.fl.forEach(function(f){f[2]+=dt});st.fl=st.fl.filter(function(f){return f[2]<.5});
  /* سجل التركيز–الزمن */
  var nn=st.phase?amounts(X,st.n1,st.xi):st.nRef;
  if(st.run<=TEND&&(!st.hist.length||st.run-st.hist[st.hist.length-1][0]>=.05))st.hist.push([st.run,nn.map(function(a){return a/V})]);
  if(st.run>TEND+6)M.st=null}
 function box(x,y,w,h){cx.fillStyle='#fff';cx.fillRect(x,y,w,h);cx.strokeStyle='#cbd5e1';cx.lineWidth=1;cx.strokeRect(x+.5,y+.5,w-1,h-1)}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function dot(x,y,R0,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,R0,0,7);cx.fill()}
 function L(s){return '⁦'+s+'⁩'}
 function fmt(x){var a=Math.abs(x);return a===0?'0':a>=1e4||a<.01?x.toExponential(2):a>=100?x.toFixed(0):a>=10?x.toFixed(1):x.toFixed(2)}
 /* شكل الجزيء بحسب نوعه */
 function mol(p,X){var s=X.sp[p.s],n=s[0],c=s[3],x=p.x,y=p.y;
  if(n==='NO₂'){dot(x,y,3.4,c)}
  else if(n==='N₂O₄'){dot(x-2.2,y,2.8,c);dot(x+2.2,y,2.8,c)}
  else if(n==='N₂'||n==='I₂'){dot(x-2.1,y,2.6,c);dot(x+2.1,y,2.6,c)}
  else if(n==='H₂'){dot(x-1.5,y,1.8,c);dot(x+1.5,y,1.8,c)}
  else if(n==='NH₃'){dot(x,y,3,c);dot(x-3,y+2.2,1.5,'#cbd5e1');dot(x+3,y+2.2,1.5,'#cbd5e1');dot(x,y-3.4,1.5,'#cbd5e1')}
  else if(n==='HI'){dot(x+1.2,y,3,c);dot(x-2.6,y,1.6,'#cbd5e1')}}
 function draw(st){
  var X=st.X,V=st.phase?st.V1:1,T=st.phase?st.T1:X.T0,nn=st.phase?amounts(X,st.n1,st.xi):st.nRef,K=st.phase?st.K1:st.K0,q=Q(X,nn,V);
  var nm0=cx.__noMat;cx.__noMat=1;
  cx.save();cx.shadowBlur=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#f8fafc';cx.fillRect(0,0,640,320);
  /* المعادلة وحالة التجربة */
  QT(X.eq,130,52,'#0f172a',14);
  QT(L('ΔH = '+(X.dH>0?'+':'')+X.dH+' kJ'),44,68,X.dH>0?'#dc2626':'#2563eb',10);QT(X.dH>0?'ماص للحرارة':'طارد للحرارة',112,68,X.dH>0?'#dc2626':'#2563eb',9);
  var ph=!st.stress?'اتزان ديناميكي':!st.phase?'قبل التغيير: اتزان':st.done?'اتزان جديد':'بعد التغيير: يعود النظام للاتزان';
  QT(ph,204,68,st.done||!st.phase?'#15803d':'#b45309',10);
  /* الوعاء والمكبس */
  var tc=X.tint,cw=st.pw;
  cx.fillStyle='#fff';cx.fillRect(BX0,BY0,BW0+16,BH);
  if(tc){var ci=tc[3],a=Math.min(.45,(nn[ci]/V)*(ci?0.25:.32));cx.fillStyle='rgba('+tc[0]+','+tc[1]+','+tc[2]+','+a.toFixed(3)+')';cx.fillRect(BX0,BY0,cw,BH)}
  st.P.forEach(function(p){mol(p,X)});
  st.fl.forEach(function(f){var a=1-f[2]/.5;cx.strokeStyle=f[3]>0?'rgba(22,163,74,'+a+')':'rgba(220,38,38,'+a+')';cx.lineWidth=1.5;cx.beginPath();cx.arc(f[0],f[1],5+f[2]*16,0,7);cx.stroke()});
  cx.strokeStyle='#334155';cx.lineWidth=2;cx.beginPath();cx.moveTo(BX0+BW0+16,BY0);cx.lineTo(BX0,BY0);cx.lineTo(BX0,BY0+BH);cx.lineTo(BX0+BW0+16,BY0+BH);cx.stroke();
  cx.fillStyle='#64748b';cx.fillRect(BX0+cw,BY0+1,7,BH-2);cx.fillRect(BX0+cw+7,BY0+BH/2-3,Math.max(0,BW0+12-cw),6);
  /* مسطرة الحجم */
  for(var m=0;m<=4;m++){var xx=BX0+BW0*m/4;seg(xx,BY0+BH,xx,BY0+BH+(m%2?4:6),'#334155',1);QT(L((m/4).toFixed(2)),xx,BY0+BH+15,'#475569',8)}
  QT(L('V = '+V.toFixed(2)+' L'),BX0+BW0-20,BY0-5,'#334155',10);QT(L('P × '+(+(1/V).toFixed(2))),BX0+30,BY0-5,'#334155',10);QT(L('T = '+T.toFixed(0)+' °C'),BX0+118,BY0-5,'#b91c1c',10);
  /* مصدر الحرارة/التبريد ومقياس الحرارة */
  var dT=st.phase?T-X.T0:0;
  if(dT>0){for(var i=0;i<5;i++){var fx=BX0+30+i*48,hh=8+Math.min(10,dT/10)*(1+.2*Math.sin(st.run*12+i));cx.fillStyle='rgba(249,115,22,.85)';cx.beginPath();cx.moveTo(fx-5,BY0+BH+34);cx.quadraticCurveTo(fx-4,BY0+BH+34-hh*.6,fx,BY0+BH+34-hh);cx.quadraticCurveTo(fx+4,BY0+BH+34-hh*.6,fx+5,BY0+BH+34);cx.fill()}QT('تسخين',BX0+BW0/2,BY0+BH+46,'#c2410c',9)}
  else if(dT<0){for(var j=0;j<6;j++){cx.fillStyle='#bae6fd';cx.strokeStyle='#38bdf8';cx.lineWidth=1;cx.beginPath();cx.rect(BX0+22+j*40,BY0+BH+22,12,10);cx.fill();cx.stroke()}QT('تبريد (ثلج)',BX0+BW0/2,BY0+BH+46,'#0369a1',9)}
  cx.fillStyle='#fee2e2';cx.fillRect(BX0+BW0+22,BY0+8,8,BH-16);var tf=Math.max(0,Math.min(1,(T-(X.T0-110))/220));cx.fillStyle='#dc2626';cx.fillRect(BX0+BW0+23,BY0+BH-8-(BH-16)*tf,6,(BH-16)*tf);dot(BX0+BW0+26,BY0+BH-4,5,'#dc2626');
  /* مفتاح الجزيئات */
  X.sp.forEach(function(s,i){var kx=24+i*84,ky=241;mol({s:i,x:kx,y:ky},X);QT(s[0],kx+26,ky+4,'#334155',10)});
  /* Q و K والاتجاه */
  box(10,250,262,64);
  QT('ثابت الاتزان Kc',214,266,'#64748b',9);QT(fmt(K),214,282,'#7c3aed',13);
  QT('حاصل التفاعل Qc',130,266,'#64748b',9);QT(fmt(q),130,282,'#0f172a',13);
  var dir=!st.phase||Math.abs(Math.log(q/K))<.01?'Qc = Kc : الاتزان قائم':q<K?'Qc < Kc : يسير التفاعل الأمامي ⟶':'Qc > Kc : ⟵ يسير التفاعل العكسي';
  QT(dir,141,302,!st.phase||Math.abs(Math.log(q/K))<.01?'#15803d':q<K?'#16a34a':'#dc2626',10);
  /* سرعتا التفاعل */
  var rf=st.V1*st.kf*Rprod(X,nn,V),rr=rf*q/K,mx=Math.max(rf,rr,1e-12);
  QT('السرعة',48,266,'#64748b',9);
  [['أمامي',rf,'#16a34a'],['عكسي',rr,'#dc2626']].forEach(function(b,i){var y=274+i*14;cx.fillStyle='#f1f5f9';cx.fillRect(14,y,44,9);cx.fillStyle=b[2];cx.fillRect(14,y,44*b[1]/mx,9);QT(b[0],76,y+8,b[2],8)});
  /* منحنى التركيز مقابل الزمن */
  box(278,4,354,178);var L0=306,R0=620,T0=30,B0=156,PX=function(s){return L0+s/TEND*(R0-L0)},PY=function(c){return B0-c/st.cmax*(B0-T0)};
  QT('التركيز مقابل الزمن',455,19,'#0f172a',11);
  for(var a2=0;a2<=TEND;a2+=2){seg(PX(a2),T0,PX(a2),B0,'#eef2f7',1);QT(String(a2),PX(a2),B0+11,'#475569',8)}
  var stepc=st.cmax>4?1:st.cmax>2?.5:st.cmax>.8?.25:.1;for(var c2=0;c2<=st.cmax;c2+=stepc){seg(L0,PY(c2),R0,PY(c2),'#e2e8f0',1);QT(+c2.toFixed(2)+'',L0-12,PY(c2)+3,'#475569',8)}
  QT('mol/L',296,30-6,'#475569',8);QT('t (s)',606,B0+21,'#475569',8);
  seg(L0,T0-2,L0,B0,'#334155',1.2);seg(L0,B0,R0,B0,'#334155',1.2);
  if(st.stress){seg(PX(TS),T0,PX(TS),B0,'#f59e0b',1.2,[4,3]);QT('لحظة التغيير',PX(TS)+30,T0+8,'#b45309',9)}
  X.sp.forEach(function(s,i){var c=s[3]==='#94a3b8'?'#475569':s[3];cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();
   st.hist.forEach(function(hp,k){var x=PX(hp[0]),y=PY(hp[1][i]);k?cx.lineTo(x,y):cx.moveTo(x,y)});cx.stroke();
   var last=st.hist[st.hist.length-1];if(last){QT(s[0],Math.min(R0-6,PX(last[0])+14),PY(last[1][i])-4,c,9)}});
  /* جدول البيانات */
  box(278,188,354,126);cx.fillStyle='#e2e8f0';cx.fillRect(279,189,352,16);
  var CW=document.documentElement.lang==='en'?[316,398,490,586]:[594,512,420,324];['المادة','قبل التغيير','بعد التغيير مباشرة','الاتزان الجديد'].forEach(function(s3,c3){QT(s3,CW[c3],201,'#0f172a',9)});
  X.sp.forEach(function(s,i){var y2=205+i*18;if(i%2){cx.fillStyle='#f8fafc';cx.fillRect(279,y2,352,18)}
   QT(s[0],CW[0],y2+13,s[3]==='#94a3b8'?'#475569':s[3],10);
   QT(fmt(st.nRef[i]),CW[1],y2+13,'#0f172a',10);
   QT(st.phase?fmt(st.n1[i]/st.V1):'…',CW[2],y2+13,'#0f172a',10);
   QT(st.done?fmt(st.ne[i]/st.V1):'…',CW[3],y2+13,'#7c3aed',10)});
  var yk=205+X.sp.length*18;seg(282,yk+2,628,yk+2,'#e2e8f0',1);
  QT('التراكيز بوحدة mol/L (قيم توضيحية)',455,yk+16,'#64748b',8.5);
  QT('Kc: '+L(fmt(st.K0)+' → '+fmt(st.K1)),455,yk+31,'#7c3aed',9);
  /* الأزرار */
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(var b2=0;b2<3;b2++){var bx=BX[b2];cx.fillStyle='#e2e8f0';cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.beginPath();cx.roundRect(bx[0],bx[1],bx[2],bx[2],5);cx.fill();cx.stroke();cx.fillStyle='#0f172a';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[b2],bx[0]+10,bx[1]+11);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm0;
  return dir}
 S.lech.f=function(v,t){
  if(!window.YQ_JL_LECH)return old.apply(this,arguments);
  try{
   var real=typeof t==='number'?t:performance.now()/1000,tt;
   if(M.paused){if(M.step){M.frozen+=.1;M.step=0}tt=M.frozen;M.off=real-M.frozen}else tt=real-M.off;M.last=tt;
   var key=[v.rx|0,v.dT,v.P,v.aR,v.aP].join('|'),st=M.st;
   if(!st||st.key!==key||tt<st.lt-.5||tt-st.lt>3)st=M.st=init(v,tt);
   var dt=document.hidden?0:Math.min(.1,Math.max(0,tt-st.lt));st.lt=tt;
   advance(st,dt);if(!M.st)st=M.st=init(v,tt);draw(st);
   var X=st.X,sh=st.Q1<st.K1*.99?1:st.Q1>st.K1*1.01?-1:0,
    d=sh>0?'يتجه الاتزان نحو النواتج ⟶':sh<0?'⟵ يتجه الاتزان نحو المتفاعلات':'الاتزان دون انزياح يُذكر';
   return `${X.eq} (${X.dH>0?'ماص للحرارة (ΔH > 0)':'طارد للحرارة (ΔH < 0)'}): ${d}. بعد التغيير مباشرة Qc = ${fmt(st.Q1)} و Kc = ${fmt(st.K1)}. يعاكس النظام المتزن أي تغيير يطرأ عليه: رفع الحرارة يفضّل الاتجاه الماص، وزيادة الضغط تفضّل الجهة الأقل عددًا من مولات الغاز، وإضافة متفاعل تزيح الاتزان نحو النواتج.`;
  }catch(e){console.warn('JavaLab lech fallback',e);window.YQ_JL_LECH=false;return old.apply(this,arguments)}};
 S.lech.__jl=1;S.lech.f0=old;
})();


/* ===== الجولة الثامنة (13 ديسمبر 2026): المجال المغناطيسي بمشهد three.js · تسامي اليود بأسلوب JavaLab ===== */

/* ================= 1) G12-PHY-21: سلك مستقيم / ملف دائري / ملف لولبي — خطوط مجال محسوبة وبوصلات واتجاه التيار ================= */
(function(){
 if(!S.g12_bsource||S.g12_bsource.__d3)return;
 var old=S.g12_bsource.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,g:null,dots:[],probe:null,path:null,info:null,key:'',last:0};
 window.YQ_3D_BSOURCE=true; /* اجعلها false للرجوع للرسم القديم */
 var RW=394,RH=320;
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D bsource',e)})}catch(e){D.fail=1;D.loading=0}}
 function drop(o){o.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material)q.material.dispose()})}
 function kill(){try{if(D.sc)drop(D.sc);if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=D.g=null;D.dots=[];D.key=''}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 function V(x,y,z){return new D.T.Vector3(x,y,z)}
 function std(c,o){var p={color:c,roughness:.5};for(var q in o)p[q]=o[q];return new D.T.MeshStandardMaterial(p)}
 function mesh(g,m,x,y,z){var o=new D.T.Mesh(g,m);o.position.set(x||0,y||0,z||0);return o}
 function init(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k),Math.round(RH*k),false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
  var sc=new T.Scene();sc.background=new T.Color(0x030508);
  sc.add(new T.HemisphereLight(0xe6f2ff,0x10182a,.95));
  var dl=new T.DirectionalLight(0xffffff,1.5);dl.position.set(3,8,5);sc.add(dl);
  var dl2=new T.DirectionalLight(0x93c5fd,.5);dl2.position.set(-6,3,-4);sc.add(dl2);
  var cam=new T.PerspectiveCamera(32,RW/RH,.1,80);
  D.r=r;D.sc=sc;D.cam=cam}
 /* مجال مجموعة حلقات محورها x (قانون بيو–سافار بالتجزئة) في المستوى y=0 */
 function ringSegs(xs,R){var s=[],n=28;xs.forEach(function(x0){for(var i=0;i<n;i++){var a=i/n*6.2832,b=(i+1)/n*6.2832,m=(a+b)/2;
   s.push([x0,R*Math.cos(m),R*Math.sin(m),0,R*(Math.cos(b)-Math.cos(a)),R*(Math.sin(b)-Math.sin(a))])}});return s}
 function field(S_,x,z){var bx=0,bz=0;for(var i=0;i<S_.length;i++){var s=S_[i],rx=x-s[0],ry=-s[1],rz=z-s[2],d2=rx*rx+ry*ry+rz*rz+.004,k=1/(d2*Math.sqrt(d2));
   bx+=(s[4]*rz-s[5]*ry)*k;bz+=(s[3]*ry-s[4]*rx)*k}return[bx,bz]}
 function trace(S_,z0){var p=[[0,z0]],x=0,z=z0,h=.07;for(var i=0;i<260;i++){var b=field(S_,x,z),m=Math.hypot(b[0],b[1])||1,mx=x+b[0]/m*h/2,mz=z+b[1]/m*h/2,b2=field(S_,mx,mz),m2=Math.hypot(b2[0],b2[1])||1,nx=x+b2[0]/m2*h,nz=z+b2[1]/m2*h;
   if(nx<=0&&i>4){p.push([0,nz]);break}x=nx;z=nz;if(Math.abs(x)>3.6||z>2.35){break}p.push([x,z])}
  /* النصف الآخر بالتناظر: من x سالبة إلى موجبة */
  var full=[];for(var j=p.length-1;j>0;j--)full.push([-p[j][0],p[j][1]]);return full.concat(p)}
 function tube(pts,rad,mat){var c=new D.T.CatmullRomCurve3(pts);return mesh(new D.T.TubeGeometry(c,Math.min(150,pts.length*2),rad,5,false),mat)}
 function cone(at,dir,col,sz){var m=mesh(new D.T.ConeGeometry(sz||.07,(sz||.07)*2.6,10),new D.T.MeshBasicMaterial({color:col}));m.position.copy(at);m.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize());return m}
 function compass(x,z,bx,bz){var T=D.T,g=new T.Group();
  g.add(mesh(new T.CylinderGeometry(.23,.23,.05,24),std(0x94a3b8,{metalness:.7,roughness:.35}),0,.025,0));
  g.add(mesh(new T.CylinderGeometry(.19,.19,.02,24),std(0xf8fafc,{roughness:.6}),0,.055,0));
  var nd=new T.Group(),red=mesh(new T.ConeGeometry(.055,.19,4),std(0xef4444,{emissive:0x7f1d1d}),.095,0,0),blu=mesh(new T.ConeGeometry(.055,.19,4),std(0x1e40af),-.095,0,0);
  red.rotation.z=-Math.PI/2;blu.rotation.z=Math.PI/2;nd.add(red);nd.add(blu);nd.position.y=.095;nd.scale.z=.8;nd.scale.y=.45;nd.rotation.y=Math.atan2(-bz,bx);g.add(nd);g.position.set(x,0,z);return g}
 function board(w,d){var g=new D.T.Group();g.add(mesh(new D.T.BoxGeometry(w,.06,d),std(0x2b4a7a,{roughness:.85,transparent:true,opacity:.42,depthWrite:false}),0,-.045,0));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c){g.add(mesh(new D.T.CylinderGeometry(.06,.06,.9,10),std(0x64748b,{metalness:.7,roughness:.4}),c[0]*(w/2-.15),-.52,c[1]*(d/2-.15)))});return g}
 function lineSet(g,pts,col,op){var m=new D.T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false});g.add(tube(pts,.018,m));
  var n=pts.length;[Math.floor(n*.5)].forEach(function(i){if(i+1<n)g.add(cone(pts[i],pts[i+1].clone().sub(pts[i]),col,.065))})}
 function build(k,nn,r,N){
  var T=D.T;if(D.g){D.sc.remove(D.g);drop(D.g)}var g=new T.Group();D.g=g;D.sc.add(g);D.dots=[];D.probe=null;
  var copper=std(0xd97706,{metalness:.75,roughness:.3,emissive:0x2a1200}),i,pts;
  if(k===0){
   g.add(board(5.6,5.6));
   g.add(mesh(new T.CylinderGeometry(.05,.05,4.4,16),copper,0,.4,0));
   [5,10,15,20].forEach(function(cm){var R=cm*.125,p=[];for(var j=0;j<=72;j++){var a=j/72*6.2832;p.push(V(R*Math.sin(a),.02,R*Math.cos(a)))}
    var op=.25+.6*5/cm,m=new T.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:op,depthWrite:false});g.add(tube(p,.016,m));
    [.9,3.0,5.1].forEach(function(a){g.add(cone(V(R*Math.sin(a),.02,R*Math.cos(a)),V(Math.cos(a),0,-Math.sin(a)),0x7dd3fc,.07))})});
   [[1.25,0],[1.25,1.57],[1.25,3.14],[1.25,4.71],[2.25,.6],[2.25,2.2],[2.25,3.75],[2.25,5.35]].forEach(function(c){var a=c[1];g.add(compass(c[0]*Math.sin(a),c[0]*Math.cos(a),Math.cos(a),-Math.sin(a)))});
   var R=r*.125,a0=.35,pp=[];for(i=0;i<=72;i++){var a=i/72*6.2832;pp.push(V(R*Math.sin(a),.05,R*Math.cos(a)))}
   g.add(tube(pp,.014,new T.MeshBasicMaterial({color:0xfde047})));
   D.probe=V(R*Math.sin(a0),.16,R*Math.cos(a0));g.add(mesh(new T.SphereGeometry(.07,14,10),new T.MeshBasicMaterial({color:0xfde047}),D.probe.x,D.probe.y,D.probe.z));
   D.path=function(u){return V(0,-1.75+u*4.3,0)};
   D.info={arrow:V(0,2.75,0)};
  }else{
   var sol=k===2,Rc=sol?.62:.5+r*.08,half=sol?1.6:0,xs=[];
   if(sol){for(i=0;i<nn;i++)xs.push(-half+i*2*half/(nn-1))}else xs=[0];
   g.add(board(7.2,sol?4.8:5.2));
   if(sol){var turns=nn,p=[],steps=turns*24,pitch=2*half/(turns-1);
    for(i=0;i<=steps;i++){var th=i/24*6.2832,x=-half-pitch/2+i/steps*(turns*pitch);p.push(V(x,Rc*Math.cos(th),Rc*Math.sin(th)))}
    var cur3=new T.CatmullRomCurve3(p);g.add(mesh(new T.TubeGeometry(cur3,steps,Math.min(.05,pitch*.22),7,false),copper));
    var e0=p[0],e1=p[p.length-1];[e0,e1].forEach(function(e){g.add(tube([e.clone(),V(e.x,.3,Rc+.35),V(e.x,-.1,Rc+.9),V(e.x,-.7,Rc+1.3)],.035,copper))});
    D.path=function(u){return cur3.getPoint(u)};
   }else{
    var th2=.028+Math.min(.085,N/5500),ring=mesh(new T.TorusGeometry(Rc,th2,10,72),copper);ring.rotation.y=Math.PI/2;g.add(ring);
    D.path=function(u){var a=u*6.2832;return V(0,Rc*Math.cos(a),Rc*Math.sin(a))};
   }
   var SG=ringSegs(xs,Rc);
   var axis=[];for(i=0;i<=20;i++)axis.push(V(-3.5+i*.35,.02,0));lineSet(g,axis,0x38bdf8,.95);
   (sol?[.24,.5,.72]:[.3,.56,.76]).forEach(function(f){var tr=trace(SG,f*Rc);[1,-1].forEach(function(sd){
     var q=tr.map(function(a){return V(a[0],.02,a[1]*sd)});if(q.length>6)lineSet(g,q,0x38bdf8,.85)})});
   var at=sol?[[-2.75,0],[0,0],[2.75,0],[-2.3,1.75],[0,1.55],[2.3,1.75],[-2.3,-1.75],[0,-1.55],[2.3,-1.75]]:[[0,0],[-1.9,0],[1.9,0],[0,Rc+.55],[0,-Rc-.55],[-2.4,1.7],[2.4,1.7]];
   at.forEach(function(c){var b=field(SG,c[0],c[1]);g.add(compass(c[0],c[1],b[0],b[1]))});
   D.info={Rc:Rc,half:half};
  }
  var dm=new T.MeshBasicMaterial({color:0xfff3a3}),sg=new T.SphereGeometry(k===2?.065:.07,10,8),nd=k===2?22:10;
  for(i=0;i<nd;i++){var d=mesh(sg,dm);g.add(d);D.dots.push(d)}
 }
 function prj(p){var q=p.clone().project(D.cam);return[(q.x+1)/2*RW,(1-q.y)/2*RH]}
 function tag(s,x,y,col,sz){sz=sz||10;cx.font='bold '+sz+'px sans-serif';var w=cx.measureText((window.YQtr||String)(s)).width+14;x=Math.max(w/2+3,Math.min(RW-w/2-3,x));y=Math.max(sz/2+6,Math.min(RH-sz/2-7,y));
  cx.fillStyle='rgba(3,5,8,.85)';cx.beginPath();cx.roundRect(x-w/2,y-sz/2-4,w,sz+9,6);cx.fill();QT(s,x,y+sz*.36,col,sz)}
 S.g12_bsource.f=function(v,t){
  var res=old.apply(this,arguments); /* لوحة القانون والقيم والقراءة كما هي */
  if(!window.YQ_3D_BSOURCE||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)init(D.T);
   var k=v.k|0,nn=Math.max(6,Math.min(24,Math.round(v.n/10))),tt=Math.abs(+t||0),mu=4e-7*Math.PI,r=v.r/100;
   var B=k===0?mu*v.i/(2*Math.PI*r):k===1?mu*v.n*v.i/(2*r):mu*(v.n/.5)*v.i,Bs=B>=1e-3?(B*1e3).toFixed(3)+' mT':(B*1e6).toFixed(2)+' μT';
   var key=k+'|'+(k===2?nn:k===1?v.r+'|'+v.n:v.r);if(key!==D.key){build(k,nn,+v.r,+v.n);D.key=key}
   var sp=(.015+.012*v.i)*(k===0?1.6:1);D.dots.forEach(function(d,i){var u=(i/D.dots.length+tt*sp)%1;d.position.copy(D.path(u))});
   var az=(k===1?.62:0)+.18*Math.sin(tt*.25),el=k===0?.62:k===1?.72:.82,dist=k===0?11.2:k===1?11:10.6;
   D.cam.position.set(Math.sin(az)*Math.cos(el)*dist,Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);D.cam.lookAt(0,k===0?.25:-.15,.15);
   D.r.render(D.sc,D.cam);
   cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.setLineDash([]);cx.beginPath();cx.rect(0,0,RW,RH);cx.clip();cx.drawImage(D.r.domElement,0,0,RW,RH);
   var p;
   if(k===0){
    p=prj(D.info.arrow);tag('I ↑',p[0]+26,p[1]+14,'#fde047',12);
    p=prj(D.probe);var tip=prj(D.probe.clone().add(V(Math.cos(.35),0,-Math.sin(.35)).multiplyScalar(.45+Math.min(1.1,B*4000))));
    Qarrow(p[0],p[1],tip[0],tip[1],'#fde047',2.6);tag('B = '+Bs,p[0]+92,p[1]+12,'#fde047',11);
    tag('r = '+v.r+' cm',p[0]+92,p[1]+31,'#e2e8f0',10);
    tag('خطوط المجال دوائر حول السلك',RW/2,304,'#7dd3fc',10);
   }else if(k===1){
    p=prj(V(0,D.info.Rc,0));tag('I = '+v.i+' A',p[0]+52,p[1]-4,'#fde047',10);
    p=prj(V(0,0,0));tag('B = '+Bs,p[0]-92,p[1]-22,'#86efac',11);
    tag('مركز الملف',p[0]+66,p[1]+22,'#fde68a',9);
    tag('R = '+v.r+' cm · N = '+v.n,RW/2,304,'#e2e8f0',10);
   }else{
    var h=D.info.half,a=prj(V(-h-.55,.75,0)),b=prj(V(h+.55,.75,0));
    tag('S قطب جنوبي',a[0]-8,a[1]-8,'#93c5fd',11);tag('N قطب شمالي',b[0]+8,b[1]-8,'#fca5a5',11);
    p=prj(V(0,D.info.Rc,0));tag('B = '+Bs,p[0],p[1]-20,'#86efac',11);
    p=prj(V(h+.15,-.7,D.info.Rc+1.3));tag('I = '+v.i+' A',p[0]+30,p[1]-8,'#fde047',10);
    tag('الإبرة الحمراء تشير مع اتجاه المجال',RW/2,304,'#7dd3fc',10);tag('N = '+v.n+' لفة',56,304,'#e2e8f0',10);
   }
   QT('3D',378,15,'#67e8f9',10);
   cx.restore();
   cx.strokeStyle='rgba(125,211,252,.3)';cx.lineWidth=1;cx.strokeRect(.5,.5,RW-1,RH-1);
  }catch(err){console.warn('3D bsource fallback',err);D.fail=1;kill()}
  return res};
 S.g12_bsource.__d3=1;S.g12_bsource.f0=old;
})();

/* ================= 2) G12-CHM-11: تسامي اليود بأسلوب JavaLab — جزيئات تغادر وتعود، وسرعتان تتساويان، ومنحنى زمني وجدول ================= */
(function(){
 if(!S.c_sublime||S.c_sublime.__jl)return;
 var old=S.c_sublime.f;
 window.YQ_JL_SUBL=true; /* false للرجوع للرسم القديم */
 var X0=34,X1=186,Y0=82,Y1=232,TOTAL=260,TAU=3,WIN=4;
 var M={st:null,paused:false,off:0,frozen:0,step:0,last:0};
 var BX=[[14,292,21,'pause'],[39,292,21,'step'],[64,292,21,'reset']];
 var cvEl=document.getElementById('cv');
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='c_sublime'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_SUBL||!inCur())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BX.length;i++){var b=BX[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
   else if(b[3]==='step'){if(!M.paused){M.paused=true;M.frozen=M.last}M.step=1}
   else{M.st=null;M.paused=false}
   e.stopPropagation();break}}},true);
 function rnd(){return Math.random()}
 /* ضغط بخار اليود فوق الصلب (كلاوزيوس–كلابيرون، ΔH تسامي = 62.4 kJ/mol) */
 function Pv(T){return .31*Math.exp(-62400/8.314*(1/(T+273.15)-1/298.15))}
 /* عدد الجزيئات عند الاتزان: مقياس توضيحي (جذر الضغط) حتى تبقى الدرجات المنخفضة مرئية */
 function neq(T){return Math.max(5,Math.round(110*Math.sqrt(Pv(T)/Pv(110))))}
 function spd(T){return 62*Math.sqrt((T+273.15)/333)}
 function init(tt){return{lt:tt,t:0,p:[],solid:TOTAL,lid:0,acc:0,ev:[],hist:[],rows:[],since:0,T:null,c:null,fl:[],nextH:0,nextR:0}}
 function lidX(){return 72+rnd()*76}
 function emit(st,T){var fromLid=st.lid>0&&rnd()<st.lid/st.solid,s=spd(T),a=rnd()*1.6-.8;
  if(fromLid)st.lid--;st.solid--;
  var x=fromLid?lidX():X0+34+rnd()*(X1-X0-68),y=fromLid?Y0+9:pileTop(st,x)-4;
  st.p.push({x:x,y:y,vx:Math.sin(a)*s,vy:(fromLid?1:-1)*Math.cos(a)*s,a:rnd()*3.14,m:0});
  st.ev.push([st.t,1]);st.fl.push([x,y,0,1])}
 function pileTop(st,x){var h=Math.ceil((st.solid-st.lid)/28)*4.6;return Y1-4-h*Math.max(.35,1-Math.pow((x-110)/92,2))}
 function advance(st,dt,v){
  if(dt<=0)return;st.t+=dt;var T=+v.T,c=v.c|0;
  if(st.T!==T||st.c!==c){if(st.T!==null){var f=spd(T)/spd(st.T);st.p.forEach(function(p){p.vx*=f;p.vy*=f})}st.T=T;st.c=c;st.since=st.t}
  st.acc+=dt*neq(T)/TAU;while(st.acc>=1){st.acc-=1;if(st.solid>0)emit(st,T)}
  var s=spd(T),keep=[];
  st.p.forEach(function(p){
   /* m: 0 طائر، 1 عائد إلى الصلب/السطح البارد، 2 متسرب من الفوهة */
   if(!p.m){if(c){if(rnd()<dt/(TAU-.5))p.m=1}else{if(rnd()<dt/1.3)p.m=2;else if(rnd()<dt/9)p.m=1}
    if(p.m===1){p.up=p.y<(Y0+Y1)/2-20;p.vy=(p.up?-1:1)*s*1.25;p.vx*=.35}
    if(p.m===2){p.vy=-s*.9;p.vx=(110-p.x)*.7}}
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*3;
   if(p.x<X0+6){p.x=X0+6;p.vx=Math.abs(p.vx)}if(p.x>X1-6){p.x=X1-6;p.vx=-Math.abs(p.vx)}
   if(p.m===1){
    var hit=p.up?p.y<=Y0+9&&p.x>68&&p.x<152:p.y>=pileTop(st,p.x)-3;
    if(p.up&&p.y<=Y0+9&&!hit){p.up=false;p.vy=Math.abs(p.vy)}
    if(hit){st.solid++;if(p.up&&st.lid<30)st.lid++;st.ev.push([st.t,-1]);st.fl.push([p.x,p.y,0,-1]);return}
   }else if(p.m===2){if(p.y<Y0-26)return}
   else{if(p.y<Y0+7){p.y=Y0+7;p.vy=Math.abs(p.vy)}var b=pileTop(st,p.x)-4;if(p.y>b){p.y=b;p.vy=-Math.abs(p.vy)}}
   keep.push(p)});
  st.p=keep;
  st.fl.forEach(function(f){f[2]+=dt});st.fl=st.fl.filter(function(f){return f[2]<.45});
  while(st.ev.length&&st.ev[0][0]<st.t-WIN)st.ev.shift();
  var w=Math.max(1,Math.min(WIN,st.t)),up=0,dn=0;st.ev.forEach(function(e){if(e[1]>0)up++;else dn++});st.rs=up/w;st.rd=dn/w;
  if(st.t>=st.nextH){st.nextH=st.t+.25;st.hist.push([st.t,st.p.length,st.rs,st.rd]);while(st.hist.length&&st.hist[0][0]<st.t-40)st.hist.shift()}
  if(st.t>=st.nextR){st.nextR=st.t+5;if(st.t>.5){st.rows.push([Math.round(st.t),T,st.p.length,st.rs,st.rd]);if(st.rows.length>3)st.rows.shift()}else st.nextR=5}}
 function box(x,y,w,h){cx.fillStyle='#fff';cx.fillRect(x,y,w,h);cx.strokeStyle='#cbd5e1';cx.lineWidth=1;cx.strokeRect(x+.5,y+.5,w-1,h-1)}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function dot(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 function nice(m){return m<=10?10:m<=20?20:m<=40?40:m<=80?80:m<=160?160:Math.ceil(m/100)*100}
 function chart(y,h,title,series,max,t){box(338,y,296,h);var L=366,R=620,T0=y+24,B0=y+h-14,a=Math.max(0,t-40),PX=function(s){return L+(s-a)/40*(R-L)},PY=function(q){return B0-Math.min(1,q/max)*(B0-T0)};
  QT(title,486,y+14,'#0f172a',10);
  for(var i=0;i<=2;i++){var q=max*i/2;seg(L,PY(q),R,PY(q),'#e2e8f0',1);QT(String(q),L-12,PY(q)+3,'#475569',8)}
  for(var s=Math.ceil(a/10)*10;s<=a+40;s+=10){seg(PX(s),T0,PX(s),B0,'#eef2f7',1);QT(String(s),PX(s),B0+10,'#475569',8)}
  QT('s',628,B0+10,'#475569',8);
  seg(L,T0-2,L,B0,'#334155',1.2);seg(L,B0,R,B0,'#334155',1.2);
  series.forEach(function(sr){cx.strokeStyle=sr[1];cx.lineWidth=2;cx.beginPath();M.st.hist.forEach(function(p,k){var x=PX(p[0]),yy=PY(p[sr[0]]);if(k)cx.lineTo(x,yy);else cx.moveTo(x,yy)});cx.stroke()})}
 function draw(st,v){
  var T=+v.T,c=v.c|0,en=document.documentElement.lang==='en';
  var nm0=cx.__noMat;cx.__noMat=1;
  cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#f8fafc';cx.fillRect(0,0,640,320);
  QT(c?'وعاء مغلق':'وعاء مفتوح',110,54,'#0f172a',12);
  /* لون البخار يشتد بعدد الجزيئات */
  cx.fillStyle='rgba(147,51,234,'+Math.min(.42,st.p.length/240).toFixed(3)+')';cx.fillRect(X0,Y0,X1-X0,Y1-Y0);
  /* السخان */
  var hot=(T-20)/90;cx.fillStyle='#334155';cx.fillRect(X0-8,Y1+4,X1-X0+16,9);cx.fillStyle='rgb('+Math.round(120+135*hot)+','+Math.round(113-50*hot)+','+Math.round(108-80*hot)+')';cx.fillRect(X0+6,Y1+2,X1-X0-12,3);
  /* بلورات اليود الصلب */
  var base=Math.max(0,st.solid-st.lid),i,row,col;
  for(i=0;i<base;i++){row=Math.floor(i/28);col=i%28;var bx=X0+8+col*4.9+(row%2)*2.4,h=row*4.6*Math.max(.35,1-Math.pow((bx-110)/92,2)),yy=Y1-4-h;
   cx.fillStyle=i%3?'#3b0764':'#581c87';cx.beginPath();cx.moveTo(bx,yy-3.4);cx.lineTo(bx+3.4,yy);cx.lineTo(bx,yy+3.4);cx.lineTo(bx-3.4,yy);cx.closePath();cx.fill()}
  /* الزجاج */
  cx.strokeStyle='#475569';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(X0,Y0);cx.lineTo(X0,Y1-6);cx.quadraticCurveTo(X0,Y1,X0+8,Y1);cx.lineTo(X1-8,Y1);cx.quadraticCurveTo(X1,Y1,X1,Y1-6);cx.lineTo(X1,Y0);cx.stroke();
  cx.fillStyle='rgba(255,255,255,.55)';cx.fillRect(X0+5,Y0+14,4,Y1-Y0-70);
  if(c){ /* زجاجة ساعة فيها ثلج تغطي الوعاء: سطح بارد */
   cx.fillStyle='rgba(186,230,253,.6)';cx.strokeStyle='#475569';cx.lineWidth=2;cx.beginPath();cx.moveTo(X0-8,Y0-2);cx.lineTo(X1+8,Y0-2);cx.quadraticCurveTo(110,Y0+14,X0-8,Y0-2);cx.fill();cx.stroke();
   [[84,-9],[103,-10],[122,-8],[139,-9]].forEach(function(q){cx.fillStyle='#e0f2fe';cx.strokeStyle='#38bdf8';cx.lineWidth=1.2;cx.beginPath();cx.roundRect(q[0]-7,Y0+q[1]-5,13,11,3);cx.fill();cx.stroke()});
   QT('ثلج: سطح بارد',185,66,'#0369a1',9)}
  for(i=0;i<st.lid;i++){var lx=75+(i*37)%72,ly=Y0+6+((110-Math.abs(lx-110))-72)*.04+(i%3);dot(lx,ly,2.2,i%2?'#3b0764':'#6b21a8')}
  /* الجزيئات I₂ */
  st.p.forEach(function(p){var dx=Math.cos(p.a)*2.3,dy=Math.sin(p.a)*2.3;dot(p.x-dx,p.y-dy,2.6,'#7e22ce');dot(p.x+dx,p.y+dy,2.6,'#9333ea')});
  st.fl.forEach(function(f){cx.strokeStyle=f[3]>0?'#ea580c':'#2563eb';cx.globalAlpha=1-f[2]/.45;cx.lineWidth=1.4;cx.beginPath();cx.arc(f[0],f[1],3+f[2]*16,0,7);cx.stroke();cx.globalAlpha=1});
  /* ميزان الحرارة */
  cx.fillStyle='#fff';cx.strokeStyle='#64748b';cx.lineWidth=1.2;cx.beginPath();cx.roundRect(210,82,11,140,5);cx.fill();cx.stroke();
  var tf=Math.max(0,Math.min(1,(T-0)/120));cx.fillStyle='#dc2626';cx.fillRect(213,218-130*tf,5,130*tf+8);dot(215.5,229,9,'#dc2626');
  for(i=0;i<=120;i+=20){var ty=218-130*i/120;seg(221,ty,225,ty,'#94a3b8',1);QT(String(i),234,ty+3,'#475569',7.5)}
  QT(T+' °C',218,74,'#dc2626',11);
  /* عمودا السرعتين */
  var mx=Math.max(4,st.rs||0,st.rd||0,neq(T)/TAU*1.25);
  [[250,st.rs||0,'#ea580c','التسامي'],[300,st.rd||0,'#2563eb','الترسب']].forEach(function(b){cx.fillStyle='#e2e8f0';cx.fillRect(b[0],90,22,128);var bh=128*Math.min(1,b[1]/mx);cx.fillStyle=b[2];cx.fillRect(b[0],218-bh,22,bh);QT(b[1].toFixed(1),b[0]+11,84,b[2],10);QT(b[3],b[0]+11,232,b[2],8.5)});
  QT('جزيء لكل ثانية',292,246,'#64748b',8.5);
  /* الحالة */
  var eq=c&&st.t-st.since>4*TAU,msg,mc;
  if(!st.solid){msg='نفد اليود الصلب: اضغط ↺';mc='#dc2626'}else if(!c){msg='البخار يتسرب: لا يتحقق الاتزان';mc='#dc2626'}else if(eq){msg='اتزان ديناميكي: السرعتان متساويتان';mc='#15803d'}else{msg='يقترب النظام من الاتزان';mc='#b45309'}
  QT(msg,150,264,mc,11);
  QT('⁦I₂(s) ⇌ I₂(g)⁩',64,282,'#7c3aed',12);
  var P=Pv(T);QT('ضغط بخار اليود التقريبي:',en?178:236,282,'#475569',9);QT('⁦'+(P<1?P.toFixed(2):P.toFixed(1))+' mmHg⁩',en?278:140,282,'#0f172a',10);
  QT('الزمن:',en?110:168,306,'#475569',9);QT('⁦'+st.t.toFixed(1)+' s⁩',en?150:130,306,'#0f172a',11);
  QT('جزيئات البخار:',en?228:272,306,'#475569',9);QT(String(st.p.length),en?284:220,306,'#7e22ce',12);
  /* المنحنيان */
  var mN=10,mR=4;st.hist.forEach(function(p){mN=Math.max(mN,p[1]);mR=Math.max(mR,p[2],p[3])});
  chart(4,124,'عدد جزيئات البخار مع الزمن',[[1,'#7e22ce']],nice(mN*1.15),st.t);
  chart(132,106,'سرعة التسامي وسرعة الترسب',[[2,'#ea580c'],[3,'#2563eb']],nice(mR*1.15),st.t);
  QT('التسامي',604,146,'#ea580c',9);QT('الترسب',368,146,'#2563eb',9);
  /* جدول البيانات */
  box(338,242,296,74);cx.fillStyle='#e2e8f0';cx.fillRect(339,243,294,16);
  var CW=en?[360,416,472,534,600]:[612,556,500,438,372];
  ['الزمن','الحرارة','البخار','التسامي','الترسب'].forEach(function(s,j){QT(s,CW[j],254,'#0f172a',9)});
  for(i=0;i<3;i++){var r=st.rows[i];if(i%2){cx.fillStyle='#f8fafc';cx.fillRect(339,259+i*18,294,18)}
   var cells=r?[r[0]+' s',r[1]+' °C',String(r[2]),r[3].toFixed(1),r[4].toFixed(1)]:['…','…','…','…','…'];
   cells.forEach(function(s,j){QT('⁦'+s+'⁩',CW[j],272+i*18,j===3?'#ea580c':j===4?'#2563eb':'#0f172a',9.5)})}
  /* الأزرار */
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(var b2=0;b2<3;b2++){var q=BX[b2];cx.fillStyle='#e2e8f0';cx.strokeStyle='#94a3b8';cx.lineWidth=1;cx.beginPath();cx.roundRect(q[0],q[1],q[2],q[2],5);cx.fill();cx.stroke();cx.fillStyle='#0f172a';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[b2],q[0]+10.5,q[1]+11.5);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm0}
 S.c_sublime.f=function(v,t){
  var res=old.apply(this,arguments);
  if(!window.YQ_JL_SUBL)return res;
  try{
   var real=typeof t==='number'?t:performance.now()/1000,tt,stepping=0;
   if(M.paused){if(M.step){M.frozen+=.1;M.step=0;stepping=1}tt=M.frozen;M.off=real-M.frozen}else tt=real-M.off;M.last=tt;
   var st=M.st;
   if(!st||tt<st.lt-.5||tt-st.lt>3){st=M.st=init(tt)}
   var dt=document.hidden?0:Math.min(.1,Math.max(0,tt-st.lt));st.lt=tt;
   advance(st,dt,v);draw(st,v);
  }catch(e){console.warn('JavaLab sublimation fallback',e);window.YQ_JL_SUBL=false}
  return res};
 S.c_sublime.__jl=1;S.c_sublime.f0=old;
})();


/* ===== الجولة التاسعة (14 ديسمبر 2026): التصادم على المدرج الهوائي بمشهد three.js · الطيف الذري بأسلوب JavaLab ===== */

/* ================= 1) G12-PHY-02: مدرج هوائي وعربتان وبوابتان ضوئيتان — المعادلات نفسها والسرعة على الشاشة متناسبة مع القراءة ================= */
(function(){
 if(!S.g12_collide||S.g12_collide.__d3)return;
 var old=S.g12_collide.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,g:null,gl:[],gates:[],spark:null,key:'',last:0};
 window.YQ_3D_COLLIDE=true; /* اجعلها false للرجوع للرسم القديم */
 var RW=394,RH=320,K=.30,LH=5.4,GX=2.7,FW=.34,COL=['#60a5fa','#f87171'];
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D collide',e)})}catch(e){D.fail=1;D.loading=0}}
 function drop(o){o.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material)q.material.dispose()})}
 function kill(){try{if(D.sc)drop(D.sc);if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=D.g=D.spark=null;D.gl=[];D.gates=[];D.key=''}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 function V(x,y,z){return new D.T.Vector3(x,y,z)}
 function std(c,o){var p={color:c,roughness:.5};for(var q in o)p[q]=o[q];return new D.T.MeshStandardMaterial(p)}
 function mesh(g,m,x,y,z){var o=new D.T.Mesh(g,m);o.position.set(x||0,y||0,z||0);return o}
 function box(w,h,d,m,x,y,z){return mesh(new D.T.BoxGeometry(w,h,d),m,x,y,z)}
 function init(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k),Math.round(RH*k),false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  var sc=new T.Scene();sc.background=new T.Color(0x04070d);
  sc.add(new T.HemisphereLight(0xe6f2ff,0x17213a,1));
  var dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(2,9,6);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
  var c=dl.shadow.camera;c.left=-8;c.right=8;c.top=5;c.bottom=-5;c.near=1;c.far=22;sc.add(dl);
  var dl2=new T.DirectionalLight(0x93c5fd,.5);dl2.position.set(-6,3,-4);sc.add(dl2);
  var cam=new T.PerspectiveCamera(30,RW/RH,.1,80),az=.24,el=.36,dist=18.2;
  cam.position.set(Math.sin(az)*Math.cos(el)*dist,.9+Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);cam.lookAt(0,1.55,0);cam.updateMatrixWorld();
  D.r=r;D.sc=sc;D.cam=cam}
 function glider(i,m,e){
  var T=D.T,w=.9+.16*m,bw=w-.2,g=new T.Group(),col=i?0xdc2626:0x2563eb,body=std(col,{metalness:.45,roughness:.32}),steel=std(0xcbd5e1,{metalness:.85,roughness:.25}),brass=std(0xd4a64a,{metalness:.8,roughness:.3});
  g.add(box(bw,.13,.56,body,0,1.07,0));
  [1,-1].forEach(function(s){var p=box(bw,.05,.56,body,0,.79,.228*s);p.rotation.x=.86*s;g.add(p)});
  g.add(box(FW,.72,.04,std(0xf8fafc,{roughness:.6}),0,1.72,0));
  g.add(box(FW,.09,.046,std(0x0f172a),0,1.93,0));
  var n=Math.max(1,Math.round(m/.5)),nl=Math.ceil(n/2),px=Math.max(FW/2+.14,bw/2-.17),dg=new T.CylinderGeometry(.15,.15,.052,20);
  [[-px,nl],[px,n-nl]].forEach(function(q){g.add(mesh(new T.CylinderGeometry(.028,.028,.42,8),steel,q[0],1.34,0));for(var j=0;j<q[1];j++)g.add(mesh(dg,brass,q[0],1.17+j*.06,0))});
  var dir=i?-1:1,end=dir*bw/2; /* الوجه المقابل للعربة الأخرى */
  if(e===2){var sp=mesh(new T.TorusGeometry(.14,.022,8,24),steel,end+dir*.05,.99,0);sp.scale.x=.62;g.add(sp)}
  else if(e===1)g.add(box(.1,.2,.4,std(0x1f2937,{roughness:.95}),end+dir*.05,1.02,0));
  else if(!i){var nd=mesh(new T.ConeGeometry(.045,.16,10),steel,end+.06,1.02,0);nd.rotation.z=-Math.PI/2;g.add(nd)}
  else{var pt=mesh(new T.CylinderGeometry(.14,.14,.1,18),std(0x8b7355,{roughness:1}),end-.05,1.02,0);pt.rotation.z=Math.PI/2;g.add(pt)}
  g.traverse(function(q){if(q.isMesh)q.castShadow=true});g.userData.w=w;return g}
 function build(m1,m2,e){
  var T=D.T;if(D.g){D.sc.remove(D.g);drop(D.g)}var g=new T.Group();D.g=g;D.sc.add(g);
  var alu=std(0xaab4c3,{metalness:.7,roughness:.38}),dark=std(0x334155,{metalness:.6,roughness:.45}),len=2*LH+.3;
  var sh=new T.Shape();sh.moveTo(-.6,.25);sh.lineTo(.6,.25);sh.lineTo(0,.95);sh.closePath();
  var eg=new T.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false});eg.translate(0,0,-len/2);var rail=mesh(eg,alu);rail.rotation.y=Math.PI/2;rail.receiveShadow=true;g.add(rail);
  var holes=new T.InstancedMesh(new T.CircleGeometry(.028,8),new T.MeshBasicMaterial({color:0x1e293b}),4*44),M4=new T.Matrix4(),q=new T.Quaternion(),one=V(1,1,1),n=0;
  [1,-1].forEach(function(s){var nr=V(0,.6,.7*s).normalize();q.setFromUnitVectors(V(0,0,1),nr);
   [.3,.62].forEach(function(f){for(var j=0;j<44;j++){var p=V(-len/2+.18+j*(len-.36)/43,.95-.7*f,.6*f*s).addScaledVector(nr,.004);M4.compose(p,q,one);holes.setMatrixAt(n++,M4)}})});
  g.add(holes);
  [-1,1].forEach(function(s){g.add(box(.14,1.05,.8,dark,s*(LH+.19),.72,0));g.add(box(.34,.34,1,dark,s*(LH-.7),.08,0))});
  var table=box(13.6,.16,2.7,std(0x1b2538,{roughness:.9}),0,-.17,0);table.receiveShadow=true;g.add(table);
  g.add(box(.9,.55,.7,std(0x475569,{roughness:.6}),-LH-.45,.18,-.7));
  g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(-LH-.45,.48,-.7),V(-LH-.55,.85,-.45),V(-LH-.25,.55,-.1),V(-LH+.05,.5,0)]),20,.09,8,false),std(0x0f172a,{roughness:.8})));
  D.gates=[-GX,GX].map(function(x){
   [1,-1].forEach(function(s){g.add(box(.16,2.1,.14,std(0x64748b,{metalness:.5,roughness:.4}),x,.96,.82*s));g.add(box(.24,.22,.2,std(0x475569),x,1.78,.8*s))});
   var beam=mesh(new T.CylinderGeometry(.014,.014,1.44,6),new T.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:.8}),x,1.78,0);beam.rotation.x=Math.PI/2;g.add(beam);
   var led=mesh(new T.SphereGeometry(.09,12,8),new T.MeshBasicMaterial({color:0x22c55e}),x,2.1,.82);g.add(led);return{x:x,led:led,beam:beam}});
  D.gl=[glider(0,m1,e),glider(1,m2,e)];D.gl.forEach(function(o){g.add(o)});
  D.spark=mesh(new T.SphereGeometry(.2,12,10),new T.MeshBasicMaterial({color:0xfde047,transparent:true,opacity:0,depthWrite:false}),0,1.02,.1);g.add(D.spark)}
 /* حالة العربتين عند اللحظة tau (الصفر = لحظة التصادم) */
 function state(v,tau){
  var e=[0,.5,1][v.e|0],m1=+v.m1,m2=+v.m2,u1=+v.u1,u2=+v.u2,M=m1+m2,pc=m1*u1+m2*u2,ok=u1>u2,v1=ok?(pc-m2*e*(u1-u2))/M:u1,v2=ok?(pc+m1*e*(u1-u2))/M:u2;
  var w1=.9+.16*m1,w2=.9+.16*m2,gap=(w1+w2)/2,c=ok?[-w1/2,w2/2]:[-2,2],w=[w1,w2],u=[u1,u2],Tb=2.5,i;
  for(i=0;i<2;i++){if(u[i]>0)Tb=Math.min(Tb,(c[i]+LH-w[i]/2)/(u[i]*K));else if(u[i]<0)Tb=Math.min(Tb,(LH-w[i]/2-c[i])/(-u[i]*K))}
  if(!ok&&u2>u1)Tb=Math.min(Tb,(4-gap-.15)/((u2-u1)*K));
  var s=Math.max(tau,-Tb),after=ok&&s>=0,vel=after?[v1,v2]:u,sa=s,Ta=9;
  if(after&&e===0&&v1!==0){Ta=Math.min((v1>0?LH-w1/2-c[0]:LH-w1/2+c[0])/(Math.abs(v1)*K),(v1>0?LH-w2/2-c[1]:LH-w2/2+c[1])/(Math.abs(v1)*K));sa=Math.min(s,Ta)}
  var raw=[c[0]+vel[0]*sa*K,c[1]+vel[1]*sa*K],x=[Math.max(-LH+w1/2,Math.min(LH-w1/2,raw[0])),Math.max(-LH+w2/2,Math.min(LH-w2/2,raw[1]))];
  if(ok){if(x[1]>=LH-w2/2-1e-6)x[0]=Math.min(x[0],x[1]-gap);if(x[0]<=-LH+w1/2+1e-6)x[1]=Math.max(x[1],x[0]+gap)}
  var stop=[Math.abs(x[0]-raw[0])>1e-6||s>Ta,Math.abs(x[1]-raw[1])>1e-6||s>Ta];
  return{e:e,ok:ok,v1:v1,v2:v2,u:u,c:c,x:x,s:s,sa:sa,Tb:Tb,Ta:Ta,vel:vel,after:after,stop:stop,held:tau<-Tb,pc:pc,m:[m1,m2]}}
 /* آخر قراءة لبوابة ضوئية: آخر عربة عبرتها حتى هذه اللحظة */
 function reading(st,gx){
  var best=null,i,v,ts;
  for(i=0;i<2;i++){
   v=st.u[i];if(v){ts=(gx-st.c[i])/(v*K);if(ts>=-st.Tb&&ts<=st.s&&(!st.ok||ts<=0)&&(!best||ts>best.t))best={t:ts,v:Math.abs(v),i:i}}
   if(st.ok){v=i?st.v2:st.v1;if(v){ts=(gx-st.c[i])/(v*K);if(ts>0&&ts<=st.s&&ts<=st.Ta&&(!best||ts>best.t))best={t:ts,v:Math.abs(v),i:i}}}}
  return best}
 function prj(x,y,z){var q=V(x,y,z).project(D.cam);return[(q.x+1)/2*RW,(1-q.y)/2*RH]}
 function tag(s,x,y,col,sz){sz=sz||10;cx.font='700 '+sz+'px Cairo,Tahoma';var w=cx.measureText(s).width+12;x=Math.max(w/2+3,Math.min(RW-w/2-3,x));
  cx.fillStyle='rgba(3,6,12,.86)';cx.beginPath();cx.roundRect(x-w/2,y-sz/2-5,w,sz+10,6);cx.fill();QT(s,x,y+sz*.36,col,sz)}
 S.g12_collide.f=function(v,t){
  var res=old.apply(this,arguments); /* لوحة القيم والقراءة كما هي */
  if(!window.YQ_3D_COLLIDE||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)init(D.T);
   var tau=(Math.abs(+t||0)%5)-2.5,key=v.m1+'|'+v.m2+'|'+v.e;
   if(key!==D.key){build(+v.m1,+v.m2,v.e|0);D.key=key}
   var st=state(v,tau);D.gl[0].position.x=st.x[0];D.gl[1].position.x=st.x[1];
   D.gates.forEach(function(g){var blk=Math.abs(st.x[0]-g.x)<FW/2||Math.abs(st.x[1]-g.x)<FW/2;g.led.material.color.setHex(blk?0xef4444:0x22c55e);g.beam.material.opacity=blk?.15:.8});
   var fl=st.ok&&tau>=0&&tau<.22?1-tau/.22:0;D.spark.material.opacity=.85*fl;D.spark.scale.setScalar(.6+1.6*(1-fl));D.spark.visible=fl>0;
   D.r.render(D.sc,D.cam);
   /* تُعاد رسم الخلفية ولوحة القيم حتى لا تظهر بقايا عربات الرسم القديم خلف اللوحة */
   var k0=.5*st.m[0]*st.u[0]*st.u[0]+.5*st.m[1]*st.u[1]*st.u[1],k1=.5*st.m[0]*st.v1*st.v1+.5*st.m[1]*st.v2*st.v2;
   Qbg('#101c2e','#060c16');Qtable(230);
   G12P('حفظ الزخم الخطي',[['الزخم قبل',st.pc.toFixed(2)+' kg·m/s'],['الزخم بعد',(st.m[0]*st.v1+st.m[1]*st.v2).toFixed(2)+' kg·m/s','#86efac'],['الطاقة الحركية قبل',k0.toFixed(2)+' J'],['الطاقة الحركية بعد',k1.toFixed(2)+' J'],['الطاقة المفقودة',(k0>0?(k0-k1)/k0*100:0).toFixed(0)+' %',k0-k1>.01?'#f87171':'#86efac']],L('الزخم الخطي محفوظ في جميع التصادمات (نظام معزول). الطاقة الحركية محفوظة في التصادم المرن فقط؛ وفي التصادم عديم المرونة يلتحم الجسمان ويُفقد أكبر قدر منها.','Linear momentum is conserved in all collisions (isolated system). Kinetic energy is conserved only in elastic collisions. In a perfectly inelastic collision the two bodies stick together and the most kinetic energy is lost.'));
   var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.setLineDash([]);cx.beginPath();cx.rect(0,0,RW,RH);cx.clip();cx.drawImage(D.r.domElement,0,0,RW,RH);
   /* الزخم: أعمدة حية يبقى مجموعها ثابتًا */
   var p=[st.m[0]*st.vel[0],st.m[1]*st.vel[1]],tot=p[0]+p[1],mx=Math.max(1,Math.abs(p[0]),Math.abs(p[1]),Math.abs(tot),Math.abs(st.m[0]*st.u[0]),Math.abs(st.m[1]*st.u[1]),Math.abs(st.m[0]*st.v1),Math.abs(st.m[1]*st.v2));
   var X0=197,H=108;
   if(!st.ok)tag(L('لن يحدث تصادم: يجب أن تكون سرعة الأولى أكبر','No collision: glider 1 must be faster'),197,54,'#fca5a5',10);
   else tag(st.held?L('جاهزتان للإطلاق','Ready to launch'):st.after?L('بعد التصادم','After the collision'):L('قبل التصادم','Before the collision'),197,54,'#fde68a',11);
   [[L('زخم الأولى p₁','Momentum p₁'),p[0],COL[0]],[L('زخم الثانية p₂','Momentum p₂'),p[1],COL[1]],[L('الزخم الكلي','Total momentum'),tot,'#86efac']].forEach(function(r,i){
    var y=66+i*13,w=H*r[1]/mx;QT(r[0],46,y+9,r[2],9.5);
    cx.fillStyle='rgba(255,255,255,.07)';cx.fillRect(X0-H,y+1,2*H,9);cx.fillStyle=r[2];cx.fillRect(Math.min(X0,X0+w),y+1,Math.abs(w),9);
    QT('⁦'+r[1].toFixed(2)+'⁩',X0+H+38,y+9,r[2],10)});
   cx.fillStyle='#94a3b8';cx.fillRect(X0-.5,65,1,39);QT('kg·m/s',X0+H+38,112,'#94a3b8',8.5);
   /* كتلة كل عربة وسهم سرعتها */
   var q=[prj(st.x[0],2.18,0),prj(st.x[1],2.18,0)],lift=Math.abs(q[0][0]-q[1][0])<84?17:0;
   [0,1].forEach(function(i){var a=prj(st.x[i],2.3,0),vv=st.stop[i]?0:st.vel[i],y=q[i][1]-(i?lift:0),len=Math.max(-70,Math.min(70,vv*7));
    if(Math.abs(vv)>.05)Qarrow(a[0],y-16,a[0]+len,y-16,i?'#fca5a5':'#7dd3fc',2.6);
    tag('\u2066'+st.m[i]+' kg · '+(i?'v₂ = ':'v₁ = ')+st.vel[i].toFixed(2)+' m/s\u2069',a[0]+(lift?(i?34:-34):0),y-4,i?'#fca5a5':'#93c5fd',9.5)});
   /* البوابتان */
   D.gates.forEach(function(g,i){var a=[i?292:102,252],r=reading(st,g.x),n=i?'B':'A';
    tag(L('البوابة ','Gate ')+n+':  Δt = '+(r?(.1/r.v).toFixed(4):'—')+' s',a[0],a[1],r?COL[r.i]:'#cbd5e1',9.5);
    tag('v = 0.10 m ÷ Δt = '+(r?r.v.toFixed(2)+' m/s':'—'),a[0],a[1]+22,r?COL[r.i]:'#94a3b8',9)});
   tag(L('مدرج هوائي · عرض العَلَم \u206610 cm\u2069','Air track · flag width 10 cm'),197,303,'#94a3b8',9);
   QT('3D',378,15,'#67e8f9',10);
   cx.restore();cx.__noMat=nm;
   cx.strokeStyle='rgba(125,211,252,.3)';cx.lineWidth=1;cx.strokeRect(.5,.5,RW-1,RH-1);
  }catch(err){console.warn('3D collide fallback',err);D.fail=1;kill()}
  return res};
 S.g12_collide.__d3=1;S.g12_collide.f0=old;
})();

/* ================= 2) G10-CHM-01: الطيف الذري بأسلوب JavaLab — مستويات طاقة حقيقية، قفزات إلكترونية، فوتونات، طيف يتراكم، ومؤشر قياس ================= */
(function(){
 if(!S.c_spectrum||S.c_spectrum.__jl)return;
 var old=S.c_spectrum.f;
 window.YQ_JL_SPEC=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 /* مستويات الطاقة (eV) · الخط: [λ nm, من الأعلى, إلى الأدنى, شدة نسبية تقريبية] */
 var EL=[
 {ar:'الهيدروجين',en:'Hydrogen',sym:'H',lv:{'n=2':-3.401,'n=3':-1.512,'n=4':-.850,'n=5':-.544,'n=6':-.378},seg:[[-3.401,-.378,188,72]],
  ln:[[656,'n=3','n=2',100],[486,'n=4','n=2',60],[434,'n=5','n=2',35],[410,'n=6','n=2',22]]},
 {ar:'الهيليوم',en:'Helium',sym:'He',lv:{'2³S':19.820,'2¹S':20.616,'2³P':20.964,'2¹P':21.218,'3³S':22.719,'3³D':23.074,'3¹D':23.0741,'3¹P':23.087,'4³S':23.594,'4³D':23.736,'4¹D':23.7361},seg:[[20.616,21.218,188,154],[22.719,23.736,128,70]],
  ln:[[706,'3³S','2³P',40],[668,'3¹D','2¹P',55],[588,'3³D','2³P',100],[501,'3¹P','2¹S',35],[492,'4¹D','2¹P',28],[471,'4³S','2³P',22],[447,'4³D','2³P',45]]},
 {ar:'الصوديوم',en:'Sodium',sym:'Na',lv:{'3s':0,'3p ½':2.102,'3p ³⁄₂':2.105},seg:[[0,.001,188,187],[2.102,2.105,104,76]],
  ln:[[589,'3p ³⁄₂','3s',100],[589.6,'3p ½','3s',60]]},
 {ar:'الزئبق',en:'Mercury',sym:'Hg',lv:{'6³P₀':4.667,'6³P₁':4.887,'6³P₂':5.461,'6¹P₁':6.704,'7³S₁':7.730,'6¹D₂':8.845,'6³D₂':8.852},seg:[[4.667,8.852,188,70]],
  ln:[[579,'6¹D₂','6¹P₁',50],[577,'6³D₂','6¹P₁',45],[546,'7³S₁','6³P₂',100],[436,'7³S₁','6³P₁',80],[405,'7³S₁','6³P₀',40]]},
 {ar:'النيون',en:'Neon',sym:'Ne',lv:{'1s₅':16.619,'1s₄':16.671,'1s₃':16.716,'1s₂':16.848,'2p₁₀':18.382,'2p₉':18.555,'2p₈':18.576,'2p₆':18.637,'2p₅':18.693,'2p₄':18.704,'2p₂':18.727,'2p₁':18.966},seg:[[16.619,16.848,188,156],[18.382,18.966,132,70]],
  ln:[[703,'2p₁₀','1s₅',35],[693,'2p₆','1s₂',40],[667,'2p₄','1s₂',35],[659,'2p₂','1s₂',30],[640,'2p₉','1s₅',100],[633,'2p₈','1s₅',55],[626,'2p₅','1s₃',40],[616,'2p₂','1s₃',35],[614,'2p₆','1s₅',60],[609,'2p₄','1s₄',45],[585,'2p₁','1s₂',70]]}];
 var LMIN=380,LMAX=740,SX0=44,SX1=626,M={st:null,paused:false,frozen:0,off:0,step:0,last:0,cur:null};
 var BX=[[560,10,22,'pause'],[586,10,22,'step'],[612,10,22,'reset']];
 var cvEl=document.getElementById('cv');
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='c_spectrum'}catch(e){return false}}
 function pos(e){var rc=cvEl.getBoundingClientRect();return[(e.clientX-rc.left)/rc.width*640,(e.clientY-rc.top)/rc.height*320]}
 function wx(l){return SX0+(l-LMIN)/(LMAX-LMIN)*(SX1-SX0)}
 function xw(x){return Math.max(LMIN,Math.min(LMAX,LMIN+(x-SX0)/(SX1-SX0)*(LMAX-LMIN)))}
 function setCur(x){M.cur=Math.round(xw(x))}
 function rowAt(x,y){var st=M.st;if(!st||x<338||y<62)return -1;var i=Math.floor((y-62)/st.rh);return i>=0&&i<EL[st.e].ln.length?i:-1}
 if(cvEl){var drag=false;
  cvEl.addEventListener('pointerdown',function(e){
   if(!window.YQ_JL_SPEC||!inCur())return;var p=pos(e),x=p[0],y=p[1];
   for(var i=0;i<BX.length;i++){var b=BX[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
    if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
    else if(b[3]==='step'){if(!M.paused){M.paused=true;M.frozen=M.last}M.step=1}
    else{M.st=null;M.paused=false;M.cur=null}
    e.stopPropagation();return}}
   if(y>=204&&y<=304){drag=true;setCur(x);e.stopPropagation();return}
   var r=rowAt(x,y);if(r>=0){M.cur=Math.round(EL[M.st.e].ln[r][0]*10)/10;e.stopPropagation()}},true);
  cvEl.addEventListener('pointermove',function(e){if(drag&&inCur())setCur(pos(e)[0])});
  addEventListener('pointerup',function(){drag=false})}
 /* لون تقريبي للطول الموجي المرئي */
 function rgb(l){var r=0,g=0,b=0,f=1;
  if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;
  if(l<420)f=.55+.45*(l-380)/40;else if(l>700)f=.55+.45*(740-l)/40;
  return[Math.round(255*Math.pow(Math.max(0,r*f),.8)),Math.round(255*Math.pow(Math.max(0,g*f),.8)),Math.round(255*Math.pow(Math.max(0,b*f),.8))]}
 function css(l,a){var c=rgb(l);return'rgba('+c[0]+','+c[1]+','+c[2]+','+(a==null?1:a)+')'}
 function init(tt,e,k){return{lt:tt,t:0,e:e,k:k,ev:[],n:EL[e].ln.map(function(){return 0}),acc:.9,rh:12,next:0}}
 function pick(ln){var s=0,i;for(i=0;i<ln.length;i++)s+=ln[i][3];var r=Math.random()*s;for(i=0;i<ln.length;i++){r-=ln[i][3];if(r<=0)return i}return ln.length-1}
 var TU=.55,TF=.75; /* زمن القفزة على المستويات ثم زمن طيران الفوتون */
 function advance(st,dt){
  if(dt<=0)return;st.t+=dt;var ln=EL[st.e].ln;
  st.acc+=dt*3.2;while(st.acc>=1){st.acc-=1;var i=st.next<ln.length?st.next++:pick(ln);st.ev.push({i:i,a:0})}
  st.ev.forEach(function(q){var was=q.a;q.a+=dt;if(was<TU+TF&&q.a>=TU+TF)st.n[q.i]++});
  st.ev=st.ev.filter(function(q){return q.a<TU+TF+.05})}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function yE(el,E){var s=el.seg,i;for(i=0;i<s.length;i++)if(E<=s[i][1]+.02)break;i=Math.min(i,s.length-1);var q=s[i];return q[2]+(E-q[0])/(q[1]-q[0]||1)*(q[3]-q[2])}
 function arrow(x,y1,y2,c,w){seg(x,y1,x,y2,c,w);var d=y2>y1?1:-1;cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y2);cx.lineTo(x-3.5,y2-d*7);cx.lineTo(x+3.5,y2-d*7);cx.closePath();cx.fill()}
 function wave(x1,y1,x2,y2,l,a){var dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,per=l/42,i;cx.strokeStyle=css(l,a);cx.lineWidth=2;cx.beginPath();
  for(i=0;i<=28;i++){var s=i,o=Math.sin(s/per*6.283)*3.6,px=x2-ux*(28-s)+-uy*o,py=y2-uy*(28-s)+ux*o;if(i)cx.lineTo(px,py);else cx.moveTo(px,py)}cx.stroke()}
 function nearest(el,l){var b=-1,d=4.01,i;for(i=0;i<el.ln.length;i++){var q=Math.abs(el.ln[i][0]-l);if(q<d){d=q;b=i}}return b}
 function draw(st){
  var el=EL[st.e],ln=el.ln,ab=st.k===1,i,en=window.YQ_LANG==='en',nL=ln.length;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var sel=M.cur==null?-1:nearest(el,M.cur);
  if(sel<0&&M.cur==null){for(i=st.ev.length-1;i>=0;i--)if(st.ev[i].a<TU){sel=st.ev[i].i;break}}
  QT((ab?L('طيف امتصاص ','Absorption spectrum · '):L('طيف انبعاث ','Emission spectrum · '))+L(el.ar,el.en),390,22,'#fde68a',13);
  QT(ab?(st.e===0?L('ضوء أبيض يمر خلال ذرات في المستوى n = 2','White light through atoms in level n = 2'):st.e===2?L('ضوء أبيض يمر خلال الغاز','White light passes through the gas'):L('ضوء أبيض يمر خلال ذرات مثارة','White light through excited atoms')):L('تفريغ كهربائي يثير ذرات الغاز','An electric discharge excites the gas'),390,37,'#94a3b8',9);
  /* ===== مخطط مستويات الطاقة ===== */
  box(6,44,324,156);
  QT(L('مستويات الطاقة (eV)','Energy levels (eV)'),168,57,'#cbd5e1',10);
  var names=Object.keys(el.lv),placed=[];
  names.sort(function(a,b){return el.lv[a]-el.lv[b]});
  var labels=names.map(function(n){return{n:n,y:yE(el,el.lv[n])}});
  var gapL=Math.min(10,118/Math.max(1,labels.length-1));
  for(i=0;i<labels.length;i++){labels[i].ly=i?Math.min(labels[i].y,labels[i-1].ly-gapL):labels[i].y}
  labels.forEach(function(q){seg(46,q.y,262,q.y,'#64748b',1.1);seg(262,q.y,272,q.ly,'#334155',1);
   QT('⁦'+q.n+'⁩',290,q.ly+3,'#e2e8f0',8.5);QT('⁦'+el.lv[q.n].toFixed(st.e===2?3:2)+'⁩',25,q.ly+3,'#94a3b8',8.5);seg(40,q.ly,46,q.y,'#334155',1)});
  if(el.seg.length>1){var gy=(el.seg[0][3]+el.seg[1][2])/2;seg(44,gy+3,52,gy-3,'#94a3b8',1.4);seg(44,gy+8,52,gy+2,'#94a3b8',1.4);QT(L('مقياس مقطوع','broken scale'),82,gy+7,'#64748b',8)}
  var colX=function(j){return nL<3?130+j*80:70+j*(180/(nL-1))};
  for(i=0;i<nL;i++){var y1=yE(el,el.lv[ln[i][1]]),y2=yE(el,el.lv[ln[i][2]]),on=i===sel;
   cx.globalAlpha=on?1:.38;arrow(colX(i),ab?y2:y1,ab?y1:y2,css(ln[i][0]),on?3:1.4);cx.globalAlpha=1}
  /* الإلكترونات أثناء القفز */
  st.ev.forEach(function(q){var l=ln[q.i],hi=yE(el,el.lv[l[1]]),lo=yE(el,el.lv[l[2]]),x=colX(q.i),u=q.a/TU,y;
   if(q.a<TU){if(!ab){y=u<.45?lo+(hi-lo)*(u/.45):u<.6?hi:hi+(lo-hi)*((u-.6)/.4)}else{y=u<.45?lo:u<.7?lo+(hi-lo)*((u-.45)/.25):hi;
      if(u<.45){var px=8+(x-8)*(u/.45);wave(8,lo,px,lo,l[0],1)}}
    cx.fillStyle='#38bdf8';cx.beginPath();cx.arc(x,y,4,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1;cx.stroke()}
   else if(q.a<TU+TF){var f=(q.a-TU)/TF,tx=wx(l[0]),ty=232;
    if(!ab)wave(x,lo,x+(tx-x)*f,lo+(ty-lo)*f,l[0],1);
    else{wave(x,hi,x+(326-x)*f,hi-(hi-50)*f*.6,l[0],.75*(1-f*.5))} /* يعاد إصداره في اتجاه عشوائي فيُفقد من الحزمة */ }});
  /* ===== جدول الخطوط ===== */
  box(336,44,298,156);
  var CW=en?[370,436,526,602]:[602,532,448,368],hd=[L('λ (nm)','λ (nm)'),L('ΔE (eV)','ΔE (eV)'),L('الانتقال','Transition'),L('فوتونات','Photons')];
  hd.forEach(function(s,j){QT(s,CW[j],57,'#94a3b8',9)});seg(342,61,628,61,'#243449',1);
  var rh=st.rh=Math.min(18,136/nL);
  for(i=0;i<nL;i++){var l=ln[i],ty=62+i*rh;if(i===sel){cx.fillStyle='rgba(56,189,248,.18)';cx.fillRect(339,ty+.5,292,rh-1)}
   var yy=ty+rh/2+3.2,fz=Math.min(10,rh*.78);cx.fillStyle=css(l[0]);cx.fillRect((en?342:622),ty+2,6,rh-4);
   QT(String(l[0]),CW[0],yy,'#f8fafc',fz);QT((1239.84/l[0]).toFixed(2),CW[1],yy,'#fde68a',fz);QT('⁦'+l[1]+' '+(ab?'←':'→')+' '+l[2]+'⁩',CW[2],yy,'#cbd5e1',fz);
   if(ab)QT('⁦'+l[2]+' → '+l[1]+'⁩',CW[2],yy,'rgba(0,0,0,0)',1);
   QT(String(st.n[i]),CW[3],yy,'#86efac',fz)}
  /* ===== منحنى الشدة ===== */
  var G0=262,GT=221;box(6,204,628,112);
  var spec=function(l){var s=ab?1:0,j;for(j=0;j<nL;j++){var d=(l-ln[j][0])/(nL>8?1.6:2.2);if(d>-4&&d<4){var g=Math.exp(-d*d/2);if(ab)s-=.92*g*Math.min(1,st.n[j]/4)*(.45+.55*ln[j][3]/100);else s=Math.max(s,g*Math.min(1,st.n[j]/4)*(.3+.7*ln[j][3]/100))}}return Math.max(0,Math.min(1,s))};
  cx.beginPath();for(var x=SX0;x<=SX1;x+=1){var y=G0-(G0-GT)*spec(xw(x));if(x===SX0)cx.moveTo(x,y);else cx.lineTo(x,y)}cx.strokeStyle='#e2e8f0';cx.lineWidth=1.3;cx.stroke();
  seg(SX0,G0,SX1,G0,'#475569',1);seg(SX0,GT,SX0,G0,'#475569',1);QT(L('الشدة','Intensity'),25,234,'#94a3b8',8.5);
  /* ===== شريط الطيف ===== */
  cx.fillStyle='#000';cx.fillRect(SX0,267,SX1-SX0,26);
  if(ab){for(x=SX0;x<SX1;x+=1){var lam=xw(x+.5),s=spec(lam);cx.fillStyle=css(lam,s);cx.fillRect(x,267,1.2,26)}}
  else for(i=0;i<nL;i++){if(!st.n[i])continue;var a=Math.min(1,.35+st.n[i]/6)*(.55+.45*ln[i][3]/100);cx.fillStyle=css(ln[i][0],a*.3);cx.fillRect(wx(ln[i][0])-3,267,6,26);cx.fillStyle=css(ln[i][0],a);cx.fillRect(wx(ln[i][0])-1,267,2,26)}
  cx.strokeStyle='#334155';cx.lineWidth=1;cx.strokeRect(SX0+.5,267.5,SX1-SX0-1,25);
  for(var w=380;w<=740;w+=10){var big=(w-400)%50===0;seg(wx(w),293,wx(w),big?299:296,'#64748b',1);if(big)QT(String(w),wx(w),308,'#94a3b8',8.5)}
  QT('nm',632-10,308,'#64748b',8.5);QT(L('الطيف','Spectrum'),25,283,'#94a3b8',8.5);
  /* مؤشر القياس */
  if(M.cur!=null){var X=wx(M.cur);seg(X,208,X,296,'#38bdf8',1.2,[4,3]);
   var txt='λ = '+M.cur+' nm · ΔE = hc/λ = '+(1239.84/M.cur).toFixed(2)+' eV';cx.font='700 10px Cairo,Tahoma';var tw=cx.measureText(txt).width+14,bx=Math.max(SX0+2,Math.min(SX1-tw,X+8));
   cx.fillStyle='rgba(8,47,73,.95)';cx.beginPath();cx.roundRect(bx,206,tw,15,5);cx.fill();QT(txt,bx+tw/2,217,'#e0f2fe',10)}
  else QT(L('اسحب على الطيف لقياس λ','Drag on the spectrum to measure λ'),en?534:522,213,'#64748b',9);
  /* الأزرار */
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var q=BX[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(q[0],q[1],q[2],q[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[i],q[0]+11,q[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm}
 S.c_spectrum.f=function(v,t){
  var res=old.apply(this,arguments);
  if(!window.YQ_JL_SPEC)return res;
  try{
   var real=typeof t==='number'?t:performance.now()/1000,tt;
   if(M.paused){if(M.step){M.frozen+=.1;M.step=0}tt=M.frozen;M.off=real-M.frozen}else tt=real-M.off;M.last=tt;
   var st=M.st,e=Math.max(0,Math.min(4,v.e|0)),k=v.k|0;
   if(!st||st.e!==e||st.k!==k||tt<st.lt-.5||tt-st.lt>3){if(st&&(st.e!==e))M.cur=null;st=M.st=init(tt,e,k)}
   var dt=document.hidden?0:Math.min(.1,Math.max(0,tt-st.lt));st.lt=tt;
   advance(st,dt);draw(st);
  }catch(e){console.warn('JavaLab spectrum fallback',e);window.YQ_JL_SPEC=false}
  return res};
 S.c_spectrum.__jl=1;S.c_spectrum.f0=old;
})();

/* ===== الجولة العاشرة (15 ديسمبر 2026): قانون هوك بمشهد three.js · مفهوم الذائبية بأسلوب JavaLab ===== */

/* ================= 1) G9-PHY-08: حامل ونابض وكتل ومسطرة — الفيزياء والمنحنيات من التجربة نفسها ================= */
(function(){
 if(!S.spring||S.spring.__d3)return;
 var old=S.spring.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,last:0,key:''};
 window.YQ_3D_SPRING=true; /* اجعلها false للرجوع للرسم القديم */
 var RW=296,RH=320,TOP=3.35,L0=1.55,SPAN=4.3,SEG=336,RAD=8,COILS=14;
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D spring',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc)D.sc.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material)q.material.dispose()});if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=null;D.key=''}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 function V(x,y,z){return new D.T.Vector3(x,y,z)}
 function std(c,o){var p={color:c,roughness:.5};for(var q in o)p[q]=o[q];return new D.T.MeshStandardMaterial(p)}
 function mesh(g,m,x,y,z){var o=new D.T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;return o}
 function box(w,h,d,m,x,y,z){return mesh(new D.T.BoxGeometry(w,h,d),m,x,y,z)}
 function cyl(r,h,m,x,y,z,n){return mesh(new D.T.CylinderGeometry(r,r,h,n||24),m,x,y,z)}
 function init(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(RW*k*1.25),Math.round(RH*k*1.25),false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  var sc=new T.Scene();sc.background=new T.Color(0x04070d);
  sc.add(new T.HemisphereLight(0xe6f2ff,0x1b2440,1.1));
  var dl=new T.DirectionalLight(0xffffff,1.9);dl.position.set(3,7,6);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
  var c=dl.shadow.camera;c.left=-5;c.right=5;c.top=6;c.bottom=-5;c.near=1;c.far=20;sc.add(dl);
  var dl2=new T.DirectionalLight(0x93c5fd,.7);dl2.position.set(-6,2,-3);sc.add(dl2);
  var cam=new T.PerspectiveCamera(30,RW/RH,.1,60),az=.2,el=.1,dist=18,cy=.45;
  cam.position.set(Math.sin(az)*Math.cos(el)*dist,cy+Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);cam.lookAt(0,cy,0);cam.updateMatrixWorld();
  D.r=r;D.sc=sc;D.cam=cam;D.key=''}
 /* المدى الظاهر على المسطرة: أصغر مدى يتسع للاهتزاز حتى تظهر الاستطالات الصغيرة بوضوح */
 function span(need){var a=[10,20,30,50,75,100,150,200],i;need*=100;for(i=0;i<a.length;i++)if(a[i]>=need)return a[i];return 200}
 function scene(range,m){
  var T=D.T,sc=D.sc;if(D.g){sc.remove(D.g);D.g.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material)q.material.dispose()})}
  var g=D.g=new T.Group();sc.add(g);
  var steel=std(0xc4ced9,{metalness:.85,roughness:.28}),dark=std(0x273449,{metalness:.6,roughness:.45}),brass=std(0xd4a64a,{metalness:.82,roughness:.3});
  var floor=box(9,.2,4.2,std(0x1c2740,{roughness:.9}),0,-4.05,-.2);floor.receiveShadow=true;g.add(floor);
  /* الحامل */
  g.add(box(2.1,.22,1.5,dark,-1.45,-3.84,0));g.add(cyl(.085,7.7,steel,-1.55,.05,0));
  g.add(box(.34,.34,.34,dark,-1.55,TOP+.1,0));g.add(box(1.75,.12,.16,steel,-.77,TOP+.1,0));g.add(cyl(.05,.16,dark,0,TOP+.02,0));
  /* المسطرة: الصفر عند طرف النابض وهو بطوله الطبيعي */
  var y0=TOP-L0,ru=box(.62,SPAN+.5,.07,std(0xfdf6d8,{roughness:.75}),1.22,y0-SPAN/2+.05,-.06);ru.receiveShadow=true;g.add(ru);
  var tick=std(0x78350f,{roughness:.9}),major=range<=10?1:range<=20?2:range<=30?5:range<=50?5:range<=100?10:range<=150?25:25,minor=major/5,i,n=Math.round(range/minor);
  for(i=0;i<=n;i++){var big=i%5===0,w=big?.28:.15,t=box(w,big?.024:.012,.012,tick,.91+w/2,y0-i*minor/range*SPAN,-.018);t.castShadow=false;g.add(t)}
  D.major=major;D.range=range;D.y0=y0;
  g.add(box(.1,.34,.1,dark,1.22,y0-SPAN-.35,-.06));g.add(box(.9,.2,.7,dark,1.22,-3.85,-.06));
  /* النابض: أنبوب حلزوني تُحدَّث رؤوسه في كل إطار */
  var geo=new T.BufferGeometry(),pos=new Float32Array((SEG+1)*RAD*3),nor=new Float32Array((SEG+1)*RAD*3),idx=[];
  for(i=0;i<SEG;i++)for(var j=0;j<RAD;j++){var a=i*RAD+j,b=i*RAD+(j+1)%RAD,c=a+RAD,d=b+RAD;idx.push(a,b,c,b,d,c)}
  geo.setIndex(idx);geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));
  D.spr=mesh(geo,std(0xdbe4ee,{metalness:.9,roughness:.22}));D.spr.frustumCulled=false;g.add(D.spr);
  /* الحمّالة والأقراص المشقوقة (100 g و 10 g) */
  var h=D.load=new T.Group();g.add(h);
  h.add(mesh(new T.TorusGeometry(.09,.025,8,20),steel,0,-.09,0));
  var big100=Math.floor(m/100),ten=Math.round((m%100)/10),y=-.3;
  h.add(cyl(.028,.25,steel,0,-.29,0,8));
  var parts=[];for(i=0;i<big100;i++)parts.push([.44,.17,brass]);for(i=0;i<ten;i++)parts.push([.34,.045,std(i%2?0xaab6c4:0xd1d9e2,{metalness:.8,roughness:.32})]);
  y=-.38;parts.forEach(function(p){h.add(cyl(p[0],p[1]-.012,p[2],0,y-p[1]/2,0,32));y-=p[1]});
  h.add(cyl(.028,Math.max(.12,-.38-y+.06),steel,0,(-.38+y)/2,0,8));h.add(cyl(.2,.05,steel,0,y-.025,0));D.bottom=y-.05;
  /* المؤشر الأحمر من طرف النابض إلى المسطرة */
  var red=std(0xef4444,{roughness:.4,emissive:0x7f1d1d});
  var nd=cyl(.018,.82,red,.46,0,.02,8);nd.rotation.z=Math.PI/2;h.add(nd);
  var tip=mesh(new T.ConeGeometry(.06,.18,10),red,.93,0,.02);tip.rotation.z=-Math.PI/2;h.add(tip);
  /* مستوى الاتزان */
  D.eq=box(.62,.022,.02,new T.MeshBasicMaterial({color:0xfde047}),1.22,y0,.0);D.eq.castShadow=false;g.add(D.eq)}
 function spring(y1,y2){
  var p=D.spr.geometry.attributes.position.array,nn=D.spr.geometry.attributes.normal.array,R=.27,r=.042,i,j,len=y1-y2,lead=.1,k=0;
  for(i=0;i<=SEG;i++){var u=i/SEG,e=Math.min(1,u*COILS,(1-u)*COILS),a=u*COILS*2*Math.PI,cx_=Math.cos(a)*R*e,cz=Math.sin(a)*R*e,cy=y1-lead-(len-2*lead)*u;
   if(i===0)cy=y1;if(i===SEG)cy=y2;
   var tx=-Math.sin(a)*R*COILS*6.2832,ty=-(len-2*lead),tz=Math.cos(a)*R*COILS*6.2832,tl=Math.hypot(tx,ty,tz)||1;tx/=tl;ty/=tl;tz/=tl;
   var ux=Math.cos(a),uz=Math.sin(a),vx=ty*uz,vy=tz*ux-tx*uz,vz=-ty*ux;
   for(j=0;j<RAD;j++){var b=j/RAD*6.2832,c=Math.cos(b),s=Math.sin(b),mx=ux*c+vx*s,my=vy*s,mz=uz*c+vz*s;
    p[k]=cx_+mx*r;p[k+1]=cy+my*r;p[k+2]=cz+mz*r;nn[k]=mx;nn[k+1]=my;nn[k+2]=mz;k+=3}}
  D.spr.geometry.attributes.position.needsUpdate=true;D.spr.geometry.attributes.normal.needsUpdate=true}
 function prj(x,y,z){var q=V(x,y,z).project(D.cam);return[(q.x+1)/2*RW,(1-q.y)/2*RH]}
 function tag(s,x,y,col,sz){sz=sz||10;cx.font='700 '+sz+'px Cairo,Tahoma';var w=cx.measureText(s).width+10;x=Math.max(w/2+2,Math.min(RW-w/2-2,x));
  cx.fillStyle='rgba(3,6,12,.85)';cx.beginPath();cx.roundRect(x-w/2,y-sz/2-4,w,sz+8,5);cx.fill();QT(s,x,y+sz*.36,col,sz)}
 S.spring.f=function(v,t){
  var res=old.apply(this,arguments); /* الفيزياء والمنحنيات ولوحة القانون كما هي */
  if(!window.YQ_3D_SPRING||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();var q=window.__yqSpring;if(!D.T||!q)return res;
   if(!D.r)init(D.T);
   /* يُختار المدى مرة واحدة عند تغيير المؤشرات ليتسع لسعة الاهتزاز القادمة، فلا تقفز المسطرة أثناء الحركة */
   var pk=v.m+'|'+v.k;if(pk!==D.pk){D.pk=pk;var A=.85*Math.hypot(q.x-q.xe,q.u);D.need=Math.max(q.xe*1.9,q.xe+A,4.5*(A-q.xe))}
   var range=span(D.need),key=range+'|'+v.m;if(key!==D.key){scene(range,+v.m);D.key=key}
   var ppu=SPAN/(range/100),xmin=-(L0-.55)/ppu,xmax=(SPAN+.05)/ppu,xs=Math.max(xmin,Math.min(xmax,q.x)),yb=D.y0-xs*ppu;
   spring(TOP,yb);D.load.position.y=yb;D.eq.position.y=D.y0-q.xe*ppu;D.eq.visible=v.m>0;
   D.r.render(D.sc,D.cam);
   var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.setLineDash([]);cx.beginPath();cx.rect(0,0,RW,RH);cx.clip();cx.drawImage(D.r.domElement,0,0,RW,RH);
   for(var c=0;c<=range+1e-9;c+=D.major){var a=prj(1.42,D.y0-c/range*SPAN,0);QT(String(c),a[0],a[1]+3,'#78350f',8.5)}
   var cm=prj(1.22,D.y0+.2,0);QT('cm',cm[0],cm[1]+2,'#78350f',9);
   /* خط الطول الطبيعي */
   var z0=prj(-.5,D.y0,0),z1=prj(.9,D.y0,0);cx.strokeStyle='rgba(148,163,184,.8)';cx.lineWidth=1;cx.setLineDash([4,3]);cx.beginPath();cx.moveTo(z0[0],z0[1]);cx.lineTo(z1[0],z1[1]);cx.stroke();cx.setLineDash([]);
   tag(L('الطول الطبيعي','Natural length'),z0[0]-34,z0[1],'#cbd5e1',9);
   if(v.m>0){
    tag(L('— مستوى الاتزان','— Equilibrium level'),56,RH-14,'#fde047',9);
    var mid=prj(0,yb+(D.bottom-.38)/2,.45),Fs=Math.max(0,v.k*q.x),top=prj(0,yb,0),bot=prj(0,yb+D.bottom,0),ax=mid[0]-44;
    var lw=Math.min(62,v.m*9.8/1000*12),ls=Math.min(62,Fs*12);
    Qarrow(ax,mid[1],ax,mid[1]+lw,'#f87171',2.4);Qarrow(ax,mid[1],ax,mid[1]-ls,'#60a5fa',2.4);
    tag('W = '+(v.m*9.8/1000).toFixed(2)+' N',ax-34,mid[1]+Math.max(14,lw*.7),'#fca5a5',9);
    tag('Fs = '+Fs.toFixed(2)+' N',ax-34,mid[1]-Math.max(14,ls*.7),'#93c5fd',9);
    tag(v.m+' g',bot[0],Math.min(RH-38,bot[1]+11),'#fbbf24',10)}
   else tag(L('علّق كتلة بتحريك المؤشر','Move the mass slider'),105,250,'#e2e8f0',10);
   tag('x = '+(q.x*100).toFixed(1)+' cm',RW-48,RH-14,'#fca5a5',11);
   tag('k = '+v.k+' N/m',56,RH-33,'#e2e8f0',10);
   QT('3D',RW-14,15,'#67e8f9',10);
   cx.restore();cx.__noMat=nm;
   cx.strokeStyle='rgba(125,211,252,.3)';cx.lineWidth=1;cx.strokeRect(.5,.5,RW-1,RH-1);
  }catch(err){console.warn('3D spring fallback',err);D.fail=1;kill()}
  return res};
 S.spring.__d3=1;S.spring.f0=old;
})();

/* ================= 2) G7-CHM-03: الذائبية بأسلوب JavaLab — جسيمات تغادر البلورة وتعود حتى الإشباع ================= */
(function(){
 if(!S.c_solub||S.c_solub.__jl)return;
 var old=S.c_solub.f;
 window.YQ_JL_SOLUB=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 var FS=[function(T){return 35.7+.04*T},function(T){return 179+2.3*T+.01*T*T},function(T){return 13.3+.9*T+.019*T*T}];
 var SL=[{ar:'ملح الطعام NaCl',en:'Table salt NaCl',c:['#c084fc','#4ade80'],lg:['Na⁺','Cl⁻'],line:'#38bdf8'},
  {ar:'السكر',en:'Sugar',c:['#fbbf24','#fbbf24'],lg:[''],line:'#fbbf24'},
  {ar:'نترات البوتاسيوم KNO₃',en:'Potassium nitrate KNO₃',c:['#a78bfa','#fb7185'],lg:['K⁺','NO₃⁻'],line:'#f472b6'}];
 var G=2,BX0=18,BX1=236,BY0=58,BY1=288,WY=88,R0=3.6,SP=8.2,COLS=Math.floor((BX1-BX0-10)/SP);
 var M={st:null,paused:false,frozen:0,off:0,step:0,last:0,rec:{}};
 var BT=[[560,8,22,'pause'],[586,8,22,'step'],[612,8,22,'reset']];
 var cvEl=document.getElementById('cv');
 function inCur(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='c_solub'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_SOLUB||!inCur())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BT.length;i++){var b=BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause'){M.paused=!M.paused;if(M.paused)M.frozen=M.last}
   else if(b[3]==='step'){if(!M.paused){M.paused=true;M.frozen=M.last}M.step=1}
   else{M.st=null;M.paused=false;M.rec={}}
   e.stopPropagation();return}}},true);
 /* موقع الجسيم رقم i في كومة البلورات: صفوف من الأسفل تتكوم من الوسط */
 function slot(i){var row=Math.floor(i/COLS),c=i%COLS,off=c%2?-(c+1)/2:c/2;return[(BX0+BX1)/2+off*SP+(row%2?SP/2:0),BY1-6-row*SP*.9]}
 function init(tt,s){return{lt:tt,t:0,s:s,sol:[],dis:[],hist:[],acc:0,lacc:0,racc:0,out:0,back:0,win:[],eqT:0}}
 function add(st){st.sol.push({fx:null,fy:BY0-6-Math.random()*20})}
 function dissolve(st){var p=st.sol.pop(),q=slot(st.sol.length),a=-Math.PI*(.15+.7*Math.random());st.dis.push({x:p.fx==null?q[0]:p.fx,y:p.fy==null?q[1]:p.fy,vx:Math.cos(a),vy:Math.sin(a)})}
 function crystal(st){var q=slot(st.sol.length),best=0,bd=1e9,i;for(i=0;i<st.dis.length;i++){var d=Math.abs(st.dis[i].x-q[0])+Math.abs(st.dis[i].y-q[1]);if(d<bd){bd=d;best=i}}var p=st.dis.splice(best,1)[0];st.sol.push({fx:p.x,fy:p.y})}
 function advance(st,v,dt){
  var sol=FS[st.s](v.T),total=Math.round(v.m/G),have=st.sol.length+st.dis.length,i;
  while(have<total){add(st);have++}
  while(have>total){if(st.sol.length)st.sol.pop();else st.dis.pop();have--}
  if(dt<=0)return;st.t+=dt;
  var Ns=sol/G,target=Math.min(total,Math.round(Ns)),k=.55+v.T/90;
  /* Noyes–Whitney: معدل المغادرة k·Ns ومعدل العودة k·N */
  st.acc+=(target-st.dis.length)*(1-Math.exp(-k*dt));
  while(st.acc>=1&&st.sol.length&&st.dis.length<target){dissolve(st);st.acc-=1;st.out++}
  while(st.acc<=-1&&st.dis.length>target){crystal(st);st.acc+=1;st.back++}
  if(st.dis.length===target)st.acc=0;
  /* اتزان ديناميكي: عند الإشباع يغادر جسيم ويعود آخر بالمعدل نفسه */
  if(st.sol.length&&st.dis.length&&st.dis.length===target&&total>Ns){st.lacc+=dt*Math.min(9,1.5+k*3);while(st.lacc>=1){st.lacc-=1;crystal(st);dissolve(st);st.out++;st.back++}}
  var sp=(16+v.T*.7)*dt;
  st.dis.forEach(function(p){var a=(Math.random()-.5)*5*Math.sqrt(dt),c=Math.cos(a),s=Math.sin(a),x=p.vx*c-p.vy*s;p.vy=p.vx*s+p.vy*c;p.vx=x;p.x+=p.vx*sp;p.y+=p.vy*sp;
   var fl=BY1-6-Math.ceil(st.sol.length/COLS)*SP*.9;
   if(p.x<BX0+6){p.x=BX0+6;p.vx=Math.abs(p.vx)}if(p.x>BX1-6){p.x=BX1-6;p.vx=-Math.abs(p.vx)}if(p.y<WY+6){p.y=WY+6;p.vy=Math.abs(p.vy)}if(p.y>fl){p.y=Math.max(fl-1,p.y-60*dt);p.vy=-Math.abs(p.vy)}});
  st.sol.forEach(function(p,i){if(p.fy==null)return;var q=slot(i),u=Math.min(1,dt*7);if(p.fx==null)p.fx=q[0];p.fx+=(q[0]-p.fx)*u;p.fy+=(q[1]-p.fy)*u;if(Math.abs(p.fx-q[0])+Math.abs(p.fy-q[1])<.6)p.fx=p.fy=null});
  st.win.push([st.t,st.out,st.back]);while(st.win.length>2&&st.win[0][0]<st.t-2)st.win.shift();
  if(!st.hist.length||st.t-st.hist[st.hist.length-1][0]>=.1)st.hist.push([st.t,st.dis.length*G]);while(st.hist.length&&st.hist[0][0]<st.t-12)st.hist.shift();
  /* تسجيل القراءة بعد استقرار المحلول */
  var key=st.s+'|'+v.T+'|'+v.m;if(st.dis.length===target){if(st.ek!==key){st.ek=key;st.eqT=0}else st.eqT+=dt;
   if(st.eqT>.8){var a=M.rec[st.s]||(M.rec[st.s]=[]);if(!a.length||a[a.length-1].T!==v.T||a[a.length-1].m!==v.m){a.push({T:v.T,m:v.m,d:Math.min(v.m,sol),r:v.m-sol});if(a.length>5)a.shift()}}}else{st.ek='';st.eqT=0}}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function dot(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r||R0,0,7);cx.fill()}
 function part(st,x,y,i){var s=SL[st.s];if(st.s===1){cx.fillStyle=s.c[0];cx.beginPath();for(var k=0;k<6;k++){var a=k*1.047;cx.lineTo(x+Math.cos(a)*4,y+Math.sin(a)*4)}cx.fill()}else dot(x,y,s.c[i%2])}
 function draw(st,v){
  var s=SL[st.s],sol=FS[st.s](v.T),nd=st.dis.length*G,ns=st.sol.length*G,en=window.YQ_LANG==='en',i;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  QT(L('الذائبية: ','Solubility: ')+L(s.ar,s.en),390,23,'#fde68a',13);
  /* ===== الكأس والماء والجسيمات ===== */
  var settled=st.dis.length===Math.min(Math.round(v.m/G),Math.round(sol/G)),sat=v.m>=sol;
  QT(v.m===0?L('ماء نقي','Pure water'):!settled?(st.dis.length*G<Math.min(v.m,sol)?L('يذوب…','Dissolving…'):L('يترسب…','Crystallising…')):sat?L('مشبع','Saturated'):L('غير مشبع','Unsaturated'),127,70,!settled?'#93c5fd':sat?'#fca5a5':'#86efac',13);
  QT(L('100 g ماء · كل جسيم = 2 g مذاب','100 g water · 1 particle = 2 g solute'),127,83,'#94a3b8',9);
  cx.fillStyle='rgba(56,189,248,.13)';cx.fillRect(BX0,WY,BX1-BX0,BY1-WY);seg(BX0,WY,BX1,WY,'#7dd3fc',1.4);
  cx.strokeStyle='#cbd5e1';cx.lineWidth=2;cx.beginPath();cx.moveTo(BX0-6,BY0-4);cx.lineTo(BX0,BY0);cx.lineTo(BX0,BY1-4);cx.quadraticCurveTo(BX0,BY1+2,BX0+6,BY1+2);cx.lineTo(BX1-6,BY1+2);cx.quadraticCurveTo(BX1,BY1+2,BX1,BY1-4);cx.lineTo(BX1,BY0);cx.stroke();
  for(i=0;i<st.sol.length;i++){var p=st.sol[i],q=slot(i);part(st,p.fx==null?q[0]:p.fx,p.fy==null?q[1]:p.fy,Math.floor(Math.round(q[0]/(SP/2))/2)+Math.floor(i/COLS))}
  st.dis.forEach(function(p,i){part(st,p.x,p.y,i)});
  if(st.s===1){part(st,30,303,0);QT(L('جزيء سكر','Sugar molecule'),en?80:68,306,'#cbd5e1',9)}else{dot(30,303,s.c[0]);QT(s.lg[0],46,306,'#cbd5e1',10);dot(68,303,s.c[1]);QT(s.lg[1],88,306,'#cbd5e1',10)}
  var w0=st.win[0],w1=st.win[st.win.length-1],dtw=w0?Math.max(.5,w1[0]-w0[0]):1,ro=w0?(w1[1]-w0[1])*G/dtw:0,rb=w0?(w1[2]-w0[2])*G/dtw:0;
  QT('↑ '+ro.toFixed(0)+' g/s',150,306,'#86efac',10);QT('↓ '+rb.toFixed(0)+' g/s',207,306,'#fca5a5',10);
  /* ===== ميزان الحرارة ===== */
  var ty0=64,ty1=270,yT=ty1-(ty1-ty0)*v.T/100;cx.fillStyle='#1e293b';cx.beginPath();cx.roundRect(255,ty0-8,10,ty1-ty0+14,5);cx.fill();
  cx.fillStyle='#ef4444';cx.fillRect(258,yT,4,ty1-yT+6);dot(260,ty1+12,'#ef4444',8);
  for(i=0;i<=100;i+=20){var y=ty1-(ty1-ty0)*i/100;seg(266,y,270,y,'#64748b',1);QT(String(i),279,y+3,'#94a3b8',8)}
  QT(v.T+' °C',264,304,'#fca5a5',11);
  /* ===== الكتلة الذائبة مع الزمن ===== */
  box(292,38,342,128);QT(L('الكتلة الذائبة مع الزمن (g)','Dissolved mass vs time (g)'),463,52,'#cbd5e1',10);
  var gx0=322,gx1=622,gy0=152,gy1=62,ym=Math.max(20,Math.ceil(Math.max(v.m,nd)*1.2/20)*20),t0=Math.max(0,st.t-12);
  function X(t){return gx0+(t-t0)/12*(gx1-gx0)}function Y(g){return gy0-Math.max(0,Math.min(1,g/ym))*(gy0-gy1)}
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  for(i=0;i<=2;i++){var g=ym*i/2;seg(gx0,Y(g),gx1,Y(g),'rgba(148,163,184,.14)',1);QT(String(g),308,Y(g)+3,'#94a3b8',8.5)}
  if(v.m>0){seg(gx0,Y(v.m),gx1,Y(v.m),'#94a3b8',1,[2,4]);QT(L('المضاف ','added ')+v.m,gx1-34,Y(v.m)-3,'#94a3b8',8.5)}
  if(sol<=ym){seg(gx0,Y(sol),gx1,Y(sol),'#f87171',1.2,[6,4]);QT(L('حد الإشباع ','limit ')+sol.toFixed(1),gx0+52,Y(sol)-3,'#fca5a5',8.5)}
  cx.strokeStyle=s.line;cx.lineWidth=2;cx.beginPath();st.hist.forEach(function(h,i){if(i)cx.lineTo(X(h[0]),Y(h[1]));else cx.moveTo(X(h[0]),Y(h[1]))});cx.stroke();
  QT('t (s)',612,163,'#64748b',8.5);
  /* ===== منحنى الذائبية ===== */
  box(292,172,186,142);QT(L('منحنى الذائبية (g/100 g)','Solubility curve (g/100 g)'),385,186,'#cbd5e1',9.5);
  var hm=Math.ceil(FS[st.s](100)*1.12/50)*50,hx0=318,hx1=468,hy0=296,hy1=194;
  function HX(T){return hx0+T/100*(hx1-hx0)}function HY(g){return hy0-g/hm*(hy0-hy1)}
  seg(hx0,hy0,hx1,hy0,'#475569',1);seg(hx0,hy0,hx0,hy1,'#475569',1);
  for(i=0;i<=2;i++){seg(hx0,HY(hm*i/2),hx1,HY(hm*i/2),'rgba(148,163,184,.14)',1);QT(String(hm*i/2),305,HY(hm*i/2)+3,'#94a3b8',8.5)}
  [0,50,100].forEach(function(T){QT(String(T),HX(T),307,'#94a3b8',8.5)});QT('°C',442,307,'#64748b',8.5);
  cx.strokeStyle=s.line;cx.lineWidth=2;cx.beginPath();for(i=0;i<=20;i++){var T=i*5;if(i)cx.lineTo(HX(T),HY(FS[st.s](T)));else cx.moveTo(HX(T),HY(FS[st.s](T)))}cx.stroke();
  seg(HX(v.T),hy0,HX(v.T),HY(sol),'#e2e8f0',1,[3,3]);seg(hx0,HY(sol),HX(v.T),HY(sol),'#e2e8f0',1,[3,3]);dot(HX(v.T),HY(sol),'#fff',3.5);
  if(v.m<=hm){cx.strokeStyle=sat?'#f87171':'#86efac';cx.lineWidth=2;cx.beginPath();cx.arc(HX(v.T),HY(v.m),4.5,0,7);cx.stroke()}
  QT(sol.toFixed(1),HX(v.T)+(v.T>70?-22:22),HY(sol)+(v.T>70?-4:11),'#fff',10);
  /* ===== القياسات وجدول البيانات ===== */
  box(484,172,150,142);
  [[L('ذائب','Dissolved'),nd,'#86efac'],[L('غير ذائب','Undissolved'),ns,'#fca5a5']].forEach(function(r,j){var y=188+j*14;QT(r[0],en?520:600,y,'#cbd5e1',9.5);QT(r[1]+' g',en?602:514,y,r[2],10.5)});
  seg(490,208,628,208,'#243449',1);
  var CW=en?[506,556,606]:[612,562,510];[L('T °C','T °C'),L('مضاف g','added g'),L('ذائب g','diss. g')].forEach(function(h,j){QT(h,CW[j],221,'#94a3b8',8.5)});
  var rec=M.rec[st.s]||[];
  if(!rec.length)QT(L('تظهر القراءات عند الاستقرار','Readings appear when steady'),559,256,'#64748b',8.5);
  rec.forEach(function(r,j){var y=237+j*15.5;QT(String(r.T),CW[0],y,'#e2e8f0',9.5);QT(String(r.m),CW[1],y,'#e2e8f0',9.5);QT(r.d.toFixed(r.d%1?1:0),CW[2],y,r.r>0?'#fca5a5':'#86efac',9.5)});
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var b=BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(b[0],b[1],b[2],b[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[i],b[0]+11,b[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm}
 S.c_solub.f=function(v,t){
  var res=old.apply(this,arguments); /* القراءة النصية كما هي */
  if(!window.YQ_JL_SOLUB)return res;
  try{
   var real=typeof t==='number'?t:performance.now()/1000,tt;
   if(M.paused){if(M.step){M.frozen+=.1;M.step=0}tt=M.frozen;M.off=real-M.frozen}else tt=real-M.off;M.last=tt;
   var st=M.st,s=Math.max(0,Math.min(2,v.s|0));
   if(!st||st.s!==s||tt<st.lt-.5||tt-st.lt>3){st=M.st=init(tt,s);var n=Math.round(v.m/G);while(n--)st.sol.push({fx:null,fy:null})}
   var dt=document.hidden?0:Math.min(.1,Math.max(0,tt-st.lt));st.lt=tt;
   advance(st,v,dt);draw(st,v);
  }catch(e){console.warn('JavaLab solubility fallback',e);window.YQ_JL_SOLUB=false}
  return res};
 S.c_solub.__jl=1;S.c_solub.f0=old;
})();

/* ===== الجولة الحادية عشرة (16 ديسمبر 2026): التوصيل الحراري بأسلوب JavaLab · نمذجة DNA بمشهد three.js ===== */

/* ================= 1) G6-CHM-03: قضيب من جسيمات مهتزة يسخن من طرف — معادلة التوصيل الحراري ∂T/∂t = α ∂²T/∂x² ================= */
(function(){
 if(!S.c_metalprop||S.c_metalprop.__jl)return;
 var old=S.c_metalprop.f;
 window.YQ_JL_COND=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 /* التوصيلية k (W/m·K) · الكثافة · السعة الحرارية */
 var MT=[{ar:'نحاس',en:'Copper',k:401,d:8960,c:385,m:1,col:'#fb923c'},
  {ar:'ألمنيوم',en:'Aluminium',k:237,d:2700,c:900,m:1,col:'#cbd5e1'},
  {ar:'حديد',en:'Iron',k:80,d:7870,c:450,m:1,col:'#a8a29e'},
  {ar:'كبريت',en:'Sulfur',k:.27,d:2070,c:710,m:0,col:'#facc15'},
  {ar:'كربون (غرافيت)',en:'Carbon (graphite)',k:8,d:1800,c:710,m:0,col:'#94a3b8'},
  {ar:'خشب',en:'Wood',k:.15,d:600,c:1700,m:0,col:'#d97706'}];
 var N=40,DX=.005,SPEED=20,MELT=55,HOT=100,T0=20,END=900,PT=[10,20,30]; /* مواقع ميزان الحرارة: 5 و10 و15 cm */
 var RX=62,RW=372,RY=92,RH=44,M={st:null,paused:false,step:0,last:0,rec:{}};
 var BT=[[560,6,22,'pause'],[586,6,22,'step'],[612,6,22,'reset']];
 var cvEl=document.getElementById('cv');
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[2]==='التوصيل الحراري'&&cur[3]==='c_metalprop'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_COND||!isMine()||(vals.x|0)!==1)return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BT.length;i++){var b=BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause')M.paused=!M.paused;else if(b[3]==='step'){M.paused=true;M.step=1}else{M.st=null;M.paused=false;M.rec={}}
   e.stopPropagation();return}}},true);
 function init(m,t){var T=[],i;for(i=0;i<=N;i++)T.push(T0);T[0]=HOT;return{m:m,lt:t,t:0,T:T,hist:[[0,T0,T0,T0]],hit:[0,0,0],fall:[0,0,0],el:null}}
 function heat(st,dt){var q=MT[st.m],al=q.k/(q.d*q.c),h=.08,n=Math.ceil(dt/h),s,i;h=dt/n;var r=al*h/(DX*DX),T=st.T,U=T.slice();
  for(s=0;s<n;s++){for(i=1;i<N;i++)U[i]=T[i]+r*(T[i-1]-2*T[i]+T[i+1]);U[N]=T[N]+2*r*(T[N-1]-T[N]);U[0]=HOT;var W=T;T=U;U=W;
   st.t+=h;for(i=0;i<3;i++)if(!st.hit[i]&&T[PT[i]]>=MELT)st.hit[i]=st.t}
  st.T=T;
  var lh=st.hist[st.hist.length-1][0];if(st.t-lh>=Math.max(2,st.t/150))st.hist.push([st.t,T[PT[0]],T[PT[1]],T[PT[2]]])}
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function dot(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 function tcol(T,a){var u=Math.max(0,Math.min(1,(T-T0)/(HOT-T0))),C=[[59,130,246],[168,85,247],[239,68,68],[253,186,116]],p=u*3,i=Math.min(2,p|0),f=p-i;
  return 'rgba('+[0,1,2].map(function(k){return Math.round(C[i][k]+(C[i+1][k]-C[i][k])*f)}).join(',')+','+(a==null?1:a)+')'}
 var COL=['#f87171','#fbbf24','#34d399'];
 function X(i){return RX+i/N*RW}
 function draw(st,v,now){
  var q=MT[st.m],en=window.YQ_LANG==='en',i,j,T=st.T;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  QT(L('التوصيل الحراري: قضيب ','Heat conduction: ')+L(q.ar,q.en+' rod'),370,20,'#fde68a',13);
  /* اللهب ومصدر الحرارة */
  cx.fillStyle='#475569';cx.fillRect(26,RY-6,RX-26,RH+12);
  Qflame(44,RY+RH+38,.8,now);cx.fillStyle='#334155';cx.fillRect(30,RY+RH+38,28,8);
  QT('100 °C',44,RY-12,'#fca5a5',10);
  /* القضيب ملوّن حسب درجة حرارة كل مقطع */
  for(i=0;i<N;i++){cx.fillStyle=tcol((T[i]+T[i+1])/2,.3);cx.fillRect(X(i),RY,RW/N+.6,RH)}
  cx.strokeStyle='#cbd5e1';cx.lineWidth=1.2;cx.strokeRect(RX,RY,RW,RH);
  cx.fillStyle='#64748b';cx.fillRect(RX+RW,RY-3,6,RH+6);
  /* الجسيمات: سعة الاهتزاز تزداد مع درجة الحرارة (المطلقة) */
  var pos=[];for(i=0;i<31;i++){pos.push([]);var u=(i+.5)/31*N,a=Math.floor(u),Tp=T[a]+(T[Math.min(N,a+1)]-T[a])*(u-a),A=.5+4*(Tp-T0)/(HOT-T0);
   for(j=0;j<4;j++){var ph=i*7.3+j*13.7,x=RX+(i+.5)*RW/31+A*Math.sin(now*(17+(ph%5))+ph),y=RY+6+j*(RH-12)/3+A*Math.cos(now*(19+(ph%3))+ph*1.7);pos[i].push([x,y,Tp])}}
  for(i=0;i<31;i++)for(j=0;j<4;j++){var p=pos[i][j];if(i<30)seg(p[0],p[1],pos[i+1][j][0],pos[i+1][j][1],'rgba(226,232,240,.16)',1);if(j<3)seg(p[0],p[1],pos[i][j+1][0],pos[i][j+1][1],'rgba(226,232,240,.16)',1)}
  for(i=0;i<31;i++)for(j=0;j<4;j++){var p2=pos[i][j];dot(p2[0],p2[1],tcol(p2[2]),3.2)}
  /* الإلكترونات الحرة في الفلزات: تنقل الطاقة بسرعة */
  if(q.m){if(!st.el){st.el=[];for(i=0;i<34;i++)st.el.push({x:Math.random(),y:Math.random(),d:Math.random()<.5?-1:1,e:Math.random()})}
   st.el.forEach(function(e){var k=Math.min(N,Math.max(0,Math.round(e.x*N))),Tp=T[k],sp=(.08+.5*(Tp-T0)/(HOT-T0))*(st.dt||0);
    e.x+=e.d*sp;e.y+=(Math.random()-.5)*.1*(st.dt?1:0);if(e.x<0){e.x=0;e.d=1}if(e.x>1){e.x=1;e.d=-1}if(Math.random()<.02&&st.dt)e.d=-e.d;e.y=Math.max(0,Math.min(1,e.y));
    dot(RX+4+e.x*(RW-8),RY+4+e.y*(RH-8),'#67e8f9',1.7)})}
  /* موازين الحرارة وكرات الشمع */
  for(i=0;i<3;i++){var x3=X(PT[i]),Tm=T[PT[i]],h=38*Math.max(0,Math.min(1,Tm/110));
   cx.fillStyle='#1e293b';cx.beginPath();cx.roundRect(x3-4,RY-52,8,46,4);cx.fill();cx.fillStyle=COL[i];cx.fillRect(x3-2,RY-8-h,4,h+4);dot(x3,RY-5,COL[i],4.5);
   QT(Tm.toFixed(0)+' °C',x3+26,RY-38,COL[i],11);
   var fallen=!!st.hit[i];if(fallen){if(!st.fall[i])st.fall[i]=now;var dy=Math.min(20,Math.pow(Math.max(0,now-st.fall[i])*9,2));
     cx.fillStyle='#fef3c7';cx.beginPath();cx.ellipse(x3,RY+RH+10+dy,8,4,0,0,7);cx.fill();seg(x3,RY+RH,x3,RY+RH+4,'#fef3c7',2)}
   else{seg(x3,RY+RH,x3,RY+RH+8,'#94a3b8',1.5);dot(x3,RY+RH+13,'#fef3c7',7)}
   QT((PT[i]*.5)+' cm',x3,RY+RH+43,COL[i],9.5)}
  seg(RX,RY+RH+50,RX+RW,RY+RH+50,'#475569',1);for(i=0;i<=20;i++){var xr=RX+i/20*RW;seg(xr,RY+RH+50,xr,RY+RH+(i%5?53:56),'#64748b',1)}
  QT('0',RX,RY+RH+43,'#64748b',8.5);QT('20 cm',RX+RW-10,RY+RH+43,'#64748b',8.5);
  /* ===== لوحة القياس ===== */
  box(472,34,162,150);
  QT(L(q.ar,q.en),553,52,q.col,13);QT(q.m?L('فلز · موصل جيد','Metal · good conductor'):st.m===4?L('لافلز · توصيل ضعيف','Non-metal · weak'):L('لافلز · رديء التوصيل','Non-metal · poor'),553,70,q.m?'#86efac':'#fca5a5',10.5);
  QT('k ≈ '+q.k+' W/m·K',553,90,'#e2e8f0',11);
  QT(L('⏱ زمن التسخين','⏱ Heating time'),553,112,'#94a3b8',9.5);QT(st.t.toFixed(0)+' s',553,134,'#fde68a',19);
  QT(L('العرض أسرع ×','Shown faster ×')+SPEED,553,151,'#64748b',8.5);
  QT(q.m?L('● إلكترونات حرة تنقل الطاقة','● Free electrons carry energy'):L('الطاقة تنتقل بالاهتزاز فقط','Energy passes by vibration only'),553,173,q.m?'#67e8f9':'#94a3b8',8.5);
  /* ===== الرسم البياني T–t ===== */
  box(6,200,300,116);QT(L('درجة الحرارة (°C) مع الزمن (s)','Temperature (°C) vs time (s)'),156,213,'#cbd5e1',9.5);
  var gx0=34,gx1=294,gy0=302,gy1=222,tm=Math.max(60,Math.ceil(st.t/60)*60);
  function GX(t){return gx0+t/tm*(gx1-gx0)}function GY(c){return gy0-(c-0)/100*(gy0-gy1)}
  [20,55,100].forEach(function(c){seg(gx0,GY(c),gx1,GY(c),c===55?'rgba(254,243,199,.6)':'rgba(148,163,184,.16)',1,c===55?[5,4]:[]);QT(String(c),20,GY(c)+3,'#94a3b8',8.5)});
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  QT(L('انصهار الشمع','wax melts'),gx0+40,GY(55)-3,'#fef3c7',8);
  for(j=0;j<3;j++){cx.strokeStyle=COL[j];cx.lineWidth=1.8;cx.beginPath();st.hist.forEach(function(h,k){if(k)cx.lineTo(GX(h[0]),GY(h[j+1]));else cx.moveTo(GX(h[0]),GY(h[j+1]))});cx.lineTo(GX(st.t),GY(T[PT[j]]));cx.stroke()}
  QT(String(tm),gx1-8,312,'#94a3b8',8.5);QT('0',gx0,312,'#94a3b8',8.5);
  /* ===== جدول البيانات: زمن سقوط الشمع ===== */
  box(314,200,320,116);QT(L('زمن سقوط كرة الشمع (s)','Time for the wax to fall (s)'),474,213,'#cbd5e1',9.5);
  var C=en?[362,458,526,594]:[586,490,422,354];
  QT(L('المادة','Material'),C[0],227,'#94a3b8',8.5);['5 cm','10 cm','15 cm'].forEach(function(h,k){QT(h,C[k+1],227,COL[k],9)});
  M.rec[st.m]={h:st.hit.slice(),over:st.t>=END};
  var keys=Object.keys(M.rec);
  keys.forEach(function(k,r){var y=240+r*14.4,rc=M.rec[k],m=MT[k];QT(L(m.ar,m.en.replace(' (graphite)','')),C[0],y,+k===st.m?'#fff':'#cbd5e1',9.5);
   rc.h.forEach(function(h,n){QT(h?h.toFixed(0):rc.over?L('لم تسقط','not yet'):'—',C[n+1],y,h?'#86efac':'#64748b',9.5)})});
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var b=BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(b[0],b[1],b[2],b[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[i],b[0]+11,b[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm}
 S.c_metalprop.f=function(v,t){
  var res=old.apply(this,arguments); /* القراءة النصية والاختباران الآخران كما هي */
  if(!window.YQ_JL_COND||!isMine()||(v.x|0)!==1){if(M.st&&!isMine()){M.st=null;M.rec={};M.paused=false}return res}
  try{
   var now=typeof t==='number'?t:performance.now()/1000,m=Math.max(0,Math.min(5,v.m|0)),st=M.st;
   if(!st||st.m!==m||now<st.lt-.5){if(st&&now<st.lt-.5)M.rec={};st=M.st=init(m,now)}
   var dt=document.hidden?0:Math.min(.1,Math.max(0,now-st.lt));st.lt=now;
   if(M.paused){dt=0;if(M.step){dt=.5;M.step=0}}
   if(st.t>=END)dt=0;st.dt=dt;
   if(dt>0)heat(st,dt*SPEED);
   draw(st,v,now);
  }catch(e){console.warn('JavaLab conduction fallback',e);window.YQ_JL_COND=false}
  return res};
 S.c_metalprop.__jl=1;S.c_metalprop.f0=old;
})();

/* ================= 2) G8-BIO-02: لولب DNA ثلاثي الأبعاد (يميني، شريطان متعاكسان، روابط هيدروجينية) ================= */
(function(){
 if(!S.c_dna||S.c_dna.__d3)return;
 var old=S.c_dna.f,D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,g:null,n:0,u:null,spin:.4,lt:null,paused:false,drag:null,last:0};
 window.YQ_3D_DNA=true; /* false للرجوع للرسم القديم */
 var B=['A','T','G','C'],PAIR={A:'T',T:'A',G:'C',C:'G'},CL={A:'#ef4444',T:'#3b82f6',G:'#22c55e',C:'#f59e0b'},R=2.15,CX=262;
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D DNA',e)})}catch(e){D.fail=1;D.loading=0}}
 function drop(){if(D.g){D.sc.remove(D.g);D.g.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material)q.material.dispose()});D.g=null}}
 function kill(){try{if(D.sc)drop();if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=D.g=null;D.n=0}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 var cvEl=document.getElementById('cv');
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='c_dna'}catch(e){return false}}
 if(cvEl){cvEl.addEventListener('pointerdown',function(e){if(!window.YQ_3D_DNA||!isMine()||D.fail)return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
   if(x>=606&&y<=34){D.paused=!D.paused;e.stopPropagation();return}D.drag={x:e.clientX,w:rc.width}},true);
  addEventListener('pointermove',function(e){if(D.drag){D.spin+=(e.clientX-D.drag.x)/D.drag.w*7;D.drag.x=e.clientX}});
  addEventListener('pointerup',function(){D.drag=null});addEventListener('pointercancel',function(){D.drag=null})}
 function init(T){
  var k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(640*k*1.2),Math.round(320*k*1.2),false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  var sc=new T.Scene();sc.background=new T.Color(0x04070d);
  sc.add(new T.HemisphereLight(0xeaf4ff,0x1b2440,1.3));
  var a=new T.DirectionalLight(0xffffff,1.8);a.position.set(4,6,8);sc.add(a);
  var b=new T.DirectionalLight(0x93c5fd,.8);b.position.set(-6,1,-4);sc.add(b);
  var cam=new T.PerspectiveCamera(24,2,.1,100);cam.position.set(0,0,23.6);cam.lookAt(0,0,0);
  /* إزاحة المشهد ليتمركز اللولب يسار لوحة الشرح */
  cam.setViewOffset(640,320,320-CX,0,640,320);cam.updateMatrixWorld();cam.updateProjectionMatrix();
  D.r=r;D.sc=sc;D.cam=cam}
 function build(n){
  var T=D.T;drop();var g=D.g=new T.Group();D.sc.add(g);D.n=n;D.u=null;
  function mat(c,o){var p={color:c,roughness:.38,metalness:.15};for(var q in o)p[q]=o[q];return new T.MeshStandardMaterial(p)}
  var cyl=new T.CylinderGeometry(1,1,1,10),sph=new T.SphereGeometry(1,16,12),pent=new T.CylinderGeometry(1,1,1,5),
   mP=mat(0xfbbf24),mS=mat(0xcbd5e1),mB=[mat(0x38bdf8),mat(0xc084fc)],mH=mat(0xffffff,{emissive:0x64748b}),mBase={};
  B.forEach(function(b){mBase[b]=mat(new T.Color(CL[b]))});
  function add(geo,m){var o=new T.Mesh(geo,m);g.add(o);return o}
  D.pairs=[];D.back=[[],[]];
  var rise=Math.min(.62,7.8/n);D.rise=rise;
  var sr=Math.min(.3,rise*.55),br=Math.min(.2,rise*.36);
  for(var i=0;i<n;i++){var a=B[(i*7+3)%4],b=PAIR[a],two=(a==='A'||a==='T'),q={a:a,b:b,p:[add(sph,mP),add(sph,mP)],s:[add(pent,mS),add(pent,mS)],h:[add(cyl,mBase[a]),add(cyl,mBase[b])],hb:[]};
   q.p.forEach(function(o){o.scale.setScalar(sr)});q.s.forEach(function(o){o.scale.set(sr*.92,sr*.8,sr*.92);o.rotation.x=Math.PI/2});
   for(var k=0;k<(two?2:3);k++)q.hb.push(add(sph,mH));q.hb.forEach(function(o){o.scale.setScalar(Math.min(.085,br*.42))});q.br=br;D.pairs.push(q)}
  /* عمودا السكر والفوسفات: قطع أنبوبية ناعمة */
  for(var s=0;s<2;s++)for(var j=0;j<(n-1)*5;j++)D.back[s].push(add(cyl,mB[s]));
 }
 var UP,A_,B_;
 function link(o,p,q,r){var d=B_.copy(q).sub(p),len=d.length();o.position.copy(p).addScaledVector(d,.5);o.scale.set(r,len,r);o.quaternion.setFromUnitVectors(UP,d.normalize())}
 /* موضع الشريط s عند الموقع i (كسري): u=0 لولب، u=1 سلم مفرود */
 function at(s,i,u,out){var n=D.n,tw=.598*(1-u),sep=2.4+(Math.PI-2.4)*u,th=(n-1-i-(n-1)/2)*tw+s*sep,base=-Math.PI/2,sp=Math.atan2(Math.sin(D.spin-base),Math.cos(D.spin-base));
  th+=base+sp*(1-u);return out.set(R*Math.sin(th),((n-1)/2-i)*D.rise,R*Math.cos(th))}
 function place(u){
  var T=D.T,n=D.n,V=function(){return new T.Vector3()};if(!UP){UP=new T.Vector3(0,1,0);A_=V();B_=V()}
  var p0=V(),p1=V(),m=V(),a0=V(),a1=V(),e0=V(),e1=V(),t=V();
  D.pairs.forEach(function(q,i){at(0,i,u,p0);at(1,i,u,p1);q.p[0].position.copy(p0);q.p[1].position.copy(p1);
   a0.copy(p0).lerp(p1,.11);a1.copy(p1).lerp(p0,.11);q.s[0].position.copy(a0);q.s[1].position.copy(a1);
   /* البيورين (A, G) أطول من البيريميدين (T, C) */
   var fa=(q.a==='A'||q.a==='G')?.56:.44;m.copy(a0).lerp(a1,fa);
   e0.copy(a0).lerp(a1,fa-.045);e1.copy(a0).lerp(a1,fa+.045);
   link(q.h[0],a0,e0,q.br);link(q.h[1],e1,a1,q.br);
   var nb=q.hb.length;q.hb.forEach(function(o,k){var off=(k-(nb-1)/2)*Math.min(.17,q.br*.9);o.position.copy(e0).lerp(e1,.5);o.position.y+=off});
   q.lab=[[(a0.x+e0.x)/2,(a0.y+e0.y)/2,(a0.z+e0.z)/2],[(a1.x+e1.x)/2,(a1.y+e1.y)/2,(a1.z+e1.z)/2]];q.end=[p0.x,p0.y,p0.z,p1.x,p1.y,p1.z]});
  for(var s=0;s<2;s++)D.back[s].forEach(function(o,j){at(s,j/5,u,p0);at(s,(j+1)/5,u,p1);link(o,p0,p1,.085)})}
 function prj(x,y,z){var q=new D.T.Vector3(x,y,z).project(D.cam);return[(q.x+1)/2*640,(1-q.y)/2*320]}
 function badge(s,x,y,col,al){cx.globalAlpha=al;cx.fillStyle='rgba(3,6,12,.82)';cx.beginPath();cx.arc(x,y,6.6,0,7);cx.fill();cx.strokeStyle=col;cx.lineWidth=1.3;cx.stroke();cx.fillStyle='#fff';cx.font='800 9px Cairo,Tahoma';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(s,x,y+.5);cx.textAlign='start';cx.textBaseline='alphabetic';cx.globalAlpha=1}
 S.c_dna.f=function(v,t){
  var res=old.apply(this,arguments); /* القراءة النصية كما هي */
  if(!window.YQ_3D_DNA||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;
   if(!D.r)init(D.T);
   var n=Math.max(4,Math.min(16,v.n|0)),now=typeof t==='number'?t:performance.now()/1000,dt=D.lt==null?0:Math.min(.1,Math.max(0,now-D.lt));D.lt=now;
   if(!D.g||D.n!==n)build(n);
   var goal=v.sh?1:0;if(D.u==null)D.u=goal;D.u+=Math.max(-dt*1.4,Math.min(dt*1.4,goal-D.u));
   if(!D.paused&&!D.drag&&!v.sh)D.spin+=dt*.7;
   var u=D.u*D.u*(3-2*D.u);place(u);D.r.render(D.sc,D.cam);
   var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.drawImage(D.r.domElement,0,0,640,320);
   var labs=[];D.pairs.forEach(function(q){[0,1].forEach(function(s){var p=q.lab[s];labs.push({z:p[2],p:p,s:s?q.b:q.a})})});
   labs.sort(function(a,b){return a.z-b.z});labs.forEach(function(o){var p=prj(o.p[0],o.p[1],o.p[2]),al=u+(1-u)*(o.z<-.3?.25:1);badge(o.s,p[0],p[1],CL[o.s],al)});
   /* اتجاها الشريطين: متعاكسان */
   var f=D.pairs[0].end,l=D.pairs[n-1].end;
   [[f,0,"5'",-13],[f,3,"3'",-13],[l,0,"3'",17],[l,3,"5'",17]].forEach(function(e){var p=prj(e[0][e[1]],e[0][e[1]+1],e[0][e[1]+2]);QT(e[2],p[0],p[1]+e[3],'#e2e8f0',10)});
   /* ===== لوحة الشرح ===== */
   cx.fillStyle='rgba(11,18,32,.94)';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(438,40,194,270,9);cx.fill();cx.stroke();
   QT(L('قاعدة ازدواج القواعد','Base pairing rule'),535,58,'#fde68a',12);
   function chip(b,x,y){cx.fillStyle=CL[b];cx.beginPath();cx.roundRect(x-11,y-11,22,17,4);cx.fill();cx.fillStyle='#04070d';cx.font='800 11px Cairo,Tahoma';cx.textAlign='center';cx.fillText(b,x,y+1.5);cx.textAlign='start'}
   function bonds(k,x,y){for(var i=0;i<k;i++){cx.strokeStyle='#e2e8f0';cx.lineWidth=1.4;cx.setLineDash([2,2]);cx.beginPath();var yy=y-3+(i-(k-1)/2)*4.5;cx.moveTo(x-13,yy);cx.lineTo(x+13,yy);cx.stroke();cx.setLineDash([])}}
   var en=window.YQ_LANG==='en';
   [['A','T',2,80],['G','C',3,104]].forEach(function(r){chip(r[0],466,r[3]);bonds(r[2],492,r[3]);chip(r[1],518,r[3]);QT(r[2]===2?L('رابطتان H','2 H-bonds'):L('3 روابط H','3 H-bonds'),582,r[3],'#cbd5e1',10)});
   var seq=D.pairs.map(function(q){return q.a}).join(''),com=D.pairs.map(function(q){return q.b}).join(''),hb=D.pairs.reduce(function(s,q){return s+q.hb.length},0);
   function mono(s,y,lbl){QT(lbl,535,y,'#94a3b8',9);var w=Math.min(11,176/s.length),x0=535-w*s.length/2;cx.font='800 12px monospace';cx.textAlign='center';for(var i=0;i<s.length;i++){cx.fillStyle=CL[s[i]];cx.fillText(s[i],x0+w*(i+.5),y+15)}cx.textAlign='start'}
   mono(seq,128,L("الشريط الأول \u20665'→3'\u2069","Strand 1  5'→3'"));mono(com,162,L("الشريط المكمل \u20663'→5'\u2069","Complement  3'→5'"));
   QT(L('الروابط الهيدروجينية: ','Hydrogen bonds: ')+hb,535,200,'#e2e8f0',10.5);
   QT(L('عدد اللفات ≈ ','Turns ≈ ')+(n/10.5).toFixed(1)+L(' (10.5 زوج/لفة)',' (10.5 bp/turn)'),535,218,'#a5f3fc',10);
   [['#fbbf24',L('فوسفات','Phosphate'),240],['#cbd5e1',L('سكر خماسي','Deoxyribose sugar'),256],['#38bdf8',L('العمود الأول','Backbone 1'),272],['#c084fc',L('العمود الثاني','Backbone 2'),288]].forEach(function(r){cx.fillStyle=r[0];cx.beginPath();cx.arc(en?456:612,r[2]-3,5,0,7);cx.fill();QT(r[1],535,r[2],'#e2e8f0',10)});
   QT(u>.5?L('سلم مفرود','Unwound ladder'):L('لولب مزدوج · اسحب للتدوير','Double helix · drag to rotate'),130,308,'#94a3b8',10);
   cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.beginPath();cx.roundRect(610,8,22,22,5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(D.paused?'▶':'⏸',621,20);cx.textAlign='start';cx.textBaseline='alphabetic';
   QT('3D',20,18,'#67e8f9',10);
   cx.restore();cx.__noMat=nm;
  }catch(err){console.warn('3D DNA fallback',err);D.fail=1;kill()}
  return res};
 S.c_dna.__d3=1;S.c_dna.f0=old;
})();

/* ===== الجولة الثانية عشرة (17 ديسمبر 2026): السقوط الحر بأسلوب JavaLab · أطوار القمر بمشهد three.js ===== */

/* ================= 1) G10-PHY-07: قياس تسارع السقوط الحر — h = ½ g t² · v = g t ================= */
(function(){
 if(!S.c_freefall||S.c_freefall.__jl)return;
 var old=S.c_freefall.f;
 window.YQ_JL_FALL=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 var G=9.8,SLOW=.5,DT_PH=.05,M={h:null,t:0,hold:0,paused:false,step:0,last:null,recs:[]};
 var BT=[[560,6,22,'pause'],[586,6,22,'step'],[612,6,22,'reset']];
 var cvEl=document.getElementById('cv');
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='c_freefall'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_FALL||!isMine())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BT.length;i++){var b=BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause')M.paused=!M.paused;else if(b[3]==='step'){M.paused=true;M.step=1}else{M.t=0;M.hold=0;M.paused=false;M.recs=[]}
   e.stopPropagation();return}}},true);
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function dot(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 function draw(h){
  var en=window.YQ_LANG==='en',T=Math.sqrt(2*h/G),t=Math.min(M.t,T),y=Math.min(h,.5*G*t*t),v=G*t,landed=M.t>=T-1e-9,i,k;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  QT(L('قياس تسارع السقوط الحر','Measuring free-fall acceleration'),440,21,'#fde68a',13);
  /* ===== الجهاز: مقياس ثابت (3 m) فيظهر تغيّر الارتفاع حقيقيًا ===== */
  var Y0=70,PX=74;function Y(m){return Y0+m*PX}
  cx.fillStyle='#64748b';cx.fillRect(22,48,5,256);cx.fillStyle='#334155';cx.fillRect(8,302,126,7);
  cx.fillStyle='#e2e8f0';cx.fillRect(36,Y0,14,3*PX);
  for(i=0;i<=30;i++){var yy=Y(i/10);seg(36,yy,36+(i%5?4:8),yy,'#0f172a',1);if(i%5===0)QT((i/10).toFixed(1),61,yy+3,'#94a3b8',8.5)}
  QT('m',43,Y(3)+10,'#94a3b8',8.5);
  cx.fillStyle='#475569';cx.fillRect(27,Y0-20,70,5);cx.fillStyle='#b45309';cx.fillRect(86,Y0-16,20,9);cx.fillStyle='#64748b';cx.fillRect(88,Y0-16,16,9);
  [[Y0,'1'],[Y(h),'2']].forEach(function(g,n){var on=n===0?M.t>0:landed;cx.fillStyle='#1d4ed8';cx.fillRect(76,g[0]-4,7,8);cx.fillRect(110,g[0]-4,7,8);seg(83,g[0],110,g[0],on?'#22c55e':'rgba(248,113,113,.85)',1.2);seg(66,g[0],76,g[0],'#1d4ed8',2);QT(L('بوابة ','Gate ')+g[1],133,g[0]+(n?11:-5),on?'#86efac':'#93c5fd',8.5)});
  seg(124,Y0,124,Y(h),'#fbbf24',1.2);seg(120,Y0,128,Y0,'#fbbf24',1);seg(120,Y(h),128,Y(h),'#fbbf24',1);
  QT('h = '+h.toFixed(1)+' m',134,(Y0+Y(h))/2+3,'#fbbf24',9.5);
  dot(96,Y(y),'#ef4444',6.5);dot(94,Y(y)-2,'#fecaca',2);
  /* ===== التصوير المتعاقب (مكبَّر على طول h) ===== */
  box(158,44,108,270);QT(L('تصوير متعاقب','Strobe photo'),212,57,'#cbd5e1',9.5);QT(L('صورة كل ','one image / ')+DT_PH+' s',212,69,'#94a3b8',8.5);
  var s0=84,s1=300;function SY(m){return s0+m/h*(s1-s0)}
  seg(178,s0,178,s1,'#475569',1);for(i=0;i<=5;i++){var sy=s0+i/5*(s1-s0);seg(174,sy,178,sy,'#64748b',1);QT((h*i/5).toFixed(2),168,sy-3,'#64748b',7.5)}
  var prevY=0,lastLab=-99;
  for(k=0;k*DT_PH<=t+1e-9;k++){var ti=k*DT_PH,yi=.5*G*ti*ti;dot(198,SY(yi),'rgba(239,68,68,.85)',4.2);
   if(k){var mid=(SY(prevY)+SY(yi))/2;if(SY(yi)-SY(prevY)>10&&mid-lastLab>10){seg(208,SY(prevY),214,SY(prevY),'#fbbf24',1);seg(208,SY(yi),214,SY(yi),'#fbbf24',1);seg(211,SY(prevY),211,SY(yi),'#fbbf24',1);QT(((yi-prevY)*100).toFixed(1)+' cm',238,mid+3,'#fde68a',8.5);lastLab=mid}}
   prevY=yi}
  dot(198,SY(y),'#ef4444',5);
  /* ===== الرسم البياني v–t ===== */
  box(272,44,362,156);QT(L('السرعة (m/s) مع الزمن (s)','Speed (m/s) vs time (s)'),453,57,'#cbd5e1',9.5);
  var x0=300,x1=622,y0=184,y1=68,tm=.8,vm=8;function GX(a){return x0+a/tm*(x1-x0)}function GY(a){return y0-a/vm*(y0-y1)}
  for(i=0;i<=4;i++){seg(x0,GY(i*2),x1,GY(i*2),'rgba(148,163,184,.15)',1);QT(String(i*2),x0-10,GY(i*2)+3,'#94a3b8',8.5)}
  for(i=0;i<=4;i++){seg(GX(i*.2),y0,GX(i*.2),y1,'rgba(148,163,184,.15)',1);QT((i*.2).toFixed(1),GX(i*.2),y0+11,'#94a3b8',8.5)}
  seg(x0,y0,x1,y0,'#475569',1);seg(x0,y0,x0,y1,'#475569',1);
  seg(x0,y0,GX(t),GY(v),'#22d3ee',2);for(k=0;k*DT_PH<=t+1e-9;k++)dot(GX(k*DT_PH),GY(G*k*DT_PH),'#67e8f9',2.6);
  dot(GX(t),GY(v),'#fde047',4);seg(GX(T),y0,GX(T),GY(G*T),'rgba(253,224,71,.5)',1,[4,3]);
  cx.fillStyle='rgba(3,7,18,.85)';cx.fillRect(x0+6,66,118,48);
  QT('⏱ t = '+t.toFixed(3)+' s',x0+65,79,'#fde68a',12);QT('v = '+v.toFixed(2)+' m/s',x0+65,94,'#67e8f9',11);QT('y = '+y.toFixed(2)+' m',x0+65,108,'#fca5a5',11);
  QT(L('الميل = g = 9.8 m/s²','slope = g = 9.8 m/s²'),550,174,'#86efac',10);
  QT(L('العرض أبطأ مرتين','shown at half speed'),385,179,'#64748b',8.5);
  /* ===== جدول البيانات ===== */
  box(272,206,362,108);QT(L('جدول القياسات','Measurements'),453,219,'#cbd5e1',9.5);
  var C=en?[308,378,452,560]:[598,528,454,346];
  ['h (m)','t (s)','t² (s²)','g = 2h/t² (m/s²)'].forEach(function(s,n){QT(s,C[n],235,'#94a3b8',9)});seg(282,241,624,241,'#243449',1);
  M.recs.forEach(function(r,n){var yy=255+n*16,c=Math.abs(r-h)<1e-6?'#fff':'#cbd5e1',Ti=Math.sqrt(2*r/G);[r.toFixed(1),Ti.toFixed(3),(Ti*Ti).toFixed(3),(2*r/(Ti*Ti)).toFixed(2)].forEach(function(s,m){QT(s,C[m],yy,m===3?'#86efac':c,10)})});
  if(!M.recs.length)QT(L('انتظر حتى تقطع الكرة البوابة الثانية، ثم غيّر الارتفاع','Wait for gate 2, then change the height'),453,270,'#64748b',9.5);
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var b=BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(b[0],b[1],b[2],b[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[i],b[0]+11,b[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm}
 S.c_freefall.f=function(v,t){
  var res=old.apply(this,arguments); /* القراءة النصية كما هي */
  if(!window.YQ_JL_FALL||!isMine())return res;
  try{
   var now=typeof t==='number'?t:performance.now()/1000,h=+v.h;
   if(M.last!=null&&now<M.last-.5){M.recs=[];M.h=null}
   if(M.h!==h){M.h=h;M.t=0;M.hold=0;M.paused=false}
   var dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));M.last=now;
   var T=Math.sqrt(2*h/G),adv=dt*SLOW;
   if(M.paused){adv=0;dt=0;if(M.step){adv=.02;M.step=0}}
   if(M.t<T)M.t=Math.min(T,M.t+adv);else{M.hold+=dt;if(M.hold>2.2){M.t=0;M.hold=0}}
   if(M.t>=T&&!M.recs.some(function(r){return Math.abs(r-h)<1e-6})){M.recs.push(h);if(M.recs.length>4)M.recs.shift()}
   draw(h);
  }catch(e){console.warn('JavaLab free fall fallback',e);window.YQ_JL_FALL=false}
  return res};
 S.c_freefall.__jl=1;S.c_freefall.f0=old;
})();

/* ================= 2) G7-EAR-05: أطوار القمر — الشمس والأرض والقمر بمشهد three.js + القمر كما يُرى من الأرض ================= */
(function(){
 if(!S.moon||S.moon.__d3)return;
 var old=S.moon.f,D={T:null,loading:0,fail:0,r:null,last:0},TP=29.53,RM=2.5;
 window.YQ_3D_MOON=true; /* false للرجوع للرسم القديم */
 var NM=[[0,'محاق','New moon'],[1.8,'هلال متزايد','Waxing crescent'],[6.4,'تربيع أول','First quarter'],[9,'أحدب متزايد','Waxing gibbous'],[13.8,'بدر','Full moon'],[15.8,'أحدب متناقص','Waning gibbous'],[21.1,'تربيع أخير','Last quarter'],[23.6,'هلال متناقص','Waning crescent'],[27.7,'محاق','New moon']];
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='moon'}catch(e){return false}}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D moon',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{[D.sc,D.mini].forEach(function(s){if(s)s.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material){if(q.material.map)q.material.map.dispose();q.material.dispose()}})});if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.mini=null}
 setInterval(function(){if(D.r&&(!isMine()||performance.now()-D.last>8000))kill()},3000);
 /* خامات إجرائية: ضجيج ثلاثي الأبعاد على سطح الكرة (بلا خط وصل) */
 function hs(x,y,z){var s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
 function ns(x,y,z){var i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=x-i,g=y-j,h=z-k;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);
  function m(a,b,t){return a+(b-a)*t}return m(m(m(hs(i,j,k),hs(i+1,j,k),f),m(hs(i,j+1,k),hs(i+1,j+1,k),f),g),m(m(hs(i,j,k+1),hs(i+1,j,k+1),f),m(hs(i,j+1,k+1),hs(i+1,j+1,k+1),f),g),h)}
 function fbm(x,y,z){return ns(x,y,z)*.55+ns(x*2.1,y*2.1,z*2.1)*.3+ns(x*4.4,y*4.4,z*4.4)*.15}
 function tex(T,fn){var w=384,h=192,c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;
  for(var j=0;j<h;j++){var th=(j+.5)/h*Math.PI;for(var i=0;i<w;i++){var ph=(i+.5)/w*Math.PI*2,x=-Math.cos(ph)*Math.sin(th),y=Math.cos(th),z=Math.sin(ph)*Math.sin(th),col=fn(x,y,z),o=(j*w+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}}
  g.putImageData(im,0,0);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 function earthCol(x,y,z){if(Math.abs(y)>.93)return[236,242,248];var n=fbm(x*2+5,y*2+2,z*2+8),cl=fbm(x*4+19,y*7,z*4);if(cl>.66)return[235,240,246];if(n>.53)return n>.62?[176,148,96]:[62,136,72];return[28,92,186]}
 var MARIA=[[-.35,.5,.3],[.2,.45,.22],[.05,.15,.2],[-.55,.05,.3],[.45,.1,.18],[-.2,-.3,.24]];
 /* وجه القمر المواجه للأرض هو اتجاه +z في إحداثيات الكرة */
 function moonCol(x,y,z){var v=188+(fbm(x*5+3,y*5,z*5)-.5)*80;if(z>0)for(var i=0;i<MARIA.length;i++){var m=MARIA[i],r=Math.hypot(x-m[0],y-m[1])/m[2]+(fbm(x*9,y*9,z*9)-.5)*.8;if(r<1){v-=58*Math.min(1,(1-r)*3);break}}
  var c=ns(x*13,y*13,z*13);if(c>.78)v+=(c-.78)*190;var c2=ns(x*22+7,y*22,z*22);if(c2>.8)v-=(c2-.8)*180;return[v,v,v*1.02]}
 function init(T){
  var mob=/Mobi|Android/i.test(navigator.userAgent),k=Math.min(window.devicePixelRatio||1,mob?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(640*k*1.2),Math.round(320*k*1.2),false);D.pr=Math.round(640*k*1.2)/640;
  var sc=D.sc=new T.Scene();sc.background=new T.Color(0x02050e);
  var sp=[],i;for(i=0;i<420;i++){var u=hs(i,1,2)*2-1,a=hs(i,3,4)*6.283,q=Math.sqrt(1-u*u);sp.push(40*q*Math.cos(a),40*u,40*q*Math.sin(a))}
  var sgm=new T.BufferGeometry();sgm.setAttribute('position',new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(sgm,new T.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,transparent:true,opacity:.6})));
  var W=D.w=new T.Group();sc.add(W);
  sc.add(new T.AmbientLight(0xffffff,.13));
  var sun=new T.DirectionalLight(0xfff4e0,3.1);sun.position.set(-10,0,0);W.add(sun);W.add(sun.target);
  var gc=document.createElement('canvas');gc.width=gc.height=128;var g=gc.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(255,252,225,1)');gr.addColorStop(.28,'rgba(253,224,71,.95)');gr.addColorStop(.5,'rgba(251,146,60,.4)');gr.addColorStop(1,'rgba(251,146,60,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  var spr=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),depthWrite:false,transparent:true}));spr.position.set(-4.5,0,0);spr.scale.set(2.2,2.2,1);W.add(spr);
  [-1.2,-.6,.6,1.2].forEach(function(z){var ar=new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(-3.95,0,z),.75,0xfacc15,.2,.11);W.add(ar)});
  D.earth=new T.Mesh(new T.SphereGeometry(.72,48,32),new T.MeshStandardMaterial({map:tex(T,earthCol),roughness:.85}));D.earth.rotation.order='ZYX';W.add(D.earth);
  W.add(new T.Mesh(new T.SphereGeometry(.77,32,20),new T.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.14,depthWrite:false})));
  var mt=tex(T,moonCol);D.moon=new T.Mesh(new T.SphereGeometry(.34,48,32),new T.MeshStandardMaterial({map:mt,roughness:1}));W.add(D.moon);
  function ring(rad,tube,col,op){return new T.Mesh(new T.TorusGeometry(rad,tube,6,72),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op}))}
  var orb=ring(RM,.008,0x94a3b8,.5);orb.rotation.x=Math.PI/2;W.add(orb);
  D.r1=ring(.352,.011,0xfacc15,1);D.r1.rotation.y=Math.PI/2;W.add(D.r1); /* حدّ الليل والنهار على القمر */
  D.r2=ring(.366,.011,0x22d3ee,1);W.add(D.r2); /* حدّ النصف المرئي من الأرض */
  D.line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(1,0,0)]),new T.LineBasicMaterial({color:0x22d3ee,transparent:true,opacity:.45}));W.add(D.line);
  D.cam=new T.PerspectiveCamera(24,2,.1,120);
  /* المشهد الصغير: القمر كما يراه راصد على الأرض */
  var mn=D.mini=new T.Scene();mn.background=new T.Color(0x0a1220);mn.add(new T.AmbientLight(0xffffff,.035));D.ml=new T.DirectionalLight(0xffffff,3);mn.add(D.ml);
  mn.add(new T.Mesh(new T.SphereGeometry(1,64,48),new T.MeshStandardMaterial({map:mt,roughness:1})));
  D.mc=new T.OrthographicCamera(-1.04,1.04,1.04,-1.04,.1,20);D.mc.position.set(0,0,5);
  D.r=r}
 function prj(x,y,z){var q=new D.T.Vector3(x,y,z);D.w.localToWorld(q);q.project(D.cam);return[(q.x+1)/2*640,(1-q.y)/2*320]}
 function draw(v,t){
  var T=D.T,d=+v.d,ph=d/TP*2*Math.PI,i,en=window.YQ_LANG==='en',yaw=Q3.yaw,pt=Math.max(.12,Math.min(1.45,Q3.pitch)),DS=14.6,pr=D.pr;
  var mx=-Math.cos(ph)*RM,mz=Math.sin(ph)*RM,fr=(1-Math.cos(ph))/2,nm=NM[0];NM.forEach(function(q){if(d>=q[0])nm=q});
  var cm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);
  /* 1) القمر من الأرض: الإضاءة من الاتجاه نفسه (متزايد ← الجانب الأيمن مضاء) */
  D.ml.position.set(Math.sin(ph)*5,0,-Math.cos(ph)*5);var side=150;D.r.setViewport(0,0,side,side);D.r.setScissor(0,0,side,side);D.r.setScissorTest(true);D.r.render(D.mini,D.mc);
  var mcv=D.mc2||(D.mc2=document.createElement('canvas'));mcv.width=mcv.height=side;var mg=mcv.getContext('2d');mg.drawImage(D.r.domElement,0,D.r.domElement.height-side,side,side,0,0,side,side);
  /* 2) المشهد الرئيسي */
  D.r.setScissorTest(false);D.r.setViewport(0,0,D.r.domElement.width,D.r.domElement.height);
  D.w.rotation.y=yaw;D.cam.position.set(0,Math.sin(pt)*DS,Math.cos(pt)*DS);D.cam.lookAt(0,0,0);D.cam.setViewOffset(640,320,320-232,160-176,640,320);D.cam.updateMatrixWorld();D.cam.updateProjectionMatrix();D.w.updateMatrixWorld();
  D.earth.rotation.y=t*.35;
  D.moon.position.set(mx,0,mz);D.moon.rotation.y=Math.atan2(-mx,-mz); /* مقيَّد مدّيًا: الوجه نفسه نحو الأرض */
  D.r1.position.copy(D.moon.position);D.r2.position.copy(D.moon.position);D.r2.rotation.y=Math.atan2(-mx,-mz);
  var a=D.line.geometry.attributes.position;a.setXYZ(0,0,0,0);a.setXYZ(1,mx,0,mz);a.needsUpdate=true;D.line.geometry.computeBoundingSphere();
  D.r.render(D.sc,D.cam);cx.drawImage(D.r.domElement,0,0,640,320);
  var s=prj(-4.5,0,0);QT(L('الشمس','Sun'),Math.max(30,s[0]),s[1]+40,'#fde68a',11);
  var e=prj(0,0,0);QT(L('الأرض','Earth'),e[0],e[1]+46,'#93c5fd',10.5);
  var m=prj(mx,0,mz);QT(L('القمر','Moon'),m[0],m[1]-25,'#fff',10.5);
  [[0,'محاق','New'],[7.38,'تربيع أول','1st quarter'],[14.77,'بدر','Full'],[22.15,'تربيع أخير','3rd quarter']].forEach(function(q){var an=q[0]/TP*6.2832,p=prj(-Math.cos(an)*RM*1.3,0,Math.sin(an)*RM*1.3);if(Math.hypot(p[0]-m[0],p[1]-m[1])>30)QT(L(q[1],q[2]),p[0],p[1]+3,'rgba(203,213,225,.8)',9)});
  function panel(x,y,w,h){cx.fillStyle='rgba(11,18,32,.94)';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,9);cx.fill();cx.stroke()}
  panel(440,22,190,170);QT(L('كما يُرى من الأرض','As seen from Earth'),535,40,'#7dd3fc',12);cx.drawImage(mcv,483,48,104,104);cx.strokeStyle='#22d3ee';cx.lineWidth=1.4;cx.beginPath();cx.arc(535,100,51,0,7);cx.stroke();
  QT(L(nm[1],nm[2]),535,174,'#fde047',14);
  panel(440,198,190,114);QT(L('اليوم ','Day ')+d+L(' من ',' of ')+TP,535,216,'#e2e8f0',11);QT(L('الجزء المضاء ≈ ','Lit part ≈ ')+Math.round(fr*100)+'%',535,237,'#86efac',13);
  cx.fillStyle='#1e293b';cx.fillRect(465,244,140,6);cx.fillStyle='#86efac';cx.fillRect(465,244,140*fr,6);
  QT(d<TP/2?L('متزايد: الجزء المضيء يكبر','Waxing: lit part grows'):L('متناقص: الجزء المضيء يصغر','Waning: lit part shrinks'),535,266,'#cbd5e1',10);
  [['#facc15',L('حدّ الضوء والظلام','Day–night line'),284],['#22d3ee',L('حدّ النصف المرئي لنا','Half facing Earth'),300]].forEach(function(r){cx.strokeStyle=r[0];cx.lineWidth=2;cx.beginPath();cx.arc(en?456:616,r[2]-3,5,0,7);cx.stroke();QT(r[1],535,r[2],'#e2e8f0',9.5)});
  QT(L('اسحب لتدوير المشهد · الأحجام والمسافات ليست بمقياس رسم','Drag to rotate · sizes and distances not to scale'),222,310,'#94a3b8',9.5);QT('3D',20,56,'#67e8f9',10);
  cx.restore();cx.__noMat=cm}
 S.moon.f=function(v,t){
  var res=old.apply(this,arguments); /* القراءة النصية والسحب بالمؤشر كما هي */
  if(!window.YQ_3D_MOON||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;if(!D.r)init(D.T);
   draw(v,typeof t==='number'?t:0);
  }catch(err){console.warn('3D moon fallback',err);D.fail=1;kill()}
  return res};
 S.moon.__d3=1;S.moon.f0=old;
})();

/* ===== الجولة الثالثة عشرة (18 ديسمبر 2026): الطاقة الميكانيكية وقانون نيوتن الثاني بأسلوب JavaLab ===== */

/* ================= 1) G5-PHY-09: الطاقة الميكانيكية وتحولاتها — mgh → ½mv² → شغل الاحتكاك μMg·d ================= */
(function(){
 if(typeof S==='undefined'||!S.wepend||S.wepend.__jl)return;
 var old=S.wepend.f;
 window.YQ_JL_ENERGY=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 var G=9.8,LM=.6,PXC=2,M={key:null,tau:0,hold:0,paused:false,step:0,last:null,recs:[],P:null,done:false};
 var BT=[[560,6,22,'pause'],[586,6,22,'step'],[612,6,22,'reset']];
 var cvEl=document.getElementById('cv');
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='wepend'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_ENERGY||!isMine())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BT.length;i++){var b=BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause')M.paused=!M.paused;else if(b[3]==='step'){M.paused=true;M.step=1}else{M.tau=0;M.hold=0;M.paused=false;M.recs=[];M.done=false}
   e.stopPropagation();return}}},true);
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function dot(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 /* النموذج: تأرجح البندول عدديًا ثم انزلاق الصندوق بتباطؤ ثابت μg (كل طاقة الكرة تنتقل للصندوق كما في القانون الأصلي) */
 function prof(v){
  var h=v.h/100,mk=v.m/1000,Mk=v.M/1000,u=v.u,E=mk*G*h,th0=Math.acos(Math.max(-1,Math.min(1,1-h/LM))),dt=.001,th=th0,w=0,arr=[th0],n=0,i,k,P;
  while(th>0&&n<4000){w+=-G/LM*Math.sin(th)*dt;th+=w*dt;arr.push(Math.max(th,0));n++}
  var vb=Math.sqrt(2*E/Mk),a=u*G;
  P={h:h,mk:mk,Mk:Mk,u:u,E:E,th0:th0,arr:arr,Tsw:n*dt,vb:vb,a:a,ts:vb/a,ds:vb*vb/(2*a),pts:[]};
  P.Tend=P.Tsw+P.ts;P.Ttot=P.Tend+.35;
  for(k=0;k<=100;k++){var s=st(P,k/100*P.Ttot);P.pts.push([s.PE,s.KE,s.Q])}
  return P}
 function st(P,tau){
  var s={th:0,x:0,vb:0,PE:0,KE:0,Q:0,ph:0},t2;
  if(tau<P.Tsw){var i=Math.min(P.arr.length-1,Math.floor(tau/.001)),th=P.arr[i];s.th=th;s.PE=P.mk*G*LM*(1-Math.cos(th));s.KE=Math.max(0,P.E-s.PE)}
  else{t2=Math.min(P.ts,tau-P.Tsw);s.x=P.vb*t2-.5*P.a*t2*t2;s.vb=P.vb-P.a*t2;s.ph=1;s.KE=.5*P.Mk*s.vb*s.vb;s.Q=Math.max(0,P.E-s.KE);
   if(tau-P.Tsw>=P.ts){s.KE=0;s.Q=P.E;s.x=P.ds;s.ph=2;s.vb=0}}
  return s}
 function draw(v,P,tau,rate){
  var en=window.YQ_LANG==='en',s=st(P,tau),i,k,dcm=P.ds*100,Ecm=P.E*1000;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  QT(L('الطاقة الميكانيكية وتحولاتها','Mechanical energy and its transformations'),436,20,'#fde68a',11);
  /* ===== المشهد ===== */
  var r=5+Math.cbrt(v.m),bw=24+Math.cbrt(v.M)*2.4,bh=bw*.7,TY=200,BY=TY-bh/2,PX=150,PY=BY-LM*100*PXC,Lp=LM*100*PXC;
  cx.fillStyle='#1e293b';cx.fillRect(8,TY,390,6);cx.fillStyle='#334155';cx.fillRect(8,TY+6,390,2);
  cx.fillStyle='#64748b';cx.fillRect(PX-30,PY-6,60,5);cx.fillRect(PX-3,PY-6,6,6);
  /* خط ارتفاع الإفلات والقياس */
  var yh=BY-v.h*PXC;seg(30,yh,PX-Lp*Math.sin(P.th0)+r+6,yh,'rgba(253,224,71,.5)',1,[4,3]);seg(24,BY,24,yh,'#fbbf24',1.2);seg(20,BY,28,BY,'#fbbf24',1);seg(20,yh,28,yh,'#fbbf24',1);
  QT('h = '+v.h+' cm',58,(BY+yh)/2+3,'#fbbf24',9.5);
  /* الصندوق والمسطرة */
  var Rm=[1,2,5,10,20,50,100,200,500,1000,2000],R=2000;for(i=0;i<Rm.length;i++){if(Rm[i]>=dcm*1.02){R=Rm[i];break}}
  var bx0=PX+r+1,avail=392-bx0-bw,sc=avail/R,bxx=bx0+s.x*100*sc;
  var heat=Math.min(1,s.Q/Math.max(1e-9,P.E));
  if(s.ph>=1){cx.fillStyle='rgba(239,68,68,'+(.15+.6*heat).toFixed(2)+')';cx.fillRect(bxx-2,TY-2,bw+4,4)}
  cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(bxx+bw/2,TY+1,bw*.6,3,0,0,7);cx.fill();
  cx.fillStyle='#b45309';cx.strokeStyle='#78350f';cx.lineWidth=1;cx.beginPath();cx.roundRect(bxx,TY-bh,bw,bh,3);cx.fill();cx.stroke();
  QT(v.M+' g',bxx+bw/2,TY-bh/2+3,'#fff7ed',9);
  /* ثقل البندول */
  var th=s.th,bxp=PX-Lp*Math.sin(th),byp=PY+Lp*Math.cos(th);
  seg(PX,PY,bxp,byp,'#cbd5e1',1.2);dot(PX,PY,'#94a3b8',3);dot(bxp,byp,'#64748b',r);dot(bxp-r*.3,byp-r*.3,'#cbd5e1',r*.3);
  QT(v.m+' g',bxp,byp-r-4,'#94a3b8',8.5);
  if(s.ph>=1&&s.ph<2)QT(L('تنتقل طاقة الكرة إلى الصندوق','The ball gives its energy to the box'),bx0+60,PY+34,'#94a3b8',8.5);
  /* مسطرة المسافة */
  var ry=TY+10;cx.fillStyle='#e2e8f0';cx.fillRect(bx0,ry,avail+bw,8);
  for(i=0;i<=10;i++){var xx=bx0+R/10*i*sc;if(xx>bx0+avail+bw)break;seg(xx,ry,xx,ry+(i%5?4:7),'#0f172a',1);if(i%5===0)QT(String(+(R/10*i).toFixed(1)),xx,ry+19,'#94a3b8',8)}
  QT('cm',392,ry+19,'#94a3b8',8);
  if(s.x>0){seg(bx0,ry+27,bx0+s.x*100*sc,ry+27,'#86efac',2);dot(bx0+s.x*100*sc,ry+27,'#86efac',3)}
  QT('d = '+(s.x*100).toFixed(1)+' cm',Math.min(350,bx0+s.x*100*sc+40),ry+30,'#86efac',10.5);
  /* ===== أعمدة الطاقة ===== */
  box(408,28,226,120);QT(L('تحولات الطاقة (mJ)','Energy transformations (mJ)'),521,42,'#cbd5e1',9.5);
  var by0=120,bmax=60,bars=[[L('وضع','PE'),s.PE,'#3b82f6',450],[L('حركة','KE'),s.KE,'#f59e0b',521],[L('حرارة','Heat'),s.Q,'#ef4444',592]];
  seg(420,by0-bmax,624,by0-bmax,'rgba(253,224,71,.45)',1,[4,3]);QT('E = '+Ecm.toFixed(1),600,by0-bmax-3,'#fde68a',8.5);
  bars.forEach(function(b){var hh=P.E>0?b[1]/P.E*bmax:0;cx.fillStyle=b[2];cx.fillRect(b[3]-15,by0-hh,30,hh);seg(b[3]-20,by0,b[3]+20,by0,'#475569',1);QT(b[0],b[3],by0+11,'#94a3b8',8.5);QT((b[1]*1000).toFixed(1),b[3],by0-hh-4,'#e2e8f0',9)});
  /* ===== الرسم البياني ===== */
  box(408,154,226,162);QT(L('الطاقة مع الزمن (mJ — s)','Energy vs time (mJ — s)'),521,168,'#cbd5e1',9.5);
  var x0=436,x1=624,y0=290,y1=184;function GX(a){return x0+a/P.Ttot*(x1-x0)}function GY(a){return y0-a/Math.max(P.E,1e-12)*(y0-y1)}
  for(i=0;i<=4;i++){seg(x0,y0-i*(y0-y1)/4,x1,y0-i*(y0-y1)/4,'rgba(148,163,184,.15)',1);QT((Ecm*i/4).toFixed(1),x0-14,y0-i*(y0-y1)/4+3,'#94a3b8',7.5)}
  for(i=0;i<=4;i++){var tt=P.Ttot*i/4;seg(GX(tt),y0,GX(tt),y1,'rgba(148,163,184,.12)',1);QT(tt.toFixed(2),GX(tt),y0+11,'#94a3b8',7.5)}
  seg(x0,y0,x1,y0,'#475569',1);seg(x0,y0,x0,y1,'#475569',1);
  [[0,'#3b82f6'],[1,'#f59e0b'],[2,'#ef4444']].forEach(function(cv){cx.strokeStyle=cv[1];cx.lineWidth=2;cx.beginPath();var go=0;
   for(k=0;k<=100;k++){var tk=k/100*P.Ttot;if(tk>tau+1e-9)break;var px=GX(tk),py=GY(P.pts[k][cv[0]]);if(!go){cx.moveTo(px,py);go=1}else cx.lineTo(px,py)}cx.stroke()});
  var tc=Math.min(tau,P.Ttot);seg(GX(tc),y0,GX(tc),y1,'rgba(253,224,71,.5)',1,[3,3]);
  QT(L('الزمن الحقيقي (s) · العرض ×','Real time (s) · slow motion ×')+rate.toFixed(2),521,y0+23,'#64748b',8);
  QT('PE+KE+Q = E',521,y1-4,'#fde68a',8);
  /* ===== جدول القياسات ===== */
  box(8,246,390,70);var C=en?[38,98,158,218,288,356]:[368,308,248,188,118,50];
  ['h (cm)','m (g)','M (g)','μ','E (mJ)','d (cm)'].forEach(function(t,n){QT(t,C[n],260,'#94a3b8',9)});seg(16,265,390,265,'#243449',1);
  M.recs.forEach(function(q,n){var yy=279+n*13,c=q.k===M.key?'#fff':'#cbd5e1';[String(q.h),String(q.m),String(q.M),String(q.u),q.E.toFixed(1),q.d.toFixed(1)].forEach(function(t,m){QT(t,C[m],yy,m===5?'#86efac':c,9.5)})});
  if(!M.recs.length)QT(L('انتظر توقف الصندوق ثم غيّر أحد المتغيرات','Wait for the box to stop, then change a variable'),203,290,'#64748b',9.5);
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var b=BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(b[0],b[1],b[2],b[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[i],b[0]+11,b[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm}
 S.wepend.f=function(v,t){
  var res=old.apply(this,arguments);
  if(!window.YQ_JL_ENERGY||!isMine())return res;
  try{
   var now=typeof t==='number'?t:performance.now()/1000,key=[v.h,v.m,v.M,v.u].join('|');
   if(M.last!=null&&now<M.last-.5){M.recs=[];M.key=null}
   if(M.key!==key){M.key=key;M.P=prof(v);M.tau=0;M.hold=0;M.paused=false;M.done=false}
   var P=M.P,rate=Math.min(1,Math.max(.05,P.Tend/4)),dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));M.last=now;
   var adv=dt*rate;
   if(M.paused){adv=0;dt=0;if(M.step){adv=.02*rate;M.step=0}}
   if(M.tau<P.Ttot)M.tau=Math.min(P.Ttot,M.tau+adv);else{M.hold+=dt;if(M.hold>2){M.tau=0;M.hold=0;M.done=false}}
   if(M.tau>=P.Tend&&!M.done){M.done=true;if(!M.recs.some(function(q){return q.k===key})){M.recs.push({k:key,h:v.h,m:v.m,M:v.M,u:v.u,E:P.E*1000,d:P.ds*100});if(M.recs.length>4)M.recs.shift()}}
   draw(v,P,M.tau,rate);
  }catch(e){console.warn('JavaLab energy fallback',e);window.YQ_JL_ENERGY=false}
  return res};
 S.wepend.__jl=1;S.wepend.f0=old;
})();

/* ================= 2) G10-PHY-09: القوة والكتلة والتسارع — a = F / m ================= */
(function(){
 if(typeof S==='undefined'||!S.c_fma||S.c_fma.__jl)return;
 var old=S.c_fma.f;
 window.YQ_JL_FMA=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 var M={key:null,tau:0,hold:0,paused:false,step:0,last:null,recs:[],P:null,done:false};
 var BT=[[560,6,22,'pause'],[586,6,22,'step'],[612,6,22,'reset']];
 var cvEl=document.getElementById('cv');
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='c_fma'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_FMA||!isMine())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BT.length;i++){var b=BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause')M.paused=!M.paused;else if(b[3]==='step'){M.paused=true;M.step=1}else{M.tau=0;M.hold=0;M.paused=false;M.recs=[];M.done=false}
   e.stopPropagation();return}}},true);
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function dot(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 function prof(v){
  var a=v.F/v.m,Tend=a>0?Math.sqrt(4/a):Infinity,Trun=a>0?Math.min(Tend,8):4,L2=[.005,.01,.02,.05,.1,.2,.5,1],dtp=1,i;
  for(i=0;i<L2.length;i++){if(Trun/L2[i]<=12){dtp=L2[i];break}}
  return{a:a,Trun:Trun,dtp:dtp,vmax:a*Trun}}
 function nf(x){return x>=10?x.toFixed(0):x>=1?x.toFixed(1):x.toFixed(2)}
 function draw(v,P,tau,rate){
  var en=window.YQ_LANG==='en',a=P.a,x=.5*a*tau*tau,vv=a*tau,i,k;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  QT(L('القانون الثاني لنيوتن: a = F / m','Newton\u2019s second law: a = F / m'),436,20,'#fde68a',11.5);
  /* ===== المسار والعربة ===== */
  var X0=50,SC=150,TYY=112,cw=34+v.m*1.8,chh=22,cxm=X0+x*SC;
  cx.fillStyle='#334155';cx.fillRect(20,TYY,372,5);cx.fillStyle='#475569';cx.fillRect(386,TYY-12,5,17);
  for(i=0;i<=4;i++){var rx=X0+i*.5*SC;seg(rx,TYY+5,rx,TYY+10,'#94a3b8',1);QT(String(i*.5),rx,TYY+20,'#94a3b8',8.5)}QT('m',376,TYY+20,'#94a3b8',8.5);
  seg(X0,TYY-30,X0,TYY,'rgba(148,163,184,.3)',1,[3,3]);
  cx.fillStyle='#2563eb';cx.strokeStyle='#1e3a8a';cx.lineWidth=1;cx.beginPath();cx.roundRect(cxm-cw/2,TYY-chh-6,cw,chh,4);cx.fill();cx.stroke();
  dot(cxm-cw/2+8,TYY-3,'#0f172a',5);dot(cxm+cw/2-8,TYY-3,'#0f172a',5);dot(cxm-cw/2+8,TYY-3,'#94a3b8',2);dot(cxm+cw/2-8,TYY-3,'#94a3b8',2);
  QT(v.m+' kg',cxm,TYY-chh/2-3,'#fff',9.5);
  var fl=Math.max(2,v.F*4),ay=TYY-chh-18;
  if(v.F>0){seg(cxm-fl/2,ay,cxm+fl/2-5,ay,'#fde047',3);cx.fillStyle='#fde047';cx.beginPath();cx.moveTo(cxm+fl/2,ay);cx.lineTo(cxm+fl/2-8,ay-4.5);cx.lineTo(cxm+fl/2-8,ay+4.5);cx.fill()}
  QT('F = '+v.F+' N',cxm,ay-7,'#fde68a',10);
  /* ===== شريط التوقيت (ticker tape) ===== */
  seg(X0,150,X0+2*SC,150,'#334155',1);QT(L('شريط التوقيت: نقطة كل ','Ticker tape: a dot every ')+P.dtp+' s',X0+SC,142,'#94a3b8',8.5);
  var n=Math.floor(tau/P.dtp+1e-9),prevx=0,lastlab=-99;
  for(k=0;k<=n;k++){var xi=.5*a*Math.pow(k*P.dtp,2),px=X0+xi*SC;if(px>X0+2*SC+1)break;dot(px,160,'#22d3ee',3.2);
   if(k&&px-(X0+prevx*SC)>26&&px-lastlab>26){QT(((xi-prevx)*100).toFixed(xi-prevx<.1?1:0),(px+X0+prevx*SC)/2,176,'#fde68a',8);lastlab=px}
   prevx=xi}
  QT(L('الأرقام: المسافة بين نقطتين (cm)','Numbers: distance between two dots (cm)'),X0+SC,188,'#64748b',8);
  /* ===== القراءة ===== */
  cx.fillStyle='rgba(3,7,18,.85)';cx.fillRect(20,196,372,20);QT('a = F / m = '+v.F+' / '+v.m+' = '+a.toFixed(2)+' m/s²',206,211,'#86efac',12);
  /* ===== جدول القياسات ===== */
  box(8,220,390,96);QT(L('جدول القياسات','Measurements'),203,233,'#cbd5e1',9.5);
  var C=en?[48,128,222,330]:[358,278,184,76];
  ['F (N)','m (kg)','a (m/s²)','m·a (N)'].forEach(function(t,m){QT(t,C[m],247,'#94a3b8',9)});seg(16,252,390,252,'#243449',1);
  M.recs.forEach(function(q,m){var yy=266+m*13,c=q.k===M.key?'#fff':'#cbd5e1';[String(q.F),String(q.m),q.a.toFixed(2),(q.a*q.m).toFixed(2)].forEach(function(t,j){QT(t,C[j],yy,j===2?'#86efac':c,9.5)})});
  if(!M.recs.length)QT(L('انتظر وصول العربة للنهاية ثم غيّر F أو m','Wait for the cart to arrive, then change F or m'),203,280,'#64748b',9.5);
  /* ===== رسم v–t ===== */
  box(408,28,226,142);QT(L('السرعة (m/s) مع الزمن (s)','Speed (m/s) vs time (s)'),521,42,'#cbd5e1',9.5);
  var x0=444,x1=622,y0=140,y1=56,vm=Math.max(P.vmax,1e-6);function GX(t){return x0+t/P.Trun*(x1-x0)}function GY(q){return y0-q/vm*(y0-y1)}
  for(i=0;i<=4;i++){seg(x0,y0-i*(y0-y1)/4,x1,y0-i*(y0-y1)/4,'rgba(148,163,184,.15)',1);QT(nf(vm*i/4),x0-16,y0-i*(y0-y1)/4+3,'#94a3b8',7.5);seg(GX(P.Trun*i/4),y0,GX(P.Trun*i/4),y1,'rgba(148,163,184,.12)',1);QT(nf(P.Trun*i/4),GX(P.Trun*i/4),y0+10,'#94a3b8',7.5)}
  seg(x0,y0,x1,y0,'#475569',1);seg(x0,y0,x0,y1,'#475569',1);
  if(a>0){seg(x0,y0,GX(tau),GY(vv),'#22d3ee',2);for(k=0;k<=n;k++){if(k*P.dtp>tau)break;dot(GX(k*P.dtp),GY(a*k*P.dtp),'#67e8f9',2.3)}}
  dot(GX(tau),GY(vv),'#fde047',3.6);
  QT('v = '+vv.toFixed(2)+' m/s',500,66,'#67e8f9',10);QT('t = '+tau.toFixed(2)+' s',500,79,'#fde68a',10);
  QT(L('الميل: ','slope: ')+a.toFixed(2)+' m/s²',560,160,'#86efac',9);
  /* ===== رسم a–F ===== */
  box(408,176,226,140);QT(L('التسارع (m/s²) مع القوة (N)','Acceleration (m/s²) vs force (N)'),521,190,'#cbd5e1',9.5);
  var gx0=444,gx1=622,gy0=288,gy1=204,am=20/v.m;function AX(f){return gx0+f/20*(gx1-gx0)}function AY(q){return gy0-q/am*(gy0-gy1)}
  for(i=0;i<=4;i++){seg(gx0,gy0-i*(gy0-gy1)/4,gx1,gy0-i*(gy0-gy1)/4,'rgba(148,163,184,.15)',1);QT(nf(am*i/4),gx0-16,gy0-i*(gy0-gy1)/4+3,'#94a3b8',7.5);seg(AX(5*i),gy0,AX(5*i),gy1,'rgba(148,163,184,.12)',1);QT(String(5*i),AX(5*i),gy0+10,'#94a3b8',7.5)}
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);seg(AX(0),AY(0),AX(20),AY(20/v.m),'rgba(34,211,238,.8)',1.6);
  M.recs.forEach(function(q){if(q.m===v.m)dot(AX(q.F),AY(q.a),'rgba(253,224,71,.55)',3)});
  dot(AX(v.F),AY(a),'#fde047',4.2);seg(AX(v.F),gy0,AX(v.F),AY(a),'rgba(253,224,71,.4)',1,[3,3]);
  QT(L('الميل: ','slope: ')+(1/v.m).toFixed(2)+' kg⁻¹',560,gy0+25,'#86efac',9);
  QT(L('العرض ×','slow motion ×')+rate.toFixed(2),470,160,'#64748b',8);
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var b=BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(b[0],b[1],b[2],b[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(lb[i],b[0]+11,b[1]+12);cx.textAlign='start';cx.textBaseline='alphabetic'}
  cx.restore();cx.__noMat=nm}
 S.c_fma.f=function(v,t){
  var res=old.apply(this,arguments);
  if(!window.YQ_JL_FMA||!isMine())return res;
  try{
   var now=typeof t==='number'?t:performance.now()/1000,key=v.F+'|'+v.m;
   if(M.last!=null&&now<M.last-.5){M.recs=[];M.key=null}
   if(M.key!==key){M.key=key;M.P=prof(v);M.tau=0;M.hold=0;M.paused=false;M.done=false}
   var P=M.P,rate=Math.min(1,Math.max(.04,P.Trun/4)),dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));M.last=now;
   var adv=dt*rate;
   if(M.paused){adv=0;dt=0;if(M.step){adv=.02*rate;M.step=0}}
   if(M.tau<P.Trun)M.tau=Math.min(P.Trun,M.tau+adv);else{M.hold+=dt;if(M.hold>1.6){M.tau=0;M.hold=0;M.done=false}}
   if(M.tau>=P.Trun&&!M.done){M.done=true;if(!M.recs.some(function(q){return q.k===key})){
    var ie=Math.max(1,Math.floor(P.Trun/P.dtp+1e-9)),te=ie*P.dtp,xe=.5*P.a*te*te,am=P.a>0?2*xe/(te*te):0;
    M.recs.push({k:key,F:v.F,m:v.m,a:am});if(M.recs.length>4)M.recs.shift()}}
   draw(v,P,M.tau,rate);
  }catch(e){console.warn('JavaLab F=ma fallback',e);window.YQ_JL_FMA=false}
  return res};
 S.c_fma.__jl=1;S.c_fma.f0=old;
})();

/* ===== الجولة الرابعة عشرة (19 ديسمبر 2026): النظام الشمسي بمشهد three.js · انكسار الضوء وقانون سنيل بأسلوب JavaLab ===== */

/* ================= 1) G6-EAR-07: نمذجة النظام الشمسي — مدارات كبلر الحقيقية بمشهد three.js ================= */
(function(){
 if(typeof S==='undefined'||!S.x3_solar||S.x3_solar.__d3)return;
 var old=S.x3_solar.f,D={T:null,loading:0,fail:0,r:null,last:0,inner:null};
 window.YQ_3D_SOLAR=true; /* false للرجوع للرسم القديم */
 /* الكواكب: [الاسم، a (AU)، e، الميل°، T (يوم)، اللون، الحجم النسبي، الاسم بالإنجليزية] — نفس بيانات الرسم القديم */
 var PL=[['عطارد',.387,.206,7.0,87.97,'#a8a29e',.5,'Mercury'],['الزهرة',.723,.007,3.4,224.7,'#fcd34d',.85,'Venus'],['الأرض',1,.017,0,365.26,'#3b82f6',.9,'Earth'],['المريخ',1.524,.093,1.85,686.98,'#ef4444',.6,'Mars'],['المشتري',5.203,.049,1.3,4332.6,'#d6a86b',1.7,'Jupiter'],['زحل',9.537,.057,2.5,10759,'#e9d8a6',1.45,'Saturn'],['أورانوس',19.19,.046,.8,30687,'#67e8f9',1.1,'Uranus'],['نبتون',30.07,.009,1.8,60190,'#6366f1',1.1,'Neptune']];
 var M0=[2.1,.9,4.6,0,.35,5.5,3.2,1.2];
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='x3_solar'}catch(e){return false}}
 function kepler(Mm,e){var E=Mm,i;for(i=0;i<6;i++)E=E-(E-e*Math.sin(E)-Mm)/(1-e*Math.cos(E));return E}
 function rmap(a,inner){return inner?a*1.55:Math.pow(a,.5)*1.02}
 /* موضع الكوكب (نفس معادلات الرسم القديم) */
 function pos(i,day,inner){var p=PL[i],n=2*Math.PI/p[4],E=kepler(M0[i]+n*day,p[2]),a=rmap(p[1],inner),x=a*(Math.cos(E)-p[2]),z=a*Math.sqrt(1-p[2]*p[2])*Math.sin(E),inc=p[3]*Math.PI/180;return{x:x,y:z*Math.sin(inc)*.9,z:z*Math.cos(inc),E:E}}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D solar',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc)D.sc.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material){if(q.material.map)q.material.map.dispose();q.material.dispose()}});if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=null;D.pm=null}
 setInterval(function(){if(D.r&&(!isMine()||performance.now()-D.last>8000))kill()},3000);
 /* خامات إجرائية */
 function hs(x,y,z){var s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
 function ns(x,y,z){var i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=x-i,g=y-j,h=z-k;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);
  function m(a,b,t){return a+(b-a)*t}return m(m(m(hs(i,j,k),hs(i+1,j,k),f),m(hs(i,j+1,k),hs(i+1,j+1,k),f),g),m(m(hs(i,j,k+1),hs(i+1,j,k+1),f),m(hs(i,j+1,k+1),hs(i+1,j+1,k+1),f),g),h)}
 function fbm(x,y,z){return ns(x,y,z)*.55+ns(x*2.1,y*2.1,z*2.1)*.3+ns(x*4.4,y*4.4,z*4.4)*.15}
 function tex(T,fn){var w=192,h=96,c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data,i,j;
  for(j=0;j<h;j++){var th=(j+.5)/h*Math.PI;for(i=0;i<w;i++){var ph=(i+.5)/w*Math.PI*2,x=-Math.cos(ph)*Math.sin(th),y=Math.cos(th),z=Math.sin(ph)*Math.sin(th),col=fn(x,y,z),o=(j*w+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}}
  g.putImageData(im,0,0);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
 var COL=[
  function(x,y,z){var v=130+(fbm(x*4,y*4,z*4)-.5)*90,c=ns(x*14,y*14,z*14);if(c>.78)v+=(c-.78)*220;return[v,v*.97,v*.93]},
  function(x,y,z){var n=fbm(x*2+y*3,y*5,z*2);return mix([226,190,110],[250,230,170],n)},
  function(x,y,z){if(Math.abs(y)>.93)return[236,242,248];var n=fbm(x*2+5,y*2+2,z*2+8),cl=fbm(x*4+19,y*7,z*4);if(cl>.66)return[235,240,246];if(n>.53)return n>.62?[176,148,96]:[62,136,72];return[28,92,186]},
  function(x,y,z){if(Math.abs(y)>.9)return[238,240,244];var n=fbm(x*3+1,y*3,z*3);return mix([150,64,38],[205,112,70],n)},
  function(x,y,z){var b=Math.sin(y*16+fbm(x*3,y*2,z*3)*3.2)*.5+.5,c=mix([190,140,96],[240,222,196],b);var sx=x+.55,sy=y+.3,sz=z;if(z>0&&Math.hypot(sx,(sy)*1.6)<.2)c=[196,86,56];return c},
  function(x,y,z){var b=Math.sin(y*13+fbm(x*2,y*3,z*2)*2)*.5+.5;return mix([208,184,128],[244,228,184],b)},
  function(x,y,z){var n=fbm(x*2,y*4,z*2);return mix([120,205,215],[168,232,238],n)},
  function(x,y,z){var b=Math.sin(y*10+fbm(x*2,y*3,z*2)*2)*.5+.5;return mix([40,70,190],[78,110,230],b)}];
 function init(T){
  var mob=/Mobi|Android/i.test(navigator.userAgent),k=Math.min(window.devicePixelRatio||1,mob?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(640*k*1.1),Math.round(320*k*1.1),false);D.pr=Math.round(640*k*1.1)/640;
  var sc=D.sc=new T.Scene();sc.background=new T.Color(0x01030d);
  var sp=[],i;for(i=0;i<500;i++){var u=hs(i,1,2)*2-1,a=hs(i,3,4)*6.283,q=Math.sqrt(1-u*u);sp.push(90*q*Math.cos(a),90*u,90*q*Math.sin(a))}
  var sgm=new T.BufferGeometry();sgm.setAttribute('position',new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(sgm,new T.PointsMaterial({color:0xffffff,size:1.5,sizeAttenuation:false,transparent:true,opacity:.65})));
  var W=D.w=new T.Group();sc.add(W);
  sc.add(new T.AmbientLight(0xffffff,.42));
  var li=new T.PointLight(0xfff1d6,4.2,0,0);W.add(li);
  /* الشمس */
  D.sun=new T.Mesh(new T.SphereGeometry(1,40,28),new T.MeshBasicMaterial({color:0xffc83a}));W.add(D.sun);
  var gc=document.createElement('canvas');gc.width=gc.height=128;var g=gc.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(255,252,225,1)');gr.addColorStop(.28,'rgba(253,224,71,.95)');gr.addColorStop(.5,'rgba(251,146,60,.4)');gr.addColorStop(1,'rgba(251,146,60,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  D.glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),depthWrite:false,transparent:true,blending:T.AdditiveBlending}));W.add(D.glow);
  /* الكواكب والمدارات (مجموعتان: مدارات مضغوطة للكل / بمقياس حقيقي للداخلية) */
  D.pm=[];D.orb=[new T.Group(),new T.Group()];W.add(D.orb[0]);W.add(D.orb[1]);
  var sg=new T.SphereGeometry(1,32,20),m,j,e;
  for(i=0;i<PL.length;i++){
   var mat=new T.MeshStandardMaterial({map:tex(T,COL[i]),roughness:.9,metalness:0});
   m=new T.Mesh(sg,mat);W.add(m);D.pm.push(m);
   if(i===5){var rg=new T.RingGeometry(1.3,2.25,64,1),pa=rg.attributes.position,uv=rg.attributes.uv,v3=new T.Vector3();
    for(j=0;j<pa.count;j++){v3.fromBufferAttribute(pa,j);uv.setXY(j,(v3.length()-1.3)/.95,.5)}
    var cv=document.createElement('canvas');cv.width=64;cv.height=2;var cg=cv.getContext('2d'),gg=cg.createLinearGradient(0,0,64,0);gg.addColorStop(0,'rgba(220,200,160,.0)');gg.addColorStop(.1,'rgba(220,200,160,.85)');gg.addColorStop(.45,'rgba(190,170,130,.7)');gg.addColorStop(.52,'rgba(40,30,20,.08)');gg.addColorStop(.6,'rgba(214,194,154,.8)');gg.addColorStop(1,'rgba(220,200,160,0)');cg.fillStyle=gg;cg.fillRect(0,0,64,2);
    var ring=new T.Mesh(rg,new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),side:T.DoubleSide,transparent:true,depthWrite:false}));ring.rotation.x=Math.PI/2-.47;m.add(ring)}
   for(e=0;e<2;e++){var pts=[],inr=e===1,k2;for(k2=0;k2<=120;k2++){var E=k2/120*Math.PI*2,aa=rmap(PL[i][1],inr),x=aa*(Math.cos(E)-PL[i][2]),zz=aa*Math.sqrt(1-PL[i][2]*PL[i][2])*Math.sin(E),inc=PL[i][3]*Math.PI/180;pts.push(new T.Vector3(x,zz*Math.sin(inc)*.9,zz*Math.cos(inc)))}
    var ln=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:new T.Color(PL[i][5]),transparent:true,opacity:.5}));D.orb[e].add(ln)}}
  /* خط نصف القطر (شمس ← أرض) */
  D.rv=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(1,0,0)]),new T.LineBasicMaterial({color:0x22d3ee,transparent:true,opacity:.7}));W.add(D.rv);
  D.cam=new T.PerspectiveCamera(24,2,.1,300);
  D.r=r}
 function prj(x,y,z){var q=new D.T.Vector3(x,y,z);D.w.localToWorld(q);q.project(D.cam);return[(q.x+1)/2*640,(1-q.y)/2*320]}
 function draw(v,t){
  var day=typeof window.__solarDay==='number'?window.__solarDay:0,inner=v.s>=1,pr=D.pr,en=window.YQ_LANG==='en',list=inner?4:8,i;
  var yaw=Q3.yaw,pt=Math.max(.12,Math.min(1.45,Q3.pitch)),zm=Math.max(.6,Math.min(2.2,Q3.zoom||1)),DS=(inner?7.8:20.3)/zm;
  var rs=inner?.8:1,sr=inner?.27:.34;
  D.sun.scale.set(sr,sr,sr);D.glow.scale.set(sr*5.2,sr*5.2,1);
  D.orb[0].visible=!inner&&v.o>=1;D.orb[1].visible=inner&&v.o>=1;
  var P=[],rr=[];
  for(i=0;i<PL.length;i++){var m=D.pm[i];m.visible=i<list;if(i>=list){P.push(null);rr.push(0);continue}
   var q=pos(i,day,inner),r0=(PL[i][6]*.14+.06)*rs;P.push(q);rr.push(r0);m.position.set(q.x,q.y,q.z);m.scale.set(r0,r0,r0);m.rotation.y=t*.6+i}
  var E1=P[2],ea=new D.T.Vector3(E1.x,E1.y,E1.z);
  var a=D.rv.geometry.attributes.position;a.setXYZ(0,0,0,0);a.setXYZ(1,E1.x,E1.y,E1.z);a.needsUpdate=true;D.rv.geometry.computeBoundingSphere();
  D.w.rotation.y=yaw;D.cam.position.set(0,Math.sin(pt)*DS,Math.cos(pt)*DS);D.cam.lookAt(0,0,0);D.cam.setViewOffset(640,320,320-232,160-172,640,320);D.cam.updateMatrixWorld();D.cam.updateProjectionMatrix();D.w.updateMatrixWorld();
  D.r.setViewport(0,0,D.r.domElement.width,D.r.domElement.height);D.r.render(D.sc,D.cam);
  var cm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);
  /* المنطقة اليسرى فقط: اللوحات اليمنى تبقى كما رسمها الكود الأصلي */
  cx.beginPath();cx.rect(0,0,448,320);cx.clip();cx.drawImage(D.r.domElement,0,0,640,320);
  /* الأسماء مع تفادي التراكب */
  var box=[],s0=prj(0,0,0);box.push([s0[0]-22,s0[1]-22,44,44]);
  function hit(x,y,w,h){for(var k=0;k<box.length;k++){var b=box[k];if(x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+b[3]&&y+h>b[1])return true}return false}
  var wpx=320/(2*DS*Math.tan(12*Math.PI/180));
  for(i=0;i<list;i++){var p=P[i],s=prj(p.x,p.y,p.z),rp=Math.max(3,rr[i]*wpx),nm=L(PL[i][0],PL[i][7]);cx.font='700 11px Cairo,Tajawal,Tahoma,sans-serif';
   var w=cx.measureText(nm).width+10,h=16,cs=[[0,-rp-12],[0,rp+12],[w/2+rp+4,0],[-w/2-rp-4,0],[0,-rp-28],[0,rp+28]],k;
   for(k=0;k<cs.length;k++){var x=s[0]+cs[k][0],y=s[1]+cs[k][1];if(!hit(x-w/2,y-h/2,w,h)&&x-w/2>2&&x+w/2<446&&y>8&&y<300){box.push([x-w/2,y-h/2,w,h]);QT(nm,x,y+3,'#e2e8f0',10);break}}}
  /* مسافة الأرض عن الشمس (r = a(1−e cosE)) تتغير فعلاً خلال السنة */
  var pe=PL[2],rE=pe[1]*(1-pe[2]*Math.cos(E1.E));
  QT(L('بعد الأرض عن الشمس r = ','Earth–Sun distance r = ')+rE.toFixed(3)+' AU',330,18,'#67e8f9',9.5);
  QT('3D',20,18,'#67e8f9',10);
  if(typeof Qhint3==='function')Qhint3(L('اسحب لتدوير النظام الشمسي · العجلة للتكبير','Drag to rotate · wheel to zoom'),225);
  cx.restore();cx.__noMat=cm}
 S.x3_solar.f=function(v,t){
  var res=old.apply(this,arguments); /* اللوحات والقراءات والنص كما هي */
  if(!window.YQ_3D_SOLAR||D.fail)return res;
  try{
   D.last=performance.now();if(document.hidden)return res;load();if(!D.T)return res;if(!D.r)init(D.T);
   draw(v,typeof t==='number'?t:0);
  }catch(err){console.warn('3D solar fallback',err);D.fail=1;kill()}
  return res};
 S.x3_solar.__d3=1;S.x3_solar.f0=old;
})();

/* ================= 2) G9-PHY-18: انكسار الضوء وقانون سنيل — جبهات الموجة، فرينل، رسم sinθ₁–sinθ₂ ================= */
(function(){
 if(typeof S==='undefined'||!S.refr||S.refr.__jl)return;
 var old=S.refr.f;
 window.YQ_JL_SNELL=true; /* false للرجوع للرسم القديم */
 function L(a,e){return window.YQ_LANG==='en'?e:a}
 var D2R=Math.PI/180,LAM=20,SPD=26,CX0=208,CY0=178,RB=112,M={ph:0,paused:false,step:0,last:null,recs:[],key:null,since:0,saved:null};
 var BT=[[560,6,22,'pause'],[586,6,22,'step'],[612,6,22,'reset']];
 var cvEl=document.getElementById('cv');
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]==='refr'}catch(e){return false}}
 if(cvEl)cvEl.addEventListener('pointerdown',function(e){
  if(!window.YQ_JL_SNELL||!isMine())return;var rc=cvEl.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320;
  for(var i=0;i<BT.length;i++){var b=BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
   if(b[3]==='pause')M.paused=!M.paused;else if(b[3]==='step'){M.paused=true;M.step=1}else{M.ph=0;M.recs=[];M.paused=false;M.saved=null}
   e.stopPropagation();return}}},true);
 function seg(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])}
 function box(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()}
 function dot(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 function phys(v){
  var a=v.a*D2R,n=v.n,sb=Math.sin(a)/n,b=Math.asin(Math.min(1,sb)),ci=Math.cos(a),ct=Math.cos(b);
  var rs=Math.pow((ci-n*ct)/(ci+n*ct),2),rp=Math.pow((ct-n*ci)/(ct+n*ci),2),R=(rs+rp)/2;
  return{a:a,b:b,sb:sb,R:R,T:1-R}}
 /* جبهات الموجة المتحركة على الشعاع: تقترب من بعضها في الوسط الأكثف لأن λ₂ = λ₁ / n */
 function fronts(ox,oy,dx,dy,len,lam,ph,half,col,al){
  var nx=-dy,ny=dx,s0=((ph%lam)+lam)%lam,s;cx.strokeStyle=col;cx.lineWidth=1.3;
  for(s=s0;s<len;s+=lam){var px=ox+dx*s,py=oy+dy*s;cx.globalAlpha=al*Math.min(1,s/12,(len-s)/12);cx.beginPath();cx.moveTo(px+nx*half,py+ny*half);cx.lineTo(px-nx*half,py-ny*half);cx.stroke()}
  cx.globalAlpha=1}
 function glow(x1,y1,x2,y2,c,al,w){cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle='rgba('+c+','+(.2*al)+')';cx.lineWidth=w*3.6;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.strokeStyle='rgba('+c+','+(.95*al)+')';cx.lineWidth=w;cx.stroke();cx.restore()}
 function draw(v,P){
  var en=window.YQ_LANG==='en',i,a=P.a,b=P.b,n=v.n,sa=Math.sin(a),ca=Math.cos(a),sbb=Math.sin(b),cb=Math.cos(b);
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  /* ===== القالب النصف دائري على منقلة ===== */
  var X=CX0,Y=CY0;
  cx.fillStyle='rgba(14,24,40,1)';cx.beginPath();cx.arc(X,Y,RB+16,Math.PI,0);cx.fill();
  var gr=cx.createLinearGradient(0,Y,0,Y+RB);var al0=.16+.1*(n-1),al1=.32+.14*(n-1);gr.addColorStop(0,'rgba(125,211,252,'+al0+')');gr.addColorStop(1,'rgba(165,243,252,'+al1+')');
  cx.fillStyle=gr;cx.beginPath();cx.arc(X,Y,RB,0,Math.PI);cx.closePath();cx.fill();cx.strokeStyle='rgba(186,230,253,.7)';cx.lineWidth=1.3;cx.stroke();
  seg(X-RB-16,Y,X+RB+16,Y,'rgba(255,255,255,.55)',1.2);
  /* تدريج المنقلة (من العمود المقام) */
  for(i=-90;i<=90;i+=5){var rr=RB+16,len=i%10===0?7:4,ang=i*D2R,ux=Math.sin(ang),uy=-Math.cos(ang);seg(X+ux*rr,Y+uy*rr,X+ux*(rr-len),Y+uy*(rr-len),'#475569',1);
   if(i%30===0&&i!==0&&Math.abs(i)<=90)QT(String(Math.abs(i)),X+ux*(rr+9),Y+uy*(rr+9)+3,'#64748b',8)}
  seg(X,Y-RB-24,X,Y+RB+6,'rgba(255,255,255,.4)',1,[5,5]);QT(L('العمود المقام','Normal'),X+34,Y-RB-14,'#94a3b8',9);
  QT(L('هواء  n = 1.00','Air  n = 1.00'),64,Y-60,'#cbd5e1',10.5);
  var md=n<1.2?L('هواء','Air'):n<1.4?L('ماء','Water'):n<1.7?L('زجاج','Glass'):n<2.2?L('زجاج كثيف','Dense glass'):L('ألماس','Diamond');
  QT(md+'  n = '+n.toFixed(2),64,Y+36,'#a5f3fc',10.5);
  /* ===== الشعاع الساقط والمنعكس والمنكسر ===== */
  var L1=RB+12,x1=X-sa*L1,y1=Y-ca*L1,dxI=sa,dyI=ca; /* اتجاه الشعاع الساقط (نحو نقطة السقوط) */
  var xr=X+sa*L1,yr=Y-ca*L1;
  var LT=RB,xt=X+sbb*LT,yt=Y+cb*LT;
  /* جبهات موجية (λ₁ في الهواء، λ₂ = λ₁/n في الزجاج) */
  var ph=M.ph;
  fronts(x1,y1,dxI,dyI,L1,LAM,ph,12,'rgba(253,224,71,.9)',.9);
  fronts(X,Y,sbb,cb,LT,LAM/n,ph/n,12,'rgba(134,239,172,.95)',.95);
  glow(x1,y1,X,Y,'255,70,70',1,2.2);
  glow(X,Y,xr,yr,'255,120,120',Math.max(.1,Math.min(1,P.R*8+.12)),1.8);
  glow(X,Y,xt,yt,'255,70,70',Math.max(.25,P.T),2.2);
  /* مؤشر الليزر */
  cx.save();cx.translate(x1,y1);cx.rotate(Math.atan2(dyI,dxI)-Math.PI/2);cx.fillStyle='#334155';cx.beginPath();cx.roundRect(-8,-22,16,22,3);cx.fill();cx.fillStyle='#ef4444';cx.fillRect(-3,-2,6,3);cx.restore();
  QT(L('ليزر','Laser'),x1-(sa>.4?20:0),y1-(sa>.4?4:28),'#fca5a5',9);
  /* قراءة المنقلة: نقطة تقاطع الشعاع مع حافة القالب */
  dot(xt,yt,'#86efac',3.4);dot(X,Y,'#fff',3);
  /* أقواس الزوايا */
  cx.strokeStyle='#fde047';cx.lineWidth=1.6;cx.beginPath();cx.arc(X,Y,48,-Math.PI/2-a,-Math.PI/2);cx.stroke();
  cx.strokeStyle='#86efac';cx.beginPath();cx.arc(X,Y,56,Math.PI/2-b,Math.PI/2);cx.stroke();
  var ma=-Math.PI/2-a/2,mb=Math.PI/2-b/2;
  QT('θ₁',X+Math.cos(ma)*66,Y+Math.sin(ma)*66+3,'#fde047',10.5);QT('θ₂',X+Math.cos(mb)*74,Y+Math.sin(mb)*74+3,'#86efac',10.5);
  /* ===== لوحة القراءات ===== */
  box(416,30,218,76);
  QT('θ₁ = '+v.a+'°   θ₂ = '+(b/D2R).toFixed(1)+'°',525,46,'#e2e8f0',11);
  QT('n₁ sinθ₁ = n₂ sinθ₂',525,62,'#cbd5e1',9.5);
  QT('1.00 × '+sa.toFixed(3)+' = '+n.toFixed(2)+' × '+P.sb.toFixed(3),525,77,'#fde68a',10);
  QT('v = c/n = '+(3/n).toFixed(2)+'×10⁸ m/s   λ₂ = λ₁/'+n.toFixed(2),525,92,'#a5f3fc',9.5);
  /* ===== رسم sinθ₂ مقابل sinθ₁ ===== */
  box(416,110,218,112);QT(L('sinθ₂ مقابل sinθ₁ (الميل = 1/n)','sinθ₂ vs sinθ₁ (slope = 1/n)'),525,124,'#cbd5e1',9.5);
  var gx0=446,gx1=618,gy0=206,gy1=134;function GX(q){return gx0+q*(gx1-gx0)}function GY(q){return gy0-q*(gy0-gy1)}
  for(i=0;i<=4;i++){var f=i/4;seg(gx0,GY(f),gx1,GY(f),'rgba(148,163,184,.14)',1);seg(GX(f),gy0,GX(f),gy1,'rgba(148,163,184,.1)',1);QT(f.toFixed(2).replace(/0+$/,'').replace(/\.$/,''),gx0-12,GY(f)+3,'#94a3b8',7.5);if(i>0)QT(f.toFixed(2).replace(/0+$/,'').replace(/\.$/,''),GX(f),gy0+9,'#94a3b8',7.5)}
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  seg(GX(0),GY(0),GX(1),GY(1/n),'rgba(34,211,238,.85)',1.6);
  for(i=0;i<M.recs.length;i++){var q=M.recs[i];if(Math.abs(q.n-n)<.005)dot(GX(Math.sin(q.a*D2R)),GY(Math.sin(q.a*D2R)/q.n),'rgba(253,224,71,.7)',3)}
  dot(GX(sa),GY(P.sb),'#fde047',4.2);seg(GX(sa),gy0,GX(sa),GY(P.sb),'rgba(253,224,71,.4)',1,[3,3]);seg(gx0,GY(P.sb),GX(sa),GY(P.sb),'rgba(253,224,71,.4)',1,[3,3]);
  QT('1/n = '+(1/n).toFixed(3),590,gy0-6,'#86efac',8.5);
  /* ===== جدول القياسات ===== */
  box(416,226,218,86);
  var hx=[438,478,522,566,610],hd=['θ₁','θ₂','sinθ₁','sinθ₂','sinθ₁/sinθ₂'];
  for(i=0;i<5;i++)QT(hd[i],hx[i],240,'#7dd3fc',8);
  seg(422,245,628,245,'#243449',1);
  var rows=[],k;for(k=M.recs.length-1;k>=0&&rows.length<4;k--)rows.push(M.recs[k]);
  for(i=0;i<rows.length;i++){var q2=rows[i],t2=Math.asin(Math.sin(q2.a*D2R)/q2.n)/D2R,yy=258+i*13;
   QT(String(q2.a)+'°',hx[0],yy,'#e2e8f0',8.5);QT(t2.toFixed(1)+'°',hx[1],yy,'#e2e8f0',8.5);QT(Math.sin(q2.a*D2R).toFixed(3),hx[2],yy,'#e2e8f0',8.5);QT((Math.sin(q2.a*D2R)/q2.n).toFixed(3),hx[3],yy,'#e2e8f0',8.5);QT(q2.a>0?q2.n.toFixed(2):'—',hx[4],yy,'#86efac',8.5)}
  if(!rows.length)QT(L('غيّر زاوية السقوط وستُسجَّل القياسات تلقائيًا','Change the angle and readings are logged automatically'),525,276,'#64748b',8.5);
  /* ===== نسبتا الانعكاس والنفاذ ===== */
  QT(L('المنعكس ','Reflected ')+(P.R*100).toFixed(1)+'%',100,Y+RB+22,'#fca5a5',9.5);QT(L('المنكسر ','Refracted ')+(P.T*100).toFixed(1)+'%',316,Y+RB+22,'#86efac',9.5);
  QT(L('العرض البطيء ×','slow motion ×')+'0.2',470,22,'#64748b',8);
  var lb=[M.paused?'▶':'⏸','⏭','↺'];for(i=0;i<3;i++){var bt=BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(bt[0],bt[1],bt[2],bt[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.fillText(lb[i],bt[0]+bt[2]/2,bt[1]+15)}
  cx.restore();cx.__noMat=nm}
 S.refr.f=function(v,t){
  var res=old.apply(this,arguments);
  if(!window.YQ_JL_SNELL||!isMine())return res;
  try{
   var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
   if(M.last!=null&&now<M.last-.5){M.recs=[];M.ph=0}
   M.last=now;
   if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
   M.ph+=dt*SPD;
   /* تسجيل القياس تلقائيًا بعد استقرار المتغيرات ثانية تقريبًا */
   var key=v.a+'|'+v.n;if(M.key!==key){M.key=key;M.since=0}else M.since+=document.hidden?0:Math.min(.1,Math.max(0,performance.now()/1000-(M._p||performance.now()/1000)));
   M._p=performance.now()/1000;
   if(M.since>.9&&!M.recs.some(function(q){return q.a===v.a&&Math.abs(q.n-v.n)<.005})){M.recs.push({a:+v.a,n:+v.n});if(M.recs.length>12)M.recs.shift()}
   draw(v,phys(v));
  }catch(e){console.warn('JavaLab Snell fallback',e);window.YQ_JL_SNELL=false}
  return res};
 S.refr.__jl=1;S.refr.f0=old;
})();

/* ===== الجولة الخامسة عشرة (20 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بمحاكاة JavaLab من تصميمنا =====
   P1 G9-PHY-26 قانون أوم · P2 G10-PHY-26 انحناء مسار الضوء
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_OHM=false أو YQ_JL_BEND=false يعيدان المدخل القديم عند التحميل */

/* ---------- أدوات مشتركة ---------- */
window.__jlP12=window.__jlP12||(function(){
 var H={};
 H.L=function(a,e){return window.YQ_LANG==='en'?e:a};
 H.ctl=function(k,l,a,b,s,d,en){var o={k:k,l:l,a:a,b:b,s:s,d:d};if(en)Object.defineProperty(o,'l',{get:function(){return window.YQ_LANG==='en'?en:l},enumerable:true});return o};
 /* تحويل مدخل فيت المدمج إلى مفتاح جديد (يبقى الاسم والرمز كما هما) */
 H.later=function(pk,key,vals,flag){var n=0,tm=setInterval(function(){n++;if(window[flag]===false||H.convert(pk,key,vals)||n>200)clearInterval(tm)},50)};
 H.convert=function(pk,key,vals){
  try{if(typeof E==='undefined'||!window.PHS)return null;
   for(var i=0;i<E.length;i++){var e=E[i];if(e[3]==='phet'&&window.PHS[e[2]]&&window.PHS[e[2]].k===pk){e[3]=key;e[4]=vals;return e}}}catch(x){}
  return null};
 H.seg=function(x1,y1,x2,y2,c,w,d){cx.strokeStyle=c;cx.lineWidth=w||1;cx.setLineDash(d||[]);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([])};
 H.box=function(x,y,w,h){cx.fillStyle='#0b1220';cx.strokeStyle='#243449';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,y,w,h,8);cx.fill();cx.stroke()};
 H.dot=function(x,y,c,r){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
 H.btns=function(paused){var lb=[paused?'▶':'⏸','⏭','↺'],i,b;for(i=0;i<3;i++){b=H.BT[i];cx.fillStyle='#1e293b';cx.strokeStyle='#475569';cx.lineWidth=1;cx.beginPath();cx.roundRect(b[0],b[1],b[2],b[2],5);cx.fill();cx.stroke();cx.fillStyle='#e2e8f0';cx.font='12px sans-serif';cx.textAlign='center';cx.fillText(lb[i],b[0]+b[2]/2,b[1]+15)}};
 H.BT=[[560,6,22,'pause'],[586,6,22,'step'],[612,6,22,'reset']];
 /* أزرار الإيقاف المؤقت والخطوة وإعادة الضبط على اللوحة */
 H.hook=function(key,M,flagName){
  var cv=document.getElementById('cv');if(!cv)return;
  cv.addEventListener('pointerdown',function(e){
   if(!window[flagName]||typeof cur==='undefined'||!cur||cur[3]!==key)return;
   var rc=cv.getBoundingClientRect(),x=(e.clientX-rc.left)/rc.width*640,y=(e.clientY-rc.top)/rc.height*320,i,b;
   for(i=0;i<H.BT.length;i++){b=H.BT[i];if(x>=b[0]-2&&x<=b[0]+b[2]+2&&y>=b[1]-4&&y<=b[1]+b[2]+4){
    if(b[3]==='pause')M.paused=!M.paused;else if(b[3]==='step'){M.paused=true;M.step=1}else{M.reset()}
    e.stopPropagation();return}}},true)};
 /* دمج أسئلة المحاكاة (الأسئلة الأصلية + أسئلة إضافية) في بنك التجربة مرة واحدة */
 H.bank=function(sigName,rows){
  try{if(!window.YQ_TQB)return;var k=sigName;if(window.YQ_TQB[k]&&window.YQ_TQB[k].__jl)return;
   var cur0=window.YQ_TQB[k]||[],have={},out=[],i,r;
   for(i=0;i<cur0.length;i++){have[cur0[i][0]]=1;out.push(cur0[i])}
   for(i=0;i<rows.length;i++){r=rows[i];if(!have[r[0]]){have[r[0]]=1;out.push(r)}}
   out.__jl=1;window.YQ_TQB[k]=out}catch(x){}};
 return H})();

/* ================= P1) G9-PHY-26: قانون أوم — دائرة كهربائية بإلكترونات منسابة ومقياسَي تيار وجهد ورسم V–I ================= */
(function(){
 if(typeof S==='undefined'||S.jlohm||window.YQ_JL_OHM===false)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlohm';
 window.YQ_JL_OHM=true; /* false قبل التحميل يعيد إطار فيت القديم */
 H.later('ohm',KEY,{V:6,R:10},'YQ_JL_OHM'); /* بعد إعادة بناء قائمة التجارب من الكتالوج */
 var M={ph:0,vib:0,paused:false,step:0,last:null,recs:[],key:null,since:0,reset:function(){M.ph=0;M.recs=[];M.paused=false;M.since=0}};
 var X0=44,X1=372,YT=96,YB=262,YA=150,YN=200,RX0=150,RX1=270;
 var SEG=[[X0,YA,X0,YT],[X0,YT,X1,YT],[X1,YT,X1,YB],[X1,YB,X0,YB],[X0,YB,X0,YN]],SL=[],LP=0;
 (function(){for(var i=0;i<SEG.length;i++){var s=SEG[i],l=Math.abs(s[2]-s[0])+Math.abs(s[3]-s[1]);SL.push(l);LP+=l}})();
 function at(s){s=((s%LP)+LP)%LP;for(var i=0;i<SEG.length;i++){if(s<=SL[i]){var g=SEG[i],f=s/SL[i];return[g[0]+(g[2]-g[0])*f,g[1]+(g[3]-g[1])*f,i]}s-=SL[i]}return[X0,YA,0]}
 var NE=70,RC=['#38bdf8','#34d399','#fbbf24','#f472b6','#a78bfa','#fb923c'];
 function rcol(R){return RC[Math.max(0,Math.min(RC.length-1,Math.floor((R-1)/10)))]}
 function phys(v){var V=+v.V,R=+v.R,I=R>0?V/R:0;return{V:V,R:R,I:I,P:V*I}}
 function fmt(x,d){return x.toFixed(d)}
 function draw(v,P){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var heat=Math.min(1,P.P/150),vd=9*P.I;
  /* ===== الأسلاك ===== */
  var wc='#64748b';
  seg(X0,YA,X0,YT,wc,2.4);seg(X0,YT,RX0,YT,wc,2.4);seg(RX1,YT,X1,YT,wc,2.4);seg(X1,YT,X1,YB,wc,2.4);seg(X1,YB,X0,YB,wc,2.4);seg(X0,YB,X0,YN,wc,2.4);
  /* ===== البطارية ===== */
  seg(X0-22,YA,X0+22,YA,'#f87171',3);seg(X0-12,YN,X0+12,YN,'#60a5fa',3);
  QT('+',X0+34,YA+4,'#f87171',13);QT('−',X0+34,YN+4,'#60a5fa',13);
  QT(L('بطارية','Battery'),X0+4,YA+26,'#94a3b8',8.5);QT(fmt(P.V,1)+' V',X0+4,YA+38,'#fde68a',10.5);
  /* ===== المقاومة: شبكة أيونات تهتز أكثر كلما ارتفعت القدرة ===== */
  cx.fillStyle='rgba(239,68,68,'+(.06+.5*heat)+')';cx.strokeStyle=heat>.3?'rgba(251,146,60,.9)':'rgba(148,163,184,.7)';cx.lineWidth=1.4;cx.beginPath();cx.roundRect(RX0,YT-15,RX1-RX0,30,5);cx.fill();cx.stroke();
  var amp=.5+3*Math.sqrt(heat),c,r;
  for(c=0;c<9;c++)for(r=0;r<2;r++){var ix=RX0+10+c*13.7,iy=YT+(r?10:-10),a1=M.vib*(2+heat*3)+c*1.7+r*2.3;dot(ix+Math.cos(a1)*amp,iy+Math.sin(a1*1.3)*amp,'rgba(251,191,36,.85)',2.6)}
  QT('R = '+P.R+' Ω',(RX0+RX1)/2,YT-22,rcol(P.R),10.5);
  /* ===== الإلكترونات (تتحرك عكس اتجاه التيار الاصطلاحي) ===== */
  var sp=LP/NE;
  for(i=0;i<NE;i++){var s=i*sp-M.ph,p=at(s),x=p[0],y=p[1],jit=0;
   if(p[2]===1&&x>RX0&&x<RX1)jit=Math.sin(s*.55+i)*Math.min(7,1+P.R/8);
   if(p[2]===0&&p[1]<=YA-1&&false)jit=0;
   dot(x,y+jit,'rgba(56,189,248,'+(P.I>0?.95:.5)+')',3.1)}
  /* سهم التيار الاصطلاحي */
  if(P.I>0){var ax=96;cx.fillStyle='#fde047';cx.beginPath();cx.moveTo(ax+9,YT);cx.lineTo(ax-1,YT-5);cx.lineTo(ax-1,YT+5);cx.closePath();cx.fill();QT('I',ax+2,YT-12,'#fde047',10.5)}
  QT(L('الإلكترونات تتحرك عكس اتجاه I','Electrons drift opposite to I'),214,YB+22,'#7dd3fc',8.5);
  /* ===== مقياس التيار (على التوالي) ===== */
  var ax0=208,ay0=YB;cx.fillStyle='#0b1220';cx.strokeStyle='#fde047';cx.lineWidth=1.6;cx.beginPath();cx.arc(ax0,ay0,18,0,7);cx.fill();cx.stroke();
  QT('A',ax0,ay0-5,'#fde047',9);QT(fmt(P.I,P.I<10?3:2),ax0,ay0+9,'#fff',9.5);
  /* ===== مقياس الجهد (على التوازي مع المقاومة) ===== */
  var vx0=210,vy0=170;seg(RX0,YT+15,RX0,vy0,'#475569',1.2,[4,3]);seg(RX0,vy0,vx0-18,vy0,'#475569',1.2,[4,3]);seg(RX1,YT+15,RX1,vy0,'#475569',1.2,[4,3]);seg(RX1,vy0,vx0+18,vy0,'#475569',1.2,[4,3]);
  cx.fillStyle='#0b1220';cx.strokeStyle='#4ade80';cx.lineWidth=1.6;cx.beginPath();cx.arc(vx0,vy0,18,0,7);cx.fill();cx.stroke();
  QT('V',vx0,vy0-5,'#4ade80',9);QT(fmt(P.V,2),vx0,vy0+9,'#fff',9.5);
  /* ===== لوحة القراءات ===== */
  box(416,30,218,76);
  QT('V = '+fmt(P.V,1)+' V     R = '+P.R+' Ω',525,46,'#e2e8f0',11);
  QT('I = V / R',525,62,'#cbd5e1',9.5);
  QT(fmt(P.V,1)+' / '+P.R+' = '+fmt(P.I,3)+' A',525,77,'#fde68a',10.5);
  QT('P = V·I = '+fmt(P.P,2)+' W   R = V/I = '+(P.I>0?fmt(P.V/P.I,1):'—')+' Ω',525,92,'#a5f3fc',9);
  /* ===== رسم I مقابل V ===== */
  box(416,110,218,112);QT(L('منحنى I مقابل V','I vs V graph'),525,124,'#cbd5e1',9.5);
  var gx0=446,gx1=618,gy0=206,gy1=134,VM=24,IM=12;function GX(q){return gx0+q/VM*(gx1-gx0)}function GY(q){return gy0-Math.min(IM,q)/IM*(gy0-gy1)}
  for(i=0;i<=4;i++){var qx=i*6,qy=i*3;seg(gx0,GY(qy),gx1,GY(qy),'rgba(148,163,184,.14)',1);seg(GX(qx),gy0,GX(qx),gy1,'rgba(148,163,184,.1)',1);QT(String(qy),gx0-10,GY(qy)+3,'#94a3b8',7.5);if(i>0)QT(String(qx),GX(qx),gy0+9,'#94a3b8',7.5)}
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  QT('slope = 1/R = '+fmt(1/P.R,3)+' A/V',484,gy1+9,'#94a3b8',7.5);QT('V (V)',gx1-4,gy0+17,'#64748b',7.5);QT('I (A)',gx0+8,gy1-4,'#64748b',7.5);
  var ex=Math.min(VM,IM*P.R);seg(GX(0),GY(0),GX(ex),GY(ex/P.R),rcol(P.R),1.6);
  for(i=0;i<M.recs.length;i++){var q=M.recs[i];dot(GX(q.V),GY(q.V/q.R),Math.abs(q.R-P.R)<.01?rcol(q.R):'rgba(148,163,184,.45)',2.8)}
  dot(GX(P.V),GY(P.I),'#fde047',4.2);seg(GX(P.V),gy0,GX(P.V),GY(P.I),'rgba(253,224,71,.4)',1,[3,3]);seg(gx0,GY(P.I),GX(P.V),GY(P.I),'rgba(253,224,71,.4)',1,[3,3]);
  /* ===== جدول القياسات ===== */
  box(416,226,218,86);
  var hx=[444,498,552,606],hd=['V (V)','R (Ω)','I (A)','V/I (Ω)'];
  for(i=0;i<4;i++)QT(hd[i],hx[i],240,'#7dd3fc',8);
  seg(422,245,628,245,'#243449',1);
  var rows=[],k;for(k=M.recs.length-1;k>=0&&rows.length<4;k--)rows.push(M.recs[k]);
  for(i=0;i<rows.length;i++){var q2=rows[i],yy=258+i*13,i2=q2.V/q2.R;
   QT(fmt(q2.V,1),hx[0],yy,'#e2e8f0',8.5);QT(String(q2.R),hx[1],yy,rcol(q2.R),8.5);QT(fmt(i2,3),hx[2],yy,'#e2e8f0',8.5);QT(i2>0?fmt(q2.V/i2,1):'—',hx[3],yy,'#86efac',8.5)}
  if(!rows.length)QT(L('غيّر V أو R وستُسجَّل القياسات تلقائيًا','Change V or R and readings are logged automatically'),525,276,'#64748b',8.5);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('V','الجهد V (V)',0,24,.5,6),H.ctl('R','المقاومة R (Ω)',1,50,1,10)],
  f:__yqL("cc2803532d",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get phys(){return phys},set phys(_v_){phys=_v_},get L(){return L},set L(_v_){L=_v_},get M(){return M},set M(_v_){M=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['عند زيادة الجهد مع ثبات المقاومة، ماذا يحدث للتيار؟','يزداد طردياً','يقل','لا يتغير'],
  ['بطارية 12 V ومقاومة 4 Ω: ما شدة التيار؟','3 A','48 A','0.33 A'],
  ['عند مضاعفة المقاومة مع ثبات الجهد فإن التيار:','يصبح النصف','يتضاعف','لا يتغير'],
  ['ميل الخط المستقيم في رسم التيار I (محور y) مقابل الجهد V (محور x) يساوي:','1/R','R','V·I'],
  ['مقاومة 5 Ω يمر فيها تيار 2 A. ما الجهد بين طرفيها؟','10 V','2.5 V','7 V'],
  ['يُوصَل مقياس التيار (الأميتر) في الدائرة:','على التوالي','على التوازي مع المقاومة','في أي موضع دون فرق'],
  ['يُوصَل مقياس الجهد (الفولتميتر) مع المقاومة:','على التوازي','على التوالي','لا يوصل بالدائرة'],
  ['القدرة المستهلكة في مقاومة R يمر فيها تيار I تساوي:','I² R','I / R','V / I²']];
 H.hook(KEY,M,'YQ_JL_OHM');
 S[KEY].__jl=1;
})();

/* ================= P2) G10-PHY-26: انحناء مسار الضوء — وسطان بمعاملَي انكسار، الانعكاس الكلي والزاوية الحرجة ================= */
(function(){
 if(typeof S==='undefined'||S.jlbend||window.YQ_JL_BEND===false)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlbend';
 window.YQ_JL_BEND=true; /* false قبل التحميل يعيد إطار فيت القديم */
 H.later('bnd',KEY,{a:40,n1:1,n2:1.5},'YQ_JL_BEND');
 var D2R=Math.PI/180,LAM=22,SPD=26,CX0=208,CY0=178,RP=96,RL=122;
 var M={ph:0,paused:false,step:0,last:null,recs:[],key:null,since:0,reset:function(){M.ph=0;M.recs=[];M.paused=false;M.since=0}};
 function phys(v){
  var a=v.a*D2R,n1=+v.n1,n2=+v.n2,sb=n1*Math.sin(a)/n2,tir=sb>1,b=tir?Math.PI/2:Math.asin(sb),R,T;
  if(tir){R=1;T=0}else{var ci=Math.cos(a),ct=Math.cos(b),rs=Math.pow((n1*ci-n2*ct)/(n1*ci+n2*ct),2),rp=Math.pow((n1*ct-n2*ci)/(n1*ct+n2*ci),2);R=(rs+rp)/2;if(a===0)R=Math.pow((n1-n2)/(n1+n2),2);T=1-R}
  return{a:a,b:b,n1:n1,n2:n2,sb:sb,tir:tir,R:R,T:T,tc:n1>n2?Math.asin(n2/n1):null}}
 function fronts(ox,oy,dx,dy,len,lam,ph,half,col,al){
  var nx=-dy,ny=dx,s0=((ph%lam)+lam)%lam,s;cx.strokeStyle=col;cx.lineWidth=1.3;
  for(s=s0;s<len;s+=lam){var px=ox+dx*s,py=oy+dy*s;cx.globalAlpha=al*Math.min(1,s/10,(len-s)/10);cx.beginPath();cx.moveTo(px+nx*half,py+ny*half);cx.lineTo(px-nx*half,py-ny*half);cx.stroke()}
  cx.globalAlpha=1}
 function glow(x1,y1,x2,y2,c,al,w){cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle='rgba('+c+','+(.2*al)+')';cx.lineWidth=w*3.6;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.strokeStyle='rgba('+c+','+(.95*al)+')';cx.lineWidth=w;cx.stroke();cx.restore()}
 function mname(n){return n<1.05?L('هواء','Air'):n<1.4?L('ماء','Water'):n<1.7?L('زجاج','Glass'):n<2.1?L('زجاج كثيف','Dense glass'):L('ألماس','Diamond')}
 function f2(x,d){return x.toFixed(d)}
 function draw(v,P){
  var i,a=P.a,b=P.b,n1=P.n1,n2=P.n2,sa=Math.sin(a),ca=Math.cos(a),sbb=Math.sin(b),cb=Math.cos(b),X=CX0,Y=CY0;
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  /* ===== الوسطان (الأكثف أكثر زرقة) ===== */
  cx.fillStyle='rgba(125,211,252,'+(.05+.11*(n1-1))+')';cx.fillRect(14,44,388,Y-44);
  cx.fillStyle='rgba(125,211,252,'+(.05+.11*(n2-1))+')';cx.fillRect(14,Y,388,312-Y);
  cx.strokeStyle='#243449';cx.lineWidth=1;cx.strokeRect(14,44,388,268);
  seg(14,Y,402,Y,'rgba(255,255,255,.55)',1.4);
  QT(mname(n1)+'  n₁ = '+f2(n1,2),74,60,'#cbd5e1',10.5);QT(mname(n2)+'  n₂ = '+f2(n2,2),74,Y+16,'#a5f3fc',10.5);
  QT('v₁ = '+f2(3/n1,2)+'×10⁸ m/s',344,60,'#94a3b8',8.5);QT('v₂ = '+f2(3/n2,2)+'×10⁸ m/s',344,Y+16,'#94a3b8',8.5);
  /* ===== منقلة دائرية ===== */
  cx.strokeStyle='rgba(148,163,184,.25)';cx.lineWidth=1;cx.beginPath();cx.arc(X,Y,RP,0,Math.PI*2);cx.stroke();
  for(i=-90;i<=90;i+=5){var ln=i%10===0?7:4,ang=i*D2R,ux=Math.sin(ang),uy=Math.cos(ang);
   seg(X+ux*RP,Y-uy*RP,X+ux*(RP-ln),Y-uy*(RP-ln),'#475569',1);seg(X+ux*RP,Y+uy*RP,X+ux*(RP-ln),Y+uy*(RP-ln),'#475569',1);
   if(i%30===0&&i!==0&&i>0){QT(String(i),X+ux*(RP+9),Y-uy*(RP+9)+3,'#64748b',8);QT(String(i),X-ux*(RP+9),Y-uy*(RP+9)+3,'#64748b',8);QT(String(i),X+ux*(RP+9),Y+uy*(RP+9)+3,'#64748b',8);QT(String(i),X-ux*(RP+9),Y+uy*(RP+9)+3,'#64748b',8)}}
  seg(X,Y-RL-14,X,Y+RL+10,'rgba(255,255,255,.4)',1,[5,5]);QT(L('العمود المقام','Normal'),X+36,Y-RL-6,'#94a3b8',9);
  /* الزاوية الحرجة (عندما n₁ > n₂) */
  if(P.tc!==null){var tx=Math.sin(P.tc),ty=Math.cos(P.tc);seg(X-tx*RP,Y-ty*RP,X,Y,'rgba(244,114,182,.6)',1,[3,3]);QT('θc = '+f2(P.tc/D2R,1)+'°',X-tx*(RP+28),Y-ty*(RP+28)+3,'#f9a8d4',8.5)}
  /* ===== الأشعة ===== */
  var x1=X-sa*RL,y1=Y-ca*RL,xr=X+sa*RL,yr=Y-ca*RL,xt=X+sbb*RL,yt=Y+cb*RL,ph=M.ph;
  fronts(x1,y1,sa,ca,RL,LAM/n1,ph/n1,11,'rgba(253,224,71,.9)',.9);
  if(!P.tir)fronts(X,Y,sbb,cb,RL,LAM/n2,ph/n2,11,'rgba(134,239,172,.95)',.95);
  fronts(X,Y,sa,-ca,RL,LAM/n1,-ph/n1,11,'rgba(253,164,175,.8)',Math.max(.15,Math.min(1,P.R*3+.1)));
  glow(x1,y1,X,Y,'255,70,70',1,2.2);
  glow(X,Y,xr,yr,'255,120,120',Math.max(.12,Math.min(1,P.R*6+.12)),1.8);
  if(!P.tir)glow(X,Y,xt,yt,'255,70,70',Math.max(.2,P.T),2.2);
  cx.save();cx.translate(x1,y1);cx.rotate(Math.atan2(ca,sa)-Math.PI/2);cx.fillStyle='#334155';cx.beginPath();cx.roundRect(-8,-22,16,22,3);cx.fill();cx.fillStyle='#ef4444';cx.fillRect(-3,-2,6,3);cx.restore();
  QT(L('ليزر','Laser'),x1-(sa>.4?20:0),y1-(sa>.4?4:28),'#fca5a5',9);
  dot(X,Y,'#fff',3);if(!P.tir)dot(xt,yt,'#86efac',3.2);
  /* أقواس الزوايا */
  cx.strokeStyle='#fde047';cx.lineWidth=1.6;cx.beginPath();cx.arc(X,Y,44,-Math.PI/2-a,-Math.PI/2);cx.stroke();
  if(!P.tir){cx.strokeStyle='#86efac';cx.beginPath();cx.arc(X,Y,54,Math.PI/2-b,Math.PI/2);cx.stroke()}
  var ma=-Math.PI/2-a/2;QT('θ₁',X+Math.cos(ma)*62,Y+Math.sin(ma)*62+3,'#fde047',10.5);
  if(!P.tir){var mb=Math.PI/2-b/2;QT('θ₂',X+Math.cos(mb)*70,Y+Math.sin(mb)*70+3,'#86efac',10.5)}
  else{cx.fillStyle='rgba(239,68,68,.18)';cx.strokeStyle='#f87171';cx.lineWidth=1.2;cx.beginPath();cx.roundRect(X-92,Y+30,184,24,6);cx.fill();cx.stroke();QT(L('انعكاس كلي داخلي — لا انكسار','Total internal reflection — no refraction'),X,Y+46,'#fecaca',10)}
  /* نسب الشدة */
  QT(L('المنعكس ','Reflected ')+f2(P.R*100,1)+'%',112,Y+RL+18,'#fca5a5',9.5);QT(P.tir?L('المنكسر 0% (لا نفاذ)','Refracted 0%'):L('المنكسر ','Refracted ')+f2(P.T*100,1)+'%',316,Y+RL+18,'#86efac',9.5);
  /* ===== لوحة القراءات ===== */
  box(416,30,218,76);
  QT('θ₁ = '+v.a+'°   θ₂ = '+(P.tir?'—':f2(b/D2R,1)+'°'),525,46,'#e2e8f0',11);
  QT('n₁ sinθ₁ = n₂ sinθ₂',525,62,'#cbd5e1',9.5);
  QT(f2(n1,2)+' × '+f2(sa,3)+' = '+f2(n2,2)+' × '+(P.tir?'>1':f2(P.sb,3)),525,77,'#fde68a',10);
  QT(P.tc!==null?L('θc = ','θc = ')+f2(P.tc/D2R,1)+'°  (sinθc = n₂/n₁)':L('لا زاوية حرجة (n₁ ≤ n₂)','No critical angle (n₁ ≤ n₂)'),525,92,P.tc!==null?'#f9a8d4':'#64748b',9);
  /* ===== رسم θ₂ مقابل θ₁ ===== */
  box(416,110,218,112);QT(L('θ₂ مقابل θ₁','θ₂ vs θ₁'),525,124,'#cbd5e1',9.5);
  var gx0=446,gx1=618,gy0=206,gy1=134;function GX(q){return gx0+q/90*(gx1-gx0)}function GY(q){return gy0-q/90*(gy0-gy1)}
  for(i=0;i<=3;i++){var f=i*30;seg(gx0,GY(f),gx1,GY(f),'rgba(148,163,184,.14)',1);seg(GX(f),gy0,GX(f),gy1,'rgba(148,163,184,.1)',1);QT(String(f),gx0-10,GY(f)+3,'#94a3b8',7.5);if(i>0)QT(String(f),GX(f),gy0+9,'#94a3b8',7.5)}
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);seg(GX(0),GY(0),GX(90),GY(90),'rgba(148,163,184,.35)',1,[3,3]);
  var lim=P.tc!==null?P.tc/D2R:90,st,px=null,py=null;cx.strokeStyle='rgba(34,211,238,.9)';cx.lineWidth=1.7;cx.beginPath();
  for(st=0;st<=lim+.01;st+=1){var aa=Math.min(st,lim),bb=Math.asin(Math.min(1,n1*Math.sin(aa*D2R)/n2))/D2R;if(px===null)cx.moveTo(GX(aa),GY(bb));else cx.lineTo(GX(aa),GY(bb));px=aa;py=bb}cx.stroke();
  if(P.tc!==null){cx.fillStyle='rgba(239,68,68,.13)';cx.fillRect(GX(lim),gy1,gx1-GX(lim),gy0-gy1);QT('TIR',(GX(lim)+gx1)/2,(gy0+gy1)/2+3,'#fca5a5',9)}
  for(i=0;i<M.recs.length;i++){var q=M.recs[i];if(Math.abs(q.n1-n1)<.005&&Math.abs(q.n2-n2)<.005){var t2=q.n1*Math.sin(q.a*D2R)/q.n2;if(t2<=1)dot(GX(q.a),GY(Math.asin(t2)/D2R),'rgba(253,224,71,.7)',3)}}
  if(!P.tir)dot(GX(v.a),GY(b/D2R),'#fde047',4.2);else dot(GX(v.a),GY(90),'#f87171',4);
  /* ===== جدول القياسات ===== */
  box(416,226,218,86);
  var hx=[438,478,522,566,610],hd=['θ₁','θ₂','n₁sinθ₁','n₂sinθ₂','n₁ → n₂'];
  for(i=0;i<5;i++)QT(hd[i],hx[i],240,'#7dd3fc',8);
  seg(422,245,628,245,'#243449',1);
  var rows=[],k;for(k=M.recs.length-1;k>=0&&rows.length<4;k--)rows.push(M.recs[k]);
  for(i=0;i<rows.length;i++){var q3=rows[i],yy=258+i*13,sb3=q3.n1*Math.sin(q3.a*D2R)/q3.n2,ti=sb3>1;
   QT(q3.a+'°',hx[0],yy,'#e2e8f0',8.5);QT(ti?'TIR':f2(Math.asin(sb3)/D2R,1)+'°',hx[1],yy,ti?'#fca5a5':'#e2e8f0',8.5);QT(f2(q3.n1*Math.sin(q3.a*D2R),3),hx[2],yy,'#e2e8f0',8.5);QT(ti?'—':f2(q3.n2*sb3,3),hx[3],yy,'#e2e8f0',8.5);QT(f2(q3.n1,2)+'→'+f2(q3.n2,2),hx[4],yy,'#86efac',8)}
  if(!rows.length)QT(L('غيّر الزاوية أو الوسطين وستُسجَّل القياسات تلقائيًا','Change the angle or media and readings are logged automatically'),525,276,'#64748b',8.5);
  QT(L('العرض البطيء ×','slow motion ×')+'0.2',470,22,'#64748b',8);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('a','زاوية السقوط θ₁ (°)',0,85,1,40,'Angle of incidence θ₁ (°)'),H.ctl('n1','معامل انكسار الوسط العلوي n₁',1,2.5,.05,1,'Refractive index of upper medium n₁'),H.ctl('n2','معامل انكسار الوسط السفلي n₂',1,2.5,.05,1.5,'Refractive index of lower medium n₂')],
  f:__yqL("4ed73fee3e",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get phys(){return phys},set phys(_v_){phys=_v_},get L(){return L},set L(_v_){L=_v_},get D2R(){return D2R},set D2R(_v_){D2R=_v_},get M(){return M},set M(_v_){M=_v_},get SPD(){return SPD},set SPD(_v_){SPD=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['عند انتقال الضوء من الهواء إلى الزجاج ينكسر:','نحو العمود','مبتعداً عن العمود','لا ينكسر'],
  ['الانعكاس الكلي الداخلي يحدث عند انتقال الضوء من وسط:','أكبر معامل انكسار إلى أصغر','أصغر معامل انكسار إلى أكبر','في الفراغ فقط'],
  ['لا يحدث انعكاس كلي داخلي إلا إذا كانت زاوية السقوط:','أكبر من الزاوية الحرجة','أصغر من الزاوية الحرجة','تساوي صفراً'],
  ['شعاع يسقط عمودياً على السطح الفاصل بين وسطين. زاوية انكساره تساوي:','صفراً','90°','زاوية السقوط نفسها'],
  ['عند الانتقال من الهواء (n=1) إلى الماء (n=1.33) تصبح سرعة الضوء:','أقل','أكبر','نفسها'],
  ['الزاوية الحرجة للانتقال من وسط n₁ إلى وسط n₂ (n₁ > n₂) تحقق:','sinθc = n₂ / n₁','sinθc = n₁ / n₂','cosθc = n₂ / n₁'],
  ['عند دخول الضوء وسطاً معامل انكساره أكبر فإن طوله الموجي:','يقل','يزداد','لا يتغير']];
 H.hook(KEY,M,'YQ_JL_BEND');
 S[KEY].__jl=1;
})();

/* ===== الجولة السادسة عشرة (21 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بمحاكاة JavaLab من تصميمنا =====
   P3 G10-PHY-28 هندسة البصريات · P4 G10-PHY-27 الكتل والنوابض
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_OPT=false أو YQ_JL_SPR=false يعيدان المدخل القديم عند التحميل */

/* ================= P3) G10-PHY-28: مقعد بصريات — عدسة محدبة/مقعرة ومرآة مقعرة/محدبة ================= */
(function(){
 if(typeof S==='undefined'||S.jlopt||window.YQ_JL_OPT===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlopt';
 window.YQ_JL_OPT=true;
 H.later('opt',KEY,{kind:1,u:30,f:10,h:4},'YQ_JL_OPT');
 var M={ph:0,paused:false,step:0,last:null,recs:[],key:null,since:0,reset:function(){M.ph=0;M.recs=[];M.paused=false;M.since=0}};
 var XE=205,AY=142,SX=2.5,SY=4,CY0=24,CY1=262,CW=404;
 function kname(k){return k===1?L('عدسة محدبة (مجمّعة)','Convex lens (converging)'):k===2?L('عدسة مقعرة (مفرّقة)','Concave lens (diverging)'):k===3?L('مرآة مقعرة (مجمّعة)','Concave mirror (converging)'):L('مرآة محدبة (مفرّقة)','Convex mirror (diverging)')}
 function phys(v){
  var kind=Math.round(+v.kind),u=+v.u,fa=+v.f,ho=+v.h,conv=(kind===1||kind===3),f=conv?fa:-fa,mir=kind>=3;
  var inf=conv&&Math.abs(u-f)<1e-6,di=inf?Infinity:f*u/(u-f),m=inf?Infinity:-di/u;
  return{kind:kind,u:u,fa:fa,f:f,ho:ho,conv:conv,mir:mir,inf:inf,di:di,m:m,hi:inf?Infinity:m*ho,real:!inf&&di>0}}
 function fx(x,d){return isFinite(x)?x.toFixed(d):'∞'}
 function arrow(x,y1,y2,c,w,dash){seg(x,y1,x,y2,c,w,dash);var s=y2<y1?1:-1;cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y2);cx.lineTo(x-4,y2+s*8);cx.lineTo(x+4,y2+s*8);cx.closePath();if(!dash)cx.fill();else{cx.setLineDash(dash);cx.stroke();cx.setLineDash([])}}
 function pulse(ax,ay,bx,by,cx2,cy2,col){ /* نبضات ضوء تتحرك على مسار الشعاع */
  var l1=Math.hypot(bx-ax,by-ay),l2=Math.hypot(cx2-bx,cy2-by),T=l1+l2,j,p;
  for(j=0;j<3;j++){p=((M.ph*70+j*T/3)%T);var x,y;if(p<l1){x=ax+(bx-ax)*p/l1;y=ay+(by-ay)*p/l1}else{var q=(p-l1)/l2;x=bx+(cx2-bx)*q;y=by+(cy2-by)*q}dot(x,y,col,2.4)}}
 function draw(v,P){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var ox=XE-P.u*SX,tipy=AY-P.ho*SY,fp=P.f*SX,ax=Math.abs(P.f)*SX;
  cx.save();cx.beginPath();cx.rect(0,CY0,CW,CY1-CY0);cx.clip();
  /* المحور البصري والعلامات */
  seg(0,AY,CW,AY,'#475569',1);
  var marks=P.mir?(P.conv?[[-1,'F'],[-2,'C']]:[[1,'F'],[2,'C']]):[[-1,'F'],[1,'F'],[-2,'2F'],[2,'2F']];
  for(i=0;i<marks.length;i++){var mx=XE+marks[i][0]*ax;dot(mx,AY,'#fbbf24',2.6);QT(marks[i][1],mx,AY+14,'#fbbf24',8.5)}
  /* العنصر البصري */
  var HA=88;
  if(!P.mir){
   cx.beginPath();
   if(P.conv){cx.moveTo(XE,AY-HA);cx.quadraticCurveTo(XE+17,AY,XE,AY+HA);cx.quadraticCurveTo(XE-17,AY,XE,AY-HA)}
   else{cx.moveTo(XE-10,AY-HA);cx.lineTo(XE+10,AY-HA);cx.quadraticCurveTo(XE+1,AY,XE+10,AY+HA);cx.lineTo(XE-10,AY+HA);cx.quadraticCurveTo(XE-1,AY,XE-10,AY-HA)}
   cx.fillStyle='rgba(56,189,248,.22)';cx.strokeStyle='#7dd3fc';cx.lineWidth=1.6;cx.fill();cx.stroke();
   seg(XE,AY-HA,XE,AY+HA,'rgba(125,211,252,.25)',1,[3,4])}
  else{
   var p=Math.max(6,Math.abs(P.f)*SX),ya=Math.min(HA,Math.sqrt(88*p)),sg=P.conv?-1:1,y;
   cx.strokeStyle='#e2e8f0';cx.lineWidth=2.4;cx.beginPath();
   for(y=-ya;y<=ya;y+=3){var xx=XE+sg*y*y/(4*p);if(y===-ya)cx.moveTo(xx,AY+y);else cx.lineTo(xx,AY+y)}cx.stroke();
   for(y=-ya;y<=ya;y+=9){var x0=XE+sg*y*y/(4*p);seg(x0,AY+y,x0+7,AY+y+6,'#64748b',1)}}
  /* الجسم */
  arrow(ox,AY,tipy,'#fbbf24',2.4);QT(L('الجسم','Object'),ox,AY+(P.ho>0?14:-14),'#fbbf24',8.5);
  /* الأشعة الرئيسية */
  var mirror=P.mir,dx2=XE-ox,dy2=AY-tipy,n2=Math.hypot(dx2,dy2),hit=[tipy,AY,null],cols=['#f87171','#4ade80','#60a5fa'];
  if(P.inf)hit[2]=tipy;else{var fxp=XE-P.f*SX;hit[2]=Math.abs(fxp-ox)<1e-6?tipy:tipy+(AY-tipy)/(fxp-ox)*(XE-ox)}
  var Ix=null,Iy=null;
  if(!P.inf){Ix=mirror?XE-P.di*SX:XE+P.di*SX;Iy=AY-P.hi*SY}
  for(i=0;i<3;i++){
   var hy=hit[i],dxo,dyo,dl;
   seg(ox,tipy,XE,hy,cols[i],1.4);
   if(P.inf){dxo=(mirror?-1:1)*dx2/n2;dyo=dy2/n2}
   else{var ex=P.real?Ix-XE:XE-Ix,ey=P.real?Iy-hy:hy-Iy;dl=Math.hypot(ex,ey)||1;dxo=ex/dl;dyo=ey/dl}
   seg(XE,hy,XE+dxo*700,hy+dyo*700,cols[i],1.4);
   if(!P.inf&&!P.real)seg(XE,hy,Ix,Iy,cols[i],1,[4,4]);
   pulse(ox,tipy,XE,hy,XE+dxo*300,hy+dyo*300,cols[i])}
  /* الصورة */
  if(!P.inf){
   arrow(Ix,AY,Iy,'#34d399',2.4,P.real?null:[4,3]);
   QT(P.real?L('الصورة (حقيقية)','Image (real)'):L('الصورة (وهمية)','Image (virtual)'),Ix,AY+(Iy<AY?14:-14),'#34d399',8.5)}
  cx.restore();
  /* مسطرة القياس (سم) ومسافتا الجسم والصورة */
  var RY=290,n;seg(0,RY,CW,RY,'#475569',1);
  for(n=-8;n<=8;n++){var tx=XE+n*10*SX;if(tx<0||tx>CW)continue;seg(tx,RY,tx,RY+(n%2?4:7),'#64748b',1);if(n%2===0)QT(String(Math.abs(n*10)),tx,RY+17,'#64748b',7.5)}
  QT('cm',CW-10,RY+17,'#64748b',7.5);
  seg(ox,272,XE,272,'#fbbf24',1.4);seg(ox,268,ox,276,'#fbbf24',1.4);seg(XE,268,XE,276,'#fbbf24',1.4);
  QT('do = '+P.u+' cm',(ox+XE)/2,267,'#fde68a',9);
  if(!P.inf){var ie=Math.max(2,Math.min(CW-2,Ix));seg(XE,282,ie,282,'#34d399',1.4,P.real?[]:[3,3]);seg(ie,278,ie,286,'#34d399',1.4);
   QT('di = '+fx(P.di,1)+' cm',(XE+ie)/2+(Math.abs(ie-XE)<60?34:0),279,'#6ee7b7',9)}
  else QT(L('الصورة في اللانهاية (الأشعة متوازية)','Image at infinity (rays parallel)'),XE+90,279,'#6ee7b7',9);
  /* لوحة القراءات */
  box(416,30,218,92);
  QT(kname(P.kind),525,43,'#7dd3fc',9);QT('1/f = 1/do + 1/di',525,56,'#cbd5e1',9);
  QT('1/'+(P.conv?'':'−')+P.fa+' = 1/'+P.u+' + 1/'+fx(P.di,1),525,70,'#fde68a',10);
  QT('m = −di/do = '+fx(P.m,2)+'   hi = '+fx(P.hi,1)+' cm',525,84,'#a5f3fc',9.5);
  var d1=P.inf?L('لا تتكوّن صورة (في اللانهاية)','No image (at infinity)'):(P.real?L('حقيقية','Real'):L('وهمية','Virtual'))+' · '+(P.m>0?L('معتدلة','upright'):L('مقلوبة','inverted'))+' · '+(Math.abs(P.m)>1.02?L('مكبّرة','enlarged'):Math.abs(P.m)<.98?L('مصغّرة','reduced'):L('بالحجم نفسه','same size'));
  QT(d1,525,98,'#86efac',9);
  QT('ho = '+P.ho+' cm',525,112,'#94a3b8',8.5);
  /* رسم di مقابل do */
  box(416,126,218,100);QT(L('di مقابل do','di vs do'),525,139,'#cbd5e1',9.5);
  var gx0=446,gx1=620,gy0=214,gy1=146,gm=(gy0+gy1)/2;function GX(q){return gx0+q/60*(gx1-gx0)}function GY(q){return gm-Math.max(-60,Math.min(60,q))/60*(gy0-gy1)/2}
  seg(gx0,GY(0),gx1,GY(0),'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  for(i=1;i<=3;i++){QT(String(i*20),GX(i*20),gy0+8,'#94a3b8',7)}
  QT('+60',gx0-12,GY(60)+3,'#94a3b8',7);QT('−60',gx0-12,GY(-60)+3,'#94a3b8',7);QT('do',gx1-2,GY(0)-4,'#64748b',7.5);
  cx.strokeStyle=P.conv?'#38bdf8':'#a78bfa';cx.lineWidth=1.5;cx.beginPath();var pen=false,q,dd;
  for(q=2;q<=60;q+=.5){if(Math.abs(q-P.f)<.3){pen=false;continue}dd=P.f*q/(q-P.f);if(Math.abs(dd)>60){pen=false;continue}var gx=GX(q),gy=GY(dd);if(!pen){cx.moveTo(gx,gy);pen=true}else cx.lineTo(gx,gy)}cx.stroke();
  if(P.conv)seg(GX(P.f),gy0,GX(P.f),gy1,'rgba(251,191,36,.45)',1,[3,3]);
  for(i=0;i<M.recs.length;i++){var r=M.recs[i];if(isFinite(r.di))dot(GX(r.u),GY(r.di),'rgba(148,163,184,.5)',2.4)}
  if(!P.inf)dot(GX(P.u),GY(P.di),'#fde047',4.2);
  /* جدول القياسات */
  box(416,230,218,84);
  var hx=[446,498,548,604],hd=['do (cm)','di (cm)','m',L('الصورة','Image')];
  for(i=0;i<4;i++)QT(hd[i],hx[i],243,'#7dd3fc',8);
  seg(422,248,628,248,'#243449',1);
  var rows=[],k2;for(k2=M.recs.length-1;k2>=0&&rows.length<4;k2--)rows.push(M.recs[k2]);
  for(i=0;i<rows.length;i++){var q2=rows[i],yy=261+i*13;
   QT(String(q2.u),hx[0],yy,'#e2e8f0',8.5);QT(fx(q2.di,1),hx[1],yy,'#e2e8f0',8.5);QT(fx(q2.m,2),hx[2],yy,'#fde68a',8.5);
   QT(isFinite(q2.di)?(q2.real?L('حقيقية','real'):L('وهمية','virtual')):'∞',hx[3],yy,'#86efac',8.5)}
  if(!rows.length)QT(L('غيّر المتغيرات وستُسجَّل القياسات تلقائيًا','Change a slider and readings are logged'),525,282,'#64748b',8.5);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('kind','نوع العنصر (1 عدسة محدبة · 2 عدسة مقعرة · 3 مرآة مقعرة · 4 مرآة محدبة)',1,4,1,1,'Element (1 convex lens · 2 concave lens · 3 concave mirror · 4 convex mirror)'),
    H.ctl('u','بعد الجسم do (cm)',5,60,1,30,'Object distance do (cm)'),
    H.ctl('f','البعد البؤري f (cm)',5,30,1,10,'Focal length f (cm)'),
    H.ctl('h','ارتفاع الجسم ho (cm)',1,6,.5,4,'Object height ho (cm)')],
  f:__yqL("a8ab7ceb4b",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get phys(){return phys},set phys(_v_){phys=_v_},get L(){return L},set L(_v_){L=_v_},get fx(){return fx},set fx(_v_){fx=_v_},get M(){return M},set M(_v_){M=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['العدسة المحدبة تعمل على:','تجميع الأشعة الضوئية','تفريق الأشعة الضوئية','عدم التأثير في الأشعة'],
  ['جسم على بعد 30 cm من عدسة محدبة بعدها البؤري 10 cm: بعد الصورة يساوي:','15 cm','20 cm','7.5 cm'],
  ['الصورة التي تكوّنها العدسة المقعرة دائمًا:','وهمية معتدلة مصغّرة','حقيقية مقلوبة','حقيقية مكبّرة'],
  ['عند وضع جسم عند البعد البؤري لعدسة محدبة تتكوّن الصورة:','في اللانهاية (أشعة متوازية)','عند 2f','عند f على الجانب نفسه'],
  ['عند وضع جسم بين العدسة المحدبة وبؤرتها تكون الصورة:','وهمية معتدلة مكبّرة','حقيقية مقلوبة مصغّرة','حقيقية مكبّرة'],
  ['التكبير m = −di/do. إذا كانت قيمة m سالبة فالصورة:','مقلوبة','معتدلة','وهمية دائمًا'],
  ['المرآة المحدبة تكوّن دائمًا صورة:','وهمية معتدلة مصغّرة','حقيقية مقلوبة','حقيقية مكبّرة'],
  ['الشعاع الساقط موازيًا للمحور على عدسة محدبة ينكسر ليمر:','بالبؤرة','بمركز العدسة دون انكسار','موازيًا للمحور']];
 H.hook(KEY,M,'YQ_JL_OPT');
 S[KEY].__jl=1;
})();

/* ================= P4) G10-PHY-27: الكتل والنوابض — قانون هوك، الحركة التوافقية، الطاقة ورسم y–t ================= */
(function(){
 if(typeof S==='undefined'||S.jlspr||window.YQ_JL_SPR===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlspr',G=9.8;
 window.YQ_JL_SPR=true;
 H.later('spr',KEY,{m:.4,k:25,b:.1,A:8},'YQ_JL_SPR');
 var M={paused:false,step:0,last:null,recs:[],e:0,v:0,t:0,hist:[],ups:[],lastSide:0,keyA:null,keyP:null,since:0,E0:1,
  reset:function(){M.keyA=null;M.recs=[];M.paused=false;M.since=0}};
 var AX=130,YT=58,SC=1.8,NAT=20; /* NAT: الطول الطبيعي (cm)، SC: بكسل لكل cm */
 function ph(v){var m=+v.m,k=+v.k,b=+v.b,eq=m*G/k,T=2*Math.PI*Math.sqrt(m/k),z=b/(2*Math.sqrt(k*m));return{m:m,k:k,b:b,A:+v.A,eq:eq,T:T,z:z,Td:z<1?T/Math.sqrt(1-z*z):null}}
 function f2(x,d){return x.toFixed(d)}
 function yOf(e){return YT+(NAT+e*100)*SC}
 function sim(P,dt){
  var h=1/240,n=Math.ceil(dt/h),i,a,eo;if(!dt)return;h=dt/n;
  for(i=0;i<n;i++){eo=M.e;a=(P.m*G-P.k*M.e-P.b*M.v)/P.m;M.v+=a*h;M.e+=M.v*h;M.t+=h;
   var side=M.e-P.eq>0?1:-1;
   /* نسجّل عبور موضع الاتزان من الأعلى إلى الأسفل مرة كل اهتزازة */
   if(M.lastSide<0&&side>0){M.ups.push(M.t);if(M.ups.length>6)M.ups.shift()}
   M.lastSide=side}
  M.hist.push([M.t,M.e*100]);while(M.hist.length&&M.hist[0][0]<M.t-8)M.hist.shift()}
 function draw(v,P){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var e=M.e,ec=Math.max(-.12,Math.min(1,e)),yb=yOf(ec),mh=18+P.m*20;
  /* السقف */
  cx.fillStyle='#334155';cx.fillRect(AX-44,YT-8,88,8);for(i=0;i<9;i++)seg(AX-44+i*11,YT-8,AX-50+i*11,YT-14,'#475569',1.2);
  seg(AX,YT,AX,YT+4,'#94a3b8',2);
  /* النابض: لفات منحنية تتمدد مع الاستطالة */
  var y0=YT+4,len=Math.max(8,yb-y0-6),N=14,hs=len/N;
  cx.strokeStyle=e>P.eq*1.0?'#fb923c':'#38bdf8';cx.lineWidth=2.2;cx.beginPath();cx.moveTo(AX,y0);
  for(i=0;i<N;i++){var yy=y0+(i+.5)*hs;cx.lineTo(AX+(i%2?-10:10),yy)}cx.lineTo(AX,y0+len);cx.stroke();
  seg(AX,y0+len,AX,yb,'#94a3b8',2);
  /* الكتلة */
  var hue=210-P.m/.8*170;cx.fillStyle='hsl('+hue+',60%,45%)';cx.strokeStyle='#e2e8f0';cx.lineWidth=1.4;cx.beginPath();cx.roundRect(AX-18,yb,36,mh,4);cx.fill();cx.stroke();
  QT(f2(P.m,2)+' kg',AX,yb+mh/2+3,'#fff',9.5);
  /* مسطرة الاستطالة (cm) */
  var RX=212,r0=yOf(0);seg(RX,r0,RX,yOf(1),'#64748b',1.2);
  for(i=0;i<=10;i++){var ty=yOf(i*.1);seg(RX,ty,RX+(i%2?5:9),ty,'#64748b',1);if(i%2===0)QT(String(i*10),RX+20,ty+3,'#64748b',7.5)}
  QT('e (cm)',RX+26,r0-8,'#94a3b8',8);
  seg(AX+22,r0,RX,r0,'rgba(148,163,184,.6)',1,[3,3]);QT(L('الطول الطبيعي','Natural length'),AX+62,r0-3,'#94a3b8',7.5);
  var yq=yOf(P.eq);seg(AX+22,yq,RX,yq,'rgba(74,222,128,.8)',1,[4,3]);QT(L('الاتزان','Equilibrium'),AX+62,yq-3,'#4ade80',7.5);
  cx.fillStyle='#fde047';cx.beginPath();cx.moveTo(RX-1,yb);cx.lineTo(RX-9,yb-4);cx.lineTo(RX-9,yb+4);cx.closePath();cx.fill();
  /* سهما القوة: الوزن للأسفل وقوة النابض للأعلى (5 px لكل N) */
  var W=P.m*G,Fs=P.k*e,ym=yb+mh/2,aw=Math.min(60,W*5),as=Math.max(-60,Math.min(60,Fs*5));
  function ar(x,y1,y2,c){seg(x,y1,x,y2,c,2.4);var s=y2>y1?1:-1;cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y2);cx.lineTo(x-4,y2-s*7);cx.lineTo(x+4,y2-s*7);cx.closePath();cx.fill()}
  ar(AX-26,ym,ym+aw,'#f87171');QT('mg',AX-40,ym+aw/2,'#f87171',8.5);
  ar(AX+26,ym,ym-as,'#60a5fa');QT('kx',AX+40,ym-as/2,'#60a5fa',8.5);
  /* أعمدة الطاقة */
  var KE=.5*P.m*M.v*M.v,Us=.5*P.k*e*e,Ug=P.m*G*(1-e),Et=KE+Us+Ug,Esc=Math.max(M.E0,Et,.05)*1.08;
  var bx=[272,314,356],bv=[KE,Us,Ug],bc=['#4ade80','#fb923c','#38bdf8'],bl=[L('حركية','KE'),L('نابض','Spring'),L('جاذبية','Grav')],bb=250,bh=170;
  QT(L('الطاقة (J)','Energy (J)'),330,34,'#cbd5e1',9.5);
  seg(262,bb,392,bb,'#475569',1);
  for(i=0;i<3;i++){var hh=Math.max(0,Math.min(bh,bv[i]/Esc*bh));cx.fillStyle=bc[i];cx.fillRect(bx[i]-12,bb-hh,24,hh);QT(f2(bv[i],2),bx[i],bb-hh-5,'#e2e8f0',8.5);QT(bl[i],bx[i],bb+12,'#94a3b8',8)}
  var ty2=bb-Math.min(bh,Et/Esc*bh);seg(262,ty2,392,ty2,'#fde047',1,[4,3]);QT(L('المجموع ','Total ')+f2(Et,2),330,bb+26,'#fde68a',8.5);
  /* لوحة القراءات */
  box(416,30,218,92);
  QT('F = k·x     mg = k·x_eq',525,45,'#cbd5e1',9.5);
  QT('x_eq = mg/k = '+f2(P.m*G,2)+' / '+P.k+' = '+f2(P.eq*100,1)+' cm',525,60,'#86efac',9.5);
  QT('T = 2π√(m/k) = '+f2(P.T,2)+' s   f = '+f2(1/P.T,2)+' Hz',525,75,'#a5f3fc',9.5);
  var Tm=M.ups.length>1?M.ups[M.ups.length-1]-M.ups[M.ups.length-2]:null;
  QT(Tm?'T = '+f2(Tm,2)+' s':L('T المقاس: جارٍ القياس…','Measuring T…'),525,91,'#fde68a',9.5);
  QT(L('التخميد ζ = ','Damping ζ = ')+f2(P.z,2)+(P.z>=1?L(' (حركة غير توافقية)',' (no oscillation)'):''),525,107,'#94a3b8',8.5);
  /* رسم الموضع مقابل الزمن */
  box(416,126,218,100);QT(L('e مقابل t','e vs t'),490,139,'#cbd5e1',9.5);QT('t = '+f2(M.t,1)+' s',590,139,'#fde68a',9);
  var gx0=446,gx1=626,gy0=214,gy1=148,eqc=P.eq*100,amp=5;
  for(i=0;i<M.hist.length;i++)amp=Math.max(amp,Math.abs(M.hist[i][1]-eqc)*1.15);
  function GX(q){return gx0+(q-(M.t-8))/8*(gx1-gx0)}function GY(q){return (gy0+gy1)/2-(q-eqc)/amp*(gy0-gy1)/2}
  seg(gx0,gy0,gx0,gy1,'#475569',1);seg(gx0,GY(eqc),gx1,GY(eqc),'rgba(74,222,128,.55)',1,[4,3]);
  QT(f2(eqc+amp,0),gx0-10,gy1+3,'#94a3b8',7);QT(f2(eqc-amp,0),gx0-10,gy0+3,'#94a3b8',7);QT('t (s)',gx1-6,gy0+9,'#64748b',7.5);QT('e (cm)',gx0+12,gy1-4,'#64748b',7.5);
  cx.strokeStyle='#fde047';cx.lineWidth=1.5;cx.beginPath();
  for(i=0;i<M.hist.length;i++){var hx=GX(M.hist[i][0]),hy=GY(M.hist[i][1]);if(i)cx.lineTo(hx,hy);else cx.moveTo(hx,hy)}cx.stroke();
  if(M.hist.length)dot(GX(M.t),GY(M.e*100),'#fde047',3.6);
  /* جدول القياسات */
  box(416,230,218,84);
  var tx=[440,476,522,570,614],hd=['m (kg)','k (N/m)','x_eq (cm)','T مقاس','T نظري'];
  var hd2=[ 'm (kg)','k (N/m)','x_eq (cm)',L('T مقاس','T meas.'),L('T نظري','T theory')];
  for(i=0;i<5;i++)QT(hd2[i],tx[i],243,'#7dd3fc',7.5);
  seg(422,248,628,248,'#243449',1);
  var rows=[],k2;for(k2=M.recs.length-1;k2>=0&&rows.length<4;k2--)rows.push(M.recs[k2]);
  for(i=0;i<rows.length;i++){var q2=rows[i],yy=261+i*13;
   QT(f2(q2.m,2),tx[0],yy,'#e2e8f0',8.5);QT(String(q2.k),tx[1],yy,'#e2e8f0',8.5);QT(f2(q2.eq,1),tx[2],yy,'#86efac',8.5);QT(q2.Tm?f2(q2.Tm,2):'—',tx[3],yy,'#fde68a',8.5);QT(f2(q2.Tt,2),tx[4],yy,'#a5f3fc',8.5)}
  if(!rows.length)QT(L('غيّر m أو k وسيُسجَّل T المقاس تلقائيًا','Change m or k: measured T is logged'),525,282,'#64748b',8.5);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('m','الكتلة m (kg)',.1,.8,.05,.4,'Mass m (kg)'),H.ctl('k','ثابت النابض k (N/m)',10,60,1,25,'Spring constant k (N/m)'),
    H.ctl('b','التخميد b (N·s/m)',0,1.5,.05,.1,'Damping b (N·s/m)'),H.ctl('A','السحب الابتدائي للأسفل (cm)',0,15,1,8,'Initial pull down (cm)')],
  f:__yqL("2d1173c7c8",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get M(){return M},set M(_v_){M=_v_},get G(){return G},set G(_v_){G=_v_},get sim(){return sim},set sim(_v_){sim=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['عند تعليق كتلة أكبر بالنابض نفسه فإن استطالته:','تزداد','تقل','لا تتغير'],
  ['النابض الأصلب (k أكبر) تحت الكتلة نفسها تكون استطالته:','أقل','أكبر','نفسها'],
  ['نابض ثابته 20 N/m عُلّقت به كتلة وزنها 4 N، فاستطالته:','0.2 m','80 m','5 m'],
  ['زمن الاهتزازة الكاملة T لنظام كتلة–نابض يساوي:','2π√(m/k)','2π√(k/m)','2π·m/k'],
  ['عند مضاعفة الكتلة أربع مرات مع ثبات k فإن زمن الاهتزازة:','يتضاعف','يقل للنصف','لا يتغير'],
  ['عند أقصى استطالة للنابض تكون الطاقة الحركية للكتلة:','صفرًا','أكبر ما يمكن','تساوي طاقة الجاذبية'],
  ['عند وجود تخميد (احتكاك مع الهواء) فإن سعة الاهتزاز:','تتناقص مع الزمن','تزداد','تبقى ثابتة'],
  ['ميل الخط المستقيم في رسم القوة F مقابل الاستطالة x يساوي:','ثابت النابض k','الكتلة m','التسارع a']];
 H.hook(KEY,M,'YQ_JL_SPR');
 S[KEY].__jl=1;
})();

/* ===== الجولة السابعة عشرة (22 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بمحاكاة JavaLab من تصميمنا =====
   P5 G11-PHY-06 تداخل الموجات · P6 G12-PHY-39 الشحنات والمجالات
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_WAV=false أو YQ_JL_CHG=false يعيدان المدخل القديم عند التحميل */

/* ================= P5) G11-PHY-06: تداخل موجتين من مصدرين نقطيين ================= */
(function(){
 if(typeof S==='undefined'||S.jlwav||window.YQ_JL_WAV===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlwav',F=1.5,TP=Math.PI*2;
 window.YQ_JL_WAV=true;
 H.later('wav',KEY,{lam:2.5,d:10,phi:0,yp:6,mode:0},'YQ_JL_WAV');
 var M={t:0,paused:false,step:0,last:null,hist:[],pk:null,pkKey:null,iy:null,reset:function(){M.t=0;M.hist=[];M.paused=false}};
 var FX0=8,FY0=34,GW=100,GH=68,CELL=4,SC=8,SX=30,XS=396,CY=170,SW=272;
 var gc=document.createElement('canvas');gc.width=GW;gc.height=GH;var gx=gc.getContext('2d'),img=gx.createImageData(GW,GH);
 function f2(x,d){return x.toFixed(d)}
 function ph(v){return{lam:+v.lam,d:+v.d,phi:+v.phi*Math.PI/180,phiDeg:+v.phi,yp:+v.yp,mode:Math.round(+v.mode)}}
 function rr(P,x,y){var s1=CY-P.d*SC/2,s2=CY+P.d*SC/2;return[Math.hypot(x-SX,y-s1)/SC,Math.hypot(x-SX,y-s2)/SC]}
 /* الشدة المتوسطة (0..1) على خط الشاشة بدقة بكسل واحد، وأماكن القمم */
 function scan(P){
  var key=P.lam+'|'+P.d+'|'+P.phiDeg;if(M.pkKey===key)return;M.pkKey=key;
  var I=[],k=TP/P.lam,j,r,y,pk=[];
  for(j=0;j<=SW;j++){y=FY0+j;r=rr(P,XS,y);I.push(Math.pow(Math.cos((k*(r[0]-r[1])-P.phi)/2),2))}
  for(j=1;j<SW;j++){if(I[j]>.85&&I[j]>I[j-1]&&I[j]>=I[j+1]){
    y=FY0+j;r=rr(P,XS,y);var dl=r[1]-r[0],m=Math.round(dl/P.lam+P.phi/TP),ycm=(CY-y)/SC,L0=(XS-SX)/SC;
    var sn=(m-P.phi/TP)*P.lam/P.d;
    pk.push({m:m,y:ycm,th:Math.atan2(ycm,L0)*180/Math.PI,tt:Math.abs(sn)<=1?Math.asin(sn)*180/Math.PI:null})}}
  M.iy=I;M.pk=pk}
 function draw(v,P){
  var i,j,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var k=TP/P.lam,w=TP*F,t=M.t,d=img.data,s1=CY-P.d*SC/2,s2=CY+P.d*SC/2,px,py,r1,r2,val,p,a;
  for(j=0;j<GH;j++){py=FY0+(j+.5)*CELL;for(i=0;i<GW;i++){px=FX0+(i+.5)*CELL;
   r1=Math.hypot(px-SX,py-s1)/SC;r2=Math.hypot(px-SX,py-s2)/SC;p=(j*GW+i)*4;
   if(P.mode===0){val=(Math.cos(k*r1-w*t)+Math.cos(k*r2-w*t+P.phi))/2;
    if(val>=0){d[p]=3+val*53;d[p+1]=7+val*182;d[p+2]=18+val*230}else{a=-val;d[p]=3+a*248;d[p+1]=7+a*143;d[p+2]=18+a*60}}
   else{val=Math.pow(Math.cos((k*(r1-r2)-P.phi)/2),2);d[p]=3+val*250;d[p+1]=7+val*217;d[p+2]=18+val*53}
   d[p+3]=255}}
  gx.putImageData(img,0,0);cx.imageSmoothingEnabled=true;cx.drawImage(gc,FX0,FY0,GW*CELL,GH*CELL);
  cx.strokeStyle='#243449';cx.lineWidth=1;cx.strokeRect(FX0,FY0,GW*CELL,GH*CELL);
  /* المحور والمصدران وشاشة القياس */
  seg(SX,CY,XS,CY,'rgba(226,232,240,.35)',1,[4,4]);seg(XS,FY0,XS,FY0+SW,'#e2e8f0',1.4);
  dot(SX,s1,'#f8fafc',4.5);dot(SX,s2,'#f8fafc',4.5);QT('S₁',SX-13,s1+3,'#e2e8f0',9);QT('S₂',SX-13,s2+3,'#e2e8f0',9);
  seg(SX,s1,SX,s2,'rgba(250,204,21,.8)',1);QT('d = '+f2(P.d,1)+' cm',SX+30,CY+3,'#fde68a',8);
  /* مسطرة الطول الموجي */
  var bx=FX0+10,by=FY0+SW-12,lp=P.lam*SC;seg(bx,by,bx+lp,by,'#fde047',2);seg(bx,by-4,bx,by+4,'#fde047',1.4);seg(bx+lp,by-4,bx+lp,by+4,'#fde047',1.4);
  QT('λ = '+f2(P.lam,1)+' cm',bx+lp/2,by-7,'#fde047',8.5);
  /* المسبار */
  var ypx=CY-P.yp*SC;dot(XS,ypx,'#f43f5e',4.2);QT('P',XS-9,ypx-6,'#fda4af',9);
  /* شريط الشدة المتوسطة على الشاشة */
  scan(P);box(412,34,78,SW);var ix0=416,iw=70,I=M.iy;
  cx.strokeStyle='#fde047';cx.lineWidth=1.4;cx.beginPath();for(j=0;j<I.length;j++){var xx=ix0+I[j]*iw,yy=FY0+j;if(j)cx.lineTo(xx,yy);else cx.moveTo(xx,yy)}cx.stroke();
  seg(ix0,FY0,ix0,FY0+SW,'#475569',1);QT(L('الشدة','Intensity'),451,FY0+12,'#cbd5e1',8.5);
  var jp=Math.max(0,Math.min(SW,Math.round(ypx-FY0)));seg(XS,ypx,ix0+I[jp]*iw,ypx,'rgba(244,63,94,.7)',1,[3,3]);dot(ix0+I[jp]*iw,ypx,'#f43f5e',3);
  /* قراءات المسبار */
  var pr=rr(P,XS,ypx),dl=pr[1]-pr[0],q=dl/P.lam+P.phi/TP,fr=Math.abs(q-Math.round(q)),A=2*Math.abs(Math.cos(Math.PI*q)),nmax=Math.floor(P.d/P.lam+1e-9);
  var typ=fr<.08?L('بنّاء','Constructive'):(Math.abs(fr-.5)<.08?L('هدّام','Destructive'):L('جزئي','Partial'));
  box(494,34,140,102);
  QT('v = f·λ = '+f2(F,1)+' × '+f2(P.lam,1)+' = '+f2(F*P.lam,1)+' cm/s',564,49,'#a5f3fc',8);
  QT('r₁ = '+f2(pr[0],1)+'   r₂ = '+f2(pr[1],1)+' cm',564,63,'#e2e8f0',8.5);
  QT('Δ = r₂ − r₁ = '+f2(dl,2)+' cm',564,77,'#86efac',8.5);
  QT('Δ/λ + φ/2π = '+f2(q,2),564,91,'#fde68a',8.5);
  QT(L('عند P: ','At P: ')+typ+'  A = '+f2(A,2),564,106,A>1.6?'#4ade80':A<.4?'#f87171':'#fbbf24',9);
  QT(L('أعلى رتبة m ≤ d/λ = ','Max order m ≤ d/λ = ')+nmax,564,121,'#94a3b8',8);
  /* رسم الإزاحة عند P مقابل الزمن */
  box(494,140,140,76);QT(L('الإزاحة عند P','Displacement at P'),564,152,'#cbd5e1',8.5);
  var gx0=502,gx1=628,gy0=210,gy1=160,gm=(gy0+gy1)/2;
  seg(gx0,gm,gx1,gm,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  var HS=4;cx.strokeStyle='#38bdf8';cx.lineWidth=1.5;cx.beginPath();
  for(i=0;i<M.hist.length;i++){var hx=gx0+(M.hist[i][0]-(t-HS))/HS*(gx1-gx0),hy=gm-M.hist[i][1]/2*(gy0-gy1)/2;if(i)cx.lineTo(hx,hy);else cx.moveTo(hx,hy)}cx.stroke();
  QT('t (s)',gx1-8,gy0+3,'#64748b',7);
  /* جدول القمم المضيئة */
  box(494,220,140,94);var tx=[512,540,578,614],hd=['m','y (cm)','θ '+L('مقاس','meas.'),'θ '+L('نظري','theory')];
  for(i=0;i<4;i++)QT(hd[i],tx[i],232,'#7dd3fc',7.5);seg(498,237,630,237,'#243449',1);
  var rows=M.pk.slice().sort(function(a,b){return b.m-a.m}),sh=rows.length>5?rows.slice(Math.max(0,Math.floor((rows.length-5)/2)),Math.max(0,Math.floor((rows.length-5)/2))+5):rows;
  for(i=0;i<sh.length;i++){var o=sh[i],yy2=249+i*13;
   QT(String(o.m),tx[0],yy2,'#e2e8f0',8.5);QT(f2(o.y,1),tx[1],yy2,'#e2e8f0',8.5);QT(f2(o.th,1)+'°',tx[2],yy2,'#fde68a',8.5);QT(o.tt===null?'—':f2(o.tt,1)+'°',tx[3],yy2,'#a5f3fc',8.5)}
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('lam','الطول الموجي λ (cm)',1.5,5,.1,2.5,'Wavelength λ (cm)'),H.ctl('d','المسافة بين المصدرين d (cm)',3,12,.5,10,'Source separation d (cm)'),
    H.ctl('phi','فرق الطور الابتدائي φ (°)',0,180,15,0,'Initial phase difference φ (°)'),H.ctl('yp','موضع المسبار P (cm)',-13,13,.5,6,'Probe position P (cm)'),
    H.ctl('mode','العرض: 0 موجات · 1 شدة متوسطة',0,1,1,0,'View: 0 waves · 1 mean intensity')],
  f:__yqL("b29267d777",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get F(){return F},set F(_v_){F=_v_},get M(){return M},set M(_v_){M=_v_},get rr(){return rr},set rr(_v_){rr=_v_},get XS(){return XS},set XS(_v_){XS=_v_},get CY(){return CY},set CY(_v_){CY=_v_},get SC(){return SC},set SC(_v_){SC=_v_},get TP(){return TP},set TP(_v_){TP=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['يحدث التداخل البنّاء عند نقطة إذا كان فرق المسير بين الموجتين:','عددًا صحيحًا من الأطوال الموجية','عددًا فرديًا من أنصاف الأطوال الموجية','صفرًا فقط'],
  ['عند التداخل الهدّام التام لموجتين متساويتين في السعة تكون السعة المحصّلة:','صفرًا','ضعف السعة','السعة نفسها'],
  ['عند زيادة الطول الموجي مع ثبات المسافة بين المصدرين فإن الخطوط المضيئة:','تتباعد','تتقارب','لا تتغير'],
  ['عند زيادة المسافة d بين المصدرين مع ثبات λ فإن عدد الخطوط المضيئة:','يزداد','يقل','لا يتغير'],
  ['للمصدرين المتفقين في الطور تتحقق الخطوط المضيئة عندما:','d sinθ = mλ','d sinθ = (m + ½)λ','d sinθ = λ/m'],
  ['سرعة الموجة v تساوي:','f × λ','f ÷ λ','λ ÷ f'],
  ['إذا كان المصدران في الطور نفسه فإن نقطة محور التماثل تكون:','مضيئة (تداخل بنّاء)','معتمة (تداخل هدّام)','نصف مضيئة'],
  ['عدد الخطوط المضيئة الممكنة مرتبط بالنسبة:','d/λ','λ/d','d·λ']];
 H.hook(KEY,M,'YQ_JL_WAV');
 S[KEY].__jl=1;
})();

/* ================= P6) G12-PHY-39: الشحنات والمجالات — شحنتان نقطيتان قابلتان للسحب، خطوط المجال، تساوي الجهد، شحنة اختبار ================= */
(function(){
 if(typeof S==='undefined'||S.jlchg||window.YQ_JL_CHG===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlchg',KC=8.99e9;
 window.YQ_JL_CHG=true;
 H.later('chg',KEY,{q1:3,q2:-3,d:10,mode:2},'YQ_JL_CHG');
 var FX0=8,FY0=34,FW=400,FH=270,PXCM=8;
 var M={ph:0,paused:false,step:0,last:null,recs:[],dKey:null,p1:null,p2:null,P:{x:312,y:98},drag:null,lines:null,lKey:null,eq:null,eKey:null,pq:null,pqKey:null,
  reset:function(){M.dKey=null;M.P={x:312,y:98};M.recs=[];M.paused=false;M.lKey=null}};
 function f2(x,d){return x.toFixed(d)}
 var SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':''};
 function eng(x){if(!isFinite(x)||x===0)return '0';var e=Math.floor(Math.log(Math.abs(x))/Math.LN10),m=x/Math.pow(10,e),s=String(e).replace(/./g,function(c){return SUP[c]||c});
  if(e>=-1&&e<=2)return f2(x,e>=2?0:e===1?1:2);return f2(m,2)+'×10'+s}
 function chs(P){return[{x:M.p1.x,y:M.p1.y,q:P.q1},{x:M.p2.x,y:M.p2.y,q:P.q2}]}
 function field(C,x,y){var ex=0,ey=0,i,dx,dy,r2,r,f;
  for(i=0;i<C.length;i++){if(!C[i].q)continue;dx=(x-C[i].x)/PXCM/100;dy=(y-C[i].y)/PXCM/100;r2=Math.max(dx*dx+dy*dy,2.5e-7);r=Math.sqrt(r2);f=KC*C[i].q*1e-9/r2;ex+=f*dx/r;ey+=f*dy/r}
  return[ex,ey]}
 function pot(C,x,y){var v=0,i,r;for(i=0;i<C.length;i++){r=Math.max(Math.hypot(x-C[i].x,y-C[i].y)/PXCM/100,5e-4);v+=KC*C[i].q*1e-9/r}return v}
 function inF(x,y){return x>=FX0&&x<=FX0+FW&&y>=FY0&&y<=FY0+FH}
 /* تتبّع خطوط المجال */
 function trace(C,sx,sy,sg){var pts=[[sx,sy]],x=sx,y=sy,n,e,m,i,hit=false;
  for(n=0;n<700;n++){e=field(C,x,y);m=Math.hypot(e[0],e[1]);if(m<1e-6)break;x+=sg*e[0]/m*3;y+=sg*e[1]/m*3;pts.push([x,y]);
   if(!inF(x,y))break;for(i=0;i<C.length;i++)if(C[i].q&&Math.hypot(x-C[i].x,y-C[i].y)<7){hit=true;break}if(hit)break}
  return pts}
 function buildLines(C){
  var pos=C.filter(function(c){return c.q>0}),src=pos.length?pos:C.filter(function(c){return c.q<0}),sg=pos.length?1:-1,out=[],i,j,n,a;
  for(i=0;i<src.length;i++){n=Math.round(Math.abs(src[i].q)*4);for(j=0;j<n;j++){a=j/n*Math.PI*2+.2;
    var pl=trace(C,src[i].x+Math.cos(a)*8,src[i].y+Math.sin(a)*8,sg);if(sg<0)pl.reverse();if(pl.length>3)out.push(pl)}}
  return out}
 /* مربعات السير (marching squares) لرسم خطوط تساوي الجهد */
 var CS=5,GX=Math.floor(FW/CS),GY=Math.floor(FH/CS);
 function grid(C){var g=[],i,j;for(j=0;j<=GY;j++){var row=[];for(i=0;i<=GX;i++)row.push(pot(C,FX0+i*CS,FY0+j*CS));g.push(row)}return g}
 function contour(g,lv,out){var i,j,a,b,c,d,pts,ip=function(p,q,x1,y1,x2,y2){var t=(lv-p)/(q-p);return[x1+(x2-x1)*t,y1+(y2-y1)*t]};
  for(j=0;j<GY;j++)for(i=0;i<GX;i++){a=g[j][i];b=g[j][i+1];c=g[j+1][i+1];d=g[j+1][i];
   var x=FX0+i*CS,y=FY0+j*CS;pts=[];
   if((a-lv)*(b-lv)<0)pts.push(ip(a,b,x,y,x+CS,y));
   if((b-lv)*(c-lv)<0)pts.push(ip(b,c,x+CS,y,x+CS,y+CS));
   if((d-lv)*(c-lv)<0)pts.push(ip(d,c,x,y+CS,x+CS,y+CS));
   if((a-lv)*(d-lv)<0)pts.push(ip(a,d,x,y,x,y+CS));
   if(pts.length===2)out.push([pts[0],pts[1]]);else if(pts.length===4){out.push([pts[0],pts[3]]);out.push([pts[1],pts[2]])}}}
 var LV=[40,80,150,250,400,600,900,1400,2200];
 function arrow(x1,y1,x2,y2,c,w){seg(x1,y1,x2,y2,c,w);var an=Math.atan2(y2-y1,x2-x1);cx.fillStyle=c;cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x2-8*Math.cos(an-.4),y2-8*Math.sin(an-.4));cx.lineTo(x2-8*Math.cos(an+.4),y2-8*Math.sin(an+.4));cx.closePath();cx.fill()}
 function sgn(q){return (q>0?'+':q<0?'−':'')+Math.abs(q)}
 function phys(v){return{q1:+v.q1,q2:+v.q2,d:+v.d,mode:Math.round(+v.mode)}}
 function draw(v,P){
  var i,j,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var C=chs(P);
  cx.fillStyle='#050b16';cx.fillRect(FX0,FY0,FW,FH);
  cx.save();cx.beginPath();cx.rect(FX0,FY0,FW,FH);cx.clip();
  /* خطوط تساوي الجهد */
  if(P.mode!==0){
   var key=P.q1+'|'+P.q2+'|'+M.p1.x+'|'+M.p1.y+'|'+M.p2.x+'|'+M.p2.y;
   if(M.eKey!==key){M.eKey=key;var g=grid(C),segs=[],lv,ls;
    for(i=-1;i<LV.length;i++){ls=[];lv=i<0?.0001:LV[i];contour(g,lv,ls);segs.push({lv:lv,s:ls});if(i>=0){ls=[];contour(g,-lv,ls);segs.push({lv:-lv,s:ls})}}
    M.eq=segs;M.g=g}
   for(i=0;i<M.eq.length;i++){var e1=M.eq[i];cx.strokeStyle=Math.abs(e1.lv)<.01?'rgba(148,163,184,.7)':e1.lv>0?'rgba(248,113,113,.5)':'rgba(96,165,250,.5)';cx.lineWidth=1;cx.beginPath();
    for(j=0;j<e1.s.length;j++){cx.moveTo(e1.s[j][0][0],e1.s[j][0][1]);cx.lineTo(e1.s[j][1][0],e1.s[j][1][1])}cx.stroke()}
   /* خط تساوي الجهد المارّ بالمسبار */
   var Vp=pot(C,M.P.x,M.P.y),ps=[],gp=M.g;contour(gp,Vp,ps);cx.strokeStyle='#fde047';cx.lineWidth=1.8;cx.setLineDash([4,3]);cx.beginPath();
   for(j=0;j<ps.length;j++){cx.moveTo(ps[j][0][0],ps[j][0][1]);cx.lineTo(ps[j][1][0],ps[j][1][1])}cx.stroke();cx.setLineDash([])}
  /* خطوط المجال وجسيمات تتحرك على امتدادها */
  if(P.mode!==1){
   var lk=P.q1+'|'+P.q2+'|'+M.p1.x+'|'+M.p1.y+'|'+M.p2.x+'|'+M.p2.y;if(M.lKey!==lk){M.lKey=lk;M.lines=buildLines(C)}
   cx.strokeStyle='rgba(148,163,184,.75)';cx.lineWidth=1.1;
   for(i=0;i<M.lines.length;i++){var pl=M.lines[i];cx.beginPath();cx.moveTo(pl[0][0],pl[0][1]);for(j=1;j<pl.length;j++)cx.lineTo(pl[j][0],pl[j][1]);cx.stroke();
    var mid=pl[Math.floor(pl.length/2)],mi=Math.floor(pl.length/2);if(pl.length>12){arrow(pl[mi-1][0],pl[mi-1][1],pl[mi][0],pl[mi][1],'#cbd5e1',1.1)}
    for(j=0;j<2;j++){var idx=Math.floor((M.ph*14+j*pl.length/2)%pl.length);if(pl[idx])dot(pl[idx][0],pl[idx][1],'rgba(253,224,71,.9)',1.8)}}}
  /* قوة كولوم بين الشحنتين */
  var r12=Math.hypot(M.p1.x-M.p2.x,M.p1.y-M.p2.y)/PXCM/100,Fc=KC*Math.abs(P.q1*P.q2)*1e-18/Math.max(r12*r12,1e-6),att=P.q1*P.q2<0;
  if(P.q1&&P.q2){var ux=(M.p2.x-M.p1.x)/(r12*PXCM*100),uy=(M.p2.y-M.p1.y)/(r12*PXCM*100),al=Math.max(14,Math.min(46,10+Math.log(Fc*1e6+1)*7));
   var s1=att?1:-1;arrow(M.p1.x+ux*16*s1*0,M.p1.y,M.p1.x+s1*ux*al,M.p1.y+s1*uy*al,'#4ade80',2);arrow(M.p2.x,M.p2.y,M.p2.x-s1*ux*al,M.p2.y-s1*uy*al,'#4ade80',2)}
  /* الشحنات */
  for(i=0;i<2;i++){var c=C[i],col=c.q>0?'#ef4444':c.q<0?'#3b82f6':'#64748b',rad=9+Math.min(5,Math.abs(c.q));
   cx.fillStyle=col;cx.strokeStyle='#f8fafc';cx.lineWidth=1.6;cx.beginPath();cx.arc(c.x,c.y,rad,0,7);cx.fill();cx.stroke();
   QT(c.q>0?'+':c.q<0?'−':'0',c.x,c.y+4,'#fff',13);QT('q'+(i+1)+' = '+sgn(c.q)+' nC',c.x,c.y-rad-5,'#e2e8f0',8.5)}
  /* المسبار: شحنة اختبار +1 nC مع سهم المجال */
  var pe=field(C,M.P.x,M.P.y),pm=Math.hypot(pe[0],pe[1]),Vp2=pot(C,M.P.x,M.P.y);
  if(pm>1){var len=Math.max(10,Math.min(70,Math.log(pm/50+1)*16));arrow(M.P.x,M.P.y,M.P.x+pe[0]/pm*len,M.P.y+pe[1]/pm*len,'#22d3ee',2.4);QT('E',M.P.x+pe[0]/pm*(len+9),M.P.y+pe[1]/pm*(len+9)+3,'#22d3ee',9)}
  dot(M.P.x,M.P.y,'#fde047',5.2);cx.strokeStyle='#92400e';cx.lineWidth=1;cx.beginPath();cx.arc(M.P.x,M.P.y,5.2,0,7);cx.stroke();QT('+',M.P.x,M.P.y+3.5,'#7c2d12',9);
  cx.restore();cx.strokeStyle='#243449';cx.lineWidth=1;cx.strokeRect(FX0,FY0,FW,FH);
  QT(L('اسحب الشحنتين أو المسبار',"Drag the charges or the probe"),208,FY0+FH+11,'#64748b',8);
  /* القراءات */
  var d1=Math.hypot(M.P.x-C[0].x,M.P.y-C[0].y)/PXCM,d2=Math.hypot(M.P.x-C[1].x,M.P.y-C[1].y)/PXCM;
  box(416,30,218,114);
  QT('q₁ = '+sgn(P.q1)+' nC     q₂ = '+sgn(P.q2)+' nC',525,45,'#e2e8f0',9.5);
  QT('d = '+f2(r12*100,1)+' cm   '+(P.q1&&P.q2?'F = '+eng(Fc*1e6)+' µN':L('لا قوة (شحنة صفر)','No force (zero charge)')),525,59,'#86efac',9);
  QT(L('عند المسبار: ','At probe: ')+'r₁ = '+f2(d1,1)+'  r₂ = '+f2(d2,1)+' cm',525,76,'#fde68a',9);
  QT('E = kq/r² = '+eng(pm)+' N/C',525,91,'#67e8f9',9.5);
  QT('V = Σkq/r = '+(Vp2>=0?'+':'')+eng(Vp2)+' V',525,106,Vp2>=0?'#fca5a5':'#93c5fd',9.5);
  QT(L('القوة على شحنة الاختبار = ','Force on test charge = ')+eng(pm*1e-9*1e6)+' µN',525,121,'#a5f3fc',9);
  QT((P.q1&&P.q2?(att?L('القوة بين الشحنتين: جذب','Force between charges: attraction'):L('القوة بين الشحنتين: تنافر','Force between charges: repulsion')):L('خطوط المجال من + إلى −','Field lines: from + to −')),525,136,'#64748b',8);
  /* رسم الجهد V(x) على الخط الأفقي المارّ بالمسبار */
  box(416,148,218,86);QT(L('V مقابل x على خط المسبار','V vs x along the probe line'),525,160,'#cbd5e1',8.5);
  var gx0=426,gx1=626,gy0=226,gy1=170,gm=(gy0+gy1)/2,VM=1500;seg(gx0,gm,gx1,gm,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  QT('+'+VM,gx0+14,gy1+6,'#64748b',7);QT('−'+VM,gx0+14,gy0-1,'#64748b',7);
  cx.strokeStyle='#fde047';cx.lineWidth=1.4;cx.beginPath();var st=0;
  for(i=0;i<=100;i++){var xx=FX0+i*FW/100,vv=pot(C,xx,M.P.y),cl=Math.max(-VM,Math.min(VM,vv)),gxp=gx0+i/100*(gx1-gx0),gyp=gm-cl/VM*(gy0-gy1)/2;if(!st){cx.moveTo(gxp,gyp);st=1}else cx.lineTo(gxp,gyp)}cx.stroke();
  var pxg=gx0+(M.P.x-FX0)/FW*(gx1-gx0),pyg=gm-Math.max(-VM,Math.min(VM,Vp2))/VM*(gy0-gy1)/2;seg(pxg,gy1,pxg,gy0,'rgba(34,211,238,.4)',1,[3,3]);dot(pxg,pyg,'#22d3ee',3.4);
  QT('x',gx1-4,gm-4,'#64748b',7.5);
  /* جدول القراءات المسجّلة */
  box(416,238,218,78);var tx=[446,490,550,606],hd=['r₁ (cm)','r₂ (cm)','E (N/C)','V (V)'];
  for(i=0;i<4;i++)QT(hd[i],tx[i],250,'#7dd3fc',7.5);seg(422,255,628,255,'#243449',1);
  var rows=[],k2;for(k2=M.recs.length-1;k2>=0&&rows.length<4;k2--)rows.push(M.recs[k2]);
  for(i=0;i<rows.length;i++){var q=rows[i],yy=267+i*12;
   QT(f2(q.r1,1),tx[0],yy,'#e2e8f0',8.5);QT(f2(q.r2,1),tx[1],yy,'#e2e8f0',8.5);QT(eng(q.E),tx[2],yy,'#67e8f9',8.5);QT(eng(q.V),tx[3],yy,'#fde68a',8.5)}
  if(!rows.length)QT(L('أفلت المسبار ليُسجَّل قياس','Release the probe to log a reading'),525,286,'#64748b',8.5);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 /* السحب بالفأرة أو اللمس */
 var cv=document.getElementById('cv');
 function pos(e){var rc=cv.getBoundingClientRect();return{x:(e.clientX-rc.left)/rc.width*640,y:(e.clientY-rc.top)/rc.height*320}}
 function active(){return window.YQ_JL_CHG&&typeof cur!=='undefined'&&cur&&cur[3]===KEY&&M.p1}
 if(cv){
  cv.addEventListener('pointerdown',function(e){
   if(!active())return;var p=pos(e),t=null;
   if(p.y<30&&p.x>550)return;
   if(Math.hypot(p.x-M.P.x,p.y-M.P.y)<16)t='P';else if(Math.hypot(p.x-M.p1.x,p.y-M.p1.y)<18)t='p1';else if(Math.hypot(p.x-M.p2.x,p.y-M.p2.y)<18)t='p2';
   if(t){M.drag=t;try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()}});
  cv.addEventListener('pointermove',function(e){
   if(!M.drag||!active())return;var p=pos(e),x=Math.max(FX0+10,Math.min(FX0+FW-10,p.x)),y=Math.max(FY0+10,Math.min(FY0+FH-10,p.y));
   if(M.drag==='P'){M.P.x=x;M.P.y=y}else{M[M.drag].x=x;M[M.drag].y=y}e.preventDefault()});
  var up=function(){if(M.drag==='P'&&M.last!=null&&M.rec)M.rec();M.drag=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){M.drag=null});
  setInterval(function(){if(cv.style.touchAction==='none'&&!active())cv.style.touchAction=''},500)}
 S[KEY]={c:[H.ctl('q1','الشحنة q₁ (nC)',-5,5,1,3,'Charge q₁ (nC)'),H.ctl('q2','الشحنة q₂ (nC)',-5,5,1,-3,'Charge q₂ (nC)'),
    H.ctl('d','المسافة بين الشحنتين d (cm)',4,30,1,10,'Distance between charges d (cm)'),H.ctl('mode','العرض: 0 خطوط مجال · 1 تساوي جهد · 2 كلاهما',0,2,1,2,'View: 0 field lines · 1 equipotentials · 2 both')],
  f:__yqL("7de15cdaf8",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get phys(){return phys},set phys(_v_){phys=_v_},get cv(){return cv},set cv(_v_){cv=_v_},get L(){return L},set L(_v_){L=_v_},get sgn(){return sgn},set sgn(_v_){sgn=_v_},get M(){return M},set M(_v_){M=_v_},get PXCM(){return PXCM},set PXCM(_v_){PXCM=_v_},get FY0(){return FY0},set FY0(_v_){FY0=_v_},get FH(){return FH},set FH(_v_){FH=_v_},get FX0(){return FX0},set FX0(_v_){FX0=_v_},get FW(){return FW},set FW(_v_){FW=_v_},get chs(){return chs},set chs(_v_){chs=_v_},get field(){return field},set field(_v_){field=_v_},get pot(){return pot},set pot(_v_){pot=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['خطوط المجال الكهربائي تخرج من:','الشحنة الموجبة وتدخل في السالبة','الشحنة السالبة وتدخل في الموجبة','كلتا الشحنتين'],
  ['عند مضاعفة المسافة بين شحنتين نقطيتين فإن القوة بينهما:','تصبح ربع قيمتها','تصبح نصف قيمتها','تتضاعف'],
  ['خطوط تساوي الجهد تتعامد دائمًا مع:','خطوط المجال الكهربائي','محور x فقط','خطوط تساوي الجهد الأخرى'],
  ['شحنتان متماثلتان في الإشارة:','تتنافران','تتجاذبان','لا تتأثران'],
  ['كثافة خطوط المجال في منطقة ما تدل على:','شدة المجال','الجهد فقط','كتلة الشحنة'],
  ['شحنة اختبار موجبة وُضعت في مجال كهربائي، فإن القوة عليها تكون:','في اتجاه المجال','عكس اتجاه المجال','عمودية على المجال'],
  ['شدة المجال لشحنة نقطية q عند المسافة r تساوي:','kq/r²','kq/r','kq²/r'],
  ['الجهد الكهربائي قرب شحنة نقطية سالبة يكون:','سالبًا','موجبًا','صفرًا']];
 H.hook(KEY,M,'YQ_JL_CHG');
 S[KEY].__jl=1;
})();

/* ===== الجولة الثامنة عشرة (23 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بمحاكاة JavaLab من تصميمنا =====
   P7 G12-PHY-40 مختبر فاراداي الكهرومغناطيسي · P8 G12-PHY-41 مولد كهربائي
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_FAR=false أو YQ_JL_GEN=false يعيدان المدخل القديم عند التحميل */

/* ================= P7) G12-PHY-40: مغناطيس يتحرك داخل ملف — التدفق والقوة الدافعة المستحثة ================= */
(function(){
 if(typeof S==='undefined'||S.jlfar||window.YQ_JL_FAR===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlfar',TP=Math.PI*2;
 window.YQ_JL_FAR=true;
 H.later('far',KEY,{N:4,PM:2,f:.4,mode:0},'YQ_JL_FAR');
 var CXP=206,CYP=104,SC=12,AMP=11,RA=3.2,HL=2,RL=20,RC=34,ZMAX=14,HS=4;
 var M={t:0,z:0,ph:0,zp:0,v:0,vs:0,phi:0,dphi:0,emf:0,paused:false,step:0,last:null,hist:[],rows:[],pk:0,vk:0,sg:0,drag:false,
  reset:function(){M.t=0;M.z=0;M.ph=0;M.zp=0;M.v=0;M.vs=0;M.hist=[];M.rows=[];M.pk=0;M.vk=0;M.sg=0;M.phi=0;M.dphi=0;M.emf=0;M.paused=false;M.last=null}};
 function f2(x,d){return x.toFixed(d)}
 function G(z){return Math.pow(RA*RA/(RA*RA+z*z),1.5)}
 function dG(z){return -3*z*Math.pow(RA,3)*Math.pow(RA*RA+z*z,-2.5)}
 var KMX=0;(function(){for(var a=0;a<TP;a+=.01){KMX=Math.max(KMX,Math.abs(dG(AMP*Math.sin(a))*AMP*TP*Math.cos(a)))}})();
 function nice(x){if(!(x>0))return 1;var e=Math.pow(10,Math.floor(Math.log(x)/Math.LN10)),m=x/e;return(m<=1?1:m<=2?2:m<=5?5:10)*e}
 function ph(v){return{N:Math.round(+v.N),PM:+v.PM,f:+v.f,mode:Math.round(+v.mode)}}
 function commit(P){if(M.pk>.3&&M.vk>1){M.rows.push({N:P.N,PM:P.PM,v:M.vk,e:M.pk});if(M.rows.length>4)M.rows.shift()}M.pk=0;M.vk=0}
 function draw(v,P,FS){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var mx=CXP+M.z*SC,N=P.N,i0,xs=[],hl=HL*SC,ab=Math.abs(M.emf)/FS;
  box(8,34,396,150);
  /* خطوط مجال المغناطيس (نمط ثنائي القطب) */
  cx.strokeStyle='rgba(56,189,248,.35)';cx.lineWidth=1;
  var ks=[10,18,28],k,sgn;cx.save();cx.beginPath();cx.rect(9,35,394,148);cx.clip();
  for(k=0;k<ks.length;k++)for(sgn=-1;sgn<=1;sgn+=2){cx.beginPath();cx.moveTo(mx+hl,CYP+sgn*3);cx.bezierCurveTo(mx+hl+ks[k]*1.5,CYP+sgn*ks[k]*2.2,mx-hl-ks[k]*1.5,CYP+sgn*ks[k]*2.2,mx-hl,CYP+sgn*3);cx.stroke()}
  cx.restore();
  /* الملف: النصف الخلفي أولًا ثم المغناطيس ثم النصف الأمامي */
  for(i0=0;i0<N;i0++)xs.push(CXP+(i0-(N-1)/2)*5);
  var cc=ab>.05?'#fb923c':'#f59e0b';
  cx.lineWidth=2.2;cx.strokeStyle=cc;
  for(i0=0;i0<N;i0++){cx.beginPath();cx.ellipse(xs[i0],CYP,3,RC,0,Math.PI,TP);cx.stroke()}
  cx.fillStyle='#ef4444';cx.beginPath();cx.roundRect(mx,CYP-9,hl,18,3);cx.fill();
  cx.fillStyle='#3b82f6';cx.beginPath();cx.roundRect(mx-hl,CYP-9,hl,18,3);cx.fill();
  QT('S',mx-hl/2,CYP+4,'#fff',10);QT('N',mx+hl/2,CYP+4,'#fff',10);
  cx.strokeStyle=cc;cx.lineWidth=2.2;
  for(i0=0;i0<N;i0++){cx.beginPath();cx.ellipse(xs[i0],CYP,3,RC,0,0,Math.PI);cx.stroke()}
  /* سهم اتجاه التيار المستحث على الملف */
  if(ab>.04){var dirUp=M.emf>0;cx.fillStyle='#fde047';var ax=xs[N-1]+10;cx.beginPath();if(dirUp){cx.moveTo(ax,CYP-8);cx.lineTo(ax-5,CYP+2);cx.lineTo(ax+5,CYP+2)}else{cx.moveTo(ax,CYP+8);cx.lineTo(ax-5,CYP-2);cx.lineTo(ax+5,CYP-2)}cx.closePath();cx.fill();QT('I',ax+12,CYP+3,'#fde047',9)}
  QT(L('ملف','Coil')+' N = '+N,CXP,CYP-RC-8,'#fbbf24',9);
  /* مسطرة الموضع */
  var ry=168;seg(CXP-ZMAX*SC,ry,CXP+ZMAX*SC,ry,'#475569',1);
  for(i=-ZMAX;i<=ZMAX;i+=2){seg(CXP+i*SC,ry-3,CXP+i*SC,ry+3,'#475569',1);if(i%4===0)QT(String(i),CXP+i*SC,ry+12,'#64748b',7)}
  cx.fillStyle='#f43f5e';cx.beginPath();cx.moveTo(mx,ry-2);cx.lineTo(mx-4,ry-9);cx.lineTo(mx+4,ry-9);cx.closePath();cx.fill();
  QT('z (cm)',CXP+ZMAX*SC-4,ry-8,'#64748b',7.5);
  if(M.drag)QT(L('اسحب المغناطيس','Drag the magnet'),CXP,50,'#7dd3fc',8.5);else QT(L('اسحب المغناطيس بالفأرة أو اللمس','Drag the magnet with mouse or touch'),CXP,50,'#64748b',8);
  /* دائرة القياس: مقياس جهد وفانوس على التوازي */
  var lx=Math.min(xs[0],CXP-6),rx=Math.max(xs[N-1],CXP+6),vx=64,vy=262,bx=156,by=248;
  var wc='#64748b';seg(lx,CYP+RC,lx,196,wc,1.6);seg(lx,196,vx,196,wc,1.6);seg(vx,196,vx,vy-34,wc,1.6);seg(bx,196,bx,by-16,wc,1.6);
  seg(rx,CYP+RC,rx,306,wc,1.6);seg(rx,306,vx,306,wc,1.6);seg(vx,306,vx,vy+4,wc,1.6);seg(bx,306,bx,by+26,wc,1.6);
  /* مقياس الجهد */
  cx.fillStyle='#0b1220';cx.strokeStyle='#4ade80';cx.lineWidth=1.6;cx.beginPath();cx.arc(vx,vy,34,Math.PI*1.0,TP);cx.lineTo(vx+34,vy+8);cx.lineTo(vx-34,vy+8);cx.closePath();cx.fill();cx.stroke();
  var a0=-Math.PI/2,sp=1.0,t5;
  for(t5=-2;t5<=2;t5++){var aa=a0+t5/2*sp;seg(vx+Math.cos(aa)*26,vy+Math.sin(aa)*26,vx+Math.cos(aa)*31,vy+Math.sin(aa)*31,'#94a3b8',1)}
  var cl=Math.max(-1,Math.min(1,M.emf/FS)),an=a0+cl*sp;seg(vx,vy,vx+Math.cos(an)*28,vy+Math.sin(an)*28,'#f87171',2);dot(vx,vy,'#e2e8f0',2.6);
  QT('mV',vx,vy-12,'#4ade80',8.5);QT('±'+FS+' mV',vx,vy+7,'#94a3b8',7.5);
  /* الفانوس */
  var br=Math.min(1,ab*1.6);
  if(br>.03){var gr=cx.createRadialGradient(bx,by,2,bx,by,34);gr.addColorStop(0,'rgba(253,224,71,'+(.75*br)+')');gr.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(bx,by,34,0,7);cx.fill()}
  cx.fillStyle='rgba(253,224,71,'+(.08+.85*br)+')';cx.strokeStyle='#94a3b8';cx.lineWidth=1.6;cx.beginPath();cx.arc(bx,by,13,0,7);cx.fill();cx.stroke();
  seg(bx-5,by+4,bx,by-4,'#64748b',1.2);seg(bx,by-4,bx+5,by+4,'#64748b',1.2);seg(bx-8,by+14,bx+8,by+14,'#64748b',3);
  QT(L('مصباح','Bulb')+' R = '+RL+' Ω',bx,by+36,'#94a3b8',8);
  /* جدول القياسات */
  box(222,190,182,126);var tx=[244,284,330,378],hd=['N','Φmax','v max','ε max'],un=['','mWb','cm/s','mV'];
  for(i=0;i<4;i++){QT(hd[i],tx[i],205,'#7dd3fc',8);if(un[i])QT(un[i],tx[i],215,'#64748b',6.5)}seg(228,219,398,219,'#243449',1);
  for(i=0;i<M.rows.length;i++){var o=M.rows[i],yy=233+i*15;QT(String(o.N),tx[0],yy,'#e2e8f0',9);QT(f2(o.PM,1),tx[1],yy,'#e2e8f0',9);QT(f2(o.v,0),tx[2],yy,'#a5f3fc',9);QT(f2(o.e,1),tx[3],yy,'#fde68a',9)}
  if(!M.rows.length)QT(L('تُسجَّل القمة بعد كل مرور للمغناطيس','Peak is logged after each sweep'),313,258,'#64748b',8);
  QT(L('ε max يزداد مع N و Φmax والسرعة','ε max grows with N, Φmax and speed'),313,300,'#94a3b8',7.5);
  /* القراءات */
  box(412,34,222,86);var cxr=523;
  QT('z = '+f2(M.z,1)+' cm    v = '+f2(M.v,0)+' cm/s',cxr,48,'#e2e8f0',8.5);
  QT('Φ = Φmax·G(z) = '+f2(M.phi,2)+' mWb',cxr,61,'#67e8f9',8.5);
  QT('dΦ/dt = '+f2(M.dphi,1)+' mWb/s',cxr,74,'#e2e8f0',8.5);
  QT('ε = −N·dΦ/dt = '+f2(M.emf,1)+' mV',cxr,88,'#fde68a',9);
  QT('I = ε/R = '+f2(M.emf/RL,2)+' mA',cxr,102,'#86efac',8.5);
  QT(ab<.02?L('لا تغيّر في التدفق ← لا تيار','No flux change → no current'):L('التيار يعاكس التغيّر (قانون لنز)','Current opposes the change (Lenz)'),cxr,115,ab<.02?'#64748b':'#fbbf24',8);
  /* رسم التدفق مقابل الزمن */
  var t=M.t,gx0=420,gx1=628,j,hx,hy;
  box(412,124,222,78);QT('Φ (mWb)',452,136,'#67e8f9',8);
  var gy0=196,gy1=142;seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  cx.strokeStyle='#22d3ee';cx.lineWidth=1.5;cx.beginPath();
  for(j=0;j<M.hist.length;j++){hx=gx0+(M.hist[j][0]-(t-HS))/HS*(gx1-gx0);hy=gy0-M.hist[j][1]/Math.max(.1,P.PM)*(gy0-gy1);if(j)cx.lineTo(hx,hy);else cx.moveTo(hx,hy)}cx.stroke();
  QT(f2(P.PM,1),gx0+10,gy1+4,'#64748b',7);
  /* رسم القوة الدافعة مقابل الزمن */
  box(412,206,222,78);QT('ε (mV)',448,218,'#fde047',8);
  var hy0=278,hy1=224,hm=(hy0+hy1)/2;seg(gx0,hm,gx1,hm,'#475569',1);seg(gx0,hy0,gx0,hy1,'#475569',1);
  cx.strokeStyle='#fde047';cx.lineWidth=1.5;cx.beginPath();
  for(j=0;j<M.hist.length;j++){hx=gx0+(M.hist[j][0]-(t-HS))/HS*(gx1-gx0);hy=hm-Math.max(-1,Math.min(1,M.hist[j][2]/FS))*(hy0-hy1)/2;if(j)cx.lineTo(hx,hy);else cx.moveTo(hx,hy)}cx.stroke();
  QT('+'+FS,gx0+12,hy1+4,'#64748b',7);QT('−'+FS,gx0+12,hy0-1,'#64748b',7);QT('t (s)',gx1-8,hm-5,'#64748b',7.5);
  QT('ε = −N·dΦ/dt',523,300,'#94a3b8',8.5);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 /* السحب بالفأرة أو اللمس */
 var cv=document.getElementById('cv');
 function pos(e){var rc=cv.getBoundingClientRect();return{x:(e.clientX-rc.left)/rc.width*640,y:(e.clientY-rc.top)/rc.height*320}}
 function active(){return window.YQ_JL_FAR&&typeof cur!=='undefined'&&cur&&cur[3]===KEY}
 if(cv){
  cv.addEventListener('pointerdown',function(e){
   if(!active())return;var p=pos(e);if(p.y<30&&p.x>550)return;
   var mx=CXP+M.z*SC;if(Math.abs(p.x-mx)<46&&p.y>34&&p.y<184){M.drag=true;M.last=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()}});
  cv.addEventListener('pointermove',function(e){
   if(!M.drag||!active())return;var p=pos(e);M.z=Math.max(-ZMAX,Math.min(ZMAX,(p.x-CXP)/SC));e.preventDefault()});
  var up=function(){if(M.drag){M.drag=false;M.ph=Math.asin(Math.max(-1,Math.min(1,M.z/AMP)));M.commit&&M.commit()}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  setInterval(function(){if(cv.style.touchAction==='none'&&!active())cv.style.touchAction=''},500)}
 S[KEY]={c:[H.ctl('N','عدد لفات الملف N',1,10,1,4,'Coil turns N'),H.ctl('PM','قوة المغناطيس: أقصى تدفق Φmax (mWb)',.5,4,.5,2,'Magnet strength: max flux Φmax (mWb)'),
    H.ctl('f','تردد حركة المغناطيس f (Hz)',.1,1,.05,.4,'Magnet motion frequency f (Hz)'),H.ctl('mode','الحركة: 0 تلقائية · 1 سحب باليد',0,1,1,0,'Motion: 0 automatic · 1 drag by hand')],
  f:__yqL("6139b0f4fc",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get cv(){return cv},set cv(_v_){cv=_v_},get nice(){return nice},set nice(_v_){nice=_v_},get KMX(){return KMX},set KMX(_v_){KMX=_v_},get M(){return M},set M(_v_){M=_v_},get commit(){return commit},set commit(_v_){commit=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get TP(){return TP},set TP(_v_){TP=_v_},get AMP(){return AMP},set AMP(_v_){AMP=_v_},get G(){return G},set G(_v_){G=_v_},get dG(){return dG},set dG(_v_){dG=_v_},get HS(){return HS},set HS(_v_){HS=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['يتولد تيار مستحث في الملف عندما:','يتغير التدفق المغناطيسي خلاله','يوضع مغناطيس ساكن بجانبه','يزداد طول الملف فقط'],
  ['عند مضاعفة عدد لفات الملف مع ثبات بقية العوامل فإن القوة الدافعة المستحثة:','تتضاعف','تصبح نصف قيمتها','لا تتغير'],
  ['عند إيقاف المغناطيس داخل الملف فإن التيار المستحث:','ينعدم','يتضاعف','يبقى كما كان'],
  ['عند تحريك المغناطيس أسرع نحو الملف فإن القوة الدافعة المستحثة:','تزداد','تقل','لا تتغير'],
  ['ينص قانون لنز على أن التيار المستحث:','يعاكس التغيّر الذي سبّبه','يزيد التغيّر الذي سبّبه','لا علاقة له بالتغيّر'],
  ['تعطى القوة الدافعة المستحثة في ملف عدد لفاته N بالعلاقة:','ε = −N·ΔΦ/Δt','ε = N·Φ·Δt','ε = −Φ/(N·Δt)'],
  ['عند دفع القطب الشمالي للمغناطيس نحو الملف ثم سحبه بعيدًا فإن اتجاه التيار المستحث:','ينعكس','يبقى ثابتًا','ينعدم دائمًا'],
  ['وحدة قياس التدفق المغناطيسي هي:','الويبر (Wb)','التسلا (T)','الفولت (V)']];
 H.hook(KEY,M,'YQ_JL_FAR');
 S[KEY].__jl=1;
})();

/* ================= P8) G12-PHY-41: المولد الكهربائي — ملف يدور في مجال مغناطيسي ================= */
(function(){
 if(typeof S==='undefined'||S.jlgen||window.YQ_JL_GEN===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlgen',TP=Math.PI*2;
 window.YQ_JL_GEN=true;
 H.later('gen',KEY,{N:10,B:.5,A:100,f:1,mode:0},'YQ_JL_GEN');
 var M={t:0,th:0,paused:false,step:0,last:null,hist:[],e:0,ph:0,reset:function(){M.t=0;M.th=0;M.hist=[];M.paused=false;M.last=null}};
 var SCX=138,SCY=134,RR=46;
 function f2(x,d){return x.toFixed(d)}
 function ph(v){return{N:Math.round(+v.N),B:+v.B,A:+v.A,f:+v.f,mode:Math.round(+v.mode)}}
 function arrow(x1,y1,x2,y2,c,w){seg(x1,y1,x2,y2,c,w);var a=Math.atan2(y2-y1,x2-x1);cx.fillStyle=c;cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x2-7*Math.cos(a-.4),y2-7*Math.sin(a-.4));cx.lineTo(x2-7*Math.cos(a+.4),y2-7*Math.sin(a+.4));cx.closePath();cx.fill()}
 function cond(x,y,sgn,r,c){/* ⊙ خارج الصفحة (sgn>0) و ⊗ داخلها */
  cx.fillStyle='#0b1220';cx.strokeStyle=c;cx.lineWidth=1.6;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();cx.stroke();
  if(sgn>0)dot(x,y,c,r*.38);else{var q=r*.55;seg(x-q,y-q,x+q,y+q,c,1.6);seg(x-q,y+q,x+q,y-q,c,1.6)}}
 function draw(v,P,W){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var th=M.th,om=W.om,Aq=P.A*1e-4,Em=P.N*P.B*Aq*om,Phm=P.N*P.B*Aq,sn=Math.sin(th),cs=Math.cos(th),eAC=Em*sn,eD=P.mode===1?Math.abs(eAC):eAC,phi=Phm*cs;
  /* ===== المشهد: منظر نهاية الملف بين قطبي المغناطيس ===== */
  box(8,34,262,214);
  cx.fillStyle='#7f1d1d';cx.beginPath();cx.roundRect(16,70,38,130,5);cx.fill();cx.fillStyle='#1e3a8a';cx.beginPath();cx.roundRect(224,70,38,130,5);cx.fill();
  QT('N',35,140,'#fecaca',16);QT('S',243,140,'#bfdbfe',16);
  for(i=0;i<5;i++){var by=82+i*26;arrow(58,by,220,by,'rgba(56,189,248,.45)',1)}
  QT('B',138,74,'#38bdf8',10);
  cx.strokeStyle='#243449';cx.lineWidth=1;cx.setLineDash([3,4]);cx.beginPath();cx.arc(SCX,SCY,RR,0,7);cx.stroke();cx.setLineDash([]);
  /* الملف (يُرى من حافته) */
  var dx=-sn*RR,dy=-cs*RR;/* d = (−sinθ, cosθ) بمحور y لأعلى → على الشاشة y معكوس */
  var p1x=SCX+dx,p1y=SCY+dy,p2x=SCX-dx,p2y=SCY-dy;
  seg(p1x,p1y,p2x,p2y,'#f59e0b',3);dot(SCX,SCY,'#94a3b8',3);
  /* العمودي n = (cosθ, sinθ) نحو الأعلى على الشاشة */
  var nx=SCX+cs*38,ny=SCY-sn*38;arrow(SCX,SCY,nx,ny,'#4ade80',1.8);QT('n',nx+(cs>=0?8:-8),ny-4,'#4ade80',9);
  /* قوس الزاوية θ */
  cx.strokeStyle='#fde047';cx.lineWidth=1.3;cx.beginPath();cx.arc(SCX,SCY,22,-(((th%TP)+TP)%TP),0,false);cx.stroke();
  QT('θ',SCX+30,SCY-9,'#fde047',9);
  /* الموصلان: ⊙ / ⊗ حسب إشارة sinθ وسهما السرعة */
  var cc=Math.abs(sn)<.05?'#64748b':'#fb923c',sg=sn>=0?1:-1;
  cond(p1x,p1y,sg,6.5,cc);cond(p2x,p2y,-sg,6.5,cc);
  var vlen=16;/* السرعة المماسية: p1 يتحرك عكس n ،p2 مع n */
  arrow(p1x,p1y,p1x-cs*vlen,p1y+sn*vlen,'#a78bfa',1.4);arrow(p2x,p2y,p2x+cs*vlen,p2y-sn*vlen,'#a78bfa',1.4);
  QT('v',p1x-cs*(vlen+8),p1y+sn*(vlen+8),'#a78bfa',8);
  QT(L('منظر من الحافة — الملف يدور بسرعة زاوية ω','Edge view — the coil rotates with angular speed ω'),139,236,'#94a3b8',7.5);
  /* ===== الدائرة الخارجية: الحلقتان أو العاكس + المصباح ===== */
  box(8,252,262,64);
  var rx=62,ry=284;
  if(P.mode===0){cx.lineWidth=3;cx.strokeStyle='#38bdf8';cx.beginPath();cx.arc(rx,ry,15,0,7);cx.stroke();cx.strokeStyle='#4ade80';cx.beginPath();cx.arc(rx,ry,9,0,7);cx.stroke();QT(L('حلقتان انزلاقيتان','Slip rings'),rx,ry+28,'#94a3b8',7.5)}
  else{cx.lineWidth=4;cx.strokeStyle='#38bdf8';cx.beginPath();cx.arc(rx,ry,13,-th+.15,-th+Math.PI-.15);cx.stroke();cx.strokeStyle='#4ade80';cx.beginPath();cx.arc(rx,ry,13,-th+Math.PI+.15,-th+TP-.15);cx.stroke();QT(L('عاكس التيار','Commutator'),rx,ry+28,'#94a3b8',7.5)}
  cx.fillStyle='#e2e8f0';cx.fillRect(rx+16,ry-3,10,6);cx.fillRect(rx-26,ry-3,10,6);
  seg(rx+26,ry,185,ry,'#64748b',1.6);seg(rx-26,ry,rx-26,ry-20,'#64748b',1.6);seg(rx-26,ry-20,196,ry-20,'#64748b',1.6);seg(196,ry-20,196,ry-11,'#64748b',1.6);
  var pw=Em>0?Math.min(1,(eD*eD)/(Em*Em)):0,gx=196,gy=ry;
  if(pw>.03){var gr=cx.createRadialGradient(gx,gy,2,gx,gy,30);gr.addColorStop(0,'rgba(253,224,71,'+(.7*pw)+')');gr.addColorStop(1,'rgba(253,224,71,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(gx,gy,30,0,7);cx.fill()}
  cx.fillStyle='rgba(253,224,71,'+(.08+.85*pw)+')';cx.strokeStyle='#94a3b8';cx.lineWidth=1.6;cx.beginPath();cx.arc(gx,gy,11,0,7);cx.fill();cx.stroke();
  QT(L('مصباح','Bulb'),gx+28,ry+4,'#94a3b8',8);
  /* ===== القراءات ===== */
  box(276,34,358,84);var cxr=455;
  QT('θ = '+f2(((th*180/Math.PI)%360+360)%360,0)+'°    ω = 2πf = '+f2(om,2)+' rad/s    T = '+f2(1/P.f,2)+' s',cxr,48,'#e2e8f0',8.5);
  QT('Φ = N·B·A·cosθ = '+f2(phi,3)+' Wb',cxr,62,'#67e8f9',8.5);
  QT('ε = N·B·A·ω·sinθ = '+f2(eD,3)+' V'+(P.mode===1?'  (|ε|)':''),cxr,76,'#fde68a',9);
  QT('ε max = N·B·A·ω = '+f2(Em,3)+' V',cxr,90,'#fb923c',8.5);
  QT(P.mode===0?('ε rms = ε max/√2 = '+f2(Em/Math.SQRT2,3)+' V'):(L('المتوسط = 2ε max/π = ','Mean = 2ε max/π = ')+f2(2*Em/Math.PI,3)+' V'),cxr,104,'#86efac',8.5);
  QT(P.mode===0?L('تيار متناوب AC','Alternating current AC'):L('تيار مستمر نابض DC','Pulsating direct current DC'),cxr,115,'#fbbf24',8);
  /* ===== الرسم البياني ===== */
  box(276,122,358,118);var gx0=300,gx1=626,gy0=232,gy1=134,gm=(gy0+gy1)/2,Wt=2/P.f,t=M.t,j,hx,hy;
  QT(L('ε و Φ مقابل الزمن (نافذة دورتين)','ε and Φ vs time (two periods)'),455,131,'#cbd5e1',8);
  seg(gx0,gm,gx1,gm,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  cx.strokeStyle='#22d3ee';cx.lineWidth=1.2;cx.setLineDash([3,3]);cx.beginPath();
  for(j=0;j<M.hist.length;j++){hx=gx0+(M.hist[j][0]-(t-Wt))/Wt*(gx1-gx0);hy=gm-M.hist[j][2]*(gm-gy1-6);if(j)cx.lineTo(hx,hy);else cx.moveTo(hx,hy)}cx.stroke();cx.setLineDash([]);
  cx.strokeStyle='#fde047';cx.lineWidth=1.7;cx.beginPath();
  for(j=0;j<M.hist.length;j++){hx=gx0+(M.hist[j][0]-(t-Wt))/Wt*(gx1-gx0);hy=gm-M.hist[j][1]*(gm-gy1-6);if(j)cx.lineTo(hx,hy);else cx.moveTo(hx,hy)}cx.stroke();
  var cyn=gm-(eD/Em||0)*(gm-gy1-6);dot(gx1,cyn,'#fde047',3.4);
  QT('+ε max',gx0+18,gy1+4,'#64748b',7);QT('−ε max',gx0+18,gy0+1,'#64748b',7);QT('t',gx1-6,gm-5,'#64748b',7.5);
  QT('— ε',gx0+250,gy1+6,'#fde047',8);QT('- - Φ',gx0+290,gy1+6,'#22d3ee',8);
  /* ===== جدول الأوضاع الأربعة ===== */
  box(276,244,358,72);var tx=[308,390,470,556],hd=['θ',L('Φ (Wb)','Φ (Wb)'),'ε (V)',L('المصباح','Bulb')],ang=[0,90,180,270];
  for(i=0;i<4;i++)QT(hd[i],tx[i],257,'#7dd3fc',8);seg(282,262,628,262,'#243449',1);
  var cur4=Math.floor((((th*180/Math.PI)%360+360)%360+45)/90)%4;
  for(i=0;i<4;i++){var a=ang[i]*Math.PI/180,pe=Em*Math.sin(a),pf=Phm*Math.cos(a),yy=275+i*11.5;
   if(i===cur4){cx.fillStyle='rgba(56,189,248,.14)';cx.fillRect(280,yy-9,350,11.5)}
   var ev=P.mode===1?Math.abs(pe):pe,lamp=Math.abs(ev)<Em*.2?L('مطفأ','Off'):Math.abs(ev)>Em*.8?L('ساطع','Bright'):L('خافت','Dim');
   QT(ang[i]+'°',tx[0],yy,'#e2e8f0',8.5);QT(f2(pf,3),tx[1],yy,'#67e8f9',8.5);QT(f2(ev,3),tx[2],yy,'#fde68a',8.5);QT(lamp,tx[3],yy,'#94a3b8',8)}
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('N','عدد لفات الملف N',1,20,1,10,'Coil turns N'),H.ctl('B','المجال المغناطيسي B (T)',.1,1,.1,.5,'Magnetic field B (T)'),
    H.ctl('A','مساحة الملف A (cm²)',20,200,10,100,'Coil area A (cm²)'),H.ctl('f','تردد الدوران f (Hz)',.2,3,.1,1,'Rotation frequency f (Hz)'),
    H.ctl('mode','النوع: 0 متناوب (حلقتان) · 1 مستمر (عاكس)',0,1,1,0,'Type: 0 AC (slip rings) · 1 DC (commutator)')],
  f:__yqL("18cf8af31c",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get TP(){return TP},set TP(_v_){TP=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get M(){return M},set M(_v_){M=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['يحوّل المولد الكهربائي:','الطاقة الحركية إلى كهربائية','الطاقة الكهربائية إلى حركية','الطاقة الحرارية إلى ضوئية'],
  ['تكون القوة الدافعة المستحثة في المولد أكبر ما يمكن عندما يكون مستوى الملف:','موازيًا للمجال المغناطيسي','عموديًا على المجال المغناطيسي','ثابتًا دون دوران'],
  ['عند مضاعفة تردد دوران الملف مع ثبات بقية العوامل فإن القيمة العظمى للقوة الدافعة:','تتضاعف','تصبح نصفها','لا تتغير'],
  ['الحلقتان الانزلاقيتان في المولد تعطيان تيارًا:','متناوبًا','مستمرًا ثابتًا','منعدمًا'],
  ['وظيفة العاكس (الحلقة المشقوقة) أن:','يجعل اتجاه التيار الخارجي ثابتًا','يضاعف الجهد','يزيد سرعة الدوران'],
  ['القيمة العظمى للقوة الدافعة للمولد تساوي:','N·B·A·ω','N·B·A/ω','B·A·ω/N'],
  ['عندما يكون مستوى الملف عموديًا على المجال المغناطيسي فإن التدفق:','أكبر ما يمكن والقوة الدافعة صفر','صفر والقوة الدافعة أكبر ما يمكن','صفر والقوة الدافعة صفر'],
  ['زيادة عدد لفات الملف في المولد تؤدي إلى:','زيادة القوة الدافعة العظمى','نقصانها','عدم تغيّرها']];
 H.hook(KEY,M,'YQ_JL_GEN');
 S[KEY].__jl=1;
})();

/* ===== الجولة التاسعة عشرة (24 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بمحاكاة JavaLab من تصميمنا =====
   P9 G12-CHM-04 خصائص الغازات · P10 G12-CHM-10 المولارية
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_GAS=false أو YQ_JL_MLR=false يعيدان المدخل القديم عند التحميل */

/* ================= P9) G12-CHM-04: خصائص الغازات — جسيمات في أسطوانة ذات مكبس، ضغط من الاصطدامات الفعلية ================= */
(function(){
 if(typeof S==='undefined'||S.jlgas||window.YQ_JL_GAS===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlgas';
 window.YQ_JL_GAS=true;
 H.later('gas',KEY,{N:50,T:300,V:25},'YQ_JL_GAS');
 /* ثوابت النموذج: غاز N₂ في أسطوانة ثنائية الأبعاد، كل جسيم = 0.02 mol */
 var X0=24,YT=68,HH=140,KW=7,R=2.4,RG=8.314,UN=0.02,VMAX=1500,NB=15;
 var SPS=0.4*Math.sqrt(1.380649e-23/4.65e-26);/* px/s لكل √K: 0.4 px لكل m/s */
 var CAL=UN*RG*KW*HH/(SPS*SPS);/* من p=N·σ²/A (ثنائي البعد) إلى kPa = nRT/V */
 var M={t:0,V:25,vp:0,paused:false,step:0,last:null,parts:[],imps:[],isum:0,pm:0,pd:0,hist:[],rows:[],key:'',still:0,logged:'',ready:false,P:null,
  reset:function(){M.t=0;M.hist=[];M.rows=[];M.imps=[];M.isum=0;M.pm=0;M.pd=0;M.still=0;M.logged='';M.key='';M.paused=false;M.last=null;M.ready=false;M.parts=[]}};
 function f0(x){return x.toFixed(0)}function f1(x){return x.toFixed(1)}function f2(x){return x.toFixed(2)}
 function ph(v){return{N:Math.round(+v.N),T:+v.T,V:+v.V}}
 function nice(x){if(!(x>0))return 1;var e=Math.pow(10,Math.floor(Math.log(x)/Math.LN10)),m=x/e;return(m<=1?1:m<=2?2:m<=5?5:10)*e}
 function gauss(){var u=1-Math.random(),w=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*w)}
 function spawn(P,w){var s=SPS*Math.sqrt(P.T);return{x:Math.random()*w,y:Math.random()*HH,vx:gauss()*s,vy:gauss()*s}}
 function sync(P){
  var w=M.V*KW,i;
  if(!M.ready){M.parts=[];for(i=0;i<P.N;i++)M.parts.push(spawn(P,w));M.ready=true}
  while(M.parts.length<P.N)M.parts.push(spawn(P,w));
  while(M.parts.length>P.N)M.parts.splice(Math.floor(Math.random()*M.parts.length),1)}
 function advance(P,dt){
  var tv=P.V,dV=tv-M.V,mv=8*dt,old=M.V;
  if(Math.abs(dV)<=mv)M.V=tv;else M.V+=dV>0?mv:-mv;
  M.vp=dt>0?(M.V-old)*KW/dt:0;
  sync(P);
  /* حمّام حراري (Andersen): كل جسيم يُعاد توزيع سرعته على توزيع ماكسويل عند T بمعدل 3 مرات في الثانية تقريبًا،
     فتتبع الجسيمات درجة الحرارة المضبوطة وتبقى السرعات متساوية الخواص بعد حركة المكبس */
  var s=SPS*Math.sqrt(P.T),k,i,p,np=M.parts.length,pr=Math.min(1,3*dt);
  for(i=0;i<np;i++)if(Math.random()<pr){p=M.parts[i];p.vx=gauss()*s;p.vy=gauss()*s}
  var sub=3,h=dt/sub,w=M.V*KW,imp=0;
  for(k=0;k<sub;k++){
   w=(M.V-(sub-1-k)/sub*(M.V-old))*KW;
   for(i=0;i<np;i++){
    p=M.parts[i];p.x+=p.vx*h;p.y+=p.vy*h;
    if(p.x<0){p.x=0;if(p.vx<0){imp+=-2*p.vx;p.vx=-p.vx}}
    if(p.x>w){p.x=w;var rel=p.vx-M.vp;if(rel>0){imp+=2*rel;p.vx-=2*rel}}
    if(p.y<0){p.y=0;if(p.vy<0){imp+=-2*p.vy;p.vy=-p.vy}}
    if(p.y>HH){p.y=HH;if(p.vy>0){imp+=2*p.vy;p.vy=-p.vy}}}}
  M.imps.push([M.t,imp,2*(M.V*KW+HH)]);M.isum+=imp;
  /* نافذة قياس طولها 1.5 ثانية (الجسيمات نقطية: الجدران عند حدود الأسطوانة تمامًا، ويُرسم الزجاج خارجها بنصف قطر الجسيم) */
  while(M.imps.length&&M.imps[0][0]<M.t-1.5){M.isum-=M.imps[0][1];M.imps.shift()}
  var win=Math.max(.3,Math.min(1.5,M.t-(M.imps.length?M.imps[0][0]:M.t)+dt)),per=2*(M.V*KW+HH);
  M.pm=CAL*Math.max(0,M.isum)/(win*per);
  M.pd+=(M.pm-M.pd)*Math.min(1,dt/.4)}
 function draw(P,pt){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var w=M.V*KW,np=M.parts.length,n=P.N*UN,sg=SPS*Math.sqrt(P.T);
  /* ===== المشهد: أسطوانة بمكبس متحرك ===== */
  box(8,34,322,196);
  QT('T = '+f0(P.T)+' K',X0,47,'#fca5a5',8.5,'left');
  cx.fillStyle='#1e293b';cx.fillRect(X0+66,43,238,6);
  var tg=cx.createLinearGradient(X0+66,0,X0+304,0);tg.addColorStop(0,'#38bdf8');tg.addColorStop(1,'#ef4444');cx.fillStyle=tg;cx.fillRect(X0+66,43,238*Math.min(1,P.T/600),6);
  cx.fillStyle='#08111f';cx.fillRect(X0-R,YT-R,w+2*R,HH+2*R);
  var cols=['#38bdf8','#34d399','#fbbf24','#f87171'],b,pp,sp;
  for(b=0;b<4;b++){cx.fillStyle=cols[b];cx.beginPath();
   for(i=0;i<np;i++){pp=M.parts[i];sp=Math.sqrt(pp.vx*pp.vx+pp.vy*pp.vy)/(sg*1.6);if(Math.min(3,Math.floor(sp*4))!==b)continue;cx.moveTo(X0+pp.x+R,YT+pp.y);cx.arc(X0+pp.x,YT+pp.y,R,0,7)}
   cx.fill()}
  cx.strokeStyle='#94a3b8';cx.lineWidth=2;cx.beginPath();cx.moveTo(X0+w+R,YT-R);cx.lineTo(X0-R,YT-R);cx.lineTo(X0-R,YT+HH+R);cx.lineTo(X0+w+R,YT+HH+R);cx.stroke();
  cx.fillStyle='#cbd5e1';cx.beginPath();cx.roundRect(X0+w+R,YT-R-3,7,HH+2*R+6,2);cx.fill();
  seg(X0+w+R+7,YT+HH/2,X0+w+R+24,YT+HH/2,'#94a3b8',3);cx.fillStyle='#94a3b8';cx.beginPath();cx.roundRect(X0+w+R+24,YT+HH/2-15,5,30,2);cx.fill();
  /* مسطرة الحجم */
  var ry=YT+HH+9;seg(X0,ry,X0+40*KW,ry,'#475569',1);
  for(i=0;i<=40;i+=5){seg(X0+i*KW,ry-3,X0+i*KW,ry+3,'#475569',1);QT(String(i),X0+i*KW,ry+12,'#64748b',7)}
  cx.fillStyle='#f43f5e';cx.beginPath();cx.moveTo(X0+w,ry-2);cx.lineTo(X0+w-4,ry-9);cx.lineTo(X0+w+4,ry-9);cx.closePath();cx.fill();
  QT('V (L)',X0+40*KW+4,ry+12,'#64748b',7.5,'right');
  /* ===== توزيع السرعات ===== */
  box(8,234,322,82);
  QT(L('توزيع سرعات الجسيمات (m/s) — الخط الأصفر: التوزيع النظري','Particle speeds (m/s) — yellow: theory'),20,246,'#cbd5e1',7.5,'left');
  var hx0=34,hx1=322,hy0=298,hy1=254,bw=(hx1-hx0)/NB,bins=[],mx=0,sgm=sg/0.4,tot=0,vs;
  for(i=0;i<NB;i++)bins.push(0);
  for(i=0;i<np;i++){pp=M.parts[i];vs=Math.sqrt(pp.vx*pp.vx+pp.vy*pp.vy)/0.4;tot+=vs;bins[Math.min(NB-1,Math.floor(vs/(VMAX/NB)))]++}
  var dv=VMAX/NB,ray=function(v){return np*dv*(v/(sgm*sgm))*Math.exp(-v*v/(2*sgm*sgm))},pk=ray(sgm);
  for(i=0;i<NB;i++)mx=Math.max(mx,bins[i]);mx=Math.max(4,mx,pk)*1.15;
  cx.fillStyle='rgba(56,189,248,.55)';
  for(i=0;i<NB;i++){var bh=bins[i]/mx*(hy0-hy1);cx.fillRect(hx0+i*bw+1,hy0-bh,bw-2,bh)}
  seg(hx0,hy0,hx1,hy0,'#475569',1);seg(hx0,hy0,hx0,hy1,'#475569',1);
  cx.strokeStyle='#fde047';cx.lineWidth=1.4;cx.beginPath();
  for(var v2=0;v2<=VMAX;v2+=25){var yy=hy0-ray(v2)/mx*(hy0-hy1),xx=hx0+v2/VMAX*(hx1-hx0);if(v2)cx.lineTo(xx,yy);else cx.moveTo(xx,yy)}cx.stroke();
  for(i=0;i<=3;i++)QT(String(i*500),hx0+i*500/VMAX*(hx1-hx0),hy0+9,'#64748b',7);
  if(np)QT(L('المتوسط','mean')+' = '+f0(tot/np)+' m/s',hx1-4,hy1+4,'#a5f3fc',8,'right');
  /* ===== القراءات والمقياس ===== */
  box(338,34,296,100);var pth=n*RG*P.T/M.V,tx=346;
  QT('n = N × 0.02 = '+f2(n)+' mol',tx,48,'#e2e8f0',8.5,'left');
  QT('T = '+f0(P.T)+' K     V = '+f1(M.V)+' L',tx,61,'#e2e8f0',8.5,'left');
  QT('P = '+f1(M.pd)+' kPa',tx,76,'#67e8f9',9,'left');QT(L('← المقيس من الاصطدامات','← measured from collisions'),tx+84,76,'#94a3b8',7.5,'left');
  QT('P = nRT/V = '+f1(pth)+' kPa',tx,90,'#fde68a',9,'left');QT(L('← النظري','← theory'),tx+120,90,'#94a3b8',7.5,'left');
  QT('P·V = '+f0(pth*M.V)+' kPa·L',tx,104,'#86efac',8.5,'left');
  var mv=Math.abs(P.V-M.V)>.05;
  QT(mv?L('المكبس يتحرك: الحجم يتغير','Piston is moving: volume changes'):L('جرّب تغيير متغير واحد وثبّت الباقي','Change one variable, keep the rest fixed'),tx,120,mv?'#fbbf24':'#64748b',7.5,'left');
  var gcx=590,gcy=104,gr=31,gmax=nice(Math.max(pth,M.pd)*1.35),an,fr=Math.max(0,Math.min(1,M.pd/gmax));
  cx.strokeStyle='#4ade80';cx.lineWidth=1.6;cx.beginPath();cx.arc(gcx,gcy,gr,Math.PI,Math.PI*2);cx.stroke();
  for(i=0;i<=4;i++){an=Math.PI+i/4*Math.PI;seg(gcx+Math.cos(an)*(gr-5),gcy+Math.sin(an)*(gr-5),gcx+Math.cos(an)*gr,gcy+Math.sin(an)*gr,'#94a3b8',1)}
  an=Math.PI+fr*Math.PI;seg(gcx,gcy,gcx+Math.cos(an)*(gr-4),gcy+Math.sin(an)*(gr-4),'#f87171',2);dot(gcx,gcy,'#e2e8f0',2.6);
  QT('0',gcx-gr,gcy+9,'#64748b',7);QT(String(gmax),gcx+gr,gcy+9,'#64748b',7);QT('kPa',gcx,gcy-11,'#4ade80',8.5);QT(f0(M.pd),gcx,gcy+11,'#e2e8f0',8.5);
  /* ===== الرسم البياني: P مقابل الزمن ===== */
  box(338,138,296,98);QT('P (kPa) — t (s)',346,150,'#cbd5e1',8,'left');
  var gx0=372,gx1=626,gy0=226,gy1=158,Wt=12,t=M.t,j,hxx,hyy,ymx=0;
  for(j=0;j<M.hist.length;j++)ymx=Math.max(ymx,M.hist[j][1],M.hist[j][2]);ymx=nice(Math.max(pth,ymx)*1.15);
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  QT('0',gx0-4,gy0+3,'#64748b',7,'right');QT(String(ymx),gx0-4,gy1+4,'#64748b',7,'right');
  cx.strokeStyle='#fde047';cx.lineWidth=1.2;cx.setLineDash([4,3]);cx.beginPath();
  for(j=0;j<M.hist.length;j++){hxx=gx0+(M.hist[j][0]-(t-Wt))/Wt*(gx1-gx0);hyy=gy0-Math.min(1,M.hist[j][2]/ymx)*(gy0-gy1);if(j)cx.lineTo(hxx,hyy);else cx.moveTo(hxx,hyy)}cx.stroke();cx.setLineDash([]);
  cx.strokeStyle='#22d3ee';cx.lineWidth=1.6;cx.beginPath();
  for(j=0;j<M.hist.length;j++){hxx=gx0+(M.hist[j][0]-(t-Wt))/Wt*(gx1-gx0);hyy=gy0-Math.min(1,M.hist[j][1]/ymx)*(gy0-gy1);if(j)cx.lineTo(hxx,hyy);else cx.moveTo(hxx,hyy)}cx.stroke();
  QT(L('— المقيس','— measured'),gx1-4,gy1-5,'#22d3ee',7.5,'right');QT(L('- - النظري','- - theory'),gx1-70,gy1-5,'#fde047',7.5,'right');
  /* ===== جدول القياسات ===== */
  box(338,240,296,76);var cxs=[366,412,458,516,590],hd=['n (mol)','T (K)','V (L)','P (kPa)','nRT/V'];
  for(i=0;i<5;i++)QT(hd[i],cxs[i],254,'#7dd3fc',7.5);seg(344,258,628,258,'#243449',1);
  for(i=0;i<M.rows.length;i++){var o=M.rows[i],y2=270+i*12;QT(f2(o.n),cxs[0],y2,'#e2e8f0',8.5);QT(f0(o.T),cxs[1],y2,'#e2e8f0',8.5);QT(f1(o.V),cxs[2],y2,'#e2e8f0',8.5);QT(f1(o.p),cxs[3],y2,'#a5f3fc',8.5);QT(f1(o.pt),cxs[4],y2,'#fde68a',8.5)}
  if(!M.rows.length)QT(L('تُسجَّل القراءة تلقائيًا بعد ثبات المتغيرات 3 ثوانٍ','A row is logged after 3 s without changes'),486,286,'#64748b',8);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('N','عدد الجسيمات N (كل جسيم = 0.02 mol)',10,100,5,50,'Number of particles N (each = 0.02 mol)'),H.ctl('T','درجة الحرارة T (K)',100,600,10,300,'Temperature T (K)'),
    H.ctl('V','حجم الأسطوانة V (L)',8,40,1,25,'Cylinder volume V (L)')],
  f:__yqL("3fe58c4072",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get UN(){return UN},set UN(_v_){UN=_v_},get RG(){return RG},set RG(_v_){RG=_v_},get L(){return L},set L(_v_){L=_v_},get M(){return M},set M(_v_){M=_v_},get sync(){return sync},set sync(_v_){sync=_v_},get advance(){return advance},set advance(_v_){advance=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['عند ضغط غاز في حجم أصغر مع ثبات درجة الحرارة وعدد المولات فإن الضغط:','يزداد','يقل','لا يتغير'],
  ['ينشأ ضغط الغاز من:','اصطدام جسيمات الغاز بجدران الوعاء','وزن الغاز فقط','تجاذب الجسيمات بعضها ببعض'],
  ['رفع درجة حرارة غاز في وعاء ثابت الحجم:','يزيد الضغط','يقلل الضغط','لا يؤثر في الضغط'],
  ['عند مضاعفة عدد جسيمات الغاز مع ثبات T وV فإن الضغط:','يتضاعف','يصبح نصفه','لا يتغير'],
  ['العلاقة التي تجمع P وV وn وT للغاز المثالي هي:','PV = nRT','P/V = nRT','PT = nRV'],
  ['عند رفع درجة حرارة الغاز فإن متوسط سرعة جسيماته:','يزداد','يقل','لا يتغير'],
  ['إذا زاد حجم غاز إلى الضعف عند ثبات T وn فإن ضغطه:','يصبح نصفه','يتضاعف','لا يتغير'],
  ['ثابت الغازات R يساوي تقريبًا:','8.314 J/(mol·K)','0.0821 mol/L','22.4 L/mol']];
 H.hook(KEY,M,'YQ_JL_GAS');
 S[KEY].__jl=1;
})();

/* ================= P10) G12-CHM-10: المولارية — كأس بجسيمات مذاب، M = n ÷ V مع حد الذائبية ================= */
(function(){
 if(typeof S==='undefined'||S.jlmlr||window.YQ_JL_MLR===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlmlr';
 window.YQ_JL_MLR=true;
 H.later('mlr',KEY,{sol:0,m:16,V:500},'YQ_JL_MLR');
 var BX=56,BW=148,FY=262,PXML=.18,UN=.005,VMIN=200,VMX=1000;
 /* الذائبية تقريبية عند 20–25 °C بوحدة g لكل 100 mL من المحلول */
 var SOL=[
  {n:'كبريتات النحاس CuSO₄',e:'Copper(II) sulfate CuSO₄',mr:159.61,sat:20.7,rgb:'37,128,235',pc:'#60a5fa',ref:1.0,clr:1},
  {n:'برمنغنات البوتاسيوم KMnO₄',e:'Potassium permanganate KMnO₄',mr:158.03,sat:6.4,rgb:'147,51,234',pc:'#c084fc',ref:.15,clr:1},
  {n:'كلوريد الصوديوم NaCl',e:'Sodium chloride NaCl',mr:58.44,sat:36,rgb:'148,163,184',pc:'#e2e8f0',ref:6,clr:0},
  {n:'هيدروكسيد الصوديوم NaOH',e:'Sodium hydroxide NaOH',mr:40.00,sat:111,rgb:'148,163,184',pc:'#fda4af',ref:6,clr:0}];
 var M={t:0,V:500,paused:false,step:0,last:null,parts:[],rows:[],key:'',still:0,logged:'',ready:false,reset:function(){M.t=0;M.rows=[];M.key='';M.still=0;M.logged='';M.paused=false;M.last=null;M.ready=false;M.parts=[]}};
 function f2(x){return x.toFixed(2)}function f3(x){return x.toFixed(3)}function f1(x){return x.toFixed(1)}function f0(x){return x.toFixed(0)}
 function ph(v){return{sol:Math.max(0,Math.min(3,Math.round(+v.sol))),m:+v.m,V:+v.V}}
 function nice(x){if(!(x>0))return 1;var e=Math.pow(10,Math.floor(Math.log(x)/Math.LN10)),m=x/e;return(m<=1?1:m<=2?2:m<=5?5:10)*e}
 /* n = m/Mr ثم الذائب فعلًا nd = min(n, الذائبية·V) والباقي يترسب */
 function conc(m,V,sol){var s=SOL[sol],n=m/s.mr,cap=s.sat/100*V/s.mr,nd=Math.min(n,cap);return{n:n,nd:nd,M:nd/(V/1000),sat:n>cap+1e-9,exc:Math.max(0,m-s.sat/100*V)}}
 function spawn(yS){return{x:BX+4+Math.random()*(BW-8),y:yS+3,vx:0,vy:12}}
 function advance(P,dt){
  var dV=P.V-M.V,mv=320*dt;if(Math.abs(dV)<=mv)M.V=P.V;else M.V+=dV>0?mv:-mv;
  var c=conc(P.m,M.V,P.sol),tgt=c.nd>1e-6?Math.max(1,Math.round(c.nd/UN)):0,yS=FY-M.V*PXML,i,p,q=0;
  if(!M.ready){M.parts=[];for(i=0;i<tgt;i++){p=spawn(yS);p.y=yS+3+Math.random()*(FY-yS-8);M.parts.push(p)}M.ready=true}
  while(M.parts.length<tgt&&q++<3)M.parts.push(spawn(yS));q=0;
  while(M.parts.length>tgt&&q++<3)M.parts.splice(Math.floor(Math.random()*M.parts.length),1);
  var lo=BX+3,hi=BX+BW-3,top=yS+3,bot=FY-4;
  for(i=0;i<M.parts.length;i++){p=M.parts[i];
   p.vx+=(Math.random()-.5)*160*dt;p.vy+=(Math.random()-.5)*160*dt;
   p.vx*=1-2*dt;p.vy*=1-2*dt;p.vx=Math.max(-26,Math.min(26,p.vx));p.vy=Math.max(-26,Math.min(26,p.vy));
   p.x+=p.vx*dt;p.y+=p.vy*dt;
   if(p.x<lo){p.x=lo;p.vx=Math.abs(p.vx)}if(p.x>hi){p.x=hi;p.vx=-Math.abs(p.vx)}
   if(p.y<top){p.y=top;p.vy=Math.abs(p.vy)}if(p.y>bot){p.y=bot;p.vy=-Math.abs(p.vy)}}}
 function draw(P){
  var i,nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  var s=SOL[P.sol],c=conc(P.m,M.V,P.sol),yS=FY-M.V*PXML,fr=Math.min(1,c.M/s.ref);
  /* ===== المشهد: كأس زجاجية مدرّجة ===== */
  box(8,34,236,254);
  QT('m = '+f1(P.m)+' g',152,50,'#fde68a',9);QT(L('كتلة المذاب','Solute mass'),98,50,'#94a3b8',8);
  var al=s.clr?(.1+.78*fr):(.08+.3*fr);
  cx.fillStyle='rgba('+s.rgb+','+al.toFixed(3)+')';cx.fillRect(BX,yS,BW,FY-yS);
  cx.strokeStyle='rgba(125,211,252,.7)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(BX,yS);cx.lineTo(BX+BW,yS);cx.stroke();
  /* راسب المذاب غير الذائب */
  if(c.sat){var ph2=Math.min(30,5+c.exc*1.1);cx.fillStyle=s.pc;cx.beginPath();cx.moveTo(BX+8,FY);cx.lineTo(BX+BW*.32,FY-ph2*.7);cx.lineTo(BX+BW*.5,FY-ph2);cx.lineTo(BX+BW*.7,FY-ph2*.6);cx.lineTo(BX+BW-8,FY);cx.closePath();cx.fill()}
  cx.fillStyle=s.pc;cx.beginPath();
  for(i=0;i<M.parts.length;i++){cx.moveTo(M.parts[i].x+2.1,M.parts[i].y);cx.arc(M.parts[i].x,M.parts[i].y,2.1,0,7)}cx.fill();cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=.8;cx.stroke();
  cx.strokeStyle='#cbd5e1';cx.lineWidth=2;cx.beginPath();cx.moveTo(BX-3,72);cx.lineTo(BX-3,FY+3);cx.lineTo(BX+BW+3,FY+3);cx.lineTo(BX+BW+3,72);cx.stroke();
  for(i=1;i<=10;i++){var ty=FY-i*100*PXML;seg(BX-3,ty,BX+(i%2?5:10),ty,'#94a3b8',1);if(i%2===0)QT(String(i*100),BX-8,ty+2.5,'#94a3b8',7,'right')}
  QT('mL',BX-8,76,'#94a3b8',7,'right');
  /* مؤشر مستوى الحجم الحالي */
  cx.fillStyle='#f43f5e';cx.beginPath();cx.moveTo(BX+BW+4,yS);cx.lineTo(BX+BW+12,yS-4);cx.lineTo(BX+BW+12,yS+4);cx.closePath();cx.fill();
  QT(f0(M.V),BX+BW+14,yS-6,'#f43f5e',8,'left');
  if(!s.clr)QT(L('المحلول عديم اللون — الظل الخفيف يمثّل التركيز','Colourless solution — the faint tint shows concentration'),126,271,'#64748b',7);
  dot(70,282,s.pc,2.6);QT('= '+UN+' mol',78,285,s.pc,7.5,'left');QT(L('(كل نقطة جسيم مذاب)','(1 dot = 1 particle)'),180,285,'#64748b',7,'left');
  if(c.sat){QT(L('ترسّب','Undissolved'),BX+BW/2+16,FY-40,'#fbbf24',8);QT(f1(c.exc)+' g',BX+BW/2-22,FY-40,'#fbbf24',8)}
  /* ===== القراءات ===== */
  box(252,34,382,92);var cxr=443,Vl=M.V/1000;
  QT(L(s.n,s.e)+'  ·  Mr = '+f2(s.mr)+' g/mol',cxr,48,'#e2e8f0',8.5);
  QT('n = m ÷ Mr = '+f1(P.m)+' ÷ '+f2(s.mr)+' = '+f3(c.n)+' mol',cxr,62,'#67e8f9',8.5);
  QT('V = '+f0(M.V)+' mL = '+f3(Vl)+' L',cxr,76,'#e2e8f0',8.5);
  QT('M = n ÷ V = '+f3(c.nd)+' ÷ '+f3(Vl)+' = '+f3(c.M)+' mol/L',cxr,93,'#fde68a',10);
  QT(c.sat?L('المحلول مشبع: الذائب '+f3(c.nd)+' mol والباقي يترسب','Saturated: '+f3(c.nd)+' mol dissolved, the rest settles'):(c.n>0?L('M × V = n ثابت: زيادة الماء تخفّف المحلول','M × V = n is constant: adding water dilutes'):L('أضف مذابًا لترى التركيز','Add solute to see the concentration')),cxr,111,c.sat?'#fbbf24':'#86efac',8);
  /* ===== الرسم: M مقابل V (التخفيف) ===== */
  box(252,130,382,100);QT(L('M مقابل V — المولات ثابتة، التخفيف يقلل التركيز','M vs V — fixed moles: dilution lowers concentration'),260,142,'#cbd5e1',8,'left');
  var gx0=292,gx1=622,gy0=212,gy1=154,k,ymx=nice(Math.max(.05,conc(P.m,VMIN,P.sol).M*1.1)),px,py;
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  QT('0',gx0-4,gy0+3,'#64748b',7,'right');QT(String(ymx),gx0-4,gy1+4,'#64748b',7,'right');QT('M',gx0+8,gy1-1,'#fde047',7.5);
  for(k=VMIN;k<=VMX;k+=200)QT(String(k),gx0+(k-VMIN)/(VMX-VMIN)*(gx1-gx0),gy0+11,'#64748b',7);
  QT('V (mL)',gx1-2,gy0+22,'#64748b',7.5,'right');
  cx.strokeStyle='#22d3ee';cx.lineWidth=1.7;cx.beginPath();
  for(k=VMIN;k<=VMX;k+=10){px=gx0+(k-VMIN)/(VMX-VMIN)*(gx1-gx0);py=gy0-Math.min(1,conc(P.m,k,P.sol).M/ymx)*(gy0-gy1);if(k>VMIN)cx.lineTo(px,py);else cx.moveTo(px,py)}cx.stroke();
  px=gx0+(M.V-VMIN)/(VMX-VMIN)*(gx1-gx0);py=gy0-Math.min(1,c.M/ymx)*(gy0-gy1);
  seg(px,py,px,gy0,'#64748b',1,[3,3]);seg(gx0,py,px,py,'#64748b',1,[3,3]);dot(px,py,'#fde047',4);
  /* ===== جدول القياسات ===== */
  box(252,234,382,82);var cxs=[290,360,432,508,590],hd=['m (g)','n (mol)','V (mL)','M (mol/L)',L('المذاب','Solute')],ab=['CuSO₄','KMnO₄','NaCl','NaOH'];
  for(i=0;i<5;i++)QT(hd[i],cxs[i],248,'#7dd3fc',7.5);seg(258,252,628,252,'#243449',1);
  for(i=0;i<M.rows.length;i++){var o=M.rows[i],y2=265+i*12;QT(f1(o.m),cxs[0],y2,'#e2e8f0',8.5);QT(f3(o.n),cxs[1],y2,'#67e8f9',8.5);QT(f0(o.V),cxs[2],y2,'#e2e8f0',8.5);QT(f3(o.M),cxs[3],y2,'#fde68a',8.5);QT(ab[o.sol],cxs[4],y2,'#94a3b8',8)}
  if(!M.rows.length)QT(L('تُسجَّل القراءة تلقائيًا بعد ثبات المتغيرات 3 ثوانٍ','A row is logged after 3 s without changes'),443,282,'#64748b',8);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('sol','المذاب: 0 CuSO₄ · 1 KMnO₄ · 2 NaCl · 3 NaOH',0,3,1,0,'Solute: 0 CuSO₄ · 1 KMnO₄ · 2 NaCl · 3 NaOH'),H.ctl('m','كتلة المذاب m (g)',0,30,.5,16,'Solute mass m (g)'),
    H.ctl('V','حجم المحلول V (mL)',VMIN,VMX,50,500,'Solution volume V (mL)')],
  f:__yqL("b36cf0725c",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get SOL(){return SOL},set SOL(_v_){SOL=_v_},get conc(){return conc},set conc(_v_){conc=_v_},get L(){return L},set L(_v_){L=_v_},get M(){return M},set M(_v_){M=_v_},get advance(){return advance},set advance(_v_){advance=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['المولارية =','عدد المولات ÷ حجم المحلول (لتر)','الكتلة ÷ الحجم','حجم المحلول ÷ عدد المولات'],
  ['عند تخفيف محلول بإضافة ماء يصبح تركيزه:','أقل','أكبر','نفسه'],
  ['عند إذابة 0.2 mol من مادة في 500 mL من المحلول تكون المولارية:','0.4 M','0.1 M','0.2 M'],
  ['عند مضاعفة عدد مولات المذاب مع ثبات حجم المحلول فإن المولارية:','تتضاعف','تصبح نصفها','لا تتغير'],
  ['عند مضاعفة حجم المحلول بإضافة ماء مع ثبات مولات المذاب فإن المولارية:','تصبح نصفها','تتضاعف','لا تتغير'],
  ['عدد مولات 11.7 g من NaCl (Mr = 58.44) يساوي تقريبًا:','0.2 mol','0.5 mol','2 mol'],
  ['علاقة التخفيف الصحيحة هي:','M₁V₁ = M₂V₂','M₁M₂ = V₁V₂','M₁/V₁ = M₂·V₂'],
  ['عند إضافة مذاب إلى محلول مشبع فإن الفائض:','يترسب ولا يزيد التركيز','يذوب ويزيد التركيز','يختفي']];
 H.hook(KEY,M,'YQ_JL_MLR');
 S[KEY].__jl=1;
})();

/* ===== الجولة العشرون (25 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بنسخ من تصميمنا =====
   P11 G9-CHM-09 مقياس pH (JavaLab) · P12 G8-CHM-02 بناء الذرة (three.js)
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_PHS=false أو YQ_3D_ATOM8=false يعيدان المدخل القديم عند التحميل */

/* ================= P11) G9-CHM-09: مقياس pH — مسبار في محاليل، جسيمات H₃O⁺ وOH⁻، مقياس لوغاريتمي، أثر التخفيف ================= */
(function(){
 if(typeof S==='undefined'||S.jlphs||window.YQ_JL_PHS===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlphs';
 window.YQ_JL_PHS=true;
 H.later('phs',KEY,{sol:1,dil:0},'YQ_JL_PHS');
 var KW=1e-14;
 /* المحاليل: pH الأصلي، النوع: s قوي (كل عشرة أضعاف تخفيف = وحدة pH) · w ضعيف (نصف وحدة) · b منظّم أو ماء (لا يتغير) */
 var SOL=[
  {n:'عصارة المعدة',e:'Stomach acid',a:'معدة',b:'Stomach',ph:1.5,t:'s'},
  {n:'عصير الليمون',e:'Lemon juice',a:'ليمون',b:'Lemon',ph:2.2,t:'w'},
  {n:'الخل',e:'Vinegar',a:'خل',b:'Vinegar',ph:2.9,t:'w'},
  {n:'عصير البرتقال',e:'Orange juice',a:'برتقال',b:'Orange',ph:3.5,t:'w'},
  {n:'القهوة',e:'Coffee',a:'قهوة',b:'Coffee',ph:5.0,t:'w'},
  {n:'الحليب',e:'Milk',a:'حليب',b:'Milk',ph:6.5,t:'w'},
  {n:'الماء النقي',e:'Pure water',a:'ماء',b:'Water',ph:7.0,t:'b'},
  {n:'الدم',e:'Blood',a:'دم',b:'Blood',ph:7.4,t:'b'},
  {n:'محلول صودا الخبز',e:'Baking soda solution',a:'صودا',b:'Soda',ph:8.3,t:'w'},
  {n:'محلول الصابون',e:'Soap solution',a:'صابون',b:'Soap',ph:10.0,t:'w'},
  {n:'النشادر المنزلي',e:'Household ammonia',a:'نشادر',b:'Ammonia',ph:11.5,t:'w'},
  {n:'منظّف المجاري',e:'Drain cleaner',a:'منظف',b:'Drain',ph:13.5,t:'s'}];
 var M={t:0,paused:false,step:0,last:null,parts:[],rows:[],key:'',still:0,logged:'',dip:0,sel:-1,reset:function(){M.t=0;M.rows=[];M.key='';M.still=0;M.logged='';M.paused=false;M.last=null;M.parts=[];M.dip=0;M.sel=-1}};
 var SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
 function sup(n){var s=String(n),o='',i;for(i=0;i<s.length;i++)o+=SUP[s.charAt(i)]||s.charAt(i);return o}
 function f1(x){return x.toFixed(1)}function f2(x){return x.toFixed(2)}
 function sci(x){if(!(x>0))return '0';var e=Math.floor(Math.log(x)/Math.LN10+1e-9),m=x/Math.pow(10,e);if(m>=9.995){m=1;e++}return m.toFixed(1)+'×10'+sup(e)}
 function ph(v){return{sol:Math.max(0,Math.min(SOL.length-1,Math.round(+v.sol))),dil:Math.max(0,Math.min(5,+v.dil))}}
 /* النموذج: صافي الحمض/القاعدة يتخفف، ثم يُحلّ التوازن مع تأين الماء x − Kw/x = c */
 function chem(i,k){
  var s=SOL[i],H0,OH0,c,Hh,OH;
  if(s.t==='b'){Hh=Math.pow(10,-s.ph);OH=KW/Hh}
  else{var f=s.t==='s'?1:.5,dk=Math.pow(10,-f*k);
   if(s.ph<7){H0=Math.pow(10,-s.ph);OH0=KW/H0;c=(H0-OH0)*dk;Hh=(c+Math.sqrt(c*c+4*KW))/2;OH=KW/Hh}
   else{OH0=Math.pow(10,-(14-s.ph));H0=KW/OH0;c=(OH0-H0)*dk;OH=(c+Math.sqrt(c*c+4*KW))/2;Hh=KW/OH}}
  var p=-Math.log(Hh)/Math.LN10,po=-Math.log(OH)/Math.LN10;
  return{H:Hh,OH:OH,pH:p,pOH:po}}
 var STOPS=[[0,[239,68,68]],[2,[249,115,22]],[4,[250,204,21]],[6,[163,230,53]],[7,[34,197,94]],[8,[20,184,166]],[10,[59,130,246]],[12,[99,102,241]],[14,[124,58,237]]];
 function pcol(p,a){p=Math.max(0,Math.min(14,p));var i=0;while(i<STOPS.length-2&&p>STOPS[i+1][0])i++;var s0=STOPS[i],s1=STOPS[i+1],t=(p-s0[0])/(s1[0]-s0[0]),c=[0,1,2].map(function(j){return Math.round(s0[1][j]+(s1[1][j]-s0[1][j])*t)});return a==null?'rgb('+c.join(',')+')':'rgba('+c.join(',')+','+a+')'}
 function cls(p){return p<6.95?L('حمضي','Acidic'):p>7.05?L('قاعدي','Basic'):L('متعادل','Neutral')}
 function ccol(p){return p<6.95?'#fca5a5':p>7.05?'#93c5fd':'#86efac'}
 var BX=44,BW=156,FY=280,YS=150;
 function cnt(c){return Math.max(0,Math.min(60,Math.round(4*(Math.log(c)/Math.LN10+14))))}
 function spawn(kind){return{k:kind,x:BX+5+Math.random()*(BW-10),y:YS+5+Math.random()*(FY-YS-12),vx:0,vy:0}}
 function advance(C,dt){
  var tn=[cnt(C.H),cnt(C.OH)],kd=['H','O'],q,i,have;
  for(q=0;q<2;q++){have=0;for(i=0;i<M.parts.length;i++)if(M.parts[i].k===kd[q])have++;
   var guard=0;while(have<tn[q]&&guard++<4){M.parts.push(spawn(kd[q]));have++}
   guard=0;while(have>tn[q]&&guard++<4){for(i=M.parts.length-1;i>=0;i--)if(M.parts[i].k===kd[q]){M.parts.splice(i,1);have--;break}}}
  var lo=BX+4,hi=BX+BW-4,top=YS+4,bot=FY-5,p;
  for(i=0;i<M.parts.length;i++){p=M.parts[i];
   p.vx+=(Math.random()-.5)*200*dt;p.vy+=(Math.random()-.5)*200*dt;p.vx*=1-2*dt;p.vy*=1-2*dt;
   p.vx=Math.max(-30,Math.min(30,p.vx));p.vy=Math.max(-30,Math.min(30,p.vy));p.x+=p.vx*dt;p.y+=p.vy*dt;
   if(p.x<lo){p.x=lo;p.vx=Math.abs(p.vx)}if(p.x>hi){p.x=hi;p.vx=-Math.abs(p.vx)}
   if(p.y<top){p.y=top;p.vy=Math.abs(p.vy)}if(p.y>bot){p.y=bot;p.vy=-Math.abs(p.vy)}}}
 function draw(P,C){
  var i,nm=cx.__noMat,s=SOL[P.sol];cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  /* ===== المشهد: كأس ومسبار pH ===== */
  box(8,34,236,282);
  QT(L(s.n,s.e),126,49,'#e2e8f0',9.5);
  cx.fillStyle=pcol(C.pH,.62);cx.fillRect(BX,YS,BW,FY-YS);
  cx.strokeStyle='rgba(125,211,252,.7)';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(BX,YS);cx.lineTo(BX+BW,YS);cx.stroke();
  var kinds=['H','O'],cl=['#fb7185','#60a5fa'],q,pp;
  for(q=0;q<2;q++){cx.fillStyle=cl[q];cx.beginPath();
   for(i=0;i<M.parts.length;i++){pp=M.parts[i];if(pp.k!==kinds[q])continue;cx.moveTo(pp.x+2.8,pp.y);cx.arc(pp.x,pp.y,2.8,0,7)}
   cx.fill();cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=.7;cx.stroke()}
  cx.strokeStyle='#cbd5e1';cx.lineWidth=2;cx.beginPath();cx.moveTo(BX-3,100);cx.lineTo(BX-3,FY+3);cx.lineTo(BX+BW+3,FY+3);cx.lineTo(BX+BW+3,100);cx.stroke();
  for(i=1;i<=6;i++){var ty=FY-i*22;seg(BX-3,ty,BX+(i%2?5:9),ty,'#94a3b8',1)}
  /* المسبار: يُرفع ثم يُغمر عند تغيير المحلول */
  var off=(1-M.dip)*64,px=BX+BW*.7;
  cx.fillStyle='#475569';cx.beginPath();cx.roundRect(px-5,112+off,10,104,3);cx.fill();
  cx.fillStyle='#cbd5e1';cx.beginPath();cx.roundRect(px-3,216+off,6,16,3);cx.fill();
  cx.fillStyle='#0f172a';cx.strokeStyle='#fde047';cx.lineWidth=1.4;cx.beginPath();cx.roundRect(px-26,76+off,52,26,5);cx.fill();cx.stroke();
  QT(M.dip>.85?'pH '+f2(C.pH):'pH ---',px,93+off,'#fde047',9.5);
  seg(px,102+off,px,112+off,'#475569',3);
  QT(L('مسبار pH','pH probe'),px,66+off,'#94a3b8',7.5);
  /* مفتاح الجسيمات */
  dot(34,298,cl[0],3);QT('H₃O⁺',42,301,'#fda4af',8,'left');dot(96,298,cl[1],3);QT('OH⁻',104,301,'#93c5fd',8,'left');
  QT(L('كل 4 جسيمات ≈ ×10 في التركيز (مقياس لوغاريتمي)','Every 4 particles ≈ ×10 concentration (log scale)'),126,311,'#64748b',6.5);
  QT(L('لون الكاشف العام','Universal indicator colour'),236,301,'#94a3b8',6.5,'right');
  if(P.dil>0)QT(L('مخفّف ×10','Diluted ×10')+sup(f1(P.dil).replace('.0','')),BX+BW/2,132,'#fbbf24',8);
  /* ===== القراءات ===== */
  box(252,34,382,82);var tx=262,cc=ccol(C.pH);
  QT(L(s.n,s.e)+'  ·  '+cls(C.pH),tx,48,cc,9,'left');
  QT('pH = −log[H₃O⁺] = '+f2(C.pH),tx,62,'#fde68a',9.5,'left');
  QT('[H₃O⁺] = '+sci(C.H)+' mol/L',tx,76,'#fda4af',8.5,'left');
  QT('[OH⁻] = '+sci(C.OH)+' mol/L',tx,90,'#93c5fd',8.5,'left');
  QT('pH + pOH = '+f2(C.pH)+' + '+f2(C.pOH)+' = '+f2(C.pH+C.pOH),tx,104,'#86efac',8.5,'left');
  QT('[H₃O⁺][OH⁻] = '+sci(C.H*C.OH),tx+232,104,'#94a3b8',8,'left');
  /* ===== مقياس pH الملوّن مع مواضع المحاليل ===== */
  box(252,120,382,58);var bx0=270,bx1=620,by0=146,by1=157,g=cx.createLinearGradient(bx0,0,bx1,0);
  for(i=0;i<STOPS.length;i++)g.addColorStop(STOPS[i][0]/14,'rgb('+STOPS[i][1].join(',')+')');
  QT(L('مقياس pH','pH scale'),262,133,'#cbd5e1',8,'left');
  cx.fillStyle=g;cx.beginPath();cx.roundRect(bx0,by0,bx1-bx0,by1-by0,3);cx.fill();
  for(i=0;i<SOL.length;i++){var sx=bx0+SOL[i].ph/14*(bx1-bx0);dot(sx,by0-4,i===P.sol?'#ffffff':'#64748b',i===P.sol?2.4:1.6)}
  for(i=0;i<=14;i+=2){var tx2=bx0+i/14*(bx1-bx0);seg(tx2,by1,tx2,by1+3,'#64748b',1);QT(String(i),tx2,by1+11,'#64748b',7)}
  var mx=bx0+Math.max(0,Math.min(14,C.pH))/14*(bx1-bx0);
  cx.fillStyle='#fff';cx.beginPath();cx.moveTo(mx,by1+1);cx.lineTo(mx-4,by1+8);cx.lineTo(mx+4,by1+8);cx.closePath();cx.fill();
  QT(L('حمضي','acidic'),bx0+120,133,'#fca5a5',7);QT(L('متعادل','neutral'),(bx0+bx1)/2,133,'#86efac',7);QT(L('قاعدي','basic'),bx1-40,133,'#93c5fd',7);
  /* ===== أعمدة التركيز بمقياس لوغاريتمي ===== */
  box(252,182,382,56);var lx0=310,lx1=616,lg=[Math.log(C.H)/Math.LN10,Math.log(C.OH)/Math.LN10],cn=['[H₃O⁺]','[OH⁻]'],ccn=['#fb7185','#60a5fa'];
  for(q=0;q<2;q++){var yy=192+q*18,len=Math.max(1,(lg[q]+14)/14*(lx1-lx0));QT(cn[q],300,yy+8,ccn[q],8.5,'right');
   cx.fillStyle='#1e293b';cx.fillRect(lx0,yy,lx1-lx0,10);cx.fillStyle=ccn[q];cx.fillRect(lx0,yy,len,10);
   QT(sci(q?C.OH:C.H),Math.min(lx1-26,lx0+len+30),yy+8,'#e2e8f0',7.5)}
  QT('10⁻¹⁴',lx0,234,'#64748b',7);QT('10⁻⁷',(lx0+lx1)/2,234,'#64748b',7);QT('1',lx1,234,'#64748b',7);
  /* ===== الرسم: pH مقابل التخفيف ===== */
  box(252,242,190,74);QT(L('pH مقابل التخفيف k (×10ᵏ)','pH vs dilution k (×10ᵏ)'),260,253,'#cbd5e1',7.5,'left');
  var gx0=278,gx1=434,gy0=306,gy1=260,k,gxx,gyy;
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);seg(gx0,gy0-7/14*(gy0-gy1),gx1,gy0-7/14*(gy0-gy1),'#334155',1,[3,3]);
  QT('0',gx0-4,gy0+3,'#64748b',6.5,'right');QT('14',gx0-4,gy1+3,'#64748b',6.5,'right');QT('7',gx0-4,gy0-7/14*(gy0-gy1)+3,'#64748b',6.5,'right');
  for(k=0;k<=5;k++)QT(String(k),gx0+k/5*(gx1-gx0),gy0+8,'#64748b',6.5);
  cx.strokeStyle='#22d3ee';cx.lineWidth=1.6;cx.beginPath();
  for(k=0;k<=5.001;k+=.1){gxx=gx0+k/5*(gx1-gx0);gyy=gy0-chem(P.sol,k).pH/14*(gy0-gy1);if(k>0)cx.lineTo(gxx,gyy);else cx.moveTo(gxx,gyy)}cx.stroke();
  gxx=gx0+P.dil/5*(gx1-gx0);gyy=gy0-C.pH/14*(gy0-gy1);seg(gxx,gyy,gxx,gy0,'#64748b',1,[3,3]);dot(gxx,gyy,'#fde047',3.6);
  /* ===== جدول القياسات ===== */
  box(446,242,188,74);var cxs=[458,516,550,598],hd=[L('المحلول','Solution'),'k','pH','[H₃O⁺]'];
  for(i=0;i<4;i++)QT(hd[i],cxs[i],254,'#7dd3fc',7,i?'center':'left');seg(452,258,628,258,'#243449',1);
  for(i=0;i<M.rows.length;i++){var o=M.rows[i],y2=270+i*11;QT(L(SOL[o.sol].a,SOL[o.sol].b),cxs[0],y2,'#e2e8f0',7.5,'left');QT(f1(o.k).replace('.0',''),cxs[1],y2,'#e2e8f0',7.5);QT(f2(o.pH),cxs[2],y2,'#fde68a',7.5);QT(sci(o.H),cxs[3],y2,'#fda4af',7)}
  if(!M.rows.length)QT(L('تُسجَّل القراءة بعد ثبات المتغيرات 3 ثوانٍ','A row is logged after 3 s without changes'),540,286,'#64748b',7);
  H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('sol','المحلول: 0 معدة · 1 ليمون · 2 خل · 3 برتقال · 4 قهوة · 5 حليب · 6 ماء · 7 دم · 8 صودا · 9 صابون · 10 نشادر · 11 منظف مجارٍ',0,11,1,1,'Solution: 0 stomach · 1 lemon · 2 vinegar · 3 orange · 4 coffee · 5 milk · 6 water · 7 blood · 8 baking soda · 9 soap · 10 ammonia · 11 drain cleaner'),
    H.ctl('dil','التخفيف بالماء k (تخفيف ×10ᵏ)',0,5,.5,0,'Dilution with water k (×10ᵏ dilution)')],
  f:__yqL("292eb41e3a",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get chem(){return chem},set chem(_v_){chem=_v_},get SOL(){return SOL},set SOL(_v_){SOL=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get sci(){return sci},set sci(_v_){sci=_v_},get M(){return M},set M(_v_){M=_v_},get advance(){return advance},set advance(_v_){advance=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['محلول pH له يساوي 3 يكون:','حمضيًا','قاعديًا','متعادلًا'],
  ['pH الماء النقي عند 25°C يساوي:','7','0','14'],
  ['إذا انخفض pH محلول من 5 إلى 3 فإن [H₃O⁺] فيه:','تزداد 100 مرة','تزداد مرتين','تقل 100 مرة'],
  ['العلاقة الصحيحة عند 25°C هي:','pH + pOH = 14','pH − pOH = 14','pH × pOH = 14'],
  ['المحلول الذي فيه [OH⁻] أكبر من [H₃O⁺] يكون:','قاعديًا','حمضيًا','متعادلًا'],
  ['عند تخفيف حمض قوي بالماء يصبح pH:','أكبر (يقترب من 7)','أقل','ثابتًا دائمًا'],
  ['حاصل الضرب [H₃O⁺][OH⁻] عند 25°C يساوي:','10⁻¹⁴','10⁻⁷','1'],
  ['إذا كان [H₃O⁺] = 10⁻⁴ mol/L فإن pH يساوي:','4','10','−4']];
 H.hook(KEY,M,'YQ_JL_PHS');
 S[KEY].__jl=1;
})();

/* ================= P12) G8-CHM-02: بناء الذرة — نواة وأغلفة إلكترونية بمشهد three.js ================= */
(function(){
 if(typeof S==='undefined'||S.x3_atom8||window.YQ_3D_ATOM8===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='x3_atom8';
 window.YQ_3D_ATOM8=true; /* false قبل التحميل يعيد إطار فيت القديم */
 H.later('atm',KEY,{p:6,n:6,e:6},'YQ_3D_ATOM8');
 var D={T:null,loading:0,fail:0,r:null,last:0,ds:16,key:''},M={t:0};
 /* العناصر العشرون الأولى: الرمز، الاسم، الاسم بالإنجليزية، العدد الكتلي للنظير الأشيع */
 var EL=[['H','هيدروجين','Hydrogen',1],['He','هيليوم','Helium',4],['Li','ليثيوم','Lithium',7],['Be','بيريليوم','Beryllium',9],['B','بورون','Boron',11],['C','كربون','Carbon',12],
  ['N','نيتروجين','Nitrogen',14],['O','أكسجين','Oxygen',16],['F','فلور','Fluorine',19],['Ne','نيون','Neon',20],['Na','صوديوم','Sodium',23],['Mg','مغنيسيوم','Magnesium',24],
  ['Al','ألومنيوم','Aluminium',27],['Si','سيليكون','Silicon',28],['P','فسفور','Phosphorus',31],['S','كبريت','Sulfur',32],['Cl','كلور','Chlorine',35],['Ar','أرغون','Argon',40],
  ['K','بوتاسيوم','Potassium',39],['Ca','كالسيوم','Calcium',40]];
 var CAP=[2,8,8,2],RAD=[2.6,3.7,4.8,5.9],TILT=[[.35,0,0],[-.55,.9,0],[.8,-.5,0],[.15,1.4,0]];
 function cfg(e){var o=[],i,r=e;for(i=0;i<4;i++){var q=Math.min(CAP[i],r);o.push(q);r-=q}return o}
 function ph(v){return{p:Math.max(1,Math.min(20,Math.round(+v.p))),n:Math.max(0,Math.min(24,Math.round(+v.n))),e:Math.max(0,Math.min(20,Math.round(+v.e)))}}
 var SUPS={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
 function sup(n){var s=String(n),o='',i;for(i=0;i<s.length;i++)o+=SUPS[s.charAt(i)]||s.charAt(i);return o}
 function ionTxt(q){return q===0?'':(Math.abs(q)>1?sup(Math.abs(q)):'')+(q>0?'⁺':'⁻')}
 function isMine(){try{return typeof cur!=='undefined'&&cur&&cur[3]===KEY}catch(e){return false}}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;
  try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D atom',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc)D.sc.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material){if(q.material.map)q.material.map.dispose();q.material.dispose()}});if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=null;D.key=''}
 setInterval(function(){if(D.r&&(!isMine()||performance.now()-D.last>8000))kill()},3000);
 function glowTex(T,c0,c1){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,c0);gr.addColorStop(.35,c1);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 function init(T){
  var mob=/Mobi|Android/i.test(navigator.userAgent),k=Math.min(window.devicePixelRatio||1,mob?1.5:2),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(Math.round(640*k*1.1),Math.round(320*k*1.1),false);D.pr=Math.round(640*k*1.1)/640;
  var sc=D.sc=new T.Scene();sc.background=new T.Color(0x01030d);
  var i,sp=[];for(i=0;i<260;i++){var a=Math.sin(i*78.233)*43758.5453;a=(a-Math.floor(a))*6.283;var z=Math.sin(i*39.346)*43758.5453;z=(z-Math.floor(z))*2-1;var q=Math.sqrt(1-z*z);sp.push(60*q*Math.cos(a),60*z,60*q*Math.sin(a))}
  var sgm=new T.BufferGeometry();sgm.setAttribute('position',new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(sgm,new T.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,transparent:true,opacity:.5})));
  var W=D.w=new T.Group();sc.add(W);
  sc.add(new T.AmbientLight(0xffffff,.55));var dl=new T.DirectionalLight(0xffffff,2.1);dl.position.set(4,7,6);sc.add(dl);var bl=new T.PointLight(0xfff0d0,2.2,0,0);W.add(bl);
  /* النواة: أحجام مشتركة، بروتونات حمراء ونيوترونات رمادية */
  var sg=new T.SphereGeometry(1,22,16),pm=new T.MeshStandardMaterial({color:0xef4444,emissive:0x3b0a0a,roughness:.32,metalness:.05}),nmat=new T.MeshStandardMaterial({color:0xcbd5e1,emissive:0x1b2230,roughness:.45,metalness:.05});
  D.nuc=[];for(i=0;i<46;i++){var m=new T.Mesh(sg,i%2?nmat:pm);m.visible=false;W.add(m);D.nuc.push(m)}D.pm=pm;D.nm=nmat;
  D.halo=new T.Sprite(new T.SpriteMaterial({map:glowTex(T,'rgba(255,255,255,.55)','rgba(255,255,255,.12)'),depthWrite:false,transparent:true,blending:T.AdditiveBlending,color:0x86efac}));W.add(D.halo);
  /* الأغلفة والإلكترونات */
  D.ring=[];D.rg=[];
  for(i=0;i<4;i++){var pts=[],j;for(j=0;j<=96;j++){var an=j/96*Math.PI*2;pts.push(new T.Vector3(Math.cos(an)*RAD[i],0,Math.sin(an)*RAD[i]))}
   var g=new T.Group();g.rotation.set(TILT[i][0],TILT[i][1],TILT[i][2]);W.add(g);D.rg.push(g);
   var ln=new T.LineLoop(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x38bdf8,transparent:true,opacity:.5}));g.add(ln);D.ring.push(ln)}
  var eg=new T.SphereGeometry(.22,16,12),em=new T.MeshStandardMaterial({color:0x38bdf8,emissive:0x0b5a86,roughness:.25,metalness:.1});
  D.el=[];D.eh=[];for(i=0;i<20;i++){var e=new T.Mesh(eg,em);e.visible=false;W.add(e);D.el.push(e);var h=new T.Sprite(new T.SpriteMaterial({map:glowTex(T,'rgba(186,230,253,.9)','rgba(56,189,248,.28)'),depthWrite:false,transparent:true,blending:T.AdditiveBlending}));h.scale.set(.95,.95,1);h.visible=false;W.add(h);D.eh.push(h)}
  D.cam=new T.PerspectiveCamera(24,2,.1,300);D.r=r}
 /* ترتيب النواة: بروتونات ونيوترونات موزّعة بالتساوي على كرة فيبوناتشي */
 function layNuc(P){
  var A=P.p+P.n,i,R=A<=1?0:A===2?.36:.36*Math.pow(A,1/3)*1.02,pc=0,rs=.33;
  for(i=0;i<D.nuc.length;i++){var m=D.nuc[i];if(i>=A){m.visible=false;continue}
   var isP=Math.floor((i+1)*P.p/A)>Math.floor(i*P.p/A),x,y,z;
   if(A===1){x=y=z=0}else if(A===2){x=i?R:-R;y=z=0}else{var yy=1-(i+.5)/A*2,rr=Math.sqrt(Math.max(0,1-yy*yy)),th=i*2.399963;x=Math.cos(th)*rr*R;y=yy*R;z=Math.sin(th)*rr*R}
   m.material=isP?D.pm:D.nm;m.position.set(x,y,z);m.scale.set(rs,rs,rs);m.visible=true;if(isP)pc++}
  D.nr=Math.max(.5,R+rs)}
 function draw3(P,t,dt){
  var c=cfg(P.e),q=P.p-P.e,key=P.p+'|'+P.n,i,j;
  if(D.key!==key){D.key=key;layNuc(P)}
  var outer=1;for(i=0;i<4;i++)if(c[i]>0)outer=i+1;
  var rmax=Math.max(RAD[outer-1],D.nr+1.2),tds=(rmax*1.12+.5)/(Math.tan(12*Math.PI/180))*.93;
  D.ds+=(tds-D.ds)*Math.min(1,dt*3+.001);
  var zm=Math.max(.6,Math.min(2.2,Q3.zoom||1)),DS=D.ds/zm,yaw=Q3.yaw,pt=Math.max(.12,Math.min(1.45,Q3.pitch));
  var hc=q===0?0x86efac:q>0?0xf87171:0x60a5fa;D.halo.material.color.setHex(hc);var hs=Math.max(2.4,D.nr*2.6);D.halo.scale.set(hs,hs,1);
  var k=0,sh;
  for(sh=0;sh<4;sh++){
   D.ring[sh].visible=c[sh]>0;D.ring[sh].material.opacity=sh===outer-1?.95:.38;D.ring[sh].material.color.setHex(sh===outer-1?0x7dd3fc:0x38bdf8);
   var cn=c[sh],w=1.7/(sh+1)*(sh<1?1.2:1);
   for(j=0;j<cn;j++){var a=j/cn*Math.PI*2+t*w+sh*.7,v=new D.T.Vector3(Math.cos(a)*RAD[sh],0,Math.sin(a)*RAD[sh]);v.applyEuler(D.rg[sh].rotation);
    D.el[k].position.copy(v);D.el[k].visible=true;D.eh[k].position.copy(v);D.eh[k].visible=true;k++}}
  for(;k<20;k++){D.el[k].visible=false;D.eh[k].visible=false}
  D.w.rotation.y=yaw;D.cam.position.set(0,Math.sin(pt)*DS,Math.cos(pt)*DS);D.cam.lookAt(0,0,0);
  D.cam.setViewOffset(640,320,320-226,160-170,640,320);D.cam.updateMatrixWorld();D.cam.updateProjectionMatrix();D.w.updateMatrixWorld();
  D.r.setViewport(0,0,D.r.domElement.width,D.r.domElement.height);D.r.render(D.sc,D.cam)}
 function prj(x,y,z){var v=new D.T.Vector3(x,y,z);D.w.localToWorld(v);v.project(D.cam);return[(v.x+1)/2*640,(1-v.y)/2*320]}
 /* الرسم القديم المسطّح: يُستعمل إذا تعذّر WebGL */
 function draw2(P,t){
  var c=cfg(P.e),i,cx0=226,cy0=172,total=P.p+P.n,rad=Math.min(11,70/Math.sqrt(Math.max(total,1)));
  cx.strokeStyle='#3b617a';cx.lineWidth=1.4;
  for(i=0;i<4;i++){if(c[i]<=0)continue;var r=30+i*30;cx.beginPath();cx.ellipse(cx0,cy0,r,r*.8,0,0,7);cx.stroke();
   for(var j=0;j<c[i];j++){var a=j/c[i]*Math.PI*2+t*(1.4/(i+1));dot(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r*.8,'#38bdf8',4.5)}}
  for(i=0;i<total;i++){var an=i*2.399,rr=rad*Math.sqrt(i),isP=Math.floor((i+1)*P.p/total)>Math.floor(i*P.p/total);dot(cx0+Math.cos(an)*rr,cy0+Math.sin(an)*rr*.9,isP?'#ef4444':'#94a3b8',rad*.9)}}
 function panels(P,e0,q){
  var c=cfg(P.e),A=P.p+P.n,s=EL[P.p-1],i,ion=q===0?L('ذرة متعادلة','Neutral atom'):q>0?L('أيون موجب (كاتيون)','Positive ion (cation)'):L('أيون سالب (أنيون)','Negative ion (anion)'),
   cc=q===0?'#86efac':q>0?'#fca5a5':'#93c5fd';
  /* بطاقة العنصر */
  box(452,34,182,86);cx.fillStyle='#111c30';cx.strokeStyle='#38bdf8';cx.lineWidth=1.4;cx.beginPath();cx.roundRect(460,42,64,70,6);cx.fill();cx.stroke();
  QT(String(P.p),468,55,'#fca5a5',9,'left');QT(String(A),516,55,'#cbd5e1',8.5,'right');QT(s[0],492,88,'#f8fafc',26);
  QT(L(s[1],s[2]),492,106,'#7dd3fc',8);
  QT('Z = '+P.p,534,58,'#fca5a5',9,'left');QT('A = '+A,534,74,'#cbd5e1',9,'left');QT('N = '+P.n,534,90,'#94a3b8',8.5,'left');
  QT(L(s[1],s[2])+'-'+A,534,106,A===s[3]?'#86efac':'#fbbf24',8,'left');
  /* الشحنة */
  box(452,124,182,62);
  QT(L('الشحنة','Charge')+' = p − e = '+P.p+' − '+P.e+' = '+(q>0?'+':'')+q,462,138,cc,8.5,'left');
  QT(ion,462,152,cc,8.5,'left');
  QT(L('الرمز','Symbol')+':  \u202A'+s[0]+ionTxt(q)+'\u202C',462,168,'#e2e8f0',9,'left');
  QT(A===s[3]?L('نظير شائع','Common isotope'):L('نظير غير شائع','Uncommon isotope'),462,181,A===s[3]?'#86efac':'#fbbf24',7.5,'left');
  /* الأغلفة */
  box(452,190,182,126);
  QT(L('التوزيع الإلكتروني','Electron configuration')+':',462,204,'#7dd3fc',8,'left');
  var ct=[],oc=0;for(i=0;i<4;i++)if(c[i]>0){ct.push(c[i]);oc=c[i]}
  QT(ct.length?ct.join(' , '):'—',620,204,'#fde68a',9.5,'right');
  for(i=0;i<4;i++){var y=218+i*15,fr=c[i]/CAP[i];QT('n='+(i+1),462,y+7,'#94a3b8',7.5,'left');
   cx.fillStyle='#1e293b';cx.fillRect(490,y,110,9);cx.fillStyle=c[i]===CAP[i]?'#34d399':'#38bdf8';cx.fillRect(490,y,110*fr,9);QT(c[i]+'/'+CAP[i],620,y+8,'#e2e8f0',7.5,'right')}
  var last=0;for(i=0;i<4;i++)if(c[i]>0)last=i;
  QT(L('إلكترونات التكافؤ','Valence electrons')+' = '+(P.e?oc:0),462,288,'#fde68a',8.5,'left');
  QT(P.e===0?L('لا إلكترونات: نواة فقط','No electrons: bare nucleus'):oc===CAP[last]&&(last>0||P.e===2)?L('الغلاف الأخير ممتلئ: مستقر','Outer shell full: stable'):L('الغلاف الأخير غير ممتلئ','Outer shell not full'),462,302,'#94a3b8',7.5,'left')}
 S[KEY]={c:[H.ctl('p','عدد البروتونات Z',1,20,1,6,'Number of protons Z'),H.ctl('n','عدد النيوترونات N',0,24,1,6,'Number of neutrons N'),H.ctl('e','عدد الإلكترونات e',0,20,1,6,'Number of electrons e')],
  f:__yqL("5b11146008",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get EL(){return EL},set EL(_v_){EL=_v_},get cfg(){return cfg},set cfg(_v_){cfg=_v_},get L(){return L},set L(_v_){L=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get M(){return M},set M(_v_){M=_v_},get D(){return D},set D(_v_){D=_v_},get load(){return load},set load(_v_){load=_v_},get init(){return init},set init(_v_){init=_v_},get draw3(){return draw3},set draw3(_v_){draw3=_v_},get kill(){return kill},set kill(_v_){kill=_v_},get draw2(){return draw2},set draw2(_v_){draw2=_v_},get RAD(){return RAD},set RAD(_v_){RAD=_v_},get prj(){return prj},set prj(_v_){prj=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get dot(){return dot},set dot(_v_){dot=_v_},get panels(){return panels},set panels(_v_){panels=_v_}})};
 var BANK=[
  ['العدد الذري يساوي عدد:','البروتونات','النيوترونات','الإلكترونات فقط'],
  ['العدد الكتلي A يساوي:','عدد البروتونات + عدد النيوترونات','عدد البروتونات فقط','عدد الإلكترونات + النيوترونات'],
  ['ذرة فيها 6 بروتونات و6 إلكترونات تكون:','متعادلة','موجبة الشحنة','سالبة الشحنة'],
  ['عند فقد الذرة إلكترونًا واحدًا تصبح:','أيونًا موجبًا','أيونًا سالبًا','ذرة متعادلة'],
  ['تغيير عدد النيوترونات مع ثبات عدد البروتونات ينتج:','نظيرًا للعنصر نفسه','عنصرًا مختلفًا','أيونًا'],
  ['أقصى عدد من الإلكترونات في الغلاف الأول يساوي:','2','8','18'],
  ['ما عدد الإلكترونات في ذرة الصوديوم Na (Z = 11) المتعادلة؟','11','12','23'],
  ['التوزيع الإلكتروني لذرة الأكسجين (Z = 8) هو:','2 , 6','2 , 8','6 , 2']];
 S[KEY].__d3=1;
})();

/* ===== الجولة الحادية والعشرون (26 ديسمبر 2026): استبدال محاكاتي فيت المدمجتين بمحاكاة JavaLab من تصميمنا =====
   P13 G10-CHM-05 نماذج ذرة الهيدروجين · P14 G12-BIO-37 الانتخاب الطبيعي
   الإطار القديم (phet) يبقى في الكود: window.YQ_JL_HYD=false أو YQ_JL_NAT=false يعيدان المدخل القديم عند التحميل */


/* ===== أداة مشتركة لمشاهد three.js داخل اللوحة (تُرسم في عدسة خارج الشاشة ثم تُنسخ إلى اللوحة) ===== */
window.__h3=window.__h3||function(KEY,flag,build,update,R){
 var D={T:null,loading:0,fail:0,r:null,last:0,sc:null,cam:null},api={D:D};
 function mine(){try{return typeof cur!=='undefined'&&cur&&cur[3]===KEY}catch(e){return false}}
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D '+KEY,e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc)D.sc.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material){var ms=Array.isArray(q.material)?q.material:[q.material];ms.forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}});if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=null}
 setInterval(function(){if(D.r&&(!mine()||performance.now()-D.last>8000))kill()},3000);
 api.draw=function(P,t,dt){
  if(window[flag]===false||D.fail||document.hidden)return false;
  load();if(!D.T)return false;
  try{D.last=performance.now();
   if(!D.r){var T=D.T,mob=/Mobi|Android/i.test(navigator.userAgent),k=Math.min(window.devicePixelRatio||1,mob?1.5:2)*1.1,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
    r.setPixelRatio(1);r.setSize(Math.round(R[2]*k),Math.round(R[3]*k),false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
    D.r=r;D.sc=new T.Scene();D.cam=new T.PerspectiveCamera(38,R[2]/R[3],.1,600);build(D,T)}
   update(D,P,t,dt);D.r.render(D.sc,D.cam);cx.drawImage(D.r.domElement,R[0],R[1],R[2],R[3]);return true
  }catch(e){console.warn('3D fallback '+KEY,e);D.fail=1;kill();return false}};
 /* كاميرا مدارية يتحكم بها Q3 (سحب · عجلة · قرصة) */
 api.orbit=function(dist,tx,ty,tz,pmin){var pt=Math.max(pmin==null?.12:pmin,Math.min(1.45,Q3.pitch)),d=dist/Math.max(.6,Math.min(2.2,Q3.zoom||1));
  D.cam.position.set(tx+d*Math.cos(pt)*Math.sin(Q3.yaw),ty+d*Math.sin(pt),tz+d*Math.cos(pt)*Math.cos(Q3.yaw));D.cam.lookAt(tx,ty,tz)};
 return api};

/* ================= P13) G10-CHM-05: نماذج ذرة الهيدروجين — طومسون ورذرفورد وبور وشرودنجر مع الانتقالات والطيف ================= */
(function(){
 if(typeof S==='undefined'||S.jlhyd||window.YQ_JL_HYD===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlhyd';
 window.YQ_JL_HYD=true;
 H.later('hyd',KEY,{model:2,ni:3,nf:2},'YQ_JL_HYD');
 /* ثوابت حقيقية */
 var RY=13.606,HC=1239.84,A0=.529177,EV_HZ=2.417989e14,ELQ=1.602177e-19,EPS0=8.854188e-12,ME=9.10938e-31,CC=2.99792e8,RE=2.8179403e-15;
 var NAMES=['طومسون (الكعكة بالزبيب)','رذرفورد (النواة)','بور (مستويات الطاقة)','شرودنجر (سحابة الاحتمال)'],NAMEE=['Thomson (plum pudding)','Rutherford (nucleus)','Bohr (energy levels)','Schrödinger (probability cloud)'];
 var SER=[['','',''],['ليمان','Lyman','UV'],['بالمر','Balmer','vis'],['باشن','Paschen','IR'],['براكيت','Brackett','IR'],['فوند','Pfund','IR']];
 var TC=a0Collapse();
 /* زمن الانهيار الكلاسيكي لإلكترون يدور على نصف قطر بور: t = a0³ / (4 re² c) */
 function a0Collapse(){var a=A0*1e-10;return a*a*a/(4*RE*RE*CC)}
 var M={t:0,paused:false,step:0,last:null,ph:0,pt:0,ang:0,phot:[],rows:[],seen:{},cnt:0,key:'',flash:0,rt:0,rcol:0,trail:[],tr:[],reset:function(){M.t=0;M.paused=false;M.last=null;M.ph=0;M.pt=0;M.ang=0;M.phot=[];M.rows=[];M.seen={};M.cnt=0;M.key='';M.flash=0;M.rt=0;M.rcol=0;M.trail=[];M.tr=[]}};
 var CL={};/* توزيعات القطر الشعاعي لمدارات s لكل n */
 function lag(k,al,x){var a=1,b=1+al-x,i,c;if(k===0)return 1;for(i=1;i<k;i++){c=((2*i+1+al-x)*b-(i+al)*a)/(i+1);a=b;b=c}return b}
 function radial(n){
  if(CL[n])return CL[n];
  var N=700,rmax=4.2*n*n+9,dr=rmax/N,P=[],cum=[],i,s=0,r,v,R99=rmax;
  for(i=0;i<=N;i++){r=i*dr;v=lag(n-1,1,2*r/n);P.push(r*r*v*v*Math.exp(-2*r/n))}
  for(i=0;i<=N;i++){s+=P[i]*dr;cum.push(s)}
  for(i=0;i<=N;i++){P[i]/=s;cum[i]/=s}
  for(i=0;i<=N;i++)if(cum[i]>=.99){R99=i*dr;break}
  var pk=0;for(i=0;i<=N;i++)if(P[i]>P[pk])pk=i;
  return CL[n]={P:P,cum:cum,dr:dr,N:N,R99:R99,rmax:rmax,pmax:P[pk],peak:pk*dr}}
 function sampleR(n){var c=radial(n),u=Math.random(),lo=0,hi=c.N,m;while(hi-lo>1){m=(lo+hi)>>1;if(c.cum[m]<u)lo=m;else hi=m}return hi*c.dr}
 window.__jlHydRadial=radial; /* للاختبار: ∫P dr = 1 وقمة 1s عند a0 */
 function ph(v){var m=Math.max(0,Math.min(3,Math.round(+v.model))),ni=Math.max(2,Math.min(6,Math.round(+v.ni))),nf=Math.max(1,Math.min(5,Math.round(+v.nf)));if(nf>=ni)nf=ni-1;return{model:m,ni:ni,nf:nf}}
 function En(n){return-RY/(n*n)}
 function dE(ni,nf){return RY*(1/(nf*nf)-1/(ni*ni))}
 function lam(ni,nf){return HC/dE(ni,nf)}
 function reg(l){return l<380?'UV':l>750?'IR':'vis'}
 function regTxt(l){var r=reg(l);return r==='UV'?L('فوق بنفسجي','Ultraviolet'):r==='IR'?L('تحت أحمر','Infrared'):L('مرئي','Visible')}
 function wl2rgb(w){var r=0,g=0,b=0,f;
  if(w>=380&&w<440){r=-(w-440)/60;b=1}else if(w>=440&&w<490){g=(w-440)/50;b=1}else if(w>=490&&w<510){g=1;b=-(w-510)/20}else if(w>=510&&w<580){r=(w-510)/70;g=1}else if(w>=580&&w<645){r=1;g=-(w-645)/65}else if(w>=645&&w<=750){r=1}
  f=w<420?.3+.7*(w-380)/40:w>700?.3+.7*(750-w)/50:1;if(w<380||w>750)f=0;
  return[Math.round(255*Math.pow(r*f,.8)),Math.round(255*Math.pow(g*f,.8)),Math.round(255*Math.pow(b*f,.8))]}
 function lcol(w,a){var r=reg(w),c;if(r==='UV')c=[167,139,250];else if(r==='IR')c=[220,38,38];else c=wl2rgb(w);return a==null?'rgb('+c.join(',')+')':'rgba('+c.join(',')+','+a+')'}
 var SUPS={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
 function sup(n){var s=String(n),o='',i;for(i=0;i<s.length;i++)o+=SUPS[s.charAt(i)]||s.charAt(i);return o}
 function sci(x,d){if(!(x>0))return'0';var e=Math.floor(Math.log(x)/Math.LN10+1e-9),m=x/Math.pow(10,e);if(m>=9.995){m=1;e++}return m.toFixed(d==null?1:d)+'×10'+sup(e)}
 function f1(x){return x.toFixed(1)}function f2(x){return x.toFixed(2)}
 /* ثوابت طومسون: ω = √(e²/(4πε₀ m R³)) لكرة نصف قطرها 1 Å */
 var TH_R=1e-10,TH_W=Math.sqrt(ELQ*ELQ/(4*Math.PI*EPS0*ME*TH_R*TH_R*TH_R)),TH_F=TH_W/(2*Math.PI),TH_L=CC/TH_F*1e9;
 var CX=124,CY=134,RS=80;
 /* آلة الحالة: بقاء في المستوى العالي ← هبوط وإصدار فوتون ← بقاء في المستوى المنخفض ← إثارة وصعود */
 var T_HI=2.2,T_DN=.9,T_LO=1.6,T_UP=.9;
 function lvl(P){var f,s=M.pt;
  if(M.ph===0)return P.ni;
  if(M.ph===1){f=Math.min(1,s/T_DN);f=f*f*(3-2*f);return P.ni+(P.nf-P.ni)*f}
  if(M.ph===2)return P.nf;
  f=Math.min(1,s/T_UP);f=f*f*(3-2*f);return P.nf+(P.ni-P.nf)*f}
 function mix(P){/* وزن الحالة العليا: 1 عند ni و0 عند nf */var f;if(M.ph===0)return 1;if(M.ph===2)return 0;f=Math.min(1,M.pt/(M.ph===1?T_DN:T_UP));f=f*f*(3-2*f);return M.ph===1?1-f:f}
 function emit(P){
  var l=lam(P.ni,P.nf),pos=elecPos(P);
  M.phot.push({x:pos[0],y:pos[1],t0:M.t,l:l});
  M.seen[P.ni]=1;M.cnt++;M.flash=1;
  M.rows.push({ni:P.ni,nf:P.nf,l:l,e:dE(P.ni,P.nf)});if(M.rows.length>4)M.rows.shift()}
 function sc2(P){return P.model===3?RS/Math.max(radial(P.ni).R99,radial(P.nf).R99):RS/(P.ni*P.ni)}
 function elecPos(P){var n=lvl(P),r=n*n*sc2(P);return[CX+Math.cos(M.ang)*r,CY+Math.sin(M.ang)*r]}
 function advance(P,dt){
  M.t+=dt;
  if(P.model>=2){
   M.pt+=dt;
   var lim=M.ph===0?T_HI:M.ph===1?T_DN:M.ph===2?T_LO:T_UP;
   if(M.pt>=lim){M.pt-=lim;M.ph=(M.ph+1)&3;if(M.ph===1)emit(P)}
   var n=lvl(P);M.ang+=dt*6/Math.pow(Math.max(1,n),1.5);
   if(M.ph===3&&M.pt<.05)M.flash=0}
  else if(P.model===1){
   /* انهيار كلاسيكي: r = a0 (1 − t/Tc)^(1/3) ؛ كل 6 ثوانٍ مرسومة تمثل Tc الحقيقي */
   M.rt+=dt;var fr=Math.min(1,M.rt/6),r=Math.pow(Math.max(0,1-fr),1/3);
   if(M.rt<6){M.ang+=dt*2.4/Math.pow(Math.max(.05,r),1.5);M.trail.push([Math.cos(M.ang)*r,Math.sin(M.ang)*r]);if(M.trail.length>420)M.trail.shift();
    M.tr.push([M.rt/6,r]);if(M.tr.length>600)M.tr.shift();
    if(Math.random()<dt*3)M.phot.push({x:CX+Math.cos(M.ang)*r*RS,y:CY+Math.sin(M.ang)*r*RS,t0:M.t,l:90+(1-r)*200,cont:1})}
   else if(M.rt>7.2){M.rt=0;M.trail=[];M.tr=[];M.ang=0}}
  else{M.ang+=dt*TH_VIS;M.tr.push([M.t,Math.cos(M.ang)]);if(M.tr.length>260)M.tr.shift()}
  var i;for(i=M.phot.length-1;i>=0;i--)if(M.t-M.phot[i].t0>(M.phot[i].cont?1.1:3.1))M.phot.splice(i,1);
  if(M.flash>0)M.flash=Math.max(0,M.flash-dt*.9)}
 var TH_VIS=7;/* تردد الرسم لاهتزاز طومسون (للتوضيح، والقيمة الحقيقية في القراءات) */
 /* ===== سحابة الاحتمال ===== */
 var DOTS=[];function newDot(n){var r=sampleR(n),a=Math.random()*2-1,b=Math.random()*6.2832,q=Math.sqrt(1-a*a);return{r:r,ux:q*Math.cos(b),uy:a}}
 var dotState=null;
 function cloud(P){
  var n1=P.ni,n0=P.nf,w=mix(P),i,k=DOTS.length<520?520:16,sc=sc2(P),key=P.ni+'|'+P.nf;
  if(dotState!==key){dotState=key;DOTS=[]}
  if(!DOTS.length)for(i=0;i<520;i++)DOTS.push(newDot(Math.random()<w?n1:n0));
  else for(i=0;i<16;i++)DOTS[Math.floor(Math.random()*DOTS.length)]=newDot(Math.random()<w?n1:n0);
  cx.fillStyle='rgba(56,189,248,.8)';cx.beginPath();
  for(i=0;i<DOTS.length;i++){var d=DOTS[i],x=CX+d.ux*d.r*sc,y=CY+d.uy*d.r*sc;cx.moveTo(x+1.7,y);cx.arc(x,y,1.7,0,7)}
  cx.fill()}
 function drawPhotons(){
  var i,p,rr,sp,c;
  for(i=0;i<M.phot.length;i++){p=M.phot[i];rr=(M.t-p.t0)*(p.cont?60:75);sp=Math.max(5,Math.min(26,6+14*Math.log(p.l/90)/Math.log(1900/90)));
   c=lcol(p.l);var j;
   for(j=0;j<4;j++){var r2=rr-j*sp;if(r2<2)continue;var al=Math.max(0,(1-(M.t-p.t0)/(p.cont?1.1:3.1)))*(1-j*.22);
    cx.strokeStyle=reg(p.l)==='UV'?'rgba(167,139,250,'+al+')':reg(p.l)==='IR'?'rgba(220,38,38,'+al+')':lcol(p.l,al);cx.lineWidth=1.8-j*.3;cx.setLineDash(reg(p.l)==='vis'?[]:[4,3]);
    cx.save();cx.beginPath();cx.rect(10,36,228,202);cx.clip();cx.beginPath();cx.arc(p.x,p.y,r2,0,7);cx.stroke();cx.restore();cx.setLineDash([])}}}
 function chips(P){
  var m=P.model,v=[[0,1,0],[1,0,0],[1,1,1],[1,1,1]][m],lb=[L('نواة صغيرة','Small nucleus'),L('ذرة مستقرة','Stable atom'),L('طيف خطي','Line spectrum')],i,x=14;
  for(i=0;i<3;i++){var w=i===1?66:i===0?72:70;cx.fillStyle=v[i]?'rgba(22,163,74,.25)':'rgba(220,38,38,.22)';cx.strokeStyle=v[i]?'#22c55e':'#ef4444';cx.lineWidth=1;cx.beginPath();cx.roundRect(x,224,w,13,6);cx.fill();cx.stroke();
   QT((v[i]?'✓ ':'✗ ')+lb[i],x+w/2,233.5,v[i]?'#bbf7d0':'#fecaca',6.5);x+=w+4}}
 /* ===== المشاهد ===== */
 function sceneThomson(P){
  var g=cx.createRadialGradient(CX,CY,6,CX,CY,RS+4);g.addColorStop(0,'rgba(244,114,182,.55)');g.addColorStop(1,'rgba(190,24,93,.28)');
  cx.fillStyle=g;cx.beginPath();cx.arc(CX,CY,RS,0,7);cx.fill();cx.strokeStyle='rgba(251,113,133,.8)';cx.lineWidth=1.4;cx.stroke();
  var i;cx.fillStyle='rgba(255,255,255,.55)';for(i=0;i<22;i++){var a=i*2.399,r=Math.sqrt((i+.5)/22)*(RS-10);QT('+',CX+Math.cos(a)*r,CY+Math.sin(a)*r+3,'rgba(254,205,211,.7)',8)}
  var A=RS*.42,ex=CX+Math.cos(M.ang)*A,ey=CY;
  seg(CX-A,CY,CX+A,CY,'rgba(148,163,184,.4)',1,[3,3]);
  dot(ex,ey,'#60a5fa',5);cx.strokeStyle='#fff';cx.lineWidth=1;cx.beginPath();cx.arc(ex,ey,5,0,7);cx.stroke();QT('−',ex,ey+2.6,'#fff',8);
  QT(L('كرة موجبة موزّعة · الإلكترون يهتز بتردد واحد','Diffuse positive sphere · the electron vibrates at one frequency'),CX,CY+RS+13,'#fda4af',6.8)}
 function sceneRuth(P){
  var i,n=M.trail.length;
  seg(CX-RS-4,CY,CX+RS+4,CY,'rgba(148,163,184,.18)',1);
  cx.lineWidth=1.2;for(i=1;i<n;i++){cx.strokeStyle='rgba(56,189,248,'+(.12+.55*i/n)+')';cx.beginPath();cx.moveTo(CX+M.trail[i-1][0]*RS,CY+M.trail[i-1][1]*RS);cx.lineTo(CX+M.trail[i][0]*RS,CY+M.trail[i][1]*RS);cx.stroke()}
  dot(CX,CY,'#ef4444',4.5);
  if(M.rt<6&&n){var q=M.trail[n-1];dot(CX+q[0]*RS,CY+q[1]*RS,'#60a5fa',4.5);cx.strokeStyle='#fff';cx.lineWidth=.8;cx.beginPath();cx.arc(CX+q[0]*RS,CY+q[1]*RS,4.5,0,7);cx.stroke()}
  else{var fl=Math.max(0,1-(M.rt-6)/1.2);if(fl>0){cx.fillStyle='rgba(254,240,138,'+fl*.9+')';cx.beginPath();cx.arc(CX,CY,6+(1-fl)*30,0,7);cx.fill()}QT(L('الإلكترون سقط في النواة!','The electron falls into the nucleus!'),CX,CY-RS+10,'#fde047',9)}
  QT(L('مدار كلاسيكي يفقد طاقته بالإشعاع فيتقارب لولبيًا','A classical orbit radiates energy and spirals inwards'),CX,CY+RS+13,'#7dd3fc',6.8)}
 function sceneBohr(P){
  var n,sc=sc2(P),pos=elecPos(P),cur=lvl(P);
  for(n=1;n<=P.ni;n++){var hi=n===P.ni||n===P.nf;cx.strokeStyle=hi?'rgba(125,211,252,.85)':'rgba(100,116,139,.45)';cx.lineWidth=hi?1.4:1;cx.setLineDash(hi?[]:[3,3]);cx.beginPath();cx.arc(CX,CY,n*n*sc,0,7);cx.stroke();cx.setLineDash([]);
   if(n>=P.nf)QT('n='+n,CX+n*n*sc*.72+6,CY-n*n*sc*.72-3,hi?'#7dd3fc':'#64748b',6.5,'left')}
  dot(CX,CY,'#ef4444',2.6);
  drawPhotons();
  cx.fillStyle='#60a5fa';cx.beginPath();cx.arc(pos[0],pos[1],4.2,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=.9;cx.stroke();
  if(M.ph===3){var rr=Math.max(0,(1-M.pt/T_UP))*120;if(rr>2){cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1.2;cx.setLineDash([4,3]);cx.beginPath();cx.arc(pos[0],pos[1],rr,0,7);cx.stroke();cx.setLineDash([]);QT('hf',pos[0],pos[1]-rr-3,'#e2e8f0',8)}}
  /* مقياس الطول */
  var bl=sc;seg(14,214,14+bl,214,'#94a3b8',1.4);seg(14,211,14,217,'#94a3b8',1);seg(14+bl,211,14+bl,217,'#94a3b8',1);QT('a₀ = '+A0.toFixed(3)+' Å',16+bl,217,'#94a3b8',6.5,'left');
  QT('r = n² a₀',226,50,'#94a3b8',6.8,'right');
  void cur}
 function sceneQuantum(P){
  cloud(P);drawPhotons();
  var sc=sc2(P),n,i;
  for(i=0;i<2;i++){n=i?P.nf:P.ni;cx.strokeStyle=i?'rgba(251,191,36,.6)':'rgba(125,211,252,.55)';cx.lineWidth=1;cx.setLineDash([3,3]);cx.beginPath();cx.arc(CX,CY,n*n*sc,0,7);cx.stroke();cx.setLineDash([])}
  dot(CX,CY,'#ef4444',2.8);
  QT(L('الدائرة المنقّطة = نصف قطر بور n²a₀ · النقاط = أماكن محتملة للإلكترون','Dashed circle = Bohr radius n²a₀ · dots = likely places of the electron'),CX,CY+RS+13,'#7dd3fc',6.4);
  var bl=sc;seg(14,214,14+bl,214,'#94a3b8',1.4);QT('a₀ = '+A0.toFixed(3)+' Å',16+bl,217,'#94a3b8',6.5,'left')}
 /* ===== مخطط مستويات الطاقة ===== */
 function levels(P){
  box(244,34,196,206);
  QT(L('مستويات الطاقة Eₙ = −13.6/n² eV','Energy levels Eₙ = −13.6/n² eV'),342,48,'#cbd5e1',7.8);
  var x0=258,x1=366,y0=62,y1=224,n,yy=function(e){return y0+(-e)/RY*(y1-y0)},ly={6:68,5:77,4:86,3:95,2:0,1:0};
  seg(x0,y0,x1,y0,'#475569',1,[2,3]);QT('n=∞  0 eV',x0,y0-4,'#64748b',6.5,'left');
  for(n=1;n<=6;n++){var e=En(n),y=yy(e),on=n===P.ni||n===P.nf&&P.model>=2;
   cx.strokeStyle=on?'#7dd3fc':'#64748b';cx.lineWidth=on?2:1.2;cx.beginPath();cx.moveTo(x0,y);cx.lineTo(x1,y);cx.stroke();
   var lyy=n===1?y:n===2?Math.max(y,ly[3]+9):ly[n];if(n>=3)seg(x1,y,x1+4,lyy-2,'#475569',.7);
   QT('n='+n+'  '+f2(e),x1+6,lyy+3,on?'#e0f2fe':'#94a3b8',6.8,'left')}
  var xa=x0+34;
  if(P.model>=2){
   var cl=lcol(lam(P.ni,P.nf));seg(xa,yy(En(P.ni)),xa,yy(En(P.nf))+(P.ni>P.nf?-6:6),cl,2);
   cx.fillStyle=cl;cx.beginPath();var ya=yy(En(P.nf));cx.moveTo(xa,ya);cx.lineTo(xa-4,ya-8);cx.lineTo(xa+4,ya-8);cx.closePath();cx.fill();
   var lv=lvl(P),ye=yy(En(lv));dot(xa+30,ye,'#60a5fa',4.5);cx.strokeStyle='#fff';cx.lineWidth=.8;cx.beginPath();cx.arc(xa+30,ye,4.5,0,7);cx.stroke();
   QT('ΔE = '+f2(dE(P.ni,P.nf))+' eV',xa+8,(yy(En(P.ni))+yy(En(P.nf)))/2+3,'#e2e8f0',6.8,'left')}
  else{cx.fillStyle='rgba(3,7,18,.78)';cx.fillRect(246,36,192,202);QT(L('هذا النموذج لا يملك','This model has no'),342,126,'#fca5a5',8.5);QT(L('مستويات طاقة محددة','definite energy levels'),342,140,'#fca5a5',8.5)}}
 /* ===== القراءات ===== */
 function readouts(P){
  box(444,34,190,100);var tx=452,l=lam(P.ni,P.nf),de=dE(P.ni,P.nf),s=SER[P.nf],m=P.model;
  if(m>=2){
   QT('n = '+P.ni+' → '+P.nf+'   ·   '+L('متسلسلة','series')+' '+L(s[0],s[1]),tx,48,lcol(l),8.5,'left');
   QT('ΔE = 13.6(1/'+P.nf+'² − 1/'+P.ni+'²) = '+f2(de)+' eV',tx,62,'#fde68a',8,'left');
   QT('λ = hc/ΔE = '+f1(l)+' nm',tx,76,'#e2e8f0',9,'left');
   QT('f = ΔE/h = '+f2(de*EV_HZ/1e14)+' ×10¹⁴ Hz',tx,90,'#93c5fd',8.2,'left');
   QT('1/λ = R(1/'+P.nf+'² − 1/'+P.ni+'²)',tx,104,'#94a3b8',7.5,'left');
   QT(regTxt(l)+'  ·  '+L('الفوتونات المنبعثة','photons emitted')+': '+M.cnt,tx,118,lcol(l),7.8,'left')}
  else if(m===0){
   QT(L('نموذج طومسون','Thomson model'),tx,48,'#fda4af',8.8,'left');
   QT('ω = √(e²/4πε₀mR³) = '+sci(TH_W,2)+' rad/s',tx,62,'#fde68a',7.6,'left');
   QT('f = '+sci(TH_F,2)+' Hz  (R = 1 Å)',tx,76,'#93c5fd',8,'left');
   QT('λ = c/f = '+Math.round(TH_L)+' nm  → '+L('خط واحد فقط','only ONE line'),tx,90,'#e2e8f0',8.2,'left');
   QT(L('المرصود للهيدروجين: عدة خطوط محددة!','Hydrogen really shows many sharp lines!'),tx,104,'#fca5a5',7.5,'left');
   QT(L('فشل في تفسير تجربة رذرفورد (النواة)','Cannot explain the Rutherford scattering'),tx,118,'#94a3b8',7,'left')}
  else{
   var fr=Math.min(1,M.rt/6),r=Math.pow(Math.max(0,1-fr),1/3),rA=A0*r,tp=Math.min(1,fr)*TC*1e12,ee=-RY/Math.max(.02,r);
   QT(L('نموذج رذرفورد (كلاسيكي)','Rutherford (classical)'),tx,48,'#7dd3fc',8.8,'left');
   QT('r = '+f2(rA)+' Å   ('+f2(r)+' a₀)',tx,62,'#e2e8f0',8.4,'left');
   QT('t = '+f1(tp)+' ps   '+L('من','of')+' '+f1(TC*1e12)+' ps',tx,76,'#fde68a',8.4,'left');
   QT('E ≈ '+(r<.03?'−∞':f1(ee)+' eV'),tx,90,'#93c5fd',8.4,'left');
   QT(L('الإلكترون المتسارع يشعّ فتتناقص طاقته','An accelerating charge radiates energy'),tx,104,'#94a3b8',7.2,'left');
   QT(L('تنهار الذرة في '+f1(TC*1e12)+' ps ولا طيف خطي','Atom collapses in '+f1(TC*1e12)+' ps · no line spectrum'),tx,118,'#fca5a5',7,'left')}}
 /* ===== جدول القياسات ===== */
 function table(P){
  box(444,138,190,102);var cxs=[452,498,548,596],hd=['n→n','λ (nm)','ΔE (eV)',L('منطقة','Region')],i;
  for(i=0;i<4;i++)QT(hd[i],cxs[i],151,'#7dd3fc',7,'left');seg(450,155,628,155,'#243449',1);
  for(i=0;i<M.rows.length;i++){var o=M.rows[i],y=167+i*12;QT(o.ni+' → '+o.nf,cxs[0],y,'#e2e8f0',7.5,'left');QT(f1(o.l),cxs[1],y,lcol(o.l),7.5,'left');QT(f2(o.e),cxs[2],y,'#fde68a',7.5,'left');QT(reg(o.l)==='UV'?'UV':reg(o.l)==='IR'?'IR':L('مرئي','Vis.'),cxs[3],y,'#94a3b8',7,'left')}
  if(!M.rows.length)QT(P.model>=2?L('تُسجَّل كل قفزة إلكترون هنا','Every electron jump is logged here'):L('هذا النموذج لا يصدر خطوطًا محددة','This model emits no sharp lines'),540,190,'#64748b',7);
  seg(450,218,628,218,'#243449',1);
  QT(L('خطوط ممكنة في المتسلسلة','Possible lines in series')+': '+(6-P.nf),452,230,'#94a3b8',7,'left');QT(L('ظهرت','seen')+': '+Object.keys(M.seen).length,628,230,'#86efac',7,'right')}
 /* ===== الطيف ===== */
 var SX0=258,SX1=622,LMIN=30,LMAX=2000;
 function lx(l){return SX0+(Math.log(l)-Math.log(LMIN))/(Math.log(LMAX)-Math.log(LMIN))*(SX1-SX0)}
 function spectrum(P){
  box(244,244,390,72);var sy0=270,sy1=288,i,l,x;
  QT(L('الطيف الذري (λ بمقياس لوغاريتمي)','Atomic spectrum (λ on a log scale)'),250,255,'#cbd5e1',7.6,'left');
  cx.fillStyle='#0b1020';cx.fillRect(SX0,sy0,SX1-SX0,sy1-sy0);
  var g=cx.createLinearGradient(lx(380),0,lx(750),0),st=[380,440,490,510,580,645,750];
  for(i=0;i<st.length;i++)g.addColorStop((lx(st[i])-lx(380))/(lx(750)-lx(380)),lcol(st[i],.9));
  cx.fillStyle=g;cx.globalAlpha=.32;cx.fillRect(lx(380),sy0,lx(750)-lx(380),sy1-sy0);cx.globalAlpha=1;
  if(P.model===1){var gg=cx.createLinearGradient(SX0,0,lx(400),0);gg.addColorStop(0,'rgba(226,232,240,.75)');gg.addColorStop(1,'rgba(226,232,240,0)');cx.fillStyle=gg;cx.fillRect(SX0,sy0,lx(400)-SX0,sy1-sy0);QT(L('طيف متصل (تردد يزداد باستمرار)','Continuous spectrum (frequency keeps rising)'),lx(520),sy0+13,'#e2e8f0',7)}
  else if(P.model===0){x=lx(TH_L);seg(x,sy0,x,sy1,'#fb7185',2);QT(L('الخط الوحيد المتوقع','The only predicted line'),x+6,sy0+10,'#fda4af',6.8,'left');QT(Math.round(TH_L)+' nm',x+6,sy0+20,'#fda4af',6.8,'left')}
  else{
   for(var ni=P.nf+1;ni<=6;ni++){l=lam(ni,P.nf);x=lx(l);var on=!!M.seen[ni],cur=ni===P.ni;
    cx.strokeStyle=lcol(l,on?1:.5);cx.lineWidth=on?2.4:1.4;cx.setLineDash(reg(l)==='vis'?[]:[3,2]);cx.beginPath();cx.moveTo(x,sy0);cx.lineTo(x,sy1);cx.stroke();cx.setLineDash([]);
    if(cur){cx.strokeStyle='rgba(255,255,255,'+(.35+.55*M.flash)+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(x-3,sy0-2);cx.lineTo(x+3,sy0-2);cx.lineTo(x,sy0+2);cx.closePath();cx.stroke()}
    if(on)QT(String(ni),x,sy1+8,'#e2e8f0',6.2)}
   var lm=lam(P.ni,P.nf);if(P.nf===2&&P.ni===3)QT('Hα',lx(lm)+12,sy0+9,'#fca5a5',7,'left')}
  var tk=[50,100,200,400,700,1000,2000];for(i=0;i<tk.length;i++){x=lx(tk[i]);seg(x,sy1,x,sy1+3,'#64748b',1);if(!(tk[i]===50))QT(String(tk[i]),x,sy1+11,'#64748b',6.2)}
  QT('nm',SX1+8,sy1+11,'#64748b',6.2,'left');
  QT(L('فوق بنفسجي','UV'),lx(100),sy0-3,'#a78bfa',6.2);QT(L('مرئي','Visible'),lx(530),sy0-3,'#e2e8f0',6.2);QT(L('تحت أحمر','IR'),lx(1300),sy0-3,'#f87171',6.2);
  QT(P.model>=2?L('متسلسلة','Series')+' '+L(SER[P.nf][0],SER[P.nf][1])+'  (nf = '+P.nf+')':L(NAMES[P.model],NAMEE[P.model]),SX0,310,'#94a3b8',7,'left')}
 /* ===== اللوحة السفلية اليسرى ===== */
 function lowerLeft(P){
  box(8,244,232,72);var m=P.model,i;
  if(m===0){QT(L('إزاحة الإلكترون x عبر الزمن','Electron displacement x vs time'),16,256,'#cbd5e1',7.4,'left');
   var gx0=16,gx1=232,gy=282;seg(gx0,gy,gx1,gy,'#334155',1);seg(gx0,264,gx0,300,'#334155',1);
   cx.strokeStyle='#fb7185';cx.lineWidth=1.5;cx.beginPath();var n=M.tr.length;
   for(i=0;i<n;i++){var x=gx0+(i/259)*(gx1-gx0),y=gy-M.tr[i][1]*14;if(i)cx.lineTo(x,y);else cx.moveTo(x,y)}cx.stroke();
   QT(L('اهتزاز جيبي واحد = لون واحد','One sinusoid = one colour'),124,312,'#64748b',6.5)}
  else if(m===1){QT(L('نصف القطر r مقابل الزمن (تجربة حيّة)','Radius r vs time (live)'),16,256,'#cbd5e1',7.4,'left');
   var hx0=34,hx1=228,hy0=308,hy1=264;seg(hx0,hy0,hx1,hy0,'#475569',1);seg(hx0,hy0,hx0,hy1,'#475569',1);
   QT('1',hx0-4,hy1+3,'#64748b',6.2,'right');QT('0',hx0-4,hy0+2,'#64748b',6.2,'right');QT('r/a₀',hx0-4,hy1-4,'#64748b',6,'right');
   cx.strokeStyle='rgba(148,163,184,.4)';cx.lineWidth=1;cx.setLineDash([3,3]);cx.beginPath();for(i=0;i<=40;i++){var tt=i/40,rr=Math.pow(1-tt,1/3);var px=hx0+tt*(hx1-hx0),py=hy0-rr*(hy0-hy1);if(i)cx.lineTo(px,py);else cx.moveTo(px,py)}cx.stroke();cx.setLineDash([]);
   cx.strokeStyle='#22d3ee';cx.lineWidth=1.8;cx.beginPath();for(i=0;i<M.tr.length;i++){px=hx0+M.tr[i][0]*(hx1-hx0);py=hy0-M.tr[i][1]*(hy0-hy1);if(i)cx.lineTo(px,py);else cx.moveTo(px,py)}cx.stroke();
   QT('0',hx0,hy0+9,'#64748b',6.2);QT(f1(TC*1e12)+' ps',hx1,hy0+9,'#fde68a',6.5)}
  else if(m===2){QT(L('جدول بور للمستويين','Bohr table for the two levels'),16,256,'#cbd5e1',7.4,'left');
   var cxs=[18,52,112,170],hd=['n','r = n²a₀ (Å)','E (eV)','v (km/s)'];for(i=0;i<4;i++)QT(hd[i],cxs[i],269,'#7dd3fc',7,'left');seg(14,273,234,273,'#243449',1);
   var rows=[P.ni,P.nf];for(i=0;i<2;i++){var nn=rows[i],y=287+i*13,cc=i?'#fbbf24':'#7dd3fc';QT(String(nn),cxs[0],y,cc,8,'left');QT(f2(nn*nn*A0),cxs[1],y,'#e2e8f0',8,'left');QT(f2(En(nn)),cxs[2],y,'#fde68a',8,'left');QT(String(Math.round(2187.69/nn)),cxs[3],y,'#93c5fd',8,'left')}
   QT(L('عزم الزخم L = nħ ؛ الإلكترون يطيع E = −13.6/n²','Angular momentum L = nħ · E = −13.6/n²'),124,310,'#64748b',6.5)}
  else{QT(L('كثافة الاحتمال الشعاعية P(r) لحالتي s','Radial probability P(r) of the two s states'),16,256,'#cbd5e1',7.4,'left');
   var c1=radial(P.ni),c0=radial(P.nf),rm=Math.max(c1.R99,c0.R99)*1.05,pm=Math.max(c1.pmax,c0.pmax),qx0=26,qx1=230,qy0=300,qy1=264;
   seg(qx0,qy0,qx1,qy0,'#475569',1);seg(qx0,qy0,qx0,qy1,'#475569',1);
   var ds=[[c1,'#38bdf8',P.ni],[c0,'#fbbf24',P.nf]],k;
   for(k=0;k<2;k++){var cc2=ds[k][0];cx.strokeStyle=ds[k][1];cx.lineWidth=1.6;cx.beginPath();for(i=0;i<=80;i++){var rr2=i/80*rm,idx=Math.min(cc2.N,Math.round(rr2/cc2.dr)),pv=cc2.P[idx]/pm;var px2=qx0+i/80*(qx1-qx0),py2=qy0-Math.min(1,pv)*(qy0-qy1);if(i)cx.lineTo(px2,py2);else cx.moveTo(px2,py2)}cx.stroke();
    var bx=qx0+ds[k][2]*ds[k][2]/rm*(qx1-qx0);if(bx<qx1){seg(bx,qy0,bx,qy1+8,ds[k][1],1,[2,3])}}
   QT('r (a₀)',qx1,qy0+8,'#64748b',6.2,'right');QT('0',qx0,qy0+8,'#64748b',6.2);
   QT(L('الخط المنقّط = r = n²a₀ (بور)','Dotted = r = n²a₀ (Bohr)'),128,312,'#64748b',6.4);
   QT('n='+P.ni,qx1-10,qy1+4,'#38bdf8',7);QT('n='+P.nf,qx1-10,qy1+14,'#fbbf24',7)}}
 function draw(P){
  var nm=cx.__noMat,m=P.model;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  box(8,34,232,206);QT(L(NAMES[m],NAMEE[m]),124,48,'#e2e8f0',8.6);
  cx.save();cx.beginPath();cx.rect(9,52,230,170);cx.clip();
  if(m===0)sceneThomson(P);else if(m===1){sceneRuth(P);drawPhotons()}else if(m===2)sceneBohr(P);else sceneQuantum(P);
  cx.restore();chips(P);
  levels(P);readouts(P);table(P);spectrum(P);lowerLeft(P);H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('model','النموذج: 0 طومسون · 1 رذرفورد · 2 بور · 3 شرودنجر (كمّي)',0,3,1,2,'Model: 0 Thomson · 1 Rutherford · 2 Bohr · 3 Schrödinger (quantum)'),
    H.ctl('ni','المستوى الابتدائي nᵢ',2,6,1,3,'Initial level nᵢ'),
    H.ctl('nf','المستوى النهائي n_f (أقل من nᵢ)',1,5,1,2,'Final level n_f (below nᵢ)')],
  f:__yqL("4b5b69265e",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get lam(){return lam},set lam(_v_){lam=_v_},get dE(){return dE},set dE(_v_){dE=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get f1(){return f1},set f1(_v_){f1=_v_},get regTxt(){return regTxt},set regTxt(_v_){regTxt=_v_},get SER(){return SER},set SER(_v_){SER=_v_},get NAMES(){return NAMES},set NAMES(_v_){NAMES=_v_},get NAMEE(){return NAMEE},set NAMEE(_v_){NAMEE=_v_},get M(){return M},set M(_v_){M=_v_},get T_HI(){return T_HI},set T_HI(_v_){T_HI=_v_},get dotState(){return dotState},set dotState(_v_){dotState=_v_},get advance(){return advance},set advance(_v_){advance=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['أول من اقترح وجود نواة صغيرة موجبة في مركز الذرة هو:','رذرفورد','طومسون','بور'],
  ['يفسّر نموذج بور الطيف الخطي للهيدروجين لأن الإلكترون:','ينتقل بين مستويات طاقة محددة','يدور في أي مسار','يسقط في النواة'],
  ['ينبعث الفوتون عندما ينتقل الإلكترون من:','مستوى أعلى إلى مستوى أدنى','مستوى أدنى إلى مستوى أعلى','مستوى إلى المستوى نفسه'],
  ['طاقة المستوى الأول في ذرة الهيدروجين بالإلكترون فولت:','−13.6','+13.6','صفر'],
  ['طاقة الفوتون المنبعث عند الانتقال من n = 3 إلى n = 2 تساوي تقريبًا:','1.89 eV','10.2 eV','12.1 eV'],
  ['متسلسلة بالمر في الهيدروجين تنتج عند الانتقال إلى المستوى:','n = 2','n = 1','n = 3'],
  ['كلما زاد الفرق بين المستويين:','قصر الطول الموجي للفوتون','زاد الطول الموجي للفوتون','لم يتغير الطول الموجي'],
  ['يصف نموذج شرودنجر موضع الإلكترون بأنه:','سحابة احتمال حول النواة','مدار دائري ثابت','نقطة ثابتة على النواة']];
 H.hook(KEY,M,'YQ_JL_HYD');
 S[KEY].__jl=1;
})();

/* ================= P14) G12-BIO-37: الانتخاب الطبيعي — أرانب بأليلات للون الفرو، مفترسات، رسم تكرار الأليلات وتوازن هاردي–واينبرج ================= */
(function(){
 if(typeof S==='undefined'||S.jlnat||window.YQ_JL_NAT===false||!window.__jlP12)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot,KEY='jlnat';
 window.YQ_JL_NAT=true;if(window.YQ_JL_NAT3D!==false)window.YQ_JL_NAT3D=true;
 H.later('nat',KEY,{env:1,pred:6,p0:50,mut:1,spd:2},'YQ_JL_NAT');
 var N0=40,FX0=14,FX1=302,FY0=56,FY1=228;
 /* الأليل D داكن سائد، والأليل d أبيض متنحٍّ: الأنماط الجينية DD وDd داكنة، وdd بيضاء */
 var M={t:0,paused:false,step:0,last:null,gen:0,ph:0,pt:0,rab:[],hist:[],th:[],rows:[],caught:0,key:'',pkey:'',hawk:[],newb:[],pairs:[],rngNote:0,
  reset:function(){M.t=0;M.paused=false;M.last=null;M.gen=0;M.ph=0;M.pt=0;M.rab=[];M.hist=[];M.th=[];M.rows=[];M.caught=0;M.key='';M.pkey='';M.hawk=[];M.newb=[];M.pairs=[]}};
 function pv(v){return{env:Math.max(0,Math.min(1,Math.round(+v.env))),pred:Math.max(0,Math.min(10,Math.round(+v.pred))),p0:Math.max(10,Math.min(90,Math.round(+v.p0))),mut:Math.max(0,Math.min(5,+v.mut)),spd:Math.max(1,Math.min(4,Math.round(+v.spd)))}}
 function f1(x){return x.toFixed(1)}function f2(x){return x.toFixed(2)}function pc(x){return Math.round(x*100)+'%'}
 function dark(r){return r.a+r.b>0}
 function pos(){return{x:FX0+8+Math.random()*(FX1-FX0-16),y:FY0+14+Math.random()*(FY1-FY0-26)}}
 function mk(a,b,fresh){var p=pos();return{a:a,b:b,x:p.x,y:p.y,vx:(Math.random()-.5)*10,vy:(Math.random()-.5)*10,hop:Math.random()*6,al:1,age:fresh?0:1,dead:0,gone:0,par:0,face:Math.random()<.5?1:-1}}
 /* الأفضلية: احتمال الافتراس للأرنب البارز أكبر 4 مرات من المموَّه */
 function fit(P){var a=P.pred*.02,cam=a,con=Math.min(.95,4*a);return{cam:1-cam,con:1-con,pcam:cam,pcon:con,wD:P.env===0?1-cam:1-con,wd:P.env===0?1-con:1-cam}}
 function qOf(r){var n=r.length,c=0,i;for(i=0;i<n;i++)c+=r[i].a+r[i].b;return n?c/(2*n):0}
 function sel(q,F){var wb=F.wD*(1-(1-q)*(1-q))+F.wd*(1-q)*(1-q);return wb>0?q*F.wD/wb:q}
 function init(P){
  var i,tot=2*N0,nd=Math.round(tot*P.p0/100),al=[];for(i=0;i<tot;i++)al.push(i<nd?1:0);
  for(i=tot-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=al[i];al[i]=al[j];al[j]=t}
  M.rab=[];for(i=0;i<N0;i++)M.rab.push(mk(al[2*i],al[2*i+1],false));
  M.gen=0;M.ph=0;M.pt=0;M.hist=[];M.th=[];M.rows=[];M.hawk=[];M.newb=[];M.caught=0;record(P)}
 function geno(r){var d=0,h=0,w=0,i;for(i=0;i<r.length;i++){var s=r[i].a+r[i].b;if(s===2)d++;else if(s===1)h++;else w++}return[d,h,w]}
 function record(P){
  var q=qOf(M.rab),g=geno(M.rab),F=fit(P);
  M.hist.push({q:q,g:g,c:M.caught});
  if(M.hist.length===1||M.pkey!==P.env+'|'+P.pred)M.th[M.hist.length-1]=q;else M.th[M.hist.length-1]=sel(M.th[M.hist.length-2],F);
  M.pkey=P.env+'|'+P.pred;void F}
 /* مرحلة الافتراس: يُحسَم من يُصاد في بدايتها ثم تُعرض الطيور تهبط عليه */
 function startPred(P){
  var F=fit(P),i,r,cand=[];
  for(i=0;i<M.rab.length;i++){r=M.rab[i];r.dead=0;var con=P.env===0?!dark(r):dark(r),pr=con?F.pcon:F.pcam;r.mark=Math.random()<pr?1:0;if(r.mark)cand.push(r)}
  var surv=M.rab.length-cand.length;
  while(surv<4&&cand.length){var k=Math.floor(Math.random()*cand.length);cand[k].mark=0;cand.splice(k,1);surv++}
  cand.sort(function(a,b){return a.x-b.x});
  M.hawk=cand.map(function(r,j){return{r:r,th:(j+.6)/(cand.length+.6)*2.2}});M.caught=cand.length}
 function startRepro(P){
  var par=M.rab.filter(function(r){return!r.mark}),off=[],i,mu=P.mut/100;
  function pick(){var p=par[Math.floor(Math.random()*par.length)];var al=Math.random()<.5?p.a:p.b;return{al:al,p:p}}
  for(i=0;i<N0;i++){var A=pick(),B=pick(),a=A.al,b=B.al;if(Math.random()<mu)a=1-a;if(Math.random()<mu)b=1-b;
   var o=mk(a,b,true);off.push(o)}
  M.newb=off;M.pairs=[];for(i=0;i<Math.min(7,par.length-1);i++){var u=par[Math.floor(Math.random()*par.length)],w=par[Math.floor(Math.random()*par.length)];M.pairs.push([u,w])}}
 var T_SHOW=1.1,T_PRED=2.6,T_REP=1.8;
 /* ===== مشهد ثلاثي الأبعاد واقعي (three.js): أرانب بفرو وأذنين وذيل، طيور جارحة بأجنحة ترفرف، أرض ثلجية أو ترابية بظلال ===== */
 var WX=function(x){return(x-158)*.075},WZ=function(y){return(y-142)*.075};
 var RFR=[0,0,0,0];
 var A3=window.__h3('jlnat','YQ_JL_NAT3D',function(D,T){
  var sc=D.sc;sc.fog=new T.Fog(0xcfe0ee,26,60);
  /* قوام ضجيج للفرو والأرض */
  function noiseTex(base,amp,n,size){var c=document.createElement('canvas');c.width=c.height=size||256;var g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,c.width,c.height);
   for(var i=0;i<n;i++){var v=Math.random()*amp;g.fillStyle='rgba('+(Math.random()<.5?'255,255,255,':'0,0,0,')+(v/255)+')';g.fillRect(Math.random()*c.width,Math.random()*c.height,1+Math.random()*3,1+Math.random()*3)}
   var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t}
  D.gtex=[noiseTex('#3b2a1c',90,9000,512),noiseTex('#e8f1f8',40,9000,512)];D.gtex.forEach(function(t){t.repeat.set(5,3)});
  D.fur=noiseTex('#808080',110,5000,128);D.fur.colorSpace=T.NoColorSpace;D.fur.repeat.set(2,2);
  D.ground=new T.Mesh(new T.PlaneGeometry(60,40),new T.MeshStandardMaterial({map:D.gtex[1],roughness:.95,bumpMap:D.fur,bumpScale:1.2}));D.ground.rotation.x=-Math.PI/2;D.ground.receiveShadow=true;sc.add(D.ground);
  D.hemi=new T.HemisphereLight(0xcfe7ff,0x5a4630,.85);sc.add(D.hemi);
  var sun=D.sun=new T.DirectionalLight(0xfff1d6,2.1);sun.position.set(-9,15,8);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);var sh=sun.shadow.camera;sh.left=-14;sh.right=14;sh.top=10;sh.bottom=-10;sh.near=1;sh.far=50;sh.bias=-.0005;sc.add(sun);
  /* أشجار صنوبر وصخور */
  var cg=new T.ConeGeometry(1,2.6,10),tg=new T.CylinderGeometry(.18,.24,.9,8),rg=new T.DodecahedronGeometry(.6,1),i;
  D.deco=new T.Group();sc.add(D.deco);
  var spots=[[-11.5,-7.5],[11.5,-7.8],[-12.5,-3],[12.6,-4],[-9.6,-8.6],[9.8,-8.8],[0,-9.2],[-4.5,-9],[5.2,-9.3]];
  for(i=0;i<spots.length;i++){var tr=new T.Group(),s2=.8+((i*37)%7)/10;var tk=new T.Mesh(tg,new T.MeshStandardMaterial({color:0x4b3322,roughness:1}));tk.position.y=.45;tk.castShadow=true;tr.add(tk);
   for(var k=0;k<3;k++){var cn=new T.Mesh(cg,new T.MeshStandardMaterial({color:0x1f4d2e,roughness:.9}));cn.position.y=1.3+k*.85;cn.scale.set(1.25-k*.3,1-k*.12,1.25-k*.3);cn.castShadow=true;tr.add(cn);D.deco.userData.pine=D.deco.userData.pine||[];D.deco.userData.pine.push(cn)}
   tr.position.set(spots[i][0],0,spots[i][1]);tr.scale.setScalar(s2*1.4);D.deco.add(tr)}
  D.snowcap=[];D.deco.traverse(function(q){});
  for(i=0;i<10;i++){var rk=new T.Mesh(rg,new T.MeshStandardMaterial({color:0x6b6f75,roughness:.95,flatShading:true}));rk.position.set(-13+i*2.9+((i*13)%5)*.3,.15,-6.2-((i*7)%3)*.9);rk.scale.set(.6+((i*3)%4)*.15,.45,.55+((i*5)%3)*.12);rk.castShadow=true;rk.receiveShadow=true;D.deco.add(rk)}
  /* مجموعة الأرانب */
  var sg=new T.SphereGeometry(1,20,14),mkf=function(){return new T.MeshStandardMaterial({color:0xffffff,roughness:.92,bumpMap:D.fur,bumpScale:1.4})};
  D.sg=sg;D.pool=[];
  for(i=0;i<96;i++){
   var g=new T.Group(),fm=mkf(),ear=mkf(),M2=function(geo,mat,x,y,z,sx,sy,sz){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;g.add(m);return m};
   M2(sg,fm,0,.42,0,.5,.36,.34);           /* الجسم */
   M2(sg,fm,-.26,.4,.12,.3,.3,.18);M2(sg,fm,-.26,.4,-.12,.3,.3,.18); /* الفخذان */
   M2(sg,fm,.46,.62,0,.2,.19,.18);          /* الرأس */
   M2(sg,fm,.64,.57,0,.11,.09,.1);          /* الخطم */
   var e1=M2(sg,ear,.4,.98,.07,.06,.32,.05),e2=M2(sg,ear,.4,.98,-.07,.06,.32,.05);e1.rotation.z=-.25;e2.rotation.z=-.25;e1.rotation.x=.18;e2.rotation.x=-.18;
   var eyeM=new T.MeshStandardMaterial({color:0x07070a,roughness:.2,metalness:.2});
   M2(sg,eyeM,.58,.68,.11,.035,.035,.035);M2(sg,eyeM,.58,.68,-.11,.035,.035,.035);
   M2(sg,new T.MeshStandardMaterial({color:0xe7a3a8,roughness:.5}),.74,.58,0,.035,.03,.035);
   M2(sg,new T.MeshStandardMaterial({color:0xfafafa,roughness:1,bumpMap:D.fur,bumpScale:2}),-.5,.46,0,.14,.14,.14); /* ذيل أبيض */
   M2(sg,fm,.32,.12,.1,.07,.14,.05);M2(sg,fm,.32,.12,-.1,.07,.14,.05);M2(sg,fm,-.28,.07,.15,.2,.07,.07);M2(sg,fm,-.28,.07,-.15,.2,.07,.07);
   g.userData={fm:fm,ear:ear,e1:e1,e2:e2};g.visible=false;sc.add(g);D.pool.push(g)}
  /* الطيور الجارحة */
  D.hawks=[];
  for(i=0;i<5;i++){var h=new T.Group(),bm=new T.MeshStandardMaterial({color:0x4a2f1d,roughness:.8}),wm=new T.MeshStandardMaterial({color:0x5c3b24,roughness:.85,side:T.DoubleSide});
   var hb=new T.Mesh(sg,bm);hb.scale.set(.55,.2,.2);hb.castShadow=true;h.add(hb);
   var hh=new T.Mesh(sg,new T.MeshStandardMaterial({color:0xf0e6d6,roughness:.8}));hh.position.set(.5,.08,0);hh.scale.set(.18,.17,.16);hh.castShadow=true;h.add(hh);
   var bk=new T.Mesh(new T.ConeGeometry(.06,.2,8),new T.MeshStandardMaterial({color:0xe6b422,roughness:.5}));bk.rotation.z=-Math.PI/2;bk.position.set(.7,.05,0);h.add(bk);
   var tl=new T.Mesh(new T.BoxGeometry(.5,.02,.28),new T.MeshStandardMaterial({color:0x7a4b2a,roughness:.9}));tl.position.set(-.7,0,0);tl.castShadow=true;h.add(tl);
   var wl=new T.Group(),wr=new T.Group(),wg=new T.BoxGeometry(.5,.03,1.5);
   var w1=new T.Mesh(wg,wm);w1.position.set(0,0,.75);w1.castShadow=true;wl.add(w1);var w2=new T.Mesh(wg,wm);w2.position.set(0,0,-.75);w2.castShadow=true;wr.add(w2);h.add(wl);h.add(wr);
   h.userData={wl:wl,wr:wr};h.scale.setScalar(.7);h.visible=false;sc.add(h);D.hawks.push(h)}
  /* حلقات الإشارة للأرانب المستهدفة */
  D.rings=[];var rgm=new T.MeshBasicMaterial({color:0xef4444,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false});
  for(i=0;i<40;i++){var rn=new T.Mesh(new T.RingGeometry(.62,.72,28),rgm);rn.rotation.x=-Math.PI/2;rn.position.y=.03;rn.visible=false;sc.add(rn);D.rings.push(rn)}
 },function(D,P,t,dt){
  var T=D.T,soil=P.env===0,i,r,arr=M.rab.slice(),g,sc,al;
  D.ground.material.map=D.gtex[soil?0:1];D.ground.material.needsUpdate=true;
  D.sc.background=new T.Color(soil?0x8fb4d6:0xb9d3e6);D.sc.fog.color.setHex(soil?0x9db9d1:0xcfe0ee);D.sun.intensity=soil?2.3:1.9;D.hemi.intensity=soil?.75:1.05;
  /* قبعات ثلجية على الصنوبر */
  if(M.ph===2)arr=arr.concat(M.newb);
  for(i=0;i<D.pool.length;i++){g=D.pool[i];r=arr[i];
   if(!r){g.visible=false;continue}
   al=1;sc=1;var rot=0;
   if(r.dead){var fa=Math.max(0,1-(M.t-r.dead)/.7);if(fa<=0){g.visible=false;continue}sc=fa;rot=(1-fa)*1.4;al=fa}
   else if(M.ph===2&&M.newb.indexOf(r)<0&&M.pt>T_REP*.55)sc=Math.max(.2,1-(M.pt-T_REP*.55)/(T_REP*.45)*.8);
   if(M.ph===2&&M.newb.indexOf(r)>=0){if(M.pt<.25+M.newb.indexOf(r)/M.newb.length*.9){g.visible=false;continue}sc=.35+.65*Math.min(1,r.age)}
   var dk=dark(r),hp=Math.abs(Math.sin(r.hop))*.28*(r.age<1?0:1),f=g.userData.fm;
   r.tone=r.tone||(.85+Math.random()*.3);
   f.color.setHex(dk?0x5b3517:0xf3f3f0);f.color.multiplyScalar(dk?r.tone:Math.min(1,.96+(r.tone-1)*.2));
   f.emissive.setHex(r.mark&&M.ph===1&&!r.dead?0x5a0d0d:0x000000);
   g.userData.ear.color.copy(f.color);
   g.position.set(WX(r.x),hp,WZ(r.y));g.rotation.set(0,r.face>0?0:Math.PI,rot);g.scale.setScalar(sc*1.0);g.visible=true;
   g.userData.e1.rotation.z=-.25+Math.sin(r.hop*.5)*.05}
  /* حلقات */
  var rc=0;
  if(M.ph===1)for(i=0;i<M.hawk.length&&rc<D.rings.length;i++){var hk=M.hawk[i];if(hk.r.dead)continue;var rn=D.rings[rc++];rn.position.set(WX(hk.r.x),.03,WZ(hk.r.y));rn.scale.setScalar(1+.12*Math.sin(M.t*8));rn.visible=true}
  for(;rc<D.rings.length;rc++)D.rings[rc].visible=false;
  /* الطيور */
  var nh=M.ph===1&&P.pred>0?Math.min(4,Math.ceil(P.pred/3)):0,hi=0,fl=Math.sin(M.t*14)*.5;
  for(i=0;i<D.hawks.length;i++)D.hawks[i].visible=false;
  if(M.ph===1){
   for(i=0;i<nh;i++){var h=D.hawks[hi++],an=M.t*.9+i*1.7,rr=7+i;h.position.set(Math.cos(an)*rr*1.25,7+Math.sin(M.t+i)*.5,Math.sin(an)*rr*.7);h.rotation.y=-an-Math.PI/2*-1+Math.PI;h.userData.wl.rotation.x=fl;h.userData.wr.rotation.x=-fl;h.visible=true}
   for(i=0;i<M.hawk.length&&hi<D.hawks.length;i++){var hk2=M.hawk[i],dtm=M.pt-hk2.th,hx=null,hy,ox,u;
    if(dtm>-.5&&dtm<0){u=(dtm+.5)/.5;ox=(1-u)*3;hy=.6+(1-u)*(1-u)*5.6}else if(dtm>=0&&dtm<.5){u=dtm/.5;ox=-u*3;hy=.6+u*u*5.6}else continue;
    var hh=D.hawks[hi++];hh.position.set(WX(hk2.r.x)+ox,hy,WZ(hk2.r.y));hh.rotation.set(0,dtm<0?0:Math.PI,dtm<0?-.9:.9);hh.userData.wl.rotation.x=.25;hh.userData.wr.rotation.x=-.25;hh.visible=true}}
  A3.orbit(23,0,0,.3,.2)},[10,52,296,184]);
 function nat3d(P){
  Q3.use();var nm=Q3.on;void nm;
  Q3.tick(M.paused?0:.016);
  return A3.draw(P,M.t,.016)}
 function advance(P,dt){
  var sp=[0,.6,1,1.6,2.4][P.spd],d=dt*sp,i,r;
  M.t+=d;
  for(i=0;i<M.rab.length;i++){r=M.rab[i];r.hop+=d*5;r.x+=r.vx*d;r.y+=r.vy*d;r.vx+=(Math.random()-.5)*60*d;r.vy+=(Math.random()-.5)*60*d;r.vx=Math.max(-14,Math.min(14,r.vx));r.vy=Math.max(-14,Math.min(14,r.vy));
   if(r.x<FX0+8){r.x=FX0+8;r.vx=Math.abs(r.vx)}if(r.x>FX1-8){r.x=FX1-8;r.vx=-Math.abs(r.vx)}if(r.y<FY0+14){r.y=FY0+14;r.vy=Math.abs(r.vy)}if(r.y>FY1-12){r.y=FY1-12;r.vy=-Math.abs(r.vy)}
   if(r.vx>1)r.face=1;else if(r.vx<-1)r.face=-1;
   if(r.age<1)r.age=Math.min(1,r.age+d/.8)}
  var lim=M.ph===0?T_SHOW:M.ph===1?T_PRED:T_REP;
  if(M.skip){M.pt=lim;M.skip=0}
  M.pt+=d;
  if(M.ph===1){for(i=0;i<M.hawk.length;i++){var hk=M.hawk[i];if(!hk.r.dead&&M.pt>=hk.th)hk.r.dead=M.t}}
  if(M.ph===2){for(i=0;i<M.newb.length;i++){r=M.newb[i];r.hop+=d*5;if(r.age<1)r.age=Math.min(1,r.age+d/.9)}}
  if(M.pt>=lim){
   if(M.ph===0){M.ph=1;M.pt=0;startPred(P)}
   else if(M.ph===1){M.ph=2;M.pt=0;startRepro(P)}
   else{M.rab=M.newb;M.newb=[];M.pairs=[];M.gen++;M.ph=0;M.pt=0;M.hawk=[];record(P);
    var h=M.hist[M.hist.length-1];M.rows.push({g:M.gen,d:h.g[0]+h.g[1],w:h.g[2],q:h.q,c:M.caught});if(M.rows.length>4)M.rows.shift()}}}
 /* ===== رسم الأرنب ===== */
 function bunny(r,al,sc){
  var dk=dark(r),hp=Math.abs(Math.sin(r.hop))*3*(r.age<1?0:1),x=r.x,y=r.y-hp,f=r.face,s=sc||1;
  cx.save();cx.globalAlpha=al;cx.translate(x,y);cx.scale(s*f,s);
  cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(0,hp+5,7,2.2,0,0,7);cx.fill();
  var body=dk?'#6b3f1d':'#f8fafc',edge=dk?'#2a1608':'#94a3b8';
  cx.fillStyle=body;cx.strokeStyle=edge;cx.lineWidth=.9;
  cx.beginPath();cx.ellipse(0,0,7.5,5,0,0,7);cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(6,-3,3.6,3.2,0,0,7);cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(5,-9,1.5,4.2,.2,0,7);cx.fill();cx.stroke();cx.beginPath();cx.ellipse(8,-8.6,1.4,3.8,-.1,0,7);cx.fill();cx.stroke();
  cx.fillStyle=dk?'#f8fafc':'#0f172a';cx.beginPath();cx.arc(7.4,-3.6,.8,0,7);cx.fill();
  cx.fillStyle=body;cx.beginPath();cx.arc(-7.4,-.6,2.2,0,7);cx.fill();cx.stroke();
  cx.restore()}
 function hawkShape(x,y,sz,rot){cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.fillStyle='#7f1d1d';cx.strokeStyle='#fca5a5';cx.lineWidth=.8;cx.beginPath();cx.moveTo(0,sz);cx.lineTo(-sz*1.6,-sz*.5);cx.quadraticCurveTo(0,-sz*.1,sz*1.6,-sz*.5);cx.closePath();cx.fill();cx.stroke();cx.restore()}
 function scene(P){
  var soil=P.env===0;
  cx.fillStyle=soil?'#3a2a1c':'#dbe7f0';cx.fillRect(10,52,296,184);
  /* نسيج الأرض */
  var i;cx.fillStyle=soil?'rgba(20,10,4,.35)':'rgba(255,255,255,.65)';for(i=0;i<46;i++){var a=Math.sin(i*91.7)*4375.85,b=Math.sin(i*47.3)*9231.1;var px=12+(a-Math.floor(a))*290,py=54+(b-Math.floor(b))*178;cx.beginPath();cx.ellipse(px,py,5+(i%4)*2,1.6+(i%3),0,0,7);cx.fill()}
  /* الأرانب */
  var arr=M.rab.slice().sort(function(u,w){return u.y-w.y}),r,k;
  for(k=0;k<arr.length;k++){r=arr[k];var al=1;if(r.dead){var fa=Math.max(0,1-(M.t-r.dead)/.6);al=fa;if(fa<=0)continue}
   else if(M.ph===2&&M.pt>T_REP*.55){al=Math.max(.15,1-(M.pt-T_REP*.55)/(T_REP*.45)*.85)}
   if(r.mark&&M.ph===1&&!r.dead)cx.globalAlpha=1;
   bunny(r,al,1);
   if(r.dead&&al>0){QT('✕',r.x,r.y-10,'rgba(239,68,68,'+al+')',11)}
   else if(r.mark&&M.ph===1&&!r.dead){cx.strokeStyle='rgba(239,68,68,.7)';cx.lineWidth=1;cx.setLineDash([2,2]);cx.beginPath();cx.arc(r.x,r.y-2,10,0,7);cx.stroke();cx.setLineDash([])}}
  /* الأبناء الجدد */
  if(M.ph===2){for(k=0;k<M.newb.length;k++){r=M.newb[k];if(M.pt<.25+k/M.newb.length*.9)continue;bunny(r,Math.min(1,r.age*1.4),.35+.65*Math.min(1,r.age))}
   cx.strokeStyle='rgba(244,114,182,.5)';cx.lineWidth=1;for(k=0;k<M.pairs.length;k++){var pp=M.pairs[k];cx.beginPath();cx.moveTo(pp[0].x,pp[0].y-6);cx.lineTo(pp[1].x,pp[1].y-6);cx.stroke()}
   QT('♥',150,60,'#f472b6',12)}
  /* الطيور المفترسة */
  if(M.ph===1){var nh=P.pred===0?0:Math.min(4,Math.ceil(P.pred/3));
   for(k=0;k<M.hawk.length;k++){var hk=M.hawk[k],dtm=M.pt-hk.th,hx,hy,sx=hk.r.x,top=FY0-8;
    if(dtm>-.45&&dtm<0){var u=(dtm+.45)/.45;hx=sx+(1-u)*30;hy=top+u*(hk.r.y-8-top);hawkShape(hx,hy,5,Math.PI)}
    else if(dtm>=0&&dtm<.4){var u2=dtm/.4;hx=sx-u2*30;hy=hk.r.y-8-u2*(hk.r.y-8-top);hawkShape(hx,hy,5,0)}}
   for(k=0;k<nh;k++){var ox=FX0+30+((M.t*(14+k*4)+k*80)%(FX1-FX0-40)),oy=FY0-2+Math.sin(M.t*2+k)*3;hawkShape(ox,oy,4.5,0)}}
  QT(soil?L('تربة داكنة','Dark soil'):L('أرض ثلجية','Snow'),22,64,soil?'#e2e8f0':'#475569',7.4,'left');
  var pn=[L('عرض الجيل','Showing the generation'),L('الطيور تصطاد','Predators hunt'),L('التزاوج والتكاثر','Mating and reproduction')][M.ph];
  QT(pn,296,229,soil?'#fde68a':'#7c2d12',7.4,'right')}
 /* ===== القراءات والرسوم ===== */
 function readouts(P){
  var F=fit(P),h=M.hist[M.hist.length-1]||{q:.5,g:[0,0,0]},dd=h.g[0]+h.g[1],ww=h.g[2],q=h.q;
  box(312,34,322,82);var tx=322;
  QT(L('الجيل','Generation')+' '+M.gen+'   ·   N = '+M.rab.length,tx,48,'#e2e8f0',9,'left');
  QT(L('أرانب داكنة','Dark rabbits')+': '+dd+' (DD '+h.g[0]+' + Dd '+h.g[1]+')   ·   '+L('بيضاء','White')+': '+ww+' (dd)',tx,62,'#fde68a',7.8,'left');
  QT('q = f(D) = '+f2(q)+'     p = f(d) = '+f2(1-q),tx,76,'#fbbf24',8.6,'left');
  QT(L('اللياقة','Fitness')+':  w(dark) = '+f2(F.wD)+'    w(white) = '+f2(F.wd),tx,90,'#93c5fd',8.2,'left');
  QT(L('صِيد في هذا الجيل','Caught this generation')+': '+M.caught+'   ·   '+L('الطفرة','Mutation')+' '+(P.mut)+'%',tx,104,'#fca5a5',7.8,'left');
  if(P.mut===0&&(q<.001||q>.999))QT(L('تثبّت أحد الأليلين','One allele is fixed'),628,48,'#86efac',7.4,'right')}
 function graph(P){
  box(312,120,322,120);var gx0=344,gx1=620,gy0=210,gy1=146,xm=Math.max(20,Math.ceil((M.hist.length+4)/10)*10),i;
  QT(L('تكرار الأليل D (الداكن) عبر الأجيال (المحور الأفقي: الجيل)','Frequency of the dark allele D vs generation'),322,132,'#cbd5e1',7.6,'left');
  seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
  for(i=0;i<=4;i++){var yy=gy0-i/4*(gy0-gy1);seg(gx0,yy,gx1,yy,'#1e293b',1);QT(String(i*25),gx0-4,yy+2.5,'#64748b',6.3,'right')}
  for(i=0;i<=xm;i+=xm/5)QT(String(i),gx0+i/xm*(gx1-gx0),gy0+9,'#64748b',6.3);
  QT('%',gx0-14,gy1-6,'#64748b',6.3);
  /* المنحنى النظري (انتخاب فقط بلا انحراف وراثي) */
  cx.strokeStyle='rgba(34,211,238,.9)';cx.lineWidth=1.3;cx.setLineDash([4,3]);cx.beginPath();
  for(i=0;i<M.th.length;i++){var X=gx0+i/xm*(gx1-gx0),Y=gy0-M.th[i]*(gy0-gy1);if(i)cx.lineTo(X,Y);else cx.moveTo(X,Y)}cx.stroke();cx.setLineDash([]);
  cx.strokeStyle='#f59e0b';cx.lineWidth=1.9;cx.beginPath();
  for(i=0;i<M.hist.length;i++){X=gx0+i/xm*(gx1-gx0);Y=gy0-M.hist[i].q*(gy0-gy1);if(i)cx.lineTo(X,Y);else cx.moveTo(X,Y)}cx.stroke();
  var lh=M.hist[M.hist.length-1];if(lh){dot(gx0+(M.hist.length-1)/xm*(gx1-gx0),gy0-lh.q*(gy0-gy1),'#fde047',3.4)}
  cx.strokeStyle='#f59e0b';cx.lineWidth=2;cx.beginPath();cx.moveTo(330,232);cx.lineTo(350,232);cx.stroke();QT(L('المقيس','measured'),354,234,'#cbd5e1',6.6,'left');
  cx.strokeStyle='#22d3ee';cx.lineWidth=1.4;cx.setLineDash([4,3]);cx.beginPath();cx.moveTo(410,232);cx.lineTo(430,232);cx.stroke();cx.setLineDash([]);QT(L('نظري: q′ = q·w_D / w̄','theory: q′ = q·w_D / w̄'),434,234,'#67e8f9',6.6,'left')}
 function genobars(P){
  box(8,240,300,76);var h=M.hist[M.hist.length-1]||{q:.5,g:[0,0,0]},q=h.q,n=Math.max(1,M.rab.length),act=[h.g[0]/n,h.g[1]/n,h.g[2]/n],ex=[q*q,2*q*(1-q),(1-q)*(1-q)],cl=['#92400e','#b45309','#f1f5f9'],lb=['DD','Dd','dd'],r,i;
  QT(L('الأنماط الجينية: المقيسة مقابل هاردي–واينبرج (q², 2pq, p²)','Genotypes: measured vs Hardy–Weinberg (q², 2pq, p²)'),16,252,'#cbd5e1',7.2,'left');
  var rw=[[act,L('المقيس','Measured'),266],[ex,L('المتوقع','Expected'),288]];
  for(r=0;r<2;r++){var x=70,y=rw[r][2]-12,w=224;QT(rw[r][1],64,y+8,'#94a3b8',7,'right');
   for(i=0;i<3;i++){var ww=rw[r][0][i]*w;cx.fillStyle=cl[i];cx.fillRect(x,y,Math.max(0,ww),11);if(ww>26)QT(lb[i]+' '+pc(rw[r][0][i]),x+ww/2,y+8.5,i===2?'#0f172a':'#fff',6.6);x+=ww}
   cx.strokeStyle='#334155';cx.lineWidth=1;cx.strokeRect(70,y,224,11)}
  QT(L('إن اتفق الشريطان فلا انتخاب أو انحراف كبير في هذا الجيل','Matching bars mean random mating with little drift'),158,312,'#64748b',6.4)}
 function table(P){
  box(312,242,322,74);var cxs=[322,364,420,484,548],hd=[L('الجيل','Gen'),L('داكن','Dark'),L('أبيض','White'),'q = f(D)',L('صِيد','Caught')],i;
  for(i=0;i<5;i++)QT(hd[i],cxs[i],254,'#7dd3fc',7,'left');seg(318,258,628,258,'#243449',1);
  for(i=0;i<M.rows.length;i++){var o=M.rows[i],y=269+i*11;QT(String(o.g),cxs[0],y,'#e2e8f0',7.5,'left');QT(String(o.d),cxs[1],y,'#fbbf24',7.5,'left');QT(String(o.w),cxs[2],y,'#e2e8f0',7.5,'left');QT(f2(o.q),cxs[3],y,'#fde68a',7.5,'left');QT(String(o.c),cxs[4],y,'#fca5a5',7.5,'left')}
  if(!M.rows.length)QT(L('يُسجَّل كل جيل جديد هنا','Each new generation is logged here'),470,288,'#64748b',7);
  void P}
 function draw(P){
  var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
  box(8,34,300,206);QT(L('جماعة أرانب: D داكن سائد · d أبيض متنحٍّ','Rabbit population: D dark dominant · d white recessive'),158,47,'#e2e8f0',7.8);
  cx.save();cx.beginPath();cx.roundRect(10,52,296,184,6);cx.clip();var ok3=false;try{ok3=nat3d(P)}catch(e){ok3=false}if(!ok3)scene(P);else QT(L('اسحب للتدوير · العجلة أو القرصة للتكبير','Drag to rotate · wheel or pinch to zoom'),158,229,'rgba(30,41,59,.85)',6.6);cx.restore();
  readouts(P);graph(P);genobars(P);table(P);H.btns(M.paused);
  cx.restore();cx.__noMat=nm}
 S[KEY]={c:[H.ctl('env','البيئة: 0 تربة داكنة · 1 أرض ثلجية',0,1,1,1,'Environment: 0 dark soil · 1 snow'),
    H.ctl('pred','قوة الافتراس (عدد الطيور المفترسة)',0,10,1,6,'Predation strength (number of predators)'),
    H.ctl('p0','النسبة الابتدائية للأليل الداكن D (%)',10,90,10,50,'Initial frequency of the dark allele D (%)'),
    H.ctl('mut','معدل الطفرة لكل أليل في الجيل (%)',0,5,.5,1,'Mutation rate per allele per generation (%)'),
    H.ctl('spd','سرعة الأجيال',1,4,1,2,'Generation speed')],
  f:__yqL("b749313ffc",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get pv(){return pv},set pv(_v_){pv=_v_},get fit(){return fit},set fit(_v_){fit=_v_},get M(){return M},set M(_v_){M=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get init(){return init},set init(_v_){init=_v_},get advance(){return advance},set advance(_v_){advance=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
 var BANK=[
  ['الانتخاب الطبيعي يعني أن الأفراد الأنسب للبيئة:','يتركون نسلًا أكثر','يموتون أولًا','لا يتكاثرون'],
  ['في أرض ثلجية يكون الأرنب الأبيض:','أقل عرضة للافتراس','أكثر عرضة للافتراس','لا يتأثر بالافتراس'],
  ['تكرار الأليل هو:','نسبة وجود الأليل بين كل أليلات الجماعة','عدد الأرانب الداكنة','حجم الجماعة'],
  ['إذا كان الأليل D سائدًا فالأرنب Dd يكون:','داكنًا','أبيض','نصف داكن'],
  ['مصدر الصفات الجديدة في الجماعة هو:','الطفرات','الافتراس','الطعام'],
  ['في جماعة صغيرة قد يتغير تكرار الأليل صدفة، ويسمى ذلك:','الانحراف الوراثي','الهجرة','الطفرة المفيدة'],
  ['إذا كان q = 0.4 فإن تكرار النمط dd وفق هاردي–واينبرج يساوي:','0.36','0.16','0.48'],
  ['كلما زاد عدد المفترسات صار تناقص اللون البارز في البيئة:','أسرع','أبطأ','لا يتغير']];
 H.hook(KEY,M,'YQ_JL_NAT');
 S[KEY].__jl=1;
})();

/* ===== الجولة الثانية والعشرون (26 ديسمبر 2026): آخر خمس تجارب «محاكاة مدمجة» تصبح من تصميمنا ===== 
   النظام الشمسي (three.js) · بناء جزيء (three.js) · الجاذبية والأفلاك · الطفو · الكثافة (JavaLab)
   YQ_3D_SOL / YQ_3D_MOL / YQ_JL_GRV / YQ_JL_BUO / YQ_JL_DEN = false قبل التحميل تعيد المدخل القديم */
(function(){
 if(!window.__jlP12||!window.__h3)return;
 var H=window.__jlP12,L=H.L,seg=H.seg,box=H.box,dot=H.dot;
 function f1(x){return x.toFixed(1)}function f2(x){return x.toFixed(2)}function f3(x){return x.toFixed(3)}
 var SUPS={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
 function sup(n){var s=String(n),o='',i;for(i=0;i<s.length;i++)o+=SUPS[s.charAt(i)]||s.charAt(i);return o}
 function sci(x,d){if(!(x>0))return'0';var e=Math.floor(Math.log(x)/Math.LN10+1e-9),m=x/Math.pow(10,e);if(m>=9.995){m=1;e++}return m.toFixed(d==null?2:d)+'×10'+sup(e)}
 function pre(){cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320)}
 function proj(D,x,y,z,R){var v=new D.T.Vector3(x,y,z);v.project(D.cam);return[R[0]+(v.x+1)/2*R[2],R[1]+(1-v.y)/2*R[3]]}

 /* ================= النظام الشمسي (three.js) ================= */
 (function(){
  var KEY='x3_sol8';if(S[KEY]||window.YQ_3D_SOL===false)return;window.YQ_3D_SOL=true;
  H.later('sol',KEY,{pl:3,spd:3,vw:1},'YQ_3D_SOL');
  var PL=[['عطارد','Mercury',.387,2440,0xa8a29e],['الزهرة','Venus',.723,6052,0xe8c27a],['الأرض','Earth',1,6371,0x3b82f6],['المريخ','Mars',1.524,3390,0xdc5a2c],['المشتري','Jupiter',5.203,69911,0xd9a066],['زحل','Saturn',9.537,58232,0xe6cf8c],['أورانوس','Uranus',19.19,25362,0x7fd6e0],['نبتون','Neptune',30.07,24622,0x4f6bd8]];
  var YPS=[.1,.3,1,3,10],M={t:0,paused:false,step:0,last:null,yr:0,reset:function(){M.t=0;M.paused=false;M.last=null;M.yr=0}};
  function ph(v){return{pl:Math.max(1,Math.min(8,Math.round(+v.pl))),spd:Math.max(1,Math.min(5,Math.round(+v.spd))),vw:Math.max(0,Math.min(1,Math.round(+v.vw)))}}
  function rd(a){return 3.2*Math.pow(a,.45)}
  function pr(i){return .26+.5*Math.pow(PL[i][3]/69911,.4)}
  function per(i){return Math.pow(PL[i][2],1.5)}
  var R=[8,34,330,282];
  var A3=window.__h3(KEY,'YQ_3D_SOL',function(D,T){
   var sc=D.sc,i,k;sc.background=new T.Color(0x01030a);
   var sp=[];for(i=0;i<500;i++){var a=Math.sin(i*78.233)*43758.5453;a=(a-Math.floor(a))*6.283;var z=Math.sin(i*39.346)*43758.5453;z=(z-Math.floor(z))*2-1;var q=Math.sqrt(1-z*z);sp.push(200*q*Math.cos(a),200*z,200*q*Math.sin(a))}
   var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(g,new T.PointsMaterial({color:0xffffff,size:1.5,sizeAttenuation:false,transparent:true,opacity:.7})));
   sc.add(new T.AmbientLight(0x404858,1.1));var pl=new T.PointLight(0xfff2cf,3.6,0,0);sc.add(pl);
   var c=document.createElement('canvas');c.width=c.height=128;var gx=c.getContext('2d'),gr=gx.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(255,240,180,1)');gr.addColorStop(.3,'rgba(255,190,80,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');gx.fillStyle=gr;gx.fillRect(0,0,128,128);
   var tx=new T.CanvasTexture(c);D.sun=new T.Mesh(new T.SphereGeometry(1.15,32,24),new T.MeshBasicMaterial({color:0xffc83a}));sc.add(D.sun);
   var gl=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gl.scale.set(6.5,6.5,1);sc.add(gl);
   D.pm=[];D.ol=[];D.ph=[];
   for(i=0;i<8;i++){var r=rd(PL[i][2]),pts=[];for(k=0;k<=128;k++){var an=k/128*6.2832;pts.push(new T.Vector3(Math.cos(an)*r,0,Math.sin(an)*r))}
    var ln=new T.LineLoop(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0x64748b,transparent:true,opacity:.45}));sc.add(ln);D.ol.push(ln);
    var m=new T.Mesh(new T.SphereGeometry(pr(i),28,20),new T.MeshStandardMaterial({color:PL[i][4],roughness:.75,metalness:.05}));sc.add(m);D.pm.push(m)}
   var rg=new T.Mesh(new T.RingGeometry(pr(5)*1.35,pr(5)*2.3,64),new T.MeshBasicMaterial({color:0xcdb98a,side:T.DoubleSide,transparent:true,opacity:.7}));rg.rotation.x=Math.PI/2-.45;D.pm[5].add(rg);
   D.moon=new T.Mesh(new T.SphereGeometry(.12,16,12),new T.MeshStandardMaterial({color:0xcbd5e1,roughness:1}));sc.add(D.moon);
   D.sel=new T.Mesh(new T.RingGeometry(1,1.12,40),new T.MeshBasicMaterial({color:0xfde047,side:T.DoubleSide,transparent:true,opacity:.9,depthWrite:false}));sc.add(D.sel);
  },function(D,P,t,dt){
   var i;for(i=0;i<8;i++){var r=rd(PL[i][2]),an=M.yr*6.2832/per(i)+i*.9;D.pm[i].position.set(Math.cos(an)*r,0,Math.sin(an)*r);D.pm[i].rotation.y+=dt*(i===4?2:.6);
    D.ol[i].material.opacity=i===P.pl-1?.95:.35;D.ol[i].material.color.setHex(i===P.pl-1?0xfde047:0x64748b)}
   var ea=D.pm[2].position,ma=M.yr*6.2832*12.37;D.moon.position.set(ea.x+Math.cos(ma)*.75,.05,ea.z+Math.sin(ma)*.75);
   var sp=D.pm[P.pl-1].position;D.sel.position.copy(sp);D.sel.scale.setScalar(pr(P.pl-1)*1.9);D.sel.lookAt(D.cam.position);
   A3.orbit(P.vw?30:34,0,0,0,P.vw?.15:.9)},R);
  function draw(P,C){
   var i,sel=P.pl-1,pk=PL[sel];pre();
   box(8,34,330,282);
   var ok=A3.draw(P,M.t,0);
   if(ok){cx.save();cx.beginPath();cx.rect(9,35,328,280);cx.clip();var D=A3.D;D.cam.updateMatrixWorld();
    for(i=0;i<8;i++){var q=proj(D,D.pm[i].position.x,D.pm[i].position.y+pr(i)+.35,D.pm[i].position.z,R);QT(L(PL[i][0],PL[i][1]),q[0],q[1],i===sel?'#fde047':'#cbd5e1',i===sel?8.5:7)}
    cx.restore()}
   else{cx.save();cx.beginPath();cx.rect(9,35,328,280);cx.clip();cx.fillStyle='#050b18';cx.fillRect(9,35,328,280);var v=Q3.view(173,175,10);
    dot(173,175,'#fbbf24',8);for(i=0;i<8;i++){var r=rd(PL[i][2]),an=M.yr*6.2832/per(i)+i*.9,p=v(Math.cos(an)*r,0,Math.sin(an)*r);cx.strokeStyle=i===sel?'#fde047':'#334155';cx.lineWidth=1;cx.beginPath();for(var k=0;k<=60;k++){var a2=k/60*6.2832,pp=v(Math.cos(a2)*r,0,Math.sin(a2)*r);k?cx.lineTo(pp[0],pp[1]):cx.moveTo(pp[0],pp[1])}cx.stroke();dot(p[0],p[1],'#'+('000000'+PL[i][4].toString(16)).slice(-6),3+pr(i)*5);QT(L(PL[i][0],PL[i][1]),p[0],p[1]-9,'#cbd5e1',7)}cx.restore()}
   QT(L('اسحب للتدوير · العجلة أو القرصة للتكبير · المسافات والأحجام مضغوطة للرسم','Drag to rotate · wheel/pinch to zoom · distances and sizes are compressed'),173,309,'#94a3b8',6.4);
   /* القراءات */
   box(344,34,290,98);var a=pk[2],T=per(sel),v=29.78/Math.sqrt(a),tx=352;
   QT(L(pk[0],pk[1])+'  ·  '+L('الكوكب رقم','planet #')+(sel+1),tx,48,'#fde047',9,'left');
   QT('a = '+f3(a)+' AU = '+f1(a*149.598)+' '+L('مليون كم','million km'),tx,62,'#e2e8f0',8.2,'left');
   QT('T = a³ᐟ² = '+(T<1?f3(T):T<10?f2(T):f1(T))+' '+L('سنة','yr')+'  ('+Math.round(T*365.25)+' '+L('يوم','days')+')',tx,76,'#fde68a',8.4,'left');
   QT('v = 2πa/T = '+f2(v)+' km/s',tx,90,'#93c5fd',8.4,'left');
   QT('T² / a³ = '+f3(T*T/(a*a*a))+' '+L('(قانون كبلر الثالث)',"(Kepler's third law)"),tx,104,'#86efac',8.2,'left');
   QT(L('ضوء الشمس يصل خلال','Sunlight arrives in')+' '+f1(8.317*a)+' '+L('دقيقة','min')+'   ·   R = '+Math.round(pk[3])+' km',tx,118,'#94a3b8',7.4,'left');
   /* الرسم اللوغاريتمي T مقابل a */
   box(344,136,290,92);QT(L('كبلر الثالث: log T مقابل log a (ميل 1.5)','Kepler III: log T vs log a (slope 1.5)'),352,148,'#cbd5e1',7.6,'left');
   var gx0=372,gx1=620,gy0=214,gy1=158,la0=Math.log(.3),la1=Math.log(40),lt0=Math.log(.15),lt1=Math.log(250);
   function gx(a2){return gx0+(Math.log(a2)-la0)/(la1-la0)*(gx1-gx0)}function gy(t2){return gy0-(Math.log(t2)-lt0)/(lt1-lt0)*(gy0-gy1)}
   seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
   cx.strokeStyle='rgba(34,211,238,.6)';cx.lineWidth=1.2;cx.setLineDash([4,3]);cx.beginPath();cx.moveTo(gx(.3),gy(Math.pow(.3,1.5)));cx.lineTo(gx(40),gy(Math.pow(40,1.5)));cx.stroke();cx.setLineDash([]);
   for(i=0;i<8;i++)dot(gx(PL[i][2]),gy(per(i)),i===sel?'#fde047':'#'+('000000'+PL[i][4].toString(16)).slice(-6),i===sel?4.2:2.8);
   var tk=[.5,1,5,10,30];for(i=0;i<tk.length;i++){QT(String(tk[i]),gx(tk[i]),gy0+9,'#64748b',6.4)}QT('a (AU)',gx1+4,gy0+9,'#64748b',6.2,'right');
   var ty=[.5,1,10,100];for(i=0;i<ty.length;i++)QT(String(ty[i]),gx0-4,gy(ty[i])+2.5,'#64748b',6.4,'right');QT('T (yr)',gx0+4,gy1-4,'#64748b',6.2,'left');
   /* الجدول */
   box(344,232,290,84);var cxs=[352,420,488,548],hd=[L('الكوكب','Planet'),'a (AU)','T (yr)','v (km/s)'];
   for(i=0;i<4;i++)QT(hd[i],cxs[i],243,'#7dd3fc',6.8,'left');
   for(i=0;i<8;i++){var cc=i===sel?'#fde047':'#cbd5e1',y=252+i*8.3,c2=i<4?0:1;void c2;QT(L(PL[i][0],PL[i][1]),cxs[0],y,cc,6.6,'left');QT(f2(PL[i][2]),cxs[1],y,cc,6.6,'left');QT(per(i)<10?f2(per(i)):f1(per(i)),cxs[2],y,cc,6.6,'left');QT(f1(29.78/Math.sqrt(PL[i][2])),cxs[3],y,cc,6.6,'left')}
   QT(L('السنة الحالية','Elapsed')+': '+f1(M.yr)+' '+L('سنة','yr'),626,309,'#94a3b8',7,'right');
   H.btns(M.paused);cx.restore()}
  S[KEY]={c:[H.ctl('pl','الكوكب المحدد: 1 عطارد … 3 الأرض … 5 المشتري … 8 نبتون',1,8,1,3,'Selected planet: 1 Mercury … 3 Earth … 5 Jupiter … 8 Neptune'),H.ctl('spd','سرعة الزمن: 1 بطيء … 5 سريع جدًا (سنة/ثانية)',1,5,1,3,'Time speed: 1 slow … 5 very fast (years/s)'),H.ctl('vw','زاوية الرؤية: 0 من الأعلى · 1 مائلة',0,1,1,1,'View: 0 top-down · 1 tilted')],
   f:__yqL("c7b614dded",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get PL(){return PL},set PL(_v_){PL=_v_},get per(){return per},set per(_v_){per=_v_},get L(){return L},set L(_v_){L=_v_},get f3(){return f3},set f3(_v_){f3=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get M(){return M},set M(_v_){M=_v_},get YPS(){return YPS},set YPS(_v_){YPS=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
  var BANK=[['أقرب كوكب إلى الشمس هو:','عطارد','الزهرة','المريخ'],['كلما ابتعد الكوكب عن الشمس فإن مدة دورته:','تزداد','تقل','لا تتغير'],['وفق قانون كبلر الثالث فإن T² (بالسنوات) تساوي:','a³ (بالوحدات الفلكية)','a²','a'],['الوحدة الفلكية AU هي:','متوسط بعد الأرض عن الشمس','نصف قطر الشمس','سرعة الضوء'],['الكوكب الأسرع في مداره حول الشمس هو:','عطارد','نبتون','المشتري'],['مدة دورة الأرض حول الشمس:','سنة واحدة','شهر','يوم']];
  H.hook(KEY,M,'YQ_3D_SOL');S[KEY].__d3=1;
 })();

 /* ================= بناء جزيء (three.js) ================= */
 (function(){
  var KEY='x3_mol8';if(S[KEY]||window.YQ_3D_MOL===false)return;window.YQ_3D_MOL=true;
  H.later('mol',KEY,{m:0,st:0},'YQ_3D_MOL');
  var EL={H:{c:0xf8fafc,r:.37,vr:1.2,m:1.008,en:2.2,ve:1},C:{c:0x374151,r:.77,vr:1.7,m:12.011,en:2.55,ve:4},N:{c:0x3b82f6,r:.7,vr:1.55,m:14.007,en:3.04,ve:5},O:{c:0xef4444,r:.66,vr:1.52,m:15.999,en:3.44,ve:6},Cl:{c:0x22c55e,r:.99,vr:1.75,m:35.45,en:3.16,ve:7}};
  function nrm(v){var l=Math.sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2]);return[v[0]/l,v[1]/l,v[2]/l]}
  function water(){var h=104.5*Math.PI/360,d=.96;return[['O',0,0,0],['H',d*Math.sin(h),d*Math.cos(h),0],['H',-d*Math.sin(h),d*Math.cos(h),0]]}
  function nh3(){var ca=Math.sqrt((Math.cos(107*Math.PI/180)+.5)/1.5),al=Math.acos(ca),d=1.01,o=[['N',0,0,0]],i;for(i=0;i<3;i++){var b=i*2.0944;o.push(['H',d*Math.sin(al)*Math.cos(b),d*Math.cos(al),d*Math.sin(al)*Math.sin(b)])}return o}
  function ch4(){var d=1.09,o=[['C',0,0,0]],s=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],i;for(i=0;i<4;i++){var u=nrm(s[i]);o.push(['H',u[0]*d,u[1]*d,u[2]*d])}return o}
  var MOL=[
   {f:'H₂O',n:'الماء',e:'Water',at:water(),bd:[[0,1,1],[0,2,1]],lp:2,sh:'منحنٍ',se:'Bent',ang:'104.5°',pol:1,ex:'H–O–H'},
   {f:'CO₂',n:'ثاني أكسيد الكربون',e:'Carbon dioxide',at:[['C',0,0,0],['O',1.16,0,0],['O',-1.16,0,0]],bd:[[0,1,2],[0,2,2]],lp:4,sh:'خطي',se:'Linear',ang:'180°',pol:0,ex:'O=C=O'},
   {f:'NH₃',n:'الأمونيا',e:'Ammonia',at:nh3(),bd:[[0,1,1],[0,2,1],[0,3,1]],lp:1,sh:'هرم ثلاثي',se:'Trigonal pyramidal',ang:'107°',pol:1,ex:'NH₃'},
   {f:'CH₄',n:'الميثان',e:'Methane',at:ch4(),bd:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],lp:0,sh:'رباعي أوجه',se:'Tetrahedral',ang:'109.5°',pol:0,ex:'CH₄'},
   {f:'HCl',n:'كلوريد الهيدروجين',e:'Hydrogen chloride',at:[['H',-.64,0,0],['Cl',.63,0,0]],bd:[[0,1,1]],lp:3,sh:'خطي',se:'Linear',ang:'—',pol:1,ex:'H–Cl'},
   {f:'H₂',n:'الهيدروجين',e:'Hydrogen',at:[['H',-.37,0,0],['H',.37,0,0]],bd:[[0,1,1]],lp:0,sh:'خطي',se:'Linear',ang:'—',pol:0,ex:'H–H'},
   {f:'O₂',n:'الأكسجين',e:'Oxygen',at:[['O',-.605,0,0],['O',.605,0,0]],bd:[[0,1,2]],lp:4,sh:'خطي',se:'Linear',ang:'—',pol:0,ex:'O=O'},
   {f:'N₂',n:'النيتروجين',e:'Nitrogen',at:[['N',-.55,0,0],['N',.55,0,0]],bd:[[0,1,3]],lp:2,sh:'خطي',se:'Linear',ang:'—',pol:0,ex:'N≡N'}];
  var M={t:0,paused:false,step:0,last:null,reset:function(){M.t=0;M.paused=false;M.last=null}};
  function ph(v){return{m:Math.max(0,Math.min(7,Math.round(+v.m))),st:Math.max(0,Math.min(1,Math.round(+v.st)))}}
  function dist(m,b){var a=m.at[b[0]],c=m.at[b[1]];return Math.sqrt(Math.pow(a[1]-c[1],2)+Math.pow(a[2]-c[2],2)+Math.pow(a[3]-c[3],2))}
  var R=[8,34,320,282],key='';
  var A3=window.__h3(KEY,'YQ_3D_MOL',function(D,T){
   var sc=D.sc;sc.background=new T.Color(0x050a14);D.grp=new T.Group();sc.add(D.grp);
   sc.add(new T.HemisphereLight(0xdbeafe,0x1e293b,1.1));var dl=new T.DirectionalLight(0xffffff,2.3);dl.position.set(4,7,6);dl.castShadow=true;sc.add(dl);
   var fl=new T.Mesh(new T.CircleGeometry(9,48),new T.MeshStandardMaterial({color:0x0f172a,roughness:.6,metalness:.2}));fl.rotation.x=-Math.PI/2;fl.position.y=-2.1;fl.receiveShadow=true;sc.add(fl);D.fl=fl;
   D.sg=new T.SphereGeometry(1,32,24);D.cg=new T.CylinderGeometry(1,1,1,16);D.key=''},function(D,P,t,dt){
   var T=D.T,k=P.m+'|'+P.st;
   if(D.key!==k){D.key=k;while(D.grp.children.length){var o=D.grp.children.pop();if(o.material)o.material.dispose()}
    var m=MOL[P.m],sc=P.st?1.6:1.7,i;
    for(i=0;i<m.at.length;i++){var a=m.at[i],e=EL[a[0]],ball=new T.Mesh(D.sg,new T.MeshStandardMaterial({color:e.c,roughness:.35,metalness:.1}));var r=(P.st?e.vr*.5:e.r*.5)*sc/1.7*1.0*(P.st?1.35:1);ball.scale.setScalar(r);ball.position.set(a[1]*sc,a[2]*sc,a[3]*sc);ball.castShadow=true;D.grp.add(ball)}
    if(!P.st)for(i=0;i<m.bd.length;i++){var b=m.bd[i],p=m.at[b[0]],q=m.at[b[1]],A=new T.Vector3(p[1]*sc,p[2]*sc,p[3]*sc),B=new T.Vector3(q[1]*sc,q[2]*sc,q[3]*sc),d=B.clone().sub(A),len=d.length(),mid=A.clone().add(B).multiplyScalar(.5),n=b[2],j;
     var perp=new T.Vector3(0,0,1);if(Math.abs(d.clone().normalize().dot(perp))>.9)perp.set(0,1,0);perp.cross(d).normalize();
     for(j=0;j<n;j++){var off=(j-(n-1)/2)*.26,cy=new T.Mesh(D.cg,new T.MeshStandardMaterial({color:0xcbd5e1,roughness:.3,metalness:.5}));cy.scale.set(.09,len,.09);cy.position.copy(mid).addScaledVector(perp,off);cy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());cy.castShadow=true;D.grp.add(cy)}}}
   A3.orbit(P.st?8:6,0,0,0,.15)},R);
  function draw(P){
   var m=MOL[P.m],i;pre();box(8,34,320,282);
   var ok=A3.draw(P,M.t,0);
   if(!ok){cx.save();cx.beginPath();cx.rect(9,35,318,280);cx.clip();cx.fillStyle='#050b18';cx.fillRect(9,35,318,280);var v=Q3.view(168,175,60);
    var pts=m.at.map(function(a){return v(a[1],a[2],a[3])});
    for(i=0;i<m.bd.length;i++){var p=pts[m.bd[i][0]],q=pts[m.bd[i][1]];seg(p[0],p[1],q[0],q[1],'#cbd5e1',2+m.bd[i][2])}
    for(i=0;i<pts.length;i++)dot(pts[i][0],pts[i][1],'#'+('000000'+EL[m.at[i][0]].c.toString(16)).slice(-6),(P.st?EL[m.at[i][0]].vr:EL[m.at[i][0]].r)*pts[i][3]*.5);cx.restore()}
   QT(L('اسحب للتدوير · العجلة أو القرصة للتكبير','Drag to rotate · wheel/pinch to zoom'),168,309,'#94a3b8',6.6);
   QT(m.f+'  ·  '+L(m.n,m.e),168,48,'#e2e8f0',9);
   /* قراءات */
   var cnt={},mass=0,ve=0;m.at.forEach(function(a){cnt[a[0]]=(cnt[a[0]]||0)+1;mass+=EL[a[0]].m;ve+=EL[a[0]].ve});
   var bs=0;m.bd.forEach(function(b){bs+=b[2]});
   var txt=Object.keys(cnt).map(function(k){return k+'×'+cnt[k]}).join('  ');
   box(334,34,300,104);var tx=342;
   QT(L('الصيغة','Formula')+': '+m.f+'    ('+txt+')',tx,48,'#fde68a',8.6,'left');
   QT(L('الكتلة المولية','Molar mass')+' = '+f2(mass)+' g/mol',tx,62,'#e2e8f0',8.4,'left');
   QT(L('الشكل','Shape')+': '+L(m.sh,m.se)+'   ·   '+L('الزاوية','angle')+' '+m.ang,tx,76,'#93c5fd',8.2,'left');
   QT(L('الإلكترونات التكافؤية','Valence electrons')+' = '+ve,tx,90,'#fda4af',8.2,'left');
   QT('2×'+L('الروابط','bonds')+' + 2×'+L('الأزواج الحرة','lone pairs')+' = 2×'+bs+' + 2×'+m.lp+' = '+(2*bs+2*m.lp),tx,104,(2*bs+2*m.lp===ve)?'#86efac':'#fca5a5',8,'left');
   QT(m.pol?L('جزيء قطبي (عزم ثنائي قطب ≠ 0)','Polar molecule (dipole ≠ 0)'):L('جزيء غير قطبي (العزم = 0)','Non-polar molecule (dipole = 0)'),tx,118,m.pol?'#fbbf24':'#94a3b8',8.2,'left');
   QT(L('صيغة لويس المختصرة','Lewis outline')+': '+m.ex,tx,131,'#94a3b8',7.4,'left');
   /* جدول الروابط */
   box(334,142,300,98);var cxs=[342,410,470,534,590],hd=[L('الرابطة','Bond'),L('النوع','Type'),'d (Å)','ΔEN',L('قطبية','Polarity')];
   for(i=0;i<5;i++)QT(hd[i],cxs[i],154,'#7dd3fc',7,'left');seg(340,158,628,158,'#243449',1);
   var seen={},rows=0;m.bd.forEach(function(b){var A=m.at[b[0]][0],B=m.at[b[1]][0],kk=A+B+b[2];if(seen[kk])return;seen[kk]=1;var y=170+rows*12,den=Math.abs(EL[A].en-EL[B].en);rows++;
    QT(A+(b[2]===1?'–':b[2]===2?'=':'≡')+B,cxs[0],y,'#e2e8f0',7.8,'left');QT(b[2]===1?L('أحادية','single'):b[2]===2?L('ثنائية','double'):L('ثلاثية','triple'),cxs[1],y,'#fde68a',7.4,'left');
    QT(f2(dist(m,b)),cxs[2],y,'#93c5fd',7.6,'left');QT(f2(den),cxs[3],y,'#fda4af',7.6,'left');QT(den>1.7?L('أيونية تقريبًا','ionic-like'):den>.4?L('قطبية','polar'):L('غير قطبية','non-polar'),cxs[4],y,'#94a3b8',7,'left')});
   QT('δ+ → δ−   ΔEN = |EN₁ − EN₂|',342,228,'#64748b',7,'left');
   /* لون الذرات */
   box(334,244,300,72);QT(L('مفتاح الألوان (CPK)','Colour key (CPK)'),342,257,'#cbd5e1',7.6,'left');
   var ks=Object.keys(cnt),x=346;ks.forEach(function(k){dot(x,272,'#'+('000000'+EL[k].c.toString(16)).slice(-6),6);cx.strokeStyle='#94a3b8';cx.lineWidth=.8;cx.beginPath();cx.arc(x,272,6,0,7);cx.stroke();QT(k+' ×'+cnt[k],x+10,275,'#e2e8f0',8,'left');x+=60});
   QT(P.st?L('نموذج ملء الفراغ: أحجام فان دير فالس','Space-filling: van der Waals sizes'):L('نموذج الكرة والعصا: الخطوط المزدوجة = رابطة ثنائية','Ball-and-stick: double line = double bond'),342,300,'#94a3b8',7.2,'left');
   H.btns(M.paused);cx.restore()}
  S[KEY]={c:[H.ctl('m','الجزيء: 0 ماء · 1 CO₂ · 2 نشادر · 3 ميثان · 4 HCl · 5 H₂ · 6 O₂ · 7 N₂',0,7,1,0,'Molecule: 0 water · 1 CO₂ · 2 ammonia · 3 methane · 4 HCl · 5 H₂ · 6 O₂ · 7 N₂'),H.ctl('st','النموذج: 0 كرة وعصا · 1 ملء الفراغ',0,1,1,0,'Model: 0 ball-and-stick · 1 space-filling')],
   f:__yqL("a73e3b5b1d",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get MOL(){return MOL},set MOL(_v_){MOL=_v_},get EL(){return EL},set EL(_v_){EL=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get Q3(){return Q3},set Q3(_v_){Q3=_v_},get M(){return M},set M(_v_){M=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
  var BANK=[['جزيء الماء H₂O شكله:','منحنٍ','خطي','رباعي أوجه'],['جزيء CO₂ غير قطبي لأنه:','خطي ومتماثل','فيه روابط أيونية','لا يحتوي روابط'],['عدد الأزواج الحرة على ذرة النيتروجين في NH₃:','1','2','0'],['زاوية الرابطة في الميثان CH₄ تساوي تقريبًا:','109.5°','104.5°','180°'],['الرابطة في جزيء N₂:','ثلاثية','ثنائية','أحادية'],['الكتلة المولية للماء تساوي تقريبًا:','18 g/mol','16 g/mol','34 g/mol'],['جزيء HCl:','قطبي','غير قطبي','أيوني تمامًا']];
  H.hook(KEY,M,'YQ_3D_MOL');S[KEY].__d3=1;
 })();

 /* ================= الجاذبية والأفلاك (JavaLab) ================= */
 (function(){
  var KEY='jlgrv8';if(S[KEY]||window.YQ_JL_GRV===false)return;window.YQ_JL_GRV=true;
  H.later('grv',KEY,{M:1,r:1,v:1},'YQ_JL_GRV');
  var G=6.674e-11,MS=1.989e30,ME=5.972e24,AU=1.496e11,YR=3.15576e7,GM1=4*Math.PI*Math.PI;
  var M={t:0,paused:false,step:0,last:null,x:1,y:0,vx:0,vy:0,key:'',trail:[],gr:[],wed:[],col:null,cd:0,hit:0,rows:[],reset:function(){M.t=0;M.paused=false;M.last=null;M.key='';M.trail=[];M.gr=[];M.wed=[];M.col=null;M.hit=0}};
  function ph(v){return{M:Math.max(.5,Math.min(3,+v.M)),r:Math.max(.5,Math.min(3,+v.r)),v:Math.max(.3,Math.min(1.5,+v.v))}}
  function orb(P){var gm=GM1*P.M,v0=P.v*Math.sqrt(gm/P.r),E=v0*v0/2-gm/P.r,a=E<0?-gm/(2*E):Infinity,h=P.r*v0,e=E<0?Math.sqrt(Math.max(0,1-h*h/(gm*a))):Math.sqrt(Math.max(0,1+2*E*h*h/(gm*gm))),T=E<0?2*Math.PI*Math.sqrt(a*a*a/gm):Infinity;return{gm:gm,v0:v0,E:E,a:a,e:e,T:T,ra:E<0?a*(1+e):P.r*4,h:h}}
  function reset(P,O){M.x=P.r;M.y=0;M.vx=0;M.vy=O.v0;M.t=0;M.trail=[];M.gr=[];M.wed=[];M.col=null;M.hit=0;M.cw=null;M.rows=[]}
  function area(pts){var s=0,i;for(i=0;i<pts.length;i++){var a=pts[i],b=pts[(i+1)%pts.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s)/2}
  function step(O,dt){var n=Math.max(1,Math.ceil(dt/.0005)),h=dt/n,i,r,ax,ay;
   for(i=0;i<n;i++){r=Math.sqrt(M.x*M.x+M.y*M.y);ax=-O.gm*M.x/(r*r*r);ay=-O.gm*M.y/(r*r*r);M.vx+=ax*h/2;M.vy+=ay*h/2;M.x+=M.vx*h;M.y+=M.vy*h;r=Math.sqrt(M.x*M.x+M.y*M.y);ax=-O.gm*M.x/(r*r*r);ay=-O.gm*M.y/(r*r*r);M.vx+=ax*h/2;M.vy+=ay*h/2}}
  function arrow(x1,y1,x2,y2,c){var a=Math.atan2(y2-y1,x2-x1);seg(x1,y1,x2,y2,c,1.8);cx.fillStyle=c;cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x2-6*Math.cos(a-.4),y2-6*Math.sin(a-.4));cx.lineTo(x2-6*Math.cos(a+.4),y2-6*Math.sin(a+.4));cx.closePath();cx.fill()}
  function draw(P,O){
   pre();var CXs=124,CYs=137,sc=88/Math.max(P.r,O.ra,.8),r=Math.sqrt(M.x*M.x+M.y*M.y),v=Math.sqrt(M.vx*M.vx+M.vy*M.vy),i;
   var Fn=G*MS*P.M*ME/Math.pow(r*AU,2),vk=v*AU/YR/1000,ke=.5*ME*Math.pow(v*AU/YR,2),pe=-G*MS*P.M*ME/(r*AU),tot=ke+pe;
   box(8,34,232,206);QT(L('الشمس والكوكب (بوحدات AU)','Star and planet (AU units)'),124,48,'#e2e8f0',8);
   cx.save();cx.beginPath();cx.rect(9,52,230,187);cx.clip();
   for(i=1;i<=3;i++){cx.strokeStyle='rgba(100,116,139,.25)';cx.lineWidth=1;cx.setLineDash([2,4]);cx.beginPath();cx.arc(CXs,CYs,i*sc,0,7);cx.stroke();cx.setLineDash([])}
   if(O.E<0){cx.strokeStyle='rgba(56,189,248,.25)';cx.lineWidth=1;cx.beginPath();var ph0=Math.atan2(0,1);for(i=0;i<=120;i++){var th=i/120*6.2832,rr=O.a*(1-O.e*O.e)/(1+O.e*Math.cos(th));cx.lineTo(CXs+rr*Math.cos(th)*sc,CYs-rr*Math.sin(th)*sc)}void ph0;cx.stroke()}
   /* قطاعات المساحات المتساوية */
   var cols=['rgba(250,204,21,.32)','rgba(34,197,94,.32)','rgba(236,72,153,.32)','rgba(56,189,248,.32)'];
   M.wed.forEach(function(w,k){cx.fillStyle=cols[k%4];cx.beginPath();cx.moveTo(CXs,CYs);w.pts.forEach(function(p){cx.lineTo(CXs+p[0]*sc,CYs-p[1]*sc)});cx.closePath();cx.fill()});
   if(M.cw){cx.fillStyle='rgba(255,255,255,.22)';cx.beginPath();cx.moveTo(CXs,CYs);M.cw.pts.forEach(function(p){cx.lineTo(CXs+p[0]*sc,CYs-p[1]*sc)});cx.closePath();cx.fill()}
   cx.strokeStyle='#38bdf8';cx.lineWidth=1.4;cx.beginPath();M.trail.forEach(function(p,k){var X=CXs+p[0]*sc,Y=CYs-p[1]*sc;k?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.stroke();
   var sg=cx.createRadialGradient(CXs,CYs,2,CXs,CYs,14+P.M*4);sg.addColorStop(0,'#fde68a');sg.addColorStop(.35,'rgba(251,191,36,.6)');sg.addColorStop(1,'rgba(251,191,36,0)');cx.fillStyle=sg;cx.beginPath();cx.arc(CXs,CYs,14+P.M*4,0,7);cx.fill();dot(CXs,CYs,'#fbbf24',3.5+P.M*1.6);
   var px=CXs+M.x*sc,py=CYs-M.y*sc;dot(px,py,'#3b82f6',4.2);cx.strokeStyle='#fff';cx.lineWidth=.8;cx.beginPath();cx.arc(px,py,4.2,0,7);cx.stroke();
   var ux=-M.x/r,uy=-M.y/r,fl=Math.min(50,14+8*Math.log10(Math.max(1,Fn/1e20))*1.0);
   arrow(px,py,px+ux*fl,py-uy*fl,'#ef4444');arrow(px,py,px+M.vx/Math.max(v,1e-6)*Math.min(46,10+v*5),py-M.vy/Math.max(v,1e-6)*Math.min(46,10+v*5),'#22c55e');
   cx.restore();
   dot(18,226,'#ef4444',3);QT('F',26,229,'#fca5a5',7.6,'left');dot(48,226,'#22c55e',3);QT('v',56,229,'#86efac',7.6,'left');cx.fillStyle='rgba(125,211,252,.4)';cx.fillRect(78,223,10,6);QT(L('مساحة في زمن ثابت','Area in equal times'),92,229,'#7dd3fc',7,'left');
   if(M.hit)QT(M.hit===1?L('اصطدم الكوكب بالنجم! تُعاد التجربة','The planet hit the star! Restarting'):L('خرج الكوكب من النظام! تُعاد التجربة','The planet escaped! Restarting'),124,70,'#fde047',8.6);
   /* قراءات */
   box(248,34,386,76);var tx=256;
   QT('F = GMm/r² = '+sci(Fn)+' N      r = '+f2(r)+' AU = '+f1(r*149.6)+L(' مليون كم',' M km'),tx,48,'#fca5a5',8,'left');
   QT('v = '+f2(vk)+' km/s      '+L('كتلة النجم','Star mass')+' = '+f2(P.M)+' M☉',tx,62,'#86efac',8.2,'left');
   QT('KE = '+f2(ke/1e33)+'    PE = '+f2(pe/1e33)+'    E = '+f2(tot/1e33)+'  (×10³³ J)',tx,76,'#fde68a',8,'left');
   QT(O.E<0?L('مدار مغلق','Bound orbit')+':  a = '+f2(O.a)+' AU   e = '+f2(O.e)+'   T = '+(O.T<10?f2(O.T):f1(O.T))+' '+L('سنة','yr'):L('E ≥ 0: مدار مفتوح (يهرب)','E ≥ 0: open orbit (escapes)')+'   e = '+f2(O.e),tx,90,'#93c5fd',8.2,'left');
   QT(O.E<0?'T²M/a³ = '+f2(O.T*O.T*P.M/(O.a*O.a*O.a))+'   ('+L('قانون كبلر الثالث','Kepler III')+')':'v/v_circ = '+f2(P.v)+'   v_esc/v_circ = 1.41',tx,104,'#86efac',8,'left');
   /* r(t) */
   box(248,114,190,126);QT(L('المسافة r مقابل الزمن','Distance r vs time'),256,126,'#cbd5e1',7.4,'left');
   var gx0=276,gx1=430,gy0=226,gy1=140,tmax=Math.max(O.E<0?O.T*2:8,1e-3),rm=Math.max(P.r,O.ra,.8)*1.05;seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
   cx.strokeStyle='#22d3ee';cx.lineWidth=1.5;cx.beginPath();M.gr.forEach(function(q,k){var X=gx0+Math.min(1,q[0]/tmax)*(gx1-gx0),Y=gy0-q[1]/rm*(gy0-gy1);k?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.stroke();
   QT('0',gx0,gy0+8,'#64748b',6.2);QT(f1(tmax)+' yr',gx1,gy0+8,'#64748b',6.2,'right');QT(f1(rm)+' AU',gx0-3,gy1+3,'#64748b',6.2,'right');
   /* الطاقات */
   box(442,114,192,126);QT(L('الطاقة بمرور الزمن (×10³³ J)','Energy vs time (×10³³ J)'),450,126,'#cbd5e1',7.4,'left');
   var ex0=470,ex1=626,ey0=226,ey1=140,emax=Math.max(1,Math.abs(O.E)*ME*Math.pow(AU/YR,2)/1e33*3,Math.abs(pe)/1e33*1.2);
   seg(ex0,(ey0+ey1)/2,ex1,(ey0+ey1)/2,'#475569',1);seg(ex0,ey0,ex0,ey1,'#475569',1);
   var cl=[['#f59e0b',function(q){return q[2]}],['#a78bfa',function(q){return q[3]}],['#e2e8f0',function(q){return q[4]}]];
   cl.forEach(function(c){cx.strokeStyle=c[0];cx.lineWidth=1.4;cx.beginPath();M.gr.forEach(function(q,k){var X=ex0+Math.min(1,q[0]/tmax)*(ex1-ex0),Y=(ey0+ey1)/2-c[1](q)/emax*((ey0-ey1)/2);k?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.stroke()});
   QT('KE',ex1-48,ey1+4,'#f59e0b',7,'left');QT('PE',ex1-30,ey1+4,'#a78bfa',7,'left');QT('E',ex1-12,ey1+4,'#e2e8f0',7,'left');
   /* قانون المربع العكسي */
   box(248,244,190,72);QT(L('F مقابل r (قانون التربيع العكسي)','F vs r (inverse-square law)'),256,256,'#cbd5e1',7.4,'left');
   var fx0=272,fx1=430,fy0=306,fy1=264;seg(fx0,fy0,fx1,fy0,'#475569',1);seg(fx0,fy0,fx0,fy1,'#475569',1);
   cx.strokeStyle='#ef4444';cx.lineWidth=1.3;cx.beginPath();for(i=0;i<=60;i++){var rr=.4+i/60*5.6,ff=1/(rr*rr)/6.25;var X=fx0+(rr-.4)/5.6*(fx1-fx0),Y=fy0-Math.min(1,ff)*(fy0-fy1);i?cx.lineTo(X,Y):cx.moveTo(X,Y)}cx.stroke();
   var fr=Math.min(6,Math.max(.4,r));dot(fx0+(fr-.4)/5.6*(fx1-fx0),fy0-Math.min(1,1/(fr*fr)/6.25)*(fy0-fy1),'#fde047',3.6);QT('r (AU)',fx1,fy0+8,'#64748b',6.2,'right');QT('F ∝ 1/r²',fx1-10,fy1+8,'#fca5a5',7,'right');
   /* المساحات */
   box(442,244,192,72);QT(L('مساحات القطاعات (كبلر الثاني)','Swept areas (Kepler II)'),450,256,'#cbd5e1',7.4,'left');
   M.wed.forEach(function(w,k){QT('A'+(k+1)+' = '+f3(w.ar)+' AU²',456,268+k*10,'#e2e8f0',7.6,'left');cx.fillStyle=cols[k%4].replace('.32','.9');cx.fillRect(446,263+k*10,6,6)});
   if(!M.wed.length)QT(L('تُسجَّل مساحة كل ربع دورة','One sector per quarter period'),540,290,'#64748b',7);
   H.btns(M.paused);cx.restore()}
  S[KEY]={c:[H.ctl('M','كتلة النجم M (بكتلة الشمس)',.5,3,.1,1,'Star mass M (solar masses)'),H.ctl('r','البعد الابتدائي r (AU)',.5,3,.1,1,'Initial distance r (AU)'),H.ctl('v','السرعة الابتدائية نسبةً للمدار الدائري',.3,1.5,.05,1,'Initial speed relative to a circular orbit')],
   f:__yqL("0b7e67dc40",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get orb(){return orb},set orb(_v_){orb=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get M(){return M},set M(_v_){M=_v_},get reset(){return reset},set reset(_v_){reset=_v_},get step(){return step},set step(_v_){step=_v_},get ME(){return ME},set ME(_v_){ME=_v_},get AU(){return AU},set AU(_v_){AU=_v_},get YR(){return YR},set YR(_v_){YR=_v_},get G(){return G},set G(_v_){G=_v_},get MS(){return MS},set MS(_v_){MS=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
  var BANK=[['إذا تضاعفت المسافة بين جسمين فإن قوة الجاذبية بينهما:','تصبح ربعها','تصبح نصفها','تتضاعف'],['كلما كان الجسم أقرب إلى الشمس في مداره فإن سرعته:','أكبر','أقل','ثابتة'],['المدار الدائري يحدث عندما تكون السرعة الابتدائية:','√(GM/r)','صفرًا','أكبر من سرعة الإفلات'],['سرعة الإفلات تساوي سرعة المدار الدائري مضروبة في:','√2','2','1/2'],['إذا زادت كتلة النجم مع بقاء المدار نفسه فإن الزمن الدوري:','يقل','يزداد','لا يتغير'],['قانون كبلر الثاني يعني أن المساحة التي يمسحها نصف القطر في أزمنة متساوية:','متساوية','تزداد دائمًا','تتناقص دائمًا']];
  H.hook(KEY,M,'YQ_JL_GRV');S[KEY].__jl=1;
 })();

 /* ================= الطفو (JavaLab) ================= */
 (function(){
  var KEY='jlbuo8';if(S[KEY]||window.YQ_JL_BUO===false)return;window.YQ_JL_BUO=true;
  H.later('buo',KEY,{ro:700,rf:1000,V:300},'YQ_JL_BUO');
  var g=9.8,TW=24,TH=26,VW=TW*TW*14,SCL=6.6,TX0=36,TB=228;
  var M={t:0,paused:false,step:0,last:null,y:0,vy:0,key:'',gr:[],rows:[],still:0,logged:'',reset:function(){M.t=0;M.paused=false;M.last=null;M.key='';M.gr=[];M.rows=[]}};
  function ph(v){return{ro:Math.max(100,Math.min(2000,+v.ro)),rf:Math.max(700,Math.min(1400,+v.rf)),V:Math.max(100,Math.min(600,+v.V))}}
  function lvl(y,s,V){var Vs=0,h=VW/(TW*TW),i;for(i=0;i<4;i++){var sub=Math.max(0,Math.min(s,h-y));Vs=sub*s*s;h=(VW+Vs)/(TW*TW)}return{h:h,Vs:Vs}}
  function reset(P){var s=Math.cbrt(P.V);M.y=14+s+3;M.vy=0;M.gr=[];M.t=0;M.still=0;M.logged=''}
  function tick(P,dt){var s=Math.cbrt(P.V),m=P.ro*P.V*1e-6,n=Math.max(1,Math.ceil(dt/.002)),h=dt/n,i;
   for(i=0;i<n;i++){var L2=lvl(M.y,s,P.V),B=P.rf*g*L2.Vs*1e-6,W=m*g,kk=P.rf*g*s*s*1e-4,c=1.2*Math.sqrt(kk*m),a=(B-W-c*M.vy/100)/m*100;
    M.vy+=a*h;M.y+=M.vy*h;if(M.y<0){M.y=0;if(M.vy<0)M.vy=-M.vy*.15}}}
  function draw(P){
   var s=Math.cbrt(P.V),m=P.ro*P.V*1e-6,L2=lvl(M.y,s,P.V),B=P.rf*g*L2.Vs*1e-6,W=m*g,i,Y=function(h){return TB-h*SCL};pre();
   box(8,34,232,206);QT(L('خزان سائل وجسم (منظر جانبي)','Tank and block (side view)'),124,48,'#e2e8f0',8);
   /* ماء */
   cx.fillStyle='rgba(56,189,248,.35)';cx.fillRect(TX0,Y(L2.h),TW*SCL,L2.h*SCL);cx.strokeStyle='#7dd3fc';cx.lineWidth=1.2;seg(TX0,Y(L2.h),TX0+TW*SCL,Y(L2.h),'#7dd3fc',1.4);
   seg(TX0,Y(14),TX0+TW*SCL,Y(14),'rgba(148,163,184,.6)',1,[3,3]);QT(L('المستوى قبل الغمر','Level before'),TX0+TW*SCL-2,Y(14)-3,'#94a3b8',6.4,'right');
   /* الجسم */
   var bx=TX0+TW*SCL/2-s*SCL/2,by=Y(M.y+s),lt=Math.max(28,Math.min(80,P.ro/2000*100));
   cx.fillStyle='hsl(28,'+(70-lt/3)+'%,'+(70-lt*.5)+'%)';cx.strokeStyle='#fde68a';cx.lineWidth=1.2;cx.fillRect(bx,by,s*SCL,s*SCL);cx.strokeRect(bx,by,s*SCL,s*SCL);
   var sub=Math.max(0,Math.min(s,L2.h-M.y));cx.fillStyle='rgba(56,189,248,.25)';cx.fillRect(bx,Y(M.y+sub),s*SCL,sub*SCL);
   QT(f1(P.ro)+' kg/m³',bx+s*SCL/2,by+s*SCL/2+3,'#0f172a',6.6);
   /* الأوعية */
   cx.strokeStyle='#cbd5e1';cx.lineWidth=2.2;cx.beginPath();cx.moveTo(TX0,Y(TH));cx.lineTo(TX0,TB);cx.lineTo(TX0+TW*SCL,TB);cx.lineTo(TX0+TW*SCL,Y(TH));cx.stroke();
   for(i=0;i<=24;i+=4){seg(TX0-5,Y(i),TX0,Y(i),'#94a3b8',1);QT(String(i),TX0-8,Y(i)+2.5,'#64748b',6.2,'right')}QT('cm',TX0-8,Y(26)+2,'#64748b',6.2,'right');
   /* قوى */
   var ccx=TX0+TW*SCL/2,ccy=by+s*SCL/2,k=Math.min(10,70/Math.max(B,W,.1));
   function ar(x,y1,y2,c){var d=y2>y1?1:-1;seg(x,y1,x,y2,c,2);cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y2+d*1);cx.lineTo(x-4,y2-d*7);cx.lineTo(x+4,y2-d*7);cx.closePath();cx.fill()}
   ar(ccx-s*SCL/2-10,ccy,ccy+W*k,'#ef4444');QT('W',ccx-s*SCL/2-10,ccy+W*k+9,'#fca5a5',7.6);
   if(B>.001){ar(ccx+s*SCL/2+10,ccy,ccy-B*k,'#38bdf8');QT('B',ccx+s*SCL/2+10,ccy-B*k-3,'#7dd3fc',7.6)}
   /* حالة */
   var fr=P.ro/P.rf,state=fr>1.001?L('يغوص','Sinks'):fr>.999?L('معلّق','Suspended'):L('يطفو','Floats');
   QT(state,124,236,fr>1.001?'#fca5a5':fr>.999?'#fde047':'#86efac',8.4);
   /* القراءات */
   box(248,34,386,92);var tx=256,vs=L2.Vs,net=B-W;
   QT(L('الكتلة','Mass')+' m = ρ_obj·V = '+f1(m*1000)+' g      '+L('الوزن','Weight')+' W = mg = '+f2(W)+' N',tx,48,'#fca5a5',8,'left');
   QT(L('الحجم المغمور','Submerged volume')+' V_sub = '+f1(vs)+' cm³  ('+Math.round(vs/P.V*100)+'%)',tx,62,'#7dd3fc',8,'left');
   QT('B = ρ_fluid·g·V_sub = '+f2(B)+' N      '+L('المحصلة','Net')+' = '+f2(net)+' N',tx,76,'#93c5fd',8,'left');
   QT(L('نظريًا: الجزء المغمور = ρ_obj / ρ_fluid','Theory: submerged fraction = ρ_obj / ρ_fluid')+' = '+(fr>1?'1 ('+L('يغوص','sinks')+')':f2(fr)),tx,90,'#86efac',8,'left');
   QT(L('ارتفاع السائل','Liquid level')+' = '+f2(L2.h)+' cm   ('+L('ارتفع بمقدار','rose by')+' '+f2(L2.h-14)+' cm)',tx,104,'#fde68a',8,'left');
   QT(L('المبدأ: الطفو = وزن السائل المزاح','Archimedes: B = weight of displaced fluid')+' = '+f2(P.rf*g*vs*1e-6)+' N',tx,118,'#94a3b8',7.4,'left');
   /* رسم الارتفاع */
   box(248,130,190,110);QT(L('موضع قاع الجسم y مقابل الزمن','Block bottom y vs time'),256,142,'#cbd5e1',7.4,'left');
   var gx0=276,gx1=430,gy0=226,gy1=154;seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
   cx.strokeStyle='#22d3ee';cx.lineWidth=1.5;cx.beginPath();M.gr.forEach(function(q,kq){var X=gx0+Math.min(1,q[0]/8)*(gx1-gx0),Yq=gy0-Math.max(0,Math.min(1,q[1]/30))*(gy0-gy1);kq?cx.lineTo(X,Yq):cx.moveTo(X,Yq)});cx.stroke();
   QT('0',gx0,gy0+8,'#64748b',6.2);QT('8 s',gx1,gy0+8,'#64748b',6.2,'right');QT('30 cm',gx0-3,gy1+3,'#64748b',6.2,'right');
   /* أعمدة القوى */
   box(442,130,192,110);QT(L('القوى (N)','Forces (N)'),450,142,'#cbd5e1',7.4,'left');
   var mx=Math.max(1,W,B)*1.15,bars=[['W',W,'#ef4444'],['B',B,'#38bdf8'],[L('محصلة','net'),Math.abs(net),net>=0?'#86efac':'#fca5a5']];
   bars.forEach(function(b,j){var yy=158+j*24;QT(b[0],456,yy+9,'#e2e8f0',8,'left');cx.fillStyle='#1e293b';cx.fillRect(480,yy,140,12);cx.fillStyle=b[2];cx.fillRect(480,yy,140*Math.min(1,b[1]/mx),12);QT(f2(b[1]),616,yy+9,'#fff',7.4,'right')});
   QT(Math.abs(net)<.03?L('القوى متزنة: الجسم ساكن','Forces balanced: at rest'):net>0?L('B أكبر من W: يتحرك للأعلى','B > W: accelerates up'):L('W أكبر من B: يتحرك للأسفل','W > B: accelerates down'),538,234,'#94a3b8',7,'center');
   /* جدول */
   box(8,244,232,72);var cxs=[16,70,124,176],hd=['ρ_obj','ρ_fl','V',L('مغمور','Sub.')];for(i=0;i<4;i++)QT(hd[i],cxs[i],256,'#7dd3fc',7,'left');seg(14,260,234,260,'#243449',1);
   M.rows.forEach(function(o,j){var y=272+j*11;QT(String(o.ro),cxs[0],y,'#e2e8f0',7.4,'left');QT(String(o.rf),cxs[1],y,'#e2e8f0',7.4,'left');QT(String(o.V),cxs[2],y,'#e2e8f0',7.4,'left');QT(o.f>=.995?'100%':Math.round(o.f*100)+'%',cxs[3],y,'#86efac',7.4,'left')});
   if(!M.rows.length)QT(L('تُسجَّل القراءة بعد استقرار الجسم','Logged once the block settles'),124,288,'#64748b',7);
   box(248,244,386,72);QT(L('ماذا يحدث؟','What is happening?'),256,257,'#cbd5e1',7.6,'left');
   QT(fr>1.001?L('ρ_obj > ρ_fluid ⇒ W > B عند الغمر الكامل: الجسم يغوص ويستقر في القاع','ρ_obj > ρ_fluid ⇒ W > B when fully submerged: it sinks to the bottom'):L('يغوص الجسم حتى تتساوى B مع W عند حجم مغمور V_sub = m / ρ_fluid','It sinks until B equals W at V_sub = m / ρ_fluid'),256,271,'#e2e8f0',7.4,'left');
   QT(L('الارتفاع الذي يرتفعه السائل يساوي V_sub ÷ مساحة الخزان (24 × 24 cm²)','Level rise = V_sub ÷ tank area (24 × 24 cm²)'),256,285,'#93c5fd',7.4,'left');
   QT(L('جرّب رفع ρ_fluid: يقل الجزء المغمور ويزداد الطفو','Try raising ρ_fluid: less of the block is submerged'),256,299,'#86efac',7.4,'left');
   H.btns(M.paused);cx.restore()}
  S[KEY]={c:[H.ctl('ro','كثافة الجسم ρ_obj (kg/m³)',100,2000,50,700,'Object density ρ_obj (kg/m³)'),H.ctl('rf','كثافة السائل ρ_fluid (kg/m³)',700,1400,50,1000,'Fluid density ρ_fluid (kg/m³)'),H.ctl('V','حجم الجسم V (cm³)',100,600,50,300,'Object volume V (cm³)')],
   f:__yqL("cd32396636",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get L(){return L},set L(_v_){L=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get M(){return M},set M(_v_){M=_v_},get reset(){return reset},set reset(_v_){reset=_v_},get tick(){return tick},set tick(_v_){tick=_v_},get lvl(){return lvl},set lvl(_v_){lvl=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
  var BANK=[['يطفو الجسم في السائل إذا كانت كثافته:','أقل من كثافة السائل','أكبر من كثافة السائل','تساوي صفرًا'],['قوة الطفو تساوي:','وزن السائل المزاح','وزن الجسم دائمًا','كتلة الجسم'],['جسم كثافته 500 kg/m³ يطفو في الماء (1000 kg/m³) بغمر:','50%','25%','100%'],['عند غمر جسم أكبر في الماء يرتفع مستوى الماء:','أكثر','أقل','لا يتغير'],['إذا تساوت كثافة الجسم وكثافة السائل فإن الجسم:','يبقى معلقًا','يطفو كله','يغوص'],['يطفو الجسم نفسه في الماء المالح أعلى لأن كثافة السائل:','أكبر','أقل','صفر']];
  H.hook(KEY,M,'YQ_JL_BUO');S[KEY].__jl=1;
 })();

 /* ================= الكثافة (JavaLab) ================= */
 (function(){
  var KEY='jlden8';if(S[KEY]||window.YQ_JL_DEN===false)return;window.YQ_JL_DEN=true;
  H.later('den',KEY,{mass:160,vol:80},'YQ_JL_DEN');
  var MAT=[['ثلج','Ice',.92,'#bfe6ff'],['خشب البلوط','Oak wood',.75,'#b07a3c'],['ماء','Water',1,'#38bdf8'],['ألومنيوم','Aluminium',2.7,'#cbd5e1'],['حديد','Iron',7.87,'#6b7280'],['نحاس','Copper',8.96,'#d97706'],['فضة','Silver',10.5,'#e5e7eb'],['رصاص','Lead',11.34,'#475569'],['ذهب','Gold',19.3,'#facc15']];
  var M={t:0,paused:false,step:0,last:null,key:'',still:0,logged:'',rows:[],dip:0,reset:function(){M.t=0;M.paused=false;M.last=null;M.key='';M.rows=[];M.still=0;M.logged='';M.dip=0}};
  function ph(v){return{mass:Math.max(20,Math.min(500,+v.mass)),vol:Math.max(20,Math.min(400,+v.vol))}}
  function near(d){var b=0,i,bd=1e9;for(i=0;i<MAT.length;i++){var e=Math.abs(MAT[i][2]-d)/MAT[i][2];if(e<bd){bd=e;b=i}}return{i:b,e:bd}}
  function draw(P){
   var d=P.mass/P.vol,nr=near(d),i;pre();
   box(8,34,232,206);QT(L('الميزان والمخبار المدرّج','Balance and graduated cylinder'),124,48,'#e2e8f0',8);
   /* الميزان */
   cx.fillStyle='#1e293b';cx.strokeStyle='#64748b';cx.lineWidth=1.2;cx.beginPath();cx.roundRect(22,190,100,34,5);cx.fill();cx.stroke();
   cx.fillStyle='#0f172a';cx.fillRect(36,196,72,16);QT(f1(P.mass)+' g',72,208.5,'#86efac',9);
   cx.fillStyle='#475569';cx.fillRect(34,184,76,6);
   var sz=Math.max(14,Math.min(46,Math.cbrt(P.vol)*6.2)),col=MAT[nr.e<.1?nr.i:2][3];
   cx.fillStyle=nr.e<.1?col:'#94a3b8';cx.strokeStyle='#fff';cx.lineWidth=1;cx.fillRect(72-sz/2,184-sz,sz,sz);cx.strokeRect(72-sz/2,184-sz,sz,sz);
   QT(L('الكتلة m','mass m'),72,236,'#94a3b8',7);
   /* المخبار */
   var cx0=164,cw=50,cb=224,ct=76,H0=200,Vmax=700,y=function(ml){return cb-ml/Vmax*(cb-ct)};
   var lvl=H0+(P.vol*M.dip),yy=y(lvl);
   cx.fillStyle='rgba(56,189,248,.35)';cx.fillRect(cx0,yy,cw,cb-yy);seg(cx0,yy,cx0+cw,yy,'#7dd3fc',1.4);
   cx.strokeStyle='#cbd5e1';cx.lineWidth=2;cx.beginPath();cx.moveTo(cx0,ct);cx.lineTo(cx0,cb);cx.lineTo(cx0+cw,cb);cx.lineTo(cx0+cw,ct);cx.stroke();
   for(i=0;i<=700;i+=100){seg(cx0-(i%200===0?7:4),y(i),cx0,y(i),'#94a3b8',1);if(i%200===0)QT(String(i),cx0-9,y(i)+2.5,'#64748b',6.2,'right')}QT('mL',cx0-9,ct-4,'#64748b',6.2,'right');
   var oy=Math.max(y(0)-sz*.7,yy+ (cb-yy)*.55-sz/2+ (1-M.dip)*(-60));var ox=cx0+cw/2;
   var top=M.dip<1?cb-(cb-yy)*.05-sz-(1-M.dip)*130:cb-sz-2;void oy;
   cx.fillStyle=nr.e<.1?col:'#94a3b8';cx.globalAlpha=.9;cx.fillRect(ox-sz/2*.7,top,sz*.7,sz*.7);cx.globalAlpha=1;cx.strokeStyle='#fff';cx.lineWidth=.8;cx.strokeRect(ox-sz/2*.7,top,sz*.7,sz*.7);
   QT(f1(lvl)+' mL',cx0+cw/2,ct-8,'#7dd3fc',7.8);
   QT(L('الحجم = المستوى الجديد − 200','Volume = new level − 200'),cx0+cw/2+4,236,'#94a3b8',6.6);
   /* القراءات */
   box(248,34,386,92);var tx=256;
   QT('m = '+f1(P.mass)+' g      V = '+f1(P.vol)+' cm³ ('+f1(P.vol)+' mL)',tx,48,'#e2e8f0',8.4,'left');
   QT('ρ = m / V = '+f2(d)+' g/cm³  =  '+Math.round(d*1000)+' kg/m³',tx,63,'#fde68a',9.2,'left');
   QT(nr.e<.08?L('أقرب مادة: ','Closest material: ')+L(MAT[nr.i][0],MAT[nr.i][1])+' ('+MAT[nr.i][2]+' g/cm³)':L('لا تطابق مادة معروفة بدقة (أقرب: ','No exact match (closest: ')+L(MAT[nr.i][0],MAT[nr.i][1])+')',tx,78,nr.e<.08?'#86efac':'#fbbf24',8.2,'left');
   QT(d>1?L('كثافته أكبر من كثافة الماء: يغوص','Denser than water: sinks'):d<1?L('كثافته أقل من كثافة الماء: يطفو','Less dense than water: floats'):L('مثل الماء: معلّق','Same as water: suspended'),tx,93,d>1?'#fca5a5':'#86efac',8.2,'left');
   QT(L('ضاعف الكتلة وثبّت الحجم: الكثافة تتضاعف','Double the mass at fixed volume: density doubles'),tx,107,'#94a3b8',7.4,'left');
   QT(L('ضاعف الحجم وثبّت الكتلة: الكثافة تُنصَّف','Double the volume at fixed mass: density halves'),tx,119,'#94a3b8',7.4,'left');
   /* رسم m–V */
   box(248,130,190,110);QT(L('الكتلة مقابل الحجم (الميل = الكثافة)','Mass vs volume (slope = density)'),256,142,'#cbd5e1',7.4,'left');
   var gx0=276,gx1=430,gy0=226,gy1=154;seg(gx0,gy0,gx1,gy0,'#475569',1);seg(gx0,gy0,gx0,gy1,'#475569',1);
   MAT.forEach(function(m){var vmax=Math.min(400,500/m[2]);cx.strokeStyle=m[3];cx.globalAlpha=.55;cx.lineWidth=1;cx.beginPath();cx.moveTo(gx0,gy0);cx.lineTo(gx0+vmax/400*(gx1-gx0),gy0-m[2]*vmax/500*(gy0-gy1));cx.stroke();cx.globalAlpha=1;
    if(vmax>=400)QT(L(m[0],m[1]),gx1-2,gy0-m[2]*400/500*(gy0-gy1)-2,m[3],5.8,'right')});
   cx.strokeStyle='#fde047';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(gx0,gy0);cx.lineTo(gx0+P.vol/400*(gx1-gx0),gy0-P.mass/500*(gy0-gy1));cx.stroke();dot(gx0+P.vol/400*(gx1-gx0),gy0-P.mass/500*(gy0-gy1),'#fde047',3.6);
   QT('0',gx0,gy0+8,'#64748b',6.2);QT('400 cm³',gx1,gy0+8,'#64748b',6.2,'right');QT('500 g',gx0-3,gy1+3,'#64748b',6.2,'right');
   /* جدول المواد */
   box(442,130,192,110);var cxs=[450,520,580];QT(L('المادة','Material'),cxs[0],142,'#7dd3fc',7,'left');QT('g/cm³',cxs[1],142,'#7dd3fc',7,'left');QT('kg/m³',cxs[2],142,'#7dd3fc',7,'left');seg(448,146,628,146,'#243449',1);
   MAT.forEach(function(m,j){var yy2=157+j*10,cc=j===nr.i&&nr.e<.08?'#fde047':'#cbd5e1';QT(L(m[0],m[1]),cxs[0],yy2,cc,7,'left');QT(String(m[2]),cxs[1],yy2,cc,7,'left');QT(String(Math.round(m[2]*1000)),cxs[2],yy2,cc,7,'left')});
   /* جدول القياسات */
   box(8,244,626,72);var c3=[18,70,130,200,300],h3=[L('الكتلة g','mass g'),L('الحجم cm³','vol cm³'),'ρ g/cm³',L('المادة','Material'),''];for(i=0;i<4;i++)QT(h3[i],c3[i],256,'#7dd3fc',7,'left');seg(14,260,628,260,'#243449',1);
   M.rows.forEach(function(o,j){var y2=271+j*11;QT(String(Math.round(o.m)),c3[0],y2,'#e2e8f0',7.6,'left');QT(String(Math.round(o.v)),c3[1],y2,'#e2e8f0',7.6,'left');QT(f2(o.d),c3[2],y2,'#fde68a',7.6,'left');QT(o.n,c3[3],y2,'#86efac',7.6,'left')});
   if(!M.rows.length)QT(L('تُسجَّل القراءة بعد ثبات المتغيرين 3 ثوانٍ','A row is logged after 3 s without changes'),320,288,'#64748b',7.4);
   H.btns(M.paused);cx.restore()}
  S[KEY]={c:[H.ctl('mass','الكتلة m (g)',20,500,10,160,'Mass m (g)'),H.ctl('vol','الحجم V (cm³)',20,400,10,80,'Volume V (cm³)')],
   f:__yqL("db30bd3f75",{__proto__:null,get H(){return H},set H(_v_){H=_v_},get BANK(){return BANK},set BANK(_v_){BANK=_v_},get ph(){return ph},set ph(_v_){ph=_v_},get near(){return near},set near(_v_){near=_v_},get L(){return L},set L(_v_){L=_v_},get f1(){return f1},set f1(_v_){f1=_v_},get f2(){return f2},set f2(_v_){f2=_v_},get MAT(){return MAT},set MAT(_v_){MAT=_v_},get M(){return M},set M(_v_){M=_v_},get draw(){return draw},set draw(_v_){draw=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
  var BANK=[['الكثافة تساوي:','الكتلة ÷ الحجم','الحجم ÷ الكتلة','الكتلة × الحجم'],['كتلة جسم 200 g وحجمه 50 cm³، كثافته:','4 g/cm³','0.25 g/cm³','10000 g/cm³'],['جسمان لهما الحجم نفسه، أكبرهما كثافة:','الأكبر كتلة','الأقل كتلة','متساويان'],['يغوص الجسم في الماء إذا كانت كثافته:','أكبر من 1 g/cm³','أقل من 1 g/cm³','تساوي صفرًا'],['نقيس حجم جسم غير منتظم بإزاحة الماء لأن الجسم المغمور:','يزيح حجمًا من الماء يساوي حجمه','يزيد كتلة الماء فقط','لا يغيّر مستوى الماء'],['إذا قُطعت قطعة حديد إلى نصفين فإن كثافة كل نصف:','لا تتغير','تُنصَّف','تتضاعف']];
  H.hook(KEY,M,'YQ_JL_DEN');S[KEY].__jl=1;
 })();
})();

/* ===== 43 تجربة جديدة لدروس لم تكن لها تجارب (10 ديسمبر 2026) — الملف A: أدوات مشتركة + الصفوف 1–4 ===== */
const N4EN=(function(){try{return /[?&]lang=en\b/.test(location.search)||(!/[?&]lang=ar\b/.test(location.search)&&localStorage.getItem('yq_lang')==='en')}catch(e){return false}})();
const N4L=(a,e)=>N4EN?e:a;
const N4QL=(l,a,le,ae)=>N4EN?le+' ('+ae.map((x,i)=>i+' '+x).join(', ')+')':QL(l,a);
const N4c=(x,a,b)=>Math.max(a,Math.min(b,x));
const N4r=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function N4bg(a,b){const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);cx.fillStyle=g;cx.fillRect(0,0,W,H)}
function N4dark(){N4bg('#0b1220','#03060c');cx.strokeStyle='rgba(148,163,184,.06)';cx.lineWidth=1;for(let x=0;x<W;x+=20){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,H);cx.stroke()}for(let y=0;y<H;y+=20){cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()}}
/* نص ملتف يحترم اتجاه اللغة: x يسار الصندوق، w عرضه */
function N4wrap(s,x,y,w,c,z,lh){z=z||10.5;cx.save();cx.font='600 '+z+'px Cairo,Tahoma,sans-serif';const ws=String((window.YQtr||String)(s)).split(' ');let line='',yy=y;const out=l=>QT(l,N4EN?x:x+w,yy,c||'#e2e8f0',z,N4EN?'left':'right');for(const wd of ws){const tt=line?line+' '+wd:wd;if(cx.measureText(tt).width>w&&line){out(line);line=wd;yy+=lh||z*1.5}else line=tt}if(line)out(line);cx.restore();return yy}
/* لوحة قراءات: صفوف [اسم، قيمة، لون] */
function N4P(x,y,w,title,rows,note,nh){const h=26+rows.length*20;Qpanel(x,y,w,h,title);rows.forEach((q,i)=>{const yy=y+40+i*20;QT(q[0],N4EN?x+9:x+w-9,yy,'#94a3b8',10,N4EN?'left':'right');QT(q[1],N4EN?x+w-9:x+9,yy,q[2]||'#fde047',11,N4EN?'right':'left')});if(note){const ny=y+h+6,hh=nh||Math.max(34,312-ny);Qrr(x,ny,w,hh,10,'rgba(8,20,36,.78)','rgba(125,211,252,.25)');N4wrap(note,x+9,ny+16,w-18,'#e2e8f0',10)}return y+h}
/* جدول بيانات: cols عرض الأعمدة، rows أولها العناوين، hl رقم الصف المضيء */
function N4tbl(x,y,cols,rows,hl,rh){rh=rh||17;const w=cols.reduce((a,b)=>a+b,0);Qrr(x,y,w,rh*rows.length+4,8,'rgba(2,8,23,.78)','rgba(125,211,252,.3)');rows.forEach((r,i)=>{let xx=N4EN?x:x+w;if(i===hl){cx.fillStyle='rgba(253,224,71,.16)';cx.fillRect(x+2,y+2+i*rh,w-4,rh)}r.forEach((c,j)=>{const cw=cols[j];const cxp=N4EN?xx+cw/2:xx-cw/2;QT(c,cxp,y+rh*.72+2+i*rh,i===0?'#fde68a':(i===hl?'#fef9c3':'#cbd5e1'),i===0?9.5:10);xx+=N4EN?cw:-cw});if(i===0){cx.strokeStyle='rgba(125,211,252,.35)';cx.beginPath();cx.moveTo(x+4,y+rh+2);cx.lineTo(x+w-4,y+rh+2);cx.stroke()}})}
function N4btn(x,y,w,h,txt,on,col){Qrr(x,y,w,h,h/2,on?(col||'#22c55e'):'rgba(51,65,85,.7)',on?'#fff':'rgba(148,163,184,.5)',on?2:1);QT(txt,x+w/2,y+h/2+4,on?'#fff':'#cbd5e1',11)}
function N4star(x,y,r,c){cx.fillStyle=c||'#fde047';cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill()}
/* ملصق مهمة للأطفال */
function N4kid(s,ok){Qrr(W/2-170,H-34,340,26,13,ok?'rgba(22,163,74,.92)':'rgba(30,41,59,.88)',ok?'#bbf7d0':'rgba(148,163,184,.5)',1.5);QT(s,W/2,H-16,'#fff',12.5)}
/* أهداف التعلم الخاصة بكل تجربة جديدة: تُضاف لقائمة purpose() (غاية + سؤال استقصاء) */
const N4GOALS=window.YQ_GOALS=[];function N4goal(title,g,m,ge,me){N4GOALS.push([title,g,m,ge,me])}

/* ================= الصف الأول ================= */
/* 0) المحميات الطبيعية */
N4goal('المحميات الطبيعية: حارس المحمية','أن يعرّف الطالب المحمية الطبيعية بأنها مكان تجد فيه الكائنات الحية جميع حاجاتها من مأوى وماء وغذاء ورعاية وحماية، ويتعرف محميات الأردن.','اختر محمية، ثم وفّر حاجات الكائنات الحية واحدة واحدة: متى تصبح الكائنات سعيدة وآمنة؟','Define a nature reserve as a place where living things find everything they need (shelter, water, food, care and protection), and name some of Jordan’s reserves.','Pick a reserve and give the living things their needs one by one: when are they happy and safe?');
S.n4_reserve={c:[R('r',N4QL('المحمية',['ضانا','غابات برقش','الأزرق المائية','عجلون','الشومري'],'Reserve',['Dana','Burqush forests','Azraq wetland','Ajloun','Shaumari']),0,4,1,0),R('s',N4L('مأوى (0 لا، 1 نعم)','Shelter (0 no, 1 yes)'),0,1,1,1),R('w',N4L('ماء (0 لا، 1 نعم)','Water (0 no, 1 yes)'),0,1,1,1),R('f',N4L('غذاء (0 لا، 1 نعم)','Food (0 no, 1 yes)'),0,1,1,0),R('p',N4L('رعاية وحماية (0 لا، 1 نعم)','Care and protection (0 no, 1 yes)'),0,1,1,0)],
 f:__yqL("fd38caf924",{__proto__:null,get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_reserve',[['أين يعيش الماعز الجبلي؟','محمية ضانا','محمية الأزرق المائية','محمية الشومري'],['ماذا توفر المحمية للكائنات الحية؟','جميع حاجاتها من مأوى وماء وغذاء ورعاية وحماية','الماء فقط','مكانًا للعب الناس'],['أي إجراء يساعد على حماية الكائنات الحية؟','إنشاء المحميات','حرق النفايات','إنشاء البنايات']]);

/* 1) الموقع والحركة */
N4goal('الموقع والحركة: كيف تتحرك الأشياء؟','أن يصف الطالب موقع جسم بالنسبة إلى جسم آخر (أمام، خلف، فوق، تحت، بجانب)، ويميّز الحركة من السكون، ويتعرف أشكال الحركة.','حرّك الكرة: متى تكون ساكنة ومتى تتحرك؟ وما شكل حركتها؟','Describe an object’s position relative to another (in front of, behind, above, below, beside), distinguish motion from rest, and name different kinds of motion.','Move the ball: when is it at rest and when is it moving? What shape is its motion?');
S.n4_motion={c:[R('m',N4QL('شكل الحركة',['خط مستقيم','متعرّج','دائري','أمام وخلف','أعلى وأسفل'],'Motion shape',['straight line','zig-zag','circle','back and forth','up and down']),0,4,1,0),R('p',N4L('دفع الجسم (0 بلا دفع، 3 دفع قوي)','Push (0 none, 3 strong)'),0,3,1,1),R('q',N4QL('موقع الكرة من الصندوق',['أمام','خلف','فوق','تحت','بجانب'],'Ball position from the box',['in front of','behind','above','below','beside']),0,4,1,2)],
 f:__yqL("f951b16dc9",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_motion',[['تغيير موقع الشيء يسمى:','الحركة','السكون','الموقع'],['حركة الطفلة على الأرجوحة:','إلى الأمام والخلف','في خط مستقيم','دائرية'],['ثبات الشيء في موقعه بمرور الوقت:','السكون','الحركة','القوة']]);

/* 3) الفصول الأربعة — الصف الأول */
N4goal('الفصول الأربعة: الطقس والنبات والحيوان','أن يسمّي الطالب الفصول الأربعة بالترتيب ويصف الطقس وحال النباتات والحيوانات والملابس المناسبة في كل فصل.','غيّر الفصل وراقب الشجرة والطقس والحيوانات: ماذا تلبس في كل فصل؟','Name the four seasons in order and describe the weather, plants, animals and suitable clothing in each.','Change the season and watch the tree, weather and animals: what do you wear in each season?');
S.n4_season1={c:[R('s',N4QL('الفصل',['الشتاء','الربيع','الصيف','الخريف'],'Season',['winter','spring','summer','autumn']),0,3,1,0),R('c',N4QL('الملابس',['ملابس شتوية','ملابس صيفية'],'Clothes',['winter clothes','summer clothes']),0,1,1,0)],
 f:__yqL("84be532bbd",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_season1',[['أشد الفصول حرارة:','الصيف','الربيع','الشتاء'],['يتميز فصل الخريف بجو:','معتدل','بارد','ثلجي'],['في أي فصل تتفتح الأزهار؟','الربيع','الخريف','الشتاء']]);

/* 4) المحافظة على المياه */
N4goal('المحافظة على المياه: بطل توفير الماء','أن يعرف الطالب أن الأردن يعاني من شح المياه، ويطبّق طرق ترشيد استهلاك الماء في البيت والحديقة.','اختر عاداتك اليومية: كم دلوًا من الماء توفّر؟','Recognise that Jordan is short of water, and apply ways of saving it at home and in the garden.','Choose your daily habits: how many buckets of water do you save?');
S.n4_water={c:[R('a',N4QL('تنظيف الأسنان',['الصنبور مفتوح','باستخدام كوب'],'Brushing teeth',['tap left open','using a cup']),0,1,1,0),R('b',N4QL('الاستحمام',['حوض الاستحمام','دوش قصير'],'Bathing',['full bath','short shower']),0,1,1,0),R('c',N4QL('ري النباتات',['خرطوم مفتوح','مرش'],'Watering plants',['open hose','sprinkler']),0,1,1,0),R('d',N4QL('إغلاق الصنبور',['يبقى يقطر','أغلقه جيدًا'],'Closing the tap',['left dripping','turned off tightly']),0,1,1,0)],
 f:__yqL("7971e7d1c2",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4star(){return N4star},set N4star(_v_){N4star=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_water',[['عدم وجود مياه كافية لتلبية احتياجات المواطنين يسمى:','شح المياه','الكثبان الرملية','التبخر'],['أفضل طريقة لري النباتات:','استخدام المرش','ترك الخرطوم مفتوحًا','ترك الصنبور يعمل طوال اليوم'],['عند تنظيف أسناني:','أستخدم الكوب','أترك الصنبور مفتوحًا','أملأ حوض الاستحمام']]);

/* 5) المواد واستخداماتها */
N4goal('المواد واستخداماتها: مختبر الاختبارات','أن يميّز الطالب المواد (خشب، زجاج، ورق، قماش، حديد، بلاستيك، إسفنج) بخصائصها: الانجذاب للمغناطيس، امتصاص الماء أو مقاومته، القوة، ويربط الخاصية بالاستخدام.','اختبر كل مادة بالمغناطيس والماء والطرق: لماذا نصنع الأثاث من الخشب والمظلة من البلاستيك؟','Distinguish materials by their properties (magnetic attraction, water absorption or resistance, strength) and link each property to a use.','Test each material with a magnet, water and a tap: why is furniture made of wood and an umbrella of plastic?');
S.n4_material={c:[R('m',N4QL('المادة',['خشب','زجاج','ورق','قماش قطني','حديد','بلاستيك','إسفنج'],'Material',['wood','glass','paper','cotton cloth','iron','plastic','sponge']),0,6,1,4),R('k',N4QL('الاختبار',['المغناطيس','قطرة ماء','الطَّرْق بلطف'],'Test',['magnet','water drop','gentle tap']),0,2,1,0)],
 f:__yqL("50f59f69a5",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_material',[['مادة تنجذب إلى المغناطيس:','الحديد','الزجاج','البلاستيك'],['إذا انسكب العصير أستخدم لتجفيفه:','الإسفنج','كيس بلاستيك','مرآة'],['يصلح الخشب لصناعة الأثاث لأنه:','قوي لا ينكسر بسهولة','شفاف','ماص للماء']]);

/* 6) حالات المادة — الصف الأول */
N4goal('حالات المادة: صلب وسائل وغاز','أن يميّز الطالب المادة الصلبة (شكل ثابت) والسائلة (تأخذ شكل الإناء) والغازية (تملأ الإناء وتأخذ شكله) مثل الهواء في البالون.','انقل المادة من إناء إلى آخر: أي المواد يتغير شكلها؟','Distinguish solids (fixed shape), liquids (take the shape of their container) and gases (spread to fill their container), such as the air in a balloon.','Move the material between containers: which one changes shape?');
S.n4_states1={c:[R('m',N4QL('المادة',['مكعب لعبة (صلب)','عصير (سائل)','هواء (غاز)'],'Material',['toy cube (solid)','juice (liquid)','air (gas)']),0,2,1,1),R('k',N4QL('الإناء',['كوب','قارورة','طبق','بالون'],'Container',['cup','bottle','dish','balloon']),0,3,1,0),R('b',N4L('النفخ في البالون (0–10)','Blowing into the balloon (0–10)'),0,10,1,4)],
 f:__yqL("bab72be74e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_states1',[['مادة لها شكل ثابت لا يتغير:','المادة الصلبة','المادة السائلة','الغاز'],['الماء والشامبو مادتان:','شكلهما متغير','شكلهما ثابت','لهما اللون نفسه'],['ماذا يحدث عندما أنفخ بالونًا؟','يتغير شكله لأن الهواء يأخذ شكله','يبقى كما هو','يصبح صلبًا']]);

/* ================= الصف الثاني ================= */
/* 21) حاجات الكائنات الحية */
N4goal('حاجات الكائنات الحية والسلسلة الغذائية','أن يحدد الطالب الحاجات الأساسية للكائنات الحية (الغذاء والماء والهواء والمأوى)، ويرتّب سلسلة غذائية تبدأ بالنبات.','امنع حاجة واحدة عن الكائن، أو أزل حلقة من السلسلة الغذائية: ماذا يحدث؟','Identify the basic needs of living things (food, water, air and shelter) and build a food chain that begins with a plant.','Remove one need or one link of the food chain: what happens?');
S.n4_needs={c:[R('w',N4L('الماء (0 لا، 1 نعم)','Water (0 no, 1 yes)'),0,1,1,1),R('f',N4L('الغذاء (0 لا، 1 نعم)','Food (0 no, 1 yes)'),0,1,1,1),R('a',N4L('الهواء (0 لا، 1 نعم)','Air (0 no, 1 yes)'),0,1,1,1),R('s',N4L('المأوى (0 لا، 1 نعم)','Shelter (0 no, 1 yes)'),0,1,1,1),R('x',N4QL('إزالة حلقة من السلسلة',['لا شيء','العشب','الجرادة','الضفدع','الأفعى'],'Remove a chain link',['none','grass','grasshopper','frog','snake']),0,4,1,0)],
 f:__yqL("d2368bc643",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qground(){return Qground},set Qground(_v_){Qground=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_needs',[['المكان المناسب لعيش الكائن الحي:','المأوى','السلسلة الغذائية','التربة'],['تساعد الفراشة النباتات على:','التكاثر','التغذية','التهوية'],['في السلسلة (عشب ← جرادة ← ضفدع ← أفعى ← صقر) يأكل الضفدعُ:','الجرادة','العشب','الأفعى']]);

/* 22) أعضاء جسم الإنسان */
N4goal('أعضاء جسم الإنسان ووظائفها','أن يتعرف الطالب أعضاء الحس الخمسة والأعضاء الداخلية (الدماغ، القلب، الرئتان، المعدة) ووظيفة كل منها.','اختر عضوًا وغيّر النشاط: ماذا يحدث لدقات القلب والتنفس عند الجري؟','Identify the five sense organs and the internal organs (brain, heart, lungs and stomach), and state the function of each.','Pick an organ and change the activity: what happens to heartbeat and breathing when running?');
S.n4_organs={c:[R('o',N4QL('العضو',['الدماغ','القلب','الرئتان','المعدة','العين','الأذن','الأنف','اللسان','الجلد'],'Organ',['brain','heart','lungs','stomach','eye','ear','nose','tongue','skin']),0,8,1,1),R('a',N4QL('النشاط',['راحة','مشي','جري'],'Activity',['rest','walking','running']),0,2,1,0)],
 f:__yqL("e268d2771e",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get QT(){return QT},set QT(_v_){QT=_v_}})};
QBank('n4_organs',[['العضو الذي يضخ الدم:','القلب','المعدة','الرئتان'],['أحد الأعضاء الآتية يهضم الطعام:','المعدة','الدماغ','القلب'],['العضو المسؤول عن حاسة اللمس:','الجلد','الأنف','اللسان']]);

/* 23) المادة وخصائصها */
N4goal('المادة وخصائصها: الكتلة والتوصيل الحراري','أن يقارن الطالب كتل الأجسام بالميزان ذي الكفتين، ويميّز المواد الموصلة للحرارة (الألمنيوم، الحديد، النحاس) من العازلة (الخشب، البلاستيك، الصوف).','ضع ملعقة من كل مادة في ماء ساخن: أيها يسخن طرفها أسرع؟ ولماذا نصنع مقابض القدور من الخشب أو البلاستيك؟','Compare masses using a two-pan balance, and distinguish heat conductors (aluminium, iron, copper) from insulators (wood, plastic, wool).','Put a spoon of each material in hot water: whose end warms fastest? Why are pot handles made of wood or plastic?');
S.n4_matter2={c:[R('l',N4L('عدد الكتب في الكفة اليمنى','Books on the right pan'),0,3,1,1),R('r',N4L('عدد الكتب في الكفة اليسرى','Books on the left pan'),0,3,1,2),R('m',N4QL('مادة الملعقة',['ألمنيوم','حديد','نحاس','خشب','بلاستيك'],'Spoon material',['aluminium','iron','copper','wood','plastic']),0,4,1,2)],
 f:__yqL("fe40c1e44a",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qbeaker(){return Qbeaker},set Qbeaker(_v_){Qbeaker=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_}})};
QBank('n4_matter2',[['أستخدم لمقارنة كتلة جسمين:','الميزان ذا الكفتين','ميزان الحرارة','المسطرة'],['من المواد الموصلة للحرارة:','الألمنيوم','الخشب','البلاستيك'],['مقدار المكان الذي يشغله الجسم:','الحجم','الكتلة','اللون']]);

/* ================= الصف الثالث ================= */
/* 13) المادة وحالاتها */
N4goal('المادة وحالاتها: الكتلة والجسيمات','أن يقيس الطالب الكتلة بالميزان ذي الكفتين والعيارات (g)، ويفسّر حالات المادة بترتيب جسيماتها.','ضع الجسم وأضف العيارات حتى تتوازن الكفتان: ما كتلة الجسم؟','Measure mass in grams using a two-pan balance and standard masses, and explain the states of matter in terms of particle arrangement.','Put the object and add weights until the pans balance: what is its mass?');
S.n4_balance3={c:[R('o',N4QL('الجسم',['تفاحة','كرة تنس','بندورة'],'Object',['apple','tennis ball','tomatoes']),0,2,1,2),R('a',N4L('عيارات 500 g','500 g masses'),0,2,1,1),R('b',N4L('عيارات 250 g','250 g masses'),0,2,1,1),R('c',N4L('عيارات 200 g','200 g masses'),0,2,1,0),R('d',N4L('عيارات 50 g','50 g masses'),0,4,1,0),R('s',N4QL('حالة المادة (نموذج الجسيمات)',['صلبة','سائلة','غازية'],'State (particle model)',['solid','liquid','gas']),0,2,1,0)],
 f:__yqL("ee2c3f32f0",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_balance3',[['تمتاز المادة الغازية بأنها:','ذات شكل غير محدد وحجم غير ثابت','ذات شكل محدد وحجم ثابت','ذات شكل غير محدد وحجم ثابت'],['يأخذ السائل شكل الإناء لأن جسيماته:','متقاربة وغير متراصة','متراصة','متباعدة جدًا'],['توازنت كفتا ميزان بعيارات 200g و250g و500g، كتلة البندورة:','950 g','750 g','450 g']]);

/* 14) الأرض */
N4goal('الأرض: اليابسة والماء والغلاف الجوي','أن يميّز الطالب أشكال سطح الأرض (قارة، جزيرة، جبل، وادٍ، سهل) والمسطحات المائية (محيط، بحر، نهر)، ويعرف أن الماء يغطي نحو 3/4 سطح الأرض.','اختر شكلًا من أشكال سطح الأرض وابحث عنه في المشهد: ما مثاله في الأردن؟','Distinguish landforms (continent, island, mountain, valley, plain) from bodies of water (ocean, sea, river), and recognise that water covers about three quarters of the Earth.','Pick a landform and find it in the scene: what is its example in Jordan?');
S.n4_earth3={c:[R('k',N4QL('الشكل',['جبل','وادٍ','سهل','نهر','بحر','محيط','جزيرة','قارة'],'Feature',['mountain','valley','plain','river','sea','ocean','island','continent']),0,7,1,0),R('g',N4L('دوران الكرة الأرضية (0 متوقف، 1 يدور)','Spin the globe (0 off, 1 on)'),0,1,1,1)],
 f:__yqL("886f4ca468",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_earth3',[['جزء اليابسة المحاط بالماء من جميع الجهات:','جزيرة','سهل','قارة'],['الأرض المنبسطة الممتدة تسمى:','سهلًا','واديًا','جبلًا'],['نسبة الماء التي تغطي سطح الأرض تقريبًا:','3/4','1/2','1/4']]);

/* 15) الأحافير */
N4goal('الأحافير: كيف تتكوّن الأحفورة؟','أن يصف الطالب مراحل تكوّن الأحفورة ويميّز أنواعها: الآثار الأحفورية، أحافير الأجسام، الأحفورة الكاملة في الكهرمان، ويستنتج منها تغيّر البيئة.','حرّك شريط الزمن من موت الكائن حتى تكوّن الأحفورة: ما الأجزاء التي تبقى؟','Describe how fossils form, identify the main types (body fossils, trace fossils and whole organisms preserved in amber), and use them to infer past environments.','Move the time bar from death to fossil: which parts remain?');
S.n4_fossil={c:[R('k',N4QL('نوع الأحفورة',['أحفورة جسم (صدفة)','آثار أحفورية (أقدام ديناصور)','أحفورة كاملة (حشرة في الكهرمان)','أحفورة نبات الخنشار'],'Fossil type',['body fossil (shell)','trace fossil (dinosaur footprints)','whole fossil (insect in amber)','fern fossil']),0,3,1,0),R('s',N4L('مراحل التكوّن (0–4)','Formation stage (0–4)'),0,4,1,0)],
 f:__yqL("6d79119bae",{__proto__:null,get Qsky(){return Qsky},set Qsky(_v_){Qsky=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_fossil',[['عندما تحتجز حشرة في الكهرمان تتكون:','أحفورة كاملة','آثار أحفورية','طبعات'],['آثار أقدام الديناصورات مثال على:','الآثار الأحفورية','الأحفورة الكاملة','الكهرمان'],['وجود أحفورة الخنشار في الصحراء يدل على أن المنطقة كانت:','دافئة ورطبة','باردة وجافة','مغطاة بالجليد']]);

/* 16) الأخطار من حولنا */
N4goal('الأخطار من حولنا: صياد المخاطر','أن يحدد الطالب مصادر الخطر في المنزل والمدرسة والشارع والطبيعة والأضرار التي قد تسببها، ويقرأ بيانات إصابات الأطفال.','ابحث عن مصادر الخطر في كل مكان: ما الضرر الذي قد يسببه كل منها؟','Identify hazards at home, at school, in the street and in nature, state the harm each one can cause, and read data on childhood injuries.','Find the dangers in each place: what harm may each cause?');
S.n4_hazard={c:[R('p',N4QL('المكان',['المنزل','المدرسة','الشارع والحديقة','الطبيعة'],'Place',['home','school','street and park','nature']),0,3,1,0),R('h',N4L('مصدر الخطر رقم (0–3)','Danger number (0–3)'),0,3,1,0)],
 f:__yqL("acfd37577a",{__proto__:null,get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_}})};
QBank('n4_hazard',[['توصيل عدة أجهزة بقابس واحد قد يسبب:','حريقًا وصعقة كهربائية','تسممًا','كسورًا'],['الطعام الفاسد قد يسبب:','التسمم','الحروق','الصعقة'],['من مصادر الخطر في الشارع:','عبور الشارع من غير ممر المشاة','ممر المشاة','إشارة المرور']]);

/* 17) كيف أتجنب الأخطار؟ */
N4goal('كيف أتجنب الأخطار؟ قطار السلامة','أن يوضح الطالب دور الحواس في تجنّب الأخطار، ويميّز السلوك السليم من غير السليم.','اقرأ كل بطاقة: هل السلوك سليم فيركب قطار السلامة؟','Explain how our senses help us avoid danger, and distinguish safe behaviour from unsafe behaviour.','Read each card. If the behaviour is safe, it joins the safety train.');
S.n4_avoid={c:[R('c',N4L('بطاقة السلوك رقم (0–7)','Behaviour card (0–7)'),0,7,1,0),R('a',N4QL('رأيك',['سلوك سليم','سلوك غير سليم'],'Your answer',['safe','unsafe']),0,1,1,0),R('s',N4QL('الحاسة التي تنبهني',['الشم','البصر','السمع','التذوق'],'Sense that warns me',['smell','sight','hearing','taste']),0,3,1,0)],
 f:__yqL("fe340fb141",{__proto__:null,get Qbg(){return Qbg},set Qbg(_v_){Qbg=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_}})};
QBank('n4_avoid',[['الحاسة التي تكشف تسرب الغاز:','الشم','السمع','اللمس'],['سلوك غير سليم:','الجلوس أمام التلفاز ساعات طويلة','تنظيف الأسنان مرتين يوميًا','لبس الخوذة عند ركوب الدراجة'],['عند ركوب السيارة:','أجلس في المقعد الخلفي وأضع الحزام','أجلس في المقعد الأمامي دون حزام','أقف بين المقاعد']]);

/* ================= الصف الرابع ================= */
/* 29) ممالك الكائنات الحية */
N4goal('ممالك الكائنات الحية: مفتاح التصنيف','أن يصنّف الطالب الكائنات الحية في خمس مجموعات (البدائيات والبكتيريا، الطلائعيات، الفطريات، النباتات، الحيوانات) حسب عدد الخلايا وطريقة الحصول على الغذاء.','اختر كائنًا وأجب عن أسئلة المفتاح: إلى أي مملكة ينتمي؟','Classify living things into five kingdoms (bacteria, protists, fungi, plants and animals) by their number of cells and how they obtain food.','Pick a living thing and answer the key questions: which kingdom is it in?');
S.n4_kingdom={c:[R('o',N4QL('الكائن الحي',['بكتيريا الأمعاء','البراميسيوم','الطحالب','المشروم','عفن الخبز','نبات الذرة','شجرة البلوط','سمكة القرش','البطريق','الأسد'],'Living thing',['gut bacteria','paramecium','algae','mushroom','bread mould','corn plant','oak tree','shark','penguin','lion']),0,9,1,0)],
 f:__yqL("8bf43de307",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_}})};
QBank('n4_kingdom',[['عفن الخبز يتبع مملكة:','الفطريات','النباتات','الطلائعيات'],['البراميسيوم يتبع مملكة:','الطلائعيات','البكتيريا','الحيوانات'],['كائنات عديدة الخلايا تصنع غذاءها بنفسها:','النباتات','الحيوانات','الفطريات']]);

/* ===== 43 تجربة جديدة — الملف 3D: مشاهد three.js (ذاتية الاستضافة) تُرسم في لوحة التجربة ===== */
window.YQ_3D_NEW=true; /* اجعلها false للرجوع إلى الرسم ثنائي الأبعاد */
function N43D(o){const D={T:null,loading:0,fail:0,r:null,sc:null,cam:null,M:null,last:0,w:o.w||400,h:o.h||300};
 function load(){if(D.T||D.loading||D.fail)return;D.loading=1;try{import('/offroad/lib/three.module.min.js').then(function(m){D.T=m;D.loading=0}).catch(function(e){D.fail=1;D.loading=0;console.warn('3D',e)})}catch(e){D.fail=1;D.loading=0}}
 function kill(){try{if(D.sc)D.sc.traverse(function(q){if(q.geometry)q.geometry.dispose();if(q.material){(Array.isArray(q.material)?q.material:[q.material]).forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}});if(D.r){D.r.dispose();if(D.r.forceContextLoss)D.r.forceContextLoss()}}catch(e){}D.r=D.sc=D.cam=D.M=null}
 setInterval(function(){if(D.r&&performance.now()-D.last>6000)kill()},3000);
 function build(){const T=D.T,k=Math.min(window.devicePixelRatio||1,/Mobi|Android/i.test(navigator.userAgent)?1.5:2);let r;try{r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false})}catch(e){D.fail=1;return false}
  r.setPixelRatio(1);r.setSize(Math.round(D.w*k),Math.round(D.h*k),false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
  const sc=new T.Scene();sc.background=new T.Color(o.bg==null?0x02040a:o.bg);const cam=new T.PerspectiveCamera(o.fov||35,D.w/D.h,.05,400);D.r=r;D.sc=sc;D.cam=cam;D.M=o.build(T,sc,cam)||{};return true}
 return{D:D,draw:function(x,y,w,h,v,t){D.last=performance.now();if(!window.YQ_3D_NEW||D.fail||document.hidden)return false;load();if(!D.T)return false;if(!D.r&&!build())return false;
   try{o.update(D.T,D.M,v,Math.abs(+t||0),D.cam,D.sc);D.r.render(D.sc,D.cam);cx.save();cx.shadowBlur=0;cx.drawImage(D.r.domElement,x,y,w,h);cx.restore();D.x=x;D.y=y;D.dw=w;D.dh=h;return true}catch(e){console.warn('3D draw',e);D.fail=1;return false}},
  prj:function(x,y,z){const p=new D.T.Vector3(x,y,z).project(D.cam);return[D.x+(p.x+1)/2*D.dw,D.y+(1-p.y)/2*D.dh]},
  loading:function(x,y,w,h){return !D.fail&&window.YQ_3D_NEW}}}
function N4std(T,c,o){const p={color:c,roughness:.55};for(const q in o)p[q]=o[q];return new T.MeshStandardMaterial(p)}
function N4glowTex(T){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)}
function N4earthTex(T){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#1e5fbf';g.fillRect(0,0,256,128);g.fillStyle='#3f8f3a';const B=[[40,40,30,22],[60,80,18,26],[130,35,38,20],[140,75,16,24],[200,45,30,18],[215,90,14,10],[100,60,10,8]];B.forEach(b=>{for(let i=0;i<10;i++){g.beginPath();g.ellipse(b[0]+Math.sin(i*2.1)*b[2]*.5,b[1]+Math.cos(i*1.7)*b[3]*.5,b[2]*.55,b[3]*.45,i,0,7);g.fill()}});g.fillStyle='#c8a656';g.beginPath();g.ellipse(150,52,10,6,0,0,7);g.fill();g.fillStyle='#f1f5f9';g.fillRect(0,0,256,9);g.fillRect(0,119,256,9);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function N4fb(title,note){Qrr(14,48,400,262,12,'rgba(2,6,23,.85)','rgba(125,211,252,.3)');QT(title,214,150,'#67e8f9',14);QT(note||N4L('جارٍ تحميل المشهد ثلاثي الأبعاد…','Loading the 3D scene…'),214,176,'#94a3b8',11)}
function N4lab(p,s,c,z){z=z||10;cx.font='bold '+z+'px sans-serif';const w=cx.measureText((window.YQtr||String)(s)).width+12;Qrr(p[0]-w/2,p[1]-z/2-5,w,z+9,6,'rgba(2,6,23,.8)');QT(s,p[0],p[1]+z*.36,c||'#e2e8f0',z)}

/* ===== 2) الأرض والسماء (الصف الأول) ===== */
N4goal('الأرض والسماء: الشمس والأرض والقمر','أن يصف الطالب الأرض بأنها كوكب كروي فيه ماء وهواء (كوكب الحياة)، والشمس نجم يمدّها بالضوء والحرارة، والقمر أصغر من الأرض ويدور حولها.','غيّر الساعة: متى نرى الشمس ومتى نرى القمر والنجوم من الأردن؟','Describe the Earth as a round planet with water and air, the Sun as a star that gives light and heat, and the Moon as a smaller body that orbits the Earth.','Change the hour: when do we see the Sun, and when the Moon and stars, from Jordan?');
(function(){const G=N43D({w:400,h:262,fov:36,build(T,sc,cam){
  sc.add(new T.AmbientLight(0x334466,.35));const pl=new T.PointLight(0xfff2cc,60,0,1.2);pl.position.set(-7,0,0);sc.add(pl);
  const sun=new T.Mesh(new T.SphereGeometry(2,40,24),new T.MeshBasicMaterial({color:0xffcc33}));sun.position.set(-7,0,0);sc.add(sun);
  const gl=new T.Sprite(new T.SpriteMaterial({map:N4glowTex(T),color:0xffaa22,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gl.scale.set(8,8,1);gl.position.copy(sun.position);sc.add(gl);
  const earth=new T.Mesh(new T.SphereGeometry(1,48,32),N4std(T,0xffffff,{map:N4earthTex(T),roughness:.8}));earth.position.set(2.2,0,0);sc.add(earth);
  const atm=new T.Mesh(new T.SphereGeometry(1.06,32,20),new T.MeshBasicMaterial({color:0x7dd3fc,transparent:true,opacity:.18}));earth.add(atm);
  const pin=new T.Mesh(new T.ConeGeometry(.07,.25,10),new T.MeshBasicMaterial({color:0xff2d55}));const lat=32*Math.PI/180;pin.position.set(0,Math.sin(lat)*1.05,Math.cos(lat)*1.05);pin.lookAt(0,Math.sin(lat)*3,Math.cos(lat)*3);pin.rotateX(Math.PI/2);earth.add(pin);
  const moon=new T.Mesh(new T.SphereGeometry(.28,32,20),N4std(T,0xbfc3c9,{roughness:.95}));sc.add(moon);
  for(let i=0;i<6;i++){const cr=new T.Mesh(new T.CircleGeometry(.05+.02*(i%3),12),new T.MeshBasicMaterial({color:0x8b9099}));const a=i*1.1,b=(i%3-1)*.6;cr.position.set(Math.cos(a)*Math.cos(b)*.281,Math.sin(b)*.281,Math.sin(a)*Math.cos(b)*.281);cr.lookAt(cr.position.clone().multiplyScalar(2));moon.add(cr)}
  const orb=new T.Mesh(new T.TorusGeometry(2.3,.008,6,120),new T.MeshBasicMaterial({color:0x94a3b8,transparent:true,opacity:.5}));orb.rotation.x=Math.PI/2;orb.position.copy(earth.position);sc.add(orb);
  const sg=new T.BufferGeometry(),sp=[];for(let i=0;i<500;i++){const r=60+N4r(i)*40,a=N4r(i+1)*6.28,b=(N4r(i+2)-.5)*3;sp.push(r*Math.cos(a)*Math.cos(b),r*Math.sin(b),r*Math.sin(a)*Math.cos(b))}sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.35})));
  return{earth,moon,sun}},
 update(T,M,v,t,cam){M.earth.rotation.y=-Math.PI/2+(v.h-12)/24*Math.PI*2;const a=v.m/29.5*Math.PI*2+Math.PI;M.moon.position.set(2.2+Math.cos(a)*2.3,0,Math.sin(a)*2.3);M.moon.rotation.y=-a;const c=.15*Math.sin(t*.25);cam.position.set(-1+Math.sin(c)*11,4.2,Math.cos(c)*11);cam.lookAt(-.6,0,0)}});
S.n4_sky={c:[R('h',N4L('الساعة في الأردن (0–23)','Time of day in Jordan (hour, 0–23)'),0,23,1,12),R('m',N4L('يوم الشهر القمري (0–29)','Day of the lunar month (0–29)'),0,29,1,15)],
 f:__yqL("e41f264d31",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get G(){return G},set G(_v_){G=_v_},get N4lab(){return N4lab},set N4lab(_v_){N4lab=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4fb(){return N4fb},set N4fb(_v_){N4fb=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_}})}})();
QBank('n4_sky',[['شكل الأرض:','كروي','مربع','مستطيل'],['القمر:','أصغر من الأرض ويدور حولها','أكبر من الأرض','يصدر الضوء والحرارة'],['تمد الشمس الأرض بـ:','الضوء والحرارة','الماء','الهواء']]);

/* ===== 30) الفصول الأربعة (الصف الرابع) ===== */
N4goal('الفصول الأربعة: ميل محور الأرض ودورانها حول الشمس','أن يفسّر الطالب تعاقب الفصول بدوران الأرض حول الشمس في مدار إهليلجي مدته نحو 365 يومًا مع بقاء محورها مائلًا في الاتجاه نفسه.','حرّك الأرض شهرًا بعد شهر: متى يكون النصف الشمالي مائلًا نحو الشمس؟ وكم ساعة يطول النهار في عمّان؟','Explain the seasons in terms of the Earth orbiting the Sun (once in about 365 days) with its axis always tilted in the same direction.','Move Earth month by month: when does the north tilt toward the Sun? How long is the day in Amman?');
(function(){const MN=N4EN?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
 const G=N43D({w:400,h:262,fov:34,build(T,sc,cam){sc.add(new T.AmbientLight(0x223355,.3));const pl=new T.PointLight(0xfff1c1,90,0,1.3);sc.add(pl);
  const sun=new T.Mesh(new T.SphereGeometry(1.1,40,24),new T.MeshBasicMaterial({color:0xffc533}));sc.add(sun);const gl=new T.Sprite(new T.SpriteMaterial({map:N4glowTex(T),color:0xffaa33,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gl.scale.set(5,5,1);sc.add(gl);
  const pts=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*2;pts.push(new T.Vector3(-0.35+Math.cos(a)*4.6,0,Math.sin(a)*4.3))}const og=new T.BufferGeometry().setFromPoints(pts);sc.add(new T.Line(og,new T.LineBasicMaterial({color:0x64748b})));
  const tilt=new T.Group();sc.add(tilt);tilt.rotation.z=-23.44*Math.PI/180;
  const earth=new T.Mesh(new T.SphereGeometry(.55,48,32),N4std(T,0xffffff,{map:N4earthTex(T),roughness:.8}));tilt.add(earth);
  const ax=new T.Mesh(new T.CylinderGeometry(.015,.015,1.8,8),new T.MeshBasicMaterial({color:0xf8fafc}));tilt.add(ax);
  const eq=new T.Mesh(new T.TorusGeometry(.56,.01,6,64),new T.MeshBasicMaterial({color:0xfde047}));eq.rotation.x=Math.PI/2;tilt.add(eq);
  const np=new T.Mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:0xef4444}));np.position.y=.92;tilt.add(np);
  const sg=new T.BufferGeometry(),sp=[];for(let i=0;i<400;i++){const r=50+N4r(i)*30,a=N4r(i+1)*6.28,b=(N4r(i+2)-.5)*3;sp.push(r*Math.cos(a)*Math.cos(b),r*Math.sin(b),r*Math.sin(a)*Math.cos(b))}sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.3})));
  return{tilt,earth}},
 update(T,M,v,t,cam){const a=Math.PI+(v.m+.5-5.67)/12*Math.PI*2;const x=-0.35+Math.cos(a)*4.6,z=-Math.sin(a)*4.3;M.tilt.position.set(x,0,z);M.earth.rotation.y=t*1.2;cam.position.set(0,5.2,11.5);cam.lookAt(0,-.4,0)}});
 S.n4_seasons4={c:[R('m',N4QL('الشهر',MN.slice(),'Month',MN.slice()),0,11,1,5)],
 f:__yqL("6cb578802c",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get G(){return G},set G(_v_){G=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4lab(){return N4lab},set N4lab(_v_){N4lab=_v_},get MN(){return MN},set MN(_v_){MN=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4fb(){return N4fb},set N4fb(_v_){N4fb=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_}})}})();
QBank('n4_seasons4',[['تكمل الأرض دورة حول الشمس في:','سنة (365 يومًا تقريبًا)','يوم','شهر'],['في أجزاء الأرض المائلة بعيدًا عن الشمس يكون:','النهار قصيرًا والفصل شتاء','النهار طويلًا والفصل صيفًا','النهار قصيرًا والفصل صيفًا'],['سبب تعاقب الفصول:','دوران الأرض حول الشمس مع ميل محورها','دوران الأرض حول نفسها فقط','تغير حجم الشمس']]);

/* ===== 28) المركبات الكيميائية (الصف الخامس) ===== */
N4goal('المركبات الكيميائية: كيف ترتبط العناصر؟','أن يعرّف الطالب المركب بأنه مادة نقية تتكون من ارتباط عنصرين أو أكثر، وأن خصائصه تختلف عن خصائص عناصره، ويقرأ صيغته (عدد الذرات من كل عنصر).','اربط الذرات وافصلها: كم ذرة من كل عنصر في المركب؟ وهل تشبه خصائصه خصائص عناصره؟','Define a compound as a pure substance made of two or more chemically joined elements, with properties different from theirs, and read its formula.','Join and separate the atoms: how many atoms of each element? Are its properties like its elements?');
(function(){const COL={H:0xf8fafc,O:0xef4444,C:0x374151,N:0x3b82f6,Na:0xa855f7,Cl:0x22c55e,Fe:0xc2410c,Si:0xd6b98c,Ca:0x84cc16};const RAD={H:.28,O:.42,C:.42,N:.4,Na:.55,Cl:.55,Fe:.5,Si:.5,Ca:.55};
 const CM=[['H₂O',N4L('الماء','Water'),[['O',0,0,0],['H',.76,-.59,0],['H',-.76,-.59,0]],[[0,1],[0,2]],N4L('الهيدروجين والأكسجين غازان، والماء سائل','H and O are gases; water is a liquid')],
  ['NaCl',N4L('ملح الطعام (كلوريد الصوديوم)','Table salt (NaCl)'),null,null,N4L('Na فلز فضي صلب وCl غاز سام، والناتج مادة بيضاء نأكلها','Na is a silvery metal, Cl a poisonous gas; the product is a white solid we eat')],
  ['CO₂',N4L('ثاني أكسيد الكربون','Carbon dioxide'),[['C',0,0,0],['O',1.16,0,0],['O',-1.16,0,0]],[[0,1,2],[0,2,2]],N4L('الكربون صلب أسود والأكسجين غاز، والناتج غاز','Carbon is a black solid, oxygen a gas; the product is a gas')],
  ['Fe₂O₃',N4L('أكسيد الحديد (الصدأ)','Iron oxide (rust)'),[['Fe',-.9,0,0],['Fe',.9,0,0],['O',0,.75,0],['O',0,-.75,0],['O',0,0,.9]],[[0,2],[0,3],[1,2],[1,3],[0,4],[1,4]],N4L('الحديد فلز قوي، والصدأ هش بني (وحدة صيغة مبسطة)','Iron is a strong metal; rust is brittle and brown (simplified formula unit)')],
  ['NaNO₃',N4L('نترات الصوديوم','Sodium nitrate'),[['N',0,0,0],['O',1.24,0,0],['O',-.62,1.07,0],['O',-.62,-1.07,0],['Na',2.6,0,0]],[[0,1],[0,2,2],[0,3]],N4L('مادة صلبة بيضاء تستخدم في الألعاب النارية','White solid used in fertilisers and fireworks')],
  ['SiO₂',N4L('السيليكا','Silica'),[['Si',0,0,0],['O',.95,.95,.95],['O',-.95,-.95,.95],['O',-.95,.95,-.95],['O',.95,-.95,-.95]],[[0,1],[0,2],[0,3],[0,4]],N4L('تستخدم في صناعة الزجاج والخزف (جزء من الشبكة)','Used in glass and ceramics (one unit of a giant network)')],
  ['CaCO₃',N4L('كربونات الكالسيوم','Calcium carbonate'),[['C',0,0,0],['O',1.24,0,0],['O',-.62,1.07,0],['O',-.62,-1.07,0],['Ca',-2.4,0,0]],[[0,1,2],[0,2],[0,3]],N4L('مادة صلبة بيضاء (الصخر الجيري)','White solid (limestone)')]];
 const G=N43D({w:400,h:262,fov:35,build(T,sc,cam){sc.add(new T.HemisphereLight(0xdfeeff,0x101525,.9));const d=new T.DirectionalLight(0xffffff,1.6);d.position.set(4,6,5);sc.add(d);const g=new T.Group();sc.add(g);return{g:g,key:-1,atoms:[],bonds:[]}},
 update(T,M,v,t,cam){if(M.key!==v.c){M.key=v.c;while(M.g.children.length){const q=M.g.children.pop();if(q.geometry)q.geometry.dispose()}M.atoms=[];M.bonds=[];const c=CM[v.c];
   if(c[2]===null){for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const e=((i+j+k)%2+2)%2?'Cl':'Na',m=new T.Mesh(new T.SphereGeometry(e==='Cl'?.48:.3,24,16),N4std(T,COL[e],{roughness:.35}));m.userData={b:new T.Vector3(i*1.1,j*1.1,k*1.1),e:e};M.g.add(m);M.atoms.push(m)}}
   else{c[2].forEach(a=>{const m=new T.Mesh(new T.SphereGeometry(RAD[a[0]],28,18),N4std(T,COL[a[0]],{roughness:.35}));m.userData={b:new T.Vector3(a[1],a[2],a[3]),e:a[0]};M.g.add(m);M.atoms.push(m)});
    c[3].forEach(b=>{const n=b[2]||1;for(let q=0;q<n;q++){const cy=new T.Mesh(new T.CylinderGeometry(.07,.07,1,10),N4std(T,0xcbd5e1,{roughness:.4}));cy.userData={a:b[0],b:b[1],o:(q-(n-1)/2)*.16};M.g.add(cy);M.bonds.push(cy)}})}}
  const j=v.j/10,sep=1+(1-j)*1.6;M.atoms.forEach((m,i)=>{const b=m.userData.b,dir=b.length()>0?b.clone():new T.Vector3(0,0,0);m.position.copy(dir.multiplyScalar(sep));if(j<1)m.position.y+=Math.sin(t*2+i)*.08*(1-j)});
  M.bonds.forEach(cy=>{const A=M.atoms[cy.userData.a].position,B=M.atoms[cy.userData.b].position,mid=A.clone().add(B).multiplyScalar(.5),L=A.distanceTo(B);cy.visible=j>.85;cy.position.copy(mid);cy.scale.set(1,L,1);cy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());if(cy.userData.o){const off=new T.Vector3(0,0,1).multiplyScalar(cy.userData.o);cy.position.add(off)}});
  M.g.rotation.y=t*.5;M.g.rotation.x=.35;cam.position.set(0,0,9.5);cam.lookAt(0,0,0)}});
 S.n4_compound={c:[R('c',N4QL('المركب',['H₂O الماء','NaCl ملح الطعام','CO₂','Fe₂O₃ الصدأ','NaNO₃','SiO₂ السيليكا','CaCO₃'],'Compound',['H₂O water','NaCl salt','CO₂','Fe₂O₃ rust','NaNO₃','SiO₂ silica','CaCO₃']),0,6,1,0),R('j',N4L('ارتباط الذرات (0 منفصلة، 10 مرتبطة)','Joining atoms (0 apart, 10 joined)'),0,10,1,10)],
 f:__yqL("d64879663d",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get CM(){return CM},set CM(_v_){CM=_v_},get G(){return G},set G(_v_){G=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4fb(){return N4fb},set N4fb(_v_){N4fb=_v_},get COL(){return COL},set COL(_v_){COL=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})}})();
QBank('n4_compound',[['المركب من بين ما يأتي:','ملح الطعام','عصير البرتقال','ماء البحر'],['يتكون الماء من ارتباط:','ذرة أكسجين مع ذرتي هيدروجين','ذرة هيدروجين مع ذرتي أكسجين','ذرة صوديوم مع ذرة كلور'],['المركب الذي يحتوي ذرتي أكسجين:','CO₂','NaCl','H₂O']]);

/* ===== 33) الفضاء والكون (الصف السادس) ===== */
N4goal('الفضاء والكون: تمدد الكون','أن يعرّف الطالب الفضاء والكون والمجرة بوصفها وحدة بناء الكون، ويفسّر تمدد الكون بتباعد المجرات (نموذج البالون).','زِد الزمن: كيف تتغير المسافات بين المجرات؟ وأي المجرات تبتعد أسرع؟','Define space, the universe and the galaxy (the building block of the universe), and explain the expansion of the universe as galaxies moving apart (balloon model).','Increase time: how do distances between galaxies change? Which galaxies move away faster?');
(function(){const NG=60;const G=N43D({w:400,h:262,fov:45,build(T,sc,cam){
  const tx=(function(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);for(let i=0;i<300;i++){const a=i*.21,r=i*.09;g.fillStyle='rgba(255,255,255,'+(1-i/300)+')';g.fillRect(Math.cos(a)*r,Math.sin(a)*r*.6,1.5,1.5);g.fillRect(-Math.cos(a)*r,-Math.sin(a)*r*.6,1.5,1.5)}const gr=g.createRadialGradient(0,0,0,0,0,10);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(-10,-10,20,20);return new T.CanvasTexture(c)})();
  const gs=[];const cols=[0xbfdbfe,0xfde68a,0xfbcfe8,0xe9d5ff,0xffffff];for(let i=0;i<NG;i++){const s=new T.Sprite(new T.SpriteMaterial({map:tx,color:cols[i%5],transparent:true,depthWrite:false,blending:T.AdditiveBlending,rotation:N4r(i)*6}));const r=1.5+N4r(i+7)*4.5,a=N4r(i+1)*6.28,b=(N4r(i+2)-.5)*2.2;s.userData.b=new T.Vector3(r*Math.cos(a)*Math.cos(b),r*Math.sin(b)*.8,r*Math.sin(a)*Math.cos(b));const z=.5+N4r(i+3)*.6;s.scale.set(z,z,1);sc.add(s);gs.push(s)}
  gs[0].userData.b.set(0,0,0);gs[1].userData.b.set(2.2,.4,.6);gs[2].userData.b.set(-4.4,-.6,1.2);
  const lg=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),ln=new T.Line(lg,new T.LineBasicMaterial({color:0x22d3ee}));sc.add(ln);const lg2=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),ln2=new T.Line(lg2,new T.LineBasicMaterial({color:0xf472b6}));sc.add(ln2);
  const dg=new T.BufferGeometry(),dp=[];for(let i=0;i<700;i++)dp.push((N4r(i+11)-.5)*40,(N4r(i+12)-.5)*24,(N4r(i+13)-.5)*40);dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));sc.add(new T.Points(dg,new T.PointsMaterial({color:0x64748b,size:.05})));
  return{gs,ln,ln2}},
 update(T,M,v,t,cam){const a=1+v.t*v.H/100;M.gs.forEach(s=>{s.position.copy(s.userData.b).multiplyScalar(a);s.material.rotation+=.002});const p=M.ln.geometry.attributes.position;p.setXYZ(0,0,0,0);p.setXYZ(1,M.gs[1].position.x,M.gs[1].position.y,M.gs[1].position.z);p.needsUpdate=true;const p2=M.ln2.geometry.attributes.position;p2.setXYZ(0,0,0,0);p2.setXYZ(1,M.gs[2].position.x,M.gs[2].position.y,M.gs[2].position.z);p2.needsUpdate=true;const c=t*.08;cam.position.set(Math.sin(c)*14*Math.max(1,a*.7),5,Math.cos(c)*14*Math.max(1,a*.7));cam.lookAt(0,0,0)}});
 S.n4_universe={c:[R('t',N4L('الزمن (مليار سنة، نموذج)','Time (billion years, model)'),0,10,.5,0),R('H',N4L('سرعة التمدد (نسبية)','Expansion rate (relative)'),2,20,1,10)],
 f:__yqL("5f2be124ec",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get G(){return G},set G(_v_){G=_v_},get N4lab(){return N4lab},set N4lab(_v_){N4lab=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4fb(){return N4fb},set N4fb(_v_){N4fb=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_}})}})();
QBank('n4_universe',[['وحدة بناء الكون:','المجرة','الشمس','الكوكب'],['تباعد المجرات عن بعضها وتوسع الكون يسمى:','تمدد الكون','الفضاء','المجرة'],['في نموذج البالون تمثل البقع:','المجرات','الفضاء','الغازات']]);

/* ===== 9) نشأة النظام الشمسي (الصف التاسع - علوم الأرض) ===== */
N4goal('نشأة النظام الشمسي: الفرضية السديمية','أن يصف الطالب مراحل نشأة النظام الشمسي وفق الفرضية السديمية: سحابة تنكمش بالجاذبية، تدور أسرع وتتفلطح إلى قرص، تنفصل حلقات، تتكون الشمس البدائية ثم الكواكب.','حرّك مراحل النشأة: لماذا تزداد سرعة دوران السحابة كلما انكمشت؟','Describe the nebular hypothesis: a cloud contracts under gravity, spins faster and flattens into a disc; rings separate; the early Sun forms, followed by the planets.','Move through the stages: why does the cloud spin faster as it shrinks?');
(function(){const NP=1600;const G=N43D({w:400,h:262,fov:40,build(T,sc,cam){const g=new T.BufferGeometry(),pos=new Float32Array(NP*3),col=new Float32Array(NP*3);const B=[];for(let i=0;i<NP;i++){const u=N4r(i)*2-1,th=N4r(i+5)*6.283,r=Math.cbrt(N4r(i+9))*6;const s=Math.sqrt(1-u*u);B.push([r*s*Math.cos(th),r*u,r*s*Math.sin(th)]);const hot=N4r(i+3);col[i*3]=.7+.3*hot;col[i*3+1]=.6+.3*hot;col[i*3+2]=.9}
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));const pts=new T.Points(g,new T.PointsMaterial({size:.07,vertexColors:true,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending}));sc.add(pts);
  const sun=new T.Mesh(new T.SphereGeometry(.5,32,20),new T.MeshBasicMaterial({color:0xffcf4a}));sc.add(sun);const gl=new T.Sprite(new T.SpriteMaterial({map:N4glowTex(T),color:0xff9a2e,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sc.add(gl);
  sc.add(new T.AmbientLight(0x404050,.4));const pl=new T.PointLight(0xffe0a0,40,0,1.2);sc.add(pl);
  const PL=[[1.4,.08,0x9ca3af],[2.0,.12,0xfbbf24],[2.6,.13,0x3b82f6],[3.2,.1,0xef4444],[4.3,.32,0xd6a26a],[5.2,.27,0xe7d3a1]].map(p=>{const m=new T.Mesh(new T.SphereGeometry(p[1],24,16),N4std(T,p[2],{roughness:.7}));m.userData.r=p[0];sc.add(m);return m});
  return{pts,B,sun,gl,PL,pl}},
 update(T,M,v,t,cam){const s=v.s/100,R0=6,r=R0*(1-.55*Math.min(1,s/.5)),flat=1-.93*Math.min(1,s/.45),om=.15*Math.pow(R0/r,2),p=M.pts.geometry.attributes.position.array;
  const ring=N4c((s-.5)/.2,0,1),clear=N4c((s-.75)/.25,0,1),RR=[1.4,2.0,2.6,3.2,4.3,5.2];
  for(let i=0;i<NP;i++){const b=M.B[i];let x=b[0]*r/R0,y=b[1]*r/R0*flat,z=b[2]*r/R0;const rr=Math.hypot(x,z)||.001;const a=Math.atan2(z,x)+t*om*(1.2/Math.max(.4,Math.sqrt(rr)));let R2=rr*(1-.6*N4c((s-.3)/.25,0,1)*(N4r(i+1)>.4?1:0));if(N4r(i+1)<=.4&&s>.3){R2=rr*(1-.9*N4c((s-.3)/.25,0,1))}
   if(ring>0&&N4r(i+1)>.4){const k=RR.reduce((q,c)=>Math.abs(c-R2)<Math.abs(q-R2)?c:q,RR[0]);R2=R2+(k-R2)*ring}
   const vis=1-clear*(N4r(i+2)<.85?1:0);p[i*3]=Math.cos(a)*R2*vis+(vis?0:999);p[i*3+1]=y;p[i*3+2]=Math.sin(a)*R2*vis}
  M.pts.geometry.attributes.position.needsUpdate=true;const sun=N4c((s-.35)/.3,0,1);M.sun.scale.setScalar(.2+.8*sun);M.sun.visible=s>.3;M.gl.visible=s>.3;M.gl.scale.setScalar(1+4*sun);M.pl.intensity=40*sun;
  M.PL.forEach((m,i)=>{const pp=N4c((s-.78-i*.02)/.12,0,1);m.visible=pp>0;m.scale.setScalar(Math.max(.01,pp));const a=t*.6/Math.pow(m.userData.r,1.5)+i*1.3;m.position.set(Math.cos(a)*m.userData.r,0,Math.sin(a)*m.userData.r)});
  cam.position.set(0,6.5,11);cam.lookAt(0,-.3,0)}});
 S.n4_nebula={c:[R('s',N4L('مراحل النشأة (0 سحابة ← 100 كواكب)','Stage (0 cloud → 100 planets)'),0,100,1,0)],
 f:__yqL("aa559d4dc1",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get G(){return G},set G(_v_){G=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4fb(){return N4fb},set N4fb(_v_){N4fb=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})}})();
QBank('n4_nebula',[['الغازان الرئيسان في السديم:','الهيدروجين والهيليوم','الأكسجين والنيتروجين','الميثان والأمونيا'],['الجسم الذي اصطدم بالأرض وفق فرضية الاصطدام العملاق:','ثيا','المريخ','مذنب جليدي'],['ماذا تشكّل بعد انكماش السحابة وزيادة سرعة دورانها؟','قرص مفلطح','حلقات صخرية','الكواكب مباشرة']]);

/* ===== 12) التوزيع الإلكتروني والجدول الدوري (الصف التاسع - كيمياء) ===== */
N4goal('التوزيع الإلكتروني وموقع العنصر في الجدول الدوري','أن يكتب الطالب التوزيع الإلكتروني للعناصر (1–20) في مستويات الطاقة، ويحدد منه الدورة (عدد المستويات) والمجموعة (إلكترونات المستوى الخارجي) وشحنة الأيون الشائع.','غيّر العدد الذري: كيف يتغير التوزيع الإلكتروني؟ ومتى يبدأ مستوى جديد؟','Write the electron arrangement of elements 1 to 20 by energy level, and deduce the period (number of levels), group (outer electrons) and usual ion charge.','Change the atomic number: how does the arrangement change? When does a new level start?');
(function(){const EL=[['H','هيدروجين','Hydrogen',0],['He','هيليوم','Helium',2],['Li','ليثيوم','Lithium',4],['Be','بيريليوم','Beryllium',5],['B','بورون','Boron',6],['C','كربون','Carbon',6],['N','نيتروجين','Nitrogen',7],['O','أكسجين','Oxygen',8],['F','فلور','Fluorine',10],['Ne','نيون','Neon',10],['Na','صوديوم','Sodium',12],['Mg','مغنيسيوم','Magnesium',12],['Al','ألمنيوم','Aluminium',14],['Si','سيليكون','Silicon',14],['P','فسفور','Phosphorus',16],['S','كبريت','Sulfur',16],['Cl','كلور','Chlorine',18],['Ar','أرغون','Argon',22],['K','بوتاسيوم','Potassium',20],['Ca','كالسيوم','Calcium',20]];
 const conf=z=>{const c=[];let r=z;[2,8,8,2].forEach(m=>{if(r>0){c.push(Math.min(m,r));r-=m}});return c};
 const G=N43D({w:400,h:262,fov:38,build(T,sc,cam){sc.add(new T.HemisphereLight(0xdfeeff,0x101525,.9));const d=new T.DirectionalLight(0xffffff,1.4);d.position.set(3,5,6);sc.add(d);const nuc=new T.Group();sc.add(nuc);const sh=[];for(let i=0;i<4;i++){const r=1.3+i*.95,tr=new T.Mesh(new T.TorusGeometry(r,.012,6,140),new T.MeshBasicMaterial({color:0x64748b,transparent:true,opacity:.7}));tr.rotation.x=Math.PI/2;sc.add(tr);sh.push(tr)}
  const eg=new T.SphereGeometry(.12,16,10),em=new T.MeshStandardMaterial({color:0x38bdf8,emissive:0x0ea5e9,emissiveIntensity:.8});const es=[];for(let i=0;i<20;i++){const m=new T.Mesh(eg,em);sc.add(m);es.push(m)}
  return{nuc,sh,es,key:-1}},
 update(T,M,v,t,cam){const z=v.z,io=v.i&&[1,2,3,15,16,17].indexOf(((z-1)%18)+1)>=0;const c=conf(z);let ec=c.slice();if(v.i){const g=c[c.length-1];if(g<=3&&z!==1&&z!==2){ec=c.slice(0,-1)}else if(g>=5&&g<8){ec=c.slice();ec[ec.length-1]=8}}
  if(M.key!==z){M.key=z;while(M.nuc.children.length){const q=M.nuc.children.pop();q.geometry.dispose()}const n=EL[z-1][3],A=z+n;for(let i=0;i<A;i++){const u=N4r(i)*2-1,th=N4r(i+3)*6.28,r=Math.cbrt(N4r(i+7))*.22*Math.cbrt(A);const s=Math.sqrt(1-u*u);const m=new T.Mesh(new T.SphereGeometry(.13,14,10),N4std(T,i<z?0xef4444:0x9ca3af,{roughness:.4}));m.position.set(r*s*Math.cos(th),r*u,r*s*Math.sin(th));M.nuc.add(m)}}
  M.nuc.rotation.y=t*.4;let k=0;M.sh.forEach((tr,i)=>tr.visible=i<ec.length);ec.forEach((n,i)=>{const r=1.3+i*.95;for(let j=0;j<n;j++){const a=t*(1.2/(i+1))+j/n*Math.PI*2;M.es[k].visible=true;M.es[k].position.set(Math.cos(a)*r,0,Math.sin(a)*r);k++}});for(;k<20;k++)M.es[k].visible=false;
  cam.position.set(0,5.2,7.5);cam.lookAt(0,-.6,0)}});
 S.n4_atom={c:[R('z',N4L('العدد الذري Z (1–20)','Atomic number Z (1–20)'),1,20,1,11),R('i',N4QL('الذرة أو الأيون',['ذرة متعادلة','أيون مستقر'],'Atom or ion',['neutral atom','stable ion']),0,1,1,0)],
 f:__yqL("488e55d8ba",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get EL(){return EL},set EL(_v_){EL=_v_},get conf(){return conf},set conf(_v_){conf=_v_},get G(){return G},set G(_v_){G=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4fb(){return N4fb},set N4fb(_v_){N4fb=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})}})();
QBank('n4_atom',[['التوزيع الإلكتروني للكلور (17):','2,8,7','2,8,8,1','2,7,8'],['عنصر توزيعه 2,8,2 يقع في:','الدورة 3، المجموعة 2A','الدورة 2، المجموعة 3A','الدورة 3، المجموعة 8A'],['أكثر العناصر نشاطًا بين Li وNa وK:','K','Li','Na']]);

/* ===== 26) تركيب النواة وخصائصها (الصف الثاني عشر - فيزياء) ===== */
N4goal('تركيب النواة: نصف القطر والكثافة وطاقة الربط','أن يحسب الطالب العدد الكتلي ونصف قطر النواة r = r₀A^(1/3) وكثافتها، وطاقة الربط لكل نيوكليون، ويحدد استقرار النواة من نسبة N/Z.','غيّر عدد البروتونات والنيوترونات: لماذا تبقى كثافة النواة ثابتة تقريبًا؟ وأي النوى أكثر استقرارًا؟','Calculate the mass number, nuclear radius (r = r₀A^(1/3)), density and binding energy per nucleon, and judge nuclear stability from the N/Z ratio.','Change protons and neutrons: why does nuclear density stay nearly constant? Which nuclei are most stable?');
(function(){const BOOK={'3,4':[39.24,'⁷Li'],'28,34':[545.26,'⁶²Ni'],'47,60':[915.26,'¹⁰⁷Ag'],'82,124':[1622.32,'²⁰⁶Pb'],'1,1':[2.24,'²H']};
 const BE=(Z,N)=>{const A=Z+N;if(A<2)return 0;const k=Z+','+N;if(BOOK[k])return BOOK[k][0];let d=0;if(Z%2===0&&N%2===0)d=11.18/Math.sqrt(A);else if(Z%2&&N%2)d=-11.18/Math.sqrt(A);return Math.max(0,15.75*A-17.8*Math.pow(A,2/3)-.711*Z*(Z-1)/Math.pow(A,1/3)-23.7*Math.pow(N-Z,2)/A+d)};
 const G=N43D({w:400,h:262,fov:36,build(T,sc,cam){sc.add(new T.HemisphereLight(0xe0f2fe,0x111827,.9));const d=new T.DirectionalLight(0xffffff,1.5);d.position.set(4,6,6);sc.add(d);const geo=new T.SphereGeometry(.5,16,12);const ip=new T.InstancedMesh(geo,N4std(T,0xef4444,{roughness:.35}),240),in_=new T.InstancedMesh(geo,N4std(T,0x94a3b8,{roughness:.35}),240);sc.add(ip);sc.add(in_);return{ip,in_,key:''}},
 update(T,M,v,t,cam){const k=v.z+','+v.n;if(M.key!==k){M.key=k;const A=v.z+v.n,R=.62*Math.cbrt(A),m=new T.Matrix4();let a=0,b=0;const P=[];let tries=0;while(P.length<A&&tries<A*400){tries++;const x=(N4r(tries)*2-1)*R,y=(N4r(tries+.3)*2-1)*R,z=(N4r(tries+.7)*2-1)*R;if(x*x+y*y+z*z>R*R)continue;let okk=true;for(const q of P){if((q[0]-x)**2+(q[1]-y)**2+(q[2]-z)**2<.55){okk=false;break}}if(okk)P.push([x,y,z])}while(P.length<A){const i=P.length;P.push([(N4r(i)-.5)*R,(N4r(i+1)-.5)*R,(N4r(i+2)-.5)*R])}
   const idx=P.map((p,i)=>i).sort((i,j)=>N4r(i+50)-N4r(j+50));idx.forEach((i,j)=>{m.makeTranslation(P[i][0],P[i][1],P[i][2]);if(j<v.z)M.ip.setMatrixAt(a++,m);else M.in_.setMatrixAt(b++,m)});M.ip.count=a;M.in_.count=b;M.ip.instanceMatrix.needsUpdate=true;M.in_.instanceMatrix.needsUpdate=true;M.R=R}
  M.ip.rotation.y=M.in_.rotation.y=t*.35;M.ip.rotation.x=M.in_.rotation.x=.3;const dd=Math.max(5,M.R*3.4);cam.position.set(0,dd*.25,dd);cam.lookAt(0,0,0)}});
 S.n4_nucleus={c:[R('z',N4L('عدد البروتونات Z','Protons Z'),1,92,1,26),R('n',N4L('عدد النيوترونات N','Neutrons N'),0,146,1,30)],
 f:__yqL("e7d1117c33",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get BE(){return BE},set BE(_v_){BE=_v_},get BOOK(){return BOOK},set BOOK(_v_){BOOK=_v_},get G(){return G},set G(_v_){G=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qchart(){return Qchart},set Qchart(_v_){Qchart=_v_}})}})();
QBank('n4_nucleus',[['الثابت r₀ في العلاقة r = r₀A^(1/3) يساوي تقريبًا:','1.2×10⁻¹⁵ m','1.6×10⁻¹⁹ m','2.3×10¹⁷ m'],['النواة الأكثر استقرارًا (أكبر BE/A):','⁶²Ni','²⁰⁶Pb','⁷Li'],['كثافة النواة عند زيادة العدد الكتلي:','تبقى ثابتة','تزداد','تقل']]);

/* ===== 43 تجربة جديدة — الملف B: الصفوف 7–12 بمحاكاة ثنائية الأبعاد (نماذج جسيمية، رسوم حية، أدوات قياس) ===== */
function N4dot(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
function N4ln(x1,y1,x2,y2,c,w,d){cx.save();cx.strokeStyle=c;cx.lineWidth=w||2;if(d)cx.setLineDash(d);cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.restore()}
function N4el(x,y,rx,ry,f,s,lw,rot){cx.beginPath();cx.ellipse(x,y,rx,ry,rot||0,0,7);if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=lw||1.5;cx.stroke()}}
function N4poly(pts,f,s,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();if(f){cx.fillStyle=f;cx.fill()}if(s){cx.strokeStyle=s;cx.lineWidth=lw||1.5;cx.stroke()}}

/* ================= الصف السابع ================= */
/* المعادن والصخور: تبريد الصهارة */
N4goal('المعادن والصخور: تبريد الصهارة وتكوّن الصخور النارية','أن يربط الطالب سرعة تبريد الصهارة بحجم البلورات، ونسبة السيليكا بلون الصخر، فيميّز الغرانيت والريوليت والغابرو والبازلت.','اختر صهارة وسرعة تبريد ثم اخفض درجة الحرارة: متى تكبر البلورات؟ ومتى تبقى دقيقة؟','Link the cooling rate of magma to crystal size, and its silica content to rock colour, in order to distinguish granite, rhyolite, gabbro and basalt.','Choose a magma and a cooling rate, then lower the temperature: when do crystals grow large, and when stay tiny?');
S.n4_rocks7={c:[R('s',N4QL('الصهارة',['غنية بالسيليكا','قليلة السيليكا'],'Magma',['silica-rich','silica-poor']),0,1,1,0),R('k',N4QL('مكان التبريد',['في باطن الأرض (بطيء)','على السطح (سريع)'],'Where it cools',['deep underground (slow)','at the surface (fast)']),0,1,1,0),R('T',N4L('درجة الحرارة (°C)','Temperature (°C)'),700,1300,25,900)],
 f:__yqL("1e9a7a78c6",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get Qthermo(){return Qthermo},set Qthermo(_v_){Qthermo=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_rocks7',[['صخر بلوراته كبيرة لأنه برد ببطء في باطن الأرض:','الغرانيت','البازلت','الريوليت'],['كلما كان تبريد الصهارة أسرع كانت البلورات:','أصغر','أكبر','لا تتأثر'],['صخر ناري داكن يتكوّن على سطح الأرض:','البازلت','الغرانيت','الغابرو']]);

/* الضوء: قانونا الانعكاس */
N4goal('انعكاس الضوء: الليزر والمرآة والمنقلة','أن يقيس الطالب زاويتي السقوط والانعكاس بالمنقلة ويتحقق من أنهما متساويتان، ويميّز الانعكاس المنتظم عن غير المنتظم.','غيّر زاوية السقوط واقرأ زاوية الانعكاس من المنقلة، ثم اجعل السطح خشنًا: ماذا يحدث للأشعة؟','Measure the angles of incidence and reflection with a protractor, verify that they are equal, and compare regular with diffuse reflection.','Change the angle of incidence and read the reflection angle on the protractor, then make the surface rough: what happens to the rays?');
S.n4_reflect={c:[R('i',N4L('زاوية السقوط (°)','Angle of incidence (°)'),0,80,5,40),R('s',N4QL('السطح',['مصقول (مرآة)','خشن'],'Surface',['polished (mirror)','rough']),0,1,1,0)],
 f:__yqL("291024c34b",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4tbl(){return N4tbl},set N4tbl(_v_){N4tbl=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_reflect',[['إذا كانت زاوية السقوط 30° فزاوية الانعكاس:','30°','60°','90°'],['تقاس زاوية السقوط بين الشعاع الساقط و:','العمود المقام','سطح المرآة','الشعاع المنعكس فقط'],['ارتداد الأشعة المتوازية عن سطح خشن في اتجاهات مختلفة:','انعكاس غير منتظم','انعكاس منتظم','انكسار']]);

/* ================= الصف الثامن ================= */
/* الوراثة: مربع بانيت */
N4goal('الوراثة: مربع بانيت وأنماط السيادة','أن يتنبأ الطالب بطرز الأبناء بمربع بانيت في السيادة التامة وغير التامة والمشتركة، ويقارن المتوقع بالملاحظ.','اختر النمط والأبوين ثم زد عدد الأبناء: متى تقترب النسب الملاحظة من المتوقعة؟','Predict offspring using a Punnett square for complete dominance, incomplete dominance and co-dominance, and compare observed ratios with expected ones.','Choose the pattern and parents, then raise the number of offspring: when do observed ratios approach the expected ones?');
S.n4_genetics={c:[R('m',N4QL('النمط',['سيادة تامة (البازيلاء)','سيادة غير تامة (فم السمكة)','سيادة مشتركة (الكاميليا)'],'Pattern',['complete (pea)','incomplete (snapdragon)','co-dominance (camellia)']),0,2,1,0),R('a',N4QL('الأب الأول',['نقي للصفة الأولى','غير نقي','نقي للصفة الثانية'],'Parent 1',['pure-bred, first trait','hybrid','pure-bred, second trait']),0,2,1,1),R('b',N4QL('الأب الثاني',['نقي للصفة الأولى','غير نقي','نقي للصفة الثانية'],'Parent 2',['pure-bred, first trait','hybrid','pure-bred, second trait']),0,2,1,1),R('n',N4L('عدد الأبناء','Number of offspring'),8,400,8,40)],
 f:__yqL("2469d5b191",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_genetics',[['تلقيح نبات أحمر نقي بأبيض نقي في السيادة غير التامة يعطي:','أزهارًا زهرية','أزهارًا حمراء','أزهارًا بيضاء'],['ظهور اللونين الأحمر والأبيض معًا في زهرة الكاميليا:','سيادة مشتركة','سيادة تامة','سيادة غير تامة'],['نسبة الأبناء المتنحية من تلقيح Rr × Rr:','25%','50%','75%']]);

/* الموارد الطبيعية */
N4goal('الموارد الطبيعية: الاستهلاك وإعادة التدوير','أن يصنّف الطالب الموارد إلى متجددة وغير متجددة، ويتعرف معادن من الأردن، ويستنتج أثر الاستهلاك وإعادة التدوير على عمر المورد.','اختر موردًا ثم غيّر سرعة الاستهلاك ونسبة التدوير: كم سنة يبقى المورد؟','Classify resources as renewable or non-renewable, identify some of Jordan’s minerals, and see how consumption and recycling affect how long a resource lasts.','Pick a resource, then change the consumption rate and recycling: how many years does it last?');
S.n4_resources={c:[R('r',N4QL('المورد',['الطاقة الشمسية','طاقة الرياح','الهيماتيت (عجلون)','الملاكيت (ضانا)','الذهب (أبو خشيبة)','الفلسبار (العقبة)'],'Resource',['solar energy','wind energy','hematite (Ajloun)','malachite (Dana)','gold (Abu Khushaybah)','feldspar (Aqaba)']),0,5,1,2),R('u',N4L('سرعة الاستهلاك (1–5)','Consumption rate (1–5)'),1,5,1,3),R('k',N4L('إعادة التدوير (%)','Recycling (%)'),0,80,10,0),R('y',N4L('بعد كم سنة؟','Years from now'),0,100,5,30)],
 f:__yqL("0aa4b6f15a",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_resources',[['أي الآتية مورد متجدد؟','طاقة الرياح','الذهب','الهيماتيت'],['معدن أخضر يُستخرج منه النحاس ويوجد في ضانا:','الملاكيت','الفلسبار','الهيماتيت'],['إعادة تدوير الفلزات:','تطيل عمر المورد','تزيد استنزافه','لا تؤثر فيه']]);

/* نمو الجنين */
N4goal('التكاثر والنمو: نمو الجنين شهرًا بشهر','أن يتتبع الطالب نمو الجنين في الرحم خلال تسعة أشهر، ويتعرف وظيفة المشيمة والحبل السري، ويقرأ منحنى تغيّر الكتلة.','حرّك الأشهر من 1 إلى 9: في أي الأشهر تزداد كتلة الجنين أسرع؟','Follow the development of the fetus over nine months, explain the roles of the placenta and umbilical cord, and interpret a graph of fetal mass.','Move through months 1 to 9: in which months does the mass grow fastest?');
S.n4_fetus={c:[R('m',N4L('الشهر','Month'),1,9,1,3)],
 f:__yqL("676fa46207",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get N4tbl(){return N4tbl},set N4tbl(_v_){N4tbl=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_fetus',[['ينتقل الغذاء والأكسجين من الأم إلى الجنين عبر:','المشيمة والحبل السري','المعدة','الرئتين'],['السائل المحيط بالجنين:','يحميه من الصدمات','يغذيه فقط','لا فائدة له'],['في أي فترة تزداد كتلة الجنين أكثر؟','في الأشهر الأخيرة','في الشهر الأول','في الشهر الثاني']]);

/* ================= الصف التاسع ================= */
/* المجهر */
N4goal('المجهر الضوئي: قوة التكبير والحجم الحقيقي','أن يحسب الطالب قوة تكبير المجهر من العدستين العينية والشيئية، ويحسب الحجم الحقيقي للعينة، ويعرف حدّ قدرة التمييز.','غيّر العدستين والعينة: ماذا يحدث لمجال الرؤية كلما زاد التكبير؟ ولماذا لا نرى الفيروس؟','Calculate total magnification from the eyepiece and objective lenses, find the actual size of a specimen, and recognise the resolution limit of the light microscope.','Change the lenses and specimen: what happens to the field of view as magnification grows? Why can we not see the virus?');
S.n4_micro9={c:[R('s',N4QL('العينة',['خلية بشرة البصل','خلية من باطن الخد','خلية دم حمراء','بكتيريا','فيروس'],'Specimen',['onion skin cell','cheek cell','red blood cell','bacterium','virus']),0,4,1,0),R('e',N4QL('العدسة العينية',['5×','10×','15×'],'Eyepiece',['5×','10×','15×']),0,2,1,1),R('o',N4QL('العدسة الشيئية',['4×','10×','40×','100× (زيتية)'],'Objective',['4×','10×','40×','100× (oil)']),0,3,1,0)],
 f:__yqL("be9957cd14",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_micro9',[['عينية 10× وشيئية 40× تعطي تكبيرًا:','400×','50×','4000×'],['عند زيادة قوة التكبير فإن مجال الرؤية:','يضيق','يتسع','لا يتغير'],['المجهر المناسب لرؤية الفيروسات:','الإلكتروني','الضوئي المركب','العدسة المكبرة']]);

/* الأنظمة البيئية: تقدير حجم الجماعة */
N4goal('الأنظمة البيئية: تقدير حجم الجماعة','أن يقدّر الطالب حجم جماعة بطريقة المربعات للنباتات، وبطريقة الإمساك ثم وضع العلامة ثم إعادة الإمساك للحيوانات.','جرّب الطريقتين: كيف يتغير التقدير كلما زدت عدد المربعات أو العينات المعلَّمة؟','Estimate population size using quadrats for plants and the mark–recapture method for animals.','Try both methods: how does the estimate change as you sample more quadrats or recaptures?');
S.n4_quadrat={c:[R('w',N4QL('الطريقة',['المربعات (نباتات)','الإمساك وإعادة الإمساك (حيوانات)'],'Method',['quadrats (plants)','mark-recapture (animals)']),0,1,1,0),R('q',N4L('عدد المربعات (للنباتات)','Number of quadrats (plants)'),1,12,1,4),R('a',N4L('المعلَّم في المرة الأولى n1','Marked first time n1'),20,200,10,180),R('b',N4L('الممسوك ثانيةً n2','Second catch n2'),20,60,2,44),R('m',N4L('المعلَّم في الثانية m','Marked in second m'),1,20,1,7)],
 f:__yqL("937ee208d4",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_}})};
QBank('n4_quadrat',[['الطريقة المناسبة لتقدير أعداد نباتات ثابتة:','المربعات','الإمساك وإعادة الإمساك','العدّ من الطائرة فقط'],['n1=50 و n2=40 و m=10، حجم الجماعة:','200','100','2000'],['لتحسين دقة طريقة المربعات:','نزيد عدد المربعات العشوائية','نختار أكثر الأماكن نباتًا','نستخدم مربعًا واحدًا']]);

/* النفايات الصلبة */
N4goal('النفايات الصلبة: مصادرها وتحللها والمكبّ الصحي','أن يصنّف الطالب النفايات حسب مصدرها، ويقارن مدد تحللها التقريبية، ويتعرف دور البطانة العازلة في المكبّ في حماية المياه الجوفية.','اختر نفاية وحرّك الزمن، ثم اثقب بطانة المكبّ: ماذا يحدث للمياه الجوفية؟','Classify waste by source, compare approximate decay times, and explain how a landfill liner protects groundwater.','Pick an item and move time forward, then damage the landfill liner: what happens to groundwater?');
S.n4_waste={c:[R('i',N4QL('النفاية',['ورق','قشر فواكه','قماش قطني','علبة معدنية','علبة ألمنيوم','قنينة بلاستيك','زجاج'],'Item',['paper','fruit peel','cotton cloth','tin can','aluminium can','plastic bottle','glass']),0,6,1,5),R('y',N4QL('الزمن',['شهر','6 أشهر','سنة','10 سنوات','100 سنة','500 سنة'],'Time',['1 month','6 months','1 year','10 years','100 years','500 years']),0,5,1,2),R('l',N4QL('بطانة المكبّ',['سليمة','مثقوبة'],'Landfill liner',['intact','leaking']),0,1,1,0)],
 f:__yqL("25f7c38777",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_waste',[['أيّ النفايات أطول بقاءً في الطبيعة؟','الزجاج','قشر الموز','الورق'],['السائل الملوّث الناتج من النفايات في المكب:','العصارة','الندى','المياه الجوفية'],['وظيفة البطانة العازلة في المكبّ:','منع تلوث المياه الجوفية','تسريع التحلل','زيادة النفايات']]);

/* القياس والأرقام المعنوية */
N4goal('القياس والأرقام المعنوية: المسطرة والميكرومتر','أن يقرأ الطالب المسطرة والميكرومتر قراءة صحيحة، ويربط دقة الأداة بعدد الأرقام المعنوية في القياس.','قِس الجسم بالأداتين: أيّهما يعطي أرقامًا معنوية أكثر؟','Read a ruler and a micrometer correctly, and link the precision of an instrument to the number of significant figures.','Measure the object with both tools: which gives more significant figures?');
S.n4_measure={c:[R('o',N4QL('الجسم',['قطعة نقد','كرة فولاذية','سلك','مشبك ورق','قلم رصاص'],'Object',['coin','steel ball','wire','paper clip','pencil']),0,4,1,1),R('k',N4QL('الأداة',['المسطرة','الميكرومتر'],'Tool',['ruler','micrometer']),0,1,1,0),R('p',N4L('فتحة الميكرومتر (mm)','Micrometer opening (mm)'),0,10,.01,10)],
 f:__yqL("1f403b219c",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_measure',[['دقة الميكرومتر:','0.01 mm','1 mm','1 cm'],['عدد الأرقام المعنوية في 6.35 mm:','3','2','1'],['عدد الأرقام المعنوية في 0.52 mm:','2','3','4']]);

/* ================= الصف العاشر ================= */
/* النباتات اللاوعائية والوعائية اللابذرية */
N4goal('النباتات اللابذرية: نقل الماء ودورة الحياة','أن يقارن الطالب النباتات اللاوعائية بالوعائية اللابذرية من حيث الأنسجة الوعائية والطور السائد، ويتتبع تبادل الأجيال.','اختر نباتًا وتتبّع دورة حياته: لماذا تبقى الحزازيات قصيرة وتحتاج الرطوبة؟','Compare non-vascular plants with seedless vascular plants (vascular tissue and dominant generation), and follow the alternation of generations.','Choose a plant and follow its life cycle: why do mosses stay short and need moisture?');
S.n4_moss={c:[R('p',N4QL('النبات',['الفيوناريا (حزازي)','الخنشار (سرخس)'],'Plant',['Funaria (moss)','fern']),0,1,1,0),R('s',N4QL('مرحلة دورة الحياة',['النبات الجاميتي','الإخصاب','النبات البوغي','انتشار الأبواغ'],'Life-cycle stage',['gametophyte','fertilisation','sporophyte','spore release']),0,3,1,0),R('h',N4L('رطوبة التربة (%)','Soil moisture (%)'),0,100,10,70)],
 f:__yqL("6b9e00e424",{__proto__:null,get N4bg(){return N4bg},set N4bg(_v_){N4bg=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_}})};
QBank('n4_moss',[['الطور السائد في الحزازيات:','الجاميتي','البوغي','البذري'],['يتميز الخنشار عن الفيوناريا بوجود:','أنسجة وعائية','البذور','الأزهار'],['تحتاج النباتات اللابذرية إلى الماء من أجل:','انتقال الجاميت الذكري للإخصاب','تكوين الثمار','تكوين الأزهار']]);

/* النباتات الوعائية البذرية */
N4goal('النباتات البذرية: الفلقة والفلقتان والنتح','أن يقارن الطالب ذوات الفلقة بذوات الفلقتين من حيث البذرة والجذر والساق والورقة والزهرة، ويحلل منحنى النتح خلال النهار.','قارن الأعضاء ثم حرّك الساعة: متى يبلغ النتح أعلى معدل؟ ولماذا؟','Compare monocots and dicots (seed, root, stem, leaf and flower), and analyse the daily transpiration curve.','Compare the organs, then move the clock: when is transpiration highest, and why?');
S.n4_seedpl={c:[R('p',N4QL('العضو',['البذرة','الجذر','مقطع الساق','الورقة','الزهرة'],'Organ',['seed','root','stem section','leaf','flower']),0,4,1,2),R('h',N4L('الساعة (8 صباحًا – 3 عصرًا)','Hour (8 am – 3 pm)'),8,15,1,8)],
 f:__yqL("2f637056a0",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4tbl(){return N4tbl},set N4tbl(_v_){N4tbl=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_seedpl',[['عروق الورقة في ذوات الفلقة:','متوازية','شبكية','لا يوجد لها عروق'],['الحزم الوعائية في ساق ذوات الفلقتين:','مرتبة في حلقة','متناثرة','غير موجودة'],['يزداد معدل النتح غالبًا عند:','ارتفاع الحرارة وانخفاض الرطوبة','انخفاض الحرارة','ارتفاع الرطوبة كثيرًا']]);

/* خصائص الحيوانات وأسس تصنيفها */
N4goal('تصنيف الحيوانات: التماثل والطبقات والتجويف','أن يصنّف الطالب الحيوانات حسب تماثل الجسم وعدد الطبقات المولّدة ونوع تجويف الجسم.','اختر حيوانًا واقرأ مقطعه العرضي: ما الفرق بين البلاناريا والأسكارس ودودة الأرض؟','Classify animals by body symmetry, number of germ layers and type of body cavity.','Choose an animal and read its cross-section: how do planaria, Ascaris and earthworm differ?');
S.n4_animcls={c:[R('a',N4QL('الحيوان',['الإسفنج','الهيدرا','البلاناريا','الأسكارس','دودة الأرض','الفراشة','الإنسان'],'Animal',['sponge','hydra','planaria','Ascaris','earthworm','butterfly','human']),0,6,1,2)],
 f:__yqL("7ce797397c",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_animcls',[['البلاناريا من الحيوانات:','عديمة التجويف الجسمي','حقيقية التجويف','كاذبة التجويف'],['تماثل الهيدرا:','شعاعي','جانبي','عديمة التماثل'],['الأسكارس:','كاذبة التجويف الجسمي','عديمة التجويف','حقيقية التجويف']]);

/* اللافقاريات */
N4goal('اللافقاريات: القبائل والتحول في الحشرات','أن يذكر الطالب خصائص قبائل اللافقاريات ومثالًا لكل منها، ويقارن التحول الكامل بالتحول الناقص في الحشرات.','استعرض القبائل، ثم تتبّع دورة حياة الفراشة والجندب: أين الاختلاف؟','Describe the features of the invertebrate phyla with examples, and compare complete and incomplete metamorphosis in insects.','Browse the phyla, then follow butterfly and grasshopper life cycles: where do they differ?');
S.n4_invert={c:[R('p',N4QL('القبيلة',['المثقبات','اللاسعات','الديدان المسطحة','الديدان الأسطوانية','الحلقيات','الرخويات','المفصليات','شوكيات الجلد'],'Phylum',['Porifera','Cnidaria','Platyhelminthes','Nematoda','Annelida','Mollusca','Arthropoda','Echinodermata']),0,7,1,6),R('m',N4QL('تحوّل الحشرة',['كامل (الفراشة)','ناقص (الجندب)'],'Insect metamorphosis',['complete (butterfly)','incomplete (grasshopper)']),0,1,1,0),R('s',N4L('مرحلة دورة الحياة (1–4)','Life-cycle stage (1–4)'),1,4,1,1)],
 f:__yqL("03b2e32632",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_}})};
QBank('n4_invert',[['القبيلة ذات الزوائد المفصلية والهيكل الخارجي:','المفصليات','الرخويات','اللاسعات'],['مراحل التحول الكامل:','بيضة، يرقة، عذراء، حشرة كاملة','بيضة، حورية، حشرة كاملة','بيضة، حشرة كاملة'],['دودة الأرض تتبع:','الحلقيات','الديدان المسطحة','الديدان الأسطوانية']]);

/* الفقاريات */
N4goal('الفقاريات: حرارة الجسم وحجرات القلب','أن يقارن الطالب الفقاريات المتغيرة الحرارة بالثابتة الحرارة، ويحدد عدد حجرات القلب في كل صف.','غيّر حرارة المحيط: أي الحيوانات تتغير حرارتها؟ وكم حجرة في قلب كلٍّ منها؟','Compare ectothermic and endothermic vertebrates, and state the number of heart chambers in each class.','Change the surrounding temperature: whose body temperature changes? How many heart chambers does each have?');
S.n4_vert={c:[R('a',N4QL('الصف',['الأسماك','البرمائيات','الزواحف','الطيور','الثدييات'],'Class',['fish','amphibians','reptiles','birds','mammals']),0,4,1,0),R('T',N4L('حرارة المحيط (°C)','Surrounding temperature (°C)'),5,40,1,20)],
 f:__yqL("625c2d1c7d",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get Qpanel(){return Qpanel},set Qpanel(_v_){Qpanel=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_vert',[['عدد حجرات قلب الأسماك:','2','3','4'],['أيّ الآتية ثابتة درجة الحرارة؟','الطيور','الزواحف','البرمائيات'],['عدد حجرات قلب البرمائيات:','3','2','4']]);

/* الصخور المتحولة */
N4goal('الصخور المتحولة: الضغط والحرارة','أن يفسّر الطالب أثر الحرارة والضغط في تحويل الصخور، ويرتب الأردواز والفيليت والشيست والنايس حسب درجة التحول.','اختر الصخر الأصلي ثم ارفع الحرارة والضغط: متى تظهر الصفائح والأحزمة في الصخر؟','Explain how heat and pressure change rocks, and arrange slate, phyllite, schist and gneiss in order of metamorphic grade.','Choose the parent rock, then raise heat and pressure: when do layers and bands appear?');
S.n4_meta={c:[R('r',N4QL('الصخر الأصلي',['الصخر الطيني','الحجر الجيري','الحجر الرملي'],'Parent rock',['shale (mudstone)','limestone','sandstone']),0,2,1,0),R('T',N4L('درجة الحرارة (°C)','Temperature (°C)'),50,900,25,100),R('P',N4L('الضغط (كيلوبار)','Pressure (kbar)'),1,12,1,4)],
 f:__yqL("a31d24d677",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_meta',[['ترتيب الصخور حسب درجة التحول تصاعديًا:','أردواز، فيليت، شيست، نايس','نايس، شيست، فيليت، أردواز','شيست، أردواز، نايس، فيليت'],['ينتج الرخام من تحول:','الحجر الجيري','الحجر الرملي','الصخر الطيني'],['ينتج الكوارتزيت من تحول:','الحجر الرملي','الحجر الجيري','البازلت']]);

/* مفهوم المياه العادمة */
N4goal('المياه العادمة: الفصل والأكسجين المذاب','أن يعرّف الطالب المياه العادمة ومصادرها، ويجرب فصل مكوناتها بالطفو والترسيب والترشيح، ويربط الحرارة بالأكسجين المذاب.','مرّر العينة على مراحل الفصل، ثم سخّن الماء: ماذا يحدث للأكسجين المذاب والبكتيريا؟','Define wastewater and identify its sources, separate its contents by flotation, settling and filtration, and relate temperature to dissolved oxygen.','Pass the sample through the separation stages, then warm it: what happens to dissolved oxygen and bacteria?');
S.n4_ww1={c:[R('s',N4QL('المصدر',['منزلية','صناعية','زراعية'],'Source',['domestic','industrial','agricultural']),0,2,1,0),R('k',N4QL('مرحلة الفصل',['العينة الأصلية','إزالة الطافي','الترسيب (3 دقائق)','الترشيح'],'Separation stage',['raw sample','remove floating','settling (3 min)','filtering']),0,3,1,0),R('T',N4L('درجة الحرارة (°C)','Temperature (°C)'),5,35,10,25)],
 f:__yqL("9789d390bd",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get N4poly(){return N4poly},set N4poly(_v_){N4poly=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get N4tbl(){return N4tbl},set N4tbl(_v_){N4tbl=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_ww1',[['كلما ارتفعت حرارة الماء فإن الأكسجين المذاب:','يقل','يزداد','لا يتغير'],['المياه الخارجة من الحمام والمطبخ:','مياه عادمة منزلية','مياه عادمة صناعية','مياه جوفية'],['فصل الرمل العالق بتركه فترة يسمى:','الترسيب','التبخير','التقطير']]);

/* الآثار السلبية للمياه العادمة */
N4goal('المياه العادمة: الإثراء الغذائي ومحطة السمرا','أن يتتبع الطالب سلسلة الإثراء الغذائي في المسطحات المائية، ويقارن مؤشرات BOD وCOD وTSS قبل المعالجة وبعدها في محطة الخربة السمرا.','صبّ المياه العادمة في البحيرة وحرّك الأسابيع، ثم شغّل المعالجة: ماذا ينقذ الأسماك؟','Trace eutrophication in bodies of water, and compare BOD, COD and TSS before and after treatment at the As-Samra plant.','Pour wastewater into the lake and move through the weeks, then switch treatment on: what saves the fish?');
S.n4_ww2={c:[R('a',N4L('كمية المياه العادمة الواصلة (%)','Wastewater entering (%)'),0,100,10,60),R('w',N4L('الأسابيع','Weeks'),0,12,1,4),R('k',N4QL('المعالجة',['بلا معالجة','بعد محطة السمرا'],'Treatment',['untreated','after As-Samra']),0,1,1,0)],
 f:__yqL("8780085d0d",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get N4tbl(){return N4tbl},set N4tbl(_v_){N4tbl=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_ww2',[['الإثراء الغذائي ينتج عن زيادة:','النترات والفوسفات','الأكسجين المذاب','ملح الطعام'],['سبب موت الأسماك في الإثراء الغذائي:','نقص الأكسجين المذاب','زيادة الضوء','برودة الماء'],['BOD يعبّر عن:','الأكسجين المستهلك حيويًا','المواد الصلبة العالقة','درجة الحموضة']]);

/* الموجات وصفاتها */
N4goal('الحركة الموجية: المستعرضة والطولية و v=fλ','أن يميّز الطالب الموجة المستعرضة من الطولية، ويحدد الطول الموجي والسعة والتردد، ويطبق العلاقة v=fλ.','راقب جسيمًا واحدًا: هل ينتقل مع الموجة؟ ثم ضاعف التردد وراقب الطول الموجي.','Distinguish transverse from longitudinal waves, identify wavelength, amplitude and frequency, and apply v = fλ.','Watch one particle: does it travel with the wave? Then double the frequency and watch the wavelength.');
S.n4_waves={c:[R('y',N4QL('نوع الموجة',['مستعرضة','طولية'],'Wave type',['transverse','longitudinal']),0,1,1,0),R('f',N4L('التردد f (Hz)','Frequency f (Hz)'),.5,3,.25,1),R('v',N4L('سرعة الموجة في الوسط v (m/s)','Wave speed in medium v (m/s)'),1,6,.5,3),R('A',N4L('السعة (cm)','Amplitude (cm)'),5,40,5,25)],
 f:__yqL("15d00a1e63",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get N4tbl(){return N4tbl},set N4tbl(_v_){N4tbl=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_}})};
QBank('n4_waves',[['تنقل الموجات:','الطاقة دون المادة','المادة دون الطاقة','المادة والطاقة معًا'],['موجة ترددها 2 Hz وطولها 3 m، سرعتها:','6 m/s','1.5 m/s','5 m/s'],['موجات الصوت:','طولية','مستعرضة','كهرمغناطيسية']]);

/* ================= الصف الثاني عشر ================= */
/* التكنولوجيا الحيوية */
N4goal('التكنولوجيا الحيوية: هندسة الجينات وبصمة DNA','أن يتتبع الطالب خطوات إنتاج الإنسولين بهندسة الجينات، ويقرأ نتائج الفصل الكهربائي الهلامي لمطابقة بصمة DNA.','نفّذ الخطوات بالترتيب، ثم قارن أشرطة العينة بأشرطة المشتبهين: من صاحبها؟','Follow the steps in producing insulin by genetic engineering, and interpret gel electrophoresis results to match a DNA fingerprint.','Run the steps in order, then compare the sample bands with the suspects: whose is it?');
S.n4_biotech={c:[R('m',N4QL('التطبيق',['إنتاج الإنسولين','بصمة DNA'],'Application',['insulin production','DNA fingerprint']),0,1,1,0),R('s',N4L('الخطوة (1–5)','Step (1–5)'),1,5,1,1),R('k',N4QL('قارن العينة بـ',['الشخص أ','الشخص ب','الشخص ج'],'Compare sample with',['person A','person B','person C']),0,2,1,0)],
 f:__yqL("039b24e655",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get Qemo(){return Qemo},set Qemo(_v_){Qemo=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4el(){return N4el},set N4el(_v_){N4el=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4EN(){return N4EN},set N4EN(_v_){N4EN=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get N4wrap(){return N4wrap},set N4wrap(_v_){N4wrap=_v_},get N4kid(){return N4kid},set N4kid(_v_){N4kid=_v_}})};
QBank('n4_biotech',[['الإنزيم الذي يربط قطع DNA:','إنزيم الربط','إنزيم القطع','الأميليز'],['في الفصل الكهربائي الهلامي تتحرك القطع الأصغر:','مسافة أبعد','مسافة أقل','لا تتحرك'],['ناقل الجين إلى البكتيريا:','البلازميد','الرايبوسوم','الميتوكندريا']]);

/* الدارة البسيطة والقدرة */
N4goal('الدارة البسيطة: القوة الدافعة والقدرة الكهربائية','أن يطبّق الطالب I = ε/(R+r) ويحسب فرق الجهد والقدرة المنتجة والمستهلكة والضائعة في المقاومة الداخلية.','غيّر المقاومة الخارجية: متى تكون قدرتها أكبر ما يمكن؟','Apply I = ε/(R + r), and calculate the terminal voltage and the power supplied by the source, delivered to the load and lost in the internal resistance.','Change the external resistance: when is its power the greatest?');
S.n4_circuit={c:[R('e',N4L('القوة الدافعة ε (V)','emf ε (V)'),1,24,1,12),R('r',N4L('المقاومة الداخلية r (Ω)','Internal resistance r (Ω)'),0,5,.5,1),R('R',N4L('المقاومة الخارجية R (Ω)','External resistance R (Ω)'),1,30,1,5),R('s',N4QL('المفتاح',['مفتوح','مغلق'],'Switch',['open','closed']),0,1,1,1)],
 f:__yqL("8e6d71153c",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4ln(){return N4ln},set N4ln(_v_){N4ln=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get N4c(){return N4c},set N4c(_v_){N4c=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qgraph(){return Qgraph},set Qgraph(_v_){Qgraph=_v_},get N4P(){return N4P},set N4P(_v_){N4P=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})};
QBank('n4_circuit',[['ε=12 V و R=5 Ω و r=1 Ω، التيار:','2 A','2.4 A','12 A'],['قراءة الفولتميتر على طرفي البطارية والمفتاح مفتوح تساوي:','القوة الدافعة الكهربائية','صفرًا','نصف القوة الدافعة'],['القدرة المستهلكة في مقاومة:','I²R','I/R','IR²']]);

/* تحضير المركبات العضوية */
N4goal('تحضير المركبات العضوية: مختبر التفاعلات','أن يتعرف الطالب تفاعلات تحضير الهيدروكربونات ومشتقاتها وشروط كل منها ويتنبأ بالناتج.','اختر تفاعلًا وحرّك التقدم: ما الرابطة التي تنكسر؟ وما الذي يتكوّن؟','Identify the reactions used to prepare hydrocarbons and their derivatives and the conditions they need, and predict the products.','Choose a reaction and move its progress: which bond breaks, and what forms?');
S.n4_organic={c:[R('r',N4QL('التفاعل',['التكسير','الهدرجة','الحذف','حذف الماء','إضافة ماركوفنيكوف','أكسدة بـ PCC','أكسدة بـ K₂Cr₂O₇','اختزال بـ NaBH₄','اختزال بـ LiAlH₄','غرينيارد','ويليامسون','الأسترة'],'Reaction',['cracking','hydrogenation','elimination','dehydration','Markovnikov addition','oxidation (PCC)','oxidation (K₂Cr₂O₇)','reduction (NaBH₄)','reduction (LiAlH₄)','Grignard','Williamson','esterification']),0,11,1,4),R('p',N4L('تقدّم التفاعل (%)','Reaction progress (%)'),0,100,5,0)],
 f:__yqL("c4a1aad2f2",{__proto__:null,get N4dark(){return N4dark},set N4dark(_v_){N4dark=_v_},get N4L(){return N4L},set N4L(_v_){N4L=_v_},get Qrr(){return Qrr},set Qrr(_v_){Qrr=_v_},get QT(){return QT},set QT(_v_){QT=_v_},get Qarrow(){return Qarrow},set Qarrow(_v_){Qarrow=_v_},get N4r(){return N4r},set N4r(_v_){N4r=_v_},get N4dot(){return N4dot},set N4dot(_v_){N4dot=_v_},get Qbar(){return Qbar},set Qbar(_v_){Qbar=_v_}})};
QBank('n4_organic',[['ناتج حذف الماء من الإيثانول بوجود H₂SO₄ مركز:','الإيثين','الإيثان','حمض الإيثانويك'],['أكسدة 1-بروبانول باستخدام PCC تعطي:','البروبانال','حمض البروبانويك','البروبانون'],['ناتج إضافة HBr إلى البروبين:','2-برومو بروبان','1-برومو بروبان','1,2-ثنائي برومو بروبان']]);
/* learning goals for older experiments that were picking up an unrelated game goal */
N4goal('الخلية الجلفانية','تفسير تحويل الطاقة الكيميائية إلى طاقة كهربائية في الخلية الجلفانية: تأكسد الفلز الأنشط عند المصعد، والاختزال عند المهبط، وانتقال الإلكترونات في السلك، ودور القنطرة الملحية.','غيّر أحد الفلزين فقط، ثم حدّد المصعد والمهبط واتجاه الإلكترونات وقارن قراءة الجهد. ماذا يحدث دون القنطرة الملحية؟','Explain how a galvanic cell turns chemical energy into electrical energy: the more reactive metal is oxidised at the anode, reduction happens at the cathode, electrons flow through the wire, and the salt bridge completes the circuit.','Change only one metal, then identify the anode, the cathode and the direction of electron flow, and compare the voltage. What happens without the salt bridge?');
N4goal('دورة الخلية ونقاط الضبط','تتبّع أطوار دورة الخلية (G1 وS وG2 والانقسام) وتفسير دور نقاط الضبط في حماية الخلية من الانقسام غير المنضبط.','حرّك موقع الخلية في الدورة وسمِّ الطور، ثم حدّد ما الذي تتحقق منه نقطة الضبط التالية.','Follow the stages of the cell cycle (G1, S, G2 and division) and explain how checkpoints protect the cell from uncontrolled division.','Move the cell along the cycle and name each stage, then state what the next checkpoint checks.');
N4goal('عضيات الخلية النباتية ووظائفها','التعرّف إلى عضيات الخلية وربط تركيب كل عضية بوظيفتها، والمقارنة بين الخلية النباتية والخلية الحيوانية.','اختر عضية واحدة واذكر وظيفتها، ثم بدّل نوع الخلية وحدّد ما تنفرد به الخلية النباتية.','Identify the organelles of a cell, link the structure of each one to its function, and compare plant and animal cells.','Pick one organelle and state its function, then switch the cell type and find what is found only in plant cells.');
N4goal('الألياف البصرية','تفسير الانعكاس الكلي الداخلي والزاوية الحرجة، وكيف ينتقل الضوء داخل الليف البصري.','زد زاوية السقوط داخل الوسط تدريجيًا وحدّد الزاوية التي يتوقف عندها خروج الضوء، ثم كرر مع وسط آخر.','Explain total internal reflection and the critical angle, and how light travels along an optical fibre.','Gradually increase the angle of incidence inside the medium and find the angle at which light stops escaping, then repeat with another medium.');

/* English question banks for the 43 experiments of December 2026 (used only in English mode).
   Same order as the Arabic banks: question, correct answer, two distractors. */
if(N4EN){
QBank('n4_sky',[['The shape of the Earth is:','spherical','square','rectangular'],['The Moon:','is smaller than the Earth and orbits it','is larger than the Earth','produces its own light and heat'],['The Sun supplies the Earth with:','light and heat','water','air']]);
QBank('n4_seasons4',[['The Earth completes one orbit of the Sun in:','one year (about 365 days)','one day','one month'],['In the hemisphere tilted away from the Sun:','days are short and it is winter','days are long and it is summer','days are short and it is summer'],['The seasons are caused by:','the Earth orbiting the Sun with its axis tilted','the Earth spinning on its axis only','changes in the size of the Sun']]);
QBank('n4_compound',[['Which of the following is a compound?','table salt','orange juice','seawater'],['Water is made by joining:','one oxygen atom and two hydrogen atoms','one hydrogen atom and two oxygen atoms','one sodium atom and one chlorine atom'],['Which compound contains two oxygen atoms?','CO₂','NaCl','H₂O']]);
QBank('n4_universe',[['The building block of the universe is:','the galaxy','the Sun','the planet'],['Galaxies moving away from one another is called:','the expansion of the universe','space','a galaxy'],['In the balloon model, the dots represent:','galaxies','space','gases']]);
QBank('n4_nebula',[['The two main gases in the nebula are:','hydrogen and helium','oxygen and nitrogen','methane and ammonia'],['According to the giant impact hypothesis, the body that hit the Earth was:','Theia','Mars','an icy comet'],['What formed after the cloud contracted and spun faster?','a flattened disc','rocky rings','planets, directly']]);
QBank('n4_atom',[['The electron arrangement of chlorine (17) is:','2,8,7','2,8,8,1','2,7,8'],['An element with the arrangement 2,8,2 is in:','period 3, group 2A','period 2, group 3A','period 3, group 8A'],['Which is the most reactive: Li, Na or K?','K','Li','Na']]);
QBank('n4_nucleus',[['In r = r₀A^(1/3), the constant r₀ is about:','1.2×10⁻¹⁵ m','1.6×10⁻¹⁹ m','2.3×10¹⁷ m'],['The most stable nucleus (highest BE/A) is:','⁶²Ni','²⁰⁶Pb','⁷Li'],['As the mass number increases, nuclear density:','stays the same','increases','decreases']]);
QBank('n4_reserve',[['Where does the mountain goat live?','Dana Reserve','Azraq Wetland Reserve','Shaumari Reserve'],['What does a nature reserve give living things?','everything they need: shelter, water, food, care and protection','water only','a place for people to play'],['Which action helps to protect living things?','setting up nature reserves','burning rubbish','putting up buildings']]);
QBank('n4_motion',[['A change in an object’s position is called:','motion','rest','position'],['A girl on a swing moves:','back and forth','in a straight line','in a circle'],['An object that stays in the same place over time is:','at rest','in motion','a force']]);
QBank('n4_season1',[['The hottest season is:','summer','spring','winter'],['The weather in autumn is:','mild','cold','snowy'],['In which season do flowers open?','spring','autumn','winter']]);
QBank('n4_water',[['Not having enough water to meet people’s needs is called:','water scarcity','sand dunes','evaporation'],['The best way to water plants is to:','use a sprinkler','leave the hose running','leave the tap on all day'],['When I brush my teeth, I:','use a cup','leave the tap running','fill the bathtub']]);
QBank('n4_material',[['Which material is attracted to a magnet?','iron','glass','plastic'],['If juice spills, what should I use to mop it up?','a sponge','a plastic bag','a mirror'],['Wood is good for making furniture because it:','is strong and does not break easily','is transparent','soaks up water']]);
QBank('n4_states1',[['A material with a fixed shape is a:','solid','liquid','gas'],['Water and shampoo:','can change their shape','have a fixed shape','are the same colour'],['What happens when I blow up a balloon?','the air takes the shape of the balloon','the balloon stays the same','the balloon becomes hard']]);
QBank('n4_needs',[['A suitable place for a living thing to live is its:','shelter','food chain','soil'],['Butterflies help plants to:','reproduce','feed','get air'],['In the chain grass → grasshopper → frog → snake → hawk, the frog eats the:','grasshopper','grass','snake']]);
QBank('n4_organs',[['Which organ pumps blood?','the heart','the stomach','the lungs'],['Which of these organs digests food?','the stomach','the brain','the heart'],['Which organ gives us the sense of touch?','the skin','the nose','the tongue']]);
QBank('n4_matter2',[['To compare the masses of two objects, I use:','a two-pan balance','a thermometer','a ruler'],['Which material conducts heat?','aluminium','wood','plastic'],['The amount of space an object takes up is its:','volume','mass','colour']]);
QBank('n4_balance3',[['A gas has:','no fixed shape and no fixed volume','a fixed shape and a fixed volume','no fixed shape but a fixed volume'],['A liquid takes the shape of its container because its particles are:','close together but free to move','tightly packed in fixed places','very far apart'],['A balance is level with 200 g, 250 g and 500 g masses on one pan. The mass of the tomatoes is:','950 g','750 g','450 g']]);
QBank('n4_earth3',[['Land surrounded by water on all sides is:','an island','a plain','a continent'],['A wide, flat area of land is called:','a plain','a valley','a mountain'],['About how much of the Earth’s surface is covered by water?','3/4','1/2','1/4']]);
QBank('n4_fossil',[['An insect trapped in amber forms:','a whole-body fossil','a trace fossil','an imprint'],['Dinosaur footprints are an example of:','trace fossils','whole-body fossils','amber'],['A fern fossil found in a desert shows that the area was once:','warm and wet','cold and dry','covered in ice']]);
QBank('n4_hazard',[['Plugging several appliances into one socket can cause:','a fire and electric shock','poisoning','broken bones'],['Spoiled food can cause:','poisoning','burns','electric shock'],['Which is a danger in the street?','crossing away from the pedestrian crossing','the pedestrian crossing','the traffic lights']]);
QBank('n4_avoid',[['Which sense detects a gas leak?','smell','hearing','touch'],['Which behaviour is unsafe?','sitting in front of the TV for hours','brushing your teeth twice a day','wearing a helmet on a bike'],['When I travel in a car, I:','sit in the back seat and fasten my seat belt','sit in the front seat without a seat belt','stand between the seats']]);
QBank('n4_kingdom',[['Bread mould belongs to the kingdom of:','fungi','plants','protists'],['Paramecium belongs to the kingdom of:','protists','bacteria','animals'],['Multicellular living things that make their own food are:','plants','animals','fungi']]);
QBank('n4_rocks7',[['Which rock has large crystals because it cooled slowly deep underground?','granite','basalt','rhyolite'],['The faster magma cools, the crystals are:','smaller','larger','unaffected'],['Which dark igneous rock forms at the Earth’s surface?','basalt','granite','gabbro']]);
QBank('n4_reflect',[['If the angle of incidence is 30°, the angle of reflection is:','30°','60°','90°'],['The angle of incidence is measured between the incident ray and:','the normal','the surface of the mirror','the reflected ray only'],['Parallel rays bouncing off a rough surface in different directions is called:','diffuse reflection','regular reflection','refraction']]);
QBank('n4_genetics',[['With incomplete dominance, crossing a pure red plant with a pure white one gives:','pink flowers','red flowers','white flowers'],['A camellia flower showing both red and white is an example of:','co-dominance','complete dominance','incomplete dominance'],['In the cross Rr × Rr, the proportion of recessive offspring is:','25%','50%','75%']]);
QBank('n4_resources',[['Which of these is a renewable resource?','wind energy','gold','hematite'],['Which green mineral, mined for copper, is found in Dana?','malachite','feldspar','hematite'],['Recycling metals:','makes the resource last longer','uses it up faster','has no effect on it']]);
QBank('n4_fetus',[['Food and oxygen pass from the mother to the fetus through:','the placenta and umbilical cord','the stomach','the lungs'],['The fluid around the fetus:','protects it from knocks','only feeds it','has no use'],['When does the mass of the fetus increase most?','in the last months','in the first month','in the second month']]);
QBank('n4_micro9',[['A 10× eyepiece with a 40× objective gives a magnification of:','400×','50×','4000×'],['As magnification increases, the field of view:','gets narrower','gets wider','stays the same'],['Which microscope is suitable for seeing viruses?','the electron microscope','the compound light microscope','a magnifying glass']]);
QBank('n4_quadrat',[['Which method is suitable for estimating numbers of plants, which do not move?','quadrats','mark–recapture','counting from an aeroplane only'],['If n1 = 50, n2 = 40 and m = 10, the population size is:','200','100','2000'],['To make the quadrat method more accurate, we:','use more randomly placed quadrats','choose the places with the most plants','use a single quadrat']]);
QBank('n4_waste',[['Which waste lasts longest in nature?','glass','banana peel','paper'],['The polluted liquid that drains from waste in a landfill is:','leachate','dew','groundwater'],['The job of a landfill liner is to:','stop groundwater from being polluted','speed up decay','increase the amount of waste']]);
QBank('n4_measure',[['The precision of a micrometer is:','0.01 mm','1 mm','1 cm'],['The number of significant figures in 6.35 mm is:','3','2','1'],['The number of significant figures in 0.52 mm is:','2','3','4']]);
QBank('n4_moss',[['The dominant generation in mosses is the:','gametophyte','sporophyte','seed stage'],['Unlike Funaria, a fern has:','vascular tissue','seeds','flowers'],['Seedless plants need water so that:','the male gamete can swim to the egg','fruits can form','flowers can form']]);
QBank('n4_seedpl',[['The leaf veins of monocots are:','parallel','net-like','absent'],['The vascular bundles in a dicot stem are:','arranged in a ring','scattered','absent'],['The rate of transpiration is usually higher when:','the temperature rises and the humidity falls','the temperature falls','the humidity is very high']]);
QBank('n4_animcls',[['Planarians are:','acoelomates','coelomates','pseudocoelomates'],['The symmetry of Hydra is:','radial','bilateral','none (asymmetrical)'],['Ascaris is:','a pseudocoelomate','an acoelomate','a coelomate']]);
QBank('n4_invert',[['Which phylum has jointed limbs and an exoskeleton?','arthropods','molluscs','cnidarians'],['The stages of complete metamorphosis are:','egg, larva, pupa, adult','egg, nymph, adult','egg, adult'],['Earthworms are:','annelids','flatworms','roundworms']]);
QBank('n4_vert',[['How many chambers does a fish heart have?','2','3','4'],['Which of these keeps a constant body temperature?','birds','reptiles','amphibians'],['How many chambers does an amphibian heart have?','3','2','4']]);
QBank('n4_meta',[['Which list shows rocks in order of increasing metamorphic grade?','slate, phyllite, schist, gneiss','gneiss, schist, phyllite, slate','schist, slate, gneiss, phyllite'],['Marble forms by the metamorphism of:','limestone','sandstone','shale'],['Quartzite forms by the metamorphism of:','sandstone','limestone','basalt']]);
QBank('n4_ww1',[['As water gets warmer, the amount of dissolved oxygen:','decreases','increases','stays the same'],['Water from bathrooms and kitchens is:','domestic wastewater','industrial wastewater','groundwater'],['Leaving water to stand so that suspended sand sinks is called:','sedimentation (settling)','evaporation','distillation']]);
QBank('n4_ww2',[['Eutrophication is caused by an excess of:','nitrates and phosphates','dissolved oxygen','table salt'],['Fish die during eutrophication because of:','a lack of dissolved oxygen','too much light','cold water'],['BOD measures:','the oxygen used up by living organisms','the suspended solids','the acidity']]);
QBank('n4_waves',[['Waves transfer:','energy but not matter','matter but not energy','both matter and energy'],['A wave has a frequency of 2 Hz and a wavelength of 3 m. Its speed is:','6 m/s','1.5 m/s','5 m/s'],['Sound waves are:','longitudinal','transverse','electromagnetic']]);
QBank('n4_biotech',[['Which enzyme joins pieces of DNA together?','DNA ligase','a restriction enzyme','amylase'],['In gel electrophoresis, the smaller fragments travel:','farther','a shorter distance','not at all'],['What carries the gene into the bacterium?','a plasmid','a ribosome','a mitochondrion']]);
QBank('n4_circuit',[['If ε = 12 V, R = 5 Ω and r = 1 Ω, the current is:','2 A','2.4 A','12 A'],['With the switch open, a voltmeter across the battery reads:','the emf','zero','half the emf'],['The power dissipated in a resistor is:','I²R','I/R','IR²']]);
QBank('n4_organic',[['Dehydrating ethanol with concentrated H₂SO₄ gives:','ethene','ethane','ethanoic acid'],['Oxidising propan-1-ol with PCC gives:','propanal','propanoic acid','propanone'],['Adding HBr to propene gives:','2-bromopropane','1-bromopropane','1,2-dibromopropane']]);
}

window.CQB=QB;})();
(function(){'use strict';
try{const FB=(window.SCI_BANKS&&window.SCI_BANKS.focusedBanks)||null;const add=(k,rows)=>{if(!FB||!rows||!rows.length)return;FB[k]=(FB[k]||[]).concat(rows)};
 for(const k in window.CQB)add(k,window.CQB[k]);const DQ={"c_orbitals": [["المنطقة التي يزيد فيها احتمال وجود الإلكترون هي:", "الفلك", "النواة", "المستوى الرئيسي"], ["تنتج عن حل معادلة شرودنغر الموجية:", "3 أعداد كم", "4 أعداد كم", "5 أعداد كم"], ["يتحدد حجم الفلك وبعده عن النواة بعدد الكم:", "الرئيسي n", "الفرعي l", "المغزلي ms"], ["يبيّن عدد الكم المغناطيسي mₗ:", "عدد الأفلاك في المستوى الفرعي واتجاهاتها", "رقم المستوى الرئيسي", "عدد الإلكترونات في الذرة"], ["كلما زادت قيمة n فإن بعد المستوى عن النواة:", "يزداد وتزداد طاقته", "يقل وتقل طاقته", "لا يتغير"]], "c_spectrum": [["طيف الانبعاث الخطي للعنصر يُعدّ طيفًا:", "ذريًا مميزًا للعنصر", "متصلًا", "مستمرًا"], ["كلما زاد تردد الفوتون المنبعث:", "زادت طاقته وقلّ طوله الموجي", "زادت طاقته وزاد طوله الموجي", "قلت طاقته وقل طوله الموجي"], ["عند مقارنة الضوء الأزرق بالأحمر، فإن الأزرق له:", "طول موجي أقصر وتردد أكبر", "طول موجي أطول", "تردد أقل"], ["الأشعة الكهرومغناطيسية المستخدمة في تصوير العظام هي:", "الأشعة السينية X", "الأشعة فوق البنفسجية", "أمواج المايكرويف"], ["تتراوح الأطوال الموجية للطيف المرئي تقريبًا بين:", "400 nm و700 nm", "1 nm و10 nm", "1 m و10 m"], ["عدد القمم التي تمر بنقطة خلال ثانية واحدة يسمى:", "التردد", "الطول الموجي", "سعة الموجة"], ["العلاقة بين الطول الموجي وطاقة الفوتون:", "عكسية", "طردية", "لا علاقة بينهما"], ["طاقة فوتون تردده 3 × 10¹⁶ Hz (h = 6.63 × 10⁻³⁴ J·s) تساوي تقريبًا:", "1.99 × 10⁻¹⁷ J", "1.99 × 10⁻¹⁰ J", "6.63 × 10⁻¹⁶ J"], ["المنشور الزجاجي عند مرور الضوء الأبيض خلاله:", "يحلّل الضوء إلى ألوانه", "يلوّن الضوء بألوان جديدة", "يمتص الضوء كله"], {"q": "الموجات الكهرومغناطيسية المستخدمة في تصوير الأسنان:", "o": ["أشعة X", "الأشعة تحت الحمراء", "الأشعة فوق البنفسجية", "موجات المايكرويف"], "a": 0}], "bohr": [["عندما يدور الإلكترون في المدار نفسه حسب بور فإنه:", "لا يشع طاقة ولا يمتصها", "يشع طاقة باستمرار", "يمتص طاقة باستمرار"], ["درس بور في نموذجه ذرة:", "الهيدروجين H", "الهيليوم He", "النيون Ne"], ["اختار بور ذرة الهيدروجين لأنها:", "أبسط الذرات وفيها إلكترون واحد", "أثقل الذرات", "لا تُصدر طيفًا"], ["من الأسس التي اعتمد عليها بور في نظريته:", "آراء بلانك وآينشتاين في تكمية الطاقة", "معادلة شرودنغر", "مبدأ باولي"], ["يمتص الإلكترون طاقة فينتقل إلى مستوى أعلى فتصبح الذرة:", "مثارة", "مستقرة", "أيونًا سالبًا"], ["تزداد طاقة المستوى في ذرة بور كلما:", "ابتعد المستوى عن النواة", "اقترب من النواة", "قلّت قيمة n"], ["عند انتقال إلكترون ذرة الهيدروجين من n = 4 إلى n = 2 فإن الذرة:", "تبعث فوتونًا ضوئيًا", "تمتص فوتونًا", "لا يتغير شيء"]], "ruth": [["النموذج الذي وصف الذرة بنواة موجبة تدور حولها الإلكترونات هو نموذج:", "رذرفورد", "طومسون", "دالتون"], ["فشل نموذج رذرفورد لأنه لم يفسّر:", "سبب عدم سقوط الإلكترونات في النواة", "وجود النواة", "الشحنة الموجبة"], ["ارتداد عدد قليل من جسيمات ألفا في تجربة رذرفورد دليل على:", "وجود نواة صغيرة موجبة كثيفة", "أن الذرة مصمتة", "أن ألفا سالبة الشحنة"]], "atomparts": [["عدد النيوترونات في النظير ¹⁵₈O يساوي:", "7", "8", "15"], ["في الذرة المتعادلة كهربائيًا يكون عدد البروتونات:", "مساويًا لعدد الإلكترونات", "أكبر من عدد الإلكترونات", "أقل من عدد الإلكترونات"], ["العنصر ¹⁴₈X نظير للعنصر:", "¹⁶₈O", "¹⁴₇N", "¹²₆C"], ["العالم الذي اكتشف النيوترون هو:", "تشادويك", "طومسون", "دالتون"], {"q": "الجسيم الذي يُعد هوية العنصر هو:", "o": ["البروتون", "الإلكترون", "النيوترون", "النواة"], "a": 0}, {"q": "الإلكترون جسيم:", "o": ["سالب الشحنة يدور حول النواة", "موجب الشحنة داخل النواة", "سالب الشحنة داخل النواة", "متعادل يدور حول النواة"], "a": 0}, {"q": "العدد الكتلي للذرة هو:", "o": ["مجموع البروتونات والنيوترونات", "عدد النيوترونات فقط", "عدد الإلكترونات", "عدد البروتونات فقط"], "a": 0}, {"q": "معظم جسيمات ألفا اخترقت صفيحة الذهب في تجربة رذرفورد لأن:", "o": ["معظم حجم الذرة فراغ", "الذرة مصمتة", "جسيمات ألفا سالبة", "النواة كبيرة جدًا"], "a": 0}], "c_ptpos": [["العنصر الذي عدده الذري 10 أكثر شبهًا بالعنصر الذي عدده الذري:", "18", "9", "11"], ["العنصر الذي يوجد في مداره الأخير إلكترون واحد هو:", "⁷₃Li", "²⁴₁₂Mg", "¹²₆C"], ["عناصر المجموعة الأولى في الجدول الدوري هي:", "فلزات قلوية", "لافلزات", "غازات نبيلة"], ["أي العناصر التالية لا يكوّن مركبات عادة؟", "النيون", "الصوديوم", "الكالسيوم"], ["حجم ذرة البوتاسيوم (19) أكبر من الصوديوم (11) لأن:", "عدد مستويات الطاقة فيه أكبر", "عدد بروتوناته أقل", "كتلته أصغر"], {"q": "التوزيع الإلكتروني الذي يمثل ذرة غاز نبيل هو:", "o": ["2", "2,8,2", "2,4", "2,6"], "a": 0}, {"q": "التوزيع الإلكتروني لعنصر من مجموعة العناصر القلوية الأرضية هو:", "o": ["2,8,2", "2,8,3", "2,8,1", "2,8"], "a": 0}, {"q": "أي المجموعات التالية تمثل عناصر من أشباه الفلزات؟", "o": ["B، Si، Ge", "Al، Ga، In", "Na، Li، K", "O، N، P"], "a": 0}, {"q": "العنصر الذي يُحفظ في زيت البارافين لشدة نشاطه هو:", "o": ["البوتاسيوم", "الكالسيوم", "المغنيسيوم", "النحاس"], "a": 0}, {"q": "العنصر المستخدم في تعبئة المناطيد هو:", "o": ["الهيليوم", "الأكسجين", "النيتروجين", "الفلور"], "a": 0}, {"q": "العنصر المستخدم في صناعة التفلون هو:", "o": ["الفلور", "النيون", "النيتروجين", "الكلور"], "a": 0}, {"q": "العنصر الذي يدخل في صناعة معجون الأسنان هو:", "o": ["الفلور", "البزموث", "الأستاتين", "الكلور"], "a": 0}, {"q": "العنصر المستخدم في الخلايا الشمسية وآلات التصوير الضوئي هو:", "o": ["السيلينيوم", "الأنتيمون", "الزرنيخ", "الفسفور"], "a": 0}, {"q": "عنصر يقع في الدورة الثانية والمجموعة الأولى يُصنَّف بأنه:", "o": ["فلز قلوي", "لافلز", "غاز نبيل", "شبه فلز"], "a": 0}, {"q": "أيهما أنشط كيميائيًا: البوتاسيوم أم الروبيديوم؟", "o": ["الروبيديوم لأن حجمه أكبر ويفقد إلكترونه بسهولة", "البوتاسيوم لأن حجمه أكبر", "متساويان في النشاط", "لا يتفاعلان"], "a": 0}], "c_trends": [["يزداد الحجم الذري في المجموعة الواحدة:", "من أعلى إلى أسفل", "من أسفل إلى أعلى", "لا يتغير"], ["يقل الحجم الذري في الدورة الواحدة:", "من اليسار إلى اليمين", "من اليمين إلى اليسار", "عشوائيًا"], {"q": "طاقة التأين الأولى مقارنة بطاقة التأين الثانية للذرة نفسها:", "o": ["أقل منها", "أعلى منها", "تساويها", "لا علاقة بينهما"], "a": 0}, {"q": "حجم أيون الفلوريد F⁻ مقارنة بحجم ذرة F:", "o": ["أكبر", "أصغر", "يساويه", "نصفه"], "a": 0}, {"q": "عند زيادة العدد الذري في الدورة الواحدة فإن الحجم الذري:", "o": ["يقل", "يزداد", "لا يتغير", "يتضاعف"], "a": 0}, {"q": "يقل حجم الأيون الموجب مقارنة بحجم ذرته لأن:", "o": ["عدد الإلكترونات يقل فتزداد جاذبية النواة لها", "عدد البروتونات يزداد", "عدد النيوترونات يقل", "الذرة تكتسب إلكترونات"], "a": 0}, {"q": "أي المجموعات لا تُحسب لها السالبية الكهربائية عادة؟", "o": ["الثامنة (الغازات النبيلة)", "الأولى", "السابعة", "الرابعة"], "a": 0}], "c_formula": [["أبسط نسبة عددية صحيحة بين ذرات العناصر في المركب تسمى:", "الصيغة الأولية", "الصيغة الجزيئية", "الكتلة المولية"], ["نسبة كتلة العنصر في المركب إلى الكتلة الكلية للمركب هي:", "النسبة المئوية بالكتلة", "الصيغة الأولية", "عدد أفوجادرو"], ["عدد الجسيمات في مول واحد من المادة يساوي:", "6.02 × 10²³", "6.02 × 10²²", "1.66 × 10⁻²⁴"], ["مركب هيدروكربوني صيغته الأولية CH₂ وكتلته المولية 28 g/mol، صيغته الجزيئية:", "C₂H₄", "CH₂", "C₃H₆"], ["النسبة المئوية للأكسجين في CO₂ (C = 12، O = 16) تساوي تقريبًا:", "72.7 %", "36.4 %", "27.3 %"], ["الكتلة المولية للماء H₂O (H = 1، O = 16):", "18 g/mol", "17 g/mol", "10 g/mol"], {"q": "«المادة لا تفنى ولا تُستحدث من العدم لكنها تتحول من شكل لآخر» هو نص:", "o": ["قانون حفظ الكتلة", "قانون النسب الثابتة", "قانون بويل", "قانون أفوجادرو"], "a": 0}, {"q": "مجموع الكتل الذرية الموجودة في الصيغة الكيميائية يسمى:", "o": ["كتلة الصيغة", "عدد أفوجادرو", "الصيغة الأولية", "النسبة المئوية"], "a": 0}, {"q": "كتلة عدد أفوجادرو من الذرات أو الجزيئات أو الأيونات تسمى:", "o": ["الكتلة المولية", "العدد الكتلي", "كتلة الصيغة", "الكثافة"], "a": 0}, {"q": "عدد مولات 159.6 g من CaO (Ca = 40، O = 16):", "o": ["2.85 mol", "1.5 mol", "3.2 mol", "0.35 mol"], "a": 0}, {"q": "عدد الجزيئات في 300 g من مركب كتلته المولية 60 g/mol:", "o": ["3.01 × 10²⁴", "6.02 × 10²³", "1.2 × 10²⁴", "5 × 10²³"], "a": 0}, {"q": "عينة كتلتها 1.6 g فيها 0.4 g هيدروجين والباقي كربون، صيغتها الأولية:", "o": ["CH₄", "CH₂", "C₂H₆", "CH₃"], "a": 0}, {"q": "معادلة تفاعل المغنيسيوم مع الأكسجين الموزونة هي:", "o": ["2Mg + O₂ → 2MgO", "Mg + O₂ → MgO", "Mg + O → MgO₂", "2Mg + 2O₂ → 2MgO"], "a": 0}, {"q": "التفاعل CaO + H₂O → Ca(OH)₂ من نوع:", "o": ["الاتحاد", "التفكك", "الإحلال", "الاحتراق"], "a": 0}, {"q": "التفاعل 2KClO₃ → 2KCl + 3O₂ من نوع:", "o": ["التفكك", "الاتحاد", "الإحلال الأحادي", "الاحتراق"], "a": 0}, {"q": "تكسير روابط بين ذرات المواد المتفاعلة وتكوين روابط جديدة في المواد الناتجة يسمى:", "o": ["التفاعل الكيميائي", "التغير الفيزيائي", "الذوبان", "الانصهار"], "a": 0}, {"q": "أي مما يلي تغير كيميائي؟", "o": ["اشتعال الصوديوم عند ملامسته للماء", "تجمّد الماء", "صهر الحديد", "تبخر الكحول"], "a": 0}], "c_alloy": [["سبيكة البرونز تتكون أساسًا من:", "النحاس والقصدير", "النحاس والحديد", "الحديد والكربون"], ["العناصر المضافة إلى الفولاذ ليصبح مقاومًا للصدأ:", "النيكل والكروم", "الكربون فقط", "النحاس فقط"], ["تغطية الحديد بطبقة من الخارصين لحمايته من الصدأ تسمى:", "الجلفنة", "الطلاء الكهربائي", "التقطير"]], "c_oxides": [["المركب الناتج من تفاعل الفلز مع الأكسجين يسمى:", "أكسيد الفلز", "أكسيد اللافلز", "كلوريد الفلز"], ["الطبقة الخضراء السامة التي تظهر على النحاس في الهواء الرطب تسمى:", "جنزارة النحاس", "صدأ الحديد", "كلوريد النحاس"], ["الفلز الذي يكوّن مع الأكسجين طبقة متماسكة تمنع تآكله:", "الألومنيوم", "الصوديوم", "البوتاسيوم"], ["تفاعل الفلزات مع الهواء والمواد المحيطة وفقدانها خصائصها يسمى:", "التآكل", "التسامي", "التبلور"]], "c_metalprop": [["واحدة مما يلي ليست من خصائص الفلزات:", "تكوّن أيونات سالبة", "لامعة", "موصلة للحرارة والكهرباء"], ["رمز عنصر البوتاسيوم:", "K", "P", "Po"], {"q": "جميع عناصر المجموعة الثانية في الجدول الدوري:", "o": ["فلزات", "لافلزات", "أشباه فلزات", "غازات نبيلة"], "a": 0}, {"q": "أحد العناصر التالية لافلز:", "o": ["P", "Ca", "K", "Na"], "a": 0}, {"q": "لافلز موصل للتيار الكهربائي:", "o": ["الكربون (الجرافيت)", "الكلور", "الفسفور", "الكبريت"], "a": 0}, {"q": "لافلز يستخدم في صناعة المعقمات ومبيّض الملابس:", "o": ["الكلور", "الكربون", "الفسفور", "الكبريت"], "a": 0}, {"q": "العنصر الأكثر قابلية للتوصيل الكهربائي من بين:", "o": ["Al", "P", "S", "C"], "a": 0}, {"q": "قابلية المادة للتشكيل وتكوين صفائح تسمى:", "o": ["قابلية الطرق والسحب", "الصلابة", "اللمعان", "الكثافة"], "a": 0}], "c_config": [{"q": "التوزيع الإلكتروني لأيون السيلينيوم Se²⁻ (العدد الذري 34) هو:", "o": ["2,8,18,8", "2,8,18,6", "2,8,18,4", "2,8,8"], "a": 0}, {"q": "التوزيع الإلكتروني لأيون الألمنيوم Al³⁺ (العدد الذري 13) هو:", "o": ["2,8", "2,8,3", "2,8,6", "2,6"], "a": 0}, {"q": "أي المستويات الفرعية يُملأ أولًا بالإلكترونات؟", "o": ["4p", "4d", "5p", "4f"], "a": 0}, {"q": "يُعد العنصر انتقاليًا داخليًا إذا انتهى توزيعه الإلكتروني بالمستوى الفرعي:", "o": ["f", "s", "p", "d"], "a": 0}, {"q": "عدد البروتونات في ذرة عنصر يقع في المجموعة 8B والدورة الرابعة هو:", "o": ["26", "25", "23", "33"], "a": 0}, {"q": "تمتاز الغازات النبيلة بأن مستواها الخارجي:", "o": ["ممتلئ بالإلكترونات", "يحوي إلكترونًا واحدًا", "نصف ممتلئ", "فارغ"], "a": 0}], "acid": [{"q": "عند ذوبان HCl في الماء فإنه يُعد:", "o": ["حمضًا لأنه ينتج أيونات H⁺", "قاعدة لأنه ينتج OH⁻", "ملحًا متعادلًا", "لا يتأين"], "a": 0}, {"q": "عند ذوبان Ca(OH)₂ في الماء فإنه يُعد:", "o": ["قاعدة لأنه ينتج أيونات OH⁻", "حمضًا لأنه ينتج H⁺", "ملحًا", "غازًا"], "a": 0}, {"q": "الحمض الموجود في البرتقال والليمون هو:", "o": ["حمض الستريك", "حمض الأستيك", "حمض الكبريتيك", "حمض الأسكوربيك فقط"], "a": 0}, {"q": "القاعدة المستخدمة لتحسين الإنتاج الزراعي (معالجة حموضة التربة) هي:", "o": ["هيدروكسيد الكالسيوم", "هيدروكسيد الصوديوم", "هيدروكسيد النحاس", "هيدروكسيد المغنيسيوم"], "a": 0}, {"q": "يجب الحذر عند استخدام هيدروكسيد الصوديوم لأنه:", "o": ["كاوٍ ويسبب تآكل المواد", "عديم الطعم", "حمض ضعيف", "غير قابل للذوبان"], "a": 0}, {"q": "محلول قيمة pH له تساوي 3 يكون:", "o": ["حمضيًا", "قاعديًا", "متعادلًا", "ماءً عذبًا"], "a": 0}, {"q": "المحلول الذي يحوّل ورقة تبّاع الشمس الحمراء إلى الزرقاء قيمة pH له:", "o": ["9", "3", "6", "7"], "a": 0}, {"q": "أي المحاليل التالية هو الأكثر حمضية؟", "o": ["pH = 3", "pH = 6", "pH = 7", "pH = 9"], "a": 0}, {"q": "الماء العذب النقي قيمة pH له تقريبًا:", "o": ["7", "3", "9", "13"], "a": 0}], "react": [{"q": "ناتج تفاعل فلز الصوديوم مع حمض الهيدروكلوريك هو:", "o": ["NaCl و H₂", "NaOH و H₂", "NaCl و O₂", "Na₂O و H₂O"], "a": 0}, {"q": "المعادلة الموزونة لتفاعل Mg مع HI هي:", "o": ["Mg + 2HI → MgI₂ + H₂", "Mg + HI → MgI + H", "2Mg + HI → Mg₂I + H₂", "Mg + 2HI → MgH₂ + I₂"], "a": 0}, {"q": "الغاز الناتج من تفاعل الفلزات النشطة مع الحموض المخففة هو:", "o": ["الهيدروجين", "الأكسجين", "ثاني أكسيد الكربون", "الكلور"], "a": 0}, {"q": "ناتج تفاعل الكالسيوم مع حمض الكبريتيك هو:", "o": ["CaSO₄ و H₂", "CaS و H₂O", "CaO و SO₂", "Ca(OH)₂ و H₂"], "a": 0}], "galv": [{"q": "المادة الصلبة الموصلة في الدارة الكهربائية التي تنتقل الإلكترونات منها وإليها في المحلول تسمى:", "o": ["القطب", "القنطرة الملحية", "المحلول الإلكتروليتي", "الفولتميتر"], "a": 0}, {"q": "القطب الذي تحدث عنده عملية التأكسد يسمى:", "o": ["المصعد", "المهبط", "القنطرة الملحية", "الفولتميتر"], "a": 0}, {"q": "الأداة التي يحدث فيها تفاعل تأكسد واختزال تلقائي لتوليد الطاقة الكهربائية:", "o": ["الخلية الجلفانية", "خلية التحليل الكهربائي", "المحلول الملحي", "المقاومة"], "a": 0}, {"q": "وظيفة القنطرة الملحية في الخلية الجلفانية:", "o": ["المحافظة على التعادل الكهربائي في المحلولين", "توليد الإلكترونات", "زيادة كتلة المصعد", "منع التفاعل"], "a": 0}, {"q": "في الخلية الجلفانية يقل كتلة:", "o": ["المصعد", "المهبط", "القنطرة الملحية", "المحلول"], "a": 0}], "c_redox": [{"q": "في التفاعل Fe + Cu²⁺ → Fe²⁺ + Cu، الذرة التي تأكسدت هي:", "o": ["Fe", "Cu²⁺", "Cu", "Fe²⁺"], "a": 0}, {"q": "في التفاعل Fe + Cu²⁺ → Fe²⁺ + Cu، عدد الإلكترونات المفقودة والمكتسبة:", "o": ["2", "1", "3", "4"], "a": 0}, {"q": "المادة التي تتأكسد وتسبب اختزال غيرها تسمى:", "o": ["العامل المختزل", "العامل المؤكسد", "المحفز", "الإلكتروليت"], "a": 0}, {"q": "نصف تفاعل الاختزال في التفاعل Fe + Cu²⁺ → Fe²⁺ + Cu هو:", "o": ["Cu²⁺ + 2e⁻ → Cu", "Fe → Fe²⁺ + 2e⁻", "Cu → Cu²⁺ + 2e⁻", "Fe²⁺ + 2e⁻ → Fe"], "a": 0}], "c_geotime": [{"q": "أكبر وحدة زمنية في سلم الزمن الجيولوجي هي:", "o": ["الدهر", "الحقبة", "العصر", "العمر"], "a": 0}, {"q": "الترتيب الصحيح لتقسيم سلم الزمن الجيولوجي من الأكبر إلى الأصغر:", "o": ["دهر ← حقبة ← عصر ← عمر", "دهر ← حقبة ← عمر ← عصر", "دهر ← عصر ← حقبة ← عمر", "حقبة ← دهر ← عصر ← عمر"], "a": 0}, {"q": "العالم الذي وضع مبدأ تعاقب الطبقات هو:", "o": ["ستينو", "سميث", "داروين", "هاتون"], "a": 0}, {"q": "العالم الذي وضع مبدأ الأحافير والمضاهاة هو:", "o": ["وليام سميث", "ستينو", "نيوتن", "لايل"], "a": 0}], "c_earthmotion": [{"q": "يستغرق دوران الأرض حول محورها مرة واحدة:", "o": ["24 ساعة", "365 يومًا", "29.5 يومًا", "12 ساعة"], "a": 0}, {"q": "العبارة التي تفسر تعاقب الفصول الأربعة:", "o": ["ميلان محور الأرض أثناء دورانها حول الشمس", "دوران الأرض حول محورها", "دوران القمر حول الأرض", "بعد الأرض عن القمر"], "a": 0}, {"q": "مصدر الطاقة الرئيسي لدورة الماء في الطبيعة هو:", "o": ["الشمس", "القمر", "الرياح", "المد والجزر"], "a": 0}, {"q": "مجموعة الكواكب الغازية هي:", "o": ["نبتون، أورانوس، زحل، المشتري", "المشتري، المريخ، زحل، أورانوس", "المشتري، زحل، نبتون، الزهرة", "نبتون، الأرض، المشتري، زحل"], "a": 0}, {"q": "درجة حرارة الزهرة أعلى من عطارد رغم أنه أبعد عن الشمس بسبب:", "o": ["غلافه الجوي الكثيف من CO₂ (الاحتباس الحراري)", "قربه من الشمس", "دورانه السريع", "وجود الماء على سطحه"], "a": 0}], "c_resources": [{"q": "الموارد المعدنية تُعد من الموارد:", "o": ["غير المتجددة القابلة للاستنزاف", "المتجددة", "التي لا تنفد", "الحيوية"], "a": 0}, {"q": "تلبية حاجات الناس دون المساس بقدرة الأجيال القادمة على تلبية حاجاتها تسمى:", "o": ["التنمية المستدامة", "الاستنزاف", "التلوث", "التصحر"], "a": 0}], "c_classify": [{"q": "الترتيب الصحيح لمستويات التصنيف من النوع إلى الأعلى:", "o": ["نوع ← جنس ← عائلة ← رتبة ← صف ← قبيلة ← مملكة ← نطاق", "نوع ← جنس ← رتبة ← عائلة ← صف ← قبيلة ← نطاق ← مملكة", "جنس ← نوع ← رتبة ← عائلة ← قبيلة ← صف ← مملكة ← نطاق", "نوع ← جنس ← عائلة ← صف ← رتبة ← نطاق ← مملكة ← قبيلة"], "a": 0}, {"q": "من الأمثلة على اللافقاريات اللاسعة (اللوامس):", "o": ["قنديل البحر", "الإسفنج", "قنفذ البحر", "بلح البحر"], "a": 0}, {"q": "الكائنات المستخدمة لأغراض علاجية كصناعة قوالب الأسنان:", "o": ["الطحالب", "البكتيريا", "الفطريات", "الأوليات"], "a": 0}, {"q": "مملكة تضم كائنات حقيقية النوى غير ذاتية التغذية وجدارها الخلوي يختلف عن جدار النبات:", "o": ["الفطريات", "النباتات", "البكتيريا", "الطلائعيات"], "a": 0}, {"q": "الأشنات كائنات حية مكوّنة من:", "o": ["طحالب وفطريات", "بكتيريا وفيروسات", "نباتات وحيوانات", "أوليات وطحالب"], "a": 0}, {"q": "كائنات وحيدة الخلية بدائية النوى تعيش في ظروف قاسية جدًا كالماء المالح أو الحار:", "o": ["البكتيريا البدائية (العتائق)", "الفطريات", "الطحالب", "الأوليات"], "a": 0}], "fiss": [{"q": "تتكاثر البكتيريا بعملية:", "o": ["الانشطار الثنائي", "التبرعم", "الأبواغ فقط", "التكاثر الجنسي"], "a": 0}, {"q": "المرض الذي تسببه البكتيريا من بين ما يلي:", "o": ["الكوليرا", "الإنفلونزا", "الحصبة", "الجدري"], "a": 0}, {"q": "أحد الكائنات التالية يختلف في تركيبه الخلوي (بدائي النواة):", "o": ["البكتيريا", "اليوغلينا", "البراميسيوم", "الأميبا"], "a": 0}], "refr": [{"q": "أي السطوح الآتية ينعكس عنها الضوء انعكاسًا غير منتظم؟", "o": ["الخشب", "المرآة المستوية", "الملعقة الفضية المصقولة", "ماء البركة الساكن"], "a": 0}, {"q": "إذا كانت زاوية السقوط 50° على مرآة مستوية فإن زاوية الانعكاس:", "o": ["50°", "40°", "90°", "25°"], "a": 0}], "circ": [{"q": "شحن جسم متعادل باستخدام جسم مشحون عن بُعد دون تلامس يسمى:", "o": ["الشحن بالحث", "الشحن بالدلك", "الشحن باللمس", "التأريض"], "a": 0}, {"q": "تولّد الشحنات الكهربائية على الأجسام وبقاؤها فترة مؤقتة يسمى:", "o": ["الكهرباء الساكنة", "التيار الكهربائي", "المقاومة", "الجهد"], "a": 0}, {"q": "مكواة يمر فيها تيار 15 A لمدة نصف ساعة، الشحنة المارة عبر السلك:", "o": ["27000 C", "450 C", "7.5 C", "900 C"], "a": 0}, {"q": "وظيفة البطارية في الدارة الكهربائية:", "o": ["مصدر للطاقة الكهربائية", "قطع التيار", "قياس التيار", "تحويل الضوء إلى حرارة"], "a": 0}, {"q": "الشحنات الكهربائية نوعان:", "o": ["موجبة وسالبة", "موجبة ومتعادلة", "سالبة ومتعادلة", "ساكنة ومتحركة"], "a": 0}], "orgn": [{"q": "العالم الذي شاهد كائنات حية تسبح في قطرة ماء بمجهر صنعه بنفسه:", "o": ["لوفنهوك", "روبرت هوك", "شلايدن", "فيرشو"], "a": 0}, {"q": "أول من شاهد الخلايا عام 1665م:", "o": ["روبرت هوك", "لوفنهوك", "شوان", "باستير"], "a": 0}, {"q": "العُضيّة التي تحمي مكونات الخلية وتنظم تبادل المواد عبرها:", "o": ["الغشاء البلازمي", "السيتوبلازم", "النواة", "الميتوكندريا"], "a": 0}, {"q": "العُضيّة التي تتحكم بجميع أنشطة الخلية:", "o": ["النواة", "الغشاء البلازمي", "الميتوكندريا", "الشبكة الإندوبلازمية"], "a": 0}, {"q": "العُضيّة التي تنقل المواد داخل الخلية:", "o": ["الشبكة الإندوبلازمية", "الجدار الخلوي", "النواة", "الغشاء البلازمي"], "a": 0}, {"q": "وحدة البناء والتركيب في أجسام الكائنات الحية:", "o": ["الخلية", "النسيج", "العضو", "الجهاز"], "a": 0}, {"q": "مادة هلامية شبه شفافة معظمها ماء ومواد ذائبة:", "o": ["السيتوبلازم", "النواة", "الغشاء البلازمي", "المادة الوراثية"], "a": 0}, {"q": "تختلف الخلية الحيوانية عن خلية البكتيريا بأنها:", "o": ["تحتوي على نواة حقيقية", "تحتوي مادة وراثية", "تحتوي سيتوبلازم", "تُحاط بغشاء بلازمي"], "a": 0}, {"q": "تحتوي الخلايا العضلية على أعداد كبيرة من الميتوكندريا لأنها:", "o": ["تحتاج طاقة كبيرة", "تصنع الغذاء", "تخزن الماء", "تنقسم باستمرار"], "a": 0}, {"q": "مجموعة أنسجة مختلفة تؤدي وظيفة محددة تسمى:", "o": ["العضو", "الجهاز", "النسيج", "الخلية"], "a": 0}, {"q": "ثبات بيئة الخلية الداخلية لمساعدتها على أداء وظائفها يسمى:", "o": ["الاتزان الداخلي", "الانتشار", "النقل النشط", "الخاصية الأسموزية"], "a": 0}, {"q": "نواتج عملية التنفس الخلوي:", "o": ["ثاني أكسيد الكربون + ماء + طاقة", "أكسجين + ثاني أكسيد الكربون", "أكسجين + طاقة + ماء", "سكر + أكسجين"], "a": 0}], "osmo": [{"q": "انتقال الماء من الوسط الأقل تركيزًا بالمواد إلى الأعلى تركيزًا دون طاقة يسمى:", "o": ["الخاصية الأسموزية", "الانتشار", "النقل النشط", "الاتزان الداخلي"], "a": 0}], "micro": [{"q": "جزء المجهر الضوئي المستخدم لتوضيح تفاصيل العينة:", "o": ["الضابط الصغير", "العدسة العينية", "الذراع", "الضابط الكبير"], "a": 0}, {"q": "جزء المجهر الذي توضع عليه الشريحة:", "o": ["المنضدة", "الضابط الكبير", "العدسة الشيئية", "الذراع"], "a": 0}, {"q": "تم اكتشاف الخلية بعد اختراع:", "o": ["المجهر", "المرآة", "المسطرة", "التلسكوب"], "a": 0}], "c_plantparts": [{"q": "العضو المسؤول عن الدعامة وحمل أجزاء النبات:", "o": ["الساق", "الزهرة", "الورقة", "الجذور"], "a": 0}, {"q": "العضو الذي يمتص الماء والأملاح المعدنية من التربة:", "o": ["الجذر", "الساق", "الأوراق", "الأزهار"], "a": 0}, {"q": "العضو المسؤول عن صنع الغذاء في النبات:", "o": ["الأوراق", "الساق", "الجذر", "الأزهار"], "a": 0}], "c_elemcomp": [{"q": "مادة نقية تتكون من اتحاد ذرتين أو أكثر من النوع نفسه:", "o": ["عنصر على شكل جزيء", "مركب", "مخلوط", "عنصر على شكل ذرات منفردة"], "a": 0}, {"q": "عدد ذرات الأكسجين في O₂:", "o": ["2", "1", "4", "6"], "a": 0}, {"q": "عدد ذرات الهيدروجين في 3H₂O:", "o": ["6", "2", "3", "5"], "a": 0}], "c_balance": [{"q": "في الميزان ذي الكفتين، الكفة التي تحمل الجسم الأثقل:", "o": ["تنخفض إلى الأسفل", "ترتفع إلى الأعلى", "تبقى متوازنة", "تهتز فقط"], "a": 0}, {"q": "وُضعت تفاحة كتلتها 150 g في كفة و100 g من الكتل في الأخرى، فإن:", "o": ["كفة التفاحة تنخفض", "كفة الكتل تنخفض", "تتوازن الكفتان", "ترتفع الكفتان"], "a": 0}, {"q": "لكي تتوازن الكفتان يجب أن تكون:", "o": ["الكتلتان متساويتين", "الكفة اليمنى أثقل", "الكفة اليسرى أثقل", "الكفتان فارغتين"], "a": 0}]};for(const k in DQ)add(k,DQ[k]);}catch(e){console.warn('banks',e)}
const ROWS=[[1, "bio", "أهمية غسل اليدين", "c_hand", {}], [1, "bio", "المسكن الصحي", "c_habit", {"vn": 0}], [1, "bio", "العادات الصحية", "c_habit", {}], [1, "bio", "أجزاء النبات", "c_plantparts", {}], [1, "bio", "زهرة القرنفل", "c_carnation", {}], [1, "bio", "هل تحتاج النباتات إلى الضوء؟", "photo", {"d": 10}], [1, "bio", "أجزاء جسم الحيوان", "c_animalparts", {}], [1, "bio", "إلامَ يحتاج الصوص لكي يعيش؟", "c_chick", {}], [1, "bio", "ملاحظة شجرة", "c_tree", {}], [1, "bio", "نموذج بيئة", "c_habitat", {}], [1, "bio", "مربى في وعاء", "c_terrarium", {}], [1, "bio", "النبات يحتاج الماء", "growth", {"w": 60, "l": 60}], [1, "phys", "المغناطيس يجذب أم لا؟", "magnet", {"d": 3}], [1, "phys", "كيف يتكوّن الظل؟", "shadow", {"o": 50}], [1, "phys", "يطفو أم يغرق؟", "float", {"d": 600}], [1, "earth", "أنواع التربة وتسرب الماء", "soil", {"k": 1}], [2, "bio", "النباتات تنمو وتتغير", "growth", {"w": 80, "l": 30}], [2, "bio", "كيف تتغير صغار الطيور؟", "c_lifecycle", {"o": 1}], [2, "bio", "الأرانب وصغارها", "c_lifecycle", {"o": 2}], [2, "bio", "كيف تتفاعل الكائنات الحية في بيئاتها؟", "c_foodchain", {}], [2, "bio", "كيف تساعد التراكيب الحيوانات؟", "c_adapt", {}], [2, "bio", "أثر البيئات المختلفة في نمو النباتات", "growth", {}], [2, "earth", "بمَ تختلف الصخور عن التربة؟", "soil", {"k": 0}], [2, "earth", "نمذجة التعرية", "c_erosion", {}], [2, "earth", "تأثير المسافة في تقدير حجم الأشياء المنظورة", "c_apparent", {}], [2, "chem", "حالات الماء الثلاث", "states", {"T": 20}], [2, "phys", "الحرارة وحركة الجسيمات", "states", {"T": 60}], [2, "phys", "حجم الظل", "shadow", {"o": 20}], [2, "phys", "الصوت واهتزازه", "wave", {"fq": 6, "l": 0.8}], [2, "bio", "الجسم والقلب والنشاط", "heart", {"a": 3}], [3, "bio", "دورة حياة الدجاجة", "c_lifecycle", {"o": 0}], [3, "bio", "بطاقة سلوك", "c_adapt", {"a": 4}], [3, "bio", "أصنع سلسلة غذائية", "c_foodchain", {"c": 1}], [3, "chem", "خصائص المادة", "c_matter", {}], [3, "chem", "أقيس كتلة الأجسام باستخدام الميزان ذي الكفتين", "c_balance", {}], [3, "chem", "أفصل مكونات مخلوط", "c_separate", {}], [3, "phys", "قوة الجاذبية الأرضية", "c_gravity", {}], [3, "phys", "اختلاف أوزان الأشياء", "c_springscale", {}], [3, "phys", "أصنع آلتي البسيطة (الرافعة)", "lever", {}], [3, "phys", "الطفو في السوائل", "float", {"d": 1200}], [3, "bio", "الضوء والنبات", "photo", {"d": 20}], [3, "bio", "رحلة الغذاء في الجسم", "digest", {"p": 30}], [3, "chem", "صودا الخبز والخل", "react", {"r": 0}], [3, "phys", "المغناطيس والمسافة", "magnet", {"d": 8}], [4, "bio", "تصنيف الأزرار", "c_classify", {"g": 0}], [4, "bio", "الحيوان اللغز", "c_classify", {"g": 1}], [4, "bio", "تصنيف الكائنات الحية", "c_classify", {"g": 2}], [4, "bio", "تكاثر نبات الحمص", "c_germ", {}], [4, "bio", "التكاثر الخضري بالأبصال", "c_veg", {}], [4, "bio", "دورة حياة الأرنب", "c_lifecycle", {"o": 2}], [4, "bio", "علاقة التنافس", "c_compete", {}], [4, "bio", "المحللات", "c_decomp", {}], [4, "bio", "أهمية الحواس في حياتنا", "c_senses", {}], [4, "bio", "كيف تساعدنا الحواس؟", "c_senses", {"s": 2}], [4, "bio", "تصميم برنامج غذائي ورياضي", "c_diet", {}], [4, "chem", "ما الكتلة؟ وما الحجم؟", "c_balance", {"a": 2}], [4, "chem", "قياس حجم جسم", "c_displace", {}], [4, "chem", "كيف تتغير الشمعة؟", "c_candle", {}], [4, "phys", "المواد الشفافة وشبه الشفافة والمعتمة", "s2_lightmat", {}], [4, "phys", "الضوء يسير في خطوط مستقيمة", "s2_lightmat", {"k": 1, "a": 1.5}], [4, "phys", "تكوّن الظلال", "shadow", {}], [4, "earth", "الليل والنهار والفصول الأربعة", "c_earthmotion", {}], [4, "phys", "القوى وأثرها في حركة الأجسام", "c_forces", {}], [4, "phys", "قياس الوزن بالميزان النابضي", "c_springscale", {}], [4, "phys", "تحولات الطاقة", "wepend", {}], [4, "phys", "الدارة الكهربائية البسيطة", "s2_conductors", {"m": 1}], [4, "phys", "المواد الموصلة والمواد العازلة", "s2_conductors", {"m": 7}], [4, "earth", "الموارد الحيوية وغير الحيوية", "c_resources", {}], [4, "earth", "استهلاك النفط وترشيده", "c_oil", {}], [4, "earth", "الطاقة من الماء", "c_hydro", {}], [4, "bio", "القلب والدورة الدموية", "heart", {"a": 6}], [4, "earth", "طبقات الأرض", "layers", {"d": 500}], [4, "phys", "الاحتكاك والسطح المائل", "ramp", {"a": 25, "u": 0.4}], [4, "bio", "نمو النبات والضوء", "growth", {"w": 60, "l": 100}], [4, "phys", "البندول وزمنه الدوري", "pend", {"L": 0.5}], [4, "chem", "انصهار وتبخر المواد", "states", {"T": 100}], [5, "bio", "ممّ يتكون النظام البيئي؟", "c_ecosys", {}], [5, "bio", "الجماعة الحيوية", "pred", {}], [5, "bio", "تغيرات البيئة", "c_envchange", {"c": 1}], [5, "bio", "ماذا أعرف عن العصفور؟", "c_animalparts", {"a": 1}], [5, "bio", "هل البذور جميعها متشابهة؟", "c_seeds", {}], [5, "bio", "نمذجة الحيوانات", "c_classify", {"g": 1, "k": 1}], [5, "bio", "عفن الخبز والمشروم", "mold", {}], [5, "phys", "طاقة الماء", "c_hydro", {}], [5, "earth", "ألعب مع الموارد الطبيعية", "c_resources", {}], [5, "earth", "استهلاك النفط", "c_oil", {}], [5, "phys", "السيارة الهوائية", "c_balloon", {}], [5, "chem", "نمذجة العنصر والمركب", "c_elemcomp", {}], [5, "chem", "خصائص العناصر", "c_metalprop", {}], [5, "chem", "العنصر والمركب", "c_elemcomp", {"m": 5}], [5, "phys", "انكسار الضوء", "refr", {"a": 30, "n": 1.33}], [5, "phys", "انكسار الضوء داخل الزجاج", "refr", {}], [5, "phys", "صفات الخيال في العدسة المحدبة", "lens", {}], [5, "phys", "تحليل الضوء الأبيض", "c_prism", {}], [5, "phys", "انتقال الصوت", "c_sound", {}], [5, "bio", "الكشف عن النشا في الغذاء", "s2_foodtest", {}], [5, "bio", "الكشف عن السكر والبروتين والدهون", "s2_foodtest", {"k": 2, "f": 4}], [5, "bio", "تصميم وجبة متوازنة", "c_diet", {}], [5, "bio", "رحلة الغذاء في الجهاز الهضمي", "digest", {}], [5, "bio", "نموذج الرئتين والتنفس", "s2_lungs", {}], [5, "bio", "القلب والنبض والنشاط", "heart", {}], [5, "bio", "تكامل أجهزة الجسم", "anat", {}], [5, "chem", "الخصائص الفيزيائية للمواد", "c_matter", {}], [5, "chem", "حساب كثافة المواد", "dens", {}], [5, "chem", "تحولات المادة بين حالاتها", "states", {}], [5, "phys", "قياس سرعة الأجسام", "c_speed", {}], [5, "phys", "الطاقة الميكانيكية وتحولاتها", "wepend", {}], [5, "earth", "مكونات الأرض وطبقاتها", "layers", {}], [5, "earth", "محطة الأرصاد الجوية", "s2_weather", {}], [5, "earth", "قياس كمية الأمطار الهاطلة", "c_rain", {}], [5, "phys", "الطفو وكثافة الأجسام", "float", {"d": 900}], [5, "bio", "الجهاز الهضمي", "digest", {"p": 60}], [5, "bio", "الخلية تحت المجهر", "micro", {"t": 0, "z": 10}], [5, "earth", "نفاذية الطين", "soil", {"k": 3}], [5, "chem", "التفاعل الكيميائي وتصاعد الغاز", "react", {"r": 1}], [6, "bio", "العلاقة بين الطاقة الحركية وكتلة الجسم (منظور أحيائي)", "c_bioenergy", {}], [6, "bio", "مقارنة الخلايا", "orgn", {}], [6, "bio", "لماذا يتغير قطر شرائح البطاطا؟", "osmo", {}], [6, "bio", "تكامل أجهزة الجسم", "anat", {}], [6, "chem", "الفلزات واللافلزات", "c_metalprop", {}], [6, "chem", "ترتيب الذرات", "states", {}], [6, "chem", "التوصيل الحراري", "c_metalprop", {"x": 1}], [6, "phys", "تحولات الطاقة الميكانيكية", "wepend", {}], [6, "phys", "العلاقة بين الطاقة الحركية وكتلة الجسم (منظور فيزيائي)", "c_ke", {}], [6, "phys", "حركة التروس", "c_gears", {}], [6, "earth", "كيف يتغير شكل الصخور؟", "c_weather", {}], [6, "earth", "إذابة الصخور", "c_rockacid", {}], [6, "earth", "أثر الزراعة في انجراف التربة", "c_erosion", {"g": 1}], [6, "earth", "أي المواد تتحلل أسرع؟", "c_decomp", {}], [6, "bio", "مكونات النظام البيئي", "c_ecosys", {}], [6, "bio", "الجماعات الحيوية وتفاعلها", "pred", {}], [6, "bio", "تدفق الطاقة في السلاسل الغذائية", "s2_energy", {}], [6, "chem", "المواد النقية والمخاليط", "c_separate", {}], [6, "chem", "فصل المخاليط بالترشيح والتبخير", "s2_mixsep", {}], [6, "chem", "الفصل بالمغناطيس وقمع الفصل", "s2_mixsep", {"m": 2, "k": 2}], [6, "chem", "الكروماتوغرافيا الورقية والتقطير", "s2_mixsep", {"m": 4, "k": 4}], [6, "phys", "الموجات وخصائصها", "wave", {}], [6, "phys", "درجة الصوت وشدته", "s2_pitch", {}], [6, "phys", "انتقال الصوت في الأوساط المختلفة", "s2_pitch", {"m": 2, "f": 500}], [6, "phys", "انتقال الحرارة بالتوصيل", "s2_heattransfer", {}], [6, "phys", "انتقال الحرارة بالحمل", "s2_heattransfer", {"k": 1}], [6, "phys", "انتقال الحرارة بالإشعاع", "s2_heattransfer", {"k": 2}], [6, "earth", "المجرات وأنواعها", "s2_galaxy", {}], [6, "earth", "النجوم وألوانها", "c_starcolor", {}], [6, "earth", "نمذجة النظام الشمسي", "x3_solar", {}], [6, "phys", "حركة المقذوف", "proj", {"a": 45, "v": 15}], [6, "bio", "البناء الضوئي والضوء", "photo", {"d": 30}], [6, "earth", "الزلازل والموجات الزلزالية", "quake", {"d": 400}], [6, "bio", "الخلية النباتية", "micro", {"t": 1, "z": 40}], [6, "earth", "باطن الأرض", "layers", {"d": 3000}], [6, "phys", "السطح المائل", "ramp", {"a": 35, "u": 0.2}], [6, "phys", "الحرارة النوعية", "heat", {"m": 1, "s": 0, "dT": 20}], [7, "earth", "نمذجة الطبقات الرسوبية في الطبيعة", "c_sediment", {}], [7, "earth", "نموذج سُلّم الزمن الجيولوجي", "c_geotime", {}], [7, "earth", "نمذجة النظام الشمسي", "x3_solar", {}], [7, "earth", "نمذجة حركتي الأرض", "c_earthmotion", {}], [7, "earth", "نمذجة أطوار القمر", "moon", {"d": 7}], [7, "earth", "نموذج لتلسكوب فلكي", "c_telescope", {}], [7, "bio", "مفتاح تصنيف الكائنات الحية", "c_classify", {"g": 2}], [7, "bio", "معايير التصنيف", "c_classify", {"g": 1, "k": 1}], [7, "bio", "تصنيف النباتات الوعائية", "c_classify", {"g": 3}], [7, "bio", "ظروف معيشة الفطريات", "mold", {}], [7, "bio", "البكتيريا", "fiss", {}], [7, "bio", "أي الأماكن أكثر تلوثًا؟", "c_microbes", {}], [7, "chem", "قابلية الماء للتوصيل الكهربائي", "c_conduct", {}], [7, "chem", "مفهوم الذوبان", "c_dissolution", {}], [7, "chem", "مفهوم الذائبية", "c_solub", {}], [7, "chem", "العوامل التي تؤثر في سرعة الذوبان", "c_dissolution", {"st": 1}], [7, "chem", "استقصاء علمي: الذائبية", "c_solub", {"s": 0}], [7, "phys", "قياس السرعة على سطح منحدر", "ramp", {}], [7, "phys", "قياس السرعة المتوسطة", "c_speed", {}], [7, "phys", "القوى المتزنة وغير المتزنة", "c_forces", {}], [7, "phys", "أصمم بنفسي", "c_balloon", {}], [7, "chem", "خصائص الحموض والقواعد ومقياس pH", "acid", {}], [7, "chem", "تحضير كاشف طبيعي من الملفوف الأحمر", "s2_indic", {"p": 2}], [7, "chem", "تحضير كاشف من الكركم", "s2_indic", {"p": 2, "k": 3}], [7, "chem", "الكشف عن الحموض والقواعد بالكواشف", "ind3d", {}], [7, "chem", "ورق تباع الشمس الأزرق في الحموض", "ind3d", {"i": "litB"}], [7, "chem", "الكاشف العام وجهاز pH", "ind3d", {"i": "uni"}], [7, "chem", "ورق تباع الشمس الأحمر في القواعد", "ind3d", {"i": "litR"}], [7, "chem", "كاشف الشاي", "s2_indic", {"k": 1, "s": 2}], [7, "chem", "كاشف ورد الجوري", "s2_indic", {"k": 2, "s": 13}], [7, "chem", "مقارنة الكواشف الطبيعية والصناعية لمادة واحدة", "s2_indic", {"p": 1, "s": 11}], [7, "chem", "تكوين الأملاح بالتعادل", "s2_salt", {}], [7, "chem", "الحصول على بلورات الملح بالتبخير", "s2_salt", {"v": 20, "e": 1}], [7, "phys", "قانونا الانعكاس", "s2_reflect", {}], [7, "phys", "الانعكاس المنتظم وغير المنتظم", "s2_reflect", {"s": 1, "n": 5}], [7, "phys", "الصور في المرايا المستوية", "s2_mirror", {"k": 0, "u": 20}], [7, "phys", "الصور في المرايا المقعرة ومعادلة المرآة", "s2_mirror", {"k": 1}], [7, "phys", "الصور في المرايا المحدبة", "s2_mirror", {"k": 2, "u": 20}], [7, "phys", "صفات الخيال في العدسات", "lens", {}], [7, "phys", "الشحن بالدلك", "s2_charge", {}], [7, "phys", "الشحن بالتوصيل والكشاف الكهربائي", "s2_charge", {"k": 1, "s": 3}], [7, "phys", "الشحن بالحث", "s2_charge", {"k": 2, "s": 1}], [7, "phys", "الدارة البسيطة وكمية الشحنة Q = It", "s2_qit", {}], [7, "phys", "العلاقة بين الجهد والتيار والمقاومة", "ohm", {}], [7, "phys", "دوائر التوالي والتوازي", "circ", {}], [7, "bio", "السلوك الفطري والسلوك المتعلَّم", "s2_behav", {}], [7, "bio", "السلوك الفطري: نسج العنكبوت لشبكته", "s2_behav", {"k": 1}], [7, "bio", "التعلم بالارتباط", "s2_behav", {"k": 2, "n": 5}], [7, "bio", "تكيفات الحيوانات مع بيئاتها", "c_adapt", {}], [7, "bio", "التمويه والانتخاب الطبيعي", "s2_camo", {"g": 10}], [7, "bio", "الانقراض", "s2_camo", {"v": 10, "c": 1, "g": 12}], [7, "bio", "الأحافير وأنواعها", "c_fossil", {}], [7, "bio", "المناطق الحيوية في الأردن", "s2_biome", {}], [7, "bio", "الأنظمة البيئية المائية", "s2_biome", {"r": 4}], [7, "bio", "تدفق الطاقة في النظام البيئي", "s2_energy", {}], [7, "bio", "دورة الماء", "s2_cycles", {}], [7, "bio", "دورة الكربون", "s2_cycles", {"k": 1}], [7, "bio", "دورة النيتروجين", "s2_cycles", {"k": 2}], [7, "bio", "الإثراء الغذائي في البحيرات", "s2_eutro", {"d": 30}], [7, "bio", "التغيرات في الأنظمة البيئية", "c_envchange", {}], [7, "chem", "النظرية الحركية للجسيمات", "states", {"T": 120}], [7, "phys", "البندول والجاذبية", "pend", {"L": 1, "g": 9.8}], [7, "chem", "الحموض والقواعد: مقياس pH والكواشف", "acid", {"p": 3}], [7, "phys", "العدسات وتكوّن الصور — أساسيات", "lens", {"u": 30, "f": 10}], [7, "phys", "التوصيل على التسلسل والتوازي", "circ", {"n": 2, "m": 0}], [7, "bio", "المجهر: خلية نباتية", "micro", {"t": 1, "z": 60}], [7, "bio", "الجهاز الدوري والنبض", "heart", {"a": 8}], [7, "earth", "الزلازل: موجتا P وS", "quake", {"d": 900}], [7, "chem", "تفاعل الفلزات مع الحمض", "react", {"r": 2}], [7, "bio", "وظائف عضيات الخلية الحيوانية", "orgn", {"t": 0, "o": 2}], [7, "chem", "تفاعلات الفلزات النشطة مع الماء وحمض HCl", "phet", {}], [7, "earth", "نظامي الشمسي — نموذج محلي تفاعلي", "phet", {}], [8, "bio", "استخلاص المادة الوراثية من الفاكهة", "c_dna_ext", {}], [8, "bio", "نمذجة DNA", "c_dna", {}], [8, "bio", "التكاثر اللاجنسي", "c_veg", {"k": 1}], [8, "bio", "استكشاف الكروموسومات في خلايا القمم النامية لجذور البصل", "div", {}], [8, "chem", "كيف نعرف ماذا يوجد داخل الأشياء؟", "c_blackbox", {}], [8, "chem", "بناء الذرة — محاكاة مدمجة", "phet", {}], [8, "chem", "تحديد العناصر ومواقعها في الجدول الدوري", "c_ptpos", {}], [8, "chem", "معرفة هوية العنصر (كشف اللهب)", "c_flame", {}], [8, "phys", "نموذج الغواص", "c_diver", {}], [8, "phys", "كيف يتغير ضغط السائل مع تغير العمق؟", "c_pressure", {}], [8, "phys", "حساب كثافة أجسام مختلفة", "dens", {}], [8, "phys", "الكثافة — نموذج محلي تفاعلي", "phet", {}], [8, "earth", "حركة الصفائح التكتونية", "c_plates", {}], [8, "earth", "استدامة الموارد الطبيعية", "c_oil", {}], [8, "earth", "تأثير عوامل غير حية في النبات", "growth", {}], [8, "bio", "القوس الانعكاسي", "s2_reflex", {}], [8, "bio", "قياس زمن رد الفعل", "s2_reflex", {"k": 1}], [8, "bio", "الخلايا المناعية والممرضات", "imm", {}], [8, "phys", "تدريجات قياس درجة الحرارة", "s2_thermo", {}], [8, "phys", "التمدد الحراري: الكرة والحلقة", "s2_thermo", {"k": 1, "T": 200}], [8, "phys", "الشريحة ثنائية الفلز", "s2_thermo", {"k": 2, "T": 150}], [8, "phys", "الحرارة وتغير حالة المادة", "s2_heatcurve", {}], [8, "chem", "تركيب لويس والروابط الكيميائية (أيونية · تساهمية · فلزية)", "phet", {}], [8, "chem", "أشكال الجزيئات ثلاثية الأبعاد", "x3_mol", {}], [8, "chem", "أنواع التفاعلات الكيميائية", "s2_rxtype", {}], [8, "chem", "قانون حفظ الكتلة", "s2_mass", {}], [8, "chem", "العوامل المؤثرة في سرعة التفاعل", "rate", {}], [8, "phys", "خطوط المجال المغناطيسي", "s2_magfield", {}], [8, "phys", "التجاذب والتنافر بين الأقطاب", "s2_magfield", {"k": 1, "o": 1}], [8, "phys", "المغناطيس الكهربائي", "s2_magfield", {"k": 2}], [8, "phys", "الحث الكهرومغناطيسي", "faraday", {}], [8, "earth", "الكتل الهوائية والجبهات", "s2_airmass", {}], [8, "earth", "الكتل الهوائية وتأثيرها في الطقس", "s2_weather", {"P": 998, "h": 85, "T": 12}], [8, "earth", "استكشاف الفضاء: التلسكوب", "c_telescope", {}], [8, "phys", "قانون بويل", "boyle", {"V": 50}], [8, "phys", "قاعدة أرخميدس", "float", {"d": 2700}], [8, "phys", "قانون هوك والنوابض", "spring", {"m": 200, "k": 20}], [8, "phys", "الموجات: التردد والطول الموجي", "wave", {"fq": 2, "l": 2}], [8, "chem", "تركيز المحاليل", "mol", {"m": 10, "V": 500}], [8, "bio", "الجهاز الهضمي والإنزيمات", "digest", {"p": 45}], [8, "bio", "الأسموزية في الخلية", "osmo", {"s": 0.3}], [8, "earth", "نفاذية الطمي", "soil", {"k": 2}], [8, "earth", "الطبقات الداخلية للأرض", "layers", {"d": 4000}], [8, "chem", "التعادل بين حمض وقاعدة", "react", {"r": 4}], [8, "bio", "التنفس الخلوي", "yeast", {"T": 25}], [8, "phys", "انتقال الحرارة والمواد", "heat", {"m": 2, "s": 2, "dT": 30}], [8, "bio", "جسم الإنسان: مجسمات 3D للأعضاء", "anat", {"o": 3, "a": 30, "z": 1, "sk": 1}], [9, "bio", "دراسة تأثير درجة الحرارة في نمو عفن الخبز", "mold", {"T": 25, "h": 70, "l": 10, "d": 5}], [9, "bio", "أثر الضوء في اتجاه نمو النباتات", "photot", {"a": 45, "i": 60, "d": 4}], [9, "bio", "دراسة خلايا نباتية وحيوانية بالمجهر الضوئي المركب", "micro", {"t": 1, "z": 40}], [9, "bio", "تركيب الغشاء البلازمي وخاصية النفاذية الاختيارية", "osmo", {}], [9, "bio", "دراسة أثر درجة الحرارة في عملية الانتشار", "diffuse", {"T": 40, "t": 5}], [9, "bio", "الكشف عن CO₂ الناتج من عملية التنفس الخلوي", "yeast", {"T": 37}], [9, "bio", "الكشف عن النشا", "starch", {"f": 1, "d": 3}], [9, "bio", "فحص الأنسجة بالمجهر الضوئي", "micro", {}], [9, "bio", "دراسة الجماعات الحيوية بالمربعات", "s2_quadrat", {}], [9, "bio", "تدفق الطاقة في النظام البيئي", "s2_energy", {}], [9, "bio", "دورات المادة في الأنظمة البيئية", "s2_cycles", {"k": 1}], [9, "bio", "العلاقات بين المفترس والفريسة", "pred", {}], [9, "bio", "التنافس بين الكائنات", "c_compete", {}], [9, "bio", "استهلاك البذور النابتة للأكسجين", "oxy", {"m": 20, "t": 10, "T": 25}], [9, "bio", "عضيات الخلية النباتية ووظائفها", "orgn", {"t": 1, "o": 9}], [9, "bio", "الانقسام الخلوي المتساوي (ميتوز)", "div", {"t": 0, "s": 0, "k": 2}], [9, "bio", "البناء الضوئي والتنفس الخلوي: الآلية", "ps", {"L": 60, "C": 50, "T": 25}], [9, "bio", "نقل فصائل الدم والعامل الريزيسي (Rh)", "blood", {"d": 3, "r": 0, "x": 0, "y": 1}], [9, "bio", "تشريح الأعضاء الداخلية (3D)", "anat", {"o": 4, "a": 60, "z": 1.2, "sk": 1}], [9, "bio", "الانشطار الثنائي في البكتيريا", "fiss", {"T": 37, "n": 80, "t": 60, "N": 1}], [9, "bio", "معدل البناء الضوئي", "photo", {"d": 8}], [9, "phys", "أنظمة القياس والوحدات", "c_units", {}], [9, "phys", "أدوات القياس", "c_vernier", {}], [9, "phys", "قياس قطر سلك فلزي", "c_vernier", {"k": 1, "x": 0.82}], [9, "phys", "قياس الكثافة", "dens", {"m": 80, "r": 2, "l": 8}], [9, "phys", "القوة والحركة", "ramp", {"a": 20, "u": 0.5}], [9, "phys", "مقاومة الهواء", "c_drag", {}], [9, "phys", "القانون الثالث لنيوتن", "c_balloon", {}], [9, "phys", "قانون هوك", "spring", {"m": 200, "k": 20}], [9, "phys", "أحسب الشغل والقدرة", "stair", {"m": 50, "n": 20, "t": 10}], [9, "phys", "العلاقة بين الشغل والطاقة", "wepend", {"h": 20, "m": 50, "M": 200, "u": 0.3}], [9, "phys", "الكفاءة للمستوى المائل", "incl", {"a": 25, "m": 500, "u": 0.1, "L": 0.8}], [9, "phys", "قانون الرافعة", "lever", {"m1": 50, "m2": 100, "d1": 20, "d2": 10}], [9, "phys", "الضغط في السوائل P = ρgh", "c_pressure", {}], [9, "phys", "البارومتر الزئبقي", "s2_baro", {}], [9, "phys", "أثر الارتفاع في الضغط الجوي", "s2_baro", {"z": 2000}], [9, "phys", "المانومتر", "s2_baro", {"k": 1}], [9, "phys", "تصميم بارومتر مائي", "s2_baro", {"k": 2}], [9, "phys", "انكسار الضوء وقانون سنيل", "refr", {"a": 50, "n": 1.5}], [9, "phys", "الانعكاس الكلي الداخلي والزاوية الحرجة", "s2_tir", {"a": 50}], [9, "phys", "الألياف البصرية", "s2_tir", {"k": 1, "a": 60}], [9, "phys", "الصور في العدسات المحدبة والمقعرة", "lens", {}], [9, "phys", "قصر النظر وتصحيحه", "s2_eye", {}], [9, "phys", "طول النظر وتصحيحه", "s2_eye", {"k": 2, "u": 40}], [9, "phys", "الأدوات البصرية: التلسكوب", "c_telescope", {}], [9, "phys", "قانون أوم", "ohm", {"V": 6, "R": 10}], [9, "phys", "قانون أوم — محاكاة مدمجة", "phet", {}], [9, "phys", "المقاومة في التسلسل والتوازي", "circ", {"n": 3, "m": 1}], [9, "phys", "الطفو — نموذج محلي تفاعلي", "phet", {}], [9, "chem", "التفريغ الكهربائي", "cathode", {"V": 8, "P": 2, "B": 0}], [9, "chem", "التحليل الكهربائي لمحلول كلوريد النحاس", "elec", {"V": 6, "c": 1, "t": 10}], [9, "chem", "خصائص الأشعة المهبطية", "thomson", {}], [9, "chem", "بناء الذرة: البروتونات والنيوترونات والإلكترونات", "atomx", {"p": 8, "n": 8, "e": 8}], [9, "chem", "الخصائص الحمضية والقاعدية لبعض المواد", "ind3d", {}], [9, "chem", "قوة الحموض والقواعد", "strength", {"s": 0, "c": 0.1}], [9, "chem", "قياس الرقم الهيدروجيني لمحاليل بعض الأملاح", "salt", {"s": 0, "c": 0.1}], [9, "chem", "الخصائص الحمضية أو القاعدية لأكاسيد بعض العناصر", "c_oxides", {}], [9, "chem", "مقياس pH — محاكاة مدمجة", "phet", {}], [9, "chem", "تفاعلات الفلزات النشطة مع الماء وحمض HCl", "phet", {}], [9, "chem", "حمض HCl مع المغنيسيوم وكربونات الكالسيوم", "react", {"r": 1}], [9, "chem", "النحاس والحمض: لا تفاعل", "react", {"r": 3}], [9, "chem", "سلسلة النشاط وتفاعلات الإحلال", "s2_displace", {}], [9, "chem", "تفاعل الثيرميت", "s2_displace", {"m": 1, "s": 7, "t": 6}], [9, "chem", "العوامل المؤثرة في صدأ الحديد", "s2_rust", {"p": 0}], [9, "chem", "طرق حماية الحديد من الصدأ", "s2_rust", {"p": 3, "d": 8}], [9, "chem", "الخلية الجلفانية", "s2_galv", {}], [9, "chem", "فرق الجهد ونشاط الفلزات", "s2_galv", {"a": 0, "c": 6}], [9, "chem", "دور القنطرة الملحية", "s2_galv", {"b": 0}], [9, "chem", "التحليل الكهربائي للمحاليل", "elec", {}], [9, "chem", "الطلاء الكهربائي", "s2_plate", {}], [9, "chem", "تنقية النحاس واستخلاص الفلزات", "s2_plate", {"k": 3}], [9, "chem", "الحموض والقواعد: معايرة", "ph", {"Vb": 10}], [9, "chem", "مقياس pH للمحاليل", "acid", {"p": 11}], [9, "chem", "عوامل سرعة التفاعل الكيميائي", "rate", {"c": 1, "T": 45}], [9, "chem", "قانون شارل", "charles", {"T": 100}], [9, "chem", "بناء جزيء — نموذج محلي تفاعلي", "phet", {}], [9, "earth", "خصائص المعادن", "mineral", {"i": 2, "k": 2}], [9, "earth", "تعرّف عناصر الشكل الخارجي للبلورة", "c_crystal", {}], [9, "earth", "الخصائص الفيزيائية للمعادن", "mineral", {"i": 2, "k": 1}], [9, "earth", "إنتاج العالم من بعض المعادن", "c_minprod", {}], [9, "earth", "تعرّف المعادن", "mineral", {"i": 5, "k": 0}], [9, "earth", "قياس كمية الأمطار الهاطلة", "c_rain", {}], [9, "earth", "حساب الموازنة المائية لمسطح مائي", "c_waterbal", {}], [9, "earth", "علاقة مياه الأمطار بالمياه الجوفية", "soil", {"k": 1}], [9, "earth", "نمذجة المسامية والنفاذية", "soil", {"k": 0}], [9, "earth", "مسامية الصخور", "c_porosity", {}], [9, "earth", "مكونات النظام الشمسي", "x3_solar", {}], [9, "earth", "أطوار القمر", "moon", {}], [9, "earth", "النفايات الصلبة وطرق التخلص منها", "s2_waste", {}], [9, "earth", "إعادة التدوير", "s2_waste", {"m": 2, "i": 2}], [9, "earth", "الطمر الصحي", "s2_waste", {"m": 0, "i": 0}], [9, "earth", "طبقات الغلاف الجوي", "s2_atmos", {}], [9, "earth", "تسخين الغلاف الجوي والاحتباس الحراري", "s2_atmos", {"k": 1}], [9, "earth", "انتقال الحرارة في الغلاف الجوي", "s2_heattransfer", {"k": 1}], [9, "earth", "الزلازل وبعد المركز", "quake", {"d": 1500}], [9, "bio", "الخلية الحيوانية والمجهر", "micro", {"t": 0, "z": 80}], [9, "bio", "الانتشار والأسموزية", "osmo", {"s": 2}], [9, "bio", "الدورة الدموية والجهد", "heart", {"a": 10}], [10, "bio", "طيور داروين", "nat", {}], [10, "bio", "نمذجة الأحافير", "c_fossil", {}], [10, "bio", "انتشار الفيروسات", "c_virus", {}], [10, "bio", "تركيب البريونات وطريقة عملها", "c_prion", {}], [10, "bio", "التصنيف", "c_classify", {"g": 2}], [10, "bio", "خصائص البكتيريا", "fiss", {}], [10, "bio", "خصائص الطلائعيات", "c_protist", {}], [10, "bio", "تركيب الفطريات وخصائصها", "mold", {}], [10, "bio", "الكائنات الحية في بيئاتها", "c_ecosys", {}], [10, "bio", "نمو الجماعات الحيوية", "s2_popgrowth", {}], [10, "bio", "تقدير حجم الجماعة بالمربعات", "s2_quadrat", {"n": 12}], [10, "bio", "التعاقب البيئي", "s2_popgrowth", {"k": 1, "t": 18}], [10, "bio", "المفترس والفريسة", "pred", {"a": 0.6, "b": 0.04}], [10, "bio", "التنفس اللاهوائي في الخميرة", "yeast", {"T": 50}], [10, "bio", "المجهر والخلية", "micro", {"t": 1, "z": 100}], [10, "bio", "الهضم الكيميائي", "digest", {"p": 70}], [10, "phys", "ناتج جمع قوتين عمليًا", "vadd", {"A": 8, "tA": 20, "B": 6, "tB": 110}], [10, "phys", "إيجاد محصلة قوتين عمليًا (طاولة القوى)", "c_forcetable", {}], [10, "phys", "مركّبتا القوة وعلاقتهما بحركة الأجسام", "vcomp", {"A": 8, "th": 35}], [10, "phys", "الضرب القياسي للمتجهات (النقطي)", "vdot", {"A": 8, "B": 6, "th": 50}], [10, "phys", "الضرب الاتجاهي للمتجهات (الصليبي)", "vcross", {"A": 8, "B": 6, "th": 60, "o": 0}], [10, "phys", "وصف الحركة باستخدام المدرج الهوائي", "c_airtrack", {}], [10, "phys", "قياس تسارع السقوط الحر عمليًا", "c_freefall", {}], [10, "phys", "وصف حركة المقذوف الأفقي", "proj", {"a": 30, "v": 20}], [10, "phys", "القوة والكتلة والتسارع", "c_fma", {}], [10, "phys", "تأثير مقاومة الهواء في سقوط الأجسام قرب سطح الأرض", "c_drag", {}], [10, "phys", "اختبار دمى التصادم", "c_crash", {}], [10, "phys", "القانون الأول لنيوتن والقصور الذاتي", "c_crash", {}], [10, "phys", "القانون الثاني لنيوتن", "c_fma", {}], [10, "phys", "القوى المتزنة وغير المتزنة", "c_forces", {}], [10, "phys", "الوزن وقانون الجذب العام", "s2_centri", {"k": 1}], [10, "phys", "الاحتكاك والسطح المائل", "ramp", {}], [10, "phys", "القوة المركزية", "s2_centri", {}], [10, "phys", "الضغط في الموائع السكونية", "c_pressure", {}], [10, "phys", "مبدأ باسكال والمكبس الهيدروليكي", "s2_bernoulli", {"k": 0}], [10, "phys", "مبدأ أرخميدس والطفو", "float", {}], [10, "phys", "معادلة الاستمرارية ومبدأ برنولي", "s2_bernoulli", {}], [10, "phys", "قانون أوم والمقاومة", "ohm", {"V": 12, "R": 4}], [10, "phys", "العدسات وتكوّن الصور — مستوى متقدم", "lens", {"u": 20, "f": 10}], [10, "phys", "الحث الكهرومغناطيسي (فاراداي)", "faraday", {"N": 200, "s": 1.5}], [10, "phys", "الطاقة الحرارية Q=mcΔT", "heat", {"m": 0.5, "s": 1, "dT": 50}], [10, "phys", "انحناء مسار الضوء — محاكاة مدمجة", "phet", {}], [10, "phys", "الكتل والنوابض — محاكاة مدمجة", "phet", {}], [10, "phys", "هندسة البصريات — محاكاة مدمجة", "phet", {}], [10, "chem", "الطيف الذري", "c_spectrum", {}], [10, "chem", "نظرية بور لذرة الهيدروجين", "bohr", {"ni": 3, "nf": 2, "Z": 1}], [10, "chem", "النموذج الميكانيكي الموجي للذرة", "c_orbitals", {}], [10, "chem", "الخلايا الكهروضوئية", "c_photoelec", {}], [10, "chem", "نماذج ذرة الهيدروجين — محاكاة مدمجة", "phet", {}], [10, "chem", "نموذج دالتون: الذرة كرة صلبة وقانون النسب", "dalton", {"c": 0, "n": 3}], [10, "chem", "تجربة طومسون: الأشعة المهبطية واكتشاف الإلكترون", "thomson", {"V": 3, "E": 10, "B": 0}], [10, "chem", "تجربة رذرفورد: تشتت جسيمات ألفا بصفيحة الذهب", "ruth", {"E": 5, "Z": 79, "n": 120}], [10, "chem", "مكونات الذرة: البروتونات والنيوترونات والإلكترونات", "atomparts", {"Z": 6, "N": 6, "ch": 0}], [10, "chem", "نمذجة التوزيع الإلكتروني", "c_config", {}], [10, "chem", "التوزيع الإلكتروني للذرات", "c_config", {"z": 26}], [10, "chem", "الخصائص الدورية للعناصر", "c_trends", {}], [10, "chem", "تركيب لويس والروابط الكيميائية (أيونية · تساهمية · فلزية)", "phet", {}], [10, "chem", "أشكال الجزيئات ثلاثية الأبعاد (نظرية VSEPR)", "x3_mol", {}], [10, "chem", "الصيغ الكيميائية وخصائص المركبات", "c_formula", {}], [10, "chem", "السبائك", "c_alloy", {}], [10, "chem", "قانون حفظ الكتلة", "s2_mass", {}], [10, "chem", "أنواع التفاعلات الكيميائية", "s2_rxtype", {}], [10, "chem", "النظائر والكتلة الذرية النسبية", "s2_isotope", {}], [10, "chem", "المول وعدد أفوجادرو والكتلة المولية", "s2_mole", {}], [10, "chem", "الصيغة الأولية: احتراق المغنيسيوم", "s2_empir", {}], [10, "chem", "النسبة المئوية والصيغة الجزيئية", "s2_empir", {"k": 1}], [10, "chem", "الحسابات الكيميائية والمردود المئوي", "s2_stoich", {}], [10, "chem", "حجم الغاز الناتج من تفاعل Mg مع HCl", "s2_stoich", {"k": 1}], [10, "chem", "منحنى التسخين والحرارة الكامنة", "s2_heatcurve", {}], [10, "chem", "الحرارة النوعية وكمية الحرارة", "heat", {}], [10, "chem", "التفاعلات الطاردة والماصة للحرارة", "s2_enthalpy", {}], [10, "chem", "طاقة الروابط وحرارة التفاعل", "s2_enthalpy", {"k": 1}], [10, "chem", "قانون هس", "s2_enthalpy", {"k": 2}], [10, "chem", "تفاعلات الفلزات النشطة مع الماء وحمض HCl", "phet", {}], [10, "chem", "الغازات والضغط", "boyle", {"V": 30}], [10, "chem", "الغازات والحرارة", "charles", {"T": -50}], [10, "chem", "المولارية وتحضير المحاليل", "mol", {"m": 30, "V": 250}], [10, "earth", "تصنيف الصخور", "c_rocks", {}], [10, "earth", "علاقة معدل التبريد بحجم البلورات", "c_cooling", {}], [10, "earth", "الصخور الرسوبية الكيميائية", "c_evap", {}], [10, "earth", "تعرّف الصخور", "c_rocks", {"r": 4}], [10, "earth", "النجوم من حولنا", "c_stars", {}], [10, "earth", "الكشف عن ألوان النجوم", "c_starcolor", {}], [10, "earth", "تمييز حجوم النجوم وعلاقتها بالسطوع", "c_magnitude", {}], [10, "earth", "كوكبات البروج", "c_stars", {"c": 3}], [10, "earth", "نمذجة مبدأ عمل الثقب الأسود", "c_blackhole", {}], [10, "earth", "دورة حياة النجوم", "c_starlife", {}], [10, "earth", "الكتل والجبهات الهوائية", "s2_airmass", {}], [10, "earth", "أنظمة الضغط الجوي", "s2_airmass", {"k": 2}], [10, "earth", "خصائص مياه المحيطات", "s2_ocean", {}], [10, "earth", "أمواج المحيط", "s2_ocean", {"k": 1}], [10, "earth", "تيارات المحيط والمناخ", "s2_ocean", {"k": 2}], [10, "earth", "معالجة المياه العادمة", "s2_wastewater", {}], [10, "earth", "المعالجة الحيوية في أحواض التهوية", "s2_wastewater", {"s": 3}], [10, "earth", "نفاذية التربة — أثر نوع التربة في مرور الماء", "soil", {"k": 1}], [10, "earth", "التربة والمسامية", "soil", {"k": 1}], [10, "earth", "أطوار القمر والمد والجزر", "moon", {"d": 15}], [10, "earth", "القشرة والستار واللب", "layers", {"d": 6000}], [11, "bio", "الوراثة: مربع بانيت", "pun", {"p": 1, "q": 1}], [11, "bio", "النقل عبر الغشاء الخلوي", "osmo", {"s": 1.5}], [11, "bio", "عوامل نمو النبات", "growth", {"w": 40, "l": 80}], [11, "bio", "القلب والتحمل", "heart", {"a": 5}], [11, "bio", "العلاقات في النظام البيئي", "pred", {"a": 0.8, "b": 0.05}], [11, "bio", "التوافق بين فصائل الدم", "blood", {"d": 0, "r": 1, "x": 1, "y": 0}], [11, "bio", "العوامل المحدّدة للبناء الضوئي", "ps", {"L": 20, "C": 80, "T": 30}], [11, "bio", "الخلايا المناعية B وT والممرضات", "imm", {"p": 0, "s": 0, "h": 1}], [11, "bio", "النيفرون: الامتصاص والطرح في الكلية", "neph", {"bp": 100, "adh": 50, "g": 100}], [11, "bio", "الانقسام المنصّف (ميوز)", "div", {"t": 1, "s": 0, "k": 2}], [11, "bio", "الانتخاب الطبيعي لدارون", "nat", {"e": 80, "p": 60, "i": 10, "g": 0}], [11, "phys", "المقذوف بزوايا مختلفة", "proj", {"a": 60, "v": 25}], [11, "phys", "الحث الكهرومغناطيسي", "faraday", {"N": 400, "s": 2}], [11, "phys", "الموجات والصوت", "wave", {"fq": 5, "l": 1}], [11, "phys", "قانون هوك وطاقة الوضع", "spring", {"m": 300, "k": 50}], [11, "phys", "الجاذبية والأفلاك — نموذج محلي تفاعلي", "phet", {}], [11, "phys", "تداخل الموجات — محاكاة مدمجة", "phet", {}], [11, "chem", "سرعة التفاعل والحرارة", "rate", {"c": 1.5, "T": 60}], [11, "chem", "الحجم ودرجة الحرارة (شارل)", "charles", {"T": 150}], [12, "chem", "العلاقة بين حجم الغاز ودرجة حرارته عند ثبات الضغط", "charles", {}], [12, "chem", "قانون بويل", "boyle", {}], [12, "chem", "العوامل المؤثرة في سرعة التبخر", "c_evaprate", {}], [12, "chem", "خصائص الغازات — محاكاة مدمجة", "phet", {}], [12, "chem", "الحالة السائلة: درجة الغليان وتغيرها مع الضغط", "boil", {"p": 101, "h": 7}], [12, "chem", "الحالة الصلبة: أنواع المواد الصلبة البلورية", "c_solids", {}], [12, "chem", "خصائص المحاليل (تجربة تندال)", "tyndall", {"m": 1, "d": 5, "l": 7}], [12, "chem", "الانخفاض في درجة التجمد والارتفاع في درجة الغليان", "c_colligative", {}], [12, "chem", "تصنيف المحاليل وتراكيزها", "mol", {"m": 45, "V": 800}], [12, "chem", "المولارية — محاكاة مدمجة", "phet", {}], [12, "chem", "تسامي اليود (الاتزان الديناميكي)", "c_sublime", {}], [12, "chem", "أثر التركيز ودرجة الحرارة على موضع الاتزان (لوتشاتلييه)", "lech", {"rx": 0, "dT": 0, "P": 1, "aR": 0, "aP": 0}], [12, "chem", "التفاعلات المنعكسة: الأمامي والعكسي (N₂O₄ ⇌ 2NO₂)", "lech", {"rx": 0, "dT": 30, "P": 1, "aR": 0, "aP": 0}], [12, "chem", "اتزان هابر لتصنيع الأمونيا", "lech", {"rx": 1, "dT": 0, "P": 4, "aR": 0, "aP": 0}], [12, "chem", "لوتشاتلييه: تفاعل H₂ + I₂ (الضغط لا يؤثر)", "lech", {"rx": 2, "dT": 0, "P": 4, "aR": 0, "aP": 0}], [12, "chem", "تعبيرات ثابت الاتزان والحسابات المتعلقة به", "c_kc", {}], [12, "chem", "خصائص الحمض والقاعدة", "ind3d", {}], [12, "chem", "مقارنة قوة الحموض", "strength", {}], [12, "chem", "تميّه الأملاح", "salt", {}], [12, "chem", "الرقم الهيدروجيني ومحاليل الحموض والقواعد القوية (المعايرة)", "ph", {"Vb": 25}], [12, "chem", "محاليل الحموض والقواعد الضعيفة", "c_weakacid", {}], [12, "chem", "الأملاح والأيون المشترك والمحاليل المنظمة", "c_buffer", {}], [12, "chem", "سرعة التفاعلات الكيميائية", "rate", {}], [12, "chem", "قوانين سرعة التفاعلات", "c_ratelaw", {}], [12, "chem", "نظرية التصادم والعوامل المؤثرة (العامل المساعد)", "catalyst", {"c": 1, "T": 40, "a": 5}], [12, "chem", "التأكسد والاختزال", "c_redox", {}], [12, "chem", "الخلايا الجلفانية", "galv", {"c": 5, "t": 12, "b": 1}], [12, "chem", "خلايا التحليل الكهربائي", "electro", {"v": 6, "c": 5, "t": 10}], [12, "chem", "الكشف عن عدم التشبع بماء البروم", "organic", {"r": 0, "a": 5, "t": 8}], [12, "chem", "الكشف عن الألدهيدات بكاشف تولينز", "organic", {"r": 1, "a": 5, "t": 8}], [12, "chem", "الكشف عن الألدهيدات بمحلول فهلنج", "organic", {"r": 2, "a": 5, "t": 8}], [12, "chem", "تفاعل الصوديوم مع الكحول (محاكاة آمنة)", "organic", {"r": 3, "a": 5, "t": 8}], [12, "chem", "تفاعل كربونات الصوديوم مع الحموض الكربوكسيلية", "organic", {"r": 4, "a": 5, "t": 8}], [12, "chem", "معايرة حمض قوي بقاعدة قوية", "ph", {"Vb": 24}], [12, "earth", "الوقود الأحفوري وغازات الدفيئة", "g12_ghg", {}], [12, "earth", "نضوب الوقود الأحفوري واستدامته", "c_oil", {}], [12, "earth", "الوقود الأحفوري والتغير المناخي", "g12_mix", {}], [12, "earth", "الحد من التغير المناخي: مزيج الطاقة", "g12_mix", {"f": 40}], [12, "earth", "الخرائط الجيولوجية والمقطع العرضي", "g12_geomap", {}], [12, "earth", "المسح السيزمي الانعكاسي", "g12_seismic", {}], [12, "earth", "المسح الجاذبي للخامات", "g12_gravity", {}], [12, "earth", "تعدين الخامات المعدنية وأثره في البيئة", "g12_mining", {}], [12, "earth", "تشوّه الصخور: الإجهاد والمطاوعة", "g12_stress", {}], [12, "earth", "الصدع العادي", "g12_fault", {"k": 0}], [12, "earth", "الصدع العكسي", "g12_fault", {"k": 1}], [12, "earth", "الصدع الجانبي (المضربي)", "g12_fault", {"k": 2}], [12, "earth", "الطية المحدبة", "g12_fold", {"k": 0}], [12, "earth", "الطية المقعرة", "g12_fold", {"k": 1}], [12, "earth", "انجراف القارات وأدلته", "g12_drift", {}], [12, "earth", "توسّع قاع المحيط والأشرطة المغناطيسية", "g12_spread", {}], [12, "earth", "حدود الصفائح التكتونية", "c_plates", {}], [12, "earth", "المجرات وأنواعها", "s2_galaxy", {}], [12, "earth", "قانون هابل وتوسّع الكون", "g12_hubble", {}], [12, "earth", "تسارع توسّع الكون والطاقة المظلمة", "g12_accel", {}], [12, "earth", "نظرية الانفجار العظيم", "g12_bigbang", {}], [12, "earth", "قياس عناصر الطقس", "s2_weather", {}], [12, "earth", "الأعاصير المدارية", "g12_cyclone", {}], [12, "earth", "الأعاصير القمعية", "g12_tornado", {}], [12, "earth", "التغير المناخي وأنماط الطقس القاسية", "g12_extreme", {}], [12, "earth", "التأريخ النسبي للصخور", "g12_relative", {}], [12, "earth", "التأريخ المطلق للصخور", "g12_absolute", {}], [12, "earth", "تأريخ أقدم الصخور باليورانيوم", "g12_absolute", {"i": 2, "p": 50}], [12, "earth", "جيولوجية الأردن", "g12_jordan", {}], [12, "earth", "الثروات المعدنية في الأردن", "g12_jordan", {"u": 7}], [12, "phys", "الدفع وتغير الزخم الخطي", "g12_impulse", {}], [12, "phys", "حفظ الزخم الخطي في التصادم المرن", "g12_collide", {"e": 2}], [12, "phys", "التصادم عديم المرونة", "g12_collide", {"e": 0}], [12, "phys", "اختبار دمى التصادم والدفع", "c_crash", {}], [12, "phys", "العزم والاتزان السكوني", "g12_torque", {}], [12, "phys", "عزم القصور الذاتي والتسارع الزاوي", "g12_rotdyn", {}], [12, "phys", "حفظ الزخم الزاوي", "g12_angmom", {}], [12, "phys", "المجال الكهربائي والجهد لشحنتين نقطيتين", "g12_efield", {}], [12, "phys", "قانون كولوم: التنافر بين شحنتين متشابهتين", "g12_efield", {"b": 3}], [12, "phys", "المواسع ذو اللوحين المتوازيين", "g12_capacitor", {}], [12, "phys", "أثر المادة العازلة في المواسعة", "g12_capacitor", {"k": 3}], [12, "phys", "مقاومة موصل فلزي والمقاومية", "g12_resist", {}], [12, "phys", "قانون أوم", "ohm", {"V": 6, "R": 10}], [12, "phys", "القوة الدافعة الكهربائية والمقاومة الداخلية", "g12_emf", {}], [12, "phys", "توصيل المقاومات على التوالي والتوازي", "circ", {"n": 3, "m": 1}], [12, "phys", "قاعدتا كيرشوف", "g12_kirch", {}], [12, "phys", "حركة جسيم مشحون في مجال مغناطيسي", "g12_lorentz", {}], [12, "phys", "القوة المغناطيسية على موصل يحمل تيارًا", "g12_wireforce", {}], [12, "phys", "المجال المغناطيسي لسلك مستقيم", "g12_bsource", {"k": 0}], [12, "phys", "المجال المغناطيسي لملف دائري", "g12_bsource", {"k": 1}], [12, "phys", "المجال المغناطيسي لملف لولبي", "g12_bsource", {"k": 2}], [12, "phys", "قانون فاراداي في الحث الكهرمغناطيسي", "faraday", {}], [12, "phys", "الحث وتوليد التيار", "faraday", {"N": 500, "s": 2.5}], [12, "phys", "القوة الدافعة الحثية الحركية وقانون لنز", "g12_motional", {}], [12, "phys", "دارة RLC والرنين", "g12_ac", {}], [12, "phys", "المحول الكهربائي", "g12_transformer", {}], [12, "phys", "الثنائي البلوري: منحنى الخصائص", "g12_diode", {"k": 0}], [12, "phys", "تقويم نصف موجة", "g12_diode", {"k": 1, "u": 6}], [12, "phys", "تقويم موجة كاملة", "g12_diode", {"k": 2, "u": 6}], [12, "phys", "الظاهرة الكهرضوئية", "g12_photoel", {}], [12, "phys", "نموذج بور وطيف ذرة الهيدروجين", "g12_bohr", {}], [12, "phys", "سلسلة ليمان في طيف الهيدروجين", "g12_bohr", {"a": 2, "b": 1}], [12, "phys", "طاقة الربط النووية", "g12_binding", {}], [12, "phys", "إشعاعات ألفا وبيتا وغاما", "g12_radiation", {}], [12, "phys", "النشاط الإشعاعي وعمر النصف", "decay", {"T": 8}], [12, "phys", "الانشطار النووي والتفاعل المتسلسل", "g12_fission", {}], [12, "bio", "الكشف عن المركبات العضوية الحيوية", "s2_foodtest", {"k": 2, "f": 4}], [12, "bio", "العوامل المؤثرة في نشاط الإنزيمات", "g12_enzyme", {}], [12, "bio", "تثبيط الإنزيمات: التنافسي وغير التنافسي", "g12_enzyme", {"i": 1}], [12, "bio", "التنفس الخلوي وإنتاج ATP", "yeast", {"T": 25}], [12, "bio", "البناء الضوئي والتنفس الخلوي: الآلية", "ps", {"L": 60, "C": 50, "T": 25}], [12, "bio", "دورة الخلية ونقاط الضبط", "g12_cellcycle", {}], [12, "bio", "الانقسام المتساوي", "div", {"t": 0, "s": 0, "k": 2}], [12, "bio", "مقارنة الميتوز والميوز", "div", {"t": 1, "s": 2, "k": 3}], [12, "bio", "تضاعف DNA", "g12_protein", {"k": 0}], [12, "bio", "النسخ: من DNA إلى mRNA", "g12_protein", {"k": 1}], [12, "bio", "الترجمة وتصنيع البروتين", "g12_protein", {"k": 2}], [12, "bio", "الطفرات الجينية وأثرها في البروتين", "g12_protein", {"k": 2, "m": 3}], [12, "bio", "تجارب مندل", "pun", {"p": 1, "q": 2}], [12, "bio", "السيادة غير التامة", "g12_inherit", {"k": 0}], [12, "bio", "وراثة فصائل الدم ABO", "g12_inherit", {"k": 1, "a": 1, "b": 3}], [12, "bio", "الصفات المرتبطة بالجنس", "g12_inherit", {"k": 2, "a": 1, "b": 0}], [12, "bio", "استخلاص DNA", "c_dna_ext", {}], [12, "bio", "إنزيمات القطع والفصل الكهربائي الهلامي", "g12_gel", {}], [12, "bio", "تفاعل البلمرة المتسلسل PCR", "g12_pcr", {}], [12, "bio", "جهد الفعل في العصبون", "g12_action", {}], [12, "bio", "القوس الانعكاسي", "s2_reflex", {}], [12, "bio", "الإحساس بالضوء: العين وعيوب الإبصار", "s2_eye", {}], [12, "bio", "تنظيم سكر الدم: الإنسولين والغلوكاغون", "g12_glucose", {}], [12, "bio", "المفاصل وحركة الهيكل العظمي", "g12_bone", {}], [12, "bio", "انقباض العضلة: الخيوط المنزلقة", "g12_muscle", {}], [12, "bio", "الهضم الكيميائي والإنزيمات الهاضمة", "digest", {"p": 45}], [12, "bio", "القلب والدورة الدموية", "heart", {}], [12, "bio", "آلية التنفس وتبادل الغازات", "s2_lungs", {}], [12, "bio", "وظيفة الكلية وهرمون ADH", "neph", {"bp": 120, "adh": 90, "g": 250}], [12, "bio", "التنظيم الهرموني لدورة الحيض", "g12_cycle", {}], [12, "bio", "T القاتلة والخلايا المصابة بفيروس", "imm", {"p": 1, "s": 0, "h": 1}], [12, "bio", "المضادات الحيوية ومقاومة البكتيريا", "g12_antibio", {}], [12, "bio", "النمو الأسي للبكتيريا", "fiss", {"T": 30, "n": 60, "t": 180, "N": 2}], [12, "bio", "الخلية والمجهر", "micro", {"t": 0, "z": 50}], [12, "bio", "ديناميكية الجماعات", "pred", {"a": 0.4, "b": 0.03}], [12, "bio", "التكيّف والتطور بالانتخاب الطبيعي", "nat", {"e": 20, "p": 80, "i": 5, "g": 5}], [12, "bio", "الانتخاب الطبيعي — محاكاة مدمجة", "phet", {}], [12, "phys", "البندول على كواكب مختلفة", "pend", {"L": 1, "g": 3.7}], [12, "phys", "العدسات الرقيقة", "lens", {"u": 35, "f": 15}], [12, "phys", "الشحنات والمجالات — محاكاة مدمجة", "phet", {}], [12, "phys", "مختبر فاراداي الكهرومغناطيسي — محاكاة مدمجة", "phet", {}], [12, "phys", "مولد كهربائي — محاكاة مدمجة", "phet", {}], [12, "earth", "الزلازل وقياس الموجات", "quake", {"d": 1800}], [1, "bio", "المحميات الطبيعية: حارس المحمية", "n4_reserve", {}], [1, "phys", "الموقع والحركة: كيف تتحرك الأشياء؟", "n4_motion", {}], [1, "earth", "الأرض والسماء: الشمس والأرض والقمر", "n4_sky", {}], [1, "earth", "الفصول الأربعة: الطقس والنبات والحيوان", "n4_season1", {}], [1, "earth", "المحافظة على المياه: بطل توفير الماء", "n4_water", {}], [1, "chem", "المواد واستخداماتها: مختبر الاختبارات", "n4_material", {}], [1, "chem", "حالات المادة: صلب وسائل وغاز", "n4_states1", {}], [2, "bio", "حاجات الكائنات الحية والسلسلة الغذائية", "n4_needs", {}], [2, "bio", "أعضاء جسم الإنسان ووظائفها", "n4_organs", {}], [2, "chem", "المادة وخصائصها: الكتلة والتوصيل الحراري", "n4_matter2", {}], [3, "chem", "المادة وحالاتها: الكتلة والجسيمات", "n4_balance3", {}], [3, "earth", "الأرض: اليابسة والماء والغلاف الجوي", "n4_earth3", {}], [3, "earth", "الأحافير: كيف تتكوّن الأحفورة؟", "n4_fossil", {}], [3, "bio", "الأخطار من حولنا: صياد المخاطر", "n4_hazard", {}], [3, "bio", "كيف أتجنب الأخطار؟ قطار السلامة", "n4_avoid", {}], [4, "bio", "ممالك الكائنات الحية: مفتاح التصنيف", "n4_kingdom", {}], [4, "earth", "الفصول الأربعة: ميل محور الأرض ودورانها حول الشمس", "n4_seasons4", {}], [5, "chem", "المركبات الكيميائية: كيف ترتبط العناصر؟", "n4_compound", {}], [6, "earth", "الفضاء والكون: تمدد الكون", "n4_universe", {}], [7, "earth", "المعادن والصخور: تبريد الصهارة وتكوّن الصخور النارية", "n4_rocks7", {}], [7, "phys", "انعكاس الضوء: الليزر والمرآة والمنقلة", "n4_reflect", {}], [8, "bio", "الوراثة: مربع بانيت وأنماط السيادة", "n4_genetics", {}], [8, "earth", "الموارد الطبيعية: الاستهلاك وإعادة التدوير", "n4_resources", {}], [8, "bio", "التكاثر والنمو: نمو الجنين شهرًا بشهر", "n4_fetus", {}], [9, "bio", "المجهر الضوئي: قوة التكبير والحجم الحقيقي", "n4_micro9", {}], [9, "phys", "القياس والأرقام المعنوية: المسطرة والميكرومتر", "n4_measure", {}], [9, "chem", "التوزيع الإلكتروني وموقع العنصر في الجدول الدوري", "n4_atom", {}], [9, "earth", "نشأة النظام الشمسي: الفرضية السديمية", "n4_nebula", {}], [9, "bio", "الأنظمة البيئية: تقدير حجم الجماعة", "n4_quadrat", {}], [9, "earth", "النفايات الصلبة: مصادرها وتحللها والمكبّ الصحي", "n4_waste", {}], [10, "earth", "الصخور المتحولة: الضغط والحرارة", "n4_meta", {}], [10, "bio", "النباتات اللابذرية: نقل الماء ودورة الحياة", "n4_moss", {}], [10, "bio", "النباتات البذرية: الفلقة والفلقتان والنتح", "n4_seedpl", {}], [10, "bio", "تصنيف الحيوانات: التماثل والطبقات والتجويف", "n4_animcls", {}], [10, "bio", "اللافقاريات: القبائل والتحول في الحشرات", "n4_invert", {}], [10, "bio", "الفقاريات: حرارة الجسم وحجرات القلب", "n4_vert", {}], [10, "earth", "المياه العادمة: الفصل والأكسجين المذاب", "n4_ww1", {}], [10, "earth", "المياه العادمة: الإثراء الغذائي ومحطة السمرا", "n4_ww2", {}], [10, "phys", "الحركة الموجية: المستعرضة والطولية و v=fλ", "n4_waves", {}], [12, "bio", "التكنولوجيا الحيوية: هندسة الجينات وبصمة DNA", "n4_biotech", {}], [12, "phys", "الدارة البسيطة: القوة الدافعة والقدرة الكهربائية", "n4_circuit", {}], [12, "chem", "تحضير المركبات العضوية: مختبر التفاعلات", "n4_organic", {}], [12, "phys", "تركيب النواة: نصف القطر والكثافة وطاقة الربط", "n4_nucleus", {}]],UNITS=["الوحدة 1: الإنسان والصحة", "الوحدة 1: الإنسان والصحة", "الوحدة 1: الإنسان والصحة", "الوحدة 2: النباتات والحيوانات", "الوحدة 2: النباتات والحيوانات", "الوحدة 2: النباتات والحيوانات", "الوحدة 2: النباتات والحيوانات", "الوحدة 2: النباتات والحيوانات", "الوحدة 3: أماكن عيش الكائنات الحية", "الوحدة 3: أماكن عيش الكائنات الحية", "الوحدة 3: أماكن عيش الكائنات الحية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "الوحدة 1: خصائص الكائنات الحية وصغارها", "الوحدة 1: خصائص الكائنات الحية وصغارها", "الوحدة 1: خصائص الكائنات الحية وصغارها", "الوحدة 2: تفاعل الكائنات الحية في البيئة", "الوحدة 2: تفاعل الكائنات الحية في البيئة", "الوحدة 2: تفاعل الكائنات الحية في البيئة", "الوحدة 3: الأرض والشمس", "الوحدة 3: الأرض والشمس", "الوحدة 3: الأرض والشمس", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "الوحدة 1: الكائنات الحية", "الوحدة 1: الكائنات الحية", "الوحدة 1: الكائنات الحية", "الوحدة 2: المادة", "الوحدة 2: المادة", "الوحدة 2: المادة", "الوحدة 3: القوى والآلات البسيطة", "الوحدة 3: القوى والآلات البسيطة", "الوحدة 3: القوى والآلات البسيطة", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "الوحدة 1: تصنيف الكائنات الحية", "الوحدة 1: تصنيف الكائنات الحية", "الوحدة 1: تصنيف الكائنات الحية", "الوحدة 2: دورات حياة الكائنات الحية والعلاقات بينها", "الوحدة 2: دورات حياة الكائنات الحية والعلاقات بينها", "الوحدة 2: دورات حياة الكائنات الحية والعلاقات بينها", "الوحدة 2: دورات حياة الكائنات الحية والعلاقات بينها", "الوحدة 2: دورات حياة الكائنات الحية والعلاقات بينها", "الوحدة 3: جسم الإنسان وصحته", "الوحدة 3: جسم الإنسان وصحته", "الوحدة 3: جسم الإنسان وصحته", "الوحدة 4: المادة", "الوحدة 4: المادة", "الوحدة 4: المادة", "الوحدة 6: الضوء", "الوحدة 6: الضوء", "الوحدة 6: الضوء", "الوحدة 7: حركة الأرض", "الوحدة 8: القوة والطاقة", "الوحدة 8: القوة والطاقة", "الوحدة 8: القوة والطاقة", "الوحدة 9: الكهرباء", "الوحدة 9: الكهرباء", "الوحدة 10: الموارد الطبيعية في البيئة", "الوحدة 10: الموارد الطبيعية في البيئة", "الوحدة 10: الموارد الطبيعية في البيئة", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "الوحدة 1: البيئة", "الوحدة 1: البيئة", "الوحدة 1: البيئة", "الوحدة 2: تصنيف الكائنات الحية", "الوحدة 2: تصنيف الكائنات الحية", "الوحدة 2: تصنيف الكائنات الحية", "الوحدة 2: تصنيف الكائنات الحية", "الوحدة 3: الموارد الطبيعية ومصادر الطاقة", "الوحدة 3: الموارد الطبيعية ومصادر الطاقة", "الوحدة 3: الموارد الطبيعية ومصادر الطاقة", "الوحدة 3: الموارد الطبيعية ومصادر الطاقة", "الوحدة 4: العناصر والمركبات الكيميائية", "الوحدة 4: العناصر والمركبات الكيميائية", "الوحدة 4: العناصر والمركبات الكيميائية", "الوحدة 5: الضوء والصوت", "الوحدة 5: الضوء والصوت", "الوحدة 5: الضوء والصوت", "الوحدة 5: الضوء والصوت", "الوحدة 5: الضوء والصوت", "الوحدة 6: الغذاء والصحة", "الوحدة 6: الغذاء والصحة", "الوحدة 6: الغذاء والصحة", "الوحدة 7: أجهزة جسم الإنسان", "الوحدة 7: أجهزة جسم الإنسان", "الوحدة 7: أجهزة جسم الإنسان", "الوحدة 7: أجهزة جسم الإنسان", "الوحدة 8: المادة", "الوحدة 8: المادة", "الوحدة 8: المادة", "الوحدة 9: الحركة والطاقة", "الوحدة 9: الحركة والطاقة", "الوحدة 10: الأرض", "الوحدة 10: الأرض", "الوحدة 10: الأرض", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "الوحدة 1: من الخلية إلى الجسم", "الوحدة 1: من الخلية إلى الجسم", "الوحدة 1: من الخلية إلى الجسم", "الوحدة 1: من الخلية إلى الجسم", "الوحدة 2: المادة", "الوحدة 2: المادة", "الوحدة 2: المادة", "الوحدة 3: الشغل والطاقة", "الوحدة 3: الشغل والطاقة", "الوحدة 3: الشغل والطاقة", "الوحدة 4: الإنسان والأرض", "الوحدة 4: الإنسان والأرض", "الوحدة 4: الإنسان والأرض", "الوحدة 4: الإنسان والأرض", "الوحدة 5: البيئة", "الوحدة 5: البيئة", "الوحدة 5: البيئة", "الوحدة 6: المخاليط وطرائق فصلها", "الوحدة 6: المخاليط وطرائق فصلها", "الوحدة 6: المخاليط وطرائق فصلها", "الوحدة 6: المخاليط وطرائق فصلها", "الوحدة 7: الصوت", "الوحدة 7: الصوت", "الوحدة 7: الصوت", "الوحدة 8: الحرارة", "الوحدة 8: الحرارة", "الوحدة 8: الحرارة", "الوحدة 9: علوم الفضاء", "الوحدة 9: علوم الفضاء", "الوحدة 9: علوم الفضاء", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "الوحدة 1: الأرض", "الوحدة 1: الأرض", "الوحدة 2: الفلك وعلوم الفضاء", "الوحدة 2: الفلك وعلوم الفضاء", "الوحدة 2: الفلك وعلوم الفضاء", "الوحدة 2: الفلك وعلوم الفضاء", "الوحدة 3: تصنيف الكائنات الحية", "الوحدة 3: تصنيف الكائنات الحية", "الوحدة 3: تصنيف الكائنات الحية", "الوحدة 3: تصنيف الكائنات الحية", "الوحدة 3: تصنيف الكائنات الحية", "الوحدة 3: تصنيف الكائنات الحية", "الوحدة 4: المحاليل", "الوحدة 4: المحاليل", "الوحدة 4: المحاليل", "الوحدة 4: المحاليل", "الوحدة 4: المحاليل", "الوحدة 5: القوة والحركة", "الوحدة 5: القوة والحركة", "الوحدة 5: القوة والحركة", "الوحدة 5: القوة والحركة", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 6: الحموض والقواعد", "الوحدة 7: الضوء", "الوحدة 7: الضوء", "الوحدة 7: الضوء", "الوحدة 7: الضوء", "الوحدة 7: الضوء", "الوحدة 7: الضوء", "الوحدة 8: الكهرباء", "الوحدة 8: الكهرباء", "الوحدة 8: الكهرباء", "الوحدة 8: الكهرباء", "الوحدة 8: الكهرباء", "الوحدة 8: الكهرباء", "الوحدة 9: السلوك والتكيف", "الوحدة 9: السلوك والتكيف", "الوحدة 9: السلوك والتكيف", "الوحدة 9: السلوك والتكيف", "الوحدة 9: السلوك والتكيف", "الوحدة 9: السلوك والتكيف", "الوحدة 9: السلوك والتكيف", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "الوحدة 10: البيئة", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "علوم الأرض — موضوعات إضافية", "الوحدة 1: الوراثة والتكاثر", "الوحدة 1: الوراثة والتكاثر", "الوحدة 1: الوراثة والتكاثر", "الوحدة 1: الوراثة والتكاثر", "الوحدة 2: الذرة والجدول الدوري", "الوحدة 2: الذرة والجدول الدوري", "الوحدة 2: الذرة والجدول الدوري", "الوحدة 2: الذرة والجدول الدوري", "الوحدة 3: ميكانيكا الموائع", "الوحدة 3: ميكانيكا الموائع", "الوحدة 3: ميكانيكا الموائع", "الوحدة 3: ميكانيكا الموائع", "الوحدة 4: علوم الأرض والبيئة", "الوحدة 4: علوم الأرض والبيئة", "الوحدة 4: علوم الأرض والبيئة", "الوحدة 5: جسم الإنسان وصحته", "الوحدة 5: جسم الإنسان وصحته", "الوحدة 5: جسم الإنسان وصحته", "الوحدة 6: الحرارة", "الوحدة 6: الحرارة", "الوحدة 6: الحرارة", "الوحدة 6: الحرارة", "الوحدة 7: الروابط والتفاعلات الكيميائية", "الوحدة 7: الروابط والتفاعلات الكيميائية", "الوحدة 7: الروابط والتفاعلات الكيميائية", "الوحدة 7: الروابط والتفاعلات الكيميائية", "الوحدة 7: الروابط والتفاعلات الكيميائية", "الوحدة 8: المغناطيسية", "الوحدة 8: المغناطيسية", "الوحدة 8: المغناطيسية", "الوحدة 8: المغناطيسية", "الوحدة 9: علوم الطقس والفضاء", "الوحدة 9: علوم الطقس والفضاء", "الوحدة 9: علوم الطقس والفضاء", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "موضوعات إثرائية", "أحياء — الوحدة 1: دراسة الحياة", "أحياء — الوحدة 1: دراسة الحياة", "أحياء — الوحدة 2: الخلية وعملياتها الحيوية", "أحياء — الوحدة 2: الخلية وعملياتها الحيوية", "أحياء — الوحدة 2: الخلية وعملياتها الحيوية", "أحياء — الوحدة 2: الخلية وعملياتها الحيوية", "أحياء — الوحدة 2: الخلية وعملياتها الحيوية", "أحياء — الوحدة 3: الأنسجة الحيوانية والأنسجة النباتية", "أحياء — الوحدة 4: العلاقات البيئية في الأنظمة البيئية", "أحياء — الوحدة 4: العلاقات البيئية في الأنظمة البيئية", "أحياء — الوحدة 4: العلاقات البيئية في الأنظمة البيئية", "أحياء — الوحدة 4: العلاقات البيئية في الأنظمة البيئية", "أحياء — الوحدة 4: العلاقات البيئية في الأنظمة البيئية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "فيزياء — الوحدة 1: القياس", "فيزياء — الوحدة 1: القياس", "فيزياء — الوحدة 1: القياس", "فيزياء — الوحدة 1: القياس", "فيزياء — الوحدة 2: القوى والحركة", "فيزياء — الوحدة 2: القوى والحركة", "فيزياء — الوحدة 2: القوى والحركة", "فيزياء — الوحدة 2: القوى والحركة", "فيزياء — الوحدة 3: الشغل والآلات البسيطة", "فيزياء — الوحدة 3: الشغل والآلات البسيطة", "فيزياء — الوحدة 3: الشغل والآلات البسيطة", "فيزياء — الوحدة 3: الشغل والآلات البسيطة", "فيزياء — الوحدة 4: ميكانيكا الموائع", "فيزياء — الوحدة 4: ميكانيكا الموائع", "فيزياء — الوحدة 4: ميكانيكا الموائع", "فيزياء — الوحدة 4: ميكانيكا الموائع", "فيزياء — الوحدة 4: ميكانيكا الموائع", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — الوحدة 5: انكسار الضوء", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "كيمياء — الوحدة 1: بنية الذرة", "كيمياء — الوحدة 1: بنية الذرة", "كيمياء — الوحدة 1: بنية الذرة", "كيمياء — الوحدة 1: بنية الذرة", "كيمياء — الوحدة 2: الحموض والقواعد والأملاح", "كيمياء — الوحدة 2: الحموض والقواعد والأملاح", "كيمياء — الوحدة 2: الحموض والقواعد والأملاح", "كيمياء — الوحدة 2: الحموض والقواعد والأملاح", "كيمياء — الوحدة 2: الحموض والقواعد والأملاح", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 3: نشاط الفلزات", "كيمياء — الوحدة 4: الكيمياء الكهربائية", "كيمياء — الوحدة 4: الكيمياء الكهربائية", "كيمياء — الوحدة 4: الكيمياء الكهربائية", "كيمياء — الوحدة 4: الكيمياء الكهربائية", "كيمياء — الوحدة 4: الكيمياء الكهربائية", "كيمياء — الوحدة 4: الكيمياء الكهربائية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "علوم الأرض — الوحدة 1: المعادن", "علوم الأرض — الوحدة 1: المعادن", "علوم الأرض — الوحدة 1: المعادن", "علوم الأرض — الوحدة 1: المعادن", "علوم الأرض — الوحدة 1: المعادن", "علوم الأرض — الوحدة 2: المياه", "علوم الأرض — الوحدة 2: المياه", "علوم الأرض — الوحدة 2: المياه", "علوم الأرض — الوحدة 2: المياه", "علوم الأرض — الوحدة 2: المياه", "علوم الأرض — الوحدة 3: النظام الشمسي", "علوم الأرض — الوحدة 3: النظام الشمسي", "علوم الأرض — الوحدة 4: النفايات الصلبة", "علوم الأرض — الوحدة 4: النفايات الصلبة", "علوم الأرض — الوحدة 4: النفايات الصلبة", "علوم الأرض — الوحدة 5: الغلاف الجوي", "علوم الأرض — الوحدة 5: الغلاف الجوي", "علوم الأرض — الوحدة 5: الغلاف الجوي", "علوم الأرض — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — الوحدة 1: نظرية التطور", "أحياء — الوحدة 1: نظرية التطور", "أحياء — الوحدة 2: الفيروسات والفيرويدات والبريونات", "أحياء — الوحدة 2: الفيروسات والفيرويدات والبريونات", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 4: البيئة", "أحياء — الوحدة 4: البيئة", "أحياء — الوحدة 4: البيئة", "أحياء — الوحدة 4: البيئة", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "أحياء — موضوعات إضافية", "فيزياء — الوحدة 1: المتجهات", "فيزياء — الوحدة 1: المتجهات", "فيزياء — الوحدة 1: المتجهات", "فيزياء — الوحدة 1: المتجهات", "فيزياء — الوحدة 1: المتجهات", "فيزياء — الوحدة 2: الحركة والقوى", "فيزياء — الوحدة 2: الحركة والقوى", "فيزياء — الوحدة 2: الحركة والقوى", "فيزياء — الوحدة 2: الحركة والقوى", "فيزياء — الوحدة 2: الحركة والقوى", "فيزياء — الوحدة 2: الحركة والقوى", "فيزياء — الوحدة 3: القوى", "فيزياء — الوحدة 3: القوى", "فيزياء — الوحدة 3: القوى", "فيزياء — الوحدة 4: تطبيقات على قوانين نيوتن", "فيزياء — الوحدة 4: تطبيقات على قوانين نيوتن", "فيزياء — الوحدة 4: تطبيقات على قوانين نيوتن", "فيزياء — الوحدة 5: الموائع", "فيزياء — الوحدة 5: الموائع", "فيزياء — الوحدة 5: الموائع", "فيزياء — الوحدة 5: الموائع", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "فيزياء — موضوعات إضافية", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 1: بنية الذرة وتركيبها", "كيمياء — الوحدة 2: التوزيع الإلكتروني والدورية", "كيمياء — الوحدة 2: التوزيع الإلكتروني والدورية", "كيمياء — الوحدة 2: التوزيع الإلكتروني والدورية", "كيمياء — الوحدة 3: المركبات والروابط الكيميائية", "كيمياء — الوحدة 3: المركبات والروابط الكيميائية", "كيمياء — الوحدة 3: المركبات والروابط الكيميائية", "كيمياء — الوحدة 3: المركبات والروابط الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 4: التفاعلات والحسابات الكيميائية", "كيمياء — الوحدة 5: الطاقة الكيميائية", "كيمياء — الوحدة 5: الطاقة الكيميائية", "كيمياء — الوحدة 5: الطاقة الكيميائية", "كيمياء — الوحدة 5: الطاقة الكيميائية", "كيمياء — الوحدة 5: الطاقة الكيميائية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "كيمياء — موضوعات إضافية", "علوم الأرض — الوحدة 1: الصخور", "علوم الأرض — الوحدة 1: الصخور", "علوم الأرض — الوحدة 1: الصخور", "علوم الأرض — الوحدة 1: الصخور", "علوم الأرض — الوحدة 2: النجوم", "علوم الأرض — الوحدة 2: النجوم", "علوم الأرض — الوحدة 2: النجوم", "علوم الأرض — الوحدة 2: النجوم", "علوم الأرض — الوحدة 2: النجوم", "علوم الأرض — الوحدة 2: النجوم", "علوم الأرض — الوحدة 3: الأرصاد الجوية", "علوم الأرض — الوحدة 3: الأرصاد الجوية", "علوم الأرض — الوحدة 4: المحيطات", "علوم الأرض — الوحدة 4: المحيطات", "علوم الأرض — الوحدة 4: المحيطات", "علوم الأرض — الوحدة 5: المياه العادمة", "علوم الأرض — الوحدة 5: المياه العادمة", "علوم الأرض — موضوعات إضافية", "علوم الأرض — موضوعات إضافية", "علوم الأرض — موضوعات إضافية", "علوم الأرض — موضوعات إضافية", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "أحياء — الصف الحادي عشر", "فيزياء — الصف الحادي عشر", "فيزياء — الصف الحادي عشر", "فيزياء — الصف الحادي عشر", "فيزياء — الصف الحادي عشر", "فيزياء — الصف الحادي عشر", "فيزياء — الصف الحادي عشر", "كيمياء — الصف الحادي عشر", "كيمياء — الصف الحادي عشر", "كيمياء — الوحدة 1: حالات المادة", "كيمياء — الوحدة 1: حالات المادة", "كيمياء — الوحدة 1: حالات المادة", "كيمياء — الوحدة 1: حالات المادة", "كيمياء — الوحدة 1: حالات المادة", "كيمياء — الوحدة 1: حالات المادة", "كيمياء — الوحدة 2: المحاليل", "كيمياء — الوحدة 2: المحاليل", "كيمياء — الوحدة 2: المحاليل", "كيمياء — الوحدة 2: المحاليل", "كيمياء — الوحدة 3: الاتزان الكيميائي", "كيمياء — الوحدة 3: الاتزان الكيميائي", "كيمياء — الوحدة 3: الاتزان الكيميائي", "كيمياء — الوحدة 3: الاتزان الكيميائي", "كيمياء — الوحدة 3: الاتزان الكيميائي", "كيمياء — الوحدة 3: الاتزان الكيميائي", "كيمياء — الوحدة 4: الحموض والقواعد وتطبيقاتها", "كيمياء — الوحدة 4: الحموض والقواعد وتطبيقاتها", "كيمياء — الوحدة 4: الحموض والقواعد وتطبيقاتها", "كيمياء — الوحدة 4: الحموض والقواعد وتطبيقاتها", "كيمياء — الوحدة 4: الحموض والقواعد وتطبيقاتها", "كيمياء — الوحدة 4: الحموض والقواعد وتطبيقاتها", "كيمياء — الوحدة 5: الكيمياء الحركية", "كيمياء — الوحدة 5: الكيمياء الحركية", "كيمياء — الوحدة 5: الكيمياء الحركية", "كيمياء — الوحدة 6: الكيمياء الكهربائية", "كيمياء — الوحدة 6: الكيمياء الكهربائية", "كيمياء — الوحدة 6: الكيمياء الكهربائية", "كيمياء — الوحدة 7: الكيمياء العضوية", "كيمياء — الوحدة 7: الكيمياء العضوية", "كيمياء — الوحدة 7: الكيمياء العضوية", "كيمياء — الوحدة 7: الكيمياء العضوية", "كيمياء — الوحدة 7: الكيمياء العضوية", "كيمياء — موضوعات إضافية", "علوم الأرض — الوحدة 1: الوقود الأحفوري والبيئة", "علوم الأرض — الوحدة 1: الوقود الأحفوري والبيئة", "علوم الأرض — الوحدة 1: الوقود الأحفوري والبيئة", "علوم الأرض — الوحدة 1: الوقود الأحفوري والبيئة", "علوم الأرض — الوحدة 2: الاستكشاف الجيولوجي", "علوم الأرض — الوحدة 2: الاستكشاف الجيولوجي", "علوم الأرض — الوحدة 2: الاستكشاف الجيولوجي", "علوم الأرض — الوحدة 2: الاستكشاف الجيولوجي", "علوم الأرض — الوحدة 3: التراكيب الجيولوجية", "علوم الأرض — الوحدة 3: التراكيب الجيولوجية", "علوم الأرض — الوحدة 3: التراكيب الجيولوجية", "علوم الأرض — الوحدة 3: التراكيب الجيولوجية", "علوم الأرض — الوحدة 3: التراكيب الجيولوجية", "علوم الأرض — الوحدة 3: التراكيب الجيولوجية", "علوم الأرض — الوحدة 4: الصفائح التكتونية", "علوم الأرض — الوحدة 4: الصفائح التكتونية", "علوم الأرض — الوحدة 4: الصفائح التكتونية", "علوم الأرض — الوحدة 5: المجرات ونشأة الكون", "علوم الأرض — الوحدة 5: المجرات ونشأة الكون", "علوم الأرض — الوحدة 5: المجرات ونشأة الكون", "علوم الأرض — الوحدة 5: المجرات ونشأة الكون", "علوم الأرض — الوحدة 6: أحوال الطقس القاسية", "علوم الأرض — الوحدة 6: أحوال الطقس القاسية", "علوم الأرض — الوحدة 6: أحوال الطقس القاسية", "علوم الأرض — الوحدة 6: أحوال الطقس القاسية", "علوم الأرض — الوحدة 7: تاريخ الأرض", "علوم الأرض — الوحدة 7: تاريخ الأرض", "علوم الأرض — الوحدة 7: تاريخ الأرض", "علوم الأرض — الوحدة 7: تاريخ الأرض", "علوم الأرض — الوحدة 7: تاريخ الأرض", "الفيزياء — الوحدة 1: الزخم الخطي والتصادمات", "الفيزياء — الوحدة 1: الزخم الخطي والتصادمات", "الفيزياء — الوحدة 1: الزخم الخطي والتصادمات", "الفيزياء — الوحدة 1: الزخم الخطي والتصادمات", "الفيزياء — الوحدة 2: الحركة الدورانية", "الفيزياء — الوحدة 2: الحركة الدورانية", "الفيزياء — الوحدة 2: الحركة الدورانية", "الفيزياء — الوحدة 3: الكهرباء السكونية", "الفيزياء — الوحدة 3: الكهرباء السكونية", "الفيزياء — الوحدة 3: الكهرباء السكونية", "الفيزياء — الوحدة 3: الكهرباء السكونية", "الفيزياء — الوحدة 4: التيار الكهربائي", "الفيزياء — الوحدة 4: التيار الكهربائي", "الفيزياء — الوحدة 4: التيار الكهربائي", "الفيزياء — الوحدة 4: التيار الكهربائي", "الفيزياء — الوحدة 4: التيار الكهربائي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 5: المغناطيسية والحث الكهرمغناطيسي", "الفيزياء — الوحدة 6: التيار المتردد والدارات الإلكترونية", "الفيزياء — الوحدة 6: التيار المتردد والدارات الإلكترونية", "الفيزياء — الوحدة 6: التيار المتردد والدارات الإلكترونية", "الفيزياء — الوحدة 6: التيار المتردد والدارات الإلكترونية", "الفيزياء — الوحدة 6: التيار المتردد والدارات الإلكترونية", "الفيزياء — الوحدة 7: الفيزياء الحديثة", "الفيزياء — الوحدة 7: الفيزياء الحديثة", "الفيزياء — الوحدة 7: الفيزياء الحديثة", "الفيزياء — الوحدة 8: الفيزياء النووية", "الفيزياء — الوحدة 8: الفيزياء النووية", "الفيزياء — الوحدة 8: الفيزياء النووية", "الفيزياء — الوحدة 8: الفيزياء النووية", "العلوم الحياتية — الوحدة 1: كيمياء الحياة", "العلوم الحياتية — الوحدة 1: كيمياء الحياة", "العلوم الحياتية — الوحدة 1: كيمياء الحياة", "العلوم الحياتية — الوحدة 1: كيمياء الحياة", "العلوم الحياتية — الوحدة 1: كيمياء الحياة", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 2: دورة الخلية وتصنيع البروتينات", "العلوم الحياتية — الوحدة 3: الوراثة", "العلوم الحياتية — الوحدة 3: الوراثة", "العلوم الحياتية — الوحدة 3: الوراثة", "العلوم الحياتية — الوحدة 3: الوراثة", "العلوم الحياتية — الوحدة 4: التكنولوجيا الحيوية", "العلوم الحياتية — الوحدة 4: التكنولوجيا الحيوية", "العلوم الحياتية — الوحدة 4: التكنولوجيا الحيوية", "العلوم الحياتية — الوحدة 5: التنظيم والاتزان", "العلوم الحياتية — الوحدة 5: التنظيم والاتزان", "العلوم الحياتية — الوحدة 5: التنظيم والاتزان", "العلوم الحياتية — الوحدة 5: التنظيم والاتزان", "العلوم الحياتية — الوحدة 6: الدعامة والحركة", "العلوم الحياتية — الوحدة 6: الدعامة والحركة", "العلوم الحياتية — الوحدة 7: الهضم والنقل وتبادل الغازات", "العلوم الحياتية — الوحدة 7: الهضم والنقل وتبادل الغازات", "العلوم الحياتية — الوحدة 7: الهضم والنقل وتبادل الغازات", "العلوم الحياتية — الوحدة 8: الإخراج والتكاثر", "العلوم الحياتية — الوحدة 8: الإخراج والتكاثر", "العلوم الحياتية — الوحدة 9: المناعة والمضادات الحيوية", "العلوم الحياتية — الوحدة 9: المناعة والمضادات الحيوية", "العلوم الحياتية — الوحدة 9: المناعة والمضادات الحيوية", "أحياء — التوجيهي", "أحياء — التوجيهي", "أحياء — التوجيهي", "أحياء — التوجيهي", "فيزياء — التوجيهي", "فيزياء — التوجيهي", "فيزياء — التوجيهي", "فيزياء — التوجيهي", "فيزياء — التوجيهي", "علوم الأرض — التوجيهي", "الوحدة 3: أماكن عيش الكائنات الحية", "الوحدة 4: الحركة والقوة", "الوحدة 5: علوم الأرض والفضاء", "الوحدة 5: علوم الأرض والفضاء", "الوحدة 5: علوم الأرض والفضاء", "الوحدة 6: المادة في عالمنا", "الوحدة 6: المادة في عالمنا", "الوحدة 2: تفاعل الكائنات الحية في البيئة", "الوحدة 4: جسم الإنسان وصحته", "الوحدة 6: المادة", "الوحدة 2: المادة", "الوحدة 5: الأرض ومكوناتها", "الوحدة 5: الأرض ومكوناتها", "الوحدة 6: سلامة الإنسان وصحته", "الوحدة 6: سلامة الإنسان وصحته", "الوحدة 1: تصنيف الكائنات الحية", "الوحدة 7: حركة الأرض", "الوحدة 4: العناصر والمركبات الكيميائية", "الوحدة 9: علوم الفضاء", "الوحدة 1: الأرض", "الوحدة 7: الضوء", "الوحدة 1: الوراثة والتكاثر", "الوحدة 4: علوم الأرض والبيئة", "الوحدة 5: جسم الإنسان وصحته", "أحياء — الوحدة 1: دراسة الحياة", "فيزياء — الوحدة 1: القياس", "كيمياء — الوحدة 1: بنية الذرة", "علوم الأرض — الوحدة 3: النظام الشمسي", "أحياء — الوحدة 4: العلاقات البيئية في الأنظمة البيئية", "علوم الأرض — الوحدة 4: النفايات الصلبة", "علوم الأرض — الوحدة 1: الصخور", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "أحياء — الوحدة 3: تصنيف الكائنات الحية", "علوم الأرض — الوحدة 5: المياه العادمة", "علوم الأرض — الوحدة 5: المياه العادمة", "فيزياء — الوحدة 6: الحركة الموجية", "العلوم الحياتية — الوحدة 4: التكنولوجيا الحيوية", "الفيزياء — الوحدة 4: التيار الكهربائي", "كيمياء — الوحدة 7: الكيمياء العضوية", "الفيزياء — الوحدة 8: الفيزياء النووية"];
E.length=0;ROWS.forEach(r=>E.push(r));window.YQ_UNITS=UNITS;window.YQ_HIDE=new Set([13, 41, 43, 112, 145, 172, 190, 213, 215, 218, 219, 221, 238, 260, 261, 262, 263, 264, 265, 267, 268, 288, 316, 317, 318, 344, 345, 365, 368, 383, 384, 406, 407, 408, 409, 411, 412, 443, 444, 445, 463, 464, 466, 619, 620, 621, 622, 623, 624]);
const GL=['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر (التوجيهي)'];
const st=document.createElement('style');st.textContent='.yqUnitH{grid-column:1/-1;display:flex;align-items:center;gap:10px;margin:14px 2px 2px;padding:10px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(14,165,233,.14),rgba(99,102,241,.14));border:1px solid rgba(99,102,241,.3);font-weight:800;font-size:15px;color:var(--tx,#0f172a)}.yqUnitH small{font-weight:600;font-size:12px;opacity:.75;margin-right:auto;margin-inline-start:auto}.yqUnitH.x{background:linear-gradient(135deg,rgba(245,158,11,.14),rgba(236,72,153,.12));border-color:rgba(245,158,11,.4)}.yqUT{display:inline-block;margin:2px 0 6px;padding:2px 9px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(99,102,241,.12);color:var(--ac,#4f46e5);border:1px solid rgba(99,102,241,.25)}.yqUT.x{background:rgba(245,158,11,.14);color:#b45309;border-color:rgba(245,158,11,.35)}.yqUT.n{background:rgba(16,185,129,.14);color:#047857;border-color:rgba(16,185,129,.35)}';document.head.appendChild(st);
const isX=u=>/إثرائي|إضافية/.test(u);
function annotate(){const c=document.getElementById('cards');if(!c)return;c.querySelectorAll('.yqUnitH').forEach(h=>h.remove());
 const g=typeof G!=='undefined'?G:0,sb=typeof SB!=='undefined'?SB:'all';
 const list=E.map((e,i)=>i).filter(i=>{const e=E[i];return!window.YQ_HIDE.has(i)&&(!g||e[0]==g||(e[0]==910&&(g==9||g==10)))&&(sb=='all'||e[1]==sb)});
 const cards=[...c.querySelectorAll(':scope>.card')];if(cards.length!==list.length)return;
 const first={},old={},px=u=>u.indexOf(' — ')>0?u.split(' — ')[0]:'';list.forEach((i,j)=>{const u=UNITS[i]||'';if(!(u in first))first[u]=(isX(u)?100000:0)+2*j;if(i<629&&!isX(u))old[u]=1});Object.keys(first).forEach(u=>{if(old[u]||isX(u)||!px(u))return;const same=Object.keys(old).filter(v=>px(v)===px(u)).map(v=>first[v]);if(same.length)first[u]=Math.max.apply(null,same)+1});const done=new Set();cards.forEach((d,j)=>{const i=list[j],u=UNITS[i]||'',e=E[i];d.style.order=g?first[u]:'';d.dataset.sig=e[0]+'|'+e[2];d.dataset.unit=u;
  if(!d.querySelector('.yqUT')){const t=document.createElement('span');t.className='yqUT'+(isX(u)?' x':'')+(String(e[3]).startsWith('c_')?' n':'');t.textContent=(String(e[3]).startsWith('c_')?'✨ ':'')+(g?u.replace(/^[^—]+—\s*/,''):u);const h=d.querySelector('h3');d.insertBefore(t,h||null)}
  if(g&&!done.has(u)){done.add(u);const cnt=list.slice(j).filter(k=>UNITS[k]===u).length;const h=document.createElement('div');h.style.order=first[u];h.dataset.unit=u;h.className='yqUnitH'+(isX(u)?' x':'');h.innerHTML='<span>'+(isX(u)?'🌟':'📘')+'</span><span></span><small></small>';h.children[1].textContent=u;h.children[2].textContent=cnt+(cnt>10?' تجربة':cnt>2?' تجارب':cnt==2?' تجربتان':' تجربة');c.insertBefore(h,d)}});fixCount();setTimeout(fixCount,40);setTimeout(fixCount,350);}
function fixCount(){const c=document.getElementById('cards');if(!c)return;const q=((document.getElementById('labSearch')||{}).value||'').trim();let hs=[...c.children],vis=0;const by={};hs.forEach(x=>{if(x.classList.contains('card')&&!x.hidden){vis++;by[x.dataset.unit]=(by[x.dataset.unit]||0)+1}});hs.forEach(x=>{if(x.classList.contains('yqUnitH'))x.hidden=!by[x.dataset.unit]});const ct=document.getElementById('resultCount');const tot=c.querySelectorAll(':scope>.card').length;if(ct)ct.textContent=q?'نتائج البحث: '+vis:(tot===E.length-window.YQ_HIDE.size?(window.YQ_LANG==='en'?tot+' by grade + '+(window.YQ_FUN_N||27)+' in the Lab of Wonder = '+(tot+(window.YQ_FUN_N||27)):tot+' تجربة ضمن الصفوف + '+(window.YQ_FUN_N||27)+' في مختبر الدهشة = '+(tot+(window.YQ_FUN_N||27))):tot+' تجربة ضمن الاختيار الحالي')}
const sx=document.getElementById('labSearch');if(sx)sx.addEventListener('input',()=>setTimeout(fixCount,0));const cs=document.getElementById('clearSearch');if(cs)cs.addEventListener('click',()=>setTimeout(fixCount,0));
const m1=window.mk;window.mk=function(){const r=m1.apply(this,arguments);try{annotate()}catch(e){}return r};
try{window.mk()}catch(e){}
let tm=0;const ob=new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{const c=document.getElementById('cards');if(c&&c.querySelector(':scope>.card')&&!c.querySelector('.yqUT'))annotate()},120)});ob.observe(document.getElementById('cards')||document.body,{childList:true});
/* ===== تسمية القوائم ونبذة الأستاذ ===== */
const TEACH='نبذة عن الاستاذ يوسف القاق مصمم الموقع';
function fixTabs(){document.querySelectorAll('#tabs button, #tabs .chip, nav button').forEach(b=>{const t=b.textContent||'';if(/يوسف القاق/.test(t)&&t.indexOf(TEACH)<0){b.textContent='👨‍🏫 '+TEACH;b.setAttribute('aria-label',TEACH);b.title=TEACH}else if(/امتحانات التوجيهي/.test(t)&&!/كيمياء/.test(t)){b.textContent='🎓 امتحانات كيمياء التوجيهي';b.setAttribute('aria-label','امتحانات كيمياء التوجيهي')}})}
const ABOUT="<p class=\"lead\">الأستاذ يوسف القاق ، خبير العلوم لجميع الصفوف ومدرس مادة الكيمياء لطلاب التوجيهي على موقع حصص أونلاين<\/p>\n<p>صمّم الأستاذ يوسف القاق «المختبر الافتراضي للعلوم» ليكون بيتًا علميًا رقميًا لطلبة المنهاج الأردني من الصف الأول حتى التوجيهي؛ مختبرًا مفتوحًا في كل وقت، آمنًا، ولا يحتاج إلى مواد أو أدوات، يرى فيه الطالب ما لا تراه العين في المختبر المدرسي: الذرة من الداخل، وحركة الجسيمات، وانتقال الإلكترونات، وتغيّر موضع الاتزان لحظة بلحظة.<\/p>\n<p>وراء كل تجربة في هذا الموقع ساعات طويلة من العمل: قراءة دروس الكتاب المدرسي ونشاطاته صفحةً صفحة، ثم تحويل كل نشاط إلى محاكاة تفاعلية تحاكي الواقع بقوانينه العلمية الحقيقية، بأرقام ووحدات دقيقة، ورسوم واقعية، ومتغيرات يتحكم بها الطالب بنفسه ليكتشف العلاقة ويستنتج القانون بدل أن يحفظه.<\/p>\n<ul>\n<li>🧪 تجارب مرتّبة حسب الصفوف والوحدات كما وردت في كتب العلوم والأحياء والفيزياء والكيمياء وعلوم الأرض.<\/li>\n<li>🔥 محاكيات بالواقع الافتراضي للظواهر الخطرة أو المكلفة، مثل تفاعلات الفلزات النشطة واشتعال الهيدروجين، دون أي خطر على الطالب.<\/li>\n<li>⚛️ نماذج ثلاثية الأبعاد للذرة والروابط والجزيئات، ومساعد علمي ذكي يشرح كل تجربة.<\/li>\n<li>📝 بنك أسئلة واختبارات لكل تجربة، وامتحانات كيمياء التوجيهي الإلكترونية، وألعاب تعليمية متعددة المراحل تجعل التعلم أمتع.<\/li>\n<\/ul>\n<p>والموقع مشروع حيّ يتطور باستمرار؛ يُحدَّث مع كل تعديل يطرأ على المناهج الأردنية، ومع كل جديد في تقنيات التعليم والمحاكاة، ليبقى الطالب والمعلم في قلب التطور العلمي والتكنولوجي، ولتبقى العلوم مادة ممتعة يحبها الطالب ويتفوق فيها بثقة وإتقان.<\/p>\n<p class=\"yq-soc-t\">📲 تابع الأستاذ يوسف القاق على وسائل التواصل<\/p><div class=\"yq-soc\" aria-label=\"حسابات الأستاذ يوسف القاق على وسائل التواصل\"><a href=\"https://www.facebook.com/CHEMISTRYyousefalqaq\" target=\"_blank\" rel=\"noopener\" style=\"--sc:#1877f2\" aria-label=\"فيسبوك — الأستاذ يوسف القاق\" title=\"فيسبوك\"><span class=\"ic\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"#fff\" aria-hidden=\"true\"><path d=\"M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.7-.6z\"/><\/svg><\/span><b>فيسبوك<\/b><\/a><a href=\"https://www.instagram.com/yousef_alqaq\" target=\"_blank\" rel=\"noopener\" style=\"--sc:linear-gradient(45deg,#f58529,#dd2a7b,#8134af,#515bd4)\" aria-label=\"إنستغرام — الأستاذ يوسف القاق\" title=\"إنستغرام\"><span class=\"ic\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"#fff\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><circle cx=\"17.5\" cy=\"6.5\" r=\"1.3\"/><\/svg><\/span><b>إنستغرام<\/b><\/a><a href=\"https://www.youtube.com/@yousefalqaq\" target=\"_blank\" rel=\"noopener\" style=\"--sc:#ff0000\" aria-label=\"يوتيوب — الأستاذ يوسف القاق\" title=\"يوتيوب\"><span class=\"ic\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"#fff\" aria-hidden=\"true\"><path d=\"M22 8.2c-.2-1.6-1-2.6-2.6-2.8C17 5 12 5 12 5s-5 0-7.4.4C3 5.6 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.6 2.6 2.8C7 19 12 19 12 19s5 0 7.4-.4c1.6-.2 2.4-1.2 2.6-2.8.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8zM10 15V9l5.2 3z\"/><\/svg><\/span><b>يوتيوب<\/b><\/a><a href=\"https://www.snapchat.com/add/yusef_alqaq\" target=\"_blank\" rel=\"noopener\" style=\"--sc:#fffc00\" aria-label=\"سناب شات — الأستاذ يوسف القاق\" title=\"سناب شات\"><span class=\"ic\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"#fff\" aria-hidden=\"true\"><path fill=\"#111\" d=\"M12 3c2.8 0 4.6 2.1 4.6 4.8v2.1c.5.2 1.1-.3 1.6 0 .5.4-.2 1-1.1 1.4-.3.1-.4.4-.3.7.6 1.4 1.8 2.6 3.2 3 .4.1.3.6-.1.8-.6.3-1.4.3-1.7.6-.2.3-.1.9-.5 1-.6.2-1.4-.2-2.3.2-.9.4-1.6 1.6-3.4 1.6s-2.5-1.2-3.4-1.6c-.9-.4-1.7 0-2.3-.2-.4-.1-.3-.7-.5-1-.3-.3-1.1-.3-1.7-.6-.4-.2-.5-.7-.1-.8 1.4-.4 2.6-1.6 3.2-3 .1-.3 0-.6-.3-.7-.9-.4-1.6-1-1.1-1.4.5-.3 1.1.2 1.6 0V7.8C7.4 5.1 9.2 3 12 3z\"/><\/svg><\/span><b>سناب شات<\/b><\/a><a class=\"all\" href=\"https://linktr.ee/yousef_alqaq\" target=\"_blank\" rel=\"noopener\" title=\"جميع الروابط\"><span class=\"ic\">🔗<\/span><b>جميع الروابط<\/b><\/a><\/div><p class=\"sig\">— الأستاذ يوسف القاق<\/p>\n";
function fixAbout(){const ab=document.getElementById('ab');if(!ab)return;const p=ab.querySelector('.panel');if(!p||p.dataset.yqAbout==='2')return;
 const old=[...p.querySelectorAll(':scope>p')].find(x=>/يوسف القاق|معلم مادة الكيمياء/.test(x.textContent));const tag=p.querySelector(':scope>span.tag');if(tag)tag.textContent='خبير العلوم لجميع الصفوف · مدرّس الكيمياء لطلاب التوجيهي على موقع حصص أونلاين';
 const h2=p.querySelector(':scope>h2');const box=document.createElement('div');box.className='yqAbout';box.innerHTML=ABOUT;
 if(old)old.replaceWith(box);else if(h2)h2.after(box);else p.prepend(box);
 const chips=p.querySelectorAll('.chips .tag');chips.forEach(t=>{if(/تجربة تفاعلية/.test(t.textContent))t.textContent='🧪 '+(E.length-window.YQ_HIDE.size+27)+' تجربة تفاعلية';if(/لعبة/.test(t.textContent))t.textContent='🎮 31 لعبة تفاعلية'});
 p.dataset.yqAbout='2'}
function fixAll(){try{fixTabs();fixAbout()}catch(e){}}
fixAll();[300,900,1600,3000].forEach(t=>setTimeout(fixAll,t));
let tm2=0;new MutationObserver(()=>{clearTimeout(tm2);tm2=setTimeout(fixAll,80)}).observe(document.body,{childList:true,subtree:true,characterData:true});
const st2=document.createElement('style');st2.textContent='.yqAbout{max-width:760px;margin:14px auto;text-align:start;line-height:2.05;font-size:15px}.yqAbout .lead{font-size:17px;font-weight:800;text-align:center;color:var(--ac,#0b5cad);margin:0 0 10px}.yqAbout p{margin:8px 0}.yqAbout ul{margin:8px 0;padding-right:22px;padding-inline-start:22px}.yqAbout li{margin:4px 0}.yqAbout .sig{text-align:center;font-weight:700;margin-top:12px;color:var(--ac2,#0ea5e9)}';document.head.appendChild(st2);
})();
