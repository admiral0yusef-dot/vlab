window.__yqX["017e017513"]=function(__e){return (function(v, t) {
            const a = v.a * Math.PI / 180, g = 9.8, T = 2 * v.v * Math.sin(a) / g, Rg = v.v * v.v * Math.sin(2 * a) / g, k = Math.min(60, 560 / Math.max(Rg, 1));
            cx.strokeStyle = '#475569';
            cx.beginPath();
            cx.moveTo(30, 290);
            cx.lineTo(620, 290);
            cx.stroke();
            cx.strokeStyle = '#38bdf8';
            cx.beginPath();
            for (let s = 0; s <= T; s += T / 60) {
                cx.lineTo(30 + v.v * Math.cos(a) * s * k, 290 - (v.v * Math.sin(a) * s - .5 * g * s * s) * k);
            }
            cx.stroke();
            const s = (t % (T + .6)), q = Math.min(s, T);
            cx.fillStyle = '#fbbf24';
            cx.beginPath();
            cx.arc(30 + v.v * Math.cos(a) * q * k, 290 - (v.v * Math.sin(a) * q - .5 * g * q * q) * k, 8, 0, 7);
            cx.fill();
            return `المدى = ${Rg.toFixed(1)} م · زمن التحليق = ${T.toFixed(2)} ث`;
        })};
