window.__yqX["17689d287c"]=function(__e){return (function(v) {
            const a = v.a * Math.PI / 180, r = Math.asin(Math.sin(a) / v.n);
            cx.fillStyle = '#38bdf833';
            cx.fillRect(0, 160, W, 160);
            cx.strokeStyle = '#64748b';
            cx.beginPath();
            cx.moveTo(320, 20);
            cx.lineTo(320, 300);
            cx.stroke();
            cx.strokeStyle = '#f87171';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(320 - 150 * Math.sin(a), 160 - 150 * Math.cos(a));
            cx.lineTo(320, 160);
            cx.lineTo(320 + 150 * Math.sin(r), 160 + 150 * Math.cos(r));
            cx.stroke();
            cx.lineWidth = 1;
            return `n₁sinθ₁ = n₂sinθ₂ → θ₂ = ${(r * 180 / Math.PI).toFixed(1)}°`;
        })};
