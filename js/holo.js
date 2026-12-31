/* Penlight Knights: the hololive cast laid over the original game. Emotes come from sprites.js; everything else here is names, words and drawings.
   Loaded after the rest of the game and before ui.js. */

/* ---------- emotes ---------- */
const PICS = {}; let picsLeft = 2; const TILE_IMG = new Image(), bigSheet = new Image();
const picReady = () => { picsLeft--; if (typeof boxes !== 'undefined') for (const b in boxes) delete boxes[b]; if (!picsLeft && typeof ground !== 'undefined' && ground) paintGround() };
for (const [k, [w, h, n, ms, src]] of Object.entries(SHEETS)) {
  const q = PICS[k] = { w, h, n, s: ms / 1000, im: null, hot: null, ox: 0, oy: 0 }; if (typeof src !== 'string') { q.ox = src[1]; q.oy = src[2]; q.big = 1; continue }
  const im = new Image(); picsLeft++; im.onerror = picReady;
  im.onload = () => {
    /* a red-tinted copy is made once, for foes that are about to attack */
    if (FOES[k] || k === 'miko') { const c = document.createElement('canvas'); c.width = w * n; c.height = h; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,40,50,.42)'; x.fillRect(0, 0, w * n, h); q.hot = c } q.im = im; picReady()
  }; im.src = src;
}
bigSheet.onload = () => { for (const k in PICS) if (PICS[k].big) PICS[k].im = bigSheet; picReady() }; bigSheet.onerror = picReady; bigSheet.src = BIG_SHEET; TILE_IMG.onload = TILE_IMG.onerror = picReady; TILE_IMG.src = TILES.src;
/* draws an emote H tall with its feet at `foot` */
function pic(k, H, foot, o = {}) {
  const q = PICS[k]; if (!q?.im) { ell(o.x || 0, foot - H / 2, H * .3, H * .4, '#ffffff55'); return }
  const i = o.still ?? Math.floor((o.t || 0) / (o.pace || q.s)) % q.n, W = H * q.w / q.h; g.imageSmoothingQuality = 'high'; g.drawImage(o.hot && q.hot || q.im, q.ox + ((i % q.n) + q.n) % q.n * q.w, q.oy, q.w, q.h, (o.x || 0) - W / 2, foot - H, W, H);
}
/* squash and stretch around the feet */
const squash = (x, y, foot) => { g.translate(0, foot); g.scale(x, y); g.translate(0, -foot) };
const spinAt = (a, y) => { g.translate(0, y); g.rotate(a); g.translate(0, -y) };

/* ---------- foes ----------
   Every ordinary foe shakes and turns red before it attacks. */
