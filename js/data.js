/* Penlight Knights: all content tables. Numbers live here; behaviour lives in game.js. */
const TAU = Math.PI * 2;

/* ---- five levels, three stages each ---- */
const LEVELS = [
  { name: 'Haachama’s Kitchen', base: '#2f6b5c', alt: '#397b66', bush: '#1f5148', top: '#478f70', bloom: ['#ffdc7e', '#f7a9a0', '#fff6e4'], ground: 'grass', patch: null, root: 262,
    kinds: ['cube', 'cube', 'ant', 'lemon'], stages: ['clear', 'taps', 'boss'], boss: 'duke' },
  { name: 'Watamelon Terrace', base: '#a8604f', alt: '#b56d56', bush: '#5c3b46', top: '#d99a4e', bloom: ['#ffdc7e', '#ffc46b', '#fff1c9'], ground: 'tile', patch: 'honey', root: 294,
    kinds: ['lemon', 'cube', 'bag', 'pepper'], stages: ['clear', 'survive', 'hunt'] },
  { name: 'Strawberry Hollow', base: '#6b3558', alt: '#7a4066', bush: '#3a1c3c', top: '#a3527c', bloom: ['#ffb3c7', '#ffdc7e', '#b9e6a9'], ground: 'grass', patch: 'toad', root: 247,
    kinds: ['berry', 'ant', 'bag', 'puff', 'lemon'], stages: ['taps', 'clear', 'boss'], boss: 'jar' },
  { name: 'Snowflower Inn', base: '#4f8aa3', alt: '#5d99b1', bush: '#2b566f', top: '#d5edf2', bloom: ['#ffffff', '#ffd3dc', '#ffe9a8'], ground: 'tile', patch: 'ice', root: 330,
    kinds: ['tin', 'cube', 'whisk', 'puff', 'pepper'], stages: ['survive', 'clear', 'hunt'] },
  { name: 'Comet Court', base: '#433a66', alt: '#4d4474', bush: '#251f42', top: '#6d5f9e', bloom: ['#a9e6cd', '#ff8263', '#cdbcf5'], ground: 'tile', patch: 'vent', root: 220,
    kinds: ['whisk', 'tin', 'bag', 'berry', 'pepper', 'puff'], stages: ['taps', 'survive', 'boss'], boss: 'scald' }
];
const GOALS = { clear: 'Beat all of the foes', taps: 'Break all of the buffering streams', survive: 'Hold out until the time runs out', hunt: 'Beat the foes who are wearing crowns', boss: '' };

