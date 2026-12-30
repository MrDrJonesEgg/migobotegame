/* Penlight Knights: the five friends. Each has a tool, a special, three perks and two blends of their own, and a small lasting tree. */
Object.assign(TOOLS[0], { who: 'Gura', kind: 'the snail', tool: 'Teaspoon', hp: 100, spd: 0, guard: 0, special: 'Shark Geyser', short: 'Burst', res: 'Steam', cost: 40, sd: 'You let out a blast of steam that pushes foes back and clears away nearby shots. It can only clear shots about once a second.', bio: 'Gura is good at a bit of everything, which makes her a great place to start.', lid: [-7, -24] });
Object.assign(TOOLS[1], { who: 'Ame', kind: 'the cricket', tool: 'Pastry Fork', hp: 90, spd: 8, guard: 0, special: 'Needle Dash', short: 'Needle', res: 'Nerve', cost: 34, sd: 'You dash in a straight line and hit everyone in your way. Nothing can hurt you while you’re dashing.', bio: 'Ame is quick and hits hard, but he can’t take many hits himself.', lid: [4, -38] });
Object.assign(TOOLS[2], { who: 'Mori', kind: 'the tortoise', tool: 'Rolling Pin', hp: 130, spd: -10, guard: 6, special: 'Grave Slam', short: 'Slam', res: 'Grit', cost: 44, sd: 'You jump up and slam into the ground, which clears away nearby shots about once a second. You also get a barrier that soaks up damage and slowly wears off.', bio: 'Mori is slow but very hard to beat, so he’s a good choice if you like to take your time.', lid: [-6, -28] });
Object.assign(TOOLS[3], { who: 'Kiara', kind: 'the hermit crab', tool: 'Butter Knives', hp: 92, spd: 5, guard: 0, special: 'Phoenix Whirl', short: 'Whirl', res: 'Fizz', cost: 40, sd: 'You spin around with both knives out and knock away any shots you touch for the first 1.5 seconds. You can still move while you spin.', bio: 'Kiara never stops moving, and does best when landing a lot of quick hits.', lid: [-14, -30] });
Object.assign(TOOLS[4], { who: 'Ina', kind: 'the goldfish', tool: 'Pea Straw', hp: 82, spd: 3, guard: 0, special: 'Summon Tako', short: 'Fountain', res: 'Dew', cost: 38, sd: 'You place a fountain that squirts water at nearby foes for a while. You can have up to three at once.', bio: 'Ina fights from far away and gets hurt easily, so it’s best to keep your distance.', lid: [-2, -40] });
for (const t of TOOLS) t.n = t.who;

const HAND = { spoon: [22, 8], fork: [25, 7], pin: [44, 8], knives: [32, 6], straw: [24, 6] };
const hero = id => TOOLS.find(t => t.id === id) || TOOLS[0];
/* {S} is the special's name, energy its resource */
const tx = (s, H = hero(p?.tool || META.tool)) => s.replaceAll('{S}', H.special).replaceAll('press {swap}', isTouch() ? 'tap the button' : 'press ' + tip('swap'));

