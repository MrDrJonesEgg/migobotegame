/* Penlight Knights: eighty more curios. The plain ones only have fx, and their descriptions are written from the numbers. */
const FX_YOU = { dmgp: v => v > 0 ? `deal ${v}% more damage` : `deal ${-v}% less damage`, haste: v => v > 0 ? `swing ${v}% faster` : `swing ${-v}% slower`, spd: v => v > 0 ? `move ${v}% faster` : `move ${-v}% slower`, guard: v => v > 0 ? `have ${v}% more guard` : `have ${-v}% less guard`, hpf: v => v > 0 ? `have ${v} more max health` : `have ${-v} less max health`, tea: v => `can carry ${v} more boba`, sip: v => `heal ${v} health for each foe you beat`, coin: v => `find ${v}% more coins`, luck: () => 'find rarer items a little more often' };
const FX_YOUR = { crit: v => `Your critical chance is ${v}% higher.`, critx: v => `Your critical hits deal ${v}% more damage.`, reachp: v => `Your swings reach ${Math.abs(v)}% ${v < 0 ? 'less far' : 'further'}.`, steam: v => `Each hit gives you ${v} more energy.`, regen: v => `You slowly gain energy, at about ${v} a second.`, brew: v => `Your boba heals ${v}% more.`, friend: v => `Everyone who follows you hits ${v}% harder.`, slide: v => `Your slides hit ${v}% harder.`, boil: v => `Your special is ${v}% stronger.`, dash: v => `Your slide comes back ${v}% sooner.`, shot: v => `Your extra shots hit ${v}% harder.` };
function tellFx(fx) { const you = Object.keys(fx).filter(k => FX_YOU[k]), good = you.filter(k => fx[k] > 0).map(k => FX_YOU[k](fx[k])), poor = you.filter(k => fx[k] < 0).map(k => FX_YOU[k](fx[k])), j = l => l.length > 2 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l.join(' and '), rest = Object.keys(fx).filter(k => FX_YOUR[k]).map(k => FX_YOUR[k](fx[k])); return [good.length ? `You ${j(good)}${poor.length ? `, but you ${j(poor)}` : ''}.` : '', ...rest, !good.length && poor.length ? `You also ${j(poor)}.` : ''].filter(Boolean).join(' ') }
const PLAIN = [
  ['juice', 0, 'sweet', 'Gura’s Juice Box', { hpf: 12, brew: 10 }], ['workout', 0, 'party', 'Gura’s Workout', { dmgp: 8 }], ['homework', 0, 'toy', 'Gura’s Homework', { crit: 6 }], ['phones', 0, 'storm', 'Gura’s Headphones', { haste: 7 }], ['granny', 0, 'sew', 'Grandma Gura', { guard: 7, spd: -4 }], ['squish', 0, 'toy', 'Squished Gura', { hpf: 9, guard: 3 }],
  ['toast', 0, 'sweet', 'Bread Ame', { hpf: 16 }], ['paper', 0, 'party', 'Ame’s Newspaper', { luck: 1, coin: 6 }], ['floss', 0, 'party', 'Flossing Ame', { spd: 6, haste: 4 }], ['headset', 1, 'toy', 'Ame’s Headset', { crit: 7, critx: 20 }], ['car', 0, 'toy', 'Ame’s Car', { spd: 10 }], ['corgi', 0, 'toy', 'Ame on Wheels', { slide: 25 }], ['partyh', 0, 'party', 'Party Ame', { coin: 14 }], ['wide', 0, 'sew', 'Wide Ame', { reachp: 8 }],
  ['ratdoll', 0, 'fire', 'Lumpy Bae', { dmgp: 13, hpf: -8 }], ['peekb', 0, 'toy', 'Peeking Bae', { crit: 5, spd: 4 }], ['bed', 0, 'storm', 'Bibi’s Bed', { regen: 1.2 }], ['cart', 0, 'party', 'Botan’s Shopping Cart', { coin: 12, spd: 4 }], ['babyc', 0, 'fire', 'Baby Coco', { dmgp: 6, hpf: 6 }], ['clapc', 0, 'party', 'Clapping Cecilia', { haste: 5, steam: .8 }], ['violin', 1, 'storm', 'Cecilia’s Violin', { regen: 2, haste: 7 }],
  ['nap', 0, 'sweet', 'Sleepy Choco', { brew: 15, hpf: 6 }], ['bones', 0, 'sew', 'Resting Deadbeat', { hpf: 22, haste: -4 }], ['cow', 0, 'sweet', 'Fauna the Cow', { hpf: 18 }], ['icec', 0, 'sweet', 'Fauna’s Ice Cream', { tea: 1 }], ['trucker', 0, 'toy', 'Trucker Fauna', { spd: 6, dmgp: 4 }], ['specs', 0, 'toy', 'Fubuki’s Tiny Glasses', { luck: 1, crit: 3 }], ['coolf', 0, 'fire', 'Cool Flare', { dmgp: 9 }],
  ['stonks', 1, 'party', 'Business Grem', { coin: 25, luck: 1 }], ['pancake', 0, 'sweet', 'Squished Grem', { slide: 15, dash: 7 }], ['cone', 0, 'sweet', 'Grem Cone', { haste: 8 }], ['club', 1, 'party', 'The Gremtlemen', { friend: 30 }], ['beach', 0, 'storm', 'Ina at the Beach', { regen: 1, boil: 8 }], ['cook', 1, 'sweet', 'Ina’s Kitchen', { sip: 1, hpf: 6 }], ['roomba', 0, 'toy', 'Ina on a Roomba', { slide: 20, spd: 3 }],
  ['ragei', 1, 'fire', 'Iroha’s Keyboard', { dmgp: 18, guard: -6 }], ['plank', 1, 'fire', 'IRyS Doing Planks', { dmgp: 7, critx: 25 }], ['fangs', 1, 'fire', 'Vampire Kiara', { sip: 2, hpf: -10 }], ['tiger', 0, 'fire', 'Kiara the Tiger', { haste: 6, crit: 3 }], ['approve', 0, 'party', 'Korone Approves', { dmgp: 5, haste: 4 }], ['crate', 0, 'sew', 'Koyori’s Carrier', { guard: 9, spd: -5 }], ['snowl', 0, 'storm', 'Padoru Lamy', { brew: 10, boil: 8 }],
  ['band', 1, 'party', 'Mio’s Guitar', { steam: 2, shot: 15 }], ['sheriff', 0, 'party', 'Sheriff Mumei', { crit: 4, dmgp: 4 }], ['pianom', 0, 'storm', 'Mumei’s Piano', { boil: 14 }], ['bento', 0, 'sweet', 'Nene in Bed', { hpf: 10, brew: 8 }], ['peace', 0, 'sweet', 'Okayu’s Peace Sign', { luck: 1, hpf: 7 }], ['bounce', 0, 'toy', 'Bouncy Pekora', { dash: 14 }], ['slinger', 0, 'toy', 'Shiori’s Snowball', { shot: 18 }],
  ['htoast', 0, 'sweet', 'Hajime’s Breakfast', { hpf: 14, haste: 5 }], ['mocolap', 0, 'toy', 'Mococo’s Laptop', { coin: 16, crit: 4 }]
];
const FANCY = [
  { id: 'shades2', r: 1, t: 'party', n: 'Hajime’s Shades', d: 'Every fourth hit with your swing lands a second time for 60% of its damage.' },
  { id: 'baubau', r: 1, t: 'storm', n: 'Bau Bau', d: 'Your special also lets out a loud bark. It pushes every foe around you away and slows them down for 3 seconds.' },
  { id: 'dinog', r: 1, t: 'fire', n: 'Dino Gura', d: 'After you get hit, your next swing deals 150% more damage.' },
  { id: 'inkmelt', r: 1, t: 'storm', n: 'Melted Ina', d: 'Foes you beat leave a puddle of ink that hurts other foes and slows them down.' },
  { id: 'spacea', r: 1, t: 'toy', n: 'Ame in Space', d: 'The first time you hit a foe, it’s stunned for a moment.' },
  { id: 'tpose', r: 1, t: 'storm', n: 'T-posing Kronii', d: 'You deal 3% more damage for every room you finish without getting hit, up to 30%.' },
  { id: 'mike', r: 1, t: 'party', n: 'Mori’s Microphone', d: 'You swing 40% faster for 4 seconds after you use your special.' },
  { id: 'meltw', r: 0, t: 'sweet', n: 'Melting Watame', d: 'You gain a barrier worth 20% of your max health whenever you drink boba.' },
  { id: 'agent', r: 1, t: 'party', n: 'Agent Zeta', d: 'You deal 20% more damage to foes with crowns, and they drop twice as many coins.' },
  { id: 'shockv', r: 0, t: 'storm', n: 'Shocked Vivi', d: 'When you get hit, you zap up to six foes around you.' },
  { id: 'ride', r: 1, t: 'toy', n: 'Tako Mobile', d: 'You slide 25% further, and nothing can hurt you for a moment after each slide.' },
  { id: 'binned', r: 0, t: 'party', n: 'Tako Bin', d: 'The eggs you break explode and hurt every foe around them.' },
  { id: 'blockt', r: 1, t: 'sew', n: 'Tako Block', d: 'You gain a barrier worth 12% of your max health at the start of every room.' },
  { id: 'crayon', r: 1, t: 'sweet', n: 'Raora’s Crayons', d: 'Your swings take turns burning, chilling and slowing the foes they hit.' },
  { id: 'fwork', r: 1, t: 'party', n: 'Polka’s Fireworks', d: 'Every 20th foe you beat sets off a huge explosion.' },
  { id: 'scheme', r: 1, t: 'fire', n: 'Pekora’s Evil Plan', d: 'Ordinary foes show up with 12% of their health already missing.' },
  { id: 'rocketp', r: 1, t: 'fire', n: 'Pekora’s Rocket', d: 'Your third swing also launches a small rocket that chases a foe and explodes.' },
  { id: 'echo', r: 2, t: 'storm', n: 'Nerissa’s Echo', d: 'Your special happens again a second later, at 40% of its strength.' },
  { id: 'cozy', r: 0, t: 'sew', n: 'Cozy Mococo', d: 'You heal 5% of your health every time you walk into a new room.' },
  { id: 'munch', r: 0, t: 'sweet', n: 'Mococo’s Snack', d: 'Each burger you eat makes you deal 8% more damage until the end of the room. This stacks up to 4 times.' },
  { id: 'rescue', r: 2, t: 'sew', n: 'Princess Liz', d: 'If a hit would beat you, it leaves you with 1 health instead. This works once per level.' },
  { id: 'redo', r: 1, t: 'toy', n: 'Curious Kronii', d: 'You get two extra rerolls for your perks on every level.' },
  { id: 'pompom', r: 0, t: 'party', n: 'Cheering Risu', d: 'Every 40th hit heals 5% of your health.' },
  { id: 'rind', r: 0, t: 'sew', n: 'Reine in a Melon', d: 'You have 25% more guard while you have less than 35% of your health.' },
  { id: 'pounce', r: 0, t: 'party', n: 'Cat Raora', d: 'Your critical hits sometimes make a foe drop a coin.' },
  { id: 'gravity', r: 1, t: 'storm', n: 'Dancing Sana', d: 'Your special pulls in every foe nearby before it goes off.' },
  { id: 'selfie', r: 2, t: 'party', n: 'Selfie with Sora', d: 'You deal 25% more damage to bosses.' },
  { id: 'hum2', r: 1, t: 'storm', n: 'Humming Suisei', d: 'Your critical hits give you 4 more energy.' },
  { id: 'imp', r: 0, t: 'fire', n: 'Little Devil Towa', d: 'Your hits have a 15% chance to burn foes.' },
  { id: 'world', r: 1, t: 'party', n: 'Worldwide Haachama', d: 'You deal 3% more damage for each different kind of room you’ve finished on this run.' },
  { id: 'jolly', r: 0, t: 'sweet', n: 'Happy Grem', d: 'You find 3 extra coins after every room.' },
  { id: 'royal2', r: 1, t: 'sweet', n: 'Wiggling Luna', d: 'Every eighth time a follower hits something, you heal 1% of your health.' },
  { id: 'undead', r: 1, t: 'fire', n: 'Zombie Ollie', d: 'You heal 2% of your health for each foe you beat while you have less than 40% of your health.' },
  { id: 'jig', r: 1, t: 'sew', n: 'Griddying Shiori', d: 'Foes that you slide through take 25% more damage for 4 seconds.' },
  { id: 'visor', r: 1, t: 'storm', n: 'Robot Mode', d: 'You fire a beam of light at the closest foe every 5 seconds.' }
];
for (const [id, r, t, n, fx] of PLAIN) CURIOS.push({ id, r, t, n, fx, d: tellFx(fx) }); CURIOS.push(...FANCY);
for (const o of CURIOS.slice(81)) { CUR_BY[o.id] = o; o.a = () => { const q = PICS['q_' + o.id]; pic('q_' + o.id, 38 * Math.min(1, 1.1 * (q?.h || 1) / (q?.w || 1)), 19) } }
const RETOLD = { lump: 'You swing 25% faster while you have more than 80% of your health.', skate: 'You run 30% faster for a moment after each slide.', jaw: 'You deal 2% more damage for every room you finish while holding this, up to 40%.', receipt: 'You deal 1% more damage for every 8 coins you’ve spent on this run, up to 40%.', marble: 'Your damage is random. A hit can do as little as 60% of its damage, or as much as twice.', lens: 'You deal more damage the further away a foe is, up to 60% more.', thimble: 'You deal 35% more damage to foes who are right next to you.', grater: 'Each time you hit the same foe, you hit it 4% harder than before, up to 48%.', chipped: 'You deal 50% more damage, but you lose a quarter of your max health.', spring: 'Your shots fly faster and hit 30% harder.', balloon: 'Your shots are much bigger and hit 45% harder, but they fly a little slower.', kaleido: 'Every fourth shot you fire is huge. It hits 75% harder and passes through foes.', teabag: 'Your special is 35% stronger.', die: 'You get a different large bonus in every room.', stampc: 'You get a free curio for every eighth room you finish.', seedl: 'If you look after her for seven rooms, she turns into two other curios.', cosy: 'Nothing can hurt you for 2 seconds after you drink boba, and you hit 30% harder for 8 seconds.', brace: 'Everyone who follows you attacks 25% faster.', sponge: 'You gain a barrier worth 14% of your max health after each room.', crane: 'Crowki collects coins for you, and brings you a burger after each room.', bellows: 'Burning foes take 75% more damage from it.', kite: 'The faster you move, the harder you hit, up to 40%.' };
for (const k in RETOLD) CUR_BY[k].d = RETOLD[k];
const COMBO_TOLD = { loaded: 'Your random damage is never lower than normal.', rainbow: 'Your beam of light splits into three, and your huge shots hit more than twice as hard.', gob: 'Bijou makes you stronger twice as quickly, up to 60%.', coil: 'Your shots curve much more sharply and hit 30% harder.', stream: 'Your swings reach 45% further instead of 30%, and you deal 15% more damage.', cuppa: 'Your special is 60% stronger if you use it with full energy.', crumpet: 'Your slides hit 60% harder.', roller: 'Your critical hits deal 90% more damage instead of 40%.', brunch: 'You hit 30% harder for 4 seconds whenever the alarm goes off.' };
for (const o of COMBOS) if (COMBO_TOLD[o.id]) o.d = COMBO_TOLD[o.id];
FAMILY.toy.d = 'Your shots are bigger and hit 60% harder, and everyone who follows you hits 40% harder.'; FAMILY.sweet.d = 'You swing 25% faster and move 15% faster, and foes sometimes drop sweets that give you energy.';

