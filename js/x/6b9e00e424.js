window.__yqX["6b9e00e424"]=function(__e){var N4bg=__e.N4bg,N4ln=__e.N4ln,N4el=__e.N4el,N4dot=__e.N4dot,QT=__e.QT,N4L=__e.N4L,N4r=__e.N4r,Qpanel=__e.Qpanel,Qrr=__e.Qrr,N4P=__e.N4P;return (function(v,t){N4bg('#082f49','#0b1220');const fern=v.p===1,wet=v.h>=40,gy=232;
  cx.fillStyle='#57341a';cx.fillRect(16,gy,390,42);cx.fillStyle='rgba(56,189,248,'+(v.h/220)+')';cx.fillRect(16,gy,390,42);
  const moss=(x,h)=>{N4ln(x,gy,x,gy-h,'#4d7c0f',4);for(let i=1;i<=6;i++){const y=gy-h*i/7;N4el(x-8,y,9,3.5,'#65a30d',null,0,-.5);N4el(x+8,y,9,3.5,'#65a30d',null,0,.5)}N4ln(x-4,gy,x-10,gy+14,'#fcd34d',1);N4ln(x+4,gy,x+9,gy+15,'#fcd34d',1)};
  const frond=(x,y,h,d)=>{cx.strokeStyle='#15803d';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+d*10,y-h,x+d*75,y-h*.82);cx.stroke();for(let i=1;i<=9;i++){const k=i/10,px=(1-k)*(1-k)*x+2*k*(1-k)*(x+d*10)+k*k*(x+d*75),py=(1-k)*(1-k)*y+2*k*(1-k)*(y-h)+k*k*(y-h*.82),l=24*(1-k)+6;N4el(px,py-l*.45,l*.22,l*.55,'#22c55e',null,0,d*.5);N4el(px+d*4,py+l*.45,l*.22,l*.55,'#16a34a',null,0,-d*.3);if(v.s===3){N4dot(px,py-l*.4,2.2,'#7c2d12');N4dot(px+d*3,py+l*.4,2.2,'#7c2d12')}}};
  if(!fern){for(let i=0;i<7;i++)moss(70+i*46,44+(i%3)*6);
   if(v.s>=2)for(let i=1;i<6;i+=2){const x=70+i*46,y=gy-52;N4ln(x,y,x+4,y-58,'#b45309',2.5);N4el(x+5,y-66,7,11,'#ea580c','#fed7aa',1,.25)}}
  else{if(v.s<2){for(let i=0;i<3;i++){const x=110+i*105;N4el(x-9,gy-7,13,8,'#4ade80','#166534',1,.5);N4el(x+9,gy-7,13,8,'#4ade80','#166534',1,-.5)}}
   else{frond(200,gy,170,-1);frond(215,gy,175,1);frond(207,gy,135,1);N4el(205,gy+12,40,8,'#78350f')}}
  if(v.s===1){const n=wet?16:5;for(let i=0;i<n;i++){const p=(t*(wet?.3:0)+i/n)%1,x0=fern?105:70,x1=fern?220:208,y0=gy-(fern?8:44);const x=x0+(x1-x0)*p,y=y0+Math.sin(p*9+i)*6;N4el(x,y,3.5,2.2,'#fef08a');N4ln(x-3,y,x-10,y+Math.sin(t*14+i)*3,'#fef08a',1)}N4dot(fern?220:208,gy-(fern?8:44),7,'#f472b6');QT(wet?N4L('السابحات الذكرية تسبح في الماء نحو البويضة','Sperm swim through water to the egg'):N4L('التربة جافة: لا يحدث الإخصاب','Dry soil: no fertilisation'),210,60,wet?'#bae6fd':'#fca5a5',12)}
  if(v.s===3)for(let i=0;i<40;i++){const p=(t*.2+N4r(i))%1,x=(fern?120:110)+N4r(i+3)*200+p*60,y=(fern?90:110)+p*p*130;N4dot(x,y,2,'#fbbf24')}
  /* مقطع الساق ونقل الماء */
  Qpanel(420,42,206,150,N4L('كيف يصل الماء؟','How does water move?'));Qrr(500,72,46,108,8,'#365314','#a3e635');
  if(fern){Qrr(516,72,14,108,3,'#0ea5e9');for(let i=0;i<12;i++)N4dot(523,180-((t*55+i*9)%108),2.5,'#fff')}
  else for(let i=0;i<34;i++){const p=(t*.06+N4r(i))%1;N4dot(505+N4r(i+9)*36,180-p*p*55*(v.h/100)+Math.sin(t*3+i)*2,2.5,'#38bdf8')}
  QT(fern?N4L('أنسجة وعائية','Vascular tissue'):N4L('انتشار بطيء من خلية لأخرى','Slowly, cell to cell'),523,188,'#e2e8f0',9.5);
  N4P(420,200,206,fern?N4L('وعائية لابذرية','Seedless vascular'):N4L('لاوعائية','Non-vascular'),[[N4L('الطور السائد','Dominant'),v.p?N4L('البوغي 2n','sporophyte 2n'):N4L('الجاميتي 1n','gametophyte 1n'),'#86efac'],[N4L('التكاثر','Reproduces by'),N4L('الأبواغ','spores')]]);
  const ST=[N4L('النبات الجاميتي (1n) ينتج الجاميتات','The gametophyte (1n) makes gametes'),N4L('الإخصاب يحتاج الماء وينتج زيجوتًا (2n)','Fertilisation needs water and gives a 2n zygote'),N4L('النبات البوغي (2n) يحمل المحافظ البوغية','The sporophyte (2n) carries sporangia'),N4L('الأبواغ (1n) تنتشر وتنبت نباتًا جاميتيًا','Spores (1n) spread and grow into gametophytes')][v.s];
  QT(ST,212,298,'#fde68a',11.5);
  return N4L(`${fern?'الخنشار':'الفيوناريا'}: ${ST}. ${fern?'له أنسجة وعائية تنقل الماء فيطول، وطوره السائد البوغي.':'ليس له أنسجة وعائية فيبقى قصيرًا، وطوره السائد الجاميتي.'}`,`${fern?'Fern':'Funaria'}: ${ST}. ${fern?'Vascular tissue carries water so it grows tall; the sporophyte dominates.':'With no vascular tissue it stays short; the gametophyte dominates.'}`)})};
