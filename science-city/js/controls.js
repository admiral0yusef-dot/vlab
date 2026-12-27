/* أزرار تحكم واضحة مثل ألعاب السيارات: رسمة وتحتها اسم الفعل (بلا إيموجي) */
const svg = (d, fill) => '<svg viewBox="0 0 24 24" aria-hidden="true" ' + (fill ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') + '>' + d + '</svg>';
const ICON = {
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  map: svg('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>'),
  car: svg('<path d="M3 16v-4l2.5-5h13l2.5 5v4H3zM6 16v3M18 16v3M3 12h18"/><circle cx="7" cy="14" r=".6"/><circle cx="17" cy="14" r=".6"/>'),
  cam: svg('<path d="M3 7h11v10H3zM14 11l7-4v10l-7-4"/>'),
  horn: svg('<path d="M3 10v4h4l8 5V5l-8 5H3zM18 9a4 4 0 0 1 0 6"/>'),
  radio: svg('<path d="M3 9h18v11H3zM6 9l11-5"/><circle cx="8" cy="14.5" r="2.5"/><path d="M14 13h4M14 16h4"/>'),
  left: svg('<path d="M15 5 6 12l9 7z"/>', true), right: svg('<path d="M9 5l9 7-9 7z"/>', true),
  gas: svg('<path d="M8 2h8l1 20H7z"/><path d="M9 7h6M9 11h6M9 15h6"/>'),
  brake: svg('<path d="M4 7h16l-1 10H5z"/><path d="M8 10v4M12 10v4M16 10v4"/>'),
  drift: svg('<path d="M14 4c5 2 6 8 2 11M10 20c-5-2-6-8-2-11"/><path d="M16 11v4h4M8 13V9H4"/>'),
  run: svg('<circle cx="14" cy="4" r="2"/><path d="M11 9l4-1 2 4 3 1M14 9l-2 6 4 2 1 5M12 15l-3 3-5 1"/>'),
  jump: svg('<circle cx="12" cy="5" r="2"/><path d="M7 9l5 2 5-2M12 11v4l-3 3M12 15l3 3M5 22h14"/>'),
  enter: svg('<path d="M10 3h9v18h-9M3 12h11M10 8l4 4-4 4"/>'),
  exit: svg('<path d="M14 3H5v18h9M10 12h11M17 8l4 4-4 4"/>'),
  use: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/>'),
};
const CSS = '.rb.cb{flex-direction:column;align-items:center;justify-content:center;align-content:center;justify-items:center;gap:1px;line-height:1.1;padding:0;color:#fff}.rb.cb svg{width:24px;height:24px;flex:none;pointer-events:none}#acts .rb.cb svg,#steer .rb.cb svg{width:30px;height:30px}.rb.cb span{font:800 10px Cairo,Tahoma,sans-serif;pointer-events:none;white-space:nowrap}.rb.cb.ready,.rb.cb.on{color:#111;background:#facc15}'
  + '#side .rb.cb{width:52px;height:52px}#acts .rb.cb{width:66px;height:66px}#acts .rb.cb span,#steer .rb.cb span{font-size:11px}#steer .rb.cb{width:70px;height:70px}'
  + '#bRun{display:grid}body.driving #bRun{display:none}body.playing.driving #bUse{display:flex!important;border-color:#f87171}'
  + 'body.playing.driving #acts{display:grid;direction:ltr;grid-template-columns:auto auto;gap:8px;right:10px}body.driving #bUse{order:1}body.driving #bDrift{order:2;display:flex!important}body.driving #bBrake{order:3;display:flex!important}body.driving #bGas{order:4;display:flex!important;border-color:#4ade80}'
  + '@media (pointer:coarse){body.driving.exitnear #prompt{display:none}}@media (pointer:fine){body.playing #bRun,body.playing #bUse{display:none!important}body.playing.driving #acts{display:none}}'
  + '@media (max-width:440px){#steer{left:8px;gap:8px}#steer .rb.cb{width:62px;height:62px}body.playing.driving #acts{right:8px;gap:6px}body.playing.driving #acts .rb.cb{width:60px;height:60px}body.playing.driving #speed svg{width:100px;height:100px}body.playing.driving #speed .val{top:56px}}'
  + '@media (max-height:520px){#side .rb.cb{width:44px;height:44px}#side .rb.cb svg{width:20px;height:20px}#side .rb.cb span{font-size:9px}body.playing.driving #acts{grid-template-columns:repeat(4,auto);bottom:10px}body.playing.driving #acts .rb.cb{width:58px;height:58px}#side{bottom:80px!important}}';

export function setupControls({ keys, L, player }) {
  const $ = (s) => document.querySelector(s);
  const set = (id, icon, ar, en) => { const b = $('#' + id); if (!b) return; const key = icon + '|' + L(ar, en); if (b.dataset.k === key) return; b.dataset.k = key; b.classList.add('cb'); b.innerHTML = ICON[icon] + '<span>' + L(ar, en) + '</span>'; b.setAttribute('aria-label', L(ar, en)); };
  const run = document.createElement('button'); run.className = 'rb'; run.id = 'bRun'; $('#acts').insertBefore(run, $('#bJump'));
  let running = false;
  const setRun = (v) => { running = v; keys.ShiftLeft = v; run.classList.toggle('on', v); };
  run.onclick = () => { run.blur(); setRun(!running); };
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  return function refresh(near) {
    set('bMenu', 'menu', 'القائمة', 'Menu'); set('bMap', 'map', 'الخريطة', 'Map'); set('bCar', 'car', 'سيارتي', 'My car'); set('bCam', 'cam', 'الكاميرا', 'View'); set('bHorn', 'horn', 'زامور', 'Horn'); set('bRadio', 'radio', 'راديو', 'Radio');
    set('bL', 'left', 'يسار', 'Left'); set('bR', 'right', 'يمين', 'Right'); set('bGas', 'gas', 'بنزين', 'Gas'); set('bBrake', 'brake', 'فرامل', 'Brake'); set('bDrift', 'drift', 'درفت', 'Drift');
    set('bRun', 'run', 'اركض', 'Run'); set('bJump', 'jump', 'نط', 'Jump');
    const driving = player.inCar; if (driving && running) setRun(false);
    const car = near && (near.car || near.ride);
    if (driving) set('bUse', 'exit', 'انزل', 'Get out'); else if (car) set('bUse', 'enter', 'اركب', 'Get in'); else set('bUse', 'use', 'تفاعل', 'Use');
    document.body.classList.toggle('exitnear', !!(near && near.car));
  };
}
