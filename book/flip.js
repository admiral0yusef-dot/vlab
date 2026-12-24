"use strict";
(function(){
var KEY="vlab_flip_v1",S={},book=document.getElementById("book"),stage=document.getElementById("stage"),P=[],starts=[],cur=0,two=false,leaves=[],edges=[],B;
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S.w=S.w||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var MATH=/[A-Za-zΔ0-9()\[\]{}\/=+−\-*×÷→⇌°^_.|′>ˣʸ²³⁺⁻₀-₉· ]+/g;
function tx(v){return String(v==null?"":v).split(MATH).length<2?esc(v):String(v).replace(MATH,function(m){var a=m.match(/^\s*/)[0],z=m.match(/[\s.]*$/)[0],c=m.slice(a.length,m.length-z.length);
 if(!/[A-Za-zΔ]/.test(c)||c.split("(").length!==c.split(")").length||c.split("[").length!==c.split("]").length)return esc(m);return esc(a)+'<bdi dir="ltr">'+esc(c)+"</bdi>"+esc(z)})}
var SEC=[["idea","الفكرة","#0b6b7d"],["laws","القوانين","#6b4fa0"],["figs","الصور","#1a7f4b"],["exp","التجربة","#d2601a"],["sheet","ورقة العمل","#8a5a00"],["q","أسئلة","#b3261e"]];
var LS={};
function head(u,l,i){return'<div class="chip">الوحدة '+u.n+" · "+esc(l.t)+'</div><h2>'+SEC[i][1]+"</h2>"}
var R={
idea:function(l){return"<p><b>"+tx(l.idea)+"</b></p>"+(l.points||[]).map(function(p,i){return'<details class="layer"'+(i?"":" open")+"><summary>فكرة "+(i+1)+"</summary><p>"+tx(p)+"</p></details>"}).join("")+(l.mistakes||[]).map(function(m){return'<div class="mis"><b>انتبه:</b> '+tx(m)+"</div>"}).join("")+'<p class="chip">للتوسع: كتاب الطالب، الصفحات '+l.pages[0]+"–"+l.pages[1]+"</p>"},
laws:function(l){return(l.laws||[]).map(function(w){return'<div class="law"><span>'+tx(w[0])+'</span><bdi dir="ltr">'+esc(w[1])+"</bdi><small>"+tx(w[2])+"</small></div>"}).join("")},
figs:function(l){return(l.figs||[]).map(function(f){return"<figure>"+(FIGS[f[0]]?FIGS[f[0]]():"")+"<figcaption>"+tx(f[1])+"</figcaption></figure>"}).join("")+'<p class="chip">رسوم توضيحية من VLab.</p>'},
exp:function(l){return l.exps.map(function(e){return"<p><b>"+esc(e.name)+"</b></p>"+(e.vars.length?'<p class="chip">غيّر: '+e.vars.map(esc).join("، ")+"</p>":"")+'<button class="pri" data-url="'+esc(e.url)+'">▶ شغّل التجربة</button>'}).join("")+'<p>قبل التشغيل توقّع النتيجة، ثم جرّب وسجّل ما شاهدته:</p><textarea data-k="'+l.id+'-obs" aria-label="ملاحظاتي">'+esc(S.w[l.id+"-obs"])+'</textarea><button class="pri" data-go="report" data-l="'+l.id+'">كتابة تقرير التجربة</button>'},
sheet:function(l){return(l.sheet||[]).map(function(s,i){var k=l.id+"-"+i;return'<div class="q"><div><b>'+(i+1)+".</b> "+tx(s[0])+'</div><textarea data-k="'+k+'" aria-label="إجابتي">'+esc(S.w[k])+'</textarea><details><summary>الإجابة النموذجية</summary><div class="ans">'+tx(s[1])+"</div></details></div>"}).join("")+'<button class="pri" data-print="'+l.id+'">🖨 طباعة ورقة العمل</button>'},
q:function(l){return l.q.map(function(q,i){var o=[0,1,2,3].sort(function(a,b){return((a*7+i*3)%5)-((b*7+i*3)%5)});return'<div class="q" data-a="'+q.a+'"><div><b>'+(i+1)+".</b> "+tx(q.q)+"</div>"+o.map(function(k){return'<button class="opt" data-o="'+k+'">'+tx(q.o[k])+"</button>"}).join("")+'<div class="ans" hidden>'+tx(q.e)+"</div></div>"}).join("")}};
function pages(){P=[];starts=[];
 var atom='<svg viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="2.5"><ellipse cx="50" cy="50" rx="44" ry="17"/><ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="17" transform="rotate(120 50 50)"/><circle cx="50" cy="50" r="7" fill="#ffc42e" stroke="none"/></svg>';
 P.push({h:'<div class="cover">'+atom+"<h1>"+esc(B.title)+"<br>"+esc(B.sub)+'</h1><div>ملخص تفاعلي: أفكار وقوانين وصور وتجارب وأوراق عمل</div><button data-turn="1">افتح الكتاب</button></div>'});
 var toc={h:""};P.push(toc);var t='<div class="pg toc"><h2>الفهرس</h2>';
 B.units.forEach(function(u){t+="<h3>الوحدة "+u.n+": "+esc(u.t)+"</h3>";u.lessons.forEach(function(l){LS[l.id]={u:u,l:l};starts.push({id:l.id,at:P.length});t+='<button data-jump="'+P.length+'">'+esc(l.t)+"</button>";
   SEC.forEach(function(s,i){P.push({l:l.id,s:i,h:'<div class="pg" style="--c:'+s[2]+'">'+head(u,l,i)+R[s[0]](l)+"</div>"})})})});
 toc.h=t+"</div>";}
function size(){var W=stage.clientWidth-24,H=stage.clientHeight-24;two=W>=820&&H>=380;var pw=two?Math.min(480,W/2):Math.min(480,W),ph=Math.min(H,two?pw*1.5:pw*1.9);return{pw:pw,ph:ph}}
function layout(){var z=size();book.style.width=(two?z.pw*2:z.pw)+"px";book.style.height=z.ph+"px";book.className=two?"two":"one";
 leaves.forEach(function(l){l.style.width=z.pw+"px"});return z}
function build(){leaves=[];book.innerHTML="";var z=size(),step=two?2:1;
 edges=[0,1].map(function(){var e=document.createElement("div");e.className="edge";book.appendChild(e);return e});
 for(var i=0;i<P.length;i+=step){var L=document.createElement("div");L.className="leaf";
  [0,1].forEach(function(s){var f=document.createElement("div");f.className="face "+(s?"back":"front");var n=two?i+s:(s?-1:i);if(n>=0&&P[n]){f.dataset.p=n}L.appendChild(f)});
  book.appendChild(L);leaves.push(L)}
 layout()}
/* leaf k is turned when its front page is behind the reader */
function flipped(){return two?Math.ceil(cur/2):cur}
function fill(f){var n=f.dataset.p;if(n!==undefined&&!f.firstChild){f.innerHTML=P[n].h+(+n?'<span class="num">'+n+"</span>":"")}}
var timer;
function render(prevK){var k=flipped(),N=leaves.length,z=size();
 leaves.forEach(function(L,i){var t=i<k,moving=prevK!==undefined&&i>=Math.min(prevK,k)&&i<Math.max(prevK,k);
  L.style.display=Math.abs(i-k)>2&&!moving?"none":"";
  L.style.zIndex=moving?N+5-Math.abs(i-k):(t?i:N-i);
  L.style.transform="rotateY("+(t?180:0)+"deg) translateZ("+(moving?1:0)+"px)";
  if(Math.abs(i-k)<=2||moving)[].forEach.call(L.children,fill);
  L.children[0].classList.toggle("on",i===k);L.children[1].classList.toggle("on",two&&i===k-1);
  [].forEach.call(L.children,function(f){f.inert=!f.classList.contains("on")})});
 clearTimeout(timer);timer=setTimeout(function(){leaves.forEach(function(L,i){L.style.zIndex=i<k?i:N-i;L.style.display=i===k||i===k-1||i===k+1?"":"none"})},900);
 var closed=two&&k===0;book.style.transform=(closed?"translateX("+z.pw/2+"px) ":"")+"rotateX("+(two?5:0)+"deg)";
 var w=Math.min(10,2+(N-k)/5),w2=Math.min(10,2+k/5);
 if(two){edges[0].style.cssText="left:"+(-w)+"px;width:"+(z.pw+w)+"px;opacity:"+(k<N?1:0);edges[1].style.cssText="right:"+(-w2)+"px;width:"+(z.pw+w2)+"px;opacity:"+(k?1:0)}
 else{edges[0].style.cssText="left:"+(-w)+"px;width:"+(z.pw+w)+"px";edges[1].style.display="none"}
 var vis=two?[2*k-1,2*k].filter(function(n){return n>=0&&n<P.length}):[cur];
 document.getElementById("pos").textContent=vis[0]===0?"الغلاف":"صفحة "+vis.join("–")+" / "+(P.length-1);
 document.getElementById("prev").disabled=cur<=0;document.getElementById("next").disabled=two?2*k>=P.length:cur>=P.length-1;
 ribbons(vis);S.page=cur;save()}
function ribbons(vis){var el=document.getElementById("ribbons"),p=null;vis.forEach(function(n){if(!p&&P[n]&&P[n].l)p=P[n]});
 if(!p){el.innerHTML="";return}var st=starts.filter(function(s){return s.id===p.l})[0].at;
 el.innerHTML=SEC.map(function(s,i){var on=vis.indexOf(st+i)>=0;return'<button style="--c:'+s[2]+'" data-jump="'+(st+i)+'"'+(on?' aria-current="true"':"")+">"+s[1]+"</button>"}).join("")}
function go(n){var max=P.length-1,k0=flipped();n=Math.max(0,Math.min(max,n));if(two&&n%2)n+=0;cur=n;render(k0)}
function turn(d){if(two){var k=flipped()+d;if(k<0||2*k>P.length)return;go(2*k===0?0:Math.min(P.length-1,2*k))}else go(cur+d)}
function openLab(u){var box=document.getElementById("lab"),f=document.createElement("iframe");f.src=u;f.title="التجربة";f.allow="fullscreen; autoplay";box.appendChild(f);box.hidden=false;document.getElementById("close").focus()}
function closeLab(){var box=document.getElementById("lab"),f=box.querySelector("iframe");if(f)f.remove();box.hidden=true}
function print(id){var x=LS[id];document.getElementById("paper").innerHTML="<h2>ورقة عمل: "+esc(x.l.t)+"</h2><p>الاسم: ................................ الشعبة: ..........</p>"+x.l.sheet.map(function(s,i){return"<p><b>"+(i+1)+".</b> "+tx(s[0])+'</p><div class="line"></div><div class="line"></div>'}).join("");window.print()}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset;
 if(t.id==="next")turn(1);else if(t.id==="prev")turn(-1);else if(t.id==="tocb")go(1);else if(t.id==="close")closeLab();
 else if(d.turn)turn(1);else if(d.jump)go(+d.jump);else if(d.url)openLab(d.url);else if(d.print)print(d.print);
 else if(d.go)location.href="read.html#/"+B.id+"/"+d.l+"/"+d.go;
 else if(d.o!==undefined){var q=t.closest(".q"),a=q.dataset.a;[].forEach.call(q.querySelectorAll(".opt"),function(b){b.disabled=true;if(b.dataset.o===a)b.classList.add("ok")});if(d.o!==a)t.classList.add("no");q.querySelector(".ans").hidden=false}});
document.addEventListener("input",function(e){var k=e.target.dataset.k;if(k){S.w[k]=e.target.value;save()}});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeLab();if(/TEXTAREA|INPUT/.test(e.target.tagName)||!document.getElementById("lab").hidden)return;if(e.key==="ArrowLeft")turn(1);if(e.key==="ArrowRight")turn(-1)});
var sx,sy;stage.addEventListener("touchstart",function(e){sx=e.target.closest("textarea")?null:e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
stage.addEventListener("touchend",function(e){if(sx==null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)turn(dx>0?1:-1)},{passive:true});
function get(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})}
get("data/library.json").then(function(L){return get("data/"+L[0].id+".json")}).then(function(b){B=b;pages();build();cur=Math.min(S.page||0,P.length-1);render();
 var w=two,tm;window.addEventListener("resize",function(){clearTimeout(tm);tm=setTimeout(function(){if(document.activeElement&&document.activeElement.tagName==="TEXTAREA")return;var z=size();if(two!==w){w=two;build()}else layout();render()},150)})
}).catch(function(){book.innerHTML='<p style="color:#fff">تعذر تحميل الكتاب. تأكد من الإنترنت ثم أعد فتح الصفحة.</p>'});
})();
