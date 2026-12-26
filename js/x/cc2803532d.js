window.__yqX["cc2803532d"]=function(__e){var H=__e.H,BANK=__e.BANK,phys=__e.phys,L=__e.L,M=__e.M,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=phys(v),res=L('قانون أوم: I = V/R = '+v.V+' / '+v.R+' = '+P.I.toFixed(3)+' A · القدرة P = V·I = '+P.P.toFixed(2)+' W · ميل رسم I–V = '+(1/P.R).toFixed(3)+' A/V','Ohm\'s law: I = V/R = '+v.V+' / '+v.R+' = '+P.I.toFixed(3)+' A · power P = V·I = '+P.P.toFixed(2)+' W · slope of the I–V graph = 1/R = '+(1/P.R).toFixed(3)+' A/V');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    if(M.last!=null&&now<M.last-.5){M.recs=[];M.ph=0}
    M.last=now;
    if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.ph+=dt*9*P.I*(P.I>0?1:0);M.vib+=dt*6;
    var key=v.V+'|'+v.R;if(M.key!==key){M.key=key;M.since=0}else M.since+=dt;
    if(M.since>.9&&P.V>0&&!M.recs.some(function(q){return q.V===+v.V&&q.R===+v.R})){M.recs.push({V:+v.V,R:+v.R});if(M.recs.length>12)M.recs.shift()}
    draw(v,P);
   }catch(e){console.warn('JavaLab Ohm',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('I = V/R = '+P.I.toFixed(3)+' A',320,160,'#fff',16)}
   return res})};
