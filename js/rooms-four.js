/* Penlight Knights: the rooms of Hajime's dance hall and FUWAMOCO's manor, the harder dance practices, and the two bosses' tricks. */

/* ---------- keeping time with the song ----------
   Gives back which beat you're hearing right now, counted from the second where the dance starts in SONGS. It's below zero while the song leads in.
   Without a song it counts for itself. While a song is still loading it gives back null, and the room waits. */
function beatClock(R, dt, lead = 4) {
  if (R.sync === undefined) { const key = ac && SET.music > 0 ? songNow() : null, s = !isBad(key) && SONGS[key]; R.wait = 0; R.b = -lead; if (s) { R.sync = 1; R.p = 60 / s[3]; R.from = s[2]; startSong(key, Math.max(0, s[2] - R.p * lead), .25) } else { R.sync = -1; R.p = 60 / 142 } }
  if (R.sync === 1) { const now = heard(); if (now === null) { if ((R.wait += dt) > 3) R.sync = -1; return null } R.wait = 0; const b = (now - R.from) / R.p; if (b < -lead - 1 || Math.abs(b - R.b) > 6) { R.sync = -1; return R.b } return R.b = Math.max(R.b, b) }
  return R.b += dt / R.p
}
/* true once for every whole beat that has gone by */
const onBeat = R => { const n = Math.floor(R.b); if (n === R.bn) return false; R.bn = n; return true };
const HALL = 19, MANOR = 20, danceArt = (x, y, H, t = T) => { shadow(x, y - 4, H * .28); pic('hajime', H, y, { x, t }) };
const arrowArt = (x, y, k, s, c) => at(x, y, () => { g.rotate([-Math.PI / 2, 0, Math.PI / 2, Math.PI][k]); g.scale(s, s); poly('#12182f', 'M-20 -9 H0 V-22 L24 0 L0 22 V9 H-20Z'); poly(c, 'M-15 -5 H4 V-12 L17 0 L4 12 V5 H-15Z') });
const ARROW_C = ['#ff8fb8', '#8fd6ee', '#ffdc7e', '#a9e6cd'];

/* ---------- 19: catch the notes in time with the song ---------- */
theme('notes', HALL, 'Catch the notes', 'Stand under the gold notes when they reach the line, and stay away from the red ones', 'A red note landed on you.', { size: [900, 740], fit: 1, pay: 20 }, {
  init(R) { Object.assign(R, { s: 118, x: 155, y: 590, l: [], next: 0, lane: 2, made: 0, all: easeN(30, 40), got: 0, run: 0, L: ease(4.4, 3.4) }); wallRoom([[R.x, R.y - 62, R.s * 5, 124]]); p.x = mapW / 2; p.y = R.y },
  laneX: (R, i) => R.x + (i + .5) * R.s,
  make(R) {
    const h = hardness(), quick = R.made > 5 && Math.random() < .16 + h * .035, room = n => (n * R.p - .14) * walkS() + 84, can = r => [0, 1, 2, 3, 4].filter(i => Math.abs(i - R.lane) * R.s <= r); let gap = quick ? 1 : 2, L = can(room(gap)); if (!L.length) { gap = 2; L = can(room(gap)) }
    const L2 = L.filter(i => i !== R.lane); if (L2.length && Math.random() < .84) L = L2; if (!L.length) L = [R.lane]; R.lane = pick(L); if (R.made) R.next += gap; const b = R.next; R.l.push({ i: R.lane, b, gold: 1 }); R.made++;
    if (R.made > 3) for (const i of shuffle([0, 1, 2, 3, 4].filter(i => i !== R.lane)).slice(0, Math.random() < .3 + h * .06 ? h > 4 ? 3 : 2 : Math.random() < .7 ? 1 : 0)) R.l.push({ i, b })
  },
  tick(R, dt) {
    const b = beatClock(R, dt); R.flash = Math.max(0, (R.flash || 0) - dt); if (b === null) return; while (R.made < R.all && R.next - b < R.L + 2) this.make(R); onBeat(R);
    for (const n of R.l) {
      const X = this.laneX(R, n.i), off = Math.abs(p.x - X); if (n.gold) { if (!n.ok && Math.abs(n.b - b) * R.p < .11 && off < 57) { n.ok = n.off = 1; R.got++; R.run++; R.flash = .2; as('coin').tune([523, 587, 659, 784, 880, 988][R.got % 6]); puff(X, R.y, '#ffdc7e', 9, 190); if (R.run % 8 === 0) { num(p.x, p.y - 32, `${R.run} in a row!`, '#ffdc7e', 1); spill(p.x, p.y, 2); cheerFor(.4) } } else if (b - n.b > .11 / R.p) { n.off = 1; if (!n.ok) { R.run = 0; num(X, R.y - 34, 'Missed', '#ff9d84') } } }
      else if (b >= n.b) { n.off = 1; puff(X, R.y, '#ff3b5c', 6, 150); if (off < 40) { R.run = 0; bump(6); burn(.85, Math.PI / 2); if (mode !== 'play') return } }
    }
    R.l = R.l.filter(n => !n.off); if (R.made >= R.all && !R.l.length) { say(R.got === R.all ? 'You caught every single note!' : `You caught ${R.got} of the ${R.all} notes.`, 2); if (R.got === R.all) spill(p.x, p.y, 14); finishStage() }
  },
  pay: R => shareOf(20, R.got / (R.all * .85)),
  floor(R) {
    const b = R.b ?? -4, beat = 1 - ((b % 1 + 1) % 1), Y0 = 60; for (let i = 0; i < 5; i++) { const x = R.x + i * R.s; g.globalAlpha = .85; g.fillStyle = i % 2 ? '#1d1838' : '#241e46'; g.fillRect(x, Y0 - 20, R.s, R.y + 82 - Y0); g.globalAlpha = .35; g.strokeStyle = '#c9b8ff'; g.lineWidth = 2; g.strokeRect(x, Y0 - 20, R.s, R.y + 82 - Y0) }
    g.globalAlpha = .55 + beat * .45; line('#fff', 5 + beat * 4, R.x, R.y, R.x + R.s * 5, R.y); g.globalAlpha = 1; for (let i = 0; i < 5; i++) { g.strokeStyle = '#ffdc7e'; g.lineWidth = 3; g.globalAlpha = .5; g.beginPath(); g.ellipse(this.laneX(R, i), R.y, 44, 26, 0, 0, TAU); g.stroke() } g.globalAlpha = 1
  },
  draw(R) { const b = R.b ?? -4; return [[R.y - 470, () => { danceArt(72, 330, 130); danceArt(mapW - 72, 330, 130, T + .5) }], [9000, () => { for (const n of R.l) { const u = 1 - (n.b - b) / R.L; if (u < 0) continue; const x = this.laneX(R, n.i), y = 60 + u * (R.y - 60); if (n.gold) { glowAt(x, y, 62, '#ffdc7e', .8); ell(x, y, 34, 22, '#12182f'); ell(x, y, 30, 18, '#ffcf3c'); ell(x - 9, y - 6, 9, 4, '#fff6c8'); at(x, y, () => { ell(-4, 5, 6, 4.5, '#5a3a0c'); line('#5a3a0c', 3, 1.5, 4, 1.5, -10); line('#5a3a0c', 3, 1.5, -10, 8, -7) }) } else { ell(x, y, 34, 22, '#2a0510'); ell(x, y, 31, 19, '#fff'); ell(x, y, 26, 14.5, DANGER); line('#fff', 5, x - 9, y - 6, x + 9, y + 6); line('#fff', 5, x + 9, y - 6, x - 9, y + 6) } } }]] },
  goal: R => `${R.got} caught, ${Math.max(0, R.all - R.made + R.l.filter(n => n.gold).length)} notes still to come`, points: () => []
});

