/* VLab XP الموحد — مكافأة لكل إنجاز مرة واحدة فقط. ES5. */
(function(){
'use strict';
if(window.YQXP)return;
var LS=null;try{LS=window.localStorage;LS.getItem('x')}catch(e){return}
function get(k){try{return LS.getItem(k)}catch(e){return null}}
function set(k,v){try{LS.setItem(k,v);return true}catch(e){return false}}
function parse(s){try{var o=JSON.parse(s);return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch(e){return null}}
function num(v){v=Number(v);return isFinite(v)&&v>0?v:0}
var JOR={b1:50,b2:50,b3:50,b4:50,b5:50,b6:50,clean:20,secret:20,door1:30,neutral:30,k10:15,k50:15,nh5:15,s10:15,cards:15,coins:15,speed:15,lv5:15};
var jRaw=null,jAch={};
function jordan(){var r=get('jg_save_v1');if(r===jRaw)return jAch;jRaw=r;var o=r&&parse(r);jAch=(o&&o.save&&o.save.ach)||{};return jAch}
/* كل الإنجازات المحققة حاليًا: معرّف ← قيمة XP */
function items(){var o={},i,k,m,s,n;
 for(i=0;i<LS.length;i++){k=LS.key(i);m=k&&/^yq_g_(atomguard|duck)_(\d{1,2})$/.exec(k);if(!m)continue;s=num(get(k));if(s<1||s>3||s!==Math.floor(s))continue;
  o[m[1]+':'+m[2]]=20;for(n=1;n<=s;n++)o[m[1]+':'+m[2]+':'+n]=10}
 var br=parse(get('yq_bridge'));if(br&&br.best)Object.keys(br.best).forEach(function(l){var v=Math.min(3,Math.floor(num(br.best[l])));if(!v||!/^\d{1,2}$/.test(l))return;o['bridge:'+l]=20;for(var q=1;q<=v;q++)o['bridge:'+l+':'+q]=10});
 n=Math.min(15,Math.floor(num(get('yq_escape_stage'))));for(i=1;i<=n;i++)o['escape:'+i]=15;
 var off=parse(get('offroadLegends.save.v1'));if(off&&off.ch)Object.keys(off.ch).forEach(function(c){if(off.ch[c]&&/^c([1-9]|1[0-5])$/.test(c))o['offroad:'+c]=30});
 var sc=parse(get('scity_save_v1'));if(sc&&sc.done)Object.keys(sc.done).forEach(function(c){if(/^(chem|phys|bio|earth|sea)$/.test(c))o['scity:'+c]=30});
 var a=jordan();Object.keys(JOR).forEach(function(id){if(a[id])o['jordan:'+id]=JOR[id]});
 return o}
function pgGlobal(){try{return (typeof PG!=='undefined'&&PG)?PG:null}catch(e){return null}}
function backup(){var d={},i,k;for(i=0;i<LS.length;i++){k=LS.key(i);if(k&&/^(yq_g_|yq_bridge$|yq_escape|ylab_pg$|offroadLegends|jg_save|scity_save)/.test(k))d[k]=get(k)}
 if(!set('yq_backup_h1',JSON.stringify({at:new Date().toISOString(),data:d}))){Object.keys(d).forEach(function(k){if(k.indexOf('jg_')===0)delete d[k]});set('yq_backup_h1',JSON.stringify({at:new Date().toISOString(),partial:1,data:d}))}}
function sum(c){var t=0;Object.keys(c).forEach(function(k){t+=num(c[k])});return t}
function toastOwn(t){var d=document.createElement('div');d.textContent=t;d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147483000;background:#1e1b4b;color:#fde68a;border:1px solid #6366f1;border-radius:14px;padding:10px 18px;font:800 15px Cairo,Tahoma,sans-serif;pointer-events:none;direction:rtl;white-space:nowrap';document.body.appendChild(d);setTimeout(function(){d.parentNode&&d.parentNode.removeChild(d)},2600)}
/* يضيف إلى ylab_pg الفرق بين مجموع السجل وما أُضيف سابقًا (xg). الكتابة واحدة فلا يتكرر. */
function apply(total){var G=pgGlobal(),raw=get('ylab_pg'),st=raw!==null?parse(raw):null;if(raw!==null&&!st)return 0;
 var p=G||st||{xp:0,lv:1,wins:0,plays:0,st:{},b:[],run:0};
 if(G&&st){G.xp=Math.max(num(G.xp),num(st.xp));G.xg=Math.max(num(G.xg),num(st.xg));G.lv=Math.max(num(G.lv),num(st.lv))}
 var d=total-num(p.xg);if(d<=0)return 0;
 p.xg=total;
 if(G&&typeof award==='function'){award(d)}
 else{var before=num(p.lv)||1;p.xp=num(p.xp)+d;p.lv=Math.max(before,Math.floor(Math.sqrt(p.xp/60))+1);if(!Array.isArray(p.b))p.b=[];
  if(p.xp>=100&&p.b.indexOf('x100')<0)p.b.push('x100');if(p.xp>=500&&p.b.indexOf('x500')<0)p.b.push('x500');
  set('ylab_pg',JSON.stringify(p));toastOwn('⚡ +'+d+' XP'+(p.lv>before?' · المستوى '+p.lv:''))}
 return d}
var last=null;
function sync(){
 var raw=get('yq_xp_v1'),L=raw!==null?parse(raw):null,now=items();
 if(L&&L.v>1)return 0; /* سجل من إصدار أحدث: لا يُلمس */
 if(!L||!L.claimed){ /* أول تشغيل: الإنجازات القديمة تُسجَّل دون XP بأثر رجعي */
  if(raw!==null)set('yq_xp_corrupt',raw);else backup();
  var c={};Object.keys(now).forEach(function(k){c[k]=0});set('yq_xp_v1',JSON.stringify({v:1,at:new Date().toISOString(),claimed:c}));return 0}
 var ch=false;Object.keys(now).forEach(function(k){if(!(k in L.claimed)){L.claimed[k]=now[k];ch=true}});
 if(ch&&!set('yq_xp_v1',JSON.stringify(L)))return 0;
 return apply(sum(L.claimed))}
function run(){try{var d=sync();if(d>0&&window.YQCore&&YQCore.refresh)YQCore.refresh()}catch(e){}}
window.YQXP={sync:sync,items:items,total:function(){var L=parse(get('yq_xp_v1'));return L&&L.claimed?sum(L.claimed):0}};
function boot(){run();setInterval(run,2000);addEventListener('storage',run);addEventListener('pagehide',run);document.addEventListener('visibilitychange',run)}
if(document.readyState==='complete')setTimeout(boot,0);else addEventListener('load',boot);

/* ===== صفحات مستقلة: الصوت العام ===== */
var vol=function(){var a=parse(get('yq_audio_v1'));if(!a)return 1;if(a.mute)return 0;var m=a.master===undefined?1:num(a.master),s=a.sfx===undefined?1:num(a.sfx);return Math.min(1,m*s)};
var standalone=!/\/games\/?$/.test(location.pathname)&&/\/(bridge-game|offroad)\//.test(location.pathname);
if(standalone&&window.AudioNode){var con=AudioNode.prototype.connect,gs=[];AudioNode.prototype.connect=function(t){try{var c=this.context;if(c&&t===c.destination&&this!==c.__yqX){if(!c.__yqX){c.__yqX=c.createGain();c.__yqX.gain.value=vol();con.call(c.__yqX,c.destination);gs.push(c.__yqX)}var a=[].slice.call(arguments);a[0]=c.__yqX;return con.apply(this,a)}}catch(e){}return con.apply(this,arguments)};
 addEventListener('storage',function(e){if(e.key==='yq_audio_v1')gs.forEach(function(g){g.gain.value=vol()})})}

/* ===== مختبر الأردن الذكي: دورة الحياة الموحدة ===== */
if(/\/jordan-lab\//.test(location.pathname)){var was='';
 var emit=function(n){try{document.dispatchEvent(new CustomEvent('yqcore:'+n,{detail:{game:'jordan'}}))}catch(e){}};
 var G=function(){return window.JG&&JG.G};
 window.YQGame={id:'jordan',isPaused:function(){return !!(G()&&G().mode==='play'&&G().paused)},pause:function(){var g=G();if(g&&g.mode==='play'&&!g.paused)g.togglePause()},resume:function(){var g=G();if(g&&g.mode==='play'&&g.paused)g.onScreenAction('resume')},end:function(){var g=G();if(g&&g.mode==='play'){g.onScreenAction('quit')}}};
 setInterval(function(){var g=G();if(!g)return;var s=g.mode==='play'?(g.paused?'pause':'play'):'off';if(s===was)return;if(s==='play')emit(was==='pause'?'resume':'start');else if(s==='pause')emit('pause');else if(was)emit('end');was=s},300)}
})();
