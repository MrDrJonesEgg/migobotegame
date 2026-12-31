/* Penlight Knights: sixty-two more pieces of gear, and most of them are rare. There used to be only fifteen rare ones, so the same few turned up in every run.
   Rare gear should ask for a certain way of playing, and shouldn't just be a bigger number. Everything here can be found from the very first run.
   The pictures come from tools/sprites8.py. This file has to load after gear-two.js, starters.js and perks-more.js, because it adds to what they do. */
const GEAR3 = [
  /* weapons */
  ['gsword', 'spoon', 2, 'Pomu’s Greatsword', 'Your third swing sends out a huge slash that flies through every foe in its way.'],
  ['plaser', 'spoon', 2, 'Pebble Laser', 'Every fifth swing also fires a laser that goes through every foe in a long line.'],
  ['dwhip', 'spoon', 2, 'Doro’s Whip', 'Every hit makes a foe take 4% more damage from you, up to 40%. It wears off if you don’t hit them for 4 seconds.'],
  ['caxe', 'spoon', 2, 'Suisei’s Axe', 'The less health a foe has left, the more damage you deal to them, up to 60% more.'],
  ['mdrum', 'spoon', 2, 'Matsuri’s Drum', 'Each time your third swing hits a foe, you deal 8% more damage for 6 seconds. This adds up to 5 times.'],
  ['plights', 'spoon', 2, 'Suisei’s Glowsticks', 'You swing 50% faster for 3 seconds after you slide.'],
  ['akris', 'spoon', 2, 'Anya’s Kris', 'Your critical hits deal 60% more damage.'],
  ['broom', 'spoon', 2, 'Old Broom', 'You deal 3% more damage for every room you’ve finished while holding this, up to 60%.'],
  ['dball', 'spoon', 2, 'Doro’s Football', 'Your third swing kicks a ball that chases foes and goes right through them.'],
  ['lstaff', 'spoon', 2, 'Luna’s Staff', 'Your special is 70% stronger, but your swings hit 20% less hard.'],
  ['flog', 'spoon', 2, 'Fauna’s Log', 'Your third swing stuns foes, and you deal 35% more damage to foes who are stunned, slowed or can’t move.'],
  ['iwrench', 'spoon', 2, 'Ina’s Wrench', 'Everyone who follows you hits 70% harder, but you deal 10% less damage yourself.'],
  ['beemet', 'spoon', 2, 'Flaming Bee', 'Your critical hits have a 25% chance to make a big explosion.'],
  ['flamer', 'spoon', 2, 'Roboco’s Flamethrower', 'Your swings burn foes for half of your power, and burning foes take 15% more damage from you.'],
  ['kmaul', 'spoon', 2, 'Kaela’s Big Hammer', 'You deal 50% more damage, but you swing 30% slower.', { dmgp: 50, haste: -30 }],
  ['crowbar', 'spoon', 1, 'Anya’s Crowbar', { dmgp: 14, crit: 6 }], ['hpunch', 'spoon', 1, 'Hajime’s Punch', 'You deal 25% more damage to foes who are right next to you.'], ['sguitar', 'spoon', 1, 'Suisei’s Guitar', { haste: 14, steam: 1.5 }], ['gwand', 'spoon', 1, 'Gura’s Wand', { boil: 25, regen: 1 }], ['hmusc', 'spoon', 1, 'Haachama’s Muscles', { dmgp: 24, spd: -6 }],
  /* outfits */
  ['acrown', 'saucer', 2, 'Aki’s Crown', 'You gain 8% guard, and you deal 1% more damage for every 1% guard you have, up to 40%.', { guard: 8 }],
  ['fwizard', 'saucer', 2, 'Shadow Wizard Robe', 'You gain 3 more energy every second, and your special costs 8 less energy.', { regen: 3, cost: 8 }],
  ['kwizard', 'saucer', 2, 'Time Wizard Robe', 'Nothing can hurt you for one second after you use your special. This works once every 6 seconds.'],
  ['bunny', 'saucer', 2, 'Bunny Tako Costume', 'You can slide one more time in a row, and your slides recover 15% faster.', { dash: 15 }],
  ['tophat', 'saucer', 2, 'Top Hat and Monocle', 'You deal 2% more damage for every curio you’re holding, up to 40%.'],
  ['aspace', 'saucer', 2, 'Purple Space Suit', 'Your max health is 10% higher, and any healing you don’t need turns into a barrier.', { hpp: 10 }],
  ['cathood', 'saucer', 2, 'AZKi’s Cat Hoodie', 'You move 15% faster, and you swing 1% faster for every 1% speed you’ve gained, up to 45%.', { spd: 15 }],
  ['gradcap', 'saucer', 2, 'Graduation Cap', 'You gain 25% more experience.'],
  ['ghat', 'saucer', 2, 'Tall Wizard Hat', 'Each time you use your special, your swings hit 10% harder for 8 seconds. This adds up to 5 times.'],
  ['police', 'saucer', 2, 'Police Uniform', 'Any foe that hurts you is slowed down and takes 35% more damage from you for 5 seconds.'],
  ['goldc', 'saucer', 2, 'Golden Costume', 'You find 25% more coins, and you gain 1% guard for every 20 coins you’re holding, up to 25%.', { coin: 25 }],
  ['halo', 'saucer', 2, 'Little Halo', 'You heal 2% of your max health every 3 seconds during a fight.'],
  ['spiderc', 'saucer', 2, 'Spider Costume', 'Foes near you move slower, and you take 15% less damage from them.'],
  ['prop', 'saucer', 2, 'Propeller Hat', 'You deal 25% more damage while you’re moving.'],
  ['hats', 'saucer', 2, 'Way Too Many Hats', 'Your max health is 10% higher. It goes up by another 2% for every room you finish while wearing this, up to 50%.'],
  ['detect', 'saucer', 2, 'Detective Coat', 'Your critical chance goes up by 15%, and your critical hits give you 2 energy.', { crit: 15 }],
  ['rshades', 'saucer', 1, 'Roboco’s Sunglasses', { crit: 8, haste: 7 }], ['fishhat', 'saucer', 1, 'Fishing Hat', { coin: 25, hpp: 8 }], ['towel', 'saucer', 1, 'Fresh Towel', { hpp: 12, brew: 20 }], ['mshades', 'saucer', 1, 'Mori’s Sunglasses', { dmgp: 10, guard: 5 }], ['snorkel', 'saucer', 1, 'Diving Mask', { hpp: 12, regen: 1.5 }],
  /* charms */
  ['sheep', 'charm', 2, 'Kiara the Sheep', 'Every 8 seconds, everyone near you falls asleep for a moment.'],
  ['sbee', 'charm', 2, 'Shadow Bee', 'Three bees follow you around and sting your foes.'],
  ['dmeteor', 'charm', 2, 'Doro’s Meteor', 'Foes you beat have a 30% chance to explode and hurt everyone around them.'],
  ['cclock', 'charm', 2, 'Boxy Kronii', 'Your special only needs 1 second to get its full strength back, and not 3.'],
  ['idea', 'charm', 2, 'Miko’s Bright Idea', 'You get an extra reroll for your perks every 3 rooms.'],
  ['btako', 'charm', 2, 'Bae Tako', 'You deal 40% more damage while you have less than half of your health.'],
  ['gtako', 'charm', 2, 'Gura Tako', 'Every 20 hits, you heal 4% of your max health.'],
  ['itako', 'charm', 2, 'IRyS Tako', 'Your special goes off a second time at 40% of its strength. This works once every 2 seconds.'],
  ['ktako', 'charm', 2, 'Kiara Tako', 'The first time you drop below 30% of your health in a room, you burn everyone around you and heal 25% of your max health.'],
  ['mtako', 'charm', 2, 'Mori Tako', 'You beat ordinary foes at once when they drop below 15% of their health, and you deal 30% more damage to bosses who are that low.'],
  ['atako', 'charm', 2, 'Ame Tako', 'Every hit that isn’t critical raises your critical chance by 4% until you land one.'],
  ['ftako', 'charm', 2, 'Fauna Tako', 'The more energy you have, the harder you hit, up to 30% harder.'],
  ['utako', 'charm', 2, 'Mumei Tako', 'You deal 1% more damage for every perk you’ve taken, up to 35%.'],
  ['ttako', 'charm', 2, 'Kronii Tako', 'Shots from your foes fly 20% slower.'],
  ['musicbox', 'charm', 2, 'Luna’s Music Box', 'Everyone who follows you attacks 50% faster.'],
  ['wallet', 'charm', 2, 'Pomu’s Money', 'You find 15% more coins, and everything at Cecilia’s stall is 30% cheaper.', { coin: 15 }],
  ['gcoffee', 'charm', 1, 'Grem’s Coffee', { haste: 9, regen: 1.5 }], ['ukulele', 'charm', 1, 'Ame’s Ukulele', { dmgp: 8, spd: 6 }], ['shug', 'charm', 1, 'Shrimp Hug', { hpp: 10, sip: 1 }], ['gspin', 'charm', 1, 'Spinning Gura', { dash: 16, haste: 7 }], ['minai', 'charm', 1, 'Marching Ina', { boil: 18, spd: 6 }]
];
for (const [id, slot, r, n, e, fx] of GEAR3) { const o = { id, slot, r, n, d: typeof e === 'string' ? e : tellGear(e), c: '#dfe8f2' }; if (typeof e !== 'string' || fx) o.fx = fx || e; o.a = () => { if (slot === 'spoon') g.rotate(.25); const q = PICS['g_' + id]; pic('g_' + id, 40 * Math.min(1, 1.1 * (q?.h || 1) / (q?.w || 1)), 20) }; GEAR.push(o); GEAR_BY[id] = o }

