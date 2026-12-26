window.__yqX["7a550b8836"]=function(__e){return (function(v, t) {
            const h = YQH(cx), X = YQX, T0 = t || performance.now() / 1000, K = 1.44 * v.Z / v.E, Kpx = Math.max(5, K * .5), nx = 360, ny = 165, cache = window.__yqR = window.__yqR || {};
            const key = v.E + '|' + v.Z + '|' + v.n;
            if (cache.key !== key) {
                cache.key = key;
                cache.P = [];
                const nn = v.n | 0;
                for (let i = 0; i < nn; i++) {
                    const b = ((i + .5) / nn * 2 - 1) * 150 + (Math.sin(i * 91.7) * 3);
                    let px = 50, py = ny + b, vx = 1, vy = 0;
                    const pts = [[px, py]];
                    let ok = true;
                    for (let s = 0; s < 900; s++) {
                        const dx = px - nx, dy = py - ny, r2 = dx * dx + dy * dy, r = Math.sqrt(r2) + 1e-6, a = Kpx / r2, ax = a * dx / r, ay = a * dy / r;
                        vx += ax * .5;
                        vy += ay * .5;
                        px += vx * .5;
                        py += vy * .5;
                        if (s % 5 == 0)
                            pts.push([px, py]);
                        if (px > 620 || px < 30 || py < 10 || py > 320)
                            break;
                    }
                    const ang = Math.atan2(vy, vx) * 180 / Math.PI;
                    cache.P.push({ pts, ang: Math.abs(ang) });
                }
                [-8, -5, 5, 8].forEach(b => { let px = 50, py = ny + b, vx = 1, vy = 0; const pts = [[px, py]]; for (let s = 0; s < 1400; s++) {
                    const dx = px - nx, dy = py - ny, r2 = dx * dx + dy * dy, r = Math.sqrt(r2) + 1e-6, a = Kpx / r2, ax = a * dx / r, ay = a * dy / r;
                    vx += ax * .25;
                    vy += ay * .25;
                    px += vx * .25;
                    py += vy * .25;
                    if (s % 4 == 0)
                        pts.push([px, py]);
                    if (px > 620 || px < 30 || py < 10 || py > 320)
                        break;
                } const ang = Math.atan2(vy, vx) * 180 / Math.PI; cache.P.push({ pts, ang: Math.abs(ang), back: 1 }); });
            }
            window.__yqNoBG = 1;
            cx.save();
            cx.setTransform(1, 0, 0, 1, 0, 0);
            cx.fillStyle = '#000';
            cx.fillRect(0, 0, cx.canvas.width, cx.canvas.height);
            cx.restore();
            window.__yqNoBG = 0;
            cx.fillStyle = '#475569';
            cx.fillRect(20, ny - 18, 30, 36);
            h.T('مصدر α', 35, ny + 34, '#94a3b8', 9);
            {
                const g = cx.createLinearGradient(nx - 8, 0, nx + 8, 0);
                g.addColorStop(0, 'rgba(180,120,10,.55)');
                g.addColorStop(.5, 'rgba(253,224,71,.85)');
                g.addColorStop(1, 'rgba(180,120,10,.55)');
                cx.fillStyle = g;
                cx.fillRect(nx - 8, 20, 16, 290);
                cx.strokeStyle = 'rgba(253,230,138,.9)';
                cx.lineWidth = 1;
                cx.strokeRect(nx - 8, 20, 16, 290);
            }
            for (let k = 0; k < 18; k++) {
                cx.fillStyle = '#facc15';
                cx.strokeStyle = '#a16207';
                cx.lineWidth = .8;
                cx.beginPath();
                cx.arc(nx, 28 + k * 16, 4.2, 0, 7);
                cx.fill();
                cx.stroke();
            }
            cache.P.forEach((p, i) => { const col = p.ang > 90 ? '#ef4444' : p.ang > 20 ? '#fb923c' : 'rgba(125,211,252,.55)'; cx.strokeStyle = col; cx.lineWidth = p.back ? 2.6 : p.ang > 20 ? 1.6 : .8; cx.beginPath(); p.pts.forEach((q, j) => j ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke(); const L = p.pts.length, ph = ((T0 * .5 + i * .137) % 1) * L, j = Math.floor(ph), q = p.pts[Math.min(L - 1, j)]; if (!q)
                return; cx.fillStyle = p.back ? '#fecaca' : p.ang > 20 ? '#fde047' : '#e0f2fe'; cx.beginPath(); cx.arc(q[0], q[1], p.back ? 3.2 : 2.4, 0, 7); cx.fill(); });
            cx.fillStyle = 'rgba(0,0,0,.78)';
            cx.fillRect(96, ny - 48, 108, 20);
            cx.strokeStyle = '#f87171';
            cx.strokeRect(96, ny - 48, 108, 20);
            h.T('ارتداد للخلف (نادر)', 150, ny - 34, '#f87171', 10.5);
            cx.fillStyle = 'rgba(0,0,0,.78)';
            cx.fillRect(nx + 12, ny + 56, 96, 20);
            cx.strokeStyle = '#facc15';
            cx.strokeRect(nx + 12, ny + 56, 96, 20);
            h.T('صفيحة الذهب الرقيقة', nx + 60, ny + 70, '#fde68a', 10.5);
            cx.shadowColor = '#ef4444';
            cx.shadowBlur = 18;
            cx.fillStyle = '#ef4444';
            cx.beginPath();
            cx.arc(nx, ny, 5, 0, 7);
            cx.fill();
            cx.shadowBlur = 0;
            h.T('النواة (موجبة، صغيرة جدًا)', nx + 80, ny + 4, '#fca5a5', 10);
            const N = 1389, A = Math.pow(2.88e5, 2), frac = th => Math.min(1, N * Math.PI * Math.pow(K / Math.tan(th * Math.PI / 360) / 2 * 1, 2) * 4 / 4 / A), bins = [['>1°', 1], ['>10°', 10], ['>45°', 45], ['>90°', 90], ['>150°', 150]];
            const f2 = th => Math.min(1, N * Math.PI * Math.pow((K) / Math.tan(th * Math.PI / 360), 2) / A);
            cx.fillStyle = 'rgba(255,255,255,.06)';
            cx.fillRect(448, 20, 184, 196);
            cx.strokeStyle = 'rgba(125,211,252,.4)';
            cx.strokeRect(448, 20, 184, 196);
            h.T('نسبة الجسيمات المنحرفة (تقدير)', 540, 38, '#bff3ff', 10.5);
            bins.forEach((b, i) => { const y = 56 + i * 30, fr = f2(b[1]), lg = fr > 0 ? Math.max(0, Math.min(1, (Math.log10(fr) + 6) / 6)) : 0; h.T(b[0], 466, y + 10, '#e2e8f0', 10, 'left'); cx.fillStyle = '#1e293b'; cx.fillRect(496, y, 128, 12); cx.fillStyle = b[1] >= 90 ? '#ef4444' : b[1] >= 45 ? '#fb923c' : '#38bdf8'; cx.fillRect(496, y, 128 * lg, 12); h.T(fr >= .01 ? (fr * 100).toFixed(0) + '%' : '1 من ' + Math.round(1 / Math.max(fr, 1e-12)).toLocaleString('en'), 620, y + 22, '#94a3b8', 8.5, 'right'); });
            h.T('مستقيم: معظم الجسيمات تنفذ دون انحراف ⟹ الذرة معظمها فراغ', 320, H - 26, '#86efac', 11);
            h.T('انحراف حاد: نادر ⟹ مركز صغير ثقيل موجب (النواة)', 320, H - 8, '#fca5a5', 11);
            const frac90 = f2(90);
            return `تجربة رذرفورد (غايغر ومارسدن 1909): قصفت جسيمات ألفا (موجبة، طاقتها ${v.E} MeV) صفيحة ذهب رقيقة جدًا. المشاهدات: (1) معظم الجسيمات نفذت دون انحراف يُذكر؛ (2) بعضها انحرف زوايا صغيرة؛ (3) عدد ضئيل جدًا ارتدّ بزاوية أكبر من 90° (نحو 1 من 8000 في التجربة الأصلية). الاستنتاج: الذرة معظمها فراغ، وفي مركزها نواة صغيرة جدًا (≈10⁻¹⁵ m مقابل ≈10⁻¹⁰ m للذرة) موجبة الشحنة تتركز فيها معظم الكتلة، والإلكترونات تدور حولها. دليل الحساب: مسافة الاقتراب الأعظمي للجسيمات تتناسب مع Z/E، وهنا نسبة التشتت فوق 90° المقدّرة ${frac90 >= 1e-3 ? (frac90 * 100).toFixed(2) + '%' : '1 من ' + Math.round(1 / Math.max(frac90, 1e-12)).toLocaleString('en')} للهدف ذي العدد الذري ${v.Z}. زيادة Z أو إنقاص الطاقة تزيد التشتت. الرسم مكبّر جدًا قرب نواة واحدة لتظهر المسارات.`;
        })};
