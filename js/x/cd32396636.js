window.__yqX["cd32396636"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,L=__e.L,f2=__e.f2,M=__e.M,reset=__e.reset,tick=__e.tick,lvl=__e.lvl,draw=__e.draw,QT=__e.QT;return (function(v,t){
    H.bank(cur[0]+"|"+cur[2],BANK);var P=ph(v),fr=P.ro/P.rf;
    var res=L('الطفو: يؤثر السائل في الجسم المغمور بقوة دفع إلى الأعلى B = ρ_fluid · g · V_sub تساوي وزن السائل المُزاح (مبدأ أرخميدس). يطفو الجسم إذا كانت كثافته أقل من كثافة السائل ويكون الجزء المغمور = ρ_obj / ρ_fluid، ويغوص إذا كانت أكبر. الآن ρ_obj = '+P.ro+' و ρ_fluid = '+P.rf+' kg/m³ فالنسبة = '+f2(fr)+(fr>1?' والجسم يغوص.':' والجسم يطفو بغمر '+Math.round(fr*100)+'%.'),
     'Buoyancy: a fluid pushes a submerged object up with B = ρ_fluid · g · V_sub, equal to the weight of the displaced fluid (Archimedes). The object floats if its density is below the fluid\'s, with submerged fraction ρ_obj / ρ_fluid, and sinks otherwise. Now ρ_obj = '+P.ro+' and ρ_fluid = '+P.rf+' kg/m³, ratio '+f2(fr)+(fr>1?': it sinks.':': it floats '+Math.round(fr*100)+'% submerged.'));
    try{var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));M.last=now;if(M.paused){dt=0;if(M.step){dt=.1;M.step=0}}
     var key=[P.ro,P.rf,P.V].join('|');if(key!==M.key){M.key=key;reset(P)}
     if(dt>0){tick(P,dt);M.t+=dt;if(!M.gr.length||M.t-M.gr[M.gr.length-1][0]>.05)M.gr.push([M.t,M.y]);if(M.gr.length>200)M.gr.shift();
      if(Math.abs(M.vy)<.25&&M.t>1.5)M.still+=dt;else M.still=0;
      if(M.still>1.5&&M.logged!==key){M.logged=key;var L3=lvl(M.y,Math.cbrt(P.V),P.V);M.rows.push({ro:P.ro,rf:P.rf,V:P.V,f:L3.Vs/P.V});if(M.rows.length>4)M.rows.shift()}}
     draw(P)}catch(e){console.warn('JavaLab buoyancy',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('B = ρ g V',320,160,'#fff',20)}return res})};
