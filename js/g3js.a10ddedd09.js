
(function(){
if(typeof arcHead!=='function'||typeof ARC==='undefined')return;
const $=id=>document.getElementById(id),GN=['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
const GK='yq_grade_v1';let GS={g:0,free:false};try{Object.assign(GS,JSON.parse(localStorage.getItem(GK)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(GK,JSON.stringify(GS))}catch(e){}};
const snd=(f,d,t,v)=>{try{tone(f,d,t,v)}catch(e){}},win_=w=>{try{fin(w)}catch(e){}},star=(k,s)=>{try{saveStar(k,s)}catch(e){}},SNs=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const chip=()=>`<button type="button" class="g3chip" data-g3chg>${GS.free?'بدون أسئلة':'الصف '+GN[GS.g]} · تغيير</button>`;
/* بنك أسئلة حسب الصف من تجارب الصف نفسه */
const POOL={},BAG={};
function pool(g){if(POOL[g])return POOL[g];const out=[],seen=new Set();try{(window.E||E).forEach(e=>{if(e[0]!==g)return;let b=[];try{b=window.__yqBank?window.__yqBank(e):[]}catch(x){}b.forEach(q=>{if(q&&q.q&&q.o&&q.o.length>1&&!seen.has(q.q)){seen.add(q.q);out.push(q)}})})}catch(x){}return POOL[g]=out}
function nextQ(){const P=pool(GS.g);if(P.length<4){try{return QB()}catch(e){return{q:'ما الحالة الفيزيائية للماء عند 25 °C؟',o:['سائلة','صلبة','غازية'],a:0}}}let b=BAG[GS.g];if(!b||!b.length){b=BAG[GS.g]=P.map((_,i)=>i).sort(()=>Math.random()-.5)}return P[b.pop()]}
function ask(box,cb){const x=nextQ(),ord=x.o.map((t,i)=>({t,i})).sort(()=>Math.random()-.5);box.innerHTML=`<div class="g3q"><span class="tag">سؤال الصف ${GN[GS.g]}</span><h4></h4><div class="ops"></div></div>`;box.querySelector('h4').textContent=x.q;const ops=box.querySelector('.ops');ord.forEach(o=>{const b=document.createElement('button');b.className='op';b.type='button';b.textContent=o.t;b.onclick=()=>{const ok=o.i===x.a;ops.querySelectorAll('.op').forEach((c,k)=>{c.disabled=true;if(ord[k].i===x.a)c.classList.add('ok')});if(!ok)b.classList.add('no');snd(ok?880:150,.15,ok?'sine':'sawtooth',.08);window.YQV&&YQV.play(ok?'good':'bad');setTimeout(()=>cb(ok),ok?550:1100)};ops.appendChild(b)})}
/* بوابة اختيار الصف */
function gate(title,start){const b=arcHead(title);b.innerHTML=`<div class="g3gate"><h4>في أي صف أنت؟</h4><p>تُختار الأسئلة من تجارب صفك لتناسب مستواك، أو العب مباشرة دون أسئلة.</p><div class="g3grades">${GN.slice(1).map((n,i)=>`<button type="button" data-g="${i+1}" class="${!GS.free&&GS.g===i+1?'on':''}">الصف ${n}</button>`).join('')}</div><button type="button" class="g3free">العب مباشرة بدون أسئلة ▶</button></div>`;
 b.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{GS={g:+x.dataset.g,free:false};save();snd(660,.08,'square',.05);start()});b.querySelector('.g3free').onclick=()=>{GS.free=true;save();snd(660,.08,'square',.05);start()}}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-g3chg]');if(c&&c._g){c._g()}},true);
function head(title,again){window.YQV&&YQV.play('start');const b=arcHead(title+' '+chip());const c=document.querySelector('#arc [data-g3chg]');if(c)c._g=()=>gate(title,again);return b}
function canvas(b,w,h){const c=document.createElement('canvas');c.className='g3cv';b.appendChild(c);const x=fitArcCanvas(c,w,h);c.style.aspectRatio=w+'/'+h;return [c,x]}
function endBox(box,won,msg,again,next){window.YQV&&YQV.play(won?'win':'lose');box.innerHTML=`<div class="g3end"><h3>${won?'🏆 ':'😢 '}${msg}</h3><button class="btn" type="button" data-a="again">العب مجددًا</button>${next?'<button class="btn g" type="button" data-a="next">المرحلة التالية ➜</button>':''}</div>`;box.querySelector('[data-a=again]').onclick=again;if(next)box.querySelector('[data-a=next]').onclick=next;win_(won)}
const shadeC=(hex,a)=>{let h=hex.replace('#','');const n=parseInt(h,16);let r=n>>16&255,g=n>>8&255,b=n&255;if(a>=0){r+=(255-r)*a;g+=(255-g)*a;b+=(255-b)*a}else{r*=1+a;g*=1+a;b*=1+a}return`rgb(${r|0},${g|0},${b|0})`};
function ball(x,X,Y,r,c){const g=x.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);g.addColorStop(0,'#fff');g.addColorStop(.25,shadeC(c,.25));g.addColorStop(.7,c);g.addColorStop(1,shadeC(c,-.55));x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}
function quad(x,p,f,s){x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.closePath();if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.stroke()}}

/* ======================= 1) إكس أو ثلاثي الأبعاد ======================= */
function xoGame(){const T='❌⭕ إكس أو العلمي';const b=head(T,xoGame);let B=Array(9).fill(''),ov=0,busy=0,rows=0,era=GS.free?1:0,erasing=0,round=1;const sc={X:0,O:0};
 b.insertAdjacentHTML('beforeend',`<div class="x3score"><span style="color:#0284c7">أنت X</span><span style="color:#e11d48">الحاسوب O</span></div><div class="x3wrap"><div class="x3board" id="x3b"></div></div><div class="g3pad"><button type="button" id="xEr">🧽 الممحاة (0)</button></div><div id="xq"></div>`);
 const erBtn=()=>{const e=$('xEr');if(!e)return;e.textContent=(erasing?'اختر علامة O لمسحها':'🧽 الممحاة ('+era+')');e.disabled=!era||ov};$('xEr').onclick=()=>{if(!era||ov||busy||B.indexOf('O')<0)return;erasing=!erasing;erBtn();dr()};
 const W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],win=p=>W.find(w=>w.every(i=>B[i]===p));
 const dr=wl=>{const g=$('x3b');g.innerHTML=B.map((v,i)=>`<button type="button" data-i="${i}" class="${v} ${wl&&wl.includes(i)?'win':''}" ${(v&&!(erasing&&v==='O'))||ov||busy?'disabled':''} aria-label="خانة ${i+1}">${v}</button>`).join('');g.querySelectorAll('button').forEach(bt=>bt.onclick=()=>pick(+bt.dataset.i))};
 const smart=GS.free?.8:GS.g<=3?.35:GS.g<=6?.6:.85;
 const ai=()=>{const e=B.map((v,i)=>v?-1:i).filter(i=>i>=0);let m=null;if(Math.random()<smart){for(const p of['O','X']){for(const i of e){B[i]=p;const w=win(p);B[i]='';if(w){m=i;break}}if(m!==null)break}if(m===null&&!B[4])m=4}if(m===null)m=e[Math.floor(Math.random()*e.length)];B[m]='O';snd(300,.1,'triangle',.06)};
 const score=()=>{const e=b.querySelector('.x3score');if(e)e.innerHTML='<span style="color:#0284c7">أنت X: '+sc.X+'</span><span>الجولة '+Math.min(round,3)+'/3</span><span style="color:#e11d48">الحاسوب O: '+sc.O+'</span>'};
 const ck=()=>{const wx=win('X'),wo=win('O');if(wx||wo||B.every(v=>v)){ov=1;dr(wx||wo);if(wx){sc.X++;window.YQP&&YQP.good('فزت بالجولة')}else if(wo){sc.O++;window.YQP&&YQP.bad('جولة للحاسوب')}score();erBtn();const done=sc.X>=2||sc.O>=2||round>=3;if(done){const w=sc.X>sc.O;endBox($('xq'),w,w?'فزت بالمباراة '+sc.X+' - '+sc.O:sc.X<sc.O?'فاز الحاسوب '+sc.O+' - '+sc.X:'تعادلتما',xoGame)}else{$('xq').innerHTML='<p style="text-align:center"><button class="btn g" type="button" id="xNx">الجولة التالية ➜</button></p>';$('xNx').onclick=()=>{round++;B=Array(9).fill('');ov=0;busy=0;erasing=0;score();erBtn();dr();$('xq').innerHTML='<p style="text-align:center">دورك: اختر خانة</p>'}}return 1}return 0};
 const after=()=>{if(ck())return;setTimeout(()=>{ai();busy=0;if(ck())return;dr();$('xq').innerHTML='<p style="text-align:center">دورك: اختر خانة</p>'},350)};
 const pick=i=>{if(erasing&&B[i]==='O'&&!ov&&!busy){B[i]='';era--;erasing=0;window.YQP&&YQP.power('🧽 مُسحت');erBtn();dr();return}if(B[i]||ov||busy)return;erasing=0;busy=1;dr();if(GS.free){B[i]='X';snd(700,.08,'square',.05);dr();after();return}ask($('xq'),ok=>{if(ok){if(++rows===2){rows=0;era++;window.YQP&&YQP.power('🧽 ربحت ممحاة')}erBtn()}else rows=0;if(ok){B[i]='X';dr()}else $('xq').innerHTML='<p style="text-align:center">❌ إجابة خاطئة: خسرت دورك</p>';after()})};
 score();erBtn();dr();$('xq').innerHTML='<p style="text-align:center">'+(GS.free?'اختر خانة لتضع علامتك':'اختر خانة ثم أجب عن السؤال لتضع علامتك')+'</p>'}

