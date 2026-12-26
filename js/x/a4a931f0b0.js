window.__yqX["a4a931f0b0"]=function(__e){var EL=__e.EL,Qbg=__e.Qbg,Qball=__e.Qball,QT=__e.QT,Qchart=__e.Qchart,Qpanel=__e.Qpanel,Q2txt=__e.Q2txt;return (function(v,t){t=Math.abs(+t||0);const E=EL[v.k|0],iso=E[4].map(x=>x.slice());if(v.n>=1){const f=v.a,rest=100-iso[0][2];iso[0][2]=f;for(let i=1;i<iso.length;i++)iso[i][2]=rest>0?E[4][i][2]/rest*(100-f):(100-f)/(iso.length-1)}
  const Ar=iso.reduce((s,x)=>s+x[1]*x[2],0)/100;Qbg('#121f36','#070d1a');
  /* أنوية */iso.forEach((s,i)=>{const x=80+i*120,y=100,nn=s[0]-E[2],tot=s[0],R0=Math.sqrt(tot)*5.2;for(let j=0;j<tot;j++){const ang=j*2.4,r=R0*Math.sqrt(j/tot);Qball(x+Math.cos(ang)*r,y+Math.sin(ang)*r,5.5,j%tot<E[2]?(j%2?'#ef4444':'#ef4444'):'#94a3b8')}
   QT(E[1]+'-'+s[0],x,y-R0-16,'#fde047',13);QT(E[2]+' p  ·  '+nn+' n',x,y+R0+14,'#cbd5e1',10);QT(s[2].toFixed(2)+' %',x,y+R0+30,'#7dd3fc',11)});
  /* طيف الكتلة */const m0=Math.floor(iso[0][0])-1,m1=Math.ceil(iso[iso.length-1][0])+1;Qchart(20,192,330,120,{title:'طيف الكتلة (الوفرة النسبية)',x0:m0,x1:m1,y0:0,y1:100,xl:'الكتلة (u)',yl:'%',series:iso.map(s=>({d:[[s[1],0],[s[1],s[2]]],c:'#38bdf8',w:7})),fn:[{f:x=>Math.abs(x-Ar)<.06?100:NaN,c:'#fde047',w:2}]});
  Qpanel(366,22,264,290,'حساب الكتلة الذرية النسبية');QT('Ar = Σ (كتلة النظير × وفرته) ÷ 100',498,58,'#e2e8f0',11);
  iso.forEach((s,i)=>QT(s[1].toFixed(3)+' × '+s[2].toFixed(2)+' = '+(s[1]*s[2]).toFixed(1),498,88+i*24,'#cbd5e1',11));
  const yy=88+iso.length*24+10;cx.strokeStyle='rgba(226,232,240,.4)';cx.beginPath();cx.moveTo(390,yy-6);cx.lineTo(606,yy-6);cx.stroke();QT('Ar = '+Ar.toFixed(2)+' u',498,yy+16,'#fde047',18);QT('قيمة الجدول الدوري: '+E[3],498,yy+44,'#86efac',11);
  Q2txt('النظائر ذرات للعنصر نفسه لها العدد الذري نفسه وتختلف في عدد النيوترونات، فتختلف كتلها. الكتلة الذرية النسبية متوسط موزون لكتل النظائر حسب وفرتها.',614,yy+74,236,'#94a3b8',9.5);
  QT('● بروتون',30,18,'#fca5a5',10,'left');QT('● نيوترون',100,18,'#cbd5e1',10,'left');
  return `${E[0]} له ${iso.length} نظائر. المتوسط الموزون لكتلها حسب وفرتها = ${Ar.toFixed(2)} u${v.n>=1?' (بالوفرة المختارة)':''}، وقيمة الجدول الدوري ${E[3]}. لذلك تظهر الكتل الذرية في الجدول الدوري أعدادًا غير صحيحة.`})};
