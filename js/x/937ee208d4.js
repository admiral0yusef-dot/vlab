window.__yqX["937ee208d4"]=function(__e){var N4dark=__e.N4dark,Qrr=__e.Qrr,N4r=__e.N4r,N4dot=__e.N4dot,QT=__e.QT,N4L=__e.N4L,N4P=__e.N4P,N4kid=__e.N4kid,N4el=__e.N4el;return (function(v,t){N4dark();const fx=20,fy=46,fw=380,fh=218;Qrr(fx,fy,fw,fh,10,'#14532d','#86efac',2);
  if(v.w===0){const sc=38,area=60,plants=[];for(let i=0;i<600;i++)plants.push([N4r(i)*fw,N4r(i+700)*fh]);
   plants.forEach(p=>N4dot(fx+p[0],fy+p[1],2,'#fde047'));let sum=0;const counts=[];
   for(let k=0;k<v.q;k++){const s=.5*sc,qx=N4r(k*3+2000)*(fw-s),qy=N4r(k*3+2001)*(fh-s),c=plants.filter(p=>p[0]>=qx&&p[0]<qx+s&&p[1]>=qy&&p[1]<qy+s).length;counts.push(c);sum+=c;cx.strokeStyle='#f8fafc';cx.lineWidth=2.5;cx.strokeRect(fx+qx,fy+qy,s,s);Qrr(fx+qx,fy+qy-13,18,13,3,'#0f172a');QT(c+'',fx+qx+9,fy+qy-3,'#fde047',10)}
   const mean=sum/v.q,dens=mean/.25,est=Math.round(dens*area);
   QT(N4L('الحقل 10 m × 6 m','Field 10 m × 6 m'),210,278,'#bbf7d0',10);
   N4P(410,42,216,N4L('طريقة المربعات','Quadrat method'),[[N4L('مساحة المربع','Quadrat area'),'0.25 m²'],[N4L('المجموع','Total counted'),sum+''],[N4L('المتوسط في المربع','Mean per quadrat'),mean.toFixed(1)],[N4L('الكثافة','Density'),dens.toFixed(1)+' /m²'],[N4L('التقدير ×60 m²','Estimate ×60 m²'),est+'','#86efac'],[N4L('العدد الفعلي','True number'),'600','#7dd3fc']]);
   N4kid(N4L('كلما زادت المربعات العشوائية صار التقدير أدق','More random quadrats give a better estimate'),Math.abs(est-600)<90);
   return N4L(`عددت ${sum} نبتة في ${v.q} مربعات (متوسط ${mean.toFixed(1)}). الكثافة ${dens.toFixed(1)} نبتة/m²، فالتقدير للحقل ${est} (الفعلي 600).`,`Counted ${sum} plants in ${v.q} quadrats (mean ${mean.toFixed(1)}). Density ${dens.toFixed(1)}/m², estimate ${est} (true 600).`)}
  const m=Math.min(v.m,v.b,v.a),N=v.a*v.b/m,ph=Math.floor(t/3)%2;
  const tot=Math.min(360,Math.round(N)),mk=Math.round(tot*v.a/N),cat=Math.round(tot*v.b/N),cm=Math.max(1,Math.round(tot*m/N));
  for(let i=0;i<tot;i++){const x=fx+8+N4r(i)*(fw-16)+Math.sin(t*1.5+i)*4,y=fy+8+N4r(i+999)*(fh-16)+Math.cos(t*1.2+i*2)*4,marked=i<mk,caught=ph===1&&((i<cm)||(i>=mk&&i<mk+cat-cm));N4el(x,y,4,2.6,marked?'#f87171':'#e2e8f0');if(caught){cx.strokeStyle='#fde047';cx.lineWidth=1.5;cx.beginPath();cx.arc(x,y,7,0,7);cx.stroke()}}
  QT(ph?N4L('الإمساك الثاني (الدوائر الصفراء)','Second catch (yellow rings)'):N4L('بعد وضع العلامة وإطلاقها (الأحمر)','Marked and released (red)'),210,278,'#fde68a',10.5);
  N4P(410,42,216,N4L('الإمساك وإعادة الإمساك','Mark-recapture'),[[N4L('n1 المعلَّم أولًا','n1 marked'),v.a+''],[N4L('n2 الممسوك ثانيةً','n2 caught'),v.b+''],[N4L('m المعلَّم منها','m recaptured'),m+''],['N = n1×n2 ÷ m',v.a+'×'+v.b+'÷'+m],[N4L('حجم الجماعة','Population size'),'≈ '+Math.round(N),'#86efac']]);
  N4kid(N4L('قلّة المعلَّم المستعاد تعني جماعة أكبر','The fewer marked animals are recaptured, the larger the population'),true);
  return N4L(`حجم الجماعة ≈ ${v.a} × ${v.b} ÷ ${m} = ${Math.round(N)} فردًا. تفترض الطريقة اختلاط الأفراد المعلَّمة وعدم سقوط العلامة.`,`Population ≈ ${v.a} × ${v.b} ÷ ${m} = ${Math.round(N)}. The method assumes marked animals mix in and keep their marks.`)})};
