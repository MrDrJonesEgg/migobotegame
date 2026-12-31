/* Penlight Knights: all content tables. Numbers live here; behaviour lives in game.js. */
const TAU = Math.PI * 2;

/* ---- five levels, three stages each ---- */
const LEVELS = [
  { name: 'Haachama’s Kitchen', base: '#2f6b5c', alt: '#397b66', bush: '#1f5148', top: '#478f70', bloom: ['#ffdc7e', '#f7a9a0', '#fff6e4'], ground: 'grass', patch: null, root: 262,
    kinds: ['cube', 'cube', 'ant', 'lemon'], stages: ['clear', 'taps', 'boss'], boss: 'duke' },
  { name: 'The All-Night Forge', base: '#a8604f', alt: '#b56d56', bush: '#5c3b46', top: '#d99a4e', bloom: ['#ffdc7e', '#ffc46b', '#fff1c9'], ground: 'tile', patch: 'honey', root: 294,
    kinds: ['lemon', 'cube', 'bag', 'pepper'], stages: ['clear', 'survive', 'hunt'] },
  { name: 'The Lucky Rat Casino', base: '#6b3558', alt: '#7a4066', bush: '#3a1c3c', top: '#a3527c', bloom: ['#ffb3c7', '#ffdc7e', '#b9e6a9'], ground: 'grass', patch: 'toad', root: 247,
    kinds: ['berry', 'ant', 'bag', 'puff', 'lemon'], stages: ['taps', 'clear', 'boss'], boss: 'jar' },
  { name: 'Snowflower Inn', base: '#4f8aa3', alt: '#5d99b1', bush: '#2b566f', top: '#d5edf2', bloom: ['#ffffff', '#ffd3dc', '#ffe9a8'], ground: 'tile', patch: 'ice', root: 330,
    kinds: ['tin', 'cube', 'whisk', 'puff', 'pepper'], stages: ['survive', 'clear', 'hunt'] },
  { name: 'Comet Court', base: '#433a66', alt: '#4d4474', bush: '#251f42', top: '#6d5f9e', bloom: ['#a9e6cd', '#ff8263', '#cdbcf5'], ground: 'tile', patch: 'vent', root: 220,
    kinds: ['whisk', 'tin', 'bag', 'berry', 'pepper', 'puff'], stages: ['taps', 'survive', 'boss'], boss: 'scald' }
];
const GOALS = { clear: 'Beat all of the foes', taps: 'Break all of the buffering streams', survive: 'Hold out until the time runs out', hunt: 'Beat the foes who are wearing crowns', boss: '' };

/* ---- foes ---- */
const FOES = {
  cube:   { n: 'Cube Sapling', hp: 36, dmg: 11, r: 19, spd: 105, xp: 11, coin: 1, d: 'It squashes down before it jumps at you, so move as soon as you see it squash.' },
  ant:    { n: 'KFP Employee', hp: 17, dmg: 6, r: 13, spd: 170, xp: 6, coin: .5, d: 'One of these is easy to deal with, but they always come in groups.' },
  lemon:  { n: 'Watamelon', hp: 30, dmg: 9, r: 18, spd: 90, xp: 12, coin: 1, d: 'It likes to stay back and spit seeds at you.' },
  bag:    { n: 'Restless Tako', hp: 48, dmg: 14, r: 20, spd: 120, xp: 15, coin: 1, d: 'It shakes for a moment and then charges at you in a straight line.' },
  pepper: { n: 'Cube Hoot', hp: 46, dmg: 13, r: 19, spd: 45, xp: 15, coin: 2, d: 'It throws hot pepper at you from the other side of the room.' },
  berry:  { n: 'Fuse Squeaks', hp: 26, dmg: 22, r: 16, spd: 135, xp: 11, coin: 1, d: 'It runs straight at you and explodes. The blast hurts other foes too.' },
  puff:   { n: 'Comfy Sapling', hp: 44, dmg: 0, r: 19, spd: 95, xp: 17, coin: 2, d: 'It heals the other foes around it, so try to beat it first.' },
  tin:    { n: 'Biscuit Tin', hp: 72, dmg: 17, r: 22, spd: 72, xp: 20, coin: 2, d: 'It blocks anything that hits it from the front. Walk around behind it, or use your special.' },
  whisk:  { n: 'Spinning Friend', hp: 58, dmg: 13, r: 20, spd: 85, xp: 19, coin: 2, d: 'It spins after you until it gets dizzy, which is a good time to hit it.' },
  tap:    { n: 'Buffering Stream', hp: 125, dmg: 0, r: 25, spd: 0, xp: 25, coin: 5, d: 'New foes keep climbing out of it until you break it.' },
  duke:   { n: 'Haachama, the World’s Strongest Idol', hp: 2300, dmg: 17, r: 54, spd: 75, xp: 90, coin: 35, boss: 1, d: 'She has been working out, and she’d like everyone to know about it.' },
  jar:    { n: 'Hakos Baelz, the Embodiment of Chaos', hp: 13000, dmg: 24, r: 54, spd: 65, xp: 180, coin: 60, boss: 1, d: 'She lets her dice make all of the decisions, and she doesn’t check them first.' },
  scald:  { n: 'Hoshimachi Suisei, the Furious Comet', hp: 52000, dmg: 32, r: 62, spd: 72, xp: 0, coin: 120, boss: 1, d: 'She lost one game of Tetris, and she hasn’t been able to calm down since.' }
};
const MODS = { brisk: ['Fast', '#8fd6ee'], crusty: ['Tough', '#d9b08a'], fizzy: ['Explosive', '#ff9db8'] };

