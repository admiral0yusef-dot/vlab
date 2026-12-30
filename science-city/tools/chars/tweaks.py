# per-character adjustments on top of the Rocketbox source
import glob, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
def skip(key, mat):
    if key == 'ahmad' and 'protection' in mat: return True
    return mat.endswith('_stetoskop') and key in ('chemist', 'physicist')

# relaxed eyes and a light smile: small offsets (metres, Blender Z-up) on facial-bone weights
FACE = {'Bip01 LEyeBlinkTop': (0, 0, -0.0024), 'Bip01 REyeBlinkTop': (0, 0, -0.0024),
        'Bip01 LEyeBlinkBottom': (0, 0, 0.0007), 'Bip01 REyeBlinkBottom': (0, 0, 0.0007),
        'Bip01 LMouthCorner': (0.0018, 0, 0.0046), 'Bip01 RMouthCorner': (-0.0018, 0, 0.0046),
        'Bip01 LCheek': (0, -0.0008, 0.0024), 'Bip01 RCheek': (0, -0.0008, 0.0024)}
# ابتسامة واضحة للممرض أحمد (يرحّب بالزوار)
SMILE = dict(FACE, **{'Bip01 LMouthCorner': (0.0055, 0, 0.0100), 'Bip01 RMouthCorner': (-0.0055, 0, 0.0100),
                      'Bip01 LCheek': (0, -0.0018, 0.0058), 'Bip01 RCheek': (0, -0.0018, 0.0058)})
def face(key, o):
    names = [g.name for g in o.vertex_groups]; m = o.matrix_world.to_3x3().inverted()
    from mathutils import Vector
    for v in o.data.vertices:
        d = Vector((0, 0, 0))
        for g in v.groups:
            off = (SMILE if key == 'ahmad' else FACE).get(names[g.group])
            if off: d += Vector(off) * g.weight
        if d.length > 0: v.co += m @ d

def _arr(im): return np.asarray(im.convert('RGB'), np.float32)
def _lum(a): return a[..., 0]*0.3 + a[..., 1]*0.59 + a[..., 2]*0.11
def _poly(pts, size, blur):
    k = size / 512; m = Image.new('L', (size, size), 0); ImageDraw.Draw(m).polygon([(x*k, y*k) for x, y in pts], fill=255)
    return np.asarray(m.filter(ImageFilter.GaussianBlur(blur*k)), np.float32) / 255
def _head(R, av): return Image.open(glob.glob(f'{R}/Assets/Avatars/{av}/Textures/*_head_color.tga')[0])
def _tint(a, mask, mul): return a * (1 - mask[..., None]) + np.clip(a * np.array(mul, np.float32), 0, 255) * mask[..., None]