/* ---------- 19: Hajime shows you a routine, and then it's your turn ---------- */
theme('copycat', HALL, 'Copy the routine', 'Watch the steps that Hajime shows you, and then dance them on the beat in the same order', 'You took the wrong step in the routine.', { size: [940, 780], fit: 1, pay: 20 }, {
  init(R) { const x = mapW / 2, y = mapH / 2 + 70; Object.assign(R, { x, y, q: [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([a, b]) => ({ x: x + a * 116, y: y + b * 112, r: 62, lit: 0 })), n: 0, all: 4, good: 0, bad: 0, k0: 0 }); roundRoom(230, 215); stage.shape.y = y; p.x = x; p.y = y; this.deal(R, 0) },
  deal(R, b) { const len = Math.min(7, 3 + (R.n > 0) + (R.n > 2) + easeN(0, 1) + (hardness() > 5 ? 1 : 0)); R.s = []; while (R.s.length < len) { const k = Math.random() * 4 | 0; if (k !== R.s.at(-1)) R.s.push(k) } R.k0 = b; R.i = R.j = 0; R.slip = 0 },
  steps(R) { const cs = tight() > .35 ? 1 : 2, need = 128 / walkS() + .16, rs = [2, 3, 4].find(n => n * R.p >= need) || 4; return { cs, rs, r0: R.k0 + R.s.length * cs + 2 } },
  tick(R, dt) {
    const b = beatClock(R, dt); for (const q of R.q) q.lit = Math.max(0, q.lit - dt); R.bad1 = Math.max(0, (R.bad1 || 0) - dt); if (b === null) return; onBeat(R); const { cs, rs, r0 } = this.steps(R);
    if (R.i < R.s.length) { if (b >= R.k0 + R.i * cs) { const k = R.s[R.i++]; R.q[k].lit = cs * R.p * .8; R.show = { k, t: T }; as('coin').tune([523, 659, 784, 988][k]) } return }
    R.yours = b >= r0 - 2; if (R.yours && !R.said) { R.said = 1; say2('Your turn!') } R.u = clamp((b - (r0 + (R.j - 1) * rs)) / rs, 0, 1); if (b < r0 + R.j * rs) return;
    const k = R.s[R.j], on = R.q.findIndex(q => touches(q, q.r + 5)); if (on === k) { R.q[k].lit = .3; as('coin').tune([523, 659, 784, 988][k]); num(p.x, p.y - 34, ['Good!', 'Nice!', 'Great!', 'Perfect!'][R.j % 4], '#a9e6cd', 1); puff(R.q[k].x, R.q[k].y, '#ffdc7e', 10, 190) } else { R.slip = 1; R.bad++; R.bad1 = .3; R.show = { k, t: T }; bump(8); burn(.85, Math.atan2(R.q[k].y - p.y, R.q[k].x - p.x)); if (mode !== 'play') return }
    if (++R.j < R.s.length) return; R.said = 0; R.yours = false; R.n++; if (!R.slip) { R.good++; ring(R.x, R.y, 200, '#ffdc7e'); spill(p.x, p.y, 4); cheerFor(.7) } if (R.n >= R.all) { say(R.good === R.all ? 'You danced every routine perfectly!' : `You danced ${R.good} of the ${R.all} routines without a mistake.`, 2.2); if (R.good === R.all) spill(p.x, p.y, 10); return finishStage() } this.deal(R, Math.ceil(b) + 2)
  },
  pay: R => shareOf(20, (R.good + 1) / R.all),
  floor(R) {
    const c = R.bad1 > 0 ? DANGER : '#ffffff'; g.globalAlpha = .12; ell(R.x, R.y, 60, 56, c); g.globalAlpha = 1; R.q.forEach((q, i) => { const on = q.lit > 0; g.globalAlpha = on ? .95 : .4; ell(q.x, q.y, q.r, q.r * .94, ARROW_C[i]); g.globalAlpha = 1; g.strokeStyle = on || R.yours ? '#fff' : '#8a84a8'; g.lineWidth = on ? 9 : 4; g.beginPath(); g.ellipse(q.x, q.y, q.r, q.r * .94, 0, 0, TAU); g.stroke(); if (on) glowAt(q.x, q.y, 130, ARROW_C[i], .9); arrowArt(q.x, q.y, i, 1, '#fff') });
    if (R.yours && R.j < R.s.length) { const k = R.on = 1 - (R.u || 0); g.strokeStyle = '#ffdc7e'; g.lineWidth = 6; g.globalAlpha = .9; g.beginPath(); g.ellipse(R.x, R.y, 24 + k * 200, (24 + k * 200) * .94, 0, 0, TAU); g.stroke(); g.globalAlpha = 1 }
  },
  draw: R => [[R.y - 260, () => { const X = R.x, Y = R.y - 236; box('#2a2350', X - 130, Y - 22, 260, 34, 8); box('#c9b8ff', X - 130, Y - 22, 260, 6, 3); danceArt(X, Y - 4, 128); if (R.show && T - R.show.t < .5) { const u = T - R.show.t; arrowArt(X + 118, Y - 74 - u * 12, R.show.k, 1.5, ARROW_C[R.show.k]) } for (let i = 0; i < R.s.length; i++) { const done = i < R.j && !(R.i < R.s.length); ell(X - (R.s.length - 1) * 12 + i * 24, Y + 28, 8, 8, '#12182f'); ell(X - (R.s.length - 1) * 12 + i * 24, Y + 28, 5.5, 5.5, done ? '#a9e6cd' : '#5a5480') } }]],
  goal: R => R.yours ? `Your turn: ${R.s.length - R.j} step${R.s.length - R.j === 1 ? '' : 's'} left` : `Watch closely (routine ${Math.min(R.n + 1, R.all)} of ${R.all})`, points: () => []
});

