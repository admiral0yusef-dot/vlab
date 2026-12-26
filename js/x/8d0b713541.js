window.__yqX["8d0b713541"]=function(__e){return (function(v, t) {
            const h = YQH(cx), T0 = t || performance.now() / 1000, s = v.s, c = v.c, acid = s < 2, strong = s == 0 || s == 2, x = strong ? c : Math.min(c, Math.sqrt(1.8e-5 * c)), al = x / c, pH = acid ? -Math.log10(x) : 14 + Math.log10(x), b = Math.min(1, x / .3), nm = ['HCl', 'CH₃COOH', 'NaOH', 'NH₃'][s], hs = i => { const q = Math.sin(i * 61.3 + 9.1) * 43758.5453; return q - Math.floor(q); };
            h.bg(W, H);
            const bkx = 225, bky = 160, bw = 160;
            cx.fillStyle = `hsla(${Math.max(0, Math.min(280, pH * 20))},80%,52%,.55)`;
            cx.fillRect(bkx + 3, bky + 22, bw - 6, 103);
            cx.strokeStyle = '#a5d8f5';
            cx.lineWidth = 3;
            cx.beginPath();
            cx.moveTo(bkx, bky);
            cx.lineTo(bkx + 4, bky + 127);
            cx.lineTo(bkx + bw - 4, bky + 127);
            cx.lineTo(bkx + bw, bky);
            cx.stroke();
            cx.fillStyle = '#cbd5e1';
            cx.fillRect(262, 150, 10, 100);
            cx.fillRect(338, 150, 10, 100);
            const loop = [[70, 166], [70, 95], [267, 95], [267, 150]], lp = [[343, 150], [343, 95], [462, 95]], rt = [[498, 95], [560, 95], [560, 300], [70, 300], [70, 214]];
            h.L(loop);
            h.L(lp);
            h.L(rt);
            const spd = T0 * (.02 + b * .35);
            h.dots([[70, 214], [70, 300], [560, 300], [560, 95], [498, 95]], 6, spd, '#38bdf8', 3);
            h.dots([[462, 95], [343, 95], [343, 150]], 3, spd, '#38bdf8', 3);
            h.dots([[267, 150], [267, 95], [70, 95], [70, 166]], 5, spd, '#38bdf8', 3);
            h.cell(70, 190, 6);
            h.lamp(480, 95, b);
            h.T('المصباح', 480, 134, '#fde68a', 11);
            const N = 16, k = Math.max(1, Math.round(al * N)), ix = 470, iy = 232, R0 = 56;
            h.T('مكبّر: الجسيمات في المحلول', ix, iy - R0 - 8, '#7dd3fc', 10);
            cx.fillStyle = '#071827';
            cx.strokeStyle = '#7dd3fc';
            cx.lineWidth = 2;
            cx.beginPath();
            cx.arc(ix, iy, R0, 0, 7);
            cx.fill();
            cx.stroke();
            cx.save();
            cx.beginPath();
            cx.arc(ix, iy, R0 - 2, 0, 7);
            cx.clip();
            for (let i = 0; i < N; i++) {
                const px = ix - 38 + hs(i) * 76 + Math.sin(T0 * 1.5 + i) * 3, py = iy - 38 + hs(i + 20) * 76 + Math.cos(T0 * 1.3 + i * 2) * 3;
                if (i < k) {
                    const p1 = acid ? ['H⁺', '#f87171'] : [s == 2 ? 'Na⁺' : 'NH₄⁺', '#f87171'], p2 = acid ? [s == 0 ? 'Cl⁻' : 'A⁻', '#60a5fa'] : ['OH⁻', '#60a5fa'];
                    cx.fillStyle = p1[1];
                    cx.beginPath();
                    cx.arc(px - 6, py, 5, 0, 7);
                    cx.fill();
                    cx.fillStyle = p2[1];
                    cx.beginPath();
                    cx.arc(px + 6, py + 3, 5, 0, 7);
                    cx.fill();
                    h.T(p1[0], px - 6, py + 3, '#fff', 6);
                    h.T(p2[0], px + 6, py + 6, '#fff', 6);
                }
                else {
                    cx.fillStyle = '#94a3b8';
                    cx.beginPath();
                    cx.arc(px, py, 6.5, 0, 7);
                    cx.fill();
                    h.T(acid ? 'HA' : s == 3 ? 'NH₃' : 'MOH', px, py + 3, '#0f172a', 6);
                }
            }
            cx.restore();
            h.T(`${k * 2} أيون من ${N} وحدات مرسومة`, ix, iy + R0 + 16, '#fde68a', 10);
            h.T(`${nm} · ${c.toFixed(2)} M`, 306, bky - 34, '#bff3ff', 12);
            h.T('● أيون موجب  ● أيون سالب  ● جزيء غير متأين', W / 2, H - 2, '#94a3b8', 10);
            const cd = b > .6 ? 'جيد' : b > .1 ? 'متوسط' : 'ضعيف';
            return `${nm} ${strong ? (acid ? 'حمض قوي' : 'قاعدة قوية') + ' يتأين كليًا تقريبًا في الماء، فتكثر أيوناته (كل الوحدات في الرسم متأينة) ويضيء المصباح بقوة.' : (acid ? 'حمض ضعيف' : 'قاعدة ضعيفة') + ' يتأين جزئيًا فقط (نحو ' + (al * 100).toFixed(1) + '% عند هذا التركيز)، فتبقى معظم جسيماته جزيئات غير متأينة وعدد أيوناته قليل، فيكون المصباح خافتًا.'} عند التركيز ${c.toFixed(2)} M: ${acid ? '[H⁺]' : '[OH⁻]'} = ${x.toExponential(2)} M وpH = ${pH.toFixed(2)}، والتوصيل الكهربائي ${cd}. القوة تعتمد على نسبة التأين وليس على التركيز؛ فحمض ضعيف مركّز قد يحتوي أيونات أكثر من حمض قوي مخفف جدًا. ${acid ? 'يتفاعل Zn مع الحمض القوي أسرع منه مع الضعيف المساوي له في التركيز لأن [H⁺] أكبر.' : ''}`;
        })};
