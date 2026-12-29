# يوسّع خريطة اللعبة جنوباً وشمالاً دون إعادة توليد القديم: يقرأ amman.js الأصلي ويُلحق به الجديد
# الاستعمال (من مجلد البيانات المنزّلة): python3 -I extend.py amman_base.js out_amman.js
import json,glob,math,base64,re,heapq,sys,collections
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
from shapely.geometry import Polygon,LineString,Point,box
from shapely import STRtree
rng=np.random.default_rng(11)
KX,KZ=47244.,55450.
def geo(la,lo): return ((lo-35.91)*KX,-(la-31.98)*KZ)
src=open(sys.argv[1]).read()
meta=json.loads(src[src.index('META=')+5:src.index(';\nexport const DATA=')])
raw=base64.b64decode(src[src.index("DATA='")+6:src.rindex("'")])
def sec(i,t): o,l=meta['sec'][i]; return np.frombuffer(raw[o:o+l],t)
STEP=meta['step'];NX=meta['nx'];NZ0=meta['nz'];x0=meta['x0'];z00=meta['z0'];QQ=meta['q']
assert not meta.get('wide')
x1=x0+(NX-1)*STEP; z01=z00+(NZ0-1)*STEP
H0=sec(0,'<u2').reshape(NZ0,NX).astype(np.int64); G0=sec(1,'u1').reshape(NZ0,NX)
# ---- الحدود الجديدة
TOP,BOT=32.215,31.695
add_n=math.ceil((z00-geo(TOP,0)[1])/STEP/11)*11
z0=round(z00-add_n*STEP,2); NZ=int((geo(BOT,0)[1]-z0)/STEP)+1; z1=z0+(NZ-1)*STEP
print('new bounds',x0,z0,x1,z1,NX,NZ,'add north',add_n)
# ---- الارتفاعات
n=2**13
tiles=[tuple(map(int,re.findall(r'\d+',f))) for f in glob.glob('dem/*.png')]
xs=sorted({t[0] for t in tiles}); ys=sorted({t[1] for t in tiles})
D=np.zeros((256*len(ys),256*len(xs)))
for i,x in enumerate(xs):
    for j,y in enumerate(ys):
        a=np.asarray(Image.open(f'dem/{x}_{y}.png').convert('RGB')).astype(float); D[j*256:(j+1)*256,i*256:(i+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
D=gaussian_filter(D,2.2)
gx,gz=np.meshgrid(x0+np.arange(NX)*STEP,z0+np.arange(NZ)*STEP)
lo=gx/KX+35.91; la=-gz/KZ+31.98
px=(lo+180)/360*n; py=(1-np.arcsinh(np.tan(np.radians(la)))/np.pi)/2*n
E=map_coordinates(D,[(py-ys[0])*256-.5,(px-xs[0])*256-.5],order=1,mode='nearest')
old=(slice(add_n,add_n+NZ0),slice(0,NX))
BASE=float(np.median(E[old]-2*H0/50))
err=np.abs(E[old]-BASE-2*H0/50); print('BASE',round(BASE,2),'seam error m: median',round(float(np.median(err)),2),'p99',round(float(np.percentile(err,99)),2))
H=(E-BASE)/2
HOFF=max(0,int(math.ceil(-H.min()))+1)
V=np.round((H+HOFF)*50).astype(np.int64); V[old]=H0+HOFF*50
assert V.min()>=0 and V.max()<65535
H=V/50-HOFF
def hh(x,z):
    fx=min(max((x-x0)/STEP,0),NX-1.001);fz=min(max((z-z0)/STEP,0),NZ-1.001);i=int(fx);j=int(fz);a=fx-i;b=fz-j
    A,B,C,Dd=H[j,i],H[j,i+1],H[j+1,i],H[j+1,i+1]
    return A+(B-A)*a+(C-A)*b if a+b<=1 else Dd+(C-Dd)*(1-a)+(B-Dd)*(1-b)
inold=lambda p:x0+12<p[0]<x1-12 and z00+12<p[1]<z01-12
inside=lambda p:x0+12<p[0]<x1-12 and z0+12<p[1]<z1-12
# ---- القديم
P0=sec(2,'<u2').reshape(-1,2); off0=sec(3,'u1'); E0=sec(4,'<u4').reshape(-1,2); C0=sec(5,'u1'); NM0=sec(len(meta['sec'])-1,'<u2')
N=[(x0+a*QQ,z00+b*QQ) for a,b in P0.tolist()]; NOLD=len(N)
OFF=list(off0/4)
ED=[[int(a),int(b),int(c&7),bool(c&8),bool(c&16),bool(c&32),int(q),None] for (a,b),c,q in zip(E0.tolist(),C0.tolist(),NM0.tolist())]; EOLD=len(ED)
WID=[10,9.5,9,8,6.4,6.4,5,2.6]; WTWO=[13,12,11,9,6.4,6.4,5,2.6]
for e in ED: e[7]=(WID if e[3] else WTWO)[e[2]]
names=[tuple(v) for v in meta['names']]; nm={k:i for i,k in enumerate(names)}
grid=collections.defaultdict(list)
for i,p in enumerate(N): grid[(int(p[0]//8),int(p[1]//8))].append(i)
def near_node(p,r,limit=None):
    best=None;bd=r
    k=int(r//8)+1;ci,cj=int(p[0]//8),int(p[1]//8)
    for i in range(ci-k,ci+k+1):
        for j in range(cj-k,cj+k+1):
            for q in grid.get((i,j),()):
                if limit is not None and q>=limit: continue
                d=math.dist(N[q],p)
                if d<bd: bd=d;best=q
    return best
# ---- الشوارع الجديدة
CL={'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':3,'motorway_link':4,'trunk_link':4,'primary_link':4,'secondary_link':4,'tertiary_link':4,'residential':5,'unclassified':5,'living_street':5,'pedestrian':6,'service':5}
W={}
for f in sorted(glob.glob('r_*.json')+glob.glob('m_*.json')):
    for e in json.load(open(f))['elements']:
        if e.get('type')=='way' and e.get('tags',{}).get('highway') in CL and 'geometry' in e: W[e['id']]=e
A2=json.load(open('air2.json'))['elements']
AP=[]
for f in('air.json','marka.json'):
    for e in json.load(open(f))['elements']:
        k=e.get('tags',{}).get('aeroway');g_=[geo(g['lat'],g['lon']) for g in e.get('geometry',[])]
        if k=='apron' and len(g_)>3: AP.append(Polygon(g_).buffer(2))
        elif k in('runway','taxiway') and len(g_)>1: AP.append(LineString(g_).buffer(14 if k=='runway' else 7))
# ملف المطار نزل بدون أرقام العقد: العقدة المشتركة لها نفس الإحداثي بالضبط
ck=lambda g:(round(g['lat'],7),round(g['lon'],7))
cmap={ck(g):n for e in W.values() if 'nodes' in e for n,g in zip(e['nodes'],e['geometry'])}
for e in A2:
    if e['type']=='way' and e.get('tags',{}).get('highway')=='service' and 'geometry' in e:
        if 'nodes' not in e: e['nodes']=[cmap.setdefault(ck(g),-len(cmap)-1) for g in e['geometry']]
        L=LineString([geo(g['lat'],g['lon']) for g in e['geometry']])
        if not any(a.intersects(L) for a in AP): W[e['id']]=e
use={};pos={}
for e in W.values():
    for a,g in zip(e['nodes'],e['geometry']):
        use[a]=use.get(a,0)+1; pos[a]=geo(g['lat'],g['lon'])
nid={}
def node(k):
    if k not in nid:
        p=pos[k]; q=near_node(p,0.6,NOLD)
        if q is None:
            q=len(N);N.append(p);OFF.append(0.0);grid[(int(p[0]//8),int(p[1]//8))].append(q)
        nid[k]=q
    return nid[k]
have={(min(a,b),max(a,b)) for a,b,*_ in ED}
oldL=[LineString([N[e[0]],N[e[1]]]) for e in ED]; oldT=STRtree(oldL)
RBnew=[]
for e in W.values():
    t=e['tags'];c=CL[t['highway']]
    if c==6 and t.get('area')=='yes': continue
    one=t.get('oneway') in('yes','1','true') or t.get('junction') in('roundabout','circular') or t['highway'].startswith('motorway')
    ids=e['nodes']
    if t.get('oneway')=='-1': ids=ids[::-1];one=True
    if all(inold(pos[a]) for a in ids): continue
    ar=t.get('name:ar') or t.get('name') or '';en=t.get('name:en') or ''
    k=(ar,en)
    if (ar or en) and k not in nm: nm[k]=len(names);names.append(k)
    q=nm.get(k,0)
    br=t.get('bridge') not in(None,'no'); tu=t.get('tunnel') not in(None,'no')
    w=(WID if one else WTWO)[c]
    seg=[ids[0]]
    for a in ids[1:]:
        seg.append(a)
        if use[a]>1 or a==ids[-1] or (inold(pos[a]) and near_node(pos[a],0.6,NOLD) is not None):
            P=[pos[s] for s in seg]
            if len(seg)>2:
                closed=seg[0]==seg[-1]; tol=.35 if closed or t.get('junction') else .7
                L=list(LineString(P).simplify(tol).coords) if not closed else P
                kk=[];j=0
                for s in seg:
                    if j<len(L) and abs(pos[s][0]-L[j][0])<1e-6 and abs(pos[s][1]-L[j][1])<1e-6: kk.append(s);j+=1
            else: kk=seg
            for u,v in zip(kk,kk[1:]):
                pu,pv=pos[u],pos[v]
                if u==v or not(inside(pu) and inside(pv)) or (inold(pu) and inold(pv)): continue
                a_,b_=node(u),node(v)
                if a_==b_ or (min(a_,b_),max(a_,b_)) in have: continue
                have.add((min(a_,b_),max(a_,b_)))
                ED.append([a_,b_,c,one,br,tu,q,w])
            seg=[a]
# وصل النهايات المقطوعة عند حافة الخريطة القديمة
adj=collections.defaultdict(set)
for e in ED: adj[e[0]].add(e[1]);adj[e[1]].add(e[0])
newnodes={a for e in ED[EOLD:] for a in e[:2] if a>=NOLD}
stitched=0
for a in sorted(newnodes):
    if len(adj[a])!=1 or not (x0-40<N[a][0]<x1+40 and z00-40<N[a][1]<z01+40): continue
    other=next(iter(adj[a])); best=None;bd=45
    ci,cj=int(N[a][0]//8),int(N[a][1]//8)
    for i in range(ci-6,ci+7):
        for j in range(cj-6,cj+7):
            for q in grid.get((i,j),()):
                if q<NOLD and q!=other and adj[q]:
                    d=math.dist(N[q],N[a])
                    if d<bd: bd=d;best=q
    if best is not None:
        cl=[e for e in ED[EOLD:] if a in e[:2]][0]
        ED.append([a,best,cl[2],False,False,False,cl[6],WTWO[cl[2]]]); adj[a].add(best);adj[best].add(a); stitched+=1
# أكبر شبكة قيادة واحدة: يبقى القديم كله، والجديد المتصل به فقط
drv=collections.defaultdict(list)
for e in ED:
    if e[2]<6: drv[e[0]].append(e[1]);drv[e[1]].append(e[0])
main=set();seen=set()
for s in list(drv):
    if s in seen: continue
    comp={s};st=[s]
    while st:
        for y in drv[st.pop()]:
            if y not in comp: comp.add(y);st.append(y)
    seen|=comp
    if len(comp)>len(main): main=comp
before=len(ED)
ED=ED[:EOLD]+[e for e in ED[EOLD:] if e[2]>=6 or e[0] in main]
print('stitched',stitched,'dropped unconnected',before-len(ED))
# إعادة ترقيم الجديد (القديم يبقى كما هو)
mp={i:i for i in range(NOLD)};NN=N[:NOLD];OO=OFF[:NOLD]
for e in ED[EOLD:]:
    for i in(0,1):
        if e[i] not in mp: mp[e[i]]=len(NN);NN.append(N[e[i]]);OO.append(0.0)
        e[i]=mp[e[i]]
N=NN;OFF=np.array(OO)
print('nodes',NOLD,'->',len(N),'edges',EOLD,'->',len(ED),'new km',round(sum(math.dist(N[e[0]],N[e[1]]) for e in ED[EOLD:])*2/1000))
# ---- جسور الجديد
nh=np.array([hh(*p) for p in N])
ga=collections.defaultdict(list)
for i,e in enumerate(ED[EOLD:],EOLD):
    if e[2]<6: d=math.dist(N[e[0]],N[e[1]]);ga[e[0]].append((e[1],d,i));ga[e[1]].append((e[0],d,i))
bn=set()
for e in ED[EOLD:]:
    if e[4] and e[2]<6: bn|={e[0],e[1]}
ends={v for v in bn if any(not ED[i][4] for _,_,i in ga[v]) or len(ga[v])==1}
top={v:nh[v] for v in ends}
for v in bn-ends:
    ds={v:0};h=[(0,v)];fe=[]
    while h:
        d,a=heapq.heappop(h)
        if d>ds[a]: continue
        if a in ends: fe.append((d,a)); continue
        for b,l,i in ga[a]:
            if ED[i][4] and d+l<ds.get(b,1e9): ds[b]=d+l;heapq.heappush(h,(d+l,b))
    fe=sorted(fe)[:2]
    if len(fe)==2: (a,p),(b,q)=fe; top[v]=(nh[p]*b+nh[q]*a)/(a+b)
    else: top[v]=nh[fe[0][1]] if fe else nh[v]
LIFT=5.0;RAMP=62
dist={v:0 for v in bn};h=[(0,v) for v in bn];heapq.heapify(h)
while h:
    d,a=heapq.heappop(h)
    if d>dist[a] or d>RAMP: continue
    for b,l,i in ga[a]:
        if ED[i][2]==5: continue
        if d+l<dist.get(b,1e9): dist[b]=d+l;heapq.heappush(h,(d+l,b))
for v,d in dist.items():
    if v<NOLD: continue
    if v in bn: OFF[v]=max(0,top[v]-nh[v])+LIFT
    elif d<RAMP: OFF[v]=LIFT*(1-d/RAMP)
for v in list(dist):
    if v>=NOLD and v not in bn and any(ED[i][2]==5 for _,_,i in ga[v]): OFF[v]=min(OFF[v],1.2)
OFF=np.minimum(OFF,60)
# ---- دواوير الجديد
lines=[LineString([N[e[0]],N[e[1]]]) for e in ED]; lt=STRtree(lines)
par={}
def fd(a):
    while par.setdefault(a,a)!=a: par[a]=par[par[a]];a=par[a]
    return a
rw_=[e for e in W.values() if e['tags'].get('junction') in('roundabout','circular')]
for e in rw_:
    for a in e['nodes'][1:]: par[fd(a)]=fd(e['nodes'][0])
grp={}
for e in rw_: grp.setdefault(fd(e['nodes'][0]),{}).update({a:geo(g['lat'],g['lon']) for a,g in zip(e['nodes'],e['geometry'])})
ROUND=list(meta['rounds']);r0=len(ROUND)
for g in grp.values():
    P=list(g.values())
    if len(P)<5: continue
    h=Polygon(P).convex_hull
    if h.geom_type!='Polygon': continue
    c=h.centroid
    if inold((c.x,c.y)) or not inside((c.x,c.y)): continue
    ang=sorted(math.atan2(p[1]-c.y,p[0]-c.x) for p in P)
    if max([b-a for a,b in zip(ang,ang[1:])]+[ang[0]+2*math.pi-ang[-1]])>2.3: continue
    rad=float(np.median([math.hypot(p[0]-c.x,p[1]-c.y) for p in P]))
    if rad>130: continue
    inner=min([lines[i].distance(c)-ED[i][7]/2 for i in lt.query(c.buffer(rad+20)) if not ED[i][4] and not ED[i][5]]+[rad-3])-.15
    if inner<1.2: continue
    ROUND.append([round(c.x,1),round(c.y,1),round(float(inner),1)])
print('new roundabouts',len(ROUND)-r0)
# ---- المطاران: مدارج وممرات وساحات
AIR=[];aprons=[]
for f in('air.json','marka.json'):
    for e in json.load(open(f))['elements']:
        t=e.get('tags',{});k=t.get('aeroway')
        if k not in('runway','taxiway','apron') or len(e.get('geometry',[]))<2: continue
        P=[geo(g['lat'],g['lon']) for g in e['geometry']]
        P=[p for p in P]
        if not all(inside(p) for p in P): continue
        if k=='apron' and len(P)>3:
            pg=Polygon(P).buffer(0).simplify(1.5)
            for q in getattr(pg,'geoms',[pg]):
                if q.area>60: AIR.append(['a',[[round(x,1),round(y,1)] for x,y in list(q.exterior.coords)[:-1]]]); aprons.append(q)
        else:
            w={'runway':22.5,'taxiway':11}.get(k,11)
            L=LineString(P).simplify(.5); AIR.append(['r' if k=='runway' else 't',[[round(x,1),round(y,1)] for x,y in L.coords],w]); aprons.append(L.buffer(w/2+2))
print('airport shapes',len(AIR))
at=STRtree(aprons) if aprons else None
# ---- مجسمات المطار
def pts(e): return [[round(x,1),round(y,1)] for x,y in (geo(g['lat'],g['lon']) for g in e['geometry'])]
apt=dict(terminals=[],hangars=[],jets=[],stands=[],towers=[],wind=[],parks=[],fence=[],gates=[])
seen_=set()
for f,site in(('air.json','q'),('marka.json','m'),('b_s.json','q')):
    for e in json.load(open(f))['elements']:
        t=e.get('tags',{});k=t.get('aeroway') or t.get('building')
        if e.get('id') in seen_ or k not in('terminal','hangar') and t.get('building')!='hangar' or len(e.get('geometry',[]))<4: continue
        seen_.add(e['id'])
        g_=list(Polygon(pts(e)).simplify(.4).exterior.coords)[:-1]; g_=[[round(a,1),round(b,1)] for a,b in g_]
        if t.get('aeroway')=='terminal': apt['terminals'].append(dict(p=g_,n=t.get('name:ar') or t.get('name') or '',s=site,r=1 if t.get('building')=='roof' else 0))
        else: apt['hangars'].append(g_)
for e in A2:
    t=e.get('tags',{});k=t.get('aeroway') or t.get('man_made') or t.get('amenity') or t.get('barrier')
    if e['type']=='node': x,z=geo(e['lat'],e['lon']); x,z=round(x,1),round(z,1)
    if k=='jet_bridge' and 'geometry' in e: apt['jets'].append(pts(e))
    elif k=='parking_position' and len(e.get('geometry',[]))>1:
        P=pts(e); a,b=P[-2],P[-1]; apt['stands'].append([b[0],b[1],round(math.atan2(b[0]-a[0],b[1]-a[1]),3),t.get('ref','')])
    elif k=='tower':
        if e['type']=='way': P=pts(e); apt['towers'].append([round(sum(q[0] for q in P)/len(P),1),round(sum(q[1] for q in P)/len(P),1)])
    elif k=='windsock' and e['type']=='node': apt['wind'].append([x,z])
    elif k=='parking' and len(e.get('geometry',[]))>3:
        P=pts(e)
        if inside(P[0]) and not inold(P[0]): apt['parks'].append(P[:-1])
    elif k=='fence' and 'geometry' in e: apt['fence'].append(pts(e))
    elif k=='gate' and e['type']=='node': apt['gates'].append([x,z,t.get('ref','')])
print('airport models',{k:len(v) for k,v in apt.items()})
# ---- المباني الجديدة
B={}
for f in sorted(glob.glob('b_*.json'))+['air.json','marka.json']:
    for e in json.load(open(f))['elements']:
        t=e.get('tags',{})
        if 'geometry' in e and t.get('building') and not (t.get('aeroway') in('terminal','hangar') or t['building'] in('hangar','terminal')): B[e['id']]=e
rw=[l.buffer(ED[i][7]/2+(.9 if ED[i][2]<6 else .2),cap_style=2) for i,l in enumerate(lines)]; rt=STRtree(rw)
majl=[lines[i] for i in range(len(ED)) if ED[i][2]<=3];mt=STRtree(majl)
def rect(p):
    r=p.minimum_rotated_rectangle
    if r.geom_type!='Polygon': return None
    c=list(r.exterior.coords)[:4];a=math.dist(c[0],c[1]);b=math.dist(c[1],c[2])
    return ((c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2,a,b,math.atan2(-(c[1][1]-c[0][1]),c[1][0]-c[0][0]))
def poly(r):
    x,z,w,d,a=r;C,S=math.cos(a),math.sin(a)
    return Polygon([(x+u*C+v*S,z-u*S+v*C) for u,v in((-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2))])
def split(P,R):
    x,z,w,d,a=R;nx_=max(1,math.ceil(w/40));nz_=max(1,math.ceil(d/40))
    if nx_*nz_==1: return [P]
    C,S=math.cos(a),math.sin(a);out_=[]
    for i in range(nx_):
        for j in range(nz_):
            u=-w/2+w*(i+.5)/nx_;v=-d/2+d*(j+.5)/nz_
            g=P.intersection(poly((x+u*C+v*S,z-u*S+v*C,w/nx_,d/nz_,a)))
            if g.area>20: out_.append(max(getattr(g,'geoms',[g]),key=lambda q:q.area))
    return out_
out=[];drop=collections.Counter()
for e in B.values():
    t=e['tags']
    try: P=Polygon([geo(p['lat'],p['lon']) for p in e['geometry']]).buffer(0)
    except Exception: continue
    if P.geom_type!='Polygon': P=max(getattr(P,'geoms',[P]),key=lambda g:g.area)
    if P.is_empty or P.area<14: drop['small']+=1;continue
    cc=P.centroid
    air_=t.get('aeroway') or t.get('building') in('hangar','terminal')
    if inold((cc.x,cc.y)): drop['old']+=1;continue
    R=rect(P)
    if not R: continue
    parts=split(P,R)
    if len(parts)==1 and P.area/(R[2]*R[3])<.74 and P.area>90:
        x,z,w,d,a=R; k=2 if P.area<260 else 3; parts=[]
        C,S=math.cos(a),math.sin(a);lng=w>=d;Lg=max(w,d);s=min(w,d)
        for i in range(k):
            o=(-Lg/2+Lg*(i+.5)/k); cx,cz=(x+o*C,z-o*S) if lng else (x+o*S,z+o*C)
            g=P.intersection(poly((cx,cz,Lg/k if lng else s+1,s+1 if lng else Lg/k,a)))
            if g.area>10: parts.append(max(getattr(g,'geoms',[g]),key=lambda q:q.area))
    lv=t.get('building:levels','');lv=int(float(lv)) if re.fullmatch(r'\d+(\.\d+)?',lv) else 0
    kd=t.get('building') or t.get('aeroway')
    if not lv:
        A=P.area*4; maj=len(mt.query(P.buffer(9)))>0
        lv=int(rng.choice([2,2,3,3,4] if not maj else [3,3,4,4,5]))
        if A>2500: lv=int(rng.integers(2,4))
        if kd in('house','detached','villa'): lv=int(rng.integers(2,4))
        if kd in('garage','shed','roof','greenhouse','hut','warehouse','industrial','hangar'): lv=1
        if kd=='terminal' or (kd!='hangar' and air_): lv=3
        if A<90: lv=min(lv,2)
    for p in parts:
        r=rect(p)
        if not r or min(r[2],r[3])<2.6: drop['thin']+=1;continue
        if not inside((r[0],r[1])) or inold((r[0],r[1])): continue
        ok=None
        for sc in(1,.88,.76,.64):
            q=(r[0],r[1],r[2]*sc,r[3]*sc,r[4]);g=poly(q)
            if not any(rw[i].intersects(g) for i in rt.query(g)): ok=q;break
        if not ok: drop['road']+=1;continue
        if at is not None and not air_ and any(aprons[i].intersects(poly(ok)) for i in at.query(poly(ok))): drop['apron']+=1;continue
        if ok[2]*ok[3]<12: drop['shrunk']+=1;continue
        shop=0 if air_ else (1 if len(mt.query(poly((ok[0],ok[1],ok[2]+7,ok[3]+7,ok[4])))) else 0)
        out.append((ok[0],ok[1],ok[2],ok[3],ok[4],min(lv,60),shop))
print('new buildings',len(out),dict(drop))
# ---- بيوت على طول شوارع الأحياء الجديدة: بيانات OSM ناقصة برا عمّان (أشكال تقديرية لا مبانٍ حقيقية)
occ={}
def near(x,z,r):
    for i in range(int(x//30)-2,int(x//30)+3):
        for j in range(int(z//30)-2,int(z//30)+3):
            for a_,b_,r_ in occ.get((i,j),()):
                if math.hypot(x-a_,z-b_)<r+r_: return True
    return False
def take(x,z,r): occ.setdefault((int(x//30),int(z//30)),[]).append((x,z,r))
for b in out: take(b[0],b[1],math.hypot(b[2],b[3])/2)
hr=np.random.default_rng(29);made=0
for e in ED[EOLD:]:
    if e[2]!=5 or e[3] or e[4] or e[5]: continue
    A_,B_=N[e[0]],N[e[1]];L=math.dist(A_,B_)
    if L<8: continue
    ux,uz=(B_[0]-A_[0])/L,(B_[1]-A_[1])/L
    for k in range(max(1,int(L//22))):
        t_=(k+.5)*L/max(1,int(L//22))
        for side in(1,-1):
            if hr.random()>.5: continue
            w=float(hr.uniform(9,14));d=float(hr.uniform(8,11.5));off=e[7]/2+2.2+d/2
            x=A_[0]+ux*t_-uz*off*side;z=A_[1]+uz*t_+ux*off*side
            if not inside((x,z)) or inold((x,z)) or (x>1500 and z>12800) or near(x,z,math.hypot(w,d)/2*.9): continue
            q=(x,z,w,d,math.atan2(-uz,ux));g=poly(q)
            if any(rw[i].intersects(g) for i in rt.query(g)): continue
            if at is not None and any(aprons[i].intersects(g) for i in at.query(g)): continue
            take(x,z,math.hypot(w,d)/2);out.append((x,z,w,d,q[4],int(hr.choice([2,2,3,3,4])),0));made+=1
print('infill houses',made)
# ---- مساجد الجديد
M=[]
mosq=[]
for f in sorted(glob.glob('q_*.json')+glob.glob('p_*.json')):
    for e in json.load(open(f))['elements']:
        t=e.get('tags',{})
        if t.get('religion')=='christian' or not (t.get('building')=='mosque' or (t.get('amenity')=='place_of_worship' and t.get('religion')=='muslim')): continue
        if 'geometry' in e: c={'lat':sum(g['lat'] for g in e['geometry'])/len(e['geometry']),'lon':sum(g['lon'] for g in e['geometry'])/len(e['geometry'])}
        else: c=e.get('center') or e
        if 'lat' in c: mosq.append(geo(c['lat'],c['lon']))
bi=STRtree([Point(b[0],b[1]) for b in out]) if out else None
used=set()
for x,z in mosq:
    if not inside((x,z)) or inold((x,z)) or bi is None or any(math.hypot(x-m[0],z-m[1])<25 for m in M): continue
    cand=[i for i in bi.query(Point(x,z).buffer(16)) if i not in used]
    if not cand: continue
    i=min(cand,key=lambda i:(out[i][0]-x)**2+(out[i][1]-z)**2)
    if math.hypot(out[i][0]-x,out[i][1]-z)<16 and min(out[i][2],out[i][3])>5: used.add(i);b=out[i];M.append((b[0],b[1],min(b[2],16),min(b[3],16),b[4]))
out=[b for i,b in enumerate(out) if i not in used]
print('new mosques',len(M))
# ---- الخضرة
G=np.zeros((NZ,NX),np.uint8)
gp=[Polygon([geo(p['lat'],p['lon']) for p in e['geometry']]).buffer(0) for f in glob.glob('g_*.json') for e in json.load(open(f))['elements'] if len(e.get('geometry',[]))>3]
gt=STRtree(gp)
dens=np.zeros((NZ,NX))
for b in out: dens[int((b[1]-z0)/STEP+.5),int((b[0]-x0)/STEP+.5)]+=1
dens=gaussian_filter(dens,2)
for j in range(NZ):
    if add_n<=j<add_n+NZ0: continue
    for i in range(NX):
        p=Point(x0+i*STEP,z0+j*STEP)
        if any(gp[k].contains(p) for k in gt.query(p)): G[j,i]=2
        elif dens[j,i]>.12: G[j,i]=1
G[old]=G0
# ---- أسماء الأماكن
def kind(t):
    if t.get('place'): return 'hood'
    a=t.get('amenity');tm=t.get('tourism')
    if tm in('museum','gallery'): return 'museum'
    if tm=='hotel': return 'hotel'
    if tm=='zoo' or tm=='theme_park': return 'fun'
    if a=='university': return 'uni'
    if a=='hospital': return 'hosp'
    if t.get('shop')=='mall' or a=='marketplace': return 'mall'
    if t.get('historic'): return 'old'
    if t.get('leisure') in('park','stadium'): return 'park'
    if t.get('aeroway'): return 'air'
    if tm: return 'sight'
    if a=='place_of_worship': return None
    return 'gov'
POI=list(meta['pois']);p0=len(POI);seen={}
for a,en,x,z,k in POI: seen.setdefault(a,[]).append((x,z))
_priv=re.compile(r"منزل|^بيت |^بيتي|ديوان|[Hh]ome|^Dr\.|^محل ")
for f in sorted(glob.glob('p_*.json')):
    for e in json.load(open(f))['elements']:
        t=e.get('tags',{});c=e.get('center') or e
        if 'lat' not in c: continue
        ar=t.get('name:ar') or t.get('name') or '';en=t.get('name:en') or ''
        if not ar and not en: continue
        x,z=geo(c['lat'],c['lon'])
        if not inside((x,z)) or inold((x,z)): continue
        k=kind(t);key=ar or en
        if k is None or (k in('old','sight','hotel','gov') and _priv.search(key)): continue
        if any(math.hypot(x-a,z-b)<(400 if k=='hood' else 120) for a,b in seen.get(key,[])): continue
        seen.setdefault(key,[]).append((x,z));POI.append([key,en,round(x),round(z),k])
for a,en,la_,lo_,k in (('مطار الملكة علياء الدولي','Queen Alia International Airport',31.7226,35.9932,'air'),):
    x,z=geo(la_,lo_)
    if a not in seen: POI.append([a,en,round(x),round(z),k])
print('new pois',len(POI)-p0)
# ---- الترميز
WQ=lambda v,o:int(round((v-o)/QQ))
bin_=bytearray();secs=[]
def add(b): secs.append([len(bin_),len(b)]);bin_.extend(b); bin_.extend(b'\0'*(-len(bin_)%4))
add(V.astype('<u2').tobytes()); add(G.tobytes())
dz=add_n*STEP/QQ; assert abs(dz-round(dz))<1e-6; dz=int(round(dz))
pn=[[a,b+dz] for a,b in P0.tolist()]+[[WQ(x,x0),WQ(z,z0)] for x,z in N[NOLD:]]
add(np.array(pn,'<u4').tobytes()); add(np.concatenate([off0,np.round(OFF[NOLD:]*4).astype('u1')]).astype('u1').tobytes())
add(np.array([[e[0],e[1]] for e in ED],'<u4').tobytes())
add(bytes(e[2]|(8 if e[3] else 0)|(16 if e[4] else 0)|(32 if e[5] else 0) for e in ED))
out.sort(key=lambda b:(int(b[1]//200),int(b[0]//200)))
pb=sec(6,'<u2').reshape(-1,2).astype(np.int64); pb[:,1]+=dz
add(np.concatenate([pb,np.array([[WQ(b[0],x0),WQ(b[1],z0)] for b in out],np.int64).reshape(-1,2)]).astype('<u4').tobytes())
add(sec(7,'u1').tobytes()+bytes(v for b in out for v in(min(255,round(b[2]*4)),min(255,round(b[3]*4)),round((b[4]%math.pi)/math.pi*256)%256,b[5]|(64 if b[6] else 0))))
mo=sec(8,'<u2').reshape(-1,5).astype(np.int64); mo[:,1]+=dz
add(np.concatenate([mo,np.array([[WQ(m[0],x0),WQ(m[1],z0),round(m[2]*100),round(m[3]*100),round((m[4]%math.pi)*1000)] for m in M],np.int64).reshape(-1,5)]).astype('<u4').tobytes())
add(np.array([e[6] for e in ED],'<u2').tobytes())
meta.update(z0=z0,nz=NZ,wide=1,hoff=HOFF,pois=POI,rounds=ROUND,sec=secs,nodes=len(N),edges=len(ED),bld=meta['bld']+len(out),mosques=meta['mosques']+len(M),names=names,air=AIR,apt=apt)
s="/* مولّد من بيانات OpenStreetMap (© المساهمون في OpenStreetMap، رخصة ODbL) وارتفاعات SRTM */\nexport const META="+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+";\nexport const DATA='"+base64.b64encode(bytes(bin_)).decode()+"';\n"
open(sys.argv[2],'w').write(s); print('size',len(s),'bin',len(bin_),'names',len(names),'hoff',HOFF)
