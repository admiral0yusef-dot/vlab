/* سلسلة ما بعد الرسم للجودة المتوسطة والعالية:
   المشهد (HDR + عمق) ← تظليل الزوايا ← انعكاس البرك ← ضباب منخفض تلوّنه الشمس ← توهّج ← ضبابية حركة ← ACES ولمسة فيلم */
import { THREE } from './core.js';
import { UnrealBloomPass } from '../lib/post/UnrealBloomPass.js';
import { FullScreenQuad } from '../lib/post/Pass.js';

const V = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}';
const POS = 'uniform sampler2D tDepth;uniform mat4 projInv;varying vec2 vUv;vec3 viewAt(vec2 uv,float d){vec4 p=projInv*vec4(uv*2.0-1.0,d*2.0-1.0,1.0);return p.xyz/p.w;}float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}';

const AO = POS + `
uniform mat4 proj;uniform vec2 texel;
void main(){
  float d=depthAt(vUv); if(d>=1.0){gl_FragColor=vec4(1.0);return;}
  vec3 p=viewAt(vUv,d);
  vec3 r=viewAt(vUv+vec2(texel.x,0.0),depthAt(vUv+vec2(texel.x,0.0)))-p, l=p-viewAt(vUv-vec2(texel.x,0.0),depthAt(vUv-vec2(texel.x,0.0)));
  vec3 u=viewAt(vUv+vec2(0.0,texel.y),depthAt(vUv+vec2(0.0,texel.y)))-p, b=p-viewAt(vUv-vec2(0.0,texel.y),depthAt(vUv-vec2(0.0,texel.y)));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(b.z)?u:b));
  float ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))))*6.2831853, occ=0.0, R=1.6;
  float rs=R*proj[1][1]/(-p.z)*0.5;
  for(int i=0;i<TAPS;i++){
    float k=(float(i)+0.5)/float(TAPS), a=float(i)*2.39996323+ang;
    vec2 q=vUv+vec2(cos(a)*proj[0][0]/proj[1][1],sin(a))*rs*sqrt(k);
    vec3 v=viewAt(q,depthAt(q))-p; float len=length(v)+1e-4;
    occ+=max(dot(n,v/len)-0.12,0.0)*clamp(1.0-len/R,0.0,1.0);
  }
  float ao=clamp(1.0-occ/float(TAPS)*3.2,0.0,1.0);
  gl_FragColor=vec4(mix(1.0,ao,clamp(1.0-(-p.z-60.0)/80.0,0.0,1.0)));
}`;