/* ======================= 3) سباق الأبطال ثلاثي الأبعاد ======================= */
function raceGame(lv){lv=lv||1;const T='🏎️ سباق الأبطال — المرحلة '+lv+'/3';const b=head(T,()=>raceGame(lv));const Wc=720,Hc=405,[c,x]=canvas(b,Wc,Hc);b.insertAdjacentHTML('beforeend','<div class="g3pad"><button type="button" id="rL">◀ يسار</button><button type="button" id="rN" disabled>⚡ نيترو</button><button type="button" id="rR">يمين ▶</button></div><div id="rq"></div>');
 const LEN=520,P={l:1,p:0,lx:1,c:'#ef4444'},A=[{l:0,p:2,c:'#3b82f6',s:13+lv*2},{l:2,p:4,c:'#22c55e',s:12+lv*2}];if(lv>1)A.push({l:3,p:1,c:'#eab308',s:12+lv*2});
 let bst=0,dn=0,tt=0,last=performance.now(),fl=0,sw=null,cd=3,cdN=4,ni=0,near=0;const nC=6+lv*3,cones=Array.from({length:nC},(_,i)=>({l:Math.floor(Math.random()*4),p:40+i*(LEN-80)/nC})),pads=Array.from({length:GS.free?9:5},(_,i)=>({l:Math.floor(Math.random()*4),p:30+i*(LEN-60)/(GS.free?9:5)}));
 const nitro=()=>{if(dn||cd>0||ni<100)return;ni=0;bst=3.6;window.YQP&&YQP.power('⚡ نيترو!')};$('rN').onclick=nitro;const eN=Array.from({length:14},(_,i)=>({l:Math.floor(Math.random()*4),p:55+i*(LEN-110)/14}));
 const mv=d=>{if(!dn){P.l=Math.max(0,Math.min(3,P.l+d));snd(500,.04,'square',.03)}};$('rL').onclick=()=>mv(-1);$('rR').onclick=()=>mv(1);
 const key=e=>{if(!document.body.contains(c)){removeEventListener('keydown',key);return}if(e.key==='ArrowLeft'){e.preventDefault();mv(-1)}if(e.key==='ArrowRight'){e.preventDefault();mv(1)}if(e.key==='ArrowUp'||e.code==='Space'){e.preventDefault();nitro()}if(e.key==='ArrowDown')e.preventDefault()};addEventListener('keydown',key);
 c.addEventListener('pointerdown',e=>{sw=e.clientX});c.addEventListener('pointerup',e=>{if(sw==null)return;const d=e.clientX-sw;if(Math.abs(d)>25)mv(d>0?1:-1);else{const r=c.getBoundingClientRect();mv(e.clientX-r.left<r.width/2?-1:1)}sw=null});
 function nq(){if(GS.free||dn)return;ask($('rq'),ok=>{if(dn)return;if(ok){bst=2.4;snd(1000,.1,'square',.05)}else bst=-1.2;setTimeout(nq,250)})}nq();
 const HY=150,F=330,camH=1.25,LW=1;
 const proj=(lx,z)=>{const k=F/Math.max(.3,z);return[Wc/2+(lx-(P.lx+.5))*LW*k*.62,HY+camH*k*.62,k]};
 function car3(X,Y,s,col,me){const w=70*s,h=36*s;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(X,Y+2*s,w*.62,10*s,0,0,7);x.fill();x.fillStyle='#111827';[[-w*.5,-4*s],[w*.5-12*s,-4*s]].forEach(q=>{x.beginPath();x.roundRect(X+q[0],Y+q[1],12*s,14*s,3*s);x.fill()});
  const g=x.createLinearGradient(X-w/2,0,X+w/2,0);g.addColorStop(0,shadeC(col,-.5));g.addColorStop(.5,shadeC(col,.15));g.addColorStop(1,shadeC(col,-.5));x.fillStyle=g;x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X-w*.44,Y-h*.55);x.lineTo(X+w*.44,Y-h*.55);x.lineTo(X+w/2,Y);x.closePath();x.fill();
  const g2=x.createLinearGradient(0,Y-h,0,Y-h*.5);g2.addColorStop(0,shadeC(col,.2));g2.addColorStop(1,shadeC(col,-.3));x.fillStyle=g2;x.beginPath();x.moveTo(X-w*.36,Y-h*.55);x.lineTo(X-w*.25,Y-h);x.lineTo(X+w*.25,Y-h);x.lineTo(X+w*.36,Y-h*.55);x.closePath();x.fill();
  x.fillStyle='rgba(125,211,252,.75)';x.beginPath();x.moveTo(X-w*.3,Y-h*.6);x.lineTo(X-w*.22,Y-h*.93);x.lineTo(X+w*.22,Y-h*.93);x.lineTo(X+w*.3,Y-h*.6);x.closePath();x.fill();
  x.fillStyle=me&&bst<0?'#ff2d2d':'#b91c1c';x.fillRect(X-w*.44,Y-h*.4,w*.18,h*.14);x.fillRect(X+w*.26,Y-h*.4,w*.18,h*.14);x.fillStyle='#0f172a';x.fillRect(X-w*.12,Y-h*.38,w*.24,h*.18);
  if(me&&bst>.3){x.fillStyle='#fde047';x.beginPath();x.moveTo(X-8*s,Y);x.lineTo(X,Y+14*s+Math.random()*14*s);x.lineTo(X+8*s,Y);x.fill()}}
 function cone3(X,Y,s){x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(X,Y,16*s,5*s,0,0,7);x.fill();x.fillStyle='#c2410c';x.fillRect(X-15*s,Y-4*s,30*s,5*s);const g=x.createLinearGradient(X-10*s,0,X+10*s,0);g.addColorStop(0,'#9a3412');g.addColorStop(.5,'#fb923c');g.addColorStop(1,'#9a3412');x.fillStyle=g;x.beginPath();x.moveTo(X,Y-34*s);x.lineTo(X-11*s,Y-4*s);x.lineTo(X+11*s,Y-4*s);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(X-6*s,Y-20*s,12*s,5*s)}
 function L(t){if(!document.body.contains(c)){removeEventListener('keydown',key);return}const dt=Math.min(.05,(t-last)/1000);last=t;
  if(cd>0){cd-=dt;const k=Math.ceil(cd);if(k!==cdN){cdN=k;window.YQP&&(k>0?(YQP.say(String(k)),YQP.sfx('tick')):YQP.power('انطلق!'))}}if(!dn&&cd<=0){tt+=dt;bst*=Math.pow(.62,dt);P.p+=(15+bst*7)*dt*1.6;P.lx+=(P.l-P.lx)*Math.min(1,dt*10);A.forEach(a=>{a.s=Math.max(10,Math.min(18+lv*2,a.s+(Math.random()-.5)*8*dt));a.p+=a.s*dt*1.25;const ahead=cones.find(o=>o.l===a.l&&o.p>a.p&&o.p-a.p<6);if(ahead&&Math.random()<dt*3)a.l=Math.max(0,Math.min(3,a.l+(Math.random()<.5?-1:1)))});
   cones.forEach(o=>{if(o.l===P.l&&Math.abs(o.p-P.p-.5)<1.1&&!o.h){o.h=1;bst=-1.6;fl=.45;near=0;snd(120,.25,'sawtooth',.08);window.YQP&&YQP.shake()}else if(!o.h&&!o.n&&Math.abs(o.l-P.l)===1&&o.p<P.p+.5){o.n=1;near++;ni=Math.min(100,ni+8);window.YQP&&YQP.say('تجاوز قريب'+(near>1?' ×'+near:''))}});eN.forEach(o=>{if(!o.h&&o.l===P.l&&Math.abs(o.p-P.p-.5)<1.3){o.h=1;ni=Math.min(100,ni+25);snd(1400,.08,'sine',.07);if(ni>=100)window.YQP&&YQP.say('⚡ النيترو جاهز')}});pads.forEach(o=>{if(o.l===P.l&&Math.abs(o.p-P.p-.5)<1.1&&!o.h){o.h=1;bst=Math.max(bst,2.2);snd(1200,.12,'square',.05)}});fl=Math.max(0,fl-dt);
   const w=[P,...A].find(q=>q.p>=LEN);if(w){dn=1;const win=w===P,s=win?(tt<30?3:tt<40?2:1):0;if(win)star('race'+lv,s);removeEventListener('keydown',key);endBox($('rq'),win,win?'فزت بالسباق! '+SNs(s):'سبقك منافس',()=>raceGame(lv),win&&lv<3?()=>raceGame(lv+1):null)}}
  /* السماء والجبال */const sk=x.createLinearGradient(0,0,0,HY);sk.addColorStop(0,'#0ea5e9');sk.addColorStop(1,'#bae6fd');x.fillStyle=sk;x.fillRect(0,0,Wc,HY+2);const sun=x.createRadialGradient(560,60,4,560,60,70);sun.addColorStop(0,'rgba(255,250,220,1)');sun.addColorStop(1,'rgba(255,250,220,0)');x.fillStyle=sun;x.fillRect(480,0,160,140);
  [['#64748b',.15,70],['#475569',.3,46]].forEach(([col,par,hh])=>{x.fillStyle=col;x.beginPath();x.moveTo(0,HY);for(let i=0;i<=24;i++){const xx=i*Wc/24,ph=(i*1.7+P.lx*par*3);x.lineTo(xx,HY-hh*(.45+.55*Math.abs(Math.sin(ph))))}x.lineTo(Wc,HY);x.fill()});
  x.fillStyle='#166534';x.fillRect(0,HY,Wc,Hc-HY);
  /* الطريق: شرائح من البعيد إلى القريب */const seg=1.2;for(let z=60;z>.6;z-=seg){const z2=z-seg,a=proj(-.0,z),b2=proj(-.0,z2),n=Math.floor((z+P.p)/seg);const L0=proj(-.15,z),R0=proj(4.15,z),L1=proj(-.15,z2),R1=proj(4.15,z2);
   x.fillStyle=n%2?'#15803d':'#16a34a';x.fillRect(0,L0[1],Wc,L1[1]-L0[1]+1);
   quad(x,[[L0[0]-14*L0[2]/60,L0[1]],[R0[0]+14*L0[2]/60,R0[1]],[R1[0]+14*L1[2]/60,R1[1]],[L1[0]-14*L1[2]/60,L1[1]]],n%2?'#dc2626':'#f8fafc');quad(x,[L0,R0,R1,L1],n%2?'#3f4654':'#454c5b');
   if(n%2)for(let l=1;l<4;l++){const q0=proj(l,z),q1=proj(l,z2);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=Math.min(5,Math.max(1,3*q1[2]/60));x.beginPath();x.moveTo(q0[0],q0[1]);x.lineTo(q1[0],q1[1]);x.stroke()}}
  /* خط النهاية */const fz=LEN-P.p+.3;if(fz>.6&&fz<60){for(let i=0;i<8;i++){const a=proj(i/2,fz),b2=proj((i+1)/2,fz),a2=proj(i/2,fz-.6),b3=proj((i+1)/2,fz-.6);quad(x,[a,b2,b3,a2],i%2?'#111':'#fff')}}
  /* الأجسام مرتبة حسب العمق */const obj=[];cones.forEach(o=>{if(!o.h)obj.push({z:o.p-P.p+3.2,t:'c',o})});pads.forEach(o=>{if(!o.h)obj.push({z:o.p-P.p+3.2,t:'p',o})});A.forEach(a=>obj.push({z:a.p-P.p+3.2,t:'a',o:a}));eN.forEach(o=>{if(!o.h)obj.push({z:o.p-P.p+3.2,t:'e',o})});$('rN')&&($('rN').disabled=ni<100);
  obj.filter(q=>q.z>.9&&q.z<60).sort((a,b)=>b.z-a.z).forEach(q=>{const pr=proj(q.o.l+.5,q.z),s=pr[2]/F*2.2;if(q.t==='c')cone3(pr[0],pr[1],s*1.1);else if(q.t==='e'){const r=Math.max(3,13*s),yy=pr[1]-r*1.6;ball(x,pr[0],yy,r,'#eab308');x.fillStyle='#111827';x.font='900 '+Math.max(8,r)+'px Cairo';x.textAlign='center';x.textBaseline='middle';x.fillText('e⁻',pr[0],yy)}else if(q.t==='p'){for(let k=0;k<3;k++){const p0=proj(q.o.l+.15,q.z-k*.45),p1=proj(q.o.l+.5,q.z-k*.45-.35),p2=proj(q.o.l+.85,q.z-k*.45);x.strokeStyle='#facc15';x.lineWidth=Math.max(1.5,5*s);x.beginPath();x.moveTo(p0[0],p0[1]);x.lineTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.stroke()}}else car3(pr[0],pr[1],s,q.o.c)});
  const me=proj(P.lx+.5,2.6);car3(me[0],me[1],me[2]/F*2.6,P.c,1);if(fl>0){x.fillStyle='rgba(239,68,68,'+fl*.6+')';x.fillRect(0,0,Wc,Hc)}
  /* لوحة المعلومات */const rank=1+A.filter(a=>a.p>P.p).length;x.fillStyle='rgba(2,6,23,.7)';x.beginPath();x.roundRect(12,12,250,64,14);x.fill();x.textAlign='right';x.textBaseline='middle';x.fillStyle='#fde047';x.font='900 22px Cairo';x.fillText('المركز '+rank+'/'+(A.length+1),250,34);x.fillStyle='#cbd5e1';x.font='700 12px Cairo';x.fillText('الزمن '+tt.toFixed(1)+' s · السرعة '+Math.round((15+bst*7)*8)+' km/h',250,58);
  x.fillStyle='rgba(2,6,23,.7)';x.beginPath();x.roundRect(12,80,150,14,7);x.fill();x.fillStyle=ni>=100?'#facc15':'#38bdf8';x.beginPath();x.roundRect(14,82,Math.max(1,146*ni/100),10,5);x.fill();x.fillStyle='rgba(2,6,23,.7)';x.beginPath();x.roundRect(Wc-230,16,214,16,8);x.fill();[...A,P].forEach(q=>{x.fillStyle=q.c;x.beginPath();x.arc(Wc-222+Math.min(1,q.p/LEN)*198,24,q===P?7:5,0,7);x.fill()});x.fillStyle='#fff';x.font='700 11px Cairo';x.fillText('🏁',Wc-12,24);
  requestAnimationFrame(L)}
 requestAnimationFrame(L)}

