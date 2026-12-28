/* المايك بين أعضاء الفريق (WebRTC). يعمل في «غرفة الأصحاب» التي يُدخل إليها بالرمز فقط، لا في الغرف العامة.
   المايك مطفأ حتى يشغّله اللاعب بنفسه، وكل لاعب يقدر يكتم أو يحظر، والمضيف يطفئ مايكات الجميع. لا يُسجَّل أي صوت. */
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };

export function createVoice({ NET, toast, changed, L }) {
  const links = {}, muted = {}; let stream = null, track = null, asking = false;
  const V = { room: false, on: false, muted };

  function close(id) { const l = links[id]; if (!l) return; try { l.pc.close(); } catch (e) {} if (l.audio) { l.audio.srcObject = null; l.audio.remove(); } delete links[id]; }
  const signal = (to, d) => NET.send('rtc', Object.assign({ to }, d));
  function open(id) {
    close(id);
    const pc = new RTCPeerConnection(ICE), l = links[id] = { pc, tx: null, queue: [], at: Date.now(), audio: null };
    pc.onicecandidate = (e) => { if (e.candidate) signal(id, { ice: e.candidate.toJSON() }); };
    pc.ontrack = (e) => {
      if (!l.audio) { l.audio = document.createElement('audio'); l.audio.autoplay = true; l.audio.setAttribute('playsinline', ''); document.body.appendChild(l.audio); }
      l.audio.srcObject = new MediaStream([e.track]); l.audio.muted = !!muted[id]; play(l.audio);
    };
    return l;
  }
  function play(a) { const p = a.play(); if (p && p.catch) p.catch(() => addEventListener('pointerdown', () => a.play().catch(() => {}), { once: true })); }
  async function offer(id) {
    const l = open(id); l.tx = l.pc.addTransceiver('audio', { direction: 'sendrecv' });
    await l.tx.sender.replaceTrack(track);
    await l.pc.setLocalDescription(await l.pc.createOffer()); signal(id, { sdp: l.pc.localDescription.toJSON() });
  }
  async function onSignal(m) {
    if (m.to !== NET.me || !V.room || NET.blocked[m.from]) return;
    const id = m.from;
    try {
      if (m.sdp && m.sdp.type === 'offer') {
        const early = links[id] && !links[id].pc.remoteDescription ? links[id].queue : [];
        const l = open(id); l.queue = early; await l.pc.setRemoteDescription(m.sdp);
        l.tx = l.pc.getTransceivers()[0]; l.tx.direction = 'sendrecv'; await l.tx.sender.replaceTrack(track);
        await l.pc.setLocalDescription(await l.pc.createAnswer()); signal(id, { sdp: l.pc.localDescription.toJSON() });
        for (const c of l.queue.splice(0)) await l.pc.addIceCandidate(c);
      } else if (m.sdp) {
        const l = links[id]; if (!l || l.pc.signalingState !== 'have-local-offer') return;
        await l.pc.setRemoteDescription(m.sdp); for (const c of l.queue.splice(0)) await l.pc.addIceCandidate(c);
      } else if (m.ice) {
        const l = links[id] || open(id); if (l.pc.remoteDescription) await l.pc.addIceCandidate(m.ice); else l.queue.push(m.ice);
      }
    } catch (e) {}
  }
  /* كل ثانيتين: وصلة لكل زميل (صاحب المعرّف الأصغر هو من يبدأ)، وإعادة المحاولة إن فشلت */
  function tick() {
    if (!NET.room) return reset();
    for (const id in links) if (!NET.peers[id]) close(id);
    if (!V.room || !window.RTCPeerConnection) return;
    for (const id in NET.peers) {
      if (NET.me > id) continue;
      const l = links[id], s = l && l.pc.connectionState;
      if (!l || s === 'failed' || s === 'closed' || (s !== 'connected' && Date.now() - l.at > 9000)) offer(id).catch(() => {});
    }
  }
  const apply = () => { for (const id in links) { const l = links[id]; if (l.tx) l.tx.sender.replaceTrack(track).catch(() => {}); } };
  function off() { if (track) track.stop(); track = null; stream = null; V.on = false; apply(); changed(); }
  async function on() {
    if (!V.room || asking || V.on) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast(L('هذا المتصفح لا يدعم المايك', 'This browser has no microphone support'));
    asking = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (!V.room || !NET.room) { stream.getTracks().forEach((t) => t.stop()); return; }
      track = stream.getAudioTracks()[0]; V.on = true; apply(); toast(L('المايك شغال، زملاؤك يسمعونك', 'Mic is on, your team can hear you'));
    } catch (e) { toast(L('لم يُسمح باستخدام المايك. فعّله من إعدادات المتصفح', 'Microphone not allowed. Enable it in the browser settings')); } finally { asking = false; changed(); }
  }
  function reset() { if (!V.room && !V.on && !Object.keys(links).length) return; Object.keys(links).forEach(close); V.room = false; off(); }
  setInterval(tick, 2000);
  addEventListener('pagehide', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden && V.on) off(); });

  return Object.assign(V, {
    signal: onSignal, reset, off,
    toggle: () => (V.on ? off() : on()),
    setRoom(v) { if (V.room === !!v) return; V.room = !!v; if (!v) { Object.keys(links).forEach(close); off(); } else { tick(); changed(); } },
    mute(id) { muted[id] = !muted[id]; if (links[id] && links[id].audio) links[id].audio.muted = muted[id]; changed(); },
    drop: close,
    state: () => Object.fromEntries(Object.entries(links).map(([id, l]) => [id, l.pc.connectionState]))
  });
}
