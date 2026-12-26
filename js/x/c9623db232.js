window.__yqX["c9623db232"]=function(__e){return (function(v, t) {
            const p = v.p, meal = v.m, kind = v.f;
            const stages = [
                { a: 0, b: 5, name: 'الفم والبلع', time: 'ثوانٍ إلى دقائق', desc: 'المضغ يفتّت الطعام، واللعاب يرطّبه ويبدأ إنزيم الأميلاز هضم النشا.', organ: 0 },
                { a: 5, b: 10, name: 'المريء', time: 'نحو 8–10 ثوانٍ للبلعة غالبًا', desc: 'انقباضات عضلية متتابعة (الحركة الدودية) تدفع البلعة نحو المعدة؛ الجاذبية ليست العامل الوحيد.', organ: 1 },
                { a: 10, b: 35, name: 'المعدة', time: kind === 2 ? 'قد تطول 4–6 ساعات أو أكثر مع الوجبات الدسمة' : 'نحو 2–4 ساعات غالبًا، ويتغيّر ذلك بحسب تركيب الوجبة', desc: 'تخلط المعدة الطعام بالعصارة الحمضية؛ يساعد الحمض والبيبسين في هضم البروتينات، ويخرج الكيموس تدريجيًا عبر البواب.', organ: 2 },
                { a: 35, b: 80, name: 'الأمعاء الدقيقة', time: 'نحو 3–6 ساعات تقريبًا', desc: 'تُكمل إنزيمات البنكرياس والأمعاء الهضم. تساعد الصفراء على استحلاب الدهون، وتمتص الزغابات معظم المغذيات إلى الدم أو اللمف.', organ: 3 },
                { a: 80, b: 100, name: 'الأمعاء الغليظة والمستقيم', time: 'قد يستغرق العبور ساعات طويلة إلى أيام', desc: 'تمتص الأمعاء الغليظة الماء والأملاح، وتساهم الميكروبات المعوية في معالجة بعض البقايا، ثم تتكوّن البرازات وتُخزّن في المستقيم قبل الإخراج.', organ: 4 }
            ];
            let st = stages.find(x => p >= x.a && p < x.b) || stages[4];
            const rr = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
            const glow = (x, y, r, color, alpha) => { let g = cx.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, color.replace('ALPHA', alpha)); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fill(); };
            // A dedicated anatomical viewing field, independent of the decorative laboratory backdrop.
            const bg = cx.createLinearGradient(0, 0, 640, 320);
            bg.addColorStop(0, 'rgba(5,17,31,.98)');
            bg.addColorStop(1, 'rgba(12,35,51,.98)');
            cx.fillStyle = bg;
            cx.fillRect(0, 0, 640, 320);
            for (let x = 0; x < 640; x += 32) {
                cx.strokeStyle = 'rgba(125,190,220,.055)';
                cx.beginPath();
                cx.moveTo(x, 0);
                cx.lineTo(x, 320);
                cx.stroke();
            }
            // Body silhouette and neck.
            let skin = cx.createLinearGradient(190, 0, 445, 0);
            skin.addColorStop(0, 'rgba(151,178,190,.08)');
            skin.addColorStop(.5, 'rgba(207,222,225,.19)');
            skin.addColorStop(1, 'rgba(122,159,175,.08)');
            cx.fillStyle = skin;
            cx.strokeStyle = 'rgba(185,216,225,.35)';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(285, 32);
            cx.quadraticCurveTo(260, 35, 250, 54);
            cx.lineTo(211, 70);
            cx.quadraticCurveTo(193, 80, 204, 113);
            cx.lineTo(226, 151);
            cx.lineTo(231, 221);
            cx.quadraticCurveTo(235, 265, 253, 300);
            cx.lineTo(391, 300);
            cx.quadraticCurveTo(409, 265, 413, 221);
            cx.lineTo(417, 151);
            cx.lineTo(439, 113);
            cx.quadraticCurveTo(450, 80, 432, 70);
            cx.lineTo(393, 54);
            cx.quadraticCurveTo(382, 35, 357, 32);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = 'rgba(190,210,218,.14)';
            cx.fillRect(303, 20, 36, 32);
            cx.strokeStyle = 'rgba(200,225,235,.24)';
            cx.strokeRect(303, 20, 36, 32);
            // Oral cavity, pharynx and oesophagus.
            glow(322, 51, 35, 'rgba(255,80,115,ALPHA)', st.organ === 0 ? '.22' : '.04');
            cx.fillStyle = '#8b3049';
            cx.beginPath();
            cx.ellipse(321, 47, 12, 4, 0, 0, Math.PI * 2);
            cx.fill();
            cx.strokeStyle = '#713c53';
            cx.lineWidth = 17;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(321, 51);
            cx.bezierCurveTo(315, 62, 328, 69, 321, 81);
            cx.bezierCurveTo(314, 92, 325, 100, 323, 113);
            cx.stroke();
            cx.strokeStyle = '#e5a3a8';
            cx.lineWidth = 5;
            cx.beginPath();
            cx.moveTo(321, 51);
            cx.bezierCurveTo(315, 62, 328, 69, 321, 81);
            cx.bezierCurveTo(314, 92, 325, 100, 323, 113);
            cx.stroke();
            // Liver and gallbladder.
            glow(272, 133, 70, 'rgba(225,91,75,ALPHA)', st.organ === 2 ? '.25' : '.08');
            let liver = cx.createLinearGradient(230, 108, 310, 158);
            liver.addColorStop(0, '#b64e4d');
            liver.addColorStop(.5, '#8e3540');
            liver.addColorStop(1, '#5f2839');
            cx.fillStyle = liver;
            cx.strokeStyle = '#df8a82';
            cx.lineWidth = 1.4;
            cx.beginPath();
            cx.moveTo(231, 121);
            cx.quadraticCurveTo(249, 103, 278, 112);
            cx.quadraticCurveTo(307, 113, 315, 128);
            cx.quadraticCurveTo(304, 149, 278, 155);
            cx.quadraticCurveTo(252, 158, 235, 145);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.fillStyle = '#4c9b72';
            cx.beginPath();
            cx.ellipse(293, 151, 5, 10, .25, 0, Math.PI * 2);
            cx.fill();
            // Stomach with rugae.
            glow(347, 143, 65, 'rgba(244,126,85,ALPHA)', st.organ === 2 ? '.28' : '.08');
            let stomach = cx.createLinearGradient(322, 111, 382, 177);
            stomach.addColorStop(0, '#f2a07d');
            stomach.addColorStop(.48, '#c65c62');
            stomach.addColorStop(1, '#7e304c');
            cx.fillStyle = stomach;
            cx.strokeStyle = '#f5b7a1';
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(323, 111);
            cx.bezierCurveTo(337, 108, 345, 117, 349, 128);
            cx.bezierCurveTo(355, 137, 375, 127, 382, 142);
            cx.bezierCurveTo(392, 163, 371, 181, 349, 178);
            cx.bezierCurveTo(330, 176, 319, 159, 326, 145);
            cx.bezierCurveTo(333, 132, 317, 122, 323, 111);
            cx.closePath();
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.ellipse(353, 149, 25, 22, -.25, 0, Math.PI * 2);
            cx.clip();
            cx.strokeStyle = 'rgba(255,210,190,.52)';
            cx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                cx.beginPath();
                cx.moveTo(333, 133 + i * 7);
                cx.bezierCurveTo(345, 127 + i * 7, 358, 145 + i * 5, 374, 136 + i * 7);
                cx.stroke();
            }
            cx.restore();
            // Pancreas and duodenum.
            cx.strokeStyle = '#e7bd7b';
            cx.lineWidth = 9;
            cx.lineCap = 'round';
            cx.beginPath();
            cx.moveTo(300, 171);
            cx.bezierCurveTo(315, 164, 328, 170, 340, 169);
            cx.stroke();
            cx.strokeStyle = '#d99c69';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(300, 171);
            cx.bezierCurveTo(315, 164, 328, 170, 340, 169);
            cx.stroke();
            cx.strokeStyle = '#d98e63';
            cx.lineWidth = 12;
            cx.beginPath();
            cx.moveTo(376, 158);
            cx.bezierCurveTo(402, 158, 398, 184, 378, 184);
            cx.bezierCurveTo(362, 184, 362, 170, 370, 167);
            cx.stroke();
            // Large intestine: broad haustrated colon around the small bowel.
            glow(322, 229, 92, 'rgba(90,191,160,ALPHA)', st.organ === 4 ? '.24' : '.05');
            cx.strokeStyle = '#a56d51';
            cx.lineWidth = 21;
            cx.lineCap = 'round';
            cx.lineJoin = 'round';
            cx.beginPath();
            cx.moveTo(267, 202);
            cx.bezierCurveTo(250, 198, 247, 213, 249, 235);
            cx.lineTo(249, 253);
            cx.quadraticCurveTo(251, 269, 269, 269);
            cx.lineTo(365, 269);
            cx.quadraticCurveTo(386, 267, 386, 249);
            cx.lineTo(386, 214);
            cx.quadraticCurveTo(384, 199, 369, 202);
            cx.stroke();
            cx.strokeStyle = '#e3ae82';
            cx.lineWidth = 13;
            cx.beginPath();
            cx.moveTo(267, 202);
            cx.bezierCurveTo(250, 198, 247, 213, 249, 235);
            cx.lineTo(249, 253);
            cx.quadraticCurveTo(251, 269, 269, 269);
            cx.lineTo(365, 269);
            cx.quadraticCurveTo(386, 267, 386, 249);
            cx.lineTo(386, 214);
            cx.quadraticCurveTo(384, 199, 369, 202);
            cx.stroke();
            for (let y = 218; y < 260; y += 11) {
                cx.strokeStyle = 'rgba(111,59,51,.72)';
                cx.lineWidth = 2;
                cx.beginPath();
                cx.moveTo(243, y);
                cx.lineTo(258, y + 2);
                cx.moveTo(379, y);
                cx.lineTo(393, y + 2);
                cx.stroke();
            }
            for (let x = 275; x < 362; x += 15) {
                cx.beginPath();
                cx.moveTo(x, 262);
                cx.lineTo(x + 1, 276);
                cx.stroke();
            }
            // Small intestine: many individual loops, not a generic coil icon.
            glow(319, 226, 68, 'rgba(245,173,83,ALPHA)', st.organ === 3 ? '.32' : '.07');
            cx.lineCap = 'round';
            cx.lineJoin = 'round';
            cx.strokeStyle = '#7f394a';
            cx.lineWidth = 13;
            const loops = [[[270, 208], [286, 198], [309, 208], [292, 220], [270, 211]], [[305, 211], [327, 199], [350, 210], [331, 223], [305, 211]], [[270, 225], [291, 214], [313, 228], [293, 240], [270, 225]], [[309, 230], [330, 216], [352, 231], [332, 244], [309, 230]], [[272, 244], [291, 234], [311, 246], [292, 258], [272, 244]], [[311, 249], [331, 236], [352, 250], [334, 260], [311, 249]]];
            loops.forEach((l, i) => { cx.beginPath(); cx.moveTo(...l[0]); for (let j = 1; j < l.length; j++)
                cx.quadraticCurveTo(l[j][0] - 4, l[j][1] - 5, l[j][0], l[j][1]); cx.stroke(); });
            cx.strokeStyle = '#efb18b';
            cx.lineWidth = 7;
            loops.forEach(l => { cx.beginPath(); cx.moveTo(...l[0]); for (let j = 1; j < l.length; j++)
                cx.quadraticCurveTo(l[j][0] - 4, l[j][1] - 5, l[j][0], l[j][1]); cx.stroke(); });
            // Rectum.
            cx.strokeStyle = '#a56d51';
            cx.lineWidth = 13;
            cx.beginPath();
            cx.moveTo(320, 268);
            cx.bezierCurveTo(319, 280, 323, 286, 320, 296);
            cx.stroke();
            cx.strokeStyle = '#e3ae82';
            cx.lineWidth = 7;
            cx.stroke();
            // Labels and leader lines.
            const label = (txt, x, y, tx, ty, color) => { cx.strokeStyle = color; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(tx, ty); cx.stroke(); cx.fillStyle = color; cx.beginPath(); cx.arc(tx, ty, 2.5, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#eaf4fa'; cx.font = '11px Cairo'; cx.textAlign = 'left'; cx.fillText(txt, x, y); };
            label('المريء', 28, 72, 315, 78, '#e7a5b0');
            label('الكبد', 28, 132, 254, 130, '#d67b76');
            label('المعدة', 430, 130, 369, 146, '#f1a58d');
            label('الأمعاء الدقيقة', 430, 220, 346, 232, '#f6bd72');
            label('الأمعاء الغليظة', 430, 263, 384, 250, '#d8a17c');
            // Food bolus travels through a route that follows the anatomy.
            const paths = [[[321, 48], [321, 60], [321, 72], [323, 85], [323, 100], [323, 113]], [[323, 113], [327, 125], [339, 134], [351, 145], [363, 155], [365, 166]], [[365, 166], [354, 177], [335, 183], [313, 192], [293, 204], [278, 212]], [[278, 212], [293, 220], [314, 224], [333, 230], [347, 240], [334, 250]], [[334, 250], [324, 260], [320, 270], [320, 281], [320, 295]]];
            const routeEnds = [5, 10, 35, 80, 100];
            let idx = routeEnds.findIndex(e => p < e);
            if (idx < 0)
                idx = 4;
            let prev = idx === 0 ? 0 : routeEnds[idx - 1], local = (p - prev) / (routeEnds[idx] - prev);
            local = Math.max(0, Math.min(1, local));
            const pp = paths[idx], seg = local * (pp.length - 1), si = Math.min(pp.length - 2, Math.floor(seg)), u = seg - si;
            const fx = pp[si][0] + (pp[si + 1][0] - pp[si][0]) * u, fy = pp[si][1] + (pp[si + 1][1] - pp[si][1]) * u;
            glow(fx, fy, 28, 'rgba(255,196,75,ALPHA)', '.55');
            cx.fillStyle = '#ffe7a3';
            cx.beginPath();
            cx.arc(fx, fy, 7 + Math.sin(t * 5) * 1.2, 0, Math.PI * 2);
            cx.fill();
            cx.strokeStyle = '#ff9d42';
            cx.lineWidth = 2;
            cx.stroke();
            for (let j = 1; j <= 3; j++) {
                const trail = Math.max(0, local - j * .035), ss = trail * (pp.length - 1), ii = Math.min(pp.length - 2, Math.floor(ss)), uu = ss - ii;
                cx.fillStyle = `rgba(255,175,72,${.42 - j * .1})`;
                cx.beginPath();
                cx.arc(pp[ii][0] + (pp[ii + 1][0] - pp[ii][0]) * uu, pp[ii][1] + (pp[ii + 1][1] - pp[ii][1]) * uu, 4 - j * .7, 0, Math.PI * 2);
                cx.fill();
            }
            // Header and progress rail.
            cx.fillStyle = '#dcebf3';
            cx.font = '700 14px Cairo';
            cx.textAlign = 'right';
            cx.fillText('رحلة الطعام داخل الجهاز الهضمي', 620, 22);
            cx.textAlign = 'left';
            cx.fillStyle = 'rgba(170,207,225,.2)';
            rr(20, 286, 170, 8, 4);
            cx.fill();
            cx.fillStyle = '#f5b44c';
            rr(20, 286, 170 * p / 100, 8, 4);
            cx.fill();
            cx.fillStyle = '#e6f2f7';
            cx.font = '11px Cairo';
            cx.fillText(`${p}%`, 20, 279);
            const fat = kind === 2, protein = kind === 1;
            const extra = meal > 600 ? 'الوجبة كبيرة؛ قد يطول إفراغ المعدة. ' : '';
            const result = `${st.name} — ${st.time}. ${st.desc} ${extra}${fat ? 'الوجبة عالية الدهون؛ وقد يتباطأ إفراغ المعدة. ' : protein ? 'تركيب الوجبة الغني بالبروتين قد يغيّر سرعة الإفراغ والشعور بالشبع. ' : ''}العبور الكلي عبر الجهاز الهضمي غالبًا نحو 24–72 ساعة، مع تفاوت كبير بين الأشخاص والوجبات. المؤشر يوضح مسارًا تعليميًا لا ساعة زمنية دقيقة.`;
            cx.textAlign = 'start';
            return result;
        })};
