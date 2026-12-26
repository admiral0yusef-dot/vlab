window.__yqX["bc4c3a1628"]=function(__e){return (function(v, t) {
                const h = YQH(cx), T0 = t || performance.now() / 1000, wf = v.w <= 70 ? v.w / 70 : Math.max(.35, 1 - (v.w - 70) / 50), lf = Math.min(1, v.l / 80), rate = Math.min(wf, lf), day = (T0 * 1.6) % 28, gr = rate * (1 - Math.exp(-day / 9)), ht = gr * 150, lim = wf < lf ? 'الماء' : lf < wf ? 'الضوء' : 'متوازنان';
                h.bg(W, H, '#0e2a3d', '#0a1a2a');
                cx.fillStyle = `rgba(253,224,71,${.15 + v.l / 150})`;
                cx.beginPath();
                cx.arc(70, 60, 18 + v.l / 6, 0, 7);
                cx.fill();
                for (let i = 0; i < 8; i++) {
                    const a = i * .785;
                    cx.strokeStyle = `rgba(253,224,71,${v.l / 160})`;
                    cx.beginPath();
                    cx.moveTo(70 + (30 + v.l / 6) * Math.cos(a), 60 + (30 + v.l / 6) * Math.sin(a));
                    cx.lineTo(70 + (40 + v.l / 5) * Math.cos(a), 60 + (40 + v.l / 5) * Math.sin(a));
                    cx.stroke();
                }
                cx.fillStyle = '#7c4a2a';
                cx.fillRect(215, 250, 150, 60);
                cx.fillStyle = '#5b3a1f';
                cx.fillRect(215, 250, 150, 60 * (1 - .0));
                cx.fillStyle = `rgba(56,130,200,${v.w / 180})`;
                cx.fillRect(215, 250, 150, 60);
                cx.strokeStyle = '#a16207';
                cx.lineWidth = 3;
                cx.strokeRect(215, 250, 150, 60);
                const rl = 20 + rate * 45;
                cx.strokeStyle = '#e5d3b3';
                cx.lineWidth = 2;
                for (let i = -3; i <= 3; i++) {
                    cx.beginPath();
                    cx.moveTo(290, 252);
                    cx.quadraticCurveTo(290 + i * 10, 252 + rl * .5, 290 + i * 18, 252 + rl);
                    cx.stroke();
                }
                const green = `hsl(${70 + lf * 55},${40 + lf * 30}%,${30 + lf * 14}%)`, droop = (1 - wf) * .9;
                cx.strokeStyle = lf < .4 ? '#c7d27a' : green;
                cx.lineWidth = 5;
                cx.lineCap = 'round';
                cx.beginPath();
                cx.moveTo(290, 250);
                cx.quadraticCurveTo(290, 250 - ht * .5, 290 + droop * 18, 250 - ht);
                cx.stroke();
                const nl = Math.floor(gr * 8);
                for (let i = 0; i < nl; i++) {
                    const y = 250 - (i + 1) * ht / (nl + 1), s = i % 2 ? 1 : -1;
                    cx.save();
                    cx.translate(290 + droop * 18 * (i / nl), y);
                    cx.rotate(s * (.5 + droop * 1.1));
                    cx.fillStyle = green;
                    cx.beginPath();
                    cx.ellipse(s * 18, 0, 20, 7, 0, 0, 7);
                    cx.fill();
                    cx.restore();
                }
                if (rate < .08)
                    h.T('لا نمو', 290, 230, '#fca5a5', 12);
                for (let i = 0; i < Math.round(v.w / 20); i++) {
                    const y = (T0 * 60 + i * 40) % 80;
                    cx.fillStyle = 'rgba(125,211,252,.8)';
                    cx.beginPath();
                    cx.arc(245 + i * 18, 175 + y, 2.5, 0, 7);
                    cx.fill();
                }
                [['الماء', wf, '#38bdf8'], ['الضوء', lf, '#fde047'], ['معدل النمو', rate, '#4ade80']].forEach((b, i) => { const y = 60 + i * 34; h.T(b[0], W - 14, y, '#e2e8f0', 12, 'right'); cx.fillStyle = '#1e293b'; cx.fillRect(W - 210, y + 6, 190, 9); cx.fillStyle = b[2]; cx.fillRect(W - 210, y + 6, 190 * b[1], 9); });
                h.T('العامل المحدِّد: ' + lim, W - 14, 176, '#fca5a5', 13, 'right');
                h.T(`اليوم ${day.toFixed(0)} من 28 · الارتفاع ≈ ${(gr * 30).toFixed(1)} cm`, W - 14, 200, '#fde68a', 12, 'right');
                cx.strokeStyle = '#475569';
                cx.strokeRect(400, 222, 220, 86);
                cx.strokeStyle = '#4ade80';
                cx.beginPath();
                for (let d = 0; d <= 28; d += 1) {
                    const y = 308 - rate * (1 - Math.exp(-d / 9)) * 82;
                    d ? cx.lineTo(400 + d / 28 * 220, y) : cx.moveTo(400, y);
                }
                cx.stroke();
                cx.fillStyle = '#fff';
                cx.beginPath();
                cx.arc(400 + day / 28 * 220, 308 - gr * 82, 4, 0, 7);
                cx.fill();
                return `النمو يتحدد بالعامل الأقل توفرًا (قانون العامل المحدِّد): الماء ${v.w}% (استجابة ${(wf * 100).toFixed(0)}%) والضوء ${v.l}% (استجابة ${(lf * 100).toFixed(0)}%) فالعامل المحدِّد الآن: ${lim}. قلة الماء تُذبل النبات، وزيادته الشديدة تختنق بها الجذور لنقص الأكسجين، وقلة الضوء تُضعف البناء الضوئي فيصفرّ الورق ويطول الساق شاحبًا. أفضل نمو عند ماء معتدل (نحو 60–70%) وضوء كافٍ.`;
            })};
