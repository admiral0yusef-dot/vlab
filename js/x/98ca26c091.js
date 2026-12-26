window.__yqX["98ca26c091"]=function(__e){var Qbg=__e.Qbg,Q2rod=__e.Q2rod,Q2hrod=__e.Q2hrod,Qrr=__e.Qrr,Q2spring=__e.Q2spring,QT=__e.QT,Qarrow=__e.Qarrow,Qchart=__e.Qchart,Qpanel=__e.Qpanel;var st;var __f=(function(v,t){const m=Math.max(.0001,v.m/1000),k=v.k,g=9.8;if(!st||t<st.lt-.5)st={lt:t,x:0,vv:0,tt:0,hist:[],pts:{},lastK:k,cross:[],ps:1,Tm:null,set:0};
  let dt=Math.min(.05,Math.max(0,t-st.lt));st.lt=t;if(st.lastK!==k){st.lastK=k;st.pts={};st.cross=[];st.Tm=null}
  const w0=Math.sqrt(k/m),b=2*.07*w0*m,xe=m*g/k*(v.m>0?1:0),n=Math.max(1,Math.ceil(dt*w0/.15)),h=dt/n;
  for(let i=0;i<n;i++){const F=(v.m>0?m*g:0)-k*st.x-b*st.vv;st.vv+=F/m*h;st.x+=st.vv*h;st.tt+=h;const s=Math.sign(st.x-xe);if(s>0&&st.ps<=0&&st.vv>0){st.cross.push(st.tt);if(st.cross.length>4)st.cross.shift();if(st.cross.length>=2)st.Tm=(st.cross[st.cross.length-1]-st.cross[0])/(st.cross.length-1)}if(s)st.ps=s}
  if(v.m>0&&Math.abs(st.vv)<.02&&Math.abs(st.x-xe)<.004){st.pts[v.m]=[xe*100,m*g]}
  if(!st.hist.length||st.tt-st.hist[st.hist.length-1][0]>.03)st.hist.push([st.tt,st.x*100]);while(st.hist.length&&st.hist[0][0]<st.tt-5)st.hist.shift();
  window.__yqSpring={x:st.x,xe:xe,u:st.vv/w0};
  Qbg('#0f2236','#07101c');const top=70,L0=46,ppm=150,xs=Math.min(1.35,st.x),y2=top+L0+xs*ppm,X=170;
  Q2rod(60,64,10,236);Q2hrod(56,60,150,9);Qrr(34,296,90,10,4,'#334155');Q2spring(X,top,y2,13,11,'#cbd5e1');
  if(v.m>0){const mh=10+Math.min(34,v.m/14),mw=34;const gr=cx.createLinearGradient(X-mw/2,0,X+mw/2,0);gr.addColorStop(0,'#92400e');gr.addColorStop(.5,'#fbbf24');gr.addColorStop(1,'#78350f');cx.fillStyle=gr;Qrr(X-mw/2,y2,mw,mh,4,gr);QT(v.m+' g',X,y2+mh/2,'#451a03',10);
   const Fs=k*st.x,sc=12;Qarrow(X+30,y2+mh/2,X+30,y2+mh/2+m*g*sc,'#f87171',2.4);QT('W',X+40,y2+mh/2+m*g*sc,'#fca5a5',10,'left');Qarrow(X-30,y2,X-30,y2-Math.max(0,Fs)*sc,'#60a5fa',2.4);QT('F_s',X-48,y2-Math.max(0,Fs)*sc,'#93c5fd',10)}
  /* مسطرة */Qrr(214,top,22,230,3,'#fef3c7','rgba(0,0,0,.4)',1);for(let c=0;c<=150;c+=5){const y=top+L0+c/100*ppm;if(y>top+228)break;cx.fillStyle='#78350f';cx.fillRect(214,y,c%10?5:9,1);if(c%20===0)QT(String(c),229,y,'#78350f',8)}
  cx.strokeStyle='rgba(253,224,71,.8)';cx.setLineDash([4,3]);cx.beginPath();cx.moveTo(X,top+L0+xe*ppm);cx.lineTo(240,top+L0+xe*ppm);cx.stroke();cx.setLineDash([]);QT('اتزان',254,top+L0+xe*ppm,'#fde047',9,'left');
  const P=Object.values(st.pts).sort((a,b)=>a[0]-b[0]),xmax=Math.max(10,...P.map(p=>p[0]),0.5*9.8/k*100*1.05);
  Qchart(300,22,160,138,{title:'F مقابل x (نقاط مقيسة)',x0:0,x1:xmax,y0:0,y1:5,xl:'x (cm)',yl:'F (N)',fn:[{f:x=>k*x/100,c:'rgba(147,197,253,.7)',dash:[4,3]}],series:[{d:P,c:'#facc15',dots:1,r:3.4}]});
  Qchart(470,22,160,138,{title:'الإزاحة مع الزمن',x0:Math.max(0,st.tt-5),x1:Math.max(5,st.tt),y0:0,y1:Math.max(5,xe*200),xl:'t (s)',yl:'x (cm)',series:[{d:st.hist,c:'#f472b6'}]});
  const Tth=2*Math.PI*Math.sqrt(m/k),KE=.5*m*st.vv*st.vv,PEs=.5*k*st.x*st.x;
  Qpanel(300,168,330,62,null);QT('F = k x  →  '+(m*g).toFixed(2)+' N = '+k+' × '+(xe).toFixed(3)+' m',465,186,'#e2e8f0',11);QT(v.m>0?'الزمن الدوري: نظري '+Tth.toFixed(2)+' s · مقيس '+(st.Tm?st.Tm.toFixed(2)+' s':'…'):'علّق كتلة لتبدأ',465,210,'#fde047',11);
  Qpanel(300,238,330,72,null);QT('الطاقة (mJ)',612,252,'#fde68a',10,'right');const Em=Math.max(1e-6,.5*k*(2*xe)**2);[[PEs,'#60a5fa','مرونية'],[KE,'#4ade80','حركية']].forEach((q,j)=>{const y=272+j*18;QT(q[2],612,y,'#cbd5e1',9,'right');Qrr(372,y-5,190,9,4,'rgba(15,23,42,.9)');const w=Math.max(0,Math.min(1,q[0]/Em))*188;if(w>1)Qrr(373,y-4,w,7,3,q[1]);QT((q[0]*1000).toFixed(1),340,y,q[1],9)});
  return v.m>0?`الاستطالة عند الاتزان ${(xe*100).toFixed(1)} cm تتناسب طرديًا مع القوة (F = kx). عند تغيير الكتلة يهتز النابض حول موضع اتزان جديد بزمن دوري T = 2π√(m/k) ≈ ${Tth.toFixed(2)} s. جرّب كتلًا مختلفة لترسم نقاط F–x وتحصل على خط مستقيم ميله k.`:'لا توجد كتلة معلّقة؛ النابض بطوله الطبيعي. حرّك مؤشر الكتلة لتعليق ثقل.'});return function(){st=__e.st;try{return __f.apply(this,arguments)}finally{__e.st=st}}};