const foeArt = (k, H, extra) => f => {
  const r = FOES[f.kind]?.r || 20, foot = r * .95, wind = f.st === 'wind' || f.st === 'aim', b = Math.sin(f.ph * 5) * .035; g.save();
  if (extra && extra(f, foot, H) === false) { g.restore(); return }
  if (wind) g.translate(Math.sin(f.ph * 55) * 1.8, 0); if (f.st === 'rest') spinAt(Math.sin(f.ph * 6) * .14, foot); squash(1 - b, 1 + b, foot); pic(k, H, foot, { t: f.ph, hot: wind && Math.sin(f.ph * 28) > -.4 }); g.restore();
};
const hop = f => g.translate(0, -Math.abs(Math.sin(f.ph * 7)) * 5);
Object.assign(SPRITE, {
  cube: foeArt('cube', 52, (f, foot) => { if (f.st === 'wind') squash(1.25, .68, foot); else hop(f) }),
  ant: foeArt('ant', 36, hop), lemon: foeArt('lemon', 52), bag: foeArt('bag', 54, f => { g.translate(0, Math.sin(f.ph * 4) * 3) }), pepper: foeArt('pepper', 58),
  berry: foeArt('berry', 46, (f, foot) => { if (f.st === 'wind') { const k = 1 + (.7 - Math.max(0, f.t)) * .6; squash(k, k, foot) } else hop(f) }),
  puff: foeArt('puff', 46, f => { g.translate(0, Math.sin(f.ph * 5) * 3) }), tin: foeArt('tin', 54),
  whisk: foeArt('whisk', 56, f => { if (f.st === 'go') { g.scale(Math.cos(f.ph * 26), 1) } }), skip: foeArt('skip', 50), bean: foeArt('bean', 48, hop), mug: foeArt('mug', 52),
  bubble: f => { const y = Math.sin(f.ph * 3) * 5 - 6, a = g.globalAlpha; g.save(); g.translate(0, y); pic('bubble', 32, 15, { t: f.ph, hot: f.st === 'wind' }); g.globalAlpha = a * .38; ell(0, 0, 23, 23, '#8fd6ee'); g.globalAlpha = a; g.strokeStyle = '#e6fbff'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 23, 0, TAU); g.stroke(); ell(-9, -11, 4.5, 3, '#fff', -.6); g.restore() },
  wick: foeArt('wick', 48), cork: foeArt('cork', 56, f => { if (f.st === 'go') spinAt(f.ph * 14, -8) }),
  shade: f => { const a = g.globalAlpha; g.globalAlpha = a * (f.st === 'chase' ? .18 : 1); foeArt('shade', 54)(f); g.globalAlpha = a },
  snap: foeArt('snap', 60), drip: foeArt('drip', 56), cog: f => { g.save(); g.rotate(f.ph * 6); pic('cog', 48, 24); g.restore() },
  jackbox: foeArt('jackbox', 50, (f, foot) => { if (f.st === 'go' || f.st === 'rest') { g.translate(0, -12 * Math.abs(Math.sin(f.ph * 6))) } else squash(1.1, .62, foot) }),
  plane: f => { g.save(); g.rotate(Math.sin(f.ph * 5) * .15); pic('plane', 38, 19); g.restore() },
  gust: foeArt('gust', 52, f => { g.translate(0, Math.sin(f.ph * 4) * 3); if (f.st === 'go') for (let i = 0; i < 3; i++) stroke('#ffffffbb', 3, `M${26 + (T * 90 + i * 14) % 40} ${-6 + i * 8} q8 -5 16 0`) }),
  halo: foeArt('halo', 54, f => { g.translate(0, Math.sin(f.ph * 3) * 3) }), plume: foeArt('plume', 32, f => { g.translate(0, -8 + Math.sin(f.ph * 6) * 4) }), chime: foeArt('chime', 48, hop), mochi: foeArt('mochi', 58), harp: foeArt('harp', 66),
  /* a stream that never finishes loading: foes climb out of it until it is broken */
  tap: f => { box('#2a2f45', -30, -30, 60, 44, 7); box('#0f1320', -25, -25, 50, 34, 4); box('#2a2f45', -5, 13, 10, 8, 1); ell(0, 23, 18, 5, '#2a2f45'); pic('loading', 26, 5, { t: f.ph }); box('#ff1744', -23, -23, 15, 6, 2) }
});
/* bosses: they breathe, lean into their attacks, and glow red while they are furious */
const bossArt = (k, H, o = {}) => f => {
  const foot = (FOES[f.kind]?.r || 54) * .95, act = !['chase', 'rest', 'idle', undefined].includes(f.st), b = Math.sin(f.ph * 3) * .025, wind = f.st === 'wind'; g.save(); if (o.float) g.translate(0, Math.sin(f.ph * 2.4) * 6 - 6); if (o.under) o.under(f);
  if (f.st === 'roll') spinAt(f.ph * 9, 0); else if (f.st === 'charge') g.translate(Math.sin(f.ph * 60) * 3, 0); else if (act) spinAt(Math.sin(f.ph * 9) * .07, foot);
  if (f.mad) { const a = g.globalAlpha; g.globalAlpha = a * (.22 + Math.sin(f.ph * 8) * .08); ell(0, foot - H * .5, H * .56, H * .56, '#ff3b5c'); g.globalAlpha = a } squash(wind ? 1.12 : 1 - b, wind ? .86 : 1 + b, foot); pic(k, H, foot, { t: f.ph, hot: wind || f.st === 'charge' }); g.restore(); if (o.over) o.over(f);
};
Object.assign(SPRITE, {
  duke: bossArt('duke', 148), jar: bossArt('jar', 150), juicer: bossArt('juicer', 162), icebox: bossArt('icebox', 152), can: bossArt('can', 156), swan: bossArt('swan', 150, { float: 1 }), brew: bossArt('brew', 132, { float: 1 }), clock: bossArt('clock', 158), vane: bossArt('vane', 156),
  scald: bossArt('scald', 176), tallow: bossArt('tallow', 160, { float: 1 }),
  dregs: bossArt('dregs', 188, { float: 1, under: f => { for (let i = 0; i < 9; i++) { const a = f.ph * (.7 + i * .06) + i * .7, r = 58 + Math.sin(f.ph * 2 + i) * 8; g.globalAlpha *= .8; ell(Math.cos(a) * r, 14 + Math.sin(a) * r * .55, 13, 9, i % 2 ? '#6a4fa8' : '#3d2c6b', a); g.globalAlpha /= .8 } } }),
  vesper: bossArt('vesper', 104, { float: 1, over: () => crown(4, -58, '#ffc94d') }), first: bossArt('first', 158), bell: bossArt('bell', 158, { float: 1 })
});
/* the Ark keeps her hull and sails, with Miko standing on deck */
const arkArt = SPRITE.migo; SPRITE.migo = f => { arkArt(f); g.save(); g.translate(26, Math.sin(f.ph * 1.8) * 4); spinAt(Math.sin(f.ph * 2.6) * .05, 20); pic('miko', 104, 24, { hot: f.st === 'wind' }); g.restore() };
ICON.heaven = () => { g.save(); g.scale(.17, .17); SPRITE.migo({ ph: 0 }); g.restore() };

