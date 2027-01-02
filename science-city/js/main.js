import { noEmoji } from './noemoji.js';
import { createNewYear } from './newyear.js';
import { moveCapsule, showCapsule, updateCapsuleView } from './capsule.js';
import { THREE, $, S, save, resetSave, L, T, level, levelFloor, clamp, lerp, angLerp, rng, std, labelSprite, canvasTex, esc } from './core.js';
import { AREAS, PLACES, CHARS, CARS, PAINTS, NPCS, MISSIONS, area } from './data.js';
import { buildWorld, BOUNDS, EDGES, terrainH, groundY, edgesNear, nearestRoad, sidewalk, streetName, roadDist, route, collide, signalGreen, obstacles, POIS, POI_ICON, poiName, roundAt } from './world.js';
import { makeHuman, animHuman, CHAR_KEYS } from './actors.js';
import { makeCar, repairCar, setDetail } from './cars.js';
import { initRadio, STATIONS, setInCar as radioInCar, show as radioShow, seek as radioSeek, syncSound } from './radio.js';
import { initVehicles, updateVehicles, playerDrive, carAction, nearTarget, summon, setOwn, repairOwn, leaveAll, busy, slow, autoMove, hopIn, ejectDriver, pushOut, vehicles, peds, trafficNear, ownCar, propList, spawnAt, rollWheels, setAnchors, setNetClient, netSnapshot, netApply, netRemove, honkYield, traffic, trafficPrefs } from './vehicles.js';
import { loadModels } from './models.js';
import { initSecrets, updateSecrets, secretNear, secretUse, flying, flyStep, flyCamera, stopFlight, makePlane, flyYaw, flyKind } from './secret.js';
import { makeEnv } from './gfx.js';
import { makePost } from './post.js';
import { createCockpit } from './cockpit.js';
import { nearPump, updateGas } from './gas.js';
import { updateNurse } from './nurse.js';
import { ROSE_SPOT } from './rose.js';
import { nearShowroom, cullShowrooms, sellPrice } from './showroom.js';
const EVS = ['ev', 'evx', 'evpick', 'cyber'];
import { WET, WETSKY } from './surface.js';
import { soundscape } from './soundscape.js';
import { createLaw } from './law.js';
import { createRadar } from './radar.js';
import { setupControls } from './controls.js';
import { wheel, setupWheel, applyControls } from './wheel.js';
import { createNightLights } from './nightlights.js';
import { createCityLights } from './citylights.js';
import { installSurfaces } from './surface.js';
import { Sky } from '../lib/Sky.js';
import { buildInterior, EXPERIMENTS, quiz, q as mkq } from './labs.js';
import { engineCam, engineInfo, initAudio, engine, ambience, sfx, setSound, speak, narrate, playFirst, sfxHook, voice, crowd, footstep, farHorn, bird, cricket, siren, carHorn, airHorn, policeShout } from './audio.js';
import { UI } from './ui.js';
import { NET, nick } from './net.js';
import { createRide } from './ride.js';
import { createDelivery } from './delivery.js';
import { createJobs } from './jobs.js';
import { pushSnap, samplePeer, sendEvery } from './sync.js';
import * as G from './game.js';
import { createMenu, stats } from './menu.js';
import { watchVersion } from './update.js';
import { createVoice } from './voice.js';
import { createScienceQ } from './scienceq.js';
import { SCI } from './scilabs.js';
import { META } from './amman.js';
import { initBrt, updateBrt, nearStation, stations, paths as brtPaths, stationName } from './brt.js';
import { buildStores, nearStore, cullStores, createMarket, worn, STORES } from './market.js';
import { SHOPLIST } from './shops.js';
import { initHelpers, updateHelpers, nearHelper, helpTalk, helpers, helpedCount, nameOf } from './helpers.js';
import { initCrowd, updateCrowd, loiterers } from './crowd.js';
import { makeView, clampView, toScreen, toWorld, zoomAt, panBy, gestures } from './mapview.js';
import { abClamp } from './abdoun.js';

const TOUCH = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
const autoQ = () => (TOUCH ? 'low' : 'med'); // «عالية» تبقى اختياراً يدوياً من الإعدادات
const Q = () => (S.q === 'auto' ? autoQ() : S.q);
const QP = { low: { px: 1.75, shadow: 0, far: 460, cars: 11, peds: 11, crowd: 10, see: 70 }, med: { px: 1.4, shadow: 1024, far: 800, cars: 28, peds: 30, crowd: 22, see: 90 }, high: { px: 2, shadow: 2048, far: 1200, cars: 42, peds: 46, crowd: 30, see: 110 } };
const qp = () => QP[Q()];

/* ---------- العارض ---------- */
const canvas = $('#gl');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, /* تنعيم الحواف من العتاد: يلزم المقصورة لأنها ترسم فوق المشهد مباشرة */  powerPreference: 'high-performance' }); }
catch (e) { $('#loading').textContent = 'هذا المتصفح لا يدعم WebGL — افتح اللعبة في متصفح أحدث.'; throw e; }
let dynScale = 1, postRef = null, perfL = 0; // درجة التخفيف عند بطء الجهاز 0..3
const setPx = () => { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, perfL ? 1.25 : qp().px) * dynScale); renderer.setSize(innerWidth, innerHeight, false); if (postRef) postRef.setSize(innerWidth, innerHeight, renderer.getPixelRatio()); };
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = qp().shadow > 0; renderer.shadowMap.type = THREE.PCFShadowMap;
installSurfaces(Q());
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.4, 3200);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); setPx(); });
setPx();

/* بيئة انعكاس تتبع لون السماء، وسلسلة المعالجة في الجودة المتوسطة والعالية */
const env = makeEnv(renderer);
let post = Q() === 'low' ? null : makePost(renderer, camera, Q());
let envKey = '';
postRef = post;
if (post) { const p0 = post, fit = () => p0.setSize(innerWidth, innerHeight, renderer.getPixelRatio()); addEventListener('resize', fit); fit(); }
else { const v = document.createElement('div'); v.style.cssText = 'position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 58%,rgba(24,10,2,.34) 100%)'; canvas.after(v); }

window.ldSet(40, 80, 'جارٍ تجهيز السيارات…');
await loadModels(20000, (k, n) => window.ldSet(40 + 40 * k / n, 80));
window.ldSet(80, 90, 'جارٍ بناء مدينة عمّان…');
await new Promise((r) => setTimeout(r, 60)); /* نرسم العداد قبل البناء */
const W = buildWorld(scene, Q());

/* ---------- السماء والإضاءة والطقس ---------- */
const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x8a7a5c, 0.9); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d6, 2.2); scene.add(sun, sun.target);
if (qp().shadow) { sun.castShadow = true; sun.shadow.mapSize.set(qp().shadow, qp().shadow); const c = sun.shadow.camera; c.left = c.bottom = -80; c.right = c.top = 80; c.near = 10; c.far = 520; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.35; sun.shadow.radius = 1; }
scene.fog = new THREE.Fog(0xbfd3ea, 120, qp().far);
const sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 24, 14), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunD: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: new THREE.Color() }, cloud: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform vec3 top,hor,sunD,sunC;uniform float cloud,t;varying vec3 p;float H(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float N(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.0-2.0*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(p);float h=clamp(d.y*1.8,0.0,1.0);vec3 c=mix(hor,top,pow(h,0.8));float s=max(dot(d,sunD),0.0);c+=sunC*(smoothstep(0.9993,0.9997,s)*6.0+pow(s,24.0)*0.28);vec2 q=d.xz/(d.y+0.16)*1.7+vec2(t*0.006,0.0);float n=N(q)*0.55+N(q*2.3)*0.28+N(q*5.1)*0.17;float k=smoothstep(0.52-cloud*0.3,0.86,n)*smoothstep(0.01,0.16,d.y);c=mix(c,mix(hor*1.15,sunC*0.9+hor*0.35,pow(s,4.0)),k*0.85);gl_FragColor=vec4(c,1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); scene.add(sky);
const stars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 }));
{ const r = rng(5), p = []; for (let i = 0; i < 700; i++) { const a = r() * 6.283, y = 0.12 + r() * 0.85, k = Math.sqrt(1 - y * y); p.push(Math.cos(a) * k * 1600, y * 1600, Math.sin(a) * k * 1600); } stars.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); } scene.add(stars);
const rainGeo = new THREE.BufferGeometry(); { const p = []; for (let i = 0; i < 900; i++) { const x = (Math.random() - 0.5) * 60, y = Math.random() * 30, z = (Math.random() - 0.5) * 60; p.push(x, y, z, x, y - 0.8, z); } rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xbcd4f0, transparent: true, opacity: 0.55 })); rain.visible = false; scene.add(rain);
/* السماء الفيزيائية، وشمس الساعة الذهبية: منخفضة 17 درجة، أمام الكاميرا ومائلة لليسار */
const phys = new Sky(); phys.scale.setScalar(3000); phys.frustumCulled = false; scene.add(phys);
{ const u = phys.material.uniforms; u.turbidity.value = 3.6; u.rayleigh.value = 1.9; u.mieCoefficient.value = 0.0045; u.mieDirectionalG.value = 0.83; }
const GOLD = 0.72, GOLD_DIR = new THREE.Vector3(-0.73, 0.305, -0.61).normalize(), sunDir = new THREE.Vector3(), fogCol = new THREE.Color(), sunFog = new THREE.Color();
let fogDens = 0.0016;
let dayT = GOLD, weather = 'clear', weatherT = 90, wet = 0, rainK = 0, forced = null, drizzleT = 0; /* dayT: 0 منتصف الليل، 0.5 الظهر */
const C = (h) => new THREE.Color(h);
const KEYS = [[0, C(0x070a14), C(0x35252c), 0], [0.22, C(0x0c1736), C(0x3a2f48), 0], [0.27, C(0x5578b8), C(0xf4b183), 0.5], [0.36, C(0x2f6fd0), C(0xa9cdf5), 1], [0.62, C(0x2f6fd0), C(0xb6d4f4), 1], [0.68, C(0x3f78c8), C(0xe9cfa6), 0.92], [0.745, C(0x6a6fb5), C(0xf59e6b), 0.55], [0.775, C(0x34488c), C(0xe2603e), 0.3], [0.81, C(0x17214c), C(0x6a3a5c), 0.04], [1, C(0x070a14), C(0x35252c), 0]];
const skyTop = C(0), skyHor = C(0);
let night = 0, snowK = 0;
/* الثلج: نقاط تنزل حول الكاميرا */
const snowGeo = new THREE.BufferGeometry(); { const p = []; for (let i = 0; i < 1400; i++) p.push((Math.random() - 0.5) * 60, Math.random() * 30, (Math.random() - 0.5) * 60); snowGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.13, transparent: true, opacity: 0.95, depthWrite: false })); snow.visible = false; snow.frustumCulled = false; scene.add(snow);
const WHITE = C(0xffffff), DUSK = C(0xffa556), MOON = C(0x8fa8ff), LOWSUN = C(0xffb878), NOON = C(0xfff2dc), WINTER_SUN = C(0xe8eefc), W_TOP = C(0x6f87a8), W_HOR = C(0xc3cedb);
/* دورة اليوم: 12 دقيقة، والليل يمر أسرع */
/* توحيد العالم في اللعب الجماعي: الوقت والطقس والفصل وإشارات المرور من صاحب الغرفة */
let netW = null, sigOff = 0, trAt = -1e9, trSent = 0, ownSeason = null;
/* ساعة اللعبة: التوقيت من موقع الشمس (0.25 شروق السادسة، 0.5 الظهر، 0.75 غروب السادسة) */
let clockEl = null, clockMin = -1;
const clockText = () => { const min = Math.floor(dayT * 1440 / 5) * 5 % 1440; return String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); };
const clockTick = (d) => {
  const min = Math.floor(d * 1440 / 5) * 5 % 1440; if (min === clockMin && clockEl) return; clockMin = min;
  const top = document.getElementById('top'); if (!top) return;
  if (!clockEl) { clockEl = document.createElement('div'); clockEl.id = 'gclock'; clockEl.dir = 'rtl'; top.parentNode.appendChild(clockEl); }
  const h = Math.floor(min / 60), up = d > 0.25 && d < 0.75;
  const part = d < 0.2 || d >= 0.81 ? L('ليل', 'Night') : d < 0.3 ? L('شروق', 'Sunrise') : d < 0.46 ? L('الصبح', 'Morning') : d < 0.56 ? L('الظهر', 'Noon') : d < 0.69 ? L('العصر', 'Afternoon') : L('المغرب', 'Sunset');
  clockEl.className = 'hud ' + (up ? 'day' : 'night');
  clockEl.innerHTML = '<i></i><bdi dir="ltr">' + (h % 12 || 12) + ':' + String(min % 60).padStart(2, '0') + '</bdi> ' + (h < 12 ? L('ص', 'AM') : L('م', 'PM')) + ' · ' + part;
};
let ny = null;
const dayStep = (dt) => {
  if (netW) { dayT = netW.d; weather = netW.x; forced = null; weatherT = 30; } else if ((S.tm || 'auto') === 'auto') dayT = (dayT + dt / (dayT < 0.24 || dayT > 0.8 ? 420 : 840)) % 1; else dayT = +S.tm; };
function updateSky(dt) {
  dayStep(dt); const winter = S.season === 'winter';
    weatherT -= dt; if (weatherT < 0) { weatherT = 100 + Math.random() * 90; const r = Math.random(); weather = S.season === 'winter' ? (r < 0.3 ? 'clear' : r < 0.6 ? 'cloudy' : r < 0.82 ? 'rain' : r < 0.9 ? 'snow' : 'fog') : r < 0.94 ? 'clear' : 'cloudy'; }
  if (drizzleT > 0 && (drizzleT -= dt) <= 0) forced = null;
  const w = forced || weather; rainK = lerp(rainK, w === 'rain' ? 1 : 0, Math.min(1, dt * 0.7)); snowK = lerp(snowK, w === 'snow' ? 1 : 0, Math.min(1, dt * 0.5));
  /* الشارع يبتل بسرعة ويجف ببطء، فيبقى لامعاً بعد المطر */
  wet = w === 'rain' ? Math.min(1, wet + dt * 0.3) : Math.max(0, wet - dt * 0.03); WET.value = wet; WETSKY.flat.value = post ? 0 : 1; WETSKY.sky.value.copy(fogCol).lerp(sunFog, 0.12).multiplyScalar(0.8);
  let i = 0; while (dayT > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], k = (dayT - a[0]) / (b[0] - a[0]);
  skyTop.copy(a[1]).lerp(b[1], k); skyHor.copy(a[2]).lerp(b[2], k); let day = lerp(a[3], b[3], k); const gk = clamp(1 - Math.abs(dayT - GOLD) / 0.05, 0, 1); skyTop.lerp(C(0x3f78c8), gk); skyHor.lerp(C(0xf2c794), gk); day = lerp(day, 0.84, gk); night = 1 - day; const golden = gk > 0.5;
  if (winter) { skyTop.lerp(W_TOP.clone().multiplyScalar(0.15 + day * 0.85), 0.5); skyHor.lerp(W_HOR.clone().multiplyScalar(0.15 + day * 0.85), 0.45); }
  const gray = w === 'rain' ? 0.65 : w === 'cloudy' ? 0.45 : w === 'fog' ? 0.55 : w === 'snow' ? 0.6 : 0; const g = C(0x8b95a5).multiplyScalar(0.25 + day * 0.75); skyTop.lerp(g, gray); skyHor.lerp(g, gray * 0.8);
  sky.material.uniforms.top.value.copy(skyTop); sky.material.uniforms.hor.value.copy(skyHor); scene.fog.color.copy(skyHor);
  const vw = W.VIEW, far = w === 'fog' ? 260 : w === 'rain' || w === 'snow' ? vw * 0.6 : vw;
  if (post) { scene.fog.near = 1e6; scene.fog.far = 2e6; } else { scene.fog.far = lerp(scene.fog.far, far, dt); scene.fog.near = scene.fog.far * 0.12; }
  camera.far = 3300; camera.updateProjectionMatrix();
  const ang = (dayT - 0.25) * Math.PI * 2; const sx = Math.cos(ang), sy = Math.max(0.12 + 0.68 * clamp((0.75 - day) / 0.45, 0, 1), Math.sin(ang) * (winter ? 0.6 : 1));
  sun.shadow.intensity = lerp(clamp((day - 0.25) / 0.5, 0, 1), 1, gk); clockTick(dayT);
  sunDir.set(sx, sy, winter ? 0.75 : 0.4).normalize().lerp(GOLD_DIR, gk).normalize();
  const focus = player.inCar ? player.car.position : player.pos; sun.position.copy(focus).addScaledVector(sunDir, 260); sun.target.position.copy(focus);
  sun.intensity = lerp(0.25 + day * 2.1, 3.7, gk) * (1 - gray * 0.6) * (winter ? 0.8 : 1);
  if (day > 0.7) sun.color.copy(LOWSUN).lerp(NOON, Math.min(1, (day - 0.7) * 5)); else if (day > 0.2) sun.color.copy(LOWSUN); else sun.color.copy(MOON).lerp(LOWSUN, day * 5);
  sun.color.lerp(DUSK, gk); if (winter) sun.color.lerp(WINTER_SUN, 0.45 * day * (1 - gk));
  hemi.intensity = lerp(0.9 + day * 0.15, 0.85, gk); hemi.color.set(0xcfe4ff).lerp(C(0xaabfee), gk); hemi.groundColor.set(0x8a7a5c).lerp(C(0xa47350), gk);
  fogDens = lerp(fogDens, w === 'fog' ? 0.009 : w === 'rain' ? 0.0045 : w === 'snow' ? 0.004 : golden ? 0.0011 : winter ? 0.0014 : 0.0007, Math.min(1, dt * 0.8 + 0.02));
  fogCol.copy(skyHor).multiplyScalar(golden ? 0.85 : 0.95); sunFog.copy(sun.color).multiplyScalar(0.25 + day * (golden ? 0.95 : 0.8)).lerp(fogCol, gray);
  const clearDay = false; /* سماء عمّان زرقاء صافية: التدرّج أوضح من السماء الفيزيائية الباهتة */ phys.visible = clearDay; sky.visible = !clearDay;
  if (clearDay) { const u = phys.material.uniforms; u.sunPosition.value.copy(sunDir); u.cloud.value = 0.3 + gray; u.t.value = gameT; }
  scene.environmentIntensity = golden ? 0.72 : 0.15 + day * 0.65;
  const lit = golden ? 0.3 : night > 0.35 ? Math.min(1, (night - 0.35) * 2) : 0;
  W.airNight = lit > 0.3;
  W.wallMats.forEach((m, i) => { m.emissive.set(0xffd9a2); m.emissiveIntensity = lit * (i === 2 ? 0.34 : 0.72); });
  for (const m of W.signMats || []) m.emissiveIntensity = lit * 0.85;
  lights2.update(night, gameT, snowK, day, camera);
  { const U = sky.material.uniforms, low = 1 - Math.min(1, Math.max(0, Math.sin(ang)) * 1.6); U.sunD.value.set(sx, Math.max(-0.1, Math.sin(ang)), 0.45).normalize().lerp(GOLD_DIR, gk).normalize(); U.sunC.value.setRGB(1, 0.92 - low * 0.35, 0.8 - low * 0.55).multiplyScalar(day * (1 - gray)); U.cloud.value = (winter ? 0.45 : 0.22) + gray; U.t.value = gameT;
    const key = [Math.round(dayT * 60), Math.round(gray * 10), winter].join(); if (key !== envKey) { envKey = key; scene.environment = scene.userData.env = env(skyTop, skyHor, day * (1 - gray * 0.4), U.sunD.value); }
    for (const f of W.farMats) f.m.color.setHex(f.base).multiplyScalar(0.12 + day * 0.88).lerp(skyHor, f.mix); }
  for (const f of W.flags || []) { const q = f.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i); q.setZ(i, Math.sin(x * 0.42 - gameT * 3.2) * x * 0.055); } q.needsUpdate = true; f.geometry.computeVertexNormals(); }
  if (W.heli) { const a = gameT * 0.12, h = W.heli; h.g.position.set(h.cx + Math.cos(a) * 120, h.y + Math.sin(gameT * 0.7) * 3, h.cz + Math.sin(a) * 120); h.g.rotation.y = -a; h.rotor.rotation.y += dt * 22; } W.lampMat.emissiveIntensity = golden ? 2 : night > 0.35 ? 1.6 : 0; stars.material.opacity = Math.max(0, night - 0.6) * 2.5 * (1 - gray);
  sky.position.copy(camera.position); stars.position.copy(camera.position); phys.position.copy(camera.position);
  rain.visible = rainK > 0.05; if (rain.visible) { rain.position.set(camera.position.x, camera.position.y - 14, camera.position.z); const p = rainGeo.attributes.position; for (let j = 0; j < p.count; j += 2) { let y = p.getY(j) - dt * 28; if (y < 0) y += 30; p.setY(j, y); p.setY(j + 1, y - 0.8); } p.needsUpdate = true; rain.material.opacity = rainK * 0.42; }
  snow.visible = snowK > 0.05; if (snow.visible) { snow.position.set(camera.position.x, camera.position.y - 14, camera.position.z); const p = snowGeo.attributes.position; for (let j = 0; j < p.count; j++) { let y = p.getY(j) - dt * (2.2 + (j % 5) * 0.25); if (y < 0) y += 30; p.setY(j, y); p.setX(j, p.getX(j) + Math.sin(gameT * 1.3 + j) * dt * 0.5); } p.needsUpdate = true; snow.material.opacity = snowK; }
  W.roadMat.roughness = lerp(0.92, 0.5, wet); W.roadMat.metalness = wet * 0.15;
}

const lights2 = createCityLights(scene, W);

/* ---------- اللاعب ---------- */
const player = { pos: new THREE.Vector3(), h: 0, vy: 0, speed: 0, inCar: false, model: null, car: new THREE.Group(), carV: 0, carH: 0, emote: null, emoteT: 0 };
function setModel() { if (player.model) player.model.parent && player.model.parent.remove(player.model); const e = S.extra; player.model = makeHuman(S.char, { glasses: e.glasses, bag: e.bag, badge: e.badge, kit: worn() }); (cur ? cur.scene : scene).add(player.model); }
function setCar() { const d = CARS.find((c) => c.id === S.car) || CARS[0]; player.stats = d; setOwn(d, PAINTS[S.paint] !== undefined ? PAINTS[S.paint] : PAINTS[0]); }
let cur = null; /* المختبر الحالي أو null في المدينة */

/* مطر خفيف لمدة 20 ثانية، ثم يبقى الشارع مبلولاً */
function drizzle() { forced = 'rain'; drizzleT = 20; wet = Math.max(wet, 0.6); UI.toast(L('🌧️ مطر خفيف', '🌧️ Light rain')); }


/* ---------- المدخلات ---------- */
const keys = {}, joy = { x: 0, y: 0, id: null }, look = { yaw: 0, pitch: 0.24, id: null, lx: 0, ly: 0, t: 0 };
let spotsList = [], camMode = 0, zoom = 1, started = false, jumpReq = false, shakeK = 0, frameN = 0;
addEventListener('keydown', (e) => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  keys[e.code] = true; if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
  if (!started) return;
  if (e.code === 'Escape') { if (UI.open) UI.closeAll(); else menuInGame(); return; }
  if (e.code === 'Tab') { if (UI.open) UI.closeAll(); else menuInGame(); return; }
  if (UI.open || e.repeat) return;
  if (e.code === 'Digit5' || e.code === 'Numpad5') showCapsule(scene); if (e.code === 'KeyP') drizzle(); if (e.code === 'KeyE') interact(); if (e.code === 'KeyF') toggleCar(); if (e.code === 'KeyM') openMap(); if (e.code === 'KeyC') nextCam(); if (e.code === 'Space') jumpReq = true; if (e.code === 'KeyG') honk(); if (e.code === 'KeyT' && player.inCar) radioShow(); if (e.code === 'KeyR') tumble(); if (e.code === 'KeyO') nameTags(); if (e.code === 'KeyN' && player.inCar) radioSeek(1);
});
addEventListener('keyup', (e) => (keys[e.code] = false));
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
canvas.addEventListener('pointerdown', (e) => { initAudio(); if (look.id === null) { look.id = e.pointerId; look.lx = e.clientX; look.ly = e.clientY; canvas.setPointerCapture(e.pointerId); } });
canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== look.id) return; look.yaw -= (e.clientX - look.lx) * 0.0055 * S.sens; look.pitch = clamp(look.pitch + (e.clientY - look.ly) * 0.004 * S.sens, -0.05, 1.1); look.lx = e.clientX; look.ly = e.clientY; look.t = 2.5; });
const lookEnd = (e) => { if (e.pointerId === look.id) look.id = null; };
canvas.addEventListener('pointerup', lookEnd); canvas.addEventListener('pointercancel', lookEnd);
canvas.addEventListener('wheel', (e) => (zoom = clamp(zoom + e.deltaY * 0.001, 0.6, 2)), { passive: true });
{ const j = $('#joy'), k = j.querySelector('i'); const move = (e) => { const r = j.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } joy.x = x; joy.y = y; k.style.transform = 'translate(' + x * 34 + 'px,' + y * 34 + 'px)'; };
  j.addEventListener('pointerdown', (e) => { e.preventDefault(); initAudio(); joy.id = e.pointerId; j.setPointerCapture(e.pointerId); move(e); }); j.addEventListener('pointermove', (e) => { if (e.pointerId === joy.id) move(e); }); const end = (e) => { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; k.style.transform = ''; }; j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end); }
