window.__yqX["6d99187726"]=function(__e){return (function(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, Z = v.Z | 0;
            let ni = v.ni | 0, nf = v.nf | 0;
            if (ni === nf)
                nf = ni > 1 ? ni - 1 : ni + 1;
            const En = n => -13.6 * Z * Z / (n * n), dE = Math.abs(En(ni) - En(nf)), lam = 1239.84 / dE, emit = ni > nf, cxo = 170, cyo = 165, rr = n => 3.4 * n * n + 10;
            h.bg(W, H, '#0b1020', '#080c18');
            for (let n = 1; n <= 7; n++) {
                cx.strokeStyle = n === ni || n === nf ? 'rgba(125,211,252,.7)' : 'rgba(148,163,184,.25)';
                cx.lineWidth = n === ni || n === nf ? 1.6 : 1;
                cx.beginPath();
                cx.arc(cxo, cyo, rr(n), 0, 7);
                cx.stroke();
                h.T(String(n), cxo + rr(n) * .72 + 4, cyo - rr(n) * .7, '#64748b', 9);
            }
            X.sphere(cx, cxo, cyo, 9, '#ef4444', '+', null);
            const cyc = T0 % 5, state = cyc < 1.6 ? 0 : cyc < 1.9 ? 1 : 2;
            let n = state === 0 ? ni : state === 2 ? nf : (ni + nf) / 2, ang = T0 * (2.2 / n) + .5;
            const ex = cxo + rr(n) * Math.cos(ang), ey = cyo + rr(n) * Math.sin(ang);
            X.sphere(cx, ex, ey, 6, '#38bdf8', '−');
            const col = X.wl(lam);
            if (state === 1) {
                cx.fillStyle = col;
                cx.globalAlpha = .45;
                cx.beginPath();
                cx.arc(ex, ey, 18, 0, 7);
                cx.fill();
                cx.globalAlpha = 1;
            }
            if (state === 2 && emit) {
                const u = (cyc - 1.9) / 3.1;
                const px = ex + u * 190 * Math.cos(ang), py = ey + u * 190 * Math.sin(ang);
                cx.strokeStyle = col;
                cx.lineWidth = 2.6;
                cx.beginPath();
                for (let k = 0; k < 26; k++) {
                    const q = px - k * Math.cos(ang) * 3, w = Math.sin(k * .9) * 5;
                    const ox = q - w * Math.sin(ang), oy = py - k * Math.sin(ang) * 3 + w * Math.cos(ang);
                    k ? cx.lineTo(ox, oy) : cx.moveTo(ox, oy);
                }
                cx.stroke();
                h.T(`فوتون ${lam.toFixed(0)} nm`, Math.max(40, Math.min(300, px)), Math.max(30, Math.min(300, py)) - 10, col, 10);
            }
            if (!emit && state === 0) {
                const u = 1 - cyc / 1.6, px = cxo + rr(ni) + u * 150, py = cyo - 40 * u;
                cx.strokeStyle = col;
                cx.lineWidth = 2.6;
                cx.beginPath();
                for (let k = 0; k < 26; k++) {
                    const q = px + k * 3, w = Math.sin(k * .9) * 5;
                    k ? cx.lineTo(q, py + w) : cx.moveTo(q, py + w);
                }
                cx.stroke();
                h.T('فوتون ممتص', px + 40, py - 10, col, 10);
            }
            const lx = 370, top = 40, bot = 250, yv = n => bot - (1 - 1 / (n * n)) * (bot - top);
            cx.fillStyle = 'rgba(255,255,255,.05)';
            cx.fillRect(350, 20, 150, 250);
            h.T('مستويات الطاقة (eV)', 425, 34, '#bff3ff', 10);
            for (let n = 1; n <= 7; n++) {
                const y = yv(n);
                cx.strokeStyle = n === ni || n === nf ? '#fde68a' : '#64748b';
                cx.lineWidth = n === ni || n === nf ? 2.4 : 1.2;
                cx.beginPath();
                cx.moveTo(lx, y);
                cx.lineTo(lx + 90, y);
                cx.stroke();
                h.T(`n=${n}: ${En(n).toFixed(2)}`, lx + 94, y + 4, n === ni || n === nf ? '#fde68a' : '#94a3b8', 9, 'left');
            }
            X.arrow(cx, lx + 45, yv(ni), lx + 45, yv(nf), col, 2.8);
            const sy = 290, sx0 = 350, sw = 270;
            cx.fillStyle = '#0b1020';
            cx.fillRect(sx0, sy - 18, sw, 22);
            for (let i = 0; i < sw; i++) {
                cx.fillStyle = X.wl(380 + i / sw * 400);
                cx.fillRect(sx0 + i, sy - 18, 1, 22);
            }
            const lp = lam >= 380 && lam <= 780 ? sx0 + (lam - 380) / 400 * sw : null;
            cx.fillStyle = 'rgba(0,0,0,.55)';
            if (emit && lp !== null) {
                cx.fillRect(sx0, sy - 18, sw, 22);
                cx.fillStyle = col;
                cx.fillRect(lp - 2, sy - 18, 4, 22);
            }
            else if (!emit && lp !== null) {
                cx.fillStyle = '#000';
                cx.fillRect(lp - 2, sy - 18, 4, 22);
            }
            h.T('380', sx0, sy + 16, '#94a3b8', 9);
            h.T('780 nm', sx0 + sw, sy + 16, '#94a3b8', 9);
            h.T(lp === null ? (lam < 380 ? 'الأشعة فوق البنفسجية (خارج المرئي)' : 'الأشعة تحت الحمراء (خارج المرئي)') : 'طيف ' + (emit ? 'الانبعاث' : 'الامتصاص'), sx0 + sw / 2, sy - 24, '#cbd5e1', 10);
            const ser = nf < ni ? nf : ni, sn = ser === 1 ? 'ليمان (فوق بنفسجي)' : ser === 2 ? 'بالمر (مرئي)' : ser === 3 ? 'باشن (تحت أحمر)' : 'سلسلة أخرى';
            h.T(`${emit ? 'انتقال انبعاث' : 'انتقال امتصاص'}: n=${ni} → n=${nf}  ·  ΔE = ${dE.toFixed(2)} eV  ·  λ = ${lam.toFixed(0)} nm  ·  سلسلة ${sn}`, W / 2, H - 8, '#f8fafc', 10.5);
            return `نموذج بور (1913): الإلكترون يدور في مدارات (مستويات) محددة طاقتها Eₙ = −13.6·Z²/n² eV. عند انتقال الإلكترون من المستوى ${ni} إلى ${nf} ${emit ? 'يُطلق فوتونًا' : 'يمتص فوتونًا'} طاقته ΔE = |E_i − E_f| = ${dE.toFixed(2)} eV وطوله الموجي λ = hc/ΔE = 1240/ΔE = ${lam.toFixed(0)} nm (${lam < 380 ? 'فوق بنفسجي' : lam > 780 ? 'تحت أحمر' : 'ضوء مرئي'}). ولهذا يعطي كل عنصر طيف خطوط محددًا؛ سلسلة ليمان (n_f=1) فوق بنفسجية، وبالمر (n_f=2) مرئية، وباشن (n_f=3) تحت حمراء. نصف قطر المدار r = 0.529·n²/Z Å. نجح النموذج في تفسير طيف الهيدروجين لكنه لم ينجح مع الذرات متعددة الإلكترونات، فتطور إلى النموذج الكمي.`;
        })};
