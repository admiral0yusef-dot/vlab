window.__yqX["84be532bbd"]=function(__e){var Qsky=__e.Qsky,Qground=__e.Qground,N4L=__e.N4L,Qpanel=__e.Qpanel,N4wrap=__e.N4wrap,QT=__e.QT,N4kid=__e.N4kid,Qemo=__e.Qemo;var __f=(function(v,t){const SK=[['#94a3b8','#e2e8f0'],['#7dd3fc','#ecfeff'],['#38bdf8','#fef9c3'],['#fdba74','#fef3c7']][v.s],GR=[['#e2e8f0','#94a3b8'],['#4ade80','#166534'],['#a3e635','#4d7c0f'],['#d97706','#78350f']][v.s];
  Qsky(SK[0],SK[1],220);Qground(220,GR[0],GR[1]);const NM=[N4L('الشتاء','Winter'),N4L('الربيع','Spring'),N4L('الصيف','Summer'),N4L('الخريف','Autumn')];
  const sunY=[120,80,50,90][v.s];Qemo('☀️',80,sunY,v.s===2?50:38);if(v.s===0){Qemo('☁️',90,70,48);Qemo('☁️',190,60,44)}
  if(v.s===0)for(let i=0;i<40;i++){const x=(i*61+t*20)%W,y=(i*37+t*(40+i%5*8))%220;cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,2+(i%3),0,7);cx.fill()}
  /* الشجرة */
  cx.fillStyle='#78350f';cx.fillRect(268,130,18,92);
  const L=[0,1,1,.55][v.s],LC=['#475569','#22c55e','#15803d','#ea580c'][v.s];if(L>0){cx.fillStyle=LC;for(let i=0;i<14;i++){const a=i*2.4,r=10+(i*7)%36;cx.globalAlpha=.9;cx.beginPath();cx.arc(277+Math.cos(a)*r,105+Math.sin(a)*r*.7,16*L+6,0,7);cx.fill()}cx.globalAlpha=1}
  else{cx.strokeStyle='#78350f';cx.lineWidth=4;[[-30,-40],[25,-45],[-10,-55],[35,-20]].forEach(d=>{cx.beginPath();cx.moveTo(277,135);cx.lineTo(277+d[0],135+d[1]);cx.stroke()})}
  if(v.s===1)for(let i=0;i<8;i++)Qemo('🌸',247+(i*23)%64,80+(i*17)%55,14);if(v.s===2)for(let i=0;i<6;i++)Qemo('🍎',252+(i*19)%55,90+(i*23)%45,15);
  if(v.s===3)for(let i=0;i<10;i++){const y=(i*31+t*30)%100+120,x=250+(i*29)%80+Math.sin(t*2+i)*8;Qemo('🍂',x,y,13)}
  /* الحيوانات */
  const AN=[['🐻','💤',N4L('تختبئ في بيوتها أو تنام فترات طويلة','They hide or sleep for long periods')],['🐑','🍼',N4L('الأمهات ترضع صغارها','Mothers feed their young milk')],['🐣','📈',N4L('صغار الحيوانات تنمو','Young animals grow')],['🐿️','🌰',N4L('تخزّن غذاءها للشتاء','They store food for winter')]][v.s];
  Qemo(AN[0],400,200,34);Qemo(AN[1],430,180,20);
  /* الطفل */
  const ok=(v.s===0&&v.c===0)||(v.s===2&&v.c===1)||v.s===1||v.s===3;Qemo(v.c?'👕':'🧥',170,182,34);Qemo('🧒',170,150,30);
  Qpanel(455,40,175,190,NM[v.s]);
  const WX=[N4L('بارد وماطر وقد يتساقط الثلج','Cold, rainy, sometimes snow'),N4L('لطيف ومعتدل','Pleasant and mild'),N4L('أشد الفصول حرارة','The hottest season'),N4L('معتدل ويقصر النهار','Mild, days get shorter')][v.s];
  const PL=[N4L('معظمها بلا أوراق','Most have no leaves'),N4L('تتفتح الأزهار','Flowers open'),N4L('تُثمر النباتات','Plants bear fruit'),N4L('تتساقط الأوراق','Leaves fall')][v.s];
  const SH=[N4L('قليلة','few'),N4L('متوسطة','medium'),N4L('طويلة','long'),N4L('تقلّ','fewer')][v.s];
  N4wrap('🌤 '+WX,465,76,155,'#fde68a',10.5);N4wrap('🌳 '+PL,465,113,155,'#bbf7d0',10.5);N4wrap('🐾 '+AN[2],465,150,155,'#e9d5ff',10.5);N4wrap('☀️ '+N4L('ساعات الشمس: ','Sun hours: ')+SH,465,202,155,'#fef9c3',10.5);
  const ord=NM.map((n,i)=>(i===v.s?'【'+n+'】':n)).join(' ← ');QT(ord,320,240,'#0f172a',11);
  N4kid(ok?N4L('ملابسك مناسبة لفصل ','Your clothes suit ')+NM[v.s]:N4L('غيّر ملابسك لتناسب الفصل!','Change your clothes to suit the season!'),ok);
  return N4L(`فصل ${NM[v.s]}: الجو ${WX}، والنباتات: ${PL}، والحيوانات: ${AN[2]}. ترتيب الفصول: الشتاء ثم الربيع ثم الصيف ثم الخريف.`,`${NM[v.s]}: weather ${WX}; plants: ${PL}; animals: ${AN[2]}. Order: winter, spring, summer, autumn.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
