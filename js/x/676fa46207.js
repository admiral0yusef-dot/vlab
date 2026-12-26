window.__yqX["676fa46207"]=function(__e){var N4bg=__e.N4bg,N4L=__e.N4L,N4el=__e.N4el,N4dot=__e.N4dot,N4ln=__e.N4ln,QT=__e.QT,Qgraph=__e.Qgraph,N4tbl=__e.N4tbl,Qrr=__e.Qrr,N4wrap=__e.N4wrap,N4kid=__e.N4kid;return (function(v,t){N4bg('#3b0a2a','#14040f');const M=[.02,2,26,150,460,640,1500,2300,3200],m=M[v.m-1];
  const DV=[[N4L('يبدأ تكوّن القلب والدماغ، ويبدأ القلب بالنبض','Heart and brain start forming; the heart begins to beat')],[N4L('تتكوّن الأطراف ومعظم الأعضاء','Limbs and most organs form')],[N4L('تظهر الأصابع ويصبح له شكل الإنسان','Fingers appear; it has a human shape')],[N4L('يتحرك وتنمو عظامه','It moves and its bones grow')],[N4L('تشعر الأم بحركته بوضوح','The mother clearly feels it move')],[N4L('يسمع الأصوات ويستجيب لها','The baby hears and reacts to sounds')],[N4L('يفتح عينيه وتنمو رئتاه','It opens its eyes; lungs develop')],[N4L('يزداد وزنه وتخزن الدهون تحت جلده','Gains weight, stores fat under the skin')],[N4L('يكتمل نموه ويصبح جاهزًا للولادة','Fully grown and ready to be born')]][v.m-1][0];
  /* الرحم */
  const ux=130,uy=165;N4el(ux,uy,108,115,'#9d174d','#f9a8d4',3);N4el(ux,uy,96,103,'#fbcfe8','#f472b6',2);N4el(ux,uy,90,97,'rgba(186,230,253,.55)');
  const s=[.12,.24,.36,.48,.6,.68,.8,.9,1][v.m-1],b=Math.sin(t*2)*3,fx=ux+4,fy=uy+8+b;
  N4el(ux-72,uy-55,22,34,'#be123c','#fecdd3',2,.7);cx.strokeStyle='#fb7185';cx.lineWidth=5;cx.beginPath();cx.moveTo(ux-66,uy-42);cx.quadraticCurveTo(ux-40,uy+50+b,fx,fy+8*s);cx.stroke();cx.strokeStyle='#60a5fa';cx.lineWidth=1.5;cx.stroke();
  cx.save();cx.translate(fx,fy);cx.scale(s,s);const sk='#fdba9a',ed='#c2745a';
  if(v.m===1){N4el(0,0,34,44,sk,ed,4,.6);N4dot(12,-22,9,'#7c2d12');N4dot(2,4,9+Math.sin(t*9)*2,'#dc2626')}
  else{N4el(2,14,46,56,sk,ed,3,-.35);N4dot(-14,-48,40,sk);cx.strokeStyle=ed;cx.lineWidth=3;cx.beginPath();cx.arc(-14,-48,40,0,7);cx.stroke();const eye=v.m>=7;N4ln(-34,-52,-24,-52,'#7c2d12',eye?7:3);
   cx.strokeStyle=sk;cx.lineCap='round';cx.lineWidth=18;cx.beginPath();cx.moveTo(-8,-6);cx.quadraticCurveTo(-48,8,-30,-14+Math.sin(t*3)*5);cx.stroke();cx.beginPath();cx.moveTo(20,48);cx.quadraticCurveTo(-40,66,-24,24+Math.sin(t*3+2)*5);cx.stroke()}
  cx.restore();
  QT(N4L('المشيمة','Placenta'),ux-72,uy-96,'#fecdd3',10);QT(N4L('الحبل السري','Umbilical cord'),ux-30,uy+88,'#fecaca',10);QT(N4L('سائل رهلي','Amniotic fluid'),ux+58,uy-72,'#0c4a6e',9.5);
  const pts=M.slice(0,v.m).map((x,i)=>[i+1,x]);if(pts.length===1)pts.unshift([0,0]);
  Qgraph(256,42,216,200,pts,{xm:9,ym:3500,c:'#f472b6',dot:[v.m,m],t:N4L('الكتلة (g)','Mass (g)'),xl:N4L('الشهر','month')});
  const rows=[[N4L('الشهر','Month'),N4L('الكتلة g','Mass (g)')]];const a=Math.max(1,Math.min(5,v.m-2));for(let i=a;i<a+5;i++)rows.push([i+'',M[i-1]+'']);N4tbl(482,42,[60,86],rows,v.m-a+1,18);
  Qrr(482,160,146,82,10,'rgba(8,20,36,.8)','rgba(244,114,182,.4)');N4wrap(DV,490,180,130,'#fbcfe8',10.5,16);
  QT(N4L('تنقل المشيمة الغذاء والأكسجين إلى الجنين وتخلّصه من الفضلات','The placenta brings food and oxygen and removes wastes'),410,266,'#e2e8f0',10);
  N4kid(N4L('غذاء الأم الصحي ومراجعة الطبيب يحميان الجنين','The mother\'s healthy food and check-ups protect the baby'),true);
  return N4L(`الشهر ${v.m}: كتلة الجنين نحو ${m} g. ${DV}.`,`Month ${v.m}: mass about ${m} g. ${DV}.`)})};