const hold = (id, code) => { const b = $(id); const on = (v) => (e) => { e.preventDefault(); keys[code] = v; }; b.addEventListener('pointerdown', on(true)); b.addEventListener('pointerup', on(false)); b.addEventListener('pointercancel', on(false)); b.addEventListener('pointerleave', on(false)); };
hold('#bGas', 'TouchGas'); hold('#bBrake', 'TouchBrake'); hold('#bDrift', 'TouchDrift');
$('#bJump').onclick = () => (jumpReq = true); $('#bUse').onclick = () => interact(); $('#bCar').onclick = () => toggleCar(); $('#bMap').onclick = () => openMap(); $('#bMenu').onclick = () => menuInGame(); $('#bCam').onclick = () => nextCam(); $('#bHorn').onclick = () => honk();
const nextCam = () => { camMode = (camMode + 1) % 5; look.t = 0; if (player.inCar) UI.toast([L('منظور قريب', 'Close view'), L('منظور بعيد', 'Far view'), L('من جوّا السيارة', 'Inside the car'), L('من فوق غطاء المحرك', 'Hood view'), L('منظور سينمائي', 'Cinematic view')][camMode], 1400); };
let hornN = 0;
let hornNet = 0;
const honk = () => { if (sfxHook.fn) sfxHook.fn('horn'); const ht = (player.veh || ownCar() || {}).type;
  if (player.inCar && player.veh) { honkYield(player.veh.x, player.veh.z, player.veh.yaw); if (performance.now() - hornNet > 1500) { hornNet = performance.now(); NET.send('horn', { x: Math.round(player.veh.x), z: Math.round(player.veh.z), h: Math.round(player.veh.yaw * 100) }); } } /* السيارات توسّع */ if (player.inCar && ht === 'police') { airHorn(1); setTimeout(() => { const t = policeShout(1, [7, 2, 0, 1, 6][hornN++ % 5]); if (t) UI.toast(t, 1800); }, 850); } else carHorn(ht); }; $('#prompt').onclick = () => interact();

let gameT = 0;
/* ما تحتاجه المركبات من اللعبة */
const vehEnv = { ghosts: () => ghostCars(), scene, W, camera, player, get cur() { return cur; }, get gameT() { return gameT + sigOff; }, took: (id) => NET.send('take', { id }), get night() { return night; }, get dayT() { return dayT; }, get wet() { return wet; }, get camYaw() { return look.yaw; }, get perf() { return perfL; }, get frame() { return frameN; },
  kick: (k) => (shakeK = Math.max(shakeK, k)), kmReset: () => (kmSafe = 0),
  moved: (d) => { kmAcc += d; kmSafe += d; if (kmAcc > 100) { G.daily('drive', Math.round(kmAcc)); kmAcc = 0; } if (kmSafe > 5000) { G.badge('safe'); S.safety = Math.min(100, S.safety + 10); kmSafe = 0; } } };

/* ---------- الشخصيات غير اللاعبة ---------- */
const npcs = NPCS.filter((n) => n.at !== 'hq').map((n, i) => {
  const a = area(n.at), m = makeHuman(n.model || n.char, {}); const sp = sidewalk(a.x + 6, a.z + 6), x = sp.x, z = sp.z; m.position.set(x, terrainH(x, z) + 0.3, z); scene.add(m);
  const s = labelSprite('💬 ' + T([n.ar, n.en]).split('—')[0].trim(), '#a7f3d0', 0.34); s.position.y = 2.5; m.add(s);
  return { n, m, x, z, hx: x, hz: z, i: 0, ph: i * 2 };
});
function updateNpcs(dt) {
  for (const o of npcs) {
    const d = Math.hypot(o.m.position.x - player.pos.x, o.m.position.z - player.pos.z); o.m.visible = d < 220; if (!o.m.visible) continue;
    /* جدول حركة: يمشي حول مكانه نهاراً ويقف عند اقتراب اللاعب */
    if (d < 7) { o.m.rotation.y = angLerp(o.m.rotation.y, Math.atan2(player.pos.x - o.m.position.x, player.pos.z - o.m.position.z), dt * 5); animHuman(o.m, d < 3.5 ? 'interact' : 'idle', gameT, dt, 0); }
    else { const phase = (gameT / 9 + o.ph) % 4, walking = night < 0.6 && phase < 2; const dir = phase < 1 ? 1 : -1, step = walking && roadDist(o.m.position.x + dir * 0.6, o.m.position.z) >= 0.35; /* لا ينزل عن الرصيف */
      if (step) { o.m.position.x += dir * dt * 1.1; o.m.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2; o.m.position.y = terrainH(o.m.position.x, o.m.position.z) + 0.3; } animHuman(o.m, step ? 'walk' : 'idle', gameT, dt, step ? 1.1 : 0); }
    o.x = o.m.position.x; o.z = o.m.position.z;
  }
}
function talk(n, extra) {
  const i = n._i || 0; n._i = i + 1; const line = T(n.say[i % n.say.length]);
  G.daily('talk', 1, n.id); player.emote = 'interact'; player.emoteT = 1.5;
  UI.panel('💬 ' + T([n.ar, n.en]), (el, close) => { el.innerHTML = '<p class="qq">' + line + '</p><div class="row"><button class="btn" data-s>' + L('استمع', 'Listen') + '</button><button class="btn pri" data-n>' + L('المزيد', 'More') + '</button></div>' + (extra || ''); narrate(el.querySelector('[data-s]'), n.id === 'rana' ? ['dr-' + (i % n.say.length + 1)] : [], line); el.querySelector('[data-n]').onclick = () => { close(); talk(n, extra); }; }, { cls: 'bottom' });
}

/* ---------- الأسرار: 20 ذرة ذهبية + كرات العلم ---------- */
const atoms = [], orbs = [];
{ const r = rng(314), g = new THREE.IcosahedronGeometry(0.55, 0), m = std(0xffd34d, { emissive: 0xb8860b, metalness: 1, roughness: 0.2 });
  for (let i = 0; i < 20; i++) { const a = AREAS[(i * 7 + 3) % AREAS.length]; let x, z; { const sp = sidewalk(a.x + (r() - 0.5) * 90, a.z + (r() - 0.5) * 90); x = sp.x; z = sp.z; }
    const mesh = new THREE.Group(); mesh.add(new THREE.Mesh(g, m)); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.05, 6, 30), m); ring.rotation.x = 1.2; mesh.add(ring); mesh.position.set(x, groundY(x, z) + 1.5, z); scene.add(mesh); atoms.push({ i, mesh, x, z }); if (S.orbs.includes(i)) mesh.visible = false; }
  const og = new THREE.SphereGeometry(0.8, 18, 14), om = std(0x22d3ee, { emissive: 0x0891b2, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 14; i++) { const ar = AREAS[(i * 5 + 2) % AREAS.length], e = nearestRoad(ar.x + 45, ar.z - 40), x = e.x, z = e.z; const mesh = new THREE.Mesh(og, om); mesh.position.set(x, groundY(x, z) + 2, z); scene.add(mesh); orbs.push({ i, mesh, x, z, cool: 0 }); }
}
function askOrb(k, done) {
  const it = G.ORBQ[k % G.ORBQ.length]; const ctx = { miss: 0 };
  UI.panel('🔵 ' + L('سؤال علمي', 'Science question'), (el, close) => quiz(el, [mkq(it[0][0], it[0][1], it[1])], ctx, () => { close(); done(ctx.miss === 0); }), { cls: 'bottom' });
}
function updatePickups(dt) {
  const me = player.pos;
  for (const a of atoms) { if (!a.mesh.visible) continue; a.mesh.rotation.y += dt * 2; if (Math.hypot(me.x - a.x, me.z - a.z) < 3) { a.mesh.visible = false; S.orbs.push(a.i); UI.coach('surprised', L('يا سلام! لقيت ذرّة ذهبية!', 'A golden atom! Sharp eyes.'), 'ar-10'); sfx('coin'); G.reward(20, 15, L('ذرة ذهبية ' + S.orbs.length + '/20', 'Golden atom ' + S.orbs.length + '/20')); G.daily('atom', 1); if (S.orbs.length >= 20) G.badge('atoms'); } }
  for (const o of orbs) { o.cool -= dt; o.mesh.visible = o.cool <= 0; if (!o.mesh.visible) continue; o.mesh.position.y = groundY(o.x, o.z) + 2 + Math.sin(gameT * 2 + o.i) * 0.3; if (!UI.open && Math.hypot(me.x - o.x, me.z - o.z) < 3) { o.cool = 240; slow(0.2); askOrb(o.i + S.done.length | 0 || o.i, (clean) => { G.reward(clean ? 30 : 10, clean ? 10 : 0); G.daily('orbq', 1); }); } }
}

/* ---------- المهمات ---------- */
let active = null; /* {m, stage: 0 اذهب، 1 تحدث، 2 جرّب، miss} */
const dest = { set: null, path: null, t: 0 };
const delivery = createDelivery({ S, save, L, UI, sfx, player, dest, flying: () => flying(), reroute: () => (routeT = 0) });
const jobs = createJobs({ S, save, L, UI, sfx, scene, player, dest, reroute: () => (routeT = 0), ownType: () => ownCar() && ownCar().type, restoreCar: () => setCar(), takeCar: (stats, color) => { delivery.cancel(true); stopAuto(); ride.cancel(); leaveAll(); player.inCar = false; player.stats = stats; setOwn(stats, color); summon(); hopIn(); } });
function startMission(id) {
  const m = MISSIONS.find((x) => x.id === id); if (!G.missionOpen(m)) return UI.toast(L('أنجز مهمتين أولاً', 'Finish two missions first'));
  active = { m, stage: cur && cur.id === m.lab ? 1 : 0, miss: 0 }; dest.set = null; if (cur && cur.id === 'earth') resetRocks();
  UI.closeAll(); UI.banner(T(m.title), T(m.ch)); UI.toast(T(m.story), 6000); routeT = 0; if (S.lang === 'ar') playFirst(['ms-' + mnum(id), 'm-' + mnum(id)]); if (cur && cur.id !== m.lab) UI.toast(L('اخرج من المبنى وتوجّه إلى الموقع', 'Leave the building and head to the location'));
}
function objective() {
  if (net.race && net.race.on) { const a = area(RACE[net.race.i]); return { text: L('السباق: ', 'Race: ') + L(a.ar, a.en) + ' (' + (net.race.i + 1) + '/' + RACE.length + ')', x: a.x, z: a.z }; }
  if (dest.set) return { text: (delivery.active ? '' : L('وجهتك: ', 'Destination: ')) + dest.set.name, x: dest.set.x, z: dest.set.z };
  if (active) { const p = PLACES[active.m.lab]; return { text: T(active.m.goals[active.stage]), x: p.x, z: p.z + doorZ(active.m.lab) }; }
  if (S.free) return { text: L('🕊️ لعب حر: اكبس على الخريطة 🗺️ واختار وين بدك تروح', '🕊️ Free play: tap the map and pick where to go'), x: player.pos.x, z: player.pos.z, free: true };
  const n = G.nextMission(), p = PLACES.hq; return { text: n ? L('اذهب إلى المقر أو افتح المهمات: ', 'Visit HQ or open Missions: ') + T(n.title) : L('أنهيت القصة! أعد اللعب للحصول على 3 نجوم', 'Story done! Replay for 3 stars'), x: p.x, z: p.z + 16 };
}
const doorZ = (k) => (k === 'hq' ? 15.5 : k === 'sea' ? 0 : 10);
function resetRocks() { if (!cur || !cur.props.rocks) return; for (const r of cur.props.rocks) { r.st.done = false; r.mesh.position.set(...r.home); r.mesh.scale.setScalar(1); r.mesh.visible = r.halo.visible = true; } }

/* ---------- المختبرات ---------- */
const interiors = {};
function enter(k) {
  if (!interiors[k]) { interiors[k] = buildInterior(k); interiors[k].scene.environment = scene.userData.env; interiors[k].scene.environmentIntensity = 0.5; }
  ride.cancel(); stopFlight(); leaveAll(); cur = interiors[k]; player.back = player.pos.clone(); player.pos.set(0, 0, cur.room.d / 2 - 2.6); player.h = Math.PI; player.inCar = false; look.yaw = Math.PI; look.pitch = 0.42; player.vy = 0; cur.scene.add(player.model); player.model.visible = true; sfx('door'); engine(false, 0, false);
  UI.banner(PLACES[k].icon + ' ' + L(PLACES[k].ar, PLACES[k].en), '');
  if (active && active.m.lab === k && active.stage === 0) active.stage = 1;
  if (k === 'earth') resetRocks();
}
function exitLab() {
  UI.closeAll(); const k = cur.id; cur = null; scene.add(player.model); player.pos.copy(player.back); player.h = 0; look.yaw = player.h + Math.PI; look.pitch = 0.24; sfx('door'); if (k) S.pos = [player.pos.x, player.pos.z]; save();
}
const mnum = (id) => ['chem', 'phys', 'bio', 'earth', 'sea'].indexOf(id) + 1;
/* أماكن البياعين والمحلات القريبة (تُحدَّث كل ثانية) */
let vSpots = [], vAt = 0;
function vendorSpots() {
  if (cur) return [];
  const now = performance.now(); if (now - vAt < 1000) return vSpots; vAt = now;
  const p = player.pos, near = (x, z) => Math.abs(x - p.x) < 30 && Math.abs(z - p.z) < 30;
  vSpots = [];
  for (const q of propList()) if (q.type === 'stall' && !q.flying && near(q.x, q.z)) vSpots.push({ key: q.key, x: q.x, z: q.z, stall: true });
  for (const s of STORES) if (s.x !== undefined && near(s.x, s.z)) vSpots.push({ key: 'st:' + s.id, x: s.x, z: s.z });
  for (const s of SHOPLIST) if (s[4] !== 'hotel' && near(s[0], s[1])) vSpots.push({ key: 'sh:' + s[0] + ',' + s[1], x: s[0], z: s[1] });
  return vSpots;
}
function mentor(k) {
  const m = MISSIONS.find((x) => x.lab === k);
  if (!m) return;
  if (!active || active.m !== m) { UI.panel(m.icon + ' ' + T(m.npc), (el, close) => { el.innerHTML = '<p class="qq">' + T(m.story) + '</p><button class="btn" data-s>' + L('استمع للمهمة', 'Listen to the mission') + '</button>' + (G.missionOpen(m) ? '<button class="btn pri" data-go>' + L(S.done[m.id] ? 'إعادة المهمة' : 'أقبل المهمة', S.done[m.id] ? 'Replay' : 'Accept mission') + '</button>' : '<p>' + L('أنجز مهمتين أولاً.', 'Finish two missions first.') + '</p>') + '<button class="btn" data-x>' + L('التجربة الكاملة في VLab', 'Full VLab experiment') + '</button>'; narrate(el.querySelector('[data-s]'), ['ms-' + mnum(m.id), 'm-' + mnum(m.id)], T(m.story)); const g = el.querySelector('[data-go]'); if (g) g.onclick = () => { close(); startMission(m.id); mentor(k); }; el.querySelector('[data-x]').onclick = () => openVlab(m.exp); }, { cls: 'bottom' }); return; }
  active.stage = Math.max(active.stage, 2);
  const lines = { chem: ['ثلاث قوارير بلا بطاقات. لا تتذوق ولا تشمّ: استخدم الكواشف على الطاولة.', 'Three unlabelled bottles. Never taste or smell: use the tests on the bench.'], phys: ['المضخة متوقفة. أصلح القطع ثم احسب المقاومة المطلوبة: R = V ÷ I', 'The pump is down. Repair the break, then find R = V ÷ I.'], bio: ['ضع العينة تحت المجهر وابدأ بالعدسة الصغرى ثم الكبرى.', 'Start with the low-power objective, then go higher.'], earth: ['ست عينات متناثرة على الأرض. اجمعها كلها ثم افحصها.', 'Six samples are scattered around. Collect them all, then test them.'], sea: ['ابدأ بالبيضة: كم ملحاً تحتاج لتطفو؟', 'Start with the egg: how much salt makes it float?'] };
  UI.panel('💬 ' + T(m.npc), (el, close) => { el.innerHTML = '<p class="qq">' + T(lines[k]) + '</p><div class="row"><button class="btn" data-s>' + L('استمع', 'Listen') + '</button><button class="btn pri" data-ok>' + L('فهمت', 'Got it') + '</button></div>'; narrate(el.querySelector('[data-s]'), ['mt-' + mnum(k)], T(lines[k])); el.querySelector('[data-ok]').onclick = close; }, { cls: 'bottom' });
}
function experiment() {
  if (S.lang === 'ar') voice(['chem', 'bio'].includes(cur && cur.id) ? 'ar-13' : 'ar-14', 1, 0, true);
  const m = MISSIONS.find((x) => x.lab === cur.id);
  if (!active || active.m !== m) return mentor(cur.id);
  if (active.stage < 2) return mentor(cur.id);
  player.emote = 'experiment'; player.emoteT = 9999; const ctx = { miss: active.miss }; stats().tries++; save();
  UI.panel(m.icon + ' ' + T(m.title), (el) => EXPERIMENTS[m.lab](el, cur, ctx, () => complete(m, ctx)), { cls: 'side', onClose: () => { if (active) active.miss = ctx.miss; if (player.emote === 'experiment') player.emote = null; } });
}
function complete(m, ctx) {
  const had = S.badges.slice(), best = stats().best; if (best[m.id] == null || ctx.miss < best[m.id]) best[m.id] = ctx.miss; const stars = G.finishMission(m, ctx.miss); const won = S.badges.filter((b) => !had.includes(b)).map((b) => L(G.BADGES[b][1], G.BADGES[b][2])); active = null; UI.closeAll(); player.emote = 'victory'; player.emoteT = 3.5; sfx('win'); UI._cm = null; UI.coach('happy', L('مبروك يا بطل، خلّصت المهمة!', 'Congratulations! Mission complete.'), 'ar-7');
  if (NET.room) NET.send('done', { m: m.id, stars });
  UI.panel('🏆 ' + L('تمت المهمة بنجاح', 'Mission complete'), (el, close) => {
    el.innerHTML = '<div class="stars">' + '★'.repeat(stars) + '<span>' + '★'.repeat(3 - stars) + '</span></div><p>' + T(m.title) + ' · ' + L('الأخطاء: ', 'Mistakes: ') + ctx.miss + '</p>' + (won.length ? '<p class="qq">' + L('إنجاز جديد: ', 'New achievement: ') + won.join('، ') + '</p>' : '') + '<p class="hint">' + (stars < 3 ? L('أعد المهمة دون أخطاء لتحصل على باقي المكافأة.', 'Replay without mistakes to earn the rest.') : L('إتقان كامل! تحقّق من المرآب.', 'Perfect! Check the garage.')) + '</p><div class="row"><button class="btn pri" data-c>' + L('متابعة', 'Continue') + '</button><button class="btn" data-x>📚 ' + L('التجربة الكاملة في VLab', 'Full VLab experiment') + '</button></div>';
    const nx = G.nextMission(); el.insertAdjacentHTML('beforeend', '<div class="row">' + (nx ? '<button class="btn pri" data-nx>' + L('المهمة التالية', 'Next mission') + '</button>' : '') + '<button class="btn" data-re>' + L('إعادة المهمة', 'Replay') + '</button><button class="btn" data-mm>' + L('القائمة الرئيسية', 'Main menu') + '</button></div>'); const b = el.querySelector('[data-nx]'); if (b) b.onclick = () => startMission(nx.id); el.querySelector('[data-re]').onclick = () => startMission(m.id); el.querySelector('[data-mm]').onclick = () => { close(); toMenu(); };
    el.querySelector('[data-c]').onclick = close; el.querySelector('[data-x]').onclick = () => openVlab(m.exp);
  });
}
/* تجربة المنصة نفسها داخل اللعبة ثم العودة */
function openVlab(sig) {
  /* خارج موقع المنصة (نسخة معاينة) لا توجد تجارب مضمّنة: نفتح الرابط في نافذة جديدة */
  if (!/(^|\.)vlabjo\.com$|^127\.|^localhost$/.test(location.hostname)) { UI.panel('📚 VLab', (el) => { el.innerHTML = '<p class="qq">' + L('التجربة الكاملة موجودة على منصة VLab.', 'The full experiment is on the VLab site.') + '</p><a class="btn pri" target="_blank" rel="noopener" href="https://www.vlabjo.com/?exp=' + encodeURIComponent(sig) + '&embed=1">' + L('افتحها في نافذة جديدة', 'Open in a new tab') + '</a>'; }, { stack: true }); return; }
  UI.panel('📚 VLab', (el) => { el.innerHTML = '<iframe class="vlab" title="VLab" sandbox="allow-scripts allow-same-origin allow-popups allow-forms" src="/?exp=' + encodeURIComponent(sig) + '&embed=1"></iframe><p class="hint">' + L('أغلق النافذة للعودة إلى المدينة. تقدّمك محفوظ.', 'Close to return to the city. Progress is saved.') + '</p>'; }, { cls: 'full', stack: true });
}

/* قائمة تجارب المادة حسب الصف، وتُفتح التجربة داخل اللعبة */
const SUBJECT = { chem: ['الكيمياء', 'Chemistry'], phys: ['الفيزياء', 'Physics'], bio: ['الأحياء', 'Biology'], earth: ['علوم الأرض', 'Earth science'] };
function openExps(sub) {
  if (!window.JG_EXPS) { const sc = document.createElement('script'); sc.src = './data/exps.js'; sc.onload = () => openExps(sub); sc.onerror = () => UI.toast(L('تعذّر تحميل التجارب، حاول مرة ثانية', 'Could not load the experiments, try again')); document.head.appendChild(sc); return; }
  const all = window.JG_EXPS.filter((e) => e[1] === sub), grades = [...new Set(all.map((e) => e[0]))].sort((a, b) => a - b);
  let g = grades.includes(S.expGrade) ? S.expGrade : grades[0];
  UI.panel(L('تجارب ', 'Experiments: ') + L(...SUBJECT[sub]), (el) => {
    const paint = () => {
      const items = all.filter((e) => e[0] === g);
      el.innerHTML = '<p class="hint">' + L('اختر صفك ثم التجربة', 'Pick your grade, then an experiment') + '</p><div style="display:flex;flex-wrap:wrap;gap:6px">' + grades.map((n) => '<button class="btn sm' + (n === g ? ' pri' : '') + '" data-g="' + n + '">' + L('الصف ', 'Grade ') + n + '</button>').join('') + '</div>' + items.map((e, i) => '<button class="btn wide" data-e="' + i + '" dir="rtl">' + e[2].split('|')[1].replace(/</g, '&lt;') + '</button>').join('');
      el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { g = S.expGrade = +b.dataset.g; save(); paint(); }));
      el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => openVlab(items[+b.dataset.e][2])));
    };
    paint();
  });
}
function openScience() {
  UI.panel(L('مباني العلوم', 'Science buildings'), (el) => {
    el.innerHTML = Object.keys(SUBJECT).map((k) => '<div class="li">' + L(PLACES[k].ar, PLACES[k].en) + ' (' + (1 + SCI.filter((q) => q.sub === k).length) + ')<span><button class="btn sm" data-go="' + k + '">' + L('روح عليه', 'Go there') + '</button> <button class="btn sm pri" data-x="' + k + '">' + L('التجارب', 'Experiments') + '</button></span></div>').join('');
    el.querySelectorAll('[data-x]').forEach((b) => (b.onclick = () => openExps(b.dataset.x)));
    el.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { UI.closeAll(); if (cur) exitLab(); const k = b.dataset.go, p = player.pos; /* أقرب فرع للمادة */ const at = [{ x: PLACES[k].x, z: PLACES[k].z + doorZ(k) + 3 }].concat(SCI.filter((q) => q.sub === k).map((q) => q.door)).sort((a, c) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(c.x - p.x, c.z - p.z))[0]; teleport(at.x, at.z); }));
  });
}

