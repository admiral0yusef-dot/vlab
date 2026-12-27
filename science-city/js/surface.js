/* واقعية الأسطح لكل خامات اللعبة: ثلاث طبقات ضجيج (كبيرة ومتوسطة وصغيرة) تحرّك اللون والنتوءات والخشونة،
   وغبار أسفل الجدران، ورقع وشقوق وبرك على الشارع، وصدأ وخدوش، ونفاذ الضوء في الورق والقماش، وظلال تلين بالبعد.
   كلها مولّدة بالبرنامج دون أي صور منزّلة. */
import { THREE, rng } from './core.js';

/* ---------- خامة ضجيج قابلة للتكرار: R كبيرة، G متوسطة، B حبيبات، A شقوق ---------- */
function noiseTex() {
  const N = 256, data = new Uint8Array(N * N * 4);
  const lattice = (cells, seed) => {
    const r = rng(seed), v = new Float32Array(cells * cells); for (let i = 0; i < v.length; i++) v[i] = r();
    return (x, y) => { const fx = x * cells / N, fy = y * cells / N, i = fx | 0, j = fy | 0; let a = fx - i, b = fy - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const p = (u, w) => v[(w % cells) * cells + (u % cells)]; return (p(i, j) * (1 - a) + p(i + 1, j) * a) * (1 - b) + (p(i, j + 1) * (1 - a) + p(i + 1, j + 1) * a) * b; };
  };
  const fbm = (base, seed) => { const o = [0, 1, 2, 3].map((k) => lattice(base << k, seed + k * 31)); return (x, y) => o[0](x, y) * 0.54 + o[1](x, y) * 0.26 + o[2](x, y) * 0.13 + o[3](x, y) * 0.07; };
  const A = fbm(5, 11), B = fbm(9, 71), C = fbm(7, 131), D = fbm(11, 197), grain = rng(3);
  const R = new Float32Array(N * N), G = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = y * N + x; R[k] = A(x, y); G[k] = B(x, y);
    const w = (D(x, y) - 0.5) * 34, crack = 1 - Math.min(1, Math.abs(C((x + w + N) % N, (y - w + N) % N) - 0.5) * 16);
    data[k * 4 + 2] = (grain() * 0.7 + B((x * 8) % N, (y * 8) % N) * 0.3) * 255; data[k * 4 + 3] = Math.max(0, crack) * 255;
  }
  /* توزيع منتظم: العتبة 0.9 تعني عُشر المساحة بالضبط */
  for (const [src, ch] of [[R, 0], [G, 1]]) { const order = Array.from(src.keys()).sort((a, b) => src[a] - src[b]); order.forEach((k, i) => { data[k * 4 + ch] = i / (N * N - 1) * 255; }); }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/* ---------- حقن المظلّلات ---------- */
