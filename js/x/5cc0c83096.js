window.__yqX["5cc0c83096"]=function(__e){return (function(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, Z = v.Z | 0, N = v.N | 0, ch = v.ch | 0, E = Math.max(0, Z - ch), A = Z + N, NM = ['', 'هيدروجين', 'هيليوم', 'ليثيوم', 'بيريليوم', 'بورون', 'كربون', 'نيتروجين', 'أكسجين', 'فلور', 'نيون', 'صوديوم', 'مغنيسيوم', 'ألمنيوم', 'سيليكون', 'فسفور', 'كبريت', 'كلور', 'أرغون', 'بوتاسيوم', 'كالسيوم'], SY = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'], CN = [0, 0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20], SUP = { '1': '⁺', '2': '²⁺', '3': '³⁺', '-1': '⁻', '-2': '²⁻', '-3': '³⁻', '0': '' };
            h.bg(W, H, '#0b1424', '#070d19');
            const cxo = 170, cyo = 165, sh = [];
            let r = E;
            [2, 8, 8, 2].forEach(k => { const m = Math.min(r, k); if (m > 0)
                sh.push(m); r -= m; });
            const R0 = [40, 72, 104, 132];
            sh.forEach((m, i) => { cx.strokeStyle = 'rgba(125,211,252,.3)'; cx.setLineDash([4, 5]); cx.beginPath(); cx.arc(cxo, cyo, R0[i], 0, 7); cx.stroke(); cx.setLineDash([]); for (let j = 0; j < m; j++) {
                const a = T0 * (1.4 - i * .28) + j * 6.2832 / m + i;
                X.sphere(cx, cxo + R0[i] * Math.cos(a), cyo + R0[i] * Math.sin(a), 5.5, '#38bdf8', '−');
            } });
            const tot = Z + N, seq = [];
            for (let i = 0, p = 0, n = 0; i < tot; i++) {
                if ((i % 2 == 0 && p < Z) || n >= N) {
                    seq.push('p');
                    p++;
                }
                else {
                    seq.push('n');
                    n++;
                }
            }
            const nr = Math.max(8, 4.6 * Math.sqrt(tot) + 6);
            cx.fillStyle = 'rgba(248,113,113,.14)';
            cx.beginPath();
            cx.arc(cxo, cyo, nr + 5, 0, 7);
            cx.fill();
            seq.forEach((k, i) => { const a = i * 2.39996, rr = 4.7 * Math.sqrt(i + .5); X.sphere(cx, cxo + rr * Math.cos(a), cyo + rr * Math.sin(a), 5.4, k === 'p' ? '#ef4444' : '#94a3b8', k === 'p' ? '+' : ''); });
            h.T('النواة: بروتونات (+) ونيوترونات', cxo, cyo + nr + 22, '#cbd5e1', 10);
            const rx = 360;
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(rx, 18, 272, 300);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(rx, 18, 272, 300);
            cx.fillStyle = '#fde68a';
            cx.font = '800 56px Cairo';
            cx.textAlign = 'center';
            cx.direction = 'ltr';
            cx.fillText(SY[Z] + (SUP[String(ch)] || ''), rx + 150, 92);
            cx.font = '800 18px Cairo';
            cx.textAlign = 'right';
            cx.fillStyle = '#fca5a5';
            cx.fillText(String(A), rx + 70, 52);
            cx.fillStyle = '#86efac';
            cx.fillText(String(Z), rx + 70, 88);
            h.T(`${NM[Z]}${ch ? (ch > 0 ? ' (أيون موجب)' : ' (أيون سالب)') : ' (ذرة متعادلة)'}`, rx + 136, 118, '#e2e8f0', 13);
            h.T(`النظير: ${NM[Z]}-${A}${N === CN[Z] ? ' (الأشيع)' : ' (نظير نادر)'}`, rx + 136, 138, '#bff3ff', 11);
            [['البروتونات (p⁺)', Z, '#fca5a5', 'كتلة 1.673×10⁻²⁷ kg · شحنة +1'], ['النيوترونات (n⁰)', N, '#cbd5e1', 'كتلة 1.675×10⁻²⁷ kg · شحنة 0'], ['الإلكترونات (e⁻)', E, '#7dd3fc', 'كتلة 9.11×10⁻³¹ kg · شحنة −1']].forEach((l, i) => { const y = 168 + i * 44; h.T(l[0], rx + 262, y, l[2], 12, 'right'); h.T(String(l[1]), rx + 22, y + 2, '#fff', 20, 'left'); h.T(l[3], rx + 262, y + 17, '#94a3b8', 9, 'right'); });
            h.T(`العدد الكتلي A = Z + N = ${A}  ·  الشحنة = ${Z} − ${E} = ${ch > 0 ? '+' : ''}${ch}`, rx + 136, 306, '#fde68a', 11);
            h.T(`التوزيع الإلكتروني: ${sh.join(' , ') || '—'}`, rx + 136, 280, '#86efac', 10);
            return `مكونات الذرة: النواة تحوي البروتونات (+1، كتلتها ≈ 1 u) والنيوترونات (0، كتلتها ≈ 1 u)، وتدور حولها الإلكترونات (−1، كتلتها أقل بنحو 1836 مرة) في مستويات طاقة. العدد الذري Z = عدد البروتونات يحدد العنصر (هنا ${NM[Z]} Z=${Z})، والعدد الكتلي A = البروتونات + النيوترونات = ${A}. في الذرة المتعادلة عدد الإلكترونات = عدد البروتونات؛ وعند فقد إلكترونات تصبح أيونًا موجبًا، وعند اكتسابها أيونًا سالبًا: الإلكترونات الآن ${E} والشحنة ${ch > 0 ? '+' : ''}${ch}. النظائر ذرات للعنصر نفسه تختلف في عدد النيوترونات (مثل ${NM[Z]}-${A}).`;
        })};
