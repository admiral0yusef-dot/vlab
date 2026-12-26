window.__yqX["1515dce1c5"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, g = 9.8, n = v.n | 0, sh = .18, sw = .28, hh = n * sh, Wk = v.m * g * hh, P = Wk / v.t, pxm = Math.min(70, 262 / (hh + 1.9), 380 / (n * sw)), ps = sh * pxm, pw = sw * pxm, x0 = 34, y0 = 292;
            h.bg(W, H);
            cx.fillStyle = '#5b6b7d';
            for (let i = 1; i <= n; i++) {
                cx.fillRect(x0 + (i - 1) * pw, y0 - i * ps, pw + 1, i * ps);
            }
            cx.strokeStyle = '#9fb3c8';
            cx.lineWidth = 1.2;
            cx.beginPath();
            cx.moveTo(x0 - 30, y0);
            cx.lineTo(x0 + n * pw + 30, y0);
            for (let i = 1; i <= n; i++) {
                cx.moveTo(x0 + (i - 1) * pw, y0 - i * ps);
                cx.lineTo(x0 + i * pw, y0 - i * ps);
                cx.lineTo(x0 + i * pw, y0 - (i + 1) * ps);
            }
            cx.stroke();
            for (let i = 5; i <= n; i += 5) {
                h.T(String(i), x0 + (i - .5) * pw, y0 - i * ps - 5, '#fde68a', Math.max(8, Math.min(11, pw * .9)));
            }
            h.T('الدرجة 1', x0 + pw * .5, y0 + 14, '#94a3b8', 9);
            const cyc = Math.max(3, Math.min(v.t, 12)), ph = T0 % (cyc + 1.6), pr = Math.min(1, ph / cyc), phi = pr * n, el = pr * v.t;
            const Hh = 1.7 * pxm, Lu = Hh * .245, Lt = Hh * .30, lw = Math.max(3.4, Hh * .058);
            const ft = q => { const u = (phi + 1 - q) / 2, k = Math.floor(u), f = u - k; let s = q + 2 * k, lift = 0; if (f > .5) {
                const w = (f - .5) * 2;
                s = q + 2 * k + 2 * w;
                lift = Math.sin(Math.PI * w) * (ps * 1.4 + Hh * .05);
            } s = Math.max(0, Math.min(n, s)); return [x0 + (s - .5) * pw, y0 - s * ps - lift]; };
            const F0 = ft(0), F1 = ft(1), low = Math.max(F0[1], F1[1]), bob = Math.abs(Math.sin(phi * Math.PI)) * Hh * .02, hipX = (F0[0] + F1[0]) / 2 - pw * .1, hipY = low - Lu * 1.9 + bob;
            const knee = (hx, hy, fx, fy) => { const dx = fx - hx, dy = fy - hy, d = Math.min(Math.hypot(dx, dy), 2 * Lu - .01) || 1, a = Math.sqrt(Math.max(0, Lu * Lu - d * d / 4)), L2 = Math.hypot(dx, dy) || 1; return [hx + dx / 2 + dy / L2 * a, hy + dy / 2 - dx / L2 * a]; };
            const limb = (p, col, w) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); p.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke(); };
            const lean = .2, shx = hipX + Math.sin(lean) * Lt, shy = hipY - Math.cos(lean) * Lt, swing = Math.sin(phi * Math.PI) * .75, ua = Hh * .17, fa = Hh * .15;
            const arm = (th, bend, col) => { const ex = shx + Math.sin(th) * ua, ey = shy + Math.cos(th) * ua, hx = ex + Math.sin(th + bend) * fa, hy = ey + Math.cos(th + bend) * fa; limb([[shx, shy], [ex, ey], [hx, hy]], col, lw * .8); };
            const leg = (F, col) => { const k = knee(hipX, hipY, F[0], F[1]); limb([[hipX, hipY], k, [F[0], F[1]]], col, lw); limb([[F[0], F[1]], [F[0] + Hh * .07, F[1]]], col, lw * .8); };
            const back = F0[1] > F1[1] ? F1 : F0, front = F0[1] > F1[1] ? F0 : F1;
            arm(-swing, .5, '#64748b');
            leg(front === F0 ? F1 : F0, '#64748b');
            limb([[hipX, hipY], [shx, shy]], '#f59e0b', lw * 1.55);
            cx.fillStyle = '#fcd9b6';
            cx.beginPath();
            cx.arc(shx + Math.sin(lean) * Hh * .085, shy - Hh * .105, Hh * .062, 0, 7);
            cx.fill();
            leg(front === F0 ? F0 : F1, '#cbd5e1');
            arm(swing, .9, '#fbbf24');
            const rx = 470;
            cx.fillStyle = 'rgba(255,255,255,.07)';
            cx.fillRect(rx, 24, 160, 238);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(rx, 24, 160, 238);
            [['عدد الدرجات n = ' + n, '#fde68a'], ['الارتفاع h = n × 0.18 = ' + hh.toFixed(2) + ' m', '#7dd3fc'], ['الوزن mg = ' + (v.m * g).toFixed(0) + ' N', '#fca5a5'], ['الشغل W = mgh = ' + Wk.toFixed(0) + ' J', '#86efac'], ['القدرة P = W/t = ' + P.toFixed(0) + ' W', '#fdba74'], ['الزمن: ' + el.toFixed(1) + ' / ' + v.t + ' s', '#cbd5e1'], ['الدرجات المقطوعة: ' + Math.floor(phi) + ' / ' + n, '#cbd5e1']].forEach((l, i) => h.T(l[0], rx + 80, 52 + i * 33, l[1], 11));
            h.T('يتكرر المشهد كل دورة: ارتفاع الشخص يزيد بزيادة عدد الدرجات', W / 2 - 70, H - 10, '#94a3b8', 10);
            return `عند صعود الدرج يبذل الشخص شغلًا ضد الجاذبية W = m·g·h، حيث h = عدد الدرجات × ارتفاع الدرجة الواحدة (0.18 m تقريبًا). الدرجات في الرسم (${n} درجة) تطابق قيمة التجربة. هنا W = ${v.m} × 9.8 × ${hh.toFixed(2)} = ${Wk.toFixed(0)} J. القدرة P = W/t = ${P.toFixed(0)} W عند زمن ${v.t} s: كلما قلّ الزمن لنفس الشغل ازدادت القدرة، فالركض يتطلب قدرة أكبر من المشي رغم أن الشغل واحد.`;
        })};
