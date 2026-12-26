window.__yqX["34e71e7f0d"]=function(__e){return (function(v) {
            const x = v.m / 1000 * 9.8 / v.k, len = 60 + Math.min(x, .6) * 350;
            cx.strokeStyle = '#e2e8f0';
            cx.beginPath();
            cx.moveTo(320, 20);
            for (let i = 1; i <= 14; i++)
                cx.lineTo(320 + (i % 2 ? 18 : -18), 20 + len * i / 14);
            cx.stroke();
            cx.fillStyle = '#f59e0b';
            cx.fillRect(295, 20 + len, 50, 34);
            return `F = k·x → x = mg/k = ${(x * 100).toFixed(1)} سم (قوة الشد ${(v.m / 1000 * 9.8).toFixed(2)} نيوتن)`;
        })};
