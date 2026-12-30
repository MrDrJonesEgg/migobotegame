/* Penlight Knights: what each collab partner does when she drops in. `t` is how long it lasts, `step` does the work, `floor` is drawn under everybody and `art` over everybody.
   `a` is the time since she came in, and `v` is the part of the stage that you can see: l, r, t, b, w, h, and its middle x, y. */

/* ---------- Gura: the tide comes in, and so does she ---------- */
const tideAt = (a, v) => v.b - v.h * .62 * smooth(part(a, .1, 1.1)) * (1 - smooth(part(a, 3.1, .8)));
COLLAB.spoon = {
  t: 4, d: 'The tide comes in and floods the whole stage, and then she does a belly flop into it.',
  step(s, a, dt, v) { if (cueAt(s, .1)) as('leap').snd(120, 1, 'sine', .12, 420); if (cueAt(s, 1)) smackAll(s, 3, 'water', { kb: 120 }); if (cueAt(s, 2.4)) { thud(18); smackAll(s, 9, 'flop', { kb: 900 }); for (let i = 0; i < 6; i++) puff(v.x + rnd(-300, 300), v.y + rnd(-60, 90), pick(['#8fdcf5', '#e6fbff']), 9, 420, 11) } },
  art(s, a, v) {
    const y = tideAt(a, v), up = part(a, 1.3, 1.1), d = s.side, wave = (o, h) => { let q = `M${v.l - 20} ${v.b + 700} `; for (let i = 0; i <= 24; i++) { const x = v.l - 20 + i / 24 * (v.w + 40); q += `L${x} ${y + o + Math.sin(x * .017 + a * 5 + o) * h} ` } return q + `L${v.r + 20} ${v.b + 700}Z` };
    g.globalAlpha = .3; poly('#3f9fd8', wave(0, 13)); poly('#2f6fae', wave(46, 9)); g.globalAlpha = .9; let q = ''; for (let i = 0; i <= 24; i++) { const x = v.l - 20 + i / 24 * (v.w + 40); q += `${i ? 'L' : 'M'}${x} ${y + Math.sin(x * .017 + a * 5) * 13} ` } stroke('#e6fbff', 7, q);
    for (let i = 0; i < 4; i++) { const x = v.l + ((i * .27 + a * .2 * (i % 2 ? 1 : 1.5)) % 1.1) * v.w, Y = y + 34 + i * 30; at(x, Y, () => { g.globalAlpha = .95; poly('#2f6fae', 'M-26 14 Q-6 -34 22 -38 Q8 -8 20 14Z'); stroke('#e6fbff', 4, 'M-38 15 Q0 7 34 15') }) }
    at(v.x - d * v.w * .28, y + Math.sin(a * 5) * 9, () => { g.rotate(Math.sin(a * 4) * .2); pic('q_duck', 62, 16) });
    if (up > 0 && a < 2.55) doll('spoon', v.x + d * (up - 1) * v.w * .55, v.y + v.h * .3 - Math.sin(Math.min(1, up * 1.02) * Math.PI * .86) * v.h * .34, v.h * .56, { rot: d * (up * 2.1 - .5), face: d }); else if (a >= 2.55) { const o = part(a, 2.55, .5); doll('spoon', v.x, y + v.h * .16 + Math.sin(a * 5) * 8, v.h * .3 * easeO(o) + 1, { rot: Math.sin(a * 5) * .12 }); for (let i = 0; i < 11; i++) { const A = Math.PI * (1.08 + i * .084), R = v.h * .75 * easeO(o); g.globalAlpha = 1 - o; ell(v.x + Math.cos(A) * R, y + Math.sin(A) * R + o * o * 160, 24, 30, i % 2 ? '#e6fbff' : '#8fdcf5') } }
  }
};

/* ---------- Ame: case closed ---------- */
COLLAB.fork = {
  t: 3.7, d: 'She works out who did it, which turns out to be everybody, and stamps them all as guilty.',
  start(s, v) { s.who = onStage(v).sort((a, b) => a.x - b.x).slice(0, 14) },
  step(s, a, dt, v) { s.who.forEach((f, i) => { const at0 = 1.35 + i * Math.min(.12, 1.2 / s.who.length); if (a >= at0 && !s.done['g' + i]) { s.done['g' + i] = 1; if (!f.dead) { bump(isBoss(f) ? 14 : 6); as('slam').snd(170, .14, 'square', .1, 60); smack(s, f, 12, 'stamp', { kb: 0 }) } } }); if (cueAt(s, 2.9)) smackAll(s, 12, 'stamp') },
  art(s, a, v) {
    const l = s.who, x0 = v.l + v.w * .13, y0 = v.b - v.h * .04, k = part(a, .25, .9), f = 1 - part(a, 3.3, .4); g.globalAlpha = f; const pts = [[x0 + v.h * .1, y0 - v.h * .3], ...l.map(q => [q.x, q.y])];
    for (let i = 0; i < pts.length - 1; i++) { const u = clamp(k * (pts.length - 1) - i, 0, 1); if (u <= 0) break; const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; line('#1d1733', 7, ax, ay, ax + (bx - ax) * u, ay + (by - ay) * u); line('#ff3b5c', 3.5, ax, ay, ax + (bx - ax) * u, ay + (by - ay) * u) }
    l.forEach((q, i) => { const u = a - (1.35 + i * Math.min(.12, 1.2 / l.length)); if (u < -.18) { if (k > .9) shout('?', q.x, q.y - q.r - 24 + Math.sin(a * 9 + i) * 4, 34, '#ffdc7e'); return } const z = u < 0 ? 1 + -u * 12 : 1, big = isBoss(q) ? 62 : 32; g.save(); g.translate(q.x, q.y - 6); g.rotate(-.22); g.scale(z, z); const w = big * 4.3; g.globalAlpha = f * .92; stroke('#fff', big * .3, `M${-w / 2} ${-big * .72} h${w} v${big * 1.44} h${-w}Z`); stroke('#d81b3c', big * .16, `M${-w / 2} ${-big * .72} h${w} v${big * 1.44} h${-w}Z`); shout('GUILTY', 0, big * .06, big, '#d81b3c', 0, '#fff'); g.restore() });
    const up = smooth(part(a, 0, .3)); doll('fork', x0, y0 + (1 - up) * v.h * .6, v.h * .5, { rot: a > 1.3 && a < 3 ? Math.sin(a * 26) * .05 : 0 });
    const m = a < 1.2 ? [v.l + v.w * (.25 + a * .5), v.y + Math.sin(a * 5) * v.h * .18] : [x0 + v.h * .3, y0 - v.h * .3]; g.globalAlpha = f * .25; ell(m[0], m[1], v.h * .12, v.h * .12, '#c9f2ff'); g.globalAlpha = f; line('#8a5a34', 17, m[0] + v.h * .09, m[1] + v.h * .09, m[0] + v.h * .19, m[1] + v.h * .19); g.strokeStyle = '#ffd257'; g.lineWidth = 10; g.beginPath(); g.arc(m[0], m[1], v.h * .12, 0, TAU); g.stroke()
  }
};

/* ---------- Mori: she drops the mic ---------- */
const bigMic = h => { const r = h * .23; poly('#1d1733', `M${-r * .72} ${-h + r * 1.6} L${r * .72} ${-h + r * 1.6} L${r * .42} 0 L${-r * .42} 0Z`); poly('#4a4560', `M${-r * .6} ${-h + r * 1.7} L${r * .1} ${-h + r * 1.7} L${r * .05} -8 L${-r * .33} -8Z`); ell(0, -h + r, r * 1.05, r * 1.05, '#1d1733'); ell(0, -h + r, r * .94, r * .94, '#b9bfcc'); g.save(); g.beginPath(); g.arc(0, -h + r, r * .94, 0, TAU); g.clip(); for (let i = -6; i < 7; i++) { line('#7c8796', 3, -r, -h + r + i * r * .2 - r * .5, r, -h + r + i * r * .2 + r * .5); line('#7c8796', 3, -r, -h + r + i * r * .2 + r * .5, r, -h + r + i * r * .2 - r * .5) } g.restore(); ell(-r * .35, -h + r * .6, r * .24, r * .16, '#ffffffaa', -.6); box('#ff5c86', -r * .8, -h + r * 1.75, r * 1.6, r * .3, 5) };
COLLAB.pin = {
  t: 4, d: 'She performs a quick verse and then drops the mic. The mic is about the size of a bus.',
  step(s, a, dt, v) { for (const t of [.5, .95, 1.4]) if (cueAt(s, t)) { bump(6); as('slam').snd(70, .3, 'sine', .22, 45); smackAll(s, 1.4, t, { kb: 90 }) } if (cueAt(s, 2.35)) { thud(24); smackAll(s, 7.8, 'mic', { kb: 1000 }); for (const f of onStage(v)) freeze1(f, 1); for (let i = 0; i < 5; i++) puff(v.x + rnd(-90, 90), v.y + v.h * .22, '#d8dce8', 10, 520, 10) } },
  floor(s, a, v) { if (a > 1.9 && a < 3.6) { g.globalAlpha = Math.min(.45, (a - 1.9)); ell(v.x, v.y + v.h * .24, v.h * .3, v.h * .1, '#0b0f20') } if (a > 2.35) { g.globalAlpha = 1 - part(a, 3.3, .6); for (let i = 0; i < 9; i++) { const A = i / 9 * TAU + .2, R = v.h * .5 * easeO(part(a, 2.35, .2)); line('#120e1a', 7, v.x, v.y + v.h * .24, v.x + Math.cos(A) * R * .5, v.y + v.h * .24 + Math.sin(A + .2) * R * .3, v.x + Math.cos(A) * R, v.y + v.h * .24 + Math.sin(A) * R * .62) } } },
  art(s, a, v) {
    const x = v.l + v.w * .17, y = v.b - v.h * .06, beat = Math.abs(Math.sin(a * 7)), up = smooth(part(a, 0, .3)) * (1 - smooth(part(a, 3.6, .4))); for (const q of [-1, 1]) { const X = v.x + q * v.w * .43, h = v.h * .3; g.save(); g.translate(X, y + (1 - up) * v.h * .6); g.scale(1 + beat * .05, 1 + beat * .05); box('#12182f', -h * .34, -h, h * .68, h, 9); ell(0, -h * .7, h * .17, h * .17, '#4a4560'); ell(0, -h * .28, h * (.24 + beat * .03), h * (.24 + beat * .03), '#4a4560'); ell(0, -h * .28, h * .1, h * .1, '#ff5c86'); g.restore() }
    for (const t of [.5, .95, 1.4]) { const u = part(a, t, .7); if (u > 0 && u < 1) { g.globalAlpha = (1 - u) * .8; g.strokeStyle = '#ff5c86'; g.lineWidth = 16 * (1 - u) + 2; g.beginPath(); g.arc(x, y - v.h * .28, v.w * 1.05 * easeO(u), 0, TAU); g.stroke(); g.globalAlpha = 1 } }
    doll('pin', x + v.w * .07, y + (1 - up) * v.h * .7 - beat * 12, v.h * .46, { rot: Math.sin(a * 7) * .07 });
    if (a > 1.95) { const u = part(a, 1.95, .4), fall = part(a, 2.75, .7); g.globalAlpha = 1 - part(a, 3.6, .4); at(v.x, v.y + v.h * .24 - (1 - u * u) * v.h * 1.3 - hopU(part(a, 2.35, .28)) * 26, () => { g.rotate(smooth(fall) * 1.35); bigMic(v.h * .78) }) }
  }
};

