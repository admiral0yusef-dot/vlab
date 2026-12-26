window.__yqX["a8ab7ceb4b"]=function(__e){var H=__e.H,BANK=__e.BANK,phys=__e.phys,L=__e.L,fx=__e.fx,M=__e.M,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=phys(v),res;
   res=L('معادلة العدسة/المرآة: 1/f = 1/do + 1/di → di = '+fx(P.di,2)+' cm · التكبير m = −di/do = '+fx(P.m,2)+' · ارتفاع الصورة = '+fx(P.hi,2)+' cm · الصورة '+(P.inf?'في اللانهاية':(P.real?'حقيقية':'وهمية')+' و'+(P.m>0?'معتدلة':'مقلوبة')),
    'Lens/mirror equation: 1/f = 1/do + 1/di → di = '+fx(P.di,2)+' cm · magnification m = −di/do = '+fx(P.m,2)+' · image height = '+fx(P.hi,2)+' cm · image '+(P.inf?'at infinity':(P.real?'real':'virtual')+' and '+(P.m>0?'upright':'inverted')));
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    if(M.last!=null&&now<M.last-.5){M.recs=[];M.ph=0}
    M.last=now;
    if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.ph+=dt;
    var key=v.kind+'|'+v.u+'|'+v.f+'|'+v.h;if(M.key!==key){M.key=key;M.since=0}else M.since+=dt;
    if(M.since>.9&&!M.recs.some(function(q){return q.k===P.kind&&q.u===P.u&&q.f===P.fa})){M.recs.push({k:P.kind,u:P.u,f:P.fa,di:P.di,m:P.m,real:P.real});if(M.recs.length>14)M.recs.shift()}
    draw(v,P);
   }catch(e){console.warn('JavaLab Optics',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('1/f = 1/do + 1/di → di = '+fx(P.di,2)+' cm',320,160,'#fff',16)}
   return res})};