/* ---- level-up perks. `w` groups related perks so offers lean towards what you already hold. ---- */
const PERKS = [
  { id: 'dmg', w: 's', n: 'Extra hype', d: 'You gain 4 power, so everything you do hits harder.', max: 5 },
  { id: 'reach', w: 's', n: 'Long reach', d: 'Your swings reach 18% further.', max: 3 },
  { id: 'haste', w: 's', n: 'Extra caffeine', d: 'You swing 12% faster.', max: 4 },
  { id: 'crit', w: 's', n: 'Keen edge', d: 'Your critical chance goes up by 10%.', max: 4 },
  { id: 'critd', w: 's', n: 'Showstopper', d: 'Your critical hits deal 40% more damage.', max: 3 },
  { id: 'wave', w: 's', n: 'Ripple swing', d: 'Every third swing sends a wave of water across the ground.', max: 3 },
  { id: 'flurry', w: 's', n: 'Second swing', d: 'Your third swing hits a second time.', max: 1 },
  { id: 'rhythm', w: 's', n: 'On a roll', d: 'Every hit in a row makes you deal 3% more damage, for up to 10 hits per rank. The streak ends when you get hurt.', max: 2 },
  { id: 'hot', w: 'sb', n: 'Hot trident', d: 'Your swings burn foes, which keeps hurting them for a while.', max: 3 },

  { id: 'big', w: 'b', n: 'Bigger finish', d: '{S} is 15% bigger and 25% stronger.', max: 4 },
  { id: 'cheap', w: 'b', n: 'Easy routine', d: '{S} costs 6 less energy.', max: 3, /* with Ame it's too easy to dash forever without being hurt */ no: ['fork'] },
  { id: 'simmer', w: 'b', n: 'Steady breathing', d: 'You gain 3 more energy every second.', max: 3 },
  { id: 'fog', w: 'b', n: 'Hot mist', d: 'Shark Geyser leaves a cloud of hot mist behind, which burns foes.', max: 3 },
  { id: 'surge', w: 'b', n: 'All out', d: 'Your special hits 60% harder when you use it with full energy.', max: 2 },
  { id: 'whistle', w: 'b', n: 'Loud whistle', d: '{S} stuns foes.', max: 1 },

  { id: 'trail', w: 'd', n: 'Hot trail', d: 'You hurt any foe that you slide through.', max: 3 },
  { id: 'slick', w: 'd', n: 'Double slick', d: 'You can slide one more time before you need to wait.', max: 2 },
  { id: 'glide', w: 'd', n: 'Long glide', d: 'You slide 20% further, and your slides recover 15% faster.', max: 2 },
  { id: 'rush', w: 'd', n: 'Rush hour', d: 'Your first swing after a slide hits twice as hard.', max: 2 },
  { id: 'close', w: 'd', n: 'Close call', d: 'When you slide through an attack, you get 20 energy and a burst of speed.', max: 1 },
  { id: 'spd', w: 'd', n: 'Light foot', d: 'You move 8% faster.', max: 3 },
  { id: 'skid', w: 'd', n: 'Slingshot', d: 'Sliding through a foe gives you back part of a slide.', max: 2 },
  { id: 'tempo', w: 'd', n: 'Downhill', d: 'Each slide that hits a foe makes your slides 8% stronger, up to 10 times. This wears off when you stop.', max: 2 },
  { id: 'wake', w: 'd', n: 'Splashdown', d: 'Your slides end with a splash that hurts anyone nearby.', max: 3 },

  { id: 'hp', w: 'p', n: 'Thick skin', d: 'You gain 22 max health and heal by the same amount.', max: 5 },
  { id: 'guard', w: 'p', n: 'Idol training', d: 'You gain 7% guard, which lowers the damage you take.', max: 4 },
  { id: 'thorn', w: 'p', n: 'Prickly', d: 'Foes take damage when they hit you, and your guard makes your swings stronger.', max: 3 },
  { id: 'lid', w: 'p', n: 'Trusty shield', d: 'You carry a shield that blocks one hit. It comes back after a while.', max: 3 },
  { id: 'iron', w: 'p', n: 'Iron idol', d: 'You gain power based on how much max health you have.', max: 2 },

  { id: 'tea', w: 't', n: 'Bigger cup', d: 'You can carry one more boba, and your boba is refilled right away.', max: 3 },
  { id: 'sip', w: 't', n: 'Sweet tooth', d: 'You heal 2 health every time you beat a foe.', max: 3 },
  { id: 'splash', w: 't', n: 'Spilled boba', d: 'Drinking boba splashes hot boba on the foes around you.', max: 3 },
  { id: 'warm', w: 't', n: 'Boba boost', d: 'After you drink boba, you move faster and deal 35% more damage for 10 seconds.', max: 2 },
  { id: 'refill', w: 't', n: 'Free refills', d: 'You get a boba back after you beat enough foes, or hit a boss enough times.', max: 3 },

  { id: 'bee', w: 'f', n: 'Honeybee', d: 'A bee follows you around and stings your foes.', max: 4 },
  { id: 'leaf', w: 'f', n: 'Fauna’s saplings', d: 'Two small saplings circle around you and hurt anything they touch.', max: 3 },
  { id: 'jelly', w: 'f', n: 'Helpful friends', d: 'Everyone who follows you hits 25% harder.', max: 3 },
  { id: 'honey', w: 'f', n: 'Sticky honey', d: 'Your bees, saplings and waves slow foes down.', max: 1 },

  { id: 'luck', w: '', n: 'Four-leaf clover', d: 'You find better items, and you pick up 12% more coins.', max: 3 }
];