/* the practice dummy: a wooden tako on a post */
SPRITE.dummy = () => { ell(0, 27, 20, 7, '#5a3a26'); line('#3f281a', 13, 0, 25, 0, 0); line('#8a5a3c', 8, 0, 25, 0, 0); line('#3f281a', 11, -27, 2, 27, 2); line('#8a5a3c', 6, -27, 2, 27, 2); pic('q_blockt', 60, 14) };

/* ---------- the plaza's helpers ---------- */
for (const k of ['mole', 'heron', 'quill', 'toad', 'cinder', 'dot']) FOLK_ART[k] = t => { const b = Math.sin(t * 2.4) * .02; g.save(); squash(1 - b, 1 + b, 27); pic(k, 72, 27); g.restore() };
moth = t => pic('pip', 78, 38); FOLK_ART.pip = t => pic('pip', 80, 27);
Object.assign(FOLK, {
  mole: { n: 'Korone', role: 'upgrades', lines: [[m => m.foes.dregs, 'You beat that huge tako? Take whatever you need, you’ve earned it!'], [m => m.wins, 'Suisei came by for bread this morning, and she left the chainsaw at home.'], [m => m.runs > 3, 'You’re getting further every time. Let’s see what we can find for your next trip.'], [m => m.runs, 'Welcome back! Did you bring any coins with you?'], [() => 1, 'Hello! If you bring me coins, I can make you stronger for every run after this one.']] },
  heron: { n: 'Roboco', role: 'the penlights', lines: [[m => m.foes.first, 'Sora gave you her penlight? She doesn’t let anybody touch that one.'], [m => m.foes.mirror, 'Where did you get that silver penlight? I’m sure I didn’t make it.'], [m => Object.keys(m.cups).length > 5, 'You’ve built up quite a collection of penlights.'], [() => 1, 'Would you like to try a different penlight? Most of them will help you a little.']] },
  quill: { ...FOLK.quill, n: 'Mumei', lines: [[m => m.wins && !m.flags.cellar, `There’s a trapdoor in the plaza that nobody can open. I think it would come loose if you beat Suisei at ${show(CELLAR_STEEP)} or higher.`], [m => m.foes.dregs && !m.flags.sky, `I found a drawing of a staircase made of flowers. It says that it only appears after someone beats the Ancient Tako at ${show(SKY_STEEP)} or higher.`], [m => m.flags.sky && !m.foes.migo, `The staircase in the clouds only shows up at ${show(SKY_STEEP)} or bigger. You can reach it after you beat Suisei.`], ...FOLK.quill.lines] },
  pip: { n: 'Cecilia', role: 'the notice board', lines: FOLK.pip.lines },
  toad: { n: 'Subaru', role: 'the Endurance Stream', lines: [[m => m.surv >= 600, 'You lasted ten whole minutes! I didn’t think anyone could do that.'], [m => m.surv >= 180, 'That was a good try. I bet you could last even longer next time.'], [() => 1, 'This stream doesn’t end until you do. Do you want to see how long you can last?']] },
  cinder: { n: 'Fubuki', role: 'the characters', lines: [[m => Object.keys(m.tools).length > 4, 'All of Myth is here! I’ve been waiting to see this.'], [m => Object.keys(m.tools).length > 1, 'More of your friends want to help. I’m sure they’ll turn up if you keep going.'], [() => 1, 'You’re not the only one who wants to help. I think more of Myth will join you soon.']] },
  dot: { n: 'Risu', role: 'the decorations', lines: FOLK.dot.lines }
});
Object.assign(FRIENDS, {
  duke: ['You’re a lot stronger than you look!', 'I’m sorry about all of that. Would you like to try my cooking?', 'I’m still the strongest idol, but you can be second.'],
  jar: ['I’m sorry about all of those dice.', 'I rolled a one, so we have to be friends now.', 'It’s nice to have people around again.'],
  juicer: ['I’ve only been playing for sixty hours, so I’m just getting started.', 'I can fix your trident if you ever break it.', 'I might go to bed soon. I might not.'],
  icebox: ['Please have a drink with me before you go.', 'I hope that you didn’t catch a cold.', 'I’m trying to keep the snow on my side of the plaza.'],
  swan: ['This pond is a little small for me, but I like it here.', 'You can see the moon really well from this spot.', 'Please come and visit any time.'],
  brew: ['I still think coffee is better, but I like it here.', 'I slept for a whole hour last night!', 'I’m a very scary demon, so please stop calling me cute.'],
  can: ['I promise that I’ve stopped watering everything twice.', 'The saplings really like you.', 'You can sit down and listen to the rain with me, if you’d like.'],
  clock: ['You’re three minutes late, but I’ll let it go.', 'I could stop time for you, but I don’t feel like it today.', 'It’s nice to have nowhere to be.'],
  vane: ['Ahoy! Have you come to join my crew?', 'I still get seasick sometimes, but don’t tell my crew.', 'I’ll be seventeen forever, you know.'],
  scald: ['I feel so much better now.', 'I won a game of Tetris this morning. Would you like to hear about it?', 'I’ve put the chainsaw away, so you can relax.'],
  tallow: ['I like how many lights there are up here.', 'I’ve been practicing a new song, if you’d like to hear it.', 'It got very lonely down in that opera house.'],
  bell: ['You may stay, as long as you wipe your feet.', 'I still sing every morning, but I do it more quietly now.', 'I shook somebody’s hand and I had to say sorry afterwards.'],
  migo: ['Would you like to visit the shrine? There’s room for everyone.', 'I’ve looked down at this plaza so many times, and I never once came to see it.', 'Nobody has ever beaten me before, because I’m elite. I’m still thinking about it.']
});
Object.assign(HELLO, {
  spoon: ['I’m ready to go whenever you are.', 'I might not be the tallest, but I always get there.'], fork: ['I’ve already seen how this run goes, and I’m not telling you.', 'Hold still, this will only sting for a second.'], pin: ['I wrote a verse about you this morning.', 'I may be slow, but nobody can knock me over.'],
  knives: ['I have one knife for each hand, which works out nicely.', 'My restaurant is short on staff, if you’re looking for work.'], straw: ['I drew you while you were away.', 'The takos have been very well behaved today.']
});

