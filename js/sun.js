/* Penlight Knights: the Sun, where Mio lives. You can get here from the Angel Stairs instead of the Sakura Shrine.
   There are three rooms in a row and nothing to fight in any of them: a break room, a shop, and the middle of the sun. Mio only wants to talk, and the way home is open the whole time.
   If somebody insists, the fight from mio.js starts. The only thing you get for it is a penlight. */
Object.assign(ROOM, { sunroom: { n: 'The middle of the sun', calm: 1, size: [1240, 900], fit: 1 } }); GOALS.sunroom = 'Somebody is waving at you'; RULES.sunroom = {};
const onSun = () => p?.mode === 'main' && !p.prac && p.route?.[p.idx / STG | 0] === SUN, SUN_END = STG - 1, sunStep = st => st === SUN_END ? 3 : st + 1;
const makeMapSun = makeMap; makeMap = function (lv, ...a) { if (lv !== SUN) return makeMapSun(lv, ...a); const cols = Array.from({ length: STG }, () => ALL_LANES.map(() => null)), put = (c, t) => { cols[c][MID] = { t, k: t, tw: null } }; put(0, 'rest'); put(1, 'shop'); put(SUN_END, 'sunroom'); return { cols, lane: MID, sun: 1 } };
const gatesSun = nextGates; nextGates = function () {
  if (!onSun()) return gatesSun(); const st = p.idx % STG, q = st === 0 ? { k: 'shop', lane: MID, to: p.idx + 1, s: 'Shop next' } : st === 1 ? { k: 'gear', lane: MID, to: p.idx - 1 + SUN_END, s: 'The middle of the sun', more: 'It’s nice and warm in there' } : { k: 'home', s: 'Go home' }; return [{ ...q, x: mapW - 60, y: mapH / 2 }]
};
const throughSun = throughGate; throughGate = function (q) { if (q.to === undefined) return throughSun(q); sellLeft(); nearGate = null; p.side = null; p.map.lane = MID; loadStage(q.to) };
const loadSun = loadStage; loadStage = function (i) {
  loadSun(i); if (!onSun() || p.side) return; /* nothing should be in the way up here */ rocks = []; patches = []; pots = []; sprigs = []; chest = null; if (stage.type === 'sunroom') { stage.mio = { x: mapW / 2, y: mapH / 2 + 34, mood: p.mioDone ? 'cry' : 'happy', n: 0 }; toasts = []; if (p.mioDone) say('Mio is sniffling a little. The way home is open.', 3.2); else say('You made it to the middle of the sun! Somebody is waving at you.', 3.4) }
};
const mapSun = mapHud; mapHud = function () { if (!onSun()) return mapSun(); if (mapUp) { mapUp = false; $('hud').classList.remove('mapped') } };
const mapArtSun = mapArt; mapArt = function (w, h, full, fade = 1) { if (!p.map?.sun) return mapArtSun(w, h, full, fade); const now = sunStep(p.idx % STG), L = ['Break room', 'Shop', 'The sun'], bw = w / 3 * .84; g.globalAlpha = fade; L.forEach((s, i) => { const x = (i + .5) * w / 3, y = h / 2, on = i + 1 === now; if (i) line('#ffdc7e', 4, x - w / 3 + bw / 2, y, x - bw / 2, y); box(on ? '#ffdc7e' : '#4c6c78', x - bw / 2 - 2.5, y - 27, bw + 5, 54, 13); box(on ? '#3d3560' : '#12303a', x - bw / 2, y - 24.5, bw, 49, 11); g.textAlign = 'center'; g.fillStyle = '#fff6e4'; g.font = `900 ${Math.min(16, bw * .12)}px Grandstander,sans-serif`; g.fillText(on ? 'You’re here' : s, x, y + 6, bw - 8) }) };

