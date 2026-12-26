window.__yqX["c4a1aad2f2"]=function(__e){var N4dark=__e.N4dark,N4L=__e.N4L,Qrr=__e.Qrr,QT=__e.QT,Qarrow=__e.Qarrow,N4r=__e.N4r,N4dot=__e.N4dot,Qbar=__e.Qbar;return (function(v,t){N4dark();
  const D=[[['C₁₀H₂₂'],['C₈H₁₈','C₂H₄'],N4L('حرارة عالية وعامل مساعد','high heat, catalyst'),N4L('ألكان طويل ← ألكان أقصر + ألكين','long alkane → shorter alkane + alkene')],
   [['CH₂=CH₂','H₂'],['CH₃CH₃'],N4L('Ni أو Pt','Ni or Pt'),N4L('تنكسر الرابطة π ويضاف H₂ فيتكوّن ألكان','the π bond breaks, H₂ adds: an alkane')],
   [['CH₃CH₂CH₂Cl','KOH'],['CH₃CH=CH₂','KCl','H₂O'],N4L('KOH كحولي مركز + حرارة','conc. alcoholic KOH, heat'),N4L('تُحذف HCl من ذرتي كربون متجاورتين فيتكوّن ألكين','H and Cl are removed from adjacent carbons: an alkene')],
   [['CH₃CH₂OH'],['CH₂=CH₂','H₂O'],N4L('H₂SO₄ مركز + حرارة','conc. H₂SO₄, heat'),N4L('يُحذف جزيء ماء من الكحول فيتكوّن ألكين','water leaves the alcohol: an alkene')],
   [['CH₃CH=CH₂','HBr'],['CH₃CHBrCH₃'],N4L('درجة حرارة الغرفة','room temperature'),N4L('H تضاف إلى ذرة الكربون الأغنى بالهيدروجين','H adds to the carbon that already has more H atoms')],
   [['CH₃CH₂CH₂OH'],['CH₃CH₂CHO'],'PCC',N4L('الكحول الأولي يتأكسد إلى ألدهيد ويتوقف','a primary alcohol stops at the aldehyde')],
   [['CH₃CH₂CH₂OH'],['CH₃CH₂COOH'],'K₂Cr₂O₇ / H⁺',N4L('عامل مؤكسد قوي: يصل إلى الحمض الكربوكسيلي','a strong oxidising agent takes it further, to the acid')],
   [['CH₃COCH₃'],['CH₃CH(OH)CH₃'],'1) NaBH₄  2) H⁺',N4L('الكيتون يختزل إلى كحول ثانوي','a ketone reduces to a secondary alcohol')],
   [['CH₃CH₂COOH'],['CH₃CH₂CH₂OH'],'1) LiAlH₄  2) H⁺',N4L('عامل مختزل قوي يختزل الحمض إلى كحول أولي','a strong reducing agent turns the acid into a 1° alcohol')],
   [['CH₃MgBr','HCHO'],['CH₃CH₂OH'],N4L('إيثر ثم H₃O⁺','ether, then H₃O⁺'),N4L('مع الميثانال ينتج كحول أولي أطول بذرة كربون','with methanal: a 1° alcohol one carbon longer')],
   [['CH₃CH₂O⁻Na⁺','CH₃Cl'],['CH₃CH₂OCH₃','NaCl'],N4L('تسخين','warm'),N4L('أيون الألكوكسيد يحل محل الهالوجين فيتكوّن إيثر','alkoxide replaces the halogen: an ether')],
   [['CH₃COOH','CH₃CH₂OH'],['CH₃COOCH₂CH₃','H₂O'],N4L('H₂SO₄ + حرارة (منعكس)','H₂SO₄, heat (reversible)'),N4L('حمض + كحول ⇌ إستر + ماء','acid + alcohol ⇌ ester + water')]][v.r];
  const p=v.p/100,bond=D[0].length;
  const mol=(s,x,y,c,al)=>{cx.save();cx.globalAlpha=al;cx.font='700 14px Cairo,sans-serif';const w=cx.measureText(s).width+22;Qrr(x-w/2,y-18,w,36,18,c,'#fff',1.5);QT(s,x,y+5,'#fff',14);cx.restore()};
  Qrr(16,42,610,178,12,'rgba(8,20,36,.7)','rgba(125,211,252,.3)');
  D[0].forEach((s,i)=>{const n=D[0].length,y=130+(i-(n-1)/2)*56;mol(s,110+p*90+Math.sin(t*5+i)*(p>0&&p<1?3:0),y+Math.sin(t*2+i)*3,i?'#7c3aed':'#2563eb',1-Math.max(0,p-.35)/.65)});
  D[1].forEach((s,i)=>{const n=D[1].length,y=130+(i-(n-1)/2)*52;mol(s,520-(1-p)*70+Math.sin(t*4+i*2)*(p<1&&p>0?3:0),y+Math.sin(t*2+i+2)*3,i?'#475569':'#16a34a',Math.max(.08,(p-.3)/.7))});
  Qarrow(268,130,392,130,'#fde047',4);if(v.r===11)Qarrow(392,146,268,146,'#fde047',2);QT(D[2],330,112,'#fde68a',11);
  if(p>0&&p<1)for(let i=0;i<22;i++){const a=i*2.4+t*3,q=Math.sin(p*Math.PI)*(20+N4r(i)*34);N4dot(330+Math.cos(a)*q,130+Math.sin(a)*q*.8,2.4,['#fde047','#f97316','#f8fafc'][i%3])}
  QT(N4L('المتفاعلات','Reactants'),110,62,'#93c5fd',11);QT(N4L('النواتج','Products'),520,62,'#86efac',11);
  Qbar(40,240,560,12,p,'#22c55e',N4L('تقدم التفاعل','Progress'),v.p+'%');
  Qrr(40,262,560,44,10,'rgba(8,20,36,.8)','rgba(125,211,252,.3)');QT(D[3],320,289,'#e2e8f0',12);
  const eq=D[0].join(' + ')+(v.r===11?' ⇌ ':' → ')+D[1].join(' + ');
  return N4L(`${eq} · الشروط: ${D[2]}. ${D[3]}.`,`${eq} · Conditions: ${D[2]}. ${D[3]}.`)})};