const PARS = /* glsl */`
varying vec3 vSurfP;
#ifdef SURF_WALL
varying float vSurfH;
#endif
`;
const VERT = /* glsl */`
#ifdef SURF_LOCAL
  vSurfP = vec3(position);
#else
  { vec4 sw = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
    sw = batchingMatrix * sw;
  #endif
  #ifdef USE_INSTANCING
    sw = instanceMatrix * sw;
  #endif
    vSurfP = (modelMatrix * sw).xyz; }
#endif
#ifdef SURF_WALL
  vSurfH = surfH;
#endif
`;
const FRAG = /* glsl */`
#ifndef SURF_NONE
  float surfHeight = 0.0, surfRough = 0.0, surfMetal = 1.0, surfPuddle = 0.0;
  {
    vec3 sN = normalize(cross(dFdx(vSurfP), dFdy(vSurfP)));
    vec2 sUv = abs(sN.y) > 0.6 ? vSurfP.xz : vec2(vSurfP.x + vSurfP.z, vSurfP.y);
    vec4 n1 = texture2D(surfMap, sUv * 0.019), n2 = texture2D(surfMap, sUv * 0.13 + 0.31), n3 = texture2D(surfMap, sUv * 0.9);
    vec3 dust = vec3(0.30, 0.21, 0.12);
  #if defined(SURF_ROAD)
    float patchD = smoothstep(0.80, 0.82, n1.g), patchL = smoothstep(0.86, 0.875, texture2D(surfMap, sUv * 0.043 + 0.7).r);
    diffuseColor.rgb *= (0.95 + 0.10 * n3.b) * (0.93 + 0.14 * n2.g) * (1.0 - 0.34 * patchD) * (1.0 + 0.22 * patchL);
    float crack = smoothstep(0.55, 0.95, n2.a) * step(0.45, n1.r);
    diffuseColor.rgb *= 1.0 - 0.3 * crack;
    diffuseColor.rgb = mix(diffuseColor.rgb, dust * 0.75, smoothstep(0.55, 1.0, n1.r) * 0.28);
    surfHeight = n3.b * 0.55 + n2.g * 0.3 - crack * 0.9 + patchD * 0.2;
    surfRough = (n2.r - 0.5) * 0.2 - patchD * 0.12;
    float pm = texture2D(surfMap, sUv * 0.011 + 0.37).r + (n2.g - 0.5) * 0.10 + (n3.g - 0.5) * 0.025;
    float flatness = smoothstep(0.985, 0.997, abs(sN.y));
    surfPuddle = smoothstep(0.928 - 0.045 * surfWet, 0.968 - 0.045 * surfWet, pm) * flatness; /* حواف ناعمة، وتكبر مع المطر */ /* الجو صحو غالباً: البرك قليلة */
    float damp = smoothstep(0.91, 0.947, pm) * flatness * (1.0 - surfPuddle);
    diffuseColor.rgb *= 1.0 - 0.24 * damp - 0.5 * surfPuddle;
    surfRough -= damp * 0.45;
    surfHeight *= 1.0 - surfPuddle;
    diffuseColor.rgb *= 1.0 - 0.3 * surfWet * flatness;
    surfRough -= surfWet * 0.3;
  #elif defined(SURF_GROUND)
    diffuseColor.rgb *= (0.82 + 0.34 * n2.g) * (0.86 + 0.28 * n3.b);
    diffuseColor.rgb = mix(diffuseColor.rgb, dust, smoothstep(0.45, 0.95, n1.r) * 0.55);
    float stones = smoothstep(0.78, 0.9, n3.g); diffuseColor.rgb *= 1.0 + 0.35 * stones;
    surfHeight = n2.g * 0.7 + stones * 0.8 + n3.b * 0.4;
    surfRough = (n2.r - 0.5) * 0.12;
  #elif defined(SURF_WALL)
    vec4 st = texture2D(surfMap, vec2(sUv.x * 0.21, sUv.y * 0.016));
    float low = (1.0 - smoothstep(0.1, 1.3 + n2.g * 2.2, vSurfH)) * (0.65 + 0.35 * n3.b);
    float streak = smoothstep(0.66, 0.95, st.g) * 0.55;
    float facing = 1.0 - smoothstep(0.55, 0.7, abs(sN.y));
    diffuseColor.rgb *= (0.90 + 0.20 * n1.g) * (0.94 + 0.12 * n3.b);
    diffuseColor.rgb = mix(diffuseColor.rgb, dust * 0.55, clamp(low * 0.85 + streak * 0.3, 0.0, 1.0) * facing);
    float pit = smoothstep(0.86, 0.95, n3.g);
    surfHeight = n2.g * 0.5 + n3.b * 0.35 - pit * 0.6;
    surfRough = low * 0.4 + (n2.r - 0.5) * 0.22;
  #elif defined(SURF_PAINT)
    float sc = texture2D(surfMap, vec2(sUv.x * 0.28, sUv.y * 3.4)).a * step(0.62, n2.r);
    float low = (1.0 - smoothstep(0.25, 0.75 + n2.g * 0.3, vSurfP.y)) * (0.5 + 0.5 * n3.b);
    diffuseColor.rgb = mix(diffuseColor.rgb, dust * 0.7, low * 0.55);
    diffuseColor.rgb *= 0.97 + 0.06 * n2.g;
    surfRough = sc * 0.3 + low * 0.45 + (n2.r - 0.5) * 0.12;
    surfMetal = 1.0 - low * 0.7;
  #elif defined(SURF_METAL)
    float rust = smoothstep(0.72, 0.86, n2.r * 0.55 + n2.a * 0.2 + n3.g * 0.25);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.072, 0.022) * (0.7 + 0.6 * n3.b), rust);
    surfMetal = 1.0 - rust * 0.85;
    surfRough = rust * 0.5 + (n2.g - 0.5) * 0.18;
    surfHeight = rust * n3.b * 0.8;
  #elif defined(SURF_CLOTH)
    vec4 fold = texture2D(surfMap, vec2(sUv.x * SURF_SCALE * 1.7, sUv.y * SURF_SCALE * 0.55));
    vec4 weave = texture2D(surfMap, sUv * SURF_SCALE * 6.0);
    diffuseColor.rgb *= (0.93 + 0.14 * fold.g) * (0.95 + 0.10 * weave.b);
    surfHeight = fold.r * 0.9 + weave.b * 0.12;
    surfRough = (fold.g - 0.5) * 0.14;
  #elif defined(SURF_LEAF)
    diffuseColor.rgb *= (0.78 + 0.44 * n2.g) * (0.9 + 0.2 * n3.b);
    surfRough = (n3.b - 0.5) * 0.2;
  #else
    diffuseColor.rgb *= (0.90 + 0.20 * n1.g) * (0.93 + 0.14 * n2.g) * (0.95 + 0.10 * n3.b);
    float low = smoothstep(0.62, 0.95, n2.r);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * dust * 2.2, low * 0.22);
    surfHeight = n2.g * 0.35 + n3.b * 0.2 - smoothstep(0.82, 0.94, n3.g) * 0.35;
    surfRough = (n2.r - 0.5) * 0.26 + (n3.g - 0.5) * 0.1;
  #endif
  }
#endif
`;
const ROUGH = /* glsl */`
#ifndef SURF_NONE
  roughnessFactor = clamp(roughnessFactor + surfRough, 0.06, 1.0);
  roughnessFactor = mix(roughnessFactor, 0.03, surfPuddle);
#endif
`;
const METAL = /* glsl */`
#ifndef SURF_NONE
  metalnessFactor *= surfMetal;
#endif
`;
const BUMP = /* glsl */`
#ifndef SURF_NONE
  {
    float fade = (1.0 - smoothstep(18.0, 60.0, length(vViewPosition))) * smoothstep(0.2, 0.6, roughness * roughnessFactor / max(roughness, 0.001));
    vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx);
    float det = dot(sx, R1) * faceDirection;
    vec3 grad = sign(det) * (dFdx(surfHeight) * R1 + dFdy(surfHeight) * R2);
    normal = normalize(abs(det) * normal - grad * (SURF_BUMP * fade));
    #ifdef SURF_ROAD
      if (surfPuddle > 0.0) normal = normalize(mix(normal, normalize((viewMatrix * vec4(sN0, 0.0)).xyz), surfPuddle));
    #endif
  }
#endif
`;
const SSS = /* glsl */`
#if (defined(SURF_LEAF) || defined(SURF_CLOTH) || defined(SURF_SKIN)) && NUM_DIR_LIGHTS > 0
  {
    vec3 sunL = directionalLights[0].direction;
    float back = pow(max(dot(-geometryViewDir, sunL), 0.0), 3.0), thru = max(dot(-geometryNormal, sunL), 0.0);
    #if defined(SURF_LEAF)
      float amount = back * 0.75 + thru * 0.45; vec3 tint = vec3(1.25, 1.15, 0.45);
    #elif defined(SURF_SKIN)
      float amount = back * 0.22 + thru * 0.12; vec3 tint = vec3(1.5, 0.62, 0.42);
    #else
      float amount = back * 0.20 + thru * 0.14; vec3 tint = vec3(1.35, 0.98, 0.7);
    #endif
    reflectedLight.directDiffuse += diffuseColor.rgb * tint * directionalLights[0].color * amount * RECIPROCAL_PI * 1.6;
  }
#endif
`;
const ALPHA = /* glsl */`
#ifdef SURF_ROAD
  gl_FragColor.a = 1.0 - max(surfPuddle, surfWet * 0.5); /* ألفا = قابلية الانعكاس (تقرؤها سلسلة ما بعد الرسم) */
  gl_FragColor.rgb = mix(gl_FragColor.rgb, surfSky, surfFlat * max(surfPuddle, surfWet * 0.16) * (0.22 + 0.7 * pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0)));
#endif
#ifdef SURF_SHOPWIN
  gl_FragColor.a = 1.0 - 0.34 * (1.0 - smoothstep(0.07, 0.2, dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722))));
#endif
`;