/* ---------- التفاعل ---------- */
let near = null;
function findNear() {
  const p = player.pos;
  if (ride.on) return ride.prompt();
  if (!cur) { const sn = secretNear(p, player.inCar); if (sn) return sn; }
  if (cur) { let best = null, bd = 1e9; for (const s of cur.stations) { if (s.done) continue; const d = Math.hypot(p.x - s.x, p.z - s.z); if (d < s.r && d < bd) { bd = d; best = s; } } return best ? { label: T(best.label), st: best } : null; }
  if ((!player.inCar || Math.abs(player.carV) < 3) && Math.abs(p.x - AUTOM.x) < 9 && p.z - AUTOM.z > 6 && p.z - AUTOM.z < 14) return { label: L('🏛️ متحف السيارات الملكي: تعرّف عليه', '🏛️ Royal Automobile Museum'), autom: 1 };
  if (!player.inCar || Math.abs(player.carV) < 3) { const sr = nearShowroom(p); if (sr) return { label: L('🚘 معرض السيارات: شراء وبيع', '🚘 Car showroom: buy & sell'), showroom: sr }; }
  if (player.inCar && Math.abs(player.carV) < 3) { const gs = nearPump(p); if (gs && player.veh) { const ev = EVS.includes(player.veh.type), full = cockpit.fuelOf(player.veh) > 0.97; return { label: full ? (ev ? L('🔋 البطارية مليانة', '🔋 Battery full') : L('⛽ الخزان مليان', '⛽ Tank is full')) : ev ? L('🔌 اشحن السيارة (5 عملات)', '🔌 Charge (5 coins)') : L('⛽ عبّي وقود (5 عملات)', '⛽ Fill up (5 coins)'), gas: gs }; } }
  if (player.inCar) { if (Math.abs(player.carV) >= 3) return null; const st = nearStore(p, 11); return { label: st ? L('انزل واشتري من ', 'Get out to shop at ') + L(st.ar, st.en) : L('انزل من السيارة', 'Get out'), car: 1 }; }
  for (const k in PLACES) { const pl = PLACES[k]; if (Math.hypot(p.x - pl.x, p.z - (pl.z + doorZ(k))) < 6) return { label: L('ادخل: ' + pl.ar, 'Enter: ' + pl.en), place: k }; }
  for (const q of SCI) if (Math.hypot(p.x - q.door.x, p.z - q.door.z) < 6) return { label: L('ادخل: ' + q.ar, 'Enter: ' + q.en), place: q.sub };
  for (const o of npcs) if (Math.hypot(p.x - o.x, p.z - o.z) < 3.6) return { label: L('تحدّث مع ', 'Talk to ') + T([o.n.ar, o.n.en]).split('—')[0], npc: o.n };
  const hp = nearHelper(p); if (hp) return { label: (S.helped[hp.d.id] ? L('تحدّث مع ', 'Talk to ') : L('ساعد ', 'Help ')) + nameOf(hp), help: hp };
  const shop = nearStore(p, 3.5); if (shop) return { label: L('اشتري من ', 'Shop at ') + L(shop.ar, shop.en), shop };
  const brt = nearStation(p); if (brt) return { label: L('اركب الباص السريع (5 عملات)', 'Take the BRT (5 coins)'), brt };
  const rd = ride.prompt(); if (rd) return rd;
  const t = nearTarget(p); if (t) return { label: t.label, car: 1 };
  return null;
}
function toggleCar() { if (cur || UI.open || flying()) return; if (ride.on) return ride.leave(); const was = player.inCar; carAction(); if (!was) { let n = 0; const iv = setInterval(() => { if (player.inCar && !cur) { clearInterval(iv); setTimeout(() => { if (player.inCar) scienceQ(); }, 700); } else if (++n > 30) clearInterval(iv); }, 400); } }
function interact() {
  if (UI.open) return; const n = near; if (!n) return;
  if (n.ride) return n.ride === 'off' ? ride.leave() : ride.join(n.ride); if (n.fly) return secretUse(n.fly); if (n.car) return toggleCar(); if (n.place) return enter(n.place); if (n.npc) return talk(n.npc);
  if (n.shop) return market.open(n.shop);
  if (n.showroom) return openShowroom(n.showroom);
  if (n.autom) return openAutom();
  if (n.brt) return openBrt(n.brt);
  if (n.gas) { const v = player.veh; if (!v || cockpit.fuelOf(v) > 0.97) return UI.toast(L('مليانة، ما بدها', 'Already full')); const pay = Math.min(5, Math.max(0, S.coins | 0)); S.coins -= pay; save(true); cockpit.refuel(v); sfx('coin'); return UI.toast(pay === 5 ? L('⛽ تعبّت 100% — دفعت 5 عملات', '⛽ Filled to 100% — 5 coins') : L('⛽ تعبّت 100% — هاي المرة على حسابنا', '⛽ Filled to 100% — on us')); }
  if (n.help) { player.emote = 'interact'; player.emoteT = 1.5; return helpTalk(n.help); }
  const s = n.st; player.emote = 'interact'; player.emoteT = 0.8;
  if (s.kind === 'exit') return exitLab(); if (s.kind === 'vlab') return openExps(cur.id); if (s.kind === 'exp') return experiment(); if (s.kind === 'mentor') return mentor(cur.id); if (s.kind === 'board') return openMissions(); if (s.kind === 'garage') return openGarage(); if (s.kind === 'multi') return openMulti(); if (s.kind === 'profile') return openProfile();
  if (s.kind === 'rana') return talk(NPCS[0], '<button class="btn pri" data-mb>📋 ' + L('لوحة المهام', 'Mission board') + '</button>');
  if (s.kind === 'rock') { s.done = true; const r = cur.props.rocks[s.i]; r.halo.visible = false; r.mesh.position.set(-3 + s.i * 1.2, 1.32, -2); r.mesh.scale.setScalar(0.7); sfx('coin'); UI.toast(L('عينة ', 'Sample ') + cur.props.rocks.filter((x) => x.st.done).length + '/6'); }
}
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-mb]')) openMissions(); });

/* ---------- الحركة والفيزياء ---------- */
let kmAcc = 0, kmSafe = 0;
function moveInput() {
  let x = 0, y = 0;
  if (keys.KeyW || keys.ArrowUp) y += 1; if (keys.KeyS || keys.ArrowDown) y -= 1; if (keys.KeyD || keys.ArrowRight) x += 1; if (keys.KeyA || keys.ArrowLeft) x -= 1;
  x += joy.x; y -= joy.y; if (keys.TouchLeft) x = -0.62; if (keys.TouchRight) x = 0.62; if (player.inCar && wheel.id !== null) x = wheel.x; if (keys.TouchGas || (keys.TouchDrift && player.inCar) || (player.inCar && (keys.ShiftLeft || keys.ShiftRight) && y >= 0)) y = 1; if (keys.TouchBrake) y = -1;
  return { x: clamp(x, -1, 1), y: clamp(y, -1, 1) };
}
function updateCar(dt, inp) {
  if (auto) { if (Math.abs(inp.x) > 0.3 || Math.abs(inp.y) > 0.3 || keys.Space) stopAuto(); else return autoStep(dt); }
  playerDrive(dt, inp, keys);
}
function updateWalk(dt, inp) {
  const run = keys.ShiftLeft || keys.ShiftRight || Math.hypot(joy.x, joy.y) > 0.92, sp = (run ? 7.5 : 3.4) * (cur ? 0.85 : 1), mag = Math.min(1, Math.hypot(inp.x, inp.y));
  const p = player.pos, from = { x: p.x, y: p.y, z: p.z };
  if (mag > 0.1) { const a = look.yaw + Math.atan2(-inp.x, inp.y); player.h = angLerp(player.h, a, Math.min(1, dt * 12)); p.x += Math.sin(a) * sp * mag * dt; p.z += Math.cos(a) * sp * mag * dt; }
  player.speed = mag > 0.1 ? sp * mag : 0;
  let floor = 0;
  if (cur) { p.x = clamp(p.x, -cur.room.w / 2 + 0.6, cur.room.w / 2 - 0.6); p.z = clamp(p.z, -cur.room.d / 2 + 0.6, cur.room.d / 2 - 0.5); for (const [x, z, hw, hd] of cur.solids) { const px = hw + 0.3 - Math.abs(p.x - x), pz = hd + 0.3 - Math.abs(p.z - z); if (px > 0 && pz > 0) { if (px < pz) p.x += Math.sign(p.x - x) * px; else p.z += Math.sign(p.z - z) * pz; } } }
  if (cur) { if (jumpReq && p.y <= floor + 0.05) player.vy = 5.4; player.vy -= 14 * dt; p.y += player.vy * dt; if (p.y <= floor) { p.y = floor; player.vy = 0; } }
  else {
    if (jumpReq && player.grounded) player.vy = 5.4;
    floor = moveCapsule(p, from, { x: p.x, z: p.z }, player, dt, 14, (q) => { pushOut(q, 0.32); q.x = clamp(q.x, BOUNDS.x0 + 4, BOUNDS.x1 - 4); q.z = clamp(q.z, BOUNDS.z0 + 4, BOUNDS.z1 - 4); abClamp(q, 0.35); });
    player.grounded = p.y <= floor + 0.05;
  }
  jumpReq = false;
  if (player.emoteT > 0) { player.emoteT -= dt; if (player.emoteT <= 0) player.emote = null; }
  if (mag > 0.1 && player.emote !== 'experiment') player.emote = null;
  player.model.position.copy(p); player.model.rotation.y = player.emote === 'experiment' ? Math.PI : player.h;
  animHuman(player.model, p.y > floor + 0.08 ? 'jump' : player.emote || (player.speed > 4.5 ? 'run' : player.speed > 0 ? 'walk' : 'idle'), gameT, dt, player.speed);
}

/* ترحيب عند الوصول إلى مبنى حصص أونلاين: مرة لكل زيارة */
let hisasIn = false, hisasT = 0;
function greetHisas(dt) {
  const h = W.hisas, el = $('#hisas'); if (!h || !el) return;
  const d = cur ? 1e9 : Math.hypot(player.pos.x - h.x, player.pos.z - h.z);
  if (!hisasIn && d < 70) { hisasIn = true; hisasT = 3; el.hidden = false; sfx('coin'); if (S.lang === 'ar') voice('ar-15', 1, 0, true); }
  else if (hisasIn && d > 130) hisasIn = false;
  if (hisasT > 0) { hisasT -= dt; if (hisasT <= 0 || cur) { hisasT = 0; el.hidden = true; } }
}
$('#hisas').addEventListener('click', () => { hisasT = 0; $('#hisas').hidden = true; });

/* ---------- الكاميرا ---------- */
const camPos = new THREE.Vector3(0, 60, 100), camT = new THREE.Vector3();
/* المنظور من جوّا السيارة */
const cockpit = createCockpit(); let inCab = false, cabHid = null, cabYaw = 0, cabSteer = 0;
let cabPrevV = 0, cabBrakeT = 0, cabUI = false, cabObjWas = false;
/* جودة المقصورة: من الإعدادات، وتنزل تلقائياً على الأجهزة البطيئة */
const cabQ = () => { const q = S.cq && S.cq !== 'auto' ? S.cq : Q() === 'high' ? 'high' : Q() === 'low' ? 'low' : 'med'; return (!S.cq || S.cq === 'auto') && perfL >= 2 ? 'low' : q; };
function cabHud(on) {
  if (on === cabUI) return; cabUI = on; document.body.classList.toggle('cab', on);
  const o = $('#obj'); if (on) { cabObjWas = o.classList.contains('min'); o.classList.add('min'); } else if (!cabObjWas) o.classList.remove('min');
}
let cabCar = null;
/* شاشة السيارة: خريطة اللعبة نفسها (شوارع وأماكن وموقعك) */
const cabMap = (g, w, h) => drawMap(g, w, h, player.pos.x, player.pos.z, miniScale, false);
function cabin(dt) {
  inCab = started && !preview && !cur && !ride.on && !flying() && player.inCar && !!player.veh && camMode === 2;
  const v = inCab ? player.veh : null;
  if (cabHid && (!v || cabHid !== v.m)) { cabHid.visible = true; cabHid = null; }
  cabHud(inCab);
  if (!v && cabCar) { cabCar.cabView = false; cabCar = null; }
  if (!v) { cabYaw = player.carH || 0; cabPrevV = player.carV || 0; if (camera.view) camera.clearViewOffset(); cockpit.reset(); return; }
  /* داخل المقصورة يلتصق النظر بمقدمة السيارة (ميلان خفيف فقط) حتى تبقى المقصورة كاملة أثناء اللف */
  if (look.t <= 0) { const off = Math.atan2(Math.sin(v.yaw - look.yaw), Math.cos(v.yaw - look.yaw)); look.yaw = v.yaw - clamp(off * Math.exp(-dt * 8), -0.03, 0.03); }
  if (cabCar && cabCar !== v) cabCar.cabView = false; cabCar = v; v.cabView = true; cabHid = v.m; v.m.visible = false;
  /* رفع الأفق قليلاً حتى يبقى الشارع مكشوفاً فوق التابلوه */
  const lift = camera.aspect < 0.9 ? 0.045 : 0.06; camera.setViewOffset(innerWidth, innerHeight, 0, Math.round(innerHeight * lift), innerWidth, innerHeight);
  /* دوران المقود: من عصا التوجيه، وعند القيادة الآلية من انعطاف السيارة نفسها */
  const turn = Math.atan2(Math.sin(v.yaw - cabYaw), Math.cos(v.yaw - cabYaw)) / Math.max(dt, 0.001); cabYaw = v.yaw;
  cabSteer = auto ? clamp(-turn * 1.2, -1, 1) : clamp(v.st || 0, -1, 1);
  const dv = (Math.abs(player.carV) - Math.abs(cabPrevV)) / Math.max(dt, 0.001); cabPrevV = player.carV; cabBrakeT = keys.Space || joy.y < -0.3 || keys.KeyS || keys.ArrowDown || dv < -9 ? 0.25 : cabBrakeT - dt;
  const st = S.radioOn ? STATIONS.find((s) => Math.abs(s.f - (S.radio || 95.3)) < 0.06) : null;
  cockpit.update(dt, camera, { map: cabMap, v, type: v.type, paint: v.color, quality: cabQ(), steer: cabSteer, speed: player.carV, pos: player.car.position, h: player.carH, yawOff: Math.atan2(Math.sin(v.yaw - look.yaw), Math.cos(v.yaw - look.yaw)),
    place: String(placeNow() || 'عمّان').replace(/^\s*أنت في:/, '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').split('·')[0].trim(), night: dayT < 0.23 || dayT > 0.79, amb: scene.fog.color, belted: !!(radar && radar.belted), braking: cabBrakeT > 0, gas: dv > 0.6 && !(cabBrakeT > 0),
    dmg: Math.min(1, v.m.userData.dmg || 0), drift: !!v.sliding, siren: v.type === 'police', radio: st ? L(st.ar, st.en) : '', clock: clockText(), dest: dest.set ? dest.set.name : '', destDist: dest.set ? Math.hypot(dest.set.x - player.pos.x, dest.set.z - player.pos.z) : 0 });
}
function updateCamera(dt) {
  if (!cur && flying()) return flyCamera(dt, camera, camPos);
  const p = player.pos; look.t -= dt;
  if (cur) {
    if (UI.open && player.emote === 'experiment') { const side = innerWidth > 760 ? (S.lang === 'ar' ? 1.9 : -1.9) : 0; camPos.lerp(new THREE.Vector3(side, 3.1, innerWidth > 760 ? 3.2 : 4.4), 1 - Math.pow(0.02, dt)); camT.set(side, innerWidth > 760 ? 1.1 : 0.2, -2); }
    else { const d = 5.2 * zoom; camPos.set(clamp(p.x + Math.sin(look.yaw + Math.PI) * d, -10.4, 10.4), 1.4 + look.pitch * 4.6, clamp(p.z + Math.cos(look.yaw + Math.PI) * d, -7.4, 11)); camT.set(p.x, p.y + 1.3, p.z); }
  } else if (ride.on) {
    if (look.t <= 0) look.yaw = angLerp(look.yaw, player.h, Math.min(1, dt * 3));
    const q = NET.peers[ride.driver], air = !!(q && q.fly), fx = Math.sin(look.yaw), fz = Math.cos(look.yaw), d = (air ? 19 : 7.4) * zoom, h = (air ? 8 : 2.5) + look.pitch * 3;
    camPos.lerp(new THREE.Vector3(p.x - fx * d, p.y + h, p.z - fz * d), 1 - Math.pow(0.0002, dt)); camT.set(p.x + fx * 3, p.y + 1.3, p.z + fz * 3);
  } else if (player.inCar) {
    /* الكاميرا بين مقدمة السيارة واتجاه حركتها: زاوية الانزلاق تبقى ظاهرة والطريق أمامك */
    if (look.t <= 0) look.yaw = angLerp(look.yaw, player.carH - clamp(player.veh.slip || 0, -1, 1) * 0.68, 1 - Math.exp(-dt * 3.6));
    const fx = Math.sin(look.yaw), fz = Math.cos(look.yaw);
    if (camMode === 2) { const tallV = player.veh.type === 'tank' || player.veh.L > 3, ey = tallV ? 2.35 : /sport|super|p911|race|muscle/.test(player.veh.type) ? 1.52 : /suv|x4|box4|lc70|rover|pickup|rescue/.test(player.veh.type) ? 2.0 : 1.75; camPos.set(p.x + Math.sin(player.carH) * 0.35, p.y + ey, p.z + Math.cos(player.carH) * 0.35); camT.set(camPos.x + fx * 20, p.y + ey - 1.9 + look.pitch * 4, camPos.z + fz * 20); }
    else if (camMode === 3) { const long = player.veh.type === 'tank' || player.veh.L > 3, f = long ? Math.max(0.5, player.veh.L - 1.6) : -0.2, hy = long ? 2.6 : /suv|x4|box4|lc70|rover|pickup|bigsuv/.test(player.veh.type) ? 2.2 : 1.8; camPos.set(p.x + Math.sin(player.carH) * f, p.y + hy, p.z + Math.cos(player.carH) * f); camT.set(camPos.x + fx * 20, camPos.y - (long ? 1.7 : 3.5) + look.pitch * 4, camPos.z + fz * 20); }
    else if (camMode === 4) { const k = performance.now() / 1000, a = player.carH + Math.PI + Math.sin(k * 0.17) * 2.3, d = (7.5 + Math.sin(k * 0.11) * 2 + Math.max(0, (player.veh.L || 2) - 2.2) * 1.5) * zoom; const want = new THREE.Vector3(p.x + Math.sin(a) * d, p.y + 2.1 + Math.sin(k * 0.23) * 0.9 + look.pitch * 3, p.z + Math.cos(a) * d); camPos.lerp(want, 1 - Math.pow(0.002, dt)); camT.set(p.x, p.y + 0.9, p.z); }
    else { const up = camera.aspect < 1, big = Math.max(0, (player.veh.L || 2) - 2.2), slipA = Math.min(1, Math.abs(player.veh.slip || 0)), d = ((camMode === 1 ? 17 : up ? 8.4 : 7.8) + big * 1.6 + slipA * 1.1) * zoom, h = (camMode === 1 ? 10 : (up ? 4.8 : 3.9) + big * 1.2) + look.pitch * 3; /* الكاميرا أعلى وتنظر لقدام: الشارع مكشوف للسائق */ const t = new THREE.Vector3(p.x - fx * d, p.y + h, p.z - fz * d); camPos.lerp(t, 1 - Math.pow(0.0002, dt)); camT.set(p.x + fx * 10, p.y + 1.0, p.z + fz * 10); }
  } else {
    const fx = Math.sin(look.yaw), fz = Math.cos(look.yaw), d = 3.5 * zoom * Math.cos(look.pitch), sx = -fz * 0.5, sz = fx * 0.5;
    const want = new THREE.Vector3(p.x - fx * d + sx, p.y + 1.55 + Math.sin(look.pitch) * 4.5 * zoom, p.z - fz * d + sz); collide(want, 0.3); camPos.lerp(want, 1 - Math.pow(0.00001, dt)); camT.set(p.x + fx * 1.5 + sx, p.y + 1.4, p.z + fz * 1.5 + sz);
  }
  /* زاوية رؤية كألعاب العالم المفتوح: أضيق ماشياً وأوسع قليلاً مع السرعة */
  const tall = camera.aspect < 1, fov = cur ? 62 : player.inCar && camMode === 2 && !ride.on ? (tall ? 84 : 68) : player.inCar && camMode === 4 && !ride.on ? (tall ? 56 : 44) : player.inCar ? (tall ? 68 : 55) + Math.min(10, Math.abs(player.carV) * 0.3) + (player.veh ? Math.min(4, Math.abs(player.veh.slip || 0) * 5) : 0) : tall ? 66 : 52;
  if (Math.abs(camera.fov - fov) > 0.3) { camera.fov += (fov - camera.fov) * Math.min(1, dt * 4); camera.updateProjectionMatrix(); }
  camera.position.copy(camPos); if (!cur) camera.position.y = Math.max(camera.position.y, terrainH(camPos.x, camPos.z) + 0.8); camera.lookAt(camT); updateGas(camera.position, player.pos); cullShowrooms(camera.position);
  if (shakeK > 0.004) { camera.position.x += (Math.random() - 0.5) * shakeK; camera.position.y += (Math.random() - 0.5) * shakeK; camera.position.z += (Math.random() - 0.5) * shakeK; shakeK *= Math.exp(-7 * dt); }
}