/* ---- hidden blends: hold every perk in `need` and the new effect switches on ---- */
const BLENDS = [
  { id: 'tidal', need: ['wave', 'flurry'], n: 'Tidal Wave', d: 'Your third swing sends out three waves instead of one.', h: 'One wave might not be enough for you.' },
  { id: 'boil', need: ['hot', 'big'], n: 'Big Finish', d: '{S} sets off every burn at once and spreads what’s left to other foes.', h: 'Try burning a few foes before you use your special.' },
  { id: 'loco', need: ['trail', 'fog'], n: 'Smoke Machine', d: 'Your slides leave hot clouds behind and give you some energy.', h: 'See what happens when your slides leave hot mist behind.' },
  { id: 'gold', need: ['lid', 'thorn'], n: 'Parting Gift', d: 'A free special goes off whenever your shield breaks.', h: 'There’s a way to make it worth it when your shield breaks.' },
  { id: 'high', need: ['splash', 'surge'], n: 'Boba Rush', d: 'Drinking boba gives you full energy.', h: 'A sip of boba could give you a lot of energy.' },
  { id: 'court', need: ['bee', 'crit'], n: 'Bee Squad', d: 'Your bees can land critical hits, and they all attack whichever foe you crit.', h: 'The bees pay attention when you land a critical hit.' },
  { id: 'toffee', need: ['honey', 'hot'], n: 'Overheated', d: 'Foes who are both slowed and burning get stunned, and they take 40% more damage.', h: 'Honey does something interesting when you heat it up.' },
  { id: 'pour', need: ['close', 'critd'], n: 'Perfect Dodge', d: 'After you slide through an attack, your next swing is always critical.', h: 'A last-second dodge can set up a great hit.' },
  { id: 'china', need: ['trail', 'iron'], n: 'Bull in a Merch Shop', d: 'Your slides knock foes aside, and they hit harder the more max health you have.', h: 'A heavy character with a dangerous slide could do some real damage.' },
  { id: 'comet', need: ['tempo', 'wake'], n: 'Shooting Star', d: 'When you’re sliding at full speed, your splashes are bigger and stronger, and they burn foes.', h: 'Get your slides going as fast as you can, and then make a splash.' },
  { id: 'autumn', need: ['leaf', 'haste'], n: 'Excited Saplings', d: 'Your saplings fly wider and faster while you’re swinging.', h: 'The saplings seem to like it when you swing quickly.' },
  { id: 'cream', need: ['sip', 'refill'], n: 'Saved for Later', d: 'Healing that you don’t need turns into a barrier that soaks up damage.', h: 'It might be worth healing more than you need to.' },
  { id: 'cresc', need: ['rhythm', 'simmer'], n: 'Crescendo', d: 'While you’re on a full streak, every third swing sets off a small free {S}.', h: 'Something happens if you keep a long streak going.' }
];