/* ظل يلين كلما ابتعد عن الجسم الذي يصنعه (PCSS) */
const PCSS = /* glsl */`
      vec2 texel = vec2(1.0) / shadowMapSize;
      float ang = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
      float blockers = 0.0, depthSum = 0.0;
      for (int i = 0; i < SURF_BLOCKERS; i++) {
        float r = sqrt((float(i) + 0.5) / float(SURF_BLOCKERS)), a = float(i) * 2.39996323 + ang;
        float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + vec2(cos(a), sin(a)) * r * 11.0 * texel));
        if (d < shadowCoord.z) { blockers += 1.0; depthSum += d; }
      }
      if (blockers > 0.0) {
        float pen = clamp((shadowCoord.z - depthSum / blockers) * 130.0, 0.9, 13.0) * shadowRadius;
        float lit = 0.0;
        for (int i = 0; i < SURF_TAPS; i++) {
          float r = sqrt((float(i) + 0.5) / float(SURF_TAPS)), a = float(i) * 2.39996323 + ang + 1.7;
          lit += texture2DCompare(shadowMap, shadowCoord.xy + vec2(cos(a), sin(a)) * r * pen * texel, shadowCoord.z);
        }
        shadow = lit / float(SURF_TAPS);
      }
`;

export const WET = { value: 0 }; /* بلل الشارع 0..1 */
/* بلا سلسلة انعكاس (أجهزة ضعيفة): المي تعكس لون السماء داخل خامة الشارع نفسها */
export const WETSKY = { flat: { value: 0 }, sky: { value: new THREE.Color(0x9fb6d8) } };
let done = false;
export function installSurfaces(quality) {
  if (done) return; done = true;
  const C = THREE.ShaderChunk, tex = noiseTex();
  for (const k of ['standard', 'physical']) THREE.ShaderLib[k].uniforms.surfMap = { value: tex };
  const after = (name, code) => { C[name] = C[name] + '\n' + code; };
  C.common = C.common + '\n' + PARS;
  after('project_vertex', VERT);
  C.color_pars_vertex = C.color_pars_vertex + '\n#ifdef SURF_WALL\nattribute float surfH;\n#endif\n';
  C.map_pars_fragment = C.map_pars_fragment + '\n#ifdef STANDARD\nuniform sampler2D surfMap;\n#ifndef SURF_BUMP\n#ifdef SURF_WALL\n#define SURF_BUMP 0.02\n#else\n#define SURF_BUMP 0.035\n#endif\n#endif\n#ifndef SURF_SCALE\n#define SURF_SCALE 1.0\n#endif\n#ifdef SURF_ROAD\nuniform float surfWet, surfFlat;\nuniform vec3 surfSky;\n#endif\n#endif\n';
  C.color_fragment = C.color_fragment + '\n#ifdef STANDARD\n#ifdef SURF_ROAD\nvec3 sN0 = vec3(0.0, 1.0, 0.0);\n#endif\n' + FRAG + '\n#endif\n';
  C.roughnessmap_fragment = C.roughnessmap_fragment + '\n#ifdef STANDARD\n' + ROUGH + '\n#endif\n';
  C.metalnessmap_fragment = C.metalnessmap_fragment + '\n#ifdef STANDARD\n' + METAL + '\n#endif\n';
  if (quality !== 'low') C.normal_fragment_maps = C.normal_fragment_maps + '\n#ifdef STANDARD\n' + BUMP + '\n#endif\n'; /* على الهاتف: النتوءات المشتقة تظهر تحبيباً */
  C.lights_fragment_end = C.lights_fragment_end + '\n#ifdef STANDARD\n' + SSS + '\n#endif\n';
  C.opaque_fragment = C.opaque_fragment + '\n#ifdef STANDARD\n' + ALPHA + '\n#endif\n';
  const src = C.shadowmap_pars_fragment, a = src.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'), b = src.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', a);
  if (a >= 0 && b > a) C.shadowmap_pars_fragment = src.slice(0, a) + '#if defined( SHADOWMAP_TYPE_PCF )\n#define SURF_BLOCKERS ' + (quality === 'high' ? 12 : 8) + '\n#define SURF_TAPS ' + (quality === 'high' ? 20 : 12) + PCSS + '\n\t\t' + src.slice(b);
}

/* يحدد نوع سطح الخامة (قبل أول رسم) */
export function surf(mat, kind, extra) {
  if (!mat) return mat;
  const d = mat.defines || (mat.defines = {});
  if (kind) d['SURF_' + kind.toUpperCase()] = '';
  if (extra) Object.assign(d, extra);
  if (kind === 'road') mat.onBeforeCompile = (sh) => { sh.uniforms.surfWet = WET; sh.uniforms.surfFlat = WETSKY.flat; sh.uniforms.surfSky = WETSKY.sky; };
  mat.needsUpdate = true;
  return mat;
}