/* ---------- Kiara: a family bucket ---------- */
const drumstick = k => { g.scale(k, k); line('#fff6e4', 7, 2, 0, 21, 0); ell(23, -4, 5, 5, '#fff6e4'); ell(23, 4, 5, 5, '#fff6e4'); ell(-7, 0, 17, 12.5, '#8a4a1c'); ell(-8, -1, 14.5, 10, '#d9822f'); ell(-12, -4, 5, 3, '#f7b867') };
COLLAB.knives = {
  t: 4.1, d: 'She empties a giant bucket of fried chicken over the stage. Two of the pieces are still good, and they heal you.',
  start(s) { s.food = Array.from({ length: 64 }, (_, i) => ({ x: rnd(-.5, .5), y: rnd(-.42, .46), t: .95 + i * .024 + rnd(0, .1), r: rnd(0, 6), k: rnd(.8, 1.7) })) },
  step(s, a, dt, v) { [1.35, 1.75, 2.15, 2.55].forEach((t, i) => { if (cueAt(s, t)) { bump(7); as('hit').snd(150, .12, 'square', .08, 70); smackAll(s, 3, 'c' + i, { kb: 160, slow: 1 }) } }); if (cueAt(s, 2.7)) for (let i = 0; i < 2; i++) drops.push({ x: clamp(p.x + (i ? 90 : -90), 60, mapW - 60), y: clamp(p.y + 40, 60, mapH - 60), heal: 1, t: 0 }) },
  floor(s, a, v) { for (const q of s.food) if (a > q.t + .35) at(v.x + q.x * v.w, v.y + q.y * v.h, () => { g.globalAlpha = 1 - part(a, 3.3, .7); g.rotate(q.r); drumstick(q.k) }) },
  art(s, a, v) {
    for (const q of s.food) { const u = part(a, q.t, .35); if (u > 0 && u < 1) at(v.x + q.x * v.w * easeO(u), v.t + v.h * .25 + (v.h * .25 + q.y * v.h) * u * u, () => { g.rotate(q.r + (1 - u) * 6); drumstick(q.k * 1.15) }) }
    const h = v.h * .42, tip = smooth(part(a, .5, .4)), y = v.t + h * .75 - (1 - easeO(part(a, 0, .4))) * v.h * .8 - smooth(part(a, 2.8, .5)) * v.h; g.save(); g.translate(v.x + Math.sin(a * 24) * (tip > .9 && a < 2.6 ? 7 : 0), y); g.rotate(tip * 2.75); const w = h * .48; poly('#1d1733', `M${-w - 6} ${-h / 2 - 6} H${w + 6} L${w * .72 + 5} ${h / 2 + 6} H${-w * .72 - 5}Z`); for (let i = 0; i < 6; i++) { const u0 = -1 + i / 3, u1 = u0 + 1 / 3; poly(i % 2 ? '#fff6e4' : '#e2482f', `M${w * u0} ${-h / 2} H${w * u1} L${w * .72 * u1} ${h / 2} H${w * .72 * u0}Z`) } ell(0, -h / 2, w, h * .1, '#5c2a14'); ell(0, 0, w * .5, w * .5, '#fff6e4'); g.save(); g.rotate(-tip * 2.75); shout('KFP', 0, 3, w * .42, '#e2482f', 0, '#fff6e4'); g.restore(); g.restore(); doll('knives', v.x + Math.sin(a * 24) * 3 - h * .1, y - h * .28, v.h * .3, { rot: Math.sin(a * 11) * .1 })
  }
};

/* ---------- Ina: a very small "wah" ---------- */
const WAH = [['W', .22, .75], ['A', .5, 1.15], ['H', .78, 1.55]];
COLLAB.straw = {
  t: 4, d: 'She says “wah” very quietly. The word is a lot bigger than she meant it to be.',
  step(s, a, dt, v) { WAH.forEach(([c, , t]) => { if (cueAt(s, t + .3, c)) { thud(15); smackAll(s, 3.6, c, { kb: 260 }) } }); if (cueAt(s, 2.75)) { bump(5); as('hit').snd(900, .12, 'square', .08, 500); smackAll(s, 1.2, 'mark', { kb: 0 }) } },
  floor(s, a, v) { for (const [, x, t] of WAH) { g.globalAlpha = .4 * part(a, t, .3) * (1 - part(a, 3.4, .4)); ell(v.l + v.w * x, v.y + v.h * .3, v.w * .14, v.h * .06, '#0b0f20') } },
  art(s, a, v) {
    const f = 1 - part(a, 3.5, .5); WAH.forEach(([c, x, t], i) => { const u = part(a, t, .3); if (u <= 0) return; g.globalAlpha = f; const q = hopU(part(a, t + .3, .16)), X = v.l + v.w * x, Y = v.y + v.h * .02 - (1 - u * u) * v.h * 1.2, size = v.h * .72; g.save(); g.translate(X, Y + size * .4); g.scale(1 + q * .16, 1 - q * .2); g.rotate((i - 1) * .08 + part(a, 3.1, .6) * (i - 1.2) * .5); for (let k = 5; k > 0; k--) { g.font = `900 ${size}px Grandstander,sans-serif`; g.textAlign = 'center'; g.fillStyle = '#3a2470'; g.fillText(c, k * 5, k * 5) } g.lineJoin = 'round'; g.lineWidth = size * .05; g.strokeStyle = '#1d1733'; g.strokeText(c, 0, 0); g.fillStyle = '#b79cf0'; g.fillText(c, 0, 0); g.restore() });
    const e = part(a, 2.2, .55); if (e > 0) { g.globalAlpha = f; shout('!', v.l + v.w * .95, v.y + v.h * .22 - (1 - e * e) * v.h * .9 - hopU(part(a, 2.75, .2)) * 18, v.h * .16, '#ffc94d', part(a, 2.95, .4) * 1.4) }
    const up = smooth(part(a, 0, .25)) * (1 - smooth(part(a, 3.6, .4))); g.globalAlpha = 1; doll('straw', v.x - v.w * .33, v.b - v.h * .03 + (1 - up) * v.h * .3, v.h * .24); if (a > .3 && a < .95) shout('wah', v.x - v.w * .33 + 58, v.b - v.h * .24, 21, '#fff', -.1)
  }
};

/* ---------- Dino Gura: the stampede ---------- */
const HERD = [[.24, 0, .36], [.44, .2, .4], [.66, .06, .38], [.9, .26, .42], [1.06, .1, .36], [.32, .5, .36], [.56, .62, .4], [.8, .48, .4], [1, .7, .42], [.24, .95, .34], [.72, 1, .38]];
COLLAB.dino = {
  t: 3.9, d: 'She brings some friends, and they all run across the stage at once. One of them is always late.',
  step(s, a, dt, v) { if ((s.rum = (s.rum || 0) - dt) <= 0 && a > .15 && a < 2.4) { s.rum = .16; bump(9); as('slam').snd(rnd(50, 80), .2, 'sine', .16, 35) } const d = s.side; for (const [y, t, h] of HERD) { const x = v.x + d * (part(a, t + .1, 1.35) - .5) * v.w * 1.6, Y = v.t + v.h * y; if (a > t + .1 && a < t + 1.45) { if (Math.random() < .5) puff(x - d * 60, Y - 4, '#d9c39a', 2, 130, 11); for (const f of onStage(v)) if (Math.abs(f.y - Y + v.h * .1) < v.h * h * .55 + f.r && Math.abs(f.x - x) < v.h * h * .4 + f.r) if (smack(s, f, 12, 'run', { kb: 1300, ang: d > 0 ? rnd(-.4, .4) : Math.PI + rnd(-.4, .4) })) as('hit').snd(120, .15, 'square', .1, 60) } } if (cueAt(s, 1.9)) smackAll(s, 12, 'run', { kb: 900, ang: d > 0 ? 0 : Math.PI }) },
  art(s, a, v) {
    const d = s.side; for (const [y, t, h] of [...HERD].sort((q, w) => q[0] - w[0])) { const u = part(a, t + .1, 1.35); if (u <= 0 || u >= 1) continue; const x = v.x + d * (u - .5) * v.w * 1.6, Y = v.t + v.h * y; g.globalAlpha = .3; ell(x, Y, v.h * h * .3, v.h * h * .07, '#06141c'); g.globalAlpha = 1; doll('dino', x, Y - Math.abs(Math.sin(a * 17 + y * 9)) * 24, v.h * h, { face: d, rot: d * (.1 + Math.sin(a * 17 + y * 9) * .1), pace: .018 }) }
    const u = part(a, 2.2, 1.65); if (u > 0 && u < 1) { const x = v.x + d * (u - .5) * v.w * 1.2, Y = v.y + v.h * .2, trip = part(a, 2.85, .25); doll('dino', x, Y - Math.abs(Math.sin(a * 22)) * 9, v.h * .13, { face: d, rot: trip > 0 && trip < 1 ? d * trip * TAU : 0, pace: .014 }); shout('Wait for me!', x, Y - v.h * .19, 20, '#a9e6a0', -.05) }
  }
};

