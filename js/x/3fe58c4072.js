window.__yqX["3fe58c4072"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,UN=__e.UN,RG=__e.RG,L=__e.L,M=__e.M,sync=__e.sync,advance=__e.advance,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),n=P.N*UN,pt=n*RG*P.T/P.V;
   var res=L('قانون الغاز المثالي: P·V = n·R·T. ينشأ ضغط الغاز من اصطدام جسيماته بجدران الوعاء؛ يزداد الضغط عند تصغير الحجم (بويل) أو رفع درجة الحرارة (جاي-لوساك) أو زيادة عدد الجسيمات · n = '+n.toFixed(2)+' mol · T = '+P.T+' K · V = '+P.V+' L · P = nRT/V = '+pt.toFixed(1)+' kPa · الضغط المقيس من الاصطدامات الآن = '+M.pd.toFixed(1)+' kPa',
    'Ideal gas law: P·V = n·R·T. Gas pressure comes from particles hitting the walls; it rises when the volume shrinks (Boyle), when the temperature rises (Gay-Lussac) or when more particles are added · n = '+n.toFixed(2)+' mol · T = '+P.T+' K · V = '+P.V+' L · P = nRT/V = '+pt.toFixed(1)+' kPa · pressure measured from collisions now = '+M.pd.toFixed(1)+' kPa');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.05,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    if(!M.ready){M.V=P.V;sync(P)}
    if(dt>0){
     M.t+=dt;advance(P,dt);
     M.hist.push([M.t,M.pd,n*RG*P.T/M.V]);while(M.hist.length&&M.hist[0][0]<M.t-12)M.hist.shift();
     var key=P.N+'|'+P.T+'|'+P.V;
     if(key!==M.key||Math.abs(P.V-M.V)>.05){M.key=key;M.still=0}else M.still+=dt;
     if(M.still>=3&&M.logged!==key){
      var a=0,c=0,q;for(q=0;q<M.hist.length;q++)if(M.hist[q][0]>M.t-2){a+=M.hist[q][1];c++}
      M.rows.push({n:n,T:P.T,V:M.V,p:c?a/c:M.pd,pt:n*RG*P.T/M.V});if(M.rows.length>4)M.rows.shift();M.logged=key}}
    draw(P,pt);
   }catch(e){console.warn('JavaLab Gas',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('P·V = n·R·T',320,160,'#fff',16)}
   return res})};
