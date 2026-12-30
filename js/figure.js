/* Draws the exercise illustrations.
 *
 * A figure is a small skeleton. Each exercise gives two poses (a and b) as angles, and
 * this file works out the joints, draws the body, lights up the working muscles and
 * moves between the poses.
 *
 * Units: 1 unit = 1 SVG pixel in a 320 x 240 picture. x goes right, y goes UP from the floor.
 * Angles: 0 = right, 90 = up, -90 = down, 180 = left. A side-view figure faces right.
 *   shin: ankle to knee   thigh: knee to hip   torso: hip to shoulder
 *   ua: shoulder to elbow   fa: elbow to hand   head: tilt added to the torso angle
 * `pin` says which joint stays at `at`: ankle, hip, shoulder or hand.
 * `hand: [x, y]` reaches for a point instead of using ua/fa; `bend` (1 or -1) picks the elbow side.
 * `toe: [x, y]` does the same for the ankle, with `kbend`.
 * Keys ending in 2 belong to the far arm or leg; they copy the near one when left out.
 */
(function () {
  const L = { shin: 42, thigh: 44, torso: 52, ua: 29, fa: 28 };
  const W = 320, H = 240, FLOOR = 222;
  const rad = (d) => d * Math.PI / 180;
  const go = (p, a, l) => [p[0] + Math.cos(rad(a)) * l, p[1] + Math.sin(rad(a)) * l];
  const mix = (a, b, t) => a + (b - a) * t;
  const mid = (p, q, t) => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
  const n = (v) => v.toFixed(1);
  const pt = (p) => n(p[0]) + ' ' + n(FLOOR - p[1]);
  const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;

  // Two-bone reach: angles that take a limb from p to the target.
  function reach(p, target, l1, l2, bend) {
    const d = Math.min(Math.max(Math.hypot(target[0] - p[0], target[1] - p[1]), Math.abs(l1 - l2) + 0.5), l1 + l2 - 0.2);
    const base = ang(p, target);
    const off = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * 180 / Math.PI;
    const first = base + off * bend;
    return [first, ang(go(p, first, l1), go(p, base, d))];
  }

  function blend(a, b, t) {
    const out = {};
    new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => {
      const x = k in a ? a[k] : b[k], y = k in b ? b[k] : a[k];
      if (Array.isArray(x)) out[k] = x.map((v, i) => mix(v, y[i], t));
      else out[k] = typeof x === 'number' ? mix(x, y, t) : x;
    });
    return out;
  }

  /* ---------- shapes ---------- */
  // A limb that is thicker at one end.
  function limb(p, q, r1, r2, cls) {
    const a = ang(p, q), a1 = go(p, a + 90, r1), a2 = go(p, a - 90, r1), b1 = go(q, a + 90, r2), b2 = go(q, a - 90, r2);
    return `<path class="${cls}" d="M${pt(a1)}L${pt(b1)}A${r2} ${r2} 0 0 1 ${pt(b2)}L${pt(a2)}A${r1} ${r1} 0 0 1 ${pt(a1)}Z"/>`;
  }
  // A muscle: a curved belly on one side of a bone. side 1 = left of travel, -1 = right.
  function belly(p, q, t0, t1, side, inner, outer, cls) {
    const a = ang(p, q), s = mid(p, q, t0), e = mid(p, q, t1), m = mid(p, q, (t0 + t1) / 2);
    const c1 = go(m, a + 90 * side, outer * 1.75), c2 = go(m, a + 90 * side, inner);
    const s1 = go(s, a + 90 * side, (inner + outer) / 2.6), e1 = go(e, a + 90 * side, (inner + outer) / 2.6);
    return `<path class="${cls}" d="M${pt(s1)}Q${pt(c1)} ${pt(e1)}Q${pt(c2)} ${pt(s1)}Z"/>`;
  }
  const dot = (p, r, cls) => `<circle class="${cls}" cx="${n(p[0])}" cy="${n(FLOOR - p[1])}" r="${r}"/>`;
  const line = (p, q, cls) => `<path class="${cls}" d="M${pt(p)}L${pt(q)}"/>`;
  const box = (x, y, w, h, cls, r) => `<rect class="${cls}" x="${n(x)}" y="${n(FLOOR - y - h)}" width="${n(w)}" height="${n(h)}" rx="${r || 0}"/>`;

  /* ---------- who is drawn ---------- */
  // Builds (radii in units), chosen with setBody. Skin tone and hair vary from exercise to exercise.
  const BUILD = {
    female: { hip: 12.4, waist: 9.8, chest: 12, thigh: 13.4, shorts: 14, knee: 8, calf: 7, glute: 10.6, arm: 6.8, muscle: 1.6, fhip: 21, fwaist: 11.5, fthigh: 13.4 },
    male: { hip: 11.4, waist: 11.4, chest: 14.2, thigh: 12, shorts: 12.5, knee: 7.6, calf: 6.5, glute: 9, arm: 7.8, muscle: 0.4, fhip: 17, fwaist: 14, fthigh: 11.5 }
  };
  let body = 'female', B = BUILD.female, hair = 0, tone = 0;
  function setBody(v) { body = v; B = BUILD[v]; }
  function cast(ex) { // the same exercise always shows the same person
    let k = 0; for (const ch of ex.id) k = (k * 31 + ch.charCodeAt(0)) % 9973;
    hair = k % 3; tone = Math.floor(k / 3) % 3;
  }
  const CAP = '<path class="hair" d="M8.4-6C6.5-13.6-10.4-15-10.6-1-10.6 2.4-9.8 4.6-8 5.6-7 2.6-6.4-.6-3.6-3.4 0-5.2 5-5 8.4-6Z"/>';
  const FACE = '<ellipse class="skin" rx="9.6" ry="11.4"/><path class="skin" d="M8.6-1.6c1.8.8 4 2.6 3 4.2-.8 1-2.6.6-3.6.2z"/><path class="lip" d="M8 5c2.4-.4 3.2.8 2 1.7 1.2.6.6 2.2-2.4 1.9z"/><ellipse class="skin far" cx="-2" cy="1.4" rx="1.7" ry="2.6"/>';
  function headSide() {
    if (body === 'female') return [
      '<circle class="hair" cx="-1.6" cy="-4.6" r="13.6"/>' + FACE + '<path class="hair" d="M8.6-5.6C6-13-10-14-10.4-1-9.6 3-8 4-6.4 3-6-.6-4-3.6 0-4.6 3-5.2 6-5 8.6-5.6Z"/>',
      '<circle class="hair" cx="-7" cy="-13" r="8"/>' + FACE + CAP,
      '<path class="braid" d="M-8.4 0C-10.6 8-9.6 14-10.6 21M-5.6 2C-7 9-6 14-7 20"/>' + FACE + CAP
    ][hair];
    return [
      FACE + '<path class="hair" d="M8.2-6.6C6-13.4-9.8-14-10-2.6-8.6-2.4-6.6-3.4-5-5.2-1-6.4 4-6 8.2-6.6Z"/>',
      '<circle class="hair" cx="-1.4" cy="-4" r="11.8"/>' + FACE + CAP,
      FACE + CAP + '<path class="hair" d="M-3.6 2.4C-3 6 1 6 4.4 5.6 6 9 7.6 8.8 8.4 8.4 6.6 13.4-1.6 13.6-5 7.4Z"/>'
    ][hair];
  }
  function headFront(back) {
    const line = '<path class="hair" d="M-9.4-1.6C-10.6-15.4 10.6-15.4 9.4-1.6 7.8-5.8 4-7 0-7S-7.8-5.8-9.4-1.6Z"/>';
    const face = back ? '<ellipse class="hair" rx="9.6" ry="11.4"/>' : '<ellipse class="skin" rx="9.2" ry="11.4"/><path class="lip" d="M-3 5.4Q0 4.2 3 5.4 0 8.4-3 5.4Z"/>' + line;
    if (body === 'female') return [
      '<circle class="hair" cy="-3.6" r="14.6"/>' + face,
      '<circle class="hair" cy="-14" r="8.6"/>' + face,
      (back ? '' : '<path class="braid" d="M-9 0C-11 8-9 14-10.4 21M9 0C11 8 9 14 10.4 21"/>') + face + (back ? '<path class="braid" d="M-6 4V23M-2 6V25M2 6V25M6 4V23"/>' : '')
    ][hair];
    return [face, '<circle class="hair" cy="-3" r="12"/>' + face,
      face + (back ? '' : '<path class="hair" d="M-9 2C-7.4 5-5 4-3.6 4.2-4 9 4 9 3.6 4.2 5 4 7.4 5 9 2 8.6 14.6-8.6 14.6-9 2Z"/><path class="lip" d="M-2.4 5.6Q0 4.8 2.4 5.6 0 7.6-2.4 5.6Z"/>')][hair];
  }

  /* ---------- side view ---------- */
  function solveSide(P) {
    const J = {};
    const legFrom = (hip, s) => {
      if (P['toe' + s] || (!s ? false : P.toe && !('thigh2' in P))) {
        const [t, sh] = reach(hip, P['toe' + s] || P.toe, L.thigh, L.shin, P['kbend' + s] || P.kbend || 1);
        const knee = go(hip, t, L.thigh); return { knee, ankle: go(knee, sh, L.shin) };
      }
      const th = P['thigh' + s] ?? P.thigh, sh = P['shin' + s] ?? P.shin;
      const knee = go(hip, th + 180, L.thigh); return { knee, ankle: go(knee, sh + 180, L.shin) };
    };
    let hip;
    if (P.pin === 'ankle') hip = go(go(P.at, P.shin, L.shin), P.thigh, L.thigh);
    else if (P.pin === 'shoulder') hip = go(P.at, P.torso + 180, L.torso);
    else if (P.pin === 'hand') hip = go(go(go(P.at, P.fa + 180, L.fa), P.ua + 180, L.ua), P.torso + 180, L.torso);
    else hip = P.at;
    J.hip = hip;
    J.sh = go(hip, P.torso, L.torso);
    const near = legFrom(hip, ''), far = legFrom(hip, '2');
    if (P.pin === 'ankle') { near.ankle = P.at; near.knee = go(P.at, P.shin, L.shin); }
    J.knee = near.knee; J.ankle = near.ankle; J.knee2 = far.knee; J.ankle2 = far.ankle;
    const arm = (s) => {
      const target = P['hand' + s] || (s && !('ua2' in P) ? P.hand : null);
      let ua = P['ua' + s] ?? P.ua, fa = P['fa' + s] ?? P.fa;
      if (target) [ua, fa] = reach(J.sh, target, L.ua, L.fa, P['bend' + s] || P.bend || -1);
      const el = go(J.sh, ua, L.ua); return [el, go(el, fa, L.fa), fa];
    };
    [J.el, J.hand, J.faA] = arm(''); [J.el2, J.hand2] = arm('2');
    J.neckA = P.torso + (P.head || 0);
    J.head = go(J.sh, J.neckA, 21);
    J.foot = P.foot ?? 0; J.foot2 = P.foot2 ?? J.foot;
    J.torsoA = P.torso;
    return J;
  }

  function sideBody(J, m1, m2) {
    const has = (k) => m1.includes(k) ? 'm1' : m2.includes(k) ? 'm2' : '';
    const M = (k, fn) => has(k) ? fn(has(k)) : '';
    let s = '';
    const leg = (knee, ankle, foot, c, far) => {
      let o = limb(ankle, go(ankle, foot, 13), 4.6, 3.6, 'shoe' + (far ? ' far' : ''));
      o += limb(ankle, mid(ankle, knee, 0.68), 4.4, B.calf, c) + limb(mid(ankle, knee, 0.68), knee, B.calf, B.knee - 0.6, c) + limb(knee, J.hip, B.knee, B.thigh, c);
      if (!far) {
        o += M('calves', (k) => belly(ankle, knee, 0.3, 1, 1, 0, 6.5, k));
        o += limb(mid(knee, J.hip, 0.45), J.hip, (B.knee + B.thigh) / 2 + 0.3, B.shorts, 'shorts');
        o += M('quads', (k) => belly(knee, J.hip, 0.02, 0.92, -1, 0.5, 10 + B.muscle, k));
        o += M('hamstrings', (k) => belly(knee, J.hip, 0.02, 0.85, 1, 0.5, 9.5 + B.muscle, k));
        o += M('adductors', (k) => belly(knee, J.hip, 0.3, 0.98, 1, -3, 5, k));
      } else o += limb(mid(knee, J.hip, 0.45), J.hip, (B.knee + B.thigh) / 2, B.shorts - 0.5, 'shorts far');
      return o;
    };
    const arm = (el, hand, c, far) => {
      let o = limb(J.sh, el, B.arm, 5.4, c) + limb(el, hand, 5.4, 3.8, c) + dot(hand, 4.6, c);
      if (!far) {
        o += M('biceps', (k) => belly(J.sh, el, 0.2, 1, 1, 0, 6, k));
        o += M('triceps', (k) => belly(J.sh, el, 0.12, 1, -1, 0, 6, k));
        o += M('forearms', (k) => limb(mid(el, hand, 0.08), mid(el, hand, 0.8), 4.4, 3, k));
        o += M('shoulders', (k) => limb(J.sh, mid(J.sh, el, 0.35), 7.4, 5, k));
      }
      return o;
    };
    s += arm(J.el2, J.hand2, 'skin far', true);
    s += leg(J.knee2, J.ankle2, J.foot2, 'skin far', true);
    // torso, neck and head
    const chest = mid(J.hip, J.sh, 0.72), up = J.torsoA;
    s += limb(J.sh, J.head, 5, 5, 'skin');
    s += M('traps', (k) => limb(go(J.sh, up + 100, 5), go(J.head, up + 160, 7), 4.2, 2.6, k));
    const waist = mid(J.hip, J.sh, 0.36);
    s += limb(J.hip, waist, B.hip, B.waist, 'skin') + limb(waist, chest, B.waist, B.chest, 'skin') + limb(chest, mid(J.hip, J.sh, 0.98), B.chest, 8.5, 'skin');
    if (body === 'female') { // sports top
      s += limb(mid(J.hip, J.sh, 0.58), mid(J.hip, J.sh, 0.86), B.chest - 0.6, B.chest - 0.8, 'top') + dot(go(mid(J.hip, J.sh, 0.68), up - 90, 7), 7.6, 'top');
    }

    s += M('abs', (k) => belly(J.hip, J.sh, 0.06, 0.68, -1, 3, 11, k));
    s += M('obliques', (k) => limb(mid(J.hip, J.sh, 0.2), mid(J.hip, J.sh, 0.52), 5, 6, k));
    s += M('chest', (k) => belly(J.hip, J.sh, 0.56, 1.04, -1, 1, 12.5, k));
    s += M('lowerback', (k) => belly(J.hip, J.sh, 0.04, 0.5, 1, 2, 11, k));
    s += M('back', (k) => belly(J.hip, J.sh, 0.36, 1.02, 1, -1, 12.5, k));
    const h = J.head, a = J.neckA;
    s += `<g transform="translate(${n(h[0])} ${n(FLOOR - h[1])}) rotate(${n(90 - a)})">${headSide()}</g>`;
    { const c = go(J.hip, up + 118, 5.5); s += limb(c, go(c, up + 180, 4), B.glute, B.glute - 1.4, 'shorts'); }
    s += leg(J.knee, J.ankle, J.foot, 'skin', false);
    s += M('glutes', (k) => { const c = go(J.hip, up + 118, 5.5); return limb(c, go(c, up + 180, 5), B.glute - 1, B.glute - 2.2, k); });
    return { back: s, arm: arm(J.el, J.hand, 'skin near', false) };
  }

  /* ---------- front and back view (mirrored; leg2/arm2 keys break the mirror) ---------- */
  function solveFront(P) {
    const J = { L: {}, R: {} }, lean = P.torso ?? 90, SW = 19, HW = 9;
    let hip = P.at;
    const flip = (a) => 180 - a;
    if (P.pin === 'ankle') { // `at` is the right ankle; the hips follow it
      const hr = go(go(P.at, P.shin, L.shin), P.thigh, L.thigh); hip = [hr[0] - HW, hr[1]];
    } else if (P.pin === 'hand') {
      const s = go(go(P.at, P.fa + 180, L.fa), P.ua + 180, L.ua); hip = go([s[0] - SW, s[1]], lean + 180, L.torso);
    }
    J.hip = hip; J.chest = go(hip, lean, L.torso); J.lean = lean;
    [['R', 1, ''], ['L', -1, '2']].forEach(([k, d, s]) => {
      const o = J[k], v = (name) => { const own = P[name + '2']; return d === 1 ? P[name] : own !== undefined ? own : flip(P[name]); };
      o.hip = go(hip, lean - 90, HW * d); o.sh = go(go(J.chest, lean - 90, SW * d), lean, P.shrug || 0);
      o.knee = go(o.hip, v('thigh') + 180, L.thigh * (P.short || 1)); o.ankle = go(o.knee, v('shin') + 180, L.shin);
      const sc = P.armScale || 1;
      o.el = go(o.sh, v('ua'), L.ua * sc); o.hand = go(o.el, v('fa'), L.fa * (P.faScale || 1)); o.d = d;
      if (P.grip) { // both hands on a bar: [distance from the middle, height]
        const [u, f] = reach(o.sh, [hip[0] + P.grip[0] * d, P.grip[1]], L.ua, L.fa, -d);
        o.el = go(o.sh, u, L.ua); o.hand = go(o.el, f, L.fa);
      }
      if (P.feet) { // feet stay put: [right x, y, left x, y]
        const [t, q] = reach(o.hip, d === 1 ? P.feet.slice(0, 2) : P.feet.slice(2), L.thigh, L.shin, d);
        o.knee = go(o.hip, t, L.thigh); o.ankle = go(o.knee, q, L.shin);
      }
    });
    J.head = go(J.chest, lean + (P.head || 0), 24);
    J.hand = J.R.hand; J.hand2 = J.L.hand; J.sh = J.chest;
    return J;
  }

  function frontBody(J, m1, m2, back) {
    const has = (k) => m1.includes(k) ? 'm1' : m2.includes(k) ? 'm2' : '';
    const M = (k, fn) => has(k) ? fn(has(k)) : '';
    let s = '', arms = '';
    ['L', 'R'].forEach((side) => {
      const o = J[side], d = o.d;
      s += limb(o.ankle, go(o.ankle, d > 0 ? -35 : -145, 7), 5, 4.4, 'shoe');
      s += limb(o.ankle, mid(o.ankle, o.knee, 0.68), 4.4, B.calf, 'skin') + limb(mid(o.ankle, o.knee, 0.68), o.knee, B.calf, B.knee - 0.6, 'skin') + limb(o.knee, o.hip, B.knee, B.fthigh, 'skin');
      s += M('calves', (k) => limb(mid(o.ankle, o.knee, 0.52), mid(o.ankle, o.knee, 0.86), 4.6, 5.6, k));
      s += limb(mid(o.knee, o.hip, 0.5), o.hip, (B.knee + B.fthigh) / 2 + 0.3, B.fthigh + 0.5, 'shorts');
      if (!back) s += M('quads', (k) => limb(mid(o.knee, o.hip, 0.18), mid(o.knee, o.hip, 0.8), 5, 7.4, k));
      if (back) s += M('hamstrings', (k) => limb(mid(o.knee, o.hip, 0.15), mid(o.knee, o.hip, 0.72), 5, 7, k));
      s += M('adductors', (k) => belly(o.knee, o.hip, 0.2, 1, d, 0, 8, k));
    });
    const c = J.chest, h = J.hip, u = J.lean, off = (p, x, y) => go(go(p, u - 90, x), u, y);
    s += limb(c, J.head, 5.4, 5.4, 'skin');
    const poly = (pts, cls) => `<path class="${cls}" d="M${pts.map(pt).join('L')}Z"/>`;
    s += `<path class="skin" d="M${pt(off(c, -17, 6))}Q${pt(off(c, 0, 11))} ${pt(off(c, 17, 6))}Q${pt(off(c, 21, -22))} ${pt(off(h, B.fwaist, 18))}L${pt(off(h, B.fhip, -2))}L${pt(off(h, -B.fhip, -2))}L${pt(off(h, -B.fwaist, 18))}Q${pt(off(c, -21, -22))} ${pt(off(c, -17, 6))}Z"/>`;
    s += poly([off(h, -B.fhip * 0.8, 7), off(h, B.fhip * 0.8, 7), off(h, B.fhip + 1, -4), off(h, 0, -14), off(h, -B.fhip - 1, -4)], 'shorts');
    if (body === 'female') {
      s += poly([off(c, -13, 5), off(c, -9, 6), off(c, -7, -3), off(c, 7, -3), off(c, 9, 6), off(c, 13, 5), off(c, 17.5, -8), off(c, 15.5, -21), off(c, -15.5, -21), off(c, -17.5, -8)], 'top');
      if (!back) s += dot(off(c, -7.5, -12), 8.4, 'top') + dot(off(c, 7.5, -12), 8.4, 'top');
    }

    [-1, 1].forEach((d) => {
      s += M('traps', (k) => poly([off(c, d * 2, 15), off(c, d * 17, 6), off(c, d * 2, back ? -14 : 4)], k));
      if (back) {
        s += M('back', (k) => `<path class="${k}" d="M${pt(off(c, d * 2, -3))}L${pt(off(c, d * 17, -3))}Q${pt(off(c, d * 19, -20))} ${pt(off(c, d * 3, -36))}Z"/>`);
        s += M('lowerback', (k) => limb(off(h, d * 5, 8), off(h, d * 5, 19), 3.6, 3.4, k));
        s += M('glutes', (k) => dot(off(h, d * 9, -4), B.glute - 1.6, k));
      } else {
        s += M('chest', (k) => limb(off(c, d * 6, -8), off(c, d * 11, -6), 5, 5.6, k));
        s += M('abs', (k) => limb(off(h, d * 4, 8), off(h, d * 4, 28), 3.2, 3.6, k));
        s += M('obliques', (k) => limb(off(h, d * 11.5, 10), off(h, d * 13, 26), 2.8, 3.4, k));
      }
    });
    s += `<g transform="translate(${n(J.head[0])} ${n(FLOOR - J.head[1])}) rotate(${n(90 - ang(c, J.head))})">` + headFront(back) + '</g>';
    ['L', 'R'].forEach((side) => {
      const o = J[side], d = o.d;
      arms += limb(o.sh, o.el, B.arm, 5.4, 'skin near') + limb(o.el, o.hand, 5.4, 3.8, 'skin near') + dot(o.hand, 4.6, 'skin near');
      arms += M(back ? 'triceps' : 'biceps', (k) => limb(mid(o.sh, o.el, 0.35), mid(o.sh, o.el, 0.85), 4.6, 4, k));
      if (!back) arms += M('triceps', (k) => belly(o.sh, o.el, 0.25, 1, -d, 1, 6, k));
      arms += M('forearms', (k) => limb(mid(o.el, o.hand, 0.1), mid(o.el, o.hand, 0.8), 4.4, 3, k));
      arms += M('shoulders', (k) => limb(o.sh, mid(o.sh, o.el, 0.35), 7.4, 5, k));
    });
    return { back: s, arm: arms };
  }

  /* ---------- equipment ---------- */
  const plate = (p, r) => dot(p, r, 'iron') + dot(p, r * 0.62, 'iron-in') + dot(p, 2.4, 'steel-f');
  function held(kind, J, front, P) {
    const h = J.hand, h2 = J.hand2;
    if (kind === 'barbell') return front
      ? line([h2[0] - 40, h2[1]], [h[0] + 40, h[1]], 'steel') + [h[0] + 34, h2[0] - 40].map((x) => box(x, h[1] - 15, 6, 30, 'iron', 2)).join('')
      : plate(h, 18);
    if (kind === 'dumbbell' || kind === 'dumbbell1') {
      const one = (p) => front ? box(p[0] - 11, p[1] - 2, 22, 4, 'steel-f') + box(p[0] - 14, p[1] - 6.5, 7, 13, 'iron', 2) + box(p[0] + 7, p[1] - 6.5, 7, 13, 'iron', 2)
        : dot(p, 8, 'iron') + dot(p, 2.6, 'steel-f');
      return one(h) + (front && kind === 'dumbbell' ? one(h2) : '');
    }
    if (kind === 'hammer') { // dumbbell seen lengthways, square to the forearm
      const a = J.faA + 90, p = go(h, a, 11), q = go(h, a, -11);
      return line(p, q, 'steel') + line(go(h, a, 7), p, 'iron-l') + line(go(h, a, -7), q, 'iron-l');
    }
    if (kind === 'goblet') return box(h[0] - 1, h[1] - 12, 9, 24, 'iron', 3);
    if (kind === 'kettlebell') { const a = P.kb ?? -90; return line(h, go(h, a, 8), 'steel') + dot(go(h, a, 15), 9, 'iron'); }
    if (kind === 'suitcase') return [h, h2].map((p) => box(p[0] - 9, p[1] - 5, 18, 4, 'steel-f') + box(p[0] - 16, p[1] - 10, 8, 14, 'iron', 2) + box(p[0] + 8, p[1] - 10, 8, 14, 'iron', 2)).join('');
    if (kind === 'barbell-back') return plate(go(J.sh, J.torsoA + 90, 9), 18);
    if (kind === 'barbell-hip') return plate(go(J.hip, J.torsoA - 90, 16), 18);
    if (kind === 'dumbbell-knee') return dot(go(J.knee, 90, 14), 8, 'iron') + dot(go(J.knee, 90, 14), 2.6, 'steel-f');
    if (kind === 'handle') return line(go(h, 90, 5), go(h, -90, 5), 'steel');
    if (kind === 'widebar') return line([h2[0] - 14, h2[1]], [h[0] + 14, h[1]], 'steel');
    return '';
  }
  function prop(o, J) {
    const [t, x, y, w, h] = o;
    switch (t) {
      case 'bench': return box(x, y - 8, w, 8, 'pad', 3) + box(x + 10, 0, 5, y - 8, 'steel-f') + box(x + w - 15, 0, 5, y - 8, 'steel-f');
      case 'incline': { // x, y = hinge; w = angle; pad runs up and to the left
        const p = [x, y], q = go(p, w, 74); return line([x + 2, y], [x + 34, y], 'padline') + line([x + 14, y - 3], [x + 14, 0], 'steel') + line(go(p, w, 48), [go(p, w, 48)[0], 0], 'steel') + line(p, q, 'padline');
      }
      case 'box': return box(x, y, w, h, 'pad', 3);
      case 'chair': return box(x, y - 6, w, 6, 'pad', 2) + box(x + 2, 0, 4, y - 6, 'steel-f') + box(x + w - 6, 0, 4, y - 6, 'steel-f') + (h ? box(h > 0 ? x + w - 4 : x, y, 4, 38, 'steel-f') : '');
      case 'wall': return box(x, 0, 8, 200, 'wall');
      case 'bar': return dot([x, y], 4, 'steel-f') + line([x, y], [x, 240], 'steel thin');
      case 'lowbar': return line([x, y], [x, 0], 'steel thin') + dot([x, y], 5, 'iron');
      case 'barfront': return line([x, y], [x + w, y], 'steel') + line([x + 6, y], [x + 6, 0], 'steel thin') + line([x + w - 6, y], [x + w - 6, 0], 'steel thin');
      case 'post': return box(x, 0, 8, y, 'steel-f') + dot([x + 4, w || y - 6], 6, 'iron');
      case 'cable': return line([x, y], J.hand, 'cable');
      case 'cable2': return line([x, y], mid(J.hand, J.hand2, 0.5), 'cable');
      case 'band': return line([x, y], J.hand, 'band');
      case 'bandfoot': return line(J.ankle, J.hand, 'band');
      case 'towelfoot': return line(J.ankle, J.hand, 'towel');
      case 'mat': return box(x, -3, w, 3, 'mat');
      case 'line': return line([x, y], [w, h], 'steel');
      case 'padline': return line([x, y], [w, h], 'padline');
      case 'shinroll': return line([x, y], J.ankle, 'steel') + dot(go(J.ankle, ang(J.knee, J.ankle) + (w || 90), 10), 6, 'pad');
      case 'legplate': { const f = go(J.ankle, 38, 8); return line(go(f, 128, 32), go(f, -52, 22), 'padline') + line(f, [x, y], 'steel'); }
      default: return '';
    }
  }

  /* ---------- putting a frame together ---------- */
  function frame(anim, pose, m1, m2) {
    const front = anim.view === 'front' || anim.view === 'back';
    const J = front ? solveFront(pose) : solveSide(pose);
    const fig = front ? frontBody(J, m1, m2, anim.view === 'back') : sideBody(J, m1, m2);
    const props = (anim.props || []).map((o) => prop(o, J)).join('');
    const h = anim.held ? held(anim.held, J, front, pose) : '';
    return { props, body: anim.heldBehind ? h + fig.back + fig.arm : fig.back + h + fig.arm };
  }

  const floor = `<path class="floor" d="M0 ${FLOOR}H${W}"/>`;

  // A still picture: the finish position, with the start position faint behind it.
  function still(ex) {
    cast(ex);
    const a = frame(ex.anim, ex.anim.a, [], []), b = frame(ex.anim, ex.anim.b, ex.primary, ex.secondary);
    return `<svg class="fig tone${tone}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${floor}${b.props}<g class="ghost">${a.body}</g>${b.body}</svg>`;
  }

  // A moving picture inside `el`. Returns controls.
  function player(el, ex, onChange) {
    cast(ex);
    el.innerHTML = `<svg class="fig tone${tone}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ex.name}: drawing of the movement">${floor}<g></g></svg>`;
    const g = el.querySelector('g'), dur = (ex.anim.time || 2.6) * 1000;
    let t = 0, playing = false, raf = 0, last = 0, clock = 0;
    const draw = () => { cast(ex); const f = frame(ex.anim, blend(ex.anim.a, ex.anim.b, t), ex.primary, ex.secondary); g.innerHTML = f.props + f.body; };
    const tick = (now) => {
      if (!playing) return;
      clock += Math.min(now - (last || now), 60); last = now;
      // out, short pause, back, short pause
      const p = (clock % dur) / dur, ease = (x) => x * x * (3 - 2 * x);
      t = p < 0.4 ? ease(p / 0.4) : p < 0.5 ? 1 : p < 0.9 ? 1 - ease((p - 0.5) / 0.4) : 0;
      draw(); raf = requestAnimationFrame(tick);
    };
    const api = {
      play() { if (playing) return; playing = true; last = 0; raf = requestAnimationFrame(tick); onChange && onChange('play'); },
      show(v) { playing = false; cancelAnimationFrame(raf); t = v; clock = v ? dur * 0.45 : 0; draw(); onChange && onChange(v ? 'end' : 'start'); },
      pause() { playing = false; cancelAnimationFrame(raf); onChange && onChange('pause'); },
      stop() { playing = false; cancelAnimationFrame(raf); },
      get playing() { return playing; }
    };
    draw();
    return api;
  }

  window.Figure = { still, player, setBody };
})();