/* ---------- Witch Ame: the wrong potion ---------- */
const flask = c => { poly('#1d1733', 'M-7 -28 H7 V-12 L21 13 Q22 21 13 21 H-13 Q-22 21 -21 13 L-7 -12Z'); poly('#dff6fb', 'M-4 -25 H4 V-11 L16 12 Q17 17 11 17 H-11 Q-17 17 -16 12 L-4 -11Z'); poly(c, 'M-9 1 H9 L16 12 Q17 17 11 17 H-11 Q-17 17 -16 12Z'); box('#8a5a34', -6, -34, 12, 9, 2) };
COLLAB.witch = {
  t: 4, d: 'She flies over and drops a potion that turns foes into frogs for a little while. It wasn’t supposed to do that.',
  step(s, a, dt, v) {
    [.55, .85, 1.15].forEach((t, i) => { if (cueAt(s, t + .35, 'b' + i)) { bump(8); as('freeze').snd(500, .3, 'sine', .1, 120); const x = v.x + s.side * (i - 1) * v.w * .3; for (let k = 0; k < 3; k++) puff(x + rnd(-60, 60), v.y + rnd(-60, 60), pick(['#8adf6a', '#c4f08a', '#cdbcf5']), 9, 330, 15) } });
    if (cueAt(s, 1.55)) for (const f of onStage(v)) { if (smack(s, f, 5, 'poof', { kb: 0 }) && !f.dead) { f.frog = T + 3; freeze1(f, 1.7) } puff(f.x, f.y, '#c4f08a', 8, 190, 9) } if (cueAt(s, 2.3)) { as('friend').snd(140, .2, 'square', .1, 90); as('friend').snd(120, .3, 'square', .1, 70, .2) }
    if (cueAt(s, 3.1)) { bump(12); as('kill').snd(200, .3, 'triangle', .15, 700); smackAll(s, 7, 'pop', { kb: 500 }) }
  },
  art(s, a, v) {
    const d = s.side, u = part(a, .05, 1.75), x = v.x + d * (u - .5) * v.w * 1.5, y = v.t + v.h * .24 + Math.sin(a * 6) * 16; if (u < 1) { at(x, y, () => { g.scale(d, 1); line('#1d1733', 14, -95, 20, 95, 6); line('#8a5a34', 8, -95, 20, 95, 6); poly('#ffb43f', 'M-90 14 L-148 -2 L-142 40 L-90 28Z') }); doll('witch', x, y + 26, v.h * .3, { face: d, rot: d * .1, still: 1 }) }
    [.55, .85, 1.15].forEach((t, i) => { const q = part(a, t, .35); if (q > 0 && q < 1) at(v.x + d * (i - 1) * v.w * .3, v.t + v.h * .28 + q * q * v.h * .24, () => { g.rotate(a * 15); g.scale(1.6, 1.6); flask(['#8adf6a', '#cdbcf5', '#ff8fb8'][i]) }) });
    const c = part(a, 1.45, .3) * (1 - part(a, 1.9, .7)); if (c > 0) { g.globalAlpha = c * .5; for (let i = 0; i < 16; i++) ell(v.l + v.w * (hash(i, 3) * 1.1 - .05), v.t + v.h * hash(i, 8), v.h * .19, v.h * .15, i % 2 ? '#8adf6a' : '#c4f08a') } g.globalAlpha = 1;
    if (a > 2.05 && a < 3.1) onStage(v).forEach((f, i) => { if (f.frog > T && (i + (a * 4 | 0)) % 3 === 0) shout('Ribbit', f.x, f.y - f.r * 2 - 10, 19, '#c4f08a', hash(i, 1) * .4 - .2) })
  }
};

/* ---------- Nurse Mori: the ambulance ---------- */
COLLAB.nurse = {
  t: 4.5, d: 'She drives an ambulance through the crowd, backs up over them, and heals you on the way past.',
  step(s, a, dt, v) {
    const d = s.side, x = s.vx = a < 1.9 ? v.x + d * (part(a, .3, 1.1) - .5) * v.w * 2 : v.x - d * (part(a, 2.3, 1.9) - .5) * v.w * 2, k = a < 1.9 ? 'go' : 'back'; if ((s.sir = (s.sir || 0) - dt) <= 0) { s.sir = a < 1.9 ? .3 : .42; if (a < 1.9) as('crit').snd((s.hi = !s.hi) ? 880 : 660, .27, 'square', .05, s.hi ? 880 : 660); else if (a > 2.2 && a < 4.2) as('crit').snd(1000, .18, 'square', .05, 1000) }
    if ((a > .3 && a < 1.4) || (a > 2.3 && a < 4.2)) for (const f of onStage(v)) if (Math.abs(f.x - x) < v.h * .44 + f.r) if (smack(s, f, 6, k, { kb: 1100, ang: (k === 'go' ? d : -d) > 0 ? rnd(-.9, .9) : Math.PI + rnd(-.9, .9) })) bump(9); if (cueAt(s, 3.1)) { heal(S.hp * .12, 1); as('drink').tune(660, 880) } if (cueAt(s, 4.3)) { smackAll(s, 6, 'go'); smackAll(s, 6, 'back') }
  },
  art(s, a, v) {
    const d = s.side, h = v.h * .56, back = a > 1.9, x = s.vx ?? v.x - d * v.w, y = v.y + v.h * .3 + Math.sin(a * 40) * 3; g.save(); g.translate(x, y); g.scale(d * h / 100, h / 100); g.globalAlpha = .3; ell(0, 0, 92, 9, '#06141c'); g.globalAlpha = 1;
    box('#1d1733', -88, -88, 122, 80, 9); box('#fffdf8', -84, -84, 114, 72, 6); poly('#1d1733', 'M28 -72 H58 L84 -40 Q90 -36 90 -28 V-8 H28Z'); poly('#fffdf8', 'M32 -68 H56 L80 -38 Q86 -34 86 -27 V-12 H32Z'); poly('#8fd6ee', 'M38 -62 H53 L70 -39 H38Z'); box('#ff5c86', -84, -36, 170, 9, 0); box('#e2482f', -46, -74, 11, 31, 2); box('#e2482f', -56, -64, 31, 11, 2);
    const lit = Math.sin(a * 22) > 0; box('#1d1733', -6, -97, 34, 11, 4); box(lit ? '#ff3b5c' : '#7a1030', -3, -95, 14, 8, 3); box(lit ? '#1f4a8a' : '#5fb4ff', 12, -95, 13, 8, 3); g.globalAlpha = .28; ell(lit ? 4 : 18, -92, 40, 28, lit ? '#ff3b5c' : '#5fb4ff'); g.globalAlpha = 1; for (const X of [-52, 54]) { ell(X, -8, 16, 16, '#1d1733'); ell(X, -8, 7.5, 7.5, '#b9bfcc'); line('#1d1733', 3, X - Math.cos(x * .03) * 7, -8 - Math.sin(x * .03) * 7, X + Math.cos(x * .03) * 7, -8 + Math.sin(x * .03) * 7) } g.restore();
    doll('nurse', x + d * h * .46, y - h * .62, h * .5, { face: back ? -d : d, still: 1, rot: d * .12 }); if (back && a < 4.2) shout('BEEP', x - d * h * .5, y - h * 1.18, 40 + 8 * (Math.sin(a * 15) > 0), '#ffdc7e'); else if (!back) shout('WEE-OO', x - d * h * .3, y - h * 1.18, 42, '#ff9db8', Math.sin(a * 11) * .08)
  }
};

/* ---------- Scientist Ina: experiment number twelve ---------- */
const STOMP = [[1.35, .2], [1.95, .5], [2.55, .8]];
COLLAB.mad = {
  t: 4.1, d: 'She makes one of her takos a lot bigger than it should be, and it bounces around on everybody.',
  step(s, a, dt, v) { if (cueAt(s, .2)) as('special').snd(200, 1, 'sawtooth', .06, 1300); STOMP.forEach(([t], i) => { if (cueAt(s, t)) { thud(17); smackAll(s, i === 2 ? 6 : 3, 's' + i, { kb: 520 }) } }); if (cueAt(s, 3.45)) as('kill').snd(900, .5, 'sine', .1, 120) },
  art(s, a, v) {
    const d = s.side, X = u => v.x + d * (u - .5) * v.w, big = v.h * .68 * easeO(part(a, .3, .8)) * (1 - smooth(part(a, 3.4, .45))) + 46, foot = v.y + v.h * .32; let x = X(.2), hop1 = 0, sq = 0; if (a < STOMP[0][0]) { const u = part(a, 1.05, .3); hop1 = Math.sin(u * Math.PI) * .3; x = X(.2) + (a < 1 ? Math.sin(a * 60) * 6 : 0) } else for (let i = 0; i < 3; i++) { const [t, q] = STOMP[i], n = STOMP[i + 1]; if (a >= t && (!n || a < n[0])) { sq = 1 - part(a, t, .22); if (n) { const u = part(a, t + .2, n[0] - t - .2); x = X(q + (n[1] - q) * u); hop1 = Math.sin(u * Math.PI) * .5 } else x = X(q) } }
    g.globalAlpha = .35; ell(x, foot, big * .42 * (1 - hop1 * .6), big * .09, '#06141c'); g.globalAlpha = 1; g.save(); g.translate(x, foot - hop1 * v.h); g.scale(1 + sq * .22, 1 - sq * .26); g.shadowColor = '#9dff5c'; g.shadowBlur = 24; pic('tako', big, big * .06, { t: a }); g.restore(); if (a < 3.4) doll('mad', x, foot - hop1 * v.h - big * (.84 - sq * .22), v.h * .2, { rot: Math.sin(a * 13) * .1 }); else doll('mad', x, foot, v.h * .2);
    if (a < 1.1) for (let i = 0; i < 4; i++) { const A = a * 9 + i * 1.6, R = big * .6; stroke('#c6ff9d', 4, `M${x + Math.cos(A) * R * .5} ${foot - big * .5 + Math.sin(A) * R * .5} l${Math.cos(A + .7) * 28} ${Math.sin(A + .7) * 28} l${Math.cos(A - .6) * 34} ${Math.sin(A - .6) * 34}`) }
  }
};

