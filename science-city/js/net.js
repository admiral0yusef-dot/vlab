/* لعب جماعي حقيقي عبر Supabase Realtime Broadcast (المشروع نفسه المستخدم في مختبر الأردن).
   أمان الأطفال: لا أسماء حرة ولا دردشة حرة. الأسماء مولّدة والرسائل جاهزة. */
const URL_ = 'wss://uxjsbkopkizixvlzqmpk.supabase.co/realtime/v1/websocket';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4anNia29wa2l6aXh2bHpxbXBrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzNzcwNzYsImV4cCI6MjExMDk1MzA3Nn0.KcFrYSAm0PHcIyImwMaqxRajMJQzgZYpwRSHu4P5Y0g';
export const rid = (n) => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < n; i++) s += A[Math.floor(Math.random() * A.length)]; return s; };
const ANIM = ['صقر', 'مها', 'غزال', 'نسر', 'دلفين', 'ذئب', 'حسون', 'وعل'];
export const nick = (i, n) => 'عالم ' + ANIM[n % 8] + ' ' + (10 + (n % 90));

function Link(topic, onMsg, onStatus) {
  let ws = null, ref = 1, hb = 0, closed = false, tries = 0, ok = false, bc = null; const seen = new Set(), t = 'realtime:' + topic;
  const deliver = (m) => { if (!m || !m.mid || seen.has(m.mid) || m.from === NET.me) return; seen.add(m.mid); if (seen.size > 3000) seen.clear(); onMsg(m); };
  try { bc = new BroadcastChannel(topic); bc.onmessage = (e) => deliver(e.data); } catch (e) {}
  const raw = (o) => { try { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); } catch (e) {} };
  const open = () => {
    if (closed || window.__SC_OFFLINE) { onStatus('local'); return; }
    try { ws = new WebSocket(URL_ + '?apikey=' + KEY + '&vsn=1.0.0'); } catch (e) { onStatus('error'); return; }
    ws.onopen = () => { raw({ topic: t, event: 'phx_join', payload: { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false }, access_token: KEY }, ref: String(ref++), join_ref: '1' }); clearInterval(hb); hb = setInterval(() => raw({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(ref++) }), 25000); };
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.topic !== t) return; if (m.event === 'phx_reply' && m.payload && m.payload.status === 'ok' && !ok) { ok = true; tries = 0; onStatus('online'); } else if (m.event === 'broadcast' && m.payload) deliver(m.payload.payload); };
    ws.onclose = () => { ok = false; clearInterval(hb); if (closed) return; onStatus(tries > 2 ? 'error' : 'reconnecting'); tries++; setTimeout(open, Math.min(8000, 800 * tries)); };
  };
  this.send = (m) => { m.from = NET.me; m.mid = rid(12); if (bc) try { bc.postMessage(m); } catch (e) {} if (ok) raw({ topic: t, event: 'broadcast', payload: { type: 'broadcast', event: 'sc', payload: m }, ref: String(ref++), join_ref: '1' }); };
  this.close = () => { closed = true; clearInterval(hb); try { ws && ws.close(); } catch (e) {} try { bc && bc.close(); } catch (e) {} };
  open();
}

export const NET = {
  me: (() => { try { let v = sessionStorage.getItem('sc_pid'); if (!v) { v = rid(10); sessionStorage.setItem('sc_pid', v); } return v; } catch (e) { return rid(10); } })(),
  room: null, host: false, hostId: null, peers: {}, blocked: {}, status: 'off', link: null, lobby: null, rooms: {}, open: true,
  info: () => ({}), on: () => {},
  create() { this.leave(); this.byCode = false; this.room = rid(6); this.host = true; this.hostId = this.me; this._start(); },
  join(code, pub) { code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length !== 6) return false; this.leave(); this.room = code; this.host = false; this.hostId = null; this.byCode = !pub; this._since = Date.now(); this._start(); return true; },
  _start() {
    this.link = new Link('sc-' + this.room, (m) => this._msg(m), (s) => { this.status = s; this.on({ t: 'status' }); });
    this._beat = setInterval(() => this._tick(), 2000); setTimeout(() => this._tick(), 300);
  },
  _tick() {
    if (!this.room) return; /* غرفة دُخلت بكتابة الرمز ولم ينشئها أحد: أصغر معرّف يصير مضيفها، وتكون غرفة أصحاب */
    if (this.byCode && !this.host && !this.hostId && Date.now() - this._since > 5000 && Object.keys(this.peers).concat(this.me).sort()[0] === this.me) { this.host = this.claimed = true; this.hostId = this.me; this.on({ t: 'claimed' }); }
    this.send('hello', Object.assign({ host: this.host, claimed: !!this.claimed }, this.info()));
    const now = Date.now(); for (const id in this.peers) if (now - this.peers[id].seen > 9000) { delete this.peers[id]; this.on({ t: 'left', from: id }); }
    if (!this.host && this.hostId && !this.peers[this.hostId]) { const ids = Object.keys(this.peers).concat(this.me).sort(); if (ids[0] === this.me) { this.host = true; this.hostId = this.me; this.on({ t: 'hostnow' }); } }
    if (this.host && this.open && this.lobby && Object.keys(this.peers).length < 8) this.lobby.send({ t: 'room', room: this.room, n: Object.keys(this.peers).length + 1, name: this.info().name });
  },
  _msg(m) {
    if (this.blocked[m.from]) return;
    let p = this.peers[m.from]; if (!p) { if (Object.keys(this.peers).length >= 8) return; p = this.peers[m.from] = { id: m.from }; }
    p.seen = Date.now();
    if (m.t === 'hello') { Object.assign(p, { name: String(m.name || '').slice(0, 24), char: m.char | 0, coat: m.coat | 0, car: m.car, paint: m.paint | 0, team: m.team === 'b' ? 'b' : 'r' }); if (m.host) { if (this.claimed && (!m.claimed || m.from < this.me)) this.host = this.claimed = false; if (!this.claimed) this.hostId = m.from; } }
    if (m.t === 'bye') delete this.peers[m.from];
    this.on(m, p);
  },
  send(t, o) { if (this.link) this.link.send(Object.assign({}, o || {}, { t })); },
  listen(cb) { this.stopListen(); this.rooms = {}; this.lobby = new Link('sc-lobby', (m) => { if (m.t === 'room') { this.rooms[m.room] = { n: m.n, name: String(m.name || '').slice(0, 24), seen: Date.now() }; cb(); } }, () => cb()); },
  stopListen() { if (this.lobby && !this.host) { this.lobby.close(); this.lobby = null; } },
  advertise() { if (!this.lobby) this.lobby = new Link('sc-lobby', () => {}, () => {}); },
  block(id) { this.blocked[id] = 1; delete this.peers[id]; this.on({ t: 'left', from: id }); },
  leave() { if (this.link) { this.send('bye'); this.link.close(); } if (this.lobby) { this.lobby.close(); this.lobby = null; } clearInterval(this._beat); this.link = null; this.room = null; this.peers = {}; this.host = this.claimed = this.byCode = false; this.hostId = null; this.status = 'off'; }
};
