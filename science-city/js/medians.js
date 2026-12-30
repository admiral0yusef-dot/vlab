/* الجزر الوسطية: بين اتجاهي الشارع الواحد (جزيرة ضيقة) وبين مسربين متعاكسين مرسومين منفصلين
   في الخريطة (تملأ الفراغ بينهما). مزروعة أو رصيف. */
const YEL = [0.93, 0.74, 0.16], BLK = [0.13, 0.13, 0.14], PAVE = [0.8, 0.76, 0.68], GRASS = [0.3, 0.5, 0.2], CONC = [0.72, 0.72, 0.7];
const MAX_GAP = 13;

export function createMedians({ edgesNear, terrainH, roundAt, surfY }) {
  const dirOf = (e) => [(e.b.x - e.a.x) / e.len, (e.b.z - e.a.z) / e.len];
  const lerpY = (e, t) => e.a.y + (e.b.y - e.a.y) * t;
  const hAt = (e, s, x, z) => { const h = terrainH(x, z); return surfY(x, z, e.el ? Math.max(h, lerpY(e, s / e.len)) : h, e); };
  const proj = (x, z, e) => { const dx = e.b.x - e.a.x, dz = e.b.z - e.a.z, t = Math.max(0, Math.min(1, ((x - e.a.x) * dx + (z - e.a.z) * dz) / (dx * dx + dz * dz || 1))); const px = e.a.x + dx * t, pz = e.a.z + dz * t; return { t, x: px, z: pz, d: Math.hypot(x - px, z - pz) }; };
  const twoWay = (e) => !e.one && !e.ring && e.c <= 2 && e.w >= 8;

  /* المسرب المعاكس على يسار السائق عند النقطة s */
  function partner(e, s, elGap) {
    if (!e.one || e.c > 3 || e.a.ring && e.b.ring) return null;
    const [dx, dz] = dirOf(e), x = e.a.x + dx * s, z = e.a.z + dz * s, y = e.el ? lerpY(e, s / e.len) : 0;
    let best = null;
    for (const q of edgesNear(x, z, MAX_GAP + 14)) {
      if (q === e || !q.one || q.c > 3 || !!q.el !== !!e.el || q.a.ring && q.b.ring) continue;
      const [ux, uz] = dirOf(q); if (ux * dx + uz * dz > -0.9) continue;
      const p = proj(x, z, q); if (p.t <= 0.001 || p.t >= 0.999) { if (p.d > 0.5 && Math.abs((p.x - x) * dx + (p.z - z) * dz) > 1.5) continue; }
      const left = (p.x - x) * dz - (p.z - z) * dx, gap = left - e.w / 2 - q.w / 2;
      if (left < 3.2 || gap > MAX_GAP || (best && left >= best.D)) continue;
      if (e.el && (Math.abs(lerpY(q, p.t) - y) > 1.2 || gap > (elGap || 1.2))) continue; /* جسران منفصلان: لا جزيرة في الهواء */
      best = { q, D: left, gap };
    }
    return best;
  }
  /* هل يقطع هذه النقطةَ شارعٌ آخر؟ (فتحة في الجزيرة) */
  function crossed(x, z, e, other, half) {
    const t = ((x - e.a.x) * (e.b.x - e.a.x) + (z - e.a.z) * (e.b.z - e.a.z)) / (e.len * e.len), own = e.el ? Math.max(terrainH(x, z), lerpY(e, t)) : terrainH(x, z);
    if (surfY(x, z, own, e) - own > 0.25) return true; /* التحام مع مسار آخر: لا جزيرة داخله */
    for (const q of edgesNear(x, z, 16)) {
      if (q === e || q === other || !!q.el !== !!e.el || q.c > 5) continue;
      const [ux, uz] = dirOf(q), [dx, dz] = dirOf(e); if (Math.abs(ux * dx + uz * dz) > 0.9) continue;
      if (proj(x, z, q).d < q.w / 2 + half + 0.4) return true;
    }
    return !e.el && !!roundAt(x, z, 3.5);
  }
  /* قاعدة ثابتة: لا جزيرة فوق أسفلت أي شارع (حتى الموازي). تُفحص نقاط المقطع كلها */
  const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
  function onRoad(e, u, v, qa, qb, skipOwn) {
    const [dx, dz] = dirOf(e);
    for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) {
      const s = u + (v - u) * i / 2, a = qa[0] + (qa[1] - qa[0]) * i / 2, b = qb[0] + (qb[1] - qb[0]) * i / 2, q = a + (b - a) * j / 2;
      const x = e.a.x + dx * s - dz * q, z = e.a.z + dz * s + dx * q;
      for (const f of edgesNear(x, z, 10)) {
        if ((skipOwn && f === e) || f.tunnel) continue;
        if (skipOwn && !f.one && f.name === e.name) { const [fx, fz] = dirOf(f); if (Math.abs(fx * dx + fz * dz) > 0.9) continue; } /* امتداد الشارع نفسه */
        const r = proj(x, z, f);
        if (r.d >= f.w / 2 - 0.02) continue;
        /* جسر وشارع أرضي: ممنوع فقط إذا كان سطحاهما على نفس المستوى تقريباً (التحام المنزل) */
        if (!!f.el !== !!e.el) {
          const th = terrainH(x, z), k = clamp01(((x - f.a.x) * (f.b.x - f.a.x) + (z - f.a.z) * (f.b.z - f.a.z)) / (f.len * f.len));
          if (Math.abs(hAt(e, s, x, z) - surfY(x, z, f.el ? Math.max(th, f.a.y + (f.b.y - f.a.y) * k) : th, f)) > 1.4) continue;
        }
        return true;
      }
    }
    return false;
  }
  /* خط أصفر مزدوج مدهون حيث لا مساحة لجزيرة */
  function paint(B, e, u, v, qa, qb) {
    const [dx, dz] = dirOf(e), pt = (s, q) => { const x = e.a.x + dx * s - dz * q, z = e.a.z + dz * s + dx * q; return [x, hAt(e, s, x, z) + 0.27 + (5 - e.c) * 0.022, z]; };
    B.top.quadT(pt(u, qa + 0.09), pt(v, qb + 0.09), pt(v, qb - 0.09), pt(u, qa - 0.09), 2, YEL);
  }
  /* قطعة من الجزيرة بين إزاحتين (سالب = يسار السائق) */
  function slab(B, e, s0, s1, qa, qb, o) {
    const [dx, dz] = dirOf(e);
    const pt = (s, q, lift) => { const x = e.a.x + dx * s - dz * q, z = e.a.z + dz * s + dx * q; return [x, hAt(e, s, x, z) + lift, z]; };
    const lo0 = Math.min(qa[0], qb[0]), hi0 = Math.max(qa[0], qb[0]), lo1 = Math.min(qa[1], qb[1]), hi1 = Math.max(qa[1], qb[1]);
    const lift = o.lift;
    (o.planted ? B.green : B.top).quadT(pt(s0, hi0, lift), pt(s1, hi1, lift), pt(s1, lo1, lift), pt(s0, lo0, lift), o.planted ? 3 : 4, o.planted ? GRASS : o.color || PAVE);
    for (const side of o.walls) {
      const q0 = side < 0 ? lo0 : hi0, q1 = side < 0 ? lo1 : hi1, c = o.curb || (o.n % 2 ? YEL : BLK);
      const a = pt(s0, q0, 0.2), b = pt(s1, q1, 0.2), cc = pt(s1, q1, lift), d = pt(s0, q0, lift);
      B.curb.quad(a, b, cc, d, -dz * side, 0, dx * side, 0, 0, 1, 1, c[0], c[1], c[2]);
      /* حافة علوية مدهونة حتى تبقى الجزيرة واضحة من كاميرا القيادة */
      const i0 = q0 - side * 0.16, i1 = q1 - side * 0.16;
      B.curb.quadT(pt(s0, Math.max(q0, i0), lift + 0.02), pt(s1, Math.max(q1, i1), lift + 0.02), pt(s1, Math.min(q1, i1), lift + 0.02), pt(s0, Math.min(q0, i0), lift + 0.02), 2, c);
    }
  }
  /* فتحات الدوران للخلف: كل ~170 متراً فتحة 16 متراً في الجزيرة، قبلها سهم مدهون على المسرب الأيسر ولافتة زرقاء.
     الموضع محسوب من إحداثيات الخريطة نفسها حتى يتطابق نصفا الجزيرة من الاتجاهين. */
  const U_EVERY = 170, U_LEN = 16;
  const uT = (e, x, z) => (Math.abs(e.b.x - e.a.x) >= Math.abs(e.b.z - e.a.z) ? x : z);
  const uOpen = (t) => ((t % U_EVERY) + U_EVERY) % U_EVERY < U_LEN;
  const uCross = (a, b, at) => Math.floor((a - at) / U_EVERY) !== Math.floor((b - at) / U_EVERY);
  /* sgn: اتجاه السير على هذا المقطع (+1 من a إلى b). r إزاحة عن محور المقطع، موجبها يمين السائق */
  function uDeco(B, e, t0, t1, sb, sgn, laneR, medR, top) {
    const inc = (t1 - t0) * sgn > 0, [dx, dz] = dirOf(e);
    const xz = (l, r) => { const s = sb + sgn * l, q = sgn * r; return [e.a.x + dx * s - dz * q, s, e.a.z + dz * s + dx * q]; };
    const road = (l, r) => { const [x, s, z] = xz(l, r); return [x, hAt(e, s, x, z) + 0.3 + (5 - e.c) * 0.022, z]; };
    if (uCross(t0, t1, inc ? U_EVERY - 16 : U_LEN + 16)) {
      const [px, , pz] = xz(0, laneR);
      if (!crossed(px, pz, e, null, 0.3)) {
        const K = 1.5, W = 0.13, quad = (a, b, c, d) => B.top.quadT(road(a[0] * K, laneR + a[1] * K), road(b[0] * K, laneR + b[1] * K), road(c[0] * K, laneR + c[1] * K), road(d[0] * K, laneR + d[1] * K), 2, [0.97, 0.97, 0.95]);
        const o = 0.55; /* الساق على يمين وسط المسرب والرجوع على يساره */
        quad([0, o + W], [2.2, o + W], [2.2, o - W], [0, o - W]);
        for (let i = 0; i < 8; i++) { const A = Math.PI * i / 8, C = Math.PI * (i + 1) / 8, pt = (g, R) => [2.2 + Math.sin(g) * R, o - 0.55 + Math.cos(g) * R]; quad(pt(A, 0.55 + W), pt(C, 0.55 + W), pt(C, 0.55 - W), pt(A, 0.55 - W)); }
        quad([2.2, o - 1.1 - W], [1.3, o - 1.1 - W], [1.3, o - 1.1 + W], [2.2, o - 1.1 + W]);
        quad([1.3, o - 1.1 - 0.42], [0.45, o - 1.1], [0.45, o - 1.1], [1.3, o - 1.1 + 0.42]);
      }
    }
    if (uCross(t0, t1, inc ? U_EVERY - 1.5 : U_LEN + 1.5)) {
      const [x, s, z] = xz(0, medR); if (crossed(x, z, e, null, 0.3)) return;
      const y = hAt(e, s, x, z) + top;
      const face = (l, r0, r1, y0, y1, c) => { const P = (r, h) => { const [px, , pz] = xz(l, medR + r); return [px, y + h, pz]; }; B.curb.quad(P(r0, y0), P(r1, y0), P(r1, y1), P(r0, y1), -dx * sgn, 0, -dz * sgn, 0, 0, 1, 1, c[0], c[1], c[2]); };
      const POLE = [0.45, 0.46, 0.48], BLUE = [0.05, 0.25, 0.72], WHITE = [0.97, 0.97, 0.97];
      face(0, -0.06, 0.06, 0, 2.1, POLE);
      face(-0.02, -0.55, 0.55, 2.1, 3.2, WHITE); face(-0.03, -0.49, 0.49, 2.16, 3.14, BLUE);
      /* سهم الدوران: يطلع من اليمين ويرجع من اليسار */
      face(-0.04, 0.14, 0.28, 2.28, 2.86, WHITE); face(-0.04, -0.2, 0.28, 2.86, 3.0, WHITE); face(-0.04, -0.2, -0.06, 2.58, 2.86, WHITE);
      { const P = (r, h) => { const [px, , pz] = xz(-0.04, medR + r); return [px, y + h, pz]; }; B.curb.quad(P(-0.13, 2.34), P(-0.13, 2.34), P(0.08, 2.6), P(-0.34, 2.6), -dx * sgn, 0, -dz * sgn, 0, 0, 1, 1, WHITE[0], WHITE[1], WHITE[2]); }
    }
  }
  /* يبني جزيرة هذه القطعة من الشارع. يعيد trees: نقاط الأشجار على الأرض */
  function build(e, B, s0, s1, trees, road) {
    if (e.tunnel || e.c > 3) return false;
    const k = (e.name % 4) * 0.004 + (5 - e.c) * 0.022, [dx, dz] = dirOf(e);
    if (twoWay(e)) {
      const half = e.w >= 10 ? 0.75 : 0.55, a = e.el ? 0 : s0, b = e.el ? e.len : s1; if (b - a < 1.5) return true;
      const n = Math.ceil((b - a) / 2.4);
      for (let i = 0; i < n; i++) {
        const u = a + (b - a) * i / n, v = a + (b - a) * (i + 1) / n, m = (u + v) / 2;
        if (crossed(e.a.x + dx * m, e.a.z + dz * m, e, null, half) || onRoad(e, u, v, [-half, -half], [half, half], true)) continue;
        if (!e.el) {
          const t = (s) => uT(e, e.a.x + dx * s, e.a.z + dz * s);
          uDeco(B, e, t(u), t(v), u, 1, e.w / 4, 0, 0.5 + k);
          uDeco(B, e, t(v), t(u), v, -1, e.w / 4, 0, 0.5 + k);
          if (uOpen(t(m))) continue;
        }
        slab(B, e, u, v, [-half, -half], [half, half], { lift: e.el ? 0.75 : 0.5 + k, walls: [-1, 1], n: i, color: e.el ? CONC : PAVE, curb: e.el ? CONC : null });
      }
      return true;
    }
    if (!e.one) return false;
    const n = Math.max(1, Math.ceil(e.len / 3)); let any = false;
    for (let i = 0; i < n; i++) {
      const u = e.len * i / n, v = e.len * (i + 1) / n, m = (u + v) / 2, p = partner(e, m); if (!p) continue;
      const pa = partner(e, u + 0.05) || p, pb = partner(e, v - 0.05) || p;
      const mid = -p.D / 2, x = e.a.x + dx * m - dz * mid, z = e.a.z + dz * m + dx * mid;
      if (crossed(x, z, e, p.q, 0.3)) continue;
      if (!e.el) {
        const t = (s) => uT(e, e.a.x + dx * s - dz * mid, e.a.z + dz * s + dx * mid);
        uDeco(B, e, t(u), t(v), u, 1, -e.w / 4, mid, 0.5 + k);
      }
      const tm = uT(e, e.a.x + dx * m - dz * mid, e.a.z + dz * m + dx * mid), open = !e.el && uOpen(tm);
      /* الجزيرة تملأ الفراغ الحقيقي بين حافتي الأسفلت فقط، ونصف كل جهة يرسمه مسربها */
      const inner = -(e.w / 2 + 0.06), side = (r) => -(e.w / 2 + r.gap / 2);
      if (p.gap < 0.5) { if (p.gap > -3 && !open) paint(B, e, u, v, side(pa) + 0.14, side(pb) + 0.14); continue; }
      const qa = [inner, inner], qb = [Math.min(inner, side(pa)), Math.min(inner, side(pb))];
      if (onRoad(e, u, v, qa, qb, false)) continue;
      any = true;
      if (open) { /* الفتحة تُسفلت بين المسربين */
        const pt = (s, q) => { const x = e.a.x + dx * s - dz * q, z = e.a.z + dz * s + dx * q; return [x, hAt(e, s, x, z) + 0.236 + k, z]; };
        road.quadT(pt(u, qa[0] + 0.12), pt(v, qa[1] + 0.12), pt(v, qb[1]), pt(u, qb[0]), 9, [0.4, 0.42, 0.45]);
        continue;
      }
      const planted = p.gap >= 1.2 && !e.el && e.name % 3 !== 1;
      slab(B, e, u, v, qa, qb, { lift: e.el ? 0.75 : 0.5 + k, walls: [1], n: i, planted, color: e.el ? CONC : PAVE, curb: e.el ? CONC : null });
      /* شجرة كل 9 أمتار تقريباً، من مسرب واحد فقط، وفي منتصف الفراغ */
      const q = side(p), tx = e.a.x + dx * m - dz * q, tz = e.a.z + dz * m + dx * q;
      if (planted && (dx > 0 || (dx === 0 && dz > 0)) && Math.floor(u / 9) !== Math.floor(v / 9)) trees.push([tx, terrainH(tx, tz) + 0.5, tz, e.name % 2]);
    }
    return any;
  }
  return { build, partner, twoWay };
}
