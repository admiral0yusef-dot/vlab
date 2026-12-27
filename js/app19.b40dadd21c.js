(function(){var $=function(i){return document.getElementById(i)},loaded=false;var HTTPJ=/^https?:$/.test(location.protocol);try{var tw0=$('tw'),jl0=$('jl');if(tw0&&jl0&&tw0.parentNode)tw0.parentNode.insertBefore(jl0,tw0.nextSibling)}catch(e){}
try{if(typeof V_!=='undefined'&&Array.isArray(V_)&&!V_.includes('jl'))V_.push('jl')}catch(e){}
var TXT='🕹️ مختبر الأردن 3D';
function addTab(){var tabs=$('tabs');if(!tabs)return;var b=tabs.querySelector('[data-v="sc"]');if(b)return;b=document.createElement('button');b.className='chip jl-chip';b.dataset.v='sc';b.textContent='🚗 يلا نلف عمّان';b.title='يلا نلف عمّان: لعبة عالم مفتوح ثلاثية الأبعاد في عمّان';b.setAttribute('onclick',"location.href=/^https?:$/.test(location.protocol)?'/science-city/':'https://www.vlabjo.com/science-city/'");b.style.cssText='background:linear-gradient(135deg,#7c3aed,#0ea5e9);color:#fff;border-color:transparent;font-weight:900';var ref=tabs.querySelector('[data-v="tw"]')||tabs.querySelector('[data-v="ab"]');tabs.insertBefore(b,ref||null)}
addTab();setTimeout(addTab,150);setTimeout(addTab,800);setTimeout(addTab,2600);
function load(){if(loaded)return;loaded=true;$('jlWrap').hidden=false;function set(){$('jlIf').srcdoc=window.JL_SRC}if(window.JL_SRC){set();return}var s=document.createElement('script');s.src='js/jl-src.4a7f15c794.js';s.onload=set;s.onerror=function(){loaded=false;s.remove();$('jlWrap').hidden=true};document.head.appendChild(s)}
function gwin(){try{return $('jlIf').contentWindow}catch(e){return null}}
function fs(){load();var w=$('jlWrap');var r=w.requestFullscreen||w.webkitRequestFullscreen;var ok=false;if(r){try{var p=r.call(w);ok=true;if(p&&p.catch)p.catch(function(){css(true)})}catch(e){ok=false}}if(!ok)css(true);setTimeout(function(){try{$('jlIf').focus()}catch(e){}},300)}
function css(on){var w=$('jlWrap');w.classList.toggle('fs',on);$('jlX').hidden=!on;document.documentElement.style.overflow=on?'hidden':''}
$('jlPlay').onclick=function(){load();setTimeout(function(){$('jlWrap').scrollIntoView({behavior:'smooth',block:'start'});try{$('jlIf').focus()}catch(e){}},100);if(matchMedia('(pointer:coarse)').matches)fs()};
$('jlFull').onclick=fs;$('jlX').onclick=function(){css(false)};
var og=window.go;if(typeof og==='function')window.go=function(v){if(v==='jl'&&HTTPJ){location.href='/jordan-lab/';return}var r=og.apply(this,arguments);var p=$('jl');if(p)p.style.display=v==='jl'?'block':'none';
 var w=gwin();if(w&&w.JG&&w.JG.G){try{var G=w.JG.G;if(v!=='jl'){if(G.mode==='play'&&!G.paused)G.togglePause();if(w.JG.Audio.ctx)w.JG.Audio.ctx.suspend()}else if(w.JG.Audio.ctx)w.JG.Audio.ctx.resume()}catch(e){}}
 if(v==='jl')addTab();return r};
})();