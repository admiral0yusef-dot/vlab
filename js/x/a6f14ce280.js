window.__yqX["a6f14ce280"]=function(__e){return (function(v) {
            const d = .0016 * v.m * v.t * Math.pow(2, (v.T - 25) / 10);
            cx.fillStyle = '#a16207';
            for (let i = 0; i < 20; i++) {
                cx.beginPath();
                cx.arc(160 + (i * 13) % 60, 230 + (i * 7) % 20, 6, 0, 7);
                cx.fill();
            }
            cx.strokeStyle = '#e2e8f0';
            cx.strokeRect(150, 100, 80, 150);
            cx.strokeRect(380, 70, 30, 200);
            cx.fillStyle = '#38bdf8';
            cx.fillRect(381, 150 + d * 60, 28, 120 - d * 60);
            return `استهلاك O₂ ≈ ${d.toFixed(2)} سم³ (يمتص KOH غاز CO₂ فيرتفع الماء في الأنبوب)`;
        })};
