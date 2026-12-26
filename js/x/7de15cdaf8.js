window.__yqX["7de15cdaf8"]=function(__e){var H=__e.H,BANK=__e.BANK,phys=__e.phys,cv=__e.cv,L=__e.L,sgn=__e.sgn,M=__e.M,PXCM=__e.PXCM,FY0=__e.FY0,FH=__e.FH,FX0=__e.FX0,FW=__e.FW,chs=__e.chs,field=__e.field,pot=__e.pot,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=phys(v);if(cv&&cv.style.touchAction!=='none')cv.style.touchAction='none';
   var res=L('قانون كولوم: F = k·q₁·q₂/r² · المجال E = k·q/r² (يخرج من الموجبة ويدخل في السالبة) · الجهد V = k·q/r · خطوط تساوي الجهد تتعامد مع خطوط المجال · q₁ = '+sgn(P.q1)+' nC و q₂ = '+sgn(P.q2)+' nC',
    'Coulomb\'s law: F = k·q₁·q₂/r² · field E = k·q/r² (leaves + and enters −) · potential V = k·q/r · equipotentials are perpendicular to field lines · q₁ = '+sgn(P.q1)+' nC, q₂ = '+sgn(P.q2)+' nC');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.05;M.step=0}}
    M.ph+=dt;
    if(M.dKey!==P.d||!M.p1){M.dKey=P.d;var h=P.d*PXCM/2,cy=FY0+FH/2+12;M.p1={x:FX0+FW/2-h,y:cy};M.p2={x:FX0+FW/2+h,y:cy};M.lKey=null;M.eKey=null}
    M.rec=function(){var C=chs(P),e=field(C,M.P.x,M.P.y);M.recs.push({r1:Math.hypot(M.P.x-C[0].x,M.P.y-C[0].y)/PXCM,r2:Math.hypot(M.P.x-C[1].x,M.P.y-C[1].y)/PXCM,E:Math.hypot(e[0],e[1]),V:pot(C,M.P.x,M.P.y)});if(M.recs.length>10)M.recs.shift()};
    draw(v,P);
   }catch(e){console.warn('JavaLab Charges',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('E = kq/r²',320,160,'#fff',16)}
   return res})};
