window.__yqX["be9957cd14"]=function(__e){var N4dark=__e.N4dark,Qrr=__e.Qrr,N4el=__e.N4el,N4r=__e.N4r,N4dot=__e.N4dot,N4ln=__e.N4ln,QT=__e.QT,N4L=__e.N4L,N4P=__e.N4P,N4wrap=__e.N4wrap,N4kid=__e.N4kid;return (function(v,t){N4dark();const real=[200,60,7.5,2,.1][v.s],e=[5,10,15][v.e],o=[4,10,40,100][v.o],tot=e*o,field=18000/o,R0=102,px=real/field*2*R0,seen=real>=.2;
  const mx=190,my=171;cx.save();cx.beginPath();cx.arc(mx,my,R0,0,7);cx.fillStyle='#fefce8';cx.fill();cx.clip();
  const w=v.s===0?px*.45:px,n=Math.min(150,Math.max(1,Math.round(Math.pow(2*R0/Math.max(px,4),2)*[.9,.3,.5,.4,0][v.s])));
  if(v.s===0){if(px>3){let k=0;for(let y=my-R0-w;y<my+R0+w;y+=Math.max(w,3))for(let x=mx-R0-px;x<mx+R0+px;x+=px){k++;const ox=x+((Math.round(y/Math.max(w,3))%2)*px/2);Qrr(ox,y,px,w,3,'rgba(217,70,239,.08)','#a21caf',1.2);if(w>14)N4el(ox+px*(.3+N4r(k)*.4),y+w/2,w*.18,w*.18,'#7e22ce')}}}
  else if(seen)for(let i=0;i<n;i++){const x=i?mx+(N4r(i)-.5)*2*R0:mx,y=i?my+(N4r(i+77)-.5)*2*R0:my;
   if(px<3){N4dot(x,y,1,'#7e22ce');continue}
   if(v.s===1){N4el(x,y,px/2,px*.4,'rgba(96,165,250,.3)','#1d4ed8',1.5,N4r(i+3)*3);N4dot(x,y,px*.11,'#1e3a8a')}
   else if(v.s===2){N4dot(x,y,px/2,'#dc2626');N4dot(x,y,px*.22,'#f87171')}
   else{const a=N4r(i+5)*3+Math.sin(t*2+i)*.15;cx.strokeStyle='#15803d';cx.lineCap='round';cx.lineWidth=Math.max(1.5,px*.35);cx.beginPath();cx.moveTo(x-Math.cos(a)*px*.33,y-Math.sin(a)*px*.33);cx.lineTo(x+Math.cos(a)*px*.33,y+Math.sin(a)*px*.33);cx.stroke()}}
  cx.restore();cx.strokeStyle='#334155';cx.lineWidth=9;cx.beginPath();cx.arc(mx,my,R0+4,0,7);cx.stroke();
  const bar=field/5,bn=bar>=100?Math.round(bar/100)*100:bar>=10?Math.round(bar/10)*10:Math.round(bar),bp=bn/field*2*R0;N4ln(mx-bp/2,my+84,mx+bp/2,my+84,'#0f172a',4);QT(bn+' µm',mx,my+78,'#0f172a',11);
  QT(N4L('مجال الرؤية: ','Field of view: ')+field+' µm',mx,57,'#7dd3fc',11);
  if(!seen)QT(N4L('لا يُرى بالمجهر الضوئي','Not visible with a light microscope'),mx,my,'#b91c1c',12);
  const img=real*tot/1000;
  N4P(326,42,300,N4L('الحساب','Calculation'),[[N4L('قوة التكبير = العينية × الشيئية','Magnification = eyepiece × objective'),e+' × '+o+' = '+tot+'×'],[N4L('الحجم الحقيقي','Real size'),real+' µm'],[N4L('حجم الصورة = الحقيقي × التكبير','Image = real × magnification'),(img<10?img.toFixed(2):img.toFixed(0))+' mm','#86efac'],[N4L('الحجم الحقيقي = الصورة ÷ التكبير','Real = image ÷ magnification'),real+' µm']]);
  Qrr(326,156,300,116,10,'rgba(8,20,36,.8)','rgba(125,211,252,.3)');QT(N4L('حدّ قدرة التمييز للمجهر الضوئي ≈ 200–250 nm','Light microscope resolution ≈ 200–250 nm'),476,178,'#fde68a',10.5);N4wrap(N4L('لا يميّز المجهر الضوئي ما هو أصغر من 0.2 µm تقريبًا مهما زدنا التكبير، لذلك نحتاج المجهر الإلكتروني لرؤية الفيروسات.','A light microscope cannot resolve things smaller than about 0.2 µm however much we magnify, so viruses need an electron microscope.'),336,200,280,'#e2e8f0',10.5,17);
  N4kid(N4L('تكبير أكبر ← مجال رؤية أضيق','More magnification → narrower field of view'),seen);
  return seen?N4L(`التكبير ${tot}×، ومجال الرؤية نحو ${field} µm، وتبدو الخلية ذات الحجم ${real} µm في الصورة بطول ${img.toFixed(2)} mm.`,`Magnification ${tot}×, field about ${field} µm; a ${real} µm specimen appears ${img.toFixed(2)} mm in the image.`):N4L(`الفيروس (${real} µm) أصغر من حدّ التمييز 0.2 µm، فلا يظهر بالمجهر الضوئي حتى بتكبير ${tot}×.`,`The virus (${real} µm) is below the 0.2 µm resolution limit, so it stays invisible even at ${tot}×.`)})};
