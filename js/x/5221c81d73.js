window.__yqX["5221c81d73"]=function(__e){var SUB=__e.SUB,IND=__e.IND,Qbg=__e.Qbg,PREP=__e.PREP,col=__e.col,Qrr=__e.Qrr,QT=__e.QT,Q2rgba=__e.Q2rgba,Q2rnd=__e.Q2rnd,Qbeaker=__e.Qbeaker,Qflame=__e.Qflame,Qball=__e.Qball,paper=__e.paper,Qflask=__e.Qflask,Qpanel=__e.Qpanel,Q2txt=__e.Q2txt,NOTE=__e.NOTE,Q2tube=__e.Q2tube,Qarrow=__e.Qarrow;return (function(v,t){t=Math.abs(+t||0);const k=v.k|0,si=v.s|0,ph=SUB[si][1],I=IND[k],view=v.p|0;Qbg('#132235','#070e1a');const kind=ph<6.5?'حمضية':ph>7.5?'قاعدية':'متعادلة';
  if(view===2){const kk=k<=8?k:0,P=PREP[kk],C0=col(kk,7),ph2=Math.min(3,Math.floor(t/2.2)%5);
   P.forEach((s,i)=>{const x=90+i*150,on=i<=ph2;Qrr(x-62,56,124,146,14,on?'rgba(30,58,95,.85)':'rgba(15,23,42,.6)',on?'#7dd3fc':'rgba(148,163,184,.25)',1.4);QT((i+1)+'',x,72,on?'#fde047':'#64748b',13);
    if(i===0){for(let j=0;j<7;j++){cx.fillStyle=Q2rgba(C0,on?.95:.3);cx.beginPath();cx.ellipse(x-30+Q2rnd(j)*60,112+Q2rnd(j+9)*50,12,7,Q2rnd(j+3)*3,0,7);cx.fill()}}
    if(i===1){Qbeaker(x-30,98,60,70,.7,Q2rgba(C0,on?.25+.45*Math.min(1,(t%11)/5):.15));Qflame(x,192,.6,t)}
    if(i===2){cx.fillStyle='rgba(226,232,240,.85)';cx.beginPath();cx.moveTo(x-28,94);cx.lineTo(x+28,94);cx.lineTo(x,130);cx.closePath();cx.fill();for(let d=0;d<3;d++)Qball(x,132+((t*40+d*14)%30),3,Q2rgba(C0));Qbeaker(x-24,152,48,40,.55,Q2rgba(C0,.85))}
    if(i===3){if(kk===3)paper(x-14,96,28,90,C0,false,1);else Qflask(x,192,70,96,.55,Q2rgba(C0,.92))}
    QT(s,x,214,on?'#e2e8f0':'#64748b',9.5)});
   Qpanel(40,232,560,80,IND[kk][0]+' — '+IND[kk][2]);Q2txt('قواعد السلامة: يتولى المعلم الماء الساخن، نرتدي النظارات، ولا نتذوق المحاليل. نحفظ المستخلص في الثلاجة ونستعمله خلال أيام. '+(NOTE[kk]||'ألوان الكاشف الطبيعي متدرجة وتختلف قليلًا حسب التركيز والصنف.'),588,270,540,'#e2e8f0',10.5);
   return `تحضير كاشف ${IND[kk][0]}: ${P.join('، ثم ')}. المادة الفعالة: ${IND[kk][2]}.`+(k>8?' (اختر كاشفًا طبيعيًا لعرض تحضيره)':'')}
  if(view===1){/* كل الكواشف مع مادة واحدة */IND.forEach((q,i)=>{const r=Math.floor(i/7),cI=i%7,x=48+cI*84,y=40+r*90,hi=i===k,c=col(i,ph);
    if(q[1]==='p')paper(x+4,y,22,56,c,hi,.6);else Q2tube(x,y,30,58,Q2rgba(c),'',hi);
    QT(q[0].replace('ورق تباع الشمس','تباع الشمس').replace(' / العنب الأحمر',''),x+15,y+68,hi?'#fde047':'#cbd5e1',8.5);QT(q[1]==='n'?'طبيعي':'صناعي',x+15,y+79,q[1]==='n'?'#86efac':'#93c5fd',7.5)});
   Qpanel(14,292,612,26,null);QT(SUB[si][0]+'  ·  pH = '+ph+'  ·  مادة '+kind,320,305,'#fde68a',12);
   return `${SUB[si][0]} (pH = ${ph}) مع الكواشف الواحد والعشرين: كل كاشف يعطي لونًا مختلفًا حسب مدى تغيّره. ${ph<4.4?'الميثيل البرتقالي أحمر وورقة تباع الشمس الزرقاء تحمرّ':ph>10?'الفينولفثالين زهري والثيمولفثالين أزرق':ph>7?'البروموثايمول الأزرق أزرق والفينولفثالين ما زال عديم اللون تقريبًا':'البروموثايمول الأزرق أصفر أو أخضر والفينولفثالين عديم اللون'}. لاحظ أن الكاشف الصناعي يغيّر لونه ضمن مدى ضيق، بينما الملفوف الأحمر والكاشف العام يتدرجان على كل المقياس.`}
  /* كل المواد مع كاشف واحد */const isP=I[1]==='p';SUB.forEach((s,i)=>{const r=Math.floor(i/9),cI=i%9,x=26+cI*66,y=34+r*104,hi=i===si,c=col(k,s[1]);
   if(isP)paper(x+6,y,20,62,c,hi,.55);else Q2tube(x,y,32,64,Q2rgba(c),'',hi);
   QT(s[0],x+16,y+74,hi?'#fde047':'#cbd5e1',8.5);QT('pH '+s[1],x+16,y+86,hi?'#fde68a':'#64748b',8.5)});
  const bx=26,bw=588;for(let i=0;i<bw;i+=2){cx.fillStyle=Q2rgba(col(k,i/bw*14),1);cx.fillRect(bx+i,246,2,12)}Qrr(bx,246,bw,12,3,null,'rgba(226,232,240,.5)',1);for(let p=0;p<=14;p+=2)QT(p+'',bx+p/14*bw,266,'#94a3b8',8.5);Qarrow(bx+ph/14*bw,238,bx+ph/14*bw,245,'#fde047',2);
  Qpanel(14,274,180,40,null);QT('جهاز pH: '+ph.toFixed(1),104,294,'#22d3ee',13);
  Qpanel(202,274,424,40,null);QT(I[0]+' ('+(I[1]==='n'?'طبيعي':'صناعي')+') · '+I[2]+' · المدى: '+I[3],414,294,'#fde68a',9.5);
  return `${SUB[si][0]} مادة ${kind} (pH = ${ph}). كاشف ${I[0]} (${I[1]==='n'?'طبيعي':'صناعي'}، مادته الفعالة ${I[2]}) يتغير لونه في المدى ${I[3]}. ${NOTE[k]||(I[1]==='n'?'الكاشف الطبيعي يعطي ألوانًا متدرجة تميز الحموض القوية من الضعيفة.':'الكاشف حمض أو قاعدة عضوية ضعيفة: لصورته الحمضية لون ولصورته القاعدية لون آخر.')} جهاز pH يعطي القيمة بدقة أكبر من الكاشف.`})};