def _yousef_head(a, R):
    S = a.shape[0]; k = S / 512
    y, x = np.mgrid[0:S, 0:S].astype(np.float32) / k
    L = _lum(a)
    face = _poly([(170,112),(230,92),(282,92),(342,112),(352,170),(340,240),(256,300),(172,240),(160,170)], S, 3)
    # hair on the scalp (outside the face) -> dark brown
    hair = np.clip((92 - L) / 40, 0, 1) * (1 - face) * (y < 330)
    a = _tint(a, hair, (1.45, 1.13, 0.92))
    # short beard and fuller brows, taken from a bearded head with the same texture layout
    donor = _arr(_head(R, 'Adults/Male_Adult_19').resize((S, S), Image.LANCZOS)); dl = _lum(donor)
    hairc = np.clip(donor * np.array((1.22, 1.02, 0.86), np.float32), 0, 255)
    beard = _poly([(159,146),(171,150),(178,184),(194,203),(214,197),(232,187),(256,183),(280,187),(298,197),(318,203),(334,184),(341,150),(353,146),(355,196),(343,232),(318,256),(286,268),(256,270),(226,268),(194,256),(169,232),(157,196)], S, 4)
    lips = np.clip(1.25 - (((x - 256) / 26.0)**2 + ((y - 208) / 9.5)**2), 0, 1)
    al = beard * (1 - np.clip(lips * 2.2, 0, 1)) * np.clip((108 - dl) / 52, 0, 1)
    al *= np.clip((272 - y) / 18, 0, 1)
    side = np.clip((np.abs(x - 256) - 72) / 20, 0, 1) * np.clip((215 - y) / 30, 0, 1)   # thinner, softer sideburns
    al *= 1 - 0.55 * side
    a = _tint(a, beard * (1 - np.clip(lips * 2, 0, 1)) * 0.55, (0.84, 0.82, 0.8))      # stubble shadow
    a = a * (1 - al[..., None] * 0.93) + hairc * (al[..., None] * 0.93)
    brows = np.maximum(_poly([(196,134),(204,123),(222,118),(246,124),(249,135),(224,129)], S, 2), _poly([(316,134),(308,123),(290,118),(266,124),(263,135),(288,129)], S, 2))
    bl = brows * np.clip((100 - dl) / 45, 0, 1)
    a = a * (1 - bl[..., None] * 0.62) + hairc * (bl[..., None] * 0.62)
    # warm, lightly tanned skin
    skin = np.clip((L - 95) / 40, 0, 1) * (y < 330)
    a = _tint(a, skin * 0.9, (0.985, 0.94, 0.885))
    # brown eyes
    ex, ey = x*4, y*4
    r = np.sqrt((ex - 540)**2 + (ey - 1910)**2)
    iris = np.clip((34 - r) / 3, 0, 1) * np.clip((L - 22) / 12, 0, 1) * np.clip((205 - L) / 20, 0, 1)
    brown = np.clip(np.array((112, 66, 36), np.float32) * (L / 88.0)[..., None], 0, 255)
    a = a * (1 - iris[..., None]) + brown * iris[..., None]
    return a

def _recolor_cloth(a, mask, colour, ref):
    L = _lum(a)
    tinted = np.clip(np.array(colour, np.float32) * (L / ref)[..., None], 0, 255)
    return a * (1 - mask[..., None]) + tinted * mask[..., None]
def _white_cloth(a):
    mx, mn = a.max(axis=2), a.min(axis=2)
    return np.clip((34 - (mx - mn)) / 10, 0, 1) * np.clip((_lum(a) - 105) / 30, 0, 1)
HIJAB = {'biologist': (20, 128, 140), 'explorer': (138, 45, 52), 'hj': (38, 58, 96)}
DRESS = {'explorer': (170, 146, 108), 'hj': (78, 80, 88)}

def _dress(a, colour):
    r, g, b = a[..., 0], a[..., 1], a[..., 2] + 1
    m = ((g > b * 1.28) & (r < g * 1.28) & (r > g * 0.92) & (_lum(a) > 24)).astype(np.float32)
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0)), np.float32) / 255
    return _recolor_cloth(a, m, colour, 100.0)

def _badge(im, box):
    # replace the hospital card of the source avatar with a VLab card (box in 512-space: left, top, photo left, bottom)
    k = im.width / 512; x0, y0, x1, y1 = [v * k for v in box]
    d = ImageDraw.Draw(im)
    d.rectangle([x0, y0, x1, y1], fill=(15, 122, 134))
    def font(sz):
        return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(sz))
    w = x1 - x0; h = y1 - y0
    d.text((x0 + w / 2, y0 + h * 0.38), 'VLab', font=font(h * 0.42), fill=(255, 255, 255), anchor='mm')
    d.text((x0 + w / 2, y0 + h * 0.76), 'JORDAN', font=font(h * 0.2), fill=(255, 214, 102), anchor='mm')
    return im
BADGE = {'physicist': (291, 7.5, 308, 22.5), 'chemist': (349.5, 493.5, 366, 508.5)}

def _nologo(im, box, slope):
    # covers a small brand-like mark on a striped jacket with the fabric just left of it (box as fractions of the texture)
    a = np.array(im.convert('RGBA')); H, W = a.shape[:2]
    x0, y0, x1, y1 = int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)
    xs = x0 - 3; src = a.copy()
    for x in range(x0, x1):
        d = int(round(slope * (x - xs)))
        a[y0:y1, x] = src[y0 + d:y1 + d, xs - (x - x0) % 3]
    return Image.fromarray(a)

