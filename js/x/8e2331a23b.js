window.__yqX["8e2331a23b"]=function(__e){var Q3state=__e.Q3state,Qbg=__e.Qbg,Qmetal=__e.Qmetal,Qball=__e.Qball,Q3=__e.Q3,QT=__e.QT,Qpanel=__e.Qpanel,Qrr=__e.Qrr,Qchart=__e.Qchart;return (function(v,t){const th0=25*Math.PI/180,st=Q3state('pend',v,t,()=>({th:th0,w:0,tt:0,hist:[],cross:[],lastS:1,Tm:null}));
  const f=(th)=>-v.g/v.L*Math.sin(th);let n=Math.max(1,Math.ceil(st.dt/.004)),h=st.dt/n;
  for(let i=0;i<n;i++){const k1t=st.w,k1w=f(st.th),k2t=st.w+h/2*k1w,k2w=f(st.th+h/2*k1t),k3t=st.w+h/2*k2w,k3w=f(st.th+h/2*k2t),k4t=st.w+h*k3w,k4w=f(st.th+h*k3t);const pth=st.th;st.th+=h/6*(k1t+2*k2t+2*k3t+k4t);st.w+=h/6*(k1w+2*k2w+2*k3w+k4w);st.tt+=h;
   if(pth<0&&st.th>=0){st.cross.push(st.tt);if(st.cross.length>3)st.cross.shift();if(st.cross.length>=2)st.Tm=(st.cross[st.cross.length-1]-st.cross[0])/(st.cross.length-1)}}
  if(!st.hist.length||st.tt-st.hist[st.hist.length-1][0]>.03)st.hist.push([st.tt,st.th*180/Math.PI]);const Tth=2*Math.PI*Math.sqrt(v.L/v.g),win=Math.max(4,Tth*2.2);while(st.hist.length&&st.hist[0][0]<st.tt-win)st.hist.shift();
  Qbg('#101935','#060a18');const ox=200,oy=72,Lp=30+v.L*95,bx=ox+Lp*Math.sin(st.th),by=oy+Lp*Math.cos(st.th);
  Qmetal(130,60,140,12,4,'#64748b');cx.strokeStyle='rgba(255,255,255,.15)';cx.setLineDash([4,4]);cx.beginPath();cx.moveTo(ox,oy);cx.lineTo(ox,oy+Lp+20);cx.stroke();cx.setLineDash([]);
  cx.strokeStyle='rgba(253,224,71,.35)';cx.lineWidth=1.2;cx.beginPath();cx.arc(ox,oy,Lp,Math.PI/2-th0,Math.PI/2+th0);cx.stroke();
  cx.strokeStyle='#e2e8f0';cx.lineWidth=2;cx.beginPath();cx.moveTo(ox,oy);cx.lineTo(bx,by);cx.stroke();Qball(ox,oy,5,'#94a3b8');Q3.ball(bx,by,15,'#f59e0b');
  QT('L = '+v.L.toFixed(2)+' m',ox+44,oy+Lp/2,'#86efac',11,'left');
  const m=1,hgt=v.L*(1-Math.cos(st.th)),PE=m*v.g*hgt,KE=.5*m*(v.L*st.w)**2,E=m*v.g*v.L*(1-Math.cos(th0));
  Qpanel(380,232,250,80,null);QT('الطاقة لكل kg (J)',600,248,'#fde68a',10,'right');[[PE,'#60a5fa','وضع'],[KE,'#4ade80','حركة'],[PE+KE,'#facc15','الكلية']].forEach((b,j)=>{const y=262+j*15;QT(b[2],620,y,'#cbd5e1',9,'right');Qrr(440,y-5,130,9,4,'rgba(15,23,42,.9)');const w=Math.max(0,Math.min(1,b[0]/E))*128;if(w>1)Qrr(441,y-4,w,7,3,b[1]);QT(b[0].toFixed(2),400,y,b[1],9)});
  Qchart(380,22,250,124,{title:'الإزاحة الزاوية θ مع الزمن',x0:Math.max(0,st.tt-win),x1:Math.max(win,st.tt),y0:-30,y1:30,xl:'t (s)',yl:'θ (°)',series:[{d:st.hist,c:'#f59e0b'}],fn:[{f:x=>0,c:'rgba(255,255,255,.2)',w:1}]});
  Qpanel(380,152,250,74,'الزمن الدوري');QT('النظري  T = 2π√(L/g) = '+Tth.toFixed(2)+' s',505,182,'#93c5fd',11);QT('المقيس: '+(st.Tm?st.Tm.toFixed(2)+' s':'يُقاس…'),505,206,'#fde047',13);
  return `الزمن الدوري النظري ${Tth.toFixed(2)} s`+(st.Tm?` والمقيس من المحاكاة ${st.Tm.toFixed(2)} s`:'')+`. يزداد الزمن الدوري بزيادة الطول ويقل بزيادة الجاذبية، وتتحول الطاقة بين وضع وحركة ويبقى مجموعها ثابتًا.`})};