/* ---------- names ---------- */
const NAMES = {
  cube: ['Cube Sapling', 'It squashes down before it jumps at you, so move as soon as you see it squash.'], ant: ['KFP Employee', 'One of these is easy to deal with, but they always come in groups.'], lemon: ['Watamelon', 'It likes to stay back and spit seeds at you.'], bag: ['Restless Tako', 'It shakes for a moment and then charges at you in a straight line.'],
  pepper: ['Cube Hoot', 'It throws hot pepper at you from the other side of the room.'], berry: ['Fuse Squeaks', 'It runs straight at you and explodes. The blast hurts other foes too.'], puff: ['Comfy Sapling', 'It heals the other foes around it, so try to beat it first.'], tin: ['Cube Pebble', 'It blocks anything that hits it from the front. Walk around behind it, or use your special.'],
  whisk: ['Spinning Friend', 'It spins after you until it gets dizzy, which is a good time to hit it.'], tap: ['Buffering Stream', 'New foes keep climbing out of it until you break it.'], bubble: ['Bubble Tako', 'It drifts towards you slowly and sprays when its bubble pops, so try to pop it from far away.'], skip: ['Otomo', 'It jumps three times in a row and then needs a rest.'],
  bean: ['Zoomie Grem', 'It darts around so quickly that it’s hard to hit.'], mug: ['Barista Grem', 'It splashes hot coffee in front of itself.'], wick: ['Party Bibi', 'It leaves a trail of fire wherever it goes.'], cork: ['Cube Chattino', 'It bounces off the walls until it runs out of energy.'], shade: ['Ghost Novelite', 'It’s almost invisible until it attacks.'],
  snap: ['Nekko King', 'It never moves, but it fires a slow spiral of shots.'], drip: ['Spray Bottle', 'It sprays a stream of water from side to side.'], cog: ['Cube Kronie', 'It rolls around in straight lines and never slows down.'], jackbox: ['Just a Box', 'It disappears for a moment and then pops up right next to you.'], plane: ['SUFO', 'It swoops past in long curves and drops shots along the way.'], gust: ['Breezy Tako', 'It blows you around, along with any shots in the air.'],
  halo: ['Snow Tako', 'It floats in circles around you and lets go of rings of light.'], plume: ['Flying Mofu', 'It darts past you and leaves feathers hanging in the air, which then fly at you.'], chime: ['Cheering 35P', 'It jumps from place to place, and it cheers every time it lands.'], mochi: ['Hungry 35P', 'It’s soft and very slow, and it splits in two when you beat it.'], harp: ['Little Luna', 'She won’t leave her piano, and every note she plays shoots straight across the room.'],
  duke: ['Haachama, the World’s Strongest Idol', 'She has been working out, and she’d like everyone to know about it.'], jar: ['Hakos Baelz, the Embodiment of Chaos', 'She lets her dice make all of the decisions, and she doesn’t check them first.'], juicer: ['Kaela Kovalskia, the Endless Grinder', 'She has been awake for sixty hours, and you’re standing between her and the next level.'], icebox: ['Yukihana Lamy, the Snow Lady', 'She’s the most polite person at the inn, but she won’t let you through.'],
  can: ['Ceres Fauna, Keeper of the Glasshouse', 'She waters everything far too much and gets upset when anyone mentions it.'], swan: ['Moona Hoshinova, the Moonlit Diva', 'She was enjoying a quiet night by the pond until you turned up.'], brew: ['Tokoyami Towa, the Midnight Devil', 'She never loses at any game in the arcade, and she’s not going to let you be the first.'], clock: ['Ouro Kronii, the Warden of Time', 'She’s always on time, and she can’t stand to be kept waiting.'], vane: ['Houshou Marine, the Pirate Captain', 'She’s been looking for her treasure for years, and she’s sure that you’ve got it.'],
  scald: ['Hoshimachi Suisei, the Furious Comet', 'She lost one game of Tetris, and she hasn’t been able to calm down since.'], tallow: ['Nerissa Ravencroft, the Demon of Sound', 'She’s been singing alone in the dark for a very long time.'], dregs: ['The Ancient Tako', 'It has been asleep under the plaza for ages, and its dreams are what made all of the emotes go wild.'],
  mirror: ['The Reflection', 'It looks just like you, and it’s very good at being you.'], vesper: ['Queen Bee Watame', 'You broke all three of her hives, and she’s come to talk to you about it.'], first: ['Tokino Sora, the First Idol', 'She was the first one to ever stand on this stage, and she can still outlast anybody.'], bell: ['Amane Kanata, the Choir Angel', 'She sings in every morning up here, and she’s very strict about visitors.'], migo: ['Sakura Miko, the Ark of Heavens', 'She has looked after the shrine in the sky since long before the first stream, and nobody has ever beaten her.'], dummy: ['Practice Dummy', '']
};
for (const k in NAMES) { FOES[k].n = NAMES[k][0]; FOES[k].d = NAMES[k][1] }
const HERO_TEXT = {
  spoon: { who: 'Gura', kind: 'the shark', tool: 'Trident', d: 'The trident is easy to use, with good range and speed.', how: 'You start with Gura.', sd: 'You set off a huge geyser that pushes foes back and clears away nearby shots. It can only clear shots about once a second.', bio: 'Gura is good at a bit of everything, which makes her a great place to start.' },
  fork: { who: 'Ame', kind: 'the detective', tool: 'Syringe', d: 'The syringe is long and narrow, and it lands critical hits more often. Every third jab lunges forward.', bio: 'Ame is quick and hits hard, but she can’t take many hits herself.' },
  pin: { who: 'Mori', kind: 'the reaper', tool: 'Scythe', d: 'The scythe is slow and heavy, but it hits a wide area. Every third swing hits everything around you.', bio: 'Mori is slow but very hard to beat, so she’s a good choice if you like to take your time.' },
  knives: { who: 'Kiara', kind: 'the phoenix', tool: 'Carving Knives', d: 'The knives are very fast, but each hit does less damage.', bio: 'Kiara never stops moving, and does best when landing a lot of quick hits.', res: 'Flame', short: 'Whirl' },
  straw: { who: 'Ina', kind: 'the priestess', tool: 'Ink Brush', d: 'The brush flicks ink from a distance. Every third flick sends out three drops.', bio: 'Ina fights from far away and gets hurt easily, so it’s best to keep your distance.', res: 'Ink', short: 'Tako', sd: 'You call a tako that shoots ink at nearby foes for a while. You can have up to three at once.' }
};
for (const t of TOOLS) { Object.assign(t, HERO_TEXT[t.id]); t.n = t.who; t.res = 'Energy' }
const LEVEL_NAMES = ['Haachama’s Kitchen', 'The All-Night Forge', 'The Lucky Rat Casino', 'Snowflower Inn', 'Comet Court']; LEVELS.forEach((l, i) => { if (LEVEL_NAMES[i]) l.name = LEVEL_NAMES[i] });
const PERK_NAMES = { dmg: 'Extra hype', hp: 'Thick skin', guard: 'Idol training', thorn: 'Prickly', tea: 'Bigger cup', wave: 'Ripple swing', simmer: 'Steady breathing', big: 'Bigger finish', cheap: 'Easy routine', fog: 'Hot mist', surge: 'All out', whistle: 'Loud whistle', critd: 'Showstopper', splash: 'Spilled boba', iron: 'Iron idol', leaf: 'Fauna’s saplings', jelly: 'Helpful friends', finish: 'Strong finish', cleave: 'Crowd work', left: 'Energy saver', second: 'Second cup', strong: 'Extra large boba', warm: 'Boba boost', echo: 'Echo', thread: 'Chain reaction', tack: 'Dropped needles', pod: 'Double ink', root: 'Spreading ink', dough: 'Thicker barrier' }; for (const k in PERK_NAMES) { const q = PERKS.find(o => o.id === k); if (q) q.n = PERK_NAMES[k] }

