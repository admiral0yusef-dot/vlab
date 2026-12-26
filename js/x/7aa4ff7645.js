window.__yqX["7aa4ff7645"]=function(__e){var drawBase=__e.drawBase,beaker=__e.beaker,text=__e.text;return (function(v, t) { const bp = 1730.63 / (8.07131 - Math.log10(v.p * 7.50062)) - 233.426; drawBase('درجة الغليان والضغط الجوي', 'الغليان يحدث عندما يساوي ضغط البخار الضغط الخارجي'); beaker(180, 100, 190, 145, .68, '#38bdf8', 'ماء'); cx.fillStyle = '#64748b'; cx.fillRect(220, 250, 110, 12); cx.fillStyle = '#f97316'; cx.globalAlpha = .25 + v.h * .06; cx.beginPath(); cx.ellipse(275, 250, 45, 14, 0, 0, Math.PI * 2); cx.fill(); cx.globalAlpha = 1; for (let i = 0; i < Math.min(30, v.h * 3); i++) {
            const x = 210 + (i * 29) % 130, y = 115 + (i * 37 + t * 20) % 125;
            cx.beginPath();
            cx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
            cx.strokeStyle = '#e0f2fe';
            cx.stroke();
        } text(`P = ${v.p} kPa`, 480, 115, '#c4b5fd', 16); text(`درجة الغليان التقريبية ${bp.toFixed(1)}°س`, 480, 150, '#fde68a', 15); text(v.p < 80 ? 'ضغط منخفض → غليان أبكر' : 'ضغط أعلى → درجة غليان أعلى', 480, 185, '#e0f2fe', 12); return `عند ضغط ${v.p} kPa، درجة غليان الماء المقدرة بالنموذج ${bp.toFixed(1)}°س. انخفاض الضغط الجوي يخفض درجة الغليان، وارتفاعه يرفعها. الحساب بمعادلة أنطوان لبخار الماء.`; })};
