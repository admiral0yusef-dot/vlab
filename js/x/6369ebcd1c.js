window.__yqX["6369ebcd1c"]=function(__e){var heartAtlasImg=__e.heartAtlasImg,drawPanel=__e.drawPanel;return (function (v, t) {
            const a = v.a, age = v.age, rest = v.rest, maxHR = Math.round(208 - .7 * age), hr = Math.round(rest + (maxHR - rest) * (a / 10) * .88), sv = Math.round(70 + 3.2 * a), co = hr * sv / 1000;
            window.__yqHR = hr;
            window.__yqHRts = performance.now();
            const bg = cx.createLinearGradient(0, 0, W, H);
            bg.addColorStop(0, '#061323');
            bg.addColorStop(1, '#102d42');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, W, H);
            for (let x = 0; x < W; x += 32) {
                cx.strokeStyle = 'rgba(115,190,220,.07)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, H);
                cx.stroke();
            }
            cx.fillStyle = 'rgba(60,180,225,.07)';
            cx.beginPath();
            cx.ellipse(155, 155, 145, 170, 0, 0, Math.PI * 2);
            cx.fill();
            if (heartAtlasImg.complete && heartAtlasImg.naturalWidth) {
                const pulse = 1 + .012 * Math.sin(t * hr * Math.PI / 30);
                cx.save();
                cx.translate(155, 156);
                cx.scale(pulse, pulse);
                cx.drawImage(heartAtlasImg, -95, -150, 190, 300);
                cx.restore();
            }
            else {
                cx.fillStyle = '#ff7a86';
                cx.font = 'bold 14px Cairo';
                cx.fillText('جاري تحميل النموذج التشريحي…', 35, 150);
            }
            drawPanel(320, 10, 305, 132, 'مؤشرات القلب');
            const metrics = [['معدل النبض', hr + ' نبضة/دقيقة', '#ff6b77'], ['حجم الضربة', sv + ' مل', '#65c8ff'], ['النتاج القلبي', co.toFixed(2) + ' لتر/دقيقة', '#5ee4b5'], ['النبض الأقصى التقديري', maxHR + ' نبضة/دقيقة', '#e7c56a']];
            metrics.forEach((m, i) => { const y = 48 + i * 23; cx.fillStyle = m[2]; cx.beginPath(); cx.arc(340, y - 4, 4, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#c5dbe8'; cx.font = '11px Cairo'; cx.fillText(m[0], 352, y); cx.fillStyle = '#f4fbff'; cx.font = 'bold 12px Cairo'; cx.textAlign = 'right'; cx.fillText(m[1], 610, y); cx.textAlign = 'left'; });
            drawPanel(320, 151, 305, 91, 'مسار الدم');
            cx.fillStyle = '#5db8ff';
            cx.font = 'bold 11px Cairo';
            cx.fillText('أزرق: دم قليل الأكسجين', 337, 180);
            cx.fillStyle = '#ff777b';
            cx.fillText('أحمر: دم غني بالأكسجين', 337, 202);
            cx.fillStyle = '#a7bdcb';
            cx.font = '10px Cairo';
            cx.fillText('البطين الأيمن ← الرئتان ← الأذين الأيسر', 337, 224);
            // ECG-like educational trace with a rate that follows the displayed pulse.
            drawPanel(320, 251, 305, 58, 'تخطيط كهربائية القلب (ECG)');
            cx.strokeStyle = 'rgba(91,232,178,.15)';
            cx.lineWidth = 1;
            for (let x = 334; x < 613; x += 14) {
                cx.beginPath();
                cx.moveTo(x, 279);
                cx.lineTo(x, 302);
                cx.stroke();
            }
            cx.strokeStyle = '#55f0ad';
            cx.lineWidth = 1.6;
            cx.beginPath();
            for (let x = 335; x < 613; x++) {
                const q = ((x - 335) / 278 * 3 + t * hr / 60) % 1;
                let y = 289;
                if (q > .16 && q < .22)
                    y -= 4 * Math.sin((q - .16) / .06 * Math.PI);
                if (q > .30 && q < .33)
                    y += 5;
                if (q >= .33 && q < .36)
                    y -= 17 * Math.sin((q - .33) / .03 * Math.PI);
                if (q >= .36 && q < .40)
                    y += 6;
                if (q > .53 && q < .69)
                    y -= 5 * Math.sin((q - .53) / .16 * Math.PI);
                if (x === 335)
                    cx.moveTo(x, y);
                else
                    cx.lineTo(x, y);
            }
            cx.stroke();
            return `نموذج تعليمي: العمر ${age} سنة، شدة النشاط ${a}/10. النبض التقديري ${hr} نبضة/دقيقة، حجم الضربة المفترض ${sv} مل، والنتاج القلبي المحسوب ${co.toFixed(2)} لتر/دقيقة. النتاج = النبض × حجم الضربة ÷ 1000. الرسم التشريحي توضيحي، والـ ECG ليس تخطيطاً طبياً تشخيصياً؛ القيم ليست قياسات حقيقية.`;
        })};
