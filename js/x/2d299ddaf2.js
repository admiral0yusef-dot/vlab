window.__yqX["2d299ddaf2"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, x0 = 120, x1 = 470, yc = 165, glow = Math.max(0, 1 - v.P / 9) * Math.min(1, v.V / 8), k = v.B * .0016, yAt = x => yc + k * (x - x0) * (x - x0) * (v.B > 0 ? -1 : -1) * (-1) * (v.B > 0 ? 1 : 1) * (-1);
            h.bg(W, H, '#0b1c30', '#050c18');
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.fillStyle = 'rgba(120,170,220,.08)';
            cx.beginPath();
            cx.rect(80, 95, 430, 140);
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#94a3b8';
            cx.fillRect(100, 135, 14, 60);
            h.T('المهبط (−)', 107, 125, '#7dd3fc', 11);
            cx.fillRect(440, 120, 12, 90);
            h.T('المصعد (+)', 446, 112, '#fca5a5', 11);
            h.L([[40, 165], [100, 165]], '#93c5fd', 3);
            h.L([[452, 205], [452, 262], [40, 262], [40, 165]], '#fca5a5', 3);
            h.cell(40, 214, null);
            h.T(v.V + ' kV', 40, 260, '#fde68a', 12);
            const path = [];
            for (let i = 0; i <= 40; i++) {
                const x = x0 + (x1 - x0) * i / 40, y = yc + (v.B * .0011) * (x - x0) * (x - x0) * -1;
                path.push([x, y]);
            }
            cx.save();
            cx.lineWidth = 7 + glow * 8;
            cx.strokeStyle = `rgba(120,240,170,${.12 + .4 * glow})`;
            cx.lineCap = 'round';
            cx.beginPath();
            path.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]));
            cx.stroke();
            cx.restore();
            h.dots(path, Math.round(8 + v.V * 2 * (1 - v.P / 12)), T0 * (.1 + v.V * .03), '#bef264', 2.8);
            const ey = path[path.length - 1][1];
            cx.fillStyle = `rgba(190,255,150,${.25 + .6 * glow})`;
            cx.beginPath();
            cx.arc(505, Math.max(100, Math.min(230, ey)), 10, 0, 7);
            cx.fill();
            if (v.B != 0) {
                h.T('B ' + (v.B > 0 ? '⊗ (داخل الصفحة)' : '⊙ (خارج الصفحة)'), 300, 84, '#fde68a', 12);
            }
            h.T(v.P > 6 ? 'ضغط مرتفع: تصطدم الإلكترونات بالغاز فلا يظهر توهج واضح' : 'ضغط منخفض: تنطلق الأشعة المهبطية بحرية فيظهر التوهج', W / 2, H - 12, '#f8fafc', 12);
            return `الأشعة المهبطية: عند تطبيق جهد عالٍ بين مهبط ومصعد داخل أنبوب مفرغ تنطلق من المهبط حزمة إلكترونات. كلما قل الضغط ازداد وضوح التوهج لقلة تصادمات الإلكترونات مع جزيئات الغاز، وتتسارع الإلكترونات أكثر بزيادة الجهد. تنحرف الحزمة في مجال مغناطيسي (القوة F = qv×B) نحو اتجاه يدل على أن شحنتها سالبة، وهذا ما قاد طومسون لاكتشاف الإلكترون. الجهد ${v.V} kV والضغط ${v.P} (نسبي) والمجال B = ${v.B}.`;
        })};
