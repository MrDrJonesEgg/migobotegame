/* Penlight Knights: each character's own tree. Six shared skills at the top, then three paths of eight, each ending in one final skill.
   Every skill has two ranks (written as 5/10 in its text) except the final ones. 15 points in all, and a final skill needs every one of them. */
/* [name, text, effects per rank] */
const TREES = {
  spoon: { base: [
    ['Firm grip', 'You gain 2/4 power.', { dmg: 2 }], ['Tough sharkskin', 'You gain 10/20 max health.', { hp: 10 }], ['Extra energy', 'Each hit gives you 1/2 more energy.', { steam: 1 }],
    ['Wide swing', 'Your swings reach 6/12% further.', { reach: 6 }], ['Quick swing', 'You swing 6/12% faster.', { haste: 6 }], ['Bigger gulp', 'Boba heals 12/24% more.', { brew: 12 }]],
  paths: [
    { n: 'Bigger geysers', c: '#8fd6ee', s: [
      ['Wider geyser', 'Shark Geyser is 8/16% bigger.', { size: 8 }], ['Stronger geyser', 'Shark Geyser is 10/20% stronger.', { boil: 10 }],
      ['Deep breaths', 'You gain 1/2 more energy every second.', { regen: 1 }], ['Less effort', 'Shark Geyser costs 3/6 less energy.', { cost: 3 }],
      ['Second wind', 'Shark Geyser goes off again a moment later, at 20/40% of its strength.', { echoN: 20 }], ['Soaked through', 'Foes hit by Shark Geyser take 7/14% more damage from everything for 4 seconds.', { mark: 7 }],
      ['On the house', 'Shark Geyser has a 12/24% chance to cost nothing.', { freeSp: 12 }], ['Riding high', 'You hit 9/18% harder for 4 seconds after a Shark Geyser.', { afterSp: 9 }]],
      k: ['Apex predator', 'Your third swing always sets off a free Shark Geyser at 60% of its strength. It counts as using your special.', { kBoil: 1 }] },
    { n: 'Hot water', c: '#ff9d6b', s: [
      ['Hot trident', 'Your swings burn foes for 12/24% of your power.', { swScald: 12 }], ['Boiling geyser', 'Shark Geyser burns everyone it hits for 40/80% of your power.', { spScald: 40 }],
      ['Easy prey', 'You deal 8/16% more damage to burning foes.', { vsc: 8 }], ['Hot mist', 'Shark Geyser leaves a cloud of hot mist behind for 1.5/3 seconds.', { fogT: 1.5 }],
      ['Rising heat', 'Burns can build up 40/80% higher.', { scCap: 40 }], ['Too hot to hold', 'Burning foes deal 8/16% less damage to you.', { scWeak: 8 }],
      ['Spreading fire', 'When you beat a burning foe, 40/80% of its burn spreads to everyone nearby.', { scSpread: 40 }], ['Lasting burns', 'Burns deal 20/40% more damage.', { scDmg: 20 }]],
      k: ['Walking geyser', 'A cloud of hot mist follows you everywhere. It hurts and burns everyone near you, and your burns can build up three times as high.', { kFog: 1 }] },
    { n: 'Home waters', c: '#a9e6cd', s: [
      ['Shark scales', 'You gain 4/8% guard.', { guard: 4 }], ['Smooth swimmer', 'Your slides recover 8/16% faster.', { dash: 8 }],
      ['One for the road', 'You can carry 1/2 more boba.', { tea: 1 }], ['Boba boost', 'You hit 12/24% harder for 10 seconds after you drink boba.', { teaDmg: 12 }],
      ['Good spirits', 'You deal 8/16% more damage while you have more than 80% of your health.', { full: 8 }], ['Cornered shark', 'You take 10/20% less damage while you have less than half of your health.', { lowG: 10 }],
      ['Taking it easy', 'You heal 0.6/1.2% of your max health every 3 seconds during a fight.', { mendN: .6 }], ['Don’t touch the shark', 'When you get hit, a free Shark Geyser goes off at 40/80% of its strength. This can happen once every 5 seconds.', { hurtSp: 40 }]],
      k: ['Never-ending boba', 'You get one boba back every 20 seconds during a fight. Drinking boba sets off a Shark Geyser at twice its strength, and nothing can hurt you for the next 3 seconds.', { kTea: 1 }] }] },
  fork: { base: [
    ['Fine point', 'Your critical chance goes up by 4/8%.', { crit: 4 }], ['Stay healthy', 'You gain 10/20 max health.', { hp: 10 }], ['Steady hands', 'You gain 1/2 more energy every second.', { regen: 1 }],
    ['Long jab', 'Your swings reach 6/12% further.', { reach: 6 }], ['Light legs', 'You move 4/8% faster.', { spd: 4 }], ['Clean hits', 'Your critical hits deal 12/24% more damage.', { critx: .12 }]],
  paths: [
    { n: 'Needlework', c: '#8fd6ee', s: [
      ['Longer stride', 'Needle Dash goes 8/16% further.', { size: 8 }], ['Sharper needle', 'Needle Dash is 10/20% stronger.', { boil: 10 }],
      ['Springy', 'Your slides recover 8/16% faster.', { dash: 8 }], ['Sharp heels', 'Your slides hurt the foes you pass through, for 110/155% of your power.', { trail: .5 }],
      ['Running start', 'Each slide gives you 5/10 energy.', { slideSt: 5 }], ['Following the clues', 'Each foe you pass in a Needle Dash makes it hit the next one 10/20% harder.', { needStack: 10 }],
      ['Out of reach', 'You take 15/30% less damage for 2 seconds after a Needle Dash.', { needG: 15 }], ['Clean through', 'You get 12/24 energy back for each foe you beat with a Needle Dash.', { needKill: 12 }]],
      k: ['One and the same', 'Needle Dash also counts as a slide. Anything that changes your slides, or happens when you slide, works with Needle Dash too.', { kSlide: 1 }] },
    { n: 'Precision', c: '#ffdc7e', s: [
      ['Sharp eye', 'Your critical chance goes up by 4/8%.', { crit: 4 }], ['Hard evidence', 'Your critical hits deal 12/24% more damage.', { critx: .12 }],
      ['Thrill of it', 'Your critical hits give you 3/6 energy.', { critSt: 3 }], ['First impressions', 'You deal 15/30% more damage to foes who haven’t been hurt yet.', { fresh: 15 }],
      ['Caught in the act', 'Your next 1/2 swings after a Needle Dash always land critical hits.', { gardeN: 1 }], ['Weak spot', 'Your critical hits make a foe take 6/12% more damage from everything for 4 seconds.', { critMark: 6 }],
      ['Quick hands', 'You swing 12/24% faster for 2 seconds after a critical hit.', { critHaste: 12 }], ['Finishing touch', 'You deal 12/24% more damage to foes who have less than a third of their health left.', { fin: 12 }]],
      k: ['Perfect form', 'Everything you do can land a critical hit, and your critical chance can go past 100%. Anything over 100% is the chance that your swings, slides and specials land two criticals at once. Critical hits from extra shots and followers are half as strong.', { kCrit: 1 }] },
    { n: 'The duel', c: '#ff8263', s: [
      ['On guard', 'You gain 3/6% guard.', { guard: 3 }], ['Quick jab', 'You swing 6/12% faster.', { haste: 6 }],
      ['Getting to know you', 'You hit a foe 2/4% harder for each time you’ve already hit it, up to 10 times.', { duelN: 2 }], ['Sidestep', 'Your next swing after a slide hits 20/40% harder.', { slideHit: 20 }],
      ['Big opponents', 'You deal 7/14% more damage to bosses and to foes with crowns.', { bossd: 7 }], ['Seen it before', 'You take 8/16% less damage from bosses and from foes with crowns.', { bossG: 8 }],
      ['Long lunge', 'Your third swing hits 15/30% harder.', { thirdx: 15 }], ['Steady breath', 'You heal 1/2 health every time your third swing lands.', { thirdHeal: 1 }]],
      k: ['To the last', 'Every time you hit a foe, your next hits on it are 4% stronger, with no limit. You lose all of it when you get hit.', { kDuel: 1 }] }] },
  pin: { base: [
    ['Strong arms', 'You gain 2.5/5 power.', { dmg: 2.5 }], ['Hard to kill', 'You gain 12/24 max health.', { hp: 12 }], ['More energy', 'Each hit gives you 1.5/3 more energy.', { steam: 1.5 }],
    ['Broad sweep', 'Your swings reach 6/12% further.', { reach: 6 }], ['Thick skin', 'You gain 4/8% guard.', { guard: 4 }], ['Warmed up', 'You swing 5/10% faster.', { haste: 5 }]],
  paths: [
    { n: 'Earthshaker', c: '#e0aa66', s: [
      ['Big landing', 'Grave Slam is 6/12% bigger.', { size: 6 }], ['Heavier still', 'Grave Slam is 10/20% stronger.', { boil: 10 }],
      ['Rumble', 'A wider tremor follows Grave Slam, at 15/30% of its strength.', { quakeN: 15 }], ['Loose ground', 'Grave Slam slows foes down for 1.5/3 seconds.', { spSlow: 1.5 }],
      ['Light on her feet', 'Grave Slam costs 4/8 less energy.', { cost: 4 }], ['Off balance', 'You deal 10/20% more damage to foes who are slowed, stunned or frozen.', { vsi: 10 }],
      ['Soul harvest', 'You gain 3/6 energy for every foe you beat.', { killSt: 3 }], ['Second verse', 'You hit 9/18% harder for 4 seconds after a Grave Slam.', { afterSp: 9 }]],
      k: ['Three big steps', 'Grave Slam lands three times in a row, and each landing is bigger than the last. Each one counts as a whole Grave Slam.', { kSlam: 1 }] },
    { n: 'Reaper’s barrier', c: '#fff1d8', s: [
      ['Bigger barrier', 'The barrier you get from Grave Slam is bigger by 4/8% of your max health.', { slamPad: 4 }], ['Head start', 'You start every room with a barrier worth 8/16% of your max health.', { padStart: 8 }],
      ['Hard edges', 'Anyone who hurts you takes damage equal to 90/180% of your power.', { thornN: 90 }], ['Behind the barrier', 'You hit 8/16% harder while you have a barrier.', { padDmg: 8 }],
      ['Slow to fade', 'Your barrier wears off 30/60% slower.', { padSlow: 30 }], ['Collected souls', 'Every foe you beat adds 1.5/3% of your max health to your barrier.', { padKill: 1.5 }],
      ['Thick barrier', 'You take 8/16% less damage while you have a barrier.', { padG: 8 }], ['Bounce back', 'When you get hit, a small Grave Slam goes off around you at 35/70% of its strength. This can happen once every 5 seconds.', { hurtSp: 35 }]],
      k: ['Death can wait', 'Your barrier never wears off, and it can grow as large as 70% of your max health. The bigger it is, the harder you hit, up to 70% harder.', { kPad: 1 }] },
    { n: 'Heavy hands', c: '#ff8263', s: [
      ['Big frame', 'You gain power equal to 1/2% of your max health.', { hpDmg: 1 }], ['Whole weight', 'Your third swing hits 12/24% harder.', { thirdx: 12 }],
      ['Good honest work', 'You heal 1.5/3 health every time your third swing lands.', { thirdHeal: 1.5 }], ['Feet planted', 'You hit 10/20% harder while you’re standing still.', { still: 10 }],
      ['Long handle', 'Your swings reach 6/12% further.', { reach: 6 }], ['Rattling blow', 'Your third swing stuns foes for 0.3/0.6 seconds.', { thirdStun: .3 }],
      ['Plenty to go around', 'When you hit several foes in one swing, it hits 6/12% harder for each extra one.', { cleaveN: 6 }], ['Good spirits', 'You deal 8/16% more damage while you have more than 80% of your health.', { full: 8 }]],
      k: ['All or nothing', 'Every swing you make counts as your third swing, but your swings hit 28% less hard.', { kThird: 1 }] }] },
  knives: { base: [
    ['Quick talons', 'You swing 6/12% faster.', { haste: 6 }], ['Thick feathers', 'You gain 10/20 max health.', { hp: 10 }], ['Extra energy', 'Each hit gives you 1/2 more energy.', { steam: 1 }],
    ['Pinpoint', 'Your critical chance goes up by 3/6%.', { crit: 3 }], ['Honed edge', 'You gain 1.5/3 power.', { dmg: 1.5 }], ['Light wings', 'You move 4/8% faster.', { spd: 4 }]],
  paths: [
    { n: 'Round and round', c: '#8fd6ee', s: [
      ['One more turn', 'Phoenix Whirl lasts 0.2/0.4 seconds longer.', { spin: .2 }], ['Sharper spin', 'Phoenix Whirl is 8/16% stronger.', { boil: 8 }],
      ['Arms out', 'Phoenix Whirl reaches 7/14% further.', { size: 7 }], ['Sleight of wing', 'You get 50/100% of a slide back when you use Phoenix Whirl.', { spSlide: 50 }],
      ['Momentum', 'Every foe you beat while spinning makes Phoenix Whirl last 0.15/0.3 seconds longer.', { spinKill: .15 }], ['Blurry', 'You take 12/24% less damage while you spin.', { spinG: 12 }],
      ['KFP break', 'You heal 1/2 health for each foe that Phoenix Whirl touches.', { spHeal: 1 }], ['Dizzy with power', 'You hit 9/18% harder for 4 seconds after you use Phoenix Whirl.', { afterSp: 9 }]],
      k: ['Can’t stop now', 'You can keep swinging while you spin. Each swing that lands makes Phoenix Whirl last a little longer, for up to 2 extra seconds.', { kSpin: 1 }] },
    { n: 'Loose blades', c: '#dfe8f2', s: [
      ['Slippery grip', 'Your swings have a 15/30% chance to throw a knife.', { knife: 15 }], ['Good balance', 'The knives you throw hit 12/24% harder.', { knifeD: 12 }],
      ['Knives everywhere', 'Phoenix Whirl throws 1/2 more knives at a time while you spin.', { spinBl: 1 }], ['Strong throw', 'The knives you throw fly 25/50% further.', { knifeT: 25 }],
      ['Sharp tips', 'The knives you throw are 10/20% more likely to land a critical hit.', { knifeCrit: 10 }], ['Homing instinct', 'The knives you throw curve towards nearby foes. A second point makes them turn much harder.', { knifeSeek: 2.5 }],
      ['Catch!', 'You gain 1.5/3 energy when a knife you threw hits someone.', { knifeSt: 1.5 }], ['Right through', 'The knives you throw pass through 1/2 foes before they stop.', { knifeThru: 1 }]],
      k: ['Both hands full', 'Every swing throws both of your knives. They count as swings, so anything your swings do will happen to whoever they hit.', { kKnife: 1 }] },
    { n: 'Fast talons', c: '#ffa2c0', s: [
      ['Good aim', 'Your critical chance goes up by 3/6%.', { crit: 3 }], ['Restless', 'You swing 5/10% faster.', { haste: 5 }],
      ['Warming up', 'Each hit makes you swing 1/2% faster for 3 seconds, up to 10 times.', { streakN: 1 }], ['Burning bright', 'You gain 3/6 energy for every foe you beat.', { killSt: 3 }],
      ['Double take', 'Your critical hits have a 10/20% chance to hit again.', { critEcho: 10 }], ['Always moving', 'You hit 6/12% harder while you’re moving.', { moving: 6 }],
      ['Hit and run', 'You swing 15/30% faster for 2 seconds after a slide.', { slideHaste: 15 }], ['One, two, three', 'Your third swing hits 15/30% harder.', { thirdx: 15 }]],
      k: ['Dinner rush', 'Every hit makes you swing 2% faster, up to 200%. You lose half of it when you get hit, and it fades if you go 3 seconds without hitting anyone.', { kFrenzy: 1 }] }] },
  straw: { base: [
    ['Bold strokes', 'You gain 2/4 power.', { dmg: 2 }], ['Priestess training', 'You gain 10/20 max health.', { hp: 10 }], ['Calm mind', 'You gain 1/2 more energy every second.', { regen: 1 }],
    ['Long strokes', 'Your shots fly 8/16% further.', { shotT: 8 }], ['Quick strokes', 'You shoot 5/10% faster.', { haste: 5 }], ['Light steps', 'You move 4/8% faster.', { spd: 4 }]],
  paths: [
    { n: 'Inkworks', c: '#8fd6ee', s: [
      ['Longer visits', 'Your takos last 1.5/3 seconds longer.', { grow: 1.5 }], ['Stronger takos', 'Summon Tako is 8/16% stronger.', { boil: 8 }],
      ['Faster takos', 'Your takos fire 12/24% faster.', { spoutRate: 12 }], ['Heavy ink', 'The ink from your takos slows foes down for 0.5/1 seconds.', { spoutSlow: .5 }],
      ['Room for more', 'You can have 1/2 more takos at once.', { spoutMax: 1 }], ['Easy summons', 'Summon Tako costs 4/8 less energy.', { cost: 4 }],
      ['In the shade', 'You take 10/20% less damage while you’re near one of your takos.', { spoutG: 10 }], ['Big splash', 'Your takos burst when they run out, for 90/180% of your power.', { spoutPop: 90 }]],
      k: ['In full flow', 'Whenever you shoot, each of your takos fires the same shot at the nearest foe for 35% of the damage. Those shots count as yours.', { kFlow: 1 }] },
    { n: 'Straight shot', c: '#b9e6a9', s: [
      ['Careful aim', 'Your critical chance goes up by 4/8%.', { crit: 4 }], ['Bigger brush', 'Your shots are 10/20% bigger and faster.', { shotV: 10 }],
      ['Keep your distance', 'You deal 10/20% more damage to foes who are far away from you.', { far: 10 }], ['Good exit', 'Your next shot after a slide hits 25/50% harder.', { slideHit: 25 }],
      ['Piercing ink', 'Your shots pass through 1/2 foes before they stop.', { peaThru: 1 }], ['First impressions', 'You deal 15/30% more damage to foes who haven’t been hurt yet.', { fresh: 15 }],
      ['Finishing stroke', 'Your third shot hits 15/30% harder.', { thirdx: 15 }], ['Bullseye', 'Your critical hits deal 15/30% more damage.', { critx: .15 }]],
      k: ['Straight through', 'Your shots pass through everyone and bounce off walls twice. Each foe they pass through and each bounce makes them hit 35% harder.', { kPierce: 1 }] },
    { n: 'Tako friends', c: '#ffb27a', s: [
      ['Small takos', '1/2 small takos follow you around and shoot ink at your foes.', { fish: 1 }], ['Good company', 'Everyone who follows you hits 10/20% harder.', { friendN: 10 }],
      ['Feeding time', 'Everyone who follows you attacks 12/24% faster.', { palRate: 12 }], ['Teamwork', 'You gain 0.6/1.2 energy each time one of your followers hits a foe.', { palSt: .6 }],
      ['Strength in numbers', 'You deal 1.5/3% more damage for each follower you have, up to 15/30%.', { palD: 1.5 }], ['Hide in the crowd', 'You take 1.5/3% less damage for each follower you have, up to 25/35%.', { palG: 1.5 }],
      ['More small takos', '1/2 more small takos follow you around.', { fish: 1 }], ['Sticky ink', 'Your followers slow down the foes they hit for 0.4/0.8 seconds.', { palSlow: .4 }]],
      k: ['Every tako at once', 'You have twice as many of everyone who follows you, and your third shot makes them all attack at once. That part can happen once every 2 seconds.', { kSchool: 1 }] }] }
};
/* ids: a1-a3 and b1-b3 are shared; x, y and z are the paths, so y32 is the second path, third row, second choice, and xk is a final skill */
for (const id in TREES) { const t = TREES[id], all = t.all = []; t.base.forEach((s, i) => all.push({ id: 'ab'[i / 3 | 0] + (i % 3 + 1), s, max: 2, row: i / 3 | 0 })); t.paths.forEach((q, j) => { const L = 'xyz'[j]; q.s.forEach((s, i) => all.push({ id: L + (i / 2 + 1 | 0) + (i % 2 + 1), s, max: 2, row: 2 + (i / 2 | 0), path: j })); all.push({ id: L + 'k', s: q.k, max: 1, row: 6, path: j, cap: 1 }) }) }
const UNLOCK_LV = 8, TOP = 15, BOND = [70, 180, 340, 550, 810, 1120, 1480, 1900, 2400, 3000, 3550, 4100, 4700, 5350, 6000], CAP_STEEP = 3;
const bondOf = id => (META.hero[id] ??= { xp: 0, nodes: {}, wins: 0 }), bondLv = id => BOND.filter(n => bondOf(id).xp >= n).length, spent = id => Object.values(bondOf(id).nodes).reduce((a, b) => a + b, 0);
const nodeOf = (id, n) => TREES[id].all.find(q => q.id === n);
/* what has to be true before a skill opens, and in plain words what is missing */
function shutBy(id, q, o = bondOf(id).nodes) {
  const sum = re => { let n = 0; for (const k in o) if (re.test(k)) n += o[k]; return n }; if (q.row === 0) return ''; if (q.row === 1) return sum(/^a/) >= 3 ? '' : 'You need to spend 3 points in the row above first.';
  if (q.row === 2) return sum(/^[ab]/) >= 6 ? '' : 'You need to spend 6 points in the two rows at the top first.'; const L = 'xyz'[q.path]; if (sum(new RegExp('^' + L + (q.row - 2))) < 2) return 'You need to spend 2 points in the row above first.';
  return q.cap && !bondOf(id).crown ? `You need to beat Suisei as ${hero(id).who} at ${show(CAP_STEEP)} or higher first.` : '';
}
const canTake = (id, n) => { const q = nodeOf(id, n); return !!q && (bondOf(id).nodes[n] || 0) < q.max && spent(id) < bondLv(id) && !shutBy(id, q) };
const canDrop = (id, n) => { const o = { ...bondOf(id).nodes }; if (!o[n]) return false; if (!--o[n]) delete o[n]; return Object.keys(o).every(k => !shutBy(id, nodeOf(id, k), o)) };
function cleanNodes(id, from, lv) { const o = {}, want = from || {}; let n = 0; for (const q of TREES[id].all) { const r = Math.min(q.max, Math.max(0, want[q.id] | 0)); if (r && n + r <= lv && !shutBy(id, q, o)) { o[q.id] = r; n += r } } return o }
/* what makes a character play differently from the others is kept here, one entry per character. Every part is optional: swing, slide, block, save, speed, calc, power, haste, versus, hit, kill, guard, tick, special, draw and chip */
const STYLE = {};
let NS = {};
function readNodes() { NS = {}; const o = bondOf(p.tool).nodes; for (const q of TREES[p.tool].all) if (o[q.id]) for (const k in q.s[2]) NS[k] = (NS[k] || 0) + q.s[2][k] * o[q.id] }
const nodeSum = k => NS[k] || 0;
/* loops are so full of foes that they'd be the fastest way to level up a character, so everything beaten there counts for a tenth. Finishing a room still counts in full */
const killBond = n => bond(loopN() ? n * .1 : n);
function bond(n) { n *= 1 + pan('fans') * .1; const id = p.tool, was = bondLv(id); bondOf(id).xp += n; if (bondLv(id) > was) say(`${hero(id).who} leveled up! You can spend the point back in the plaza.`, 2.6); if (was < UNLOCK_LV && bondLv(id) >= UNLOCK_LV) checkCups() }