/* ---------- Vampire Kiara: what was in the coffin ---------- */
const vampChick = (t, i) => { const w = Math.sin(t * 22 + i) * .7; for (const q of [-1, 1]) { g.save(); g.scale(q, 1); g.rotate(-w * .6); poly('#3a1440', 'M6 -2 L34 -20 Q32 -8 36 0 Q28 -2 26 6 Q19 1 15 8 Q12 3 6 5Z'); g.restore() } ell(0, 0, 14, 13, '#1d1733'); ell(0, 0, 12, 11, '#ffe27a'); ell(-4, -3, 2, 2.6, '#c4123a'); ell(5, -3, 2, 2.6, '#c4123a'); poly('#ff8a2c', 'M-3 1 L5 1 L1 7Z'); poly('#fff', 'M-3 4 l2 5 l2 -5Z M2 4 l2 5 l2 -5Z'); poly('#e2482f', 'M-4 -10 Q-4 -17 0 -13 Q3 -18 5 -11Z') };
COLLAB.vamp = {
  t: 4.6, d: 'She opens a coffin full of vampire chickens, which bite everybody and give some of the health to you. Then the sun comes up.',
  start(s, v) { s.flock = Array.from({ length: 34 }, (_, i) => ({ t: .8 + i * .035, x: 0, y: 0, vx: rnd(-1, 1) * 500, vy: rnd(-1.6, -.5) * 420, o: 0 })) },
  step(s, a, dt, v) {
    const cx = v.x - v.w * .28, cy = v.b - v.h * .3; if (cueAt(s, .7)) { as('leap').snd(90, .6, 'sawtooth', .1, 240); bump(6) } const l = onStage(v);
    s.flock.forEach((q, i) => { if (a < q.t) return; if (!q.o) { q.o = 1; q.x = cx; q.y = cy } const f = a > 3.1 ? null : l[i % Math.max(1, l.length)], tx = f ? f.x + Math.cos(a * 7 + i) * f.r : q.x + (q.vx || 1) * 2, ty = f ? f.y + Math.sin(a * 9 + i * 2) * f.r * .8 : v.t - 260; q.vx += ((tx - q.x) * 5 - q.vx) * dt * 4; q.vy += ((ty - q.y) * 5 - q.vy) * dt * 4; q.x += q.vx * dt; q.y += q.vy * dt });
    for (let i = 0; i < 8; i++) if (cueAt(s, 1.35 + i * .21, 'n' + i)) { let n = 0; for (const f of l) if (smack(s, f, 1.5, 'n' + i, { kb: 30 })) n++; if (n) { heal(S.hp * .012, 1); as('friend').snd(900 + rnd(0, 300), .06, 'square', .05, 1300) } } if (cueAt(s, 3.15)) as('clear').tune(392, 523, 659)
  },
  art(s, a, v) {
    const cx = v.x - v.w * .28, by = v.b - v.h * .05, up = smooth(part(a, 0, .4)) * (1 - smooth(part(a, 3.7, .4))), open = smooth(part(a, .65, .25)), h = v.h * .5, sun = part(a, 3, .8);
    if (sun > 0) { const f = 1 - part(a, 4.1, .5); g.globalAlpha = .28 * sun * f; g.fillStyle = '#ffdc7e'; g.fillRect(v.l, v.T, v.w, v.H); g.globalAlpha = f; at(v.r - v.w * .16, v.t + v.h * (.75 - sun * .5), () => { g.rotate(a * .6); for (let i = 0; i < 12; i++) { g.rotate(TAU / 12); poly('#ffb43f', `M-13 ${-v.h * .13} L0 ${-v.h * .2} L13 ${-v.h * .13}Z`) } ell(0, 0, v.h * .125, v.h * .125, '#ffdc7e') }); g.globalAlpha = 1 }
    g.save(); g.translate(cx, by + (1 - up) * v.h * .8); const C1 = `M${-h * .2} ${-h} H${h * .2} L${h * .33} ${-h * .72} L${h * .2} 0 H${-h * .2} L${-h * .33} ${-h * .72}Z`; stroke('#1d1733', 12, C1); poly('#2a0a1e', C1); if (open > 0) { g.globalAlpha = open * .7; ell(0, -h * .5, h * .2, h * .4, '#ff3b5c'); g.globalAlpha = 1 } g.save(); g.translate(-h * .33 * open, 0); g.scale(1 - open * .72, 1); stroke('#1d1733', 8, C1); poly('#7a4a2c', C1); stroke('#ffd257', 7, `M0 ${-h * .84} V${-h * .45} M${-h * .09} ${-h * .72} H${h * .09}`); g.restore(); g.restore();
    const run = part(a, 3.25, .8), rx = cx + h * .55 - run * run * v.w * .7; doll('vamp', rx, by - (run ? Math.abs(Math.sin(a * 24)) * 14 : 0) + (1 - up) * (run ? 0 : v.h * .6), v.h * .34, { face: run ? -1 : 1, pace: run ? .015 : .04 }); if (run > 0) { for (let i = 0; i < 5; i++) { const u = (a * 2 + i / 5) % 1; g.globalAlpha = (1 - u) * .7; ell(rx + i * 16 - 30, by - v.h * .28 - u * 60, 12 + u * 12, 12 + u * 12, '#d8dce8') } g.globalAlpha = 1; shout('HOT! HOT! HOT!', rx, by - v.h * .42, 28, '#ffb08a', Math.sin(a * 20) * .05) }
    s.flock.forEach((q, i) => { if (q.o) at(q.x, q.y, () => { g.scale(1.25, 1.25); vampChick(a, i) }) })
  }
};

/* ---------- Kronii: everybody else can wait ---------- */
COLLAB.kronii = {
  t: 4.6, d: 'She stops time so that she can walk over and look at herself in a mirror. All of the damage happens once she’s done.',
  start(s) { s.cuts = Array.from({ length: 13 }, () => [rnd(-.5, .5), rnd(-.5, .5), rnd(0, 3.14)]) },
  step(s, a, dt, v) { if (cueAt(s, .15)) { p.tstop = p.tsM = Math.max(p.tstop, 3.1); as('zap').snd(900, .5, 'triangle', .1, 120) } if (a > .4 && a < 3.1 && (s.tk = (s.tk || 0) - dt) <= 0) { s.tk = .5; as('hit').snd((s.q = !s.q) ? 1200 : 900, .05, 'square', .05, 700) } if (cueAt(s, 3.3)) { thud(20); as('zap').snd(1600, .4, 'sawtooth', .1, 200); smackAll(s, 12, 'cut', { kb: 700 }) } },
  floor(s, a, v) { const u = part(a, .15, .3) * (1 - part(a, 3.1, .3)); if (u <= 0) return; g.globalAlpha = u * .45; g.fillStyle = '#2a3570'; g.fillRect(v.l, v.T, v.w, v.H); g.globalAlpha = u * .7; const R = v.h * .42; g.strokeStyle = '#c9d4ff'; g.lineWidth = 7; g.beginPath(); g.arc(v.x, v.y, R, 0, TAU); g.stroke(); for (let i = 0; i < 12; i++) { const A = i / 12 * TAU; line('#ffe9a8', i % 3 ? 4 : 9, v.x + Math.cos(A) * R * .84, v.y + Math.sin(A) * R * .84, v.x + Math.cos(A) * R * .94, v.y + Math.sin(A) * R * .94) } line('#ffe9a8', 9, v.x, v.y, v.x + R * .3, v.y - R * .4); line('#c9d4ff', 6, v.x, v.y, v.x - R * .1, v.y - R * .75) },
  art(s, a, v) {
    const x = a < 1.3 ? v.l - v.w * .15 + part(a, .3, 1) * v.w * .65 : a < 2.65 ? v.x : v.x + smooth(part(a, 2.65, .6)) * v.w * .75, y = v.y + v.h * .3, H1 = v.h * .54; if (a < 3.35) doll('kronii', x, y, H1, { still: a > 1.3 && a < 2.65, rot: a > 1.3 && a < 2.65 ? Math.sin(a * 3) * .05 : 0, pace: .06 });
    if (a > 1.35 && a < 2.7) { at(x + H1 * .52, y - H1 * .5, () => { ell(0, 0, H1 * .17, H1 * .23, '#1d1733'); ell(0, 0, H1 * .15, H1 * .21, '#ffd257'); ell(0, 0, H1 * .125, H1 * .18, '#c9f2ff'); g.save(); g.beginPath(); g.ellipse(0, 0, H1 * .125, H1 * .18, 0, 0, TAU); g.clip(); g.scale(-1, 1); pic('h_kronii', H1 * .42, H1 * .27, { still: 0 }); g.restore(); line('#ffd257', 11, 0, H1 * .23, 0, H1 * .4) }); for (let i = 0; i < 5; i++) { const u = (a * 1.2 + i * .2) % 1, k = 9 * hopU(u); at(x + Math.cos(i * 2.2) * H1 * .5, y - H1 * .6 + Math.sin(i * 3) * H1 * .35, () => poly('#fff', `M0 ${-k * 1.8} L${k * .4} ${-k * .4} L${k * 1.8} 0 L${k * .4} ${k * .4} L0 ${k * 1.8} L${-k * .4} ${k * .4} L${-k * 1.8} 0 L${-k * .4} ${-k * .4}Z`)) } shout(a < 2 ? 'Hmm.' : 'Perfect.', x - H1 * .55, y - H1 * .95, 27, '#c9d4ff', -.06) }
    if (a > 3.2 && a < 3.9) s.cuts.forEach(([X, Y, A], i) => { const u = part(a, 3.2 + i * .012, .5); g.globalAlpha = 1 - u; g.lineCap = 'round'; const L = v.w * .45 * easeO(Math.min(1, u * 4)), cx = v.x + X * v.w, cy = v.y + Y * v.h; line('#5a6ac0', 13 * (1 - u), cx - Math.cos(A) * L, cy - Math.sin(A) * L, cx + Math.cos(A) * L, cy + Math.sin(A) * L); line('#fff', 6 * (1 - u), cx - Math.cos(A) * L, cy - Math.sin(A) * L, cx + Math.cos(A) * L, cy + Math.sin(A) * L) })
  }
};

