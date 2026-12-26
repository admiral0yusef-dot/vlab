window.__yqX["2d11449441"]=function(__e){var Qbg=__e.Qbg,Qball=__e.Qball,QT=__e.QT,Qarrow=__e.Qarrow,Qpanel=__e.Qpanel;return (function(v,t){t=Math.abs(+t||0);const k=v.k|0,u=v.u,fa=v.f,fs=k===1?fa:k===2?-fa:Infinity,MX=440,AY=160,hO=34;Qbg('#0e1a2e','#060b16');
  let vv,m;if(k===0){vv=-u;m=1}else{const inv=1/fs-1/u;vv=Math.abs(inv)<1e-6?Infinity:1/inv;m=isFinite(vv)?-vv/u:Infinity}
  const span=Math.max(u,k?2*fa:10,isFinite(vv)?Math.min(Math.abs(vv),70)*(vv<0?.0:1):0)+6,s=Math.min(7,400/span),X=d=>MX-d*s;
  /* المحور */cx.strokeStyle='rgba(148,163,184,.6)';cx.lineWidth=1;cx.beginPath();cx.moveTo(10,AY);cx.lineTo(630,AY);cx.stroke();
  /* المرآة */cx.save();cx.lineWidth=5;cx.strokeStyle='#cbd5e1';cx.beginPath();if(k===0){cx.moveTo(MX,AY-110);cx.lineTo(MX,AY+110)}else{const bow=k===1?14:-14;cx.moveTo(MX+bow,AY-110);cx.quadraticCurveTo(MX-bow,AY,MX+bow,AY+110)}cx.stroke();cx.strokeStyle='rgba(51,65,85,.9)';cx.lineWidth=2;for(let y=-104;y<=104;y+=10){const bx=k===0?MX:MX+(k===1?14:-14)*(y*y/12100)*1+(k===1?-14:14)*(1-y*y/12100)*0;cx.beginPath();cx.moveTo(bx+4+(k===1?14*(y*y/12100)-7:k===2?-14*(y*y/12100)+7:0),AY+y);cx.lineTo(bx+12+(k===1?14*(y*y/12100)-7:k===2?-14*(y*y/12100)+7:0),AY+y-7);cx.stroke()}cx.restore();
  if(k){const F=X(fs),C=X(2*fs);[[F,'F'],[C,'C']].forEach(q=>{if(q[0]>0&&q[0]<640){Qball(q[0],AY,4,'#f472b6');QT(q[1],q[0],AY+14,'#f9a8d4',11)}})}
  /* الجسم */const ox=X(u);Qarrow(ox,AY,ox,AY-hO,'#22c55e',4);QT('الجسم',ox,AY+14,'#86efac',10);
  /* الأشعة */const top=[ox,AY-hO],clipL=(x1,y1,dx,dy,L)=>[x1+dx*L,y1+dy*L];
  const ray=(ax,ay,bx,by,c,dash)=>{cx.setLineDash(dash?[5,4]:[]);cx.strokeStyle=c;cx.lineWidth=dash?1.3:2;cx.beginPath();cx.moveTo(ax,ay);cx.lineTo(bx,by);cx.stroke();cx.setLineDash([])};
  const H1=[MX,AY-hO],H2=[MX,AY];/* شعاع موازٍ ثم شعاع إلى قطب المرآة */ray(top[0],top[1],H1[0],H1[1],'#facc15');ray(top[0],top[1],H2[0],H2[1],'#38bdf8');
  let d1;if(k===0)d1=[-1,0];else{const Fp=[X(fs),AY];d1=k===1?[Fp[0]-H1[0],Fp[1]-H1[1]]:[H1[0]-Fp[0],H1[1]-Fp[1]];const L=Math.hypot(d1[0],d1[1]);d1=[d1[0]/L,d1[1]/L]}
  const d2=[(top[0]-MX),(-top[1]+AY)];{const L=Math.hypot(d2[0],d2[1]);d2[0]/=L;d2[1]/=L}
  const e1=clipL(H1[0],H1[1],d1[0],d1[1],700),e2=clipL(H2[0],H2[1],d2[0],d2[1],700);ray(H1[0],H1[1],e1[0],e1[1],'#facc15');ray(H2[0],H2[1],e2[0],e2[1],'#38bdf8');
  const real=k!==0&&isFinite(vv)&&vv>0;if(!real){const b1=clipL(H1[0],H1[1],-d1[0],-d1[1],420),b2=clipL(H2[0],H2[1],-d2[0],-d2[1],420);ray(H1[0],H1[1],b1[0],b1[1],'rgba(250,204,21,.6)',1);ray(H2[0],H2[1],b2[0],b2[1],'rgba(56,189,248,.6)',1)}
  /* الصورة */let desc='';if(isFinite(vv)){const ix=X(vv),ih=m*hO;if(ix>-40&&ix<680){cx.globalAlpha=real?1:.75;cx.setLineDash(real?[]:[5,4]);Qarrow(ix,AY,ix,AY-ih,'#fb923c',4);cx.setLineDash([]);cx.globalAlpha=1;QT('الصورة',ix,AY+(ih>0?14:-ih+14>0?14:14)+(ih<0?-ih:0),'#fdba74',10)}
   desc=(real?'حقيقية':'وهمية')+'، '+(m<0?'مقلوبة':'معتدلة')+'، '+(Math.abs(m)>1.02?'مكبّرة':Math.abs(m)<.98?'مصغّرة':'مساوية للجسم')}else desc='لا تتكون صورة (الجسم في البؤرة)';
  Qpanel(14,232,300,80,'معادلة المرآة');QT(k===0?'v = −u (الصورة خلف المرآة بالبعد نفسه)':'1/f = 1/u + 1/v',164,268,'#e2e8f0',12);QT(isFinite(vv)?'v = '+vv.toFixed(1)+' cm   ·   التكبير m = '+m.toFixed(2):'v → ∞',164,292,'#fde68a',11);
  Qpanel(324,232,306,80,'صفات الصورة');QT(desc,477,266,'#fdba74',12);QT(k===0?'المرآة المستوية: أبعاد متساوية وانقلاب جانبي':k===1?'المقعرة تجمع الأشعة في بؤرة حقيقية':'المحدبة تفرّق الأشعة؛ بؤرتها وهمية خلفها',477,292,'#94a3b8',10);
  QT('سحب: لا يوجد · غيّر بعد الجسم',20,18,'#64748b',9,'left');
  return `مرآة ${['مستوية','مقعرة','محدبة'][k]}: الجسم على بعد ${u} cm${k?' والبعد البؤري '+fa+' cm':''}. الصورة ${desc}${isFinite(vv)?' على بعد '+Math.abs(vv).toFixed(1)+' cm '+(vv>0?'أمام':'خلف')+' المرآة':''}. يكفي شعاعان لتحديد الصورة: شعاع موازٍ للمحور ينعكس مارًا بالبؤرة (أو امتداده)، وشعاع يسقط على القطب ينعكس بزاوية مساوية.`})};
