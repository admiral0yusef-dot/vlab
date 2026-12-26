window.__yqX["252ec89156"]=function(__e){var Qsky=__e.Qsky,Qground=__e.Qground,Qrr=__e.Qrr,Qarrow=__e.Qarrow,Qpanel=__e.Qpanel,QT=__e.QT;return (function(v,t){Qsky('#e0f2fe','#bae6fd',230);Qground(230,'#a8a29e','#57534e');const F=v.a*.3,acc=F/(v.m/1000),dur=v.a*.4,tt=t%(dur+3),x=60+Math.min(450,.5*acc*Math.min(tt,dur)**2*8+(tt>dur?acc*dur*(tt-dur)*8*.3:0)),sz=tt<dur?v.a*4*(1-tt/dur)+8:8;
  Qrr(x,200,80,26,8,'#2563eb');cx.fillStyle='#1e293b';[x+15,x+65].forEach(w=>{cx.beginPath();cx.arc(w,228,9,0,7);cx.fill()});cx.fillStyle='#ef4444';cx.beginPath();cx.arc(x+10-sz/2,190,sz,0,7);cx.fill();
  if(tt<dur){Qarrow(x-sz-5,192,x-sz-50,192,'#7dd3fc',3,'الهواء');Qarrow(x+85,213,x+130,213,'#fde047',3,'الحركة')}
  Qpanel(440,40,185,100,'القانون الثالث لنيوتن');QT('لكل فعل رد فعل مساوٍ',532,82,'#e2e8f0',11);QT('ومعاكس في الاتجاه',532,104,'#e2e8f0',11);
  return 'يندفع الهواء من البالون إلى الخلف (فعل) فتتحرك السيارة إلى الأمام (رد فعل). زيادة الهواء وتقليل الكتلة تزيد التسارع.'})};
