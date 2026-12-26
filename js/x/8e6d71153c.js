window.__yqX["8e6d71153c"]=function(__e){var N4dark=__e.N4dark,N4ln=__e.N4ln,Qrr=__e.Qrr,QT=__e.QT,N4c=__e.N4c,N4dot=__e.N4dot,N4L=__e.N4L,Qgraph=__e.Qgraph,N4P=__e.N4P,Qbar=__e.Qbar;return (function(v,t){N4dark();const on=v.s===1,I=on?v.e/(v.R+v.r):0,V=v.e-I*v.r,PR=I*I*v.R,Pr=I*I*v.r,Pt=v.e*I;
  const x1=40,x2=290,y1=80,y2=230;cx.strokeStyle='#94a3b8';cx.lineWidth=4;cx.strokeRect(x1,y1,x2-x1,y2-y1);
  /* البطارية */
  cx.fillStyle='#0b1220';cx.fillRect(x1-6,128,12,56);N4ln(x1-18,136,x1+18,136,'#f87171',4);N4ln(x1-9,148,x1+9,148,'#60a5fa',7);Qrr(x1-9,156,18,24,3,'#a16207','#fde68a');QT('ε',x1+26,142,'#fde68a',13);QT('r',x1+22,173,'#fde68a',13);QT('+',x1-24,134,'#f87171',14);
  /* المقاومة */
  cx.fillStyle='#0b1220';cx.fillRect(x2-8,118,16,74);cx.strokeStyle='#f59e0b';cx.lineWidth=3;cx.beginPath();cx.moveTo(x2,118);for(let i=0;i<8;i++)cx.lineTo(x2+(i%2?-9:9),124+i*9);cx.lineTo(x2,192);cx.stroke();if(PR>0){cx.fillStyle='rgba(251,146,60,'+N4c(PR/60,0,.6)+')';cx.beginPath();cx.arc(x2,155,36,0,7);cx.fill()}QT('R',x2-22,160,'#fde68a',13);
  /* المفتاح */
  cx.fillStyle='#0b1220';cx.fillRect(140,y1-6,44,12);N4dot(140,y1,5,'#e2e8f0');N4dot(184,y1,5,'#e2e8f0');N4ln(140,y1,on?184:176,on?y1:y1-24,'#e2e8f0',4);
  /* أجهزة القياس */
  const meter=(x,y,l,val,c)=>{N4dot(x,y,24,'#0f172a');cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(x,y,24,0,7);cx.stroke();QT(l,x,y-3,c,13);QT(val,x,y+13,'#fff',9.5)};
  meter(165,y2,'A',I.toFixed(2)+' A','#4ade80');N4ln(x2,108,210,108,'#38bdf8',2);N4ln(x2,202,210,202,'#38bdf8',2);N4ln(210,108,210,131,'#38bdf8',2);N4ln(210,179,210,202,'#38bdf8',2);meter(210,155,'V',V.toFixed(1)+' V','#38bdf8');
  /* الشحنات: التيار الاصطلاحي */
  if(on){const W0=x2-x1,H1=y2-y1,P=2*(W0+H1);for(let i=0;i<30;i++){const s=((i/30*P+t*I*26)%P+P)%P;let x,y;if(s<W0){x=x1+s;y=y1}else if(s<W0+H1){x=x2;y=y1+s-W0}else if(s<2*W0+H1){x=x2-(s-W0-H1);y=y2}else{x=x1;y=y2-(s-2*W0-H1)}N4dot(x,y,3,'#fde047')}}
  QT(N4L('النقاط الصفراء: اتجاه التيار الاصطلاحي','Yellow dots: conventional current'),165,268,'#94a3b8',9.5);
  /* منحنى القدرة */
  const pts=[];for(let R0=0;R0<=30;R0+=.5){const i0=v.e/(R0+v.r||.5);pts.push([R0,R0+v.r===0?0:i0*i0*R0])}const pm=Math.max(1,Math.max.apply(null,pts.map(p=>p[1])));
  Qgraph(322,42,168,148,pts,{xm:30,ym:pm*1.15,c:'#f59e0b',dot:[v.R,on?PR:0],t:N4L('قدرة R مقابل R','Power in R vs R'),xl:'R (Ω)'});
  N4P(498,42,128,N4L('القراءات','Readings'),[['I',I.toFixed(2)+' A','#4ade80'],['V = ε − Ir',V.toFixed(2)+' V','#38bdf8'],[N4L('المنتجة','Total'),Pt.toFixed(1)+' W'],[N4L('في R','In R'),PR.toFixed(1)+' W','#fb923c'],[N4L('في r','In r'),Pr.toFixed(1)+' W','#fca5a5']]);
  const mx=Math.max(Pt,.01);Qbar(336,214,290,14,PR/mx,'#f59e0b',N4L('القدرة المستهلكة في R','Power used in R'),PR.toFixed(1)+' W');Qbar(336,248,290,14,Pr/mx,'#ef4444',N4L('الضائعة في r','Lost in r'),Pr.toFixed(1)+' W');
  QT(N4L('الكفاءة = R ÷ (R + r) = ','Efficiency = R ÷ (R + r) = ')+(on?Math.round(v.R/(v.R+v.r)*100)+'%':'-'),480,286,'#86efac',11.5);
  return on?N4L(`I = ${v.e} ÷ (${v.R} + ${v.r}) = ${I.toFixed(2)} A، وفرق الجهد بين طرفي البطارية ${V.toFixed(2)} V. قدرة R = ${PR.toFixed(1)} W وتكون أعظم ما يمكن عندما R = r.`,`I = ${v.e} ÷ (${v.R} + ${v.r}) = ${I.toFixed(2)} A; terminal voltage ${V.toFixed(2)} V. Power in R is ${PR.toFixed(1)} W, greatest when R = r.`):N4L(`المفتاح مفتوح: لا يمر تيار، وقراءة الفولتميتر تساوي القوة الدافعة ${v.e} V.`,`Switch open: no current, and the voltmeter reads the emf, ${v.e} V.`)})};