/* ---------- talking to Mio ---------- */
const MIO_SAYS = [
  'Oh, hello! You came all the way up here! Come and stand in the sun for a while. It’s warm, isn’t it?',
  'I could see your whole run from up here. You had a really great one, and I was cheering for you the entire time.',
  'You must be tired after all of that. When you get home, please eat something warm and go to bed early, okay?',
  'You’ve done everything that you needed to do. The gate over there takes you home, and you can go whenever you’re ready. I’m really proud of you.'
], MIO_SAD = ['You really did that. I only wanted to talk...', 'You danced very well, though. I’ll be fine, so go home and get some rest. Please eat something, okay?'];
const mioPic = (k, h = 128) => `<img src="${(MIO_ART[k] || PICS7[k])[4]}" alt="" style="height:${h}px;width:auto;display:block;margin:0 auto;border-radius:16px">`;
/* some of her pictures are strips with several frames, so only the ones with a single frame are used in windows */
const mioBox = (text, buttons, pic = 'miosmile') => { mode = 'visit'; const on = { out: () => mioBye() }, row = buttons.map(([id, t, f, q]) => { on[id] = f; return `<button id="${id}"${q ? ' class="quiet"' : ''}>${t}</button>` }).join(''); dialog(`<div style="text-align:center">${mioPic(pic)}<h2 style="margin-top:12px">Ookami Mio</h2><p style="margin-top:10px;font-size:19px;line-height:1.45">${text}</p></div><div class="row" style="justify-content:center">${row}</div>`, on); sudden() };
function mioBye() { const M = stage.mio, sad = M && M.mood === 'cry' && !p.mioDone; if (M && !p.mioDone) M.mood = 'happy'; shut(); if (sad) say('Mio wipes her eyes and smiles at you again.', 2.2) }
function mioTalk() {
  const M = stage.mio; if (!M) return; if (p.mioDone) { const i = Math.min(M.n, MIO_SAD.length - 1); return mioBox(`“${MIO_SAD[i]}”`, i < MIO_SAD.length - 1 ? [['more', 'Keep listening', () => { M.n++; mioTalk() }], ['bye', 'Leave', mioBye, 1]] : [['bye', 'Say sorry and leave', mioBye]], 'miocry') }
  const i = Math.min(M.n, MIO_SAYS.length - 1); if (i < MIO_SAYS.length - 1) return mioBox(`“${MIO_SAYS[i]}”`, [['more', 'Keep talking', () => { M.n++; mioTalk() }], ['bye', 'Leave', mioBye, 1]]);
  mioBox(`“${MIO_SAYS[i]}”`, [['bye', 'Thank you, Mio', mioBye], ['fight', 'Fight Mio', () => mioSure(0), 1]])
}
const MIO_SURE = ['Are you sure you want to fight Mio?', 'Are you REALLY sure you want to fight Mio?', 'Are you ABSOLUTELY sure you want to bully the poor old faqing cute wolf hag Miomama?'];
function mioSure(i) { const last = i === MIO_SURE.length - 1; if (last) { stage.mio.mood = 'cry'; as('hurt').snd(420, .5, 'sine', .06, 240) } mioBox(MIO_SURE[i], [['yes', 'Yes', last ? mioFight : () => mioSure(i + 1)], ['no', 'No', mioBye, 1]], last ? 'miocry' : 'miosmile') }
function mioFight() { shut(); mioFrom = 0; p.side = 'mio'; loadStage(p.idx) }
/* the action button talks to her when you're close */
const nearMio = () => mode === 'play' && stage.mio && !nearItem && !nearGate && Math.hypot(p.x - stage.mio.x, p.y - stage.mio.y) < 130;
const useSun = useThing; useThing = function () { if (nearMio()) return mioTalk(); useSun() };
const hudSun = hud; hud = function () {
  hudSun(); if (!onSun() || p.side || stage.type === 'hub') return; $('area').textContent = `The Sun ${sunStep(stage.st)} of 3`; if (stage.type !== 'sunroom') return; $('goal').textContent = 'You can go home whenever you like';
  if (nearMio()) { const t = 'Talk to Mio' + tipFor('use'); $('act').hidden = false; if ($('act').textContent !== t) $('act').textContent = t }
};

