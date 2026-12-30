# يختم رقم النسخة على ملفات الجافاسكربت في index.html حتى لا يخلط المتصفح ملفاً قديماً من الذاكرة بملف جديد
# الاستعمال: python3 -I tools/stamp.py BUILD
import glob, json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
v = sys.argv[1]
imports = {f'./js/{n}': f'./js/{n}?v={v}' for n in sorted(os.path.basename(f) for f in glob.glob(root + '/js/*.js'))}
block = ('<!--mods--><script type="importmap">' + json.dumps({'imports': imports}, separators=(',', ':')) + '</script>\n'
         + f'<script type="module" src="js/main.js?v={v}"></script><!--/mods-->')
p = root + '/index.html'
s = open(p, encoding='utf8').read()
s, n = re.subn(r'<!--mods-->.*?<!--/mods-->', lambda m: block, s, flags=re.S)
assert n == 1
open(p, 'w', encoding='utf8').write(s)
print('stamped', v, len(imports))
