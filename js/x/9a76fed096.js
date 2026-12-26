window.__yqX["9a76fed096"]=function(__e){return (function(v, t) {
            const r = Math.min(130, 22 * Math.sqrt(DR(v.T) * v.t) * (1 + Math.sin(t) * .01));
            cx.fillStyle = '#38bdf833';
            cx.fillRect(60, 60, 520, 200);
            const g = cx.createRadialGradient(320, 160, 2, 320, 160, r);
            g.addColorStop(0, '#ec4899');
            g.addColorStop(1, '#ec489900');
            cx.fillStyle = g;
            cx.beginPath();
            cx.arc(320, 160, r, 0, 7);
            cx.fill();
            return `سرعة الانتشار ≈ ${(DR(v.T) * 100).toFixed(0)}٪ من سرعتها عند 25°س · يزداد الانتشار بارتفاع الحرارة لزيادة طاقة الجسيمات ونقص لزوجة الماء`;
        })};