/* ---------- what the skills do ---------- */
const crowd = () => S.bees + S.leaves + S.pals.length;
const nodePower = () => (p.nSp > 0 ? 1 + nodeSum('afterSp') / 100 : 1) * (p.nTea > 0 ? 1 + nodeSum('teaDmg') / 100 : 1) * (NS.full && p.hp > S.hp * .8 ? 1 + NS.full / 100 : 1) * (NS.still && p.still > .3 ? 1 + NS.still / 100 : 1) * (NS.moving && p.walk ? 1 + NS.moving / 100 : 1) * (NS.padDmg && p.cream > 0 ? 1 + NS.padDmg / 100 : 1) * (NS.palD ? 1 + Math.min(.1 * NS.palD, crowd() * NS.palD / 100) : 1) * (NS.kPad ? 1 + Math.min(.7, p.cream / S.hp) : 1) * (p.holy > 0 ? 1.12 : 1) * (STYLE[p.tool]?.power?.() || 1) * perkPower();
const nodeHaste = () => (p.nCrit > 0 ? nodeSum('critHaste') : 0) + (p.nSlide > 0 ? nodeSum('slideHaste') : 0) + (p.frz || 0) * 2 + (p.strN || 0) * nodeSum('streakN') + (STYLE[p.tool]?.haste?.() || 0) + perkHaste();
function nodeHurt(f, src, o) {
  let k = f.mk > T ? 1 + f.mkv / 100 : 1; const big = isBoss(f) || f.elite;
  if (NS.vsc && f.sc > 0) k *= 1 + NS.vsc / 100; if (NS.vsi && (f.slow > 0 || f.stun > 0 || f.ice > 0)) k *= 1 + NS.vsi / 100; if (NS.fresh && f.hp >= f.max && f.kind !== 'dummy') k *= 1 + NS.fresh / 100; if (NS.fin && f.hp < f.max / 3) k *= 1 + NS.fin / 100; if (NS.bossd && big) k *= 1 + NS.bossd / 100;
  if (NS.far && dist(f, p) > 210) k *= 1 + NS.far / 100; if (NS.scDmg && src === 'scald') k *= 1 + NS.scDmg / 100; if (o.knife && NS.knifeD) k *= 1 + NS.knifeD / 100;
  if (NS.duelN || NS.kDuel) { const n = f.duel || 0; k *= 1 + Math.min(10, n) * nodeSum('duelN') / 100; if (NS.kDuel && f.duelE === (p.duelE || 0)) k *= 1 + (f.duelK || 0) * .04 } return k * (f.stone > T ? 1.3 : 1) * (STYLE[p.tool]?.versus?.(f, src, o) || 1) * perkHurt(f, src, o);
}
const mark = (f, n) => { f.mkv = f.mk > T ? Math.max(f.mkv, n) : n; f.mk = T + 4 };
function nodeHit(f, d, src, crit, o) {
  const mine = src === 'spoon' || src === 'steam'; if (mine && !o.echo) { f.duel = (f.duel || 0) + 1; if (NS.kDuel) { if (f.duelE !== (p.duelE || 0)) { f.duelE = p.duelE || 0; f.duelK = 0 } f.duelK++; if (f.duelK % 25 === 0) num(f.x, f.y - f.r - 20, `+${f.duelK * 4}%`, '#ff9d84', 1) } if (NS.kFrenzy) { p.frz = Math.min(100, (p.frz || 0) + 1); p.frzT = 3 } if (NS.streakN) { p.strN = Math.min(10, (p.strN || 0) + 1); p.strT = 3 } }
  if (crit && mine) { if (NS.critSt) p.steam = Math.min(100, p.steam + NS.critSt); if (NS.critMark) mark(f, NS.critMark); if (NS.critHaste) p.nCrit = 2; if (NS.critEcho && !o.echo && !f.dead && Math.random() * 100 < NS.critEcho) hurt(f, 0, { src: 'spoon', flat: d / S.critx, echo: 1, kb: 0 }) }
  if (src === 'spoon' && NS.swScald && !o.echo) addScald(f, NS.swScald / 100); if (o.knife && NS.knifeSt) p.steam = Math.min(100, p.steam + NS.knifeSt);
  if (src === 'friend') { if (NS.palSt) p.steam = Math.min(100, p.steam + NS.palSt); if (NS.palSlow) f.slow = Math.max(f.slow, NS.palSlow) }
  STYLE[p.tool]?.hit?.(f, d, src, crit, o); perkHit(f, d, src, crit, o);
}
function nodeKill(f, src) {
  STYLE[p.tool]?.kill?.(f, src); perkKill(f, src);
  if (NS.killSt) p.steam = Math.min(100, p.steam + NS.killSt); if (NS.padKill) cushion(S.hp * NS.padKill / 100); if (NS.needKill && p.lunge && src === 'steam') p.steam = Math.min(100, p.steam + NS.needKill); if (NS.spinKill && p.spin > 0) p.spin = Math.min(4, p.spin + NS.spinKill);
  if (NS.scSpread && f.sc > 0) { const m = f.sc / power() * NS.scSpread / 100; for (const q of around(f.x, f.y, 150)) if (q !== f) addScald(q, m) }
}
/* the first time one use of a special touches a foe */
function nodeSpecial(f) { if (NS.spScald) addScald(f, NS.spScald / 100); if (NS.mark) mark(f, NS.mark); if (NS.spSlow) f.slow = Math.max(f.slow, NS.spSlow); if (NS.spHeal && (p.nHeal = (p.nHeal || 0) + 1) <= 12) heal(NS.spHeal) }
function nodeGuard(by) {
  let k = perkGuard(by); const big = by && by.kind && (isBoss(by) || by.elite); if (NS.lowG && p.hp < S.hp / 2) k *= 1 - NS.lowG / 100; if (NS.scWeak && by?.sc > 0) k *= 1 - NS.scWeak / 100; if (NS.needG && p.nNeed > 0) k *= 1 - NS.needG / 100; if (NS.bossG && big) k *= 1 - NS.bossG / 100; if (NS.padG && p.cream > 0) k *= 1 - NS.padG / 100;
  if (NS.spinG && p.spin > 0) k *= 1 - NS.spinG / 100; if (NS.spoutG && sprouts.some(o => dist(o, p) < 150)) k *= 1 - NS.spoutG / 100; if (NS.palG) k *= 1 - Math.min(.15 + .1 * NS.palG / 1.5, crowd() * NS.palG / 100); return k * (STYLE[p.tool]?.guard?.(by) || 1);
}
function nodeHurtBy(by) {
  if (NS.thornN && by && !by.dead) hurt(by, NS.thornN / 100, { src: 'thorn', kb: 260 }); if (NS.kDuel) p.duelE = (p.duelE || 0) + 1; if (NS.kFrenzy) p.frz = (p.frz || 0) / 2 | 0;
  if (NS.hurtSp && !(p.nBack > 0)) { p.nBack = 5; if (p.tool === 'pin') slam(p.x, p.y, NS.hurtSp / 100, { seen: new Set() }, true); else burst(true, NS.hurtSp / 100) }
}
function nodeTick(dt) {
  for (const k of ['nSp', 'nTea', 'nCrit', 'nSlide', 'nNeed', 'nBack']) if (p[k] > 0) p[k] -= dt; if (p.frz && (p.frzT -= dt) <= 0) { p.frz = Math.max(0, p.frz - 5); p.frzT = .15 } if (p.strN && (p.strT -= dt) <= 0) p.strN = 0;
  if (live()) STYLE[p.tool]?.tick?.(dt); if (NS.kFog && live() && (p.fogN = (p.fogN || 0) - dt) <= 0) { p.fogN = .4; const R = 135 * S.size; for (const f of around(p.x, p.y, R)) if (f.st !== 'idle' || dist(f, p) < 110) { hurt(f, .3, { src: 'steam', quiet: 1, echo: 1 }); addScald(f, .28) } }
  if (mode !== 'play' || !foes.length) return; if (NS.mendN && (p.mendN = (p.mendN || 3) - dt) <= 0) { p.mendN = 3; heal(S.hp * NS.mendN / 100) } if (NS.kTea && p.tea < S.tea && (p.potT = (p.potT ?? 20) - dt) <= 0) { p.potT = 20; p.tea++; num(p.x, p.y, '+1 boba', '#ffcf9d', 1) }
}
/* cushions have one size limit, and it is asked for here */
const padMax = () => S.hp * (NS.kPad ? .7 : .45), cushion = n => { p.cream = Math.max(p.cream, Math.min(padMax(), p.cream + n)) };
/* a thrown knife: every blade Pinch lets go of comes through here */
const throwKnife = (a, m, o = {}) => myShot({ x: p.x, y: p.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, r: 8, t: .6 * (1 + nodeSum('knifeT') / 100), m, src: 'steam', dart: '#dfe8f2', knife: 1, seek: nodeSum('knifeSeek'), thru: nodeSum('knifeThru'), plus: nodeSum('knifeCrit'), ...o });
const fishArt = () => { const w = Math.sin(T * 9) * 3; poly('#e8742a', `M-8 0 L-17 ${-6 + w} L-15 ${w} L-17 ${6 + w}Z`); ell(0, 0, 10, 7, '#ff9d4a'); poly('#ffcf8a', 'M-3 -6 Q2 -12 5 -5Z'); ell(3, 2, 5, 3.4, '#ffe0b0'); ell(5, -2, 1.9, 2.4, K); ell(5.6, -3, .8, .9, '#fff') };

