window.__yqX["f065a6a68c"]=function(__e){var Qbg=__e.Qbg,MZ=__e.MZ,Qrr=__e.Qrr,QT=__e.QT,OPT=__e.OPT,Qground=__e.Qground,Qleaf=__e.Qleaf,Qball=__e.Qball,Qchart=__e.Qchart,Qpanel=__e.Qpanel,Q2txt=__e.Q2txt,Qemo=__e.Qemo;var __f=(function(v,t){t=Math.abs(+t||0);const k=v.k|0,n=Math.max(1,Math.min(15,v.n|0));Qbg('#13213a','#070d1a');let perf=[],cur=0,txt='';
  if(k===0){const C=24,X0=40,Y0=50;MZ.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#')Qrr(X0+i*C,Y0+j*C,C,C,3,'#475569','rgba(0,0,0,.3)',1);else{cx.fillStyle='rgba(30,41,59,.6)';cx.fillRect(X0+i*C,Y0+j*C,C,C)}}));
   Qemo('🥩',X0+7.5*C,Y0+6.5*C,18);QT('طعام',X0+7.5*C,Y0+8.6*C,'#fde68a',9);
   /* مسار يتعلم: انحرافات تقل مع المحاولات */const wander=Math.round(14*Math.exp(-(n-1)/3.2)),route=[];const dead=[[1,2],[1,3],[1,4],[1,5],[2,5],[3,5],[3,6],[3,7],[2,7],[1,7]];OPT.forEach((p,i)=>{route.push(p);if(i===4&&wander>0){const w=dead.slice(0,Math.min(dead.length,wander));route.push(...w,...w.slice().reverse().slice(1),[3,3])}});
   const pos=Math.max(0,Math.min(route.length-1,((t||0)*4)%(route.length+6)||0));cx.strokeStyle='rgba(250,204,21,.45)';cx.lineWidth=3;cx.beginPath();route.slice(0,Math.floor(pos)+1).forEach((p,i)=>{const x=X0+(p[0]+.5)*C,y=Y0+(p[1]+.5)*C;i?cx.lineTo(x,y):cx.moveTo(x,y)});cx.stroke();
   const a=route[Math.floor(pos)],b=route[Math.min(route.length-1,Math.floor(pos)+1)],fr=pos%1;Qemo('🐁',X0+(a[0]+(b[0]-a[0])*fr+.5)*C,Y0+(a[1]+(b[1]-a[1])*fr+.5)*C,18);
   for(let i=1;i<=15;i++)perf.push([i,(OPT.length+Math.round(14*Math.exp(-(i-1)/3.2))*2)*2.5]);cur=perf[n-1][1];
   txt=`المحاولة ${n}: احتاج الفأر نحو ${cur.toFixed(0)} s للوصول إلى الطعام. مع تكرار المحاولات يتذكر الطرق المسدودة فيقل الزمن: هذا سلوك متعلَّم يكتسبه الحيوان بالخبرة.`}
  else if(k===1){const cxp=160,cyp=160,R0=105,pr=Math.min(1,(t%9)/7);cx.strokeStyle='rgba(148,163,184,.4)';cx.lineWidth=2;cx.beginPath();cx.moveTo(20,40);cx.lineTo(300,40);cx.moveTo(20,40);cx.lineTo(20,300);cx.moveTo(300,40);cx.lineTo(300,300);cx.stroke();
   const sp=12;cx.strokeStyle='rgba(226,232,240,.85)';cx.lineWidth=1.2;for(let i=0;i<sp;i++){const a=i/sp*6.283;if(pr*3>i/sp*1){cx.beginPath();cx.moveTo(cxp,cyp);cx.lineTo(cxp+Math.cos(a)*R0,cyp+Math.sin(a)*R0);cx.stroke()}}
   const rings=Math.max(0,(pr-.33)/.67)*14;cx.beginPath();let first=true;for(let s=0;s<rings*sp;s++){const ring=s/sp,a=(s%sp)/sp*6.283,r=R0*(.12+ring/14*.88);const x=cxp+Math.cos(a)*r,y=cyp+Math.sin(a)*r;first?cx.moveTo(x,y):cx.lineTo(x,y);first=false}cx.stroke();
   const sa=(rings*sp)%sp/sp*6.283,sr=R0*(.12+Math.min(rings,14)/14*.88),sx=cxp+Math.cos(sa)*sr,sy=cyp+Math.sin(sa)*sr;cx.fillStyle='#1c1917';for(let l=0;l<4;l++)[-1,1].forEach(sd=>{cx.strokeStyle='#292524';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(sx+sd*12,sy-8+l*5);cx.lineTo(sx+sd*16,sy-4+l*7);cx.stroke()});cx.beginPath();cx.ellipse(sx,sy,6,8,0,0,7);cx.fill();cx.fillStyle='#b91c1c';cx.beginPath();cx.arc(sx,sy-8,3.5,0,7);cx.fill();
   for(let i=1;i<=15;i++)perf.push([i,95+Math.sin(i*2.3)*2]);cur=perf[n-1][1];
   txt=`المحاولة ${n}: العنكبوت ينسج شبكة كاملة منتظمة منذ أول مرة دون أن يتعلمها من أحد، ودقة الشبكة لا تتحسن بالتكرار. هذا سلوك فطري يولد مع الكائن وينتقل بالوراثة.`}
  else{const ate=n<=3,ph=t%4;Qground(250,'#4d7c0f','#365314');cx.strokeStyle='#713f12';cx.lineWidth=6;cx.beginPath();cx.moveTo(40,250);cx.quadraticCurveTo(80,170,60,90);cx.stroke();Qleaf(70,160,40,14,-.4,'#16a34a');Qleaf(55,120,36,12,.6,'#22c55e');
   for(let i=0;i<5;i++){const x=110+i*9;Qball(x,242+Math.sin(t*3+i)*1.5,6,i%2?'#f97316':'#111827')}QT('يرقة ملونة مُرّة الطعم',130,268,'#fdba74',10);
   const learn=1-Math.exp(-(n-1)/1.6),bx=260-Math.min(1,ph/1.6)*(1-learn*.85)*110,by=110+Math.min(1,ph/1.6)*(1-learn*.85)*120;Qemo('🐦',bx,by,30);
   if(ph>1.6&&learn<.5){QT('يا للمرارة!',bx,by-30,'#fca5a5',11)}if(learn>.5)QT('يتجنب اليرقة',bx,by-30,'#86efac',11);
   for(let i=1;i<=15;i++)perf.push([i,(1-Math.exp(-(i-1)/1.6))*100]);cur=perf[n-1][1];
   txt=`المحاولة ${n}: بعد أن تذوق الطائر اليرقة المرّة ربط بين ألوانها الزاهية والطعم السيئ، فأصبح يتجنبها بنسبة ${cur.toFixed(0)}%. هذا تعلّم بالارتباط يعتمد على الخبرة السابقة.`}
  Qchart(340,24,290,170,{title:k===0?'زمن الوصول إلى الطعام':k===1?'دقة نسج الشبكة':'نسبة تجنّب اليرقة',x0:1,x1:15,y0:0,y1:k===0?110:100,xl:'المحاولة',yl:k===0?'s':'%',series:[{d:perf,c:k===1?'#a78bfa':'#38bdf8',w:2},{d:[[n,cur]],c:'#fde047',dots:1,r:5}]});
  Qpanel(340,202,290,110,k===1?'سلوك فطري (غريزي)':'سلوك متعلَّم (مكتسب)');Q2txt(txt,620,238,266,'#e2e8f0',10.5);
  return txt});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