/* ---------- الملاحة والخرائط ---------- */
let routeT = 0, path = null; const arrowGeo = (() => { const sh = new THREE.Shape(); [[0, 0.42], [0.36, -0.08], [0.36, -0.34], [0, 0.12], [-0.36, -0.34], [-0.36, -0.08]].forEach(([x, y], i) => sh[i ? 'lineTo' : 'moveTo'](x, y)); const g = new THREE.ShapeGeometry(sh); g.rotateX(Math.PI / 2); return g; })(), routeDots = new THREE.InstancedMesh(arrowGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(0x00d9ff).multiplyScalar(1.25), transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }), 48); routeDots.count = 0; routeDots.frustumCulled = false; scene.add(routeDots);
const dot = new THREE.Object3D();
function updateRoute(dt) {
  routeT -= dt; const o = objective();
  if (routeT < 0) { routeT = 2.5; path = Math.hypot(o.x - player.pos.x, o.z - player.pos.z) > 25 ? route(player.pos.x, player.pos.z, o.x, o.z) : null; if (dest.set && !dest.set.keep && !path) { dest.set = null; UI.toast(L('وصلت إلى وجهتك', 'You arrived')); } }
  let n = 0;
  if (path) { let skip = 9; const wave = performance.now() / 110; for (let i = 0; i < path.length - 1 && n < 48; i++) { const [ax, az] = path[i], [bx, bz] = path[i + 1], len = Math.hypot(bx - ax, bz - az); let k = skip; for (; k < len && n < 48; k += 5) { const x = lerp(ax, bx, k / len), z = lerp(az, bz, k / len), big = 0.8 + 0.3 * Math.max(0, Math.sin(wave - n * 0.9)); dot.position.set(x, groundY(x, z) + 0.45, z); dot.rotation.set(0, Math.atan2(bx - ax, bz - az), 0); dot.scale.setScalar(big); dot.updateMatrix(); routeDots.setMatrixAt(n++, dot.matrix); } skip = k - len; } }
  routeDots.count = n; routeDots.instanceMatrix.needsUpdate = true;
}
/* أسماء الخريطة الكبيرة: تظهر تفاصيل أكثر كلما كبّرت، ولا يركب اسم فوق اسم */
const MINOR = /^c[1-8]$|jabal|weibdeh|theatre|mecca|madina|gardens|dakhliya|sweifieh|boulevard|ashraf/;
function mapNames(g, w, h, X, Y, z, roads) {
  const used = [], tags = [], fs = w < 500 ? 11 : 12;
  const free = (x0, y0, x1, y1) => { if (used.some((b) => x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1])) return false; used.push([x0, y0, x1, y1]); return true; };
  const inside = (x, y, m = 16) => x > -m && x < w + m && y > -m && y < h + m;
  const write = (t, x, y, color, px) => { g.font = '700 ' + px + 'px Cairo, Tahoma'; g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = 'rgba(8,14,28,.85)'; g.strokeText(t, x, y); g.fillStyle = color; g.fillText(t, x, y); };
  const text = (t, x, y, color, px) => { if (!inside(x, y)) return false; g.font = '700 ' + px + 'px Cairo, Tahoma'; const half = g.measureText(t).width / 2 + 3; if (!free(x - half, y - px * 0.65, x + half, y + px * 0.65)) return false; write(t, x, y, color, px); return true; };
  const spot = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const onTop = []; /* بالخريطة البعيدة أسماء المناطق تنرسم فوق النقاط */
  const areaNames = () => {
    for (const a of [...AREAS].sort((p, q) => MINOR.test(p.id) - MINOR.test(q.id))) { const x = X(a.x), y = Y(a.z); if (!inside(x, y)) continue; const on = S.visited.includes(a.id), t = L(a.ar, a.en), c = z < 1.8 ? '#ffffff' : on ? '#e2e8f0' : '#94a3b8', px = fs + (z < 1.8 ? 2 : z >= 2 ? 1 : 0); spot(x, y, 2.5, on ? '#e2e8f0' : '#8290a8'); const ty = text(t, x, y - 9, c, px) ? y - 9 : text(t, x, y + 15, c, px) ? y + 15 : null; if (ty !== null && far) onTop.push([t, x, ty, c, px]); }
  };
  const far = z < 1.2; /* الخريطة البعيدة: أسماء المناطق أولاً وبدون زحمة أيقونات */
  { const x = X(player.pos.x), y = Y(player.pos.z); free(x - 9, y - 9, x + 9, y + 9); } /* لا يغطي سهم اللاعب أي اسم */
  if (z < 1.8) areaNames();
  { const x = X(1215.6), y = Y(495.2); if (inside(x, y)) { const fw = w < 500 ? 18 : 26, fh = fw * 0.55, fx = x - fw / 2, fy = y - fh - 4; g.fillStyle = '#e2e8f0'; g.fillRect(fx - 1.5, fy, 1.5, fh + 6); ['#111', '#fff', '#0b7a3b'].forEach((c, i) => { g.fillStyle = c; g.fillRect(fx, fy + i * fh / 3, fw, fh / 3 + 0.5); }); g.fillStyle = '#c8102e'; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + fw * 0.45, fy + fh / 2); g.lineTo(fx, fy + fh); g.fill(); spot(fx + fw * 0.13, fy + fh / 2, fw * 0.045, '#fff'); free(fx - 2, fy, fx + fw, fy + fh); if (z >= 2) text(L('علم الأردن', 'Jordan Flag'), x, y + 8, '#fca5a5', 11); } }
  for (const k in PLACES) { const p = PLACES[k], x = X(p.x), y = Y(p.z); if (!inside(x, y)) continue; g.font = '17px sans-serif'; g.fillStyle = '#fff'; g.fillText(p.icon, x, y); free(x - 10, y - 10, x + 10, y + 10); if (z >= 3) tags.push([L(p.ar, p.en), x, y, '#7dd3fc']); }
  for (const q of SCI) { const x = X(q.x), y = Y(q.z); if (!inside(x, y)) continue; if (far) { spot(x, y, 3, '#c084fc'); continue; } g.fillStyle = '#' + PLACES[q.sub].color.toString(16).padStart(6, '0'); g.beginPath(); g.arc(x, y, 11, 0, 6.2832); g.fill(); g.font = '14px sans-serif'; g.fillStyle = '#fff'; g.fillText(PLACES[q.sub].icon, x, y); free(x - 8, y - 8, x + 8, y + 8); tags.unshift([L(PLACES[q.sub].ar, PLACES[q.sub].en), x, y, '#fde68a']); }
  for (const s of STORES) { /* المحلات التي تشتري منها */
    if (s.x === undefined) continue; const x = X(s.x), y = Y(s.z); if (!inside(x, y)) continue; if (far) { spot(x, y, 3, '#22c55e'); continue; } spot(x, y, 11, '#fff'); spot(x, y, 9.5, '#16a34a'); g.font = '12px sans-serif'; g.fillStyle = '#fff'; g.fillText('🛒', x, y + 1); free(x - 9, y - 9, x + 9, y + 9); if (z >= 0.55) tags.unshift([L(s.ar, s.en), x, y, '#86efac']);
  }
  for (const o of helpers) {
    const x = X(o.x), y = Y(o.z), done = S.helped[o.d.id]; if (!inside(x, y) || (done && z < 3)) continue;
    if (z < 2) { spot(x, y, 3, '#fb923c'); continue; }
    spot(x, y, 10, done ? '#166534' : '#c2410c'); g.font = '13px sans-serif'; g.fillStyle = '#fff'; g.fillText(o.d.icon, x, y + 1); free(x - 10, y - 10, x + 10, y + 10); if (z >= 4) tags.push([nameOf(o), x, y, '#fdba74']);
  }
  for (const [t, x, y, color] of tags) if (!text(t, x, y + 18, color, fs)) text(t, x, y - 18, color, fs);
  if (z >= 1.8) areaNames();
  if (z >= 2.2) for (const l of W.labels) { if (!l.userData.name) continue; const x = X(l.position.x), y = Y(l.position.z); if (!inside(x, y)) continue; spot(x, y, 3, '#fde68a'); text(l.userData.name, x, y + 10, '#fde68a', fs - 1); }
  for (const p of POIS) if (p.k === 'flag' || p.k === 'secret') { const x = X(p.x), y = Y(p.z); if (inside(x, y, -4)) text(POI_ICON[p.k] + ' ' + poiName(p), x, y, '#fde68a', fs); }
  if (z >= 0.45 && z < 5) for (const p of POIS) if (p.k === 'hood') text(poiName(p), X(p.x), Y(p.z), '#94a3b8', fs);
  if (z >= 2.6) { let n = 0; for (const p of POIS) { if (p.k === 'flag' || p.k === 'secret' || p.k === 'hood' || (z < 4 && p.k !== 'old' && p.k !== 'museum' && p.k !== 'uni' && p.k !== 'mall' && p.k !== 'air' && p.k !== 'fuel' && p.k !== 'cars')) continue; const x = X(p.x), y = Y(p.z); if (!inside(x, y, -4)) continue; if (text(POI_ICON[p.k] + ' ' + poiName(p), x, y, '#e2e8f0', fs - 1) && ++n >= 60) break; } }
  for (const q of onTop) write(...q);
  /* أسماء الشوارع تدريجياً: الرئيسية أولاً، ثم الفرعية، ثم كل شارع ظاهر كلما قرّبنا */
  if (z < 1.8) return;
  const maxC = z < 2.8 ? 1 : z < 4.5 ? 3 : 9, lim = z < 2.8 ? 14 : z < 4.5 ? 34 : 90;
  const best = new Map(); /* لكل شارع قطعة في كل مربع من الشاشة حتى يتكرر اسم الشارع الطويل */
  for (const e of roads) { if (e.c > maxC || e.tunnel) continue; const name = streetName(e); if (!name) continue; const x = X((e.a.x + e.b.x) / 2), y = Y((e.a.z + e.b.z) / 2); if (!inside(x, y, -12)) continue; const k = name + '|' + Math.floor(x / 260) + ',' + Math.floor(y / 260), o = best.get(k); if (!o || e.len > o.e.len) best.set(k, { e, x, y, name }); }
  let count = 0;
  for (const o of [...best.values()].sort((p, q) => p.e.c - q.e.c || q.e.len - p.e.len)) {
    let ang = Math.atan2(o.e.b.z - o.e.a.z, o.e.b.x - o.e.a.x); if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
    g.font = '700 ' + (fs - 1) + 'px Cairo, Tahoma'; const half = g.measureText(o.name).width / 2 + 3, c = Math.abs(Math.cos(ang)), sn = Math.abs(Math.sin(ang)), hx = half * c + 7 * sn, hy = half * sn + 7 * c;
    if (!free(o.x - hx, o.y - hy, o.x + hx, o.y + hy)) continue;
    g.save(); g.translate(o.x, o.y); g.rotate(ang); write(o.name, 0, 0, '#cbd5e1', fs - 1); g.restore(); if (++count >= lim) break;
  }
}
/* big = 0 للخريطة الصغيرة، وللكبيرة = مقدار التكبير (1 = المدينة كلها) */
function drawMap(g, w, h, cx, cz, scale, big) {
  g.clearRect(0, 0, w, h); g.fillStyle = '#101c30'; g.fillRect(0, 0, w, h); const X = (x) => w / 2 + (x - cx) * scale, Y = (z) => h / 2 + (z - cz) * scale;
  const hw = w / 2 / scale + 60, hh = h / 2 / scale + 60;
  const roads = big ? EDGES.filter((e) => !(Math.max(e.a.x, e.b.x) < cx - hw || Math.min(e.a.x, e.b.x) > cx + hw || Math.max(e.a.z, e.b.z) < cz - hh || Math.min(e.a.z, e.b.z) > cz + hh)) : edgesNear(cx, cz, w / scale / 2);
  g.lineCap = 'round';
  const minor = big && big < 2 ? (big < 0.9 ? 2 : 3) : 9; /* عند تصغير الخريطة نرسم الشوارع الكبيرة فقط */
  for (const [color, thin, wide, match] of [['#33425c', big ? 0.35 : 2, 5, (c) => c >= 4], ['#6b7f9f', big ? 0.9 : 3, 8, (c) => c === 3 || c === 2], ['#d9b45a', big ? 1.8 : 4, 11, (c) => c < 2]]) {
    g.strokeStyle = color; g.lineWidth = big ? Math.max(thin, wide * scale) : thin * clamp(scale / 0.36, 0.7, 2);
    g.beginPath(); for (const e of roads) if (e.c <= minor && match(e.c)) { g.moveTo(X(e.a.x), Y(e.a.z)); g.lineTo(X(e.b.x), Y(e.b.z)); } g.stroke(); }
  g.strokeStyle = '#ef4444'; g.lineWidth = big ? 3 : 2; for (const q of brtPaths) { g.beginPath(); q.forEach(([x, z], i) => (i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z)))); g.stroke(); }
  if (path) { g.strokeStyle = '#22d3ee'; g.lineWidth = big ? 4 : 3; g.beginPath(); path.forEach(([x, z], i) => (i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z)))); g.stroke(); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (big) mapNames(g, w, h, X, Y, big, roads);
  else {
    for (const o of helpers) if (!S.helped[o.d.id]) { g.fillStyle = '#fb923c'; g.beginPath(); g.arc(X(o.x), Y(o.z), 3.5, 0, 7); g.fill(); }
    for (const k in PLACES) { const p = PLACES[k]; g.font = '13px sans-serif'; g.fillStyle = '#fff'; g.fillText(p.icon, clamp(X(p.x), 9, w - 9), clamp(Y(p.z), 9, h - 9)); }
    for (const s of STORES) if (s.x !== undefined && Math.hypot(X(s.x) - w / 2, Y(s.z) - h / 2) < w / 2) { g.fillStyle = '#22c55e'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(X(s.x), Y(s.z), 4.5, 0, 7); g.fill(); g.stroke(); }
    for (const q of SCI) { if (Math.hypot(X(q.x) - w / 2, Y(q.z) - h / 2) < w / 2) { g.font = '13px sans-serif'; g.fillStyle = '#fff'; g.fillText(PLACES[q.sub].icon, X(q.x), Y(q.z)); } }
  }
  { const x = X(ROSE_SPOT.x), y = Y(ROSE_SPOT.z); if (x > 8 && y > 8 && x < w - 8 && y < h - 8) { /* علامة شركة الوردة البيضاء */
    g.fillStyle = '#2b2a86'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, big ? 8 : 5.5, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#fff'; const a = big ? 4.5 : 3; g.fillRect(x - a, y - 1.2, a * 2, 2.4); g.fillRect(x - 1.2, y - a, 2.4, a * 2);
    if (big >= 1) { const n = L('الوردة البيضاء', 'White Rose'); g.font = '800 12px Cairo, Tahoma, sans-serif'; const tw = g.measureText(n).width + 8; g.fillStyle = '#000c'; g.fillRect(x - tw / 2, y - 27, tw, 16); g.fillStyle = '#fff'; g.fillText(n, x, y - 19); } } }
  const o = objective(); g.fillStyle = '#fde047'; g.beginPath(); if (!o.free) g.arc(clamp(X(o.x), 6, w - 6), clamp(Y(o.z), 6, h - 6), 5, 0, 7); g.fill();
  drawPeers(g, w, h, X, Y, big);
  g.save(); g.translate(X(player.pos.x), Y(player.pos.z)); g.rotate(Math.PI - player.h); g.fillStyle = '#facc15'; g.strokeStyle = '#000'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 7); g.lineTo(0, 4); g.lineTo(-6, 7); g.closePath(); g.fill(); g.stroke(); g.restore();
}
/* كل زميل بلون ثابت واسمه، وإذا كان خارج الخريطة الصغيرة يظهر سهم على طرفها باتجاهه */
const PEER_COLORS = ['#ff2d95', '#22e55c', '#38bdf8', '#ff8a00', '#c084fc', '#ff4d4d', '#ffffff', '#2dd4bf'];
function drawPeers(g, w, h, X, Y, big) {
  const ids = Object.keys(NET.peers).sort(), R = big ? 10 : 8, pulse = 1 + 0.18 * Math.sin(performance.now() / 180);
  ids.forEach((id, i) => {
    const p = NET.peers[id]; if (p.x === undefined) return;
    const col = PEER_COLORS[i % PEER_COLORS.length], name = String(p.name || '…').slice(0, 12);
    let x = X(p.x), y = Y(p.z); const dx = x - w / 2, dy = y - h / 2;
    let out = x < R || x > w - R || y < R || y > h - R;
    if (!big) { const lim = Math.min(w, h) / 2 - R - 3, d = Math.hypot(dx, dy); out = d > lim; if (out) { x = w / 2 + dx / d * lim; y = h / 2 + dy / d * lim; } }
    else if (out) return;
    g.save(); g.translate(x, y);
    g.fillStyle = col; g.strokeStyle = '#000'; g.lineWidth = 2;
    if (out) { g.rotate(Math.atan2(dy, dx)); g.beginPath(); g.moveTo(R + 3, 0); g.lineTo(-R * 0.7, R * 0.85); g.lineTo(-R * 0.7, -R * 0.85); g.closePath(); g.fill(); g.stroke(); }
    else {
      g.globalAlpha = 0.35; g.beginPath(); g.arc(0, 0, R * 1.5 * pulse, 0, 7); g.fill(); g.globalAlpha = 1;
      g.beginPath(); g.arc(0, 0, R * 0.8, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.stroke();
    }
    g.restore();
    if (!out) { g.font = (big ? '800 13px' : '800 10px') + ' Cairo, Tahoma, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const ty = y - R * 1.8, tw = g.measureText(name).width + 8; g.fillStyle = '#000c'; g.fillRect(x - tw / 2, ty - 8, tw, 16); g.fillStyle = col; g.fillText(name, x, ty); }
  });
}
/* مقياس مرجعي (بكسل/متر) حتى تظهر الأسماء بنفس درجة التكبير على الهاتف والحاسوب */
const MAPREF = 0.09;
/* ---------- البحث في الخريطة: مناطق وأماكن ومحلات وشوارع ---------- */
const arNorm = (t) => String(t || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^0-9a-z\u0621-\u064A]+/g, ' ').trim();
let searchIdx = null;
function searchList() {
  if (searchIdx) return searchIdx;
  const out = [], seen = new Set(), add = (ar, en, x, z, icon, extra) => { if (!(ar || en) || !Number.isFinite(x)) return; const k = arNorm(ar || en) + '|' + Math.round(x / 150) + '|' + Math.round(z / 150); if (seen.has(k)) return; seen.add(k); out.push(Object.assign({ ar: ar || en, en: en || ar, x, z, icon, q: (arNorm(ar) + ' ' + arNorm(en)).trim() }, extra)); };
  for (const a of AREAS) add(a.ar, a.en, a.x, a.z, '🏘️', { id: a.id });
  for (const id in PLACES) add(PLACES[id].ar, PLACES[id].en, PLACES[id].x, PLACES[id].z + doorZ(id), '📍', { id, place: 1 });
  for (const q of SCI) add(q.ar, q.en, q.door.x, q.door.z, '🔬', { id: q.sub, place: 1 });
  for (const p of POIS) add(p.ar, p.en, p.x, p.z, POI_ICON[p.k] || '📍');
  for (const t of STORES) add(t.ar, t.en, t.x, t.z, '🛒');
  add(ROSE_SPOT.ar, ROSE_SPOT.en, ROSE_SPOT.x, ROSE_SPOT.z, '🏥', { exact: true, face: ROSE_SPOT.face, q: arNorm(ROSE_SPOT.ar + ' ' + ROSE_SPOT.en + ' ' + ROSE_SPOT.keys) });
  for (const l of W.labels) if (Math.hypot(l.position.x - ROSE_SPOT.x, l.position.z - ROSE_SPOT.z) > 18) add(l.userData.name, '', l.position.x, l.position.z, '📍');
  const st = new Map(); for (const e of EDGES) { if (!e.name || e.tunnel) continue; let a = st.get(e.name); if (!a) st.set(e.name, (a = [])); a.push(e); }
  for (const [n, list] of st) {
    const nm = META.names[n]; if (!nm) continue;
    let cx = 0, cz = 0; for (const e of list) { cx += (e.a.x + e.b.x) / 2; cz += (e.a.z + e.b.z) / 2; } cx /= list.length; cz /= list.length;
    const d = (e) => Math.hypot((e.a.x + e.b.x) / 2 - cx, (e.a.z + e.b.z) / 2 - cz), m = list.reduce((b, e) => (d(e) < d(b) ? e : b));
    add(nm[0], nm[1], (m.a.x + m.b.x) / 2, (m.a.z + m.b.z) / 2, '🛣️', { street: 1 });
  }
  return (searchIdx = out.filter((t) => t.exact || !arNorm(t.ar).includes('ورده البيضا'))); /* نتيجة واحدة للشركة تصل إلى بابها */
}
function searchPlaces(text) {
  const words = arNorm(text).split(' ').filter((w) => w && w !== 'شارع' && w !== 'منطقه' && w !== 'حي').map((w) => (w.length > 3 && w.startsWith('ال') ? w.slice(2) : w));
  if (!words.length || words.join('').length < 2) return [];
  const wantStreet = /شارع/.test(text), rank = (t) => (/^(جامع|مسجد)$/.test(words[0]) && t.q.includes('مسجد') ? -2 : t.q.split(' ').some((w) => w.replace(/^ال/, '').startsWith(words[0])) ? 0 : 2) + (wantStreet ? (t.street ? 0 : 1) : t.street ? 1 : 0);
  const has = (t, w) => t.q.includes(w) || (w === 'جامع' && t.q.includes('مسجد')) || (w === 'مسجد' && t.q.includes('جامع '));
  return searchList().filter((t) => words.every((w) => has(t, w))).sort((a, b) => rank(a) - rank(b) || a.q.length - b.q.length).slice(0, 8);
}
function openMap() {
  if (cur) return UI.toast(L('الخريطة تعمل في المدينة', 'The map works outdoors'));
  let off = () => {};
  UI.panel('🗺️ ' + L('خريطة عمّان', 'Amman map'), (el, close) => {
    el.innerHTML = '<div class="mapfind"><input type="search" data-find autocomplete="off" enterkeyhint="search" placeholder="' + L('ابحث: مكان أو شارع أو منطقة', 'Search: place, street or area') + '"><div class="mapres" data-res hidden></div></div><div class="mapbox"><canvas class="bigmap"></canvas><div class="mapcredit">© OpenStreetMap contributors</div><div class="mapctl"><button class="btn sm" data-zin aria-label="' + L('تكبير', 'Zoom in') + '">+</button><button class="btn sm" data-zout aria-label="' + L('تصغير', 'Zoom out') + '">−</button><button class="btn sm" data-me aria-label="' + L('مكاني', 'My location') + '">◎</button><button class="btn sm pri" data-shops style="font-size:13px;padding:6px 4px">' + L('المحلات', 'Shops') + '</button></div><div class="mapdest" data-dest></div></div><p class="hint maphint">' + L('قرّب بإصبعين أو بالأزرار، واسحب للتحريك، واضغط مكاناً ليصير وجهتك. 🟠 ناس بحاجة مساعدتك. 🛒 محلات بتشتري منها.', 'Pinch or use the buttons to zoom, drag to move, tap a spot to set your destination. 🟠 People who need help. 🛒 Shops you can buy from.') + '</p>';
    const box = el.querySelector('.mapbox'), cv = el.querySelector('canvas'), g = cv.getContext('2d');
    let w = box.clientWidth || 320, h = box.clientHeight || 320, pin = null, raf = 0;
    const v = makeView(w, h, BOUNDS);
    const size = () => { w = box.clientWidth || w; h = box.clientHeight || h; const k = Math.min(2, window.devicePixelRatio || 1), n = makeView(w, h, BOUNDS); cv.width = Math.round(w * k); cv.height = Math.round(h * k); Object.assign(v, { w, h, min: n.min, max: n.max }); clampView(v); };
    const paint = () => {
      raf = 0; g.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0); drawMap(g, w, h, v.cx, v.cz, v.s, v.s / MAPREF);
      if (pin) { const q = toScreen(v, pin.x, pin.z); g.strokeStyle = '#fff'; g.fillStyle = '#ef4444'; g.lineWidth = 2; g.beginPath(); g.arc(q.x, q.y - 14, 7, Math.PI * 0.75, Math.PI * 2.25); g.lineTo(q.x, q.y); g.closePath(); g.fill(); g.stroke(); }
    };
    const redraw = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const zoom = (f, x = w / 2, y = h / 2) => { zoomAt(v, f, x, y); redraw(); };
    const pick = (sx, sy) => {
      const p = toWorld(v, sx, sy), z = v.s / MAPREF;
      const all = AREAS.map((a) => ({ x: a.x, z: a.z, name: L(a.ar, a.en), id: a.id })).concat(Object.keys(PLACES).map((id) => ({ x: PLACES[id].x, z: PLACES[id].z + doorZ(id), name: L(PLACES[id].ar, PLACES[id].en), id, place: 1 })), SCI.map((q) => ({ x: q.door.x, z: q.door.z, name: L(q.ar, q.en), id: q.sub, place: 1 })));
      if (z >= 2) { for (const o of helpers) if (!S.helped[o.d.id]) all.push({ x: o.x, z: o.z, name: o.d.icon + ' ' + nameOf(o) }); for (const l of W.labels) if (l.userData.name && Math.hypot(l.position.x - ROSE_SPOT.x, l.position.z - ROSE_SPOT.z) > 18) all.push({ x: l.position.x, z: l.position.z, name: l.userData.name }); }
      if (z >= 2) for (const p of POIS) if (p.k !== 'hood' && !arNorm(p.ar).includes('ورده البيضا')) all.push({ x: p.x, z: p.z, name: POI_ICON[p.k] + ' ' + poiName(p) });
      for (const s of STORES) if (s.x !== undefined) all.push({ x: s.x, z: s.z, name: '🛒 ' + L(s.ar, s.en) });
      all.push(Object.assign({ name: L(ROSE_SPOT.ar, ROSE_SPOT.en) }, ROSE_SPOT));
      let t = all.reduce((m, a) => (Math.hypot(a.x - p.x, a.z - p.z) < Math.hypot(m.x - p.x, m.z - p.z) ? a : m));
      /* عند التكبير يمكن اختيار أي نقطة على الشارع */
      if (Math.hypot(t.x - p.x, t.z - p.z) * v.s > 26) { const r = nearestRoad(p.x, p.z); t = { x: r.x, z: r.z, name: streetName(r.e) || L('النقطة المحددة', 'Dropped pin') }; }
      choose(t);
    };
    const choose = (t) => {
      pin = t; redraw();
      const bar = el.querySelector('[data-dest]');
      bar.innerHTML = '<b>' + esc(t.name) + '</b><button class="btn pri" data-f>⚡ ' + L('انقلني فوراً', 'Go now') + '</button><button class="btn" data-g>🧭 ' + L('دلّني بالأسهم', 'Show the way') + '</button>';
      bar.querySelector('[data-g]').onclick = () => { dest.set = t; routeT = 0; close(); };
      bar.querySelector('[data-f]').onclick = () => { close(); stopAuto(); dest.set = null; if (t.exact) { teleport(t.x, t.z); player.h = look.yaw = t.face; player.model.rotation.y = t.face; } else if (t.place) teleport(t.x, t.z + 2); else if (t.street) goTo(t.x, t.z); else goTo(t.x + (t.id ? 10 : 0), t.z + (t.id ? 10 : 0)); };
    };
    const find = el.querySelector('[data-find]'), res = el.querySelector('[data-res]');
    const show = () => {
      const list = searchPlaces(find.value); res.hidden = !find.value.trim();
      res.innerHTML = list.length ? list.map((t, i) => '<button data-i="' + i + '"><span>' + t.icon + '</span><b>' + esc(L(t.ar, t.en)) + '</b><small>' + Math.round(Math.hypot(t.x - player.pos.x, t.z - player.pos.z) / 100) / 10 + ' ' + L('كم', 'km') + '</small></button>').join('') : '<p>' + L('ما لقيت هالاسم. جرّب كلمة منه.', 'Nothing found. Try part of the name.') + '</p>';
      res.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { const t = list[+b.dataset.i]; res.hidden = true; find.blur(); v.s = Math.max(v.s, 0.35); v.cx = t.x; v.cz = t.z; clampView(v); choose(Object.assign({}, t, { name: L(t.ar, t.en) })); }));
    };
    find.oninput = show; find.onfocus = () => { if (find.value.trim()) show(); };
    find.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') { const b = res.querySelector('[data-i]'); if (b) b.click(); } };
    find.onkeyup = (e) => e.stopPropagation();
    gestures(cv, (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height }; }, { pan: (dx, dy) => { panBy(v, dx, dy); redraw(); }, zoom, tap: pick });
    const me = () => { v.s = Math.max(v.s, 0.4); v.cx = player.pos.x; v.cz = player.pos.z; clampView(v); redraw(); };
    el.querySelector('[data-zin]').onclick = () => zoom(1.7); el.querySelector('[data-zout]').onclick = () => zoom(1 / 1.7); el.querySelector('[data-me]').onclick = me; el.querySelector('[data-shops]').onclick = () => { close(); market.openList(); };
    const key = (e) => { if (e.target && e.target.tagName === 'INPUT') return; if (e.key === '+' || e.key === '=') zoom(1.4); else if (e.key === '-' || e.key === '_') zoom(1 / 1.4); else if (e.key.startsWith('Arrow')) { panBy(v, e.key === 'ArrowLeft' ? 80 : e.key === 'ArrowRight' ? -80 : 0, e.key === 'ArrowUp' ? 80 : e.key === 'ArrowDown' ? -80 : 0); redraw(); } };
    const turn = () => { size(); redraw(); };
    addEventListener('keydown', key); addEventListener('resize', turn);
    off = () => { removeEventListener('keydown', key); removeEventListener('resize', turn); if (raf) cancelAnimationFrame(raf); };
    size();
    /* نبدأ بحيّ اللاعب وهو في الوسط، وزر − يعرض المدينة كلها */
    v.s = Math.max(0.25, w / (BOUNDS.x1 - BOUNDS.x0), h / (BOUNDS.z1 - BOUNDS.z0)); v.cx = player.pos.x; v.cz = player.pos.z; clampView(v);
    paint();
  }, { cls: 'full', onClose: () => off() });
}
function teleport(x, z) { delivery.cancel(true); jobs.cancel(true); ride.cancel(); stopFlight(); auto = null; W.warm(x, z); leaveAll(); player.inCar = false; player.pos.set(x, groundY(x, z) + 0.3, z); collide(player.pos, 1); player.model.visible = true; scene.add(player.model); engine(false, 0, false); summon(); camPos.set(x, player.pos.y + 8, z + 12); routeT = 0; }

