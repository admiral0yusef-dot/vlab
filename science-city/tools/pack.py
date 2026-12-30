# يفصل بيانات الخريطة عن amman.js إلى ملف ثنائي مضغوط data/amman.vgz (نصف حجم التنزيل تقريباً).
# يُشغَّل بعد bake.py أو extend.py:  python3 -I tools/pack.py
import base64, gzip, hashlib, json, os, sys
import numpy as np
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else root + '/js/amman.js'
s = open(src, encoding='utf8').read()
if "export const DATA='" not in s: sys.exit('amman.js is already packed')
meta = json.loads(s[s.index('META=') + 5:s.index(';\nexport const DATA=')])
raw = base64.b64decode(s[s.index("DATA='") + 6:s.rindex("'")])
# [عرض العنصر بالبايت، عدد الأعمدة، فرق؟] لكل قسم: فرق بين السطور المتتالية ثم ترتيب البايتات عمودياً
ENC = [[2, 1, 1], [1, 1, 0], [2, 4, 1], [1, 1, 0], [1, 4, 1], [1, 1, 0], [2, 4, 1], [2, 2, 0], [2, 2, 0], [1, 1, 0]]
assert len(ENC) == len(meta['sec'])
out = bytearray(raw)
for (o, l), (w, st, d) in zip(meta['sec'], ENC):
    if (w, st, d) == (1, 1, 0): continue
    assert l % (w * st) == 0
    a = np.frombuffer(raw[o:o + l], f'<u{w}').reshape(-1, st)
    if d: a = np.diff(a, axis=0, prepend=np.zeros((1, st), a.dtype))
    out[o:o + l] = a.T.copy().view(np.uint8).reshape(-1, w).T.tobytes()
z = gzip.compress(bytes(out), 9, mtime=0)
os.makedirs(root + '/data', exist_ok=True)
open(root + '/data/amman.vgz', 'wb').write(z)
h = hashlib.sha1(z).hexdigest()[:10]
head = s[:s.index('export const META=')]
js = (head + "export const META=" + json.dumps(meta, ensure_ascii=False, separators=(',', ':')) + ";\n"
      + "import { loadMap } from './mapload.js';\n"
      + f"export const DATA = await loadMap('../data/amman.vgz?v={h}', {len(z)}, {len(raw)}, META.sec, {json.dumps(ENC, separators=(',', ':'))});\n")
open(root + '/js/amman.js', 'w', encoding='utf8').write(js)
print('raw', len(raw), 'gz', len(z), 'hash', h)
