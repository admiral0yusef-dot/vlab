window.__yqX["75cbd2560f"]=function(__e){return (function(v, t) {
            const X = [{ e: 'N₂O₄ ⇌ 2NO₂', s: ['N₂O₄', 'NO₂'], nu: [-1, 2], n0: [1, 0], dH: 57, K0: .0059, T0: 298, Tr: 25, c: ['#d1d5db', '#b45309'] }, { e: 'N₂ + 3H₂ ⇌ 2NH₃', s: ['N₂', 'H₂', 'NH₃'], nu: [-1, -3, 2], n0: [1, 3, 0], dH: -92, K0: .5, T0: 673, Tr: 400, c: ['#60a5fa', '#f9a8d4', '#34d399'] }, { e: 'H₂ + I₂ ⇌ 2HI', s: ['H₂', 'I₂', 'HI'], nu: [-1, -1, 2], n0: [1, 1, 0], dH: -9.6, K0: 50, T0: 721, Tr: 448, c: ['#e2e8f0', '#a855f7', '#fb7185'] }][v.rx], Kf = T => X.K0 * Math.exp(-X.dH * 1000 / 8.314 * (1 / T - 1 / X.T0)), lnQ = (n, V) => n.reduce((a, x, i) => a + X.nu[i] * Math.log(Math.max(x, 1e-12) / V), 0), eq = (n, V, K) => { let lo = -1e9, hi = 1e9; n.forEach((x, i) => { if (X.nu[i] > 0)
                lo = Math.max(lo, -x / X.nu[i]);
            else
                hi = Math.min(hi, x / -X.nu[i]); }); lo += 1e-12; hi -= 1e-12; const lk = Math.log(K); for (let k = 0; k < 80; k++) {
                const m = (lo + hi) / 2;
                if (lnQ(n.map((x, i) => x + X.nu[i] * m), V) < lk)
                    lo = m;
                else
                    hi = m;
            } return (lo + hi) / 2; }, V0 = 10, nb = X.n0.map((x, i) => x + X.nu[i] * eq(X.n0, V0, Kf(X.Tr + 273.15))), T = X.Tr + v.dT + 273.15, K = Kf(T), V = V0 / v.P, n1 = nb.slice(), L = X.s.length - 1;
            n1[0] += v.aR;
            n1[L] += v.aP;
            const lq = lnQ(n1, V), lk = Math.log(K), sh = lq < lk - .02 ? 1 : lq > lk + .02 ? -1 : 0, n2 = n1.map((x, i) => x + X.nu[i] * eq(n1, V, K));
            const md = (a, m) => ((a % m) + m) % m, fr = Cl(V / V0, .12, 1), bt = 275, ht = 210 * fr, top = bt - ht;
            cx.fillStyle = `rgba(180,83,9,${v.rx == 0 ? Cl(n2[1] / V * .9, 0, .75) : 0})`;
            cx.fillRect(40, top, 250, ht);
            cx.strokeStyle = '#cbd5e1';
            cx.lineWidth = 3;
            cx.strokeRect(40, top, 250, ht);
            cx.fillStyle = '#94a3b8';
            cx.fillRect(36, top - 12, 258, 12);
            cx.fillRect(160, top - 48, 10, 38);
            n2.forEach((x, i) => { const cnt = Math.min(45, Math.round(x * 9)), sp = (1 + (T - 273) / 400) * 40, hh = Math.max(ht - 16, 10); for (let k = 0; k < cnt; k++)
                dot(50 + md((k * 53 + i * 17) * 7 + t * sp * (k % 2 ? 1 : -1) + 300 * Math.sin(k + i), 230), top + 8 + md((k * 37 + i * 29) * 5 + t * sp * .8 * (k % 3 ? 1 : -1), hh), 4.5, X.c[i]); });
            const th = Cl((T - 273) / 600, 0, 1) * 190;
            cx.strokeStyle = '#e2e8f0';
            cx.lineWidth = 2;
            cx.strokeRect(318, 80, 16, 200);
            cx.fillStyle = `hsl(${240 - th * 1.2},85%,55%)`;
            cx.fillRect(320, 278 - th, 12, th);
            T_(Math.round(T - 273) + '°س', 304, 72);
            const mx = Math.max(...n2.map(x => x / V), ...nb.map(x => x / V0), .01);
            X.s.forEach((s, i) => { const bx = 385 + i * 72, h2 = n2[i] / V / mx * 150, hb = nb[i] / V0 / mx * 150; cx.fillStyle = X.c[i]; cx.fillRect(bx, 275 - h2, 44, h2); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.setLineDash([4, 3]); cx.beginPath(); cx.moveTo(bx - 4, 275 - hb); cx.lineTo(bx + 48, 275 - hb); cx.stroke(); cx.setLineDash([]); T_(s, bx + 4, 295); T_((n2[i] / V).toFixed(2), bx + 2, 268 - h2); });
            T_('التركيز (M) — المنقط: قبل المؤثر', 330, 60, '#93c5fd');
            const fx = [v.aR > 0 && 'زيادة تركيز المتفاعل', v.aP > 0 && 'زيادة تركيز الناتج', v.P > 1 && 'زيادة الضغط', v.dT > 0 && 'رفع الحرارة', v.dT < 0 && 'خفض الحرارة'].filter(Boolean).join(' + ') || 'لا مؤثر (اتزان مرجعي)', dn = X.nu.reduce((a, b) => a + b, 0);
            return `${X.e} (ΔH ${X.dH > 0 ? '+' : ''}${X.dH} kJ — ${X.dH > 0 ? 'ماص' : 'طارد'}) · Kc = ${K < .01 || K > 1e4 ? K.toExponential(2) : K.toFixed(3)} · المؤثر: ${fx} · النتيجة: ${sh > 0 ? 'ينزاح الاتزان نحو النواتج (الأمام)' : sh < 0 ? 'ينزاح الاتزان نحو المتفاعلات (العكس)' : 'لا ينزاح الاتزان'} · Δn (مولات الغاز) = ${dn}${dn == 0 ? ' (الضغط لا يؤثر)' : ''}`;
        })};
