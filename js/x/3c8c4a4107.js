window.__yqX["3c8c4a4107"]=function(__e){return (function(v, t) {
            const pl = v.t, N = ['نواة', 'نوية', 'ميتوكوندريا', 'شبكة خشنة', 'شبكة ملساء', 'جهاز جولجي', 'ريبوسومات', 'ليسوسوم', 'جسم مركزي', 'بلاستيدة خضراء', 'فجوة عصارية', 'جدار خلوي', 'غشاء بلازمي', 'سيتوبلازم'], D = [['النواة', 'تحتوي DNA وتتحكم بأنشطة الخلية، ويحيط بها غشاء نووي مزدوج'], ['النوية', 'تصنّع وحدات الريبوسومات'], ['الميتوكوندريا', 'التنفس الخلوي وإنتاج الطاقة ATP'], ['الشبكة الإندوبلازمية الخشنة', 'تحمل ريبوسومات وتصنّع البروتينات وتنقلها'], ['الشبكة الإندوبلازمية الملساء', 'تصنيع الدهون وتحييد السموم وتخزين الكالسيوم'], ['جهاز جولجي', 'تعديل البروتينات وتعبئتها وإفرازها'], ['الريبوسومات', 'بناء البروتينات'], ['الجسيمات الحالّة (ليسوسوم)', 'هضم النفايات والعضيات التالفة (خلية حيوانية)'], ['الجسم المركزي', 'ينظّم الخيوط المغزلية أثناء الانقسام (خلية حيوانية)'], ['البلاستيدات الخضراء', 'البناء الضوئي (خلية نباتية)'], ['الفجوة العصارية', 'تخزين الماء والأملاح وحفظ ضغط الامتلاء (خلية نباتية)'], ['الجدار الخلوي', 'دعم وحماية من السيللوز (خلية نباتية)'], ['الغشاء البلازمي', 'ينظّم دخول المواد وخروجها (نفاذية اختيارية)'], ['السيتوبلازم', 'وسط التفاعلات الحيوية وتعلّق العضيات']];
            const AA = { 0: [350, 148, 1, 130], 1: [322, 165, 1, 165], 2: [215, 95, 0, 70], 3: [235, 135, 0, 115], 4: [295, 238, 0, 250], 5: [458, 140, 1, 90], 6: [262, 126, 0, 155], 7: [400, 265, 1, 245], 8: [395, 145, 1, 50], 12: [523, 190, 1, 285], 13: [360, 215, 1, 205] }, PP = { 0: [440, 95, 1, 60], 1: [440, 92, 1, 90], 2: [390, 150, 1, 130], 3: [375, 52, 1, 30], 4: [300, 236, 0, 200], 5: [330, 262, 0, 270], 6: [470, 190, 1, 165], 9: [440, 225, 1, 205], 10: [240, 160, 0, 150], 11: [150, 31, 0, 40], 12: [125, 100, 0, 75], 13: [470, 262, 1, 245] };
            const mito = (x, y, r, s, c) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y, 34 * s, 16 * s, r, 0, 7); cx.fill(); cx.strokeStyle = '#f9a8d4'; cx.lineWidth = 2; cx.stroke(); cx.save(); cx.translate(x, y); cx.rotate(r); cx.strokeStyle = '#fbcfe8'; cx.lineWidth = 1.5; cx.beginPath(); for (let i = -3; i <= 3; i++) {
                cx.moveTo(i * 8 * s, -10 * s);
                cx.lineTo(i * 8 * s + 3, -3 * s);
                cx.lineTo(i * 8 * s - 3, 3 * s);
                cx.lineTo(i * 8 * s, 10 * s);
            } cx.stroke(); cx.restore(); }, wav = (x, y, w, n, c, d) => { cx.strokeStyle = c; cx.lineWidth = 3; for (let k = 0; k < n; k++) {
                cx.beginPath();
                for (let i = 0; i <= w; i += 4) {
                    const yy = y + k * 9 + 3 * Math.sin(i / 6 + k);
                    i ? cx.lineTo(x + i, yy) : cx.moveTo(x + i, yy);
                }
                cx.stroke();
                if (d)
                    for (let i = 0; i <= w; i += 11)
                        dot(x + i, y + k * 9 + 3 * Math.sin(i / 6 + k) - 4, 1.8, '#111');
            } }, golgi = (x, y, s, c) => { cx.strokeStyle = c; cx.lineWidth = 4; for (let k = 0; k < 4; k++) {
                cx.beginPath();
                cx.arc(x, y + k * 10 * s, (30 - k * 3) * s, Math.PI * 1.1, Math.PI * 1.9);
                cx.stroke();
            } }, cen = (x, y, r) => { cx.save(); cx.translate(x, y); cx.rotate(r); cx.fillStyle = '#7c2d12'; cx.fillRect(-14, -6, 28, 12); cx.fillStyle = '#fdba74'; for (let i = -12; i <= 12; i += 6)
                cx.fillRect(i, -1, 2, 2); cx.restore(); }, ch = (x, y, r) => { cx.save(); cx.translate(x, y); cx.rotate(r); cx.fillStyle = '#15803d'; cx.beginPath(); cx.ellipse(0, 0, 30, 15, 0, 0, 7); cx.fill(); cx.strokeStyle = '#052e16'; cx.lineWidth = 2; cx.stroke(); cx.fillStyle = '#86efac'; for (let i = -18; i <= 18; i += 9)
                cx.fillRect(i - 2, -7, 4, 14); cx.restore(); };
            if (!pl) {
                const g = cx.createRadialGradient(320, 150, 20, 320, 165, 220);
                g.addColorStop(0, '#fbbf24');
                g.addColorStop(1, '#ea580c');
                cx.fillStyle = g;
                cx.beginPath();
                cx.ellipse(320, 165, 205, 135, -.08, 0, 7);
                cx.fill();
                cx.strokeStyle = '#9a3412';
                cx.lineWidth = 5;
                cx.stroke();
                for (let i = 0; i < 24; i++) {
                    const x = 150 + (i * 47) % 340, y = 60 + (i * 61) % 210;
                    if (Math.pow((x - 320) / 195, 2) + Math.pow((y - 165) / 125, 2) < 1)
                        dot(x, y, 2, '#1c1917');
                }
                dot(320, 170, 50, '#bae6fd');
                cx.strokeStyle = '#0ea5e9';
                cx.lineWidth = 3;
                cx.stroke();
                cx.beginPath();
                cx.arc(320, 170, 43, 0, 7);
                cx.stroke();
                dot(322, 165, 11, '#ec4899');
                mito(410, 85, .3, 1, '#be185d');
                mito(215, 95, -.5, 1, '#be185d');
                mito(205, 220, -.7, 1, '#be185d');
                mito(430, 225, .5, 1, '#be185d');
                wav(215, 128, 80, 4, '#d9f99d', 1);
                wav(250, 232, 90, 3, '#fef08a', 0);
                golgi(455, 150, 1, '#ef4444');
                cen(385, 140, .3);
                cen(395, 155, -1.2);
                dot(180, 160, 9, '#2563eb');
                dot(400, 265, 9, '#2563eb');
                dot(300, 95, 9, '#2563eb');
            }
            else {
                cx.fillStyle = '#4ade80';
                cx.fillRect(110, 30, 420, 260);
                cx.strokeStyle = '#15803d';
                cx.lineWidth = 10;
                cx.strokeRect(110, 30, 420, 260);
                cx.strokeStyle = '#bbf7d0';
                cx.lineWidth = 2;
                cx.strokeRect(120, 40, 400, 240);
                for (let i = 0; i < 22; i++)
                    dot(135 + (i * 53) % 380, 55 + (i * 67) % 210, 2, '#14532d');
                cx.fillStyle = '#93c5fd';
                cx.beginPath();
                cx.ellipse(240, 160, 95, 100, 0, 0, 7);
                cx.fill();
                cx.strokeStyle = '#2563eb';
                cx.lineWidth = 3;
                cx.stroke();
                dot(440, 95, 38, '#c4b5fd');
                cx.strokeStyle = '#7c3aed';
                cx.lineWidth = 3;
                cx.stroke();
                dot(440, 92, 9, '#6d28d9');
                ch(150, 70, .3);
                ch(165, 245, -.4);
                ch(440, 225, .2);
                ch(490, 150, 1.1);
                mito(390, 150, .4, .6, '#ea580c');
                mito(300, 262, 0, .6, '#ea580c');
                wav(345, 45, 70, 2, '#fef08a', 1);
                wav(270, 232, 70, 2, '#fef08a', 0);
                golgi(330, 252, .7, '#f97316');
            }
            const A = pl ? PP : AA, s = A[v.o];
            Object.keys(A).forEach(k => { const a = A[k], x2 = a[2] ? 536 : 104, se = k == v.o; if (!v.l && !se)
                return; cx.strokeStyle = se ? '#fde047' : '#ffffffcc'; cx.lineWidth = se ? 2.5 : 1.2; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(x2, a[3]); cx.stroke(); dot(a[0], a[1], 3, '#fff'); cx.font = `700 ${se ? 14 : 12}px Cairo`; cx.textAlign = a[2] ? 'left' : 'right'; cx.lineWidth = 3; cx.strokeStyle = '#000b'; const tx = x2 + (a[2] ? 4 : -4); cx.strokeText(N[k], tx, a[3] + 4); cx.fillStyle = se ? '#fde047' : '#fff'; cx.fillText(N[k], tx, a[3] + 4); });
            cx.textAlign = 'start';
            if (s) {
                cx.strokeStyle = '#fde047';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.arc(s[0], s[1], 14 + 4 * Math.sin(t * 5), 0, 7);
                cx.stroke();
            }
            IMD(v, pl);
            return `${D[v.o][0]}: ${D[v.o][1]}${s ? '' : ' — غير موجود في هذا النوع من الخلايا'}`;
        })};
