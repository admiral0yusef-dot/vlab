window.__yqX["9e9df4b472"]=function(__e){return (function(v) {
            const n = Math.max(0, Math.min(8, Math.round(14 / (v.d * v.d))));
            cx.fillStyle = '#ef4444';
            cx.fillRect(100, 130, 50, 40);
            cx.fillStyle = '#3b82f6';
            cx.fillRect(150, 130, 50, 40);
            for (let i = 0; i < 8; i++) {
                const x = 218 + v.d * 22 + i * 17, y = 145 + (i % 2) * 8;
                cx.save();
                cx.strokeStyle = i < n ? '#dbeafe' : '#64748b';
                cx.lineWidth = 3;
                cx.beginPath();
                cx.moveTo(x, y - 9);
                cx.lineTo(x, y + 7);
                cx.bezierCurveTo(x, y + 14, x + 13, y + 14, x + 13, y + 5);
                cx.lineTo(x + 13, y - 8);
                cx.bezierCurveTo(x + 13, y - 15, x + 4, y - 15, x + 4, y - 7);
                cx.lineTo(x + 4, y + 5);
                cx.stroke();
                cx.restore();
            }
            return `عدد مشابك الورق المنجذبة ≈ ${n} · تضعف القوة المغناطيسية بزيادة المسافة`;
        })};