/* ---------- after the fight ---------- */
const finishSun = finishStage; finishStage = function () {
  if (p.side !== 'mio' || p.mode !== 'main' || inPractice()) return finishSun(); if (stage.done) return; stage.done = true; shots = []; zones = []; beams = []; foes = []; drops = []; gates = []; flung = flung.filter(q => q.kind !== 'mio'); as('clear').tune(523, 659, 784, 1047); checkCups(); /* if the game is closed right now, the run goes on in the sun and not in front of her again */ if (cp) { cp.p.side = null; cp.p.mioDone = 1 } save();
  after(3.4, () => { p.side = null; p.mioDone = 1; p.hp = Math.max(p.hp, S.hp * .5); loadStage(p.idx) })
};
CUPS.push({ id: 'wolf', n: 'Black and White Penlight', a: '#ffffff', b: '#c9c9d6', rim: '#17171f', bonus: 'You bullied poor Mio.', how: '???', hush: 1, ok: m => m.foes.mio > 0 });
const endSun = endScreen; endScreen = function (won, bank, rec) {
  const at = MF ? secAt(MF.b) : 0, sun = onSun(), fell = sun && p.side === 'mio' && !stage.done; endSun(won, bank, rec); if (!sun) return; const h = $('box').querySelector('h2'), q = $('box').querySelector('p'); if (!h || !q) return;
  if (fell) { h.textContent = 'Mio won this time'; q.textContent = `You lasted until ${mmss(at)} of ${mmss(secAt(MIO_END))}. You had already won this run before you picked a fight with her, so you didn’t lose anything.` }
  else if (p.mioDone || p.side === 'mio') { h.textContent = 'You survived the whole song!'; q.textContent = 'Mio says that she isn’t upset with you, but she’s still sniffling.' }
  else if (stage.type === 'sunroom') q.textContent = 'You had a lovely time in the sun. Mio waved until you were out of sight, and then she kept waving for a while.'
};
/* the Sun has a tune of its own (sun-tune.js), and nothing else plays there. It goes on while you talk, and it stops when the fight starts */
const calmSun = () => onSun() && !p.side && !['title', 'hub', 'dying'].includes(mode) && stage?.type !== 'hub' && !(mode === 'menu' && !cp);
const songNowSun = songNow; songNow = function () { return calmSun() ? 'quiet' : songNowSun() };
const musicSun = music; music = function (dt) { sunTune(calmSun() && SET.music > 0 && !document.hidden, stage?.mio?.mood === 'cry'); musicSun(dt) };
document.addEventListener('visibilitychange', () => { if (document.hidden) sunTune(false) });

T1('sun', 'It’s so warm up here!', 'Mio! Hi, Mio!', 'I didn’t know that you could stand on the sun.', 'Nobody’s fighting. This is nice.', 'I’d like to take a nap on one of those clouds.', 'She’s waving! Wave back!', 'Those sunflowers are huge.', 'Can we just stay here for a while?', 'Miosha!', 'The whole sun is her face. I love it.');
SKITS.push({ at: 'sun', l: [['Crackerjack', 'There’s a grand stretch in the evening up here.'], [1, 'It’s the sun. There isn’t an evening.'], ['Crackerjack', 'That’s what I’m saying.']] }, { at: 'sun', l: [['Kusa', 'It’s freezing.'], [1, 'We’re on the sun.'], ['Kusa', 'I brought a coat.']] }, { at: 'sun', l: [['Altearia', 'The sun is a lamp. Mio pays the electric bill.'], [1, 'That’s very kind of her.'], ['Altearia', 'And why does nobody talk about that?']] });

