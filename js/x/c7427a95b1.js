window.__yqX["c7427a95b1"]=function(__e){return (function(v, t) {
            const a = v.a * Math.PI / 180, g = v.g, vy = v.v * Math.sin(a), vx = v.v * Math.cos(a), T = (vy + Math.sqrt(vy * vy + 2 * g * v.h)) / g, Rg = vx * T, hm = v.h + vy * vy / (2 * g), sc = Math.min(4, 560 / Math.max(Rg, 1), 215 / Math.max(hm, 1)), X = m => 40 + m * sc, Y = m => 290 - m * sc, st = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(s => s * sc >= 45) || 500;
            cx.strokeStyle = '#ffffff22';
            cx.fillStyle = '#94a3b8';
            cx.font = '11px Cairo';
            for (let m = 0; m <= 600 / sc; m += st) {
                cx.beginPath();
                cx.moveTo(X(m), 60);
                cx.lineTo(X(m), 296);
                cx.stroke();
                cx.fillText(m + 'م', X(m) - 8, 309);
            }
            cx.fillStyle = '#14532d';
            cx.fillRect(0, 290, 640, 30);
            cx.fillStyle = '#78716c';
            cx.fillRect(18, Y(v.h), 24, v.h * sc + 2);
            cx.setLineDash([6, 5]);
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 2.5;
            cx.beginPath();
            for (let s = 0; s <= T; s += T / 80) {
                const x = X(vx * s), y = Y(v.h + vy * s - .5 * g * s * s);
                s ? cx.lineTo(x, y) : cx.moveTo(x, y);
            }
            cx.stroke();
            cx.setLineDash([]);
            cx.lineWidth = 1;
            dot(X(Rg), 290, 6, '#f87171');
            T_(Rg.toFixed(1) + ' م', Math.max(10, X(Rg) - 20), 280, '#fca5a5');
            const tp = vy / g;
            cx.strokeStyle = '#fbbf2488';
            cx.setLineDash([3, 4]);
            cx.beginPath();
            cx.moveTo(X(vx * tp), Y(hm));
            cx.lineTo(X(vx * tp), 290);
            cx.stroke();
            cx.setLineDash([]);
            T_('أقصى ارتفاع ' + hm.toFixed(1) + ' م', X(vx * tp) + 6, Math.min(Y(hm) - 6, 262), '#fde68a');
            const s = t % (T + .8), q = Math.min(s, T);
            dot(X(vx * q), Y(v.h + vy * q - .5 * g * q * q), 8, '#fbbf24');
            return `المدى الأفقي = ${Rg.toFixed(1)} م · أقصى ارتفاع = ${hm.toFixed(1)} م · زمن التحليق = ${T.toFixed(2)} ث · المقياس ثابت فتتغيّر المسافة مع الزاوية والسرعة`;
        })};