/* ---------- plain numbers ---------- */
function curioFx(s) {
  let cd = 0, sh = 0; for (const o of CURIOS) { const f = o.fx; if (!f || !C[o.id]) continue; cd += f.dmgp || 0; sh += f.shot || 0; s.haste += f.haste || 0; s.crit += f.crit || 0; s.critx += (f.critx || 0) / 100; s.hp += f.hpf || 0; s.guard = Math.min(72, s.guard + (f.guard || 0)); s.spd += f.spd || 0; s.reach *= 1 + (f.reachp || 0) / 100; s.steam += f.steam || 0; s.regen += f.regen || 0; s.brew *= 1 + (f.brew || 0) / 100; s.tea += f.tea || 0; s.sip += f.sip || 0; s.luck += (f.luck || 0) * .8; s.coin += (f.coin || 0) / 100; s.friend += (f.friend || 0) / 100; s.slide += (f.slide || 0) / 100; s.boil *= 1 + (f.boil || 0) / 100; s.dashCd *= 1 - (f.dash || 0) / 100 }
  s.hp = Math.max(20, s.hp); s.cd = cd / 100; s.shot = sh / 100; if (C.chipped) s.cd += .5; if (C.ride) s.dashT *= 1.25;
}
/* All of these are added together before they multiply anything, so a pile of them stays strong without getting out of hand. */
const curioPower = () => 1 + S.cd + (C.kite ? Math.min(.4, Math.max(0, S.spd) * .009) : 0) + (X.stream ? .15 : 0) + (C.jaw ? Math.min(X.gob ? .6 : .4, p.jaw * .02 * (X.gob ? 2 : 1)) : 0) + (C.receipt ? Math.min(.4, p.spent / 800) : 0) + (p.die === 'dmg' ? .4 : 0) + (p.boost > 0 ? .3 : 0) + (C.tpose ? Math.min(.3, (p.clean || 0) * .03) : 0) + (C.munch ? Math.min(4, p.ate || 0) * .08 : 0) + (C.world ? Object.keys(p.kinds || {}).length * .03 : 0) + gearPower();
function curioHit(f, src) {
  let k = 1, r = 1; if (C.grater && (src === 'spoon' || src === 'slide')) { f.grate = Math.min(12, (f.grate || 0) + 1); k += f.grate * .04; if (X.zest && f.grate % 4 === 0) addScald(f, 1.5) } if (C.marble) r = X.loaded ? rnd(1, 2.1) : rnd(.6, 2);
  if (C.lens) k += Math.min(.6, dist(f, p) / 800); if (C.thimble && dist(f, p) < f.r + 95) k += .35; if (C.agent && f.elite) k += .2; if (C.selfie && isBoss(f)) k += .25; if (C.jig && f.mark > T) k += .25; if (C.dinog && src === 'spoon' && p.revenge > T) { k += 1.5; if (!p.revUsed) { p.revUsed = 1; after(.05, () => { p.revenge = 0 }) } }
  return (k + gearHit(f, src)) * r;
}

