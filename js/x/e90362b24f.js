window.__yqX["e90362b24f"]=function(__e){return (function(v) {
            const L = [[35, 'القشرة (صلبة)', '#a16207'], [2900, 'الستار (صخور شبه لدنة)', '#ea580c'], [5150, 'اللب الخارجي (سائل)', '#facc15'], [6372, 'اللب الداخلي (صلب)', '#fef9c3']], c = [[150, '#facc15', 0], [100, '#facc15', 0]];
            let s;
            for (const q of L) {
                if (v.d < q[0]) {
                    s = q;
                    break;
                }
            }
            [[150, '#a16207'], [148, '#ea580c'], [85, '#facc15'], [40, '#fef9c3']].forEach(q => { cx.fillStyle = q[1]; cx.beginPath(); cx.arc(320, 160, q[0], 0, 7); cx.fill(); });
            cx.fillStyle = '#fff';
            cx.beginPath();
            cx.arc(320, 160 - 150 * (1 - v.d / 6371), 7, 0, 7);
            cx.fill();
            return `على عمق ${v.d} كم: ${s[1]} · تزداد الحرارة والضغط مع العمق`;
        })};