/* ---------- penlights: they keep the ids from the original game, colours and bonuses ---------- */
const LIGHTS = { mint: 'Mint Penlight', brush: 'Haachama Blue', berry: 'Strawberry Red', night: 'Midnight Navy', copper: 'Phoenix Orange', comb: 'Honey Yellow', seam: 'Taped-up White', damask: 'Reaper Crimson', glass: 'Clear Penlight', lily: 'Moonlit Lilac', demi: 'Coffee Brown', wax: 'Candle Cream', deepc: 'Deep Sea Black', silver: 'Mirror Silver', royal: 'Queen Bee Gold', firstc: 'First Penlight', ark: 'Elite Pink' };
for (const c of CUPS) if (LIGHTS[c.id]) c.n = LIGHTS[c.id]; CUPS.find(c => c.id === 'lily').a = '#c9b2f5'; CUPS.find(c => c.id === 'lily').b = '#9a7fd6';
function penlight(id, L = 46) {
  const c = CUPS.find(q => q.id === id) || CUPS[0], a = g.globalAlpha, glow = id === 'royal' ? '#ffc94d' : c.a.slice(0, 7); g.globalAlpha = a * .22; ell(L * .62, 0, L * .5, 13, glow); g.globalAlpha = a * .3; ell(L * .62, 0, L * .44, 9, glow); g.globalAlpha = a;
  box('#2a2438', -8, -4.6, 19, 9.2, 3); box(c.rim, 9, -5.4, 4.5, 10.8, 1.5); ell(0, 0, 1.8, 1.8, '#ff5c86'); box(c.b, 13, -4.2, L - 14, 8.4, 4.2); box(id === 'royal' ? '#ffc94d' : c.a, 13, -4.2, L - 14, 5.6, 2.8); box('#ffffffcc', 17, -2.6, L - 24, 1.7, .8);
  if (id === 'wolf') for (let x = 17; x < L - 3; x += 9) box('#17171f', x, -4.2, 4.6, 8.4, .6);
  if (id === 'seam') for (const x of [20, 31]) box('#e3ac3a', x, -4.4, 3, 8.8, 0); if (id === 'ark' || id === 'berry') for (const x of [22, 34]) blossom(x, 0, 4, '#fff', '#ffd257');
}
penlightPic = (t, id) => { g.save(); g.translate(-22, 8); g.rotate(-.62); penlight(id); g.restore() };
ICON.tea = () => { poly('#e6c39a', 'M-9 -8 L9 -8 L6 13 L-6 13Z'); for (const [x, y] of [[-3, 9], [2, 10], [0, 6], [4, 6], [-4, 5]]) ell(x, y, 1.9, 1.9, '#3a2115'); box('#fff6e4', -11, -11, 22, 4, 2); line('#ff5c86', 3, 1, -10, 5, -19) };

