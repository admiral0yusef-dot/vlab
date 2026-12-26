window.__yqX["863a521c99"]=function(__e){return (function (v, t) {
                const p = v.p;
                const stages = [
                    { end: 8, name: 'الفم والبلع', time: 'ثوانٍ', desc: 'المضغ يفتّت الطعام ميكانيكياً، واللعاب يرطّبه. يبدأ إنزيم الأميلاز اللعابي تكسير النشا.', chem: 'بداية هضم النشويات', abs: 'لا يحدث امتصاص غذائي مهم هنا' },
                    { end: 20, name: 'المريء', time: 'نحو 5–10 ثوانٍ للبلعة', desc: 'انقباضات عضلية متتابعة (الحركة الدودية) تدفع البلعة إلى المعدة؛ الجاذبية ليست العامل الوحيد.', chem: 'نقل الطعام دون هضم كيميائي كبير', abs: 'لا امتصاص غذائي مهم' },
                    { end: 43, name: 'المعدة', time: 'غالباً نحو 2–4 ساعات', desc: 'تخلط المعدة الطعام بالعصارة الحمضية. يساعد حمض الهيدروكلوريك والبيبسين على بدء هضم البروتينات، ويتحوّل الطعام إلى كيموس.', chem: 'بدء هضم البروتينات؛ ويتباطأ إفراغ المعدة بعد الوجبات الدسمة', abs: 'امتصاص محدود لبعض المواد؛ معظم المغذيات تُمتص لاحقاً' },
                    { end: 78, name: 'الأمعاء الدقيقة', time: 'غالباً نحو 3–5 ساعات', desc: 'تُكمل إنزيمات البنكرياس والأمعاء الهضم. تساعد الصفراء على استحلاب الدهون، ثم تعبر معظم المغذيات جدار الأمعاء إلى الدم أو اللمف.', chem: 'الكربوهيدرات → سكريات بسيطة؛ البروتينات → أحماض أمينية؛ الدهون → أحماض دهنية ومركبات أخرى', abs: 'الموقع الرئيسي لامتصاص المغذيات ومعظم الماء' },
                    { end: 100, name: 'الأمعاء الغليظة والمستقيم', time: 'قد تبقى المحتويات نحو 12–48 ساعة أو أكثر', desc: 'تمتص الأمعاء الغليظة ما تبقى من الماء والأملاح، وتساهم بكتيريا الأمعاء في تخمير بعض الألياف، ثم تتكوّن الفضلات وتُطرح.', chem: 'تخمير جزء من الألياف بواسطة الميكروبيوم', abs: 'امتصاص الماء والأملاح المتبقية؛ امتصاص بعض نواتج التخمير' }
                ];
                let ix = stages.findIndex(x => p < x.end);
                if (ix < 0)
                    ix = 4;
                const st = stages[ix];
                cx.clearRect(0, 0, W, H);
                const bg = cx.createLinearGradient(0, 0, W, H);
                bg.addColorStop(0, '#071525');
                bg.addColorStop(1, '#132b3c');
                cx.fillStyle = bg;
                cx.fillRect(0, 0, W, H);
                for (let x = 20; x < W; x += 32) {
                    cx.strokeStyle = 'rgba(160,200,220,.055)';
                    cx.beginPath();
                    cx.moveTo(x, 0);
                    cx.lineTo(x, H);
                    cx.stroke();
                }
                // Torso silhouette
                const skin = cx.createLinearGradient(110, 0, 370, 0);
                skin.addColorStop(0, '#dcae9c');
                skin.addColorStop(.5, '#f4d2bd');
                skin.addColorStop(1, '#b98279');
                cx.fillStyle = skin;
                cx.strokeStyle = '#f6d7c7';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.moveTo(232, 28);
                cx.quadraticCurveTo(194, 30, 178, 55);
                cx.lineTo(158, 95);
                cx.lineTo(176, 114);
                cx.lineTo(193, 84);
                cx.lineTo(199, 160);
                cx.quadraticCurveTo(187, 220, 207, 279);
                cx.lineTo(331, 279);
                cx.quadraticCurveTo(350, 220, 337, 160);
                cx.lineTo(343, 84);
                cx.lineTo(363, 114);
                cx.lineTo(380, 95);
                cx.lineTo(359, 55);
                cx.quadraticCurveTo(344, 30, 307, 28);
                cx.closePath();
                cx.fill();
                cx.stroke();
                // Mouth, pharynx and oesophagus
                cx.fillStyle = '#7f1d35';
                cx.beginPath();
                cx.ellipse(270, 39, 14, 6, 0, 0, Math.PI * 2);
                cx.fill();
                cx.lineCap = 'round';
                cx.strokeStyle = '#8d4350';
                cx.lineWidth = 15;
                cx.beginPath();
                cx.moveTo(270, 46);
                cx.bezierCurveTo(275, 60, 267, 69, 272, 82);
                cx.bezierCurveTo(280, 97, 270, 111, 277, 125);
                cx.stroke();
                cx.strokeStyle = '#f5b3a5';
                cx.lineWidth = 5;
                cx.beginPath();
                cx.moveTo(270, 47);
                cx.bezierCurveTo(275, 60, 267, 69, 272, 82);
                cx.bezierCurveTo(280, 97, 270, 111, 277, 125);
                cx.stroke();
                // Liver and gallbladder
                let g = cx.createRadialGradient(226, 135, 3, 239, 142, 55);
                g.addColorStop(0, '#b9695f');
                g.addColorStop(1, '#713544');
                cx.fillStyle = g;
                cx.beginPath();
                cx.moveTo(204, 128);
                cx.quadraticCurveTo(220, 113, 253, 124);
                cx.quadraticCurveTo(274, 131, 267, 150);
                cx.quadraticCurveTo(238, 162, 207, 151);
                cx.closePath();
                cx.fill();
                cx.fillStyle = '#4d9b76';
                cx.beginPath();
                cx.ellipse(258, 158, 5, 10, -.3, 0, Math.PI * 2);
                cx.fill();
                // Stomach with shaded walls
                const sg = cx.createRadialGradient(297, 155, 4, 300, 159, 39);
                sg.addColorStop(0, '#ffcfaa');
                sg.addColorStop(.55, '#df7f79');
                sg.addColorStop(1, '#8c3d56');
                cx.fillStyle = sg;
                cx.strokeStyle = '#ffc5ad';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.moveTo(277, 124);
                cx.bezierCurveTo(294, 119, 309, 132, 309, 145);
                cx.bezierCurveTo(326, 152, 329, 171, 315, 183);
                cx.bezierCurveTo(302, 193, 279, 182, 276, 166);
                cx.bezierCurveTo(273, 151, 285, 144, 277, 124);
                cx.closePath();
                cx.fill();
                cx.stroke();
                // Small intestine: anatomically suggestive coiled loops
                cx.lineCap = 'round';
                cx.lineJoin = 'round';
                cx.strokeStyle = '#873e51';
                cx.lineWidth = 14;
                cx.beginPath();
                cx.moveTo(238, 177);
                cx.bezierCurveTo(218, 183, 218, 201, 239, 202);
                cx.bezierCurveTo(263, 204, 285, 187, 281, 211);
                cx.bezierCurveTo(277, 232, 235, 218, 234, 237);
                cx.bezierCurveTo(233, 253, 269, 250, 289, 238);
                cx.bezierCurveTo(310, 226, 300, 211, 285, 220);
                cx.stroke();
                cx.strokeStyle = '#f19b91';
                cx.lineWidth = 8;
                cx.beginPath();
                cx.moveTo(238, 177);
                cx.bezierCurveTo(218, 183, 218, 201, 239, 202);
                cx.bezierCurveTo(263, 204, 285, 187, 281, 211);
                cx.bezierCurveTo(277, 232, 235, 218, 234, 237);
                cx.bezierCurveTo(233, 253, 269, 250, 289, 238);
                cx.bezierCurveTo(310, 226, 300, 211, 285, 220);
                cx.stroke();
                // Large intestine frames the small intestine
                cx.strokeStyle = '#6f485c';
                cx.lineWidth = 17;
                cx.beginPath();
                cx.moveTo(222, 183);
                cx.bezierCurveTo(206, 178, 205, 194, 207, 214);
                cx.lineTo(207, 244);
                cx.quadraticCurveTo(209, 263, 229, 263);
                cx.lineTo(302, 263);
                cx.quadraticCurveTo(320, 260, 321, 241);
                cx.lineTo(321, 194);
                cx.quadraticCurveTo(320, 178, 304, 183);
                cx.stroke();
                cx.strokeStyle = '#c7a0a0';
                cx.lineWidth = 10;
                cx.beginPath();
                cx.moveTo(222, 183);
                cx.bezierCurveTo(206, 178, 205, 194, 207, 214);
                cx.lineTo(207, 244);
                cx.quadraticCurveTo(209, 263, 229, 263);
                cx.lineTo(302, 263);
                cx.quadraticCurveTo(320, 260, 321, 241);
                cx.lineTo(321, 194);
                cx.quadraticCurveTo(320, 178, 304, 183);
                cx.stroke();
                // Pancreas behind stomach
                cx.strokeStyle = '#d5a05d';
                cx.lineWidth = 8;
                cx.beginPath();
                cx.moveTo(264, 180);
                cx.quadraticCurveTo(284, 188, 307, 180);
                cx.stroke();
                // Food particle position follows the physiological route; glowing amber bolus
                const routes = [[[270, 39], [270, 45]], [[270, 45], [275, 60], [270, 80], [275, 101], [277, 124]], [[277, 124], [289, 132], [305, 143], [310, 157], [302, 173]], [[302, 173], [275, 189], [239, 198], [270, 211], [238, 235], [270, 246], [290, 236]], [[290, 236], [304, 244], [313, 254], [311, 263]]];
                const route = routes[ix], progress = (p - (ix === 0 ? 0 : stages[ix - 1].end)) / (st.end - (ix === 0 ? 0 : stages[ix - 1].end));
                const pts = route;
                let total = 0, lens = [];
                for (let j = 0; j < route.length; j++) {
                    if (j === 0) {
                        lens.push(0);
                        continue;
                    }
                    const a = route[j - 1], b = route[j];
                    let d = Math.hypot(b[0] - a[0], b[1] - a[1]);
                    total += d;
                    lens.push(total);
                }
                let target = progress * total, fx = pts[0][0], fy = pts[0][1];
                for (let j = 1; j < pts.length; j++) {
                    const a = pts[j - 1], b = pts[j], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
                    if (target <= d) {
                        const u = d ? target / d : 0;
                        fx = a[0] + (b[0] - a[0]) * u;
                        fy = a[1] + (b[1] - a[1]) * u;
                        break;
                    }
                    target -= d;
                    fx = b[0];
                    fy = b[1];
                }
                cx.save();
                cx.shadowColor = '#ffd166';
                cx.shadowBlur = 18;
                cx.fillStyle = '#ffdc73';
                cx.beginPath();
                cx.ellipse(fx, fy, 7, 5, .2, 0, Math.PI * 2);
                cx.fill();
                cx.restore();
                // Glowing food bolus with a short trail and rhythmic peristaltic rings.
                for (let q = 1; q <= 5; q++) {
                    const back = Math.max(0, progress - q * .035), btar = back * total;
                    let rem = btar, bx = pts[0][0], by = pts[0][1];
                    for (let j = 1; j < pts.length; j++) {
                        const aa = pts[j - 1], bb = pts[j], dd = Math.hypot(bb[0] - aa[0], bb[1] - aa[1]);
                        if (rem <= dd) {
                            const u = dd ? rem / dd : 0;
                            bx = aa[0] + (bb[0] - aa[0]) * u;
                            by = aa[1] + (bb[1] - aa[1]) * u;
                            break;
                        }
                        rem -= dd;
                        bx = bb[0];
                        by = bb[1];
                    }
                    cx.globalAlpha = .7 - q * .1;
                    cx.fillStyle = '#ffb84d';
                    cx.beginPath();
                    cx.ellipse(bx, by, Math.max(2, 5 - q * .55), Math.max(2, 4 - q * .4), .2, 0, Math.PI * 2);
                    cx.fill();
                }
                cx.globalAlpha = 1;
                if (ix === 1 || ix === 2) {
                    const ring = (t * 1.8) % 1;
                    cx.strokeStyle = `rgba(255,220,115,${.5 * (1 - ring)})`;
                    cx.lineWidth = 2;
                    cx.beginPath();
                    cx.ellipse(273, 82 + ring * 14, 8 + ring * 5, 5 + ring * 4, 0, 0, Math.PI * 2);
                    cx.stroke();
                }
                // Progress strip maps the selected point to the digestive journey.
                cx.fillStyle = 'rgba(255,255,255,.13)';
                cx.beginPath();
                cx.roundRect(18, 8, 360, 5, 3);
                cx.fill();
                cx.fillStyle = '#ffca62';
                cx.beginPath();
                cx.roundRect(18, 8, 360 * p / 100, 5, 3);
                cx.fill();
                // Labels with leader lines
                const label = (txt, x, y, tx, ty, align = 'left') => { cx.strokeStyle = 'rgba(225,242,255,.65)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(x, y - 4); cx.stroke(); cx.fillStyle = '#f4f8ff'; cx.font = 'bold 11px Cairo'; cx.textAlign = align; cx.fillText(txt, x, y); };
                if (v.l) {
                    label('الفم', 112, 39, 255, 39);
                    label('المريء', 110, 84, 267, 82);
                    label('الكبد', 111, 145, 222, 139);
                    label('المعدة', 374, 151, 316, 157);
                    label('البنكرياس', 380, 188, 292, 182);
                    label('الأمعاء الدقيقة', 370, 224, 291, 222);
                    label('الأمعاء الغليظة', 100, 250, 207, 240);
                }
                // Data panel on right: facts tied to the selected segment, not invented live measurements
                cx.fillStyle = 'rgba(3,12,22,.88)';
                cx.strokeStyle = 'rgba(125,180,210,.45)';
                cx.lineWidth = 1;
                cx.beginPath();
                cx.roundRect(405, 18, 220, 285, 12);
                cx.fill();
                cx.stroke();
                cx.textAlign = 'right';
                cx.fillStyle = '#72e6bd';
                cx.font = 'bold 15px Cairo';
                cx.fillText(st.name, 610, 43);
                cx.fillStyle = '#c8d9e7';
                cx.font = '12px Cairo';
                cx.fillText('الزمن التقريبي في هذه المرحلة', 610, 68);
                cx.fillStyle = '#ffd166';
                cx.font = 'bold 13px Cairo';
                cx.fillText(st.time, 610, 88);
                const wrap = (txt, x, y, maxWidth, lineHeight) => { cx.fillStyle = '#e5eef7'; cx.font = '11px Cairo'; let line = '', yy = y; for (const word of txt.split(' ')) {
                    const test = line ? line + ' ' + word : word;
                    if (cx.measureText(test).width > maxWidth && line) {
                        cx.fillText(line, x, yy);
                        line = word;
                        yy += lineHeight;
                    }
                    else
                        line = test;
                } if (line)
                    cx.fillText(line, x, yy); return yy + lineHeight; };
                let yy = 115;
                for (const txt of [st.desc, 'العملية: ' + st.chem, 'الامتصاص: ' + st.abs])
                    yy = wrap(txt, 610, yy, 195, 17) + 5;
                cx.textAlign = 'left';
                cx.fillStyle = '#8eaec2';
                cx.font = '10px Cairo';
                cx.fillText('المدة الكلية لعبور الجهاز الهضمي تختلف عادةً؛ قد تبلغ قرابة 1–3 أيام.', 18, 315);
                return `${st.name} · الزمن المعتاد: ${st.time}. ${st.desc} ${st.chem}. ${st.abs}. ملاحظة علمية: تختلف الأزمنة حسب نوع الوجبة والشخص؛ أزمنة المراحل تقديرية وليست ساعة توقيت ثابتة.`;
            })};
