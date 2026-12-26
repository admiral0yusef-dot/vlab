window.__yqX["40238deb23"]=function(__e){return (function(v, t) {
            const por = [25, 35, 45, 50][v.k], sp = [8, 4, 1.2, .15][v.k], nm = ['حصى', 'رمل', 'طمي', 'طين'][v.k], lv = Math.max(0, 1 - (t % 12) * sp / 10);
            cx.fillStyle = ['#a8a29e', '#fbbf24', '#a16207', '#7c2d12'][v.k];
            cx.fillRect(230, 120, 180, 170);
            cx.fillStyle = '#38bdf8';
            cx.fillRect(230, 50 + (1 - lv) * 70, 180, 70 * lv + 1);
            return `${nm}: المسامية ≈ ${por}٪ · النفاذية ${v.k < 2 ? 'عالية' : v.k == 2 ? 'متوسطة' : 'ضعيفة جداً'} (الطين مسامي لكنه ضعيف النفاذية)`;
        })};