/* ---------- 19: a fight on a floor that lights up in time with the song ---------- */
theme('floorbeat', HALL, 'The light-up floor', 'Beat the foes while the floor dances. The tiles that light up red burn everybody on them, foes as well', 'The light-up floor burned you.', { size: [1192, 928], fit: 1, pay: 18 }, {
  init(R) { Object.assign(R, { s: 146, c: 8, r: 6, x: 12, y: 40, got: 0, need: easeN(16, 22), k: 0, f: 0, fire: 0, at: 6 }); p.x = R.x + 4.5 * R.s; p.y = R.y + 3.5 * R.s },
  hot: (R, i, j) => R.k === 0 ? (i + j + R.f) % 2 === 0 : R.k === 1 ? (j + R.f) % 2 === 0 : R.k === 2 ? (i + R.f) % 2 === 0 : (i + j + R.f) % 3 > 0,
  under(R, o) { return this.hot(R, Math.floor((o.x - R.x) / R.s), Math.floor((o.y - R.y) / R.s)) },
  tick(R, dt) {
    crew(dt, Math.max(1.3, 2.1 - hardness() * .08), 2, 9); R.fire = Math.max(0, R.fire - dt); const b = beatClock(R, dt); if (b === null) return; if (onBeat(R)) as('coin').tune(R.at - R.bn < 2 ? 392 : 294); if (b < R.at) return;
    R.fire = .22; R.fk = R.k; R.ff = R.f; bump(4); as('ebeam').snd(180, .2, 'sawtooth', .05, 420); if (this.under(R, p) && p.dash <= 0) burn(.9, Math.PI / 2); if (mode !== 'play') return; for (const f of foes) if (!f.dead && !(f.ghost > 0) && this.under(R, f)) hurt(f, 0, { src: 'pop', flat: f.max * (f.elite ? .12 : .34), kb: 60, ang: rnd(0, TAU) });
    const last = R.k; R.k = pick([0, 1, 2, ...hardness() > 4.5 ? [3] : []].filter(k => k !== last || k === 0)); R.f = Math.random() * 6 | 0; R.at += tight() > .5 ? 3 : 4
  },
  fell(R) { if (++R.got >= R.need) { say('The floor is all yours!', 1.8); finishStage() } },
  floor(R) {
    const M = tight() > .5 ? 3 : 4, u = clamp(1 - (R.at - (R.b ?? 0)) / M, 0, 1), beat = 1 - (((R.b ?? 0) % 1 + 1) % 1), was = [R.k, R.f]; for (let i = 0; i < R.c; i++) for (let j = 0; j < R.r; j++) { const x = R.x + i * R.s, y = R.y + j * R.s, hot = this.hot(R, i, j); g.globalAlpha = .5; g.fillStyle = (i + j) % 2 ? '#2a2350' : '#352c62'; g.fillRect(x + 3, y + 3, R.s - 6, R.s - 6); if (R.fire > 0) { [R.k, R.f] = [R.fk, R.ff]; const w = this.hot(R, i, j); [R.k, R.f] = was; if (w) { g.globalAlpha = R.fire * 3.6; g.fillStyle = '#fff'; g.fillRect(x + 3, y + 3, R.s - 6, R.s - 6); g.globalAlpha = R.fire * 3; g.fillStyle = DANGER; g.fillRect(x + 9, y + 9, R.s - 18, R.s - 18) } } if (hot) { g.globalAlpha = .14 + u * .42; g.fillStyle = DANGER; g.fillRect(x + 3, y + 3, R.s - 6, R.s - 6); g.globalAlpha = .5 + u * .5; g.strokeStyle = u > .7 ? '#fff' : '#ff8f9f'; g.lineWidth = 2 + u * 4; g.strokeRect(x + 7, y + 7, R.s - 14, R.s - 14) } else { g.globalAlpha = .18 + beat * .2; g.fillStyle = ['#8fd6ee', '#c9b8ff', '#a9e6cd'][(i * 3 + j + (R.bn | 0)) % 3]; g.fillRect(x + 3, y + 3, R.s - 6, R.s - 6) } } g.globalAlpha = 1
  },
  goal: R => `${Math.max(0, R.need - R.got)} foe${R.need - R.got === 1 ? '' : 's'} left to beat`
});