/* ======================= 4) مغامرات العالِم الصغير ثلاثي الأبعاد ======================= */
function runGame(lv){lv=lv||1;const DIST=[150,250,350][lv-1],T='🍄 مغامرات العالِم الصغير — المرحلة '+lv+'/3';const b=head(T,()=>runGame(lv));const Wc=720,Hc=360,[c,x]=canvas(b,Wc,Hc);b.insertAdjacentHTML('beforeend','<div class="g3pad"><button type="button" id="nJ">⬆ اقفز</button></div><div id="rnq"></div>');
 let y=0,vy=0,lives=3,co=0,dist=0,ob=[],en=[],cn=[],pz=0,ov=0,sh=0,last=performance.now(),spd=200+lv*30,tm=0,sc=0,run=0,air=0,chain=0,buf=0;const GY=280,PX=110;
 const jump=()=>{if(pz||ov)return;if(y===0){vy=560;air=0;snd(600,.08,'square',.05)}else if(air<1){air++;vy=470;snd(820,.08,'square',.05)}else buf=.12};$('nJ').onclick=jump;c.addEventListener('pointerdown',jump);const key=e=>{if(!document.body.contains(c)){removeEventListener('keydown',key);return}if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();jump()}};addEventListener('keydown',key);
 const end=w=>{ov=1;removeEventListener('keydown',key);const s=w?Math.min(3,lives):0;if(w)star('run'+lv,s);endBox($('rnq'),w,w?'وصلت إلى المختبر! '+SNs(s):'انتهت المحاولة · المسافة '+Math.floor(dist)+' m',()=>runGame(lv),w&&lv<3?()=>runGame(lv+1):null)},hit=()=>{if(sh>0)return;lives--;sh=1.3;snd(120,.3,'sawtooth',.08);if(lives<=0)end(0)};
 function crate(X,Y,w,h){const dx=w*.28,dy=-w*.2;quad(x,[[X,Y-h],[X+w,Y-h],[X+w+dx,Y-h+dy],[X+dx,Y-h+dy]],'#d9a066');quad(x,[[X+w,Y],[X+w+dx,Y+dy],[X+w+dx,Y-h+dy],[X+w,Y-h]],'#8b5a2b');const g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#b7793f');g.addColorStop(1,'#a0662f');x.fillStyle=g;x.fillRect(X,Y-h,w,h);x.strokeStyle='#6b3f17';x.lineWidth=2;x.strokeRect(X+2,Y-h+2,w-4,h-4);x.beginPath();x.moveTo(X+2,Y-h+2);x.lineTo(X+w-2,Y-2);x.stroke()}
 function germ(X,Y,r,t){x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(X,GY+2,r*1.1,r*.3,0,0,7);x.fill();x.strokeStyle='#15803d';x.lineWidth=3;for(let i=0;i<10;i++){const a=i/10*6.28+t*2;x.beginPath();x.moveTo(X+Math.cos(a)*r*.8,Y+Math.sin(a)*r*.8);x.lineTo(X+Math.cos(a)*r*1.35,Y+Math.sin(a)*r*1.35);x.stroke()}ball(x,X,Y,r,'#22c55e');x.fillStyle='#fff';x.beginPath();x.arc(X-r*.35,Y-r*.2,r*.25,0,7);x.arc(X+r*.25,Y-r*.2,r*.25,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(X-r*.3,Y-r*.15,r*.11,0,7);x.arc(X+r*.3,Y-r*.15,r*.11,0,7);x.fill()}
 function coin(X,Y,t,s){const w=Math.abs(Math.cos(t*4+X*.02));x.fillStyle=s?'#60a5fa':'#facc15';x.strokeStyle=s?'#1e40af':'#a16207';x.lineWidth=2;x.beginPath();x.ellipse(X,Y,11*Math.max(.15,w),11,0,0,7);x.fill();x.stroke();if(w>.5){x.fillStyle=s?'#dbeafe':'#fef08a';x.font='800 11px Cairo';x.textAlign='center';x.textBaseline='middle';x.fillText(s?'🛡':'e⁻',X,Y+1)}}
 function hero(X,Y,t){const sq=y>0?0:Math.sin(run*14);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(X,GY+3,22-y*.03,6,0,0,7);x.fill();const by=Y-y;x.strokeStyle='#1e293b';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(X-6,by-18);x.lineTo(X-6-sq*9,by);x.moveTo(X+6,by-18);x.lineTo(X+6+sq*9,by);x.stroke();
  const g=x.createLinearGradient(X-16,0,X+16,0);g.addColorStop(0,'#cbd5e1');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#94a3b8');x.fillStyle=g;x.beginPath();x.roundRect(X-15,by-52,30,38,10);x.fill();x.fillStyle='#2563eb';x.fillRect(X-4,by-50,8,30);x.strokeStyle='#e2e8f0';x.lineWidth=6;x.beginPath();x.moveTo(X+12,by-44);x.lineTo(X+22,by-34+sq*6);x.stroke();
  ball(x,X,by-64,14,'#f1c27d');x.fillStyle='#3f2a1a';x.beginPath();x.arc(X,by-70,13,Math.PI,0);x.fill();x.fillStyle='rgba(56,189,248,.85)';x.beginPath();x.roundRect(X+1,by-69,13,7,3);x.fill();if(sh>0&&Math.floor(t*10)%2){x.strokeStyle='rgba(96,165,250,.8)';x.lineWidth=3;x.beginPath();x.arc(X,by-40,42,0,7);x.stroke()}}
 function L(t){if(!document.body.contains(c)){removeEventListener('keydown',key);return}const dt=Math.min(.04,(t-last)/1000);last=t;const ts=t/1000;
  if(!pz&&!ov){tm+=dt;run+=dt;dist+=spd*dt/10;vy-=1550*dt;y=Math.max(0,y+vy*dt);if(y===0&&vy<0)vy=0;buf-=dt;if(y===0&&buf>0){buf=0;jump()}sh=Math.max(0,sh-dt);if(dist>=DIST){end(1)}
   if(tm>1.25-lv*.1+Math.random()*.5&&DIST-dist>14){tm=0;const r=Math.random();if(r<.4)ob.push({x:Wc+20,w:40,h:34+Math.random()*24});else if(r<.78)en.push({x:Wc+20,a:0});else if(r<.92)en.push({x:Wc+20,a:104});if(Math.random()<.7)cn.push({x:Wc+60,y:GY-70-Math.random()*70,s:Math.random()<.12})}
   ob.forEach(o=>o.x-=spd*dt);en.forEach(o=>o.x-=(spd+50)*dt);cn.forEach(o=>o.x-=spd*dt);
   ob=ob.filter(o=>{if(o.x<-60)return 0;if(o.x<PX+14&&o.x+o.w>PX-14&&y<o.h){hit();o.x=-100;return 0}return 1});
   en=en.filter(o=>{if(o.x<-60)return 0;const fa=o.a||0;if(Math.abs(o.x-PX)<30&&(fa?(y+72>fa-10&&y<fa+22):y<36)){if(vy<0&&y>=(fa?fa-24:16)){vy=420;air=0;chain++;sc+=5*chain;snd(900+chain*80,.1,'square',.07);window.YQP&&(chain>1?YQP.combo(chain):YQP.say('✔ دهستها','good'));if(chain===4){sh=5;chain=0;window.YQP&&YQP.power('🧼 تعقيم كامل: درع!')}return 0}chain=0;hit();window.YQP&&YQP.shake();return 0}return 1});
   cn=cn.filter(o=>{if(o.x<-30)return 0;if(Math.abs(o.x-PX)<28&&Math.abs(o.y-(GY-40-y))<36){co++;if(o.s){sh=6;if(typeof toast==='function')toast('🛡️ درع مؤقت!')}snd(1100,.07,'sine',.07);if(co%6===0&&!o.s){if(GS.free){lives=Math.min(5,lives+1);if(typeof toast==='function')toast('❤️ حياة إضافية')}else{pz=1;ask($('rnq'),ok=>{if(ok)lives=Math.min(5,lives+1);pz=0;$('rnq').innerHTML=''})}}return 0}return 1})}
  const sk=x.createLinearGradient(0,0,0,GY);sk.addColorStop(0,'#38bdf8');sk.addColorStop(1,'#e0f2fe');x.fillStyle=sk;x.fillRect(0,0,Wc,Hc);
  const off=dist*10;[['#a5b4c8',.08,120],['#7c93ad',.18,80]].forEach(([col,par,hh])=>{x.fillStyle=col;x.beginPath();x.moveTo(0,GY-30);for(let i=0;i<=30;i++){const xx=i*30-((off*par)%30);x.lineTo(xx,GY-30-hh*(.4+.6*Math.abs(Math.sin((i+Math.floor(off*par/30))*1.3))))}x.lineTo(Wc,GY-30);x.fill()});
  for(let i=0;i<4;i++){const cx0=((i*260-off*.3)%(Wc+200)+Wc+200)%(Wc+200)-100,cy0=50+i*17%40;x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(cx0,cy0,20,0,7);x.arc(cx0+22,cy0-8,24,0,7);x.arc(cx0+46,cy0,18,0,7);x.fill()}
  /* أرضية ثلاثية الأبعاد: سطح علوي ممتد للخلف + واجهة أمامية */quad(x,[[0,GY],[Wc,GY],[Wc,GY-26],[0,GY-26]],'#65a30d');for(let i=0;i<26;i++){const xx=((i*40-off)%(Wc+40)+Wc+40)%(Wc+40)-20;x.strokeStyle='rgba(20,83,45,.35)';x.beginPath();x.moveTo(xx,GY);x.lineTo(xx+14,GY-26);x.stroke()}
  const gf=x.createLinearGradient(0,GY,0,Hc);gf.addColorStop(0,'#92400e');gf.addColorStop(1,'#451a03');x.fillStyle=gf;x.fillRect(0,GY,Wc,Hc-GY);for(let i=0;i<20;i++){const xx=((i*48-off)%(Wc+48)+Wc+48)%(Wc+48)-24;x.fillStyle='rgba(0,0,0,.15)';x.fillRect(xx,GY+14,22,10);x.fillRect(xx+24,GY+40,22,10)}
  const fx=PX+(DIST-dist)*10;if(fx<Wc+80){x.fillStyle='#94a3b8';x.fillRect(fx,GY-150,6,150);x.fillStyle='#ef4444';x.beginPath();x.moveTo(fx+6,GY-150);x.lineTo(fx+56,GY-132);x.lineTo(fx+6,GY-114);x.fill();crate(fx+30,GY,90,70);x.fillStyle='#fff';x.font='800 13px Cairo';x.textAlign='center';x.fillText('المختبر',fx+75,GY-34)}
  ob.forEach(o=>crate(o.x,GY,o.w,o.h));cn.forEach(o=>coin(o.x,o.y,ts,o.s));en.forEach(o=>germ(o.x,GY-20-(o.a||0)+Math.sin(ts*8+o.x*.05)*(o.a?6:3),18,ts));hero(PX,GY,ts);
  x.fillStyle='rgba(2,6,23,.65)';x.beginPath();x.roundRect(12,12,260,46,14);x.fill();x.textAlign='right';x.textBaseline='middle';x.fillStyle='#fde047';x.font='800 15px Cairo';x.fillText('❤️ '+lives+'   ·   e⁻ '+co+'   ·   '+Math.floor(dist)+'/'+DIST+' m',260,35);
  requestAnimationFrame(L)}
 requestAnimationFrame(L)}

/* ======================= 5) اصطد الصحيح ثلاثي الأبعاد ======================= */
const CAT={a:[['حيوان','قطة أرنب سمكة عصفور حصان نحلة'],['نبات','وردة شجرة عشب صبار نخلة قمح'],['جماد','حجر كرسي قلم كتاب ملعقة كرة']],
 b:[['صلب','حديد خشب جليد حجر ملح زجاج'],['سائل','ماء زيت حليب عصير عسل خل'],['غاز','أكسجين بخار هيليوم هواء نيتروجين CO₂']],
 c:[['فلز','حديد نحاس ذهب ألمنيوم فضة صوديوم'],['لافلز','كربون كبريت أكسجين نيتروجين يود فسفور'],['مخلوط','هواء سلطة عصير خرسانة حليب تربة']],
 d:[['حمضي','HCl خل ليمون H₂SO₄ HNO₃ CH₃COOH'],['قاعدي','NaOH صابون أمونيا KOH Ca(OH)₂ NH₃'],['ملح','NaCl KNO₃ CaCO₃ CuSO₄ NH₄Cl MgCl₂']]};
function catchGame(){const T='🧺 اصطد الصحيح';const b=head(T,catchGame);const Wc=720,Hc=405,[c,x]=canvas(b,Wc,Hc);b.insertAdjacentHTML('beforeend','<div id="ctq"></div>');
 const set=GS.free?CAT.c:GS.g<=3?CAT.a:GS.g<=6?CAT.b:GS.g<=9?CAT.c:CAT.d,R=set.map(s=>[s[0],s[1].split(' ')]);let tg=0,bx=Wc/2,sc=0,lives=3,it=[],tm=0,ov=0,last=performance.now(),need=21,row=0;
 const mvb=e=>{const r=c.getBoundingClientRect();bx=Math.max(70,Math.min(Wc-70,(e.clientX-r.left)/r.width*Wc))};c.addEventListener('pointermove',mvb);c.addEventListener('pointerdown',mvb);const key=e=>{if(!document.body.contains(c)){removeEventListener('keydown',key);return}if(e.key==='ArrowLeft'){e.preventDefault();bx=Math.max(70,bx-38)}if(e.key==='ArrowRight'){e.preventDefault();bx=Math.min(Wc-70,bx+38)}};addEventListener('keydown',key);
 const HY=60,FY=Hc-40,dep=z=>.55+.45*z;
 function L(t){if(!document.body.contains(c)){removeEventListener('keydown',key);return}const dt=Math.min(.04,(t-last)/1000);last=t;const ts=t/1000;
  if(!ov){tm+=dt;if(tm>.85-Math.min(.35,sc*.012)){tm=0;const k=Math.random()<.5?tg:Math.floor(Math.random()*R.length);it.push({gold:k===tg&&Math.random()<.14,x:90+Math.random()*(Wc-180),y:-30,k,t:R[k][1][Math.floor(Math.random()*R[k][1].length)],r:Math.random()*6,z:Math.random()})}
   it.forEach(o=>{o.y+=(100+sc*3.5)*dt*dep(o.z);o.r+=dt*2.5});it=it.filter(o=>{const yy=FY-26;if(o.y>yy&&o.y<yy+30&&Math.abs(o.x-bx)<62){if(o.k===tg){const lv0=sc;sc++;row++;if(o.gold){sc++;if(lives<3)lives++;window.YQP&&YQP.power('⭐ ذهبية: +2 وقلب')}else if(row%5===0)window.YQP&&YQP.combo(row);snd(900,.08,'sine',.08);if(Math.floor(sc/7)>Math.floor(lv0/7)){tg=(tg+1)%R.length;window.YQP&&YQP.say('الهدف الجديد: '+R[tg][0])}if(sc>=need){ov=1;removeEventListener('keydown',key);star('catch',lives);endBox($('ctq'),true,'جمعت '+sc+' صحيحة! '+SNs(lives),catchGame)}}else{row=0;lives--;window.YQP&&YQP.shake();snd(140,.25,'sawtooth',.08);if(lives<=0){ov=1;removeEventListener('keydown',key);endBox($('ctq'),false,'انتهت المحاولة · '+sc+' صحيحة',catchGame)}}return 0}return o.y<Hc+40})}
  const bg=x.createLinearGradient(0,0,0,Hc);bg.addColorStop(0,'#1e1b4b');bg.addColorStop(1,'#312e81');x.fillStyle=bg;x.fillRect(0,0,Wc,Hc);
  /* أرضية بمنظور */quad(x,[[0,Hc],[Wc,Hc],[Wc*.78,HY+120],[Wc*.22,HY+120]],'#0f172a');for(let i=0;i<=10;i++){const u=i/10;x.strokeStyle='rgba(99,102,241,.35)';x.lineWidth=1;x.beginPath();x.moveTo(Wc*.22+u*Wc*.56,HY+120);x.lineTo(u*Wc,Hc);x.stroke()}for(let j=0;j<8;j++){const v=Math.pow(j/8,1.6),yy=HY+120+(Hc-HY-120)*v,xl=Wc*.22*(1-v),xr=Wc-xl;x.beginPath();x.moveTo(xl,yy);x.lineTo(xr,yy);x.stroke()}
  it.slice().sort((a,b)=>a.z-b.z).forEach(o=>{const s=dep(o.z),fy=FY-4;x.fillStyle='rgba(0,0,0,'+(.15+.25*Math.max(0,o.y/fy))+')';x.beginPath();x.ellipse(o.x,fy,34*s*(.5+.5*o.y/fy),7*s,0,0,7);x.fill();
   const w=Math.abs(Math.cos(o.r)),rx=Math.max(8,46*s*w),ry=26*s,col=['#f59e0b','#06b6d4','#a855f7','#22c55e'][o.k%4];x.fillStyle=shadeC(col,-.45);x.beginPath();x.ellipse(o.x+(1-w)*6*s,o.y+5*s,rx,ry,0,0,7);x.fill();const g=x.createLinearGradient(o.x-rx,0,o.x+rx,0);g.addColorStop(0,shadeC(col,-.15));g.addColorStop(.4,shadeC(col,.35));g.addColorStop(1,shadeC(col,-.25));x.fillStyle=g;x.beginPath();x.ellipse(o.x,o.y,rx,ry,0,0,7);x.fill();if(w>.45){x.fillStyle='#0f172a';x.font='800 '+Math.round(14*s)+'px Cairo';x.textAlign='center';x.textBaseline='middle';x.fillText(o.t,o.x,o.y+1)}if(o.gold){x.strokeStyle='#fde047';x.lineWidth=4;x.beginPath();x.ellipse(o.x,o.y,rx+7,ry+7,0,0,7);x.stroke();x.fillStyle='#fde047';x.font='18px serif';x.textAlign='center';x.fillText('⭐',o.x,o.y-ry-14)}});
  /* السلة ثلاثية الأبعاد */const by=FY-14;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(bx,FY+6,70,10,0,0,7);x.fill();const bgd=x.createLinearGradient(bx-60,0,bx+60,0);bgd.addColorStop(0,'#78350f');bgd.addColorStop(.5,'#d97706');bgd.addColorStop(1,'#78350f');x.fillStyle=bgd;x.beginPath();x.moveTo(bx-62,by-14);x.lineTo(bx-48,by+18);x.quadraticCurveTo(bx,by+28,bx+48,by+18);x.lineTo(bx+62,by-14);x.closePath();x.fill();x.strokeStyle='rgba(69,26,3,.55)';x.lineWidth=1.5;for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(bx+i*14,by-12);x.lineTo(bx+i*11,by+22);x.stroke()}for(let j=0;j<3;j++){x.beginPath();x.ellipse(bx,by-6+j*9,60-j*4,6,0,0,Math.PI);x.stroke()}x.fillStyle='#451a03';x.beginPath();x.ellipse(bx,by-14,62,11,0,0,7);x.fill();x.strokeStyle='#fbbf24';x.lineWidth=4;x.beginPath();x.ellipse(bx,by-14,62,11,0,0,7);x.stroke();
  x.fillStyle='rgba(2,6,23,.7)';x.beginPath();x.roundRect(12,12,Wc-24,44,14);x.fill();x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fde047';x.font='900 19px Cairo';x.fillText('اصطد: '+R[tg][0],Wc/2,34);x.textAlign='right';x.fillStyle='#e2e8f0';x.font='700 13px Cairo';x.fillText('❤️ '+lives+'  ·  '+sc+'/'+need,Wc-26,34);
  requestAnimationFrame(L)}
 requestAnimationFrame(L)}

