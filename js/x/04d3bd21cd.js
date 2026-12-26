window.__yqX["04d3bd21cd"]=function(__e){return (function(v, t) {
            const P = Math.min(v.L, v.C) / 100 * Math.exp(-Math.pow((v.T - 30) / 12, 2)) * 10, Rr = 1.2 * Math.pow(2, (v.T - 25) / 10), n = P - Rr;
            cx.fillStyle = '#16a34a';
            cx.beginPath();
            cx.ellipse(150, 150, 95, 60, 0, 0, 7);
            cx.fill();
            cx.fillStyle = '#fb923c';
            cx.beginPath();
            cx.ellipse(500, 150, 80, 45, 0, 0, 7);
            cx.fill();
            T_('بلاستيدة: ضوء+CO₂+H₂O → جلوكوز+O₂', 40, 250);
            T_('ميتوكوندريا: جلوكوز+O₂ → CO₂+H₂O+ATP', 330, 250);
            for (let i = 0; i < Math.ceil(P); i++) {
                const k = ((t * .5 + i * .13) % 1);
                dot(250 + k * 160, 150 - k * 30, 4, '#bef264');
            }
            for (let i = 0; i < Math.ceil(Rr); i++) {
                const k = ((t * .4 + i * .17) % 1);
                dot(420 - k * 160, 170, 4, '#fde68a');
            }
            return `البناء الضوئي ≈ ${P.toFixed(1)} · التنفس ≈ ${Rr.toFixed(1)} · الصافي ${n > 0 ? '+' : ''}${n.toFixed(1)} — ${n > 0 ? 'يطلق النبات O₂ ويخزّن غذاء' : 'يستهلك غذاءه المخزّن'}`;
        })};
