/* ============================================================
   JG Chat — محادثة الفريق داخل الغرفة: نص وصوت (WebRTC مباشر بين اللاعبين)
   ضوابط للطلاب: لا يُحفظ شيء، تصفية الأرقام والروابط والألفاظ، كتم أي لاعب،
   المنشئ يتحكم بالكتابة الحرة والصوت، الصوت مغلق افتراضياً و«اضغط لتتحدث»
   ============================================================ */
(function () {
  'use strict';
  var JG = window.JG; if (!JG || !JG.NET || !JG.addTool) return;
  var G = JG.G, U = JG.UI, NET = JG.NET;
  var QUICK = ['👋 مرحباً', 'تعالوا إليّ', 'أحتاج مساعدة', 'وجدت البوابة', 'أحسنتم 👏', 'انتظروني', 'هيا إلى المختبر', 'نعم 👍', 'لا 👎'];
  var BAD = ['كلب', 'حمار', 'غبي', 'حقير', 'تافه', 'اخرس', 'انقلع', 'stupid', 'idiot', 'fuck', 'shit', 'bitch'];
  var C = JG.CHAT = { log: [], muted: {}, cfg: null, unread: 0 };
  function clean(s) {
    s = String(s || '').replace(/[\u0000-\u001f​-‏‪-‮]/g, ' ').slice(0, 120).trim();
    if (/(https?:|www\.|\.com\b|\.net\b|\.org\b|\.jo\b|\.me\b|@)/i.test(s)) s = '⛔ (حُجبت: لا روابط أو حسابات)';
    if (/(?:[0-9٠-٩۰-۹][\s\-._()+]*){6,}/.test(s)) s = '⛔ (حُجبت: لا أرقام هواتف)';
    var parts = s.split(/(\s+)/); return parts.map(function (w) { var n = w.toLowerCase().replace(/[ً-ْـ.,!?،؟]/g, '').replace(/^(يا|ال)/, ''); return BAD.indexOf(n) >= 0 ? '***' : w; }).join('');
  }
  C.clean = clean;
  function cfg() { if (!C.cfg) C.cfg = { free: !!(JG.GRADE && JG.GRADE.g >= 7), voice: false }; return C.cfg; }
  var teamOk = function (team) { return NET.mode !== 'teams' || team === NET.me.team; };
  function push(who, text, mine) {
    C.log.push({ who: who, text: text, mine: mine }); if (C.log.length > 60) C.log.shift();
    if (!panel) { if (!mine) { C.unread++; badge(); U.toast('💬 ' + String(who).replace(/[<>&]/g, '') + ': ' + text.replace(/[<>&]/g, ''), 3000); } } else paintLog();
  }
  var lastSend = 0, lastFrom = {};
  C.say = function (text, quick) {
    if (!NET.room || (!quick && !cfg().free) || Date.now() - lastSend < 1200) return false;
    text = quick ? text : clean(text); if (!text) return false; lastSend = Date.now();
    NET.send('chat', { x: text, tm: NET.me.team, q: quick ? 1 : 0 }); push(NET.me.name || 'أنا', text, true); return true;
  };
  NET.ext = NET.ext || {};
  NET.ext.chat = function (m, p) {
    if (C.muted[m.from] || !teamOk(m.tm) || Date.now() - (lastFrom[m.from] || 0) < 800) return; lastFrom[m.from] = Date.now();
    var x = String(m.x || ''); if (m.q) { if (QUICK.indexOf(x) < 0) return; } else { if (!cfg().free) return; x = clean(x); }
    if (x) push((p && p.name) || 'لاعب', x);
  };
  NET.ext.ccfg = function (m) { if (NET.host || m.from !== NET.hostId) return; var c = cfg(), ch = c.free !== !!m.free || c.voice !== !!m.voice; c.free = !!m.free; c.voice = !!m.voice; if (!c.voice && V.on) { voiceOff(); U.toast('أغلق المنشئ المحادثة الصوتية'); } if (ch) paint(); };
  function sendCfg() { if (NET.room && NET.host) { var c = cfg(); NET.send('ccfg', { free: c.free, voice: c.voice }); } }

  /* ---------- الصوت ---------- */
  var V = C.voice = { on: false, stream: null, pcs: {}, talking: {} };
  var ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
  function closePc(id) { var p = V.pcs[id]; if (!p) return; try { p.pc.close(); } catch (e) {} if (p.audio) p.audio.remove(); delete V.pcs[id]; delete V.talking[id]; paint(); }
  function peer(id) {
    closePc(id); var pc = new RTCPeerConnection(ICE), o = V.pcs[id] = { pc: pc, wait: [] };
    V.stream.getTracks().forEach(function (t) { pc.addTrack(t, V.stream); });
    pc.onicecandidate = function (e) { if (e.candidate) NET.send('vsig', { to: id, ice: e.candidate.toJSON() }); };
    pc.ontrack = function (e) { if (!o.audio) { o.audio = document.createElement('audio'); o.audio.autoplay = true; document.body.appendChild(o.audio); } o.audio.srcObject = e.streams[0]; o.audio.muted = !!C.muted[id]; var pl = o.audio.play(); if (pl && pl.catch) pl.catch(function () {}); };
    pc.onconnectionstatechange = function () { if (pc.connectionState === 'failed') U.toast('تعذّر الاتصال الصوتي مع أحد اللاعبين (قد تمنعه الشبكة)'); paint(); };
    return o;
  }
  function offer(id) { var o = peer(id), pc = o.pc; pc.createOffer().then(function (d) { return pc.setLocalDescription(d); }).then(function () { NET.send('vsig', { to: id, sdp: pc.localDescription.toJSON(), tm: NET.me.team }); }).catch(function () { closePc(id); }); }
  NET.ext.vjoin = function (m) { if (V.on && cfg().voice && teamOk(m.tm) && Object.keys(V.pcs).length < 7) offer(m.from); };
  NET.ext.vsig = function (m) {
    if (m.to !== NET.me.id || !V.on || !cfg().voice) return; var id = m.from, o = V.pcs[id];
    var flush = function (o) { o.wait.splice(0).forEach(function (c) { o.pc.addIceCandidate(c).catch(function () {}); }); };
    if (m.sdp) {
      if (m.sdp.type === 'offer') {
        if (!teamOk(m.tm)) return; if (o && o.pc.signalingState === 'have-local-offer' && NET.me.id < id) return;
        var early = o && !o.pc.remoteDescription ? o.wait : []; o = peer(id); o.wait = early; var pc = o.pc;
        pc.setRemoteDescription(m.sdp).then(function () { flush(o); return pc.createAnswer(); }).then(function (d) { return pc.setLocalDescription(d); }).then(function () { NET.send('vsig', { to: id, sdp: pc.localDescription.toJSON() }); }).catch(function () { closePc(id); });
      } else if (o) o.pc.setRemoteDescription(m.sdp).then(function () { flush(o); }).catch(function () {});
    } else if (m.ice) { if (!o) { o = peer(id); } if (o.pc.remoteDescription) o.pc.addIceCandidate(m.ice).catch(function () {}); else o.wait.push(m.ice); }
  };
  NET.ext.vbye = function (m) { closePc(m.from); };
  NET.ext.ptt = function (m) { if (V.pcs[m.from]) { V.talking[m.from] = !!m.on; paint(); if (m.on && !panel && NET.peers[m.from] && !C.muted[m.from]) U.toast('🔊 ' + String(NET.peers[m.from].name || '').replace(/[<>&]/g, '') + ' يتحدث', 1500); } };
  C.voiceOn = function () {
    if (V.on || !NET.room || !cfg().voice) return;
    if (!navigator.mediaDevices || !window.RTCPeerConnection) return U.toast('متصفحك لا يدعم المحادثة الصوتية');
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (s) {
      if (!NET.room || !cfg().voice) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      s.getAudioTracks().forEach(function (t) { t.enabled = false; }); V.stream = s; V.on = true; V.room = NET.room; NET.send('vjoin', { tm: NET.me.team }); paint();
    }).catch(function () { U.toast('لم يُسمح باستخدام الميكروفون'); });
  };
  function voiceOff() { if (!V.on) return; NET.send('vbye', {}); Object.keys(V.pcs).forEach(closePc); V.stream.getTracks().forEach(function (t) { t.stop(); }); V.stream = null; V.on = false; paint(); }
  C.voiceOff = voiceOff;
  function talk(on) { if (!V.on) return; V.stream.getAudioTracks().forEach(function (t) { if (t.enabled !== on) { t.enabled = on; NET.send('ptt', { on: on ? 1 : 0 }); } }); var b = panel && panel.querySelector('#cvPtt'); if (b) b.style.background = on ? '#ef4444' : '#6366f1'; }
  var origLeave = NET.leave;
  NET.leave = function () { voiceOff(); var r = origLeave.apply(NET, arguments); C.log = []; C.cfg = null; C.muted = {}; C.unread = 0; badge(); hide(); return r; };

  /* ---------- الواجهة ---------- */
  var panel = null;
  var S = 'style="font:800 13px inherit;font-family:inherit;color:#fff;background:#334155;border:0;border-radius:10px;padding:8px 10px;cursor:pointer"';
  function badge() { var b = document.getElementById('jgChatBtn'); if (b) b.textContent = C.unread ? '💬' + Math.min(9, C.unread) : '💬'; }
  function hide() { talk(false); if (panel) { panel.remove(); panel = null; } }
  function show() {
    if (!NET.room) return U.toast('المحادثة تعمل داخل غرفة اللعب الجماعي 👥'); if (panel) return hide();
    panel = document.createElement('div'); panel.id = 'jgChat'; panel.setAttribute('dir', 'rtl');
    panel.style.cssText = 'position:fixed;z-index:8000;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));width:min(340px,calc(100vw - 16px));max-height:min(78vh,560px);display:flex;flex-direction:column;gap:6px;overflow:auto;padding:10px;border-radius:16px;background:rgba(10,14,30,.96);border:1px solid #475569;color:#fff;font-size:14px;touch-action:pan-y';
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'wheel', 'keydown', 'keyup', 'click'].forEach(function (n) { panel.addEventListener(n, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(panel); C.unread = 0; badge(); paint();
  }
  function el(tag, text, css) { var e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (css) e.style.cssText = css; return e; }
  function paintLog() {
    var box = panel && panel.querySelector('#cvLog'); if (!box) return; box.textContent = '';
    if (!C.log.length) box.appendChild(el('div', 'لا رسائل بعد. لا تشارك معلوماتك الشخصية.', 'opacity:.65'));
    C.log.forEach(function (m) { var r = el('div', undefined, 'margin:3px 0;line-height:1.5'); r.appendChild(el('b', m.who + ': ', 'color:' + (m.mine ? '#4ade80' : '#7dd3fc'))); r.appendChild(el('span', m.text)); box.appendChild(r); });
    box.scrollTop = box.scrollHeight;
  }
  function paint() {
    if (!panel) return; var c = cfg(), draft = (panel.querySelector('#cvIn') || {}).value || '', focus = document.activeElement && document.activeElement.id === 'cvIn';
    panel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><b>💬 محادثة ' + (NET.mode === 'teams' ? 'فريقك' : 'الفريق') + '</b><button type="button" id="cvX" ' + S + '>✕</button></div>' +
      (NET.host ? '<div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12px"><label><input type="checkbox" id="cvFree"' + (c.free ? ' checked' : '') + '> الكتابة الحرة</label><label><input type="checkbox" id="cvVoice"' + (c.voice ? ' checked' : '') + '> السماح بالصوت</label></div>' : '') +
      '<div id="cvLog" style="min-height:80px;max-height:170px;overflow:auto;flex:none;background:#0f172a;border-radius:10px;padding:8px"></div><div id="cvQ" style="display:flex;flex-wrap:wrap;gap:4px"></div>' +
      (c.free ? '<div style="display:flex;gap:6px"><input id="cvIn" maxlength="120" placeholder="اكتب رسالة" style="flex:1;min-width:0;font:inherit;font-size:16px;border-radius:10px;border:1px solid #475569;background:#fff;color:#000;padding:8px"><button type="button" id="cvSend" ' + S + '>إرسال</button></div>' : '<div style="opacity:.7;font-size:12px">الكتابة الحرة مغلقة: استخدم الرسائل السريعة.</div>') +
      (c.voice ? (V.on ? '<button type="button" id="cvPtt" ' + S.replace('#334155', '#6366f1').replace('padding:8px 10px', 'padding:14px;user-select:none;-webkit-user-select:none;touch-action:none') + '>🎙️ اضغط مطولاً لتتحدث (X)</button><button type="button" id="cvOff" ' + S + '>الخروج من الصوت · متصل مع ' + Object.keys(V.pcs).filter(function (k) { return V.pcs[k].pc.connectionState === 'connected'; }).length + '</button>' : '<button type="button" id="cvOn" ' + S.replace('#334155', '#0d9488') + '>🎧 انضم للمحادثة الصوتية</button>') : '<div style="opacity:.7;font-size:12px">🔇 الصوت مغلق (يفتحه منشئ الغرفة).</div>') + '<div id="cvP"></div>';
    var q = panel.querySelector('#cvQ'); QUICK.forEach(function (t) { var b = el('button', t, 'font:700 12px inherit;font-family:inherit;color:#fff;background:#1e293b;border:1px solid #475569;border-radius:999px;padding:6px 9px;cursor:pointer'); b.type = 'button'; b.onclick = function () { C.say(t, true); }; q.appendChild(b); });
    var P = panel.querySelector('#cvP'); Object.keys(NET.peers).forEach(function (id) { var b = el('button', (C.muted[id] ? '🔇 ' : (V.talking[id] ? '🔊 ' : '👤 ')) + (NET.peers[id].name || 'لاعب') + (C.muted[id] ? ' (مكتوم)' : ' · كتم'), 'font:700 12px inherit;font-family:inherit;color:#fff;background:#1e293b;border:0;border-radius:8px;padding:6px 9px;margin:2px;cursor:pointer'); b.type = 'button'; b.onclick = function () { C.muted[id] = !C.muted[id]; if (V.pcs[id] && V.pcs[id].audio) V.pcs[id].audio.muted = C.muted[id]; paint(); }; P.appendChild(b); });
    var on = function (id, ev, f) { var e = panel.querySelector(id); if (e) e[ev] = f; };
    on('#cvX', 'onclick', hide);
    on('#cvFree', 'onchange', function () { c.free = this.checked; sendCfg(); paint(); });
    on('#cvVoice', 'onchange', function () { c.voice = this.checked; if (!c.voice) voiceOff(); sendCfg(); paint(); });
    var send = function () { var i = panel.querySelector('#cvIn'); if (C.say(i.value)) i.value = ''; };
    on('#cvSend', 'onclick', send); on('#cvIn', 'onkeydown', function (e) { if (e.key === 'Enter') { send(); e.preventDefault(); } });
    var i = panel.querySelector('#cvIn'); if (i) { i.value = draft; if (focus) i.focus(); }
    on('#cvOn', 'onclick', C.voiceOn); on('#cvOff', 'onclick', voiceOff);
    var ptt = panel.querySelector('#cvPtt'); if (ptt) { ptt.onpointerdown = function (e) { e.preventDefault(); try { ptt.setPointerCapture(e.pointerId); } catch (x) {} talk(true); }; ptt.onpointerup = ptt.onpointercancel = ptt.onlostpointercapture = function () { talk(false); }; ptt.oncontextmenu = function (e) { e.preventDefault(); }; }
    paintLog();
  }
  C.open = show;
  JG.addTool('jgChatBtn', '💬', 'محادثة الفريق (Y)', show);
  var typing = function (e) { return /INPUT|TEXTAREA/.test((e.target || {}).tagName); };
  addEventListener('keydown', function (e) { if (typing(e)) return; if (e.code === 'KeyY' && G.mode === 'play' && !U.open) { show(); e.preventDefault(); } if (e.code === 'KeyX' && V.on && !e.repeat) talk(true); });
  addEventListener('keyup', function (e) { if (e.code === 'KeyX') talk(false); });
  addEventListener('blur', function () { talk(false); });
  var sig = '';
  setInterval(function () {
    if (!NET.room) return; sendCfg();
    Object.keys(V.pcs).forEach(function (id) { if (!NET.peers[id] && !document.hidden) closePc(id); });
    var s = Object.keys(NET.peers).join() + NET.host; if (s !== sig) { sig = s; paint(); }
  }, 3000);
})();
