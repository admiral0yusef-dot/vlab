window.__yqX["50f59f69a5"]=function(__e){var Qbg=__e.Qbg,N4L=__e.N4L,Qrr=__e.Qrr,QT=__e.QT,Qpanel=__e.Qpanel,N4EN=__e.N4EN,N4wrap=__e.N4wrap,N4kid=__e.N4kid,Qemo=__e.Qemo;var __f=(function(v,t){Qbg('#1e293b','#0f172a');
  const M=[[N4L('خشب','Wood'),'#a16207',0,0.3,0,N4L('قوي لا ينكسر بسهولة: للأثاث','Strong, does not break easily: furniture')],[N4L('زجاج','Glass'),'rgba(186,230,253,.55)',0,0,1,N4L('شفاف لكنه قابل للكسر: للنوافذ','Clear but breaks: windows')],[N4L('ورق','Paper'),'#f8fafc',0,.8,0,N4L('خفيف للكتابة والرسم','Light, for writing and drawing')],[N4L('قماش قطني','Cotton'),'#fbcfe8',0,.7,0,N4L('ناعم وخفيف لا يتمزق بسهولة: للملابس','Soft, light, does not tear easily: clothes')],[N4L('حديد','Iron'),'#94a3b8',1,0,0,N4L('صلب قوي ينجذب للمغناطيس: للسيارات والدراجات','Hard, strong, magnetic: cars and bikes')],[N4L('بلاستيك','Plastic'),'#f97316',0,0,0,N4L('مقاوم للماء: للمظلات ومعاطف المطر وحفظ الطعام','Waterproof: umbrellas, raincoats, food boxes')],[N4L('إسفنج','Sponge'),'#fde047',0,1,0,N4L('ماص للماء: لتجفيف العصير المسكوب','Absorbs water: to dry spilled juice')]][v.m];
  /* الطاولة */
  Qrr(30,230,400,16,4,'#78350f');cx.fillStyle='#92400e';cx.fillRect(50,246,12,60);cx.fillRect(398,246,12,60);
  const bx=180,by=170;
  if(v.m===6){cx.fillStyle=M[1];for(let i=0;i<1;i++)Qrr(bx-50,by,100,60,10,M[1],'#ca8a04',2);cx.fillStyle='rgba(202,138,4,.6)';for(let i=0;i<30;i++){cx.beginPath();cx.arc(bx-44+(i*13)%90,by+6+(i*7)%50,2.5,0,7);cx.fill()}}
  else if(v.m===3){cx.fillStyle=M[1];cx.beginPath();cx.moveTo(bx-55,by+5);cx.quadraticCurveTo(bx,by-10,bx+55,by+5);cx.lineTo(bx+50,by+60);cx.quadraticCurveTo(bx,by+50,bx-50,by+60);cx.fill()}
  else Qrr(bx-50,by,100,60,v.m===1?4:6,M[1],v.m===1?'#e0f2fe':'rgba(0,0,0,.35)',2);
  if(v.m===4){cx.fillStyle='#cbd5e1';Qemo('🔩',bx+70,by+40,22)}
  QT(M[0],bx,by+82,'#fde68a',14);
  let res='';
  if(v.k===0){const pull=M[2]?Math.min(1,(t%3)/1.2):0,mx=bx+150-pull*70;cx.save();cx.lineWidth=14;cx.strokeStyle='#ef4444';cx.beginPath();cx.arc(mx,by+20,26,Math.PI*.5,Math.PI*1.5,true);cx.stroke();cx.strokeStyle='#e2e8f0';cx.lineWidth=14;cx.beginPath();cx.moveTo(mx,by-6);cx.lineTo(mx-14,by-6);cx.moveTo(mx,by+46);cx.lineTo(mx-14,by+46);cx.stroke();cx.restore();
   if(M[2]){for(let i=0;i<3;i++){cx.strokeStyle='rgba(250,204,21,.7)';cx.beginPath();cx.arc(mx-30,by+20,10+i*8+((t*20)%8),Math.PI*.6,Math.PI*1.4);cx.stroke()}}
   res=M[2]?N4L('ينجذب إلى المغناطيس','Attracted to the magnet'):N4L('لا ينجذب إلى المغناطيس','Not attracted to the magnet')}
  else if(v.k===1){const ph=(t%3)/3,dy=by-80+ph*80;if(ph<.7){cx.fillStyle='#38bdf8';cx.beginPath();cx.arc(bx,dy,7,0,7);cx.fill()}else{const a=M[3];cx.fillStyle=`rgba(56,189,248,${.7*(1-a)})`;cx.beginPath();cx.ellipse(bx,by-3,20+20*(ph-.7)*3*(1-a),5,0,0,7);cx.fill();if(a>0){cx.fillStyle=`rgba(3,105,161,${.45*a})`;cx.beginPath();cx.ellipse(bx,by+18,26*a+6,14*a+4,0,0,7);cx.fill()}}
   res=M[3]>=.6?N4L('ماص للماء: يمتص القطرة','Absorbent: soaks up the drop'):M[3]>0?N4L('يمتص الماء قليلًا','Absorbs a little water'):N4L('مقاوم للماء: تبقى القطرة فوقه','Waterproof: the drop stays on top')}
  else{const hit=(t%2)<.25;Qemo('🔨',bx+40,by-40+(hit?18:0),34);if(hit&&M[4]){cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(bx-10,by+5);cx.lineTo(bx+5,by+25);cx.lineTo(bx-5,by+40);cx.lineTo(bx+15,by+58);cx.stroke()}res=M[4]?N4L('ينكسر بسهولة!','Breaks easily!'):v.m===4?N4L('صلب قوي لا ينكسر','Hard and strong: does not break'):N4L('لا ينكسر','Does not break')}
  Qpanel(450,50,180,250,N4L('نتيجة الاختبار','Test result'));QT(res,540,92,'#86efac',12);
  const tb=[[N4L('مغناطيس','Magnet'),M[2]?'✓':'✗'],[N4L('يمتص الماء','Absorbs water'),M[3]>=.6?'✓':M[3]>0?N4L('قليلًا','a little'):'✗'],[N4L('ينكسر','Breaks'),M[4]?'✓':'✗']];
  tb.forEach((r,i)=>{QT(r[0],N4EN?465:615,128+i*24,'#cbd5e1',11,N4EN?'left':'right');QT(r[1],N4EN?615:465,128+i*24,'#fde047',12,N4EN?'right':'left')});
  N4wrap(N4L('الاستخدام: ','Use: ')+M[5],460,210,160,'#fef9c3',11);
  N4kid(N4L('نختار المادة حسب خصائصها','We choose a material by its properties'),true);
  return N4L(`${M[0]}: ${res}. ${M[5]}.`,`${M[0]}: ${res}. ${M[5]}.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