PERKS.find(k => k.id === 'fog').hero = 'spoon';
PERKS.push(
  { id: 'echo', w: 'b', hero: 'spoon', n: 'Second whistle', d: 'Shark Geyser goes off again a moment later, at 35% of its strength.', max: 2 },
  { id: 'air', w: 'b', hero: 'spoon', n: 'Clear the air', d: 'Shark Geyser sends any shots it catches back at your foes.', max: 1 },
  { id: 'thread', w: 'b', hero: 'fork', n: 'Running stitch', d: 'Every foe you pass in a Needle Dash gives you 4 energy and makes the dash hit the next one 15% harder.', max: 3 },
  { id: 'tack', w: 'b', hero: 'fork', n: 'Dropped pins', d: 'Needle Dash drops needles behind you that hurt foes for 3 seconds.', max: 3 },
  { id: 'again', w: 'b', hero: 'fork', n: 'And back again', d: 'After a Needle Dash you dash back to where you started, and hit for 60% as much on the way.', max: 1 },
  { id: 'quake', w: 'b', hero: 'pin', n: 'Aftershock', d: 'A wider, weaker tremor follows each Grave Slam.', max: 3 },
  { id: 'dough', w: 'b', hero: 'pin', n: 'Extra padding', d: 'The barrier you get from Grave Slam is bigger by 5% of your max health.', max: 3 },
  { id: 'flour', w: 'b', hero: 'pin', n: 'Grave dust', d: 'Grave Slam leaves a cloud of grave dust that slows foes and slowly hurts them.', max: 2 },
  { id: 'long', w: 'b', hero: 'knives', n: 'Long spin', d: 'Phoenix Whirl lasts 0.4 seconds longer.', max: 3 },
  { id: 'blade', w: 'b', hero: 'knives', n: 'Loose blades', d: 'Phoenix Whirl throws knives in every direction while you spin.', max: 3 },
  { id: 'eddy', w: 'b', hero: 'knives', n: 'Undertow', d: 'Phoenix Whirl pulls foes in towards you.', max: 1 },
  { id: 'pod', w: 'b', hero: 'straw', n: 'Second spout', d: 'Your takos fire one more shot of ink at a time.', max: 2 },
  { id: 'root', w: 'b', hero: 'straw', n: 'Overflow', d: 'Your takos last 2.5 seconds longer, and the ink around them slows foes down.', max: 3 },
  { id: 'bloom', w: 'b', hero: 'straw', n: 'Last splash', d: 'Your takos burst when they run out, which hurts any foes nearby.', max: 3 }
);
BLENDS.find(b => b.id === 'loco').hero = 'spoon';
BLENDS.push(
  { id: 'choir', hero: 'spoon', need: ['echo', 'whistle'], n: 'Geyser Choir', d: 'Shark Geyser echoes one more time, and every echo stuns foes.', h: 'Echoes and whistles work well together.' },
  { id: 'stitch', hero: 'fork', need: ['thread', 'rush'], n: 'Everything Is Connected', d: 'Foes you hit in the same Needle Dash are linked together for 4 seconds. When one of them gets hurt, the others take 30% of the damage.', h: 'Try to catch several foes in a single dash.' },
  { id: 'cushion', hero: 'fork', need: ['tack', 'trail'], n: 'Needle Trail', d: 'Your slides drop needles as well, and all of the needles you drop hit harder.', h: 'There’s more than one way to drop needles.' },
  { id: 'land', hero: 'pin', need: ['quake', 'iron'], n: 'Landslide', d: 'Your tremors stun foes, and they hit harder the more max health you have.', h: 'A heavy character makes for a heavy tremor.' },
  { id: 'crust', hero: 'pin', need: ['dough', 'thorn'], n: 'Reaper’s Armor', d: 'While you have a barrier, you hit 20% harder and hurt attackers twice as much.', h: 'Keep your barrier up and let them come to you.' },
  { id: 'motion', hero: 'knives', need: ['long', 'haste'], n: 'Perpetual Motion', d: 'Every foe you beat while spinning makes Phoenix Whirl last a little longer.', h: 'Just keep spinning.' },
  { id: 'storm', hero: 'knives', need: ['blade', 'crit'], n: 'Silver Storm', d: 'The knives you throw chase foes and always land critical hits.', h: 'Those thrown knives could hit a lot harder.' },
  { id: 'pollen', hero: 'straw', need: ['pod', 'bee'], n: 'Busy Bees', d: 'Your takos fire 20% faster for each bee you have.', h: 'The bees are fond of your takos.' },
  { id: 'cracker', hero: 'straw', need: ['bloom', 'hot'], n: 'Hot Spring', d: 'When your takos burst, they burn foes and spray ink in every direction.', h: 'Someone should heat up the ink.' }
);
/* wording that used to be about steam now fits whoever is playing */
const reword = (list, id, d) => { list.find(k => k.id === id).d = d };
reword(PERKS, 'simmer', 'You gain 3 more energy every second.'); reword(PERKS, 'surge', '{S} hits 60% harder when you use it with full energy.'); reword(BLENDS, 'cresc', 'While you’re on a full streak, every third swing sets off a small free {S}.');
Object.assign(CUPS.find(c => c.id === 'copper'), { how: 'Beat 75 foes with special attacks.' });
BOUNTIES.find(b => b.id === 'b2').n = 'Beat 20 foes with special attacks';
BOUNTIES.push({ id: 'b16', n: 'Beat a boss as anyone but Gura', k: 'friendboss', goal: 1, pay: 35 }, { id: 'b17', n: 'Finish 5 rooms as anyone but Gura', k: 'friendstage', goal: 5, pay: 30 });

