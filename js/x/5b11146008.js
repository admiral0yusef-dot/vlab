window.__yqX["5b11146008"]=function(__e){var H=__e.H,BANK=__e.BANK,ph=__e.ph,EL=__e.EL,cfg=__e.cfg,L=__e.L,Q3=__e.Q3,M=__e.M,D=__e.D,load=__e.load,init=__e.init,draw3=__e.draw3,kill=__e.kill,draw2=__e.draw2,RAD=__e.RAD,prj=__e.prj,QT=__e.QT,dot=__e.dot,panels=__e.panels;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=ph(v),A=P.p+P.n,q=P.p-P.e,s=EL[P.p-1],c=cfg(P.e);
   var res=L('العنصر '+s[1]+' ('+s[0]+') · العدد الذري Z = '+P.p+' = عدد البروتونات، والعدد الكتلي A = p + n = '+A+'. الشحنة = عدد البروتونات − عدد الإلكترونات = '+(q>0?'+':'')+q+(q===0?' فالذرة متعادلة.':q>0?': أيون موجب لأنه فقد إلكترونات.':': أيون سالب لأنه اكتسب إلكترونات.')+' التوزيع الإلكتروني: '+(c.filter(function(x){return x>0}).join(' , ')||'—')+' (الغلاف الأول يتّسع لإلكترونين والثاني والثالث لثمانية). تغيير عدد النيوترونات يعطي نظيرًا للعنصر نفسه ولا يغيّر نوعه.',
    'Element '+s[2]+' ('+s[0]+') · atomic number Z = '+P.p+' = number of protons, mass number A = p + n = '+A+'. Charge = protons − electrons = '+(q>0?'+':'')+q+(q===0?', so the atom is neutral.':q>0?': a positive ion that lost electrons.':': a negative ion that gained electrons.')+' Electron configuration: '+(c.filter(function(x){return x>0}).join(' , ')||'—')+' (first shell holds 2 electrons, the second and third hold 8). Changing the neutrons gives an isotope of the same element; it does not change its identity.');
   try{
    Q3.use();var now=typeof t==='number'?t:performance.now()/1000,dt=Math.min(.1,Math.max(0,now-(M.last==null?now:M.last)));M.last=now;M.t+=document.hidden?0:dt;Q3.tick(document.hidden?0:dt);
    D.last=performance.now();
    var nm=cx.__noMat;cx.__noMat=1;cx.save();cx.shadowBlur=0;cx.shadowOffsetY=0;cx.shadowColor='transparent';cx.setLineDash([]);cx.fillStyle='#030712';cx.fillRect(0,0,640,320);
    var ok=false;
    if(window.YQ_3D_ATOM8&&!D.fail&&!document.hidden){load();if(D.T){if(!D.r)init(D.T);try{draw3(P,M.t,dt);cx.save();cx.beginPath();cx.rect(0,0,448,320);cx.clip();cx.drawImage(D.r.domElement,0,0,640,320);cx.restore();ok=true}catch(er){console.warn('3D atom fallback',er);D.fail=1;kill()}}}
    if(!ok){cx.save();cx.beginPath();cx.rect(0,0,448,320);cx.clip();cx.fillStyle='#050b18';cx.fillRect(0,0,448,320);if(D.fail||!D.loading)draw2(P,M.t);cx.restore()}
    /* تسميات على المشهد */
    if(ok){var lc=cfg(P.e),sh,ox=[0,1,2,3];for(sh=0;sh<4;sh++){if(lc[sh]<=0)continue;var pv=new D.T.Vector3(RAD[sh],0,0);pv.applyEuler(D.rg[sh].rotation);var sp2=prj(pv.x,pv.y,pv.z),tx=Math.max(14,Math.min(436,sp2[0])),ty=Math.max(14,Math.min(306,sp2[1]));
      cx.fillStyle='rgba(15,23,42,.82)';cx.strokeStyle='rgba(56,189,248,.8)';cx.lineWidth=1;cx.beginPath();cx.roundRect(tx-18,ty-8,36,15,7);cx.fill();cx.stroke();QT('n='+(sh+1)+' · '+lc[sh],tx,ty+3,'#e0f2fe',7.5)}}
    QT(L('اسحب للتدوير · العجلة أو القرصة للتكبير','Drag to rotate · wheel or pinch to zoom'),224,313,'#64748b',7);
    dot(18,296,'#ef4444',4);QT(L('بروتون (+)','Proton (+)'),26,299,'#fca5a5',8,'left');dot(100,296,'#cbd5e1',4);QT(L('نيوترون','Neutron'),108,299,'#cbd5e1',8,'left');dot(178,296,'#38bdf8',4);QT(L('إلكترون (−)','Electron (−)'),186,299,'#7dd3fc',8,'left');
    panels(P,P.e,q);
    cx.restore();cx.__noMat=nm;
   }catch(err){console.warn('Atom builder',err);try{cx.restore()}catch(x){}cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT(s[0],320,170,'#fff',40)}
   return res})};
