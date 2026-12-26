window.__yqX["2d1173c7c8"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,L=__e.L,f2=__e.f2,M=__e.M,G=__e.G,sim=__e.sim,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),res=L('قانون هوك: F = k·x. عند الاتزان m·g = k·x → x = '+f2(P.eq*100,1)+' cm · زمن الاهتزازة T = 2π√(m/k) = '+f2(P.T,2)+' s · التردد = '+f2(1/P.T,2)+' Hz · معامل التخميد ζ = '+f2(P.z,2),
    'Hooke\'s law: F = k·x. At equilibrium m·g = k·x → x = '+f2(P.eq*100,1)+' cm · period T = 2π√(m/k) = '+f2(P.T,2)+' s · frequency = '+f2(1/P.T,2)+' Hz · damping ratio ζ = '+f2(P.z,2));
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    if(M.last!=null&&now<M.last-.5){M.keyA=null}
    M.last=now;
    if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    if(M.keyA!==v.A){M.keyA=v.A;M.e=P.eq+P.A/100;M.v=0;M.t=0;M.hist=[];M.ups=[];M.lastSide=P.A>0?1:0;M.E0=.5*P.k*M.e*M.e+P.m*G*(1-M.e)}
    var kp=v.m+'|'+v.k+'|'+v.b;
    if(M.keyP!==kp){if(M.keyP!==null){M.ups=[];M.lastSide=M.e-P.eq>0?1:-1;M.E0=.5*P.k*M.e*M.e+.5*P.m*M.v*M.v+P.m*G*(1-M.e)}M.keyP=kp;M.since=0}else M.since+=dt;
    sim(P,dt);
    var Tm=M.ups.length>1?M.ups[M.ups.length-1]-M.ups[M.ups.length-2]:null;
    var done=M.since>1&&(Tm!==null||(P.A===0&&M.since>1.2));
    if(done&&!M.recs.some(function(q){return q.key===kp+'|'+v.A})){M.recs.push({key:kp+'|'+v.A,m:P.m,k:P.k,eq:P.eq*100,Tm:Tm,Tt:P.Td||P.T});if(M.recs.length>10)M.recs.shift()}
    draw(v,P);
   }catch(e){console.warn('JavaLab Spring',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('x = mg/k = '+(P.eq*100).toFixed(1)+' cm',320,160,'#fff',16)}
   return res})};