/* ---------- Medusa Kronii: she really shouldn't own a mirror ---------- */
COLLAB.medusa = {
  t: 4.1, d: 'She looks into a mirror by mistake and turns herself to stone. The statue is very heavy, and it falls over.',
  step(s, a, dt, v) { if (cueAt(s, 1.25)) { bump(8); as('freeze').snd(300, .4, 'triangle', .12, 80); for (const f of onStage(v)) petrify(f, 1.3) } if (cueAt(s, 2.75)) { thud(26); smackAll(s, 12, 'fall', { kb: 700 }); for (let i = 0; i < 8; i++) puff(v.x + rnd(-.4, .4) * v.w, v.y + v.h * .22, '#b9bfcc', 7, 380, 11) } },
  floor(s, a, v) { const u = part(a, 1.9, .85) * (1 - part(a, 3.5, .5)); if (u > 0) { g.globalAlpha = u * .4; ell(v.x, v.y + v.h * .24, v.w * .42 * u, v.h * .13, '#0b0f20') } },
  art(s, a, v) {
    const d = s.side, H1 = v.h * .84, x = v.x - d * v.w * .36, y = v.y + v.h * .4, up = smooth(part(a, 0, .4)), rock = a > 1.6 && a < 2.2 ? Math.sin((a - 1.6) * 16) * .06 : 0, tip = part(a, 2.2, .55), st = a > 1.25, f = 1 - part(a, 3.6, .45);
    g.globalAlpha = f; g.save(); g.translate(x, y + (1 - up) * v.h); g.rotate(rock + d * tip * tip * 1.42); if (st) g.filter = 'grayscale(1) contrast(.8) brightness(1.12)'; g.scale(d, 1); pic('h_medusa', H1, H1 * .03, st ? { still: 0 } : { t: a, pace: .06 }); g.filter = 'none'; if (a > .5 && a < 2.75) { const M = H1 * .3; ell(M, -H1 * .56, H1 * .12, H1 * .16, '#1d1733'); ell(M, -H1 * .56, H1 * .105, H1 * .145, st ? '#9aa3ad' : '#ffd257'); ell(M, -H1 * .56, H1 * .085, H1 * .12, st ? '#c3cbd6' : '#c9f2ff'); line(st ? '#9aa3ad' : '#ffd257', 13, M, -H1 * .41, M, -H1 * .3) } g.restore();
    const fl = part(a, 1.15, .45); if (fl > 0 && fl < 1) { g.globalAlpha = (1 - fl) * (calm ? .15 : .7); g.fillStyle = '#fff'; g.fillRect(v.l, v.T, v.w, v.H) } g.globalAlpha = f; if (a > 1.7 && a < 2.5) shout('Oh no.', x + d * v.h * .28, v.t + v.h * .2, 34, '#d8dce8', d * .08); if (a > 2.75) for (let i = 0; i < 12; i++) { const u = part(a, 2.75, .7), A = -Math.PI * (.08 + i * .077); at(v.x + (i / 11 - .5) * v.w * .7 + Math.cos(A) * u * 90, v.y + v.h * .2 + Math.sin(A) * hopU(u) * 190, () => { g.rotate(u * 7 + i); poly('#9aa3ad', 'M-13 -9 L8 -14 L15 5 L-5 13Z') }) }
  }
};

/* ---------- Fauna: nap time ---------- */
const treeArt = (h, i) => { const w = h * .1; poly('#1d1733', `M${-w - 4} 4 Q${-w * .3} ${-h * .3} ${-w * .6} ${-h * .6} H${w * .6} Q${w * .3} ${-h * .3} ${w + 4} 4Z`); poly('#8a5a34', `M${-w} 0 Q${-w * .2} ${-h * .3} ${-w * .5} ${-h * .6} H${w * .5} Q${w * .2} ${-h * .3} ${w} 0Z`); for (const [x, y, r] of [[-.2, -.62, .2], [.2, -.62, .2], [0, -.82, .24]]) ell(x * h, y * h, r * h + 4, r * h * .86 + 4, '#1f4a30'); for (const [x, y, r] of [[-.2, -.62, .2], [.2, -.62, .2], [0, -.82, .24]]) { ell(x * h, y * h, r * h, r * h * .86, i % 2 ? '#7fbf6a' : '#8fd07a'); ell(x * h - r * h * .25, y * h - r * h * .3, r * h * .5, r * h * .32, '#b5e39a') } for (const [x, y] of [[-.22, -.58], [.14, -.68], [-.03, -.9], [.27, -.6]]) ell(x * h, y * h, h * .032, h * .032, '#ffd257') };
COLLAB.fauna = {
  t: 4.5, d: 'She whispers until every foe falls asleep, and then a tree grows under each of them.',
  step(s, a, dt, v) { if (cueAt(s, .5)) { as('drink').snd(500, 1.2, 'sine', .04, 300); for (const f of onStage(v)) freeze1(f, 2) } if (cueAt(s, 2.1)) { s.trees = onStage(v).slice(0, 16).map(f => ({ x: f.x, y: f.y + f.r * .5, h: isBoss(f) ? v.h * .62 : v.h * rnd(.26, .38) })); s.trees.push({ x: v.x - v.w * .33, y: v.y + v.h * .3, h: v.h * .5 }, { x: v.x + v.w * .3, y: v.y - v.h * .08, h: v.h * .42 }); s.trees.sort((q, w) => q.y - w.y); thud(16); smackAll(s, 12, 'tree', { kb: 620 }); for (const q of s.trees) puff(q.x, q.y, '#8a5a34', 6, 260, 9) } },
  floor(s, a, v) { const u = part(a, .3, .5) * (1 - part(a, 2, .3)); g.globalAlpha = u * .4; g.fillStyle = '#152238'; g.fillRect(v.l, v.T, v.w, v.H) },
  art(s, a, v) {
    if (s.trees) s.trees.forEach((q, i) => { const u = part(a, 2.1 + i * .012, .3), e = u < 1 ? 1 + Math.sin(u * Math.PI) * .25 : 1, k = easeO(u) * e * (1 - smooth(part(a, 4, .45))); if (k > .01) at(q.x, q.y, () => { g.globalAlpha = .9; g.scale(k * (2 - e), k); treeArt(q.h, i) }) }); g.globalAlpha = 1;
    const up = smooth(part(a, 0, .35)) * (1 - smooth(part(a, 4.1, .4))), x = v.x - v.w * .24, y = v.b - v.h * .03 + (1 - up) * v.h * .6; if (a < 2.15) { at(x + v.h * .3, y, () => { g.rotate(-.35); bigMic(v.h * .3) }); shout('shhh', x + v.h * .1, y - v.h * .5 - a * 9, 30, '#dff6d0', -.08) } doll('fauna', x, y, v.h * .42, { rot: Math.sin(a * 2.4) * .05, still: 1 });
    if (a > .6 && a < 2.1) for (const f of onStage(v)) for (let i = 0; i < 2; i++) { const u = (a * .8 + i * .5 + f.ph) % 1; g.globalAlpha = hopU(u); shout('Z', f.x + 12 + u * 24, f.y - f.r - u * 46, 17 + u * 15, '#c9d4ff', .15) }
  }
};

/* ---------- Kitty Fauna: things on tables belong on the floor ---------- */
COLLAB.cat = {
  t: 3.9, d: 'A very large paw taps on a few of your foes and then sweeps all of them off to one side.',
  step(s, a, dt, v) { for (const t of [.75, 1.15]) if (cueAt(s, t)) { bump(6); as('hit').snd(300, .08, 'sine', .1, 160); smackAll(s, 1, t, { kb: 0 }) } const d = s.side, x = s.px = v.x + d * (a < 1.5 ? -.36 : -.36 + 1.05 * smooth(part(a, 1.6, .6))) * v.w; if (a > 1.6 && a < 2.3) for (const f of onStage(v)) if ((f.x - x) * d < v.h * .14) if (smack(s, f, 10, 'swat', { kb: 1700, ang: d > 0 ? rnd(-.25, .25) : Math.PI + rnd(-.25, .25) })) { bump(9); as('crit').snd(420, .12, 'square', .08, 140) } if (cueAt(s, 2.3)) smackAll(s, 10, 'swat', { kb: 900, ang: d > 0 ? 0 : Math.PI }); if (cueAt(s, 2.95)) { as('clank').snd(1700, .3, 'square', .07, 500); as('clank').snd(2300, .25, 'triangle', .07, 900, .07); bump(5) } },
  art(s, a, v) {
    const d = s.side, x = s.px ?? v.x, down = smooth(part(a, .2, .4)) * (1 - smooth(part(a, 3, .5))), tap = (a > .6 && a < 1.3 ? Math.abs(Math.cos((a - .75) / .4 * Math.PI)) - 1 : 0) * -46, y = v.y + v.h * .16 - (1 - down) * v.h * 1.1 - tap, w = v.h * .17;
    const gx = v.x + d * v.w * .36, gu = part(a, 2.12, .85); g.save(); g.translate(gx + d * gu * v.w * .12, v.y + v.h * .22 + gu * gu * v.h * .5 - hopU(gu) * 60); g.rotate(d * gu * 5); if (a < 2.97) { poly('#1d1733', 'M-25 -56 H25 L19 4 H-19Z'); poly('#dff6fbdd', 'M-21 -52 H21 L16 0 H-16Z'); poly('#8fd6ee', 'M-19 -34 H19 L16 0 H-16Z') } g.restore(); if (a > 2.95 && a < 3.6) shout('crash', v.x + d * v.w * .38, v.b - v.h * .12, 34, '#c9f2ff', -.1);
    g.save(); g.translate(x, y); g.rotate(a > 1.6 && a < 2.3 ? d * -.16 : 0); g.beginPath(); g.roundRect(-w * .82 - 6, -v.h * 3, w * 1.64 + 12, v.h * 3, 40); g.fillStyle = '#1d1733'; g.fill(); ell(0, 0, w * 1.12 + 6, w * .92 + 6, '#1d1733'); g.beginPath(); g.roundRect(-w * .82, -v.h * 3, w * 1.64, v.h * 3, 40); g.fillStyle = '#bfe3b0'; g.fill(); for (let i = 0; i < 4; i++) poly('#8fc47d', `M${-w * .82} ${-v.h * (.35 + i * .2)} q${w * .8} 26 ${w * 1.2} 0 q${-w * .5} 46 ${-w * 1.2} 34Z`); ell(0, 0, w * 1.12, w * .92, '#fff6e4'); for (const q of [-1, 0, 1]) { ell(q * w * .62, w * .3 + (q ? 0 : 9), w * .32, w * .42, '#fff6e4'); ell(q * w * .62, w * .38 + (q ? 0 : 9), w * .2, w * .25, '#ff9db8') } ell(0, -w * .22, w * .44, w * .32, '#ff9db8'); g.restore();
    const up = smooth(part(a, 0, .3)) * (1 - smooth(part(a, 3.5, .4))); doll('cat', v.x - d * v.w * .4, v.b - v.h * .02 + (1 - up) * v.h * .4, v.h * .3, { face: d })
  }
};

