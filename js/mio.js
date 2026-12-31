/* Penlight Knights: Ookami Mio. She can't really be beaten. You only have to stay alive until “Howling” is over.
   The fight is in mio-chart.js and mio-dance.js. This file plays it: it follows the song, checks what touches you and draws everything.
   You find her in the middle of the Sun (sun.js), and she only turns up in the practice stage once you've beaten her. */
SONGS['howling'] = ['Howling', 'Ookami Mio', SONG_P, 175]; SONG_OF.mio = 'howling';
Object.assign(FOES, { mio: { n: 'Ookami Mio, the Howling Wolf', r: 46, spd: 0, xp: 0, coin: 0, boss: 1, at: 27, hard: 1, secret: 1, d: 'Nobody has ever beaten her. The best that anybody can hope for is to still be standing when the song is over.' } });
SIDE.mio = { n: 'The Howling Moon', lv: 5 }; EXTRA_FIGHTS.mio = 'Survive until the song ends'; HIDDEN_FIGHTS.add('mio'); const MIO_HP = 5e8;
/* how much of your health one hit takes. Guard only counts for half, because this fight is about not getting hit */
const MIO_HIT = .45, MIO_HOWL = .6;
let MF = null, mioFrom = 0;
const beatAt = s => (s - SONG_P) / SONG_B, secAt = b => SONG_P + b * SONG_B, mmss = s => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

/* ---------- starting, keeping time and ending ---------- */
BOSS.mio = () => { };
function mioStart(f) {
  [mapW, mapH] = [MW, MH]; rocks = []; patches = []; pots = []; chest = poi = null; clouds = []; zones = []; beams = []; wind = null; /* room for the song's bar under the stage, on small screens too */ stage.fit = { x: -175, y: -24, w: MW + 350, h: (MH + 34) * H / Math.max(200, H - 64) }; stage.zoom = undefined; stage.lime = null; f.max = f.hp = MIO_HP;
  const c = CARDS_OF[mioFrom] || CARDS_OF[0], b0 = mioFrom ? c.b : 0; MF = { f, from: b0, b: mioFrom ? b0 - 6 : beatAt(0), wait: 0, own: 0, n: 0, hits: 0, slid: 0, card: -1, cue: 0, L: EV.filter(e => !mioFrom || (e.b ?? e.live ?? e.t0) >= b0 - .01), flash: 0, fade: 0 }; p.x = MX; p.y = 560; cam.x = MX; cam.y = stage.fit.y + stage.fit.h / 2; [f.x, f.y] = mioAt(Math.max(0, b0));
  if (ac && SET.music > 0 && !isBad('howling')) startSong('howling', Math.max(0, secAt(MF.b)), .05); else MF.own = 1;
  toasts = []; say('You can’t beat Mio. Stay alive until the song is over!', 3.4); say('Slide when the gold ring closes in on you.', 3.2); document.body.classList.add('mio')
}
/* the song decides what time it is. If there isn't any sound, the fight keeps time by itself */
function mioClock(dt) {
  if (MF.own) { MF.b += dt / SONG_B; return true } const now = heard(); if (now === null) { if ((MF.wait += dt) > 6 && MF.n < 5) MF.own = 1; return false } MF.wait = 0; MF.n++; const b = beatAt(now), d = b - MF.b - dt / SONG_B;
  /* small differences are smoothed out, and big ones (after a pause, or when the song had to load) are followed at once */ MF.b = MF.n < 3 || Math.abs(d) > .35 ? b : MF.b + dt / SONG_B + d * .12; return true
}
function mioTick(dt) {
  const f = boss; if (f?.kind !== 'mio') { if (MF && !MF.done) mioStop(); return } if (!MF || MF.f !== f) mioStart(f); if (MF.done) return;
  /* nothing can move her or slow her down */ Object.assign(f, { stun: 0, slow: 0, ice: 0, ch: 0, stone: 0, tof: 0, kx: 0, ky: 0, daze: 0, st: 'rest', t: 9, z: 0, held: null }); if (!mioClock(dt)) return; const b = MF.b, [x, y] = mioAt(Math.max(MF.from, b)); f.x = x; f.y = y; f.face = 1;
  for (let i = CARDS_OF.length - 1; i >= 0; i--) if (CARDS_OF[i].b <= b + .01) { if (MF.card !== i) { MF.card = i; MF.cardT = T } break }
  while (MF.cue < CUES.length && CUES[MF.cue] < b) { if (b - CUES[MF.cue] < 1) { bump(5); MF.flash = 1 } MF.cue++ } MF.flash = Math.max(0, MF.flash - dt * 3);
  if (b >= MIO_END) { MF.done = 1; mioWin(f); return }
  if (p.hp <= 0) return; faceAt?.(); const hx = p.x + p.hx, hy = p.y + p.hy, R = FACE_R - .5;
  for (const e of MF.L) { if (e.t0 > b) break; if (e.t1 < b) continue; let hit = 0;
    if (e.dots) { if (b >= e.live && b <= e.dies) { const L = MF.memo?.e === e && MF.memo.b === b ? MF.memo.L : e.dots(b); e.now = L; for (let k = 0; k < L.length; k += 3) if ((L[k] - hx) ** 2 + (L[k + 1] - hy) ** 2 < (L[k + 2] + R) ** 2) { hit = 1; break } } }
    else if (e.kind === 'strike') hit = b >= e.b && b < e.b + e.on && e.test(b, hx, hy, R); else hit = e.test(b, hx, hy, R);
    if (hit) { const had = p.hp, gd = Math.min(78, S.guard) / 100, d = S.hp * (e.all || e.howl ? MIO_HOWL : MIO_HIT) * (1 - gd / 2) / (1 - gd); MF.last = b; ouch(d, Math.atan2(hy - f.y, hx - f.x), f, 'shot'); if (p.hp < had) { MF.hits++; p.vx = p.vy = 0 } break } }
}
function mioWin(f) { toasts = []; MF.end = T; bump(10); for (let i = 0; i < 6; i++) after(i * .25, () => { puff(rnd(80, MW - 80), rnd(80, MH - 80), ['#ffd257', '#ff8fb0', '#8fd6ee'][i % 3], 30, 320, 8) }); after(1.6, () => { if (boss === f) kill(f, 'song') }) }
function mioStop() { MF = null; document.body.classList.remove('mio') }
const bossExtrasMio = bossExtras; bossExtras = function (dt) { bossExtrasMio(dt); if (mode === 'play') mioTick(dt) };
const wipeMio = wipe; wipe = function () { mioStop(); wipeMio() };
/* a hit doesn't freeze the picture here, because the song doesn't stop either */
const updMio = update; update = function (dt) { if (MF && !MF.done) stop = 0; updMio(dt); if (MF && !MF.done) stop = 0 };
/* the song waits whenever the fight does */
const musicMio = music; music = function (dt) { if (MF && !MF.done && boss?.kind === 'mio' && p.hp > 0 && (mode !== 'play' || ready > 0)) { if (track && !track.el.paused) track.el.pause(); return } musicMio(dt) };
const songNowMio = songNow; songNow = function () { if (p?.side === 'mio' && (mode === 'play' || mode === 'menu') && (!boss && !stage.done || boss && !MF)) return 'quiet'; if (MF?.done) return 'howling'; return songNowMio() };