/* ---- specials ---- */
/* one use of a special remembers who it has touched, so stuns and heals count once per foe */
function specialHit(f, m, use, o = {}) {
  const first = !use.seen.has(f); use.seen.add(f); if (first && f.kind !== 'tap') nodeSpecial(f); if (use.seen.size === 3 && pk('left') && first) p.steam = Math.min(100, p.steam + 10 * pk('left')); let flat = o.flat || 0;
  if (S.b.boil && f.sc > 0) { flat += f.sc * 1.2; const pass = f.sc * .5 / power(); for (const q of foes) if (q !== f && !q.dead && dist(q, f) < 130) addScald(q, pass); f.sc = 0; puff(f.x, f.y, '#ff9d6b', 10, 200) }
  if (first) { if (pk('snap')) addChill(f, 2 + pk('snap')); if ((pk('whistle') || o.stun) && (isBoss(f) || canHold(f, 'stun', o.stun || .9))) stun(f, o.stun || .9); if (uniq('vent')) heal(3, 1) }
  return hurt(f, m, { src: 'steam', kb: 460, ...o, flat });
}
const around = (x, y, R) => foes.filter(f => !f.dead && Math.hypot(f.x - x, f.y - y) < R + f.r);
const crocksIn = (x, y, R) => { for (const o of pots) if (Math.hypot(o.x - x, o.y - y) < R) smash(o) };
const dart = (x, y, a, v, o) => myShot({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 8, t: .8, src: 'steam', ...o });
function burst(free, scale = 1) {
  if (!live() || p.lunge || p.leap || (p.spin > 0 && !free)) return; const H = tool(), full = p.steam >= 99.5;
  if (!free) { if (p.steam < S.cost && !bloodPay()) { if (!toasts.length && toastT <= 0) say(`You need more ${H.res.toLowerCase()}. You get it by hitting foes.`, 1.2); return } if (uniq('watch') && ++p.sp % 4 === 0) num(p.x, p.y, 'Free', '#ffdc7e', 1); else if (Math.random() * 100 < nodeSum('freeSp')) num(p.x, p.y, 'Free', '#ffdc7e', 1); else p.steam -= S.cost; if (full) scale *= (1 + pk('surge') * .6) * (X.cuppa ? 1.6 : 1); aimNow(aimMouse) }
  p.nHeal = 0; if (!free) { onSpecial(); if (NS.afterSp) p.nSp = 4; if (NS.spSlide && p.dashN < S.dashes) { if (NS.spSlide >= 100) p.dashN++; else p.dashR -= S.dashCd / 2 } if (pk('glow')) p.glow = S.b.kettle2 ? 8 : 4 }
  SPECIAL[H.id](free, scale, { seen: new Set(), gold: full && pk('surge') && !free });
  if (!free && pan('twin') && (p.fifth = (p.fifth || 0) + 1) % 5 === 0) after(.45, () => { if (live()) burst(true, 1.1) });
}
const SPECIAL = {
  spoon(free, scale, use) {
    const R = S.burstR * (free ? Math.min(1, .7 + scale * .3) : 1), puffOut = (k, st) => { const clears = canClear('special'); geyserFx(p.x, p.y, R, k, use.gold, clears); as('geyser').snd(110, .4, 'sawtooth', free ? .05 : .09, 480); for (const f of around(p.x, p.y, R)) specialHit(f, S.boil * scale * k, k === 1 ? use : { seen: new Set() }, { stun: st }); const back = []; clearShots('special', s => dist(s, p) < R, (s, n) => { s.t = 0; if (pk('air') && n <= 14) back.push(s) }); for (const s of back) dart(s.x, s.y, Math.atan2(s.y - p.y, s.x - p.x), 480, { m: .8, r: 9, dart: '#dff6fb' }); crocksIn(p.x, p.y, R) };
    puffOut(1); bump(free ? 4 : 8); if (pk('fog')) clouds.push({ x: p.x, y: p.y, r: R * .8, t: 3, m: 3, tick: 0, k: pk('fog') });
    const n = pk('echo') ? 1 + (S.b.choir ? 1 : 0) : 0; for (let i = 1; i <= n; i++) after(i * .32, () => { if (live()) puffOut(.35 * pk('echo'), S.b.choir ? .6 : 0) });
    if (NS.echoN) after(.42, () => { if (live()) puffOut(NS.echoN / 100, 0) }); if (NS.fogT) clouds.push({ x: p.x, y: p.y, r: R * .8, t: NS.fogT, m: NS.fogT, tick: 0, k: 1 });
  },
  fork(free, scale, use) {
    if (free) { for (let i = 0; i < 8; i++) dart(p.x, p.y, i / 8 * TAU, 520, { m: S.boil * scale * .5, r: 8, t: .4 * S.size, dart: '#dfe8f2', use, pierce: 1 }); as('needle').snd(700, .15, 'triangle', .07, 300); return }
    p.lunge = { t: .2 * S.size, dx: aim.x, dy: aim.y, scale, use, x0: p.x, y0: p.y, n: 0, gap: 0 }; p.face = Math.sign(aim.x) || p.face; as('needle').snd(620, .2, 'sine', .11, 1300); bump(4); if (NS.kSlide) { p.dx = aim.x; p.dy = aim.y; slideStart() }
  },
  pin(free, scale, use) { if (free) { slam(p.x, p.y, scale * .8, use, true); return } const d = Math.min(130, near(260) || aimMouse ? 130 : 40); p.leap = { t: .4, d: .4, x0: p.x, y0: p.y, x1: clamp(p.x + aim.x * d, 30, mapW - 30), y1: clamp(p.y + aim.y * d, 50, mapH - 30), scale, use }; as('leap').snd(180, .3, 'sine', .1, 420) },
  knives(free, scale, use) { const t = free ? .55 : 1.5 + pk('long') * .4 + nodeSum('spin'); if (p.spin > 0) { p.spin += t * .5; return } p.spin = t; p.spinK = scale; p.spinUse = use; p.spinTick = p.spinB = 0; p.spinX = 0; as('whirl').snd(500, .3, 'triangle', .08, 900) },
  straw(free, scale) { plant(p.x + aim.x * (free ? 40 : 95), p.y + aim.y * (free ? 40 : 95), scale, free ? .45 : 1) }
};
function slam(x, y, k, use, small, step = 0) {
  const R = 140 * S.size * (small ? .8 : 1) * (1 + step * .25); if (NS.kSlam && !small && step < 2) after(.34, () => { if (live() && p.hp > 0) slam(p.x, p.y, k, { seen: new Set(), gold: use.gold }, false, step + 1) }); graveFx(x, y, R, small); ring(x, y, R, use.gold ? '#ffdc7e' : '#cdbcf5'); puff(x, y + 10, '#8d889e', 12, 330, 8); bump(small ? 6 : 13); as('slam').snd(80, .4, 'sawtooth', .13, 34); stop = Math.max(stop, .05);
  for (const f of around(x, y, R)) specialHit(f, S.boil * 2.3 * k, use, { stun: small ? 0 : .35, ang: Math.atan2(f.y - y, f.x - x), kb: 520 }); clearShots('special', s => Math.hypot(s.x - x, s.y - y) < R); crocksIn(x, y, R);
  cushion(S.hp * (.08 + pk('dough') * .05 + nodeSum('slamPad') / 100) * (small ? .5 : 1)); if (NS.quakeN) after(.42, () => { if (!live()) return; ring(x, y, R * 1.4, '#e0aa66'); const u = { seen: new Set() }; for (const f of around(x, y, R * 1.4)) specialHit(f, S.boil * 2.3 * k * NS.quakeN / 100, u, { ang: Math.atan2(f.y - y, f.x - x), kb: 200 }) }); if (pk('flour')) clouds.push({ x, y, r: R * .85, t: 3.5, m: 3.5, tick: 0, k: pk('flour') * .8, look: 'flour', slow: 1 });
  if (pk('quake')) after(.3, () => { if (!live()) return; ring(x, y, R * 1.5, '#e0aa66'); bump(5); as('slam').snd(65, .3, 'sawtooth', .08, 30); const u = { seen: new Set() }; for (const f of around(x, y, R * 1.5)) specialHit(f, S.boil * .5 * pk('quake') * k, u, { ang: Math.atan2(f.y - y, f.x - x), kb: 260, flat: S.b.land ? S.hp * .22 : 0, stun: S.b.land ? .7 : 0 }) });
}
function plant(x, y, scale = 1, life = 1) {
  while (sprouts.length >= 3 + nodeSum('spoutMax')) wilt(sprouts.shift()); const o = { x: clamp(x, 40, mapW - 40), y: clamp(y, 60, mapH - 40), r: 14, t: (6.5 + pk('root') * 2.5 + nodeSum('grow')) * life, cd: .25, k: scale, age: 0, a: 0 }; settle(o, 14); sprouts.push(o); puff(o.x, o.y, '#a48be0', 12); as('tako').snd(330, .2, 'triangle', .09, 660);
}
function wilt(o) { if (o.gone) return; o.gone = true; puff(o.x, o.y, '#a48be0', 10); const R = 105 * S.size, u = { seen: new Set() }; if (NS.spoutPop) { ring(o.x, o.y, R, '#8fd6ee'); for (const f of around(o.x, o.y, R)) specialHit(f, NS.spoutPop / 100, u, { ang: Math.atan2(f.y - o.y, f.x - o.x), kb: 220 }) } if (!pk('bloom')) return; ring(o.x, o.y, R, S.b.cracker ? '#ff9d6b' : '#8fd6ee'); puff(o.x, o.y, '#dff6fb', 18, 260, 7); as('takogone').snd(260, .25, 'triangle', .1, 90); for (const f of around(o.x, o.y, R)) specialHit(f, S.boil * .5 * pk('bloom') * o.k, u, { ang: Math.atan2(f.y - o.y, f.x - o.x), kb: 260, scald: S.b.cracker ? 1.2 : 0 }); if (S.b.cracker) for (let i = 0; i < 8; i++) dart(o.x, o.y, i / 8 * TAU, 480, { m: S.boil * .25 * o.k, dart: '#ffb08a', t: .6 }) }
const pins = (x, y) => clouds.push({ x, y, r: 26, t: 3, m: 3, tick: 0, k: Math.max(1, pk('tack')) * (S.b.cushion ? 1.7 : 1.1), look: 'pins' });

