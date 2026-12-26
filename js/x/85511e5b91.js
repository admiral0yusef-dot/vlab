window.__yqX["85511e5b91"]=function(__e){return (function(v, t) {
            const T = 2 * Math.PI * Math.sqrt(v.L / v.g), a = .5 * Math.cos(2 * Math.PI * t / T), L = v.L * 130, x = 320 + L * Math.sin(a), y = 40 + L * Math.cos(a);
            cx.strokeStyle = '#e2e8f0';
            cx.beginPath();
            cx.moveTo(320, 40);
            cx.lineTo(x, y);
            cx.stroke();
            cx.fillStyle = '#f472b6';
            cx.beginPath();
            cx.arc(x, y, 16, 0, 7);
            cx.fill();
            return `T = 2π√(L/g) = ${T.toFixed(2)} ث`;
        })};
