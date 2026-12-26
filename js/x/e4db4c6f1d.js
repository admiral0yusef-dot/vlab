window.__yqX["e4db4c6f1d"]=function(__e){return (function(v) {
            const F = [], s = v.p / 100 * .6;
            let q = v.i / 100;
            for (let g = 0; g <= 30; g++) {
                F.push(q);
                const wd = 1 - s * (1 - v.e / 100), wl = 1 - s * v.e / 100;
                q = q * wd / (q * wd + (1 - q) * wl);
            }
            cx.fillStyle = 'rgb(' + Math.round(230 - v.e * 1.8) + ',' + Math.round(220 - v.e * 1.8) + ',' + Math.round(200 - v.e * 1.7) + ')';
            cx.fillRect(30, 30, 270, 260);
            for (let i = 0; i < 40; i++)
                dot(55 + (i % 8) * 32, 60 + Math.floor(i / 8) * 45, 10, i / 40 < F[v.g] ? '#1e293b' : '#f1f5f9');
            cx.strokeStyle = '#38bdf8';
            cx.beginPath();
            F.forEach((q, i) => { const X = 340 + i * 9, Y = 290 - q * 250; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); });
            cx.stroke();
            dot(340 + v.g * 9, 290 - F[v.g] * 250, 6, '#f472b6');
            return `الجيل ${v.g}: الداكنة ${(F[v.g] * 100).toFixed(0)}٪ — تباين + وراثة + بقاء الأصلح → تكيّف النوع`;
        })};
