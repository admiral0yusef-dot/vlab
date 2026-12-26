window.__yqX["fe40c1e44a"]=function(__e){var N4dark=__e.N4dark,N4c=__e.N4c,Qrr=__e.Qrr,N4EN=__e.N4EN,QT=__e.QT,N4L=__e.N4L,Qbeaker=__e.Qbeaker,Qthermo=__e.Qthermo,Qchart=__e.Qchart,N4P=__e.N4P;return (function(v,t){N4dark();
  /* الميزان */
  const d=v.r-v.l,ang=N4c(d,-2,2)*.12;const px=150,py=90;cx.fillStyle='#64748b';cx.fillRect(px-5,py,10,110);Qrr(px-40,py+108,80,12,6,'#475569');
  cx.save();cx.translate(px,py);cx.rotate(ang);cx.strokeStyle='#cbd5e1';cx.lineWidth=5;cx.beginPath();cx.moveTo(-100,0);cx.lineTo(100,0);cx.stroke();cx.restore();
  const pan=(sx,n)=>{const x=px+Math.cos(ang)*sx,y=py+Math.sin(ang)*sx;cx.strokeStyle='#94a3b8';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-30,y+50);cx.moveTo(x,y);cx.lineTo(x+30,y+50);cx.stroke();Qrr(x-36,y+50,72,8,4,'#cbd5e1');for(let i=0;i<n;i++)Qrr(x-24,y+38-i*12,48,11,2,['#ef4444','#3b82f6','#22c55e'][i],'#0f172a',1)};
  pan(N4EN?-100:100,v.l);pan(N4EN?100:-100,v.r);
  QT(d===0?N4L('الكفتان متساويتان: الكتلتان متساويتان','Pans level: equal masses'):N4L('تنخفض الكفة الأثقل (كتلة أكبر)','The heavier pan goes down (more mass)'),150,240,d===0?'#86efac':'#fde68a',11);
  /* التوصيل الحراري */
  const M=[[N4L('ألمنيوم','Aluminium'),1.8,'#cbd5e1',1],[N4L('حديد','Iron'),.55,'#94a3b8',1],[N4L('نحاس','Copper'),2.6,'#f59e0b',1],[N4L('خشب','Wood'),.012,'#a16207',0],[N4L('بلاستيك','Plastic'),.015,'#f472b6',0]][v.m];
  const k=M[1],tt=Math.min(t,60),Th=25+(80-25)*(1-Math.exp(-k*tt/18));
  const bx=330,by=150;Qbeaker(bx,by,90,110,.75,'rgba(248,113,113,.45)');for(let i=0;i<5;i++){const yy=by+100-((t*30+i*20)%60);cx.strokeStyle='rgba(255,255,255,.6)';cx.beginPath();cx.arc(bx+20+i*12,yy,2.5,0,7);cx.stroke()}QT('80 °C',bx+45,by+128,'#fca5a5',10);
  cx.save();cx.translate(bx+60,by+60);cx.rotate(-.5);Qrr(-4,-120,8,150,4,M[2],'#0f172a',1);cx.restore();
  const hc=Math.min(1,(Th-25)/55);cx.fillStyle=`rgba(239,68,68,${.15+.6*hc})`;cx.beginPath();cx.arc(bx+122,by-48,12,0,7);cx.fill();
  Qthermo(470,70,120,Th,100,0);
  const pts=[];for(let s=0;s<=Math.min(t,60);s+=1)pts.push([s,25+55*(1-Math.exp(-k*s/18))]);
  Qchart(490,52,140,150,{title:N4L('حرارة طرف الملعقة','Handle temperature'),x0:0,x1:60,y0:20,y1:85,xl:'s',series:[{d:pts,c:'#ef4444',w:2}]});
  N4P(490,212,140,M[0],[[N4L('الحرارة','Temp.'),Th.toFixed(0)+' °C'],[N4L('النوع','Type'),M[3]?N4L('موصل','Conductor'):N4L('عازل','Insulator'),M[3]?'#fca5a5':'#86efac']]);
  return N4L(`الميزان: ${d===0?'الكفتان متوازنتان لأن الكتلتين متساويتان':'تنخفض الكفة التي عليها كتب أكثر لأن كتلتها أكبر'}. ملعقة ${M[0]} ${M[3]?'موصلة للحرارة فيسخن طرفها':'عازلة للحرارة فيبقى طرفها باردًا'} (${Th.toFixed(0)} °C).`,`Balance: ${d===0?'level, the masses are equal':'the pan with more books goes down: more mass'}. The ${M[0]} spoon ${M[3]?'conducts heat, so its end warms up':'insulates, so its end stays cool'} (${Th.toFixed(0)} °C).`)})};
