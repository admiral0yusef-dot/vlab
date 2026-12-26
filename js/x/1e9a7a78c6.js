window.__yqX["1e9a7a78c6"]=function(__e){var N4dark=__e.N4dark,N4c=__e.N4c,N4L=__e.N4L,N4poly=__e.N4poly,N4ln=__e.N4ln,N4el=__e.N4el,N4dot=__e.N4dot,QT=__e.QT,N4r=__e.N4r,Qthermo=__e.Qthermo,N4P=__e.N4P,N4kid=__e.N4kid;return (function(v,t){N4dark();const frac=N4c((1250-v.T)/450,0,1),slow=v.k===0,light=v.s===0;
  const NM=light?(slow?N4L('غرانيت','Granite'):N4L('ريوليت','Rhyolite')):(slow?N4L('غابرو','Gabbro'):N4L('بازلت','Basalt'));
  const MIN=light?['#fbcfe8','#f8fafc','#cbd5e1','#1f2937']:['#14532d','#334155','#475569','#94a3b8'];
  /* مقطع الأرض */
  cx.fillStyle='#7dd3fc';cx.fillRect(16,42,230,60);cx.fillStyle='#78716c';cx.fillRect(16,102,230,170);cx.fillStyle='#57534e';cx.fillRect(16,170,230,102);
  N4poly([[60,102],[112,56],[132,56],[186,102]],'#57534e');N4ln(122,58,122,225,'#f97316',9);N4el(122,230,70,32,'#ea580c','#fdba74',2);
  for(let i=0;i<14;i++){const p=(t*.25+i/14)%1;N4dot(122+Math.sin(i*7)*3,225-p*165,2.5,'#fde047')}
  const mark=slow?[122,232]:[122,60];cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.beginPath();cx.arc(mark[0],mark[1],13+Math.sin(t*4)*2,0,7);cx.stroke();
  QT(N4L('صهارة في الباطن','Magma at depth'),122,234,'#fff',10);QT(N4L('السطح','Surface'),215,98,'#0c4a6e',10);
  /* عدسة المكبّر */
  const mx=365,my=160,R0=100;cx.save();cx.beginPath();cx.arc(mx,my,R0,0,7);cx.clip();
  const g=cx.createRadialGradient(mx,my,10,mx,my,R0);g.addColorStop(0,v.T>900?'#fdba74':'#b45309');g.addColorStop(1,v.T>900?'#c2410c':'#44403c');cx.fillStyle=frac>=1?(light?'#e7e5e4':'#1f2937'):g;cx.fillRect(mx-R0,my-R0,2*R0,2*R0);
  const size=slow?27:7,step=size*1.65;let k=0;
  for(let y=my-R0;y<my+R0+step;y+=step)for(let x=mx-R0;x<mx+R0+step;x+=step){k++;const born=N4r(k)*.45,gr=N4c((frac-born)/.55,0,1);if(gr<=0)continue;const px=x+(N4r(k+7)-.5)*size*.8,py=y+(N4r(k+13)-.5)*size*.8,rr=size*gr*1.05,pts=[];for(let j=0;j<6;j++){const a=j*1.047+N4r(k+j)*.6,q=rr*(.75+N4r(k*3+j)*.4);pts.push([px+Math.cos(a)*q,py+Math.sin(a)*q])}N4poly(pts,MIN[Math.floor(N4r(k+21)*4)],'rgba(0,0,0,.45)',1)}
  if(frac<1)for(let i=0;i<26;i++){const a=i*2.4+t*.6,q=(i*37)%R0;N4dot(mx+Math.cos(a)*q,my+Math.sin(a*1.3)*q,2.2,'rgba(254,240,138,'+(1-frac)+')')}
  cx.restore();cx.strokeStyle='#e2e8f0';cx.lineWidth=5;cx.beginPath();cx.arc(mx,my,R0,0,7);cx.stroke();N4ln(mx+72,my+72,mx+100,my+100,'#94a3b8',10);
  QT(N4L('تحت المكبّر','Under the lens'),mx,52,'#fde68a',12);
  /* قراءات */
  Qthermo(492,60,150,v.T,1300,700);
  N4P(510,42,118,frac>=1?NM:N4L('صهارة تتبلور','Crystallising'),[[N4L('تبلور','Solid'),Math.round(frac*100)+'%'],[N4L('البلورات','Crystals'),frac<=0?'-':slow?N4L('كبيرة','large'):N4L('دقيقة','fine')],[N4L('اللون','Colour'),light?N4L('فاتح','light'):N4L('داكن','dark')]]);
  N4P(510,140,118,N4L('الناتج','Rock'),[[N4L('الصخر','Name'),frac>=1?NM:'…','#86efac'],[N4L('النوع','Type'),slow?N4L('جوفي','intrusive'):N4L('سطحي','extrusive')]]);
  N4kid(N4L('تبريد بطيء ← بلورات كبيرة · تبريد سريع ← بلورات دقيقة','Slow cooling → large crystals · fast cooling → fine crystals'),frac>=1);
  return frac<=0?N4L(`عند ${v.T} °C ما زالت الصهارة منصهرة. اخفض درجة الحرارة لتبدأ البلورات بالتكوّن.`,`At ${v.T} °C the magma is still molten. Lower the temperature so crystals start to form.`):frac<1?N4L(`عند ${v.T} °C تبلور نحو ${Math.round(frac*100)}% من الصهارة، والباقي ما زال سائلًا.`,`At ${v.T} °C about ${Math.round(frac*100)}% has crystallised; the rest is still liquid.`):N4L(`تكوّن صخر ${NM}: ${light?'فاتح اللون لغناه بالسيليكا':'داكن اللون لقلة السيليكا'}، وبلوراته ${slow?'كبيرة لأنه برد ببطء في باطن الأرض':'دقيقة لأنه برد بسرعة على السطح'}.`,`${NM} formed: ${light?'light-coloured (silica-rich)':'dark (silica-poor)'}, with ${slow?'large crystals because it cooled slowly underground':'fine crystals because it cooled quickly at the surface'}.`)})};
