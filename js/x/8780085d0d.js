window.__yqX["8780085d0d"]=function(__e){var N4dark=__e.N4dark,N4el=__e.N4el,N4r=__e.N4r,N4c=__e.N4c,N4dot=__e.N4dot,Qrr=__e.Qrr,QT=__e.QT,N4L=__e.N4L,Qgraph=__e.Qgraph,N4tbl=__e.N4tbl,N4kid=__e.N4kid,Qemo=__e.Qemo;var __f=(function(v,t){N4dark();const load=v.a/100*(v.k?3/498:1),alg=w=>Math.min(1,load*(1-Math.exp(-w/3))*1.15),dox=w=>Math.max(.5,8.6-8.4*Math.min(1,load*(1-Math.exp(-Math.max(0,w-1)/4))*1.3));const al=alg(v.w),o=dox(v.w);
  /* البحيرة */
  cx.fillStyle='#7dd3fc';cx.fillRect(16,42,330,50);const g=cx.createLinearGradient(0,92,0,274);g.addColorStop(0,'#0ea5e9');g.addColorStop(1,'#0c4a6e');cx.fillStyle=g;cx.fillRect(16,92,330,182);cx.fillStyle='rgba(63,98,18,'+al*.6+')';cx.fillRect(16,92,330,182);Qemo('☀️',310,62,28);
  for(let k=0;k<Math.round(al*150);k++)N4el(20+N4r(k)*320,95+N4r(k+300)*N4r(k+301)*42,6,3.5,['#65a30d','#84cc16','#4d7c0f'][k%3],null,0,N4r(k)*3);
  for(let i=0;i<7;i++){const x=40+i*46,hh=(1-al)*58+10;cx.strokeStyle=al>.6?'#78716c':'#22c55e';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,274);cx.quadraticCurveTo(x+Math.sin(t+i)*9,274-hh*.6,x+Math.sin(t*1.3+i)*6,274-hh);cx.stroke()}
  const alive=Math.round(N4c((o-2)/5,0,1)*7);for(let i=0;i<7;i++){const x=40+((i*53+t*(16+i*3))%285),y=150+(i*29)%90;if(i<alive)Qemo('🐟',x,y+Math.sin(t*2+i)*5,20);else{cx.save();cx.translate(46+i*44,110+Math.sin(t+i)*2);cx.scale(1,-1);Qemo('🐟',0,0,18);cx.restore()}}
  for(let k=0;k<Math.round(o*5);k++)N4dot(20+N4r(k+600)*320,100+N4r(k+650)*168+Math.sin(t*2+k)*3,2,'#e0f2fe');
  if(v.a>0){Qrr(4,104,30,14,3,v.k?'#38bdf8':'#78716c');for(let i=0;i<Math.ceil(v.a/12);i++){const p=(t*.6+i/9)%1;N4dot(34+p*40,111+p*p*30,3,v.k?'#bae6fd':'#a16207')}}
  QT(N4L('طحالب ','Algae ')+Math.round(al*100)+'% · O₂ ≈ '+o.toFixed(1)+' mg/L',180,62,'#0c4a6e',11);
  const pa=[],po=[];for(let w=0;w<=12;w++){pa.push([w,alg(w)*100]);po.push([w,dox(w)])}
  Qgraph(354,42,134,112,pa,{xm:12,ym:110,c:'#84cc16',dot:[v.w,al*100],t:N4L('الطحالب %','Algae %'),xl:N4L('أسبوع','week')});Qgraph(492,42,134,112,po,{xm:12,ym:10,c:'#38bdf8',dot:[v.w,o],t:'O₂ mg/L',xl:N4L('أسبوع','week')});
  QT(N4L('محطة الخربة السمرا (8 حزيران 2020) mg/L','As-Samra plant (8 June 2020), mg/L'),490,174,'#fde68a',10.5);
  N4tbl(354,182,[92,90,90],[[N4L('المؤشر','Indicator'),N4L('الداخل','Inflow'),N4L('الخارج','Outflow')],['BOD','498','3.0'],['COD','959','87'],['TSS','340','40']],v.k?1:-1,18);
  QT(N4L('أرقام البحيرة نموذج توضيحي','Lake values are an illustrative model'),490,272,'#64748b',9);
  const step=al<.1?N4L('الماء صافٍ والأسماك بخير','Clear water, healthy fish'):v.w<3?N4L('النترات والفوسفات تغذي الطحالب','Nitrates and phosphates feed algae'):o>4?N4L('الطحالب تحجب الضوء فتموت النباتات','Algae block light, plants die'):N4L('المحللات تستهلك الأكسجين فتموت الأسماك','Decomposers use up oxygen, fish die');
  N4kid(step,o>5);
  return N4L(`${step}. بعد ${v.w} أسابيع: الأكسجين نحو ${o.toFixed(1)} mg/L. المعالجة في السمرا خفضت BOD من 498 إلى 3.0 mg/L.`,`${step}. After ${v.w} weeks oxygen is about ${o.toFixed(1)} mg/L. As-Samra lowers BOD from 498 to 3.0 mg/L.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
