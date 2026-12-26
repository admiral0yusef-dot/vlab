window.__yqX["151e0fe58b"]=function(__e){var Qsky=__e.Qsky,Qground=__e.Qground,Qgraph=__e.Qgraph,Qemo=__e.Qemo;var __f=(function(v,t){const k=[0,.09,.1,.08,.15][v.c],pop=Math.max(5,Math.round(100*Math.exp(-k*v.y)));Qsky(v.c==4?'#78716c':'#7dd3fc','#e0f2fe',190);Qground(190,v.c==1?'#d6b06b':v.c==4?'#3f3f46':'#65a30d','#3f6212');
  const trees=v.c==3?Math.max(1,8-v.y):v.c==4?Math.max(0,8-v.y*2):8;for(let i=0;i<trees;i++)Qemo(v.c==4&&i%2?'🔥':'🌳',60+i*55,170,40);if(v.c==2)for(let i=0;i<10;i++)Qemo('🛢️',100+i*40,250,16);
  for(let i=0;i<Math.round(pop/8);i++)Qemo('🦌',40+(i*47)%560,230+(i%3)*20,24);
  Qgraph(430,30,200,130,Array.from({length:11},(_,i)=>[i,100*Math.exp(-k*i)]),{xm:10,ym:100,dot:[v.y,pop],t:'حجم الجماعة',xl:'سنة'});
  return v.c?'التغيرات البيئية تؤثر في الكائنات الحية: بعد '+v.y+' سنوات انخفضت الجماعة إلى '+pop+'%.':'البيئة مستقرة والجماعة الحيوية ثابتة تقريبًا.'});return function(){Qemo=__e.Qemo;return __f.apply(this,arguments)}};
