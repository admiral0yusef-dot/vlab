window.__yqX["1f403b219c"]=function(__e){var N4dark=__e.N4dark,Qrr=__e.Qrr,N4el=__e.N4el,N4ln=__e.N4ln,QT=__e.QT,N4P=__e.N4P,N4L=__e.N4L,N4kid=__e.N4kid;return (function(v,t){N4dark();const real=[1.78,6.35,.52,.94,7.46][v.o],COL=['#d4a017','#cbd5e1','#b45309','#94a3b8','#facc15'][v.o];
  const sig=s=>s.replace('.','').replace(/^0+/,'').length;
  const hh=w=>v.o===0?30:v.o===4?Math.min(w/2,22):Math.min(w/2,50);const obj=(x,y,w)=>{if(v.o===0||v.o===4)Qrr(x,y-hh(w),Math.max(w,3),2*hh(w),3,COL,'#713f12');else N4el(x+w/2,y,w/2,hh(w),COL,'#451a03')};
  if(v.k===0){const s=36,x0=60,y=200;obj(x0,y-hh(real*s)-4,real*s);Qrr(x0-20,y,520,62,6,'#fde68a','#a16207',2);
   for(let i=0;i<=130;i++){const x=x0+i/10*s;if(x>x0+486)break;if(i%10===0){N4ln(x,y,x,y+22,'#422006',1.8);QT(i/10+'',x,y+38,'#422006',11)}}QT('mm',x0+492,y+56,'#422006',10);
   N4ln(x0,y-90,x0,y+22,'#22d3ee',1,[4,3]);N4ln(x0+real*s,y-90,x0+real*s,y+22,'#22d3ee',1,[4,3]);
   const rd=String(Math.max(1,Math.round(real)));
   N4P(380,42,246,N4L('قراءة المسطرة','Ruler reading'),[[N4L('أصغر تدريج','Smallest division'),'1 mm'],[N4L('القراءة','Reading'),'≈ '+rd+' mm','#86efac'],[N4L('الأرقام المعنوية','Significant figures'),sig(rd)+'']]);
   N4kid(N4L('المسطرة لا تميّز أجزاء المليمتر','A ruler cannot tell tenths of a millimetre apart'),false);
   return N4L(`بالمسطرة (أصغر تدريج 1 mm) نقرأ ≈ ${rd} mm، أي ${sig(rd)} رقم معنوي. انتقل إلى الميكرومتر لقراءة أدق.`,`With the ruler (1 mm divisions) we read ≈ ${rd} mm: ${sig(rd)} significant figure${sig(rd)===1?'':'s'}. Switch to the micrometer for more precision.`)}
  const gap=Math.max(v.p,real),touch=v.p<=real+1e-9,s=15,ax=90,y=166,rd=gap.toFixed(2),main=Math.floor(gap*2+1e-9)/2,th=Math.round((gap-main)*100)%50;
  /* الإطار والفكّان */
  cx.strokeStyle='#64748b';cx.lineWidth=20;cx.lineCap='round';cx.beginPath();cx.moveTo(ax-12,y);cx.lineTo(ax-12,y+70);cx.lineTo(ax+215,y+70);cx.lineTo(ax+215,y+14);cx.stroke();
  Qrr(ax-20,y-11,20,22,2,'#cbd5e1');const rx=ax+gap*s;Qrr(rx,y-7,215-gap*s,14,2,'#e2e8f0');obj(ax,y,Math.max(2,real*s));
  /* الأسطوانة الثابتة ثم الدوّارة */
  Qrr(ax+215,y-17,150,34,3,'#e2e8f0','#475569');N4ln(ax+215,y,ax+365,y,'#0f172a',1);
  const sx0=ax+232;for(let i=0;i<=20;i++){const x=sx0+i*9;if(i*.5<=gap+1e-9){if(i%2===0){N4ln(x,y,x,y-10,'#0f172a',1.4);if(i%4===0)QT(i/2+'',x,y-20,'#e2e8f0',9)}else N4ln(x,y,x,y+9,'#0f172a',1.2)}}
  const tx=sx0+gap*18;Qrr(tx,y-34,108,68,6,'#94a3b8','#334155');for(let k=-4;k<=4;k++){const d=((th+k)%50+50)%50,yy=y-k*7.4;N4ln(tx,yy,tx+(d%5===0?16:9),yy,k===0?'#b91c1c':'#0f172a',k===0?2.2:1);if(d%5===0)QT(d+'',tx+28,yy+3.5,'#0f172a',9)}
  N4ln(ax+215,y,tx,y,'#b91c1c',1.6);
  N4P(380,42,246,N4L('قراءة الميكرومتر','Micrometer reading'),[[N4L('التدريج الثابت','Sleeve'),main.toFixed(1)+' mm'],[N4L('الأسطوانة','Thimble'),th+' × 0.01 mm'],[N4L('القراءة','Reading'),rd+' mm','#86efac']]);
  Qrr(100,252,440,24,12,touch?'rgba(22,163,74,.85)':'rgba(30,41,59,.9)');QT(touch?N4L('الفكّان يلامسان الجسم: الأرقام المعنوية ','Jaws touch the object: significant figures ')+sig(rd):N4L('أغلق الفتحة حتى يلامس الفكّان الجسم','Close the opening until the jaws touch'),320,268,'#fff',11);
  N4kid(N4L('دقة الميكرومتر 0.01 mm','Micrometer precision 0.01 mm'),touch);
  return touch?N4L(`القراءة = ${main.toFixed(1)} + ${th}×0.01 = ${rd} mm، وفيها ${sig(rd)} أرقام معنوية. دقة الميكرومتر أعلى من المسطرة بمئة مرة.`,`Reading = ${main.toFixed(1)} + ${th}×0.01 = ${rd} mm with ${sig(rd)} significant figure${sig(rd)===1?'':'s'}. The micrometer is 100 times more precise than the ruler.`):N4L(`الفتحة ${rd} mm أكبر من الجسم. صغّرها حتى يلامس الفكّان الجسم ثم اقرأ.`,`The opening ${rd} mm is larger than the object. Reduce it until the jaws touch, then read.`)})};