/* returns true while a special is moving Tansy and friends about */
function specialMove(dt) {
  if (p.lunge) {
    const L = p.lunge, v = 1150; L.t -= dt; p.x += L.dx * v * dt; p.y += L.dy * v * dt; L.gap += v * dt; fx.push({ x: p.x, y: p.y, vx: 0, vy: 0, c: '#dfe8f2', r: 11, t: .25, m: .25 });
    for (const f of foes) if (!f.dead && !L.use.seen.has(f) && dist(f, p) < f.r + 36) { const n = L.use.seen.size; specialHit(f, S.boil * 1.7 * L.scale * (1 + n * (.15 * pk('thread') + nodeSum('needStack') / 100)) * (NS.kSlide ? slideMul() : 1), L.use, { ang: Math.atan2(L.dy, L.dx), kb: 120 }); if (pk('thread')) p.steam = Math.min(100, p.steam + 4 * pk('thread')); stop = Math.max(stop, .02) }
    crocksIn(p.x, p.y, 40); if (pk('tack') && L.gap > 44) { L.gap = 0; pins(p.x, p.y) } if (NS.kSlide) slideTouch(dt); settle(p, p.r);
    if (L.t <= 0) { p.lunge = null; grace(.18); p.mx = L.dx; p.my = L.dy; if (NS.gardeN) p.sureN = NS.gardeN; if (NS.needG) p.nNeed = 2; if (NS.kSlide) slideStop(); if (S.b.stitch && L.use.seen.size > 1) { const g2 = { t: T + 4, all: [...L.use.seen] }; for (const f of g2.all) { f.stitch = g2; num(f.x, f.y - 26, 'Linked', '#ffc4d6') } } if (pk('again') && !L.back) { const dx = L.x0 - p.x, dy = L.y0 - p.y, d = Math.hypot(dx, dy); if (d > 40) after(.1, () => { if (live()) p.lunge = { t: d / v, dx: dx / d, dy: dy / d, scale: L.scale * .6, use: { seen: new Set() }, back: 1, x0: p.x, y0: p.y, gap: 0 } }) } } return true;
  }
  if (p.leap) { const L = p.leap; L.t -= dt; const u = clamp(1 - L.t / L.d, 0, 1); p.x = L.x0 + (L.x1 - L.x0) * u; p.y = L.y0 + (L.y1 - L.y0) * u; p.z = Math.sin(u * Math.PI) * 74; if (L.t <= 0) { p.leap = null; p.z = 0; grace(.25); settle(p, p.r); if (L.land) L.land(L); else slam(p.x, p.y, L.scale, L.use) } return true }
  return false;
}
function specialTick(dt) {
  mineTick(dt);
  if (p.spin > 0) {
    p.spin -= dt; const R = 84 * S.size; if ((p.spinTick -= dt) <= 0) { p.spinTick = .15; as('spin').snd(420 + rnd(0, 80), .06, 'triangle', .035, 700); for (const f of around(p.x, p.y, R)) { specialHit(f, S.boil * .82 * p.spinK, p.spinUse, { kb: pk('eddy') ? 0 : 60, quiet: 1 }); if (X.spinner && Math.random() < .3) shotAt(p.x, p.y, rnd(0, TAU), 600, { m: .5, r: 7, dart: pick(['#ff8263', '#ffdc7e', '#8fd6ee']) }); if (f.dead && S.b.motion) p.spin = Math.min(4, p.spin + .3) } crocksIn(p.x, p.y, R) }
    const nb = (pk('blade') ? pk('blade') + 1 : 0) + nodeSum('spinBl'); if (nb && (p.spinB -= dt) <= 0) { p.spinB = .24; const a0 = rnd(0, TAU); for (let i = 0; i < nb; i++) throwKnife(a0 + i / nb * TAU, S.boil * .2 * p.spinK, { use: { seen: new Set() }, seek: Math.max(S.b.storm ? 6 : 0, nodeSum('knifeSeek')), sure: S.b.storm }) }
    if (pk('eddy')) for (const f of foes) if (!f.dead && !isBoss(f) && f.kind !== 'tap' && f.kind !== 'dummy') { const d = dist(f, p); if (d < 230 && d > 40) { f.x += (p.x - f.x) / d * 170 * dt; f.y += (p.y - f.y) / d * 170 * dt } }
    /* the wings knock shots away for a second and a half, and then need just as long before they can do it again */ if (canClear('special')) { clearAt.ward = T + 1.5; clearAt.special = T + 3 } if (clearAt.ward > T) for (const s of shots) if (!s.mine && dist(s, p) < R) { s.t = 0; puff(s.x, s.y, '#fff', 3) }
  }
  for (const o of sprouts) {
    o.t -= dt; o.age += dt; if (o.t <= 0) { wilt(o); continue } if (pk('root')) for (const f of foes) if (!f.dead && dist(f, o) < 120) f.slow = Math.max(f.slow, .3);
    if ((o.cd -= dt) <= 0) { const f = foes.filter(q => !q.dead && !(q.kind === 'shade' && q.st === 'chase' && dist(q, o) > 200)).sort((a, b) => dist(a, o) - dist(b, o))[0]; if (f && dist(f, o) < 380) { const n = 1 + pk('pod'); o.a = Math.atan2(f.y - o.y, f.x - o.x); for (let i = 0; i < n; i++) dart(o.x, o.y - 12, o.a + (i - (n - 1) / 2) * .16, 560, { m: S.boil * .28 * o.k, dart: '#b79cf0', t: .75, use: { seen: new Set() }, scald: pk('hot') * .1, wet: nodeSum('spoutSlow') }); if (X.swimc) shotAt(o.x + 20, o.y - 4, o.a, 460, { m: .4 * S.friend, dart: '#ffe27a' }); o.kick = .12; o.cd = .5 / (1 + (S.b.pollen ? S.bees * .2 : 0) + nodeSum('spoutRate') / 100); as('friend').snd(640, .05, 'triangle', .03, 420) } else o.cd = .2 } o.kick = Math.max(0, (o.kick || 0) - dt);
  } sprouts = sprouts.filter(o => !o.gone);
}
let sprouts = [], aimMouse = false;

