window.__yqX["b749313ffc"]=function(__e){var H=__e.H,BANK=__e.BANK,pv=__e.pv,fit=__e.fit,M=__e.M,L=__e.L,f2=__e.f2,init=__e.init,advance=__e.advance,draw=__e.draw,QT=__e.QT;return (function(v,t){
   H.bank(cur[0]+"|"+cur[2],BANK);
   var P=pv(v),F=fit(P),h=M.hist[M.hist.length-1]||{q:P.p0/100};
   var res=L('الانتخاب الطبيعي: الأفراد الأنسب للبيئة (المموّهون) يعيشون ويتكاثرون أكثر، فتزداد نسبة أليلاتهم جيلًا بعد جيل. هنا الأليل D (فرو داكن، سائد) والأليل d (فرو أبيض، متنحٍّ). في '+(P.env===0?'تربة داكنة':'أرض ثلجية')+' تبلغ لياقة الداكن '+f2(F.wD)+' ولياقة الأبيض '+f2(F.wd)+'، وتكرار الأليل D الآن q = '+f2(h.q)+'. تتغير q بالانتخاب (q′ = q·w/w̄) وبالانحراف الوراثي العشوائي وبالطفرة، ويقارن الرسم القيم المقيسة بالتوقع النظري.',
    'Natural selection: individuals better matched to the environment (camouflaged) survive and reproduce more, so the frequency of their alleles rises over generations. Here allele D gives dark fur (dominant) and d white fur (recessive). On '+(P.env===0?'dark soil':'snow')+' dark fitness is '+f2(F.wD)+' and white fitness '+f2(F.wd)+'; the frequency of D is now q = '+f2(h.q)+'. q changes by selection (q′ = q·w/w̄), random genetic drift and mutation; the graph compares measured values with the theoretical expectation.');
   try{
    var now=typeof t==='number'?t:performance.now()/1000,dt=M.last==null||document.hidden?0:Math.min(.1,Math.max(0,now-M.last));
    M.last=now;if(M.paused){dt=0;if(M.step){M.skip=1;dt=.001;M.step=0}}
    var key=String(P.p0);
    if(!M.rab.length||key!==M.key){M.key=key;init(P)}
    if(dt>0)advance(P,dt);else if(M.skip){advance(P,.001)}
    draw(P);
   }catch(e){console.warn('JavaLab natural selection',e);cx.fillStyle='#0b2d4a';cx.fillRect(0,0,640,320);QT('q′ = q·w / w̄',320,160,'#fff',16)}
   return res})};