/* ---------- القوائم ---------- */
function openMissions() {
  UI.panel('📋 ' + L('مركز المهمات', 'Mission centre'), (el) => {
    el.innerHTML = MISSIONS.map((m) => '<div class="card ' + (G.missionOpen(m) ? '' : 'locked') + '"><div class="ico">' + m.icon + '</div><div><small>' + T(m.ch) + '</small><b>' + T(m.title) + '</b><p>' + T(m.story) + '</p><span class="st">' + '★'.repeat(S.stars[m.id] || 0) + '<i>' + '★'.repeat(3 - (S.stars[m.id] || 0)) + '</i></span></div><button class="btn pri" data-m="' + m.id + '" ' + (G.missionOpen(m) ? '' : 'disabled') + '>' + (!G.missionOpen(m) ? '🔒' : S.done[m.id] ? L('إعادة', 'Replay') : L('ابدأ', 'Start')) + '</button></div>').join('') +
      '<p class="hint">' + L('الفصلان 6 و7 (مستقبل الأردن، التحدي العالمي) وبقية المحافظات: قيد التطوير.', 'Chapters 6–7 and other cities are in development.') + '</p><h3>' + L('مهام اليوم', 'Today') + '</h3>' + G.dailyList().map((t) => '<div class="li">' + (t.done ? '✅' : '⬜') + ' ' + t.name + ' <bdi>' + Math.min(t.v, t.n) + '/' + t.n + '</bdi></div>').join('') + '<div class="li">' + (G.dailyState().wdone ? '✅' : '🗓️') + ' ' + L('تحدي الأسبوع: قد 15 كم', 'Weekly: drive 15 km') + ' <bdi>' + (G.dailyState().km / 1000).toFixed(1) + '/15</bdi></div>';
    el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => startMission(b.dataset.m)));
  });
}
function openGarage() {
  UI.panel('🚗 ' + L('المرآب', 'Garage'), (el) => {
    const draw = () => {
      el.innerHTML = '<div class="row">' + PAINTS.map((c, i) => '<button class="sw ' + (S.paint === i ? 'on' : '') + '" style="background:#' + c.toString(16).padStart(6, '0') + '" data-p="' + i + '" aria-label="' + L('لون ', 'Colour ') + (i + 1) + '"></button>').join('') + '</div><div class="grid">' + CARS.map((c) => { const own = S.owned.includes(c.id), ok = G.carUnlocked(c); const need = c.req ? T(MISSIONS.find((m) => m.id === c.req).title) : ''; return '<div class="card v ' + (S.car === c.id ? 'sel' : '') + '"><b>' + L(c.ar, c.en) + '</b><small>' + L('السرعة', 'Top') + ' <bdi>' + Math.round(c.top * 3.6) + ' km/h</bdi></small><button class="btn ' + (own || ok ? 'pri' : '') + '" data-c="' + c.id + '" ' + (!own && !ok ? 'disabled' : '') + '>' + (own ? (S.car === c.id ? L('مختارة', 'Selected') : L('اختيار', 'Select')) : ok ? L('شراء ', 'Buy ') + c.price + ' 🪙' : '🔒 ' + L('نجمتان في: ', '2 stars in: ') + need) + '</button></div>'; }).join('') + '</div>';
      el.insertAdjacentHTML('beforeend', '<button class="btn wide" data-fix>🔧 ' + L('صلّح سيارتي', 'Repair my car') + '</button>'); el.querySelector('[data-fix]').onclick = () => { repairOwn(); sfx('ok'); UI.toast(L('تم إصلاح السيارة', 'Car repaired')); };
      el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { S.paint = +b.dataset.p; save(); setCar(); draw(); }));
      el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { if (!G.buyCar(b.dataset.c)) return UI.toast(L('نقودك لا تكفي', 'Not enough coins')); S.car = b.dataset.c; save(); setCar(); if (!cur && !player.inCar) summon(); sfx('coin'); draw(); }));
    };
    draw();
  });
}
function openShowroom(sr) {
  if (jobs.kind) return UI.toast(L('خلّص شغلك (تاكسي/كوستر) أول', 'Finish your shift first'));
  UI.panel('🚘 ' + L('معرض سيارات ' + sr.ar, sr.en + ' Showroom'), (el) => {
    let ask = null; /* البيع على ضغطتين حتى لا تنباع سيارة بالغلط */
    const draw = () => {
      const sc = el.parentElement.scrollTop;
      const order = [...CARS].sort((a, b) => (sr.cars.includes(b.id) - sr.cars.includes(a.id)) || a.price - b.price);
      el.innerHTML = '<div class="big">🪙 <bdi>' + S.coins + '</bdi></div><p class="qq">' + L('الشراء بسعر السيارة، والبيع بـ60% من سعرها.', 'Buy at list price, sell for 60%.') + '</p><div class="grid">' + order.map((c) => { const own = S.owned.includes(c.id), ok = G.carUnlocked(c), sel = S.car === c.id; const need = c.req ? T(MISSIONS.find((m) => m.id === c.req).title) : ''; return '<div class="card v ' + (sel ? 'sel' : '') + '"><b>' + L(c.ar, c.en) + '</b><small>' + L('السرعة', 'Top') + ' <bdi>' + Math.round(c.top * 3.6) + ' km/h</bdi></small>' + (own ? '<button class="btn pri" data-use="' + c.id + '">' + (sel ? L('معك هسه', 'Driving') : L('اختيار', 'Select')) + '</button>' + (c.price ? '<button class="btn" data-sell="' + c.id + '">' + (ask === c.id ? L('أكيد؟ بيع', 'Sure? Sell') : L('بيع', 'Sell')) + ' <bdi>+' + sellPrice(c) + '</bdi> 🪙</button>' : '') : '<button class="btn ' + (ok ? 'pri' : '') + '" data-buy="' + c.id + '" ' + (ok ? '' : 'disabled') + '>' + (ok ? L('شراء ', 'Buy ') + c.price + ' 🪙' : L('تفتح بمهمة: ', 'Unlock: ') + need) + '</button>') + '</div>'; }).join('') + '</div>';
      const use = (id) => { S.car = id; save(); setCar(); if (!player.inCar) summon(); };
      el.querySelectorAll('[data-buy]').forEach((b) => (b.onclick = () => { if (!G.buyCar(b.dataset.buy)) return UI.toast(L('نقودك لا تكفي', 'Not enough coins')); use(b.dataset.buy); sfx('coin'); ask = null; draw(); UI.toast(L('مبروك السيارة الجديدة', 'Enjoy your new car')); }));
      el.querySelectorAll('[data-use]').forEach((b) => (b.onclick = () => { if (S.car === b.dataset.use) return; use(b.dataset.use); ask = null; draw(); }));
      el.querySelectorAll('[data-sell]').forEach((b) => (b.onclick = () => { const c = CARS.find((q) => q.id === b.dataset.sell); if (ask !== c.id) { ask = c.id; return draw(); } ask = null; const was = S.car === c.id; if (!G.sellCar(c.id, sellPrice(c))) return draw(); if (was) use('sedan'); sfx('coin'); draw(); UI.toast(L('انباعت، وصلك ' + sellPrice(c) + ' عملة', 'Sold for ' + sellPrice(c) + ' coins')); }));
      el.parentElement.scrollTop = sc;
    };
    draw();
  });
}
function openAutom() {
  UI.panel('🏛️ ' + L('متحف السيارات الملكي', 'Royal Automobile Museum'), (el) => {
    const facts = [['افتتحه الملك عبدالله الثاني سنة 2003 تكريماً للملك الحسين.', 'Opened in 2003 by King Abdullah II in tribute to King Hussein.'], ['أول متحف عام للسيارات في المنطقة العربية.', 'The first public car museum in the Arab region.'], ['يعرض أكثر من 80 مركبة من سيارات ودراجات، أقدمها من أوائل القرن العشرين.', 'It shows over 80 cars and motorcycles, the oldest from the early 1900s.'], ['موقعه داخل حدائق الحسين في عمّان.', 'It stands inside Al Hussein Public Parks in Amman.']];
    el.innerHTML = '<ul>' + facts.map((f) => '<li class="li">' + L(f[0], f[1]) + '</li>').join('') + '</ul><p class="qq">' + L('السيارات والمبنى باللعبة تصميم تقريبي من عندنا، مش نسخة عن القطع الحقيقية. زور المتحف وشوفها على الطبيعة.', 'The cars and building in the game are our own approximation. Visit the real museum to see the collection.') + '</p>';
  });
}
const AUTOM = { x: (35.82633 - 35.91) * 47244, z: -(31.98307 - 31.98) * 55450 };
function openProfile() {
  UI.panel('🏅 ' + L('ملفي العلمي', 'My science profile'), (el) => {
    const SUB = [['chem', 'الكيمياء', 'Chemistry'], ['phys', 'الفيزياء', 'Physics'], ['bio', 'الأحياء', 'Biology'], ['earth', 'علوم الأرض', 'Earth science'], ['sea', 'مشروع البحر الميت', 'Dead Sea']];
    el.innerHTML = '<div class="big">' + L('المستوى ', 'Level ') + level() + ' · <bdi>' + S.xp + ' XP</bdi> · ⭐ ' + G.totalStars() + '</div>' + SUB.map(([k, a, e]) => '<div class="li">' + L(a, e) + '<span class="st">' + '★'.repeat(S.stars[k] || 0) + '<i>' + '★'.repeat(3 - (S.stars[k] || 0)) + '</i></span></div>').join('') + '<div class="li">🚦 ' + L('سلامة القيادة', 'Road safety') + ' <bdi>' + S.safety + '%</bdi></div><h3>' + L('حقيبتي', 'Inventory') + '</h3><div class="li">⚛️ ' + L('ذرات ذهبية', 'Golden atoms') + ' <bdi>' + S.orbs.length + '/20</bdi></div><div class="li">🗺️ ' + L('مناطق مكتشفة', 'Areas found') + ' <bdi>' + S.visited.filter((v) => v[1] !== ':').length + '/' + AREAS.length + '</bdi></div><div class="li">🙋 ' + L('ناس ساعدتهم', 'People helped') + ' <bdi>' + helpedCount() + '/' + helpers.length + '</bdi></div><div class="li">🚗 ' + L('مركبات', 'Vehicles') + ' <bdi>' + S.owned.length + '/' + CARS.length + '</bdi></div><h3>' + L('الشارات', 'Badges') + '</h3><div class="grid">' + Object.keys(G.BADGES).map((k) => { const b = G.BADGES[k], on = S.badges.includes(k); return '<div class="card v ' + (on ? 'sel' : 'locked') + '"><div class="ico">' + (on ? b[0] : '🔒') + '</div><b>' + L(b[1], b[2]) + '</b><small>' + L(b[3], b[4]) + '</small></div>'; }).join('') + '</div>';
  });
}
/* إعدادات حركة المرور */
function trafficUI(seg) {
  const p = trafficPrefs();
  return '<h3>' + L('حركة المرور', 'Traffic') + '</h3>' + (traffic.level ? '<p class="hint">' + L('الوضع الآن: ', 'Now: ') + L(traffic.level.ar, traffic.level.en) + ' · <bdi>' + traffic.count + '</bdi> ' + L('مركبة', 'vehicles') + '</p>' : '') +
    seg(L('كثافة السير', 'Traffic density'), [[0.5, L('قليلة', 'Light')], [1, L('عادية', 'Normal')], [1.5, L('كثيفة', 'Heavy')], [2.6, L('أزمة سير', 'Jam')]], p.d, 'td') +
    seg(L('سرعة السير', 'Traffic speed'), [[0.8, L('هادئة', 'Calm')], [1, L('عادية', 'Normal')], [1.2, L('سريعة', 'Fast')]], p.sp, 'ts') +
    seg(L('المشاة', 'Pedestrians'), [[0, L('بدون', 'None')], [0.5, L('قليل', 'Few')], [1, L('عادي', 'Normal')]], p.ped, 'tp') +
    seg(L('جودة السير', 'Traffic quality'), [['auto', L('تلقائي', 'Auto')], ['low', L('خفيفة', 'Low')], ['high', L('عالية', 'High')]], p.q, 'tq') +
    '<label>' + L('أصوات السير', 'Traffic sound') + '<input type="range" min="0" max="100" value="' + Math.round(p.au * 100) + '" data-ta></label>';
}
function openSettings(stack) {
  UI.panel('⚙️ ' + L('الإعدادات', 'Settings'), (el) => {
    const seg = (name, list, val, on) => '<p>' + name + '</p><div class="row">' + list.map(([k, t]) => '<button class="btn ' + (val === k ? 'on' : '') + '" data-' + on + '="' + k + '">' + t + '</button>').join('') + '</div>';
    const range = (k, name) => '<label>' + name + '<input type="range" min="0" max="100" value="' + Math.round(S.vol[k] * 100) + '" data-v="' + k + '"></label>';
    const extra = () => '<h3>' + L('مستوى الصوت', 'Volume') + '</h3>' + range('master', L('العام', 'Master')) + range('music', L('الموسيقى', 'Music')) + range('sfx', L('المؤثرات', 'Effects')) + range('voice', L('الأصوات المسجلة', 'Voice')) +
      '<h3>' + L('التحكم', 'Controls') + '</h3><label>' + L('حساسية الكاميرا', 'Camera sensitivity') + '<input type="range" min="50" max="200" value="' + Math.round(S.sens * 100) + '" data-sens></label>' +
      seg(L('التحكم بالسيارة باللمس', 'Touch steering'), [['wheel', L('مقود', 'Wheel')], ['keys', L('أسهم', 'Arrows')]], S.steer || 'wheel', 'steer') + seg(L('أزرار القيادة', 'Driving buttons'), [['solid', L('عادية', 'Solid')], ['clear', L('شفافة', 'Clear')], ['more', L('شفافة أكثر', 'More clear')]], S.bop || 'clear', 'bop') +
      (ny ? '<h3>' + L('رأس السنة', 'New Year') + '</h3><div class="row">' + [['nyFx', L('الألعاب النارية', 'Fireworks'), S.nyFx !== false], ['nySnd', L('أصوات الاحتفال', 'Celebration sounds'), S.nySnd !== false], ['nyLow', L('مؤثرات مخففة', 'Reduced effects'), !!S.nyLow]].map(([k, n, on]) => '<button class="btn ' + (on ? 'on' : '') + '" data-ny="' + k + '">' + n + '</button>').join('') + '</div>' : '') +
      trafficUI(seg) + '<div class="row"><button class="btn ' + (S.dscore !== false ? 'on' : '') + '" data-dscore>' + L('نقاط التفحيط', 'Drift score') + '</button></div>' +
      (navigator.vibrate ? '<div class="row"><button class="btn ' + (S.vibe ? 'on' : '') + '" data-vibe>' + L('الاهتزاز عند الصدمات', 'Vibration on crashes') + '</button></div>' : '') +
      '<div class="row">' + (document.fullscreenEnabled ? '<button class="btn" data-full>' + L('ملء الشاشة', 'Fullscreen') + '</button>' : '') + '<button class="btn" data-def>' + L('الإعدادات الافتراضية', 'Restore defaults') + '</button>' + (menu.hasBackup() ? '<button class="btn" data-bk>' + L('استرجاع التقدم السابق', 'Restore previous progress') + '</button>' : '') + '</div><p class="hint">' + L('لجهاز ضعيف اختر جودة الرسوم «خفيفة».', 'On a weak device choose Low graphics.') + '</p>';
    const draw = () => {
      el.innerHTML = seg(L('اللغة', 'Language'), [['ar', 'العربية'], ['en', 'English']], S.lang, 'l') + seg(L('جودة الرسوم', 'Graphics'), [['auto', L('تلقائي', 'Auto')], ['low', L('خفيفة', 'Low')], ['med', L('متوسطة', 'Medium')], ['high', L('عالية', 'High')]], S.q, 'q') + seg(L('المؤثرات', 'Sound'), [[true, L('تشغيل', 'On')], [false, L('إيقاف', 'Off')]], S.sound, 's') + seg(L('الموسيقى', 'Music'), [[true, L('تشغيل', 'On')], [false, L('إيقاف', 'Off')]], S.music, 'm') + seg(L('الطقس', 'Weather'), [['auto', L('متغير', 'Changing')], ['clear', L('صحو', 'Clear')], ['rain', L('مطر', 'Rain')], ['snow', L('ثلج', 'Snow')], ['fog', L('ضباب', 'Fog')]], forced || 'auto', 'w') + seg(L('الفصل', 'Season'), [['summer', L('صيف', 'Summer')], ['winter', L('شتاء', 'Winter')]], S.season || 'summer', 'n') + seg(L('الوقت', 'Time'), [['auto', L('متحرك', 'Moving')], ['0.3', L('صباح', 'Morning')], ['0.5', L('ظهر', 'Noon')], ['0.665', L('عصر', 'Afternoon')], ['0.745', L('مغرب', 'Sunset')], ['0.9', L('ليل', 'Night')]], S.tm || 'auto', 't') + '<p class="hint">' + L('تغيير اللغة أو الجودة يعيد تحميل اللعبة (التقدم محفوظ).', 'Language or graphics changes reload the game (progress is kept).') + '</p><button class="btn" data-r>' + L('مسح التقدم والبدء من جديد', 'Erase progress') + '</button>' + extra() + seg(L('جودة المقصورة', 'Cockpit quality'), [['auto', L('تلقائي', 'Auto')], ['low', 'LOW'], ['med', 'MEDIUM'], ['high', 'HIGH'], ['ultra', 'ULTRA']], S.cq || 'auto', 'cq');
      el.querySelectorAll('[data-l],[data-q],[data-cq]').forEach((b) => (b.onclick = () => { if (b.dataset.cq) { S.cq = b.dataset.cq; save(true); openSettings(stack); return; } if (b.dataset.l) S.lang = b.dataset.l; else { S.q = b.dataset.q; S.perf = 0; } save(true); location.reload(); }));
      el.querySelectorAll('[data-s],[data-m]').forEach((b) => (b.onclick = () => { if (b.dataset.s) S.sound = b.dataset.s === 'true'; else S.music = b.dataset.m === 'true'; save(); setSound(S.sound, S.music); syncSound(); draw(); }));
      el.querySelectorAll('[data-v]').forEach((r) => (r.oninput = () => { S.vol[r.dataset.v] = r.value / 100; save(); setSound(S.sound, S.music); syncSound(); }));
      el.querySelectorAll('[data-ny]').forEach((b) => (b.onclick = () => { const k = b.dataset.ny; S[k] = k === 'nyLow' ? !S[k] : S[k] === false; save(); draw(); }));
      el.querySelectorAll('[data-steer],[data-bop]').forEach((b) => (b.onclick = () => { if (b.dataset.steer) S.steer = b.dataset.steer; else S.bop = b.dataset.bop; save(); applyControls(); draw(); }));
      el.querySelector('[data-sens]').oninput = (e) => { S.sens = e.target.value / 100; save(); };
      const q = (s) => el.querySelector(s);
      el.querySelectorAll('[data-td],[data-ts],[data-tp],[data-tq]').forEach((b) => (b.onclick = () => { const pr = trafficPrefs(), ds = b.dataset; if (ds.td) pr.d = +ds.td; if (ds.ts) pr.sp = +ds.ts; if (ds.tp) pr.ped = +ds.tp; if (ds.tq) pr.q = ds.tq; S.trf = pr; save(); draw(); }));
      q('[data-ta]').oninput = (e) => { const pr = trafficPrefs(); pr.au = e.target.value / 100; S.trf = pr; save(); };
      q('[data-dscore]').onclick = () => { S.dscore = S.dscore === false; save(); draw(); };
      if (q('[data-vibe]')) q('[data-vibe]').onclick = () => { S.vibe = !S.vibe; save(); draw(); };
      if (q('[data-full]')) q('[data-full]').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); };
      q('[data-def]').onclick = () => { Object.assign(S, { vol: { master: 1, music: 1, sfx: 1, voice: 1 }, sens: 1, vibe: true, sound: true, music: true, trf: null, steer: 'wheel', bop: 'clear' }); applyControls(); save(); setSound(true, true); syncSound(); draw(); };
      if (q('[data-bk]')) q('[data-bk]').onclick = () => menu.restore();
      el.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { forced = b.dataset.w === 'auto' ? null : b.dataset.w; draw(); }));
      el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { S.tm = b.dataset.t; save(); if (S.tm !== 'auto') dayT = +S.tm; draw(); }));
      el.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { S.season = b.dataset.n; save(); weather = S.season === 'winter' ? 'cloudy' : 'clear'; weatherT = 60; forced = null; draw(); }));
      let sure = 0; el.querySelector('[data-r]').onclick = (e) => { if (!sure++) { e.target.textContent = L('اضغط مرة أخرى للتأكيد', 'Tap again to confirm'); return; } resetSave(); location.reload(); };
    };
    draw();
  }, { stack: stack === true });
}
function openBrt(from) {
  UI.panel(L('الباص سريع التردد', 'Amman BRT'), (el, close) => {
    el.innerHTML = '<p class="hint">' + (from ? L('أنت في محطة ', 'You are at ') + stationName(from) + L('. الأجرة 5 عملات.', '. Fare 5 coins.') : L('الخط الأحمر على الخريطة. اذهب إلى أي محطة لتركب.', 'The red line on the map. Go to a station to ride.')) + '</p>' +
      stations.filter((s) => s !== from).map((s) => '<div class="li">' + stationName(s) + '<button class="btn pri" data-s="' + s.id + '"' + (from && S.coins < 5 ? ' disabled' : '') + '>' + (from ? L('انزل هنا', 'Ride here') : L('دلّني', 'Guide me')) + '</button></div>').join('');
    el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => {
      const to = stations.find((s) => s.id === b.dataset.s); close(); UI.closeAll();
      if (from) { if (S.coins < 5) return; S.coins -= 5; save(true); teleport(to.x, to.z); sfx('door'); UI.toast(L('وصلت محطة ', 'Arrived at ') + stationName(to)); }
      else { if (cur) exitLab(); dest.set = { name: L('محطة ', 'Station ') + stationName(to), x: to.x, z: to.z }; routeT = 0; }
    }));
  });
}
const scienceQ = createScienceQ({ UI, S, L, save, sfx });
const askLater = (ms) => setTimeout(() => { if (!cur && !flying()) scienceQ(); }, ms || 1200);
function startJob(k) { if (cur || flying()) { UI.closeAll(); return UI.toast(L('اطلع للشارع أولاً', 'Go outside first')); } jobs.start(k); askLater(); }
let paused = false, menu = null;
function toMenu() {
  if (!started) return;
  if (cur) exitLab(); UI.closeAll(); stopAuto(); paused = false;
  S.pos = [Math.round(player.pos.x), Math.round(player.pos.z)]; save(true);
  started = false; document.body.classList.remove('playing', 'driving'); engine(false, 0, false); siren(0); crowd(0); ambience(0.15, 0); radioInCar(false); menu.show();
}
function play() {
  menu.hide(); initAudio(); W.warm(player.pos.x, player.pos.z);
  document.body.classList.add('playing'); applyControls(); started = true; camPos.set(player.pos.x, player.pos.y + 4, player.pos.z + 8);
  if (!S.started) return openCreator();
  if (NET.pending) return openMulti();
  setTimeout(() => UI.coach('happy', L('نوّرت عمّان من جديد، اشتقنالك!', 'Welcome back! Amman missed you.'), 'ar-8'), 700);
}
function menuInGame() {
  if (!started) return;
  UI.panel(L('اللعبة متوقفة', 'Paused'), (el, shut) => {
    const items = [['📋', L('المهمات', 'Missions'), openMissions], ['📦', delivery.active ? L('إلغاء التوصيل', 'Cancel delivery') : L('توصيل طلبات', 'Delivery'), () => { if (delivery.active) { delivery.cancel(); UI.closeAll(); } else { jobs.cancel(true); delivery.start(); askLater(); } }], ...(jobs.kind ? [['', L('خلص الشغل', 'End shift'), () => { jobs.cancel(); UI.closeAll(); }]] : [['', L('شغل تاكسي', 'Taxi job'), () => startJob('taxi')], ['', L('باص الكوستر', 'Coaster line'), () => startJob('coaster')]]), ['', L('الباص السريع', 'BRT'), () => openBrt(null)], ['', L('المطاعم والمحلات', 'Shops'), () => market.openList()], ['', L('حقيبتي', 'My bag'), () => market.openBag()], ['', L('مباني العلوم والتجارب', 'Science labs'), openScience], ['🗺️', L('الخريطة', 'Map'), openMap], ['🚗', L('المرآب', 'Garage'), openGarage], ['🧑‍🔬', L('الشخصية', 'Character'), openCreator], ['🏅', L('ملفي', 'Profile'), openProfile], ['👥', L('اللعب الجماعي', 'Multiplayer'), openMulti], ['📢', L('استدعاء السيارة', 'Call my car'), () => { UI.closeAll(); summon(); }], ['🏛️', L('انتقل إلى المقر', 'Go to HQ'), () => { UI.closeAll(); if (cur) exitLab(); teleport(PLACES.hq.x, PLACES.hq.z + 18); }], ['❓', L('طريقة اللعب', 'How to play'), openHelp], ['⚙️', L('الإعدادات', 'Settings'), openSettings]];
    const top = [['r', L('متابعة اللعب', 'Resume'), 'pri'], ...(active ? [['x', L('إعادة المهمة', 'Restart mission'), '']] : []), ['s', L('الإعدادات', 'Settings'), ''], ['m', L('القائمة الرئيسية', 'Main menu'), ''], ['e', L('الخروج إلى VLab', 'Exit to VLab'), '']];
    el.innerHTML = top.map((t) => '<button class="btn wide ' + t[2] + '" data-p="' + t[0] + '">' + t[1] + '</button>').join('') + '<div class="grid">' + items.filter((i) => i[2] !== openSettings).map((i, n) => '<button class="tile" data-i="' + n + '"><span>' + i[0] + '</span>' + i[1] + '</button>').join('') + '</div>';
    const acts = { r: shut, x: () => startMission(active.m.id), s: openSettingsStack, m: toMenu, e: () => menu.exit() };
    el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { sfx('click'); acts[b.dataset.p](); }));
    items.splice(0, items.length, ...items.filter((i) => i[2] !== openSettings));
    el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => items[+b.dataset.i][2]()));
  }, { onClose: () => (paused = false) });
  paused = !NET.room;
}
const openSettingsStack = () => openSettings(true);
function openHelp() {
  UI.panel('❓ ' + L('طريقة اللعب', 'How to play'), (el) => { el.innerHTML = '<div class="li">' + (TOUCH ? L('وأنت ماشي: العصا للحركة، وأزرار «اركض» و«نط» و«اركب». وأنت بالسيارة: المقود (يمين ويسار) و«بنزين» و«فرامل» و«درفت» و«انزل». للتفحيط: اضغط «درفت» ولف المقود، وللرجوع لف عكس اللفة أو اترك المقود. بتقدر ترجع للأسهم من الإعدادات. اسحب الشاشة لتدوير الكاميرا.', 'On foot: joystick, Run, Jump, Get in. Driving: steering wheel, Gas, Brake, Drift, Get out. To drift hold Drift and turn the wheel; countersteer or let go to recover. Arrows are available in Settings. Drag the screen to look.') : L('WASD للحركة، الفأرة (سحب) للكاميرا، Shift للركض، Space للقفز أو الفرامل، Shift مع A أو D بالسيارة للتفحيط، G للزامور، T للراديو.', 'WASD to move, drag to look, Shift to run, Space to jump or brake, G for horn, T for radio.')) + '</div><div class="li">' + L('🚗 زر السيارة (F): اركب أو انزل أو استدعِها.', '🚗 Car button (F): get in, out, or call it.') + '</div><div class="li">' + L('✋ زر التفاعل (E): ادخل المباني وتحدّث وجرّب.', '✋ Use (E): enter, talk, experiment.') + '</div><div class="li">' + L('🟦 اتبع الأسهم الزرقاء إلى هدفك. M للخريطة.', '🟦 Follow the blue arrows. M for the map.') + '</div><div class="li">' + L('❓ ناس في الشوارع بدهم مساعدتك بسؤال علمي: النقط البرتقالية على الخريطة.', '❓ People around town need help with a science question: the orange dots on the map.') + '</div><div class="li">' + L('🔍 كبّر الخريطة: أزرار + و − تحت الخريطة الصغيرة، وداخل الخريطة الكبيرة بإصبعين أو بعجلة الفأرة.', '🔍 Zoom the map: + and − under the small map; in the big map pinch or use the mouse wheel.') + '</div><div class="li">' + L('⭐ النجوم تفتح مركبات جديدة. بلا أخطاء = 3 نجوم.', '⭐ Stars unlock vehicles. No mistakes = 3 stars.') + '</div><div class="li">' + L('🚦 احترم الإشارة الحمراء.', '🚦 Stop at red lights.') + '</div><div class="li">' + L('📻 راديو السيارة: زر الراديو أو R، و N للمحطة التالية. الإذاعات بثّ مباشر من الإنترنت (قائمة radio-browser.info).', '📻 Car radio: radio button or R, N for next. Live internet streams (radio-browser.info list).') + '</div><div class="li">' + L('🚙 بتقدر تاخد أي سيارة، بس إذا صدمت فيها أو قطعت الإشارة بتلحقك الشرطة.', '🚙 You can take any car, but crash it or run a red light and the police will follow.') + '</div><p class="hint">' + L('الشخصيات من مكتبة Microsoft Rocketbox (رخصة MIT).', 'Characters: Microsoft Rocketbox library (MIT licence).') + '<br>' + L('مجسمات السيارات: ', 'Car models: ') + '<bdi dir="ltr">Flagship Luxury Saloon, V12 Grand Tourer, Mid-Engine Supercar, Electric Luxury Fastback, Luxury Seven-Seat SUV, Luxury Crew-Cab Pickup, Desert Performance Pickup, VIP Luxury Van by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0</bdi>' + L(' (معدّلة: مبسّطة للعبة).', ' (modified: simplified for the game).') + '</p>'; });
}