/* ---------- Mumei: the whole of history ---------- */
const ERAS = [[.35, '10,000 BC'], [1.05, '1400'], [1.75, '2026'], [2.45, '3000']];
const builtArt = [
  (w, h) => { poly('#1d1733', `M${-w * .56} 4 Q0 ${-h * 1.12} ${w * .56} 4Z`); poly('#c99a56', `M${-w * .5} 0 Q0 ${-h} ${w * .5} 0Z`); for (let i = 1; i < 4; i++) stroke('#8a5a34', 4, `M${-w * (.5 - i * .1)} ${-h * i * .17} H${w * (.5 - i * .1)}`); poly('#3a2414', `M${-w * .13} 0 V${-h * .24} Q0 ${-h * .4} ${w * .13} ${-h * .24} V0Z`) },
  (w, h) => { box('#1d1733', -w * .5 - 4, -h * .7 - 4, w + 8, h * .7 + 8, 3); box('#b9bfcc', -w * .5, -h * .7, w, h * .7, 2); for (const q of [-1, 1]) { box('#1d1733', q * w * .42 - w * .16, -h, w * .32, h + 4, 3); box('#cfd4de', q * w * .42 - w * .13, -h + 4, w * .26, h, 2); poly('#e2482f', `M${q * w * .42 - w * .2} ${-h + 4} L${q * w * .42} ${-h * 1.3} L${q * w * .42 + w * .2} ${-h + 4}Z`) } for (let i = -1; i < 2; i++) box('#b9bfcc', i * w * .2 - 8, -h * .7 - 13, 16, 14, 1); poly('#5c3a20', `M${-w * .13} 0 V${-h * .24} Q0 ${-h * .42} ${w * .13} ${-h * .24} V0Z`) },
  (w, h) => { box('#1d1733', -w * .36 - 4, -h * 1.4 - 4, w * .72 + 8, h * 1.4 + 8, 3); box('#5c78a8', -w * .36, -h * 1.4, w * .72, h * 1.4, 2); for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) box(hash(r * 7 + c, w | 0) > .35 ? '#ffe9a8' : '#3a4c78', -w * .29 + c * w * .16, -h * 1.33 + r * h * .145, w * .1, h * .08, 1); line('#1d1733', 5, 0, -h * 1.4, 0, -h * 1.62) },
  (w, h) => { ell(0, -h * 1.05, w * .56 + 5, h * .2 + 5, '#1d1733'); box('#1d1733', -w * .12, -h, w * .24, h, 2); box('#b9cdfb', -w * .09, -h, w * .18, h, 2); ell(0, -h * 1.05, w * .56, h * .2, '#cdbcf5'); ell(0, -h * 1.16, w * .28, h * .19, '#c9f2ff'); for (let i = -2; i < 3; i++) ell(i * w * .2, -h * 1.02, 6, 6, i % 2 ? '#ff8fb8' : '#ffe27a') }
];
COLLAB.mumei = {
  t: 4.6, d: 'She builds a whole civilization in about three seconds, from huts to a space program. It pushes everybody out of the way.',
  step(s, a, dt, v) { ERAS.forEach(([t], i) => { if (cueAt(s, t, 'e' + i)) { bump(7 + i); as('slam').snd(150 + i * 60, .2, 'square', .08, 90); smackAll(s, 1.7, 'e' + i, { kb: 260 }) } }); if (cueAt(s, 3.15)) { thud(20); as('leap').snd(80, 1.1, 'sawtooth', .14, 600); smackAll(s, 5.2, 'rocket', { kb: 900 }); for (let i = 0; i < 8; i++) puff(v.x + rnd(-150, 150), v.y + v.h * .3, pick(['#ffb43f', '#fff3a8', '#d8dce8']), 8, 460, 14) } },
  art(s, a, v) {
    let e = -1; ERAS.forEach(([t], i) => { if (a >= t) e = i }); if (e < 0) { doll('mumei', v.l + v.w * .1, v.b - v.h * .04, v.h * .3); return } const u = part(a, ERAS[e][0], .2), pop1 = easeO(u) * (1 + Math.sin(u * Math.PI) * .2), sink = smooth(part(a, 3.9, .5)); g.globalAlpha = .93;
    for (const [q, y, k] of [[.28, -.13, .7], [.72, -.13, .75], [.17, .34, 1], [.83, .34, 1.05]]) at(v.l + v.w * q, v.y + v.h * y, () => { g.globalAlpha = .3; ell(0, 0, v.h * .16 * k, v.h * .035 * k, '#06141c'); g.globalAlpha = .93; g.translate(0, sink * v.h * .5); g.rotate(sink * (q - .5) * 1.4); g.scale(1, pop1 * (1 - sink)); builtArt[e](v.h * .26 * k, v.h * .28 * k) }); g.globalAlpha = 1;
    if (e >= 3) { const r = part(a, 2.55, .3), go = part(a, 3.1, .9), y = v.y + v.h * .36 - go * go * v.h * 1.7; at(v.x + (go > 0 && go < .5 ? Math.sin(a * 70) * 4 : 0), y, () => { g.scale(1, easeO(r)); const h = v.h * .5; if (go > 0) { const fl = 1 + Math.sin(a * 60) * .2; poly('#ff8a2c', `M${-h * .11} 0 Q0 ${h * .75 * fl} ${h * .11} 0Z`); poly('#fff3a8', `M${-h * .06} 0 Q0 ${h * .4 * fl} ${h * .06} 0Z`) } poly('#1d1733', `M0 ${-h - 7} Q${h * .22} ${-h * .66} ${h * .16} 5 H${-h * .16} Q${-h * .22} ${-h * .66} 0 ${-h - 7}Z`); poly('#fff6e4', `M0 ${-h} Q${h * .2} ${-h * .65} ${h * .14} 0 H${-h * .14} Q${-h * .2} ${-h * .65} 0 ${-h}Z`); poly('#8a5a34', `M0 ${-h} Q${h * .1} ${-h * .86} ${h * .135} ${-h * .7} H${-h * .135} Q${-h * .1} ${-h * .86} 0 ${-h}Z`); for (const q of [-1, 1]) poly('#8a5a34', `M${q * h * .14} ${-h * .24} L${q * h * .28} 0 H${q * h * .13}Z`); ell(0, -h * .46, h * .1, h * .1, '#1d1733'); ell(0, -h * .46, h * .085, h * .085, '#8fd6ee') }); doll('mumei', v.x, y - v.h * .16, v.h * .12, { still: 1 }) } else doll('mumei', v.x, v.y + v.h * .4 - Math.abs(Math.sin(a * 10)) * 14, v.h * .3);
    if (a < 3.4) shout(ERAS[e][1], v.x, v.t + v.h * .15, v.h * .1 * pop1, '#ffe9a8')
  }
};

/* ---------- Red Hood Mumei: the wolf changes its mind ---------- */
const bigWolf = (t, scared) => { const r = t * 17; for (const [x, o] of [[-46, 0], [-34, 2.4], [26, 1.2], [38, 3.6]]) { const q = Math.sin(r + o) * 17; line('#1d1733', 17, x, -24, x + q, 0); line('#5c5670', 10, x, -24, x + q, -1) } poly('#1d1733', scared ? 'M-52 -44 Q-78 -28 -70 -4 Q-52 -12 -40 -30Z' : 'M-52 -52 Q-94 -74 -100 -50 Q-80 -32 -46 -38Z'); poly('#6f6888', scared ? 'M-52 -42 Q-73 -28 -67 -10 Q-54 -16 -42 -32Z' : 'M-52 -49 Q-90 -68 -94 -51 Q-78 -36 -48 -41Z'); ell(-4, -40, 58, 28, '#1d1733'); ell(-4, -40, 53, 23.5, '#6f6888'); ell(2, -29, 34, 11, '#a7a1bd'); g.save(); g.translate(50, -58); g.rotate(scared ? .16 : Math.sin(r) * .06); poly('#1d1733', 'M-30 -14 L-26 -44 L-6 -24 L6 -46 L16 -18 L58 0 Q58 9 48 10 L20 22 Q-26 26 -30 -14Z'); poly('#6f6888', 'M-26 -14 L-23 -36 L-6 -19 L4 -38 L13 -15 L52 2 L20 8 Q-20 20 -26 -14Z'); poly('#c4123a', scared ? 'M22 12 L44 10 L24 16Z' : 'M16 9 L50 4 L34 27 L18 19Z'); if (!scared) for (let i = 0; i < 4; i++) poly('#fff', `M${20 + i * 7} ${8 - i} h6 l-3 8Z`); ell(4, -7, scared ? 7 : 5, scared ? 7 : 4, '#ffe27a'); ell(scared ? 1 : 6, -7, 2.4, 2.6, '#1d1733'); ell(53, 0, 6, 5, '#1d1733'); if (scared) { ell(-14, -30, 4, 6, '#8fd6ee') } g.restore() };
COLLAB.hood = {
  t: 4.5, d: 'A huge wolf chases her across the stage. A moment later, she chases it back the other way.',
  step(s, a, dt, v) { const d = s.side, w1 = v.x + d * (part(a, .5, 1.3) - .5) * v.w * 1.9, w2 = v.x - d * (part(a, 2.2, 1.4) - .5) * v.w * 1.9; if ((a > .5 && a < 1.8) || (a > 2.2 && a < 3.6)) { if ((s.rum = (s.rum || 0) - dt) <= 0) { s.rum = .19; bump(6); as('slam').snd(70, .14, 'sine', .14, 40) } const k = a < 2 ? 'a' : 'b', x = a < 2 ? w1 : w2; for (const f of onStage(v)) if (Math.abs(f.x - x) < v.h * .3 + f.r) smack(s, f, k === 'a' ? 5 : 7, k, { kb: 1000, ang: (a < 2 ? d : -d) > 0 ? rnd(-.7, .7) : Math.PI + rnd(-.7, .7) }) } if (cueAt(s, .5, 'howl')) as('kill').snd(220, .8, 'sawtooth', .08, 520); if (cueAt(s, 3.7)) { smackAll(s, 5, 'a'); smackAll(s, 7, 'b') } },
  art(s, a, v) {
    const d = s.side, y = v.y + v.h * .3, k = v.h * .62 / 100, go = (t, l) => v.x + d * (part(a, t, l) - .5) * v.w * 1.9, back = (t, l) => v.x - d * (part(a, t, l) - .5) * v.w * 1.9, wolf = (x, f, sc) => { g.globalAlpha = .3; ell(x, y, v.h * .4, v.h * .06, '#06141c'); g.globalAlpha = 1; at(x, y - Math.abs(Math.sin(a * 8.5)) * 20, () => { g.scale(f * k, k); bigWolf(a, sc) }) };
    if (a < 1.9) { const x = go(.15, 1.3); if (a > .5) wolf(go(.5, 1.3), d); doll('hood', x, y - Math.abs(Math.sin(a * 20)) * 12, v.h * .27, { face: d, pace: .016 }); shout('AAAAAH!', x, y - v.h * .34, 30, '#ffc4d6', Math.sin(a * 24) * .07) }
    else { if (a > 2.2) { const x = back(2.2, 1.4); wolf(x, -d, 1) } const x = back(2.62, 1.4); if (a > 2.62) { doll('hood', x, y - Math.abs(Math.sin(a * 20)) * 12, v.h * .3, { face: -d, pace: .016 }); at(x - d * v.h * .11, y - v.h * .25, () => { g.scale(-d, 1); g.rotate(Math.sin(a * 15) * .5 - .5); line('#1d1733', 13, 0, 26, 0, -58); line('#8a5a34', 7, 0, 26, 0, -58); poly('#1d1733', 'M-5 -68 L34 -78 Q46 -52 34 -28 L-5 -40Z'); poly('#dfe8f2', 'M0 -63 L30 -71 Q39 -52 30 -35 L0 -45Z') }); shout('COME BACK HERE!', x, y - v.h * .4, 30, '#ff9db8', Math.sin(a * 24) * .05) } }
  }
};

