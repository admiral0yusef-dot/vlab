window.__yqX["83c01a82b2"]=function(__e){var organicTitles=__e.organicTitles,drawBase=__e.drawBase,beaker=__e.beaker,text=__e.text;return (function(v, t) {
            const n = Math.round(v.r), names = organicTitles;
            drawBase(names[n], 'محاكاة بصرية نوعية — لا تنفّذ هذه التفاعلات دون مختبر وإشراف مختص');
            const liquid = ['#f59e0b', '#9ca3af', '#3f8f61', '#dbeafe', '#f8fafc'][n];
            beaker(245, 90, 145, 155, .58, liquid, 'أنبوب التفاعل');
            if (n === 0) {
                cx.fillStyle = '#f8fafc';
                cx.globalAlpha = Math.min(.95, v.t / 8);
                cx.fillRect(255, 140, 125, 35);
                cx.globalAlpha = 1;
                text('زوال اللون البرتقالي', 320, 298, '#fde68a', 14);
            }
            else if (n === 1) {
                cx.fillStyle = '#64748b';
                cx.beginPath();
                cx.ellipse(318, 205, 45, 18, 0, 0, Math.PI * 2);
                cx.fill();
                for (let i = 0; i < Math.min(24, v.t * 2); i++) {
                    cx.beginPath();
                    cx.arc(285 + (i * 17) % 65, 195 + (i * 7) % 25, 2, 0, Math.PI * 2);
                    cx.fillStyle = '#d1d5db';
                    cx.fill();
                }
                text('مرآة فضية / فضة مترسبة', 320, 298, '#e5e7eb', 13);
            }
            else if (n === 2) {
                cx.fillStyle = '#9a3412';
                cx.beginPath();
                cx.ellipse(320, 210, 44, 22, 0, 0, Math.PI * 2);
                cx.fill();
                text('راسب أحمر آجري عند التسخين', 320, 298, '#fdba74', 13);
            }
            else if (n === 3) {
                for (let i = 0; i < Math.min(20, v.t); i++) {
                    cx.beginPath();
                    cx.arc(275 + (i * 19) % 90, 150 + (i * 31) % 80, 3, 0, Math.PI * 2);
                    cx.strokeStyle = '#e0f2fe';
                    cx.stroke();
                }
                text('تصاعد غاز الهيدروجين', 320, 298, '#7dd3fc', 14);
            }
            else {
                for (let i = 0; i < Math.min(30, v.t * 2); i++) {
                    cx.beginPath();
                    cx.arc(270 + (i * 13) % 100, 140 + (i * 17) % 85, 2 + i % 2, 0, Math.PI * 2);
                    cx.strokeStyle = '#f8fafc';
                    cx.stroke();
                }
                text('فقاعات CO₂', 320, 298, '#e0f2fe', 14);
            }
            const explanations = ['ماء البروم البرتقالي المصفر يزول لونه عند تفاعله مع رابطة مزدوجة في مركب غير مشبع؛ ليس اختباراً عاماً لكل المركبات العضوية.', 'يعطي كاشف تولينز مع الألدهيدات نتيجة فضية. يجب ألا تُحضّر أو تُخزّن بقاياه؛ قد تتكون مركبات فضة خطرة عند الجفاف.', 'يختزل الألدهيد محلول فهلنج عند التسخين، ويتكون راسب أحمر آجري من أكسيد النحاس الأحادي.', 'يتفاعل الصوديوم مع الكحولات مطلقاً غاز الهيدروجين ومكوناً ألكوكسيد الصوديوم؛ التفاعل خطر ويتطلب احتياطات مختبرية صارمة.', 'تتفاعل كربونات الصوديوم مع الحمض الكربوكسيلي مطلقة CO₂؛ تُلاحظ فقاعات الغاز.'];
            return explanations[n] + ' هذه محاكاة تعليمية وليست وصفة لإجراء التجربة.';
        })};
