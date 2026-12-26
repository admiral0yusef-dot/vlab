window.__yqX["0fc25c6424"]=function(__e){return (function(v, t) {
            const h = YQH(cx), g = 9.8e-3, t1 = v.m1 * v.d1, t2 = v.m2 * v.d2, net = t1 - t2, tgt = Math.max(-.32, Math.min(.32, net / Math.max(t1, t2) * .6)), st = window.__yqLv = window.__yqLv || { a: 0, tl: t || 0 };
            const dt = Math.min(.05, Math.max(0, (t || 0) - st.tl));
            st.tl = t || 0;
            st.a += (tgt - st.a) * Math.min(1, dt * 3);
            const a = st.a, CX = 320, CY = 165, pc = 3.4;
            h.bg(W, H);
            cx.fillStyle = '#475569';
            cx.beginPath();
            cx.moveTo(CX, CY);
            cx.lineTo(CX - 34, CY + 90);
            cx.lineTo(CX + 34, CY + 90);
            cx.closePath();
            cx.fill();
            cx.fillStyle = '#334155';
            cx.fillRect(CX - 120, CY + 88, 240, 8);
            cx.save();
            cx.translate(CX, CY);
            cx.rotate(a);
            cx.fillStyle = '#d6a35c';
            cx.fillRect(-55 * pc, -6, 110 * pc, 12);
            cx.strokeStyle = '#7c4a1d';
            cx.strokeRect(-55 * pc, -6, 110 * pc, 12);
            for (let d = -50; d <= 50; d += 10) {
                cx.fillStyle = '#78350f';
                cx.fillRect(d * pc - 1, -6, 2, d % 50 ? 7 : 12);
            }
            cx.restore();
            const wt = (side, d, m, col, lab) => { const u = side * d * pc, px = CX + u * Math.cos(a), py = CY + u * Math.sin(a), w = 14 + m / 12, hh = 12 + m / 14; cx.strokeStyle = '#cbd5e1'; cx.beginPath(); cx.moveTo(px, py + 6); cx.lineTo(px, py + 30); cx.stroke(); cx.fillStyle = col; cx.fillRect(px - w / 2, py + 30, w, hh); cx.strokeStyle = '#fff'; cx.strokeRect(px - w / 2, py + 30, w, hh); h.T(m + ' g', px, py + 30 + hh / 2 + 4, '#06202f', 11); const F = m * g; cx.strokeStyle = col; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(px, py + 30 + hh); cx.lineTo(px, py + 30 + hh + Math.min(40, F * 40)); cx.stroke(); h.arrow(px, py + 30 + hh + Math.min(40, F * 40), 0, 1, col); h.T(lab, px, py - 12, col, 12); };
            wt(1, v.d1, v.m1, '#fca5a5', 'القوة F₁');
            wt(-1, v.d2, v.m2, '#93c5fd', 'المقاومة F₂');
            h.T(`عزم القوة = F₁·d₁ = ${(v.m1 * g).toFixed(2)} × ${v.d1} = ${(t1 * g).toFixed(1)} N·cm`, W - 14, 26, '#fca5a5', 12, 'right');
            h.T(`عزم المقاومة = F₂·d₂ = ${(v.m2 * g).toFixed(2)} × ${v.d2} = ${(t2 * g).toFixed(1)} N·cm`, W - 14, 46, '#93c5fd', 12, 'right');
            h.T(Math.abs(net) < 1e-6 ? '⚖ متزنة: F₁·d₁ = F₂·d₂' : net > 0 ? 'الرافعة تميل نحو جهة القوة (عزم القوة أكبر)' : 'الرافعة تميل نحو جهة المقاومة', W / 2, H - 30, '#fde68a', 13);
            h.T(`الفائدة الآلية MA = d₁/d₂ = ${(v.d1 / v.d2).toFixed(2)}`, W / 2, H - 10, '#86efac', 13);
            return `قانون الرافعة: تتزن عندما يتساوى عزم القوة مع عزم المقاومة: F₁ × d₁ = F₂ × d₂. هنا ${(t1 * g).toFixed(1)} N·cm مقابل ${(t2 * g).toFixed(1)} N·cm، فـ${Math.abs(net) < 1e-6 ? 'هي متزنة' : net > 0 ? 'تميل جهة القوة' : 'تميل جهة المقاومة'}. الفائدة الآلية = ذراع القوة ÷ ذراع المقاومة = ${(v.d1 / v.d2).toFixed(2)}: كلما طال ذراع القوة قلّت القوة اللازمة لرفع المقاومة، لكن المسافة التي تتحركها القوة تزداد (الشغل لا يُوفَّر).`;
        })};
