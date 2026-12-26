window.__yqX["562f9cb80c"]=function(__e){var RX=__e.RX,Qbg=__e.Qbg,layout=__e.layout,Q2rnd=__e.Q2rnd,Qball=__e.Qball,Q2CPK=__e.Q2CPK,QT=__e.QT,Qflame=__e.Qflame,Qrr=__e.Qrr,Qpanel=__e.Qpanel,Q2txt=__e.Q2txt;return (function(v,t){t=Math.abs(+t||0);const X=RX[v.k|0],p=v.a>=1?(Math.min(1,Math.max(0,((t%7)-1)/4))):v.p/100;Qbg('#121f36','#070d1a');
  const A=layout(X[2],320,150,130),B=layout(X[3],320,150,140),used=new Array(B.length).fill(false),map=A.map(a=>{let j=B.findIndex((b,i)=>!used[i]&&b.e===a.e);if(j<0)j=0;used[j]=true;return j});
  const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,brk=Math.sin(Math.PI*p);
  const pos=A.map((a,i)=>{const b=B[map[i]],mx=(a.x+b.x)/2+(Q2rnd(i)-.5)*60*brk,my=(a.y+b.y)/2+(Q2rnd(i+7)-.5)*60*brk;const u=e;return[(1-u)*(1-u)*a.x+2*(1-u)*u*mx+u*u*b.x,(1-u)*(1-u)*a.y+2*(1-u)*u*my+u*u*b.y]});
  const bonds=(set,which,alpha)=>{cx.strokeStyle='rgba(226,232,240,'+alpha+')';cx.lineWidth=5;set.forEach((a,i)=>set.forEach((b,j)=>{if(j>i&&a.mol===b.mol&&Math.hypot(a.x-b.x,a.y-b.y)<36){const ii=which==='A'?i:A.findIndex((_,k)=>map[k]===i),jj=which==='A'?j:A.findIndex((_,k)=>map[k]===j);if(ii<0||jj<0)return;cx.beginPath();cx.moveTo(pos[ii][0],pos[ii][1]);cx.lineTo(pos[jj][0],pos[jj][1]);cx.stroke()}}))};
  bonds(A,'A',Math.max(0,1-p*2.2));bonds(B,'B',Math.max(0,p*2.2-1.2));
  A.forEach((a,i)=>{const r=a.e==='H'?8:a.e.length>1?15:12;Qball(pos[i][0],pos[i][1],r,Q2CPK[a.e]||'#a3a3a3');QT(a.e,pos[i][0],pos[i][1],a.e==='H'||a.e==='Ca'?'#0f172a':'#fff',a.e.length>1?9:10)});
  if((v.k|0)===0&&p>.3&&p<.9){cx.save();cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(320,150,10,320,150,140);g.addColorStop(0,'rgba(251,146,60,'+(.35*brk)+')');g.addColorStop(1,'rgba(251,146,60,0)');cx.fillStyle=g;cx.fillRect(160,20,320,260);cx.restore()}
  if((v.k|0)===2&&p<.6)Qflame(320,290,1,t);
  Qrr(300,14,330,34,10,'rgba(8,20,36,.85)','rgba(125,211,252,.4)',1);QT(X[1],465,31,'#fde047',15);
  QT(p<.05?'المواد المتفاعلة':p>.95?'المواد الناتجة':'تتكسر روابط وتتكون روابط جديدة',320,262,'#cbd5e1',11);
  /* عدّ الذرات */const els=[...new Set(A.map(a=>a.e))];Qpanel(500,60,130,40+els.length*22,'عدد الذرات');els.forEach((el,i)=>{const n=A.filter(a=>a.e===el).length;QT(el,610,96+i*22,el==='C'?'#94a3b8':Q2CPK[el],12,'right');QT(n+' ← '+n,540,96+i*22,'#e2e8f0',11)});
  Qpanel(14,60,150,150,'تفاعل '+X[0]);Q2txt(X[4],156,96,130,'#e2e8f0',10.5);
  return `تفاعل ${X[0]}: ${X[1]}. ${X[4]} لاحظ أن عدد ذرات كل عنصر متساوٍ في الطرفين، فالمعادلة موزونة وتحقق قانون حفظ الكتلة.`})};
