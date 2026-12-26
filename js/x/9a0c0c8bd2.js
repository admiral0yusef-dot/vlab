window.__yqX["9a0c0c8bd2"]=function(__e){return (function(v) {
            const convex = v.kind === 0, F = convex ? v.f : -v.f, u = v.u, AY = H / 2, x0 = W / 2 + 10, h = 46, den = 1 / F - 1 / u, inf = Math.abs(den) < 1e-6, q = inf ? Infinity : 1 / den, m = inf ? Infinity : -q / u, fa = v.f;
            const L = Math.max(u, q < 0 && isFinite(q) ? -q : 0, 2 * fa) + 3, Rr = Math.max(q > 0 && isFinite(q) ? q : 0, 2 * fa) + 3, sc = Math.max(1.4, Math.min(5, (x0 - 18) / L, (W - 18 - x0) / Rr));
            const g = cx.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, '#06182b');
            g.addColorStop(1, '#0c2b45');
            cx.fillStyle = g;
            cx.fillRect(0, 0, W, H);
            const ln = (a, b, c2, d, col, dash, w) => { cx.strokeStyle = col; cx.lineWidth = w || 1.8; cx.setLineDash(dash ? [6, 5] : []); cx.beginPath(); cx.moveTo(a, b); cx.lineTo(c2, d); cx.stroke(); cx.setLineDash([]); };
            const tx = (t, x, y, col, al, sz) => { cx.fillStyle = col; cx.font = `700 ${sz || 11}px Cairo,Tahoma`; cx.textAlign = al || 'center'; cx.fillText(t, x, y); };
            ln(12, AY, W - 12, AY, '#64809a', 0, 1.2);
            ln(x0, AY - 92, x0, AY + 92, 'rgba(139,229,247,.22)', 1, 1);
            const step = sc >= 3 ? 5 : 10;
            for (let d = step; d * sc < Math.max(x0, W - x0) - 20; d += step) {
                [-1, 1].forEach(s => { const X = x0 + s * d * sc; ln(X, AY - 3, X, AY + 3, '#64809a', 0, 1); if (d % (step * 2) == 0)
                    tx(String(d), X, AY + 16, '#7f98ae'); });
            }
            tx('سم', W - 22, AY + 16, '#7f98ae');
            const top = AY - 82, bot = AY + 82;
            cx.beginPath();
            if (convex) {
                cx.moveTo(x0, top);
                cx.bezierCurveTo(x0 + 24, top + 32, x0 + 24, bot - 32, x0, bot);
                cx.bezierCurveTo(x0 - 24, bot - 32, x0 - 24, top + 32, x0, top);
            }
            else {
                cx.moveTo(x0 - 14, top);
                cx.lineTo(x0 + 14, top);
                cx.bezierCurveTo(x0 + 3, top + 32, x0 + 3, bot - 32, x0 + 14, bot);
                cx.lineTo(x0 - 14, bot);
                cx.bezierCurveTo(x0 - 3, bot - 32, x0 - 3, top + 32, x0 - 14, top);
            }
            const lg = cx.createLinearGradient(x0 - 24, 0, x0 + 24, 0);
            lg.addColorStop(0, 'rgba(120,215,245,.45)');
            lg.addColorStop(.5, 'rgba(190,240,255,.25)');
            lg.addColorStop(1, 'rgba(120,215,245,.45)');
            cx.fillStyle = lg;
            cx.fill();
            cx.strokeStyle = '#9be8fa';
            cx.lineWidth = 2;
            cx.stroke();
            [[top, -1], [bot, 1]].forEach(([y, s]) => { const o = convex ? s : -s; cx.fillStyle = '#9be8fa'; cx.beginPath(); cx.moveTo(x0, y + o * 8); cx.lineTo(x0 - 6, y - o * 3); cx.lineTo(x0 + 6, y - o * 3); cx.closePath(); cx.fill(); });
            tx(convex ? 'عدسة محدبة' : 'عدسة مقعرة', x0, top - 8, '#bff3ff', 'center', 12);
            [[-1, 'F₁'], [1, 'F₂']].forEach(([s, l]) => { const X = x0 + s * fa * sc; cx.fillStyle = '#fbbf24'; cx.beginPath(); cx.arc(X, AY, 4.5, 0, 7); cx.fill(); tx(l, X, AY - 9, '#fde68a'); tx('f=' + (convex ? '+' : '−') + fa, X, AY + 30, '#fde68a', 'center', 10); const X2 = x0 + s * 2 * fa * sc; if (X2 > 10 && X2 < W - 10) {
                cx.fillStyle = '#f59e0b';
                cx.beginPath();
                cx.arc(X2, AY, 3, 0, 7);
                cx.fill();
                tx('2' + l, X2, AY - 9, '#fcd34d', 'center', 10);
            } });
            const ox = x0 - u * sc, ty = AY - h, arrow = (X, Y, col, dash) => { ln(X, AY, X, Y, col, dash, 3); const s = Y < AY ? 1 : -1; cx.fillStyle = col; cx.beginPath(); cx.moveTo(X, Y); cx.lineTo(X - 6, Y + 10 * s); cx.lineTo(X + 6, Y + 10 * s); cx.closePath(); cx.fill(); };
            arrow(ox, ty, '#fbbf24');
            tx('الجسم', ox, AY + 46, '#fbbf24');
            let ix = 0, iy = 0;
            if (!inf) {
                ix = x0 + q * sc;
                iy = AY - h * m;
                const right = (px, py, dx, dy) => { if (dx <= 0.001)
                    return; const t = (W - 8 - px) / dx; ln(px, py, px + dx * t, py + dy * t, ''); };
                const ray = (py, dirx, diry, col) => {
                    ln(ox, ty, x0, py, col);
                    const real = q > 0;
                    if (dirx === null) { }
                    let dx, dy;
                    if (diry === 0) {
                        dx = 1;
                        dy = 0;
                    }
                    else {
                        dx = dirx;
                        dy = diry;
                    }
                    const t = (W - 8 - x0) / dx;
                    ln(x0, py, x0 + dx * t, py + dy * t, col);
                    if (!real)
                        ln(x0, py, ix, iy, col, 1, 1.4);
                };
                // 1) موازٍ للمحور 2) عبر المركز 3) عبر البؤرة
                const real = q > 0, r1 = real ? [ix - x0, iy - (AY - h)] : [x0 - ix, (AY - h) - iy];
                ray(AY - h, r1[0], r1[1], '#38bdf8');
                ln(ox, ty, x0, AY, '#a78bfa');
                {
                    const dx = x0 - ox, dy = AY - ty, t = (W - 8 - x0) / dx;
                    ln(x0, AY, x0 + dx * t, AY + dy * t, '#a78bfa');
                }
                if (!real)
                    ln(x0, AY, ix, iy, '#a78bfa', 1, 1.4);
                if (Math.abs(iy - AY) < 78)
                    ray(iy, 1, 0, '#34d399');
                if (ix > 6 && ix < W - 6 && Math.abs(iy - AY) < 175) {
                    arrow(ix, iy, real ? '#34d399' : '#fb7185', !real);
                    tx('الصورة', ix, iy > AY ? iy + 22 : iy - 14, real ? '#34d399' : '#fb7185');
                }
            }
            else {
                const dx = fa * sc, dy = h;
                [[AY - h, dx, dy], [AY, x0 - ox, AY - ty]].forEach(([py, a, b], i) => { ln(ox, ty, x0, py, i ? '#a78bfa' : '#38bdf8'); const t = (W - 8 - x0) / a; ln(x0, py, x0 + a * t, py + b * t, i ? '#a78bfa' : '#38bdf8'); });
                tx('الأشعة تخرج متوازية: لا تتكون صورة', W / 2, H - 10, '#fde68a', 'center', 12);
            }
            const sg = n => n > 0 ? '+' + n : String(n), P = 100 / F, mm = Math.abs(m);
            let nat, loc, rule;
            if (!convex) {
                nat = 'تقديرية، معتدلة، مصغّرة';
                loc = `على جانب الجسم نفسه، بين العدسة والبؤرة F₁ (على بعد ${Math.abs(q).toFixed(1)} سم من العدسة)`;
                rule = 'العدسة المقعرة تعطي دائمًا صورة تقديرية معتدلة مصغّرة بين العدسة والبؤرة، مهما كان موضع الجسم.';
            }
            else if (inf) {
                nat = 'لا تتكوّن صورة (الأشعة المنكسرة متوازية)';
                loc = 'تقع في اللانهاية';
                rule = 'الجسم عند البؤرة (u = f).';
            }
            else if (q < 0) {
                nat = 'تقديرية، معتدلة، مكبّرة';
                loc = `على جانب الجسم نفسه، أبعد من الجسم (على بعد ${(-q).toFixed(1)} سم من العدسة)`;
                rule = 'الجسم بين العدسة والبؤرة (u < f): تعمل العدسة كعدسة مكبّرة.';
            }
            else {
                const nm = Math.abs(u - 2 * fa) < .5 ? 'مساوية للجسم' : mm < 1 ? 'مصغّرة' : 'مكبّرة';
                nat = 'حقيقية، مقلوبة، ' + nm;
                loc = Math.abs(u - 2 * fa) < .5 ? `عند 2F₂ تمامًا (v = ${q.toFixed(1)} سم)` : u > 2 * fa ? `بين F₂ و2F₂ (v = ${q.toFixed(1)} سم)` : `بعد 2F₂ (v = ${q.toFixed(1)} سم)`;
                rule = u > 2 * fa ? 'الجسم أبعد من 2F (u > 2f): صورة حقيقية مقلوبة مصغّرة بين F₂ و2F₂.' : Math.abs(u - 2 * fa) < .5 ? 'الجسم عند 2F: صورة حقيقية مقلوبة مساوية للجسم عند 2F₂.' : 'الجسم بين F و2F: صورة حقيقية مقلوبة مكبّرة أبعد من 2F₂.';
            }
            return `📐 ${convex ? 'عدسة محدبة (مجمِّعة)' : 'عدسة مقعرة (مفرِّقة)'}: البعد البؤري f = ${sg(F)} سم (القدرة ${P.toFixed(1)} ديوبتر). البؤرتان F₁ وF₂ على بعد ${fa} سم من مركز العدسة على جانبيها (الإشارة ${convex ? 'موجبة لأن البؤرة حقيقية' : 'سالبة لأن البؤرة تقديرية'}).\n📍 مكان الصورة: ${loc}.\n🔍 صفات الصورة: ${nat}${inf ? '' : `، التكبير m = ${m.toFixed(2)} (طول الصورة ${(mm * 100).toFixed(0)}% من طول الجسم)`}.\n✏️ العلاقات: 1/f = 1/u + 1/v ⟹ ${inf ? '1/v = 0' : `v = ${q.toFixed(1)} سم`}، m = −v/u. ${rule}\n🎨 الأشعة: الأزرق موازٍ للمحور، البنفسجي عبر المركز، الأخضر عبر البؤرة. الخط المتقطع امتداد وهمي للأشعة (صورة تقديرية).`;
        })};