/* ---- foes ---- */
const FOES = {
  cube:   { n: 'Sour Cube', hp: 36, dmg: 11, r: 19, spd: 105, xp: 11, pearl: 1, d: 'It squashes down before it jumps at you, so move as soon as you see it squash.' },
  ant:    { n: 'Crumb Ant', hp: 17, dmg: 6, r: 13, spd: 170, xp: 6, pearl: .5, d: 'One of these is easy to deal with, but they always come in groups.' },
  lemon:  { n: 'Lemon Lout', hp: 30, dmg: 9, r: 18, spd: 90, xp: 12, pearl: 1, d: 'It likes to stay back and spit seeds at you.' },
  bag:    { n: 'Restless Teabag', hp: 48, dmg: 14, r: 20, spd: 120, xp: 15, pearl: 1, d: 'It shakes for a moment and then charges at you in a straight line.' },
  pepper: { n: 'Pepper Mill', hp: 46, dmg: 13, r: 19, spd: 45, xp: 15, pearl: 2, d: 'It throws hot pepper at you from the other side of the room.' },
  berry:  { n: 'Fuse Berry', hp: 26, dmg: 22, r: 16, spd: 135, xp: 11, pearl: 1, d: 'It runs straight at you and explodes. The blast hurts other foes too.' },
  puff:   { n: 'Cream Puff', hp: 44, dmg: 0, r: 19, spd: 95, xp: 17, pearl: 2, d: 'It heals the other foes around it, so try to beat it first.' },
  tin:    { n: 'Biscuit Tin', hp: 72, dmg: 17, r: 22, spd: 72, xp: 20, pearl: 2, d: 'It blocks anything that hits it from the front. Walk around behind it, or use your special.' },
  whisk:  { n: 'Whirling Whisk', hp: 58, dmg: 13, r: 20, spd: 85, xp: 19, pearl: 2, d: 'It spins after you until it gets dizzy, which is a good time to hit it.' },
  tap:    { n: 'Sour Tap', hp: 125, dmg: 0, r: 25, spd: 0, xp: 25, pearl: 5, d: 'It keeps making new foes until you break it.' },
  duke:   { n: 'Haachama, the Stale Scone', hp: 2300, dmg: 17, r: 54, spd: 75, xp: 90, pearl: 35, boss: 1, d: 'He’s an old scone who has been in a bad mood for a very long time.' },
  jar:    { n: 'Bae, Keeper of the Jam', hp: 13000, dmg: 24, r: 54, spd: 65, xp: 180, pearl: 60, boss: 1, d: 'She covers the floor in jam so that you can’t get away.' },
  scald:  { n: 'Suisei, the Sour Kettle', hp: 52000, dmg: 32, r: 62, spd: 72, xp: 0, pearl: 120, boss: 1, d: 'He started boiling over years ago, and he hasn’t been able to stop since.' }
};
const MODS = { brisk: ['Fast', '#8fd6ee'], crusty: ['Tough', '#d9b08a'], fizzy: ['Explosive', '#ff9db8'] };

