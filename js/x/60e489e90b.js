window.__yqX["60e489e90b"]=function(__e){return (function(v, t) {
            const fr = Math.exp(-Math.pow((v.T - 37) / 9, 2)) * v.n / 100, tau = fr < .05 ? 1e9 : 20 / fr, gn = v.t / tau, N = v.N * Math.pow(2, gn), k = (t % 4) / 4, L = 60 + Math.min(k, .4) / .4 * 50, gap = k > .7 ? (k - .7) / .3 * 30 : 0;
            cx.fillStyle = '#84cc16';
            [[-1], [1]].forEach(q => { const x = 320 + (k > .7 ? q[0] * (L / 4 + gap / 2) : 0); if (k > .7 || q[0] < 0) {
                cx.beginPath();
                cx.roundRect(x - (k > .7 ? L / 4 : L / 2), 130, k > .7 ? L / 2 : L, 60, 28);
                cx.fill();
            } });
            if (k > .4 && k <= .7) {
                cx.fillStyle = '#365314';
                cx.fillRect(316, 130, 8, 60);
            }
            dot(320 - (k > .1 ? L / 4 : 0), 160, 8, '#fff');
            if (k > .1)
                dot(320 + L / 4, 160, 8, '#fff');
            return `زمن الجيل ≈ ${tau > 1e8 ? 'لا نمو' : tau.toFixed(0) + ' دقيقة'} · عدد الأجيال n = ${gn.toFixed(1)} · N = N₀×2ⁿ = ${N < 1e6 ? N.toFixed(0) : N.toExponential(2)}`;
        })};
