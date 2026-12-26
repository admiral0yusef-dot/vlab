window.__yqX["cbf658097c"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, m = v.m, I0 = .25 + v.l * .07, hs = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
            h.bg(W, H);
            cx.fillStyle = '#334155';
            cx.fillRect(18, 150, 62, 40);
            cx.fillStyle = '#fbbf24';
            cx.fillRect(80, 156, 10, 28);
            h.T('مصدر الضوء', 50, 208, '#e2e8f0', 11);
            const bx = 215, bw = 200, by = 95, bh = 165, ly = 125, beam = (x1, x2, a) => { cx.fillStyle = `rgba(253,230,138,${a})`; cx.fillRect(x1, 156, x2 - x1, 28); };
            beam(90, bx, Math.min(.8, I0));
            const lc = ['rgba(120,190,255,.22)', 'rgba(190,230,150,.28)', 'rgba(200,170,240,.34)'][m];
            cx.fillStyle = lc;
            cx.fillRect(bx + 3, ly, bw - 6, by + bh - ly);
            beam(bx, bx + bw, [.1, .2, .16][m] * I0 * 2);
            const n = m == 0 ? 70 : m == 1 ? 22 + v.d * 9 : 8 + v.d * 3;
            for (let i = 0; i < n; i++) {
                const px = bx + 10 + hs(i) * (bw - 20), py0 = ly + 8 + hs(i + 50) * (by + bh - ly - 16);
                let py = py0, pxx = px;
                if (m == 1) {
                    pxx += Math.sin(T0 * 2.2 + i) * 3;
                    py += Math.cos(T0 * 1.7 + i * 2) * 3;
                }
                else if (m == 2) {
                    py = Math.min(by + bh - 8, py0 + ((T0 * 5 + i * 7) % 40) * .6);
                }
                const inb = Math.abs(py - 170) < 18;
                if (m == 0) {
                    cx.fillStyle = 'rgba(200,230,255,.25)';
                    cx.beginPath();
                    cx.arc(pxx, py, 1, 0, 7);
                    cx.fill();
                }
                else {
                    const r = m == 1 ? 2.1 : 3 + hs(i + 9) * 4;
                    cx.fillStyle = inb ? `rgba(255,250,200,${.6 + .4 * I0})` : (m == 1 ? 'rgba(250,250,255,.45)' : 'rgba(120,90,60,.8)');
                    cx.beginPath();
                    if (m == 1)
                        cx.arc(pxx, py, r, 0, 7);
                    else {
                        for (let a = 0; a < 6; a++) {
                            const q = r * (.7 + .5 * hs(i * 7 + a));
                            cx.lineTo(pxx + q * Math.cos(a * 1.047), py + q * Math.sin(a * 1.047));
                        }
                        cx.closePath();
                    }
                    cx.fill();
                    if (inb) {
                        cx.strokeStyle = `rgba(255,244,170,${.35 * I0 * 1.6})`;
                        cx.lineWidth = 1;
                        for (let a = 0; a < 6; a++) {
                            const an = a * 1.05 + T0 * 3 + i, l = 6 + 4 * Math.sin(T0 * 5 + i + a);
                            cx.beginPath();
                            cx.moveTo(pxx, py);
                            cx.lineTo(pxx + l * Math.cos(an), py + l * Math.sin(an));
                            cx.stroke();
                        }
                    }
                }
            }
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bx, by);
            cx.lineTo(bx + 4, by + bh);
            cx.lineTo(bx + bw - 4, by + bh);
            cx.lineTo(bx + bw, by);
            cx.stroke();
            const tr = [1, .62, .2][m];
            beam(bx + bw, 470, Math.min(.8, I0 * tr));
            cx.fillStyle = '#e5e7eb';
            cx.fillRect(470, 100, 8, 150);
            cx.fillStyle = `rgba(253,230,138,${Math.min(1, I0 * tr * 1.2)})`;
            cx.beginPath();
            cx.arc(474, 170, 12, 0, 7);
            cx.fill();
            h.T(['محلول حقيقي', 'مخلوط غروي', 'مخلوط معلق'][m], bx + bw / 2, by - 10, '#bff3ff', 13);
            h.T('الضوء النافذ ' + Math.round(tr * 100) + '%', 474, 266, '#fde68a', 10);
            const cxi = 548, cyi = 88, r = 40;
            cx.fillStyle = '#071827';
            cx.strokeStyle = '#7dd3fc';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.arc(cxi, cyi, r, 0, 7);
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.arc(cxi, cyi, r - 2, 0, 7);
            cx.clip();
            for (let i = 0; i < (m == 0 ? 30 : m == 1 ? 9 : 4); i++) {
                const qx = cxi - 30 + hs(i + 7) * 60, qy = cyi - 30 + hs(i + 17) * 60;
                cx.fillStyle = m == 2 ? 'rgba(150,110,70,.95)' : 'rgba(240,250,255,.85)';
                cx.beginPath();
                if (m == 2) {
                    for (let a = 0; a < 7; a++) {
                        const q = 9 * (.7 + .5 * hs(i * 9 + a));
                        cx.lineTo(qx + q * Math.cos(a * .9), qy + q * Math.sin(a * .9));
                    }
                    cx.closePath();
                }
                else
                    cx.arc(qx, qy, m == 0 ? 1.4 : 4, 0, 7);
                cx.fill();
            }
            cx.restore();
            h.T('تكبير الجسيمات', cxi, cyi - r - 8, '#7dd3fc', 11);
            h.T(['أقل من 1 nm', 'من 1 إلى 1000 nm', 'أكبر من 1000 nm'][m], cxi, cyi + r + 16, '#fde68a', 11);
            h.T(['الضوء يمر دون أن يظهر مساره', 'يظهر مسار الضوء بسبب التشتت', 'تشتت قوي ويقل الضوء النافذ وتترسب الجسيمات'][m], W / 2, H - 12, '#f8fafc', 12);
            return `${['المحلول الحقيقي: الجسيمات (أيونات أو جزيئات) أصغر من 1 nm، لا تشتت الضوء فلا يظهر مساره، ومخلوطه متجانس لا يترسب ولا يُفصل بالترشيح.', 'المخلوط الغروي: حجم الجسيمات بين 1 و1000 nm، فهي كبيرة بما يكفي لتشتيت الضوء وتظهر حزمة الضوء داخل المخلوط (تأثير تندال)، ولا تترسب مع الزمن ولا تُفصل بورق الترشيح العادي، مثل الحليب والضباب.', 'المخلوط المعلق: الجسيمات أكبر من 1000 nm فتشتت الضوء بقوة وتحجبه، وتترسب مع الزمن ويمكن فصلها بالترشيح، مثل ماء الطين.'][m]}\nتأثير تندال: تشتت الجسيمات الغروية الضوء في جميع الاتجاهات فنرى مساره. زيادة التركيز أو شدة الضوء تزيد وضوح الحزمة.`;
        })};