/* ---------- how it looks ---------- */
const puffCloud = (x, y, s, c = '#ffffff') => { ell(x, y, 46 * s, 24 * s, c); ell(x - 30 * s, y + 6 * s, 30 * s, 18 * s, c); ell(x + 32 * s, y + 5 * s, 32 * s, 19 * s, c); ell(x - 8 * s, y - 14 * s, 26 * s, 22 * s, c); ell(x + 18 * s, y - 10 * s, 22 * s, 18 * s, c) };
const sunflower = (x, y, s) => { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ell(x + Math.cos(a) * s * .72, y + Math.sin(a) * s * .72, s * .42, s * .2, i % 2 ? '#ffb52c' : '#ffcf3c', a) } ell(x, y, s * .5, s * .5, '#8a5426'); ell(x - s * .12, y - s * .14, s * .2, s * .14, '#a86c36') };
const littleSun = (x, y, s, t = 0) => { g.save(); g.translate(x, y); g.rotate(t); for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); poly('#ff9d2c', `M${-s * .3} ${-s * .8} L0 ${-s * 1.4} L${s * .3} ${-s * .8}Z`) } ell(0, 0, s, s, '#ffcf3c'); g.restore() };
SETS[SUN] = {
  out: '#8fd0f5', edge: '#ffffff', bright: 1, dim: 0,
  floor() {
    const X = mapW / 2, Y = mapH / 2, far = Math.hypot(mapW, mapH), R = Math.min(mapH * .4, 360); rect('#ffe6a3', 0, 0, mapW, mapH); for (let i = 0; i < 32; i++) if (i % 2) { g.fillStyle = '#ffd97a'; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, far, (i - .5) / 32 * TAU, (i + .5) / 32 * TAU); g.fill() }
    for (const [r, c] of [[1.62, '#ffd26644'], [1.44, '#ffc94d44'], [1.28, '#ffbe3c55']]) ell(X, Y, R * r, R * r, c); /* the sun itself: her emote, put together out of hundreds of other emotes */
    const q = R * 1.2, n = Math.ceil(q * 2), I = PICS.miosun, cut = f => { const c = document.createElement('canvas'); c.width = c.height = n; into(c.getContext('2d'), () => { g.save(); f(); g.restore(); g.globalCompositeOperation = 'destination-in'; g.imageSmoothingQuality = 'high'; if (I?.im) g.drawImage(I.im, I.ox, I.oy, I.w, I.h, 0, 0, n, n) }); return c };
    g.drawImage(cut(() => rect('#fff6d8', 0, 0, n, n)), X - q * 1.035, Y - q * 1.035, q * 2.07, q * 2.07); g.drawImage(cut(() => { g.scale(.7, .7); portrait('miosun', 0, 0, n / .7 + 10, n / .7 + 10, '#f7910f', .62) }), X - q, Y - q, q * 2, q * 2);
    roll(26, (x, y, i) => { if (Math.hypot(x - X, y - Y) > R * 1.34) sunflower(x, y, 13 + H1(i, 3) * 9) }); roll(40, (x, y, i) => { if (Math.hypot(x - X, y - Y) > R * 1.3) faint(.8, () => ell(x, y, 5, 5, '#fff6e4')) })
  },
  rim() { each(-10, mapW + 20, 62, (x, i) => { puffCloud(x, mapH - 2, .62 + (i % 3) * .1); puffCloud(x + 24, 4, .5 + (i % 2) * .1) }); each(30, mapH, 56, (y, i) => { puffCloud(0, y, .56 + (i % 2) * .1); puffCloud(mapW, y, .56 + (i % 3) * .08) }) },
  wall() { const L = g.createLinearGradient(0, -230, 0, 0); L.addColorStop(0, '#6fb9ee'); L.addColorStop(1, '#c9ecff'); g.fillStyle = L; g.fillRect(-240, -230, mapW + 480, 230); const X = mapW / 2; ['#ff8f9f', '#ffb870', '#ffe27a', '#a8e6a0', '#8fd0ff', '#c9b0f5'].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 13; g.beginPath(); g.ellipse(X, 60, 520 - i * 13, 250 - i * 13, 0, Math.PI, TAU); g.stroke() }); each(-240, mapW + 240, 150, (x, i) => puffCloud(x + hash(i, 3) * 60, -110 + hash(i, 5) * 60 - 40 * (i % 2), .8 + hash(i, 7) * .5)); each(-240, mapW + 240, 56, (x, i) => puffCloud(x, -6 - (i % 2) * 8, .85)) },
  alive() { stroke('#c98a2c', 3, `M-240 -196 ${Array.from({ length: Math.ceil(mapW / 180) + 3 }, () => 'q90 38 180 0').join(' ')}`); each(-240, mapW + 240, 60, (x, i) => { const u = ((x + 240) % 180) / 180; littleSun(x, -186 + 4 * 19 * u * (1 - u), 9, Math.sin(T * 1.5 + i) * .3) }) },
  /* clouds go by all around, where the crowd is in the other places */
  around() { const w = mapW + 900; for (let i = 0; i < 26; i++) { const side = i % 4, v = 8 + hash(i, 5) * 14, x = ((hash(i, 1) * w + T * v) % w) - 450, y = side === 0 ? mapH + 60 + hash(i, 2) * 260 : side === 1 ? hash(i, 3) * mapH : side === 2 ? mapH + 40 + hash(i, 7) * 160 : hash(i, 9) * mapH; const X = side % 2 ? (i % 8 < 4 ? -90 - hash(i, 1) * 260 : mapW + 90 + hash(i, 1) * 260) + Math.sin(T * .2 + i) * 26 : x; puffCloud(X, y, .9 + hash(i, 4) * .9, i % 3 ? '#ffffff' : '#eaf7ff') } },
  props: { lamp: { r: 20, box: [40, 40, 20], art() { sunflower(0, -10, 16) } } }, fill: ['lamp'], plan: [() => []],
  air() { const X = mapW / 2, Y = mapH / 2; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + T * .05; g.globalAlpha = .1 + Math.sin(T * .8 + i) * .04; g.fillStyle = '#fff6c8'; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, 900, a - .1, a + .1); g.fill() } drift(26, 12, -16, (x, y, i) => { g.globalAlpha = .5 + Math.sin(T * 1.6 + i) * .3; if (i % 4) ell(x, y, 3.4, 3.4, '#ffffff'); else { g.save(); g.translate(x, y); g.rotate(T + i); ell(0, 0, 6, 3, '#ffb52c'); g.restore() } }) }
};
const bodiesSun = roomBodies; roomBodies = () => {
  const M = stage.mio; if (!M || p.side) return bodiesSun(); return [[M.y + 34, () => {
    const cry = M.mood === 'cry', near = nearMio(), b = Math.sin(T * 2.2) * .02; shadow(M.x, M.y + 36, 44); g.save(); g.translate(M.x, M.y); if (cry) { g.translate(Math.sin(T * 26) * 1.1, 0); pic('miocry', 122, 40, {}); puffCloud(0, 42, .95); for (const s of [-1, 1]) { const u = (T * .9 + (s > 0 ? .5 : 0)) % 1; g.globalAlpha = 1 - u; ell(s * (30 + u * 12), -28 + u * 52, 4, 6, '#6fc8ff') } g.globalAlpha = 1 } else { squash(1 - b, 1 + b, 40); pic('mio', 172, 40, { t: T * .9 }) } g.restore();
    if (!cry) for (let i = 0; i < 2; i++) { const u = (T * .4 + i / 2) % 1; g.globalAlpha = (1 - u) * .9; pic('p_heart', 17, M.y - 92 - u * 40, { x: M.x + (i ? 46 : -46) + Math.sin(T * 2 + i) * 6, still: 1 }) } g.globalAlpha = 1;
    if (!near) label(cry ? '...' : 'Mio', M.x, M.y - (cry ? 92 : 142), '#fff6e4')
  }]]
};

