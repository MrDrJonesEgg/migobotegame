/* Penlight Knights: Tokino Sora's concert. She has five songs, and nothing ever makes her untouchable, so it's one long fight.
   It's meant to be a little easier to dodge than Miko's first phase, with a little more health to get through. */
Object.assign(MOVES, {
  /* bars of light on every second column, like the lights on a stereo. They swap columns on each beat, so you step from side to side */
  bars: { w: .5, go(f, o) { const n = 10, w = mapW / n, top = o.both && (f.n >> 1) % 2; for (let i = 0; i < n; i++) if ((i + f.n) % 2 === 0) { const len = mapH * rnd(.5, .92); beams.push({ by: f, x: (i + .5) * w, y: top ? 20 : mapH - 4, a: top ? Math.PI / 2 : -Math.PI / 2, turn: 0, len, w: w * .74, warn: o.warn || 1, t: .4, d: f.dmg * .9 }) } as('ebeam').snd(220 + f.n % 4 * 70, .3, 'triangle', .05, 500); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .95 } },
  /* rings in the shape of a heart, which keep their shape as they grow */
  hearts: { w: .55, go(f, o) { const n = o.n || 38; for (let i = 0; i < n; i++) { const b = (i + (f.n % 2) * .5) / n * TAU, x = 16 * Math.sin(b) ** 3, y = -(13 * Math.cos(b) - 5 * Math.cos(2 * b) - 2 * Math.cos(3 * b) - Math.cos(4 * b)), m = Math.hypot(x, y); put(f, f.x + x * 2, f.y + y * 2, Math.atan2(y, x), (o.v || 200) * Math.max(.3, m / 17), 9, f.dmg * .7, { t: 5.5 }) } as('eheal').tune(523 + f.n % 3 * 90, 784); return f.n + 1 >= (o.k || 3) ? -1 : o.g || .9 } }
});
SCORES.first = { rest: .56, poke: .7, near: 190, phases: [
  [1, [['bars', { k: 4 }], ['hearts', { k: 3 }], ['hop', { k: 3, r: 105, n: 10 }], ['curtain', { k: 4 }], ['homing', { n: 6, k: 2 }], ['fan', { n: 9, k: 4, g: .42 }]]],
  /* faster, with somebody singing along with her */
  [.8, [['bars', { k: 6, g: .88 }], ['charge', { k: 4, v: 900, end: 10, w: .34 }], ['clones', { n: 1, t: 7, shot: 'ring', m: 10, every: 1.3 }], ['spiral', { m: 5, k: 42 }], ['stars', { n: 12, k: 3, g: .85 }], ['hearts', { k: 4, g: .8 }]], 'Sora is starting her second song!', .82, ['ring', { n: 5, v: 115 }, 2]],
  /* a bit of everybody's songs */
  [.6, [['staff', { k: 30 }], ['orbit', { n: 14, hold: 2.4 }], ['sweep', { k: 3 }], ['snake', { n: 2, k: 14 }], ['juggle', { n: 3, k: 3 }], ['lob', { n: 4, k: 3, p: 12 }], ['hop', { k: 5, r: 105, n: 12, w: .3 }]], 'Now she’s singing everybody else’s songs!', .74, ['ring', { n: 7, v: 125 }, 1.45]],
  /* the slow song: slower shots, but there are more things to keep an eye on */
  [.4, [['limelight', { t: 7 }], ['pulse', { k: 4, gaps: 3, v: 145 }], ['hands', { m: 3, turn: .5, dur: 5, with: 1 }], ['hearts', { k: 5, v: 165, g: .85 }], ['cage', { k: 3, g: 1.5 }], ['falls', { k: 4, v: 200 }]], 'This one is a slow song, but it isn’t an easy one.', .78, ['rain', { n: 1, v: 175 }, .42]],
  [.2, [['bars', { k: 8, g: .8, warn: .9, both: 1 }], ['hearts', { k: 6, g: .7, v: 215 }], ['charge', { k: 6, v: 980, end: 12, w: .25 }], ['spiral', { m: 7, k: 54, turn: .11, v: 172 }], ['clones', { n: 2, t: 8, shot: 'ring', m: 9, every: 1.35 }], ['stars', { n: 14, k: 3, g: .8 }], ['curtain', { k: 5, v: 245, g: .88 }]], 'This is her encore, so don’t let up!', .62, ['rain', { n: 1, v: 205 }, .27]]] };

