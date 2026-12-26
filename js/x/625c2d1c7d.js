window.__yqX["625c2d1c7d"]=function(__e){var N4dark=__e.N4dark,N4L=__e.N4L,QT=__e.QT,N4wrap=__e.N4wrap,Qgraph=__e.Qgraph,Qpanel=__e.Qpanel,Qrr=__e.Qrr,N4dot=__e.N4dot,N4kid=__e.N4kid,Qemo=__e.Qemo;var __f=(function(v,t){N4dark();const D=[['🐟',0,2,N4L('الأسماك','Fish'),N4L('خياشيم · حراشف','gills · scales')],['🐸',0,3,N4L('البرمائيات','Amphibians'),N4L('جلد رطب · خياشيم ثم رئات','moist skin · gills then lungs')],['🦎',0,3,N4L('الزواحف','Reptiles'),N4L('حراشف جافة · رئات','dry scales · lungs')],['🕊️',1,4,N4L('الطيور','Birds'),N4L('ريش · رئات وأكياس هوائية','feathers · lungs, air sacs')],['🐪',1,4,N4L('الثدييات','Mammals'),N4L('شعر · غدد حليب · رئات','hair · milk glands · lungs')]][v.a];
  const endo=D[1]===1,body=x=>endo?(v.a===3?41:37):x,bt=body(v.T);
  Qemo(D[0],62,98+Math.sin(t*2)*4,58);QT(D[3],62,150,'#fde68a',13);N4wrap(D[4],14,170,96,'#cbd5e1',10,16);
  /* منحنى الحرارة */
  const pts=[[0,body(0)],[5,body(5)],[40,body(40)]];Qgraph(120,42,230,180,pts,{xm:40,ym:45,c:endo?'#f87171':'#38bdf8',dot:[v.T,bt],t:N4L('حرارة الجسم مقابل المحيط','Body vs surroundings (°C)'),xl:N4L('المحيط','surroundings')});
  QT(endo?N4L('ثابت درجة الحرارة','Endotherm'):N4L('متغير درجة الحرارة','Ectotherm'),235,240,endo?'#fca5a5':'#7dd3fc',13);QT(N4L('الجسم ','Body ')+bt+' °C · '+N4L('المحيط ','around ')+v.T+' °C',235,260,'#e2e8f0',11);
  /* القلب */
  Qpanel(362,42,264,232,N4L('القلب: ','Heart: ')+D[2]+N4L(' حجرات',' chambers'));const hx=494,beat=1+Math.max(0,Math.sin(t*(3+(endo?3:v.T/12))))*.05;cx.save();cx.translate(hx,162);cx.scale(beat,beat);
  const ch=(x,y,w,h,c,l)=>{Qrr(x,y,w,h,18,c,'#fecaca',2);QT(l,x+w/2,y+h/2+4,'#fff',10.5)},AT=N4L('أذين','atrium'),VT=N4L('بطين','ventricle');
  if(D[2]===2){ch(-36,-70,72,56,'#2563eb',AT);ch(-44,-6,88,76,'#1d4ed8',VT)}
  else if(D[2]===3){ch(-72,-70,68,56,'#2563eb',AT);ch(4,-70,68,56,'#dc2626',AT);ch(-62,-6,124,76,'#7c3aed',VT)}
  else{ch(-72,-70,68,56,'#2563eb',AT);ch(4,-70,68,56,'#dc2626',AT);ch(-72,-6,68,76,'#1d4ed8',VT);ch(4,-6,68,76,'#b91c1c',VT)}
  for(let i=0;i<18;i++){const left=i%2===0,p=(t*.5+i/18)%1,x=D[2]===2?Math.sin(i*3)*16:(left?-38:38)+(D[2]===3&&p>.5?(left?1:-1)*(p-.5)*50:0)+Math.sin(i*5)*8,y=-66+p*128;N4dot(x,y,2.6,D[2]===2?'#93c5fd':left?'#93c5fd':'#fecaca')}
  cx.restore();QT(D[2]===2?N4L('دم قليل الأكسجين يمر بالقلب','Oxygen-poor blood passes the heart'):D[2]===3?N4L('يختلط الدم جزئيًا في البطين','Blood partly mixes in the ventricle'):N4L('لا يختلط الدم الغني بالفقير','Rich and poor blood stay apart'),494,262,'#fde68a',10.5);
  N4kid(v.a===2?N4L('الزواحف 3 حجرات، والتماسيح 4','Reptiles: 3 chambers; crocodiles 4'):endo?N4L('ثابت الحرارة يحافظ على حرارة جسمه','An endotherm keeps its body temperature'):N4L('المتغير حرارته يتبع حرارة المحيط','An ectotherm’s body temperature follows its surroundings'),true);
  return N4L(`${D[3]}: ${endo?'حرارة الجسم ثابتة تقريبًا':'حرارة الجسم تتغير مع المحيط'} (${bt} °C عند محيط ${v.T} °C)، وقلبها ${D[2]} حجرات.`,`${D[3]}: ${endo?'body temperature stays about constant':'body temperature follows the surroundings'} (${bt} °C at ${v.T} °C), with a ${D[2]}-chambered heart.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
