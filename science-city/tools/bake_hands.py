import json,struct,sys,base64
import numpy as np
SRC='/tmp/handpkg/package/dist/profiles/generic-hand/'
def load(name):
    d=open(SRC+name,'rb').read(); n=struct.unpack('<I',d[12:16])[0]; j=json.loads(d[20:20+n]); b=d[28+n:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]
        dt={5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32}[a['componentType']]
        k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
        off=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0); size=dt().itemsize*k
        if st and st!=size: return np.stack([np.frombuffer(b,dt,k,off+i*st) for i in range(a['count'])])
        return np.frombuffer(b,dt,a['count']*k,off).reshape(a['count'],k)
    nodes=j['nodes']; parent={c:i for i,n in enumerate(nodes) for c in n.get('children',[])}
    def local(i):
        n=nodes[i]; M=np.eye(4)
        if 'matrix' in n: return np.array(n['matrix']).reshape(4,4).T
        x,y,z,w=n.get('rotation',[0,0,0,1])
        R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
        M[:3,:3]=R*np.array(n.get('scale',[1,1,1])); M[:3,3]=n.get('translation',[0,0,0]); return M
    def world(i): return world(parent[i])@local(i) if i in parent else local(i)
    sk=j['skins'][0]; joints=sk['joints']; inv=acc(sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
    names=[nodes[i]['name'] for i in joints]
    W={nodes[i]['name']:world(i) for i in joints}
    pr=j['meshes'][0]['primitives'][0]; at=pr['attributes']
    P=acc(at['POSITION']).astype(float); N=acc(at['NORMAL']).astype(float); J=acc(at['JOINTS_0']).astype(int); Wt=acc(at['WEIGHTS_0']).astype(float)
    if acc(at['WEIGHTS_0']).dtype!=np.float32: Wt=Wt/Wt.sum(1,keepdims=True)
    I=acc(pr['indices']).astype(int).reshape(-1,3)
    return names,W,inv,P,N,J,Wt,I

from scipy.optimize import minimize
def nz(v): return v/np.linalg.norm(v)
def rot(ax,t):
    c,s=np.cos(t),np.sin(t); M=np.eye(4)
    i,j={0:(1,2),1:(2,0),2:(0,1)}[ax]; M[i,i]=c; M[j,j]=c; M[i,j]=-s; M[j,i]=s; return M
FINGERS=['index-finger','middle-finger','ring-finger','pinky-finger']
S=0.205; RR=0.018
def bake(side):
    names,W,inv,P,N,J,Wt,I=load(side+'.glb')
    bind={n:np.linalg.inv(inv[i]) for i,n in enumerate(names)}
    pos=lambda M:M[:3,3]
    w=pos(bind['wrist']); mc=pos(bind['middle-finger-phalanx-proximal'])
    f=nz(mc-w); k=pos(bind['index-finger-phalanx-proximal'])-pos(bind['pinky-finger-phalanx-proximal']); k=nz(k-f*(k@f))
    d=np.cross(k,f) if side=='left' else np.cross(f,k)
    if d[0]*(1 if side=='left' else -1)>0: d=-d
    # target in wheel space
    sx=1 if side=='left' else -1
    beta=np.radians(OPT[0]); tilt=OPT[1]
    kt=nz(np.array([tilt*sx,1,0.22])); d0=np.array([-np.cos(beta)*sx,0,np.sin(beta)]); dt=nz(d0-kt*(d0@kt))
    ft=nz(np.cross(dt,kt) if side=='left' else np.cross(kt,dt))
    B=np.stack([f,d,k],1); T=np.stack([ft,dt,kt],1); M=T@np.linalg.inv(B); U,_,Vt=np.linalg.svd(M); M=U@Vt
    assert np.linalg.det(M)>0.9, np.linalg.det(M)
    mid=(pos(bind['index-finger-phalanx-proximal'])+pos(bind['pinky-finger-phalanx-proximal']))/2
    posed={n:bind[n].copy() for n in names}
    def chain(ch,angles):
        out={}
        for i in range(1,len(ch)):
            L=np.linalg.inv(bind[ch[i-1]])@bind[ch[i]]
            par=out.get(ch[i-1],bind[ch[i-1]])
            R=np.eye(4)
            a=angles.get(ch[i])
            if a is not None: R=rot(2,a[2])@rot(1,a[1])@rot(0,a[0])
            out[ch[i]]=par@L@R
        return out
    CURL={'index-finger':(62,86,62),'middle-finger':(70,92,62),'ring-finger':(72,90,60),'pinky-finger':(70,86,58)}
    probe={}; hole=[]
    for fg in FINGERS:
        ch=[fg+s for s in ('-metacarpal','-phalanx-proximal','-phalanx-intermediate','-phalanx-distal','-tip')]
        t=chain(ch,{ch[1]:(0.4,0,0)})[ch[-1]][:3,3]; sg=1 if (t-pos(bind[ch[-1]]))@d<0 else -1
        o=chain(ch,{ch[i+1]:(sg*np.radians(CURL[fg][i]),0,0) for i in range(3)}); posed.update(o)
        if fg in ('middle-finger','ring-finger'): hole.append((o[ch[1]][:3,3]+o[ch[2]][:3,3]+o[ch[3]][:3,3]+o[ch[4]][:3,3])/4)
    c=np.mean(hole,0); c=c+k*((mid-c)@k)
    axis=M.T@np.array([0,1,0.0]); axis=nz(k*np.sign(k@axis))
    dist=lambda p: np.linalg.norm((p-c)-axis*((p-c)@axis))
    # thumb: tip rests on the face of the rim toward the driver, above the knuckles
    ch=['wrist','thumb-metacarpal','thumb-phalanx-proximal','thumb-phalanx-distal','thumb-tip']
    face=M.T@nz(np.array([0.35*sx,0,1.0]))
    tgt=c+axis*((mid-c)@axis+0.012)+face*(RR+0.009)
    tgt2=c+axis*((mid-c)@axis-0.014)+face*(RR+0.016)
    def unpack(x): return {ch[1]:(x[0],x[1],x[2]),ch[2]:(x[3],x[4],0),ch[3]:(x[5],0,0)}
    radial=lambda p:(p-c)-axis*((p-c)@axis)
    base=pos(bind['thumb-metacarpal']); h_top=(base-c)@axis+0.068
    def cost(x):
        o=chain(ch,unpack(x)); tip=o['thumb-tip'][:3,3]; ds=o['thumb-phalanx-distal'][:3,3]; pr=o['thumb-phalanx-proximal'][:3,3]
        pen=sum(max(0,RR+r-dist(p))**2 for p,r in ((tip,0.008),(ds,0.010),(pr,0.012),((ds+tip)/2,0.008),((ds+pr)/2,0.010)))
        return np.sum((radial(tip)-face*(RR+0.009))**2)+0.35*((tip-c)@axis-h_top)**2+0.3*np.sum((radial(ds)-face*(RR+0.014))**2)+30*pen+3e-5*np.sum(x*x)
    bnd=[(-1.3,1.3)]*3+[(-0.9,0.9),(-0.6,0.6),(-1.2,1.2)]
    best=min((minimize(cost,x0,bounds=bnd) for x0 in [np.zeros(6),np.random.RandomState(1).uniform(-.5,.5,6),np.random.RandomState(2).uniform(-.5,.5,6),np.random.RandomState(3).uniform(-.5,.5,6)]),key=lambda r:r.fun)
    posed.update(chain(ch,unpack(best.x)))
    tip=posed['thumb-tip'][:3,3]; probe['thumb']=(round(float(np.linalg.norm(radial(tip)-face*(RR+0.009)))*1000,1),round(float((tip-c)@axis)*1000,1)); print(side,probe)
    # skin
    Ms=np.stack([posed[n]@inv[i] for i,n in enumerate(names)])
    Vh=np.concatenate([P,np.ones((len(P),1))],1)
    blend=np.einsum('nk,nkij->nij',Wt,Ms[J])
    Pp=np.einsum('nij,nj->ni',blend,Vh)[:,:3]; Np=np.einsum('nij,nj->ni',blend[:,:3,:3],N); Np/=np.linalg.norm(Np,axis=1,keepdims=True)
    # colour zones are decided on the flat (bind) hand, so they follow the anatomy
    rel=P-w; along=rel@f/np.linalg.norm(mc-w); nd=N@d; across=rel@k
    dom=np.array([names[J[i][np.argmax(Wt[i])]] for i in range(len(P))])
    # subdivide once, rounding by the normals
    P0,N0=Pp.copy(),Np.copy(); P2=list(Pp); N2=list(Np); A=list(zip(along,nd,across)); mids={}; dom2=list(dom); tris=[]
    def md(a,b):
        key=(min(a,b),max(a,b))
        if key not in mids:
            m=(P2[a]+P2[b])/2; q=[m-((m-P2[v])@N2[v])*N2[v] for v in (a,b)]; m=m*0.4+0.6*(q[0]+q[1])/2
            mids[key]=len(P2); P2.append(m); N2.append(nz(N2[a]+N2[b])); A.append(tuple((np.array(A[a])+np.array(A[b]))/2)); dom2.append(dom2[a])
        return mids[key]
    for a,b,cc in I:
        ab,bc,ca=md(a,b),md(b,cc),md(cc,a); tris+=[(a,ab,ca),(ab,b,bc),(ca,bc,cc),(ab,bc,ca)]
    P2=np.array(P2); N2=np.array(N2); A=np.array(A)
    col=np.zeros((len(P2),3))
    LEATHER=(40,42,49); PALM=(26,27,32); PAD=(62,66,78); RED=(196,30,40); CREASE=(17,18,22)
    nk=N@k
    ncr=list(nk)
    for (a_,b_),m_ in sorted(mids.items(),key=lambda t:t[1]): ncr.append((ncr[a_]+ncr[b_])/2)
    for i,(al,n_d,ac) in enumerate(A):
        c_=LEATHER if n_d>-0.2 else PALM
        if n_d>0.5 and 0.82<al<1.06 and 'thumb' not in dom2[i]: c_=PAD; P2[i]+=N2[i]*0.0022     # واقي المفاصل
        if al>1.12 and abs(ncr[i])>0.62 and 'thumb' not in dom2[i]: c_=CREASE                     # ظل بين الأصابع
        if al<0.10: c_=PALM
        col[i]=c_
    # into wheel space: origin = rim centre line, unit = wheel radius
    Q=((P2-c)@M.T)/S; NQ=N2@M.T
    wr=((pos(posed['wrist'])-c)@M.T)/S
    # مركز فتحة الرسغ: متوسط رؤوس الحافة المفتوحة (يلتقي عندها الكم تماماً)
    al_=A[:,0]; cap=Q[al_<al_.min()+0.07]                       # طرف الرسغ (الشبكة مغلقة هناك)
    wr=(cap.max(0)+cap.min(0))/2; print(side,'wrist end',len(cap),round(float(np.linalg.norm(cap-wr,axis=1).mean()),3))
    return Q,NQ,col,np.array(tris),wr,-ft
OPT=(20,0.7)
import os
if os.environ.get('NOMAIN'): raise SystemExit
out=['/* كفّا سائق بقفازين: شكل الإيد من مجسم generic-hand (WebXR Input Profiles، رخصة MIT، © 2019 Amazon)','   مثبّتان على المقود مسبقاً بأداة tools/bake_hands.py. الوحدة = نصف قطر المقود، والأصل = محور إطار المقود. */','export const HANDS = {']
for side in ('left','right'):
    Q,NQ,col,tr,wr,back=bake(side)
    assert np.abs(Q).max()<4 and len(Q)<65535
    b=lambda a:base64.b64encode(a.tobytes()).decode()
    out.append("  %s: { p: '%s', n: '%s', c: '%s', i: '%s', wrist: [%s] },"%(side,b(np.round(Q*8000).astype('<i2')),b(np.round(NQ*127).astype('i1')),b(col.astype('u1')),b(tr.astype('<u2')),','.join('%.4f'%v for v in wr)))
    np.savez('/tmp/dn/hand_%s.npz'%side,Q=Q,N=NQ,col=col,tr=tr,wr=wr)
out.append('};\n')
open('/home/claude/vlab-src/scity/js/handgeo.js','w').write('\n'.join(out))
