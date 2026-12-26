window.__yqX["95f2c528e4"]=function(__e){var digestiveAtlasImg=__e.digestiveAtlasImg,drawPanel=__e.drawPanel;return (function (v, t) {
            const p = v.p, ix = p < 8 ? 0 : p < 20 ? 1 : p < 43 ? 2 : p < 78 ? 3 : 4;
            const stages = [
                { name: 'الفم والبلع', time: 'ثوانٍ إلى أقل من دقيقة', desc: 'المضغ يفتت الطعام واللعاب يرطبه؛ يبدأ الأميلاز اللعابي هضم النشا.' },
                { name: 'المريء', time: 'نحو 5–10 ثوانٍ للبلعة', desc: 'تدفع الحركة الدودية الطعام نحو المعدة؛ لا يعتمد الانتقال على الجاذبية وحدها.' },
                { name: 'المعدة', time: v.f == 2 ? 'غالباً 3–5 ساعات أو أكثر' : 'غالباً 2–4 ساعات', desc: 'يخلط الطعام بالحمض والبيبسين ويبدأ هضم البروتين؛ الوجبة الدسمة قد تؤخر الإفراغ.' },
                { name: 'الأمعاء الدقيقة', time: 'غالباً 3–5 ساعات', desc: 'تُكمل إنزيمات البنكرياس والأمعاء الهضم، وتساعد الصفراء على استحلاب الدهون؛ يمتص معظم المغذيات هنا.' },
                { name: 'الأمعاء الغليظة والمستقيم', time: 'قد تستغرق 12–48 ساعة أو أكثر', desc: 'يمتص الجسم مزيداً من الماء والأملاح وتساهم بكتيريا الأمعاء في تخمير بعض الألياف قبل طرح الفضلات.' }
            ];
            const st = stages[ix];
            const bg = cx.createLinearGradient(0, 0, W, H);
            bg.addColorStop(0, '#071322');
            bg.addColorStop(1, '#102b3d');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, W, H);
            if (digestiveAtlasImg.complete && digestiveAtlasImg.naturalWidth)
                cx.drawImage(digestiveAtlasImg, 10, 7, 235, 300);
            else {
                cx.fillStyle = '#f4c6b8';
                cx.font = '12px Cairo';
                cx.fillText('جاري تحميل النموذج التشريحي…', 18, 150);
            }
            // Animated food marker follows the anatomical route from mouth to intestine.
            const Q = (a, b) => [10 + a / 2.323, 7 + b / 2.323], RT = [[[265, 78], [266, 100]], [[266, 100], [266, 200], [268, 300], [300, 325], [315, 340]], [[315, 340], [400, 368], [428, 396], [385, 428], [300, 425], [240, 408]], [[240, 408], [232, 440], [270, 468], [190, 488], [170, 520], [215, 542], [275, 525], [335, 500], [395, 492], [392, 532], [350, 560], [292, 575], [232, 590], [262, 612], [330, 610], [385, 598], [300, 628], [210, 610], [172, 585]], [[172, 585], [128, 540], [125, 480], [150, 450], [230, 442], [320, 447], [405, 450], [442, 475], [446, 530], [438, 585], [400, 618], [335, 630], [285, 652], [268, 688]]].map(r => r.map(q => Q(q[0], q[1]))), ends = [0, 8, 20, 43, 78, 100], pr = Math.max(0, Math.min(1, (p - ends[ix]) / (ends[ix + 1] - ends[ix]))), route = RT[ix], at = u => { let tot = 0; const L = [0]; for (let j = 1; j < route.length; j++) {
                tot += Math.hypot(route[j][0] - route[j - 1][0], route[j][1] - route[j - 1][1]);
                L.push(tot);
            } let tg = Math.max(0, u) * tot; for (let j = 1; j < route.length; j++) {
                if (tg <= L[j] - L[j - 1] || j == route.length - 1) {
                    const d = L[j] - L[j - 1], w = d ? Math.min(1, tg / d) : 0;
                    return [route[j - 1][0] + (route[j][0] - route[j - 1][0]) * w, route[j - 1][1] + (route[j][1] - route[j - 1][1]) * w];
                }
                tg -= L[j] - L[j - 1];
            } return route[route.length - 1]; };
            const pos = at(pr), fx = pos[0], fy = pos[1];
            for (let q = 5; q >= 1; q--) {
                const tp = at(pr - q * .05);
                cx.globalAlpha = .55 - q * .09;
                cx.fillStyle = '#ffb84d';
                cx.beginPath();
                cx.arc(tp[0], tp[1], 3.6 - q * .4, 0, 7);
                cx.fill();
            }
            cx.globalAlpha = 1;
            cx.save();
            cx.shadowColor = '#ffd166';
            cx.shadowBlur = 18;
            cx.fillStyle = '#ffe38a';
            cx.beginPath();
            cx.arc(fx, fy, 5 + Math.sin(t * 5) * 1.2, 0, 7);
            cx.fill();
            cx.restore();
            cx.font = 'bold 11px Cairo';
            const tw = cx.measureText(st.name).width + 12, lx = fx + 14 + tw < 250 ? fx + 12 : fx - 12 - tw;
            cx.fillStyle = 'rgba(7,19,34,.82)';
            cx.beginPath();
            cx.roundRect(lx, fy - 22, tw, 17, 6);
            cx.fill();
            cx.fillStyle = '#ffe38a';
            cx.textAlign = 'left';
            cx.fillText(st.name, lx + 6, fy - 10);
            drawPanel(260, 9, 365, 91, 'رحلة الطعام داخل الجسم');
            cx.fillStyle = '#69e7c1';
            cx.font = 'bold 15px Cairo';
            cx.textAlign = 'right';
            cx.fillText(st.name, 610, 56);
            cx.fillStyle = '#ffd166';
            cx.font = 'bold 12px Cairo';
            cx.fillText('الزمن التقريبي: ' + st.time, 610, 80);
            cx.textAlign = 'left';
            drawPanel(260, 108, 365, 103, 'ماذا يحدث في هذه المرحلة؟');
            cx.fillStyle = '#d8e9f3';
            cx.font = '12px Cairo';
            const words = String((window.YQtr || String)(st.desc)).split(' ');
            let line = '', yy = 147;
            for (const word of words) {
                const test = line ? line + ' ' + word : word;
                if (cx.measureText(test).width > 330 && line) {
                    cx.fillText(line, 278, yy);
                    line = word;
                    yy += 20;
                }
                else
                    line = test;
            }
            if (line)
                cx.fillText(line, 278, yy);
            drawPanel(260, 219, 365, 48, 'معلومات الوجبة');
            cx.fillStyle = '#c6dbe7';
            cx.font = '11px Cairo';
            cx.fillText('حجم الوجبة: ' + v.m + ' غرام', 278, 259);
            cx.textAlign = 'right';
            cx.fillText(v.f == 0 ? 'وجبة متوازنة' : v.f == 1 ? 'وجبة عالية البروتين' : 'وجبة عالية الدهون', 610, 259);
            cx.textAlign = 'left';
            cx.fillStyle = 'rgba(255,255,255,.15)';
            cx.beginPath();
            cx.roundRect(260, 277, 365, 10, 5);
            cx.fill();
            cx.fillStyle = '#ffbd54';
            cx.beginPath();
            cx.roundRect(260, 277, 365 * p / 100, 10, 5);
            cx.fill();
            cx.fillStyle = '#eaf5fb';
            cx.font = 'bold 11px Cairo';
            cx.fillText('تقدّم الرحلة ' + Math.round(p) + '%', 260, 302);
            return `${st.name}: ${st.desc} الزمن التقريبي: ${st.time}. حجم الوجبة المحدد ${v.m} غرام ونوعها ${v.f == 0 ? 'متوازنة' : v.f == 1 ? 'عالية البروتين' : 'عالية الدهون'}. مؤشر التقدم للتوضيح فقط ولا يحاكي زمناً فسيولوجياً حقيقياً؛ تختلف سرعة الهضم بين الأشخاص والوجبات، وقد يستغرق عبور الجهاز الهضمي كاملاً نحو يوم إلى ثلاثة أيام أو أكثر.`;
        })};
