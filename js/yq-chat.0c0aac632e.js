/* نافذة المساعد: حجم أكبر وقراءة أوضح على الحاسوب واللوحي والهاتف بالعرض */
(function(){
'use strict';
var c=document.getElementById('chat');if(!c)return;
var P='body #chat.panel.open',S='@media (min-width:600px),(orientation:landscape){',H='@media (max-height:540px) and (orientation:landscape){';
function both(sel,css){return sel.split(',').map(function(s){return P+s}).join(',')+'{'+css+'}'}
var css=document.createElement('style');
css.textContent=
both('','z-index:2147483000!important')+
S+both('','top:10px!important;bottom:10px!important;right:10px!important;left:auto!important;width:clamp(480px,54vw,780px)!important;max-width:calc(100vw - 20px)!important;height:auto!important;max-height:none!important')+
both('>div:first-child','padding:8px 12px!important;font-size:17px;line-height:1.5')+
both('.yq-chat-close','flex:0 0 44px!important;width:44px!important;height:44px!important')+
both(' #q','font-size:17px!important;min-height:48px')+both(' .ib .btn','min-height:48px;font-size:16px;padding-inline:20px')+
both(' #yqAIbar button, #yqAIbar select','font-size:14px!important;padding:7px 13px!important')+'}'+
both(' #msgs','flex:1 1 auto!important;min-height:0!important;zoom:var(--yqz,1)')+
both(' #yqAIbar, #chat.panel.open .va-tog','flex:0 0 auto!important')+
'@media (max-width:599px) and (orientation:portrait){'+both('>div:first-child','font-size:13.5px;line-height:1.45;padding:7px 10px!important;gap:6px')+'#yqChatTools{gap:3px}#yqChatTools button{min-width:34px;height:34px;padding:0 4px;font-size:13px}}'+
P+'.yq-max{top:6px!important;bottom:6px!important;left:6px!important;right:6px!important;width:auto!important;max-width:none!important;height:auto!important;max-height:none!important}'+
H+both('','top:4px!important;bottom:4px!important;left:4px!important;right:4px!important;width:auto!important;max-width:none!important;border-radius:12px!important')+
both('>div:first-child','padding:3px 10px!important;font-size:14px')+both('>div:first-child .yq-chat-close','flex-basis:38px!important;width:38px!important;height:38px!important')+
both(' #yqAIbar','padding-top:2px!important;padding-bottom:2px!important;flex:none')+both(' #yqAIbar button','font-size:12.5px;padding:4px 10px')+
both(' .va-tog','padding:0 10px!important')+both(' .va-mode','display:none')+
both(' .ib','padding:5px 8px!important')+both(' #q','min-height:40px;font-size:16px!important;padding-top:6px;padding-bottom:6px')+both(' .ib .btn','min-height:40px')+'}'+
/* لوحة المفاتيح ظاهرة */
P+'.yq-kb #yqAIbar,'+P+'.yq-kb .va-tog{display:none!important}'+
'#yqChatTools{display:flex;gap:5px;flex:none;margin-inline-start:auto}#yqChatTools button{min-width:40px;height:40px;padding:0 6px;border:1px solid #d5e1ef;border-radius:11px;background:#f5f8fd;color:#263e56;font:800 15px/1 inherit;cursor:pointer}'+
H+'#yqChatTools button{min-width:38px;height:36px}}'+
'@media (max-width:380px){#chat .yq-chat-name{font-size:13px}}';
document.head.appendChild(css);
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var z=+get('yq_chat_zoom')||(innerWidth>=600&&innerHeight>540?1.15:1);
function zoom(d){z=Math.min(1.8,Math.max(.9,Math.round((z+d)*100)/100));c.style.setProperty('--yqz',z);if(d)set('yq_chat_zoom',z)}
zoom(0);
var tools=document.createElement('span');tools.id='yqChatTools';
function btn(t,l,f){var b=document.createElement('button');b.type='button';b.textContent=t;b.title=l;b.setAttribute('aria-label',l);b.onclick=function(e){e.stopPropagation();f(b)};tools.appendChild(b)}
btn((function(){try{return document.documentElement.lang==='en'||get('yq_lang')==='en'}catch(e){return false}})()?'A−':'أ−','تصغير الخط',function(){zoom(-.15)});
btn((function(){try{return document.documentElement.lang==='en'||get('yq_lang')==='en'}catch(e){return false}})()?'A+':'أ+','تكبير الخط',function(){zoom(.15)});
btn('⛶','تكبير النافذة أو تصغيرها',function(){c.classList.toggle('yq-max')});
function mount(){var h=c.firstElementChild;if(!h||tools.parentNode===h)return;var x=h.querySelector('.yq-chat-close,button[aria-label="إغلاق المساعد العلمي"]');if(x&&x.parentNode===h)h.insertBefore(tools,x);else h.appendChild(tools)}
/* على اللمس: تتقلص النافذة فوق لوحة المفاتيح */
var vv=window.visualViewport,kb=false;
function fit(){if(!vv)return;var on=c.classList.contains('open')&&vv.scale<1.05&&innerHeight-vv.height>120&&c.contains(document.activeElement);
 if(on){kb=true;if(!c.classList.contains('yq-kb'))c.classList.add('yq-kb');c.style.setProperty('top',(vv.offsetTop+4)+'px','important');c.style.setProperty('height',(vv.height-8)+'px','important');c.style.setProperty('max-height','none','important');c.style.setProperty('bottom','auto','important')}
 else if(kb){kb=false;c.classList.remove('yq-kb');['top','height','max-height','bottom'].forEach(function(p){c.style.removeProperty(p)})}}
if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);c.addEventListener('focusout',function(){setTimeout(fit,250)})}
new MutationObserver(function(){mount();fit()}).observe(c,{attributes:true,attributeFilter:['class']});
mount();setTimeout(mount,1500);addEventListener('load',function(){setTimeout(mount,600)});
})();
