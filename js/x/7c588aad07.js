window.__yqX["7c588aad07"]=function(__e){return (function(v, t) {
            cx.shadowBlur = 0;
            const G = [[15, 'الفم', 'أميليز اللعاب يبدأ هضم النشا'], [35, 'المريء', 'حركة تمعجية تدفع الغذاء نحو المعدة'], [55, 'المعدة', 'حمض HCl (pH≈2) وإنزيم الببسين يهضم البروتين'], [85, 'الأمعاء الدقيقة', 'عصارة الصفراء والبنكرياس ثم امتصاص الغذاء الذائب'], [101, 'الأمعاء الغليظة', 'امتصاص الماء وتكوين الفضلات']], W = [[0, 15, 13, '#f9a8d4', [[0, -150, 0], [0, -143, 5]]], [15, 35, 6, '#fdba74', [[0, -143, 0], [0, -112, 0], [0, -80, 0]]], [35, 55, 17, '#fb923c', [[-5, -80, 2], [-18, -65, 8], [-20, -45, 10], [-5, -30, 10], [18, -28, 8], [32, -34, 5]]], [55, 85, 7, '#f9a8a8', [[32, -34, 5], [-30, -20, 12], [30, -8, -10], [-30, 6, 12], [30, 20, -10], [-30, 32, 12], [-28, 46, 4]]], [85, 100, 10, '#a8a29e', [[-46, 50, 0], [-48, 15, 0], [-46, -8, 0], [0, -6, -6], [46, -8, 0], [48, 20, 0], [44, 50, 0], [20, 62, 0], [0, 72, 0]]]], cur = G.findIndex(g => v.p < g[0]), a = (v.a + (v.r ? t * 18 : 0)) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), L = [], add = (x, y, z, r, c, s, rx, ry, rot) => L.push({ x, y, z, r, c, s, rx, ry, rot });
            W.forEach((w, i) => { const P = w[4]; for (let j = 0; j < P.length - 1; j++) {
                const A = P[j], B = P[j + 1], d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), n = Math.max(1, Math.ceil(d / (w[2] * .6)));
                for (let k = 0; k < n; k++) {
                    const u = k / n;
                    add(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u, w[2], w[3], i);
                }
            } });
            add(0, -146, 9, 6, '#ef4444', 0);
            add(-32, -48, 10, 0, '#92400e', 9, 40, 20, 0);
            add(14, -20, -14, 0, '#fde047', 9, 34, 9, -.15);
            const fp = W.find(w => v.p <= w[1]) || W[4], ix = (v.p - fp[0]) / (fp[1] - fp[0]) * (fp[4].length - 1), i0 = Math.min(Math.floor(ix), fp[4].length - 2), u = ix - i0, A = fp[4][i0], B = fp[4][i0 + 1];
            add(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 14, 9, '#fbbf24', -1);
            L.forEach(o => { o.X = o.x * co + o.z * si; o.Z = -o.x * si + o.z * co; });
            L.sort((p, q) => q.Z - p.Z);
            cx.save();
            cx.translate(320, 190);
            cx.scale(v.z, v.z);
            L.forEach(o => { const sc = 1 + o.Z / 600, x = o.X, y = o.y, d = Math.max(0, Math.min(1, (o.Z + 150) / 300)), sh = () => { cx.beginPath(); o.rx ? cx.ellipse(x, y, o.rx * sc, o.ry * sc, o.rot, 0, 7) : cx.arc(x, y, o.r * sc, 0, 7); }; cx.fillStyle = o.c; if (o.s == -1) {
                cx.shadowColor = '#fbbf24';
                cx.shadowBlur = 20;
            } sh(); cx.fill(); cx.shadowBlur = 0; cx.fillStyle = '#ffffff40'; cx.beginPath(); cx.arc(x - (o.rx || o.r) * .3 * sc, y - (o.ry || o.r) * .3 * sc, (o.ry || o.r) * .4 * sc, 0, 7); cx.fill(); cx.fillStyle = `rgba(0,0,0,${(1 - d) * .4})`; sh(); cx.fill(); if (o.s == cur) {
                cx.fillStyle = '#ffffff26';
                sh();
                cx.fill();
            } });
            cx.restore();
            const LB = [['الفم', 0, -150, 0, 0, 0], ['المريء', 0, -112, 0, 1, 1], ['الكبد', -32, -48, 10, 0, 9], ['المعدة', -8, -45, 10, 1, 2], ['البنكرياس', 14, -20, -14, 1, 9], ['الأمعاء الغليظة', -48, 10, 0, 0, 4], ['الأمعاء الدقيقة', 20, 20, -10, 1, 3]];
            if (v.l)
                LB.forEach(b => { const X = b[1] * co + b[3] * si, Z = -b[1] * si + b[3] * co, sc = 1 + Z / 600, px = 320 + X * sc * v.z, py = 190 + b[2] * sc * v.z, x2 = b[4] ? 600 : 40; cx.strokeStyle = b[5] == cur ? '#fbbf24' : '#ffffff88'; cx.beginPath(); cx.moveTo(px, py); cx.lineTo(x2, py); cx.stroke(); cx.fillStyle = b[5] == cur ? '#fbbf24' : '#e2e8f0'; cx.font = '700 14px Cairo'; cx.textAlign = b[4] ? 'right' : 'left'; cx.fillText(b[0], x2, py - 4); });
            cx.textAlign = 'start';
            return `${G[cur][1]}: ${G[cur][2]} — مجسّم 3D دوّار، حرّك موضع الغذاء لتتبّع رحلته`;
        })};
