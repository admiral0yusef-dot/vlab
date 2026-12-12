/* رموز الحالة الفيزيائية (s) (l) (g) (aq) بخط صغير في كل المعادلات */
(function(){
  var RS=/\((?:aq|g|s|l)\)/g, SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,CANVAS:1,SVG:1,svg:1,TITLE:1,NOSCRIPT:1,CODE:1,PRE:1};
  function skip(n){for(var e=n.parentNode;e&&e.nodeType===1;e=e.parentNode){if(SKIP[e.nodeName]||e.className==='yqst'||e.isContentEditable)return true}return false}
  /* ما قبل الرمز صيغة كيميائية، وليس كلمة أو وحدة قياس */
  function chem(before){var m=before.replace(/[\s ‎‏⁦-⁩]+$/,'').match(/[^\s ]*$/),t=m?m[0]:'';
    return /[A-Z₀-₉⁺⁻\]\)]/.test(t)&&!/[a-z]{2}|[ء-ي]/.test(t)}
  function prevText(n){var s='',p=n;while(p&&s.length<12){while(p&&!p.previousSibling){p=p.parentNode;if(!p||/^(DIV|P|LI|TD|BODY|BUTTON|LABEL)$/.test(p.nodeName))return s}if(!p)break;p=p.previousSibling;s=(p.textContent||'')+s}return s}
  function fix(n){var d=n.nodeValue;RS.lastIndex=0;if(!RS.test(d)||!n.parentNode||skip(n))return;
    var f=null,last=0,m,pre=prevText(n);RS.lastIndex=0;
    while((m=RS.exec(d))){if(!chem(pre+d.slice(0,m.index)))continue;
      if(!f)f=document.createDocumentFragment();
      f.appendChild(document.createTextNode(d.slice(last,m.index)));
      var s=document.createElement('span');s.className='yqst';s.style.cssText='font-size:.66em';s.textContent=m[0];f.appendChild(s);last=m.index+m[0].length}
    if(f){f.appendChild(document.createTextNode(d.slice(last)));n.parentNode.replaceChild(f,n)}}
  function walk(r){if(r.nodeType===3){fix(r);return}if(r.nodeType!==1||SKIP[r.nodeName])return;
    var w=document.createTreeWalker(r,4,null,false),a=[],n;while((n=w.nextNode()))a.push(n);for(var i=0;i<a.length;i++)fix(a[i])}
  var q=[],busy=false;
  function flush(){busy=false;var l=q;q=[];for(var i=0;i<l.length;i++)if(l[i].isConnected!==false)walk(l[i])}
  function add(n){q.push(n);if(!busy){busy=true;(window.requestAnimationFrame||setTimeout)(flush)}}
  function start(){walk(document.body);if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')add(m.target);else for(var j=0;j<m.addedNodes.length;j++)add(m.addedNodes[j])}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
  window.yqStateSmall=walk;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
