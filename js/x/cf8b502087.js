window.__yqX["cf8b502087"]=function(__e){return (function(v, t) { const solid = v.T <= 0, liquid = v.T > 0 && v.T < 100, phase = solid ? 'صلب' : liquid ? 'سائل' : 'غاز', speed = Math.max(.3, Math.sqrt(v.T + 273) / 9); cx.fillStyle = 'rgba(8,24,35,.38)'; cx.fillRect(150, 55, 340, 245); cx.strokeStyle = 'rgba(220,245,250,.78)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(150, 55); cx.lineTo(150, 290); cx.quadraticCurveTo(150, 302, 165, 302); cx.lineTo(475, 302); cx.quadraticCurveTo(490, 302, 490, 290); cx.lineTo(490, 55); cx.stroke(); cx.lineWidth = 1; cx.fillStyle = 'rgba(56,189,248,.12)'; if (liquid)
            cx.fillRect(153, 178, 334, 121); if (!P.length) {
            for (let i = 0; i < 40; i++)
                P.push({ x: solid ? 190 + (i % 8) * 37 : liquid ? 170 + Math.random() * 300 : 165 + Math.random() * 310, y: solid ? 100 + Math.floor(i / 8) * 34 : liquid ? 185 + Math.random() * 105 : 65 + Math.random() * 225, a: Math.random() * 6.3 });
        } P.forEach((p, i) => { if (solid) {
            p.x = 190 + (i % 8) * 37 + Math.cos(t * 3 + i) * 1.5;
            p.y = 100 + Math.floor(i / 8) * 34 + Math.sin(t * 3 + i) * 1.5;
        }
        else {
            p.x += Math.cos(p.a) * speed * (liquid ? .65 : 1.4);
            p.y += Math.sin(p.a) * speed * (liquid ? .65 : 1.4);
            p.a += Math.sin(t + i) * .012;
            if (liquid) {
                if (p.x < 160 || p.x > 480)
                    p.a = Math.PI - p.a;
                if (p.y < 180 || p.y > 292)
                    p.a = -p.a;
                p.y = Math.max(180, Math.min(292, p.y));
            }
            else {
                if (p.x < 160 || p.x > 480)
                    p.a = Math.PI - p.a;
                if (p.y < 65 || p.y > 292)
                    p.a = -p.a;
            }
        } cx.fillStyle = solid ? '#a5b4fc' : liquid ? '#38bdf8' : '#fb7185'; cx.shadowColor = cx.fillStyle; cx.shadowBlur = solid ? 2 : 5; cx.beginPath(); cx.arc(p.x, p.y, solid ? 5 : 6, 0, 7); cx.fill(); }); cx.shadowBlur = 0; cx.fillStyle = '#eafaff'; cx.font = '12px Cairo'; cx.fillText(`T = ${v.T}°س`, 20, 28); return `الحالة: ${phase} · حركة الجسيمات ${solid ? 'اهتزاز حول مواضع ثابتة' : liquid ? 'تنزلق وتتبادل المواقع' : 'سريعة ومتباعدة'} · عند الضغط الجوي التقريبي: الانصهار 0°س والغليان 100°س`; })};
