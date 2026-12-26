window.__yqX["0b7e67dc40"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,orb=__e.orb,L=__e.L,f2=__e.f2,M=__e.M,reset=__e.reset,step=__e.step,ME=__e.ME,AU=__e.AU,YR=__e.YR,G=__e.G,MS=__e.MS,draw=__e.draw,QT=__e.QT;return (function(v,t){
    H.bank(cur[0]+"|"+cur[2],BANK);var P=ph(v),O=orb(P);
    var res=L('الجاذبية: القوة بين جسمين F = GMm/r² تتناسب طرديًا مع الكتلتين وعكسيًا مع مربع المسافة، وهي التي تُبقي الكوكب في مداره. إذا كانت السرعة الابتدائية تساوي سرعة المدار الدائري √(GM/r) كان المدار دائريًا، وإذا قلّت أو زادت صار إهليلجيًا، وإذا تجاوزت √2 مرة منها (سرعة الإفلات) هرب الكوكب. الطاقة الكلية ثابتة وسرعة الكوكب أكبر ما يكون عند أقرب نقطة، والمساحة التي يمسحها نصف القطر في أزمنة متساوية ثابتة (كبلر الثاني). الآن: M = '+f2(P.M)+' ، r = '+f2(P.r)+' AU ، e = '+f2(O.e)+'.',
     'Gravity: F = GMm/r² grows with both masses and falls with the square of the distance; it keeps the planet in orbit. A start speed equal to the circular speed √(GM/r) gives a circle, less or more gives an ellipse, and above √2 times it (escape speed) the planet leaves. Total energy is constant, speed is greatest at closest approach and the area swept per equal time is constant (Kepler II). Now: M = '+f2(P.M)+', r = '+f2(P.r)+' AU, e = '+f2(O.e)+'.');
    try{var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));M.last=now;if(M.paused){dt=0;if(M.step){dt=.1;M.step=0}}
     var key=[P.M,P.r,P.v].join('|');if(key!==M.key){M.key=key;reset(P,O)}
     var Tc=2*Math.PI*Math.sqrt(Math.pow(P.r,3)/O.gm),ts=Tc/6;
     if(dt>0&&!M.hit){var sd=dt*ts,t0=M.t;step(O,sd);M.t+=sd;
      var r=Math.sqrt(M.x*M.x+M.y*M.y);if(r<.06)M.hit=1;else if(r>14)M.hit=2;
      var v2=M.vx*M.vx+M.vy*M.vy,ke=.5*ME*v2*Math.pow(AU/YR,2)/1e33,pe=-G*MS*P.M*ME/(r*AU)/1e33;M.trail.push([M.x,M.y]);if(M.trail.length>900)M.trail.shift();
      if(!M.gr.length||M.t-M.gr[M.gr.length-1][0]>(O.E<0?O.T*2:8)/160)M.gr.push([M.t,r,ke,pe,ke+pe]);if(M.gr.length>200)M.gr.shift();
      if(O.E<0){var Tq=O.T/4,Dw=O.T/16,k0=Math.floor(t0/Tq),ph1=M.t-k0*Tq;
       if(ph1<Dw){if(!M.cw||M.cw.k!==k0)M.cw={k:k0,pts:[[0,0],[M.x,M.y]],t0:t0};else M.cw.pts.push([M.x,M.y])}
       else if(M.cw){M.cw.ar=.5*O.h*(M.t-M.cw.t0);M.wed.push({pts:M.cw.pts,ar:M.cw.ar});if(M.wed.length>4)M.wed.shift();M.cw=null}}}
     if(M.hit){M.cd+=dt;if(M.cd>2){M.cd=0;reset(P,O)}}
     draw(P,O)}catch(e){console.warn('JavaLab gravity',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('F = GMm / r²',320,160,'#fff',20)}return res})};