/* ---------- the line on the title screen that tells you which songs you have ---------- */
const SONG_ZIPS = [['ahoy', 'excuse-bunny', 'high-tide', 'let-me-stay-here', 'lioness-pride', 'monsters-and-men', 'next-color-planet', 'po', 'reflect', 'say-my-name', 'special-survival-wanderer', 'tako-takeover'], ['dai-dai-dai', 'daydream', 'docchi-docchi', 'error', 'fleur', 'forge-my-soul', 'my-name-is-elite', 'play-dice', 'red-heart', 'shiny-smily-story', 'stellar-stellar', 'wataame-pop'], ['deep-dive', 'born-to-be-baudol', 'howling']];
let songHome = null; /* whether the music folder is right next to the game. Then there's nothing to load, and the line stays away */
function songLine() {
  const el = $('songLine'); if (!el) return; el.hidden = songHome !== false; if (el.hidden) return; const all = Object.keys(SONGS).length, n = Object.keys(songFiles).length, miss = SONG_ZIPS.map((l, i) => l.some(k => !songFiles[k]) ? i + 1 : 0).filter(Boolean);
  el.querySelector('p').textContent = `Songs loaded: ${n} of ${all}.` + (n >= all ? '' : !n ? ` The link above has the ${SONG_ZIPS.length} music zips.` : ` You still need music zip ${miss.join(' and ')}.`); $('songGo').hidden = n >= all
}
{ const a = new Audio(), seen = v => { if (songHome === null) { songHome = v; songLine() } }; a.preload = 'metadata'; a.onloadedmetadata = () => seen(true); a.onerror = () => seen(false); a.src = 'music/howling.ogg' }
const useSongsSun = useSongs; useSongs = function (l) { useSongsSun(l); songLine() };
const titleSun = toTitle; toTitle = function () { titleSun(); songLine() };
const setSun = settings; settings = function (back) { setSun(back && (() => { back(); songLine() })) };
$('songGo').onclick = () => { $('titleSet').click(); setTimeout(() => $('songAdd')?.scrollIntoView({ block: 'center' }), 0) };
document.head.insertAdjacentHTML('beforeend', '<style>#songLine{margin-top:7px;display:flex;gap:6px 12px;align-items:center;justify-content:space-between}#songLine[hidden]{display:none}#title #songLine p{margin:0;font-size:14px}#songLine button{flex:none;min-height:36px;padding:3px 13px;font-size:14px}</style>');