/* ---------- Bae: the biggest die she owns ---------- */
const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const c_dieArt = (z, n) => { box('#1d1733', -z / 2 - 7, -z / 2 - 7, z + 14, z + 14, z * .2); box('#e2283c', -z / 2, -z / 2, z, z, z * .17); box('#ff5c6e', -z / 2 + 6, -z / 2 + 6, z - 12, z * .2, z * .1); for (const [x, y] of PIPS[n]) ell(x * z * .26, y * z * .26, z * .1, z * .1, '#fff6e4') };
COLLAB.bae = {
  t: 4.6, d: 'She rolls an enormous die over everybody. The number is how many times it explodes. If she rolls a one, she says it doesn’t count and rolls again.',
  start(s) { s.n = 1 + (Math.random() * 6 | 0); s.again = s.n === 1; s.spots = Array.from({ length: 6 }, () => [rnd(-.4, .4), rnd(-.36, .36)]) },
  step(s, a, dt, v) { [.55, .95, 1.3].forEach((t, i) => { if (cueAt(s, t, 'b' + i)) { thud(13 - i * 2); smackAll(s, 1.7, 'b' + i, { kb: 420 }) } }); if (s.again && cueAt(s, 2.45, 'again')) { thud(24); s.n = 6; as('unlock').tune(523, 784, 1047) } const t0 = s.again ? 2.6 : 1.9; for (let i = 0; i < s.n; i++) if (a > 1.5 && (!s.again || a > 2.45) && cueAt(s, t0 + i * .17, 'x' + i)) { bump(11); as('slam').snd(140, .25, 'sawtooth', .1, 45); smackAll(s, 1.3, 'x' + i, { kb: 260 }); const [x, y] = s.spots[i]; ring(v.x + x * v.w, v.y + y * v.h, v.h * .3, '#ffb43f'); puff(v.x + x * v.w, v.y + y * v.h, pick(['#ff8a2c', '#ffdc7e', '#e2283c']), 14, 420, 12) } },
  art(s, a, v) {
    const d = s.side, z = v.h * .36, f = 1 - part(a, 4.15, .4), u = part(a, .1, 1.2), x = v.x + d * (easeO(u) - 1) * v.w * .8, hopY = a < .55 ? 1 - part(a, .1, .45) ** 2 : a < .95 ? hopU(part(a, .55, .4)) * .42 : a < 1.3 ? hopU(part(a, .95, .35)) * .2 : 0, face = a < 1.3 ? 1 + (a * 13 | 0) % 6 : s.again ? 1 : s.n; g.globalAlpha = .35 * f; ell(x, v.y + z * .55, z * .6, z * .14, '#06141c'); g.globalAlpha = f;
    if (!s.again || a < 2.4) at(x, v.y - hopY * v.h * .8, () => { g.rotate(d * (1 - easeO(u)) * -9); c_dieArt(z, face) }); else { const q = part(a, 2.2, .25); at(v.x, v.y - (1 - q * q) * v.h, () => { g.rotate((1 - q) * 3); c_dieArt(z * 1.25, 6) }) }
    const up = smooth(part(a, .2, .3)) * (1 - smooth(part(a, 4.2, .35))); g.globalAlpha = 1; doll('bae', v.x - d * v.w * .37, v.b - v.h * .03 + (1 - up) * v.h * .5 - (a > 1.4 ? Math.abs(Math.sin(a * 11)) * 14 : 0), v.h * .36, { face: d, rot: s.again && a > 1.5 && a < 2.3 ? Math.sin(a * 30) * .1 : 0 }); if (a > 1.35) { if (s.again && a < 2.4) shout('That one doesn’t count.', v.x, v.y - v.h * .32, 31, '#ffc4d6', -.04); else if (a < 3.9) shout(`It’s a ${s.n}!`, v.x, v.y - v.h * .33, 46, '#ffdc7e', -.06) }
  }
};

/* ---------- Spider Bae: everybody in one place ---------- */
COLLAB.spider = {
  t: 4.1, d: 'She drops down on a thread, covers the stage in web, and pulls everybody into one pile.',
  step(s, a, dt, v) {
    if (cueAt(s, .75)) { as('leap').snd(500, .3, 'sine', .1, 900); for (const f of onStage(v)) root(f, 1.7) } const cx = clamp(v.x, 120, mapW - 120), cy = clamp(v.y + v.h * .06, 120, mapH - 120);
    if (cueAt(s, 1.65)) { as('slide').snd(200, .4, 'sawtooth', .08, 900); s.from = onStage(v).filter(f => !isBoss(f) && !['tap', 'dummy'].includes(f.kind) && !f.grd).map(f => ({ f, x: f.x, y: f.y, a: rnd(0, TAU), r: rnd(0, 46) })) } if (s.from && a < 2.15) { const u = part(a, 1.65, .45); for (const q of s.from) if (!q.f.dead) { q.f.x = q.x + (cx + Math.cos(q.a) * q.r - q.x) * u * u; q.f.y = q.y + (cy + Math.sin(q.a) * q.r - q.y) * u * u } }
    if (cueAt(s, 2.12)) { thud(22); smackAll(s, 12, 'bonk', { kb: 850 }); s.bonk = [cx, cy]; puff(cx, cy, '#fff', 22, 480, 10) }
  },
  floor(s, a, v) { const u = easeO(part(a, .4, .4)), f = 1 - part(a, 2.2, .7); if (u <= 0 || f <= 0) return; g.globalAlpha = f * .62; g.strokeStyle = '#f4f6ff'; g.lineWidth = 3.4; const R = v.w * .62 * u, n = 14; g.beginPath(); for (let i = 0; i < n; i++) { const A = i / n * TAU; g.moveTo(v.x, v.y); g.lineTo(v.x + Math.cos(A) * R, v.y + Math.sin(A) * R) } for (let k = 1; k < 7; k++) for (let i = 0; i < n; i++) { const A = i / n * TAU, B = (i + 1) / n * TAU, M = (A + B) / 2, r = R * k / 6.5; g.moveTo(v.x + Math.cos(A) * r, v.y + Math.sin(A) * r); g.quadraticCurveTo(v.x + Math.cos(M) * r * .86, v.y + Math.sin(M) * r * .86, v.x + Math.cos(B) * r, v.y + Math.sin(B) * r) } g.stroke() },
  art(s, a, v) {
    const drop = easeO(part(a, 0, .45)) * (1 - smooth(part(a, 3.3, .6))), y = v.t + drop * v.h * .4 + Math.sin(a * 8) * 9 * drop, H1 = v.h * .4, x = v.x + Math.sin(a * 2) * 12, tug = part(a, 1.65, .45); line('#1d1733', 7, x, v.T - 20, x, y - H1); line('#f4f6ff', 3.5, x, v.T - 20, x, y - H1); if (tug > 0 && tug < 1 && s.from) for (const q of s.from.slice(0, 24)) if (!q.f.dead) line('#f4f6ff', 3, x, y - H1 * .3, q.f.x, q.f.y);
    g.save(); g.translate(x, y - H1 * .5); g.rotate(Math.PI + Math.sin(a * 5) * .12); pic('h_spider', H1, H1 * .5, { t: a }); g.restore(); if (s.bonk) { const u = part(a, 2.12, 1); g.globalAlpha = 1 - part(a, 2.8, .4); shout('BONK', s.bonk[0], s.bonk[1] - 20 - u * 20, 74 * easeO(Math.min(1, u * 5)) + 1, '#ffdc7e', -.1); for (let i = 0; i < 6; i++) { const A = i / 6 * TAU + a * 5; at(s.bonk[0] + Math.cos(A) * 120, s.bonk[1] - 26 + Math.sin(A) * 38, () => pic('p_star', 30, 15)) } }
  }
};