/* ---------- what they do ---------- */
/* Q holds the short timers, because p is saved with the run. Only the two counts that last for a whole run (p.swept and p.hatN) and a few counters are kept on p */
const until = (k, n) => (Q[k] || 0) > T ? n : 0, closeTo = f => dist(f, p) < f.r + 95;
function gearCalc(s) {
  if (uniq('akris')) s.critx += .6; if (uniq('bunny')) s.dashes++; if (uniq('musicbox')) s.rate += .5; if (uniq('hats')) s.hp = Math.round(s.hp * (1 + Math.min(50, 10 + (p.hatN || 0) * 2) / 100));
}
const gearGuard = () => uniq('goldc') ? Math.min(25, p.coins / 20) : 0;
{
  const pw = gearPower, ht = gearHit, hs = gearHaste, fr = gearFriend, start = gearOnStart, clear = gearOnClear, tick = gearTick, onH = gearOnHit, onS = gearOnSwing, hurtBy = gearOnHurt;
  gearPower = () => pw() + (uniq('mdrum') ? until('drum', .08 * (Q.drumN || 0)) : 0) + (uniq('broom') ? Math.min(.6, (p.swept || 0) * .03) : 0) + (uniq('iwrench') ? -.1 : 0) + (uniq('acrown') ? Math.min(.4, S.guard / 100) : 0) + (uniq('tophat') ? Math.min(.4, p.cur.length * .02) : 0) + (uniq('prop') && p.walk ? .25 : 0)
    + (uniq('btako') && p.hp < S.hp * .5 ? .4 : 0) + (uniq('ftako') ? .3 * p.steam / 100 : 0) + (uniq('utako') ? Math.min(.35, Object.values(p.perks).reduce((a, b) => a + b, 0) * .01) : 0);
  gearHit = (f, src) => { const low = f.hp / f.max; return ht(f, src) + (uniq('dwhip') && f.whipT > T ? Math.min(.4, (f.whip || 0) * .04) : 0) + (uniq('caxe') ? .6 * clamp(1 - low, 0, 1) : 0) + (uniq('flog') && (f.stun > 0 || f.slow > 0 || f.ice > 0 || f.ch > 0) ? .35 : 0) + (uniq('flamer') && f.sc > 0 ? .15 : 0) + (uniq('hpunch') && closeTo(f) ? .25 : 0) + (uniq('police') && f.wanted > T ? .35 : 0) + (uniq('mtako') && isBoss(f) && low < .15 ? .3 : 0) + (uniq('lstaff') && src === 'spoon' ? -.2 : 0) + (uniq('lstaff') && src === 'steam' ? .7 : 0) + (uniq('ghat') && src === 'spoon' ? until('hat', .1 * (Q.hatN || 0)) : 0) };
  gearHaste = () => hs() + (uniq('plights') ? until('glow', 50) : 0) + (uniq('cathood') ? clamp(S.spd, 0, 45) : 0);
  gearFriend = () => fr() + (uniq('iwrench') ? .7 : 0);
  gearOnHit = (f, d, crit, o) => {
    onH(f, d, crit, o); const swung = (o.src || 'spoon') === 'spoon', third = swung && p.combo === 2; if (o.echo) return; /* shots don’t go through onHeavy, so the third swing is worked out here */
    if (third && uniq('mdrum') && !until('beat', 1)) { Q.beat = T + .15; Q.drumN = until('drum', 1) ? Math.min(5, (Q.drumN || 0) + 1) : 1; Q.drum = T + 6 } if (third && uniq('flog')) stun(f, .7);
    if (uniq('dwhip')) { f.whip = f.whipT > T ? Math.min(10, (f.whip || 0) + 1) : 1; f.whipT = T + 4 }
    if (uniq('flamer') && swung) addScald(f, .5);
    if (uniq('atako')) p.clue = crit ? 0 : Math.min(100, (p.clue || 0) + 4);
    if (uniq('detect') && crit) p.steam = Math.min(100, p.steam + 2);
    if (uniq('gtako') && (p.bite = (p.bite || 0) + 1) % 20 === 0) heal(S.hp * .04, 1);
    if (uniq('beemet') && crit && !until('bee', 1) && Math.random() < .25) { Q.bee = T + .3; pop(f.x, f.y, 110, 2.4) }
    if (uniq('mtako') && !isBoss(f) && !f.dead && f.kind !== 'dummy' && f.kind !== 'tap' && !f.safe && !(f.shield > 0) && !f.floor && f.hp > 0 && f.hp < f.max * .15) { num(f.x, f.y - f.r - 18, 'Reaped', '#ffb8d0', 1); f.hp = 0 }
  };
  gearOnSwing = (a, heavy) => {
    onS(a, heavy);
    if (heavy && uniq('gsword')) shotAt(p.x + Math.cos(a) * 20, p.y + Math.sin(a) * 20, a, 620, { m: 1.7, r: 26, t: .6, pierce: 1, look: 'slash', dart: '#dfe8ee' });
    if (heavy && uniq('dball')) { shotAt(p.x, p.y, a, 430, { m: 1.3, r: 14, t: 1.6, pierce: 1, seek: 7, look: 'football', dart: '#fff' }); as('kick').snd(220, .1, 'square', .05, 120) }
    if (uniq('plaser') && (p.lasN = (p.lasN || 0) + 1) % 5 === 0) gearLaser(a);
  };
  gearOnHurt = () => { hurtBy(); if (uniq('ktako') && !Q.phx && p.hp > 0 && p.hp < S.hp * .3) { Q.phx = 1; heal(S.hp * .25, 1); ring(p.x, p.y, 190, '#ff9d6b'); puff(p.x, p.y, '#ffb43f', 30, 280); as('saved').tune(523, 784, 1047); for (const f of around(p.x, p.y, 190)) { hurt(f, 2.5, { src: 'pop', kb: 380 }); addScald(f, 2) } } };
  gearOnStart = () => { start(); Q.phx = 0; Q.sheep = T + 4; Q.halo = T + 3; for (const k of ['drum', 'beat', 'glow', 'hat', 'bee', 'twice', 'stopw']) Q[k] = 0 };
  gearOnClear = () => { clear(); let fresh = 0; if (uniq('broom')) p.swept = (p.swept || 0) + 1; if (uniq('hats')) { p.hatN = (p.hatN || 0) + 1; fresh = 1 } if (uniq('idea') && (p.idea = (p.idea || 0) + 1) % 3 === 0) { p.rerolls++; num(p.x, p.y - 34, '+1 reroll', '#ffdc7e', 1) } if (fresh) recalc() };
  gearTick = dt => {
    tick(dt); const fight = !stage.done && foes.some(f => !f.dead);
    if (uniq('halo') && fight && T > (Q.halo || 0)) { Q.halo = T + 3; if (p.hp < S.hp) heal(S.hp * .02, 1) }
    if (uniq('sheep') && fight && T > (Q.sheep || 0) && near(210)) { Q.sheep = T + 8; ring(p.x, p.y, 210, '#fff6e4'); as('sheep').snd(420, .3, 'triangle', .07, 300); for (const f of around(p.x, p.y, 210)) { stun(f, 1.3); num(f.x, f.y - f.r - 14, 'Zzz', '#dfe8f2', 1) } }
    if (uniq('spiderc')) for (const f of foes) if (!f.dead && dist(f, p) < 190) f.slow = Math.max(f.slow, .25);
    if (uniq('ttako')) for (const s of shots) if (!s.mine && !s.lazy) { s.lazy = 1; s.vx *= .8; s.vy *= .8; s.t /= .8 }
  };
}
/* a laser across the room: everyone close to the line gets hit once */
function gearLaser(a) {
  const x = p.x, y = p.y, L = 620, ux = Math.cos(a), uy = Math.sin(a); as('laser').snd(900, .2, 'sawtooth', .05, 300);
  vfxAdd({ t: .28, top(u) { g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = (1 - u) * .9; line('#8fd6ee', 22 * (1 - u) + 4, 24, 0, L, 0); line('#ffffff', 9 * (1 - u) + 2, 24, 0, L, 0); g.restore(); g.globalAlpha = 1 } });
  for (const f of foes.slice()) { if (f.dead) continue; const dx = f.x - x, dy = f.y - y, t = dx * ux + dy * uy, q = Math.abs(dx * uy - dy * ux); if (t > -10 && t < L + f.r && q < f.r + 20) hurt(f, 1.9, { src: 'toss', ang: a, kb: 160 }) }
}
/* the rest of the moments */
{ const h = onSlide; onSlide = function () { h(); if (uniq('plights')) Q.glow = T + 3 } }
{ const h = noteHurt; noteHurt = function (d, by, how) { h(d, by, how); if (uniq('police') && by && !by.dead && by.hp > 0) { by.wanted = T + 5; by.slow = Math.max(by.slow || 0, 3); num(by.x, by.y - by.r - 16, 'Wanted', '#ffdc7e', 1) } } }
Object.assign(SHOT_LOOK, {
  slash(s) { g.save(); g.translate(s.x, s.y); g.rotate(Math.atan2(s.vy, s.vx)); g.globalAlpha *= Math.min(1, s.t * 4); ol('#dfe8ee', 'M-14 -30 Q26 -22 26 0 Q26 22 -14 30 Q8 14 8 0 Q8 -14 -14 -30Z', 1.6); g.restore() },
  football(s) { g.save(); g.translate(s.x, s.y); g.rotate(T * 14); oe(0, 0, s.r, s.r, '#ffffff', 1.6); ell(0, 0, 4.6, 4.6, INK); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ell(Math.cos(a) * s.r * .8, Math.sin(a) * s.r * .8, 2.8, 2.8, INK) } g.restore() }
});
{ const h = onKill; onKill = function (f) { h(f); if (uniq('dmeteor') && Math.random() < .3) { const { x, y } = f; after(.08, () => { if (live()) pop(x, y, 130, 2) }) } } }
{ const h = perkOver; perkOver = function (n) { h(n); if (uniq('aspace') && n > 0) p.cream = Math.max(p.cream, Math.min(S.hp * .35, p.cream + n)) } }
{ const h = gain; gain = function (n) { h(uniq('gradcap') ? n * 1.25 : n) } }
{ const h = onSpecial; onSpecial = function () { h(); if (uniq('kwizard') && !until('stopw', 1)) { Q.stopw = T + 6; p.inv = Math.max(p.inv, 1); ring(p.x, p.y, 46, '#8fb4ff') } if (uniq('ghat')) { Q.hatN = until('hat', 1) ? Math.min(5, (Q.hatN || 0) + 1) : 1; Q.hat = T + 8 } if (uniq('itako') && !until('twice', 1)) { Q.twice = T + 2; after(.45, () => { if (live() && p.hp > 0) burst(true, .4) }) } } }

