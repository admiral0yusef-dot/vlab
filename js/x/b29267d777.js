window.__yqX["b29267d777"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,L=__e.L,f2=__e.f2,F=__e.F,M=__e.M,rr=__e.rr,XS=__e.XS,CY=__e.CY,SC=__e.SC,TP=__e.TP,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),res=L('التداخل: عند نقطة فرق المسير Δ = r₂ − r₁. التداخل بنّاء إذا كان Δ = (m − φ/2π)·λ وهدّام إذا كان Δ = (m − ½ − φ/2π)·λ · λ = '+f2(P.lam,1)+' cm · d = '+f2(P.d,1)+' cm · أعلى رتبة m ≤ d/λ = '+Math.floor(P.d/P.lam+1e-9)+' · سرعة الموجة v = f·λ = '+f2(F*P.lam,1)+' cm/s',
    'Interference: at a point the path difference is Δ = r₂ − r₁. It is constructive when Δ = (m − φ/2π)·λ and destructive when Δ = (m − ½ − φ/2π)·λ · λ = '+f2(P.lam,1)+' cm · d = '+f2(P.d,1)+' cm · highest order m ≤ d/λ = '+Math.floor(P.d/P.lam+1e-9)+' · wave speed v = f·λ = '+f2(F*P.lam,1)+' cm/s');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.t+=dt;
    var r=rr(P,XS,CY-P.yp*SC),u=Math.cos(TP/P.lam*r[0]-TP*F*M.t)+Math.cos(TP/P.lam*r[1]-TP*F*M.t+P.phi);
    if(dt>0||!M.hist.length){M.hist.push([M.t,u]);while(M.hist.length&&M.hist[0][0]<M.t-4)M.hist.shift()}
    draw(v,P);
   }catch(e){console.warn('JavaLab Wave',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('Δ = (m − φ/2π)·λ',320,160,'#fff',16)}
   return res})};
