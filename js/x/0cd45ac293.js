window.__yqX["0cd45ac293"]=function(__e){return (function(v, t) { const intensity = Math.round(100 * Math.pow(5 / v.d, 2)), rate = Math.round(60 / Math.pow(v.d / 5, 2) * 10) / 10; const lamp = cx.createRadialGradient(82, 145, 5, 82, 145, 65); lamp.addColorStop(0, 'rgba(255,250,180,.95)'); lamp.addColorStop(1, 'rgba(255,210,70,0)'); cx.fillStyle = lamp; cx.fillRect(15, 75, 140, 140); cx.fillStyle = '#fff7c2'; cx.beginPath(); cx.arc(82, 145, 17, 0, 7); cx.fill(); cx.strokeStyle = '#e5e7eb'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(82, 163); cx.lineTo(82, 190); cx.stroke(); cx.fillStyle = 'rgba(34,197,94,.12)'; cx.fillRect(420, 135, 40, 125); cx.strokeStyle = '#86efac'; cx.lineWidth = 2; cx.strokeRect(420, 135, 40, 125); cx.fillStyle = '#854d0e'; cx.fillRect(411, 254, 58, 12); cx.strokeStyle = '#22c55e'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(440, 255); cx.quadraticCurveTo(435, 210, 440, 165); cx.stroke(); cx.fillStyle = '#4ade80'; for (const q of [[-16, -35], [15, -54], [-18, -72], [18, -92]]) {
            cx.beginPath();
            cx.ellipse(440 + q[0], 165 + q[1] * .65, 13, 6, q[0] * .02, 0, 7);
            cx.fill();
        } for (let i = 0; i < Math.min(14, Math.ceil(rate / 5)); i++) {
            const y = 244 - ((t * 45 + i * 31) % 100);
            cx.fillStyle = 'rgba(224,242,254,.95)';
            cx.beginPath();
            cx.arc(440 + (i % 3 - 1) * 10, y, 3 + (i % 3), 0, 7);
            cx.fill();
        } cx.strokeStyle = 'rgba(255,244,180,.20)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(105, 145); cx.lineTo(410, 145); cx.stroke(); return `شدة الضوء النسبية ≈ ${intensity}٪ · معدل الفقاعات النموذجي ≈ ${rate} فقاعة/دقيقة · العلاقة التقريبية: الشدة ∝ 1/المسافة²`; })};