const COMP = POS + `
uniform sampler2D tColor,tAO;uniform mat4 proj,view,viewInv;uniform vec2 aoTexel;
uniform vec3 camPos,sunDir,fogCol,sunCol;uniform float fogDens,baseY,time,ssrOn;
void main(){
  vec4 s=texture2D(tColor,vUv); vec3 c=s.rgb; float d=depthAt(vUv);
  vec3 p=viewAt(vUv,d), w=(viewInv*vec4(p,1.0)).xyz, ray=w-camPos; float dist=length(ray); vec3 dir=ray/max(dist,1e-4);
  if(d<1.0){
    float refl=(1.0-s.a)*ssrOn;
    if(refl>0.02 && dist<130.0){
      /* العمود على السطح من العمق: الأرض تتموّج قليلاً، والواجهات تبقى مستوية */
      vec3 gn=normalize(cross(dFdx(w),dFdy(w))); if(dot(gn,dir)>0.0) gn=-gn;
      float ground=step(0.7,gn.y), pudK=smoothstep(0.7,0.95,refl)*ground;
      vec3 rip=vec3(sin(dot(w.xz,vec2(7.3,3.1))+time*2.6)+sin(dot(w.xz,vec2(-4.2,9.7))-time*3.4),0.0,sin(dot(w.xz,vec2(2.9,-8.1))+time*2.9)+sin(dot(w.xz,vec2(11.0,5.0))-time*4.1));
      vec3 n=ground>0.5?normalize(vec3(0.0,1.0,0.0)+rip*mix(0.004,0.008,pudK)):gn;
      vec3 wr=reflect(dir,n), rv=normalize(mat3(view)*wr), q=p; float step_=0.22, found=0.0, travel=0.0; vec2 huv=vec2(0.0);
      q+=rv*step_*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
      for(int i=0;i<SSR_STEPS;i++){
        q+=rv*step_; travel+=step_; step_*=1.16;
        vec4 h=proj*vec4(q,1.0); if(h.w<=0.0) break; vec2 uv=h.xy/h.w*0.5+0.5;
        if(uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0) break;
        float sd=depthAt(uv); if(sd>=1.0) continue;
        float gap=viewAt(uv,sd).z-q.z;
        if(gap>0.02 && gap<0.6+step_*1.2){ if(texture2D(tColor,uv).a>0.6){huv=uv;found=1.0-smoothstep(0.4,0.5,max(abs(uv.x-0.5),abs(uv.y-0.5)));} break; }
      }
      vec3 skyR=mix(fogCol*0.95,vec3(0.16,0.24,0.46),smoothstep(0.02,0.55,wr.y))+sunCol*(pow(max(dot(wr,sunDir),0.0),600.0)*5.0+pow(max(dot(wr,sunDir),0.0),12.0)*0.35);
      vec3 rc=skyR;
      if(found>0.0){
        /* تضبيب يزيد مع المسافة، ويمتد رأسياً كما على الإسفلت المبلول */
        float rad=(1.0-pudK)*clamp(0.0015+travel*0.00065+dist*0.00003,0.0,0.028);
        vec3 acc=vec3(0.0); float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.2831853;
        for(int i=0;i<BLUR_TAPS;i++){ float k=(float(i)+0.5)/float(BLUR_TAPS), a=float(i)*2.39996323+j; acc+=texture2D(tColor,huv+vec2(cos(a)*0.45,sin(a)*1.6)*rad*sqrt(k)).rgb; }
        rc=mix(skyR,acc/float(BLUR_TAPS),found);
      }
      float fres=0.42+0.55*pow(1.0-max(-dot(dir,n),0.0),4.0);
      c=mix(c,rc*0.94,clamp(refl*fres*(1.0-smoothstep(90.0,130.0,dist)),0.0,0.92));
    }
    float ao=0.0, wsum=0.0;
    for(int y=0;y<4;y++) for(int x=0;x<4;x++){
      vec2 o=vUv+(vec2(float(x),float(y))-1.5)*aoTexel;
      float wt=1.0/(0.02+abs(viewAt(o,depthAt(o)).z-p.z)); ao+=texture2D(tAO,o).r*wt; wsum+=wt;
    }
    ao/=wsum;
    float lum=dot(c,vec3(0.2126,0.7152,0.0722));
    c*=mix(1.0,ao,0.85*(1.0-smoothstep(0.9,2.2,lum)));
  }
  float sunAmt=pow(max(dot(dir,sunDir),0.0),5.0);
  vec3 fc=mix(fogCol,sunCol,sunAmt);
  if(d<1.0){
    float far=max(dist-22.0,0.0), k=0.055, dy=w.y-camPos.y;
    float h0=exp(-k*clamp(camPos.y-baseY,-10.0,200.0)), x=clamp(k*dy,-6.0,30.0);
    float column=h0*(abs(x)<0.01?1.0:(1.0-exp(-x))/x);
    float f=1.0-exp(-fogDens*far*(0.25+column));
    c=mix(c,fc,min(f,0.82));
  } else if(fogDens>0.0){
    c=mix(c,fc,0.55*exp(-max(dir.y,0.0)*16.0));
  }
  gl_FragColor=vec4(c,1.0);
}`;

const FINAL = POS + `
uniform sampler2D tColor;uniform mat4 viewInv,prevVP;uniform vec3 subject;uniform float subjectR,shutter,exposure;
vec3 aces(vec3 v){
  const mat3 I=mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777);
  const mat3 O=mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
  v=I*(v*exposure/0.6); v=(v*(v+0.0245786)-0.000090537)/(v*(0.983729*v+0.4329510)+0.238081);
  return clamp(O*v,0.0,1.0);
}
void main(){
  vec3 c=texture2D(tColor,vUv).rgb;
  if(shutter>0.0){
    float d=depthAt(vUv); vec3 w=(viewInv*vec4(viewAt(vUv,d),1.0)).xyz;
    bool keep=subjectR>0.0 && w.y>subject.y+0.12 && w.y<subject.y+3.2 && length(w.xz-subject.xz)<subjectR;
    vec4 pc=prevVP*vec4(w,1.0);
    if(!keep && pc.w>0.0){
      vec2 v=(vUv-(pc.xy/pc.w*0.5+0.5))*shutter; float len=length(v); if(len>0.035) v*=0.035/len;
      if(len>0.0012){
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))))-0.5;
        vec3 acc=vec3(0.0); float n=0.0;
        for(int i=0;i<MB_TAPS;i++){
          vec2 q=vUv+v*((float(i)+0.5+j)/float(MB_TAPS)-0.5);
          float qd=depthAt(q); vec3 qw=(viewInv*vec4(viewAt(q,qd),1.0)).xyz;
          if(subjectR>0.0 && qw.y>subject.y+0.12 && qw.y<subject.y+3.2 && length(qw.xz-subject.xz)<subjectR) continue;
          acc+=texture2D(tColor,q).rgb; n+=1.0;
        }
        if(n>0.0) c=acc/n;
      }
    }
  }
  c=aces(c);
  c=mix(c*12.92,1.055*pow(c,vec3(0.41666))-0.055,step(vec3(0.0031308),c));
  c=(c-0.5)*1.07+0.5;
  float lum=dot(c,vec3(0.2126,0.7152,0.0722));
  c+=vec3(0.028,0.008,-0.022)*smoothstep(0.55,0.95,lum);
  vec2 q=vUv-0.5; c*=1.0-0.30*smoothstep(0.28,0.72,length(q));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-0.5)/255.0;
  gl_FragColor=vec4(c,1.0);
}`;

