window.__yqX["bfe9947a87"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, e = .5, mm = .4, dtS = .02, tr = [];
            let R0 = 40, F0 = 9;
            const T = 40;
            for (let i = 0; i <= T / dtS; i++) {
                if (i % 10 == 0)
                    tr.push([i * dtS, R0, F0]);
                const k = (r, f) => [v.a * r - v.b * r * f, e * v.b * r * f - mm * f], k1 = k(R0, F0), k2 = k(R0 + dtS / 2 * k1[0], F0 + dtS / 2 * k1[1]), k3 = k(R0 + dtS / 2 * k2[0], F0 + dtS / 2 * k2[1]), k4 = k(R0 + dtS * k3[0], F0 + dtS * k3[1]);
                R0 += dtS / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
                F0 += dtS / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
                if (!(R0 > 0 && F0 > 0) || R0 > 1e4 || F0 > 1e4)
                    break;
            }
            const mxR = Math.max(...tr.map(p => p[1]), 1), mxF = Math.max(...tr.map(p => p[2]), 1), mx = Math.max(mxR, mxF), cur0 = Math.floor(((T0 * 3) % T) / T * tr.length), cur = Math.max(0, Math.min(tr.length - 1, isFinite(cur0) ? cur0 : 0)), c = tr[cur] || tr[tr.length - 1] || [0, 40, 9], Req = mm / (e * v.b), Feq = v.a / v.b;
            h.bg(W, H, '#102a1c', '#0a170f');
            const gx = 24, gy = 48, gw = 360, gh = 170;
            cx.strokeStyle = '#475569';
            cx.strokeRect(gx, gy, gw, gh);
            [[1, '#f8fafc'], [2, '#f97316']].forEach(([k, col]) => { cx.strokeStyle = col; cx.lineWidth = 2; cx.beginPath(); tr.forEach((p, i) => { const X = gx + p[0] / T * gw, Y = gy + gh - Math.min(1, p[k] / mx) * (gh - 6); i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.stroke(); });
            cx.strokeStyle = 'rgba(253,224,71,.5)';
            cx.beginPath();
            cx.moveTo(gx + c[0] / T * gw, gy);
            cx.lineTo(gx + c[0] / T * gw, gy + gh);
            cx.stroke();
            h.T('عدد الأفراد مع الزمن', gx + gw / 2, gy - 8, '#bff3ff', 11);
            h.T('● الفرائس (أرانب)', gx + 80, gy + gh + 16, '#f8fafc', 11);
            h.T('● المفترسات (ثعالب)', gx + 250, gy + gh + 16, '#f97316', 11);
            const px0 = 410, py0 = 48, pw = 210, ph = 170;
            cx.strokeStyle = '#475569';
            cx.strokeRect(px0, py0, pw, ph);
            cx.strokeStyle = '#38bdf8';
            cx.lineWidth = 1.6;
            cx.beginPath();
            tr.forEach((p, i) => { const X = px0 + Math.min(1, p[1] / mxR) * pw, Y = py0 + ph - Math.min(1, p[2] / mxF) * (ph - 4); i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); });
            cx.stroke();
            cx.fillStyle = '#fde68a';
            cx.beginPath();
            cx.arc(px0 + Math.min(1, c[1] / mxR) * pw, py0 + ph - Math.min(1, c[2] / mxF) * (ph - 4), 5, 0, 7);
            cx.fill();
            cx.fillStyle = '#86efac';
            cx.beginPath();
            cx.arc(px0 + Math.min(1, Req / mxR) * pw, py0 + ph - Math.min(1, Feq / mxF) * (ph - 4), 4, 0, 7);
            cx.fill();
            h.T('مستوى الطور: مفترس مقابل فريسة', px0 + pw / 2, py0 - 8, '#bff3ff', 11);
            h.T('نقطة الاتزان', px0 + pw / 2, py0 + ph + 16, '#86efac', 10);
            cx.font = '15px serif';
            for (let i = 0; i < Math.min(28, Math.round(c[1] / mxR * 28)); i++)
                cx.fillText('🐇', 24 + (i % 14) * 24, 256 + Math.floor(i / 14) * 24);
            for (let i = 0; i < Math.min(14, Math.round(c[2] / mxF * 14)); i++)
                cx.fillText('🦊', 400 + (i % 7) * 30, 256 + Math.floor(i / 7) * 28);
            return `نموذج لوتكا–فولتيرا للمفترس والفريسة: dR/dt = aR − bRF وdF/dt = e·bRF − mF. تتذبذب أعداد الفرائس والمفترسات دوريًا: تزداد الفرائس فيزداد الغذاء للمفترسات، فتزداد المفترسات وتأكل الفرائس فتقل، ثم تجوع المفترسات فتقل، فتتعافى الفرائس. قمة المفترسات تتأخر عن قمة الفرائس. نقطة الاتزان R = ${Req.toFixed(0)} وF = ${Feq.toFixed(0)} (النقطة الخضراء) يدور حولها المسار. زيادة معدل تكاثر الفرائس a ترفع عدد المفترسات المتوازن، وزيادة معدل الافتراس b تخفض الفرائس المتوازنة.`;
        })};
