window.__yqX["2469d5b191"]=function(__e){var N4dark=__e.N4dark,N4el=__e.N4el,N4dot=__e.N4dot,QT=__e.QT,N4L=__e.N4L,Qrr=__e.Qrr,N4r=__e.N4r,Qpanel=__e.Qpanel,N4kid=__e.N4kid;return (function(v,t){N4dark();const m=v.m,A=m===0?'R':'R',B=m===0?'r':'W',P=[[A,A],[A,B],[B,B]],p1=P[v.a],p2=P[v.b];
  const geno=(x,y)=>x===A&&y===A?0:x===B&&y===B?2:1;
  const flower=(x,y,g,r)=>{const red='#ef4444',white='#f8fafc',pink='#f9a8d4',pur='#a855f7';for(let i=0;i<5;i++){const a=i*1.2566-1.57;let c=m===0?(g===2?white:pur):g===0?red:g===2?white:m===1?pink:white;N4el(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.55,r*.42,c,'rgba(0,0,0,.4)',1,a);if(m===2&&g===1){N4el(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,r*.22,r*.2,red,null,0,a);N4dot(x+Math.cos(a+.3)*r*.42,y+Math.sin(a+.3)*r*.42,r*.12,red)}}N4dot(x,y,r*.22,'#facc15')};
  /* مربع بانيت */
  const gx=78,gy=92,cw=92,ch=78,cnt=[0,0,0],cells=[];
  QT(N4L('مربع بانيت','Punnett square'),gx+cw,48,'#fde68a',12);
  p2.forEach((al,i)=>{QT(al,gx+cw*i+cw/2,gy-10,'#7dd3fc',16)});p1.forEach((al,i)=>QT(al,gx-18,gy+ch*i+ch/2+6,'#f9a8d4',16));
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const g=geno(p1[i],p2[j]);cnt[g]++;cells.push(g);const x=gx+j*cw,y=gy+i*ch,al=[p1[i],p2[j]].sort((q,w)=>q===A?-1:w===A?1:0);Qrr(x+2,y+2,cw-4,ch-4,10,'rgba(30,41,59,.9)','rgba(125,211,252,.45)');flower(x+cw/2,y+32,g,20);QT(al.join(''),x+cw/2,y+ch-10,'#e2e8f0',13)}
  QT(N4L('الأب 1','Parent 1'),gx-42,gy+ch-52,'#f9a8d4',10);QT(N4L('الأب 2','Parent 2'),gx+cw,70,'#7dd3fc',10);
  /* الأبناء الملاحظون (محاكاة عشوائية) */
  const obs=[0,0,0];for(let k=0;k<v.n;k++){const s=v.a*41+v.b*17+m*5;const g=geno(p1[N4r(k*2+s+1)<.5?0:1],p2[N4r(k*2+s+2.7)<.5?0:1]);obs[g]++}
  const NM=m===0?[N4L('أرجواني','purple'),N4L('أرجواني','purple'),N4L('أبيض','white')]:m===1?[N4L('أحمر','red'),N4L('زهري','pink'),N4L('أبيض','white')]:[N4L('أحمر','red'),N4L('أحمر وأبيض','red & white'),N4L('أبيض','white')];
  const ph=m===0?[[NM[0],cnt[0]+cnt[1],obs[0]+obs[1],'#a855f7'],[NM[2],cnt[2],obs[2],'#f8fafc']]:[[NM[0],cnt[0],obs[0],'#ef4444'],[NM[1],cnt[1],obs[1],m===1?'#f9a8d4':'#fb7185'],[NM[2],cnt[2],obs[2],'#f8fafc']];
  Qpanel(286,42,340,232,N4L('المتوقع والملاحظ (%)','Expected vs observed (%)'));
  const base=238,H0=140,w=320/ph.length;ph.forEach((q,i)=>{const x=296+i*w+w/2,e=q[1]/4*100,o=q[2]/v.n*100;cx.fillStyle='#64748b';cx.fillRect(x-30,base-H0*e/100,28,H0*e/100);cx.fillStyle=q[3];cx.fillRect(x+2,base-H0*o/100,28,H0*o/100);QT(Math.round(e)+'',x-16,base-H0*e/100-4,'#cbd5e1',10);QT(Math.round(o)+'',x+16,base-H0*o/100-4,'#fde047',10);QT(q[0],x,base+15,'#e2e8f0',10);QT(q[2]+'/'+v.n,x,base+30,'#94a3b8',9)});
  QT(N4L('رمادي: متوقع · ملوّن: ملاحظ','grey: expected · colour: observed'),456,80,'#94a3b8',9.5);
  const gtxt=[cnt[0]+' '+A+A,cnt[1]+' '+A+B,cnt[2]+' '+B+B].join(' : ');
  N4kid(m===0?N4L('الأليل السائد R يُظهر أثره حتى لو كان واحدًا','One copy of the dominant allele R is enough to show the trait'):m===1?N4L('غير النقي صفته وسط: زهري','The hybrid is in between: pink'):N4L('غير النقي يُظهر اللونين معًا','The hybrid shows both colours'),true);
  return N4L(`من 4 خانات: ${gtxt}. ظهر في ${v.n} من الأبناء: ${ph.map(q=>q[0]+' '+q[2]).join('، ')}. زيادة العدد تقرّب النتائج من المتوقع.`,`Of 4 boxes: ${gtxt}. Among ${v.n} offspring: ${ph.map(q=>q[0]+' '+q[2]).join(', ')}. More offspring bring results closer to expectation.`)})};
