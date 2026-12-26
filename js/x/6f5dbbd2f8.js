window.__yqX["6f5dbbd2f8"]=function(__e){return (function(v, t) {
            const activity = v.a, hr = Math.round(68 + 8.5 * activity), sv = Math.round(70 + 3.5 * activity), co = hr * sv / 1000, beat = Math.sin(t * hr / 60 * Math.PI * 2), squeeze = 1 + 0.035 * beat;
            const bg = cx.createLinearGradient(0, 0, 640, 320);
            bg.addColorStop(0, 'rgba(5,15,29,.99)');
            bg.addColorStop(1, 'rgba(14,33,49,.99)');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, 640, 320);
            for (let x = 0; x < 640; x += 32) {
                cx.strokeStyle = 'rgba(110,177,208,.05)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, 320);
                cx.stroke();
            }
            for (let y = 0; y < 320; y += 32) {
                cx.strokeStyle = 'rgba(110,177,208,.05)';
                cx.beginPath();
                cx.moveTo(0, y);
                cx.lineTo(640, y);
                cx.stroke();
            }
            const grad = (x, y, r, c1, c2) => { let g = cx.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
            const path = (pts, color, width) => { cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++)
                cx.lineTo(pts[i][0], pts[i][1]); cx.strokeStyle = color; cx.lineWidth = width; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.stroke(); };
            // Great vessels behind the myocardium.
            cx.save();
            cx.lineCap = 'round';
            cx.strokeStyle = '#752d42';
            cx.lineWidth = 28;
            cx.beginPath();
            cx.moveTo(329, 109);
            cx.bezierCurveTo(321, 79, 326, 53, 350, 45);
            cx.bezierCurveTo(379, 34, 403, 51, 401, 72);
            cx.lineTo(399, 111);
            cx.stroke();
            cx.strokeStyle = '#df7777';
            cx.lineWidth = 17;
            cx.beginPath();
            cx.moveTo(329, 109);
            cx.bezierCurveTo(321, 79, 326, 53, 350, 45);
            cx.bezierCurveTo(379, 34, 403, 51, 401, 72);
            cx.lineTo(399, 111);
            cx.stroke();
            cx.strokeStyle = '#174f82';
            cx.lineWidth = 24;
            cx.beginPath();
            cx.moveTo(254, 89);
            cx.bezierCurveTo(243, 61, 249, 42, 271, 39);
            cx.lineTo(286, 39);
            cx.lineTo(286, 111);
            cx.stroke();
            cx.strokeStyle = '#63b9e8';
            cx.lineWidth = 13;
            cx.stroke();
            cx.strokeStyle = '#174f82';
            cx.lineWidth = 20;
            cx.beginPath();
            cx.moveTo(274, 119);
            cx.bezierCurveTo(247, 106, 227, 94, 209, 80);
            cx.bezierCurveTo(199, 72, 188, 78, 190, 90);
            cx.stroke();
            cx.strokeStyle = '#55a9dc';
            cx.lineWidth = 10;
            cx.stroke();
            // Pulmonary veins entering left atrium (oxygenated blood).
            path([[365, 123], [402, 112], [426, 115]], '#a83c53', 15);
            path([[365, 137], [402, 143], [426, 146]], '#d65d68', 12);
            cx.restore();
            // Outer myocardium silhouette, with anatomical apex and broad base.
            cx.save();
            cx.translate(0, 4);
            cx.scale(1, squeeze);
            cx.shadowColor = 'rgba(235,55,82,.35)';
            cx.shadowBlur = 20;
            let myo = cx.createLinearGradient(210, 85, 385, 250);
            myo.addColorStop(0, '#f18b8b');
            myo.addColorStop(.24, '#bb3f58');
            myo.addColorStop(.58, '#84243f');
            myo.addColorStop(1, '#43172f');
            cx.fillStyle = myo;
            cx.strokeStyle = '#f19b9a';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(304, 105);
            cx.bezierCurveTo(282, 77, 245, 83, 228, 110);
            cx.bezierCurveTo(202, 151, 233, 197, 282, 238);
            cx.quadraticCurveTo(301, 256, 316, 270);
            cx.quadraticCurveTo(332, 250, 356, 224);
            cx.bezierCurveTo(394, 182, 410, 140, 386, 108);
            cx.bezierCurveTo(365, 80, 332, 83, 314, 107);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.shadowBlur = 0;
            // Right atrium and ventricle (deoxygenated side), viewer's left.
            cx.fillStyle = grad(260, 142, 53, '#66bce7', '#174b79');
            cx.strokeStyle = '#9cdcf3';
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(246, 112);
            cx.bezierCurveTo(226, 119, 226, 145, 244, 161);
            cx.quadraticCurveTo(256, 174, 274, 163);
            cx.lineTo(293, 145);
            cx.quadraticCurveTo(279, 118, 246, 112);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = grad(270, 197, 67, '#4ba5d6', '#123d6a');
            cx.beginPath();
            cx.moveTo(246, 159);
            cx.bezierCurveTo(224, 181, 251, 219, 300, 256);
            cx.bezierCurveTo(307, 239, 311, 209, 304, 176);
            cx.quadraticCurveTo(282, 155, 246, 159);
            cx.closePath();
            cx.fill();
            cx.stroke();
            // Left atrium and thick-walled left ventricle (viewer right).
            cx.fillStyle = grad(352, 137, 53, '#f6a0a0', '#9e3049');
            cx.beginPath();
            cx.moveTo(323, 112);
            cx.bezierCurveTo(342, 95, 374, 102, 382, 124);
            cx.bezierCurveTo(389, 145, 368, 164, 344, 162);
            cx.quadraticCurveTo(329, 151, 323, 112);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = grad(351, 195, 70, '#e66d78', '#651d3b');
            cx.beginPath();
            cx.moveTo(307, 164);
            cx.quadraticCurveTo(329, 148, 354, 159);
            cx.bezierCurveTo(388, 173, 371, 216, 317, 265);
            cx.bezierCurveTo(306, 236, 301, 194, 307, 164);
            cx.closePath();
            cx.fill();
            cx.stroke();
            // Septum separating the ventricles.
            path([[302, 155], [306, 190], [312, 230], [317, 258]], '#f5b0a4', 5);
            // Valve leaflets at atrioventricular and semilunar openings.
            path([[272, 158], [282, 170], [293, 158]], '#ffd0b8', 3);
            path([[333, 158], [343, 169], [354, 157]], '#ffd0b8', 3);
            path([[316, 111], [327, 122], [338, 111]], '#ffd0b8', 3);
            // Coronary arteries on the surface.
            path([[306, 112], [300, 137], [308, 158], [299, 183], [306, 210], [316, 233]], '#ffb4a4', 4);
            path([[307, 137], [285, 143], [270, 157]], '#ffb4a4', 3);
            path([[309, 160], [333, 173], [347, 194], [357, 212]], '#ffb4a4', 3);
            cx.restore();
            // Animated red/blue blood-flow particles follow the major circulation routes.
            const dots = (pts, color, count, phase) => { for (let i = 0; i < count; i++) {
                const z = (t * .22 + i / count + phase) % 1, seg = z * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(seg)), u = seg - j, x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u;
                cx.fillStyle = color;
                cx.shadowColor = color;
                cx.shadowBlur = 8;
                cx.beginPath();
                cx.arc(x, y, 2.5, 0, Math.PI * 2);
                cx.fill();
            } cx.shadowBlur = 0; };
            dots([[260, 77], [262, 107], [261, 138], [271, 171], [287, 204], [312, 250]], '#72d8ff', 9, 0);
            dots([[351, 239], [372, 202], [383, 163], [374, 130], [360, 92], [355, 48]], '#ff8b91', 9, .25);
            dots([[228, 80], [257, 96], [286, 110], [318, 109], [349, 94], [390, 72]], '#72d8ff', 7, .5);
            // Labels, with leader lines and contrast-safe text.
            const lab = (txt, x, y, tx, ty, col, align = 'left') => { cx.strokeStyle = col; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = col; cx.beginPath(); cx.arc(tx, ty, 2.5, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#eaf4fa'; cx.font = '11px Cairo'; cx.textAlign = align; cx.fillText(txt, x, y); };
            cx.textAlign = 'right';
            cx.fillStyle = '#eaf4fa';
            cx.font = '700 14px Cairo';
            cx.fillText('القلب البشري — مقطع تعليمي لأربع حجرات', 620, 22);
            lab('الوريد الأجوف', 24, 60, 254, 63, '#6fc8f0');
            lab('الأذين الأيمن', 24, 125, 251, 137, '#6fc8f0');
            lab('البطين الأيمن', 24, 201, 269, 199, '#6fc8f0');
            lab('الأبهر', 424, 53, 384, 54, '#ff9d9f');
            lab('الأذين الأيسر', 433, 120, 359, 133, '#ff9d9f');
            lab('البطين الأيسر', 433, 203, 350, 203, '#ff9d9f');
            // ECG monitor top:educational;right:waveform,;bottom:not;left:a;inset:educational waveform, not a diagnostic trace.
            cx.fillStyle = 'rgba(2,10,20,.8)';
            cx.strokeStyle = 'rgba(118,195,220,.5)';
            cx.lineWidth = 1;
            cx.beginPath();
            cx.roundRect(435, 229, 184, 68, 8);
            cx.fill();
            cx.stroke();
            for (let x = 443; x < 615; x += 10) {
                cx.strokeStyle = 'rgba(100,190,210,.11)';
                cx.beginPath();
                cx.moveTo(x, 236);
                cx.lineTo(x, 290);
                cx.stroke();
            }
            for (let y = 237; y < 291; y += 10) {
                cx.beginPath();
                cx.moveTo(443, y);
                cx.lineTo(613, y);
                cx.stroke();
            }
            cx.strokeStyle = '#5af0b0';
            cx.lineWidth = 1.7;
            cx.beginPath();
            for (let x = 0; x <= 170; x++) {
                const phase = ((x + t * hr * 1.9) % 52) / 52;
                let yy = 263;
                if (phase < .18)
                    yy = 263 - 4 * Math.sin(phase / .18 * Math.PI);
                else if (phase < .35)
                    yy = 263;
                else if (phase < .43)
                    yy = 263 + 7 * (phase - .35) / .08;
                else if (phase < .48)
                    yy = 270 - 34 * (phase - .43) / .05;
                else if (phase < .54)
                    yy = 236 + 42 * (phase - .48) / .06;
                else if (phase < .61)
                    yy = 278 - 15 * (phase - .54) / .07;
                else if (phase < .78)
                    yy = 263 - 8 * Math.sin((phase - .61) / .17 * Math.PI);
                cx.lineTo(444 + x, yy);
            }
            cx.stroke();
            cx.fillStyle = '#9ae6c5';
            cx.font = '10px Cairo';
            cx.textAlign = 'left';
            cx.fillText('ECG تعليمي', 444, 244);
            // Compact live metrics on the left-bottom side.
            cx.fillStyle = 'rgba(4,16,27,.83)';
            cx.strokeStyle = 'rgba(130,195,220,.28)';
            cx.beginPath();
            cx.roundRect(18, 235, 190, 67, 8);
            cx.fill();
            cx.stroke();
            cx.textAlign = 'left';
            cx.fillStyle = '#b9d4e1';
            cx.font = '10px Cairo';
            cx.fillText('مؤشرات النموذج', 29, 250);
            cx.fillStyle = '#fff';
            cx.font = '700 13px Cairo';
            cx.fillText(`HR  ${hr} نبضة/د`, 29, 267);
            cx.fillText(`SV  ${sv} مل/ضربة`, 29, 282);
            cx.fillText(`CO  ${co.toFixed(2)} لتر/د`, 29, 297);
            const level = activity === 0 ? 'راحة' : activity < 4 ? 'نشاط خفيف' : activity < 7 ? 'نشاط متوسط' : 'مجهود مرتفع';
            return `الحالة: ${level}. معدل القلب النموذجي ${hr} نبضة/د، وحجم الضربة المفترض ${sv} مل، لذا النتاج القلبي = HR × SV ÷ 1000 = ${co.toFixed(2)} لتر/دقيقة. هذه معادلة صحيحة حسابيًا لكن قيم HR وSV هنا ناتجة عن نموذج مبسّط تعليمي، وليست توقعًا فرديًا أو قياسًا طبيًا. مسار الدم: الجسم → الأذين الأيمن → البطين الأيمن → الرئتان → الأذين الأيسر → البطين الأيسر → الأبهر والجسم.`;
        })};