/* ---------- Myth ---------- */
const MYTH = { spoon: 'gura', fork: 'ame', pin: 'mori', knives: 'kiara', straw: 'ina' };
for (const id in MYTH) HERO_ART[id] = (t, walk, blink, cup, pal) => {
  const b = walk ? 0 : Math.sin(t * 2.6) * .02; g.save(); squash(1 - b, 1 + b, 19); g.save(); g.translate(-3, 5); g.rotate(-2.15); penlight(cup, 50); g.restore();
  const was = g.filter; if (pal) g.filter = 'grayscale(1) brightness(1.35)'; pic(MYTH[id], 68, 20, walk ? { t, pace: .035 } : { still: 0 }); g.filter = was; g.restore();
};
Object.assign(HAND, { spoon: [18, 6], fork: [18, 6], pin: [18, 6], knives: [18, 6], straw: [18, 6] });
Object.assign(TOOL_ART, {
  spoon: c => { line('#2f6fb0', 5, -6, 0, 36, 0); stroke(c, 4, 'M36 -10 L36 10 M36 -10 Q42 -11 54 -9 M36 0 L60 0 M36 10 Q42 11 54 9'); poly(c, 'M52 -13 L62 -9 L52 -5Z M58 -4 L68 0 L58 4Z M52 5 L62 9 L52 13Z'); ell(33, 0, 4, 4, '#ff8263') },
  fork: c => { line('#8f98a8', 4, -8, 0, 4, 0); line('#5c6571', 5, -9, -6, -9, 6); box('#eef7fb', 3, -7, 34, 14, 4); box('#ffd257', 14, -5, 21, 10, 3); for (const x of [12, 19, 26]) line('#5c6571', 1.6, x, -7, x, -2); box('#8f98a8', 36, -4, 6, 8, 1); line(c, 3, 42, 0, 64, 0) },
  pin: c => { line('#4a2f3f', 5.5, -10, 0, 54, 0); poly(c, 'M50 -5 Q60 -2 62 6 Q58 34 26 42 Q46 26 45 4Z'); stroke('#ff5c86', 2.4, 'M60 8 Q55 32 30 40'); ell(52, 0, 5, 5, '#ff5c86') },
  knives: c => { for (const s of [-1, 1]) { line('#e2683f', 6, 0, s * 6, 13, s * 7); poly(c, `M13 ${s * 3} L42 ${s * 5} Q50 ${s * 9} 38 ${s * 13} L13 ${s * 11}Z`); line('#ff9d4f', 2, 16, s * 10, 36, s * 11) } },
  straw: c => { line('#4a3a6b', 5.5, -6, 0, 32, 0); box('#ffc94d', 29, -4.5, 7, 9, 2); poly(c, 'M36 -6 Q48 -10 60 0 Q48 10 36 6Z'); poly('#5b3fa0', 'M47 -6 Q54 -5 61 0 Q54 5 47 6 Q51 0 47 -6Z') }
});
SPRITE.mirror = f => { const a = g.globalAlpha, id = p?.tool || META.tool; if (f.ghost > 0) g.globalAlpha = a * .4; HERO_ART[id](f.ph, 1, false, 'silver', SILVER); g.save(); g.translate(...HAND[id]); g.rotate(f.st === 'act' && f.move?.[0] === 'slashes' ? Math.sin(f.ph * 16) * 1.6 : -1.15); g.scale(.85, .85); TOOL_ART[id]('#ffffff'); g.restore(); g.globalAlpha = a };
/* Ina's helpers */
sproutArt = o => {
  const up = Math.min(1, o.age * 4), k = 1 + (o.kick || 0) * 1.6; shadow(o.x, o.y + 12, 22); g.save(); g.translate(o.x, o.y + 6); if (pk('root')) { g.globalAlpha = .28; ell(0, 2, 118, 88, '#7a5cc2'); g.globalAlpha = 1 } g.scale(up * (Math.cos(o.a) < 0 ? -1 : 1), up); squash(k, 2 - k, 8); pic('tako', 50, 8, { t: o.age }); g.restore();
};

