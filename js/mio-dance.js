/* Penlight Knights: the choreography. Every tarot card is one part of the song.
   tests: node mio/solve.js proves that a player with the slowest walk and one slide can get through all of it without being touched. */
{
  let b;
  /* 0. The Fool. She lands on the first chord, and her howls roll out over the stage */
  card(0, 0, 'The Fool', '#5b6fd0'); mio(0, MX, 210);
  for (b = 8; b <= 24; b += 4) howlRing(b, MX, 210, 80, 300);
  moons(6, 25, { s: 136, r: 17, step: 34, dirs: [DO], look: 'leaf', x0: 20 });
  mDots(25, 32, b => { const L = [], u = (b - 25) / 7, R = lerp(640, 70, u * u * (3 - 2 * u)); for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI + (k ? -1 : 1) * b * .05 + k * .17; L.push(MX + Math.cos(a) * (R + k * 90), 210 + Math.sin(a) * (R + k * 90), 14) } return L }, 'orb', { warn: 2.5 });
  howl(32);

  /* 1. The Chariot. One stripe over on every beat */
  card(32, 7, 'The Chariot', '#d08a3c'); mio(32, MX, 120, 2);
  rows(35, 57, { s: 190, h: 140, r: 13, v: 34, look: 'leaf' });
  for (b = 33; b < 40; b++) mStripes(b, 0, 70, b & 1);
  for (b = 40; b < 48; b++) { mStripes(b, 0, 66, b & 1); if (b & 1) mStripes(b + .5, PI / 2, 66, (b >> 1) & 1, { warn: 1.25 }) }
  for (let k = 0; k < 2; k++) { mio(48 + k * 4, k ? 100 : MW - 100, 560 - k * 330, 1.2); rects(51 + k * 4, [[0, 440 - k * 330, MW, 240]], { look: 'claw', warn: 3 }) }
  for (b = 48; b < 58; b++) if (b !== 51 && b !== 55) mStripes(b, b % 4 < 2 ? PI / 4 : -PI / 4, 74, b & 1);

  /* 2. The Hermit. The lights go out, and there's only her lantern */
  card(58, 9, 'The Hermit', '#4a5a8a'); mio(58, MX, MY, 3);
  { const at = b => { const t = (b - 60); return [MX + 330 * Math.sin(t * .118), MY + 30 + 205 * Math.sin(t * .177 + .5)] }; lantern(60, 92, 2, at, b => b < 76 ? 104 : lerp(96, 72, (b - 76) / 16));
    mDots(62, 91, b => { const L = []; for (let a = 0; a < 3; a++) for (let k = 0; k < 13; k++) { const R = 70 + k * 58, g = a * 2 * PI / 3 + k * .34 + (b - 62) * -.055; L.push(MX + Math.cos(g) * R, MY + Math.sin(g) * R, 15) } return L }, 'eye') }

  /* 3. The Magician. A table of cards, and all but a few of them are bad news */
  card(92, 1, 'The Magician', '#a04a9a'); mio(92, MX, 105, 2);
  rows(95, 125, { s: 170, h: 130, r: 14, v: 38, look: 'orb' }); rows(142, 156, { s: 230, h: 160, r: 14, v: 40, look: 'star' }); rows(126.5, 139, { s: 150, h: 120, r: 13, v: 40, look: 'orb', up: 1 });
  { const P = [[3, 4], [4, 4], [4, 3], [5, 3], [5, 4], [4, 4], [4, 3], [3, 3], [2, 3], [2, 4], [3, 4], [3, 3], [3, 2], [4, 2], [4, 3], [5, 3]], w = 140, h = 130;
    P.forEach(([x, y], i) => { const bb = 94 + i * 2, S = [[x, y]]; for (let k = 0; S.length < (i < 8 ? 7 : 4) && k < 60; k++) { const c = [mrnd(i, k) * 8 | 0, mrnd(i + 50, k) * 6 | 0]; if (!S.some(q => q[0] === c[0] && q[1] === c[1])) S.push(c) } allBut(bb, S.map(([x, y]) => [x * w, y * h, w, h]), { look: 'card', warn: 2.6 }) });
    [[760, 470], [700, 540], [610, 500]].forEach(([x, y], i) => mWeb(126 + i * 2, webFor(300 + i, 15, x, y, 44)));
    howl(132, { warn: 2 }); [[540, 540], [600, 480], [560, 430]].forEach(([x, y], i) => mWeb(134 + i * 2, webFor(310 + i, 17, x, y, 42))) }
  howl(140);

  /* 4. The Wheel of Fortune. It turns, and then it turns back */
  card(140, 10, 'Wheel of Fortune', '#d0a83c'); mio(140, MX, MY, 1.5);
  { const tri = b => { const q = ((b - 142) % 8 + 8) % 8; return .34 * (q < 4 ? q : 8 - q) }; wheel(142, 156, MX, MY, 9, b => tri(b) + .2, { r0: 64 });
    for (let k = 0; k < 7; k++) { const bb = 141 + k * 2, g = []; for (let i = 0; i < 9; i++) g.push([i * 2 * PI / 9 + tri(bb + 1.4) + .2 + PI / 9 + (k & 1 ? .1 : -.1), .2]); ringOut(bb, MX, MY, 105, { gaps: g, r0: 60, w: 26 }) } }
  howl(160);

  /* the chorus. It comes back three times, and it gets worse every time */
  const chorus = (c, hard) => {
    /* the moons walk around a square, and a howl goes off in the middle of it */
    mio(c, MX, 95, 1.5); const box = [RI, RI, DO, DO, LE, LE, UP, UP]; moons(c + 1, c + 16, { s: 121, r: hard ? 37 : 33, step: hard ? 53 : 49, dirs: hard ? [RI, DO, RI, DO, LE, UP, LE, UP] : box, x0: 60, y0: 40 });
    for (const k of hard ? [4, 8, 12] : [8]) howlRing(c + k, MX, 95, 150, 360, { far: 900 }); howl(c + 16);
    /* spinning howls with one way through */
    mio(c + 16, MX, MY, 1.5); for (let k = 0; k < 13; k++) { const s = k < 7 ? k : 14 - k, a = PI / 2 + s * .2; ringOut(c + 16.5 + k, MX, MY, 96, { gaps: hard ? [[a, .3]] : [[a, .36], [a + PI, .36]], r0: 50, w: 24, far: 820 }) }
    if (hard) for (let k = 18; k < 31; k += 4) CUES.length;
    howl(c + 32);
    /* the square again, the other way around, and faster on its feet */
    mio(c + 32, MX, 95, 1.5); moons(c + 33, c + 48, { s: 121, r: hard ? 36 : 32, step: 50, dirs: hard ? [LE, LE, DO, RI, RI, RI, UP, LE] : [LE, DO, LE, DO, RI, UP, RI, UP], x0: 40, y0: 90, look: 'paw' });
    if (hard) for (let k = 35; k < 47; k += 2) mStripes(c + k, 0, 121, (k >> 1) & 1, { warn: 1.8, off: 30 }); howl(c + 40); howl(c + 48);
    /* her teeth */
    const J = hard ? [420, 470, 520, 460, 390, 340, 400] : [430, 490, 540, 480, 410, 350, 410]; J.forEach((y, i) => { jaws(c + 50 + i * 2, y, hard ? 42 : 48); mWeb(c + 51 + i * 2, webFor(500 + i + (hard ? 40 : 0), hard ? 13 : 10, MX + [0, 50, 90, 40, -20, -70, -20][i], (y + (J[i + 1] ?? y)) / 2, 46), { warn: 1.4 }) });
    howl(c + 64)
  };

  /* 5. The Moon */
  card(160, 18, 'The Moon', '#7a8ae0'); chorus(160, false);
  howl(228); 

  /* 6. Strength. Claw marks on every beat of the riff */
  card(232, 8, 'Strength', '#c8483c'); howl(232); mio(232, MX, 110, 1.5);
  for (b = 233; b < 244; b++) mStripes(b, (b >> 1) & 1 ? PI / 4 : -PI / 4, 68, b & 1, { look: 'claw' });
  for (b = 244; b < 256; b++) { mStripes(b, PI / 4, 68, b & 1, { look: 'claw', warn: 1.25 }); if (b & 1) mStripes(b + .5, -PI / 4, 68, (b >> 1) & 1, { look: 'claw', warn: 1.25 }) }

  /* 7. The Star. A slow one */
  card(256, 17, 'The Star', '#5ab0c8'); mio(256, MX, MY, 3);
  mDots(262, 288, b => { const L = [], q = b - 262; for (let a = 0; a < 4; a++) for (let k = 0; k < 7; k++) { const R = 120 + k * 92, g = a * PI / 2 + .6 - .16 * q - k * .3; L.push(MX + Math.cos(g) * R, MY + Math.sin(g) * R, 17) } return L }, 'orb', { warn: 3 });
  mDots(259, 288, b => { const L = [], q = b - 259, br = 1 + .07 * Math.sin(q * PI / 4); for (let a = 0; a < 5; a++) for (let k = 0; k < 14; k++) { const R = (74 + k * 48) * br, g = a * 2 * PI / 5 + .21 * q + Math.sin(k * .55 + q * .12) * .28; L.push(MX + Math.cos(g) * R, MY + Math.sin(g) * R, k % 4 === 2 ? 20 : 13) } return L }, 'star', { warn: 3 });
  for (b = 264; b < 288; b += 2) { const L = []; for (let a = 0; a < 5; a++) { const g = a * 2 * PI / 5 + .21 * (b - 259) + PI / 5 + ((b >> 1) & 1 ? .3 : -.3); L.push([MX + Math.cos(g) * 20, MY + Math.sin(g) * 20, g, 44]) } strike(b, { rays: L, warn: 1.9, test: (x, y, r) => L.some(([X, Y, a, w]) => { const u = (x - X) * Math.cos(a) + (y - Y) * Math.sin(a); return u > 0 && Math.abs((y - Y) * Math.cos(a) - (x - X) * Math.sin(a)) < w / 2 + r }) }) }

  /* 8. Justice. Three quarters of the stage at a time */
  card(288, 11, 'Justice', '#c8b05a'); mio(288, MX, 100, 2);
  rows(292, 323, { s: 176, h: 130, r: 15, v: 40, look: 'feather' });
  { const mid = b => [MX + 150 * Math.sin((b - 290) * .2), 430 + 90 * Math.sin((b - 290) * .13)], O = [0, 1, 3, 2]; const quad = (b, q, o) => { const [x, y] = mid(b); allBut(b, [[q & 1 ? x : -50, q & 2 ? y : -50, q & 1 ? MW : x + 50, q & 2 ? MH : y + 50]], { warn: 1.4, look: 'plain', ...o }) };
    for (b = 290; b < 306; b++) quad(b, O[(b - 290) % 4]); for (b = 306; b < 323; b++) quad(b, O[(400 - b) % 4]);
    for (b = 307; b < 322; b += 2) { const [x, y] = mid(b + .5); mStripes(b + .5, PI / 2, 150, 0, { warn: 1.2, off: y - MY + ((b >> 1) & 1 ? 30 : -180) }) } }
  howl(328); [[600, 440], [560, 500]].forEach(([x, y], i) => mWeb(330 + i * 1.5, webFor(700 + i, 18, x, y, 44))); howl(336);

  /* 9. The Tower. Lightning runs from one side to the other */
  card(336, 16, 'The Tower', '#8a6ad8'); mio(336, MX, MY - 200, 1.5);
  rows(339, 352, { s: 150, h: 132, r: 18, v: 66, look: 'orb', up: 1, y0: 70 });
  mWave(338, 0, { gap: .19, cue: 339.5 }); mWave(342, 1, { gap: .19, cue: 343.5 }); mWave(346, 0, { gap: .19, cue: 347.5 }); mWave(349.2, 3, { gap: .17, n: 12, cue: 350 });
  for (b = 338; b < 350; b++) if (b % 4 < 2) mStripes(b, PI / 2, 78, b & 1, { look: 'bolt' });
  howl(353); howl(356);

  /* 10. The Moon, upside down */
  card(356, 18, 'The Moon, Reversed', '#c04a7a'); chorus(356, true);
  for (b = 424; b <= 428; b += 4) howl(b);

  /* 11. The Hanged Man. Everything swings on its threads */
  card(428, 12, 'The Hanged Man', '#4aa08a'); mio(428, MX, 95, 1.5);
  { const sway = b => 42 * Math.sin((b - 430) * PI / 2); EV.push({ kind: 'threads', t0: 428, t1: 446.4, live: 430, dies: 446, s: 112, w: 16, sway, x0: 56, test(b, x, y, r) { if (b < 430 || b > 446) return false; let u = (x - sway(b) - 56) % 112; if (u < 0) u += 112; u = Math.min(u, 112 - u); return u < 8 + r } });
    mDots(431, 446, b => { const L = [], o = sway(b); for (let i = -1; i < 11; i++) for (let j = 0; j < 4; j++) { const y = ((j * 230 + (i & 1 ? 115 : 0) + (b - 431) * (i & 1 ? 54 : -54)) % 920 + 920) % 920 - 70; L.push(56 + i * 112 + o + 56 + (j & 1 ? 22 : -22), y, 21) } return L }, 'paw') }
  howl(440); howl(448);

  /* 12. The Devil. A web of beams that only just has room for you */
  card(448, 15, 'The Devil', '#d0303c'); mio(448, MX, MY, 1.5);
  wheel(451, 481, MX, MY, 5, b => .4 + (b - 451) * .14, { r0: 70, w: 18 });
  { const P = [[560, 560], [640, 540], [700, 480], [760, 420], [700, 350], [620, 300], [540, 260], [450, 290], [370, 340], [330, 420], [380, 500], [460, 540], [540, 580], [620, 560], [690, 500], [640, 430]]; P.forEach(([x, y], i) => mWeb(450 + i * 2, webFor(800 + i, 24, x, y, i < 8 ? 34 : 29), { warn: 1.6 }));
    for (let i = 0; i < 7; i++) { const [x, y] = P[1 + i * 2]; const L = []; for (let k = 0; L.length < 9 && k < 90; k++) { const X = mrnd(900 + i, k) * MW, Y = mrnd(950 + i, k) * MH; if (Math.hypot(X - x, Y - y) > 190 && L.every(q => Math.hypot(q[0] - X, q[1] - Y) > 200)) L.push([X, Y, 112]) } discs(453 + i * 4, L, { look: 'paw', warn: 2 }) }
    howl(482); const Q = [[600, 470], [560, 490], [520, 470], [500, 430], [520, 390], [560, 370], [600, 390], [620, 430], [600, 470], [560, 490], [520, 470], [510, 430], [540, 400], [570, 420]]; Q.forEach(([x, y], i) => mWeb(484 + i, webFor(830 + i, 20, x, y, 32, 18), { warn: 1.3 })) }
  howl(500);

  /* 13. Death. Two gears and a scythe */
  card(500, 13, 'Death', '#8a8a9a'); mio(500, MX, 95, 1.5);
  rows(504, 534, { s: 200, h: 150, r: 14, v: 42, look: 'feather' });
  wheel(502, 534, 270, 400, 5, b => (b - 502) * .25, { r0: 40, len: 285 }); wheel(502, 534, 850, 400, 5, b => PI - (b - 502) * .25, { r0: 40, len: 285 });
  wheel(504, 534, MX, 400, 1, b => -PI / 2 + (b - 504) * .45, { r0: 0, len: 800, w: 34, look: 'scythe' }); wheel(504, 534, MX, 400, 1, b => PI / 2 + (b - 504) * .45, { r0: 0, len: 800, w: 34, look: 'scythe' });
  for (b = 506; b < 534; b += 4) jaws(b, 400 + 70 * Math.sin(b), 150, { warn: 2.5 });

  /* 14. Judgement. Four footsteps that the whole stage can feel */
  card(536, 20, 'Judgement', '#e0d8c0'); howl(536); mio(536, MX, 150, 1); rows(538, 553, { s: 160, h: 122, r: 17, v: 54, look: 'feather' });
  [[280, 300], [840, 300], [560, 620], [560, 200]].forEach(([x, y], i) => { const bb = 537 + i * 4; discs(bb, [[x, y, 250]], { look: 'paw', warn: i ? 3 : 1, on: .5 }); howlRing(bb + 3, x, y, 170, 420, { w: 38 }) });
  moons(554, 566, { s: 128, r: 21, step: 42, dirs: [DO, DO, RI, DO, DO, LE], look: 'feather', x0: 30 }); for (let k = 0; k < 5; k++) ringOut(554 + k * 2, MX, 150, 90, { gaps: [[PI / 2 + (k & 1 ? .24 : -.24), .3]], w: 22, far: 900 });
  howl(568);

  /* 15. The World. All of it again, eight beats at a time */
  card(568, 21, 'The World', '#ffd257'); mio(568, MX, 95, 1);
  for (b = 569; b < 576; b++) { mStripes(b, 0, 70, b & 1, { warn: 1.2 }); if (b < 575.5) mStripes(b + .5, PI / 2, 70, (b >> 1) & 1, { warn: 1.2 }) } howl(576);
  moons(577, 584, { s: 121, r: 37, step: 53, dirs: [RI, UP, RI, UP, LE, DO, LE, DO], x0: 60, y0: 30 }); howlRing(580, MX, 95, 160, 360, { far: 700 }); howl(584);
  mio(584, MX, MY, 1); for (let k = 0; k < 5; k++) ringOut(584.5 + k, MX, MY, 98, { gaps: [[-PI / 2 - k * .2, .3]], r0: 50, w: 24, far: 800 }); wheel(587, 592, MX, MY, 7, b => -PI / 2 + PI / 7 - (b - 587) * .2, { r0: 60, w: 18 }); howl(592);
  mio(592, MX, 95, 1); for (b = 593; b < 599.5; b += .75) { const q = [0, 1, 3, 2][Math.round((b - 593) / .75) % 4], x = 560 + (b - 593) * 3, y = 430; allBut(b, [[q & 1 ? x - 14 : -50, q & 2 ? y - 14 : -50, MW, MH].map((v, i) => i < 2 ? v : (i === 2 ? q & 1 : q & 2) ? v : (i === 2 ? x : y) + 64)], { warn: 1.3, on: .15 }) } howl(600);
  for (b = 601; b < 608; b++) { mStripes(b, PI / 4, 70, b & 1, { look: 'claw', warn: 1.2 }); if (b < 607) mStripes(b + .5, -PI / 4, 70, (b >> 1) & 1, { look: 'claw', warn: 1.2 }) } howl(608);
  mWave(609.4, 0, { gap: .19, cue: 611 }); mWave(612.6, 1, { gap: .19, cue: 614.2 }); for (b = 609; b < 616; b++) mStripes(b, PI / 2, 80, b & 1, { look: 'bolt' }); howl(617);
  [430, 470, 420].forEach((y, i) => { jaws(619 + i * 2, y, 42); mWeb(620 + i * 2, webFor(1000 + i, 15, 560 + i * 25, y + 5, 42), { warn: 1.3 }) }); howl(625);
  mio(625, MX, MY, 1); [[560, 480], [595, 470], [620, 440], [610, 400], [580, 380], [545, 390]].forEach(([x, y], i) => mWeb(626.5 + i, webFor(1100 + i, 19, x, y, 37, 18), { warn: 1.3 })); howl(633);
  mio(633, MX, 95, 1); moons(634, 641, { s: 121, r: 37, step: 53, dirs: [DO, RI, UP, LE], x0: 60, y0: 60, look: 'paw' }); howl(637); howl(641); howl(644.5, { last: 1 });

  /* 16. The song fades out */
  card(645, 19, 'The Sun', '#ffb35c'); mio(645, MX, MY, 2);
  mDots(648, 658, b => { const L = []; for (let a = 0; a < 6; a++) for (let k = 0; k < 13; k++) { const R = 80 + k * 52, g = a * PI / 3 + k * .2 + (b - 648) * .16; L.push(MX + Math.cos(g) * R, MY + Math.sin(g) * R, 15) } return L }, 'feather', { warn: 2.5 });
  howlRing(657, MX, MY, 90, 260, { far: 800, last: 1 })
}
EV.sort((a, b) => a.t0 - b.t0); CUES.sort((a, b) => a - b);
