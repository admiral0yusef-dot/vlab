window.__yqX["f951b16dc9"]=function(__e){var Qsky=__e.Qsky,Qground=__e.Qground,Qrr=__e.Qrr,Qpanel=__e.Qpanel,N4L=__e.N4L,QT=__e.QT,N4kid=__e.N4kid,Qemo=__e.Qemo;var __f=(function(v,t){Qsky('#bae6fd','#f0f9ff',230);Qground(230,'#86efac','#15803d');
  const sp=v.p*.55,ph=t*sp,cx0=180,cy0=140;let x=cx0,y=cy0,obj='🚗',tr=[];
  const P=(s)=>{if(v.m===0)return[40+((s*60)%300),150];if(v.m===1)return[40+((s*50)%300),150+((Math.floor(s*50/30)%2)?1:-1)*(((s*50)%30)-15)*1.6];if(v.m===2)return[180+Math.cos(s)*90,140+Math.sin(s)*55];if(v.m===3)return[180+Math.sin(s*1.5)*80,120+Math.abs(Math.cos(s*1.5))*30];return[180,150+Math.sin(s*1.6)*55]};
  obj=['🚗','🧒','🚙','👧','⚽'][v.m];
  for(let k=40;k>0;k--){const p=P(ph-k*.04*Math.max(sp,.01)*3);tr.push(p)}
  const p=P(ph);
  if(v.m===3){cx.strokeStyle='#78350f';cx.lineWidth=3;cx.beginPath();cx.moveTo(180,40);cx.lineTo(p[0],p[1]-14);cx.stroke();Qrr(140,30,80,8,4,'#78350f')}
  if(v.p>0){cx.strokeStyle='rgba(239,68,68,.55)';cx.setLineDash([4,4]);cx.lineWidth=2;cx.beginPath();tr.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.lineTo(p[0],p[1]);cx.stroke();cx.setLineDash([])}
  Qemo(obj,p[0],p[1],36);
  Qpanel(375,48,255,92,N4L('الحركة أم السكون؟','Motion or rest?'));
  QT(v.p>0?N4L('يتحرك: موقعه يتغير','Moving: its position changes'):N4L('ساكن: يبقى في موقعه','At rest: it stays in place'),502,90,v.p>0?'#86efac':'#fca5a5',13);
  QT(N4L('الشكل: ','Shape: ')+[N4L('خط مستقيم','straight line'),N4L('متعرّج','zig-zag'),N4L('دائري','circle'),N4L('أمام وخلف','back and forth'),N4L('أعلى وأسفل','up and down')][v.m],502,118,'#fde68a',12);
  /* موقع الكرة من الصندوق */
  Qpanel(375,150,255,160,N4L('أين الكرة؟','Where is the ball?'));const bx=502,by=250;
  const pos=[[bx,by+30],[bx+6,by-14],[bx,by-46],[bx,by+44],[bx+62,by]][v.q];
  if(v.q===1)Qemo('⚽',pos[0],pos[1],26);
  cx.fillStyle='#b45309';cx.fillRect(bx-34,by-26,68,52);cx.fillStyle='#d97706';cx.fillRect(bx-34,by-26,68,12);QT('📦',bx,by+6,'#fff',22);
  if(v.q===3){cx.fillStyle='#78350f';cx.fillRect(bx-46,by+26,92,8);}
  if(v.q!==1)Qemo('⚽',pos[0],pos[1],26);
  const QW_=[N4L('الكرة أمام الصندوق','The ball is in front of the box'),N4L('الكرة خلف الصندوق','The ball is behind the box'),N4L('الكرة فوق الصندوق','The ball is above the box'),N4L('الكرة تحت الطاولة والصندوق','The ball is below the box'),N4L('الكرة بجانب الصندوق','The ball is beside the box')][v.q];QT(QW_,bx,182,'#fde68a',12);
  N4kid(N4L('الحركة: تغيّر موقع الشيء · السكون: بقاؤه في موقعه','Motion: position changes · Rest: it stays in place'),v.p>0);
  return v.p>0?N4L(`يتحرك الجسم حركة ${['في خط مستقيم','متعرجة','دائرية','إلى الأمام والخلف','إلى أعلى وأسفل'][v.m]} لأن موقعه يتغير مع الوقت. ${QW_}.`,`The object moves ${['in a straight line','in a zig-zag','in a circle','back and forth','up and down'][v.m]} because its position changes with time. ${QW_}.`):N4L(`بلا دفع يبقى الجسم ساكنًا في موقعه: يحتاج الجسم إلى دفع أو سحب ليتحرك. ${QW_}.`,`With no push the object stays at rest: it needs a push or pull to move. ${QW_}.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