/* ---------- 20: herd the Ruffians into their own pens ---------- */
theme('herd', MANOR, 'Round up the Ruffians', 'The Ruffians run away from you. Chase the blue ones into the blue pen and the pink ones into the pink pen', 'You were hurt while you were rounding up the Ruffians.', { size: [1240, 860], fit: 1, pay: 14 }, {
  init(R) { Object.assign(R, { pens: [{ x: 168, y: mapH / 2 + 10, r: 128, c: '#f0609a', k: 'fuzzy' }, { x: mapW - 168, y: mapH / 2 + 10, r: 128, c: '#4f9be8', k: 'fluffy' }], l: [], z: 2.4 }); const n = easeN(3, 4) + (hardness() > 5 ? 1 : 0); for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU + .3; R.l.push({ x: mapW / 2 + Math.cos(a) * 190, y: mapH / 2 + Math.sin(a) * 210, vx: 0, vy: 0, w: rnd(0, 6), pen: R.pens[i % 2] }) } p.x = mapW / 2; p.y = mapH / 2 },
  tick(R, dt) {
    crew(dt, 3.6, 1, 4); const h = hardness(); if ((R.z -= dt) <= 0) { R.z = Math.max(1, 2.3 - h * .12) * ease(1, .78); zone(p.x + p.mx * rnd(30, 120), p.y + p.my * rnd(30, 120), 66, 1.05, roomDmg(), { hold: .3 }) }
    for (const o of R.l) {
      if (o.in) { o.x += (o.sx - o.x) * Math.min(1, dt * 5); o.y += (o.sy - o.y) * Math.min(1, dt * 5); continue } o.w += dt; const d = dist(o, p), a = Math.atan2(o.y - p.y, o.x - p.x), near = 185; let ax = Math.cos(o.w * .9) * 60, ay = Math.sin(o.w * 1.3) * 60;
      if (d < near) { const k = (1 - d / near) * 1500 + 300; ax += Math.cos(a) * k; ay += Math.sin(a) * k } if (p.sw > 0 && d < 120 && !(o.bt > T)) { o.bt = T + .3; o.vx += Math.cos(a) * 260; o.vy += Math.sin(a) * 260; num(o.x, o.y - 24, 'Bau!', o.pen.c) }
      for (const [w, sx, sy] of [[o.x - 24, 1, 0], [mapW - 24 - o.x, -1, 0], [o.y - 54, 0, 1], [mapH - 24 - o.y, 0, -1]]) if (w < 90) { ax += sx * (90 - w) * 13; ay += sy * (90 - w) * 13 }
      for (const q of R.l) if (q !== o && !q.in) { const e = dist(o, q); if (e < 48 && e > 0) { ax += (o.x - q.x) / e * 420; ay += (o.y - q.y) / e * 420 } }
      for (const q of R.pens) { const e = dist(o, q); if (q === o.pen) { if (e < q.r + 70) { ax += (q.x - o.x) / (e || 1) * 330; ay += (q.y - o.y) / (e || 1) * 330 } if (e < q.r - 26) { const n = R.l.filter(v => v.in && v.pen === q).length, b = n * 2.4; o.in = 1; o.sx = q.x + Math.cos(b) * Math.min(74, n * 34); o.sy = q.y + Math.sin(b) * Math.min(62, n * 28); as('sapgot').tune(659, 880); puff(o.x, o.y, q.c, 16, 220); num(q.x, q.y - 60, 'Good dog!', '#ffdc7e', 1); spill(p.x, p.y, 1); cheerFor(.3) } } else if (e < q.r + 26) { ax += (o.x - q.x) / (e || 1) * 1100; ay += (o.y - q.y) / (e || 1) * 1100 } }
      const v0 = 168 + h * 4, dr = Math.pow(.05, dt); o.vx = (o.vx + ax * dt) * dr; o.vy = (o.vy + ay * dt) * dr; const v = Math.hypot(o.vx, o.vy); if (v > v0) { const k = v0 / v; o.vx += (o.vx * k - o.vx) * Math.min(1, dt * 9); o.vy += (o.vy * k - o.vy) * Math.min(1, dt * 9) } o.x = clamp(o.x + o.vx * dt, 26, mapW - 26); o.y = clamp(o.y + o.vy * dt, 56, mapH - 26)
    }
    if (R.l.every(o => o.in)) { say('Everybody is back in the right pen!', 1.8); finishStage() }
  },
  floor(R) { for (const q of R.pens) { g.globalAlpha = .3; ell(q.x, q.y, q.r, q.r * .92, q.c); g.globalAlpha = 1; g.strokeStyle = '#1c1830'; g.lineWidth = 13; g.beginPath(); g.ellipse(q.x, q.y, q.r, q.r * .92, 0, 0, TAU); g.stroke(); g.strokeStyle = q.c; g.lineWidth = 7; g.setLineDash([26, 14]); g.stroke(); g.setLineDash([]); g.globalAlpha = .5; pic(q.k, 74, q.y + 37, { x: q.x }); g.globalAlpha = 1; label(q.k === 'fluffy' ? 'Fluffy' : 'Fuzzy', q.x, q.y - q.r - 4, '#fff6e4') } },
  draw: R => R.l.map(o => [o.y, () => { shadow(o.x, o.y + 18, 18); at(o.x, o.y - 3 - Math.abs(Math.sin(o.w * 9)) * Math.min(7, Math.hypot(o.vx, o.vy) * .05), () => { g.rotate(o.in ? Math.sin(o.w) * .1 : Math.sin(o.w * 9) * .16); pic(o.pen.k, 44, 22) }) }]),
  goal: R => { const n = R.l.filter(o => !o.in).length; return `${n} Ruffian${n === 1 ? '' : 's'} still on the loose` }, points: R => R.l.filter(o => !o.in)
});

