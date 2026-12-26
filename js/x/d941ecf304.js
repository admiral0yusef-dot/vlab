window.__yqX["d941ecf304"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, s = v.s, ci = .9, diff = ci - s, hs = i => { const q = Math.sin(i * 31.7 + 2.3) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H, '#0d1f3a', '#07101f');
            const vol = Math.max(.55, Math.min(1.25, 1 + diff * .28)), r = 52 * vol, cxl = 160, cyl = 165, lysis = s < .2;
            cx.fillStyle = `rgba(125,211,252,${.1 + Math.min(.2, s * .06)})`;
            cx.fillRect(20, 70, 280, 200);
            cx.strokeStyle = '#38bdf8';
            cx.strokeRect(20, 70, 280, 200);
            h.T(`محلول الملح الخارجي ${s.toFixed(1)}%`, 160, 62, '#7dd3fc', 12);
            const g = cx.createRadialGradient(cxl - 10, cyl - 10, 5, cxl, cyl, r);
            g.addColorStop(0, '#fca5a5');
            g.addColorStop(1, '#b91c1c');
            cx.fillStyle = g;
            cx.strokeStyle = lysis ? '#fde68a' : '#fecaca';
            cx.lineWidth = lysis ? 1.5 : 3;
            cx.setLineDash(lysis ? [5, 4] : []);
            cx.beginPath();
            if (s > 1.6) {
                for (let a = 0; a <= 6.28; a += .1) {
                    const rr = r * (1 + .1 * Math.sin(a * 9));
                    cx.lineTo(cxl + rr * Math.cos(a), cyl + rr * Math.sin(a));
                }
            }
            else
                cx.arc(cxl, cyl, r, 0, 7);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.setLineDash([]);
            for (let i = 0; i < 26; i++) {
                const out = hs(i) < .5, a = hs(i + 3) * 6.28, rr = out ? r + 10 + hs(i + 6) * (120 - r * .5) : hs(i + 8) * (r - 8);
                cx.fillStyle = out ? '#f8fafc' : '#fde68a';
                cx.beginPath();
                cx.arc(cxl + rr * Math.cos(a), cyl + rr * Math.sin(a), 2.2, 0, 7);
                cx.fill();
            }
            const nw = Math.min(10, Math.round(Math.abs(diff) * 7));
            for (let i = 0; i < nw; i++) {
                const a = i * 6.28 / Math.max(nw, 1), ph = (T0 * .9 + i * .31) % 1, d = diff > 0 ? 1 - ph : ph, rr = r + 34 * d;
                cx.fillStyle = '#38bdf8';
                cx.beginPath();
                cx.arc(cxl + rr * Math.cos(a), cyl + rr * Math.sin(a), 3.6, 0, 7);
                cx.fill();
                h.arrow(cxl + (r + 16) * Math.cos(a), cyl + (r + 16) * Math.sin(a), (diff > 0 ? -1 : 1) * Math.cos(a), (diff > 0 ? -1 : 1) * Math.sin(a), '#38bdf8');
            }
            h.T(Math.abs(diff) < .05 ? 'محلول متساوي التوتر: لا صافي حركة للماء' : diff > 0 ? 'الخارج مخفّف (ناقص التوتر): يدخل الماء فتنتفخ' + (lysis ? ' وتنفجر' : '') : 'الخارج مركّز (زائد التوتر): يخرج الماء فتنكمش', 160, 292, diff > 0 ? '#7dd3fc' : '#fca5a5', 12);
            const pi = (c) => c * 10 / 58.5 * 2 * .0821 * 310, pin = pi(ci), pout = pi(s);
            h.T(`الضغط الأسموزي: داخل الخلية ≈ ${pin.toFixed(1)} atm · خارجها ≈ ${pout.toFixed(1)} atm`, 160, 310, '#fde68a', 11);
            const ux = 380, PA = v.P, pisw = 27, net = pisw - PA;
            h.T('الأسموزية المعاكسة (تحلية)', 500, 62, '#bff3ff', 12);
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 3;
            cx.strokeRect(ux, 90, 230, 170);
            cx.fillStyle = 'rgba(30,64,175,.4)';
            const lvL = 170 - (net < 0 ? (PA - pisw) * .9 : -net * .5) * .3 + 0, lvR = 170 + (net < 0 ? (PA - pisw) * .9 : -net * .5) * .3;
            cx.fillRect(ux + 3, Math.max(100, Math.min(240, lvL)), 107, 260 - Math.max(100, Math.min(240, lvL)));
            cx.fillStyle = 'rgba(56,189,248,.45)';
            cx.fillRect(ux + 120, Math.max(100, Math.min(240, lvR)), 107, 260 - Math.max(100, Math.min(240, lvR)));
            cx.strokeStyle = '#fde68a';
            cx.setLineDash([4, 3]);
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(ux + 115, 100);
            cx.lineTo(ux + 115, 260);
            cx.stroke();
            cx.setLineDash([]);
            h.T('غشاء شبه منفذ', ux + 115, 84, '#fde68a', 10);
            h.T('ماء البحر 3.5%', ux + 56, 246, '#bfdbfe', 11);
            h.T('ماء عذب', ux + 172, 246, '#bae6fd', 11);
            {
                const pyL = Math.max(96, Math.min(240, lvL)) - 12;
                cx.fillStyle = '#94a3b8';
                cx.fillRect(ux + 6, pyL, 101, 8);
                cx.strokeStyle = '#94a3b8';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(ux + 56, pyL);
                cx.lineTo(ux + 56, 76);
                cx.stroke();
                h.T('مكبس: ' + PA + ' atm', ux + 56, 72, '#e2e8f0', 10);
            }
            const flow = net > 0 ? 'يتجه الماء العذب نحو ماء البحر (أسموزية طبيعية)' : 'الماء يعبر من ماء البحر إلى العذب: تحلية!';
            h.T(flow, 500, 282, net > 0 ? '#fca5a5' : '#86efac', 11);
            for (let i = 0; i < 5; i++) {
                const y = 130 + i * 22, ph = (T0 * .8 + i * .2) % 1, dir = net < 0 ? 1 : -1, x = ux + 115 - dir * (-35 + ph * 70) * -1;
                if (Math.abs(net) > 1) {
                    cx.fillStyle = '#38bdf8';
                    cx.beginPath();
                    cx.arc(ux + 115 + dir * (ph * 60 - 30), y, 3.4, 0, 7);
                    cx.fill();
                }
            }
            h.T(`الضغط الأسموزي لماء البحر ≈ ${pisw} atm`, 500, 306, '#fde68a', 10);
            return `الأسموزية انتشار الماء عبر غشاء شبه منفذ من المحلول الأقل تركيزًا إلى الأعلى تركيزًا. الخلايا الحمراء في ${s.toFixed(1)}% ملح: ${Math.abs(diff) < .05 ? 'متساوية التوتر فلا يتغير حجمها' : diff > 0 ? 'ناقصة التوتر فينتفخ حجمها وقد تنفجر (انحلال)' : 'زائدة التوتر فتنكمش وتتجعد'}. الضغط الأسموزي π = i·C·R·T هو الضغط اللازم لمنع دخول الماء (نحو 7.8 atm داخل الخلية). الأسموزية المعاكسة: إذا طُبّق على ماء البحر ضغط أكبر من ضغطه الأسموزي (≈ ${pisw} atm) انعكس اتجاه الماء فيعبر الماء النقي ويبقى الملح، وهذه هي تقنية تحلية المياه.`;
        })};