/* ======================= 6) سقوط العناصر (بديل السلم والثعبان) ======================= */
function elemGame(lv){lv=lv||1;const T='⚛️ سقوط العناصر — المرحلة '+lv+'/2';const b=arcHead(T);window.YQV&&YQV.play('start');
 const CATS=[{k:'alk',n:'قلوي',c:'#f97316'},{k:'ae',n:'قلوي أرضي',c:'#ca8a04'},{k:'hal',n:'هالوجين',c:'#16a34a'},{k:'ng',n:'غاز نبيل',c:'#9333ea'},{k:'tm',n:'انتقالي',c:'#0284c7'},{k:'nm',n:'لا فلز',c:'#db2777'}].slice(0,lv===1?4:6);
 const NAMES={alk:'فلز قلوي',ae:'فلز قلوي أرضي',hal:'هالوجين',ng:'غاز نبيل',tm:'عنصر انتقالي',nm:'لا فلز'};
 const EL=[['Li','ليثيوم','alk'],['Na','صوديوم','alk'],['K','بوتاسيوم','alk'],['Rb','روبيديوم','alk'],['Cs','سيزيوم','alk'],['Be','بيريليوم','ae'],['Mg','مغنيسيوم','ae'],['Ca','كالسيوم','ae'],['Sr','سترونتيوم','ae'],['Ba','باريوم','ae'],['F','فلور','hal'],['Cl','كلور','hal'],['Br','بروم','hal'],['I','يود','hal'],['He','هيليوم','ng'],['Ne','نيون','ng'],['Ar','أرغون','ng'],['Kr','كريبتون','ng'],['Xe','زينون','ng'],['Fe','حديد','tm'],['Cu','نحاس','tm'],['Ag','فضة','tm'],['Au','ذهب','tm'],['Ni','نيكل','tm'],['Cr','كروم','tm'],['Mn','منغنيز','tm'],['Ti','تيتانيوم','tm'],['Co','كوبالت','tm'],['Pt','بلاتين','tm'],['C','كربون','nm'],['N','نيتروجين','nm'],['O','أكسجين','nm'],['S','كبريت','nm'],['P','فسفور','nm']];
 const ok_=CATS.map(c=>c.k),POOLE=EL.filter(e=>ok_.indexOf(e[2])>=0);
 const Wc=720,Hc=420,FLOOR=Hc-26,GOAL=lv===1?12:18;const [c,x]=canvas(b,Wc,Hc);
 b.insertAdjacentHTML('beforeend','<div class="g3pad" id="elp"></div><div id="elq" style="text-align:center;min-height:24px;font:700 14px Cairo;color:var(--tx,#0f172a)">اضغط على مجموعة العنصر الأسفل قبل أن يلمس الخط الأحمر</div>');
 const pad=$('elp'),msg=$('elq');let tiles=[],pops=[],score=0,lives=3,ov=0,sp=1.2,bag=[],last=performance.now(),flash=0,row=0,slow=0;
 const next=()=>{if(!bag.length)bag=POOLE.slice().sort(()=>Math.random()-.5);return bag.pop()};
 CATS.forEach((ct,i)=>{const bt=document.createElement('button');bt.type='button';bt.textContent=(i+1)+' · '+ct.n;bt.style.background='linear-gradient(180deg,'+shadeC(ct.c,.18)+','+ct.c+')';bt.style.boxShadow='0 5px 0 '+shadeC(ct.c,-.55);bt.onclick=()=>answer(ct.k);pad.appendChild(bt)});
 const lowest=()=>tiles.reduce((m,t)=>!m||t.y>m.y?t:m,null);
 const finish=w=>{ov=1;const s=w?(lives>=3?3:lives===2?2:1):0;if(w)star('elm'+lv,s);endBox(msg,w,w?'أحسنت! أتقنت المجموعات '+SNs(s):'انتهت المحاولات — راجع المجموعات وحاول مجددًا',()=>elemGame(lv),w&&lv<2?()=>elemGame(2):null)};
 const lose=(t,why)=>{row=0;window.YQP&&YQP.shake();lives--;flash=1;pops.push({x:t.x,y:Math.min(t.y,FLOOR-20),s:'✖',c:'#ef4444',a:1});msg.textContent=why+' — '+t.e[0]+' ('+t.e[1]+') هو '+NAMES[t.e[2]];snd(150,.2,'sawtooth',.08);window.YQV&&YQV.play('bad');if(lives<=0)finish(false)};
 function answer(k){if(ov)return;const t=lowest();if(!t)return;tiles.splice(tiles.indexOf(t),1);if(k===t.e[2]){score++;row++;if(row%5===0){slow=6;window.YQP&&YQP.power('⏳ خمسة متتالية: الوقت أبطأ')}else if(row>1)window.YQP&&YQP.say('×'+row);pops.push({x:t.x,y:t.y,s:'+1',c:'#22c55e',a:1});msg.textContent='✔ '+t.e[0]+' — '+NAMES[t.e[2]];snd(660+score*20,.1,'triangle',.07);window.YQV&&YQV.play('good');if(score>=GOAL)finish(true)}else lose(t,'خطأ')}
 const key=e=>{if(!c.isConnected){document.removeEventListener('keydown',key);return}const n=parseInt(e.key,10);if(n>=1&&n<=CATS.length)answer(CATS[n-1].k)};document.addEventListener('keydown',key);
 let spawn=.2;
 function L(t){if(!c.isConnected||ov)return;const dt=Math.min(.05,(t-last)/1000);last=t;spawn-=dt;
  if(spawn<=0&&tiles.length<4){const e=next(),w=130,slot=Math.floor(Math.random()*4),X=80+slot*((Wc-160)/3);if(!tiles.some(q=>q.y<60&&Math.abs(q.x-X)<w))tiles.push({e:e,x:X,y:-40,vy:44+score*2.4+(lv-1)*14});spawn=Math.max(1.05,2.7-score*.07-(lv-1)*.3)}
  for(let i=tiles.length-1;i>=0;i--){const q=tiles[i];q.y+=q.vy*dt*(slow>0?.5:1);if(q.y>=FLOOR-30){tiles.splice(i,1);lose(q,'سقط')}}
  pops.forEach(p=>{p.y-=30*dt;p.a-=dt*1.1});pops=pops.filter(p=>p.a>0);flash=Math.max(0,flash-dt*2.2);slow=Math.max(0,slow-dt);
  const g=x.createLinearGradient(0,0,0,Hc);g.addColorStop(0,'#0b1220');g.addColorStop(1,'#1e1b4b');x.fillStyle=g;x.fillRect(0,0,Wc,Hc);
  for(let i=0;i<24;i++){x.fillStyle='rgba(148,163,184,.18)';x.fillRect((i*97)%Wc,(i*61+t*.01*(1+i%3))%Hc,2,2)}
  x.strokeStyle=flash>0?'rgba(239,68,68,'+(.5+flash*.5)+')':'rgba(239,68,68,.8)';x.lineWidth=3;x.setLineDash([12,8]);x.beginPath();x.moveTo(0,FLOOR);x.lineTo(Wc,FLOOR);x.stroke();x.setLineDash([]);
  const act=lowest();tiles.forEach(q=>{const w=124,h=70,X=q.x-w/2,Y=q.y-h/2,col=q===act?'#fde047':'#38bdf8';x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.roundRect(X+4,Y+7,w,h,14);x.fill();const gg=x.createLinearGradient(0,Y,0,Y+h);gg.addColorStop(0,'#334155');gg.addColorStop(1,'#0f172a');x.fillStyle=gg;x.beginPath();x.roundRect(X,Y,w,h,14);x.fill();x.lineWidth=q===act?4:2;x.strokeStyle=col;x.stroke();x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='900 30px Cairo';x.fillText(q.e[0],q.x,q.y-9);x.fillStyle='#cbd5e1';x.font='700 15px Cairo';x.fillText(q.e[1],q.x,q.y+20)});
  pops.forEach(p=>{x.globalAlpha=Math.max(0,p.a);x.fillStyle=p.c;x.font='900 26px Cairo';x.textAlign='center';x.fillText(p.s,p.x,p.y);x.globalAlpha=1});
  x.fillStyle='rgba(2,6,23,.7)';x.beginPath();x.roundRect(12,10,Wc-24,36,12);x.fill();x.textBaseline='middle';x.font='800 15px Cairo';x.textAlign='left';x.fillStyle='#fde047';x.fillText('الصحيح: '+score+' / '+GOAL+(slow>0?'  ⏳':''),24,28);x.textAlign='right';x.fillStyle='#fca5a5';x.fillText('❤'.repeat(Math.max(0,lives)),Wc-24,28);
  requestAnimationFrame(L)}
 requestAnimationFrame(L)}

