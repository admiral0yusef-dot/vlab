window.__yqX["ebff3aa94d"]=function(__e){var Qsky=__e.Qsky,Qground=__e.Qground,QT=__e.QT,Qpanel=__e.Qpanel,Qemo=__e.Qemo;var __f=(function(v,t){Qsky('#7dd3fc','#e0f2fe',230);Qground(230,'#84cc16','#3f6212');const sz=[0.22,6,30][v.o],ang=2*Math.atan(sz/2/v.d)*180/Math.PI,px=Cl(ang*12,2,180);
  Qemo('👁️',50,200,36);cx.strokeStyle='rgba(15,23,42,.5)';cx.setLineDash([5,5]);cx.beginPath();cx.moveTo(70,200);cx.lineTo(560,200-px/2);cx.moveTo(70,200);cx.lineTo(560,200+px/2);cx.stroke();cx.setLineDash([]);
  const xo=80+Cl(v.d/200,0,1)*450;Qemo(['⚽','🌳','🏢'][v.o],xo,230-px/2,px);QT(v.d+' m',xo,250,'#0f172a',12);
  Qpanel(440,40,190,90,'الحجم الظاهري');QT('زاوية الرؤية ≈ '+ang.toFixed(1)+'°',535,80,'#fde68a',13);QT(ang>10?'يبدو كبيرًا':ang>2?'متوسطًا':'يبدو صغيرًا جدًا',535,105,'#e2e8f0',12);
  return 'كلما ابتعد الجسم بدا أصغر رغم أن حجمه الحقيقي ثابت. لذلك تبدو الشمس صغيرة مع أنها أكبر من الأرض بكثير لأنها بعيدة جدًا.'});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