/* ---------- 20: walls in two colors. Only the wall in your own color lets you through ---------- */
const TWO_C = [['#4f9be8', '#d3e8ff', 'fluffy'], ['#f0609a', '#ffd9e8', 'fuzzy']];
theme('colors', MANOR, 'Blue or pink?', 'Step on a pad to change your color. You can only pass through a wall that has the same color as you', 'You ran into a wall of the wrong color.', { size: [1000, 800], fit: 1, pay: 14 }, {
  init(R) { Object.assign(R, { x: mapW / 2, y: mapH / 2 + 10, me: Math.random() * 2 | 0, l: [], n: 0, all: easeN(14, 20), next: 1.4, pad: [[-1, -1, 0], [1, -1, 1], [-1, 1, 1], [1, 1, 0]] }); R.pad = R.pad.map(([a, b, c]) => ({ x: R.x + a * 170, y: R.y + b * 130, c })); roundRoom(385, 300); p.x = R.x; p.y = R.y },
  tick(R, dt) {
    const h = hardness(), gapT = Math.max(1.05, 1.95 - h * .08) * ease(1, .84), far = 300 / walkS() + .25; const q = R.pad.find(q => touches(q, 46)); if (q && q.c !== R.me) { R.me = q.c; as('eblink').tune(q.c ? 784 : 587, 988); puff(p.x, p.y, TWO_C[q.c][0], 16, 220) }
    if (R.n < R.all && (R.next -= dt) <= 0) { const v = 235 + h * 9, side = Math.random() * (R.n < 3 ? 2 : 4) | 0, c = Math.random() < .68 ? 1 - (R.want ?? R.me) : R.want ?? R.me, run = side < 2 ? 115 : 100, need = c === R.want ? .7 : Math.max(far, R.want === undefined ? 0 : gapT * .9); R.l.push({ side, c, v, w: Math.max(.5, need - run / v), o: 0 }); R.l.at(-1).m = R.l.at(-1).w; R.next = c === R.want ? gapT * .8 : Math.max(gapT, far * 1.02); R.want = c; R.n++; as('alarm').snd(c ? 440 : 330, .2, 'triangle', .06, 500) }
    for (const w of R.l) { if (w.w > 0) { w.w -= dt; continue } w.o += w.v * dt; const P = w.side === 0 ? p.x : w.side === 1 ? mapW - p.x : w.side === 2 ? p.y : mapH - p.y; if (!w.hit && w.o > P) { w.hit = 1; if (w.o - P < 60) { if (w.c === R.me) { as('coin').tune(988); R.ok = (R.ok || 0) + 1; num(p.x, p.y - 32, 'Bau bau!', TWO_C[w.c][1]) } else { bump(9); burn(1.05, [0, Math.PI, Math.PI / 2, -Math.PI / 2][w.side]); if (mode !== 'play') return } } } }
    R.l = R.l.filter(w => w.o < (w.side < 2 ? mapW : mapH)); if (R.n >= R.all && !R.l.length) { say(R.ok >= R.all ? 'You matched every one of them!' : 'You got through all of the walls!', 1.8); if (R.ok >= R.all) spill(p.x, p.y, 10); finishStage() }
  },
  floor(R) { for (const q of R.pad) { const [c, l, k] = TWO_C[q.c]; g.globalAlpha = q.c === R.me ? .35 : .85; ell(q.x, q.y, 48, 44, c); g.globalAlpha = 1; g.strokeStyle = l; g.lineWidth = 5; g.beginPath(); g.ellipse(q.x, q.y, 48, 44, 0, 0, TAU); g.stroke(); pic(k, 46, q.y + 23, { x: q.x }) } const [c, l] = TWO_C[R.me]; g.globalAlpha = .5; ell(p.x, p.y + 12, 34, 20, c); g.globalAlpha = 1; g.strokeStyle = l; g.lineWidth = 5; g.beginPath(); g.ellipse(p.x, p.y + 12, 34, 20, 0, 0, TAU); g.stroke() },
  draw: R => [[9000, () => { for (const w of R.l) { const [c, l, k] = TWO_C[w.c], up = w.side > 1, X = w.side === 0 ? w.o : w.side === 1 ? mapW - w.o : 0, Y = w.side === 2 ? w.o : w.side === 3 ? mapH - w.o : 0; if (w.w > 0) { const u = 1 - w.w / w.m; g.globalAlpha = .35 + u * .5; const x = w.side === 0 ? 0 : w.side === 1 ? mapW - 34 : 0, y = w.side === 2 ? 24 : w.side === 3 ? mapH - 34 : 0; g.fillStyle = c; g.fillRect(x, y, up ? mapW : 34, up ? 34 : mapH); g.globalAlpha = 1; for (let i = 0; i < 4; i++) pic(k, 40, (up ? y + 37 : (i + .6) * mapH / 4 + 20), { x: up ? (i + .5) * mapW / 4 : x + 17 }); continue } g.globalAlpha = .55; g.fillStyle = c; if (up) g.fillRect(0, Y - 13, mapW, 26); else g.fillRect(X - 13, 0, 26, mapH); g.globalAlpha = 1; const E = up ? [0, Y, mapW, Y] : [X, 0, X, mapH]; line('#1c1830', 13, ...E); line(l, 8, ...E); line(c, 4, ...E); for (let i = 0; i < 5; i++) pic(k, 32, up ? Y + 16 : (i + .5) * mapH / 5 + 16, { x: up ? (i + .5) * mapW / 5 : X }) } }]],
  goal: R => `${Math.max(0, R.all - R.n + R.l.length)} walls still to come`, points: () => []
});