/* ---------- اختيار الشخصية مع معاينة حيّة ---------- */
let preview = null;
/* صورة كل شخصية (مرسومة مسبقاً) */
const portraits = () => CHARS.map((c, i) => c.card || 'chars/' + CHAR_KEYS[i] + '-p.webp');
function openCreator() {
  if (cur) exitLab();
  UI.panel('🧑‍🔬 ' + L('اختر شخصيتك العلمية', 'Choose your scientist'), (el, close) => {
    const stage = new THREE.Group(); scene.add(stage); preview = { g: stage, m: null, a: 'idle', t: 0 };
    const show = () => { if (preview.m) stage.remove(preview.m); preview.m = makeHuman(S.char, { glasses: S.extra.glasses, bag: S.extra.bag, badge: S.extra.badge }); stage.add(preview.m); };
    const draw = () => {
      el.innerHTML = '<div class="grid chars">' + CHARS.map((c, i) => [c, i]).sort((a, b) => (b[0].card ? 1 : 0) - (a[0].card ? 1 : 0)).map(([c, i]) => '<button class="tile ' + (S.char === i ? 'on' : '') + '" data-i="' + i + '"><img alt="" src="' + portraits()[i] + '">' + L(c.ar, c.en) + '</button>').join('') + '</div><div class="row">' + [['glasses', ['نظارات', 'Glasses']], ['bag', ['حقيبة', 'Bag']], ['badge', ['شارة', 'Badge']]].map(([k, n]) => '<button class="btn ' + (S.extra[k] ? 'on' : '') + '" data-x="' + k + '">' + T(n) + '</button>').join('') + '</div><div class="row">' + [['idle', ['وقوف', 'Idle']], ['walk', ['مشي', 'Walk']], ['run', ['ركض', 'Run']], ['experiment', ['تجربة', 'Experiment']], ['victory', ['فوز', 'Victory']]].map(([k, n]) => '<button class="btn sm" data-a="' + k + '">' + T(n) + '</button>').join('') + '</div><button class="btn pri wide" data-ok>' + L('ابدأ بهذه الشخصية', 'Play as this scientist') + '</button>';
      el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { S.char = +b.dataset.i; save(); show(); draw(); }));
      el.querySelectorAll('[data-x]').forEach((b) => (b.onclick = () => { S.extra[b.dataset.x] = !S.extra[b.dataset.x]; save(); show(); draw(); }));
      el.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => (preview.a = b.dataset.a)));
      el.querySelector('[data-ok]').onclick = close;
    };
    show(); draw(); player.model.visible = false;
  }, { cls: 'creator', onClose: () => { scene.remove(preview.g); preview = null; setModel(); player.model.visible = !player.inCar; if (!S.started) { S.started = true; save(true); openIntro(); if (NET.pending) openMulti(); } } });
}
function openIntro() {
  if (S.lang === 'ar') { voice('ar-1', 1, 0, true); setTimeout(() => { if (UI.open) voice('ar-2', 1, 0, true); }, 4300); }
  UI.panel('🏙️ Science City', (el, close) => { el.innerHTML = '<div class="yq-intro"><img alt="" src="img/yousef-happy.webp"><p><b>' + L('أهلاً! أنا الأستاذ يوسف، مرشدك في المدينة.', 'Hi! I am Mr. Yousef, your guide in the city.') + '</b></p></div><p class="qq">' + L('تتعرض الأردن لسلسلة من المشكلات العلمية، وأنت عضو جديد في فريق العلماء الشباب. ابدأ من عمّان: أول بلاغ وصل من مختبر الكيمياء قرب الجامعة.', 'Jordan faces a chain of scientific problems, and you have just joined the young science team. It starts in Amman: the first call is from the chemistry lab near the university.') + '</p><button class="btn pri wide">' + L('أقبل المهمة الأولى', 'Accept the first mission') + '</button>'; el.querySelector('button').onclick = () => { close(); if (!S.done.chem) startMission('chem'); }; });
}

