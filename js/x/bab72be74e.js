window.__yqX["bab72be74e"]=function(__e){var Qbg=__e.Qbg,N4r=__e.N4r,QT=__e.QT,N4L=__e.N4L,Qrr=__e.Qrr,Qpanel=__e.Qpanel,N4wrap=__e.N4wrap,N4kid=__e.N4kid;return (function(v,t){Qbg('#fef3c7','#fde68a');
  const cx0=200,cy0=240;const shapeCol=['#ef4444','#f97316','rgba(125,211,252,.6)'][v.m];
  /* رسم الإناء */
  const drawC=()=>{cx.strokeStyle='#0f172a';cx.lineWidth=3;cx.beginPath();if(v.k===0){cx.moveTo(cx0-50,cy0-110);cx.lineTo(cx0-40,cy0);cx.lineTo(cx0+40,cy0);cx.lineTo(cx0+50,cy0-110)}else if(v.k===1){cx.moveTo(cx0-12,cy0-150);cx.lineTo(cx0-12,cy0-110);cx.quadraticCurveTo(cx0-55,cy0-95,cx0-50,cy0-40);cx.lineTo(cx0-50,cy0);cx.lineTo(cx0+50,cy0);cx.lineTo(cx0+50,cy0-40);cx.quadraticCurveTo(cx0+55,cy0-95,cx0+12,cy0-110);cx.lineTo(cx0+12,cy0-150)}else if(v.k===2){cx.moveTo(cx0-90,cy0-30);cx.quadraticCurveTo(cx0,cy0+20,cx0+90,cy0-30)}cx.stroke()};
  if(v.k===3){const r=18+v.b*7;cx.fillStyle='rgba(239,68,68,.75)';cx.beginPath();cx.ellipse(cx0,cy0-60-r*.6,r*.85,r,0,0,7);cx.fill();cx.strokeStyle='#7f1d1d';cx.lineWidth=2;cx.stroke();cx.strokeStyle='#7f1d1d';cx.beginPath();cx.moveTo(cx0,cy0-60+r*.4);cx.lineTo(cx0,cy0);cx.stroke();
   if(v.m===2){for(let i=0;i<10+v.b*3;i++){const a=N4r(i)*6.28+t*(1+N4r(i+3)),rr=N4r(i+9)*r*.75;cx.fillStyle='#0ea5e9';cx.beginPath();cx.arc(cx0+Math.cos(a)*rr*.8,cy0-60-r*.6+Math.sin(a)*rr,3,0,7);cx.fill()}}
   else{QT(N4L('لا يمكن نفخ البالون بهذه المادة','You can’t fill a balloon with this'),cx0,cy0+20,'#7f1d1d',11)}}
  else{drawC();
   if(v.m===0){Qrr(cx0-25,cy0-50,50,50,4,'#ef4444','#7f1d1d',2);QT('🧸',cx0,cy0-18,'#fff',22)}
   else if(v.m===1){cx.save();cx.beginPath();if(v.k===0){cx.moveTo(cx0-46,cy0-60);cx.lineTo(cx0-40,cy0);cx.lineTo(cx0+40,cy0);cx.lineTo(cx0+46,cy0-60)}else if(v.k===1){cx.moveTo(cx0-50,cy0-55);cx.lineTo(cx0-50,cy0);cx.lineTo(cx0+50,cy0);cx.lineTo(cx0+50,cy0-55)}else{cx.moveTo(cx0-70,cy0-22);cx.quadraticCurveTo(cx0,cy0+12,cx0+70,cy0-22)}cx.closePath();cx.fillStyle='rgba(249,115,22,.8)';cx.fill();cx.restore()}
   else{for(let i=0;i<24;i++){const px=cx0-40+((N4r(i)*80+t*30*(N4r(i+1)-.5)*4)%80+80)%80,py=cy0-(v.k===2?30:100)+((N4r(i+5)*(v.k===2?28:100)+t*25*(N4r(i+2)-.5)*4)%(v.k===2?28:100)+100)%(v.k===2?28:100);cx.fillStyle='#0ea5e9';cx.beginPath();cx.arc(px,py,3,0,7);cx.fill()}}}
  const NM=[N4L('صلبة','solid'),N4L('سائلة','liquid'),N4L('غازية','gas')][v.m];
  const RU=[N4L('شكلها ثابت لا يتغير عند نقلها','Fixed shape; it does not change when moved'),N4L('ليس لها شكل ثابت: تأخذ شكل الإناء','No fixed shape: takes the shape of the container'),N4L('تملأ الإناء وتأخذ شكله، لا نراها لكن نشعر بها','Fills the container and takes its shape; we cannot see it but feel it')][v.m];
  Qpanel(390,50,240,150,N4L('المادة ','The material is ')+NM);N4wrap(RU,402,90,216,'#fde68a',12);
  const ex=[N4L('أمثلة: صندوق، ألعاب، حجر','Examples: box, toys, stone'),N4L('أمثلة: ماء، عصير، شامبو','Examples: water, juice, shampoo'),N4L('أمثلة: الهواء داخل البالون والفقاعات','Examples: air in a balloon and bubbles')][v.m];N4wrap(ex,402,160,216,'#e2e8f0',10.5);
  N4kid(v.k===3&&v.m===2?N4L('الهواء غاز يأخذ شكل البالون','Air is a gas that takes the balloon shape'):N4L('غيّر الإناء ولاحظ: هل تغيّر الشكل؟','Change the container: did the shape change?'),v.k===3&&v.m===2);
  return N4L(`المادة ${NM}: ${RU}.`,`The material is a ${NM}: ${RU}.`)})};
