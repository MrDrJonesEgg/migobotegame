/* Penlight Knights: skill trees for the Halloween characters. They work exactly like the ones in trees.js: [name, text, effects per rank]. */
Object.assign(TREES, {
  dino: { base: [
    ['Sharp claws', 'You gain 2/4 power.', { dmg: 2 }], ['Thick scales', 'You gain 12/24 max health.', { hp: 12 }], ['Growing dino', 'Each hit gives you 1/2 more energy.', { steam: 1 }],
    ['Longer arms', 'Your swings reach 6/12% further.', { reach: 6 }], ['Tough hide', 'You gain 3/6% guard.', { guard: 3 }], ['Quick claws', 'You swing 5/10% faster.', { haste: 5 }]],
  paths: [
    { n: 'Rampage', c: '#ff8263', s: [
      ['Long rampage', 'Rampage lasts 0.5/1 seconds longer.', { ramT: .5 }], ['Big stomp', 'The stomp at the start of a Rampage is 10/20% stronger.', { boil: 10 }],
      ['Angry dino', 'You hit another 5/10% harder during a Rampage.', { ramD: 5 }], ['Less effort', 'Rampage costs 4/8 less energy.', { cost: 4 }],
      ['Too big to stop', 'You take another 7/14% less damage during a Rampage.', { ramG: 7 }], ['Wide feet', 'Your stomps are 8/16% bigger.', { size: 8 }],
      ['Still going', 'Every foe you beat during a Rampage makes it last 0.15/0.3 seconds longer.', { ramK: .15 }], ['One last stomp', 'You stomp again when a Rampage ends, at 40/80% of its strength.', { ramEnd: 40 }]],
      k: ['King of the dinosaurs', 'You can use Rampage again while you’re already huge. You grow even bigger and stronger each time, up to three times in a row.', { kRam: 1 }] },
    { n: 'Tail', c: '#a9e6a0', s: [
      ['Heavy tail', 'Your third swing hits 12/24% harder.', { thirdx: 12 }], ['Swing speed', 'You swing 5/10% faster.', { haste: 5 }],
      ['Crowded room', 'When you hit several foes in one swing, it hits 6/12% harder for each extra one.', { cleaveN: 6 }], ['Dizzy spell', 'Your third swing stuns foes for 0.3/0.6 seconds.', { thirdStun: .3 }],
      ['Shockwave', 'Your third swing also hits foes a bit further away, for 20/40% of the damage.', { tailW: 20 }], ['Easy targets', 'You deal 8/16% more damage to foes who are slowed, stunned or frozen.', { vsi: 8 }],
      ['Good exercise', 'You heal 1.5/3 health every time your third swing lands.', { thirdHeal: 1.5 }], ['Long tail', 'Your swings reach 6/12% further.', { reach: 6 }]],
      k: ['Tail spin', 'You spin around twice more after your third swing. Each extra spin hits half as hard.', { kTail: 1 }] },
    { n: 'Appetite', c: '#ffdc7e', s: [
      ['Big lunch', 'You gain 12/24 max health.', { hp: 12 }], ['Small snack', 'Every foe you beat heals 0.5/1% of your max health.', { eatH: .5 }],
      ['Gulp', 'Your swings swallow foes who have less than 7/14% of their health left. It takes half as much for foes with crowns, and it doesn’t work on bosses.', { eatN: 7 }], ['Full of energy', 'You gain 3/6 energy for every foe you beat.', { killSt: 3 }],
      ['Well fed', 'You deal 8/16% more damage while you have more than 80% of your health.', { full: 8 }], ['Comfort food', 'You take 10/20% less damage while you have less than half of your health.', { lowG: 10 }],
      ['Digesting', 'You heal 0.5/1% of your max health every 3 seconds during a fight.', { mendN: .5 }], ['Finish your plate', 'You deal 12/24% more damage to foes who have less than a third of their health left.', { fin: 12 }]],
      k: ['Growing up', 'Every foe you beat makes you bigger and 2% stronger until the end of the room, up to 50%. Hurting a boss does the same thing.', { kEat: 1 }] }] },
  witch: { base: [
    ['Better pumpkins', 'You gain 2/4 power.', { dmg: 2 }], ['Warm costume', 'You gain 10/20 max health.', { hp: 10 }], ['Magic lessons', 'You gain 1/2 more energy every second.', { regen: 1 }],
    ['Strong throw', 'Your bombs fly 10/20% further.', { shotT: 10 }], ['Quick throw', 'You throw 5/10% faster.', { haste: 5 }], ['Light broom', 'You move 4/8% faster.', { spd: 4 }]],
  paths: [
    { n: 'Pumpkin farm', c: '#ff9d3c', s: [
      ['More seeds to sow', 'Pumpkin Patch plants 1/2 more pumpkins.', { mineN: 1 }], ['Prize pumpkins', 'The pumpkins you plant hit 10/20% harder.', { boil: 10 }],
      ['Time to ripen', 'The pumpkins you plant hit 5/10% harder for each second they’ve been waiting, up to 5 seconds.', { ripe: 5 }], ['Easy planting', 'Pumpkin Patch costs 4/8 less energy.', { cost: 4 }],
      ['Wide patch', 'The pumpkins you plant have a 8/16% bigger explosion.', { mineR: 8 }], ['Sticky pulp', 'The pumpkins you plant slow foes for 0.8/1.6 seconds when they explode.', { mineS: .8 }],
      ['More room', 'You can have 3/6 more pumpkins at once.', { mineMax: 3 }], ['Good harvest', 'You gain 3/6 energy for every foe you beat.', { killSt: 3 }]],
      k: ['Chain reaction', 'When one pumpkin sets off another, the next one is bigger and hits 25% harder. This keeps adding up for 6 pumpkins in a row.', { kPatch: 1 }] },
    { n: 'Bomb throwing', c: '#ff8263', s: [
      ['Bigger bombs', 'The bombs you throw have a 7/14% bigger explosion.', { bombR: 7 }], ['Good aim', 'Your critical chance goes up by 4/8%.', { crit: 4 }],
      ['Direct hit', 'The foe that your bomb lands on takes 15/30% more damage.', { bombD: 15 }], ['Extra seeds', 'Your third bomb scatters 2/4 more seeds.', { seedN: 2 }],
      ['Special delivery', 'Your third bomb hits 15/30% harder.', { thirdx: 15 }], ['Two for one', 'You have a 12/24% chance to throw a second bomb.', { twoB: 12 }],
      ['Fast hands', 'You throw 5/10% faster.', { haste: 5 }], ['Something for everyone', 'When an explosion hits several foes, it hits 6/12% harder for each extra one.', { cleaveN: 6 }]],
      k: ['Three at a time', 'You throw three bombs with every throw. Each one is smaller and hits about half as hard.', { kBomb: 1 }] },
    { n: 'Witchcraft', c: '#cdbcf5', s: [
      ['Quick broom', 'Your slides recover 8/16% faster.', { dash: 8 }], ['Hex', 'Foes hit by your explosions take 5/10% more damage from everything for 4 seconds.', { hex: 5 }],
      ['Trick', 'You leave a pumpkin behind when you slide. It hits 30/60% as hard as a normal one.', { slideB: 30 }], ['Treat', 'Boba heals 12/24% more.', { brew: 12 }],
      ['Bursting hex', 'Hexed foes explode when you beat them, for 60/120% of your power.', { hexPop: 60 }], ['Hard to catch', 'You swing 12/24% faster for 2 seconds after a slide.', { slideHaste: 12 }],
      ['Second broomstick', 'You gain 5/10 energy when you slide.', { slideSt: 5 }], ['Witching hour', 'You hit 8/16% harder for 4 seconds after you use Pumpkin Patch.', { afterSp: 8 }]],
      k: ['Broomstick', 'You fly on your broom for 2.5 seconds after every slide. You move 45% faster and keep dropping bombs, and you can still throw them too.', { kBroom: 1 }] }] },
  nurse: { base: [
    ['Sharper saw', 'You gain 1.5/3 power.', { dmg: 1.5 }], ['Healthy lifestyle', 'You gain 12/24 max health.', { hp: 12 }], ['Extra energy', 'Each hit gives you 1/2 more energy.', { steam: 1 }],
    ['Steady grip', 'Your critical chance goes up by 3/6%.', { crit: 3 }], ['Busy shift', 'You swing 6/12% faster.', { haste: 6 }], ['Always on your feet', 'You move 4/8% faster.', { spd: 4 }]],
  paths: [
    { n: 'Surgery', c: '#ff8fb0', s: [
      ['Big operation', 'Operation reaches 8/16% further.', { size: 8 }], ['Precise work', 'Operation hits 9/18% harder.', { boil: 9 }],
      ['Good results', 'Operation heals another 0.05/0.1% of your max health for each time that a foe was bleeding.', { opHeal: 5 }], ['Lower bill', 'Operation costs 1.5/3% less of your health.', { opPay: 1.5 }],
      ['Leave a stitch', 'Foes keep 20/40% of their bleeding after an Operation.', { opKeep: 20 }], ['Quick procedure', 'Operation costs 3/6 less energy.', { cost: 3 }],
      ['Aftercare', 'You swing 10/20% faster for 4 seconds after an Operation.', { payH: 10 }], ['Under the light', 'Foes hit by an Operation take 6/12% more damage from everything for 4 seconds.', { mark: 6 }]],
      k: ['Second opinion', 'Operation goes off twice, and the second one is 60% as strong. Foes also keep all of their bleeding.', { kOp: 1 }] },
    { n: 'Deep cuts', c: '#ff5c7c', s: [
      ['Nasty cuts', 'Bleeding hurts foes 15/30% more.', { blD: 15 }], ['Deep breath', 'You swing 5/10% faster.', { haste: 5 }],
      ['Long wounds', 'Foes can bleed up to 2/4 more times at once.', { blCap: 2 }], ['Big cut', 'Your third swing makes foes bleed 1/2 more times.', { blThird: 1 }],
      ['Weak at the knees', 'Bleeding foes deal 7/14% less damage to you.', { blWeak: 7 }], ['Open wound', 'You deal 7/14% more damage to bleeding foes.', { vbl: 7 }],
      ['Going around', 'When you beat a bleeding foe, 25/50% of its bleeding spreads to everyone nearby.', { blSpread: 25 }], ['Critical condition', 'Your critical hits deal 12/24% more damage.', { critx: .12 }]],
      k: ['It won’t stop', 'There’s almost no limit to how much a foe can bleed. It goes up to 60 times on the same foe.', { kBleed: 1 }] },
    { n: 'Living dangerously', c: '#ffdc7e', s: [
      ['Adrenaline', 'You hit 9/18% harder while you have less than half of your health.', { lowD: 9 }], ['Racing heart', 'You swing 8/16% faster while you have less than half of your health.', { lowH: 8 }],
      ['Careful now', 'You take 10/20% less damage while you have less than half of your health.', { lowG: 10 }], ['Healing touch', 'Every foe you beat heals 0.6/1.2% of your max health.', { killHeal: .6 }],
      ['Strong stomach', 'You gain 3/6% guard.', { guard: 3 }], ['Coffee break', 'You heal 1.5/3 health every time your third swing lands.', { thirdHeal: 1.5 }],
      ['Get out of my way', 'You move 4/8% faster.', { spd: 4 }], ['Last patient', 'You deal 12/24% more damage to foes who have less than a third of their health left.', { fin: 12 }]],
      k: ['Not dead yet', 'The less health you have, the harder you hit, up to 80% harder. Once per room, something that would have beaten you leaves you with 1 health, and nothing can hurt you for 2 seconds.', { kLow: 1 }] }] },
  mad: { base: [
    ['More volts', 'You gain 2/4 power.', { dmg: 2 }], ['Safety goggles', 'You gain 10/20 max health.', { hp: 10 }], ['Better battery', 'You gain 1/2 more energy every second.', { regen: 1 }],
    ['Long range', 'Your lightning reaches 7/14% further.', { shotT: 7 }], ['Fast charging', 'You shoot 5/10% faster.', { haste: 5 }], ['Spare battery', 'Each hit gives you 1/2 more energy.', { steam: 1 }]],
  paths: [
    { n: 'Chemistry', c: '#8adf6a', s: [
      ['Bigger flask', 'Unstable Flask is 8/16% bigger.', { size: 8 }], ['Strong formula', 'Unstable Flask is 9/18% stronger.', { boil: 9 }],
      ['Bad mixture', 'Reactions deal 20/40% more damage.', { react: 20 }], ['Small doses', 'Unstable Flask costs 3/6 less energy.', { cost: 3 }],
      ['Side effects', 'The fire, cold and gas from your flasks are 20/40% stronger.', { flaskFx: 20 }], ['Test subjects', 'You deal 6/12% more damage to foes who were hit by a flask in the last 8 seconds.', { vel: 6 }],
      ['Spare flask', 'You have a 15/30% chance to throw a second flask, which is always the next kind.', { twoF: 15 }], ['Success!', 'You hit 8/16% harder for 4 seconds after you throw a flask.', { afterSp: 8 }]],
      k: ['Everything at once', 'Every flask has fire, ice and gas in it, and always causes a reaction.', { kMix: 1 }] },
    { n: 'High voltage', c: '#8fd6ff', s: [
      ['One more jump', 'Your lightning jumps to 1/2 more foes.', { voltN: 1 }], ['Sharp sparks', 'Your critical chance goes up by 4/8%.', { crit: 4 }],
      ['Good conductor', 'Your lightning loses less of its strength each time it jumps, by 6/12%.', { voltD: 6 }], ['Shocking', 'Your lightning has a 5/10% chance to stun each foe it hits for half a second.', { voltStun: 5 }],
      ['Big spark', 'Your third shot hits 15/30% harder.', { thirdx: 15 }], ['Rapid fire', 'You shoot 5/10% faster.', { haste: 5 }],
      ['Short circuit', 'Your critical hits make a foe take 6/12% more damage from everything for 4 seconds.', { critMark: 6 }], ['Overload', 'Your critical hits deal 12/24% more damage.', { critx: .12 }]],
      k: ['Closed circuit', 'When your lightning runs out of new foes, it jumps back to ones that it already hit, up to 3 times each. A foe who’s alone gets hit over and over.', { kVolt: 1 }] },
    { n: 'Full power', c: '#ffdc7e', s: [
      ['High energy', 'You deal 7/14% more damage while you have at least 60 energy.', { fullE: 7 }], ['Magnetic field', 'You take 8/16% less damage while you have at least 60 energy.', { enG: 8 }],
      ['Generator', 'You gain 1/2 more energy every second.', { regen: 1 }], ['Recycling', 'You gain 3/6 energy for every foe you beat.', { killSt: 3 }],
      ['Free sample', 'Unstable Flask has a 10/20% chance to cost nothing.', { freeSp: 10 }], ['Running late', 'Each slide gives you 5/10 energy.', { slideSt: 5 }],
      ['Lab partner', 'Everyone who follows you hits 10/20% harder.', { friendN: 10 }], ['First test', 'You deal 12/24% more damage to foes who haven’t been hurt yet.', { fresh: 12 }]],
      k: ['Tesla coil', 'Lightning keeps shooting out of you by itself, about twice a second. The more energy you have, the harder it hits.', { kOver: 1 }] }] },
  vamp: { base: [
    ['Night power', 'You gain 2/4 power.', { dmg: 2 }], ['Old blood', 'You gain 10/20 max health.', { hp: 10 }], ['Extra energy', 'Each hit gives you 1/2 more energy.', { steam: 1 }],
    ['Longer parasol', 'Your swings reach 6/12% further.', { reach: 6 }], ['Quick thrust', 'You swing 5/10% faster.', { haste: 5 }], ['Fangs', 'Your critical chance goes up by 3/6%.', { crit: 3 }]],
  paths: [
    { n: 'In the shade', c: '#ffb8c4', s: [
      ['Take your time', 'Parasol Guard lasts 0.2/0.4 seconds longer.', { shadeT: .2 }], ['Angry bats', 'The bats from your parasol hit 10/20% harder.', { batD: 10 }],
      ['Good timing', 'You get 8/16 energy each time you block something in the first third of a second.', { perfect: 8 }], ['Lightweight', 'Parasol Guard costs 4/8 less energy.', { cost: 4 }],
      ['Cool shade', 'You heal 1/2 health each time you block something with your parasol.', { shadeHeal: 1 }], ['Bats in the lining', '1/2 more bats come out of your parasol.', { batN: 1 }],
      ['Your turn', 'You hit 9/18% harder for 4 seconds after you use Parasol Guard.', { afterSp: 9 }], ['Strong handle', 'You gain 3/6% guard.', { guard: 3 }]],
      k: ['Always prepared', 'Your parasol blocks a hit by itself once every 6 seconds, even while it’s closed, and 6 bats fly out when it does.', { kShade: 1 }] },
    { n: 'Fencing', c: '#c9f2ff', s: [
      ['Pointed tip', 'You hit 8/16% harder with the tip of your parasol, which is the far half of your reach.', { tip: 8 }], ['Precise', 'Your critical chance goes up by 4/8%.', { crit: 4 }],
      ['Lunge', 'Your next swing after a slide hits 20/40% harder.', { slideHit: 20 }], ['Open wide', 'Your third swing hits 12/24% harder.', { thirdx: 12 }],
      ['Knocked over', 'Your third swing stuns foes for 0.25/0.5 seconds.', { thirdStun: .25 }], ['Clean hit', 'Your critical hits deal 12/24% more damage.', { critx: .12 }],
      ['Worthy opponent', 'You deal 7/14% more damage to bosses and to foes with crowns.', { bossd: 7 }], ['Keep moving', 'You hit 5/10% harder while you’re moving.', { moving: 5 }]],
      k: ['Straight to the point', 'Your third swing also strikes everyone in a long line in front of you, and that part always lands a critical hit.', { kTip: 1 }] },
    { n: 'Nightlife', c: '#cdbcf5', s: [
      ['A small bite', 'You heal 0.5/1 health when you hit foes, up to about 3 times a second.', { leech: .5 }], ['Fresh bats', 'When you beat a foe, there’s a 15/30% chance that 2 bats fly out.', { killBat: 15 }],
      ['Night owl', 'You move 4/8% faster.', { spd: 4 }], ['Batty', 'Your critical hits have a 15/30% chance to send out a bat.', { critBat: 15 }],
      ['Fine dining', 'You deal 8/16% more damage while you have more than 80% of your health.', { full: 8 }], ['Fast wings', 'Your slides recover 8/16% faster.', { dash: 8 }],
      ['Thirsty', 'Your bats heal 0.1/0.2% of your max health each time they hit a foe.', { batHeal: .1 }], ['Trailing cape', '1/2 bats fly out each time you slide.', { slideBat: 1 }]],
      k: ['Into the night', 'You turn into a group of bats when you slide. 6 of them attack your foes, and you heal 1% of your max health. This can happen about once a second.', { kBat: 1 }] }] }
});
for (const id of ['dino', 'witch', 'nurse', 'mad', 'vamp']) { const t = TREES[id], all = t.all = []; pickN[id] = 'a1'; t.base.forEach((s, i) => all.push({ id: 'ab'[i / 3 | 0] + (i % 3 + 1), s, max: 2, row: i / 3 | 0 })); t.paths.forEach((q, j) => { const L = 'xyz'[j]; q.s.forEach((s, i) => all.push({ id: L + (i / 2 + 1 | 0) + (i % 2 + 1), s, max: 2, row: 2 + (i / 2 | 0), path: j })); all.push({ id: L + 'k', s: q.k, max: 1, row: 6, path: j, cap: 1 }) }) }