/* ---------- the harder dance practices, for the two best dancers ----------
   Both are faster, longer and played on a bigger floor with smaller tiles. In Bae's, the yellow tile sometimes jumps to a different place. */
const HARD_DANCE = { [HALL]: { fast: .5, steps: [40, 48], far: .26 }, 2: { fast: .62, steps: [34, 42], far: .16, hop: .26 } }, hardDance = () => HARD_DANCE[levOf(A)];
const danceMus = { ...RULES.dance };
Object.assign(RULES.dance, {
  init(R) { danceMus.init.call(this, R); const D = hardDance(); R.hard = D; if (!D) return; const s = 92; Object.assign(R, { c: 6, r: 5, s, all: easeN(...D.steps), now: [3, 2] }); R.x = mapW / 2 - R.c * s / 2; R.y = mapH / 2 - R.r * s / 2 + 10; stage.shape = { rects: [[R.x, R.y, R.c * s, R.r * s]] }; p.x = R.x + 3.5 * s; p.y = R.y + 2.5 * s; R.next = this.roll(R, R.now) },
  roll(R, a) { if (!R.hard) return danceMus.roll.call(this, R, a); const far = Math.random() < R.hard.far, L = []; for (let x = 0; x < R.c; x++) for (let y = 0; y < R.r; y++) { const dx = Math.abs(x - a[0]), dy = Math.abs(y - a[1]), back = R.back && R.back[0] === x && R.back[1] === y; if (back && Math.random() < .75) continue; if (far ? Math.max(dx, dy) === 2 : Math.max(dx, dy) === 1) L.push([x, y]) } return pick(L.length ? L : [[a[0] ? a[0] - 1 : 1, a[1]]]) },
  beats(R) { if (!R.hard) return danceMus.beats.call(this, R); const need = this.walk(R, R.now) + ease(.13, .11), want = R.m * .86 * R.hard.fast; return [1, 2, 3, 4].find(n => n * R.p >= want && n * R.p >= need) || 4 },
  tick(R, dt) {
    if (!R.hard) return danceMus.tick.call(this, R, dt); const n = R.n, s = R.sync; danceMus.tick.call(this, R, dt); if (stage.done || mode !== 'play') return;
    if (s === 0 && R.sync === 1) R.all = easeN(...R.hard.steps); if (R.n !== n) { if (R.sync === -1) R.t = R.m = Math.max(R.m * R.hard.fast, this.walk(R, R.now) + .13); R.hop = R.hard.hop && R.n > 3 && R.n < R.all - 2 && Math.random() < R.hard.hop ? R.t * .5 : 0; if (R.n && R.n % 16 === 0) cheerFor(.5) }
    if (R.hop > 0 && (R.hop -= dt) <= 0) { const was = R.next; let k = 0; do R.next = this.roll(R, R.now); while (R.next[0] === was[0] && R.next[1] === was[1] && k++ < 9); R.hopT = .35; as('eblink').snd(700, .08, 'square', .05, 1000) } R.hopT = Math.max(0, (R.hopT || 0) - dt)
  },
  floor(R) { danceMus.floor.call(this, R); if (R.hard && R.hopT > 0) { const X = R.x + (R.next[0] + .5) * R.s, Y = R.y + (R.next[1] + .5) * R.s; g.globalAlpha = R.hopT * 2.6; g.strokeStyle = '#fff'; g.lineWidth = 7; const k = R.s * (.5 + R.hopT * 1.2); g.strokeRect(X - k, Y - k, k * 2, k * 2); g.globalAlpha = 1 } },
  pay: R => R.hard ? 28 : 14
});
const goalNo4 = GOALS.dance; Object.defineProperty(GOALS, 'dance', { get: () => hardDance() ? `${goalNo4}. This routine is much harder than usual, and it gives you twice the experience` : goalNo4, enumerable: true });
/* the levels with a harder dance practice always have one on the map */
const makeMap4 = makeMap; makeMap = function (lv, ...a) {
  const M = makeMap4(lv, ...a); if (!HARD_DANCE[lv] || M.cols.some(c => c.some(q => q?.t === 'dance'))) return M; const at = []; M.cols.forEach((c, i) => { if (i > 0 && i < STG - 1) c.forEach(q => { if (q && !ROOM[q.t].calm && ROOM[q.t].lv === undefined && !CROWNED.has(q.t)) at.push(q) }) }); const q = pick(at.length ? at : [{}]); q.t = 'dance'; q.tw = null; return M
};

