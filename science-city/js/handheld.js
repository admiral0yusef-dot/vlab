/* جهاز لعب صغير: نفس المشهد الحي على شاشة بدقة منخفضة ومجسمات بأوجه مسطحة. H للدخول والرجوع. */
export function createHandheld({ renderer, scene, camera, canvas, exit, toggle }) {
  const css = '#handheld{position:fixed;inset:0;display:none;z-index:0;pointer-events:none}body.handheld #handheld{display:block}body.handheld{background:#101418}'
    + '#handheld .screen{position:absolute;border-radius:6px;box-shadow:0 0 0 12px #0a0c10,0 0 0 16px #2b3040}'
    + '#handheld .body{position:absolute;border-radius:34px;background:linear-gradient(#e9c25a,#c8962c);box-shadow:0 18px 40px rgba(0,0,0,.55),inset 0 3px 0 rgba(255,255,255,.45)}'
    + '#handheld .brand{position:absolute;text-align:center;font:800 15px Cairo,Tahoma,sans-serif;color:#3a2a05;letter-spacing:1px}'
    + '#handheld .dp,#handheld .ab{position:absolute}#handheld .dp:before,#handheld .dp:after{content:"";position:absolute;background:#2a2a30;border-radius:4px}#handheld .dp{width:66px;height:66px}#handheld .dp:before{left:22px;top:0;width:22px;height:66px}#handheld .dp:after{top:22px;left:0;height:22px;width:66px}'
    + '#handheld .ab i{position:absolute;width:30px;height:30px;border-radius:50%;background:#a32648;box-shadow:inset 0 3px 0 rgba(255,255,255,.3)}'
    + '#handheld .led{position:absolute;width:8px;height:8px;border-radius:50%;background:#44e06a;box-shadow:0 0 8px #44e06a}'
    + 'body.handheld #gl{image-rendering:pixelated;inset:auto}body.handheld :is(#top,#obj,#miniw,#mzoom,#speed,#side,#prompt,#banner,#toasts,#team,#hisas){display:none!important}body.handheld.playing.driving #speed{display:none!important}';
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const el = document.createElement('div'); el.id = 'handheld';
  el.innerHTML = '<div class="body"></div><div class="screen"></div><div class="led"></div><div class="brand">VLab POCKET · H</div><div class="dp"></div><div class="ab"><i style="left:36px;top:0"></i><i style="left:0;top:28px"></i></div>';
  document.body.appendChild(el);
  const q = (c) => el.querySelector(c), flats = new Set();
  let on = false, keep = null, scan = 0;
  const box = (n, x, y, w, h) => Object.assign(q(n).style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  function layout() {
    const W = innerWidth, H = innerHeight, tall = W < H;
    let sw = tall ? Math.min(W - 56, 420) : Math.min(W * 0.56, (H - 110) * 1.5);
    const sh = sw / 1.5, sx = (W - sw) / 2, sy = tall ? Math.max(40, H * 0.14) : (H - sh) / 2 - 12;
    box('.screen', sx, sy, sw, sh);
    if (tall) { box('.body', sx - 20, sy - 28, sw + 40, sh + 210); q('.brand').style.cssText = `left:${sx}px;width:${sw}px;top:${sy + sh + 22}px`; q('.dp').style.cssText = `left:${sx + 4}px;top:${sy + sh + 64}px`; q('.ab').style.cssText = `left:${sx + sw - 76}px;top:${sy + sh + 66}px`; }
    else { box('.body', sx - 110, sy - 30, sw + 220, sh + 68); q('.brand').style.cssText = `left:${sx}px;width:${sw}px;top:${sy + sh + 16}px`; q('.dp').style.cssText = `left:${sx - 88}px;top:${sy + sh / 2 - 33}px`; q('.ab').style.cssText = `left:${sx + sw + 24}px;top:${sy + sh / 2 - 29}px`; }
    q('.led').style.cssText = `left:${sx + 4}px;top:${sy - 25}px`;
    Object.assign(canvas.style, { left: sx + 'px', top: sy + 'px', width: sw + 'px', height: sh + 'px', zIndex: 1 });
    canvas.style.position = 'fixed';
    renderer.setPixelRatio(1); renderer.setSize(240, 160, false);
    camera.aspect = 1.5; camera.updateProjectionMatrix();
  }
  function flat() { scene.traverse((o) => { for (const m of [].concat(o.material || [])) if (m.isMeshStandardMaterial && !m.flatShading && !flats.has(m)) { m.flatShading = true; m.needsUpdate = true; flats.add(m); } }); }
  const api = {
    get on() { return on; }, layout,
    set(v) {
      if (v === on) return; on = v; document.body.classList.toggle('handheld', on);
      if (on) { keep = canvas.getAttribute('style'); flat(); layout(); }
      else { for (const m of flats) { m.flatShading = false; m.needsUpdate = true; } flats.clear(); if (keep == null) canvas.removeAttribute('style'); else canvas.setAttribute('style', keep); exit(); }
      toggle(on);
    },
    /* المشهد يُرسم مباشرة بلا مؤثرات */
    render(sc) { if (++scan % 60 === 0) flat(); renderer.render(sc, camera); },
  };
  return api;
}