# الممرض أحمد القاق (شركة الوردة البيضاء): وجهه من صورة أرسلها الأستاذ (مسارها في AHMAD_PHOTO)، تُلفّ على قالب الرأس بنقاط متقابلة
# (إحداثيات النقاط في قصاصة 1024×1024 من الخامة ومن الصورة)
GEO = {}   # (key, mat) -> مثلثات (uv, xyz) يملؤها build.py
def _posmap(tris, S):
    pm = np.full((S, S, 3), np.nan, np.float32)
    for uv, xyz in tris:
        q = np.array([(u*(S-1), (1-v)*(S-1)) for u, v in uv], np.float64); xyz = np.array(xyz)
        x0, y0 = np.floor(q.min(0)).astype(int); x1, y1 = np.ceil(q.max(0)).astype(int)
        T = np.array([q[0]-q[2], q[1]-q[2]]).T
        if abs(np.linalg.det(T)) < 1e-9: continue
        yy, xx = np.mgrid[y0:y1+1, x0:x1+1]; l = np.linalg.solve(T, np.stack([xx.ravel()-q[2,0], yy.ravel()-q[2,1]]))
        bc = np.vstack([l, 1 - l.sum(0)]); ok = (bc >= -0.02).all(0)
        pm[yy.ravel()[ok], xx.ravel()[ok]] = (bc[:, ok].T @ xyz)
    return pm
_AH = [(285,265,310,355),(370,245,380,345),(440,260,455,380),(585,260,590,420),(655,245,655,430),(730,265,730,470),
 (318,325,325,440),(440,325,432,465),(378,300,382,425),(378,345,375,478),(586,325,578,510),(712,325,682,535),(648,300,633,495),(648,345,625,548),
 (512,300,505,450),(512,440,478,590),(455,465,420,628),(568,465,528,650),(512,480,473,655),
 (405,572,350,742),(620,572,530,765),(512,545,442,728),(512,570,440,780),(512,610,436,830),(512,720,428,915),
 (230,560,255,598),(800,560,698,622),(300,680,235,790),(725,680,665,800),(190,420,265,432),(840,420,742,492),
 (215,280,292,310),(820,280,735,345),(300,150,335,185),(512,110,500,140),(725,150,672,218),(400,790,310,985),(624,790,590,995),(512,830,445,1015)]
