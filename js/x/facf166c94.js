window.__yqX["facf166c94"]=function(__e){return (function(v, t) {
            const w = v.V * 5.6;
            if (P.length != 30) {
                P = [];
                for (let i = 0; i < 30; i++)
                    P.push({ x: Math.random() * w, y: Math.random() * 240, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5 });
            }
            cx.strokeStyle = '#94a3b8';
            cx.strokeRect(40, 40, w + 10, 250);
            cx.fillStyle = '#64748b';
            cx.fillRect(40 + w + 10, 40, 16, 250);
            P.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w)
                p.vx *= -1, p.x = Math.max(0, Math.min(w, p.x)); if (p.y < 0 || p.y > 240)
                p.vy *= -1; cx.fillStyle = '#34d399'; cx.beginPath(); cx.arc(48 + p.x, 48 + p.y, 5, 0, 7); cx.fill(); });
            return `P·V = ثابت → P = ${(10000 / v.V).toFixed(0)} كيلوباسكال`;
        })};
