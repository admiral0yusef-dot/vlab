window.__yqX["11c1f6dd8d"]=function(__e){return (function(v, t) {
            const h = YQH, hh = YQH(cx), X = YQX, th = v.th * Math.PI / 180, Ax = v.A * Math.cos(th), Ay = v.A * Math.sin(th), u = 12, ox = 200, oy = 170, q = Ax >= 0 && Ay >= 0 ? 1 : Ax < 0 && Ay >= 0 ? 2 : Ax < 0 ? 3 : 4, QN = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع'];
            hh.bg(W, H);
            X.grid(cx, ox, oy, u, 16, 13);
            const hx = ox + Ax * u, hy = oy - Ay * u;
            if (Math.abs(Ax) > .01)
                X.arrow(cx, ox, oy, hx, oy, '#38bdf8', 3);
            if (Math.abs(Ay) > .01)
                X.arrow(cx, hx, oy, hx, hy, '#f472b6', 3);
            cx.strokeStyle = 'rgba(255,255,255,.3)';
            cx.setLineDash([3, 4]);
            cx.beginPath();
            cx.moveTo(hx, hy);
            cx.lineTo(hx, oy);
            cx.moveTo(hx, hy);
            cx.lineTo(ox, hy);
            cx.stroke();
            cx.setLineDash([]);
            X.arrow(cx, ox, oy, hx, hy, '#fbbf24', 3.6);
            cx.strokeStyle = '#fde68a';
            cx.lineWidth = 1.6;
            cx.beginPath();
            cx.arc(ox, oy, 26, 0, -th, true);
            cx.stroke();
            hh.T('θ = ' + v.th + '°', ox + 40, oy - (th > 0 && th < Math.PI ? 12 : -24) * (th > Math.PI ? -1 : 1), '#fde68a', 11);
            hh.T('A = ' + v.A, hx + (Ax >= 0 ? 14 : -14), hy + (Ay >= 0 ? -8 : 14), '#fbbf24', 12, Ax >= 0 ? 'left' : 'right');
            hh.T('Aₓ = ' + Ax.toFixed(2), (ox + hx) / 2, oy + (Ay >= 0 ? 26 : -12), '#7dd3fc', 11);
            hh.T('A_y = ' + Ay.toFixed(2), hx + (Ax >= 0 ? 44 : -44), (oy + hy) / 2, '#f9a8d4', 11);
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(440, 18, 192, 296);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(440, 18, 192, 296);
            hh.T('تحليل المتجه إلى مركّبتين', 536, 38, '#fde68a', 12);
            [['Aₓ = A cosθ', '#7dd3fc'], [`= ${v.A}×cos ${v.th}° = ${Ax.toFixed(2)}`, '#e2e8f0'], ['A_y = A sinθ', '#f9a8d4'], [`= ${v.A}×sin ${v.th}° = ${Ay.toFixed(2)}`, '#e2e8f0'], ['A = √(Aₓ² + A_y²)', '#fbbf24'], [`= √(${Ax.toFixed(2)}² + ${Ay.toFixed(2)}²) = ${Math.hypot(Ax, Ay).toFixed(2)}`, '#e2e8f0'], ['tanθ = A_y / Aₓ', `#fbbf24`], [`= ${Math.abs(Ax) < 1e-9 ? '∞' : (Ay / Ax).toFixed(2)}`, '#e2e8f0']].forEach((l, i) => hh.T(l[0], 536, 66 + i * 24, l[1], 11));
            hh.T(`الربع ${QN[q]}: Aₓ ${Ax >= 0 ? 'موجبة (+)' : 'سالبة (−)'} · A_y ${Ay >= 0 ? 'موجبة (+)' : 'سالبة (−)'}`, 536, 276, '#86efac', 10.5);
            hh.T(Math.abs(Ax) < 1e-9 ? 'المتجه على محور y' : Math.abs(Ay) < 1e-9 ? 'المتجه على محور x' : '', 536, 296, '#94a3b8', 10);
            return `يُحلَّل أي متجه A يصنع الزاوية θ مع محور x الموجب إلى مركّبتين متعامدتين: Aₓ = A cosθ (على محور x) وA_y = A sinθ (على محور y). تتغير إشارة المركّبتين حسب الربع الذي يقع فيه المتجه: الأول (+،+)، الثاني (−،+)، الثالث (−،−)، الرابع (+،−). هنا A = ${v.A} وθ = ${v.th}° (الربع ${QN[q]}) فتكون Aₓ = ${Ax.toFixed(2)} وA_y = ${Ay.toFixed(2)}، ويمكن استرجاع المقدار من A = √(Aₓ² + A_y²) والاتجاه من tanθ = A_y/Aₓ مع مراعاة الربع.`;
        })};