/* ---------- Sana: a strike ---------- */
const c_planetArt = (R, rot, c1, c2, ringed) => { if (ringed) { g.save(); g.rotate(-.35); g.strokeStyle = '#ffe9a8'; g.lineWidth = R * .16; g.beginPath(); g.ellipse(0, 0, R * 1.55, R * .4, 0, Math.PI, TAU); g.stroke(); g.restore() } ell(0, 0, R + 7, R + 7, '#1d1733'); ell(0, 0, R, R, c1); g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip(); g.rotate(rot); for (let i = -2; i < 3; i++) ell(0, i * R * .44, R * 1.1, R * .1, c2); ell(R * .35, R * .2, R * .2, R * .15, '#e2683f'); g.restore(); ell(-R * .35, -R * .4, R * .3, R * .18, '#ffffff66', -.6); if (ringed) { g.save(); g.rotate(-.35); g.strokeStyle = '#ffe9a8'; g.lineWidth = R * .16; g.beginPath(); g.ellipse(0, 0, R * 1.55, R * .4, 0, 0, Math.PI); g.stroke(); g.restore() } };
COLLAB.sana = {
  t: 4.2, d: 'She goes bowling with a planet. Your foes are the pins.',
  start(s) { s.pins = Array.from({ length: 10 }, (_, i) => { const r = i < 1 ? 0 : i < 3 ? 1 : i < 6 ? 2 : 3, n = i - r * (r + 1) / 2; return { r, n: n - r / 2, a: rnd(-1.2, 1.2), k: rnd(.6, 1.2) } }) },
  step(s, a, dt, v) { const d = s.side, u = part(a, .7, 1.35), x = v.x + d * (u - .5) * v.w * 1.55; if (a > .7 && a < 2.05) { if ((s.rum = (s.rum || 0) - dt) <= 0) { s.rum = .1; bump(5); as('slam').snd(55, .16, 'sine', .15, 40) } for (const f of onStage(v)) if (Math.abs(f.x - x) < v.h * .3 + f.r && smack(s, f, 12, 'roll', { kb: 1500, ang: d > 0 ? rnd(-1, 1) : Math.PI + rnd(-1, 1) })) as('hit').snd(300, .1, 'square', .1, 120) } if (cueAt(s, 1.62)) { thud(17); as('clank').snd(700, .3, 'square', .1, 200) } if (cueAt(s, 2.05)) smackAll(s, 12, 'roll', { kb: 800 }) },
  floor(s, a, v) { const u = part(a, .1, .3) * (1 - part(a, 3.6, .5)); g.globalAlpha = u * .3; g.fillStyle = '#e8b876'; g.fillRect(v.l, v.t + v.h * .08, v.w, v.h * .84); g.globalAlpha = u * .4; for (let i = 0; i < 8; i++) line('#8a5a34', 3, v.l, v.t + v.h * (.08 + i * .12), v.r, v.t + v.h * (.08 + i * .12)) },
  art(s, a, v) {
    const d = s.side, u = part(a, .7, 1.35), x = v.x + d * (u - .5) * v.w * 1.55, f = 1 - part(a, 3.6, .5); for (const q of s.pins) { const px = v.x + d * v.w * (.3 + q.r * .045), py = v.y + q.n * v.h * .15 + v.h * .06, k = part(a, 1.58 + q.r * .04, .8), h = v.h * .15; if (k >= 1) continue; at(px + d * k * v.w * .3 * q.k, py + q.a * k * v.h * .5 - hopU(k) * 160, () => { g.globalAlpha = f * smooth(part(a, .1, .3)); g.rotate(k * 9 * q.a); g.scale(h / 60, h / 60); poly('#1d1733', 'M-12 3 Q-21 -19 -9 -36 Q-14 -58 0 -60 Q14 -58 9 -36 Q21 -19 12 3Z'); poly('#fff6e4', 'M-9 0 Q-17 -18 -6 -36 Q-10 -56 0 -57 Q10 -56 6 -36 Q17 -18 9 0Z'); box('#e2482f', -7, -41, 14, 4, 1) }) }
    g.globalAlpha = 1; for (const [y, R, t, c, e] of [[-.34, .11, .1, '#b9bfcc', '#8a93a3'], [.36, .13, .16, '#8fd6ee', '#5fa8cf']]) { const X = v.x + d * (part(a, .7 + t, 1.35) - .5) * v.w * 1.5; at(X, v.y + v.h * y, () => c_planetArt(v.h * R, d * a * 9, c, e)) } at(x, v.y + v.h * .02, () => c_planetArt(v.h * .27, d * a * 6, '#ffc46b', '#e8963c', 1));
    const lean = smooth(part(a, .3, .4)); if (a < 2.3) doll('sana', v.x - d * v.w * .42, v.b + v.h * .06 + (1 - smooth(part(a, 0, .3)) + smooth(part(a, 1.9, .4))) * v.h * 1.1, v.h * .98, { face: d, rot: d * lean * .22, mid: 0, still: 1 }); if (a > 2.05) { g.globalAlpha = f; shout(onStage(v).some(q => !isBoss(q)) ? 'SPARE!' : 'STRIKE!', v.x, v.y - v.h * .08, v.h * .2 * easeO(part(a, 2.05, .2)) + 1, '#ffdc7e', -.08) }
  }
};

/* ---------- IRyS: a very high note ---------- */
COLLAB.irys = {
  t: 4.2, d: 'She holds a note so high that the screen breaks.',
  start(s) { s.cracks = Array.from({ length: 16 }, (_, i) => { const A = i / 16 * TAU + rnd(-.12, .12), l = [[0, 0]]; for (let k = 1; k < 6; k++) l.push([Math.cos(A + rnd(-.12, .12)) * k * .16, Math.sin(A + rnd(-.12, .12)) * k * .16]); return l }); s.glass = Array.from({ length: 44 }, () => ({ x: rnd(-.55, .55), y: rnd(-.55, .55), r: rnd(0, 6), w: rnd(-5, 5), k: rnd(.6, 2.1), p: [rnd(-22, -8), rnd(-20, -6), rnd(8, 24), rnd(-14, -2), rnd(-6, 12), rnd(10, 26)] })) },
  step(s, a, dt, v) { for (const [i, t] of [.6, 1, 1.35, 1.65].entries()) if (cueAt(s, t)) { bump(4 + i * 2); smackAll(s, .9, t, { kb: 60 }) } if (cueAt(s, .5, 'note')) as('special').snd(500, 1.7, 'sine', .11, 2600); if (cueAt(s, 2.35)) { thud(24); for (let i = 0; i < 4; i++) as('clank').snd(2600 - i * 420, .4, 'square', .06, 900, i * .05); smackAll(s, 8.4, 'smash', { kb: 760 }) } },
  art(s, a, v) {
    const x = v.x - v.w * .24, y = v.y + v.h * .3 - hopU(part(a, .2, 3.6)) * 40, H1 = v.h * .48, up = easeO(part(a, 0, .35)) * (1 - smooth(part(a, 3.7, .45))), mx = x + H1 * .3, my = y - H1 * .55; if (a > .5 && a < 2.35) for (let i = 0; i < 7; i++) { const u = (a * 1.7 + i / 7) % 1; g.globalAlpha = (1 - u) * .75; g.strokeStyle = i % 2 ? '#ff5c86' : '#c9d4ff'; g.lineWidth = 9 * (1 - u) + 2; g.beginPath(); g.arc(mx, my, v.w * .85 * u, 0, TAU); g.stroke() } g.globalAlpha = 1;
    doll('irys', x, y - (1 - up) * v.h * 1.2, H1, { rot: a > .5 && a < 2.35 ? Math.sin(a * 50) * .025 - .08 : 0 }); if (a > .5 && a < 2.35) { const n = 1 + Math.floor((a - .5) * 9); shout('A' + 'A'.repeat(n) + '!', mx + 60 + n * 13, my - v.h * .12, 30 + n * 1.7, '#ffc4d6', -.1 + Math.sin(a * 40) * .02) }
    const c = part(a, 1.45, .85); if (c > 0 && a < 2.35) { g.globalAlpha = .9; for (const [w, q] of [[7, '#1d173388'], [3, '#fff']]) { g.strokeStyle = q; g.lineWidth = w; g.lineJoin = 'round'; for (const l of s.cracks) { g.beginPath(); l.forEach(([X, Y], i) => { if (i / 5 <= c) g.lineTo(v.x + X * v.w, v.y + Y * v.w) }); g.stroke() } g.beginPath(); for (let k = 1; k < 1 + c * 4; k++) s.cracks.forEach((l, i) => { const m = s.cracks[(i + 1) % 16], [q1, q2] = [l[k], m[k]]; if (q1 && q2 && (i * 7 + k * 5) % 4) { g.moveTo(v.x + q1[0] * v.w, v.y + q1[1] * v.w); g.lineTo(v.x + q2[0] * v.w, v.y + q2[1] * v.w) } }); g.stroke() } }
    if (a >= 2.35) { const u = a - 2.35, fl = part(a, 2.35, .3); g.globalAlpha = (1 - fl) * (calm ? .15 : .75); g.fillStyle = '#fff'; g.fillRect(v.l, v.T, v.w, v.H); for (const q of s.glass) { const X = v.x + q.x * v.w * (1 + u * .25), Y = v.y + q.y * v.h + u * u * 620 - u * 90; if (Y > v.b + 40) continue; g.save(); g.translate(X, Y); g.rotate(q.r + q.w * u); g.scale(q.k, q.k); g.globalAlpha = .62; const [a1, b1, a2, b2, a3, b3] = q.p; poly('#dff6fb', `M${a1} ${b1} L${a2} ${b2} L${a3} ${b3}Z`); g.globalAlpha = .95; stroke('#fff', 2, `M${a1} ${b1} L${a2} ${b2} L${a3} ${b3}Z`); g.restore() } }
  }
};

/* ---------- Sister IRyS: the bell ---------- */
const bellSwing = a => Math.sin((a - .35) * 3.7) * .66 * part(a, .1, .5), DONG = [.78, 1.62, 2.47];
COLLAB.nun = {
  t: 4, d: 'She rings a church bell that’s much too big, and it swings through everybody. She can’t really control it.',
  step(s, a, dt, v) { DONG.forEach((t, i) => { if (cueAt(s, t, 'd' + i)) { thud(16); for (const f1 of [196, 247, 392]) as('unlock').snd(f1, 1.4, 'sine', .1, f1 * .98); smackAll(s, 4, 'd' + i, { kb: 700, ang: i % 2 ? Math.PI : 0 }) } }); if (cueAt(s, 1.7)) heal(S.hp * .05, 1) },
  art(s, a, v) {
    const A = bellSwing(a), up = easeO(part(a, 0, .4)) * (1 - smooth(part(a, 3.3, .6))), px = v.x, py = v.t - v.h * .28 - (1 - up) * v.h, L = v.h * .72, R = v.h * .27; for (const [i, t] of DONG.entries()) { const u = part(a, t, .75); if (u > 0 && u < 1) { g.globalAlpha = 1 - u; g.strokeStyle = '#ffe9a8'; g.lineWidth = 15 * (1 - u) + 2; g.beginPath(); g.arc(v.x, v.y, v.w * .62 * easeO(u), 0, TAU); g.stroke(); shout('DONG', v.x + (i % 2 ? .3 : -.3) * v.w, v.y - v.h * (.14 + u * .12), v.h * .15, '#ffdc7e', i % 2 ? .12 : -.12) } } g.globalAlpha = 1;
    g.save(); g.translate(px, py); g.rotate(-A); line('#1d1733', 17, 0, -v.h, 0, L); line('#c9a06a', 9, 0, -v.h, 0, L); g.translate(0, L); at(Math.sin(a * 9) * R * .1, R * 1.52, () => { ell(0, 0, R * .2 + 4, R * .2 + 4, '#1d1733'); ell(0, 0, R * .2, R * .2, '#a8742c') }); const B = `M0 ${-R * .1} Q${R * .72} 0 ${R * .72} ${R * .8} Q${R * .76} ${R * 1.2} ${R * 1.05} ${R * 1.4} H${-R * 1.05} Q${-R * .76} ${R * 1.2} ${-R * .72} ${R * .8} Q${-R * .72} 0 0 ${-R * .1}Z`; stroke('#1d1733', 13, B); poly('#e8a92c', B); poly('#ffd257', `M${-R * .1} ${R * .02} Q${-R * .6} ${R * .1} ${-R * .6} ${R * .8} Q${-R * .62} ${R * 1.15} ${-R * .8} ${R * 1.34} H${-R * .34} Q${-R * .3} ${R * .5} ${-R * .1} ${R * .02}Z`); line('#a8742c', 9, -R * .78, R * 1.17, R * .78, R * 1.17); g.save(); g.rotate(A * .5); pic('h_nun', v.h * .34, R * .12, { t: a, pace: .02 }); g.restore(); g.restore(); if (a > .6 && a < 3.2) shout('Too fast! Too fast!', px + Math.sin(A) * L * .75, Math.max(v.t + 40, py + Math.cos(A) * L - v.h * .39), 24, '#fff', A * -.3)
  }
};
