window.__yqX["5c84fdaa27"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, rho = v.f || 1000, d = v.d, g = 9.8, Vb = .001, box = 70, bx0 = 130, bx1 = 510, by = 278, base = 182, sub = Math.min(1, d / rho), flo = d < rho * .975, neu = Math.abs(d - rho) <= rho * .025;
            const st = window.__yqF = window.__yqF || { y: 90, vy: 0, tl: T0 }, dt = Math.min(.05, Math.max(0, T0 - st.tl));
            st.tl = T0;
            const rise = box * box * (flo ? sub : 1) / (bx1 - bx0), surf = base - rise, tgt = flo ? surf - (1 - sub) * box + box / 2 : neu ? (surf + by) / 2 : by - box / 2 - 2, inW = st.y + box / 2 > surf;
            if (!inW) {
                st.vy += 520 * dt;
                st.y += st.vy * dt;
            }
            else if (flo || neu) {
                st.vy = 0;
                const dy = tgt - st.y;
                st.y += Math.sign(dy) * Math.min(Math.abs(dy), Math.max(30, Math.abs(dy) * 6) * dt);
            }
            else {
                const vt = Math.min(190, 45 + Math.sqrt((d - rho) / rho) * 95);
                st.vy = Math.min(Math.max(st.vy, 30) + 300 * dt, vt);
                st.y = Math.min(tgt, st.y + st.vy * dt);
            }
            h.bg(W, H);
            const wg = cx.createLinearGradient(0, surf, 0, by);
            wg.addColorStop(0, 'rgba(56,189,248,.6)');
            wg.addColorStop(1, 'rgba(14,116,144,.85)');
            cx.fillStyle = wg;
            cx.beginPath();
            cx.moveTo(bx0, by);
            cx.lineTo(bx0, surf);
            for (let x = bx0; x <= bx1; x += 8)
                cx.lineTo(x, surf + Math.sin(T0 * 2 + x * .05) * 1.4);
            cx.lineTo(bx1, by);
            cx.closePath();
            cx.fill();
            cx.strokeStyle = 'rgba(224,249,255,.85)';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bx0, 90);
            cx.lineTo(bx0, by);
            cx.lineTo(bx1, by);
            cx.lineTo(bx1, 90);
            cx.stroke();
            const cxm = 320, top = st.y - box / 2, lt = Math.max(28, Math.min(66, 88 - d / 110));
            cx.fillStyle = `hsl(32,${d > 1500 ? 6 : 70}%,${lt}%)`;
            cx.fillRect(cxm - box / 2, top, box, box);
            cx.strokeStyle = 'rgba(255,255,255,.8)';
            cx.lineWidth = 2;
            cx.strokeRect(cxm - box / 2, top, box, box);
            cx.fillStyle = 'rgba(255,255,255,.18)';
            cx.fillRect(cxm - box / 2, top, box, 10);
            h.T(d + ' kg/m³', cxm, st.y + 4, d > 1500 ? '#0f172a' : '#1e293b', 12);
            const Wn = d * Vb * g, Fb = rho * g * Vb * (flo ? sub : 1), arr = (x, y, len, col, l) => { h.L([[x, y], [x, y + len]], col, 4); h.arrow(x, y + len, 0, len > 0 ? 1 : -1, col); h.T(l, x + (x > cxm ? 20 : -20), y + len / 2, col, 12); };
            arr(cxm + 52, st.y, Math.min(40, Wn * 4), '#f87171', 'W');
            arr(cxm - 52, st.y, -Math.min(40, Fb * 4), '#38bdf8', 'F_b');
            h.T(`ρ الجسم = ${d} kg/m³`, W - 24, 28, '#fde68a', 13, 'right');
            h.T(`ρ السائل = ${rho} kg/m³`, W - 24, 48, '#7dd3fc', 13, 'right');
            const stt = neu ? 'الجسم معلّق: كثافته تساوي كثافة السائل تقريبًا' : flo ? `يطفو: الجزء المغمور ${(sub * 100).toFixed(0)}% من حجمه` : 'يغوص حتى القاع: وزنه أكبر من قوة الطفو';
            h.T(stt, W / 2, H - 26, '#f8fafc', 13);
            h.T(`W = ${Wn.toFixed(2)} N · F_b = ${Fb.toFixed(2)} N · القوة المحصلة = ${(Wn - Fb).toFixed(2)} N ${Wn > Fb + .05 ? '↓' : Wn < Fb - .05 ? '↑' : ''}`, W / 2, H - 6, '#cbd5e1', 12);
            return `قوة الطفو F_b = ρ_السائل · g · V_المغمور. وزن الجسم W = ρ_الجسم · g · V (حجم الجسم هنا 1 L = 0.001 m³). إذا كانت ρ_الجسم < ρ_السائل يطفو والجزء المغمور = ρ_الجسم/ρ_السائل؛ وإذا تساوتا يبقى معلّقًا؛ وإذا زادت ρ_الجسم عن ρ_السائل يغوص حتى القاع لأن W أكبر من F_b القصوى (عند الغمر الكامل). الآن: W = ${Wn.toFixed(2)} N وF_b = ${Fb.toFixed(2)} N، فالجسم ${neu ? 'معلّق' : flo ? 'يطفو' : 'يغوص'}. جرّب تغيير كثافة السائل (ماء عذب، ماء مالح 1025، زيت 800) لترى تغيّر الجزء المغمور.`;
        })};
