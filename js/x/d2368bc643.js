window.__yqX["d2368bc643"]=function(__e){var Qsky=__e.Qsky,Qground=__e.Qground,N4L=__e.N4L,Qrr=__e.Qrr,QT=__e.QT,Qbar=__e.Qbar,Qpanel=__e.Qpanel,N4EN=__e.N4EN,Qarrow=__e.Qarrow,N4wrap=__e.N4wrap,Qemo=__e.Qemo;var __f=(function(v,t){Qsky('#a5f3fc','#ecfeff',150);Qground(150,'#86efac','#166534');
  const n=v.w+v.f+v.a+v.s,hp=v.a?n/4:0;
  const NE=[['💧',N4L('ماء','Water'),v.w],['🍎',N4L('غذاء','Food'),v.f],['💨',N4L('هواء','Air'),v.a],['🏡',N4L('مأوى','Shelter'),v.s]];
  NE.forEach((q,i)=>{const x=40+i*76;Qrr(x-30,46,60,52,12,q[2]?'rgba(34,197,94,.85)':'rgba(100,116,139,.7)','#fff',2);Qemo(q[0],x,64,20);QT(q[1],x,90,'#fff',10.5)});
  Qemo('🐰',150,128+Math.sin(t*3)*hp*4,36);Qemo('🪴',230,128,30);
  Qbar(40,112,80,10,hp,hp>=1?'#22c55e':hp>.5?'#facc15':'#ef4444',N4L('الصحة','Health'));
  if(hp<1)QT(v.a?N4L('يضعف بلا حاجاته','It gets weak when a need is missing'):N4L('بلا هواء لا يعيش الكائن!','No air: it cannot live!'),190,148,'#7f1d1d',10.5);
  /* السلسلة الغذائية */
  const CH=[['🌿',N4L('عشب','Grass')],['🦗',N4L('جرادة','Grasshopper')],['🐸',N4L('ضفدع','Frog')],['🐍',N4L('أفعى','Snake')],['🦅',N4L('صقر','Hawk')]];
  Qpanel(14,176,612,132,N4L('السلسلة الغذائية: من يأكل من؟','Food chain: who eats whom?'));
  const cnt=[1,1,1,1,1];if(v.x>0){const k=v.x-1;cnt[k]=0;for(let j=k+1;j<5;j++)cnt[j]=Math.max(.15,cnt[j-1]*.45);if(k>0)cnt[k-1]=1.6}
  CH.forEach((q,i)=>{const x=N4EN?70+i*125:570-i*125,y=238;const gone=v.x===i+1;cx.globalAlpha=gone?.25:1;Qemo(q[0],x,y-6+(gone?0:Math.sin(t*2+i)*2),32);cx.globalAlpha=1;QT(q[1],x,y+28,gone?'#94a3b8':'#e2e8f0',11);
   Qbar(x-34,y+38,68,7,Math.min(1,cnt[i]/1.6),cnt[i]>=1?'#22c55e':'#ef4444');if(gone){cx.strokeStyle='#ef4444';cx.lineWidth=4;cx.beginPath();cx.moveTo(x-20,y-26);cx.lineTo(x+20,y+14);cx.moveTo(x+20,y-26);cx.lineTo(x-20,y+14);cx.stroke()}
   if(i<4){const x2=N4EN?x+125:x-125;Qarrow(x+(N4EN?24:-24),y-6,x2+(N4EN?-24:24),y-6,'#fde047',2.5)}});
  Qpanel(330,40,296,124,N4L('ماذا يحدث؟','What happens?'));
  const msg=v.x===0?N4L('السلسلة متوازنة: النبات يصنع غذاءه ثم آكلات النبات ثم آكلات اللحوم.','The chain is balanced: the plant makes its food, then plant-eaters, then meat-eaters.'):v.x===1?N4L('بلا عشب لا تجد الجرادة غذاءها فتقل، ثم تقل كل الحيوانات بعدها.','With no grass the grasshoppers starve, then every animal after them decreases.'):N4L('أزلت ','You removed the ')+CH[v.x-1][1]+N4L(': يقل من يأكله، ويزداد ما كان يأكله.',': whoever eats it decreases and what it ate increases.');
  N4wrap(msg,342,72,272,'#fde68a',11);
  return N4L(`حاجات الكائن المتوفرة: ${n} من 4. ${msg} السلسلة: عشب ← جرادة ← ضفدع ← أفعى ← صقر.`,`Needs given: ${n} of 4. ${msg} Chain: grass → grasshopper → frog → snake → hawk.`)});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
