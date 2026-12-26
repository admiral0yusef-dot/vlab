window.__yqX["5eed457cd6"]=function(__e){return (function(v, t) {
            const h = YQH(cx), n = v.k, s = v.s, mei = v.t === 1, hs = i => { const q = Math.sin(i * 57.3 + 11.7) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H, '#12102a', '#0a0a1c');
            const cell = (x, y, w, hh, a) => { const g = cx.createRadialGradient(x, y, 10, x, y, Math.max(w, hh)); g.addColorStop(0, 'rgba(120,200,160,.30)'); g.addColorStop(1, 'rgba(60,140,110,.10)'); cx.fillStyle = g; cx.strokeStyle = a || '#86efac'; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(x, y, w, hh, 0, 0, 7); cx.fill(); cx.stroke(); };
            const ch = (x, y, ang, col, dbl, sz) => { cx.save(); cx.translate(x, y); cx.rotate(ang); cx.strokeStyle = col; cx.lineWidth = 4; cx.lineCap = 'round'; const L = sz || 13; if (dbl) {
                cx.beginPath();
                cx.moveTo(-L, -L * .9);
                cx.quadraticCurveTo(0, -1, L, L * .9);
                cx.moveTo(L, -L * .9);
                cx.quadraticCurveTo(0, 1, -L, L * .9);
                cx.stroke();
            }
            else {
                cx.beginPath();
                cx.moveTo(0, -L);
                cx.lineTo(0, L);
                cx.stroke();
            } cx.fillStyle = '#fde68a'; cx.beginPath(); cx.arc(0, 0, 2.4, 0, 7); cx.fill(); cx.restore(); };
            const col = i => i % 2 ? '#60a5fa' : '#f87171', N = 2 * n, rowY = (i, m, gap) => 165 + (i - (m - 1) / 2) * gap;
            const cent = (x, y) => { cx.fillStyle = '#fbbf24'; cx.fillRect(x - 3, y - 3, 6, 6); };
            const fiber = (a, b) => { cx.strokeStyle = 'rgba(250,204,21,.35)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); };
            let lab = '', dna = '';
            if (!mei) {
                if (s == 0) {
                    cell(320, 165, 170, 120);
                    cx.setLineDash([]);
                    cx.strokeStyle = '#c4b5fd';
                    cx.lineWidth = 2;
                    cx.beginPath();
                    cx.arc(320, 165, 62, 0, 7);
                    cx.stroke();
                    for (let i = 0; i < N * 5; i++) {
                        const a = hs(i) * 6.28, r = hs(i + 9) * 52;
                        cx.fillStyle = i % 2 ? 'rgba(96,165,250,.55)' : 'rgba(248,113,113,.55)';
                        cx.beginPath();
                        cx.arc(320 + r * Math.cos(a), 165 + r * Math.sin(a), 2, 0, 7);
                        cx.fill();
                    }
                    dna = 'DNA: 2C → 4C (يتضاعف)';
                }
                if (s == 1) {
                    cell(320, 165, 170, 120);
                    cx.setLineDash([5, 5]);
                    cx.strokeStyle = '#c4b5fd';
                    cx.beginPath();
                    cx.arc(320, 165, 64, 0, 7);
                    cx.stroke();
                    cx.setLineDash([]);
                    for (let i = 0; i < N; i++)
                        ch(280 + hs(i) * 80, 130 + hs(i + 5) * 70, hs(i + 3) * 3, col(i), 1);
                    cent(180, 165);
                    cent(460, 165);
                    dna = 'DNA: 4C';
                }
                if (s == 2) {
                    cell(320, 165, 170, 120);
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 22);
                        fiber([190, 165], [320, y]);
                        fiber([450, 165], [320, y]);
                        ch(320, y, 1.57, col(i), 1);
                    }
                    cent(190, 165);
                    cent(450, 165);
                    dna = 'DNA: 4C';
                }
                if (s == 3) {
                    cell(320, 165, 215, 115);
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 22);
                        fiber([150, 165], [250, y]);
                        fiber([490, 165], [390, y]);
                        ch(250, y, 0, col(i), 0);
                        ch(390, y, 0, col(i), 0);
                    }
                    cent(150, 165);
                    cent(490, 165);
                    dna = 'DNA: 4C → 2C لكل قطب';
                }
                if (s == 4) {
                    cell(215, 165, 100, 110);
                    cell(425, 165, 100, 110);
                    cx.strokeStyle = '#fde68a';
                    cx.setLineDash([4, 4]);
                    cx.beginPath();
                    cx.moveTo(320, 70);
                    cx.lineTo(320, 260);
                    cx.stroke();
                    cx.setLineDash([]);
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 17);
                        ch(200 + hs(i) * 30, y, 0, col(i), 0, 9);
                        ch(410 + hs(i + 2) * 30, y, 0, col(i), 0, 9);
                    }
                    dna = 'DNA: 2C لكل نواة';
                }
                if (s == 5) {
                    cell(210, 165, 85, 100);
                    cell(430, 165, 85, 100);
                    cx.strokeStyle = '#c4b5fd';
                    cx.lineWidth = 2;
                    [[210], [430]].forEach(p => { cx.beginPath(); cx.arc(p[0], 165, 46, 0, 7); cx.stroke(); });
                    for (let i = 0; i < N; i++) {
                        const y = rowY(i, N, 17);
                        ch(195 + hs(i) * 28, y, 0, col(i), 0, 9);
                        ch(415 + hs(i + 2) * 28, y, 0, col(i), 0, 9);
                    }
                    dna = 'خليتان بنتان، كل منهما 2n = ' + N;
                }
                lab = ['الطور البيني: تضاعف DNA', 'الطور التمهيدي: تكثّف الصبغيات واختفاء الغلاف النووي', 'الطور الاستوائي: اصطفاف الصبغيات على خط الاستواء', 'الطور الانفصالي: انفصال الكروماتيدات الشقيقة نحو القطبين', 'الطور النهائي وانقسام السيتوبلازم', 'خليتان بنتان متطابقتان وراثيًا'][s];
            }
            else {
                const pair = (x, y, i, cross) => { ch(x - 8, y, 0, '#f87171', 1, 12); ch(x + 8, y, 0, '#60a5fa', 1, 12); if (cross) {
                    cx.strokeStyle = '#fde68a';
                    cx.lineWidth = 2;
                    cx.beginPath();
                    cx.moveTo(x - 8, y - 2);
                    cx.lineTo(x + 8, y + 2);
                    cx.stroke();
                } };
                if (s == 0) {
                    cell(320, 165, 170, 120);
                    cx.setLineDash([5, 5]);
                    cx.strokeStyle = '#c4b5fd';
                    cx.beginPath();
                    cx.arc(320, 165, 64, 0, 7);
                    cx.stroke();
                    cx.setLineDash([]);
                    for (let i = 0; i < n; i++)
                        pair(285 + hs(i) * 70, 125 + hs(i + 4) * 80, i, 1);
                    h.T('العبور (تبادل أجزاء بين الكروماتيدات)', 320, 262, '#fde68a', 11);
                    dna = '4C: أزواج متماثلة متقاربة';
                }
                if (s == 1) {
                    cell(320, 165, 170, 120);
                    for (let i = 0; i < n; i++) {
                        const y = rowY(i, n, 34);
                        fiber([190, 165], [312, y]);
                        fiber([450, 165], [328, y]);
                        pair(320, y, i, 0);
                    }
                    cent(190, 165);
                    cent(450, 165);
                    dna = '4C';
                }
                if (s == 2) {
                    cell(320, 165, 215, 115);
                    for (let i = 0; i < n; i++) {
                        const y = rowY(i, n, 34);
                        fiber([150, 165], [250, y]);
                        fiber([490, 165], [390, y]);
                        ch(250, y, 0, '#f87171', 1, 12);
                        ch(390, y, 0, '#60a5fa', 1, 12);
                    }
                    cent(150, 165);
                    cent(490, 165);
                    dna = 'انفصال الصبغيات المتماثلة (لا الكروماتيدات)';
                }
                if (s == 3) {
                    cell(215, 165, 100, 110);
                    cell(425, 165, 100, 110);
                    for (let i = 0; i < n; i++) {
                        const y = rowY(i, n, 34);
                        ch(215, y, 0, '#f87171', 1, 12);
                        ch(425, y, 0, '#60a5fa', 1, 12);
                    }
                    dna = 'خليتان أحاديتا المجموعة n، كل صبغي مضاعف (2C)';
                }
                if (s == 4) {
                    cell(215, 165, 100, 110);
                    cell(425, 165, 100, 110);
                    for (let i = 0; i < n; i++) {
                        const x = 215, y = rowY(i, n, 34);
                        ch(x - 0, y - 18, 0, '#f87171', 0, 9);
                        ch(x, y + 18, 0, '#f87171', 0, 9);
                        ch(425, y - 18, 0, '#60a5fa', 0, 9);
                        ch(425, y + 18, 0, '#60a5fa', 0, 9);
                    }
                    dna = 'انفصال الكروماتيدات الشقيقة في كل خلية';
                }
                if (s == 5) {
                    [[150, 95], [490, 95], [150, 235], [490, 235]].forEach((p, j) => { cell(p[0], p[1], 72, 62); for (let i = 0; i < n; i++)
                        ch(p[0] - 14 + i * 10, p[1], 0, j % 2 ? '#60a5fa' : '#f87171', 0, 10); });
                    dna = '4 خلايا أحادية n، لكل منها تركيب وراثي مختلف';
                }
                lab = ['الطور التمهيدي I: تزاوج الصبغيات المتماثلة والعبور', 'الطور الاستوائي I: الأزواج على خط الاستواء', 'الطور الانفصالي I: انفصال الصبغيات المتماثلة', 'الطور النهائي I: خليتان n', 'الطور الانفصالي II: انفصال الكروماتيدات', '4 خلايا أحادية n'][s];
            }
            h.T(lab, W - 14, 24, '#bff3ff', 13, 'right');
            h.T(`${mei ? 'الانقسام المنصّف' : 'الانقسام المتساوي'} · 2n = ${N} · ${dna}`, 320, H - 10, '#fde68a', 12);
            h.T('● أحمر: صبغي من الأم · ● أزرق: صبغي من الأب · ▪ سنترومير', 320, H - 28, '#94a3b8', 10);
            return mei ? 'الانقسام المنصّف يختزل عدد الصبغيات إلى النصف (2n → n) عبر انقسامين متتاليين، وينتج 4 خلايا مختلفة وراثيًا بفضل العبور والتوزيع العشوائي للصبغيات المتماثلة؛ وهو أساس تكوين الأمشاج. ' + lab + '.' : 'الانقسام المتساوي ينتج خليتين بنتين متطابقتين لهما العدد نفسه من الصبغيات (2n)، ويُستخدم في النمو وتعويض الخلايا التالفة. المراحل: بيني ← تمهيدي ← استوائي ← انفصالي ← نهائي. المرحلة الآن: ' + lab + '.';
        })};
