window.__yqX["291024c34b"]=function(__e){var N4dark=__e.N4dark,N4ln=__e.N4ln,QT=__e.QT,N4L=__e.N4L,N4poly=__e.N4poly,N4dot=__e.N4dot,N4r=__e.N4r,Qrr=__e.Qrr,N4tbl=__e.N4tbl,N4P=__e.N4P,N4kid=__e.N4kid;return (function(v,t){N4dark();const ox=215,oy=240,L=170,a=v.i*Math.PI/180,rough=v.s===1;
  /* المنقلة */
  cx.strokeStyle='rgba(148,163,184,.55)';cx.lineWidth=1;cx.beginPath();cx.arc(ox,oy,125,Math.PI,2*Math.PI);cx.stroke();
  for(let d=-90;d<=90;d+=10){const r=d*Math.PI/180,x=ox+Math.sin(r)*125,y=oy-Math.cos(r)*125,l=d%30===0?11:6;N4ln(x,y,ox+Math.sin(r)*(125-l),oy-Math.cos(r)*(125-l),'#94a3b8',1);if(d%30===0)QT(Math.abs(d)+'°',ox+Math.sin(r)*104,oy-Math.cos(r)*104+4,'#94a3b8',9)}
  N4ln(ox,oy,ox,oy-185,'#e2e8f0',1.2,[6,5]);QT(N4L('العمود المقام','Normal'),ox,48,'#e2e8f0',10);
  /* السطح */
  if(rough){const pts=[[30,oy+6]];for(let i=0;i<=38;i++)pts.push([30+i*10,oy+(i%2?5:-3)]);pts.push([410,oy+6],[410,oy+22],[30,oy+22]);N4poly(pts,'#a16207','#fde68a',1)}else{cx.fillStyle='#bfdbfe';cx.fillRect(30,oy,380,5);cx.fillStyle='#475569';cx.fillRect(30,oy+5,380,14)}
  const beam=(x1,y1,x2,y2,c)=>{N4ln(x1,y1,x2,y2,c,7);N4ln(x1,y1,x2,y2,'#fff',1.5);const p=(t*.8)%1;N4dot(x1+(x2-x1)*p,y1+(y2-y1)*p,4,'#fde047')};
  const sx=ox-Math.sin(a)*L,sy=oy-Math.cos(a)*L;
  if(!rough){beam(sx,sy,ox,oy,'rgba(239,68,68,.55)');beam(ox,oy,ox+Math.sin(a)*L,sy,'rgba(248,113,113,.55)')}
  else for(let k=-2;k<=2;k++){const hx=ox+k*22,b=(N4r(k+9)-.5)*2.2;beam(sx+k*22,sy,hx,oy,'rgba(239,68,68,.45)');beam(hx,oy,hx+Math.sin(b)*120,oy-Math.cos(b)*120,'rgba(248,113,113,.3)')}
  cx.save();cx.translate(sx,sy);cx.rotate(Math.PI/2-a);Qrr(-30,-9,32,18,5,'#334155','#cbd5e1',1.5);cx.restore();QT(N4L('ليزر','Laser'),sx,sy-16,'#fca5a5',10);
  if(!rough&&v.i>0){cx.strokeStyle='#22d3ee';cx.lineWidth=2;cx.beginPath();cx.arc(ox,oy,44,-Math.PI/2-a,-Math.PI/2);cx.stroke();cx.strokeStyle='#86efac';cx.beginPath();cx.arc(ox,oy,52,-Math.PI/2,-Math.PI/2+a);cx.stroke();QT('θi='+v.i+'°',ox-48,oy-52,'#22d3ee',11);QT('θr='+v.i+'°',ox+50,oy-58,'#86efac',11)}
  /* جدول المحاولات */
  QT(N4L('جدول القياسات','Measurements'),530,52,'#fde68a',12);
  const rows=[[N4L('السقوط','θi'),N4L('الانعكاس','θr')]],S0=[0,20,40,60];if(!S0.includes(v.i))S0.push(v.i);S0.forEach(x=>rows.push([x+'°',rough?N4L('متفرقة','scattered'):x+'°']));
  N4tbl(436,62,[92,96],rows,S0.indexOf(v.i)+1,21);
  N4P(436,200,188,rough?N4L('انعكاس غير منتظم','Diffuse reflection'):N4L('انعكاس منتظم','Regular reflection'),[[N4L('الصورة في السطح','Image seen'),rough?N4L('لا تظهر','no'):N4L('تظهر','yes'),rough?'#fca5a5':'#86efac']]);
  N4kid(rough?N4L('كل نقطة لها عمود مقام مختلف فتتشتت الأشعة','Each point has its own normal, so rays scatter'):N4L('زاوية السقوط = زاوية الانعكاس','Angle of incidence = angle of reflection'),!rough);
  return rough?N4L(`السطح خشن: الأشعة المتوازية ترتد في اتجاهات مختلفة (انعكاس غير منتظم). كل شعاع ما زال يحقق قانوني الانعكاس عند نقطته.`,`Rough surface: parallel rays bounce in different directions (diffuse reflection). Each ray still obeys the law of reflection at its own point.`):N4L(`زاوية السقوط ${v.i}° وزاوية الانعكاس ${v.i}°، تقاسان من العمود المقام. والشعاع الساقط والمنعكس والعمود تقع في مستوى واحد.`,`Incidence ${v.i}° equals reflection ${v.i}°, both measured from the normal. The incident ray, reflected ray and normal lie in one plane.`)})};