/* ---------- the tree in the plaza ---------- */
let showSkill = () => { }, pickN = { spoon: 'a1', fork: 'a1', pin: 'a1', knives: 'a1', straw: 'a1' };
/* 5/10 in a skill's text: the half you have is bright */
const nodeText = (q, r) => q.max < 2 ? q.s[1] : q.s[1].replace(/([\d.]+)\/([\d.]+)/g, (_, a, b) => `<b class="${r === 1 ? 'lit' : ''}">${a}</b>/<b class="${r === 2 ? 'lit' : ''}">${b}</b>`);
function nodeBar(id) {
  const q = nodeOf(id, pickN[id]), r = bondOf(id).nodes[q.id] || 0, why = r ? '' : shutBy(id, q), left = bondLv(id) - spent(id); return `<div><b>${q.s[0]}</b><small>${q.cap ? 'Final skill' : `Rank ${r} of ${q.max}`}</small><p>${nodeText(q, r)}</p></div><div class="acts">${r < q.max ? why ? `<small class="how">${why}</small>` : left > 0 ? '<button id="addN">Add a point</button>' : '<small class="how">You have no points left to spend.</small>' : '<b class="up">Finished</b>'}${r ? `<button id="dropN" class="quiet" ${canDrop(id, q.id) ? '' : 'disabled'}>Take a point back</button>` : ''}</div>`;
}
function skillTree(id, on) {
  const o = bondOf(id).nodes, t = TREES[id], left = bondLv(id) - spent(id), redo = n => { save(); refreshHub(); const y = $('box').scrollTop; heroPanel(id); $('box').scrollTop = y; ($(n) || $('n-' + pickN[id]))?.focus({ preventScroll: true }) };
  const show = n => { pickN[id] = n; for (const e of $('skills').querySelectorAll('.skill')) { e.classList.toggle('sel', e.id === 'n-' + n); if (e.id === 'n-' + n) e.dataset.on = 1; else delete e.dataset.on } bar() }, bar = () => { $('nbar').innerHTML = nodeBar(id); if ($('addN')) $('addN').onclick = () => { if (!waiting()) add() }; if ($('dropN')) $('dropN').onclick = () => { if (!waiting()) on.dropN() } };
  const again = () => { heroPanel(id); $('n-' + pickN[id])?.focus({ preventScroll: true }) };
  const add = from => { const n = pickN[id]; if (!canTake(id, n)) { as('no').snd(190, .16, 'triangle', .1, 120); const q = $('nbar'); q.classList.remove('nope'); void q.offsetWidth; q.classList.add('nope'); return } if (runFirst(again)) return; o[n] = (o[n] || 0) + 1; as('yes').tune(...(nodeOf(id, n).cap ? [523, 659, 784, 1047, 1319] : [659, 988])); redo(from || 'addN') };
  on.addN = () => add(); on.dropN = () => { const n = pickN[id]; if (!canDrop(id, n) || runFirst(again)) return; if (!--o[n]) delete o[n]; as('yes').tune(494, 392); redo('dropN') };
  const node = q => { const r = o[q.id] || 0, open = !shutBy(id, q); on['n-' + q.id] = () => pickN[id] === q.id && document.activeElement?.id === 'n-' + q.id && $('n-' + q.id).dataset.on ? add('n-' + q.id) : show(q.id); return `<button class="skill ${q.cap ? 'cap' : ''} ${r === q.max ? 'has' : r ? 'part' : ''} ${open ? left > 0 && r < q.max ? 'can' : '' : r ? '' : 'lock'} ${pickN[id] === q.id ? 'sel' : ''}" id="n-${q.id}" ${pickN[id] === q.id ? 'data-on="1"' : ''} aria-label="${q.s[0]}, ${r} of ${q.max}"><b>${q.s[0]}</b>${q.cap ? '' : `<span class="pips"><i class="${r > 0 ? 'f' : ''}"></i><i class="${r > 1 ? 'f' : ''}"></i></span>`}</button>` };
  showSkill = show; const row = (r, j) => `<div class="srow">${t.all.filter(q => q.row === r && q.path === j).map(node).join('')}</div>`;
  redraw = () => { if ($('skills')) bar() }; after0(() => { if ($('skills')) bar() });
  return `<div id="skills"><div class="trunk">${row(0)}${row(1)}</div><div class="paths">${t.paths.map((q, j) => `<div class="path" style="--c:${q.c}"><h3>${q.n}</h3>${[2, 3, 4, 5, 6].map(r => row(r, j)).join('')}</div>`).join('')}</div></div><div class="pickbar" id="nbar">${nodeBar(id)}</div>`;
}
