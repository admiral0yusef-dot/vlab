window.__yqX["4f5b818ad4"]=function(__e){return (function(v, t) {
            const r = v.c * Math.pow(2, (v.T - 25) / 10), n = Math.min(25, Math.ceil(r * 4));
            for (let i = 0; i < n; i++) {
                const y = 280 - ((t * (40 + r * 15) + i * 47) % 230);
                cx.fillStyle = '#bae6fd';
                cx.beginPath();
                cx.arc(200 + (i * 37) % 240, y, 5, 0, 7);
                cx.fill();
            }
            return `سرعة التفاعل النسبية ≈ ${r.toFixed(2)} (تتناسب طردياً مع التركيز، وتتضاعف تقريباً لكل ارتفاع 10°س)`;
        })};
