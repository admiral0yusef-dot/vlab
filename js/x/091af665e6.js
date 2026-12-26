window.__yqX["091af665e6"]=function(__e){var Qbg=__e.Qbg,G12LAY=__e.G12LAY,QT=__e.QT,G12poly=__e.G12poly,Qpanel=__e.Qpanel,EV=__e.EV,Q2txt=__e.Q2txt;return (function(v,t){t=Math.abs(+t||0);const s=v.s|0,tilt=s>=2?.22:0,ey=150;Qbg('#101c2e','#060c16');cx.save();cx.beginPath();cx.rect(14,s>=5?ey:70,372,330);cx.clip();
  cx.save();cx.translate(200,230);cx.rotate(-tilt);for(let side=0;side<2;side++){cx.save();cx.beginPath();if(side)cx.rect(18,-300,400,600);else cx.rect(-400,-300,418,600);cx.clip();if(side&&s>=3)cx.translate(0,26);for(let i=0;i<3;i++){cx.fillStyle=G12LAY[i];cx.fillRect(-300,60-i*40-40,600,40);QT(String(i+1),-150+side*230,40-i*40,'#0f172a',12)}cx.fillStyle='#57534e';cx.fillRect(-300,60,600,200);cx.restore()}
  if(s>=3){cx.strokeStyle='#0b0f19';cx.lineWidth=3;cx.beginPath();cx.moveTo(18,-220);cx.lineTo(18,200);cx.stroke()}cx.restore();
  if(s>=4){G12poly([[110,330],[122,200],[150,60],[176,60],[160,200],[150,330]],'#be123c','#4c0519',1.4);QT('قاطع ناري',146,300,'#fff',9)}cx.restore();
  if(s>=5){cx.strokeStyle='#fde047';cx.lineWidth=3;cx.beginPath();for(let i=0;i<=30;i++){const x=14+i*12.4;cx.lineTo(x,ey+Math.sin(i*1.3)*2.5)}cx.stroke();QT('سطح عدم توافق',320,ey+14,'#fde047',9.5)}
  if(s>=6){cx.fillStyle=G12LAY[3];cx.fillRect(14,ey-38,372,36);cx.fillStyle=G12LAY[5];cx.fillRect(14,ey-76,372,38);QT('4',200,ey-20,'#0f172a',12);QT('5',200,ey-57,'#0f172a',12)}
  cx.strokeStyle='rgba(226,232,240,.5)';cx.lineWidth=1;cx.strokeRect(14,70,372,242);
  Qpanel(400,16,230,168,'تسلسل الأحداث (الأقدم أولًا)');EV.forEach((e,i)=>{QT((i+1)+'. '+e[0],620,54+i*21,i+1===s?'#fde047':i<s?'#e2e8f0':'#475569',i+1===s?10.5:9.5,'right')});
  Qpanel(400,192,230,120,null);Q2txt(EV[s-1][1],620,212,212,'#e2e8f0',10.5);
  return `الحدث ${s}: ${EV[s-1][0]}. ${EV[s-1][1]} التأريخ النسبي يرتب الأحداث من الأقدم إلى الأحدث دون تحديد أعمارها بالسنوات.`})};