/* ---------- moments: each of these runs next to the older ones ---------- */
const onHit1 = onHit; onHit = function (f, d, crit, o) {
  onHit1(f, d, crit, o); if (f.dead) return; if (C.shades2 && (o.src || 'spoon') === 'spoon' && !o.echo && (p.shadeN = (p.shadeN || 0) + 1) % 4 === 0) after(.09, () => { if (!f.dead && live()) { puff(f.x, f.y, '#ff9cc4', 6, 160); hurt(f, 0, { src: 'spoon', flat: d * .6, echo: 1, far: 1 }) } }); if (C.spacea && !f.met && !isBoss(f)) { f.met = 1; stun(f, .8) } if (C.imp && Math.random() < .15) addScald(f, .5);
  if (C.crayon && !o.echo) { const k = p.combo; if (k === 0) addScald(f, .35); else if (k === 1) addChill(f, 1); else f.slow = Math.max(f.slow, 1.2) } if (C.pompom && (p.pom = (p.pom || 0) + 1) % 40 === 0) heal(S.hp * .05, 1);
  if (crit) { if (C.pounce && Math.random() < .12) spill(f.x, f.y, 1); if (C.hum2) p.steam = Math.min(100, p.steam + 4) } gearOnHit(f, d, crit, o)
};
const onKill1 = onKill; onKill = function (f) {
  onKill1(f); if (C.inkmelt && clouds.length < 40) clouds.push({ x: f.x, y: f.y, r: 52, t: 3, m: 3, tick: 0, k: 1.4, look: 'puddle', slow: 1 }); if (C.fwork && (p.fwN = (p.fwN || 0) + 1) % 20 === 0) { pop(f.x, f.y, 230, 5); bump(8) } if (C.undead && p.hp < S.hp * .4) heal(S.hp * .02, 1); if (C.agent && f.elite) spill(f.x, f.y, 4)
};
const onHurt1 = onHurt; onHurt = function (d) { onHurt1(d); if (C.dinog) { p.revenge = T + 8; p.revUsed = 0 } if (C.shockv) zap(p.x, p.y, 1.6, 6); gearOnHurt(d) };
const onSwing1 = onSwing; onSwing = function (a, heavy) { onSwing1(a, heavy); if (C.rocketp && heavy) shotAt(p.x, p.y, a, 380, { m: 1.2, r: 11, t: 1.4, seek: 6, dart: '#ff8a3c', bub: 1 }); gearOnSwing(a, heavy) };
const onSpecial1 = onSpecial; onSpecial = function () { if (C.gravity) { ring(p.x, p.y, 320, '#cdbcf5'); for (const f of around(p.x, p.y, 320)) { const d = dist(f, p), to = Math.max(f.r + 40, d * .3); if (isBoss(f) || f.kind === 'tap' || f.kind === 'dummy' || d <= to) continue; f.x = p.x + (f.x - p.x) / d * to; f.y = p.y + (f.y - p.y) / d * to; puff(f.x, f.y, '#cdbcf5', 4) } } onSpecial1(); if (C.baubau) { ring(p.x, p.y, 270, '#8fc8ff'); after(.12, () => ring(p.x, p.y, 270, '#ff9cc4')); num(p.x, p.y - 46, 'BAU BAU!', '#ffdc7e', 1); for (const f of around(p.x, p.y, 270)) { f.slow = Math.max(f.slow, 3); if (!isBoss(f) && f.kind !== 'tap') { const a = Math.atan2(f.y - p.y, f.x - p.x); f.kx += Math.cos(a) * 420; f.ky += Math.sin(a) * 420 } } } if (C.mike) p.hasteT = 4; if (C.echo && !p.echoing) after(1, () => { if (live()) { p.echoing = 1; burst(true, .4); p.echoing = 0 } }) };
const onStageStart1 = onStageStart; onStageStart = function () {
  onStageStart1(); /* these hold a time on the game clock, which starts again from 0 when the page is reloaded */ p.rayT = p.weep = p.riffT = 0; p.lastDash = undefined; p.ate = 0; p.revenge = 0; p.hasteT = 0; if (C.cozy) heal(S.hp * .05); if (C.blockt) p.cream = Math.max(p.cream, S.hp * .12); if (C.scheme) for (const f of foes) if (!isBoss(f) && f.kind !== 'tap') f.hp *= .88; gearOnStart()
};
const onStageClear1 = onStageClear; onStageClear = function () { onStageClear1(); if (!p.touched) p.clean = (p.clean || 0) + 1; (p.kinds ??= {})[stage.type] = 1; if (C.jolly) spill(p.x, p.y, 3); gearOnClear() };
const callFoe1 = callFoe; callFoe = function (...a) { const f = callFoe1(...a); if (C.scheme && !isBoss(f)) f.hp *= .88; return f };
const sip1 = sip; sip = function () { const n = p.tea, h = p.hp, s = p.steam; sip1(); if (C.meltw && (p.tea < n || p.hp > h || p.steam > s)) p.cream = Math.max(p.cream, 0) + S.hp * .2 };
const smash1 = smash; smash = function (o) { const was = o.gone; smash1(o); if (!was && o.gone && C.binned && !o.mole) pop(o.x, o.y, 100, 1.6) };
const curioTick1 = curioTick; curioTick = function (dt) {
  curioTick1(dt); if (p.hasteT > 0) p.hasteT -= dt; if (C.visor && foes.length && (p.visT = (p.visT ?? 3) - dt) <= 0) { const f = near(520); if (f) { p.visT = 5; ray(p.x, p.y - 8, Math.atan2(f.y - p.y, f.x - p.x), 560, 3) } } gearTick(dt)
};
const hurt1 = hurt; hurt = function (f, m, o = {}) { const d = hurt1(f, m, o); if (d && o.src === 'friend' && C.royal2 && (p.lunaN = (p.lunaN || 0) + 1) % 8 === 0) heal(S.hp * .01); return d };
function newLevelMore() { if (C.redo) p.rerolls += 2; p.saved = 0 }
/* a hit that would beat you */
function lastChance() { if (C.rescue && !p.saved) { p.saved = 1; p.hp = 1; p.inv = 1.8; say('Princess Liz caught you just in time!', 1.8); as('saved').tune(784, 1047); burst(true, 1); return true } return false }
