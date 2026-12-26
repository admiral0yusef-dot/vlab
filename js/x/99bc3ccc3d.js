window.__yqX["99bc3ccc3d"]=function(__e){return (function(v) {
            const r = Math.exp(-Math.pow((v.T - 27) / 10, 2)) * (v.h / 100) * (1 - .5 * v.l / 100), n = Math.round(r * v.d * 14);
            cx.fillStyle = '#fcd34d';
            cx.fillRect(220, 90, 200, 170);
            for (let i = 0; i < n; i++) {
                cx.fillStyle = i % 2 ? '#14532d' : '#4d7c0f';
                cx.beginPath();
                cx.arc(230 + (i * 73) % 180, 100 + (i * 47) % 150, 4 + (i % 4), 0, 7);
                cx.fill();
            }
            return `عدد بقع العفن ≈ ${n} · أفضل نمو في دفء ورطوبة وظلام`;
        })};
