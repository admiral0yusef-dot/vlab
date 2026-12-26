window.__yqX["6139b0f4fc"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,cv=__e.cv,nice=__e.nice,M=__e.M,commit=__e.commit,L=__e.L,f2=__e.f2,TP=__e.TP,AMP=__e.AMP,G=__e.G,dG=__e.dG,HS=__e.HS,draw=__e.draw,QT=__e.QT,KMX=__e.KMX;var __f=(function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v);if(cv&&cv.style.touchAction!=='none')cv.style.touchAction='none';
   var FS=nice(P.N*P.PM*KMX*P.f*1.1);
   M.commit=function(){commit(P)};
   var res=L('قانون فاراداي: ε = −N·ΔΦ/Δt. تتغير القوة الدافعة المستحثة بتغيّر التدفق عبر الملف: تزداد مع عدد اللفات N وقوة المغناطيس وسرعة حركته، وتنعدم عندما لا يتغير التدفق (مغناطيس ساكن أو عند القمة). يعاكس التيار المستحث التغيّر الذي سبّبه (قانون لنز) · N = '+P.N+' · Φmax = '+f2(P.PM,1)+' mWb · ε الآن = '+f2(M.emf,1)+' mV',
    'Faraday\'s law: ε = −N·ΔΦ/Δt. The induced emf grows with the number of turns N, the magnet strength and its speed, and is zero when the flux does not change (still magnet or at the peak). The induced current opposes the change that causes it (Lenz\'s law) · N = '+P.N+' · Φmax = '+f2(P.PM,1)+' mWb · ε now = '+f2(M.emf,1)+' mV');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.t+=dt;var vel=0;
    if(M.drag){if(dt>0){vel=(M.z-M.zp)/dt;M.vs+=(vel-M.vs)*.35}vel=M.vs}
    else if(P.mode===0){M.ph+=TP*P.f*dt;M.z=AMP*Math.sin(M.ph);vel=dt>0?AMP*TP*P.f*Math.cos(M.ph):0;M.vs=vel}
    else{vel=0;M.vs=0}
    M.zp=M.z;M.v=vel;
    M.phi=P.PM*G(M.z);M.dphi=P.PM*dG(M.z)*vel;M.emf=-P.N*M.dphi;
    if(dt>0){M.hist.push([M.t,M.phi,M.emf]);while(M.hist.length&&M.hist[0][0]<M.t-HS)M.hist.shift();
     M.pk=Math.max(M.pk,Math.abs(M.emf));M.vk=Math.max(M.vk,Math.abs(vel));
     if(!M.drag&&P.mode===0){var sg=vel>0?1:vel<0?-1:0;if(sg!==0&&M.sg!==0&&sg!==M.sg)commit(P);if(sg!==0)M.sg=sg}}
    draw(v,P,FS);
   }catch(e){console.warn('JavaLab Faraday',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('ε = −N·dΦ/dt',320,160,'#fff',16)}
   return res});return function(){KMX=__e.KMX;return __f.apply(this,arguments)}};