/* ---------- what only these two bosses do ---------- */
Object.assign(SIGN, {
  /* Hajime puts down four numbered spots. Stand on each one when its turn comes */
  hajime: { t: 14, line: 'Hajime wants you to dance with her! Follow the numbers in time with the rings.', go(q, f) {
    const n = stage.nite ? 5 : 4, X = clamp(p.x, 250, mapW - 250), Y = clamp(p.y, 270, mapH - 230), a0 = rnd(0, TAU), ord = shuffle([...Array(n).keys()]); q.l = Array.from({ length: n }, (_, i) => { const a = a0 + i / n * TAU; return offRocks({ x: X + Math.cos(a) * 138, y: Y + Math.sin(a) * 128, n: ord[i] + 1, r: 54 }, 40) }).sort((a, b) => a.n - b.n);
    q.i = 0; q.ok = 0; q.m = q.w = 1.9; q.beat = i => { const A = i ? q.l[i - 1] : p, B = q.l[i]; return Math.max(ease(1.1, .82), (Math.hypot(A.x - B.x, A.y - B.y) - 60) / walkS() + .3) } },
    tick(q, f, dt) { if ((q.w -= dt) > 0) return; const o = q.l[q.i]; if (touches(o, o.r + 8)) { q.ok++; o.good = 1; as('coin').tune([523, 587, 659, 784, 988][q.i]); num(p.x, p.y - 34, q.ok === q.l.length ? 'Perfect!' : 'Nice!', '#a9e6cd', 1); puff(o.x, o.y, '#ffdc7e', 12, 210); p.steam = Math.min(100, p.steam + 5) } else { o.bad = 1; for (let i = 0; i < 10; i++) shoot({ ...f, x: o.x, y: o.y, r: 10 }, i / 10 * TAU, 185, 9, f.dmg * .65); as('eslam').snd(150, .2, 'sawtooth', .06, 80) }
      if (++q.i >= q.l.length) { if (q.ok === q.l.length) stagger(f, 3.2, 'You kept up with her!'); else if (q.ok >= q.l.length - 1) stagger(f, 1.4, 'That was close!'); return true } q.m = q.w = q.beat(q.i) },
    floor(q) { q.l.forEach((o, i) => { const on = i === q.i, past = i < q.i; g.globalAlpha = past ? .25 : on ? .8 : .45; ell(o.x, o.y, o.r, o.r * .92, past ? o.good ? '#35d98a' : '#6a6880' : on ? '#ffcf3c' : '#8f7fd8'); g.globalAlpha = past ? .4 : 1; g.strokeStyle = on ? '#fff' : '#c9b8ff'; g.lineWidth = on ? 6 : 3; g.beginPath(); g.ellipse(o.x, o.y, o.r, o.r * .92, 0, 0, TAU); g.stroke(); if (on) { const k = o.r + 90 * clamp(q.w / q.m, 0, 1); g.strokeStyle = '#ffdc7e'; g.lineWidth = 5; g.beginPath(); g.ellipse(o.x, o.y, k, k * .92, 0, 0, TAU); g.stroke() } g.globalAlpha = 1 }) },
    top(q) { q.l.forEach((o, i) => { if (i < q.i) return; g.textAlign = 'center'; g.font = '900 34px Grandstander,sans-serif'; g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = '#12182f'; g.strokeText(o.n, o.x, o.y + 12); g.fillStyle = i === q.i ? '#fff' : '#ddd3ff'; g.fillText(o.n, o.x, o.y + 12) }) } },
  /* The sisters throw a big bone back and forth. Take it away from them twice */
  fuwamoco: { t: 11, line: 'They’re playing fetch! Get in the way and catch the bone twice.', go(q, f) { q.got = 0; q.w = 1.1; q.o = null; q.n = 0; const e = sisterOf(f); q.side = 0; q.a = { x: f.x, y: f.y }; if (e) { e.tof = Math.max(e.tof, 0) } },
    ends(f, side) { const e = sisterOf(f) || f.down || { x: mapW - f.x, y: mapH - f.y }; return side ? [e, f] : [f, e] },
    tick(q, f, dt) {
      const o = q.o; if (!o) { if ((q.w -= dt) > 0) return; const [a, b] = this.ends(f, q.side); q.side = 1 - q.side; const d = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)); let B = { x: b.x, y: b.y }; if (d < 330) { const c = Math.atan2(mapH / 2 - a.y, mapW / 2 - a.x) + rnd(-.6, .6); B = { x: clamp(a.x + Math.cos(c) * 420, 90, mapW - 90), y: clamp(a.y + Math.sin(c) * 360, 120, mapH - 90) } } q.o = { x0: a.x, y0: a.y, x1: B.x, y1: B.y, x: a.x, y: a.y, z: 0, t: 0, d: Math.max(1.25, Math.hypot(B.x - a.x, B.y - a.y) / 300) }; q.n++; as('edash').snd(300, .25, 'triangle', .06, 600); return }
      o.t += dt / o.d; const u = Math.min(1, o.t); o.x = o.x0 + (o.x1 - o.x0) * u; o.y = o.y0 + (o.y1 - o.y0) * u; o.z = Math.abs(Math.sin(u * Math.PI * 3)) * 26 + 8; if (u > .12 && touches(o, 52)) { q.got++; q.o = null; q.w = .8; num(p.x, p.y - 36, q.got > 1 ? 'They want it back!' : 'You caught it!', '#a9e6cd', 1); as('yes').tune(784, 988, 1175); puff(o.x, o.y, '#fff6e4', 16, 230); p.steam = Math.min(100, p.steam + 10); if (q.got > 1) { stagger(f, 3, 'No bone!'); const e = sisterOf(f); if (e) stagger(e, 3, 'No bone!'); return true } return }
      if (u >= 1) { q.o = null; q.w = .35; for (let i = 0, n = stage.nite ? 14 : 10; i < n; i++) shoot({ ...f, x: o.x1, y: o.y1, r: 12 }, i / n * TAU + q.n, 180, 9, f.dmg * .6) } },
    floor(q) { const o = q.o; if (!o) return; g.globalAlpha = .75; g.strokeStyle = '#ffdc7e'; g.lineWidth = 4; g.setLineDash([14, 11]); g.lineDashOffset = -T * 60; g.beginPath(); g.moveTo(o.x, o.y + 8); g.lineTo(o.x1, o.y1); g.stroke(); g.setLineDash([]); g.beginPath(); g.ellipse(o.x, o.y + 10, 46, 26, 0, 0, TAU); g.stroke(); g.globalAlpha = 1 },
    top(q) { const o = q.o; if (!o) return; glowAt(o.x, o.y - o.z, 74, '#ffdc7e', .8); at(o.x, o.y - o.z, () => { g.rotate(T * 9); boneArt(1.6) }) } }
});
const boneArt = (s = 1, c = '#fff6e4') => { g.save(); g.scale(s, s); for (const [k, m] of [['#2a2038', 3], [c, 0]]) { box(k, -15 - m, -5 - m, 30 + m * 2, 10 + m * 2, 4); for (const x of [-16, 16]) for (const y of [-6, 6]) ell(x, y, 7.5 + m, 7.5 + m, k) } g.restore() };
