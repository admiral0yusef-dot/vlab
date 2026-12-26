window.__yqX["57fa500371"]=function(__e){return (function (v, t) {
                const a = v.a, age = v.age, rest = v.rest, maxHR = Math.round(208 - 0.7 * age), hr = Math.round(rest + (maxHR - rest) * (a / 10) * 0.88), sv = Math.round(70 + 4 * a), co = hr * sv / 1000, period = 60 / hr, phase = (t % period) / period;
                cx.clearRect(0, 0, W, H);
                const bg = cx.createLinearGradient(0, 0, W, H);
                bg.addColorStop(0, '#071526');
                bg.addColorStop(1, '#183348');
                cx.fillStyle = bg;
                cx.fillRect(0, 0, W, H);
                const grad = (x, y, r, c1, c2) => { const g = cx.createRadialGradient(x - r * .25, y - r * .3, 2, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
                // Thorax silhouette and lungs give the heart a real anatomical context
                cx.fillStyle = '#d9b6a7';
                cx.globalAlpha = .22;
                cx.beginPath();
                cx.moveTo(270, 20);
                cx.quadraticCurveTo(205, 25, 180, 80);
                cx.lineTo(205, 250);
                cx.quadraticCurveTo(320, 294, 435, 250);
                cx.lineTo(460, 80);
                cx.quadraticCurveTo(435, 25, 370, 20);
                cx.closePath();
                cx.fill();
                cx.globalAlpha = 1;
                function lung(x, y, flip) { cx.save(); cx.translate(x, y); cx.scale(flip, 1); cx.fillStyle = grad(0, 0, 65, '#f6a3a7', '#8e405b'); cx.strokeStyle = '#f5b8bd'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(0, -50); cx.bezierCurveTo(-48, -67, -65, -26, -54, 20); cx.bezierCurveTo(-48, 52, -25, 65, -7, 43); cx.lineTo(0, 6); cx.closePath(); cx.fill(); cx.stroke(); cx.restore(); }
                lung(253, 140, 1);
                lung(388, 140, -1);
                // Pulmonary branches
                cx.lineCap = 'round';
                cx.strokeStyle = '#3b91d0';
                cx.lineWidth = 12;
                cx.beginPath();
                cx.moveTo(315, 125);
                cx.lineTo(282, 105);
                cx.lineTo(250, 108);
                cx.stroke();
                cx.beginPath();
                cx.moveTo(320, 125);
                cx.lineTo(355, 105);
                cx.lineTo(390, 108);
                cx.stroke();
                // Heart muscle: two atria and two ventricles with visible septum
                const pulse = 1 + .065 * Math.exp(-Math.pow((phase - .18) / .075, 2)) + .018 * Math.exp(-Math.pow((phase - .42) / .11, 2));
                cx.save();
                cx.translate(321, 166);
                cx.scale(pulse, pulse);
                cx.fillStyle = grad(0, 0, 82, '#ff9b9b', '#8b203e');
                cx.strokeStyle = '#ffc0bd';
                cx.lineWidth = 2.5;
                cx.beginPath();
                cx.moveTo(-4, -48);
                cx.bezierCurveTo(-36, -83, -75, -62, -71, -25);
                cx.bezierCurveTo(-70, 12, -33, 55, 2, 79);
                cx.bezierCurveTo(35, 51, 73, 13, 72, -24);
                cx.bezierCurveTo(75, -58, 37, -79, 8, -48);
                cx.closePath();
                cx.fill();
                cx.stroke();
                cx.fillStyle = grad(-32, -4, 39, '#fca5a5', '#9f1239');
                cx.beginPath();
                cx.moveTo(-5, -25);
                cx.bezierCurveTo(-37, -46, -53, -20, -43, 9);
                cx.bezierCurveTo(-35, 33, -16, 48, -2, 61);
                cx.lineTo(-1, -9);
                cx.closePath();
                cx.fill();
                cx.fillStyle = grad(29, -1, 42, '#fb7185', '#701a33');
                cx.beginPath();
                cx.moveTo(4, -21);
                cx.bezierCurveTo(35, -46, 54, -17, 44, 12);
                cx.bezierCurveTo(35, 34, 17, 52, 4, 65);
                cx.lineTo(2, -8);
                cx.closePath();
                cx.fill();
                cx.strokeStyle = '#ffd4d4';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(0, -16);
                cx.bezierCurveTo(-5, 12, 4, 40, 2, 68);
                cx.stroke();
                cx.restore();
                // Aorta (red), pulmonary artery (blue), vena cava (blue)
                function vessel(path, color, w) { cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.strokeStyle = '#091522'; cx.lineWidth = w + 4; cx.stroke(path); cx.strokeStyle = color; cx.lineWidth = w; cx.stroke(path); cx.strokeStyle = '#ffffff55'; cx.lineWidth = 2; cx.stroke(path); }
                let pth = new Path2D();
                pth.moveTo(301, 127);
                pth.bezierCurveTo(280, 95, 286, 65, 315, 63);
                pth.bezierCurveTo(346, 60, 357, 84, 350, 111);
                vessel(pth, '#d94b58', 17);
                for (const x of [306, 321, 336]) {
                    cx.strokeStyle = '#d94b58';
                    cx.lineWidth = 7;
                    cx.beginPath();
                    cx.moveTo(x, 67);
                    cx.lineTo(x - 2, 49);
                    cx.stroke();
                }
                pth = new Path2D();
                pth.moveTo(342, 133);
                pth.bezierCurveTo(365, 116, 387, 119, 399, 133);
                vessel(pth, '#438ed1', 13);
                pth = new Path2D();
                pth.moveTo(274, 133);
                pth.lineTo(267, 87);
                vessel(pth, '#438ed1', 13);
                // Blood-flow markers travel in a loop to distinguish oxygen-poor and oxygen-rich paths
                for (let i = 0; i < 9; i++) {
                    const q = (t * 22 + i * 18) % 180, ang = q / 180 * Math.PI * 2;
                    cx.fillStyle = i % 2 ? '#75c9ff' : '#ffb0a7';
                    cx.beginPath();
                    cx.arc(321 + Math.cos(ang) * 42, 164 + Math.sin(ang) * 45, 3, 0, Math.PI * 2);
                    cx.fill();
                }
                // Labels
                cx.font = '12px Cairo';
                cx.fillStyle = '#f5faff';
                cx.textAlign = 'left';
                cx.fillText('الشريان الأبهر (دم مؤكسج)', 18, 34);
                cx.strokeStyle = '#f28a91';
                cx.beginPath();
                cx.moveTo(160, 30);
                cx.lineTo(297, 68);
                cx.stroke();
                cx.fillText('الشريان الرئوي', 18, 56);
                cx.strokeStyle = '#7dc8ff';
                cx.beginPath();
                cx.moveTo(115, 52);
                cx.lineTo(283, 109);
                cx.stroke();
                cx.fillText('الرئتان', 475, 67);
                cx.fillText('الأذينان', 475, 153);
                cx.fillText('البطينان', 475, 199);
                cx.fillText('الحاجز بين البطينين', 475, 222);
                // ECG-like monitor with physiologic P-QRS-T shape and a rate matching the displayed HR
                cx.fillStyle = 'rgba(2,12,22,.88)';
                cx.strokeStyle = '#4e7b8c';
                cx.beginPath();
                cx.roundRect(16, 242, 608, 65, 9);
                cx.fill();
                cx.stroke();
                cx.strokeStyle = '#69efba';
                cx.lineWidth = 1.8;
                cx.beginPath();
                const ecgX = 83, ecgW = 290, base = 273, beats = 2.6;
                for (let x = 0; x <= ecgW; x++) {
                    let q = ((x / ecgW * beats + t / period) % 1), yy = base;
                    if (q > .12 && q < .2)
                        yy -= 4 * Math.sin((q - .12) / .08 * Math.PI);
                    if (q > .29 && q < .32)
                        yy += 5;
                    if (q >= .32 && q < .35)
                        yy -= 24 * Math.sin((q - .32) / .03 * Math.PI);
                    if (q >= .35 && q < .39)
                        yy += 7;
                    if (q > .52 && q < .68)
                        yy -= 7 * Math.sin((q - .52) / .16 * Math.PI);
                    if (x === 0)
                        cx.moveTo(ecgX + x, yy);
                    else
                        cx.lineTo(ecgX + x, yy);
                }
                cx.stroke();
                cx.fillStyle = '#f4f8ff';
                cx.font = 'bold 12px Cairo';
                cx.fillText(`النبض: ${hr} نبضة/دقيقة`, 390, 262);
                cx.fillText(`حجم الضربة: ${sv} مل`, 390, 280);
                cx.fillText(`النتاج القلبي: ${co.toFixed(1)} لتر/دقيقة`, 390, 298);
                return `تقدير تعليمي عند مستوى نشاط ${a}/10: معدل القلب ${hr} نبضة/دقيقة، حجم الضربة المفترض ${sv} مل، والنتاج القلبي المحسوب ${co.toFixed(2)} لتر/دقيقة (النتاج = النبض × حجم الضربة). هذه قيم نموذجية مبسطة وليست قياسات لشخص حقيقي؛ تختلف حسب العمر واللياقة والصحة والأدوية. تخطيط ECG هنا رسم توضيحي وليس تخطيطاً تشخيصياً.`;
            })};
