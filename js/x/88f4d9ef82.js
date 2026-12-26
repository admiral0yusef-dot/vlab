window.__yqX["88f4d9ef82"]=function(__e){return (function (v, t) {
                const activity = v.a, hr = Math.round(70 + activity * 9), sv = Math.round(70 + activity * 2), co = hr * sv / 1000, beat = 1 + .055 * Math.sin(t * hr * Math.PI / 30);
                const grad = (x, y, r, c1, c2) => { const g = cx.createRadialGradient(x - r * .3, y - r * .4, 2, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
                // Deep navy anatomical illustration board
                cx.fillStyle = '#0a1725';
                cx.fillRect(0, 0, W, H);
                const halo = cx.createRadialGradient(320, 150, 15, 320, 150, 235);
                halo.addColorStop(0, 'rgba(33,90,125,.30)');
                halo.addColorStop(1, 'rgba(8,20,34,0)');
                cx.fillStyle = halo;
                cx.fillRect(0, 0, W, H);
                cx.strokeStyle = 'rgba(151,190,211,.12)';
                cx.lineWidth = 1;
                for (let x = 20; x < W; x += 40) {
                    cx.beginPath();
                    cx.moveTo(x, 0);
                    cx.lineTo(x, H);
                    cx.stroke();
                }
                for (let y = 20; y < H; y += 40) {
                    cx.beginPath();
                    cx.moveTo(0, y);
                    cx.lineTo(W, y);
                    cx.stroke();
                }
                // Main myocardium silhouette, asymmetric and tapering toward the apex
                cx.save();
                cx.translate(320, 166);
                cx.scale(beat, beat);
                cx.fillStyle = grad(0, 8, 116, '#ff8c88', '#781d38');
                cx.strokeStyle = '#ffaaa5';
                cx.lineWidth = 2.5;
                cx.beginPath();
                cx.moveTo(-8, -67);
                cx.bezierCurveTo(-60, -118, -113, -74, -100, -22);
                cx.bezierCurveTo(-91, 26, -44, 76, 4, 111);
                cx.bezierCurveTo(40, 76, 96, 30, 102, -19);
                cx.bezierCurveTo(111, -65, 69, -98, 31, -72);
                cx.bezierCurveTo(17, -63, 8, -48, 0, -38);
                cx.bezierCurveTo(-2, -51, -2, -61, -8, -67);
                cx.closePath();
                cx.fill();
                cx.stroke();
                // Ventricular separation and chamber shading
                cx.fillStyle = grad(-40, 5, 55, '#fca5a5', '#b91c3c');
                cx.beginPath();
                cx.moveTo(-8, -32);
                cx.bezierCurveTo(-50, -56, -77, -31, -66, 8);
                cx.bezierCurveTo(-56, 43, -24, 69, -2, 88);
                cx.lineTo(0, -12);
                cx.closePath();
                cx.fill();
                cx.fillStyle = grad(42, 5, 60, '#fb7185', '#991b35');
                cx.beginPath();
                cx.moveTo(7, -20);
                cx.bezierCurveTo(47, -53, 82, -24, 75, 13);
                cx.bezierCurveTo(66, 45, 30, 76, 5, 97);
                cx.lineTo(0, -10);
                cx.closePath();
                cx.fill();
                cx.strokeStyle = '#ffd0d0';
                cx.globalAlpha = .7;
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(0, -19);
                cx.bezierCurveTo(-5, 14, 4, 52, 3, 93);
                cx.stroke();
                cx.globalAlpha = 1;
                // Aorta: arch and branches; pulmonary artery; vena cava
                cx.lineCap = 'round';
                cx.lineJoin = 'round';
                cx.strokeStyle = '#e34d56';
                cx.lineWidth = 18;
                cx.beginPath();
                cx.moveTo(-8, -62);
                cx.bezierCurveTo(-25, -95, -18, -119, 9, -121);
                cx.bezierCurveTo(36, -123, 48, -102, 45, -78);
                cx.stroke();
                cx.strokeStyle = '#ff9992';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(-8, -62);
                cx.bezierCurveTo(-25, -95, -18, -119, 9, -121);
                cx.bezierCurveTo(36, -123, 48, -102, 45, -78);
                cx.stroke();
                for (const x of [-8, 10, 28]) {
                    cx.strokeStyle = '#e34d56';
                    cx.lineWidth = 8;
                    cx.beginPath();
                    cx.moveTo(x, -116);
                    cx.lineTo(x - 3, -133);
                    cx.stroke();
                }
                cx.strokeStyle = '#398bd0';
                cx.lineWidth = 17;
                cx.beginPath();
                cx.moveTo(30, -63);
                cx.bezierCurveTo(62, -88, 76, -75, 81, -55);
                cx.bezierCurveTo(84, -43, 68, -37, 52, -40);
                cx.stroke();
                cx.strokeStyle = '#398bd0';
                cx.lineWidth = 13;
                cx.beginPath();
                cx.moveTo(-53, -64);
                cx.lineTo(-57, -103);
                cx.stroke();
                cx.strokeStyle = '#79c7ff';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(-53, -64);
                cx.lineTo(-57, -103);
                cx.stroke();
                // Valves and highlighted blood flow dots
                for (let i = 0; i < 6; i++) {
                    const phase = (t * 45 + i * 36) % 170;
                    cx.fillStyle = i % 2 ? '#7dd3fc' : '#ffe4e6';
                    cx.beginPath();
                    cx.arc((i % 2 ? 1 : -1) * (22 + Math.sin(i) * 14), -52 + phase * .72, 3.2, 0, Math.PI * 2);
                    cx.fill();
                }
                cx.restore();
                // Labels with clear leaders
                cx.font = '12px Cairo';
                cx.fillStyle = '#f5faff';
                cx.strokeStyle = 'rgba(208,231,244,.65)';
                cx.lineWidth = 1;
                const label = (txt, x, y, tx, ty, color) => { cx.strokeStyle = color || 'rgba(208,231,244,.65)'; cx.beginPath(); cx.moveTo(x, y + 3); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = color || '#f5faff'; cx.fillText(txt, x, y); };
                label('الشريان الأبهر', 385, 28, 353, 48, '#ff9992');
                label('الشريان الرئوي', 430, 82, 395, 105, '#7dc8ff');
                label('الوريد الأجوف', 38, 87, 263, 91, '#7dc8ff');
                label('البطين الأيمن', 56, 225, 276, 188, '#ffc2c2');
                label('البطين الأيسر', 438, 226, 360, 190, '#ffc2c2');
                // Compact monitor strip
                cx.fillStyle = 'rgba(5,15,26,.88)';
                cx.fillRect(18, 264, 604, 42);
                cx.strokeStyle = 'rgba(124,178,204,.35)';
                cx.strokeRect(18, 264, 604, 42);
                cx.fillStyle = '#76f0bd';
                cx.font = 'bold 12px Cairo';
                cx.fillText('ECG', 30, 281);
                cx.strokeStyle = '#63edb5';
                cx.lineWidth = 1.8;
                cx.beginPath();
                for (let x = 78; x < 315; x += 2) {
                    const q = ((x - 78) / 237 * 3.8 + t * hr / 45) % 1;
                    const y = 282 - (q > .32 && q < .36 ? 16 : q > .36 && q < .41 ? -6 : q > .41 && q < .45 ? 8 : 0);
                    x === 78 ? cx.moveTo(x, y) : cx.lineTo(x, y);
                }
                cx.stroke();
                cx.fillStyle = '#f2f8ff';
                cx.font = '12px Cairo';
                cx.fillText(`النبض ${hr} نبضة/دقيقة`, 335, 281);
                cx.fillText(`حجم الضربة ${sv} مل`, 335, 298);
                cx.fillText(`النتاج القلبي ${co.toFixed(1)} لتر/دقيقة`, 470, 281);
                return `نموذج تعليمي للعمر ${age} سنة: الحد الأقصى التقديري للنبض ≈ ${maxHR} نبضة/دقيقة (208 − 0.7 × العمر). عند شدة ${a}/10 ونبض راحة ${rest}: النبض المحسوب ≈ ${hr} نبضة/دقيقة، وحجم الضربة المفترض ${sv} مل، والنتاج القلبي = ${hr} × ${sv} ÷ 1000 ≈ ${co.toFixed(2)} لتر/دقيقة. هذه معادلات تقريبية للتعلم وليست قياسًا سريريًا؛ الاستجابة الفعلية تختلف حسب اللياقة والصحة والأدوية.`;
            })};
