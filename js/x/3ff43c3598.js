window.__yqX["3ff43c3598"]=function(__e){var Q3state=__e.Q3state,Q3=__e.Q3,D=__e.D,sample=__e.sample,QT=__e.QT,Qpanel=__e.Qpanel,Qrr=__e.Qrr,Qhint3=__e.Qhint3;return (function(v,t){const st=Q3state('c_orbitals',{},t);Q3.use();Q3.tick(st.dt);const i=Math.max(0,Math.min(6,Math.round(v.o))),d=D[i],pts=sample(i);
  cx.fillStyle='#020617';cx.fillRect(0,0,W,H);const bg=cx.createRadialGradient(215,165,10,215,165,240);bg.addColorStop(0,'rgba(49,46,129,.55)');bg.addColorStop(1,'rgba(2,6,23,0)');cx.fillStyle=bg;cx.fillRect(0,0,W,H);
  const P=Q3.view(215,165,58);
  /* المحاور */
  [[[2.9,0,0],'x','#f87171'],[[0,0,2.9],'y','#4ade80'],[[0,2.9,0],'z','#60a5fa']].forEach(a=>{const p0=P(-a[0][0],-a[0][1],-a[0][2]),p1=P(a[0][0],a[0][1],a[0][2]);cx.strokeStyle=a[2];cx.globalAlpha=.55;cx.lineWidth=1.3;cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p1[0],p1[1]);cx.stroke();cx.globalAlpha=1;QT(a[1],p1[0]+(p1[0]>215?8:-8),p1[1],a[2],13)});
  cx.save();const c0=d[3]===0?['rgba(56,189,248,','rgba(56,189,248,']:['rgba(96,165,250,','rgba(248,113,113,'];if(i===1){c0[0]='rgba(248,113,113,';c0[1]='rgba(96,165,250,'}
  const BK=[[],[],[],[],[],[]];for(let k=0;k<pts.length;k++){const q=pts[k],p=P(q[0],q[1],q[2]),lv=p[2]<-1?2:p[2]<.8?1:0;BK[q[3]*3+lv].push(p[0],p[1],1.25*p[3]/58+.5)}
  const AL=['.32)','.55)','.8)'];for(let b=0;b<6;b++){const L=BK[b];if(!L.length)continue;cx.fillStyle=c0[b/3|0]+AL[b%3];cx.beginPath();for(let k=0;k<L.length;k+=3){const r=L[k+2];cx.rect(L[k]-r,L[k+1]-r,r*2,r*2)}cx.fill()}cx.restore();
  const n0=P(0,0,0);Q3.ball(n0[0],n0[1],5,'#fde047');
  const rad=d[2]-d[3]-1,ang=d[3];Qpanel(430,30,196,236,'الفلك '+d[0]);
  [['n (رقم الكم الرئيس)',String(d[2]),'#fde047'],['l (الثانوي)',String(d[3])+' ('+['s','p','d'][d[3]]+')','#86efac'],['الشكل',d[4],'#e2e8f0'],['عُقد قطرية',String(rad),'#c4b5fd'],['عُقد زاوية',String(ang),'#c4b5fd'],['أقصى إلكترونات','2','#93c5fd']].forEach((r,j)=>{QT(r[0],612,66+j*28,'#94a3b8',10,'right');QT(r[1],446,66+j*28,r[2],r[1].length>14?9:12,'left')});
  if(d[3]>0||i===1){Qrr(446,236,10,10,3,'#60a5fa');QT('طور +',462,241,'#93c5fd',10,'left');Qrr(520,236,10,10,3,'#f87171');QT('طور −',536,241,'#fca5a5',10,'left')}
  Qhint3('اسحب لتدوير السحابة الإلكترونية · كثافة النقاط = |ψ|²');
  return `الفلك ${d[0]}: ${d[4]}. كثافة النقاط تمثّل احتمال وجود الإلكترون |ψ|² (نموذج ميكانيكا الكم)، وعدد العُقد الكلي = n − 1 = ${d[2]-1}.`})};
