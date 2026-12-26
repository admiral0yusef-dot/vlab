window.__yqX["4ed73fee3e"]=function(__e){var H=__e.H,BANK=__e.BANK,phys=__e.phys,L=__e.L,D2R=__e.D2R,M=__e.M,SPD=__e.SPD,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=phys(v),res;
   if(P.tir)res=L('انعكاس كلي داخلي: n₁ sinθ₁ = '+(+v.n1).toFixed(2)+' × '+Math.sin(P.a).toFixed(3)+' أكبر من n₂ = '+(+v.n2).toFixed(2)+' فلا يوجد شعاع منكسر، وزاوية السقوط أكبر من الزاوية الحرجة θc = '+(P.tc/D2R).toFixed(1)+'°','Total internal reflection: n₁ sinθ₁ = '+(+v.n1).toFixed(2)+' × '+Math.sin(P.a).toFixed(3)+' exceeds n₂ = '+(+v.n2).toFixed(2)+', so there is no refracted ray (θ₁ > θc = '+(P.tc/D2R).toFixed(1)+'°)');
   else res=L('قانون سنيل: n₁ sinθ₁ = n₂ sinθ₂ ← θ₂ = '+(P.b/D2R).toFixed(1)+'° · المنعكس '+(P.R*100).toFixed(1)+'% والمنكسر '+(P.T*100).toFixed(1)+'%'+(P.tc!==null?' · الزاوية الحرجة θc = '+(P.tc/D2R).toFixed(1)+'°':''),'Snell\'s law: n₁ sinθ₁ = n₂ sinθ₂ → θ₂ = '+(P.b/D2R).toFixed(1)+'° · reflected '+(P.R*100).toFixed(1)+'% and refracted '+(P.T*100).toFixed(1)+'%'+(P.tc!==null?' · critical angle θc = '+(P.tc/D2R).toFixed(1)+'°':''));
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    if(M.last!=null&&now<M.last-.5){M.recs=[];M.ph=0}
    M.last=now;
    if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.ph+=dt*SPD;
    var key=v.a+'|'+v.n1+'|'+v.n2;if(M.key!==key){M.key=key;M.since=0}else M.since+=dt;
    if(M.since>.9&&!M.recs.some(function(q){return q.a===+v.a&&Math.abs(q.n1-v.n1)<.005&&Math.abs(q.n2-v.n2)<.005})){M.recs.push({a:+v.a,n1:+v.n1,n2:+v.n2});if(M.recs.length>12)M.recs.shift()}
    draw(v,P);
   }catch(e){console.warn('JavaLab Bend',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('n₁ sinθ₁ = n₂ sinθ₂',320,160,'#fff',16)}
   return res})};
