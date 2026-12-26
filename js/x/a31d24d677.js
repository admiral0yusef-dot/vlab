window.__yqX["a31d24d677"]=function(__e){var N4dark=__e.N4dark,N4L=__e.N4L,Qrr=__e.Qrr,N4ln=__e.N4ln,QT=__e.QT,N4dot=__e.N4dot,N4r=__e.N4r,N4c=__e.N4c,N4el=__e.N4el,N4poly=__e.N4poly,Qarrow=__e.Qarrow,N4P=__e.N4P,N4wrap=__e.N4wrap;return (function(v,t){N4dark();const T=v.T,melt=T>=800;let g=T<200?0:T<350?1:T<450?2:T<650?3:4;if(g>1&&v.P<3&&v.r===0)g=5;
  const NM=melt?N4L('انصهار (صهارة)','melting (magma)'):v.r===0?[N4L('صخر طيني','shale'),N4L('أردواز','slate'),N4L('فيليت','phyllite'),N4L('شيست','schist'),N4L('نايس','gneiss'),N4L('هورنفلس','hornfels')][g]:v.r===1?(T<300?N4L('حجر جيري','limestone'):N4L('رخام','marble')):(T<300?N4L('حجر رملي','sandstone'):N4L('كوارتزيت','quartzite'));
  /* مخطط الضغط-الحرارة */
  const X=50,Y=56,w=200,h=200,px=x=>X+(x-50)/850*w,py=p=>Y+(p-1)/11*h;Qrr(16,42,250,232,10,'rgba(8,20,36,.8)','rgba(125,211,252,.3)');
  [[50,200,'#334155'],[200,450,'#1e3a8a'],[450,650,'#6d28d9'],[650,800,'#9d174d'],[800,900,'#c2410c']].forEach(z=>{cx.fillStyle=z[2];cx.fillRect(px(z[0]),Y,px(z[1])-px(z[0]),h)});
  N4ln(X,Y,X+w,Y,'#94a3b8',1.2);N4ln(X,Y,X,Y+h,'#94a3b8',1.2);[200,450,650,800].forEach(x=>QT(x+'',px(x),Y+h+12,'#cbd5e1',9));QT('°C →',X+w-8,Y-4,'#e2e8f0',10);QT(N4L('الضغط ↓','P ↓'),X+28,Y+14,'#fff',10);[1,4,8,12].forEach(p=>QT(p+'',X-10,py(p)+3,'#cbd5e1',9));
  N4dot(px(T),py(v.P),8+Math.sin(t*4),'#fde047');
  /* نسيج الصخر */
  const bx=280,by=48,bw=180,bh=180;cx.save();cx.beginPath();cx.roundRect(bx,by,bw,bh,14);cx.clip();
  const base=melt?'#ea580c':v.r===1?(T<300?'#d6d3d1':'#f1f5f9'):v.r===2?(T<300?'#d97706':'#fcd9b6'):['#57534e','#475569','#64748b','#6b7280','#9ca3af','#3f3f46'][g];cx.fillStyle=base;cx.fillRect(bx,by,bw,bh);
  if(melt)for(let i=0;i<40;i++)N4dot(bx+N4r(i)*bw,by+((N4r(i+4)*bh+t*18)%bh),5+N4r(i+8)*8,'rgba(254,215,170,.5)');
  else if(v.r===0){const align=N4c((T-150)/300,0,1)*(g===5?0:1),len=[3,5,7,13,11,4][g];for(let i=0;i<170;i++){let y=by+N4r(i+40)*bh;const x=bx+N4r(i)*bw;let c=['#1c1917','#a8a29e','#d6d3d1','#f5f5f4'][Math.floor(N4r(i+9)*4)];if(g===4){const band=Math.floor(N4r(i+41)*7);y=by+band*26+12+N4r(i+5)*11+Math.sin(x/24)*5;c=band%2?'#f5f5f4':'#1c1917'}const a=(N4r(i+2)-.5)*3.1*(1-align);N4el(x,y,len,len*.28,c,null,0,a)}}
  else for(let i=0;i<90;i++){const s=T<300?6:9+N4c((T-300)/500,0,1)*9,x=bx+(i%9)*21+N4r(i)*9,y=by+Math.floor(i/9)*19+N4r(i+3)*9;if(T<300)N4dot(x,y,s*.7,v.r===1?'#a8a29e':'#b45309');else{const pts=[];for(let j=0;j<6;j++){const a=j*1.047+N4r(i+j);pts.push([x+Math.cos(a)*s,y+Math.sin(a)*s])}N4poly(pts,v.r===1?['#f8fafc','#e2e8f0','#cbd5e1'][i%3]:['#fde68a','#fcd34d','#fef3c7'][i%3],'#78716c',1)}}
  cx.restore();cx.strokeStyle='#e2e8f0';cx.lineWidth=2;cx.beginPath();cx.roundRect(bx,by,bw,bh,14);cx.stroke();
  /* سهام الضغط */
  const al=8+v.P*2.2;Qarrow(370,by-al+8,370,by+8,'#f87171',4);Qarrow(370,by+bh+al-8,370,by+bh-8,'#f87171',4);QT(NM,370,by+bh+40,'#86efac',15);
  const GR=melt?'-':(v.r===0?[N4L('لم يتحول','none'),N4L('منخفضة','low'),N4L('منخفضة-متوسطة','low–medium'),N4L('متوسطة','medium'),N4L('عالية','high'),N4L('تماسّي','contact')][g]:T<300?N4L('لم يتحول','none'):N4L('متحول','metamorphosed'));
  N4P(472,42,154,N4L('القراءة','Reading'),[[N4L('الحرارة','Heat'),T+' °C'],[N4L('الضغط','Pressure'),v.P+' kbar'],[N4L('الدرجة','Grade'),GR,'#fde047']]);
  Qrr(472,134,154,96,10,'rgba(8,20,36,.8)','rgba(125,211,252,.25)');N4wrap(v.r===0?N4L('الضغط الموجّه يرتب المعادن الصفائحية عموديًا عليه فيظهر التورق','Directed pressure lines up flat minerals across it: foliation'):N4L('تعيد البلورات ترتيبها وتكبر دون تورق واضح','Crystals regrow larger with no clear foliation'),480,154,138,'#e2e8f0',10,16);
  return melt?N4L(`عند ${T} °C يبدأ الصخر بالانصهار، فلا يعد تحولًا بل بداية تكوّن صهارة.`,`At ${T} °C the rock starts melting: this is now magma formation, not metamorphism.`):N4L(`الناتج: ${NM}. (الحدود الحرارية تقريبية). التحول يحدث في الحالة الصلبة دون انصهار.`,`Result: ${NM}. (Temperature limits are approximate.) Metamorphism happens in the solid state.`)})};
