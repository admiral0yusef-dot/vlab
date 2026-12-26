window.__yqX["292eb41e3a"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,chem=__e.chem,SOL=__e.SOL,L=__e.L,f2=__e.f2,sci=__e.sci,M=__e.M,advance=__e.advance,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),C=chem(P.sol,P.dil),s=SOL[P.sol];
   var res=L('الرقم الهيدروجيني pH = −log[H₃O⁺]. المحلول الحمضي تزيد فيه [H₃O⁺] عن [OH⁻] فيكون pH أقل من 7، والقاعدي العكس، والمتعادل pH = 7. دائمًا pH + pOH = 14 و [H₃O⁺][OH⁻] = 10⁻¹⁴ عند 25°C. كل وحدة pH تعني تغيّرًا مقداره عشرة أضعاف في [H₃O⁺] · المحلول: '+s.n+' · pH = '+f2(C.pH)+' · [H₃O⁺] = '+sci(C.H)+' mol/L · [OH⁻] = '+sci(C.OH)+' mol/L (نموذج مبسّط للتخفيف: الأحماض والقواعد الضعيفة تتغير بنصف وحدة لكل ×10).',
    'pH = −log[H₃O⁺]. In an acidic solution [H₃O⁺] is larger than [OH⁻] so pH < 7; the opposite for a basic one; neutral pH = 7. Always pH + pOH = 14 and [H₃O⁺][OH⁻] = 10⁻¹⁴ at 25°C. One pH unit means a ten-fold change in [H₃O⁺] · Solution: '+s.e+' · pH = '+f2(C.pH)+' · [H₃O⁺] = '+sci(C.H)+' mol/L · [OH⁻] = '+sci(C.OH)+' mol/L (simplified dilution model: weak acids and bases change by half a unit per ×10).');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    if(M.sel!==P.sol){M.sel=P.sol;M.dip=0}
    if(!M.parts.length&&dt===0)advance(C,.02);
    if(dt>0){
     M.t+=dt;M.dip=Math.min(1,M.dip+dt/1.1);advance(C,dt);
     var key=P.sol+'|'+P.dil;
     if(key!==M.key){M.key=key;M.still=0}else M.still+=dt;
     if(M.still>=3&&M.logged!==key){M.rows.push({sol:P.sol,k:P.dil,pH:C.pH,H:C.H});if(M.rows.length>4)M.rows.shift();M.logged=key}}
    draw(P,C);
   }catch(e){console.warn('JavaLab pH',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('pH = −log[H₃O⁺]',320,160,'#fff',16)}
   return res})};
