window.__yqX["18cf8af31c"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,TP=__e.TP,L=__e.L,f2=__e.f2,M=__e.M,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),W={om:TP*P.f};
   var Em=P.N*P.B*P.A*1e-4*W.om;
   var res=L('المولد الكهربائي يحوّل الطاقة الحركية إلى كهربائية: عند دوران ملف في مجال مغناطيسي يتغير التدفق Φ = N·B·A·cosθ فتتولد قوة دافعة ε = N·B·A·ω·sinθ. القيمة العظمى ε max = N·B·A·ω = '+f2(Em,3)+' V تزداد بزيادة N وB وA والتردد f. الحلقتان الانزلاقيتان تعطيان تيارًا متناوبًا والعاكس يعطي تيارًا مستمرًا نابضًا · N = '+P.N+' · B = '+f2(P.B,1)+' T · A = '+P.A+' cm² · f = '+f2(P.f,1)+' Hz',
    'The generator turns kinetic energy into electrical energy: a coil rotating in a magnetic field has flux Φ = N·B·A·cosθ, so the emf is ε = N·B·A·ω·sinθ. The peak value ε max = N·B·A·ω = '+f2(Em,3)+' V grows with N, B, A and frequency f. Slip rings give alternating current and a commutator gives pulsating direct current · N = '+P.N+' · B = '+f2(P.B,1)+' T · A = '+P.A+' cm² · f = '+f2(P.f,1)+' Hz');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.t+=dt;M.th+=W.om*dt;if(M.th>1e4)M.th-=TP*Math.floor(M.th/TP);
    var e=Em*Math.sin(M.th),en=Em>0?e/Em:0,pn=Math.cos(M.th);if(P.mode===1)en=Math.abs(en);
    if(dt>0||!M.hist.length){M.hist.push([M.t,en,pn]);var Wt=2/P.f;while(M.hist.length&&M.hist[0][0]<M.t-Wt)M.hist.shift()}
    draw(v,P,W);
   }catch(x){console.warn('JavaLab Generator',x);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('ε = N·B·A·ω·sinθ',320,160,'#fff',16)}
   return res})};