/* ---------- practice ---------- */
const setMio = practiceSet; practiceSet = function (k, s) {
  setMio(k, s); if (k !== 'mio') return; const box = $('box'), st = box.querySelector('.steep'); if (st) st.innerHTML = '<span>This fight is exactly the same every time, whichever show you choose.</span>'; const row = document.createElement('div'); row.innerHTML = `<h3>Start from</h3><div class="miopick">${CARDS_OF.map((c, i) => `<button class="quiet${i === mioFrom ? ' on' : ''}" id="mio-${i}">${i ? c.name : 'The beginning'}<small>${mmss(secAt(c.b))}</small></button>`).join('')}</div>`; box.querySelector('.row').after(row);
  CARDS_OF.forEach((c, i) => { $('mio-' + i).onclick = () => { mioFrom = i; for (const q of row.querySelectorAll('button')) q.classList.toggle('on', q.id === 'mio-' + i) } })
};
const overMio = practiceOver; practiceOver = function (won) {
  const on = trial?.k === 'mio' && inPractice(), at = MF ? secAt(MF.b) : 0, hits = MF?.hits || 0, name = CARDS_OF[MF?.card]?.name, from = mioFrom; overMio(won); if (!on) return; mioStop(); const h = $('box').querySelector('h2'), q = $('box').querySelector('p'); if (!h || !q) return; const tail = from ? ` You started from ${CARDS_OF[from].name}.` : '', got = hits ? `You got hit ${hits} time${hits === 1 ? '' : 's'}.` : 'You didn’t get hit at all!';
  if (won) { h.textContent = 'You survived the whole song!'; q.textContent = got + tail } else { h.textContent = won === null ? 'Practice stopped' : 'Mio won this time'; q.textContent = `You lasted until ${mmss(at)} of ${mmss(secAt(MIO_END))}${name ? `, during ${name}` : ''}. ${won === null ? '' : got}${tail}` }
};
document.head.insertAdjacentHTML('beforeend', '<style>.mio #vitals{width:min(188px,30vw)}.miopick{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}.miopick button{padding:8px 10px;display:flex;flex-direction:column;align-items:center;gap:1px;font-size:15px}.miopick small{opacity:.75}.miopick .on{outline:3px solid var(--butter)}.mio #chatBox,.mio #curios{display:none!important}.mio #toast{top:16%}</style>');
/* the bar at the bottom shows the song and not her health */
const hudMio = hud; hud = function () { hudMio(); if (!MF || boss?.kind !== 'mio') return; const s = secAt(Math.max(0, MF.b)); $('bossName').textContent = `Ookami Mio   ${mmss(s)} of ${mmss(secAt(MIO_END))}`; wid('bossBar', clamp(s / secAt(MIO_END), 0, 1)) };
/* the spot where you can get hit stays exactly in the middle of you, whichever way you look */
const faceMio = faceAt; faceAt = function () { const r = faceMio(); if (MF) p.hx = 0; return r };
/* chat has seen this before */
for (const k of ['t_mio', 'b_mio', 'f_mio']) LINES[k] ??= [k === 'b_mio' ? WOW : HAPPY, []];
BOSS_WHO.mio = 'mio'; T1('mio', 'Why is it so dark in these woods?', 'I can hear somebody howling.', 'Is that the moon, or is it a spotlight?', 'She said that she only wanted to read my fortune.'); B1('mio', 'Mio, that’s everybody’s mom!', 'Slide! Slide! Slide!', 'You have to feel the beat!', 'I can’t even blink.', 'AWOOOO!', 'She’s not even trying to win. She’s just dancing.', 'Somebody please check on the player.'); F1('mio', 'I knew that Mio was going to win.', 'You were off the beat.', 'One more time! You almost had it!', 'Even the cards saw that coming.');
