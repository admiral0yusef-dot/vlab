window.__yqX["7f098449bf"]=function(__e){return (function(v, t) {
            const h = YQH(cx), o = Math.max(0, Math.min(8, v.o | 0)), C = window.YQ_ORGC || (window.YQ_ORGC = {}), M = C[o] || (C[o] = window.YQ_ORGB[o]()), I = window.YQ_ORGI[o];
            h.bg(W, H, '#0a1a2c', '#050d18');
            const sc = Math.min(380 / I[7][0], 225 / I[7][1]) * v.z, x0 = v.sk ? 395 : W / 2, y0 = 152;
            const gl = cx.createRadialGradient(x0, y0, 10, x0, y0, 210);
            gl.addColorStop(0, 'rgba(56,189,248,.15)');
            gl.addColorStop(1, 'rgba(56,189,248,0)');
            cx.fillStyle = gl;
            cx.fillRect(0, 0, W, H);
            const st = window.__yqA = window.__yqA || { t: 0, c: 60, oc: null, k: '' }, now = performance.now(), key = o + '|' + v.a + '|' + v.z + '|' + v.sk + '|' + (v.auto ? 1 : 0), iv = Math.max(120, st.c * 4);
            if (!st.oc || st.oc.width !== cx.canvas.width || st.oc.height !== cx.canvas.height) {
                st.oc = document.createElement('canvas');
                st.oc.width = cx.canvas.width;
                st.oc.height = cx.canvas.height;
                st.t = 0;
            }
            if ((v.auto && now - st.t > iv) || (st.k !== key && now - st.t > 45)) {
                const t0 = performance.now(), oc = st.oc.getContext('2d');
                oc.setTransform(1, 0, 0, 1, 0, 0);
                oc.clearRect(0, 0, st.oc.width, st.oc.height);
                oc.setTransform(cx.getTransform());
                YQ3D.render(oc, M.F, { x0, y0, sc, ay: (v.a + (v.auto ? t * 7 : 0)) * Math.PI / 180, ax: -.28 });
                st.c = st.c * .6 + (performance.now() - t0) * .4;
                st.t = now;
                st.k = key;
            }
            cx.drawImage(st.oc, 0, 0, W, H);
            cx.strokeStyle = '#e2e8f0';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.moveTo(W - 24 - 5 * sc, 282);
            cx.lineTo(W - 24, 282);
            cx.moveTo(W - 24 - 5 * sc, 278);
            cx.lineTo(W - 24 - 5 * sc, 286);
            cx.moveTo(W - 24, 278);
            cx.lineTo(W - 24, 286);
            cx.stroke();
            h.T('5 cm', W - 24 - 2.5 * sc, 272, '#e2e8f0', 11);
            if (v.sk) {
                const s = 2.05, ox = 64, oy = 96, X = x => ox + x * s, Y = y => oy - y * s;
                cx.fillStyle = 'rgba(201,177,153,.13)';
                cx.strokeStyle = 'rgba(235,220,205,.6)';
                cx.lineWidth = 1.5;
                cx.beginPath();
                cx.ellipse(X(0), Y(19), 8.2 * s, 11 * s, 0, 0, 7);
                cx.fill();
                cx.stroke();
                const hf = [[4.5, 8], [4.5, 0], [20, -2], [18, -8], [16.5, -18], [15, -30], [14, -40], [15.5, -50], [17, -60]];
                cx.beginPath();
                hf.forEach((p, i) => i ? cx.lineTo(X(p[0]), Y(p[1])) : cx.moveTo(X(p[0]), Y(p[1])));
                hf.slice().reverse().forEach(p => cx.lineTo(X(-p[0]), Y(p[1])));
                cx.closePath();
                cx.fill();
                cx.stroke();
                cx.fillStyle = I[5];
                cx.globalAlpha = .9;
                cx.beginPath();
                cx.ellipse(X(I[4][0]), Y(I[4][1]), I[6][0] / 2 * s, I[6][1] / 2 * s, 0, 0, 7);
                cx.fill();
                cx.globalAlpha = 1;
                cx.strokeStyle = '#fff';
                cx.setLineDash([3, 3]);
                cx.stroke();
                cx.setLineDash([]);
                h.T('الموضع والحجم الحقيقيان', 64, Y(-66) + 10, '#94a3b8', 9);
            }
            h.T(`${I[0]} · ${I[2]} · ${I[3]}`, x0, 306, '#f1f5f9', 12);
            return `${I[0]}: ${I[1]} الأبعاد التقريبية لشخص بالغ: ${I[2]}، والكتلة: ${I[3]}. النموذج ثلاثي الأبعاد مبني بنسب حقيقية تقريبية (المسطرة 5 cm)، وتبيّن الخريطة اليسرى موضع العضو وحجمه بالنسبة للجسم. تختلف الأعضاء قليلًا بين الأشخاص.`;
        })};