/* the Endurance Stream is a big screen that is always live */
PLACE.cup = t => { shadow(0, 46, 92); box('#5a4a78', -14, 20, 28, 26, 3); ell(0, 46, 58, 12, '#5a4a78'); box('#2a2438', -92, -78, 184, 104, 12); const l = g.createLinearGradient(0, -70, 0, 18); l.addColorStop(0, '#5fb4ff'); l.addColorStop(1, '#ffc4e0'); g.fillStyle = l; g.fillRect(-84, -70, 168, 88); g.save(); g.beginPath(); g.rect(-84, -70, 168, 88); g.clip(); for (let i = 0; i < 9; i++) { const y = 18 - (t * 14 + i * 10) % 88; box('#ffffffaa', 34, y, 28 + i * 13 % 20, 5, 2) } for (let i = 0; i < 7; i++) { g.save(); g.translate(-72 + i * 17, 20); g.rotate(-1.57 + Math.sin(t * 3 + i * .6) * .35); penlight(['mint', 'berry', 'brush', 'comb', 'ark'][i % 5], 34); g.restore() } g.restore(); box('#ff1744', -78, -64, 34, 14, 3); g.globalAlpha = .5 + Math.sin(t * 4) * .5; ell(-71, -57, 3, 3, '#fff'); g.globalAlpha = 1; g.font = '900 10px Grandstander,sans-serif'; g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText('LIVE', -66, -53) };

