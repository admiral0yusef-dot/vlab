window.__yqX["77a65b755f"]=function(__e){return (function(v) {
            const plant = !!v.t, scale = .72 + Math.min(v.z, 100) / 100 * .48;
            const grad = (x, y, r1, r2, stops) => { const g = cx.createRadialGradient(x - r1 * .25, y - r1 * .3, r1 * .05, x, y, r2); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; };
            const label = (txt, x, y, tx, ty, color = '#dbeafe') => { cx.strokeStyle = color; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = color; cx.beginPath(); cx.arc(x, y, 2, 0, Math.PI * 2); cx.fill(); cx.font = 'bold 10px Tahoma'; cx.textAlign = tx < x ? 'right' : 'left'; cx.fillText(txt, tx + (tx < x ? -4 : 4), ty - 3); };
            const mito = (x, y, rx, ry, rot = 0) => { cx.save(); cx.translate(x, y); cx.rotate(rot); cx.fillStyle = '#f59e0b'; cx.strokeStyle = '#b45309'; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); cx.fill(); cx.stroke(); cx.strokeStyle = '#fff1b8'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(-rx * .65, -ry * .15); cx.bezierCurveTo(-rx * .35, -ry * 1.1, rx * .1, ry * 1.1, rx * .35, -ry * .1); cx.bezierCurveTo(rx * .55, -ry * .7, rx * .65, ry * .4, rx * .7, ry * .25); cx.stroke(); cx.restore(); };
            const nucleus = (x, y, r) => { cx.fillStyle = grad(x, y, r * .4, r, [[0, '#c4b5fd'], [.55, '#8b5cf6'], [1, '#5b21b6']]); cx.beginPath(); cx.ellipse(x, y, r * 1.08, r * .92, -.18, 0, Math.PI * 2); cx.fill(); cx.strokeStyle = '#ddd6fe'; cx.lineWidth = 2; cx.stroke(); cx.fillStyle = '#4c1d95'; cx.beginPath(); cx.arc(x + r * .18, y - r * .05, r * .28, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#ddd6fe'; for (let k = 0; k < 18; k++) {
                let a = k * 2.4, rr = r * (.48 + (k % 3) * .09);
                cx.beginPath();
                cx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .7, 1.1, 0, Math.PI * 2);
                cx.fill();
            } };
            // Microscopy field and subtle scale marks
            cx.clearRect(0, 0, W, H);
            cx.fillStyle = '#071525';
            cx.fillRect(0, 0, W, H);
            cx.strokeStyle = '#183349';
            cx.lineWidth = 1;
            for (let x = 20; x < W; x += 20) {
                cx.beginPath();
                cx.moveTo(x, 18);
                cx.lineTo(x, H - 18);
                cx.stroke();
            }
            for (let y = 20; y < H; y += 20) {
                cx.beginPath();
                cx.moveTo(12, y);
                cx.lineTo(W - 12, y);
                cx.stroke();
            }
            cx.fillStyle = '#d8f3ff';
            cx.font = 'bold 12px Tahoma';
            cx.textAlign = 'center';
            cx.fillText(plant ? 'نموذج مجهري توضيحي — خلية نباتية' : 'نموذج مجهري توضيحي — خلية حيوانية', 320, 20);
            cx.save();
            cx.translate(320, 164);
            cx.scale(scale, scale);
            cx.translate(-320, -164);
            if (plant) {
                // Cell wall, membrane, cytoplasm
                cx.fillStyle = '#6b9e63';
                cx.strokeStyle = '#b7e4a5';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.roundRect(205, 48, 230, 220, 17);
                cx.fill();
                cx.stroke();
                cx.fillStyle = '#d9efc5';
                cx.beginPath();
                cx.roundRect(214, 57, 212, 202, 12);
                cx.fill();
                cx.strokeStyle = '#4d9a75';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.roundRect(220, 63, 200, 190, 10);
                cx.stroke();
                cx.fillStyle = grad(320, 160, 20, 135, [[0, '#e4f5d7'], [1, '#a9d8a4']]);
                cx.beginPath();
                cx.roundRect(220, 63, 200, 190, 10);
                cx.fill();
                // Large central vacuole with tonoplast
                cx.fillStyle = grad(320, 155, 30, 95, [[0, '#d9f5ff'], [1, '#78c9e8']]);
                cx.strokeStyle = '#4a9fc2';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.roundRect(274, 91, 125, 137, 16);
                cx.fill();
                cx.stroke();
                // Chloroplasts with internal grana
                [[242, 88], [398, 91], [242, 228], [398, 225], [251, 158]].forEach(([x, y], i) => { cx.save(); cx.translate(x, y); cx.rotate(i % 2 ? .5 : -.35); cx.fillStyle = '#2e9d62'; cx.strokeStyle = '#166534'; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(0, 0, 17, 9, 0, 0, Math.PI * 2); cx.fill(); cx.stroke(); for (let k = -2; k <= 2; k++) {
                    cx.strokeStyle = '#a7f3b7';
                    cx.lineWidth = 1.5;
                    cx.beginPath();
                    cx.moveTo(k * 4, -5);
                    cx.lineTo(k * 4, 5);
                    cx.stroke();
                } cx.restore(); });
                // nucleus and organelles
                nucleus(278, 148, 22);
                mito(245, 190, 13, 7, .5);
                mito(390, 180, 12, 6, -.4);
                cx.strokeStyle = '#397caa';
                cx.lineWidth = 2;
                for (let k = 0; k < 4; k++) {
                    cx.beginPath();
                    cx.moveTo(285 + k * 4, 188 + k * 2);
                    cx.bezierCurveTo(300 + k * 3, 177 + k * 2, 306 + k * 3, 201 + k * 2, 320 + k * 3, 190 + k * 2);
                    cx.stroke();
                }
                cx.fillStyle = '#8b5cf6';
                [[298, 181], [307, 185], [315, 179], [322, 184], [329, 179], [335, 185], [342, 181]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 2, 0, Math.PI * 2); cx.fill(); });
                label('الجدار الخلوي', 218, 66, 153, 48, '#b7e4a5');
                label('الغشاء البلازمي', 222, 112, 130, 105);
                label('الفجوة العصارية', 363, 132, 458, 112);
                label('النواة', 278, 148, 158, 164, '#ddd6fe');
                label('بلاستيدة خضراء', 398, 91, 463, 68, '#86efac');
                label('الميتوكوندريا', 245, 190, 151, 211, '#fcd34d');
            }
            else {
                // Animal cell: flexible irregular membrane and cytoplasm
                cx.fillStyle = '#e6a6a6';
                cx.strokeStyle = '#f8c8c8';
                cx.lineWidth = 4;
                cx.beginPath();
                cx.moveTo(208, 151);
                cx.bezierCurveTo(198, 104, 236, 62, 281, 70);
                cx.bezierCurveTo(315, 42, 364, 69, 383, 81);
                cx.bezierCurveTo(430, 87, 444, 127, 429, 161);
                cx.bezierCurveTo(444, 199, 406, 239, 370, 238);
                cx.bezierCurveTo(332, 266, 290, 243, 269, 239);
                cx.bezierCurveTo(226, 236, 197, 199, 208, 151);
                cx.closePath();
                cx.fill();
                cx.stroke();
                cx.fillStyle = grad(320, 160, 20, 140, [[0, '#f9dfd0'], [1, '#d68f9e']]);
                cx.beginPath();
                cx.moveTo(214, 151);
                cx.bezierCurveTo(205, 108, 241, 71, 282, 78);
                cx.bezierCurveTo(316, 52, 361, 77, 380, 89);
                cx.bezierCurveTo(420, 94, 433, 128, 420, 161);
                cx.bezierCurveTo(434, 196, 401, 229, 368, 229);
                cx.bezierCurveTo(333, 254, 293, 234, 271, 231);
                cx.bezierCurveTo(233, 228, 205, 196, 214, 151);
                cx.closePath();
                cx.fill();
                nucleus(314, 151, 34);
                mito(255, 123, 18, 9, .4);
                mito(370, 130, 16, 8, -.4);
                mito(370, 202, 16, 8, .5);
                mito(263, 207, 14, 7, -.5);
                // Endoplasmic reticulum and Golgi
                cx.strokeStyle = '#397caa';
                cx.lineWidth = 3;
                for (let k = 0; k < 5; k++) {
                    cx.beginPath();
                    cx.moveTo(339, 145 + k * 7);
                    cx.bezierCurveTo(354, 135 + k * 7, 361, 158 + k * 7, 377, 147 + k * 7);
                    cx.stroke();
                }
                cx.strokeStyle = '#fbbf24';
                cx.lineWidth = 4;
                for (let k = 0; k < 4; k++) {
                    cx.beginPath();
                    cx.moveTo(292 + k * 2, 199 + k * 5);
                    cx.quadraticCurveTo(315, 190 + k * 5, 330 + k * 2, 201 + k * 5);
                    cx.stroke();
                }
                cx.fillStyle = '#38bdf8';
                [[286, 103], [300, 101], [346, 105], [397, 169], [294, 224], [340, 224], [391, 191]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 4, 0, Math.PI * 2); cx.fill(); });
                cx.fillStyle = '#be123c';
                [[235, 166], [248, 180], [393, 112]].forEach(([x, y]) => { cx.beginPath(); cx.arc(x, y, 6, 0, Math.PI * 2); cx.fill(); });
                label('الغشاء البلازمي', 218, 151, 135, 130);
                label('النواة والنوية', 314, 151, 316, 105, '#ddd6fe');
                label('الميتوكوندريا', 370, 202, 452, 215, '#fcd34d');
                label('جهاز جولجي', 315, 209, 348, 249, '#fcd34d');
                label('الشبكة الإندوبلازمية', 369, 151, 455, 151);
                label('حويصلات', 397, 169, 454, 177, '#7dd3fc');
            }
            cx.restore();
            // Scale indicator and microscopy note
            cx.fillStyle = '#dbeafe';
            cx.font = '10px Tahoma';
            cx.textAlign = 'right';
            cx.fillText(`العدسة الشيئية: ${v.z}×  |  التكبير الكلي التقريبي: ${v.z * 10}×`, 625, 294);
            cx.fillStyle = '#9fb8ca';
            cx.font = '9px Tahoma';
            cx.textAlign = 'center';
            cx.fillText('رسم تعليمي توضيحي؛ الألوان والتفاصيل ليست صورة مجهرية فعلية', 320, 309);
            return `التكبير الكلي التقريبي = 10× × ${v.z} = ${v.z * 10}×. ${plant ? 'الخلية النباتية تتميز بجدار خلوي وفجوة عصارية كبيرة وبلاستيدات خضراء؛ وتظهر النواة والميتوكوندريا أيضًا.' : 'الخلية الحيوانية محاطة بغشاء بلازمي مرن ولا تمتلك جدارًا خلويًا أو بلاستيدات خضراء؛ وتظهر النواة والميتوكوندريا والشبكة الإندوبلازمية وجهاز جولجي.'} ملاحظة: المحاكاة رسم علمي وليست صورة مأخوذة من مجهر حقيقي.`;
        })};
