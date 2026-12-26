window.__yqX["af30685595"]=function(__e){var EN=__e.EN,Qbg=__e.Qbg,Qchart=__e.Qchart,G12poly=__e.G12poly,QT=__e.QT,Qball=__e.Qball,G12P=__e.G12P;return (function(v,t){t=Math.abs(+t||0);const e=EN[v.k|0],fT=Math.exp(-Math.pow(v.T-e[2],2)/(2*Math.pow(v.T<e[2]?13:6,2))),fp=Math.exp(-Math.pow(v.p-e[1],2)/(2*1.3*1.3)),Km=10*(v.i==1?3:1),Vm=100*(v.i==2?.4:1),r0=s=>Vm*s/(Km+s)*fT*fp,rate=r0(v.s),den=v.T>e[2]+14;Qbg('#0f1c2e','#060c16');
  Qchart(14,58,372,128,{title:'سرعة التفاعل مقابل تركيز المادة المتفاعلة',x0:0,x1:100,y0:0,y1:105,xl:'[S] (mM)',fn:[{f:s=>100*s/(10+s)*fT*fp,c:'#64748b',w:1.4,dash:[4,3]},{f:r0,c:'#38bdf8',w:2.2}],series:[{d:[[v.s,rate]],c:'#fde047',dots:1,r:4.5}]});
  /* نموذج القفل والمفتاح: الموقع النشط تجويف مثلثي، والمادة المتفاعلة مثلث مطابق رأسه داخل التجويف */
  for(let i=0;i<4;i++){const x=60+i*92,y=250,wob=den?Math.sin(t*3+i)*3:0,nc=v.i==2&&!den;cx.beginPath();
   if(den){cx.ellipse(x,y,24+wob,15-wob,i,0,7)}else if(nc){cx.arc(x,y,22,.3,5.98);cx.lineTo(x+13,y-3);cx.lineTo(x+13,y+3)}else{cx.arc(x,y,22,.5,5.78);cx.lineTo(x+5,y)}
   cx.closePath();cx.fillStyle=den?'#78716c':'#16a34a';cx.fill();cx.strokeStyle='#bbf7d0';cx.lineWidth=1.2;cx.stroke();
   const sub=(sx,yy,c)=>G12poly([[sx+15,yy-8],[sx,yy],[sx+15,yy+8]],c);
   const busy=!den&&(i<Math.max(1,Math.round(rate/25))),p=(t*(.25+rate/150)+i*.27)%1;
   if(v.i==1&&i%2===0&&!den){sub(x+6,y,'#f43f5e');QT('مثبّط',x+14,y-20,'#fda4af',8)}
   else if(den){const sx=x+40+Math.sin(t*2+i)*6;sub(sx,y-4,'#fde047')}
   else if(nc){const k=p<.5?p*2:2-p*2,sx=x+56-k*30;sub(sx,y,'#fde047');if(k>.9)QT('لا يتطابق',x+28,y-20,'#fde047',7.5);Qball(x-16,y+16,5.5,'#f43f5e');QT('مثبّط',x-16,y+31,'#fda4af',7.5)}
   else if(busy){if(p<.45){sub(x+58-p/.45*52,y,'#fde047')}else if(p<.72){sub(x+6,y,'#fde047');cx.strokeStyle='rgba(253,224,71,.55)';cx.lineWidth=2;cx.beginPath();cx.arc(x+8,y,26,0,7);cx.stroke()}
    else{const k=(p-.72)/.28;G12poly([[x+21+k*32,y-8-k*16],[x+6+k*32,y-k*16],[x+21+k*32,y-k*16]],'#fb923c');G12poly([[x+21+k*32,y+k*16],[x+6+k*32,y+k*16],[x+21+k*32,y+8+k*16]],'#fb923c')}}
   else{sub(x+70+Math.sin(t+i)*4,y,'#fde047')}}
  QT('الأخضر: الإنزيم · الأصفر: المادة المتفاعلة · البرتقالي: النواتج',200,212,'#cbd5e1',8.5);
  QT(den?'الإنزيم تغيّرت طبيعته (تمسّخ) بالحرارة العالية':'الموقع النشط يرتبط بالمادة المتفاعلة (القفل والمفتاح)',200,296,den?'#fca5a5':'#bbf7d0',9.5);
  G12P(e[0],[['سرعة التفاعل',rate.toFixed(0)+' %','#86efac'],['أثر الحرارة',(fT*100).toFixed(0)+' %'],['أثر pH',(fp*100).toFixed(0)+' %'],['الظروف المثلى','pH '+e[1]+' · '+e[2]+' °C']],['تزداد السرعة بزيادة تركيز المادة المتفاعلة حتى تتشبع المواقع النشطة. الحرارة العالية تغيّر شكل الإنزيم فيفقد نشاطه، ولكل إنزيم pH أمثل.','المثبّط التنافسي يشبه المادة المتفاعلة ويتنافس معها على الموقع النشط؛ يمكن التغلب عليه بزيادة تركيز المادة المتفاعلة.','المثبّط غير التنافسي يرتبط بموقع آخر فيغيّر شكل الموقع النشط؛ يقلل السرعة القصوى ولا تعالجه زيادة المادة المتفاعلة.'][v.i|0]);
  return `${e[0]} عند ${v.T} °C وpH ${v.p} وتركيز ${v.s} mM${v.i>0?' بوجود مثبّط '+['','تنافسي','غير تنافسي'][v.i|0]:''}: سرعة التفاعل ${rate.toFixed(0)}% من القصوى. ${den?'تمسّخ الإنزيم بالحرارة.':''}`})};