/* ======================= 6) صيدلية الحموض والقواعد: مشهد متحرك (Dec 2026) ======================= */
function pharmGame(){const T='🧪 صيدلية الحموض والقواعد';const b=arcHead(T);window.YQV&&YQV.play('start');
 const W=720,H=405,[c,x]=canvas(b,W,H);
 const AC=[{n:'HCl',d:'حمض قوي',ka:0,s:'',col:'#ef4444'},{n:'HX',d:'ضعيف · Ka = 1×10⁻⁵',ka:1e-5,s:'NaX',col:'#f59e0b'},{n:'HZ',d:'ضعيف · Ka = 1×10⁻⁷',ka:1e-7,s:'NaZ',col:'#a855f7'}];
 const CV=[.001,.003,.01,.03,.1,.3,1];
 const CU=[{ty:'granny',nm:'الحاجة أم محمد',w:'يا بنيّ، أحتاج محلولاً رقمه الهيدروجيني pH = 2',t:2,x:'HCl حمض قوي يتأين كليًا، فيكون pH = −log C. تركيز 0.01 M يعطي pH = 2.'},
  {ty:'grandpa',nm:'العم أبو خالد',w:'أريد pH = 3. جرّب الحمض الضعيف HX',t:3,x:'الحمض الضعيف يتأين قليلاً: [H₃O⁺] = √(Ka × C). مع HX بتركيز 0.1 M يكون [H₃O⁺] = 1×10⁻³ فيكون pH = 3.'},
  {ty:'student',nm:'الطالب سعيد',w:'أحتاج pH = 5، والتركيز لا يقل عن 0.001 M',t:5,x:'الحمض وحده لا يصل إلى 5. أضفنا ملحه، والأيون المشترك X⁻ يكبح تأين HX، فقلّ [H₃O⁺] وارتفع pH.'},
  {ty:'chef',nm:'الشيف نادر',w:'أريد pH = 4 مع HX وملحه',t:4,x:'[H₃O⁺] = Ka × [HX] ÷ [NaX]. كلما زاد تركيز الملح انخفض [H₃O⁺] وارتفع pH.'},
  {ty:'kid',nm:'الصغيرة لينا',w:'عندي HZ فقط، أريد pH = 4 بدون ملح',t:4,mz:1,x:'HZ أضعف من HX لأن Ka له أصغر، فلا يتأين إلا قليلاً، ويعطي pH أعلى عند التركيز نفسه.'},
  {ty:'doctor',nm:'الدكتورة هالة',w:'أحتاج pH = 5.5. أضف ملح HX إلى HX',t:5.5,x:'الملح كثير مقارنة بالحمض: [H₃O⁺] = Ka × [HX] ÷ [NaX] = 1×10⁻⁵ × 0.1 ÷ 0.3 فيكون pH ≈ 5.5.'},
  {ty:'baker',nm:'الخبّاز أبو عمر',w:'أريد pH = 3.5، وعندي HZ فقط بلا ملح',t:3.5,mz:1,x:'HZ ضعيف جدًا: [H₃O⁺] = √(Ka × C). بتركيز 1 M يكون √(1×10⁻⁷) ≈ 3×10⁻⁴ فيكون pH ≈ 3.5.'}];
 let ai=1,ci=4,si=0,k=0,tries=0,got=[],st='enter',stT=0,cx=-60,walk=0,lvl=0,lcol='#bae6fd',bx=360,coins=0,bubble='',mood='n',jump=0,pour=0,parts=[],bub=[],last=performance.now(),shown=0;
 const fmt=v=>{const e=Math.floor(Math.log10(v));const m=v/Math.pow(10,e);const sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const es=String(Math.abs(e)).split('').map(d=>sup[+d]).join('');return(Math.abs(m-1)<.01?'':m.toFixed(1)+'×')+'10'+(e<0?'⁻':'')+es};
 const calc=()=>{const a=AC[ai],C=CV[ci],S=a.ka&&si?CV[si-1]:0;let H2,f;if(!a.ka){H2=C;f='[H₃O⁺] = C = '+C+' M'}else if(S){H2=a.ka*C/S;f='[H₃O⁺] = Ka × ['+a.n+'] ÷ ['+a.s+'] = '+fmt(H2)+' M'}else{H2=Math.sqrt(a.ka*C);f='[H₃O⁺] = √(Ka × C) = '+fmt(H2)+' M'}return{ph:-Math.log10(H2),f:f}};
 const hue=p=>{p=Math.max(0,Math.min(14,p));return 'hsl('+Math.round(p<=7?p/7*120:120+(p-7)/7*150)+',78%,55%)'};
 b.insertAdjacentHTML('beforeend','<div class="phw"><div class="phb" id="phb"></div><label class="phl">التركيز: <b id="phcv" dir="ltr"></b><input id="phc" type="range" min="0" max="6" step="1"></label><label class="phl">ملح الحمض: <b id="phsv"></b><input id="phs2" type="range" min="0" max="7" step="1"></label><div class="phm"><div class="phpH" id="phpH" dir="ltr"></div><div class="phf" id="phf" dir="ltr"></div></div><div class="phmsg" id="phmsg"></div><button class="btn" id="phgo" type="button">سلّم الطلب</button></div>');
 const can=()=>st==='wait';
 const draw=()=>{const a=AC[ai],C=CV[ci],r=calc(),cu=CU[k],dis=can()?'':' disabled';
  $('phb').innerHTML=AC.map((q,i)=>'<button type="button" class="phbt'+(i===ai?' on':'')+'" data-i="'+i+'"'+((cu.mz&&i!==2)||!can()?' disabled':'')+'><b dir="ltr">'+q.n+'</b><span>'+q.d+'</span></button>').join('');
  $('phb').querySelectorAll('button').forEach(q=>q.onclick=()=>{if(!can())return;ai=+q.dataset.i;if(!AC[ai].ka)si=0;snd(520,.05,'square',.04);draw()});
  $('phcv').textContent=C+' M';$('phc').value=ci;$('phc').disabled=!can();$('phs2').disabled=!can()||!a.ka||!!cu.mz;$('phs2').value=si;$('phsv').textContent=!a.ka?'غير متاح مع الحمض القوي':cu.mz?'ممنوع في هذا الطلب':si?a.s+' '+CV[si-1]+' M':'بدون ملح';
  $('phpH').textContent='pH = '+r.ph.toFixed(2);$('phf').textContent=r.f;$('phgo').disabled=!can()&&!(st==='done')};
 $('phc').oninput=e=>{ci=+e.target.value;draw()};$('phs2').oninput=e=>{si=+e.target.value;draw()};
 const rr=(X,Y,w,h,r,f,s)=>{x.beginPath();x.roundRect(X,Y,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=2;x.stroke()}};
 const person=(X,Y,s,o)=>{x.save();x.translate(X,Y-(o.jump||0));x.scale(s,s);const sw=o.walk?Math.sin(o.ph||0)*12:0,sk=o.old?'#f1c8a2':'#fcd5b5',ty=o.ty;
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,jumpShadow(o),34,7,0,0,7);x.fill();
  x.fillStyle='#1e293b';rr(-19,-62,14,62-Math.max(0,sw),5,'#1e293b');rr(5,-62,14,62-Math.max(0,-sw),5,'#1e293b');
  if(ty==='student'){rr(-34,-128,18,60,8,'#0f172a')}
  const bc={granny:'#7c3aed',grandpa:'#0f766e',student:'#f97316',chef:'#f8fafc',kid:'#0ea5e9',me:'#ffffff',doctor:'#14b8a6',baker:'#fef3c7'}[ty];
  x.lineCap='round';x.lineWidth=12;x.strokeStyle=bc;const up=o.arms==='up';
  x.beginPath();x.moveTo(-26,-116);x.lineTo(up?-40:-34+sw*.6,up?-150:-72);x.stroke();x.beginPath();x.moveTo(26,-116);x.lineTo(up?40:(o.hold?14:34-sw*.6),up?-150:(o.hold?-84:-72));x.stroke();
  rr(-30,-134,60,78,16,bc,ty==='chef'||ty==='me'?'#cbd5e1':null);
  if(ty==='chef'){x.fillStyle='#dc2626';x.fillRect(-14,-134,28,8)}if(ty==='me'){x.fillStyle='#0d9488';x.fillRect(-3,-134,6,78)}
  x.fillStyle=sk;x.beginPath();x.arc(-34+(up?-6:0),up?-152:-70,6,0,7);x.fill();x.beginPath();x.arc(34+(up?6:0),up?-152:-70,6,0,7);x.fill();
  x.fillStyle=sk;x.beginPath();x.arc(0,-160,25,0,7);x.fill();
  if(ty==='granny'){x.fillStyle='#f9a8d4';x.beginPath();x.arc(0,-164,29,Math.PI,0);x.lineTo(30,-130);x.lineTo(-30,-130);x.closePath();x.fill();x.fillStyle=sk;x.beginPath();x.arc(0,-158,19,0,7);x.fill()}
  if(ty==='grandpa'){x.fillStyle='#e5e7eb';x.beginPath();x.arc(-24,-162,8,0,7);x.arc(24,-162,8,0,7);x.fill();x.fillRect(-12,-146,24,6);x.fillStyle='#78716c';x.beginPath();x.arc(0,-176,22,Math.PI,0);x.fill()}
  if(ty==='student'){x.fillStyle='#111827';x.beginPath();x.arc(0,-168,25,Math.PI,0);x.fill()}
  if(ty==='chef'){rr(-20,-206,40,24,8,'#fff','#cbd5e1');rr(-26,-188,52,10,4,'#fff','#cbd5e1')}
  if(ty==='kid'){x.fillStyle='#ef4444';x.beginPath();x.arc(0,-170,25,Math.PI,0);x.fill();x.fillRect(0,-172,34,6)}
  if(ty==='me'){x.fillStyle='#1f2937';x.beginPath();x.arc(0,-168,25,Math.PI,0);x.fill();rr(-22,-168,44,14,7,'rgba(125,211,252,.75)','#0369a1')}
  if(ty==='doctor'){x.fillStyle='#78350f';x.beginPath();x.arc(0,-166,26,Math.PI,0);x.lineTo(26,-140);x.lineTo(-26,-140);x.closePath();x.fill();x.fillStyle=sk;x.beginPath();x.arc(0,-158,20,0,7);x.fill();x.strokeStyle='#0f172a';x.lineWidth=3;x.beginPath();x.arc(0,-124,18,.2,Math.PI-.2);x.stroke();x.fillStyle='#e2e8f0';x.beginPath();x.arc(0,-118,6,0,7);x.fill()}
  if(ty==='baker'){rr(-22,-196,44,22,10,'#fff','#cbd5e1');rr(-24,-178,48,8,3,'#fff','#cbd5e1');x.fillStyle='#78716c';x.fillRect(-14,-146,28,6);rr(-18,-122,36,48,6,'#fff','#e2e8f0')}
  x.fillStyle='#0f172a';if(ty!=='me'){x.beginPath();x.arc(-9,-160,2.6,0,7);x.arc(9,-160,2.6,0,7);x.fill()}
  if(ty==='grandpa'){x.strokeStyle='#0f172a';x.lineWidth=2;x.beginPath();x.arc(-9,-160,6,0,7);x.arc(9,-160,6,0,7);x.stroke()}
  x.strokeStyle='#7f1d1d';x.lineWidth=2.4;x.beginPath();if(o.mood==='h')x.arc(0,-150,8,.15,Math.PI-.15);else if(o.mood==='s')x.arc(0,-142,7,Math.PI+.3,-.3);else{x.moveTo(-6,-146);x.lineTo(6,-146)}x.stroke();
  if(ty==='granny'){x.strokeStyle='#92400e';x.lineWidth=5;x.beginPath();x.moveTo(40,-72);x.lineTo(44,0);x.stroke()}
  x.restore()};
 const jumpShadow=o=>2+(o.jump||0);
 const wrapT=(t,mw)=>{const ws=t.split(' '),L=[];let cur='';ws.forEach(w=>{const q=cur?cur+' '+w:w;if(x.measureText(q).width>mw&&cur){L.push(cur);cur=w}else cur=q});if(cur)L.push(cur);return L};
 const say=(t,X,Y,col)=>{x.save();x.font='800 25px Cairo';x.direction='rtl';x.textAlign='center';const L=wrapT(t,480),h=L.length*34+20,w=Math.min(520,Math.max.apply(null,L.map(l=>x.measureText(l).width))+34),bx2=Math.max(10,Math.min(W-w-10,X-w/2));rr(bx2,Y,w,h,14,'#fff',col||'#0f766e');x.beginPath();x.moveTo(X-8,Y+h-1);x.lineTo(X,Y+h+12);x.lineTo(X+10,Y+h-1);x.fillStyle='#fff';x.fill();x.fillStyle='#0f172a';x.textBaseline='middle';L.forEach((l,i)=>x.fillText(l,bx2+w/2,Y+22+i*34));x.restore()};
 const scene=t=>{
  const g=x.createLinearGradient(0,0,0,300);g.addColorStop(0,'#e0f2fe');g.addColorStop(1,'#f1f5f9');x.fillStyle=g;x.fillRect(0,0,W,300);
  x.fillStyle='#cbd5e1';for(let i=0;i<12;i++)x.fillRect(i*60,0,2,300);
  rr(250,30,120,90,6,'#bae6fd','#64748b');x.fillStyle='rgba(255,255,255,.5)';x.fillRect(254,34,56,40);x.fillStyle='#64748b';x.fillRect(308,30,4,90);x.fillRect(250,74,120,4);
  [[470,60],[500,60],[530,60],[560,60]].forEach((q,i)=>{});
  rr(440,36,250,10,3,'#a16207');rr(440,100,250,10,3,'#a16207');
  ['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#14b8a6','#ec4899'].forEach((cl,i)=>{const X=452+i*34;rr(X,10+((i%2)*4),18,26,5,cl);rr(X+4,4+((i%2)*4),10,8,2,'#e2e8f0');rr(X+(i%3?0:2),74,20,26,5,cl);rr(X+4,68,12,8,2,'#e2e8f0')});
  rr(130,26,92,70,6,'#fff','#94a3b8');for(let r2=0;r2<4;r2++)for(let q=0;q<6;q++){x.fillStyle=['#fecaca','#fde68a','#bbf7d0','#bfdbfe','#e9d5ff'][(r2+q)%5];x.fillRect(136+q*14,32+r2*14,12,12)}
  x.fillStyle='#0f172a';x.font='800 9px Cairo';x.textAlign='center';x.fillText('الجدول الدوري',176,104);
  x.fillStyle='#fff';x.beginPath();x.arc(398,150,16,0,7);x.fill();x.strokeStyle='#64748b';x.lineWidth=2.5;x.stroke();x.beginPath();x.moveTo(398,150);x.lineTo(398,140);x.moveTo(398,150);x.lineTo(405,154);x.stroke();
  const open=(st==='enter'&&cx<70)||(st==='leave'&&cx<70)||st==='enter'&&cx<0;rr(0,100,76,200,4,open?'#fef9c3':'#92400e','#451a03');if(!open){x.fillStyle='#fbbf24';x.beginPath();x.arc(62,205,4,0,7);x.fill()}
  x.fillStyle='#0f172a';x.font='800 15px Cairo';x.fillText('مدخل',38,94);
  x.fillStyle='#e2e8f0';x.fillRect(0,300,W,105);for(let i=0;i<13;i++){x.fillStyle=i%2?'#cbd5e1':'#e2e8f0';x.fillRect(i*58,300,58,105)}
 };
 const counter=()=>{rr(-10,326,W+20,90,0,'#475569');x.fillStyle='#64748b';x.fillRect(-10,326,W+20,10);
  rr(470,296,22,30,4,'#94a3b8','#334155');rr(466,322,30,6,2,'#334155');const fl=10+Math.sin(performance.now()/90)*3+Math.random()*2;x.fillStyle='#38bdf8';x.beginPath();x.ellipse(481,290-fl*.2,6,fl,0,0,7);x.fill();x.fillStyle='#fde047';x.beginPath();x.ellipse(481,292-fl*.2,3,fl*.6,0,0,7);x.fill();
  rr(505,306,60,20,3,'#a16207');['#ef4444','#22c55e','#3b82f6','#f59e0b'].forEach((cl,i)=>{rr(512+i*13,284,9,34,4,'rgba(186,230,253,.55)','#64748b');x.fillStyle=cl;x.fillRect(513+i*13,300+(i%2)*4,7,16)});x.fillStyle='#334155';for(let i=0;i<7;i++)x.fillRect(40+i*105,350,70,44)};
 const beaker=(X,t)=>{const Y=326,w=70,h=92;
  x.fillStyle='rgba(186,230,253,.25)';rr(X-w/2,Y-h,w,h,8,'rgba(186,230,253,.25)');
  if(lvl>0){const lh=(h-8)*lvl;x.save();x.beginPath();x.roundRect(X-w/2+2,Y-h,w-4,h-2,7);x.clip();x.fillStyle=lcol;x.fillRect(X-w/2,Y-lh,w,lh);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(X-w/2+6,Y-lh,8,lh);x.restore()}
  x.strokeStyle='#e2e8f0';x.lineWidth=3;x.beginPath();x.roundRect(X-w/2,Y-h,w,h,8);x.stroke();x.lineWidth=1.5;for(let i=1;i<5;i++){x.beginPath();x.moveTo(X-w/2,Y-h+i*(h/5));x.lineTo(X-w/2+10,Y-h+i*(h/5));x.stroke()}
  bub.forEach(q=>{x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.arc(X+q.dx,Y-q.y,q.r,0,7);x.fill()})};
 const meter=()=>{const r=calc();rr(30,262,150,58,10,'#0f172a','#38bdf8');x.fillStyle='#22d3ee';x.font='900 30px Cairo';x.textAlign='center';x.direction='ltr';x.fillText('pH '+r.ph.toFixed(2),105,302);x.direction='inherit';x.fillStyle='#94a3b8';x.font='700 13px Cairo';x.fillText('مقياس pH',105,277)};
 const bottleUp=(X,Y,ang,col)=>{x.save();x.translate(X,Y);x.rotate(ang);rr(-14,-40,28,46,6,col,'#0f172a');rr(-8,-52,16,14,3,'#e2e8f0','#0f172a');x.fillStyle='#fff';x.font='900 12px Cairo';x.textAlign='center';x.fillText(AC[ai].n,0,-12);x.restore()};
 let ph1=0,pourSnd=0;
 const step=dt=>{stT+=dt;walk+=dt*9;
  bub.forEach(q=>{q.y+=q.v*dt;q.dx+=Math.sin(q.y*.1)*.2});bub=bub.filter(q=>q.y<lvl*86+4);if(lvl>.05&&Math.random()<.35&&bub.length<14)bub.push({dx:(Math.random()-.5)*50,y:2,v:20+Math.random()*30,r:1.5+Math.random()*2.5});
  parts.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=260*dt;q.a-=dt*.7});parts=parts.filter(q=>q.a>0);
  if(st==='enter'){cx+=dt*110;if(cx>=215){cx=215;snd(660,.1,'triangle',.05);setTimeout(()=>snd(880,.14,'triangle',.05),120);st='wait';stT=0;bubble=CU[k].w;mood='n';draw();$('phmsg').textContent=CU[k].nm+' ينتظر طلبه. اختر الحمض والتركيز ثم اضغط «سلّم الطلب».'}}
  else if(st==='pour'){pour=Math.min(1,stT/1.3);lvl=Math.min(.72,pour*.72);lcol=hue(calc().ph);if(stT>.05&&!pourSnd){pourSnd=1;snd(300,.9,'sine',.03)}if(stT>1.5){st='serve';stT=0;pour=0;pourSnd=0}}
  else if(st==='serve'){bx=360-Math.min(1,stT/.7)*120;if(stT>.9){const cu=CU[k],r=calc();tries++;if(Math.abs(r.ph-cu.t)<=.3){const s=tries===1?3:tries===2?2:1;got.push(s);coins+=s*10;st='happy';mood='h';bubble='شكراً جزيلاً! '+SNs(s);for(let i=0;i<22;i++)parts.push({x:cx,y:200,vx:(Math.random()-.5)*260,vy:-120-Math.random()*160,a:1,c:['#fde047','#f472b6','#34d399','#60a5fa'][i%4]});window.YQP&&YQP.good('تمام! '+SNs(s));snd(880,.12,'square',.05);$('phmsg').innerHTML='<b>✔ pH = '+r.ph.toFixed(2)+' '+SNs(s)+'</b><br>'+cu.x}else{st='sad';mood='s';const hi=r.ph>cu.t,sal=AC[ai].ka&&si;bubble=(hi?'pH = '+r.ph.toFixed(1)+' أعلى مما طلبت':'pH = '+r.ph.toFixed(1)+' أقل مما طلبت');snd(180,.2,'sawtooth',.06);window.YQP&&YQP.bad('ليس بعد');$('phmsg').innerHTML='✘ '+(hi?(sal?'قلّل تركيز الملح أو زد تركيز الحمض.':'زد التركيز أو اختر حمضاً أقوى.'):(sal?'زد تركيز الملح أو قلّل تركيز الحمض.':'قلّل التركيز أو اختر حمضاً أضعف، أو أضف ملح الحمض.'))}stT=0;draw()}}
  else if(st==='happy'){jump=Math.abs(Math.sin(stT*7))*16;if(stT>2){jump=0;st='done';stT=0;$('phgo').textContent=k+1<CU.length?'الزبون التالي ➜':'النتيجة ➜';draw()}}
  else if(st==='sad'){if(stT>.5)bx=Math.min(360,bx+dt*300);if(stT>2){lvl=Math.max(0,lvl-dt);}if(stT>2.4){lvl=0;bx=360;st='wait';stT=0;bubble=CU[k].w;mood='n';draw()}}
  else if(st==='leave'){cx-=dt*120;mood='n';if(cx<-70){k++;tries=0;si=0;lvl=0;bx=360;if(k>=CU.length){fin_();return 1}ai=CU[k].mz?2:1;st='enter';cx=-60;stT=0;bubble='';draw()}}
  return 0};
 $('phgo').onclick=()=>{if(st==='done'){st='leave';bubble='';stT=0;$('phmsg').textContent='';$('phgo').textContent='سلّم الطلب';draw();return}if(!can())return;st='pour';stT=0;bubble='';lcol=hue(calc().ph);draw()};
 const fin_=()=>{done=1;const s=Math.max(1,Math.round(got.reduce((a,q)=>a+q,0)/got.length));star('pharm',s);endBox(b.querySelector('.phw'),true,'أنهيت كل الطلبات! '+SNs(s)+' · 🪙 '+coins,()=>pharmGame(),null)};
 let done=0;
 function L(t){if(!document.body.contains(c))return;const dt=Math.min(.05,(t-last)/1000);last=t;if(!done){if(step(dt)){return}
  x.clearRect(0,0,W,H);scene(t);const cu=CU[k];
  person(cx,330,cu.ty==='kid'?.78:1,{ty:cu.ty,walk:st==='enter'||st==='leave',ph:walk,mood:mood,jump:st==='happy'?jump:0,old:cu.ty==='granny'||cu.ty==='grandpa',arms:st==='happy'?'up':'',hold:st==='wait'});
  const pr=st==='pour'||st==='serve';person(600,330,1.02,{ty:'me',mood:'h',arms:pr?'':'',hold:pr});
  counter();meter();beaker(bx,t);
  if(st==='pour'){const bX=bx-4,bY=232-Math.sin(Math.min(1,pour)*Math.PI)*6;bottleUp(bX,bY,2.0-Math.min(.9,pour*3),AC[ai].col);x.strokeStyle=lcol;x.lineWidth=4;x.beginPath();x.moveTo(bX+6,bY+22);x.lineTo(bX+6,326-lvl*86);x.stroke()}
  else{rr(272,296,26,30,6,AC[ai].col);x.fillStyle='#fff';x.font='900 11px Cairo';x.textAlign='center';x.fillText(AC[ai].n,285,316)}
  parts.forEach(q=>{x.globalAlpha=Math.max(0,q.a);x.fillStyle=q.c;x.fillRect(q.x,q.y,6,6);x.globalAlpha=1});
  if(bubble&&(st==='wait'||st==='happy'||st==='sad'||st==='done'))say(bubble,cx+40,48,st==='sad'?'#be123c':st==='wait'?'#0f766e':'#15803d');
  x.fillStyle='rgba(15,23,42,.75)';rr(10,8,190,30,10,'rgba(15,23,42,.8)');x.fillStyle='#fde047';x.font='800 17px Cairo';x.textAlign='center';x.fillText('الزبون '+(k+1)+' / '+CU.length+'  🪙 '+coins,105,29)}
  requestAnimationFrame(L)}
 draw();requestAnimationFrame(L)}

