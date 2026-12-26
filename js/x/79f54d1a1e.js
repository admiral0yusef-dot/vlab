window.__yqX["79f54d1a1e"]=function(__e){var drawBase=__e.drawBase,text=__e.text;return (function(v) {
            const p = v.p, n = v.n, e = v.e, el = EL.find(x => x.z === p), name = el ? el.n : 'عنصر غير محدد', sym = el ? el.s : '؟', mass = p + n, charge = p - e;
            drawBase('استوديو بناء الذرة', 'غيّر الجسيمات وشاهد العنصر والشحنة الناتجين');
            const cx0 = 260, cy = 165;
            cx.strokeStyle = '#335b77';
            cx.lineWidth = 2;
            for (let sh = 1; sh <= Math.ceil(e / 2); sh++) {
                const r = 24 + sh * 24;
                cx.beginPath();
                cx.ellipse(cx0, cy, r, r * .72, 0, 0, Math.PI * 2);
                cx.strokeStyle = '#3b617a';
                cx.stroke();
            }
            const total = p + n, rad = Math.min(12, 85 / Math.sqrt(Math.max(total, 1)));
            for (let i = 0; i < total; i++) {
                const a = i * 2.399, rr = rad * Math.sqrt(i), x = cx0 + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * .8;
                cx.beginPath();
                cx.arc(x, y, rad, 0, Math.PI * 2);
                cx.fillStyle = i < p ? '#ef4444' : '#94a3b8';
                cx.fill();
                cx.strokeStyle = i < p ? '#fecaca' : '#e2e8f0';
                cx.stroke();
            }
            for (let i = 0; i < e; i++) {
                const shell = i < 2 ? 1 : i < 10 ? 2 : i < 18 ? 3 : 4;
                const countBefore = i < 2 ? i : i < 10 ? i - 2 : i < 18 ? i - 10 : i - 18;
                const cap = shell === 1 ? 2 : shell === 2 ? 8 : shell === 3 ? 8 : 2;
                const angle = (countBefore / Math.max(1, cap)) * Math.PI * 2 + (shell % 2) * .3;
                const r = 24 + shell * 24;
                cx.beginPath();
                cx.arc(cx0 + Math.cos(angle) * r, cy + Math.sin(angle) * r * .72, 5, 0, Math.PI * 2);
                cx.fillStyle = '#38bdf8';
                cx.fill();
                cx.strokeStyle = '#e0f2fe';
                cx.stroke();
            }
            cx.textAlign = 'right';
            text(`العنصر: ${name} (${sym})`, 605, 100, '#f8fafc', 18, 'right');
            text(`العدد الذري Z = ${p}`, 605, 132, '#fca5a5', 15, 'right');
            text(`العدد الكتلي A = ${mass}`, 605, 158, '#cbd5e1', 15, 'right');
            text(`الشحنة = ${charge > 0 ? '+' : ''}${charge}`, 605, 184, charge === 0 ? '#86efac' : '#fcd34d', 15, 'right');
            text(charge === 0 ? 'ذرة متعادلة' : charge > 0 ? 'أيون موجب (فقد إلكترونات)' : 'أيون سالب (اكتسب إلكترونات)', 605, 214, charge === 0 ? '#86efac' : '#fcd34d', 13, 'right');
            text('🔴 بروتون', 85, 275, '#fca5a5', 13);
            text('⚪ نيوترون', 220, 275, '#cbd5e1', 13);
            text('🔵 إلكترون', 355, 275, '#7dd3fc', 13);
            return `${name} (${sym}) · البروتونات ${p} · النيوترونات ${n} · الإلكترونات ${e}. العدد الذري = عدد البروتونات = ${p}، والعدد الكتلي = p+n = ${mass}. ${charge === 0 ? 'الشحنة الكلية صفر، فالذرة متعادلة.' : `الشحنة الصافية ${charge > 0 ? '+' : ''}${charge}؛ لأن عدد البروتونات والإلكترونات غير متساوٍ.`} التوزيع الإلكتروني هنا نموذج مبسط للصفوف المدرسية.`;
        })};
