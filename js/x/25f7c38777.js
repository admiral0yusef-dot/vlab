window.__yqX["25f7c38777"]=function(__e){var N4dark=__e.N4dark,N4L=__e.N4L,N4c=__e.N4c,N4poly=__e.N4poly,N4r=__e.N4r,N4dot=__e.N4dot,QT=__e.QT,Qpanel=__e.Qpanel,Qbar=__e.Qbar,N4P=__e.N4P,N4kid=__e.N4kid,Qemo=__e.Qemo;var __f=(function(v,t){N4dark();const D=[['📄',.2,N4L('منزلية ومكتبية','homes and offices'),N4L('أسابيع','weeks')],['🍌',.15,N4L('منزلية وزراعية','homes and farms'),N4L('أسابيع','weeks')],['👕',.4,N4L('منزلية','homes'),N4L('أشهر','months')],['🥫',50,N4L('منزلية وصناعية','homes and industry'),N4L('نحو 50 سنة','about 50 years')],['🥤',300,N4L('منزلية','homes'),N4L('مئات السنين','hundreds of years')],['🧴',450,N4L('منزلية وصناعية','homes and industry'),N4L('نحو 450 سنة','about 450 years')],['🍾',100000,N4L('منزلية ومطاعم','homes and restaurants'),N4L('آلاف السنين','thousands of years')]][v.i];
  const yrs=[1/12,.5,1,10,100,500][v.y],gone=N4c(yrs/D[1],0,1),leak=v.l===1;
  /* مقطع المكب */
  cx.fillStyle='#7dd3fc';cx.fillRect(16,42,390,50);cx.fillStyle='#a16207';cx.fillRect(16,92,390,182);cx.fillStyle='#1d4ed8';cx.fillRect(16,226,390,48);
  N4poly([[50,92],[90,170],[300,170],[340,92]],'#57534e');N4poly([[70,92],[130,62],[210,70],[265,60],[320,92]],'#78716c');
  const W0=['📦','🧴','🥫','🍌','📄','🍾','👕','🥤'];for(let i=0;i<22;i++)Qemo(W0[i%8],100+N4r(i)*190,100+N4r(i+31)*60,16);
  cx.strokeStyle=leak?'#94a3b8':'#22c55e';cx.lineWidth=5;cx.beginPath();cx.moveTo(48,92);cx.lineTo(88,172);if(leak){cx.lineTo(180,172);cx.moveTo(205,172)}cx.lineTo(302,172);cx.lineTo(342,92);cx.stroke();
  for(let i=0;i<20;i++){const p=(t*.18+i/20)%1;if(leak)N4dot(192+Math.sin(i*5)*10+(p>.7?(i%2?1:-1)*(p-.7)*260:0),170+Math.min(p,.7)*110,3,'#65a30d');else N4dot(100+N4r(i+5)*190,160+Math.sin(t*2+i)*4,3,'#65a30d')}
  QT(N4L('مياه جوفية','Groundwater'),66,254,'#dbeafe',10.5);QT(leak?N4L('تسرّب العصارة!','Leachate leaking!'):N4L('بطانة عازلة','Liner'),340,190,leak?'#fecaca':'#bbf7d0',10.5);
  QT(N4L('مكبّ النفايات (مثل مكبّ سواقة)','Landfill (like Swaqa)'),120,54,'#0c4a6e',11);
  /* التحلل */
  Qpanel(416,42,210,160,N4L('التحلل بمرور الزمن','Decay over time'));cx.save();cx.globalAlpha=1-gone*.92;Qemo(D[0],521,102,56);cx.restore();for(let i=0;i<Math.round(gone*24);i++)N4dot(476+N4r(i+60)*90,112+N4r(i+90)*26,2.5,'#a16207');
  Qbar(436,158,170,12,gone,'#22c55e',N4L('نسبة التحلل','Decayed'),Math.round(gone*100)+'%');QT(N4L('مدة التحلل التقريبية: ','Approx. decay: ')+D[3],521,192,'#fde68a',10.5);
  N4P(416,208,210,N4L('المصدر','Source'),[[N4L('النفايات','Waste'),D[2]]]);
  N4kid(leak?N4L('العصارة تلوّث المياه الجوفية','Leachate pollutes groundwater'):N4L('قلّل، أعد الاستعمال، دوّر','Reduce, reuse, recycle'),!leak);
  return N4L(`${D[0]} مصدرها ${D[2]}، وتحللها يستغرق ${D[3]}؛ تحلل منها هنا ${Math.round(gone*100)}%. ${leak?'بطانة المكبّ مثقوبة فتسرّبت العصارة إلى المياه الجوفية.':'البطانة السليمة تمنع وصول العصارة إلى المياه الجوفية.'} (المدد تقريبية).`,`${D[0]} comes from ${D[2]}; decay takes ${D[3]}; here ${Math.round(gone*100)}% has decayed. ${leak?'The liner is damaged so leachate reaches groundwater.':'The intact liner keeps leachate out of groundwater.'} (Times are approximate.)`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