export function makePost(renderer, camera, quality) {
  const high = quality === 'high', half = THREE.HalfFloatType;
  const rtScene = new THREE.WebGLRenderTarget(1, 1, { type: half, samples: high ? 4 : 2 }); rtScene.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
  const rtAO = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false }), rtB = new THREE.WebGLRenderTarget(1, 1, { type: half, depthBuffer: false });
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.45, 1.5);
  const M = () => ({ value: new THREE.Matrix4() }), F = (v) => ({ value: v }), Vc = () => ({ value: new THREE.Color() }), V3 = () => ({ value: new THREE.Vector3() });
  const mat = (frag, uniforms, defines) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: frag, uniforms, defines, depthTest: false, depthWrite: false, toneMapped: false });
  const depth = F(rtScene.depthTexture), projInv = M(), viewInv = M(), proj = M();
  const ao = mat(AO, { tDepth: depth, projInv, proj, texel: F(new THREE.Vector2()) }, { TAPS: high ? 14 : 9 });
  const comp = mat(COMP, { tDepth: depth, projInv, proj, view: M(), viewInv, tColor: F(rtScene.texture), tAO: F(rtAO.texture), aoTexel: F(new THREE.Vector2()), camPos: V3(), sunDir: V3(), fogCol: Vc(), sunCol: Vc(), fogDens: F(0), baseY: F(0), time: F(0), ssrOn: F(1) }, { SSR_STEPS: high ? 34 : 22, BLUR_TAPS: high ? 12 : 8 });
  const fin = mat(FINAL, { tDepth: depth, projInv, viewInv, tColor: F(rtB.texture), prevVP: M(), subject: V3(), subjectR: F(0), shutter: F(0), exposure: F(1) }, { MB_TAPS: high ? 10 : 6 });
  const quad = new FullScreenQuad(comp), vp = new THREE.Matrix4(), lastPos = new THREE.Vector3(1e9, 0, 0);
  let lastScene = null;
  const pass = (m, target) => { quad.material = m; renderer.setRenderTarget(target); quad.render(renderer); };
  return {
    bloom,
    setSize(w, h, pr) {
      const W = Math.max(2, Math.floor(w * pr)), H = Math.max(2, Math.floor(h * pr)), hw = W >> 1, hh = H >> 1;
      rtScene.setSize(W, H); rtB.setSize(W, H); rtAO.setSize(hw, hh); bloom.setSize(W, H); ao.uniforms.texel.value.set(1 / W, 1 / H); comp.uniforms.aoTexel.value.set(1 / hw, 1 / hh); lastPos.x = 1e9;
    },
    /* o: sunDir, fogCol, sunCol, fogDens, baseY, time, ssr, exposure, bloom, shutter, subject, subjectR */
    render(scene, o) {
      const tm = renderer.toneMapping;
      renderer.setRenderTarget(rtScene); renderer.render(scene, camera);
      proj.value.copy(camera.projectionMatrix); projInv.value.copy(camera.projectionMatrixInverse); viewInv.value.copy(camera.matrixWorld);
      pass(ao, rtAO);
      const U = comp.uniforms; U.view.value.copy(camera.matrixWorldInverse); U.camPos.value.copy(camera.position); U.sunDir.value.copy(o.sunDir); U.fogCol.value.copy(o.fogCol); U.sunCol.value.copy(o.sunCol); U.fogDens.value = o.fogDens; U.baseY.value = o.baseY; U.time.value = o.time % 600; U.ssrOn.value = o.ssr ? 1 : 0;
      pass(comp, rtB);
      bloom.strength = o.bloom; bloom.render(renderer, null, rtB, 0, false);
      /* انتقال مفاجئ للكاميرا أو تبديل مشهد: لا ضبابية */
      const cut = scene !== lastScene || camera.position.distanceToSquared(lastPos) > 36; lastScene = scene; lastPos.copy(camera.position);
      const P = fin.uniforms; if (cut) P.prevVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      P.shutter.value = o.shutter; P.subjectR.value = o.subjectR; if (o.subject) P.subject.value.copy(o.subject); P.exposure.value = o.exposure;
      pass(fin, null);
      vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); P.prevVP.value.copy(vp);
      renderer.toneMapping = tm;
    }
  };
}
