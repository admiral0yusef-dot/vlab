/* نماذج ثلاثية الأبعاد داخل تجارب الخلية (orgn) والمجهر (micro) وجسم الإنسان (anat) */
(function(){
'use strict';
var PAGES={orgn:{src:'/cell3d/?embed=1',title:'نموذج الخلية ثلاثي الأبعاد',img:2},micro:{src:'/cell3d/?embed=1&micro=1',title:'خلية ثلاثية الأبعاد تحت المجهر',img:-1},anat:{src:'/body3d/?embed=1',title:'نموذج جسم الإنسان ثلاثي الأبعاد',img:-1}};
var css=document.createElement('style');
css.textContent='#lab.yq3d #yqStage .yqView{height:auto!important;max-height:none!important;align-self:stretch!important}'+
'@media (orientation:portrait){#lab.yq3d #yqStage #rw{grid-template-rows:minmax(330px,57vh) minmax(0,1fr)!important}}'+
'#lab.yq3d:not(.yq3dimg) #cv{visibility:hidden!important}#lab.yq3d:not(.yq3dimg) .yqRot{display:none!important}#lab.yq3d.yq3dimg #yq3dbox{display:none}'+
'#yq3dbox{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;background:#0b1a2b}#yq3dbox iframe{width:100%;height:100%;border:0;display:block}'+
'#yq3dfs{position:absolute;top:6px;left:6px;border:1px solid #ffffff55;background:#061220cc;color:#fff;border-radius:8px;padding:2px 9px;font-size:15px;cursor:pointer}';
document.head.appendChild(css);
var frame=null,timer=0,last='';
function inputs(){return [].slice.call(document.querySelectorAll('#ctls input[type=range]'))}
function english(){try{return sessionStorage.getItem('yq_en')==='1'||localStorage.getItem('yq_lang')==='en'}catch(e){return false}}
function drop(){clearInterval(timer);frame=null;last='';var st=document.getElementById('yqStage');if(st)st.classList.remove('yq3d');var lab=document.getElementById('lab'),b=document.getElementById('yq3dbox');if(lab)lab.classList.remove('yq3d','yq3dimg');if(b)b.remove()}
function sync(force){
 if(!frame||!frame.isConnected){drop();return}
 var v=inputs().map(function(i){return +i.value}),k=v.join();if(!v.length||(!force&&k===last))return;last=k;
 var p=PAGES[cur&&cur[3]];if(!p){drop();return}
 document.getElementById('lab').classList.toggle('yq3dimg',p.img>=0&&v[p.img]===1);
 frame.contentWindow.postMessage({yq3d:1,v:v},location.origin);
}
function attach(){
 try{
  var p=PAGES[cur&&cur[3]];if(!p||english())return;
  var lab=document.getElementById('lab'),cv=document.getElementById('cv'),view=cv&&cv.closest('.yqView');if(!lab||!view)return;
  lab.classList.add('yq3d');var st=document.getElementById('yqStage');if(st)st.classList.add('yq3d');setTimeout(function(){dispatchEvent(new Event('resize'))},60);
  var box=document.createElement('div');box.id='yq3dbox';
  box.innerHTML='<iframe title="'+p.title+'" allow="fullscreen" src="'+p.src+'"></iframe><button type="button" id="yq3dfs" aria-label="ملء الشاشة">⛶</button>';
  view.appendChild(box);frame=box.firstChild;
  box.lastChild.onclick=function(){var q=box.requestFullscreen||box.webkitRequestFullscreen;if(q)q.call(box)};
 }catch(e){drop()}
}
var open=window.open_;
window.open_=function(){drop();var r=open.apply(this,arguments);attach();return r};
/* الرابط المباشر (?exp=) وصفحات التجارب تفتح التجربة قبل تحميل هذا الملف */
function late(){var lab=document.getElementById('lab');if(!frame&&lab&&lab.getClientRects().length&&typeof cur!=='undefined'&&cur)attach()}
late();addEventListener('load',function(){setTimeout(late,300)});
addEventListener('message',function(e){
 var m=e.data;if(!frame||e.origin!==location.origin||e.source!==frame.contentWindow||!m||m.yq3d!==1)return;
 if(m.fail){drop();return}
 if(m.ready){clearInterval(timer);sync(true);timer=setInterval(sync,250);return}
 var a=inputs(),map=cur[3]==='orgn'?{t:0,o:1}:cur[3]==='micro'?{t:0}:{o:0,sk:3};
 Object.keys(map).forEach(function(k){var i=a[map[k]];if(k in m&&i&&+i.value!==+m[k]){i.value=m[k];i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}});
});
})();