/* ---- level-up perks. `w` groups related perks so offers lean towards what you already hold. ---- */
const PERKS = [
  { id: 'dmg', w: 's', n: 'Strong brew', d: 'You gain 4 power, so everything you do hits harder.', max: 5 },
  { id: 'reach', w: 's', n: 'Long reach', d: 'Your swings reach 18% further.', max: 3 },
  { id: 'haste', w: 's', n: 'Extra caffeine', d: 'You swing 12% faster.', max: 4 },
  { id: 'crit', w: 's', n: 'Keen edge', d: 'Your critical chance goes up by 10%.', max: 4 },
  { id: 'critd', w: 's', n: 'Silver polish', d: 'Your critical hits deal 40% more damage.', max: 3 },
  { id: 'wave', w: 's', n: 'Ripple swing', d: 'Every third swing sends a wave of water across the ground.', max: 3 },
  { id: 'flurry', w: 's', n: 'Second swing', d: 'Your third swing hits a second time.', max: 1 },
  { id: 'rhythm', w: 's', n: 'On a roll', d: 'Every hit in a row makes you deal 3% more damage, for up to 10 hits per rank. The streak ends when you get hurt.', max: 2 },
  { id: 'hot', w: 'sb', n: 'Hot trident', d: 'Your swings burn foes, which keeps hurting them for a while.', max: 3 },

  { id: 'big', w: 'b', n: 'Rolling boil', d: '{S} is 15% bigger and 25% stronger.', max: 4 },
  { id: 'cheap', w: 'b', n: 'Loose lid', d: '{S} costs 6 less energy.', max: 3, /* with Ame it's too easy to dash forever without being hurt */ no: ['fork'] },
  { id: 'simmer', w: 'b', n: 'Gentle simmer', d: 'You gain 3 more energy every second.', max: 3 },
  { id: 'fog', w: 'b', n: 'Lingering fog', d: 'Shark Geyser leaves a cloud of hot mist behind, which burns foes.', max: 3 },
  { id: 'surge', w: 'b', n: 'Pressure valve', d: 'Your special hits 60% harder when you use it with full energy.', max: 2 },
  { id: 'whistle', w: 'b', n: 'Shrill whistle', d: '{S} stuns foes.', max: 1 },

  { id: 'trail', w: 'd', n: 'Hot trail', d: 'You hurt any foe that you slide through.', max: 3 },
  { id: 'slick', w: 'd', n: 'Double slick', d: 'You can slide one more time before you need to wait.', max: 2 },
  { id: 'glide', w: 'd', n: 'Long glide', d: 'You slide 20% further, and your slides recover 15% faster.', max: 2 },
  { id: 'rush', w: 'd', n: 'Rush hour', d: 'Your first swing after a slide hits twice as hard.', max: 2 },
  { id: 'close', w: 'd', n: 'Close call', d: 'When you slide through an attack, you get 20 energy and a burst of speed.', max: 1 },
  { id: 'spd', w: 'd', n: 'Light foot', d: 'You move 8% faster.', max: 3 },
  { id: 'skid', w: 'd', n: 'Slingshot', d: 'Sliding through a foe gives you back part of a slide.', max: 2 },
  { id: 'tempo', w: 'd', n: 'Downhill', d: 'Each slide that hits a foe makes your slides 8% stronger, up to 10 times. This wears off when you stop.', max: 2 },
  { id: 'wake', w: 'd', n: 'Splashdown', d: 'Your slides end with a splash that hurts anyone nearby.', max: 3 },

  { id: 'hp', w: 'p', n: 'Thick porcelain', d: 'You gain 22 max health and heal by the same amount.', max: 5 },
  { id: 'guard', w: 'p', n: 'Glazed finish', d: 'You gain 7% guard, which lowers the damage you take.', max: 4 },
  { id: 'thorn', w: 'p', n: 'Chipped rim', d: 'Foes take damage when they hit you, and your guard makes your swings stronger.', max: 3 },
  { id: 'lid', w: 'p', n: 'Trusty shield', d: 'You carry a shield that blocks one hit. It comes back after a while.', max: 3 },
  { id: 'iron', w: 'p', n: 'Cast iron', d: 'You gain power based on how much max health you have.', max: 2 },

  { id: 'tea', w: 't', n: 'Bigger pot', d: 'You can carry one more boba, and your boba is refilled right away.', max: 3 },
  { id: 'sip', w: 't', n: 'Sweet tooth', d: 'You heal 2 health every time you beat a foe.', max: 3 },
  { id: 'splash', w: 't', n: 'Generous pour', d: 'Drinking boba splashes hot boba on the foes around you.', max: 3 },
  { id: 'warm', w: 't', n: 'Warm belly', d: 'After you drink boba, you move faster and deal 35% more damage for 10 seconds.', max: 2 },
  { id: 'refill', w: 't', n: 'Free refills', d: 'You get a boba back after you beat enough foes, or hit a boss enough times.', max: 3 },

  { id: 'bee', w: 'f', n: 'Honeybee', d: 'A bee follows you around and stings your foes.', max: 4 },
  { id: 'leaf', w: 'f', n: 'Loose leaves', d: 'Two small saplings circle around you and hurt anything they touch.', max: 3 },
  { id: 'jelly', w: 'f', n: 'Royal jelly', d: 'Everyone who follows you hits 25% harder.', max: 3 },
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

/* ---- the Pantry: a tree of permanent upgrades. Five shelves, each growing left to right.
   at = [column, row]; need = what has to be bought first (any one of them). ---- */
const SHELVES = [['Weapon rack', '#ff8263'], ['Wardrobe', '#a9e6cd'], ['Stage lights', '#8fd6ee'], ['Bookshelf', '#cdbcf5'], ['Coin jar', '#ffdc7e']];
const PANTRY = [
  { id: 'dmg', s: 0, at: [1, 0], n: 'Better silver', d: 'Each rank gives you 1 more power on every run.', cost: [10, 20, 35, 55, 80] },
  { id: 'quick', s: 0, at: [2, 0], need: ['dmg'], n: 'Quick wrists', d: 'Each rank makes your swings 4% faster.', cost: [25, 45, 75] },
  { id: 'eye', s: 0, at: [2, 1], need: ['dmg'], n: 'Sharp eye', d: 'Each rank raises your critical chance by 3%.', cost: [25, 45, 75] },
  { id: 'follow', s: 0, at: [3, 0], need: ['quick'], n: 'Follow-through', d: 'Each rank makes your third swing hit 10% harder.', cost: [50, 90, 140] },
  { id: 'edge', s: 0, at: [3, 1], need: ['eye'], n: 'Fine engraving', d: 'Each rank makes critical hits deal 12% more damage.', cost: [50, 90, 140] },
  { id: 'giant', s: 0, at: [4, .5], need: ['follow', 'edge'], n: 'Giant tamer', d: 'Each rank lets you deal 6% more damage to bosses.', cost: [80, 130, 200] },
  { id: 'habit', s: 0, at: [5, .5], need: ['giant'], n: 'Practiced hand', d: 'You deal a little more damage for each level you gain during a run. Each rank adds 0.3% per level.', cost: [110, 180, 260] },
  { id: 'heir', s: 0, at: [6, .5], need: ['habit'], n: 'Heirloom silver', d: 'You deal 15% more damage.', cost: [420] },
  { id: 'hp', s: 1, at: [1, 0], n: 'Sturdier clay', d: 'Each rank gives you 8 more max health.', cost: [10, 20, 35, 55, 80] },
  { id: 'glaze', s: 1, at: [2, 0], need: ['hp'], n: 'Extra glaze', d: 'Each rank gives you 3% more guard, which lowers the damage you take.', cost: [30, 55, 90] },
  { id: 'wax', s: 1, at: [2, 1], need: ['hp'], n: 'Waxed foot', d: 'Each rank helps your slides recover 7% faster.', cost: [25, 45, 75] },
  { id: 'kiln', s: 1, at: [3, 0], need: ['glaze'], n: 'Kiln-fired', d: 'Each rank raises your max health by 4%.', cost: [60, 100, 150] },
  { id: 'step', s: 1, at: [3, 1], need: ['wax'], n: 'Quick feet', d: 'Each rank makes you move 3% faster.', cost: [40, 70, 110] },
  { id: 'bandage', s: 1, at: [4, 0], need: ['kiln'], n: 'Bandage tin', d: 'Each rank heals another 3% of your health when you finish a room.', cost: [60, 100, 150] },
  { id: 'spare', s: 1, at: [4, 1], need: ['step', 'kiln'], n: 'Spare shield', d: 'You start every boss fight with a shield that blocks one hit.', cost: [240] },
  { id: 'glue', s: 1, at: [5, .5], need: ['bandage', 'spare'], n: 'Pot of glue', d: 'When you run out of health, your friends help you back up. Each rank works once per run.', cost: [350, 500] },
  { id: 'proof', s: 1, at: [6, .5], need: ['glue'], n: 'Shatterproof', d: 'Your max health is 12% higher.', cost: [450] },
  { id: 'stove', s: 2, at: [1, 0], n: 'Warm stove', d: 'You start each run with 20 more energy, and you gain it faster.', cost: [15, 30, 50] },
  { id: 'flame', s: 2, at: [2, 0], need: ['stove'], n: 'Bigger flame', d: 'Each rank makes your special 6% stronger.', cost: [40, 65, 100, 150] },
  { id: 'pot', s: 2, at: [2, 1], need: ['stove'], n: 'Deeper pot', d: 'Each rank lets you carry one more boba.', cost: [60, 150] },
  { id: 'valve', s: 2, at: [3, 0], need: ['flame'], n: 'Tight valve', d: 'Each rank lowers the cost of your special by 1.', cost: [70, 110, 170] },
  { id: 'leaves', s: 2, at: [3, 1], need: ['pot'], n: 'Stronger leaves', d: 'Each rank makes boba heal 8% more.', cost: [35, 60, 95] },
  { id: 'ready', s: 2, at: [4, 0], need: ['valve'], n: 'Already boiling', d: 'You start every boss fight with full energy.', cost: [220] },
  { id: 'again', s: 2, at: [4, 1], need: ['leaves'], n: 'Second cup', d: 'Each rank gives you a 10% chance to keep your boba when you drink it.', cost: [120, 200] },
  { id: 'twin', s: 2, at: [5, .5], need: ['ready', 'again'], n: 'Twin burners', d: 'Every fifth time you use your special, it goes off a second time for free.', cost: [420] },
  { id: 'reroll', s: 3, at: [1, 0], n: 'Second thoughts', d: 'Each rank gives you one more reroll per run when you choose a perk.', cost: [30, 60, 110] },
  { id: 'head', s: 3, at: [2, 0], need: ['reroll'], n: 'Head start', d: 'Each rank lets you choose a perk at the start of the run.', cost: [120, 300] },
  { id: 'lunch', s: 3, at: [2, 1], need: ['reroll'], n: 'Packed lunch', d: 'You start each run with a weapon. Each rank after the first makes it a better one.', cost: [40, 90, 180] },
  { id: 'menu', s: 3, at: [3, 0], need: ['head'], n: 'Wider menu', d: 'You choose from four perks at a time instead of three.', cost: [260] },
  { id: 'keen', s: 3, at: [3, 1], need: ['lunch'], n: 'Good eye', d: 'Each rank makes it more likely that you find rare gear and curios.', cost: [50, 90, 150] },
  { id: 'display', s: 3, at: [4, 0], need: ['menu', 'keen'], n: 'Display case', d: 'Bosses offer you one more curio to choose from.', cost: [300] },
  { id: 'first', s: 3, at: [4, 1], need: ['keen'], n: 'Hand-me-down', d: 'You start each run with a random common curio.', cost: [380] },
  { id: 'open', s: 3, at: [5, .5], need: ['display', 'first'], n: 'Open mind', d: 'You get to choose an extra perk after the bosses of the third and sixth levels.', cost: [500] },
  { id: 'sieve', s: 4, at: [1, 0], n: 'Sugar sieve', d: 'Each rank lets you find 6% more coins.', cost: [20, 40, 70, 110] },
  { id: 'friend', s: 4, at: [2, 0], need: ['sieve'], n: 'Regular customer', d: 'Each rank makes everything at Cecilia’s stall 8% cheaper.', cost: [25, 50, 90] },
  { id: 'magnet', s: 4, at: [2, 1], need: ['sieve'], n: 'Sticky fingers', d: 'Each rank lets you pick up coins from further away.', cost: [15, 35] },
  { id: 'repute', s: 4, at: [3, 0], need: ['friend'], n: 'Good reputation', d: 'Each rank makes Cecilia’s bounties pay 15% more.', cost: [80, 150] },
  { id: 'purse2', s: 4, at: [3, 1], need: ['magnet'], n: 'Pocket money', d: 'Each rank gives you 15 coins to spend during a run. You can’t bring these home.', cost: [30, 55, 85] },
  { id: 'company', s: 4, at: [4, 0], need: ['repute'], n: 'Good company', d: 'Each rank makes everyone who follows you hit 8% harder.', cost: [50, 90, 140] },
  { id: 'polish', s: 4, at: [4, 1], need: ['purse2'], n: 'Curio polish', d: 'Each rank makes the attacks that come from curios 8% stronger.', cost: [90, 140, 200, 280] },
  { id: 'vip', s: 4, at: [5, .5], need: ['company', 'polish'], n: 'Best customer', d: 'One item at Cecilia’s stall is free every time you visit.', cost: [400] }
];
/* what the old, smaller Pantry cost, so its pearls can be given back */
const OLD_PANTRY = { hp: [15, 25, 40, 60, 90], dmg: [15, 25, 40, 60, 90], stove: [20, 45, 80], pot: [40, 110], wax: [20, 45, 80], eye: [20, 40, 70], glaze: [25, 50, 85], sieve: [20, 40, 70, 110], magnet: [15, 35], reroll: [30, 60, 110], menu: [140], lunch: [30, 80], head: [70, 170], glue: [120], friend: [25, 50] };

/* ---- penlights ---- */
const CUPS = [
  { id: 'mint', n: 'Mint Swirl', a: '#a9e6cd', b: '#7cc9ac', rim: '#fff3d6', bonus: 'This one has no bonus.', how: 'You start with this one.', ok: () => true },
  { id: 'brush', n: 'Blue Brush', a: '#f3f7fb', b: '#cfdcec', rim: '#4f7fc4', bonus: 'You have 20 more max health.', how: 'Beat Haachama.', ok: m => m.foes.duke > 0 },
  { id: 'berry', n: 'Strawberry', a: '#f0566a', b: '#c93b55', rim: '#b9e6a9', bonus: 'Boba heals you for 25% more.', how: 'Find 5 trading cards.', ok: m => Object.keys(m.cards).length >= 5, at: m => [Object.keys(m.cards).length, 5] },
  { id: 'night', n: 'Night Sky', a: '#34437f', b: '#26315f', rim: '#ffdc7e', bonus: 'Your critical chance is 8% higher.', how: 'Finish a room without getting hit.', ok: m => m.flags.flawless },
  { id: 'copper', n: 'Copper Pot', a: '#e08a55', b: '#b9653a', rim: '#ffd0a3', bonus: 'Your special is 20% stronger.', how: 'Beat 75 foes with steam.', ok: m => m.steamKills >= 75, at: m => [m.steamKills, 75] },
  { id: 'comb', n: 'Honeycomb', a: '#ffc94d', b: '#e39f2c', rim: '#fff3d6', bonus: 'You start each run with a bee.', how: 'Discover 4 duets.', ok: m => Object.keys(m.blends).length >= 4, at: m => [Object.keys(m.blends).length, 4] },
  { id: 'seam', n: 'Parting Gift', a: '#fbf6ee', b: '#e2d8cc', rim: '#e3ac3a', bonus: 'You deal 30% more damage while you have less than a third of your health.', how: 'Beat a boss while you have less than a quarter of your health left.', ok: m => m.flags.brink },
  { id: 'damask', n: 'Royal Damask', a: '#a3284d', b: '#7b1b3c', rim: '#ffdc7e', bonus: 'You find 25% more coins.', how: 'Beat Suisei.', ok: m => m.foes.scald > 0 },
  { id: 'glass', n: 'Blown Glass', a: '#d8f3f899', b: '#a6dbe599', rim: '#ffffff', bonus: 'You deal 45% more damage, but you only have half of your max health.', how: 'Beat Suisei at 3D Showcase or higher.', ok: m => m.flags.steep2 }
];

/* ---- tea cards: one hides in a crock on each stage ---- */
const CARDS = [
  ['Lucky Clover', 'Cecilia found this on the way to work one morning.'],
  ['Ladybird', 'Everyone asks Dot if they’re related, but they aren’t.'],
  ['Picnic Basket', 'There’s still half a sandwich in here.'],
  ['Lemon Slice', 'It’s so sour that nobody has ever finished one.'],
  ['Honeybee', 'This one is taking the day off.'],
  ['Straw Hat', 'The wind carried it here from some other garden.'],
  ['Toadstool', 'It’s springy enough to bounce on.'],
  ['Moth', 'This is Cecilia’s cousin, who looks exactly like Cecilia.'],
  ['Last Good Jam', 'Bae still says that her first jar was her best.'],
  ['Snow Biscuit', 'It’s much too cold to eat.'],
  ['Lost Mitten', 'We’re still looking for the other one.'],
  ['Ice Lolly', 'It has been here for years, and nobody knows why it hasn’t melted.'],
  ['Stub of Candle', 'Somebody must have been up late reading.'],
  ['Small Key', 'We’ve tried it in every lock we could find.'],
  ['Tin Whistle', 'Suisei used to play this in the evenings. She wasn’t very good at it.']
];
