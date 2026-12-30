import sys, json, base64, glob, os, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
import tweaks
args = sys.argv[sys.argv.index('--')+1:]
R, OUT, keys = args[0], args[1], args[2:]
AV = {'ahmad':'Professions/Medical_Male_04','yousef':'Professions/Business_Male_03','chemist':'Professions/Medical_Male_03','physicist':'Professions/Medical_Female_02',
 'biologist':'Adults/Female_Adult_06','engineer':'Professions/Construction_Male_08','geologist':'Adults/Male_Adult_05',
 'explorer':'Adults/Female_Adult_06','robotics':'Adults/Male_Adult_17','enviro':'Adults/Female_Adult_07','abu':'Adults/Male_Adult_19',
 'thobe':'Adults/Male_Adult_21','m1':'Adults/Male_Adult_02','m2':'Adults/Male_Adult_08','f1':'Adults/Female_Adult_14','hj':'Adults/Female_Adult_06'}
def texfile(folder, mat):
    p = f'{folder}/Textures/{mat}_color.tga'
    if os.path.exists(p): return p
    suf = mat.split('_')[-1]
    g = glob.glob(f'{folder}/Textures/*_{suf}_color.tga')
    return g[0]
def build(key):
    folder = f'{R}/Assets/Avatars/{AV[key]}'; name = AV[key].split('/')[1]
    arm, meshes = load(f'{folder}/Export/{name}.fbx')
    W = lambda b: arm.matrix_world @ b.matrix_local
    bones = [arm.data.bones[s] for s in SRC]
    joints = [list(conv_p(W(b).translation)) for b in bones]
    bind = [conv_q(W(b)) for b in bones]
    quads = []  # material name per atlas quadrant
    tris = {}; V = []; P=[];N=[];UV=[];SI=[];SW=[];IDX=[]; key2i = {}
    for o in meshes:
        tweaks.face(key, o)
        me = o.data; mw = o.matrix_world; nm = mw.to_3x3().inverted().transposed()
        me.calc_loop_triangles(); uvl = me.uv_layers.active.data; cn = me.corner_normals
        gname = [g.name for g in o.vertex_groups]
        wcache = {}
        def weights(vi):
            if vi not in wcache:
                acc = {}
                for g in me.vertices[vi].groups:
                    b = arm.data.bones.get(gname[g.group])
                    if b is None or g.weight <= 0: continue
                    r = reduced(b); acc[r] = acc.get(r,0) + g.weight
                top = sorted(acc.items(), key=lambda x: -x[1])[:4] or [(5,1.0)]
                s = sum(w for _,w in top)
                q = [int(round(w/s*255)) for _,w in top]; q[0] += 255 - sum(q)
                wcache[vi] = ([b for b,_ in top] + [0]*(4-len(top)), q + [0]*(4-len(q)))
            return wcache[vi]
        for lt in me.loop_triangles:
            mat = me.materials[lt.material_index].name
            if tweaks.skip(key, mat): continue
            if mat not in quads:
                if mat.endswith('_head'): slot = 0
                elif mat.endswith('_body'): slot = 1
                else: slot = 2 if not any(m and not m.endswith(('_head','_body')) for m in quads) else 3
                while len(quads) <= slot: quads.append(None)
                quads[slot] = mat
            q = quads.index(mat)
            uvs = [uvl[li].uv.copy() for li in lt.loops]
            # keep each triangle inside one tile
            ox = np.floor(min(u.x for u in uvs)+1e-5); oy = np.floor(min(u.y for u in uvs)+1e-5)
            uvs = [(min(1,max(0,u.x-ox)), min(1,max(0,u.y-oy))) for u in uvs]
            tris.setdefault(mat, []).append(uvs)
            tri = []
            for (li,vi,(u,v)) in zip(lt.loops, lt.vertices, uvs):
                n = (nm @ Vector(cn[li].vector)).normalized()
                k = (o.name, vi, q, round(u,4), round(v,4), round(n.x,1), round(n.y,1), round(n.z,1))
                if k not in key2i:
                    p = conv_p(mw @ me.vertices[vi].co); n3 = conv_p(n)
                    si, sw = weights(vi)
                    key2i[k] = len(P); P.append(tuple(p)); N.append(tuple(n3)); SI.append(si); SW.append(sw)
                    UV.append(((q % 2)*0.5 + u*0.5, (1 - q//2)*0.5 + v*0.5))
                tri.append(key2i[k])
            IDX.extend(tri)
            tweaks.GEO.setdefault((key, mat), []).append(([UV_ for UV_ in uvs], [P[t] for t in tri]))
    # texture atlas
    S = 2048 if key in ('yousef', 'ahmad') else 1024; H = S//2
    atlas = Image.new('RGBA', (S,S), (0,0,0,0))
    for q, mat in enumerate(quads):
        if not mat: continue
        im = Image.open(texfile(folder, mat)).convert('RGBA')
        im = tweaks.texture(key, mat, im, R)
        im = im.resize((H,H), Image.LANCZOS)
        mask = Image.new('L', (H,H), 0); d = ImageDraw.Draw(mask)
        for t in tris[mat]: d.polygon([(u*(H-1), (1-v)*(H-1)) for u,v in t], fill=255, outline=255)
        a = np.array(im); m = np.array(mask) > 0
        idx = ndimage.distance_transform_edt(~m, return_distances=False, return_indices=True)
        rgb = a[...,:3][idx[0], idx[1]]
        alpha = a[...,3] if mat.endswith('_opacity') else np.full((H,H), 255, np.uint8)
        atlas.paste(Image.fromarray(np.dstack([rgb, alpha])), ((q%2)*H, (q//2)*H))
    if key == 'ahmad': tweaks.beard_shells(P, N, UV, SI, SW, IDX, atlas)
    atlas.save(f'{OUT}/{key}.webp', quality=86, method=6, alpha_quality=100, exact=True)
    P = np.array(P); n = len(P); assert n < 65536
    def pad(b): return b + b'\0'*((4-len(b)%4)%4)
    data = (pad(np.round(P*10000).astype(np.int16).tobytes()) + pad(np.clip(np.round(np.array(N)*127),-127,127).astype(np.int8).tobytes())
            + pad(np.round(np.array(UV)*65535).astype(np.uint16).tobytes()) + pad(np.array(SI, np.uint8).tobytes()) + pad(np.array(SW, np.uint8).tobytes())
            + pad(np.array(IDX, np.uint16).tobytes()))
    obj = {'g': 'f' if 'Female' in name else 'm', 'h': round(float(P[:,1].max()),3), 'n': n, 'i': len(IDX),
           'j': [[round(c,4) for c in j] for j in joints], 'b': [[round(c,5) for c in (q.x,q.y,q.z,q.w)] for q in bind],
           'd': base64.b64encode(data).decode()}
    open(f'{OUT}/{key}.js','w').write('export default ' + json.dumps(obj, separators=(',',':')) + ';\n')
    print('OK', key, 'verts', n, 'tris', len(IDX)//3, 'h', obj['h'], 'mats', quads, 'kb', os.path.getsize(f'{OUT}/{key}.js')//1024, os.path.getsize(f'{OUT}/{key}.webp')//1024, flush=True)
for k in (keys or AV): build(k)
