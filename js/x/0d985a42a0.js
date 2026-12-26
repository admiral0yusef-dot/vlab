window.__yqX["0d985a42a0"]=function(__e){return (function(v, t) {
            const h = YQH(cx), n = v.n, par = !!v.m, Vb = 6, Rl = 12, Rt = par ? Rl / n : Rl * n, I = Vb / Rt, Il = par ? Vb / Rl : I, b = Math.min(1, Il * Il * Rl / 3), L = 100, Tp = 96, Bt = 250, cy = 173;
            h.bg(W, H);
            if (!par) {
                const xs = [...Array(n)].map((_, i) => 190 + (i + .5) * (300 / n));
                let top = [[L, cy - 24], [L, Tp]];
                xs.forEach((x, i) => { top.push([x - 18, Tp]); h.L(top); top = [[x + 18, Tp]]; });
                top.push([540, Tp], [540, Bt], [342, Bt]);
                h.L(top);
                h.L([[298, Bt], [L, Bt], [L, cy + 24]]);
                xs.forEach(x => h.lamp(x, Tp, b));
                h.dots([[L, cy - 24], [L, Tp], [540, Tp], [540, Bt], [L, Bt], [L, cy + 24]].reverse(), 20, (t || performance.now() / 1000) * (.03 + I * .1), '#38bdf8', 3);
            }
            else {
                const xs = [...Array(n)].map((_, i) => 270 + i * 80), xe = xs[n - 1];
                h.L([[L, cy - 24], [L, Tp], [xe, Tp]]);
                h.L([[xe, Bt], [200, Bt]]);
                h.L([[142, Bt], [L, Bt], [L, cy + 24]]);
                xs.forEach(x => { h.L([[x, Tp], [x, cy - 18]]); h.L([[x, cy + 18], [x, Bt]]); h.lamp(x, cy, b); [[x, Tp], [x, Bt]].forEach(q => { cx.fillStyle = '#e2e8f0'; cx.beginPath(); cx.arc(q[0], q[1], 4, 0, 7); cx.fill(); }); });
                h.dots([[L, cy - 24], [L, Tp], [xe, Tp], [xe, Bt], [L, Bt], [L, cy + 24]].reverse(), 20, (t || performance.now() / 1000) * (.03 + I * .06), '#38bdf8', 3);
            }
            h.cell(L, cy, Vb);
            h.meter(par ? 171 : 320, Bt, 'A', I.toFixed(2) + ' A', '#34d399');
            h.T(`${par ? 'توصيل على التوازي' : 'توصيل على التوالي'} · عدد المصابيح = ${n} · R_total = ${Rt.toFixed(1)} Ω · I = ${I.toFixed(2)} A`, W / 2, H - 14, '#f8fafc', 13);
            return `${par ? 'في التوصيل على التوازي يتساوى الجهد على كل مصباح (6 V) فيبقى سطوعها عاليًا، ويزداد التيار الكلي بزيادة عدد المصابيح لأن المقاومة المكافئة تقل: 1/R = 1/R₁ + 1/R₂ + …' : 'في التوصيل على التوالي يمر التيار نفسه في كل المصابيح ويتوزع الجهد بينها، فيقل سطوع كل مصباح كلما زاد عددها، وتزداد المقاومة الكلية: R = R₁ + R₂ + …'} هنا R_total = ${Rt.toFixed(1)} Ω والتيار I = ${I.toFixed(2)} A (كل مصباح 12 Ω والبطارية 6 V). إذا احترق مصباح في التوالي ينقطع التيار عن الجميع، أما في التوازي فتبقى بقية المصابيح مضيئة.`;
        })};
