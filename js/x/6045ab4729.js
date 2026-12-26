window.__yqX["6045ab4729"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, st = window.__yqF3 = window.__yqF3 || { b: [], tl: T0, ph: 0 }, dt = Math.min(.05, Math.max(0, T0 - st.tl));
            st.tl = T0;
            const gen = v.m === 1, fr = (gen ? 1 : .5) * v.s, w = 2 * Math.PI * fr;
            st.ph += dt * w;
            const A0 = gen ? .01 : .002, Am = .12, x0 = .04, Rc = v.N * .02, RL = 10;
            const emfAt = ph => { if (gen)
                return v.N * v.B * A0 * w * Math.sin(ph); const x = Am * Math.sin(ph), vx = Am * w * Math.cos(ph), q = 1 + Math.pow(x / x0, 2); return v.N * 3 * v.B * A0 * x / (x0 * x0 * Math.pow(q, 2.5)) * vx; };
            let pk = 0;
            for (let i = 0; i < 72; i++)
                pk = Math.max(pk, Math.abs(emfAt(i / 72 * 2 * Math.PI)));
            const e = emfAt(st.ph), I = e / (Rc + RL), Vt = e - I * Rc;
            st.b.push(Vt);
            if (st.b.length > 240)
                st.b.shift();
            const RG = [.02, .05, .1, .2, .5, 1, 2, 5, 10, 20, 50, 100], rng = RG.find(r => r >= pk * 1.05) || 200, fmt = x => Math.abs(x) < 1 ? (x * 1000).toFixed(1) + ' mV' : x.toFixed(2) + ' V';
            h.bg(W, H);
            const LX = 130, RX = 540, TY = 70, BY = 272, CXc = 260;
            h.L([[CXc - 48, TY], [LX, TY], [LX, BY], [220, BY]]);
            h.L([[300, BY], [395, BY]]);
            h.L([[465, BY], [RX, BY], [RX, TY], [CXc + 48, TY]]);
            h.L([[LX, 205], [312, 205]], '#93c5fd', 3);
            h.L([[RX, 205], [358, 205]], '#93c5fd', 3);
            [[LX, 205], [RX, 205]].forEach(q => { cx.fillStyle = '#e2e8f0'; cx.beginPath(); cx.arc(q[0], q[1], 4.5, 0, 7); cx.fill(); });
            h.dots([[LX, TY], [LX, BY], [RX, BY], [RX, TY]], 14, st.ph * .35 * (e > 0 ? 1 : -1) * Math.min(1, Math.abs(I) * 3 + .1), '#38bdf8', 2.6);
            const loops = Math.min(26, Math.round(v.N / 40) + 4), lw = 70;
            if (!gen) {
                for (let i = 0; i < loops; i++) {
                    const dx = -lw / 2 + i * lw / (loops - 1);
                    cx.strokeStyle = i % 2 ? '#d97706' : '#f59e0b';
                    cx.lineWidth = 2.2;
                    cx.beginPath();
                    cx.ellipse(CXc + dx, TY, 9, 32, 0, 0, 7);
                    cx.stroke();
                }
                h.T(`ملف: ${v.N} لفة`, CXc, TY + 50, '#fcd34d', 11);
                const mx = CXc + Am * Math.sin(st.ph) * 1000 * 1.1;
                cx.fillStyle = '#ef4444';
                cx.fillRect(mx - 48, TY - 12, 48, 24);
                cx.fillStyle = '#3b82f6';
                cx.fillRect(mx, TY - 12, 48, 24);
                h.T('N', mx - 24, TY + 4, '#fff', 13);
                h.T('S', mx + 24, TY + 4, '#fff', 13);
                cx.strokeStyle = 'rgba(148,163,184,.4)';
                cx.lineWidth = 1;
                for (let k = 1; k <= 3; k++) {
                    cx.beginPath();
                    cx.ellipse(mx, TY, 60 + k * 14, 18 + k * 14, 0, -Math.PI / 2.2, Math.PI / 2.2);
                    cx.stroke();
                    cx.beginPath();
                    cx.ellipse(mx, TY, 60 + k * 14, 18 + k * 14, 0, Math.PI - Math.PI / 2.2, Math.PI + Math.PI / 2.2);
                    cx.stroke();
                }
            }
            else {
                cx.fillStyle = '#ef4444';
                cx.fillRect(CXc - 92, TY - 42, 26, 84);
                cx.fillStyle = '#3b82f6';
                cx.fillRect(CXc + 66, TY - 42, 26, 84);
                h.T('N', CXc - 79, TY + 4, '#fff', 14);
                h.T('S', CXc + 79, TY + 4, '#fff', 14);
                cx.strokeStyle = 'rgba(148,163,184,.4)';
                for (let k = -2; k <= 2; k++) {
                    cx.beginPath();
                    cx.moveTo(CXc - 64, TY + k * 14);
                    cx.lineTo(CXc + 64, TY + k * 14);
                    cx.stroke();
                    h.arrow(CXc + 10, TY + k * 14, 1, 0, 'rgba(148,163,184,.6)');
                }
                const wd = Math.abs(Math.cos(st.ph)) * 34, sg = Math.cos(st.ph) >= 0;
                cx.strokeStyle = '#f59e0b';
                cx.lineWidth = 3;
                cx.strokeRect(CXc - wd, TY - 28, 2 * wd, 56);
                cx.fillStyle = 'rgba(245,158,11,.15)';
                cx.fillRect(CXc - wd, TY - 28, 2 * wd, 56);
                h.T(`ملف مستطيل ${v.N} لفة`, CXc, TY + 50, '#fcd34d', 11);
                cx.fillStyle = '#94a3b8';
                cx.fillRect(CXc - 48, TY - 3, 8, 6);
                cx.fillRect(CXc + 40, TY - 3, 8, 6);
            }
            const ga = Math.max(-1, Math.min(1, Vt / rng)), dx = 335, dy = 205;
            cx.fillStyle = '#0b1f2e';
            cx.strokeStyle = '#e2e8f0';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.arc(dx, dy, 24, 0, 7);
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.arc(dx, dy, 22, 0, 7);
            cx.clip();
            for (let k = -5; k <= 5; k++) {
                const a = -Math.PI / 2 + k * .25;
                cx.strokeStyle = '#64748b';
                cx.beginPath();
                cx.moveTo(dx + 14 * Math.cos(a), dy + 14 * Math.sin(a));
                cx.lineTo(dx + 20 * Math.cos(a), dy + 20 * Math.sin(a));
                cx.stroke();
            }
            const na = -Math.PI / 2 + ga * 1.25;
            cx.strokeStyle = '#fb7185';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(dx, dy);
            cx.lineTo(dx + 18 * Math.cos(na), dy + 18 * Math.sin(na));
            cx.stroke();
            cx.restore();
            h.T('V', dx, dy + 38, '#93c5fd', 12);
            h.T(fmt(Vt), dx, dy - 34, '#93c5fd', 12);
            h.T(`المدى ±${rng} V`, dx, dy + 52, '#94a3b8', 9);
            h.meter(310, BY, 'A', null, '#34d399');
            h.T((Math.abs(I) < 1 ? (I * 1000).toFixed(1) + ' mA' : I.toFixed(2) + ' A'), 310, BY + 34, '#34d399', 11);
            h.lamp(430, BY, Math.min(1, I * I * RL / .6));
            h.T('مصباح R = 10 Ω', 430, BY + 34, '#fde68a', 10);
            const sx = 380, sy = 30, sw = 250, sh = 100;
            cx.fillStyle = '#071827';
            cx.fillRect(sx, sy, sw, sh);
            cx.strokeStyle = '#475569';
            cx.strokeRect(sx, sy, sw, sh);
            cx.strokeStyle = '#334155';
            cx.beginPath();
            cx.moveTo(sx, sy + sh / 2);
            cx.lineTo(sx + sw, sy + sh / 2);
            cx.stroke();
            cx.strokeStyle = '#facc15';
            cx.lineWidth = 1.6;
            cx.beginPath();
            st.b.forEach((q, i) => { const X = sx + i * sw / 240, Y = sy + sh / 2 - Math.max(-1, Math.min(1, q / rng)) * sh / 2 * .9; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); });
            cx.stroke();
            h.T('الجهد على الملف مع الزمن', sx + sw / 2, sy - 4, '#fde68a', 10);
            h.T(`ε = ${fmt(e)} · الجهد الطرفي V = ε − I·r = ${fmt(Vt)} · r = ${Rc.toFixed(1)} Ω`, W / 2, H - 3, '#f8fafc', 11);
            return `قانون فاراداي: ε = −N·ΔΦ/Δt حيث التدفق Φ = B·A·cosθ. ${gen ? 'في المولد يدور الملف في مجال منتظم فيتغير التدفق جيبيًا وتتولد قوة دافعة متناوبة ε = N·B·A·ω·sinωt قيمتها العظمى ' + fmt(pk) + '.' : 'عند اقتراب القطب N من الملف يزداد التدفق فيتولد تيار يعاكس هذا الزيادة (قانون لنز)، وعند الابتعاد ينعكس اتجاه التيار؛ والقيمة العظمى هنا ' + fmt(pk) + '.'} تزداد القوة الدافعة بزيادة عدد اللفات N=${v.N} (بالتناسب)، وبزيادة سرعة الحركة ${v.s}، وبزيادة شدة المجال B=${v.B} T. الدارة مغلقة: الملف مصدر بمقاومة داخلية r = ${Rc.toFixed(1)} Ω (تزداد بزيادة اللفات) موصول بمصباح 10 Ω وأميتر على التوالي، ومقياس الجهد (فولتميتر) موصول على التوازي بين طرفي الملف فيقرأ الجهد الطرفي V = ε − I·r، ويتغير مداه تلقائيًا للحصول على قراءة أدق.`;
        })};
