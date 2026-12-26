window.__yqX["a0290b5195"]=function(__e){var N=__e.N,r=__e.r,Q2g=__e.Q2g,Qbg=__e.Qbg,Qrr=__e.Qrr,QT=__e.QT,Qball=__e.Qball,Q2rod=__e.Q2rod,Q2thermo=__e.Q2thermo,Qpanel=__e.Qpanel,Qchart=__e.Qchart;var st;var __f=(function(v,t){const TK=v.T+273,kT=24.2*TK,BX=110,BW=150,BB=286,H0=120,Mg=N*24.2*298/H0,M=30,g=Mg/M;
  if(!st||t<st.lt-.5){const P=[];for(let i=0;i<N;i++){const s=Math.sqrt(kT);P.push({x:BX+r+Math.random()*(BW-2*r),y:BB-r-Math.random()*(H0-2*r),vx:Q2g()*s,vy:Q2g()*s})}st={lt:t,P,h:H0,vh:0,hs:[],pts:{},hold:0,lastT:v.T}}
  let dt=Math.min(.05,Math.max(0,t-st.lt));st.lt=t;if(st.lastT!==v.T){st.lastT=v.T;st.hold=0;st.hs=[]}st.hold+=dt;
  const P=st.P,ns=4,h=dt/ns;
  for(let q=0;q<ns;q++){st.vh-=g*h;st.vh*=Math.exp(-1.6*h);const py=BB-st.h;
   for(const p of P){p.x+=p.vx*h;p.y+=p.vy*h;if(p.x<BX+r){p.x=BX+r;p.vx=Math.abs(p.vx)}if(p.x>BX+BW-r){p.x=BX+BW-r;p.vx=-Math.abs(p.vx)}
    if(p.y>BB-r){p.y=BB-r;const s=Math.sqrt(kT);p.vy=-Math.sqrt(-2*kT*Math.log(Math.random()||1e-9));p.vx=Q2g()*s}
    const ptop=BB-st.h+r;if(p.y<ptop){const u=-st.vh;/* سرعة المكبس للأعلى موجبة h: vh>0 يعني ارتفاع */const vp=-st.vh;if(p.vy<vp){const v1=p.vy,v2=vp,m1=1;const nv1=((m1-M)*v1+2*M*v2)/(m1+M),nv2=((M-m1)*v2+2*m1*v1)/(m1+M);p.vy=nv1;st.vh=-nv2}p.y=ptop}}
   st.h+=st.vh*h;if(st.h<30){st.h=30;st.vh=Math.max(0,st.vh)}if(st.h>212){st.h=212;st.vh=Math.min(0,st.vh)}}
  st.hs.push([dt,st.h]);let T2=0;for(const e of st.hs)T2+=e[0];while(T2>3&&st.hs.length>1){T2-=st.hs[0][0];st.hs.shift()}let hs=0,ts=0;for(const e of st.hs){hs+=e[1]*e[0];ts+=e[0]}const havg=ts>0?hs/ts:st.h,Vm=havg/H0*50*1,Vth=50*TK/298;
  if(st.hold>3)st.pts[v.T]=[TK,Vm];
  Qbg('#0e2238','#060f1b');const f=Math.max(0,Math.min(1,(v.T+100)/300)),bath=v.T<0?'rgba(147,197,253,.4)':'rgba('+Math.round(56+180*f)+','+Math.round(160-80*f)+','+Math.round(248-160*f)+',.35)';
  Qrr(BX-34,190,BW+68,104,10,bath,'rgba(226,240,250,.6)',1.5);QT(v.T<0?'حمام تبريد':'حمام مائي ساخن',BX+BW/2,302,'#cbd5e1',9);
  cx.save();cx.fillStyle='rgba(186,230,253,.08)';cx.fillRect(BX,66,BW,BB-66);cx.strokeStyle='rgba(226,240,250,.85)';cx.lineWidth=2;cx.beginPath();cx.moveTo(BX,66);cx.lineTo(BX,BB);cx.lineTo(BX+BW,BB);cx.lineTo(BX+BW,66);cx.stroke();cx.restore();
  for(let mL=0;mL<=90;mL+=10){const y=BB-mL/50*H0;if(y<70)break;cx.fillStyle='rgba(226,240,250,.7)';cx.fillRect(BX+BW,y,mL%50?5:10,1);if(mL%20===0)QT(String(mL),BX+BW+20,y,'#cbd5e1',8)}QT('mL',BX+BW+20,62,'#94a3b8',8);
  for(const p of P){const sp=Math.hypot(p.vx,p.vy),ref=Math.sqrt(2*kT);Qball(p.x,p.y,r,sp>ref*1.35?'#f87171':sp>ref*.7?'#fb7185':'#c084fc')}
  const py=BB-st.h;Qrr(BX+2,py-12,BW-4,12,3,'#94a3b8','rgba(0,0,0,.4)',1);Q2rod(BX+BW/2-4,py-48,8,36);const wg=cx.createLinearGradient(0,py-66,0,py-48);wg.addColorStop(0,'#fde68a');wg.addColorStop(1,'#a16207');Qrr(BX+BW/2-26,py-66,52,18,4,wg);QT('ثقل ثابت',BX+BW/2,py-57,'#422006',9);
  Q2thermo(64,90,150,f,v.T+' °C');
  Qpanel(300,22,330,58,null);QT('V = '+Vm.toFixed(1)+' mL (مقيس)',540,40,'#fde047',13);QT('T = '+TK+' K · المتوقع '+Vth.toFixed(1)+' mL',540,62,'#93c5fd',11);QT('V/T = '+(Vm/TK).toFixed(3),360,51,'#c4b5fd',11);
  const pts=Object.values(st.pts).sort((a,b)=>a[0]-b[0]);
  Qchart(300,88,330,222,{title:'الحجم مقابل درجة الحرارة المطلقة (نقاط مقيسة)',x0:0,x1:500,y0:0,y1:90,xl:'T (K)',yl:'V (mL)',fn:[{f:x=>50*x/298,c:'rgba(147,197,253,.75)',dash:[4,3]}],series:[{d:pts,c:'#facc15',dots:1,r:3.6},{d:[[TK,Vm]],c:'#f472b6',dots:1,r:5}]});
  QT('الصفر المطلق 0 K = −273 °C',420,292,'#94a3b8',9);
  return `المكبس حر الحركة فيبقى الضغط ثابتًا. عند ${v.T} °C (${TK} K) تتحرك الجسيمات أسرع كلما ارتفعت الحرارة فتدفع المكبس للأعلى، والحجم المقيس ≈ ${Vm.toFixed(1)} mL. الحجم يتناسب طرديًا مع درجة الحرارة المطلقة (V/T ثابت)، وامتداد الخط يمر بالصفر المطلق.`});return function(){st=__e.st;try{return __f.apply(this,arguments)}finally{__e.st=st}}};
