window.__yqX["b36cf0725c"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,SOL=__e.SOL,conc=__e.conc,L=__e.L,M=__e.M,advance=__e.advance,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),s=SOL[P.sol],c=conc(P.m,P.V,P.sol);
   var res=L('المولارية M هي عدد مولات المذاب في لتر واحد من المحلول: M = n ÷ V(L)، حيث n = m ÷ Mr. عند التخفيف بإضافة ماء يبقى عدد المولات ثابتًا فيقل التركيز (M₁V₁ = M₂V₂). فوق حد الذائبية يترسب الفائض ولا يزيد التركيز · المذاب: '+s.n+' (Mr = '+s.mr+') · m = '+P.m+' g · n = '+c.n.toFixed(3)+' mol · V = '+P.V+' mL · M = '+c.M.toFixed(3)+' mol/L',
    'Molarity M is the moles of solute in one litre of solution: M = n ÷ V(L), with n = m ÷ Mr. Adding water keeps the moles constant so the concentration drops (M₁V₁ = M₂V₂). Above the solubility limit the excess settles and the concentration stops rising · Solute: '+s.e+' (Mr = '+s.mr+') · m = '+P.m+' g · n = '+c.n.toFixed(3)+' mol · V = '+P.V+' mL · M = '+c.M.toFixed(3)+' mol/L');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    if(!M.ready){M.V=P.V;advance(P,0)}
    if(dt>0){
     M.t+=dt;advance(P,dt);
     var key=P.sol+'|'+P.m+'|'+P.V;
     if(key!==M.key||Math.abs(P.V-M.V)>.5){M.key=key;M.still=0}else M.still+=dt;
     if(M.still>=3&&M.logged!==key&&P.m>0){var cc=conc(P.m,P.V,P.sol);M.rows.push({sol:P.sol,m:P.m,n:cc.n,V:P.V,M:cc.M});if(M.rows.length>4)M.rows.shift();M.logged=key}}
    draw(P);
   }catch(e){console.warn('JavaLab Molarity',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('M = n ÷ V',320,160,'#fff',16)}
   return res})};
