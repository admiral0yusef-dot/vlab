window.__yqX["15f5e0b52b"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, on = v.b === 1, E = on ? 1.1 - .012 * (10 - v.c) : 0, sp = on ? 1 : 0, hs = i => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
            h.bg(W, H);
            const bk = (x, col) => { cx.fillStyle = col; cx.fillRect(x + 3, 170, 164, 92); cx.strokeStyle = '#a5d8f5'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, 140); cx.lineTo(x + 4, 264); cx.lineTo(x + 166, 264); cx.lineTo(x + 170, 140); cx.stroke(); };
            bk(70, 'rgba(96,165,250,.42)');
            bk(400, 'rgba(52,211,153,.42)');
            const zh = 150 * (1 - .3 * v.t / 30 * sp), cw = 18 + 14 * v.t / 30 * sp;
            cx.fillStyle = '#cbd5e1';
            cx.fillRect(140, 262 - zh, 18, zh);
            cx.fillStyle = '#d97706';
            cx.fillRect(479 - cw / 2, 112, cw, 150);
            h.L([[149, 112], [149, 70], [290, 70]]);
            h.L([[338, 70], [479, 70], [479, 112]]);
            h.meter(314, 70, 'V', null, '#fde68a');
            h.T(E.toFixed(2) + ' V', 352, 60, '#fde68a', 13, 'left');
            const br = [[232, 185], [232, 130], [408, 130], [408, 185]];
            cx.save();
            cx.lineCap = 'round';
            cx.strokeStyle = '#475569';
            cx.lineWidth = 18;
            cx.beginPath();
            br.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]));
            cx.stroke();
            cx.strokeStyle = on ? '#94a3b8' : '#334155';
            cx.lineWidth = 12;
            cx.stroke();
            cx.restore();
            h.T(on ? 'الجسر الملحي (موصول)' : 'الجسر الملحي مفتوح: لا يمر تيار', 320, 112, on ? '#bbf7d0' : '#fca5a5', 11);
            if (on) {
                h.dots([[149, 112], [149, 70], [290, 70]], 5, T0 * .25, '#38bdf8', 3.4);
                h.dots([[338, 70], [479, 70], [479, 112]], 5, T0 * .25, '#38bdf8', 3.4);
                h.dots(br, 8, T0 * .12, '#f87171', 3.4);
                h.dots(br.slice().reverse(), 8, T0 * .12, '#93c5fd', 3.4);
            }
            const nI = 6 + v.c;
            for (let i = 0; i < nI; i++) {
                const ph = ((T0 * .14 * sp + hs(i)) % 1), y = 185 + hs(i + 30) * 66, zx = 160 + ph * 70;
                cx.fillStyle = '#f87171';
                cx.beginPath();
                cx.arc(on ? zx : 165 + hs(i) * 70, y, 6, 0, 7);
                cx.fill();
                h.T('2+', on ? zx : 165 + hs(i) * 70, y + 3.5, '#fff', 8);
                const cxp = 400 + (1 - ph) * 68, y2 = 185 + hs(i + 60) * 66;
                cx.fillStyle = '#38bdf8';
                cx.beginPath();
                cx.arc(on ? (470 - ph * 70) : 405 + hs(i + 9) * 60, y2, 6, 0, 7);
                cx.fill();
                h.T('2+', on ? (470 - ph * 70) : 405 + hs(i + 9) * 60, y2 + 3.5, '#04263a', 8);
            }
            h.T('المصعد (−): Zn', 149, 102, '#e2e8f0', 11);
            h.T('المهبط (+): Cu', 479, 102, '#e2e8f0', 11);
            h.T('ZnSO₄', 155, 282, '#bfdbfe', 12);
            h.T('CuSO₄', 485, 282, '#bbf7d0', 12);
            h.T('Zn → Zn²⁺ + 2e⁻ (أكسدة)', 155, 300, '#fca5a5', 11);
            h.T('Cu²⁺ + 2e⁻ → Cu (اختزال)', 485, 300, '#7dd3fc', 11);
            h.T('● إلكترونات  ● كاتيونات  ● أنيونات', 320, H - 8, '#94a3b8', 10);
            return `الخلية الجلفانية تحوّل الطاقة الكيميائية إلى كهربائية. عند المصعد (Zn) تحدث الأكسدة فتتحرر الإلكترونات وتنتقل عبر السلك إلى المهبط (Cu) حيث تُختزل أيونات Cu²⁺ فتترسب نحاسًا. يحافظ الجسر الملحي على تعادل الشحنة: تتحرك الأنيونات نحو المصعد والكاتيونات نحو المهبط. جهد الخلية القياسي ≈ 1.10 V، والمقروء الآن ${E.toFixed(2)} V. ${on ? 'الدارة مغلقة والتيار يمر.' : 'الجسر مفتوح فتنقطع الدارة ولا يمر تيار.'}`;
        })};
