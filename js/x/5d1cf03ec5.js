window.__yqX["5d1cf03ec5"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, Vb = v.Vb, fn = x => { const n = 2.5 - .1 * x, V = 25 + x; return Math.abs(n) < 1e-9 ? 7 : n > 0 ? -Math.log10(n / V) : 14 + Math.log10((-n) / V); }, pH = fn(Vb), mo = v.ind === 1;
            const col = mo ? (pH < 3.1 ? [220, 38, 38, .85] : pH < 4.4 ? [251, 146, 60, .85] : [250, 204, 21, .8]) : (pH < 8.2 ? [200, 230, 245, .25] : pH < 10 ? [236, 100, 170, Math.min(.9, .45 + (pH - 8.2) * .25)] : [217, 28, 128, .88]);
            const cn = mo ? (pH < 3.1 ? 'أحمر' : pH < 4.4 ? 'برتقالي' : 'أصفر') : (pH < 8.2 ? 'عديم اللون' : pH < 10 ? 'وردي فاتح' : 'وردي غامق (أرجواني)');
            const S0 = window.__yqT = window.__yqT || { last: Vb, t0: -9 };
            if (Math.abs(Vb - S0.last) > .04) {
                S0.t0 = T0;
                S0.last = Vb;
            }
            h.bg(W, H);
            const bx = 105, y0 = 50, y1 = 178, yl = y0 + Vb / 50 * (y1 - y0);
            cx.fillStyle = 'rgba(160,200,255,.35)';
            cx.fillRect(bx - 10, yl, 20, 184 - yl);
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 2.2;
            cx.strokeRect(bx - 11, 42, 22, 142);
            for (let m = 0; m <= 50; m += 5) {
                const y = y0 + m / 50 * (y1 - y0);
                cx.strokeStyle = '#9fb8cc';
                cx.lineWidth = 1;
                cx.beginPath();
                cx.moveTo(bx - 11, y);
                cx.lineTo(bx - (m % 10 ? 5 : 1), y);
                cx.stroke();
                if (m % 10 == 0)
                    h.T(String(m), bx - 16, y + 4, '#9fb8cc', 9, 'right');
            }
            cx.fillStyle = '#64748b';
            cx.fillRect(bx - 9, 186, 18, 8);
            cx.fillStyle = '#f59e0b';
            cx.fillRect(bx + 9, 188, 16, 4);
            h.L([[bx, 194], [bx, 205]], '#cfe8ff', 3);
            h.T('NaOH 0.1 M', bx + 22, 70, '#93c5fd', 11, 'left');
            h.T('سحاحة', bx + 22, 86, '#94a3b8', 10, 'left');
            const dt = T0 - S0.t0;
            if (dt < 1.1 && dt >= 0)
                for (let i = 0; i < 3; i++) {
                    const y = 205 + ((dt * 130 + i * 22) % 36);
                    cx.fillStyle = 'rgba(147,197,253,.9)';
                    cx.beginPath();
                    cx.arc(bx, y, 2.4, 0, 7);
                    cx.fill();
                }
            const fp = () => { cx.beginPath(); cx.moveTo(bx - 12, 242); cx.lineTo(bx + 12, 242); cx.lineTo(bx + 12, 258); cx.lineTo(bx + 52, 312); cx.lineTo(bx - 52, 312); cx.lineTo(bx - 12, 258); cx.closePath(); };
            cx.save();
            fp();
            cx.clip();
            cx.fillStyle = 'rgba(190,225,245,.3)';
            cx.fillRect(bx - 60, 276, 120, 40);
            cx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${col[3]})`;
            cx.fillRect(bx - 60, 276, 120, 40);
            cx.restore();
            cx.strokeStyle = '#cfe8ff';
            cx.lineWidth = 2.4;
            fp();
            cx.stroke();
            h.T('25 mL HCl 0.1 M + كاشف', bx + 20, H - 1, '#e2e8f0', 9);
            const x0 = 232, wd = 380, top = 36, bt = 236, X = m => x0 + m / 50 * wd, Y = p => bt - p / 14 * (bt - top);
            cx.fillStyle = 'rgba(255,255,255,.04)';
            cx.fillRect(x0, top, wd, bt - top);
            cx.fillStyle = mo ? 'rgba(251,146,60,.2)' : 'rgba(236,72,153,.2)';
            cx.fillRect(x0, Y(mo ? 4.4 : 10), wd, Y(mo ? 3.1 : 8.2) - Y(mo ? 4.4 : 10));
            h.T(mo ? 'مدى تغير لون ميثيل البرتقال (3.1–4.4)' : 'مدى تغير لون الفينولفثالين (8.2–10)', x0 + wd - 4, Y(mo ? 4.4 : 10) - 3, mo ? '#fdba74' : '#f9a8d4', 9, 'right');
            cx.strokeStyle = '#64748b';
            cx.lineWidth = 1.2;
            cx.strokeRect(x0, top, wd, bt - top);
            for (let p = 0; p <= 14; p += 2) {
                cx.beginPath();
                cx.moveTo(x0, Y(p));
                cx.lineTo(x0 - 4, Y(p));
                cx.stroke();
                h.T(String(p), x0 - 8, Y(p) + 3, '#94a3b8', 9, 'right');
            }
            for (let m = 0; m <= 50; m += 10)
                h.T(String(m), X(m), bt + 13, '#94a3b8', 9);
            h.T('pH', x0 - 8, top - 8, '#94a3b8', 10);
            h.T('V(NaOH) (mL)', x0 + wd / 2, bt + 27, '#94a3b8', 10);
            cx.setLineDash([4, 4]);
            cx.strokeStyle = '#a3e635';
            cx.beginPath();
            cx.moveTo(X(25), top);
            cx.lineTo(X(25), bt);
            cx.stroke();
            cx.setLineDash([]);
            h.T('نقطة التكافؤ 25.0 mL (pH = 7)', X(25) + 4, top + 12, '#bef264', 10, 'left');
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 2;
            cx.beginPath();
            for (let m = 0; m <= 50; m += .25) {
                const q = m ? cx.lineTo(X(m), Y(fn(m))) : cx.moveTo(X(m), Y(fn(m)));
            }
            cx.stroke();
            cx.fillStyle = '#fff';
            cx.strokeStyle = '#0ea5e9';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.arc(X(Vb), Y(pH), 6, 0, 7);
            cx.fill();
            cx.stroke();
            const stg = Vb < 24.5 ? 'قبل التكافؤ: الحمض زائد' : Vb <= 25.3 ? 'قرب نقطة التكافؤ: n(NaOH) ≈ n(HCl)' : 'بعد التكافؤ: القاعدة زائدة';
            h.T(`قراءة السحاحة: ${Vb.toFixed(1)} mL · pH = ${pH.toFixed(2)} · اللون: ${cn}`, x0 + wd / 2, bt + 46, '#f8fafc', 12);
            h.T(stg, x0 + wd / 2, bt + 62, '#fde68a', 12);
            return `المعايرة: تُضاف القاعدة NaOH (0.1 M) من السحاحة تدريجيًا إلى 25 mL من الحمض HCl (0.1 M) في الدورق مع الكاشف، ويُحرَّك الدورق باستمرار. نقطة التكافؤ تتحقق عندما n(H⁺) = n(OH⁻) أي عند 25.0 mL (pH = 7 لحمض وقاعدة قويين). ${mo ? 'ميثيل البرتقال يتحول من الأحمر إلى الأصفر عند pH ≈ 3.1–4.4 فيتغير لونه قبل نقطة التكافؤ بقليل.' : 'الفينولفثالين عديم اللون في الحمض ويصبح وردي عند pH ≥ 8.2، فتكون نقطة نهاية المعايرة أول قطرة تعطي لونًا ورديًا يثبت 30 ثانية.'} الآن أضيف ${Vb.toFixed(1)} mL فصار pH = ${pH.toFixed(2)} ولون المحلول ${cn}. لاحظ أن pH يقفز بسرعة قرب نقطة التكافؤ، لذلك حرّك المؤشر بخطوات صغيرة (0.1 mL) عند اقترابك من 25 mL. المعادلة: HCl + NaOH → NaCl + H₂O.`;
        })};
