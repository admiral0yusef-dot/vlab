window.__yqX["99c34bfc5d"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, d = v.d, vp = 6, vs = 3.5, vl = 3, tp = d / vp, ts = d / vs, tl = d / vl, tmax = tl + 40, tau = (T0 * 14) % (tmax + 25), sc = 420 / 2000, hs = i => { const q = Math.sin(i * 12.9898) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H, '#1a1410', '#0e0a07');
            cx.fillStyle = '#2a1f16';
            cx.fillRect(10, 40, 620, 120);
            cx.strokeStyle = '#5b4632';
            cx.strokeRect(10, 40, 620, 120);
            const ex = 60, ey = 100, sx = ex + d * sc, sy = ey;
            h.T('خريطة: انتشار الموجات', 320, 32, '#e7d4bb', 11);
            [[vp, '#38bdf8', 'P'], [vs, '#f97316', 'S']].forEach(([vv, c, l]) => { const r = Math.max(0, vv * tau * sc); cx.strokeStyle = c; cx.lineWidth = 2; cx.beginPath(); cx.arc(ex, ey, r, -1.2, 1.2); cx.stroke(); });
            cx.fillStyle = '#ef4444';
            cx.beginPath();
            cx.arc(ex, ey, 6, 0, 7);
            cx.fill();
            h.T('البؤرة', ex, ey + 20, '#fca5a5', 10);
            cx.fillStyle = '#22c55e';
            cx.fillRect(sx - 5, sy - 5, 10, 10);
            h.T('المحطة', sx, sy + 20, '#86efac', 10);
            cx.strokeStyle = '#e7d4bb';
            cx.setLineDash([3, 3]);
            cx.beginPath();
            cx.moveTo(ex, ey + 34);
            cx.lineTo(sx, ey + 34);
            cx.stroke();
            cx.setLineDash([]);
            h.T(d + ' km', (ex + sx) / 2, ey + 30, '#e7d4bb', 11);
            cx.fillStyle = '#1b140e';
            cx.fillRect(10, 176, 620, 134);
            cx.strokeStyle = '#5b4632';
            cx.strokeRect(10, 176, 620, 134);
            const tx = tt => 26 + tt / tmax * 590, ya = 243;
            cx.strokeStyle = '#6b543d';
            cx.beginPath();
            cx.moveTo(26, ya);
            cx.lineTo(616, ya);
            cx.stroke();
            cx.strokeStyle = '#e5e7eb';
            cx.lineWidth = 1.2;
            cx.beginPath();
            for (let x = 26; x <= tx(Math.min(tau, tmax)); x += 1) {
                const tt = (x - 26) / 590 * tmax;
                let a = (hs(x) - .5) * 3;
                if (tt > tp)
                    a += Math.sin(tt * 5) * 13 * Math.exp(-(tt - tp) / 9) * (hs(x * 3) + .5);
                if (tt > ts)
                    a += Math.sin(tt * 2.6) * 26 * Math.exp(-(tt - ts) / 14) * (hs(x * 7) + .5);
                if (tt > tl)
                    a += Math.sin(tt * 1.3) * 40 * Math.exp(-(tt - tl) / 22);
                x == 26 ? cx.moveTo(x, ya + a) : cx.lineTo(x, ya + a);
            }
            cx.stroke();
            [[tp, 'P', '#38bdf8'], [ts, 'S', '#f97316'], [tl, 'سطحية', '#a3e635']].forEach(([tt, l, c]) => { const x = tx(tt); cx.strokeStyle = c; cx.setLineDash([3, 4]); cx.beginPath(); cx.moveTo(x, 182); cx.lineTo(x, 304); cx.stroke(); cx.setLineDash([]); h.T(l + ' ' + tt.toFixed(0) + ' s', x, 194, c, 11); });
            h.T('زمن التسجيل (s)', 320, 306, '#94a3b8', 10);
            const dt = ts - tp;
            h.T(`فارق الوصول S−P = ${dt.toFixed(0)} s ⟹ المسافة ≈ ${(dt / (1 / vs - 1 / vp)).toFixed(0)} km`, W / 2, 168, '#fde68a', 12);
            return `الموجة P (ابتدائية، سرعتها نحو 6 km/s) طولية تضغط وتخلخل المادة وتصل أولًا وتمر عبر الصلب والسائل؛ والموجة S (ثانوية، نحو 3.5 km/s) مستعرضة تهز المادة عموديًا على اتجاه الانتشار وتصل بعدها ولا تمر في السوائل؛ ثم الموجات السطحية الأبطأ والأشد تدميرًا. على بعد ${d} km تصل P بعد ${tp.toFixed(0)} s وS بعد ${ts.toFixed(0)} s. فارق الزمن بينهما يحدد بعد البؤرة (≈ ${(dt / (1 / vs - 1 / vp)).toFixed(0)} km)، ولتحديد موقع البؤرة نحتاج 3 محطات على الأقل: تتقاطع دوائر أنصاف أقطارها المسافات الثلاث عند البؤرة (التثليث).`;
        })};