/* ---------- what it looks like on you: see the top of wear.js ---------- */
{
  const wizard = c => ({ s: 'head', f() { ol(c, 'M-34 16 Q-42 40 -38 56 Q-9 62 20 56 Q24 40 16 16 Q-9 26 -34 16Z'); hood(c); ol(c, 'M-34 -26 Q-16 -62 10 -56 Q0 -44 12 -28Z', 1.6) } }), cloakedHat = (c, b) => () => { oe(-9, -17, 46, 8, c); ol(c, 'M-32 -18 Q-22 -44 -14 -66 Q-2 -76 12 -62 Q0 -58 6 -40 Q10 -28 14 -18Z'); box(b, -31, -24, 44, 6, 0) };
  Object.assign(WEAR, {
    acrown: { s: 'head', f: () => crownHat('#ffd257', 1.2) }, fwizard: wizard('#a9d94a'), kwizard: wizard('#3f5fd0'),
    bunny: { s: 'head', f() { suit('#a03cc0', '#d890f0'); hood('#a03cc0'); const e = pointy('#a03cc0', 36), q = Math.sin(T * 8) * .06; e(-22, -.2 + q); e(4, .22 - q) } },
    tophat: { s: 'head', f() { ob('#f4f6fa', -29, -62, 40, 42, 3); box('#5a6375', -29, -32, 40, 8, 0); oe(-9, -19, 36, 6, '#f4f6fa'); g.strokeStyle = '#d9a83a'; g.lineWidth = 2.6; g.beginPath(); g.arc(9, 0, 9, 0, TAU); g.stroke(); stroke('#d9a83a', 1.6, 'M17 5 Q24 16 18 28') } },
    aspace: { s: 'head', f() { suit('#e8edf4', '#b9a4e8'); const a = g.globalAlpha; g.globalAlpha = a * .3; ell(-9, -10, 41, 39, '#b48af0'); g.globalAlpha = a; g.strokeStyle = '#e8edf4'; g.lineWidth = 4; g.beginPath(); g.ellipse(-9, -10, 41, 39, 0, 0, TAU); g.stroke() } },
    cathood: { s: 'head', f() { suit('#ff9ac8', '#ffd6ea'); hood('#ff9ac8'); const e = pointy('#ff9ac8', 20); e(-30, -.35); e(10, .35) } },
    gradcap: { s: 'head', f() { dome('#2f7fc4'); ol('#3f97e0', 'M-52 -36 L-9 -54 L36 -36 L-9 -20Z'); stroke('#ffdc7e', 2.6, 'M-9 -37 Q20 -36 26 -14'); ell(26, -12, 4, 6, '#ffdc7e') } },
    ghat: { s: 'head', f: cloakedHat('#7d8290', '#5a5f6c') }, police: { s: 'head', f() { suit('#2f4a80', '#4a68a8'); ol('#26396a', 'M-44 -22 Q-42 -46 -9 -46 Q26 -46 26 -22 Q-9 -14 -44 -22Z'); box('#1a2648', -40, -22, 62, 7, 2); g.fillStyle = '#ffdc7e'; star5(g, -9, -33, 8); shades('#14141c') } },
    goldc: { s: 'head', f() { suit('#ffc94d', '#fff1b8'); hood('#ffc94d', { rim: '#fff1b8' }); glowAt(-9, -10, 46, '#ffe27a', .35) } }, halo: { s: 'top', f() { g.strokeStyle = '#ffdc7e'; g.lineWidth = 5; g.beginPath(); g.ellipse(-9, -54 + Math.sin(T * 2) * 2, 22, 6, 0, 0, TAU); g.stroke() } },
    spiderc: { s: 'head', b: () => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) stroke(INK, 5, `M-9 34 Q${-9 + s * 34} ${8 + i * 16} ${-9 + s * 50} ${34 + i * 12}`) }, f() { suit('#2c2a36', '#e2483f'); hood('#2c2a36'); for (const x of [-18, 0]) { oe(x, -30, 6, 6, '#e2483f'); ell(x, -30, 2.4, 2.4, INK) } } },
    prop: { s: 'head', f() { dome('#d8455c'); poly('#4f9bd8', 'M-9 -38 Q10 -38 20 -12 L4 -12Z'); poly('#ffd257', 'M-9 -38 Q-20 -30 -22 -12 L4 -12Z'); line(INK, 4, -9, -38, -9, -48); const k = Math.cos(T * 16) * 26; line('#8fd6ee', 6, -9 - k, -49, -9 + k, -49); ell(-9, -49, 4, 4, '#ffd257') } },
    hats: { s: 'head', f() { for (let i = 0; i < 5; i++) ol(i % 2 ? '#4a4452' : '#37323e', `M${-38 + i * 2} ${-14 - i * 13} Q${-36 + i * 2} ${-38 - i * 13} -9 ${-38 - i * 13} Q${20 - i * 2} ${-38 - i * 13} ${22 - i * 2} ${-14 - i * 13} Q-9 ${-22 - i * 13} ${-38 + i * 2} ${-14 - i * 13}Z`, 1.6); for (const s of [-26, 8]) poly('#37323e', `M${s - 8} -84 L${s + (s < 0 ? -4 : 4)} -104 L${s + 8} -86Z`) } },
    detect: { s: 'head', f() { suit('#c99a5a', '#fff6e4'); ol('#d8455c', 'M-12 20 L-6 20 L-4 40 L-9 46 L-14 40Z', 1.2); dome('#b98a4e'); ol('#a5763c', 'M10 -14 Q32 -14 34 -6 Q22 -5 8 -8Z'); ol('#a5763c', 'M-28 -14 Q-50 -14 -52 -6 Q-40 -5 -26 -8Z') } },
    rshades: { s: 'face', f: () => shades('#14141c') }, mshades: { s: 'face', f: () => shades('#2f7fb8') }, fishhat: { s: 'head', f: () => capW('#3f6f4a', '#2c5236') }, towel: { s: 'head', f() { ol('#fff', 'M-40 8 Q-46 -42 -9 -42 Q28 -42 22 8 L10 6 Q14 -16 -9 -16 Q-32 -16 -28 6Z'); stroke('#8fd6ee', 3, 'M-39 0 L-29 0 M11 0 L22 0') } },
    snorkel: { s: 'face', f() { ob('#2a2c36', -24, -11, 44, 22, 9); const a = g.globalAlpha; g.globalAlpha = a * .75; box('#8fd6ee', -19, -7, 34, 14, 6); g.globalAlpha = a; stroke('#ffb43f', 5, 'M22 6 Q32 4 30 -34') } }
  });
  const hammer = (c, d, s) => () => malletArt(c, d, s);
  Object.assign(HELD, {
    gsword: () => { ob('#5a4a3a', -12, -4, 20, 8, 2); ob('#ffd257', 8, -13, 5, 26, 2); ol('#cfd8e0', 'M13 -11 H60 L72 0 L60 11 H13Z', 1.8); line('#fff', 2.4, 18, -5, 58, -5) }, plaser: () => { oe(36, 0, 22, 16, '#a98ad0'); for (const y of [-5, 5]) ell(44, y, 3, 3.6, INK); glowAt(62, 0, 18, '#8fd6ee', .7) },
    dwhip: () => { shaft('#5a3a2a', 14, 7); const q = Math.sin(T * 5) * 6; stroke(INK, 7, `M14 0 Q34 ${-18 + q} 48 0 Q60 ${16 - q} 70 ${-4 + q}`); stroke('#8a5a3c', 3.6, `M14 0 Q34 ${-18 + q} 48 0 Q60 ${16 - q} 70 ${-4 + q}`) }, caxe: () => { shaft('#2f4a80', 50); ol('#9fd0f4', 'M34 -6 Q28 -28 54 -32 Q66 -10 54 18 Q36 14 34 4Z', 1.7); g.fillStyle = '#fff'; star5(g, 48, -8, 7) },
    mdrum: () => { shaft('#e8c79b', 48, 5); oe(50, 0, 10, 10, '#f0803c') }, plights: () => { for (const [y, c] of [[-9, '#6bb8ff'], [9, '#8fe0ff']]) { line(INK, 11, -4, y * .4, 16, y * .7); line(INK, 11, 16, y * .7, 60, y); line(c, 7, 16, y * .7, 58, y); line('#fff', 2.6, 18, y * .7, 56, y) } }, akris: () => { ob('#7a4a2e', -10, -4, 20, 8, 3); ol('#d9c9f0', 'M12 -6 Q20 -12 28 -5 Q36 2 44 -5 Q52 -10 64 0 Q52 6 44 5 Q36 10 28 5 Q20 0 12 6Z', 1.5) },
    broom: () => { shaft('#a5763c', 40, 5); ol('#e0b04a', 'M38 -7 Q56 -18 68 -17 V17 Q56 18 38 7Z', 1.7); box('#d8455c', 40, -9, 5, 18, 0); for (const y of [-9, 0, 9]) line('#b98a2e', 1.6, 50, y * .7, 66, y) }, dball: () => { oe(34, 0, 17, 17, '#fff'); ell(34, 0, 6, 6, INK); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ell(34 + Math.cos(a) * 14, Math.sin(a) * 14, 3.4, 3.4, INK) } },
    lstaff: () => { shaft('#f0b8d8', 46, 5); g.fillStyle = INK; star5(g, 54, 0, 17); g.fillStyle = '#ff6fc0'; star5(g, 54, 0, 12.5); glowAt(54, 0, 28, '#ff9ad8', .7) }, flog: () => { ob('#8a5a3a', 0, -12, 62, 24, 8); oe(62, 0, 6, 11, '#e8c79b'); ell(62, 0, 3, 6, '#c99a6a') }, iwrench: () => { line(INK, 13, -6, 0, 42, 0); line('#9aa6b8', 8, -6, 0, 42, 0); ol('#9aa6b8', 'M40 -8 Q46 -20 64 -16 L56 -7 V7 L64 16 Q46 20 40 8Z', 1.8) },
    beemet: () => { glowAt(40, 0, 36, '#ff8a2c', .8); oe(40, 0, 17, 15, '#ffc94d'); for (const x of [34, 44]) line(INK, 4, x, -11, x, 11); ell(50, -3, 2.4, 3, INK) }, flamer: () => { ob('#d8455c', -10, -8, 34, 16, 4); ob('#5a6375', 24, -5, 28, 10, 2); const q = Math.sin(T * 18) * 4; ol('#ff8a2c', `M52 -6 Q66 ${-12 + q} 74 0 Q66 ${12 + q} 52 6Z`, 1.2); ell(58, 0, 5, 4, '#ffe27a') }, kmaul: hammer('#8d96a8', '#d8354a', 1.15),
    crowbar: () => { line(INK, 11, -8, 0, 50, 0); stroke(INK, 11, 'M50 0 Q64 0 62 -16'); line('#d8354a', 6.4, -8, 0, 50, 0); stroke('#d8354a', 6.4, 'M50 0 Q64 0 62 -14') }, hpunch: () => handArt('#ffe0d0'), hmusc: () => handArt('#ffcf9a'), sguitar: () => { line(INK, 9, -10, 0, 30, 0); line('#2a3a5a', 5.6, -10, 0, 30, 0); ol('#4f9be8', 'M26 -10 Q36 -22 42 -11 Q50 -22 62 -16 Q56 0 62 16 Q50 22 42 11 Q36 22 26 10Z', 1.8); ell(44, 0, 6, 6, '#1a2648'); for (const y of [-1.6, 1.6]) line('#fff', 1, -8, y, 52, y) }, gwand: () => { shaft('#8a5a3c', 48, 5); oe(52, 0, 10, 10, '#4fb0e8'); glowAt(52, 0, 24, '#8fd6ee', .7) }
  });
}