/* ---------- اللعب الجماعي ---------- */
const RACE = ['c3', 'boulevard', 'sports', 'uj', 'khalda', 'sweifieh', 'c5', 'abdoun'];
const net = { race: null, ch: null, remotes: {}, board: {} };
const myName = () => nick(S.char, parseInt(NET.me.slice(-3), 36) || 7);
const ride = createRide({ NET, player, look, L, UI, prepare: () => { if (cur) exitLab(); stopFlight(); auto = null; leaveAll(); }, place: (x, z) => { W.warm(x, z); const r = nearestRoad(x, z), on = roadDist(x, z) > 12; player.pos.set(on ? r.x : x, 0, on ? r.z : z); player.pos.y = groundY(player.pos.x, player.pos.z) + 0.3; collide(player.pos, 1); player.model.position.copy(player.pos); } });
const Voice = createVoice({ NET, L, toast: (t) => UI.toast(t), changed: () => { micHud(); if (multiDraw) multiDraw(); } });
NET.info = () => ({ name: myName(), char: S.char, coat: S.coat, car: S.car, paint: S.paint, team: net.team || 'r', vc: NET.host ? Voice.room : undefined, w: NET.host ? { d: +dayT.toFixed(4), x: forced || weather, s: S.season, g: +gameT.toFixed(2) } : undefined });
const WX = ['clear', 'cloudy', 'rain', 'snow', 'fog', 'dust'];
function netWorld(w) {
  if (!w) return; const d = +w.d; if (!(d >= 0 && d < 1)) return;
  netW = { d, x: WX.includes(w.x) ? w.x : 'clear' }; sigOff = (+w.g || 0) - gameT;
  if (['summer', 'winter', 'spring', 'autumn'].includes(w.s) && w.s !== S.season) { if (ownSeason === null) ownSeason = S.season; S.season = w.s; }
}
function netLeaveWorld() { netW = null; sigOff = 0; trAt = -1e9; if (ownSeason !== null) { S.season = ownSeason; ownSeason = null; } setNetClient(false); }
/* كل إطار: من يقود العالم؟ صاحب الغرفة يرسل، والباقي يعرضون ما يصلهم */
function netFrame() {
  const now = performance.now();
  if (!NET.room || NET.host) { if (netW || trAt > 0) netLeaveWorld(); }
  else if (now - trAt > 6000) setNetClient(false);
  const ids = NET.room && NET.host ? Object.keys(NET.peers) : [];
  if (!ids.length) return setAnchors([]);
  const me = cur ? player.back : player.pos;
  setAnchors([NET.me].concat(ids).sort().map((id) => (id === NET.me ? me : NET.peers[id])).filter((q) => q && q.x !== undefined && !q.lab && !q.fly).map((q) => ({ x: q.x, z: q.z })));
  if (!cur && now - trSent >= Math.max(250, (ids.length + 1) * 70)) { trSent = now; NET.send('tr', Object.assign({ ts: Math.round(now) }, netSnapshot())); }
}
function micHud() { const b = $('#mic'); b.hidden = !(NET.room && Voice.room); b.classList.toggle('on', Voice.on); b.textContent = Voice.on ? L('المايك شغال', 'Mic on') : L('شغّل المايك', 'Mic off'); }
$('#mic').onclick = () => Voice.toggle();
const MSG = { hi: ['👋 مرحباً', '👋 Hello'], come: ['📍 تعالوا إليّ', '📍 Come to me'], lab: ['🧪 إلى المختبر', '🧪 To the lab'], nice: ['👏 أحسنت', '👏 Well done'], wait: ['✋ انتظروني', '✋ Wait for me'], go: ['🏁 هيا ننطلق', "🏁 Let's go"] };
NET.on = (m, p) => {
  if (m.t === 'left') { drop(m.from); Voice.drop(m.from); return refreshMulti(); }
  if (m.t === 'status' || m.t === 'hostnow') return refreshMulti();
  if (m.t === 'claimed') { Voice.setRoom(true); teamHud(); return refreshMulti(); }
  if (!p) return;
  if (m.t === 'horn') { if (NET.host && m.from !== NET.me && Number.isFinite(m.x + m.z + m.h)) honkYield(m.x, m.z, m.h / 100); return; }
  if (m.t === 'tr') { if (!NET.host && m.from === NET.hostId) { const now = performance.now(); trAt = now; setNetClient(true); netApply(m, now); } return; }
  if (m.t === 'take') { if (NET.host) netRemove(m.id | 0); return; }
  if (m.t === 'hello' && m.from === NET.hostId && !NET.host) netWorld(m.w);
  if (m.t === 'rtc') return Voice.signal(m);
  if (m.t === 'micoff' && m.from === NET.hostId) { if (Voice.on) { Voice.off(); UI.toast(L('المضيف أطفأ المايكات', 'The host turned microphones off')); } return; }
  if (m.t === 'hello' && m.host && typeof m.vc === 'boolean') Voice.setRoom(m.vc);
  if (m.t === 'hello') { if (!p.shown) { p.shown = 1; UI.toast('👥 ' + p.name); refreshMulti(); } }
  if (m.t === 'pos') { const now = performance.now(), sn = { ts: +m.ts || now, x: +m.x || 0, y: +m.y || 0, z: +m.z || 0, h: +m.h || 0 }; pushSnap(p, sn, now); p.mv = !!m.mv; p.inCar = !!m.c; p.lab = m.l || null; p.fly = !!m.f; p.fk = m.f === 2 ? 'liner' : m.f === 3 ? 'jet' : 'prop'; p.v = String(m.v || '').slice(0, 16); p.k = Number(m.k) || 0; const rr = String(m.r || '').slice(0, 12), rt = Number(m.rt) || 0; if (rr === NET.me && p.r !== rr) UI.toast(L('🪑 ' + p.name + ' ركب معك', '🪑 ' + p.name + ' got in')); p.r = rr; p.rt = rt; if (p.x === undefined) { p.x = sn.x; p.y = sn.y; p.z = sn.z; p.h = sn.h; } }
  if (m.t === 'say' && MSG[m.k]) UI.toast(p.name + ': ' + T(MSG[m.k]));
  if (m.t === 'done') { const mm = MISSIONS.find((x) => x.id === m.m); if (mm) UI.toast(p.name + ' ✔ ' + T(mm.title) + ' ' + '★'.repeat(clamp(m.stars | 0, 1, 3))); }
  if (m.t === 'race' && m.from === NET.hostId) startRace(m.teams);
  if (m.t === 'cp' && NET.host) raceScore(m.from, m.i | 0);
  if (m.t === 'board' && m.from === NET.hostId) { net.board = m.board; if (m.win) raceEnd(m.win); }
  if (m.t === 'ch' && m.from === NET.hostId) { net.ch = m.ch; openChallenge(); }
  if (m.t === 'ans' && NET.host) checkAnswer(m.from, m);
  if (m.t === 'chres' && m.from === NET.hostId) challengeResult(m.ok, m.by);
};
function drop(id) { const r = net.remotes[id]; if (r) { scene.remove(r.g); delete net.remotes[id]; } }
/* مواقع الزملاء تُحسب قبل أي شيء، حتى يتحرك الراكب مع سيارة السائق في نفس الإطار */
function syncPeers() { const now = performance.now(); for (const id in NET.peers) { samplePeer(NET.peers[id], now); } }
function updateRemotes(dt) {
  for (const id in NET.peers) {
    const p = NET.peers[id]; if (p.x === undefined) continue;
    let r = net.remotes[id]; const key = [p.char, p.coat].join();
    if (!r || r.key !== key) { drop(id); const g = new THREE.Group(), h = makeHuman(p.char, {}), tag = labelSprite(p.name || '…', '#f9a8d4', 0.24); tag.position.y = 2.5; g.add(h, tag); scene.add(g); r = net.remotes[id] = { g, h, c: null, cars: {}, pl: null, key }; }
    r.g.position.set(p.x, p.y, p.z); r.g.visible = !cur && !p.lab && !p.r;
    const away = Math.hypot(p.x - player.pos.x, p.z - player.pos.z), seen = r.g.visible && away < 220;
    if (p.inCar && !p.fly && seen) {
      const d = CARS.find((c) => c.id === p.car) || CARS[0], ck = [p.v || d.type, p.v ? p.k : p.paint].join();
      if (!r.cars[ck]) { r.cars[ck] = remoteCar(p, d); r.g.add(r.cars[ck]); }
      if (r.c !== r.cars[ck]) { if (r.c) r.c.visible = false; r.c = r.cars[ck]; }
      r.c.visible = true; r.c.rotation.y = p.h; rollWheels(r.c, p.vs || 0, dt, clamp((p.yr || 0) * 0.35, -0.5, 0.5)); if (r.c.userData.model) setDetail(r.c, 'lo');
    } else if (r.c) r.c.visible = false;
    if (r.pl && r.pl.userData.kind !== p.fk) { r.g.remove(r.pl); r.pl = null; }
    if (p.fly && !r.pl) { r.pl = makePlane(p.fk); r.pl.rotation.order = 'YXZ'; r.g.add(r.pl); }
    if (r.pl) { r.pl.visible = !!p.fly; r.pl.rotation.y = p.h; if (p.fly) r.pl.userData.prop.rotation.z += dt * 40; }
    r.h.rotation.y = p.h; r.h.visible = !p.inCar && !p.fly && seen;
    const sp = p.sp || 0; if (r.h.visible) animHuman(r.h, sp > 4.5 ? 'run' : sp > 0.3 ? 'walk' : 'idle', gameT, dt, sp);
  }
}
/* سيارات الزملاء كأجسام صلبة (ما عدا التي أركبها) */
function ghostCars() {
  const out = [];
  for (const id in net.remotes) { const r = net.remotes[id], p = NET.peers[id]; if (!p || !r.c || !r.c.visible || !r.g.visible || (ride.on && ride.driver === id)) continue; const u = r.c.userData; out.push({ x: r.g.position.x, y: r.g.position.y, z: r.g.position.z, yaw: r.c.rotation.y, L: u.L, W: u.W }); }
  return out;
}
/* سيارة الزميل بنوعها ولونها الحقيقيين (أي سيارة أخذها) */
function remoteCar(p, own) { try { if (p.v) return makeCar(p.v, p.k || PAINTS[0]); } catch (e) {} return makeCar(own.type, PAINTS[p.paint] || PAINTS[0]); }
let sentAt = 0, sent = null, sentRide = '';
function sendPos() {
  if (!NET.room) return;
  const now = performance.now(), p = cur ? player.back : player.pos, y = player.inCar ? player.car.position.y : p.y, h = flying() ? flyYaw() : player.inCar ? player.carH : player.h;
  const moving = !sent || Math.hypot(p.x - sent.x, p.z - sent.z) > 0.04 || Math.abs(y - sent.y) > 0.04 || Math.abs(h - sent.h) > 0.02;
  const ids = Object.keys(NET.peers), movers = 1 + ids.filter((id) => NET.peers[id].mv && !NET.peers[id].r).length;
  const every = sendEvery({ riding: ride.on, moving, movers: movers + (ids.length ? 1 : 0), players: ids.length + 1 });
  if (now - sentAt < every - 8 && sentRide === ride.driver) return;
  sentAt = now; sent = { x: p.x, y, z: p.z, h }; sentRide = ride.driver;
  NET.send('pos', { ts: Math.round(now), x: +p.x.toFixed(2), y: +y.toFixed(2), z: +p.z.toFixed(2), h: +h.toFixed(2), mv: moving ? 1 : 0, c: player.inCar ? 1 : 0, l: cur ? cur.id : 0, f: flying() ? { prop: 1, liner: 2, jet: 3 }[flyKind()] : 0, v: player.inCar && player.veh ? player.veh.type : '', k: player.inCar && player.veh ? player.veh.color : 0, r: ride.driver, rt: ride.since });
}
/* سباق العلماء */
function startRace(teams) { net.race = { on: true, i: 0, teams: !!teams, asking: false }; net.board = {}; UI.closeAll(); if (cur) exitLab(); teleport(area('c2').x + 8, area('c2').z + 8); UI.banner(L('سباق العلماء', 'Science race'), L('8 نقاط، وعند كل نقطة سؤال', '8 checkpoints, one question each')); }
function raceScore(id, i) {
  const b = net.board[id] || (net.board[id] = { n: 0, name: id === NET.me ? myName() : (NET.peers[id] || {}).name, team: id === NET.me ? net.team || 'r' : (NET.peers[id] || {}).team });
  if (i !== b.n || !net.race) return; b.n++;
  let win = null;
  if (net.race.teams) { const sum = (t) => Object.values(net.board).filter((x) => x.team === t).reduce((s, x) => s + x.n, 0); if (sum('r') >= 12) win = L('الفريق الأحمر', 'Red team'); if (sum('b') >= 12) win = L('الفريق الأزرق', 'Blue team'); }
  else if (b.n >= RACE.length) win = b.name;
  NET.send('board', { board: net.board, win }); if (win) raceEnd(win);
}
function raceEnd(win) { if (!net.race) return; const mine = net.board[NET.me] ? net.board[NET.me].n : 0; net.race = null; sfx('win'); G.reward(mine * 25, mine * 15, L('السباق', 'Race')); if (mine >= 4) G.badge('team'); UI.panel('🏁 ' + L('انتهى السباق', 'Race over'), (el) => { el.innerHTML = '<p class="qq">🥇 ' + esc(win) + '</p>' + Object.values(net.board).sort((a, b) => b.n - a.n).map((b) => '<div class="li">' + esc(b.name) + ' <bdi>' + (b.n | 0) + '/' + RACE.length + '</bdi></div>').join(''); }); }
function updateRace() {
  const R = net.race; if (!R || !R.on || R.asking || UI.open) return; const a = area(RACE[R.i]);
  if (Math.hypot(player.pos.x - a.x, player.pos.z - a.z) < 18) { R.asking = true; slow(0); askOrb(R.i + 2, () => { if (!net.race) return; const i = R.i; R.i = Math.min(RACE.length - 1, R.i + 1); R.asking = false; routeT = 0; if (NET.host) raceScore(NET.me, i); else NET.send('cp', { i }); if (i === RACE.length - 1) R.on = false; }); setTimeout(() => { if (net.race === R && R.asking && !UI.open) R.asking = false; }, 500); }
}
/* تحدي المحطة التعاوني: كل لاعب يرى جزءاً من المعطيات */
function newChallenge() {
  const pairs = [[2, 4, 'series'], [6, 6, 'parallel'], [12, 4, 'parallel'], [2, 2, 'series'], [6, 6, 'series'], [6, 3, 'parallel']], p = pairs[Math.floor(Math.random() * pairs.length)];
  const R = p[2] === 'series' ? p[0] + p[1] : p[0] * p[1] / (p[0] + p[1]), V = [12, 24][Math.floor(Math.random() * 2)];
  const ids = [NET.me].concat(Object.keys(NET.peers)).slice(0, 4);
  net.answer = R; net.ch = { n: Math.floor(Math.random() * 1e6), V, I: +(V / R).toFixed(3), ids };
  NET.send('ch', { ch: net.ch }); openChallenge();
}
function openChallenge() {
  const c = net.ch; if (!c) return; let k = c.ids.indexOf(NET.me); if (k < 0) k = 0; const n = c.ids.length;
  const clues = [[L('الجهد', 'Voltage'), '<bdi>V = ' + (+c.V) + ' V</bdi>'], [L('التيار المطلوب', 'Required current'), '<bdi>I = ' + (+c.I) + ' A</bdi>'], [L('القانون', 'Law'), '<bdi>R = V ÷ I</bdi>'], [L('المتوفر', 'Parts'), '<bdi>2, 3, 4, 6, 12 Ω</bdi> · ' + L('توالي أو توازي', 'series or parallel')]];
  const mine = clues.filter((_, i) => i % n === k);
  const ROLE = [L('جامع البيانات', 'Data collector'), L('منفّذ التجربة', 'Experimenter'), L('محلّل النتائج', 'Analyst'), L('حلّال اللغز', 'Solver')];
  UI.panel('🤝 ' + L('تحدي المحطة التعاوني', 'Co-op station challenge'), (el) => {
    let r1 = 0, r2 = 0, mode = 'series';
    const draw = () => { el.innerHTML = '<p>' + L('دورك: ', 'Your role: ') + '<b>' + ROLE[k] + '</b>. ' + L('تبادلوا المعطيات صوتياً أو وجهاً لوجه.', 'Share your clues out loud.') + '</p>' + mine.map((m) => '<div class="li">' + m[0] + ': ' + m[1] + '</div>').join('') + '<div class="row">' + [['series', L('توالي', 'Series')], ['parallel', L('توازي', 'Parallel')]].map(([v, t]) => '<button class="btn ' + (mode === v ? 'on' : '') + '" data-m="' + v + '">' + t + '</button>').join('') + '</div>' + [1, 2].map((j) => '<div class="row">R' + j + ' ' + [2, 3, 4, 6, 12].map((v) => '<button class="btn sm ' + ((j === 1 ? r1 : r2) === v ? 'on' : '') + '" data-r="' + j + ':' + v + '">' + v + '</button>').join('') + '</div>').join('') + '<button class="btn pri wide" data-go>' + L('أرسل حل الفريق', 'Submit team answer') + '</button>';
      el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mode = b.dataset.m; draw(); })); el.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { const [j, v] = b.dataset.r.split(':').map(Number); if (j === 1) r1 = v; else r2 = v; draw(); }));
      el.querySelector('[data-go]').onclick = () => { if (!r1 || !r2) return; const a = { n: c.n, r1, r2, mode }; if (NET.host) checkAnswer(NET.me, a); else NET.send('ans', a); };
    };
    draw();
  });
}
/* المضيف وحده يعرف الجواب ويتحقق منه */
function checkAnswer(id, m) {
  if (!net.ch || m.n !== net.ch.n) return; const r = [2, 3, 4, 6, 12]; if (!r.includes(m.r1) || !r.includes(m.r2)) return;
  const R = m.mode === 'series' ? m.r1 + m.r2 : m.r1 * m.r2 / (m.r1 + m.r2), ok = Math.abs(R - net.answer) < 1e-6, by = id === NET.me ? myName() : (NET.peers[id] || {}).name;
  NET.send('chres', { ok, by }); challengeResult(ok, by);
  if (ok) net.ch = null;
}
function challengeResult(ok, by) { if (!ok) { sfx('bad'); return UI.toast(L('حل غير صحيح من ', 'Wrong answer from ') + by + L('، حاولوا مجدداً', ', try again')); } UI.closeAll(); sfx('win'); net.ch = null; G.reward(120, 80, L('تحدي الفريق', 'Team challenge')); G.badge('team'); UI.banner(L('نجح الفريق!', 'Team success!'), '💡'); }
let multiDraw = null;
const refreshMulti = () => { if (multiDraw) multiDraw(); teamHud(); };
function openMulti() {
  NET.pending = false;
  UI.panel('👥 ' + L('مركز اللعب الجماعي', 'Multiplayer centre'), (el) => {
    const ST = { online: '🟢 ' + L('متصل', 'Online'), reconnecting: '🟡 ' + L('إعادة الاتصال…', 'Reconnecting…'), error: '🔴 ' + L('تعذّر الاتصال بالخادم (يعمل بين نوافذ هذا الجهاز فقط)', 'Server unreachable (same-device windows only)'), local: '🟡 ' + L('وضع محلي', 'Local mode'), off: '… ' + L('جارٍ الاتصال', 'Connecting') };
    let last = '';
    multiDraw = () => {
      if (!el.isConnected) { multiDraw = null; return; }
      const now = Date.now(), rooms = Object.entries(NET.rooms).filter(([, r]) => now - r.seen < 8000);
      let h;
      if (!NET.room) h = '<p>' + L('اسمك في الغرف: ', 'Your room name: ') + '<b>' + myName() + '</b> ' + L('(أسماء مولّدة لحمايتك)', '(generated, for your safety)') + '</p><button class="btn pri wide" data-new>➕ ' + L('غرفة أصحاب: بالرمز ومع مايك', 'Friends room: code and voice') + '</button><button class="btn wide" data-pub>' + L('غرفة عامة: بدون مايك', 'Public room: no voice') + '</button><p class="hint">' + L('أعط رمز غرفة الأصحاب لمن تعرفهم فقط.', 'Share the friends-room code only with people you know.') + '</p><div class="row"><input data-code maxlength="6" dir="ltr" placeholder="CODE" aria-label="' + L('رمز الغرفة', 'Room code') + '" value="' + esc((location.search.match(/[?&]room=([A-Z0-9]{6})/i) || [])[1] || '') + '"><button class="btn" data-join>🚪 ' + L('دخول', 'Join') + '</button></div><h3>' + L('غرف مفتوحة الآن', 'Open rooms now') + '</h3>' + (rooms.length ? rooms.map(([c, r]) => '<button class="btn wide" data-r="' + esc(c) + '">' + esc(r.name) + ' · <bdi>' + (r.n | 0) + '/9</bdi></button>').join('') : '<p class="hint">' + L('لا غرف مفتوحة حالياً.', 'No open rooms right now.') + '</p>');
      else {
        const ps = Object.values(NET.peers);
        h = '<div class="code" dir="ltr">' + NET.room + '</div><p>' + (ST[NET.status] || '') + (NET.host ? ' · ' + L('أنت المضيف', 'You host') : '') + '</p><button class="btn" data-copy>📋 ' + L('نسخ رابط الدعوة', 'Copy invite link') + '</button>' + (Voice.room ? '<button class="btn pri wide" data-mic>' + (Voice.on ? L('المايك شغال: اضغط لإطفائه', 'Mic on: tap to turn off') : L('شغّل المايك', 'Turn mic on')) + '</button>' + (NET.host && ps.length ? '<button class="btn wide" data-micoff>' + L('إطفاء مايكات الجميع', 'Turn all mics off') + '</button>' : '') : '<p class="hint">' + L('المايك متاح في غرفة الأصحاب فقط.', 'Voice is only in friends rooms.') + '</p>') + '<h3>' + L('اللاعبون ', 'Players ') + (ps.length + 1) + '/9</h3><p class="hint">' + L('🪑 لما زميلك يسوق اضغط «اركب معه»: السيارة 4 والطيارة 9', '🪑 When a teammate drives, press “Ride”: cars seat 4, the plane 9') + '</p><div class="li">' + myName() + ' (' + L('أنت', 'you') + ')</div>' + ps.map((p) => '<div class="li">' + esc(p.name || '…') + (ride.driving(p) && ride.driver !== p.id && ride.free(p) > 0 ? '<button class="btn sm pri" data-ride="' + esc(p.id) + '">' + (p.fly ? '✈️ ' : '🚗 ') + L('اركب معه', 'Ride') + '</button>' : '') + '<button class="btn sm" data-goto="' + esc(p.id) + '">📍</button>' + (Voice.room ? '<button class="btn sm" data-mute="' + esc(p.id) + '">' + (Voice.muted[p.id] ? L('إلغاء الكتم', 'Unmute') : L('كتم', 'Mute')) + '</button>' : '') + '<button class="btn sm" data-block="' + esc(p.id) + '">🚫 ' + L('حظر', 'Block') + '</button></div>').join('') + '<div class="row">' + Object.keys(MSG).map((k) => '<button class="btn sm" data-say="' + k + '">' + T(MSG[k]) + '</button>').join('') + '</div><div class="row">' + [['r', L('الفريق الأحمر', 'Red team')], ['b', L('الفريق الأزرق', 'Blue team')]].map(([k, i]) => '<button class="btn ' + ((net.team || 'r') === k ? 'on' : '') + '" data-team="' + k + '">' + i + '</button>').join('') + '</div>' + (NET.host ? '<button class="btn pri wide" data-co ' + (ps.length ? '' : 'disabled') + '>🤝 ' + L('تحدي تعاوني (2–4)', 'Co-op challenge (2–4)') + '</button><button class="btn pri wide" data-race="0" ' + (ps.length ? '' : 'disabled') + '>🏁 ' + L('سباق فردي', 'Solo race') + '</button><button class="btn pri wide" data-race="1" ' + (ps.length ? '' : 'disabled') + '>⚔️ ' + L('معركة الفريقين', 'Team battle') + '</button>' : '<p class="hint">' + L('المضيف يبدأ التحديات.', 'The host starts challenges.') + '</p>') + '<button class="btn wide" data-leave>' + L('مغادرة الغرفة', 'Leave room') + '</button>';
      }
      if (h === last) return; last = h; const code = el.querySelector('[data-code]'), keep = code && code.value; el.innerHTML = h; if (keep && el.querySelector('[data-code]')) el.querySelector('[data-code]').value = keep;
      const on = (s, f) => el.querySelectorAll(s).forEach((b) => (b.onclick = () => f(b)));
      on('[data-new]', () => { Voice.reset(); NET.open = false; NET.create(); Voice.setRoom(true); multiDraw(); teamHud(); });
      on('[data-pub]', () => { Voice.reset(); NET.open = true; NET.create(); NET.advertise(); multiDraw(); teamHud(); });
      on('[data-join]', () => { Voice.reset(); if (!NET.join(el.querySelector('[data-code]').value)) UI.toast(L('الرمز 6 خانات', 'The code has 6 characters')); multiDraw(); teamHud(); });
      on('[data-r]', (b) => { Voice.reset(); NET.join(b.dataset.r, true); multiDraw(); teamHud(); });
      on('[data-copy]', () => { const u = location.origin + location.pathname + '?room=' + NET.room; navigator.clipboard && navigator.clipboard.writeText(u).then(() => UI.toast(L('نُسخ الرابط', 'Link copied')), () => UI.toast(u)); });
      on('[data-say]', (b) => { NET.send('say', { k: b.dataset.say }); UI.toast(T(MSG[b.dataset.say])); });
      on('[data-team]', (b) => { net.team = b.dataset.team; multiDraw(); });
      on('[data-ride]', (b) => { UI.closeAll(); ride.join(b.dataset.ride); });
      on('[data-goto]', (b) => { const p = NET.peers[b.dataset.goto]; if (p && p.x !== undefined) { UI.closeAll(); if (cur) exitLab(); teleport(p.x + 4, p.z + 4); } });
      on('[data-mic]', () => Voice.toggle());
      on('[data-micoff]', () => { NET.send('micoff'); UI.toast(L('أُطفئت المايكات', 'Microphones turned off')); });
      on('[data-mute]', (b) => Voice.mute(b.dataset.mute));
      on('[data-block]', (b) => { Voice.drop(b.dataset.block); NET.block(b.dataset.block); UI.toast(L('تم الحظر. أخبر معلمك إن أزعجك أحد.', 'Blocked. Tell your teacher if someone bothers you.')); });
      on('[data-co]', () => newChallenge()); on('[data-race]', (b) => { const t = +b.dataset.race; NET.send('race', { teams: t }); startRace(t); });
      on('[data-leave]', () => { ride.leave(); NET.leave(); Voice.reset(); Object.keys(net.remotes).forEach(drop); net.race = null; NET.listen(() => multiDraw && multiDraw()); multiDraw(); teamHud(); });
    };
    if (!NET.room) NET.listen(() => multiDraw && multiDraw());
    multiDraw();
    const t = setInterval(() => { if (!el.isConnected) { clearInterval(t); NET.stopListen(); } else multiDraw && multiDraw(); }, 1500);
  });
}
function teamHud() { micHud(); const e = $('#team'); if (!NET.room) { e.hidden = true; return; } e.hidden = false; e.textContent = '👥 ' + (Object.keys(NET.peers).length + 1) + ' · ' + NET.room; }
$('#team').onclick = () => openMulti();

/* ---------- الواجهة أثناء اللعب ---------- */
let hudT = 0, areaNow = null;
const mini = $('#mini').getContext('2d');
let miniScale = clamp(S.mz || 0.36, 0.2, 0.9);
function setMini(v) { miniScale = clamp(v, 0.2, 0.9); S.mz = Math.round(miniScale * 1000) / 1000; hudT = 0; $('#mzIn').disabled = miniScale > 0.89; $('#mzOut').disabled = miniScale < 0.21; }
$('#mzIn').onclick = () => setMini(miniScale * 1.45); $('#mzOut').onclick = () => setMini(miniScale / 1.45);
gestures($('#miniw'), (e) => ({ x: e.clientX, y: e.clientY }), { zoom: (f) => setMini(miniScale * f), tap: () => { if (started && !UI.open) openMap(); } });
setMini(miniScale);
/* عبارات الأستاذ حسب ما يحصل: السرعة، علم الأردن، الدبابة */
let speedCool = 0, flagIn = false, inTank = false;
function lines(dt) {
  if (!started || cur || UI.open || flying()) return;
  speedCool -= dt;
  if (player.inCar && !auto && speedCool < 0 && Math.abs(player.carV) * 3.6 > 100) { speedCool = 30; UI.coach('worried', L('على مهلك، السرعة زادت!', 'Slow down, you are speeding!'), 'ar-20'); }
  const f = POIS.find((o) => o.k === 'flag'), d = f ? Math.hypot(player.pos.x - f.x, player.pos.z - f.z) : 1e9;
  if (!flagIn && d < 60) { flagIn = true; UI.coach('happy', L('هذا علمنا، ارفع راسك! 🇯🇴', 'This is our flag. Hold your head high! 🇯🇴'), 'ar-22'); } else if (flagIn && d > 160) flagIn = false;
  const tank = player.inCar && player.veh.type === 'tank';
  if (tank && !inTank) UI.coach('happy', L('دبابة! سوقها شوي شوي.', 'A tank! Drive it gently.'), 'ar-23');
  inTank = tank;
}
/* الموقع الحالي: الشارع ثم الحي ثم أقرب معلم */
let locT = 0;
function placeNow() {
  const p = player.pos; let e = null, bd = 1e9;
  for (const q of edgesNear(p.x, p.z, 30)) { if (!q.name || q.tunnel) continue; const dx = q.b.x - q.a.x, dz = q.b.z - q.a.z, t = clamp(((p.x - q.a.x) * dx + (p.z - q.a.z) * dz) / (dx * dx + dz * dz), 0, 1), y = q.el ? Math.max(terrainH(p.x, p.z), lerp(q.a.y, q.b.y, t)) : terrainH(p.x, p.z), d = Math.hypot(p.x - q.a.x - dx * t, p.z - q.a.z - dz * t) + Math.abs(y - p.y) * 3; if (d < bd) { bd = d; e = q; } }
  const near_ = (list, max) => { let best = null, d = max; for (const o of list) { const k = Math.hypot(o.x - p.x, o.z - p.z); if (k < d) { d = k; best = o; } } return best; };
  const ar = near_(AREAS, 900), poi = near_(POIS.filter((o) => o.k !== 'secret' && o.k !== 'flag'), 160), street = e && bd < 40 ? streetName(e) : '';
  const lines = []; if (street) lines.push('🛣️ ' + street); if (ar) lines.push('🏙️ ' + L(ar.ar, ar.en)); if (poi && (!ar || poiName(poi) !== L(ar.ar, ar.en))) lines.push(L('قرب ', 'Near ') + poiName(poi));
  return lines.length ? L('أنت في:', 'You are at:') + '\n' + lines.join('\n') : '';
}
/* المهمات اختيارية */
function setFree(v) { S.free = v; if (v) { active = null; stopAuto(); } dest.set = null; path = null; routeT = 0; save(); }
function askMode() {
  S.free = false;
  UI.panel('🎮 ' + L('كيف بدك تلعب؟', 'How do you want to play?'), (el, close) => {
    el.innerHTML = '<p class="qq">' + L('بتقدر تغيّر رأيك بأي وقت من زر «لعب حر» فوق.', 'You can change this any time with the button at the top.') + '</p><div class="row"><button class="btn pri" data-m>📋 ' + L('بدي المهمات', 'Missions') + '</button><button class="btn pri" data-f>🕊️ ' + L('لعب حر', 'Free play') + '</button></div>';
    el.querySelector('[data-m]').onclick = () => { setFree(false); close(); }; el.querySelector('[data-f]').onclick = () => { setFree(true); close(); };
  });
}
{ const b = document.createElement('button'); b.id = 'bFree'; b.className = 'btn sm'; b.style.cssText = 'margin-top:6px;pointer-events:auto'; b.onclick = () => { b.blur(); setFree(!S.free); }; $('#obj').appendChild(b); }
/* انتقال فوري إلى الهدف أو الوجهة */
function goTo(x, z) { const r = nearestRoad(x, z), on = roadDist(x, z) > 12; teleport(on ? r.x : x, on ? r.z : z); }