/* ربط الألعاب الجديدة بالبطاقات */
const wrap=(title,fn)=>function(lv){gate(title,()=>fn(typeof lv==='number'?lv:1))};
const NEW={aRace:wrap('🏎️ سباق الأبطال',raceGame),aXO:wrap('❌⭕ إكس أو العلمي',xoGame),aRun:wrap('🍄 مغامرات العالِم الصغير',runGame),aCatch:wrap('🧺 اصطد الصحيح',catchGame)};
ARC.forEach((g,i)=>{const f=g[4];for(const k in NEW){try{if(f===window[k]||(f&&f.name===k)){g[4]=NEW[k]}}catch(e){}}});
ARC.forEach(g=>{if(/سباق/.test(g[1]))g[4]=NEW.aRace;else if(/إكس أو/.test(g[1]))g[4]=NEW.aXO;else if(/ماريو|مغامرات العال|عدّاء|عداء/.test(g[1]))g[4]=NEW.aRun;else if(/اصطد/.test(g[1]))g[4]=NEW.aCatch});
for(const k in NEW){try{window[k]=NEW[k]}catch(e){}}
/* 15 Dec 2026: Snakes & Ladders code removed completely (owner approved on 5 Dec; hidden since 7 Dec, replaced by elements-fall in slot 3). */
{const EC=['⚛️','سقوط العناصر','صنّف العناصر قبل أن تسقط','linear-gradient(135deg,#0ea5e9,#6366f1)',elemGame];let rep=0;for(let i=0;i<ARC.length;i++){if(/السلم|الثعبان/.test(ARC[i][1])){ARC[i]=EC;rep=1;break}}if(!rep){for(let i=0;i<ARC.length;i++){if(/سقوط العناصر/.test(ARC[i][1])){rep=1;break}}}if(!rep)ARC.splice(2,0,EC)}
{const PC=['🧪','صيدلية الحموض','حضّر محلولاً بالـ pH الذي يطلبه الزبون','linear-gradient(135deg,#0d9488,#7c3aed)',pharmGame];let r2=0;for(let i=0;i<ARC.length;i++){if(/صيدلية الحموض/.test(ARC[i][1])){r2=1;break}}if(!r2)ARC.push(PC)}
window.__g3={GS,pool,raceGame,xoGame,runGame,catchGame,elemGame,pharmGame,gate};
})();