def _ahmad_head(a):
    import os
    from scipy.spatial import Delaunay
    from scipy import ndimage
    from PIL import ImageOps
    S = a.shape[0]; k = S / 1024
    ph = ImageOps.exif_transpose(Image.open(os.environ['AHMAD_PHOTO'])).convert('RGB').crop((200, 580, 500, 880)).resize((1024, 1024), Image.LANCZOS)
    ph = np.asarray(ph, np.float32)
    T = np.array([(p[0]/2 + 256, p[1]/2 + 128) for p in _AH]) * k; P = np.array([(p[2], p[3]) for p in _AH], np.float32)
    tri = Delaunay(T); y, x = np.mgrid[0:S, 0:S]; pts = np.stack([x.ravel(), y.ravel()], 1).astype(np.float64)
    sim = tri.find_simplex(pts); inside = sim >= 0
    X = tri.transform[sim[inside], :2]; r = pts[inside] - tri.transform[sim[inside], 2]; bc = np.einsum('ijk,ik->ij', X, r)
    bc = np.c_[bc, 1 - bc.sum(1)]; src = np.einsum('ijk,ij->ik', P[tri.simplices[sim[inside]]], bc)
    w = a.copy().reshape(-1, 3); idx = np.where(inside)[0]
    for c in range(3): w[idx, c] = ndimage.map_coordinates(ph[..., c], [src[:, 1], src[:, 0]], order=1, mode='nearest')
    w = w.reshape(a.shape)
    w[:, S//2:] = w[:, :S//2][:, ::-1]   # النصف الأيسر أوضح بالصورة فيُعكس على الأيمن
    def crop(pts): return [((p[0]/2 + 256)/2, (p[1]/2 + 128)/2) for p in pts]   # إلى فضاء 512
    face = _poly(crop([(330,110),(512,85),(700,110),(805,260),(835,430),(775,600),(725,700),(640,800),(512,840),(384,800),(295,700),(245,600),(192,430),(218,260)]), S, 18)
    eyes = np.maximum(_poly(crop([(300,325),(330,295),(400,288),(455,322),(410,358),(340,355)]), S, 3), _poly(crop([(570,322),(625,288),(695,295),(728,325),(688,355),(615,358)]), S, 3))
    skin_ref = a[int(380*k):int(420*k), int(420*k):int(600*k)].reshape(-1, 3).mean(0)
    fore = ph[240:310, 420:620].reshape(-1, 3).mean(0) * np.array((0.95, 0.90, 0.86), np.float32)   # سمرة البشرة كما بالصورة
    base = np.where(((_lum(a) > 100))[..., None], a * (fore / skin_ref), a)   # بشرة القالب بلون الصورة
    # الصلعة: أعلى الرأس جلد، والشعر على الجانبين قصير وأخف
    yy, xx = y / k, x / k
    dark = np.clip((105 - _lum(a)) / 40, 0, 1) * (yy < 520) * (xx > 0)
    top = _poly([(175,0),(337,0),(352,70),(345,110),(315,150),(200,150),(170,105),(160,60)], S, 14)
    top = np.maximum(top, _poly([(190,0),(322,0),(330,120),(182,120)], S, 8))
    eyeisle = (xx < 420) & (yy > 720)
    skinfill = np.clip(fore * (0.96 + 0.08*ndimage.gaussian_filter(np.random.RandomState(3).rand(S, S), 1.2*k))[..., None], 0, 255)
    base = base * (1 - (top * ~eyeisle)[..., None]) + skinfill * (top * ~eyeisle)[..., None]
    thin = dark * (1 - top) * 0.3 * ~eyeisle
    base = base * (1 - thin[..., None]) + skinfill * 0.75 * thin[..., None]
    # مطابقة لون الوجه الملفوف بلون بشرة القالب (الإضاءة المنخفضة التردد) حتى لا تظهر حدود اللصق
    def low(img):
        m = ((_lum(img) > 95) & (yy < 520)).astype(np.float32); d = ndimage.gaussian_filter(m, 22*k)[..., None] + 1e-3
        return np.stack([ndimage.gaussian_filter(img[..., c]*m, 22*k) for c in range(3)], -1) / d
    w = np.clip(w * np.clip((low(base) + 8) / (low(w) + 8), 0.72, 1.38), 0, 255)
    mouth = _poly(crop([(400,565),(465,535),(512,545),(560,535),(625,568),(575,612),(512,625),(450,612)]), S, 4)
    al = (face * (1 - eyes) * (1 - mouth))[..., None] * inside.reshape(S, S)[..., None]
    out = base * (1 - al) + w * al
    # توحيد لون البشرة حتى لا يظهر أي حد بين الجبهة والوجه
    skinm = ((_lum(out) > 95) & (yy < 470) & (eyes < 0.3) & (mouth < 0.3)).astype(np.float32)
    den = ndimage.gaussian_filter(skinm, 13*k)[..., None] + 1e-3
    lf = np.stack([ndimage.gaussian_filter(out[..., c]*skinm, 13*k) for c in range(3)], -1) / den
    out = np.clip(out + (fore*0.99 - lf) * (0.65 * ndimage.gaussian_filter(skinm, 2*k))[..., None], 0, 255)
    # الشعر يُرسم حسب موقع النقطة على الرأس ثلاثي الأبعاد: خط جبهة متراجع، وشعر قصير على القمة والجوانب والخلف
    pm = _posmap(GEO[('ahmad', 'm162_head')], S); ok = ~np.isnan(pm[..., 0])
    X, Y, Z = (np.nan_to_num(pm[..., c]) for c in range(3))
    top_y = Y[ok].max(); cap = ok & (Y > top_y - 0.09); cx, cz = X[cap].mean(), Z[cap].mean()
    th = np.degrees(np.abs(np.arctan2(X - cx, Z - cz)))
    line = top_y - np.interp(th, [0, 14, 34, 52, 70, 95, 130, 180], [0.044, 0.045, 0.030, 0.050, 0.095, 0.140, 0.185, 0.200])
    grain = ndimage.gaussian_filter(np.random.RandomState(11).rand(S, S), 0.55*k); grain = (grain - grain.mean()) / (grain.std() + 1e-6)
    hair = np.clip((Y - line) / 0.010 + grain*0.25, 0, 1) * ok * ((th > 62) | (Y > top_y - 0.075))
    dens = np.interp(th, [0, 40, 80, 180], [0.86, 0.84, 0.92, 0.94])
    dk = np.clip(np.array((40, 31, 26), np.float32) + grain[..., None]*11, 0, 255)
    # ما فوق خط الشعر جلد نظيف (يزيل بقايا شعر القالب الطويل)
    bare = ok & (Y > top_y - 0.17) & (Y <= line) & (th < 75) & (_lum(out) < 105) & (yy < 110)
    out = np.where(bare[..., None], skinfill * 0.97, out)
    ca = (hair * np.clip(dens + grain*0.07, 0, 1))[..., None]
    out = out * (1 - ca) + dk * ca
    side = np.clip((105 - _lum(out)) / 40, 0, 1) * (yy < 300) * ((xx < 175) | (xx > 337)) * ~eyeisle
    out = out * (1 - 0.25*side[..., None])
    burn = np.maximum(_poly(crop([(160,300),(205,310),(225,480),(250,600),(200,620),(165,470)]), S, 6), _poly(crop([(864,300),(819,310),(799,480),(774,600),(824,620),(859,470)]), S, 6))
    ba = (burn * np.clip(0.8 + grain*0.15, 0, 1))[..., None]
    out = out * (1 - ba) + dk * ba
    old = np.clip((125 - _lum(out)) / 40, 0, 1) * ok * ((th > 55) & (Y > top_y - 0.215)) * (1 - hair)   # بقايا شعر القالب البني تصير بلون شعره
    out = out * (1 - 0.6*old[..., None]) + np.array((36, 28, 24), np.float32) * 0.6*old[..., None]
    # حواجب أوضح
    brows = np.maximum(_poly(crop([(292,268),(340,238),(420,240),(462,262),(455,278),(400,260),(340,260)]), S, 4), _poly(crop([(562,262),(605,240),(690,238),(735,268),(690,262),(625,260),(570,278)]), S, 4))
    out = out * (1 - 0.8*brows[..., None]) + np.array((38, 27, 22), np.float32) * 0.8*brows[..., None]
    # اللحية الكاملة: سوداء كثيفة على الخدين السفليين والذقن وأعلى الرقبة
    noise = ndimage.gaussian_filter(np.random.RandomState(7).rand(S, S), 0.9*k); noise = (noise - noise.mean()) / (noise.std() + 1e-6)
    beard = _poly(crop([(205,470),(285,565),(385,612),(445,605),(512,600),(579,605),(639,612),(739,565),(820,470),(830,620),(770,760),(680,860),(512,930),(345,860),(255,760),(195,620)]), S, 6)
    mous = _poly(crop([(384,548),(430,530),(478,514),(512,524),(546,514),(594,530),(640,548),(596,558),(554,555),(512,561),(470,555),(428,558)]), S, 2)
    beard = np.maximum(beard, mous)
    xm, ym = xx/2, yy/2   # وحدات 512 (xx وyy هنا بوحدات 1024)
    lips = np.clip(1.3 - (((xm - 256) / 27.0)**2 + ((ym - 208) / 8.0)**2), 0, 1) * (np.abs(xm - 256) < 40)
    hairc = np.clip(np.array((34, 27, 24), np.float32) + noise[..., None] * 9, 0, 255)
    bl = (beard * (1 - np.clip(lips*2.2, 0, 1)) * np.clip(0.93 + noise*0.05, 0, 1))[..., None]
    lipm = np.clip((((xm - 256) / 29.0)**2 + ((ym - 208) / 8.5)**2 - 0.8) * 2.5, 0, 1)   # الفم المبتسم يبقى ظاهراً
    GEO['beard'] = np.clip(np.maximum(np.maximum(bl[..., 0], burn*0.85), mous), 0, 1) * lipm
    out = out * (1 - bl) + hairc * bl
    # أسنان ظاهرة بين الشفتين وزاويتا الفم مرفوعتان
    u = (xm - 256) / 23.0; w_ = np.clip(1 - u*u, 0, 1); line = 208.5 - 5.0*u*u
    teeth = np.clip((ym - (line - 2.4*w_)) / 0.8, 0, 1) * np.clip(((line + 3.8*w_) - ym) / 0.8, 0, 1) * (np.abs(u) < 0.96)
    edge = np.maximum(np.exp(-((ym - (line - 2.9*w_)) / 0.9)**2), np.exp(-((ym - (line + 4.4*w_)) / 1.0)**2)) * (np.abs(u) < 1.12)
    out = out * (1 - 0.55*edge[..., None]) + np.array((95, 45, 40), np.float32) * 0.55*edge[..., None]
    gap = 1 - 0.16*(np.abs(((xm - 256) % 6.2) - 3.1) > 2.7)
    tc = np.clip(np.array((236, 229, 214), np.float32) * (gap * (1 - 0.25*np.clip(u*u, 0, 1)))[..., None], 0, 255)
    return out * (1 - teeth[..., None]) + tc * teeth[..., None]

# لحية مجسّمة: طبقات فوق جلد الوجه داخل قناع اللحية، كل طبقة أبعد وأخف شعراً، وتنزل تحت الذقن
def beard_shells(P, N, UV, SI, SW, IDX, atlas):
    from scipy import ndimage
    S = atlas.size[0]; H = S // 2; mask = GEO['beard']; M = mask.shape[0]
    def at(u, v): return mask[int(np.clip((1 - v) * (M - 1), 0, M - 1)), int(np.clip(u * (M - 1), 0, M - 1))]
    head = lambda i: UV[i][0] <= 0.5 and UV[i][1] >= 0.5
    tris = []
    for t in range(0, len(IDX), 3):
        a, b, c = IDX[t:t+3]
        if not (head(a) and head(b) and head(c)): continue
        uv = np.array([(UV[i][0]*2, (UV[i][1]-0.5)*2) for i in (a, b, c)])
        if max(at(*(uv.T @ w)) for w in ((1,0,0),(0,1,0),(0,0,1),(1/3,1/3,1/3),(.5,.5,0),(0,.5,.5),(.5,0,.5))) > 0.3: tris.append((a, b, c))
    used = sorted({i for t in tris for i in t})
    Y = np.array([P[i][1] for i in used]); ylo, yhi = Y.min(), Y.max()
    rng = np.random.RandomState(23)
    grain = ndimage.gaussian_filter(rng.rand(H, H), 1.1); grain = (grain - grain.mean()) / grain.std()
    soft = np.asarray(Image.fromarray((np.clip(mask, 0, 1)*255).astype(np.uint8)).resize((H, H), Image.LANCZOS), np.float32) / 255
    tone = ndimage.gaussian_filter(rng.rand(H, H), (3.0, 0.8)); tone = (tone - tone.mean()) / tone.std()
    col = np.clip(np.array((30, 23, 20), np.float32) + tone[..., None]*8, 0, 255)
    for q, thr in ((2, -0.55), (3, 0.35)):
        al = ((grain > thr - 0.35 + (1 - soft)*2.0) & (soft > 0.3)).astype(np.float32) * 255
        atlas.paste(Image.fromarray(np.dstack([col, al]).astype(np.uint8), 'RGBA'), ((q % 2)*H, (q // 2)*H))
    LAYERS = [(0.16, 2), (0.34, 2), (0.52, 2), (0.70, 3), (0.86, 3), (1.0, 3)]
    for f, q in LAYERS:
        new = {}
        for i in used:
            p = np.array(P[i], float); n = np.array(N[i], float)
            low = np.clip((ylo + 0.55*(yhi - ylo) - p[1]) / (0.55*(yhi - ylo)), 0, 1)   # 0 عند الخدين، 1 أسفل الذقن
            front = np.clip(n[2], 0, 1)
            thick = 0.006 + 0.014*low
            off = n*thick*f + np.array((0, -1.0, 0.25))*(0.022*low**1.5*(0.35 + 0.65*front))*f
            u, v = UV[i][0]*2, (UV[i][1]-0.5)*2
            new[i] = len(P); P.append(tuple(p + off)); N.append(N[i]); SI.append(SI[i]); SW.append(SW[i])
            UV.append(((q % 2)*0.5 + u*0.5, (1 - q//2)*0.5 + v*0.5))
        for t in tris: IDX.extend(new[i] for i in t)
    print('beard tris', len(tris), 'x', len(LAYERS))

def texture(key, mat, im, R):
    if key == 'ahmad':
        al = im.split()[3] if im.mode == 'RGBA' else None
        a = _arr(im)
        if mat.endswith('_head'): a = _ahmad_head(a)
        elif mat.endswith('_body'):
            r, g, b = a[..., 0], a[..., 1], a[..., 2]
            m = ((g > r * 1.45) & (g > b * 0.95)).astype(np.float32)
            m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0)), np.float32) / 255
            a = _recolor_cloth(a, m, (31, 42, 68), 82.0)
        out = Image.fromarray(a.clip(0, 255).astype(np.uint8)).convert('RGBA')
        if al is not None: out.putalpha(al)
        return out
    if key == 'robotics' and mat.endswith('_body'):
        return _nologo(im, (0.515, 0.486, 0.572, 0.528), 0.3)
    if key in BADGE and mat.endswith('_body'):
        return _badge(im.convert('RGBA'), BADGE[key])
    if key in DRESS and mat.endswith('_body'):
        al = im.split()[3] if im.mode == 'RGBA' else None
        out = Image.fromarray(_dress(_arr(im), DRESS[key]).astype(np.uint8)).convert('RGBA')
        if al is not None: out.putalpha(al)
        return out
    if key == 'yousef':
        al = im.split()[3] if im.mode == 'RGBA' else None
        a = _arr(im)
        if mat.endswith('_head'): a = _yousef_head(a, R)
        elif mat.endswith('_opacity'): a = np.clip(a * np.array((1.45, 1.13, 0.92), np.float32), 0, 255)
        elif mat.endswith('_body'):
            skin = ((a[..., 0] > 110) & (a[..., 0] > a[..., 2] * 1.25) & (a[..., 1] > a[..., 2])).astype(np.float32)
            a = _tint(a, skin, (0.985, 0.94, 0.885))
        out = Image.fromarray(a.astype(np.uint8)).convert('RGBA')
        if al is not None: out.putalpha(al)
        return out
    if key in HIJAB and mat.endswith('_opacity'):
        al = np.asarray(im.convert('RGBA').split()[3], np.float32)
        a = _arr(im); Ht, Wt = a.shape[:2]; y, x = np.mgrid[0:Ht, 0:Wt].astype(np.float32)
        x, y = x * (512 / Wt), y * (512 / Ht)
        fringe = 1 - ((x > 330) & (y < 232)).astype(np.float32)      # the rest is eyelashes and brows
        col = np.array(HIJAB[key], np.float32) * np.clip(_lum(a) / 215.0, 0.8, 1.12)[..., None]
        col = np.where((al < 140)[..., None], np.array(HIJAB[key], np.float32), col)
        a = a * (1 - fringe[..., None]) + np.clip(col, 0, 255) * fringe[..., None]
        out = Image.fromarray(a.astype(np.uint8)).convert('RGBA'); out.putalpha(Image.fromarray(al.astype(np.uint8)))
        return out
    if key in HIJAB and not mat.endswith('_body'):
        al = im.split()[3] if im.mode == 'RGBA' else None
        a = _arr(im); m = _white_cloth(a)
        if mat.endswith('_head'):   # keep the eyeball island (bottom-left) untouched
            S = a.shape[0]; y, x = np.mgrid[0:S, 0:S] / (S / 512)
            m = m * (1 - ((x > 90) & (x < 190) & (y > 420)).astype(np.float32))
        a = _recolor_cloth(a, m, HIJAB[key], 215.0)
        out = Image.fromarray(a.astype(np.uint8)).convert('RGBA')
        if al is not None: out.putalpha(al)
        return out
    return im