function updateHud(dt) {
  hudT -= dt; if (hudT > 0) return; hudT = 0.1;
  const lv = level(), a = levelFloor(lv), b = levelFloor(lv + 1); UI.text('#lv', 'LV ' + lv); $('#xpbar').style.width = ((S.xp - a) / (b - a) * 100).toFixed(1) + '%'; UI.text('#coins', '🪙 ' + S.coins); UI.text('#stars', '⭐ ' + G.totalStars());
  const o = objective(); UI.text('#objText', o.text); UI.text('#bFree', S.free ? L('📋 بدي المهمات', '📋 Missions') : L('🕊️ لعب حر', '🕊️ Free play')); if (S.free === undefined && started && !UI.open && !cur && gameT > 6) askMode(); UI.text('#objDist', cur || o.free ? '' : Math.round(Math.hypot(o.x - player.pos.x, o.z - player.pos.z) * 2) + ' m');
  greetHisas(dt); updateNurse(dt, player.pos, !!cur, sfx); lines(0.1); updateSecrets(dt, started && !ride.on); locT -= 0.1; if (locT <= 0) { locT = 0.5; UI.text('#locText', cur ? '' : placeNow()); }
  near = UI.open ? null : findNear(); const pr = $('#prompt'); pr.hidden = !near || (TOUCH && !!near.car); /* أمر السيارة له زر خاص، فلا نكرره بصندوق وسط الشاشة */ if (near) UI.text('#prompt', (TOUCH ? '✋ ' : 'E · ') + near.label); $('#bUse').classList.toggle('ready', !!near && !player.inCar); if (controls) controls(near);
  document.body.classList.toggle('driving', player.inCar && !cur); radioInCar(player.inCar && !cur); document.body.classList.toggle('indoor', !!cur);
  if (player.inCar) { const kmh = Math.round(Math.abs(player.carV) * 3.6); UI.text('#kmh', String(kmh)); $('#needle').style.transform = 'rotate(' + (-120 + Math.min(1, kmh / 200) * 240) + 'deg)'; const d = player.car.userData.dmg || 0; UI.text('#dmg', d > 0.05 ? '🔧 ' + L('ضرر ', 'damage ') + Math.round(Math.min(1, d / 1.2) * 100) + '%' : ''); }
  if (!cur) {
    drawMap(mini, 150, 150, player.pos.x, player.pos.z, miniScale, false);
    for (const ar of AREAS) if (Math.hypot(ar.x - player.pos.x, ar.z - player.pos.z) < 45) { if (areaNow !== ar.id) { areaNow = ar.id; if (!S.visited.includes(ar.id)) { S.visited.push(ar.id); UI.banner(L(ar.ar, ar.en), L('منطقة جديدة', 'New area')); G.reward(15, 5); if (S.visited.filter((v) => v[1] !== ':').length >= 20) G.badge('explorer'); } G.daily('visit', 1, ar.id); } }
    for (const k in PLACES) if (!S.visited.includes('p:' + k) && Math.hypot(PLACES[k].x - player.pos.x, PLACES[k].z - player.pos.z) < 45) { S.visited.push('p:' + k); save(); }
    if (night > 0.7 && Math.hypot(player.pos.x - area('citadel').x, player.pos.z - area('citadel').z) < 40 && !S.badges.includes('night')) { G.badge('night'); G.reward(150, 100, L('سر القلعة الليلي', 'Night secret of the Citadel')); }
  }
}
function cull() { const p = started && !cur ? player.pos : camera.position; W.update(p.x, p.z, 1); for (const g of W.chunks) g.visible = Math.hypot(g.userData.cx - camera.position.x, g.userData.cz - camera.position.z) < W.VIEW + 300; }

/* ---------- الحلقة ---------- */
let last = performance.now(), frames = 0, fpsT = 0, fps = 60, cullT = 0, menuOrbit = true, slowN = 0, fastN = 0, skipN = 2, eased = false;
/* الجهاز البطيء: نخفّف المؤثرات على درجات حتى تبقى الحركة سلسة، دون حذف أي شيء من المدينة */
function ease(l) {
  perfL = Math.max(0, Math.min(3, l)); if (!perfL) return;
  const desk = !!postRef;
  if (perfL >= 2) post = null; /* الانعكاس الحقيقي يبقى في الدرجة الأولى، والدقة لا تنزل لحد التبكسل */
  dynScale = desk ? [1, 0.95, 0.9, 0.85][perfL] : [1, 0.92, 0.88, 0.82][perfL];
  if (perfL >= 2) { sun.castShadow = false; if (lights) lights.lite(); }
  setPx();
}
function watchFps() {
  if (S.q !== 'auto' || !started || cur) return;
  if (skipN > 0) { skipN--; return; }
  slowN = fps < 34 ? slowN + 1 : 0; fastN = fps > 55 ? fastN + 1 : 0;
  if (slowN >= 2 && perfL < 3) { ease(perfL + 1); S.perf = perfL; save(); slowN = 0; skipN = 1; }
  else if (fastN >= 24 && perfL > 0 && !eased) { eased = true; S.perf = perfL - 1; save(); } // دقيقة سلسة: نجرّب درجة أعلى في المرة القادمة
}
const test = { paused: false };
function step(dt) {
  gameT += dt;
  if (started) stats().time += dt;
  if (!started) { const a = gameT * 0.05, c = area('citadel'); const cy = terrainH(c.x, c.z); camera.position.set(c.x + Math.cos(a) * 190, cy + 62, c.z + Math.sin(a) * 190); camera.lookAt(c.x, cy + 4, c.z); updateSky(dt * 0.2); updateVehicles(dt); cullT -= dt; if (cullT < 0) { cullT = 0.1; W.update(c.x, c.z, 1); } return; }
  const inp = UI.open ? { x: 0, y: 0 } : moveInput();
  frameN++;
  syncPeers();
  if (ride.on) { jumpReq = false; if (cur) ride.cancel(); else ride.step(); }
  if (ride.on) {}
  else if (cur) updateWalk(dt, inp);
  else if (flying()) { jumpReq = false; flyStep(dt, inp, keys); }
  else if (busy()) { jumpReq = false; }
  else if (player.inCar) { jumpReq = false; if (UI.open) slow(Math.pow(0.05, dt)); updateCar(dt, inp); }
  else updateWalk(dt, inp);
  updateCapsuleView(player.pos, dt);
  updateCamera(dt); cabin(dt);
  if (preview) { const fx = Math.sin(look.yaw), fz = Math.cos(look.yaw), y = player.pos.y; const wide = innerWidth > 760, side = wide ? (S.lang === 'ar' ? -1.2 : 1.2) : 0; preview.g.position.set(player.pos.x, y, player.pos.z); camera.position.set(player.pos.x + fx * 3.7 - fz * side, y + 1.55, player.pos.z + fz * 3.7 + fx * side); camera.lookAt(player.pos.x - fz * side, y + (wide ? 1 : 0.1), player.pos.z + fx * side); preview.m.rotation.y = look.yaw + Math.sin(gameT * 0.5) * 0.4; animHuman(preview.m, preview.a, gameT, dt, preview.a === 'walk' ? 2 : preview.a === 'run' ? 5 : 0); }
  if (cur) { for (const f of cur.anim) f(gameT, dt); }
  else { updateVehicles(dt); law.update(dt, !!auto); radar.update(dt, !!auto); updateNpcs(dt); updateHelpers(dt); updateCrowd(dt); updatePickups(dt); updateRace(); delivery.update(); jobs.update(dt); updateRoute(dt); if (W.portals.sea) W.portals.sea.material.opacity = 0.4 + Math.sin(gameT * 3) * 0.12; cullT -= dt; if (cullT < 0) { cullT = 0.07; cull(); } }
  if (!cur) { cullStores(player.pos); updateBrt(dt, player.pos); }
  updateSky(dt); updateRemotes(dt); sendPos(); netFrame(); updateHud(dt);
  if (lights) lights.update(dt, night, !!cur);
  streetLife(dt);
  if (ny && !cur) ny.update(dt, dayT);
  ambience(cur ? 0.15 : player.inCar ? 0.7 : 0.45, cur ? 0 : rainK); engineCam(player.inCar && !cur ? camMode : 0);
}
const fx0 = { sunDir, fogCol, sunCol: sunFog, fogDens: 0, baseY: 0, time: 0, ssr: true, exposure: 1, bloom: 0.3, shutter: 0, subject: null, subjectR: 0 };
function render() {
  sky.position.set(camera.position.x, 0, camera.position.z); stars.position.copy(sky.position); W.far.position.copy(sky.position); phys.position.copy(camera.position);
  const sc = cur && started ? cur.scene : scene; if (cur && !sc.environment) sc.environment = scene.userData.env;
  if (!post) { renderer.render(sc, camera); if (inCab) cockpit.render(renderer, sc); return; }
  const inside = sc !== scene, focus = player.inCar ? player.car.position : player.pos;
  fx0.fogDens = inside ? 0 : fogDens; fx0.ssr = !inside; fx0.baseY = inside ? 0 : focus.y; fx0.time = gameT; fx0.bloom = inside ? 0.14 : 0.24 - night * 0.08; fx0.exposure = inside ? 1 : 0.95 + night * 0.25;
  fx0.shutter = started && !preview && !UI.open ? 0.5 : 0; fx0.subject = focus; fx0.subjectR = !started ? 0 : player.inCar ? 3.3 : 0.9;
  post.render(sc, fx0); if (inCab) cockpit.render(renderer, sc);
}
function loop(now) {
  requestAnimationFrame(loop); const real = Math.min(0.15, Math.max(0, (now - last) / 1000)); last = now; if (test.paused || document.hidden) return;
  const n = Math.max(1, Math.ceil(real / 0.05 - 0.01)), dt = real / n;
  if (!paused) for (let i = 0; i < n; i++) step(dt);
  if (!document.querySelector('iframe.vlab')) render(); /* نوقف رسم المدينة أثناء التجربة حتى لا تتباطأ */
  frames++; fpsT += real; if (fpsT > 2.5) { fps = frames / fpsT; frames = 0; fpsT = 0; watchFps(); }
}

/* ---------- الإقلاع ---------- */
const law = createLaw({ player, S, save, UI, L, W, POIS, signalGreen, gameT: () => gameT + sigOff, sfx, busy: () => !!cur || ride.on || flying(), goTo: (x, z) => goTo(x, z), repair: () => { repairOwn(); if (player.veh) repairCar(player.veh.m); }, stop: () => { stopAuto(); if (player.inCar) { player.veh.vx = player.veh.vz = player.veh.w = 0; player.carV = 0; } } });
$('#obj b').onclick = () => $('#obj').classList.toggle('min');
$('#obj').addEventListener('click', (e) => { if (e.target.closest('#bAuto,#bGo,#bFree')) $('#obj').classList.add('min'); });
const market = createMarket({ pos: () => (cur ? player.back : player.pos), redress: () => { setModel(); player.model.visible = !player.inCar; }, guide: (d) => { if (cur) exitLab(); dest.set = d; routeT = 0; UI.toast(L('اتبع الأسهم إلى ', 'Follow the arrows to ') + d.name); } });
vehEnv.violation = law.violation; vehEnv.hurt = law.hurt;
const radar = createRadar({ scene, player, L, UI, violation: law.violation, started: () => started, paused: () => !!cur || ride.on || flying() || !!UI.open || !!document.getElementById('law') });
$('#dmg').onclick = () => { if (!player.inCar) return; if (S.coins < 10) return UI.toast(L('التصليح بـ10 🪙', 'Repair costs 10 🪙')); S.coins -= 10; repairCar(player.veh.m); player.veh.warned = false; save(); sfx('ok'); UI.toast(L('🔧 تصلّحت السيارة ‎−10 🪙', '🔧 Car repaired −10 🪙')); };
let lights = null, controls = null;
function boot() {
  UI.applyLang(); setModel();
  const h = area('boulevard'), ok2 = S.map === 2, sp = (ok2 && S.pos) || [PLACES.hq.x, PLACES.hq.z + 24]; if (!ok2) { S.map = 2; S.pos = null; S.orbs = S.orbs || []; }
  W.warm(sp[0], sp[1]);
  player.pos.set(sp[0], groundY(sp[0], sp[1]) + 0.3, sp[1]); collide(player.pos, 1.2); void h;
  initRadio();
  initVehicles(vehEnv, { q: Q(), cars: qp().cars, peds: qp().peds });
  if (!W.lampGroups) W.lampGroups = new Set();
  lights = createNightLights({ scene, W, player, real: Q() !== 'low' });
  if (S.q === 'auto' && S.perf) ease(S.perf);
  initHelpers({ scene, player, low: Q() === 'low', get time() { return gameT; } }); initCrowd(vehEnv, qp().crowd, qp().see);
  setCar(); summon(); buildStores(scene); initBrt(scene);
  try { ny = createNewYear({ scene, player, camera, vehicles, area, low: Q() === 'low' }); } catch (e) { console.warn('newyear', e); }
  spotsList = initSecrets({ say: (id, ms) => setTimeout(() => { if (S.lang === 'ar' && (id !== 'ar-18' || flying())) voice(id, 1, 0, true); }, ms || 0), S, W, scene, player, look, save, sfx, engine, siren, UI, area, BOUNDS, terrainH, groundY, nearestRoad, roadDist, collide, obstacles, POIS, vehicles, spawnAt });
  $('#bJump').addEventListener('pointerdown', () => { if (flying()) keys.Space = true; }); for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('#bJump').addEventListener(ev, () => { if (flying()) keys.Space = false; });
  $('#toasts').innerHTML = ''; player.h = 0; look.yaw = Math.PI;
  window.ldSet(100, 100); $('#loading').hidden = true; watchVersion();
  menu = createMenu({ play, toMenu, openSettings: () => openSettings(true), openHelp, playing: () => started, openMulti: () => { if (!S.started) NET.pending = true; play(); if (S.started && !NET.pending) openMulti(); }, freeze: () => { started = false; }, playMission: (id) => { play(); startMission(id); } });
  menu.show();
  NET.pending = /[?&]room=/.test(location.search);
  setInterval(() => { if (started && !cur) { S.pos = [Math.round(player.pos.x), Math.round(player.pos.z)]; save(); } }, 4000);
  addEventListener('pagehide', () => { if (started) { const p = cur ? player.back : player.pos; S.pos = [Math.round(p.x), Math.round(p.z)]; save(true); } NET.leave(); });
  requestAnimationFrame(loop);
  if (menu.autoStart()) play();
}
/* خطّاف للاختبار الآلي */
controls = setupControls({ keys, L, player }); controls(null); setupWheel(keys);
window.SC = { traffic, get engineInfo() { return engineInfo(); }, get radar() { return radar; }, get perf() { return { level: perfL, fps, post: !!post }; }, ease, jobs, startJob, delivery, dest, setTime: (v) => { S.tm = String(v); dayT = v; }, setWeather: (v) => { forced = v; rainK = v === 'rain' ? 1 : 0; snowK = v === 'snow' ? 1 : 0; }, get law() { return law; }, get lights() { return lights; }, get night() { return night; }, ride, get remotes() { return net.remotes; }, hopIn, look, S, terrainH, groundY, route, nearestRoad, area, player, NET, net, npcs, atoms, W, camera, renderer, test, step, render, enter, exitLab, startMission, experiment, mentor, interact, teleport, toggleCar, openMap, openMulti, openGarage, menuInGame, get cur() { return cur; }, get active() { return active; }, get near() { return near; }, get secrets() { return spotsList; }, secretUse, get flying() { return flying(); }, get auto() { return auto; }, get fps() { return fps; }, vehicles, peds, helpers, loiterers, carAction, busy, summon, hopIn, ownCar, collide, roadDist, obstacles, propList, set dayT(v) { dayT = v; }, set weather(v) { forced = v; }, scene };
window.ldSet(90, 99, 'جارٍ رسم الحي حولك…');
await new Promise((r) => setTimeout(r, 60)); /* نرسم العداد قبل تجهيز الحي */
boot();

/* المرشد يعلّق بتعابير وجهه على ما يحدث */
sfxHook.fn = (k) => {
  if (!started) return;
  if (k === 'win') UI.coach('happy', L('عفية عليك! هيك الشغل!', 'Great job, champion!'), 'ar-3');
  else if (k === 'bad') setTimeout(() => { if (Date.now() - (UI._ct || 0) > 600) UI.coach('worried', L('ولا يهمك، جرّب كمان مرة.', 'Try again. You can do it!'), 'ar-4'); }, 30);
};

/* ---------- أدوات الشارع والقيادة التلقائية ---------- */
function angDiff(a, b) { return Math.atan2(Math.sin(a - b), Math.cos(a - b)); }
function nearRoad(x, z) {
  return nearestRoad(x, z);
}
let auto = null;
const autoBtn = $('#bAuto');
/* مسار ناعم على المسار الأيمن من الشارع */
/* يُبعد نقطة المسار عن جزيرة الدوار حتى تلف السيارة حولها */
function offIsland(x, z, e) {
  const o = e && e.el ? null : roundAt(x, z, 2.2); if (!o) return [x, z];
  const d = Math.hypot(x - o.x, z - o.z) || 1, m = o.r + 2.2; return [o.x + (x - o.x) / d * m, o.z + (z - o.z) / d * m];
}
function drivePath(pts) {
  const P = [pts[0]];
  for (let i = 1; i < pts.length; i++) { const [ax, az] = P[P.length - 1], [bx, bz] = pts[i], len = Math.hypot(bx - ax, bz - az); if (len < 0.3) continue; const n = Math.ceil(len / 1.5); for (let k = 1; k <= n; k++) P.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); }
  const soft = P.map((p, i) => { const r = Math.min(4, i, P.length - 1 - i); let x = 0, z = 0; for (let k = i - r; k <= i + r; k++) { x += P[k][0]; z += P[k][1]; } return [x / (2 * r + 1), z / (2 * r + 1)]; });
  let off = 0; const out = [], S = [0], major = [];
  soft.forEach((p, i) => { const a = soft[Math.max(0, i - 1)], b = soft[Math.min(soft.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, r = nearestRoad(p[0], p[1]), e = r && r.e; off = lerp(off, !e || e.one ? 0 : clamp(e.w * 0.22, 0.5, 2.4), 0.2); major.push(!!e && e.c <= 2); out.push(offIsland(p[0] - (b[1] - a[1]) / l * off, p[1] + (b[0] - a[0]) / l * off, e)); if (i) S.push(S[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1])); });
  return { pts: out, S, major, len: S[S.length - 1] };
}
function along(d, s) { let lo = 0, hi = d.S.length - 1; s = clamp(s, 0, d.len); while (hi - lo > 1) { const m = (lo + hi) >> 1; if (d.S[m] <= s) lo = m; else hi = m; } const k = (s - d.S[lo]) / ((d.S[hi] - d.S[lo]) || 1), a = d.pts[lo], b = d.pts[hi]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lo]; }
const headAt = (d, s) => { const a = along(d, s - 2), b = along(d, s + 3); return Math.atan2(b[0] - a[0], b[1] - a[1]); };
const jumpBtn = document.createElement('button'); { const st = document.createElement('style'); st.textContent = '#bGo{position:fixed;z-index:20;left:50%;transform:translateX(-50%);bottom:calc(30% + 14px);border:2px solid #38bdf8;border-radius:30px;padding:8px 18px;font:800 14px inherit;color:#fff;background:#0b1530e6;white-space:nowrap}#bGo[hidden]{display:none}.mapdest b{display:block;width:100%;margin-bottom:4px}'; document.head.appendChild(st); } jumpBtn.className = 'glass'; jumpBtn.id = 'bGo'; jumpBtn.hidden = true; autoBtn.after(jumpBtn);
$('#obj').append(autoBtn, jumpBtn); /* داخل صندوق المهمة حتى لا تغطي الشاشة */
jumpBtn.onclick = () => { if (flying()) return; const o = objective(); stopAuto(); dest.set = null; goTo(o.x, o.z); };
autoBtn.onclick = () => {
  if (flying()) return;
  if (auto) return stopAuto();
  const o = objective(), pts = route(player.pos.x, player.pos.z, o.x, o.z);
  if (!pts || pts.length < 2) return UI.coach('worried', L('ضيّعت الطريق؟ افتح الخريطة.', 'Lost? Open the map.'), 'ar-12');
  if (!hopIn()) return;
  auto = { d: drivePath([[player.car.position.x, player.car.position.z], ...pts]), s: 0, v: Math.max(0, player.carV), wait: 0, t: o };
  UI.coach('happy', L('اركب معي، أنا بوصّلك.', 'Get in, I will drive you.'), 'ar-11');
};
function stopAuto() { auto = null; slow(0); }
/* تُستدعى من updateCar: سرعة حسب المنعطفات والإشارات والسيارة التي أمامك */
function autoStep(dt) {
  const v = player.veh, A = auto, d = A.d, here = along(d, A.s)[2];
  let want = d.major[here] ? 19 : 14;
  for (let k = 0; k <= 36; k += 4) { const turn = Math.abs(angDiff(headAt(d, A.s + k + 8), headAt(d, A.s + k))); if (turn > 0.15) want = Math.min(want, Math.sqrt(Math.max(5.5, 15 - turn * 10) ** 2 + 10 * k)); }
  want = Math.min(want, 2.5 + Math.sqrt(8 * Math.max(0, d.len - A.s)));
  const hx = Math.sin(v.yaw), hz = Math.cos(v.yaw);
  for (const g of W.signals) { const dx = g.n.x - v.x, dz = g.n.z - v.z, f = dx * hx + dz * hz; if (f < 8.5 || f > 45 || Math.abs(dx * hz - dz * hx) > 7) continue; if (!signalGreen(g, Math.abs(hx) > 0.7 ? 0 : 1, gameT)) want = Math.min(want, Math.sqrt(9 * Math.max(0, f - 9.5))); }
  let blocked = false;
  for (const q of vehicles) { if (q === v || A.pass > 0) continue; const dx = q.x - v.x, dz = q.z - v.z, f = dx * hx + dz * hz; if (f < 0 || f > 16 || Math.abs(dx * hz - dz * hx) > 1.9) continue; want = Math.min(want, Math.max(0, f - 7) * 1.4); blocked = true; }
  /* سيارة واقفة بالطريق: لف عنها من اليسار */
  A.wait = blocked && A.v < 1 ? A.wait + dt : Math.max(0, A.wait - dt * 0.4); if (A.wait > 2) { A.pass = 26; A.wait = 0; } if (A.pass > 0) want = Math.min(want, 7);
  A.v = want > A.v ? Math.min(want, A.v + 4.5 * dt) : Math.max(want, A.v - 9 * dt);
  A.s += A.v * dt; A.pass = Math.max(0, (A.pass || 0) - A.v * dt); A.side = lerp(A.side || 0, A.pass > 6 ? 3 : 0, Math.min(1, dt * 1.8));
  const [px, pz] = along(d, A.s), h = headAt(d, A.s), [x, z] = A.side > 0.2 ? offIsland(px + Math.cos(h) * A.side, pz - Math.sin(h) * A.side, v.y > terrainH(px, pz) + 1.5 ? { el: true } : null) : [px, pz], yaw = v.yaw + angDiff(h, v.yaw) * Math.min(1, dt * (2.5 + A.v * 0.25));
  const done = A.s >= d.len - 0.8 || Math.hypot(A.t.x - x, A.t.z - z) < 14;
  autoMove(x, z, yaw, dt, A.v); player.carH = yaw; player.carV = A.v; engine(true, A.v, true, v.type, v.top);
  if (done) { stopAuto(); UI.coach('happy', L('وصلنا! يلا نبلّش التجربة.', 'We are here. Let us start the experiment!'), 'ar-6'); }
}
function autoUi() {
  const show = started && !cur && !UI.open && !flying() && !ride.on && (auto || (() => { const o = objective(); return Math.hypot(o.x - player.pos.x, o.z - player.pos.z) > 60; })());
  autoBtn.classList.toggle('on', !!auto); autoBtn.hidden = !show; jumpBtn.hidden = !show || !!auto || delivery.active || !!jobs.kind || net.race && net.race.on; const tj = L('انقلني فوراً', 'Jump there'); if (jumpBtn.textContent !== tj) jumpBtn.textContent = tj; const t = auto ? L('⏹ أوقف القيادة التلقائية', '⏹ Stop auto drive') : L('🧭 خذني إلى المهمة', '🧭 Drive me there'); if (autoBtn.textContent !== t) autoBtn.textContent = t;
}
setInterval(autoUi, 300);

/* ---------- حياة الشارع: خطوات، ناس، بياعون، سواقون، طيور ---------- */
let stepP = 0;
function streetLife(dt) {
  if (!started) return;
  if (!player.inCar && player.speed > 0 && player.vy === 0) { stepP += dt * player.speed * (player.speed > 4.5 ? 0.42 : 0.62); if (stepP > 1) { stepP = 0; footstep(player.speed > 4.5, !cur && roadDist(player.pos.x, player.pos.z) > 2.6); } }
  soundscape(dt, { spots: vendorSpots(), player, night, peds, loiterers, vehicles, yaw: look.yaw, green: player.inCar && !!player.veh && W.signals.some((s) => Math.hypot(player.pos.x - s.n.x, player.pos.z - s.n.z) < 30 && signalGreen(s, Math.abs(Math.sin(player.veh.yaw)) > 0.7 ? 0 : 1, gameT)), inside: !!cur, airborne: flying() || player.pos.y - groundY(player.pos.x, player.pos.z) > 9, talk: !UI.open && S.lang === 'ar' });
}
noEmoji();
