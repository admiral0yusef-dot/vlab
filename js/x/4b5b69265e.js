window.__yqX["4b5b69265e"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,lam=__e.lam,dE=__e.dE,L=__e.L,f2=__e.f2,f1=__e.f1,regTxt=__e.regTxt,SER=__e.SER,NAMES=__e.NAMES,NAMEE=__e.NAMEE,M=__e.M,T_HI=__e.T_HI,advance=__e.advance,draw=__e.draw,QT=__e.QT;var dotState;var __f=(function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),l=lam(P.ni,P.nf),de=dE(P.ni,P.nf);
   var res=L('الهيدروجين: بدأ طومسون بكرة موجبة فيها إلكترونات، ثم أثبتت تجربة رذرفورد وجود نواة صغيرة موجبة، لكن الإلكترون الدائر كلاسيكيًا يشعّ ويسقط في النواة. فسّر بور ذلك بمستويات طاقة محددة Eₙ = −13.6/n² eV، وفسّر شرودنجر الإلكترون بسحابة احتمال. عند هبوط الإلكترون من n = '+P.ni+' إلى n = '+P.nf+' ينبعث فوتون طاقته ΔE = 13.6(1/'+P.nf+'² − 1/'+P.ni+'²) = '+f2(de)+' eV وطوله الموجي λ = hc/ΔE = '+f1(l)+' nm ('+regTxt(l)+'، متسلسلة '+SER[P.nf][0]+'). النموذج المحدد: '+NAMES[P.model]+'.',
    'Hydrogen: Thomson began with a positive sphere holding electrons; Rutherford showed a tiny positive nucleus, but a classically orbiting electron radiates and falls into it. Bohr explained this with definite energy levels Eₙ = −13.6/n² eV and Schrödinger with a probability cloud. When the electron drops from n = '+P.ni+' to n = '+P.nf+' it emits a photon with ΔE = 13.6(1/'+P.nf+'² − 1/'+P.ni+'²) = '+f2(de)+' eV and wavelength λ = hc/ΔE = '+f1(l)+' nm ('+regTxt(l)+', '+SER[P.nf][1]+' series). Selected model: '+NAMEE[P.model]+'.');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){dt=.1;M.step=0}}
    var key=P.model+'|'+P.ni+'|'+P.nf;
    if(key!==M.key){var ps=M.key.split('|');M.key=key;M.ph=0;M.pt=T_HI-.7;M.phot=[];M.flash=0;
     if(ps[0]!==String(P.model)){M.tr=[];M.trail=[];M.rt=0;M.ang=0;M.rows=[];M.cnt=0}
     if(ps[2]!==String(P.nf)||ps[0]!==String(P.model))M.seen={};dotState=null}
    advance(P,dt);
    draw(P);
   }catch(e){console.warn('JavaLab hydrogen',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('E = −13.6 / n² eV',320,160,'#fff',16)}
   return res});return function(){dotState=__e.dotState;try{return __f.apply(this,arguments)}finally{__e.dotState=dotState}}};
