(function professionalUpgrade() {
    const $id = (id) => document.getElementById(id);
    // A useful searchable catalogue that respects the selected grade and subject.
    const search = $id('labSearch'), cards = $id('cards'), count = $id('resultCount'), clear = $id('clearSearch');
    function filterCards() {
        if (!cards)
            return;
        const q = ((search === null || search === void 0 ? void 0 : search.value) || '').trim().toLocaleLowerCase('ar');
        let visible = 0;
        [...cards.children].forEach(card => {
            const match = !q || card.textContent.toLocaleLowerCase('ar').includes(q);
            card.hidden = !match;
            if (match)
                visible++;
        });
        if (count)
            count.textContent = q ? `نتائج البحث: ${visible}` : `${cards.children.length} تجربة ضمن الاختيار الحالي`;
    }
    if (search) {
        search.addEventListener('input', filterCards);
        clear === null || clear === void 0 ? void 0 : clear.addEventListener('click', () => { search.value = ''; filterCards(); search.focus(); });
        if (cards && window.MutationObserver)
            new MutationObserver(filterCards).observe(cards, { childList: true });
    }
    // Reusable controls and a more descriptive experiment status line.
    window.resetCurrentLab = function () { if (typeof cur !== 'undefined' && cur) {
        const i = E.indexOf(cur);
        if (i >= 0)
            open_(i);
    } };
    const oldOpen = window.open_;
    if (typeof oldOpen === 'function')
        window.open_ = function (i) { oldOpen(i); const lab = $id('lab'); if (lab) {
            lab.classList.add('active-lab');
            const title = $id('lt');
            if (title && !title.querySelector('.lab-mark'))
                title.insertAdjacentHTML('afterbegin', '<span class="lab-mark" aria-hidden="true">●</span> ');
        } };
    // Replace the simplified heart icon with a labelled, animated anatomical teaching model.
    if (typeof S !== 'undefined' && S.heart) {
        S.heart = { c: [R('a', 'شدة النشاط البدني (0–10)', 0, 10, 1, 3)], f: function (v, t) {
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
            } };
    }
    // Evidence-based physiology update: digestive transit and cardiovascular estimates.
    if (typeof S !== 'undefined') {
        S.digest = { c: [R('p', 'رحلة الغذاء من الفم إلى الأمعاء (%)', 0, 100, 1, 0), R('l', 'إظهار أسماء الأعضاء (0/1)', 0, 1, 1, 1)], f: function (v, t) {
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
            } };
        S.heart = { c: [R('a', 'شدة النشاط (0 راحة – 10 مجهود)', 0, 10, 1, 0), R('age', 'العمر (سنة)', 10, 80, 1, 30), R('rest', 'نبض الراحة (نبضة/دقيقة)', 50, 100, 1, 70)], f: function (v, t) {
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
            } };
    }
    // REAL VISUAL REPLACEMENT: use embedded high-detail anatomical illustrations, not the former hand-drawn canvas shapes.
    const heartAtlasImg = new Image();
    heartAtlasImg.src = 'data:image/webp;base64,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';
    const digestiveAtlasImg = new Image();
    digestiveAtlasImg.src = 'data:image/webp;base64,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';
    const drawPanel = (x, y, w, h, title) => {
        cx.fillStyle = 'rgba(3,12,24,.88)';
        cx.strokeStyle = 'rgba(73,190,226,.5)';
        cx.lineWidth = 1;
        cx.beginPath();
        cx.roundRect(x, y, w, h, 10);
        cx.fill();
        cx.stroke();
        cx.fillStyle = '#e8f8ff';
        cx.font = 'bold 13px Cairo';
        cx.textAlign = 'right';
        cx.fillText(title, x + w - 12, y + 22);
        cx.textAlign = 'left';
    };
    S.heart = { c: [R('a', 'شدة النشاط (0 راحة – 10 مجهود)', 0, 10, 1, 0), R('age', 'العمر (سنة)', 10, 80, 1, 30), R('rest', 'نبض الراحة (نبضة/دقيقة)', 50, 100, 1, 70)], f: function (v, t) {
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
        } };
    S.digest = { c: [R('p', 'تقدّم الطعام على المسار (%)', 0, 100, 1, 0), R('m', 'حجم الوجبة (غرام)', 100, 900, 50, 450), R('f', 'نوع الوجبة (0 متوازنة، 1 بروتين، 2 دهون عالية)', 0, 2, 1, 0)], f: function (v, t) {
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
        } };
    // Give the catalogue a count after its first render and on subsequent grade/subject changes.
    if (cards) {
        filterCards();
    }
})();
