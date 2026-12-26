window.__yqX["2b85b7a7fc"]=function(__e){return (function(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, e = 1.602e-19, m = 9.109e-31, vx = Math.sqrt(2 * e * v.V * 1000 / m), Ef = v.E * 1000, Bf = v.B * 1e-3, l = .05, Ls = .15;
            h.bg(W, H, '#0b1220', '#070d18');
            const gx = 60, gw = 500, sx = gx + gw, pyc = 150, px = x => gx + x * (180 / l) * .0 + x / (l + Ls) * 0;
            const sc = 3000; // px per m أفقيًا للمنطقة
            let x = 0, y = 0, vxs = vx, vys = 0;
            const path = [[0, 0]], dt = l / vx / 160;
            for (let i = 0; i < 160; i++) {
                const ay = (e / m) * (Ef - vxs * Bf * 0) - (e / m) * (vxs * Bf);
                const ax = (e / m) * (vys * Bf);
                vxs += ax * dt;
                vys += ay * dt;
                x += vxs * dt;
                y += vys * dt;
                if (i % 8 == 0)
                    path.push([x, y]);
            }
            const slope = vys / vxs, yEnd = y, xEnd = x, yS = yEnd + slope * (l + Ls - xEnd), yE = (e * Ef / (m * vx * vx)) * l * (l / 2 + Ls), yB = (() => { if (Bf < 1e-9)
                return 0; const r = m * vx / (e * Bf), s = Math.min(.98, l / r), th = Math.asin(s); return -(r * (1 - Math.cos(th)) + Ls * Math.tan(th)); })();
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.fillStyle = 'rgba(120,170,220,.06)';
            cx.beginPath();
            cx.rect(gx, 70, gw, 160);
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#94a3b8';
            cx.fillRect(gx + 4, pyc - 14, 8, 28);
            h.T('المهبط', gx + 8, pyc + 30, '#cbd5e1', 10);
            cx.fillStyle = '#64748b';
            cx.fillRect(gx + 60, pyc - 20, 6, 40);
            cx.fillRect(gx + 60, pyc - 20, 6, 12);
            h.T('المصعد', gx + 63, pyc - 26, '#cbd5e1', 10);
            const px0 = gx + 150, pw = 120, pyT = pyc - 48, pyB = pyc + 48;
            cx.fillStyle = Ef > 0 ? '#ef4444' : '#475569';
            cx.fillRect(px0, pyT - 6, pw, 6);
            cx.fillStyle = Ef > 0 ? '#3b82f6' : '#475569';
            cx.fillRect(px0, pyB, pw, 6);
            if (Ef > 0) {
                h.T('+', px0 + pw / 2, pyT - 10, '#fca5a5', 14);
                h.T('−', px0 + pw / 2, pyB + 20, '#93c5fd', 16);
                for (let i = 0; i < 4; i++)
                    X.arrow(cx, px0 + 14 + i * 30, pyT + 6, px0 + 14 + i * 30, pyT + 30, 'rgba(253,186,116,.8)', 1.6);
            }
            if (Bf > 0)
                for (let i = 0; i < 4; i++)
                    for (let j = 0; j < 3; j++) {
                        h.T('⊗', px0 + 14 + i * 30, pyc - 26 + j * 26, 'rgba(167,139,250,.8)', 13);
                    }
            const vscale = Math.min(7500, Math.max(1, 1)), mapY = yy => pyc - yy * (100 / .06), mapX = xx => px0 + xx / l * pw;
            const pts = [[gx + 14, pyc], [gx + 66, pyc], [px0, pyc]];
            path.forEach(p => pts.push([mapX(p[0]), mapY(p[1])]));
            pts.push([sx - 6, Math.max(80, Math.min(220, mapY(yS)))]);
            cx.strokeStyle = 'rgba(134,239,172,.7)';
            cx.lineWidth = 2.4;
            cx.beginPath();
            pts.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]));
            cx.stroke();
            h.dots(pts, 10, T0 * .4, '#bef264', 3);
            cx.fillStyle = '#d1d5db';
            cx.fillRect(sx - 6, 76, 8, 148);
            const spy = Math.max(80, Math.min(220, mapY(yS)));
            cx.fillStyle = 'rgba(190,255,150,.95)';
            cx.shadowColor = '#bef264';
            cx.shadowBlur = 14;
            cx.beginPath();
            cx.arc(sx - 2, spy, 6, 0, 7);
            cx.fill();
            cx.shadowBlur = 0;
            h.T('الشاشة', sx - 2, 246, '#cbd5e1', 10);
            const bal = Ef > 0 && Bf > 0 && Math.abs(Ef / Bf - vx) / vx < .03;
            h.T(bal ? 'متوازن: eE = evB فلا انحراف ⟹ v = E/B' : Ef > 0 && Bf > 0 ? 'القوتان متعاكستان: الكهربائية للأعلى والمغناطيسية للأسفل' : '', (gx + sx) / 2, 258, '#fde68a', 11);
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(66, 292, 22, 0, 7);
            cx.globalAlpha = .25;
            cx.fill();
            cx.globalAlpha = 1;
            cx.strokeStyle = '#fde68a';
            cx.stroke();
            h.T('+', 66, 298, '#fde68a', 20);
            [[-10, -6], [8, -10], [12, 8], [-8, 10], [0, 0]].forEach(p => { cx.fillStyle = '#38bdf8'; cx.beginPath(); cx.arc(66 + p[0], 292 + p[1], 3.5, 0, 7); cx.fill(); });
            h.T('نموذج طومسون (كعكة البرقوق): كرة موجبة تتخللها إلكترونات', 270, 296, '#bff3ff', 10.5);
            h.T(`v = √(2eV/m) = ${(vx / 1e7).toFixed(2)}×10⁷ m/s`, 580, 40, '#fde68a', 11, 'right');
            h.T(`انحراف بالمجال الكهربائي فقط: ${(yE * 100).toFixed(1)} cm`, 580, 56, '#fdba74', 11, 'right');
            h.T(`انحراف بالمجال المغناطيسي فقط: ${(yB * 100).toFixed(1)} cm`, 580, 274, '#c4b5fd', 11, 'right');
            return `تجربة طومسون (1897): أنبوب أشعة مهبطية مفرغ تُسرَّع فيه الإلكترونات بجهد V فتكتسب سرعة v = √(2eV/m) = ${(vx / 1e7).toFixed(2)}×10⁷ m/s. المجال الكهربائي بين اللوحين يحرف الحزمة نحو اللوح الموجب (الأشعة سالبة الشحنة) بمقدار ${(yE * 100).toFixed(1)} cm، والمجال المغناطيسي يحرفها في الاتجاه المعاكس بمقدار ${(Math.abs(yB) * 100).toFixed(1)} cm. عند ضبط المجالين بحيث eE = evB لا تنحرف الحزمة فنحصل على السرعة v = E/B، ومنها حسب طومسون نسبة الشحنة إلى الكتلة e/m = 1.76×10¹¹ C/kg، وهي نفسها مهما كان الغاز أو مادة المهبط، فاستنتج أن الإلكترونات مكوّن مشترك في جميع الذرات. فاقترح نموذج «كعكة البرقوق»: ذرة كروية موجبة الشحنة تتوزع فيها إلكترونات سالبة. ثم نقض رذرفورد هذا النموذج.`;
        })};