const micArt = (x, y, on, n) => { shadow(x, y + 24, on ? 30 : 22); if (on) glowAt(x, y - 8, 96, '#8fc8ff', 1); line('#12182f', 11, x, y + 22, x, y - 14); line(on ? '#fff6e4' : '#7a88b0', 6, x, y + 22, x, y - 14); ell(x, y + 23, 18, 7, '#12182f'); ell(x, y - 24, 16, 18, '#12182f'); ell(x, y - 24, 12.5, 14.5, on ? '#8fc8ff' : '#5a688f'); ell(x - 4, y - 29, 4, 5, '#ffffffaa'); label(n, x, y - 50, on ? '#ffdc7e' : '#9fb0d0') };
Object.assign(SIGN, {
  /* four microphones that light up one after another */
  mics: { t: 12, line: 'Sora wants you to sing along! Touch the microphones in the order of their numbers.', go(q) { q.all = []; for (let i = 0; i < 4; i++) { let s, n = 0; do s = spotNear(150, 430, 120); while (q.all.some(o => Math.hypot(o.x - s.x, o.y - s.y) < 170) && n++ < 40); q.all.push(s) } q.i = 0; q.o = q.all[0] },
    tick(q, f) { if (!touches(q.o, 46)) return; as('sapgot').tune([523, 659, 784, 1047][q.i], [784, 988, 1175, 1568][q.i]); puff(q.o.x, q.o.y, '#8fc8ff', 16, 240); p.steam = Math.min(100, p.steam + 6); q.o = q.all[++q.i]; if (!q.o) { chip(f, .012); stagger(f, 3, 'Everybody sang along!'); hype = 1.5; return true } },
    end(q, f, late) { if (late) for (const o of q.all.slice(q.i)) { ring(o.x, o.y, 80, '#ff8f9f'); for (let i = 0; i < 12; i++) shoot({ ...f, x: o.x, y: o.y, r: 14 }, i / 12 * TAU, 165, 9, f.dmg * .6, { calm: .3 }) } },
    top(q) { q.all.forEach((o, i) => { if (i >= q.i) micArt(o.x, o.y, i === q.i, i + 1) }); if (q.o) meterArt(q.o.x, q.o.y - 6, 50, q.u, '#8fc8ff') } },
  /* a circle that moves on every beat */
  dance: { t: 12, line: 'Dance with Sora! Be inside the circle every time that it closes.', go(q) { q.b = q.m = 1.5; q.n = q.ok = 0; q.o = spotNear(90, 160, 130) },
    tick(q, f, dt) { if ((q.b -= dt) > 0) return; q.b = q.m = Math.max(1.15, 1.35 - showN() * .03); q.n++; const { x, y } = q.o; if (touches(q.o, 84)) { q.ok++; as('coin').tune(NOTES[q.n % 5]); ring(x, y, 84, '#a9e6cd'); p.steam = Math.min(100, p.steam + 6); num(p.x, p.y - 34, 'Nice!', '#a9e6cd', 1) } else { num(x, y - 20, 'Missed it', '#ff9d84', 1); for (let i = 0; i < 12; i++) shoot({ ...f, x, y, r: 10 }, i / 12 * TAU + q.n, 170, 9, f.dmg * .6) } if (q.n >= 8) { if (q.ok >= 6) { chip(f, .012); stagger(f, 3, 'What a dance!'); hype = 1.5 } return true } q.o = spotNear(100, 205, 130) },
    floor(q) { const { x, y } = q.o, u = q.b / q.m; g.globalAlpha = .4; ell(x, y, 84, 84, '#8fc8ff'); g.globalAlpha = 1; g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 84, 0, TAU); g.stroke(); g.strokeStyle = '#ffdc7e'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 84 + u * 74, 0, TAU); g.stroke(); g.fillStyle = '#ffdc7e'; star5(g, x, y, 22) }, top(q) { label(`${q.ok} of ${q.n}`, q.o.x, q.o.y - 96, '#fff6e4') } }
});
/* her own tricks and other people's, in turns */
const soraSign = f => { const n = f.sg = (f.sg ?? -1) + 1; if (n % 2) return pick(SORA_KNOWS); return (n / 2 | 0) % 2 ? 'dance' : 'mics' };