/* ---- a tree of permanent upgrades. Five shelves, each growing left to right.
   at = [column, row]; need = what has to be bought first (any one of them). ---- */
const SHELVES = [['Weapon rack', '#ff8263'], ['Wardrobe', '#a9e6cd'], ['Stage lights', '#8fd6ee'], ['Bookshelf', '#cdbcf5'], ['Coin jar', '#ffdc7e']];
const PANTRY = [
  { id: 'dmg', s: 0, at: [1, 0], n: 'Better weapons', d: 'Each rank gives you 1 more power on every run.', cost: [10, 20, 35, 55, 80] },
  { id: 'quick', s: 0, at: [2, 0], need: ['dmg'], n: 'Quick wrists', d: 'Each rank makes your swings 4% faster.', cost: [25, 45, 75] },
  { id: 'eye', s: 0, at: [2, 1], need: ['dmg'], n: 'Sharp eye', d: 'Each rank raises your critical chance by 3%.', cost: [25, 45, 75] },
  { id: 'follow', s: 0, at: [3, 0], need: ['quick'], n: 'Follow-through', d: 'Each rank makes your third swing hit 10% harder.', cost: [50, 90, 140] },
  { id: 'edge', s: 0, at: [3, 1], need: ['eye'], n: 'Fine sharpening', d: 'Each rank makes critical hits deal 12% more damage.', cost: [50, 90, 140] },
  { id: 'giant', s: 0, at: [4, .5], need: ['follow', 'edge'], n: 'Giant tamer', d: 'Each rank lets you deal 6% more damage to bosses.', cost: [80, 130, 200] },
  { id: 'habit', s: 0, at: [5, .5], need: ['giant'], n: 'Practiced hand', d: 'You deal a little more damage for each level you gain during a run. Each rank adds 0.3% per level.', cost: [110, 180, 260] },
  { id: 'heir', s: 0, at: [6, .5], need: ['habit'], n: 'Legendary weapons', d: 'You deal 15% more damage.', cost: [420] },
  { id: 'hp', s: 1, at: [1, 0], n: 'Vocal training', d: 'Each rank gives you 8 more max health.', cost: [10, 20, 35, 55, 80] },
  { id: 'glaze', s: 1, at: [2, 0], need: ['hp'], n: 'Thicker costume', d: 'Each rank gives you 3% more guard, which lowers the damage you take.', cost: [30, 55, 90] },
  { id: 'wax', s: 1, at: [2, 1], need: ['hp'], n: 'New dancing shoes', d: 'Each rank helps your slides recover 7% faster.', cost: [25, 45, 75] },
  { id: 'kiln', s: 1, at: [3, 0], need: ['glaze'], n: 'Stage fitness', d: 'Each rank raises your max health by 4%.', cost: [60, 100, 150] },
  { id: 'step', s: 1, at: [3, 1], need: ['wax'], n: 'Quick feet', d: 'Each rank makes you move 3% faster.', cost: [40, 70, 110] },
  { id: 'bandage', s: 1, at: [4, 0], need: ['kiln'], n: 'Bandage tin', d: 'Each rank heals another 3% of your health when you finish a room.', cost: [60, 100, 150] },
  { id: 'spare', s: 1, at: [4, 1], need: ['step', 'kiln'], n: 'Spare shield', d: 'You start every boss fight with a shield that blocks one hit.', cost: [240] },
  { id: 'glue', s: 1, at: [5, .5], need: ['bandage', 'spare'], n: 'A little help', d: 'When you run out of health, your friends help you back up. Each rank works once per run.', cost: [350, 500] },
  { id: 'proof', s: 1, at: [6, .5], need: ['glue'], n: 'Idol stamina', d: 'Your max health is 12% higher.', cost: [450] },
  { id: 'stove', s: 2, at: [1, 0], n: 'Warm-up lap', d: 'You start each run with 20 more energy, and you gain it faster.', cost: [15, 30, 50] },
  { id: 'flame', s: 2, at: [2, 0], need: ['stove'], n: 'Brighter lights', d: 'Each rank makes your special 6% stronger.', cost: [40, 65, 100, 150] },
  { id: 'pot', s: 2, at: [2, 1], need: ['stove'], n: 'Bigger cup holder', d: 'Each rank lets you carry one more boba.', cost: [60, 150] },
  { id: 'valve', s: 2, at: [3, 0], need: ['flame'], n: 'Good pacing', d: 'Each rank lowers the cost of your special by 1.', cost: [70, 110, 170] },
  { id: 'leaves', s: 2, at: [3, 1], need: ['pot'], n: 'Better boba', d: 'Each rank makes boba heal 8% more.', cost: [35, 60, 95] },
  { id: 'ready', s: 2, at: [4, 0], need: ['valve'], n: 'Already warmed up', d: 'You start every boss fight with full energy.', cost: [220] },
  { id: 'again', s: 2, at: [4, 1], need: ['leaves'], n: 'Free refill', d: 'Each rank gives you a 10% chance to keep your boba when you drink it.', cost: [120, 200] },
  { id: 'twin', s: 2, at: [5, .5], need: ['ready', 'again'], n: 'Double encore', d: 'Every fifth time you use your special, it goes off a second time for free.', cost: [420] },
  { id: 'reroll', s: 3, at: [1, 0], n: 'Second thoughts', d: 'Each rank gives you one more reroll per run when you choose a perk.', cost: [30, 60, 110] },
  { id: 'head', s: 3, at: [2, 0], need: ['reroll'], n: 'Head start', d: 'Each rank lets you choose a perk at the start of the run.', cost: [120, 300] },
  { id: 'lunch', s: 3, at: [2, 1], need: ['reroll'], n: 'Packed bag', d: 'You start each run with a weapon. Each rank after the first makes it a better one.', cost: [40, 90, 180] },
  { id: 'menu', s: 3, at: [3, 0], need: ['head'], n: 'Wider menu', d: 'You choose from four perks at a time instead of three.', cost: [260] },
  { id: 'keen', s: 3, at: [3, 1], need: ['lunch'], n: 'Good eye', d: 'Each rank makes it more likely that you find rare gear and curios.', cost: [50, 90, 150] },
  { id: 'display', s: 3, at: [4, 0], need: ['menu', 'keen'], n: 'Display case', d: 'Bosses offer you one more curio to choose from.', cost: [300] },
  { id: 'first', s: 3, at: [4, 1], need: ['keen'], n: 'Hand-me-down', d: 'You start each run with a random common curio.', cost: [380] },
  { id: 'open', s: 3, at: [5, .5], need: ['display', 'first'], n: 'Open mind', d: 'You get to choose an extra perk after the bosses of the third and sixth levels.', cost: [500] },
  { id: 'sieve', s: 4, at: [1, 0], n: 'Coin counter', d: 'Each rank lets you find 6% more coins.', cost: [20, 40, 70, 110] },
  { id: 'friend', s: 4, at: [2, 0], need: ['sieve'], n: 'Regular customer', d: 'Each rank makes everything at Cecilia’s stall 8% cheaper.', cost: [25, 50, 90] },
  { id: 'magnet', s: 4, at: [2, 1], need: ['sieve'], n: 'Sticky fingers', d: 'Each rank lets you pick up coins from further away.', cost: [15, 35] },
  { id: 'repute', s: 4, at: [3, 0], need: ['friend'], n: 'Good reputation', d: 'Each rank makes Cecilia’s bounties pay 15% more.', cost: [80, 150] },
  { id: 'purse2', s: 4, at: [3, 1], need: ['magnet'], n: 'Pocket money', d: 'Each rank gives you 15 coins to spend during a run. You can’t bring these home.', cost: [30, 55, 85] },
  { id: 'company', s: 4, at: [4, 0], need: ['repute'], n: 'Good company', d: 'Each rank makes everyone who follows you hit 8% harder.', cost: [50, 90, 140] },
  { id: 'polish', s: 4, at: [4, 1], need: ['purse2'], n: 'Curio polish', d: 'Each rank makes the attacks that come from curios 8% stronger.', cost: [90, 140, 200, 280] },
  { id: 'vip', s: 4, at: [5, .5], need: ['company', 'polish'], n: 'Best customer', d: 'One item at Cecilia’s stall is free every time you visit.', cost: [400] }
];
/* what the first, smaller set of upgrades cost, so its coins can be given back */
const OLD_PANTRY = { hp: [15, 25, 40, 60, 90], dmg: [15, 25, 40, 60, 90], stove: [20, 45, 80], pot: [40, 110], wax: [20, 45, 80], eye: [20, 40, 70], glaze: [25, 50, 85], sieve: [20, 40, 70, 110], magnet: [15, 35], reroll: [30, 60, 110], menu: [140], lunch: [30, 80], head: [70, 170], glue: [120], friend: [25, 50] };

