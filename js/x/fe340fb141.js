window.__yqX["fe340fb141"]=function(__e){var Qbg=__e.Qbg,N4L=__e.N4L,N4EN=__e.N4EN,Qrr=__e.Qrr,N4wrap=__e.N4wrap,QT=__e.QT,Qpanel=__e.Qpanel,Qemo=__e.Qemo;var __f=(function(v,t){Qbg('#ecfeff','#cffafe');
  const CD=[[N4L('أغسل الفاكهة قبل أكلها','I wash fruit before eating'),1,'🍏'],[N4L('أعبر والإشارة حمراء للمشاة','I cross on a red pedestrian light'),0,'🚦'],[N4L('ألبس الخوذة عند ركوب الدراجة','I wear a helmet on a bike'),1,'🚲'],[N4L('أجلس أمام التلفاز ساعات طويلة','I sit in front of the TV for hours'),0,'📺'],[N4L('أنظّف أسناني مرتين يوميًا','I brush my teeth twice a day'),1,'🪥'],[N4L('أجلس في المقعد الأمامي دون حزام','I sit in the front seat without a seat belt'),0,'💺'],[N4L('أغطي فمي بمنديل عند السعال','I cover my cough with a tissue'),1,'🤧'],[N4L('أتذوق طعامًا رائحته غريبة','I taste food that smells odd'),0,'🍲']];
  const c=CD[v.c],right=(v.a===0)===(c[1]===1);
  /* القطار */
  const tx=(N4EN?-1:1)*((t*40)%60);cx.fillStyle='#475569';cx.fillRect(0,128,W,6);for(let i=0;i<20;i++)cx.fillRect(i*34+((t*40)%34),134,20,4);
  Qemo('🚂',N4EN?560:80,104,52);for(let k=0;k<8;k++){if(!CD[k][1])continue;const idx=[0,2,4,6].indexOf(k);const x=N4EN?500-idx*70:140+idx*70;Qrr(x-28,82,56,40,8,'#22c55e','#14532d',2);Qemo(CD[k][2],x,100,20)}
  /* البطاقة */
  Qrr(170,160,300,110,16,'#fff','#0f172a',2);Qemo(c[2],230,215,46);N4wrap(c[0],270,200,190,'#0f172a',13);
  const ans=v.a===0?N4L('سليم','safe'):N4L('غير سليم','unsafe');QT(N4L('إجابتك: ','Your answer: ')+ans,320,258,'#334155',11);
  Qrr(170,276,300,30,15,right?'#16a34a':'#dc2626','#fff',2);QT(right?N4L('صحيح! ','Correct! ')+(c[1]?N4L('يركب قطار السلامة 🚂','It joins the safety train 🚂'):N4L('هذا سلوك خطِر، صحّحه','This is unsafe: fix it')):N4L('فكّر مرة أخرى','Think again'),320,296,'#fff',12);
  /* الحواس */
  const SE=[['👃',N4L('الشم','Smell'),N4L('رائحة غريبة (تسرب غاز): أفتح النوافذ وأخبر أسرتي','Odd smell (gas leak): open windows and tell my family')],['👁️',N4L('البصر','Sight'),N4L('أرى حفرة في الطريق فأتجنبها','I see a hole in the road and avoid it')],['👂',N4L('السمع','Hearing'),N4L('أسمع زامور السيارة فأبتعد','I hear a car horn and move away')],['👅',N4L('التذوق','Taste'),N4L('طعم فاسد: أتوقف عن الأكل','It tastes off: I stop eating')]][v.s];
  Qpanel(14,160,146,150,SE[1]);Qemo(SE[0],87,200,30);N4wrap(SE[2],22,234,130,'#e2e8f0',9.5);
  Qpanel(480,160,146,150,N4L('السلوك السليم','Safe behaviour'));N4wrap(N4L('التصرف الصحيح مع ما حولنا لنتجنب الأخطار','Acting correctly with what is around us to avoid danger'),488,196,130,'#fde68a',10);
  return N4L(`البطاقة: «${c[0]}» سلوك ${c[1]?'سليم':'غير سليم'}. ${right?'إجابتك صحيحة.':'إجابتك غير صحيحة.'} حاسة ${SE[1]} تنبهني: ${SE[2]}.`,`Card: "${c[0]}" is ${c[1]?'safe':'unsafe'}. ${right?'Correct.':'That’s not right.'} ${SE[1]} warns me: ${SE[2]}.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
