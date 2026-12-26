window.__yqX["18801ef3df"]=function(__e){var BI=__e.BI,Qbg=__e.Qbg,POLY=__e.POLY,Q2rgba=__e.Q2rgba,Qball=__e.Qball,QT=__e.QT,Qrr=__e.Qrr,Q2rnd=__e.Q2rnd,Qpanel=__e.Qpanel,Qemo=__e.Qemo;var __f=(function(v,t){t=Math.abs(+t||0);cx.save();cx.translate(9,46);cx.scale(.85,.85);cx.translate(0,-26);const r=v.r|0,b=BI[r];Qbg('#10213a','#070e1b');
  /* خريطة تخطيطية */cx.save();cx.beginPath();POLY.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fillStyle=Q2rgba(BI[2][4]);cx.fill();cx.clip();
  const zone=(pts,c,hi)=>{cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fillStyle=Q2rgba(c,hi?1:.75);cx.fill();if(hi){cx.strokeStyle='#fde047';cx.lineWidth=3;cx.stroke()}};
  zone([[70,20],[120,20],[124,80],[110,150],[96,150],[82,90]],BI[0][4],r===0);zone([[120,20],[170,40],[150,90],[128,160],[110,150],[124,80]],BI[1][4],r===1);
  zone([[60,20],[82,90],[96,150],[94,240],[100,300],[60,300]],BI[3][4],r===3);if(r===2){cx.strokeStyle='#fde047';cx.lineWidth=3;cx.beginPath();POLY.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.stroke()}cx.restore();
  cx.strokeStyle='rgba(226,232,240,.8)';cx.lineWidth=1.5;cx.beginPath();POLY.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.stroke();
  const mk=[[88,210,'البحر الميت',6],[112,292,'العقبة',4],[190,118,'الأزرق',5]];mk.forEach(m=>{const hi=r===m[3];Qball(m[0],m[1],hi?7:4.5,hi?'#fde047':'#38bdf8');QT(m[2],m[0]+(m[0]<120?-10:10),m[1]-10,hi?'#fde047':'#bae6fd',9,m[0]<120?'right':'left')});
  QT('مخطط تقريبي للأردن',140,312,'#64748b',11);cx.restore();
  /* المشهد */const sx=250,sy=20,sw=380,sh=150;cx.save();Qrr(sx,sy,sw,sh,14,null,null);cx.clip();const aq=r>=4;
  if(!aq){const sk=cx.createLinearGradient(0,sy,0,sy+sh);sk.addColorStop(0,r>=2?'#fde68a':'#7dd3fc');sk.addColorStop(1,'#e0f2fe');cx.fillStyle=sk;cx.fillRect(sx,sy,sw,sh);cx.fillStyle=Q2rgba(b[4]);cx.beginPath();cx.moveTo(sx,sy+110);for(let x=0;x<=sw;x+=20)cx.lineTo(sx+x,sy+105+Math.sin(x*.03+r)*8);cx.lineTo(sx+sw,sy+sh);cx.lineTo(sx,sy+sh);cx.fill();
   const dens=[9,6,2,3][r];for(let i=0;i<dens;i++)Qemo(b[7][i%2],sx+30+Q2rnd(i+r*9)*(sw-60),sy+92+Q2rnd(i+4)*30,r===0?30:24);Qemo(b[7][2],sx+sw*.3,sy+128,24);Qemo(b[7][3],sx+sw*.72,sy+130,22)}
  else{const wt=cx.createLinearGradient(0,sy,0,sy+sh);wt.addColorStop(0,r===6?'#bfdbfe':'#38bdf8');wt.addColorStop(1,r===6?'#60a5fa':'#0c4a6e');cx.fillStyle=wt;cx.fillRect(sx,sy+20,sw,sh);cx.fillStyle='#fde68a';cx.fillRect(sx,sy,sw,20);
   if(r===6)for(let i=0;i<20;i++){cx.fillStyle='rgba(255,255,255,.8)';cx.fillRect(sx+Q2rnd(i)*sw,sy+120+Q2rnd(i+3)*30,4,3)}
   b[7].forEach((e,i)=>Qemo(e,sx+60+i*85+Math.sin(t+i)*6,sy+70+Q2rnd(i+r)*50,26))}
  cx.restore();Qrr(sx,sy,sw,sh,14,null,'rgba(226,232,240,.35)',1);
  Qpanel(250,178,380,134,b[0]);const rows=[['الموقع',b[1]],['المناخ',aq?(r===4?'مياه دافئة صافية ~24 °C':r===5?'مياه عذبة ضحلة':'ملوحة ~34%'):'الهطل ≈ '+b[2]+' mm/year · الحرارة ≈ '+b[3]+' °C'],['النباتات',b[5]],['الحيوانات',b[6]]];
  rows.forEach((q,i)=>{QT(q[0],620,214+i*24,'#94a3b8',10,'right');QT(q[1],558,214+i*24,'#e2e8f0',10,'right')});
  return `${b[0]} (${b[1]}): ${aq?'نظام بيئي مائي':'منطقة حيوية تحددها كمية الأمطار ودرجة الحرارة'}. من نباتاته: ${b[5]}، ومن حيواناته: ${b[6]}. المنطقة الحيوية منطقة واسعة متشابهة المناخ تضم أنظمة بيئية كثيرة، والنظام البيئي يشمل الكائنات الحية والعوامل غير الحية في مكان محدد.`});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
