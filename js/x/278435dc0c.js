window.__yqX["278435dc0c"]=function(__e){var Q3state=__e.Q3state,Qbg=__e.Qbg,Qtable=__e.Qtable,QT=__e.QT,Qrr=__e.Qrr,Qpanel=__e.Qpanel,Qbar3=__e.Qbar3,Qchart=__e.Qchart;return (function(v,t){const g=9.8,m=1,a=v.a*Math.PI/180,Lm=4,px=72,st=Q3state('ramp',v,t,()=>({s:0,vv:0,ph:0,x:0,tt:0,pts:[],Q:0,wait:0,vb:null}));
  const acc=g*(Math.sin(a)-v.u*Math.cos(a)),moves=acc>1e-6;let dt=st.dt;
  for(let k=0;k<4;k++){const h=dt/4;if(st.ph===0){if(moves){st.vv+=acc*h;st.s+=st.vv*h;st.Q+=v.u*m*g*Math.cos(a)*st.vv*h;if(st.s>=Lm){st.s=Lm;st.ph=1;st.vb=st.vv}}st.tt+=h}
   else if(st.ph===1){const dec=v.u*g;const dv=dec*h;const vn=Math.max(0,st.vv-dv);st.Q+=v.u*m*g*(st.vv+vn)/2*h;st.x+=(st.vv+vn)/2*h;st.vv=vn;st.tt+=h;if(st.vv<=0||st.x>3.6){st.ph=2}}
   else{st.wait+=h;if(st.wait>1.6){Object.assign(st,{s:0,vv:0,ph:0,x:0,tt:0,pts:[],Q:0,wait:0,vb:null})}}}
  if(st.ph<2&&(st.pts.length===0||st.tt-st.pts[st.pts.length-1][0]>.05))st.pts.push([st.tt,st.vv]);
  Qbg('#0f2236','#07101c');const X0=40,Yf=262,run=Lm*px*Math.cos(a),rise=Lm*px*Math.sin(a),Xb=X0+run,topY=Yf-rise;
  Qtable(Yf);cx.save();const rg=cx.createLinearGradient(0,topY,0,Yf);rg.addColorStop(0,'#94a3b8');rg.addColorStop(1,'#475569');cx.fillStyle=rg;cx.beginPath();cx.moveTo(X0,Yf);cx.lineTo(Xb,Yf);cx.lineTo(X0,topY);cx.closePath();cx.fill();cx.strokeStyle='rgba(255,255,255,.45)';cx.lineWidth=2;cx.beginPath();cx.moveTo(X0,topY);cx.lineTo(Xb,Yf);cx.lineTo(W,Yf);cx.stroke();cx.restore();
  cx.strokeStyle='#fde047';cx.lineWidth=1.5;cx.beginPath();cx.arc(Xb,Yf,34,Math.PI,Math.PI+a);cx.stroke();QT(v.a+'°',Xb-50,Yf-9,'#fde047',11);
  for(let i=1;i<4;i++){const xx=X0+i*px*Math.cos(a),yy=topY+i*px*Math.sin(a);cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(xx-1,yy-1,3,3)}
  let bx,by,ang;if(st.ph===0){bx=X0+st.s*px*Math.cos(a);by=topY+st.s*px*Math.sin(a);ang=a}else{bx=Xb+st.x*px;by=Yf;ang=0}
  cx.save();cx.translate(bx,by);cx.rotate(ang);Qrr(-30,-30,30,30,4,'#d97706','rgba(0,0,0,.45)',1);QT('1 kg',-15,-15,'#fff7ed',9);if(st.vv>.3){cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1.5;for(let j=0;j<3;j++){cx.beginPath();cx.moveTo(-36-j*6,-22+j*8);cx.lineTo(-36-j*6-Math.min(26,st.vv*4),-22+j*8);cx.stroke()}}cx.restore();
  /* الطاقة */
  const h0=Lm*Math.sin(a),E0=m*g*h0,hh=st.ph===0?(Lm-st.s)*Math.sin(a):0,PE=m*g*hh,KE=.5*m*st.vv*st.vv,Qh=Math.max(0,E0-PE-KE),Em=Math.max(E0,1);
  Qpanel(270,22,150,128,'تحوّلات الطاقة (J)');Qbar3(284,58,30,64,PE/Em,'#60a5fa','وضع',PE.toFixed(1));Qbar3(330,58,30,64,KE/Em,'#4ade80','حركة',KE.toFixed(1));Qbar3(376,58,30,64,Qh/Em,'#fb923c','حرارة',Qh.toFixed(1));
  const vmax=Math.max(2,Math.sqrt(Math.max(0,2*acc*Lm))*1.15),tmax=Math.max(2,(moves?Math.sqrt(2*Lm/acc):1)+(v.u>0&&moves?Math.sqrt(2*acc*Lm)/(v.u*g):1.6)*1.0+.3);
  Qchart(430,22,200,128,{title:'السرعة مع الزمن (مقيسة)',x0:0,x1:Math.min(8,tmax),y0:0,y1:vmax,xl:'t (s)',yl:'v (m/s)',series:[{d:st.pts,c:'#facc15'}],fn:moves?[{f:x=>x<=Math.sqrt(2*Lm/acc)?acc*x:NaN,c:'rgba(134,239,172,.6)',dash:[4,3]}]:[]});
  Qpanel(430,158,200,92,moves?'ينزلق الجسم':'الجسم ساكن (الاحتكاك يمنعه)');QT('a = g(sinθ − μ cosθ) = '+Math.max(0,acc).toFixed(2)+' m/s²',530,192,'#bef264',10);QT('v = '+st.vv.toFixed(2)+' m/s',530,214,'#fde047',12);QT(st.vb!=null?'سرعة أسفل السطح: '+st.vb.toFixed(2)+' m/s':'tanθ = '+Math.tan(a).toFixed(2)+'  ·  μ = '+v.u,530,236,'#cbd5e1',10);
  return moves?`ينزلق الجسم بتسارع ثابت ${acc.toFixed(2)} m/s² لأن mg sinθ أكبر من قوة الاحتكاك؛ وتتحول طاقة الوضع إلى طاقة حركة وحرارة، ومجموعها ثابت ${E0.toFixed(1)} J.`:`يبقى الجسم ساكنًا لأن tanθ (${Math.tan(a).toFixed(2)}) ≤ μ (${v.u})، فقوة الاحتكاك السكوني توازن مركّبة الوزن الموازية للسطح.`})};