/* ---- drawings: every friend wears the cup you picked. pal is [main, shade, light]. ---- */
const PAL = { spoon: ['#f5b773', '#d98a4c'], fork: ['#8fc46a', '#639a48', '#c5e39a'], pin: ['#c9b27a', '#9c854f', '#e6d6a6'], knives: ['#f07a5e', '#c9543f', '#ffb09a'], straw: ['#ff9a3d', '#e8742a', '#ffd08a'] }, SILVER = ['#c3d2e6', '#8fa3c0', '#e6edf6'];
const dots = (x, y, gap, blink, s = 1) => { if (blink) { line(K, 2.2, x - 3, y, x + 3, y); line(K, 2.2, x + gap - 3, y, x + gap + 3, y); return } for (const q of [x, x + gap]) { ell(q, y, 3.6 * s, 4.4 * s, K); ell(q + 1.3 * s, y - 1.6 * s, 1.3 * s, 1.5 * s, '#fff') } };
const HERO_ART = {
  spoon(t, walk, blink, cup, pal) { const old = SNAIL; if (pal) SNAIL = pal; snail(t, walk, blink, cup); SNAIL = old },
  fork(t, walk, blink, cup, c = PAL.fork) {
    const s = Math.sin(t * (walk ? 16 : 3)) * (walk ? 4 : .8), b = walk ? Math.abs(Math.sin(t * 8)) * -5 : 0, sway = Math.sin(t * 2.2) * 2; g.save(); g.translate(0, b);
    /* body: folded back leg, long abdomen, wing case, front legs */
    line(c[1], 4.6, -9, 6, -25, -7 + s); line(c[1], 4, -25, -7 + s, -20, 19 - b); line(c[1], 3.2, 1, 11, 3 + s, 19 - b); line(c[1], 3.2, 8, 11, 12 - s, 19 - b);
    ell(-12, 7, 18, 8, c[1], -.16); ell(-10, 5, 16, 6.6, c[0], -.16); ell(-13, 1, 14, 4.4, '#e6f3cc', -.2); stroke(c[1], 1.4, 'M-24 5 Q-13 -2 -1 0'); ell(6, 6, 9, 9, c[0]); ell(8, 9, 5.5, 5.5, c[2]);
    /* antennae come out from under the brim and sweep back */
    stroke(c[1], 2.3, `M6 -19 Q-8 -28 ${-20 + sway} ${-25 - sway}`); stroke(c[1], 2.3, `M25 -19 Q36 -30 ${33 + sway} -43`); ell(-20 + sway, -25 - sway, 2.2, 2.2, c[1]); ell(33 + sway, -43, 2.2, 2.2, c[1]);
    /* a big open face, then the cup sitting on top of it like a helmet, held by a strap */
    ell(16, -8, 14, 13, c[0]); ell(20, -3, 8.5, 6.5, c[2]); ell(9, -2, 2.8, 2, '#ff8263'); ell(28, -2, 2, 1.9, '#ff8263'); dots(15, -8, 10, blink, 1.08); stroke(K, 1.8, 'M18 0 q3 3 6 0'); stroke('#fff3d6', 1.8, 'M3 -15 Q4 5 16 6 Q28 4 29 -14');
    g.save(); g.translate(15.5, -17); g.rotate(-.13); g.scale(.74, -.74); g.translate(7, 21); penlightPic(t, cup, 1, true); g.restore(); g.restore();
  },
  pin(t, walk, blink, cup, c = PAL.pin) {
    /* the cup is his shell: it sits over his back like a real one, his neck comes out from under the front, and his feet from under the sides */
    const q = CUPS.find(x => x.id === cup) || CUPS[0], s = walk ? Math.sin(t * 8) * 3 : 0, h = Math.sin(t * 2) * .8, leg = (x, k, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - 5.5 + s * k, 5, 12, 15, 5.5); g.fill(); for (const i of [-3, 1, 5]) ell(x + i + s * k, 18.5, 1.5, 1.5, c[2] || '#fff') };
    poly(c[1], 'M-34 7 Q-46 8 -47 15 Q-38 15 -30 11Z'); leg(-17, -1, c[1]); leg(11, 1, c[1]); ell(-9, 9, 30, 8, c[2] || '#fff'); stroke(c[1], 1.4, 'M-24 13 Q-9 18 8 13');
    /* neck, shaded where it goes into the shell */
    stroke(c[0], 15, `M8 6 Q24 6 28 ${-5 + h}`); stroke(c[1], 1.6, `M17 11 q3 -3 2 -7 M22 9 q3 -3 1 -7`);
    /* handle at the back, then the dome */
    stroke(q.b, 5.5, 'M-38 -6 Q-53 -8 -51 -19 Q-48 -28 -34 -23'); const dome = () => { g.beginPath(); g.moveTo(-43, 5); g.bezierCurveTo(-42, -20, -33, -35, -12, -35); g.bezierCurveTo(8, -35, 17, -20, 19, -3); g.quadraticCurveTo(-8, 16, -43, 5); g.closePath() };
    g.save(); dome(); g.fillStyle = q.a; g.fill(); g.clip(); g.save(); g.translate(-12, -11); g.scale(1.42, 1.25); g.translate(7, 5); PATTERN[q.id](); g.restore();
    g.globalAlpha *= .85; poly(q.b, 'M4 -36 Q14 -20 9 14 L30 14 L30 -36Z'); g.globalAlpha *= .4; g.fillStyle = '#1b1020'; g.beginPath(); g.ellipse(-10, 17, 40, 14, 0, 0, TAU); g.fill(); g.restore(); const al = g.globalAlpha; g.globalAlpha = al * .5; stroke('#ffffff', 4, 'M-33 -12 Q-28 -25 -18 -28'); g.globalAlpha = al;
    ell(-12, -34, 12, 4, q.b); ell(-12, -36, 12, 3.8, q.rim); ell(-12, -36, 8, 2.2, q.b); stroke(q.rim, 7, 'M-44 5 Q-26 12 -8 9.5 Q8 7 11 -1 Q14 -8 21 -5'); stroke(q.b, 1.5, 'M-43 8.5 Q-26 15 -7 12.5 Q9 10 13 2');
    leg(-28, 1, c[0]); leg(1, -1, c[0]);
    ell(31, -13 + h, 13, 12, c[0]); ell(36, -8 + h, 8, 6, c[2] || '#fff'); dots(30, -15 + h, 10, blink, .9); ell(27, -8 + h, 3, 2, '#ff8263'); stroke(K, 1.8, `M34 ${-6 + h} q3 2.5 6 0`); stroke(c[1], 2.6, `M26 ${-22 + h} q3 -3 6 -1 M36 ${-23 + h} q3 -2 6 1`);
  },
  knives(t, walk, blink, cup, c = PAL.knives) {
    /* the cup is her home: it leans back on her shoulders, and she climbs out of the opening, so the lip wraps around her */
    const q = CUPS.find(x => x.id === cup) || CUPS[0], s = Math.sin(t * (walk ? 18 : 3)) * (walk ? 4 : 1), b = walk ? Math.abs(Math.sin(t * 9)) * -2 : 0, sit = f => { g.save(); g.translate(-9, -7 + b); g.rotate(2.02 + s * .006); g.scale(1.14, 1.14); g.translate(7, 14); f(); g.restore() };
    for (const [x, k] of [[-13, -1], [-3, 1]]) stroke(c[1], 4.4, `M${x + 6} 8 Q${x - 5} 7 ${x - 6 + s * k} 19`);
    sit(() => { stroke(q.b, 4.8, 'M-23 -12 Q-37 -12 -33 -1 Q-29 6 -17 2'); ell(-7, 10, 9, 3.6, q.rim); poly(q.a, 'M-27 -21 Q-26 9 -7 10 Q12 9 13 -21 Z'); poly(q.b, 'M-27 -21 L-19 -21 Q-19 4 -7 10 Q-26 9 -27 -21Z'); PATTERN[q.id](); ell(-7, -21, 21, 10, q.rim); ell(-7, -21.5, 17.5, 7.6, '#3a2230') });
    /* everything of hers that is still inside the cup is cut off by its lip */
    g.save(); sit(() => { g.beginPath(); g.ellipse(-7, -21.5, 17.5, 7.6, 0, 0, TAU); g.rect(-90, -120, 170, 98.5) }); g.clip(); ell(2, 3 + b, 20, 13, c[1]); ell(6, 3 + b, 17, 12.5, c[0]); g.restore();
    for (const [x, k] of [[8, -1], [17, 1]]) stroke(c[0], 4.6, `M${x} 9 Q${x + 5} 9 ${x + 4 + s * k} 19`); ell(9, 5 + b, 16, 11.5, c[0]); ell(11, 10 + b, 11, 5.5, c[2] || '#fff');
    line(c[0], 4.4, 7, -3 + b, 5, -16 + b); line(c[0], 4.4, 15, -3 + b, 18, -16 + b); if (blink) { line(K, 2.4, 1, -18 + b, 9, -18 + b); line(K, 2.4, 14, -18 + b, 22, -18 + b) } else { ell(5, -18 + b, 5, 5.6, K); ell(18, -18 + b, 5, 5.6, K); ell(6.6, -20 + b, 1.7, 2, '#fff'); ell(19.6, -20 + b, 1.7, 2, '#fff') }
    ell(2, 4 + b, 2.8, 2, '#ff9db0'); ell(19, 4 + b, 2.8, 2, '#ff9db0'); stroke(K, 1.8, `M8 ${5 + b} q2.5 3 5 0`); const y = s * .3 + b; stroke(c[0], 6, `M20 ${6 + b} Q30 8 29 ${-1 + y}`); ell(30, -3 + y, 7.5, 6.5, c[0]); poly(c[1], `M27 ${-8 + y} L35 ${-13 + y} L34 ${-4 + y}Z`);
  },
  straw(t, walk, blink, cup, c = PAL.straw) {
    const b = Math.sin(t * 3) * 2, r = t * (walk ? 9 : 0); for (const x of [-19, 7]) { ell(x, 15, 6.5, 6.5, '#8a5a3c'); ell(x, 15, 2.4, 2.4, '#ffdc7e'); line('#5a3b2e', 1.8, x - Math.cos(r) * 5, 15 - Math.sin(r) * 5, x + Math.cos(r) * 5, 15 + Math.sin(r) * 5) } box('#8a5a3c', -25, 8, 38, 5, 2.5);
    g.save(); g.translate(-1, b * .4); poly(c[1], `M-20 ${-28 + b} Q-36 ${-42 + b} -31 ${-24 + b} Q-37 ${-14 + b} -18 ${-20 + b}Z`); ell(-4, -25 + b, 17, 14, c[0]); poly(c[1], `M-10 ${-37 + b} Q-2 ${-50 + b} 5 ${-37 + b}Z`); ell(3, -21 + b, 10, 8, c[2] || '#fff'); g.restore(); g.save(); g.translate(1, 0); g.scale(1.12, 1); penlightPic(t, cup, 1); ell(-7, -21, 15.5, 3.6, '#8fd6ee'); g.restore();
    ell(-4, -27 + b, 15, 9, c[0]); dots(2, -29 + b, 10, blink, 1.05); ell(-2, -23 + b, 3, 2, '#ff6f5a'); ell(14, -24 + b, 2.6, 2.8 + Math.sin(t * 5) * .8, c[1]); stroke(c[1], 3, `M-13 ${-26 + b} q-5 4 0 8`); for (let i = 0; i < 2; i++) { const u = (t * .5 + i * .5) % 1; g.strokeStyle = '#dff6fb'; g.lineWidth = 1.6; const a = g.globalAlpha; g.globalAlpha = a * (1 - u); g.beginPath(); g.arc(17 + i * 6, -32 - u * 22, 2.5 + u * 2, 0, TAU); g.stroke(); g.globalAlpha = a }
  }
};
function sproutArt(o) {
  const up = Math.min(1, o.age * 4), u = T * 2; shadow(o.x, o.y + 10, 22); g.save(); g.translate(o.x, o.y + 6); if (pk('root')) { g.globalAlpha = .28; ell(0, 2, 118, 88, '#5fb4cf'); g.globalAlpha = 1 } g.scale(up, up);
  ell(0, 6, 25, 9, '#8c97a8'); ell(0, 3, 21, 6.5, '#8fd6ee'); box('#a9b4c4', -4, -16, 8, 20, 2); ell(0, -16, 14, 5, '#8c97a8'); ell(0, -18, 11, 3.4, '#8fd6ee'); box('#a9b4c4', -2.5, -27, 5, 10, 2); g.translate(0, -30); g.scale(.34, .34); g.translate(7, 6); penlightPic(T, p.cup, 1); g.restore();
  const h = 15 + (o.kick || 0) * 70; for (let i = 0; i < 6; i++) { const k = (u + i / 6) % 1, x = (i % 2 ? 1 : -1) * k * (10 + i * 1.6); ell(o.x + x, o.y - 36 - Math.sin(k * 3.1) * h + k * 22, 2.4, 3, '#dff6fb') }
}
SPRITE.mirror = f => { const a = g.globalAlpha, id = p?.tool || META.tool; if (f.ghost > 0) g.globalAlpha = a * .4; HERO_ART[id](f.ph, 1, false, 'silver', SILVER); g.save(); g.translate(...HAND[id]); g.rotate(f.st === 'act' && f.move?.[0] === 'slashes' ? Math.sin(f.ph * 16) * 1.6 : -1.15); g.scale(.85, .85); TOOL_ART[id]('#ffffff'); g.restore(); g.globalAlpha = a };
