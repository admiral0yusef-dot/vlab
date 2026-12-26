window.__yqX["02c7066a9c"]=function(__e){return (function(v, t) {
            const E = v.m / 1000 * 9.8 * v.h / 100, d = v.m * v.h / (v.u * v.M), k = (t % 4) / 4, x = Math.max(0, Math.min(d, 200) * Math.min(1, k * 2) * 1.5);
            cx.fillStyle = '#64748b';
            cx.fillRect(40, 260, 560, 6);
            cx.fillStyle = '#f59e0b';
            cx.fillRect(300 + x, 222, 50, 38);
            cx.strokeStyle = '#e2e8f0';
            cx.beginPath();
            cx.moveTo(160, 40);
            const bx = k < .15 ? 160 - v.h * 3.2 * (1 - k / .15) : 300 - 12, by = k < .15 ? 40 + (240 - 40) * 0 + Math.min(200, 60 + v.h * 2) * (1 - Math.sin(Math.PI / 2 * k / .15) * 0) : 220;
            cx.lineTo(bx, k < .15 ? 60 + v.h : 240);
            cx.stroke();
            cx.fillStyle = '#38bdf8';
            cx.beginPath();
            cx.arc(bx, k < .15 ? 60 + v.h : 240, 14, 0, 7);
            cx.fill();
            return `الطاقة E = mgh = ${(E * 1000).toFixed(1)} مللي جول · المسافة التي يقطعها الصندوق ≈ ${d.toFixed(1)} سم`;
        })};