/* ---- penlights ---- */
const CUPS = [
  { id: 'mint', n: 'Mint Penlight', a: '#a9e6cd', b: '#7cc9ac', rim: '#fff3d6', bonus: 'This one has no bonus.', how: 'You start with this one.', ok: () => true },
  { id: 'brush', n: 'Haachama Blue', a: '#f3f7fb', b: '#cfdcec', rim: '#4f7fc4', bonus: 'You have 20 more max health.', how: 'Beat Haachama.', ok: m => m.foes.duke > 0 },
  { id: 'berry', n: 'Strawberry Red', a: '#f0566a', b: '#c93b55', rim: '#b9e6a9', bonus: 'Boba heals you for 25% more.', how: 'Find 5 trading cards.', ok: m => Object.keys(m.cards).length >= 5, at: m => [Object.keys(m.cards).length, 5] },
  { id: 'night', n: 'Midnight Navy', a: '#34437f', b: '#26315f', rim: '#ffdc7e', bonus: 'Your critical chance is 8% higher.', how: 'Finish a room without getting hit.', ok: m => m.flags.flawless },
  { id: 'copper', n: 'Phoenix Orange', a: '#e08a55', b: '#b9653a', rim: '#ffd0a3', bonus: 'Your special is 20% stronger.', how: 'Beat 75 foes with special attacks.', ok: m => m.steamKills >= 75, at: m => [m.steamKills, 75] },
  { id: 'comb', n: 'Honey Yellow', a: '#ffc94d', b: '#e39f2c', rim: '#fff3d6', bonus: 'You start each run with a bee.', how: 'Discover 4 duets.', ok: m => Object.keys(m.blends).length >= 4, at: m => [Object.keys(m.blends).length, 4] },
  { id: 'seam', n: 'Taped-up White', a: '#fbf6ee', b: '#e2d8cc', rim: '#e3ac3a', bonus: 'You deal 30% more damage while you have less than a third of your health.', how: 'Beat a boss while you have less than a quarter of your health left.', ok: m => m.flags.brink },
  { id: 'damask', n: 'Reaper Crimson', a: '#a3284d', b: '#7b1b3c', rim: '#ffdc7e', bonus: 'You find 25% more coins.', how: 'Beat Suisei.', ok: m => m.foes.scald > 0 },
  { id: 'glass', n: 'Clear Penlight', a: '#d8f3f899', b: '#a6dbe599', rim: '#ffffff', bonus: 'You deal 45% more damage, but you only have half of your max health.', how: 'Beat Suisei at 3D Showcase or higher.', ok: m => m.flags.steep2 }
];

/* ---- trading cards: some eggs have one inside ---- */
const CARDS = [
  ['Peeking Haachama', 'She heard that somebody was cooking.'],
  ['Haachama and Friend', 'He’s only a chick, but she’s already teaching him to cook.'],
  ['Picnic Basket', 'Please don’t ask her what’s in the sack.'],
  ['Embarrassed Kaela', 'Somebody asked her how many hours she has played this week.'],
  ['Honeybee', 'She has already delivered every present twice.'],
  ['Straw Hat', 'She found a game that takes nine hundred hours to finish.'],
  ['Strawberry Bae', 'Nobody has been brave enough to ask her about the costume.'],
  ['Bae on Drums', 'The neighbors have written several letters.'],
  ['Smug Bae', 'She already knows what the dice are going to say.'],
  ['Round Lamy', 'She rolls very well on snow.'],
  ['Botan’s Pajamas', 'She’s dressed as a sheep, and she’s very comfortable.'],
  ['Padoru Nene', 'She walked all the way here with that sack.'],
  ['Suisei’s Tent', 'She’s not coming out until she’s ready.'],
  ['Suisei’s Cheer Squad', 'It’s just her, but she’s very loud.'],
  ['The Comet', 'She was found shining all by herself.']
];
