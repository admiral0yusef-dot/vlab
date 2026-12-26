window.__yqX["a28861d0c4"]=function(__e){return (function(v, t) {
            const h = YQH(cx), TR = [{ A: 'T', n: ['ساق طويلة', 'ساق قصيرة'], g: ['T', 't'] }, { A: 'P', n: ['أزهار بنفسجية', 'أزهار بيضاء'], g: ['P', 'p'] }, { A: 'Y', n: ['بذور صفراء', 'بذور خضراء'], g: ['Y', 'y'] }, { A: 'R', n: ['بذور ملساء (مستديرة)', 'بذور مجعّدة'], g: ['R', 'r'] }], t1 = v.t | 0, t2 = t1 == 3 ? 2 : 3, di = v.di === 1, hs = i => { const q = Math.sin(i * 43.7 + v.p * 7 + v.q * 3.1 + t1 * 5) * 43758.5453; return q - Math.floor(q); };
            const GN = ['TT', 'Tt', 'tt'];
            const gt = (tr, k) => [TR[tr].g[0] + TR[tr].g[0], TR[tr].g[0] + TR[tr].g[1], TR[tr].g[1] + TR[tr].g[1]][k];
            const icon = (tr, dom, x, y, z) => {
                cx.save();
                cx.translate(x, y);
                cx.scale(z, z);
                if (tr == 0) {
                    const L = dom ? 34 : 15;
                    cx.strokeStyle = '#4ade80';
                    cx.lineWidth = 3.5;
                    cx.lineCap = 'round';
                    cx.beginPath();
                    cx.moveTo(0, 16);
                    cx.lineTo(0, 16 - L);
                    cx.stroke();
                    cx.fillStyle = '#22c55e';
                    for (let i = 0; i < (dom ? 3 : 2); i++) {
                        cx.beginPath();
                        cx.ellipse(-7, 12 - i * 11, 7, 3, -.5, 0, 7);
                        cx.ellipse(7, 6 - i * 11, 7, 3, .5, 0, 7);
                        cx.fill();
                    }
                    cx.fillStyle = '#92400e';
                    cx.fillRect(-9, 16, 18, 5);
                }
                else if (tr == 1) {
                    for (let i = 0; i < 5; i++) {
                        const a = i * 1.2566;
                        cx.fillStyle = dom ? '#8b5cf6' : '#f8fafc';
                        cx.strokeStyle = dom ? '#6d28d9' : '#cbd5e1';
                        cx.beginPath();
                        cx.arc(Math.cos(a) * 9, Math.sin(a) * 9 - 2, 7, 0, 7);
                        cx.fill();
                        cx.stroke();
                    }
                    cx.fillStyle = '#fde047';
                    cx.beginPath();
                    cx.arc(0, -2, 4, 0, 7);
                    cx.fill();
                }
                else if (tr == 2) {
                    cx.fillStyle = '#4d7c0f';
                    cx.beginPath();
                    cx.ellipse(0, 0, 22, 8, 0, 0, 7);
                    cx.fill();
                    for (let i = -1; i <= 1; i++) {
                        cx.fillStyle = dom ? '#facc15' : '#4ade80';
                        cx.strokeStyle = '#14532d';
                        cx.beginPath();
                        cx.arc(i * 12, 0, 5.5, 0, 7);
                        cx.fill();
                        cx.stroke();
                    }
                }
                else {
                    cx.fillStyle = '#d6b36b';
                    cx.strokeStyle = '#92400e';
                    cx.lineWidth = 1.5;
                    cx.beginPath();
                    if (dom)
                        cx.arc(0, 0, 12, 0, 7);
                    else {
                        for (let a = 0; a <= 6.28; a += .35) {
                            const r = 11 + 2.6 * Math.sin(a * 5);
                            cx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                        }
                    }
                    cx.closePath();
                    cx.fill();
                    cx.stroke();
                    if (!dom) {
                        cx.beginPath();
                        cx.moveTo(-8, -3);
                        cx.lineTo(6, 1);
                        cx.moveTo(-6, 5);
                        cx.lineTo(8, -5);
                        cx.stroke();
                    }
                    else {
                        cx.fillStyle = 'rgba(255,255,255,.5)';
                        cx.beginPath();
                        cx.arc(-4, -4, 3, 0, 7);
                        cx.fill();
                    }
                }
                cx.restore();
            };
            const gam = (g1, g2) => { const a = g1[0] === g1[1] ? [g1[0]] : [g1[0], g1[1]], b = g2 ? (g2[0] === g2[1] ? [g2[0]] : [g2[0], g2[1]]) : [null]; const o = []; (g1[0] === g1[1] ? [g1[0], g1[0]] : [g1[0], g1[1]]).forEach(x => (g2 ? (g2[0] === g2[1] ? [g2[0], g2[0]] : [g2[0], g2[1]]) : [null]).forEach(y => o.push([x, y]))); return o; };
            let p1 = [gt(t1, v.p | 0), di ? gt(t2, v.p | 0) : null], p2 = [gt(t1, v.q | 0), di ? gt(t2, v.q | 0) : null];
            const cross = (a, b) => { const ga = gam(a[0], a[1]), gb = gam(b[0], b[1]), cells = []; ga.forEach((x, i) => gb.forEach((y, j) => { const mk = (u, w) => [u, w].sort((m, n) => m === m.toUpperCase() ? -1 : 1).join(''); cells.push({ g1: mk(x[0], y[0]), g2: di ? mk(x[1], y[1]) : null, i, j }); })); return { ga, gb, cells }; };
            let C = cross(p1, p2), gen2 = false;
            if (v.g === 2) {
                const cnt = {};
                C.cells.forEach(c => { const k = c.g1 + '|' + c.g2; cnt[k] = (cnt[k] || 0) + 1; });
                const best = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0].split('|');
                p1 = p2 = [best[0], di ? best[1] : null];
                C = cross(p1, p2);
                gen2 = true;
            }
            const dom = g => g[0] === g[0].toUpperCase(), cls = c => (dom(c.g1) ? 0 : 1) + (di ? (dom(c.g2) ? 0 : 2) : 0), NC = di ? 4 : 2, tot = C.cells.length, cnt = [0, 0, 0, 0];
            C.cells.forEach(c => cnt[cls(c)]++);
            h.bg(W, H, '#102a1a', '#09170e');
            h.T(gen2 ? 'الآباء: أفراد F1' : 'الآباء (P)', 160, 22, '#bbf7d0', 12);
            [[p1, 60], [p2, 260]].forEach(([p, x], k) => { const g = p[0] + (di ? p[1] : ''); h.T((k ? '♀ ' : '♂ ') + g, x + 30, 66, '#fcd34d', 12); icon(t1, dom(p[0]), x, 46, .9); if (di)
                icon(t2, dom(p[1]), x + 34, 46, .9); h.T((dom(p[0]) ? TR[t1].n[0] : TR[t1].n[1]) + (di ? ' + ' + (dom(p[1]) ? TR[t2].n[0] : TR[t2].n[1]) : ''), x + (di ? 16 : 0), 86, '#cbd5e1', 9); });
            h.T('×', 210, 56, '#fff', 18);
            const cs = di ? 40 : 62, ox = 48, oy = 122;
            C.ga.forEach((x, i) => h.T(x[0] + (di ? x[1] : ''), ox + cs / 2 + i * cs, oy - 6, '#86efac', di ? 11 : 15));
            C.gb.forEach((y, j) => h.T(y[0] + (di ? y[1] : ''), ox - 20, oy + cs / 2 + j * cs + 4, '#fde68a', di ? 11 : 15));
            C.cells.forEach(c => { const x = ox + c.i * cs, y = oy + c.j * cs, k = cls(c); cx.fillStyle = ['rgba(74,222,128,.26)', 'rgba(250,204,21,.26)', 'rgba(96,165,250,.26)', 'rgba(244,114,182,.26)'][k]; cx.fillRect(x, y, cs, cs); cx.strokeStyle = '#cbd5e1'; cx.strokeRect(x, y, cs, cs); if (di) {
                h.T(c.g1 + c.g2, x + cs / 2, y + 14, '#fff', 10);
                icon(t1, dom(c.g1), x + 11, y + 30, .42);
                icon(t2, dom(c.g2), x + 29, y + 30, .42);
            }
            else {
                h.T(c.g1, x + cs / 2, y + 16, '#fff', 14);
                icon(t1, dom(c.g1), x + cs / 2, y + 38, .6);
            } });
            h.T(gen2 ? 'الجيل الثاني F2' : 'الجيل الأول F1 (النسل)', ox + cs * C.ga.length / 2, oy + cs * C.gb.length + 16, '#bff3ff', 11);
            const names = di ? [`${TR[t1].n[0]} + ${TR[t2].n[0]}`, `${TR[t1].n[0]} + ${TR[t2].n[1]}`, `${TR[t1].n[1]} + ${TR[t2].n[0]}`, `${TR[t1].n[1]} + ${TR[t2].n[1]}`] : [TR[t1].n[0], TR[t1].n[1]], obs = [0, 0, 0, 0];
            for (let i = 0; i < v.n; i++) {
                const c = C.cells[Math.floor(hs(i) * tot) % tot];
                obs[cls(c)]++;
            }
            const rx = 330;
            h.T('الطرز الشكلية للنسل', rx + 150, 22, '#bff3ff', 12);
            for (let k = 0; k < NC; k++) {
                const y = 48 + k * (di ? 46 : 78), col = ['#4ade80', '#facc15', '#60a5fa', '#f472b6'][k];
                cx.fillStyle = 'rgba(255,255,255,.06)';
                cx.fillRect(rx, y - 18, 300, di ? 40 : 70);
                icon(t1, k % 2 == 0, rx + 22, y + (di ? 2 : 10), di ? .7 : 1);
                if (di)
                    icon(t2, k < 2, rx + 54, y + 2, .7);
                h.T(names[k], rx + (di ? 84 : 60), y + (di ? -2 : -2), '#e2e8f0', 10, 'left');
                const e = cnt[k] / tot;
                h.T(`متوقع ${cnt[k]}/${tot} (${(e * 100).toFixed(1)}%)`, rx + (di ? 84 : 60), y + 12, col, 10, 'left');
                cx.fillStyle = '#1e293b';
                cx.fillRect(rx + (di ? 84 : 60), y + (di ? 18 : 22), 200, 6);
                cx.fillStyle = col;
                cx.fillRect(rx + (di ? 84 : 60), y + (di ? 18 : 22), 200 * e, 6);
                cx.fillStyle = '#fff';
                cx.fillRect(rx + (di ? 84 : 60) + 200 * obs[k] / v.n - 1, y + (di ? 15 : 19), 3, 12);
                if (!di)
                    h.T(`في عينة من ${v.n}: ${obs[k]} (${(obs[k] / v.n * 100).toFixed(0)}%)`, rx + 60, y + 42, '#94a3b8', 10, 'left');
            }
            const ratio = cnt.slice(0, NC).filter(x => x > 0).join(' : ');
            h.T(`النسبة المظهرية المتوقعة = ${ratio}`, rx + 150, H - 30, '#fde68a', 13);
            h.T('الخط الأبيض = ما ظهر في العينة العشوائية', rx + 150, H - 12, '#94a3b8', 10);
            const gs = C.cells.reduce((o, c) => { const k = c.g1 + (c.g2 || ''); o[k] = (o[k] || 0) + 1; return o; }, {});
            return `قوانين مندل: لكل صفة أليلان؛ الأليل السائد (${TR[t1].g[0]}: ${TR[t1].n[0]}) يُخفي المتنحي (${TR[t1].g[1]}: ${TR[t1].n[1]}) في الحالة الخليطة، فيظهر المتنحي فقط في النقي المتنحي. تنفصل الأليلات عند تكوين الأمشاج (قانون الفصل) فتنتج أمشاج مختلفة. ${gen2 ? 'تزاوج أفراد الجيل الأول F1 ينتج الجيل الثاني F2.' : 'الجيل الأول F1 ناتج عن تزاوج الأبوين.'} الطرز الجينية المتوقعة: ${Object.entries(gs).map(([k, x]) => k + '×' + x).join('، ')} (من ${tot}). النسبة المظهرية المتوقعة ${ratio}${di ? ' — في التهجين الثنائي لـ AaBb × AaBb تظهر النسبة 9:3:3:1 لأن الصفتين تتوزعان باستقلال (قانون التوزيع المستقل)' : ' — لتزاوج الخليطين Tt × Tt تظهر النسبة 3:1'}. العينة العشوائية قد تنحرف عن النسبة المتوقعة، وتقترب منها كلما زاد عدد النسل.`;
        })};
