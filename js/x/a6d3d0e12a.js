window.__yqX["a6d3d0e12a"]=function(__e){return (function(v, t) {
                const h = YQH(cx), T0 = t || performance.now() / 1000, a = v.a * Math.PI / 180, prog = 1 - Math.exp(-v.d / 3), th = Math.max(-1.0, Math.min(1.0, Math.sin(a) * v.i / 100 * 1.25)) * prog, px = 300, py = 290, Lh = 150;
                h.bg(W, H, '#0d1f33', '#07111e');
                const lx = px + Math.sin(a) * 250, ly = 140 - Math.cos(a) * 90;
                cx.fillStyle = '#fde68a';
                cx.beginPath();
                cx.arc(lx, ly, 16, 0, 7);
                cx.fill();
                cx.strokeStyle = `rgba(253,224,71,${.15 + v.i / 200})`;
                cx.lineWidth = 1.5;
                for (let k = -2; k <= 2; k++) {
                    cx.beginPath();
                    cx.moveTo(lx + k * 8, ly + k * 5);
                    cx.lineTo(px + k * 22 + Math.sin(a) * 10, py - Lh * .8);
                    cx.stroke();
                }
                h.T('مصدر الضوء', lx, ly - 24, '#fde68a', 11);
                cx.fillStyle = '#6b4423';
                cx.fillRect(210, py, 180, 26);
                const tx = px + Lh * Math.sin(th) * 1.0, ty = py - Lh * Math.cos(th * .9);
                cx.strokeStyle = '#6dbb5a';
                cx.lineWidth = 7;
                cx.lineCap = 'round';
                cx.beginPath();
                cx.moveTo(px, py);
                cx.quadraticCurveTo(px, py - Lh * .55, tx, ty);
                cx.stroke();
                [[-1], [1]].forEach(([s]) => { cx.save(); cx.translate(tx, ty); cx.rotate(s * .7 + th); cx.fillStyle = '#4ea03f'; cx.beginPath(); cx.ellipse(s * 14, 0, 16, 6, 0, 0, 7); cx.fill(); cx.restore(); });
                const sh = Math.sign(a) || 1, aux = Math.round(14 * Math.abs(Math.sin(a)) * v.i / 100 * (.4 + prog));
                cx.fillStyle = 'rgba(16,40,26,.85)';
                cx.fillRect(470, 170, 150, 120);
                cx.strokeStyle = '#86efac';
                cx.strokeRect(470, 170, 150, 120);
                h.T('مقطع في الساق (مكبّر)', 545, 164, '#bbf7d0', 11);
                for (let r = 0; r < 6; r++)
                    for (let c = 0; c < 2; c++) {
                        const side = c == 0 ? -sh : sh, shaded = side < 0, wdt = shaded ? 18 + aux * 1.6 * prog : 14;
                        const x = shaded ? (sh > 0 ? 470 : 620 - wdt - 4) : (sh > 0 ? 620 - wdt - 4 : 470), xx = c == 0 ? (sh > 0 ? 476 : 614 - wdt) : (sh > 0 ? 614 - wdt : 476);
                    }
                const cellW = (sd) => sd ? 16 + aux * 1.4 * prog : 14, xl = 476, xr = 550;
                [0, 1].forEach(c => { const lightSide = (c == 1) == (sh > 0), wd = lightSide ? 14 : cellW(1); for (let r = 0; r < 5; r++) {
                    const x = c ? xr : xl;
                    cx.fillStyle = lightSide ? '#bbf7d0' : '#fde68a';
                    cx.strokeStyle = '#14532d';
                    cx.fillRect(x, 178 + r * 21, wd + 20, 18);
                    cx.strokeRect(x, 178 + r * 21, wd + 20, 18);
                } });
                for (let i = 0; i < aux; i++) {
                    const lightSide = false, ax = (sh > 0 ? 476 : 550) + 10 + (i % 4) * 8, ay = 182 + ((i * 17 + Math.floor(T0 * 8)) % 100);
                    cx.fillStyle = '#facc15';
                    cx.beginPath();
                    cx.arc(ax, ay, 2.4, 0, 7);
                    cx.fill();
                }
                h.T('● أوكسين يتراكم في الجهة المظللة فتستطيل خلاياها', 545, 306, '#fde68a', 10);
                h.T(`زاوية الانحناء ≈ ${(th * 57.3).toFixed(0)}° نحو الضوء`, W / 2, H - 10, '#f8fafc', 13);
                return `الانتحاء الضوئي: ينحني الساق نحو الضوء لأن هرمون الأوكسين ينتقل إلى الجهة المظللة فتستطيل خلاياها أكثر من خلايا الجهة المضاءة، فيميل الساق نحو المصدر. كلما زادت شدة الضوء وزاوية سقوطه (غير العمودي) وزادت الأيام ازداد الانحناء. هنا: الزاوية ${v.a}° والشدة ${v.i}% بعد ${v.d} أيام فينحني الساق نحو ${(th * 57.3).toFixed(0)}°. إذا جاء الضوء من الأعلى مباشرة (0°) ينمو الساق مستقيمًا.`;
            })};
