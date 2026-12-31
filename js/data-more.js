/* Penlight Knights: the wider garden. More levels, foes, bosses, tools, keepsakes, bounties and townsfolk. */
LEVELS.push(
  { name: 'Moonlit Pond', base: '#27506b', alt: '#2f5f7c', bush: '#163448', top: '#4f8f9a', bloom: ['#f2d4ff', '#ffffff', '#ffe9a8'], ground: 'grass', patch: 'stream', root: 277, road: 'Boss road',
    kinds: ['bubble', 'skip', 'lemon', 'ant'], stages: ['clear', 'gather', 'boss'], boss: 'swan' },
  { name: 'Midnight Roastery', base: '#5a3b2e', alt: '#684637', bush: '#2e1c17', top: '#a06a45', bloom: ['#ffcf8a', '#fff1d8', '#e98a5b'], ground: 'tile', patch: 'coffee', root: 233, road: 'Boss road',
    kinds: ['bean', 'mug', 'whisk', 'pepper'], stages: ['survive', 'gather', 'boss'], boss: 'brew' },
  { name: 'The Undercellar', base: '#3b3a4a', alt: '#444357', bush: '#1c1b26', top: '#6a6880', bloom: ['#ffcf70', '#b9b4d6', '#e98a5b'], ground: 'tile', patch: 'coffee', root: 196, dark: 1,
    kinds: ['wick', 'cork', 'tin', 'puff', 'bag'], stages: ['taps', 'hunt', 'boss'], boss: 'tallow' },
  { name: 'The Ancient Depths', base: '#25343a', alt: '#2b3e44', bush: '#0f191d', top: '#4f6f63', bloom: ['#c5e36b', '#7fd0c0', '#e8f7d0'], ground: 'grass', patch: 'swirl', root: 175, dark: .6,
    kinds: ['shade', 'cork', 'mug', 'berry', 'whisk', 'puff'], stages: ['gather', 'survive', 'boss'], boss: 'dregs' }
);
GOALS.gather = 'Find the lost saplings and lead them back to the garden. They run off if you get hit'; GOALS.endless = 'Survive for as long as you can';
const HUB = { name: 'Holo Plaza', base: '#3f7f63', alt: '#4a8d6d', bush: '#22543f', top: '#6db384', bloom: ['#ffdc7e', '#f7a9a0', '#fff6e4'], ground: 'grass', root: 262 };

Object.assign(FOES, {
  bubble: { n: 'Pond Bubble', hp: 30, dmg: 10, r: 19, spd: 70, xp: 12, pearl: 1, d: 'It drifts towards you slowly and sprays when it pops, so try to pop it from far away.' },
  skip:   { n: 'Skipping Stone', hp: 50, dmg: 12, r: 17, spd: 80, xp: 15, pearl: 1, d: 'It jumps three times in a row and then needs a rest.' },
  bean:   { n: 'Jitterbean', hp: 38, dmg: 11, r: 15, spd: 130, xp: 16, pearl: 1, d: 'It darts around so quickly that it’s hard to hit.' },
  mug:    { n: 'Morning Mug', hp: 74, dmg: 13, r: 21, spd: 70, xp: 20, pearl: 2, d: 'It splashes hot coffee in front of itself.' },
  wick:   { n: 'Wandering Wick', hp: 56, dmg: 13, r: 17, spd: 95, xp: 18, pearl: 2, d: 'It leaves a trail of fire wherever it goes.' },
  cork:   { n: 'Popcork', hp: 60, dmg: 15, r: 17, spd: 80, xp: 18, pearl: 2, d: 'It bounces off the walls until it runs out of energy.' },
  shade:  { n: 'Leaf Shade', hp: 62, dmg: 18, r: 18, spd: 120, xp: 22, pearl: 2, d: 'It’s almost invisible until it attacks.' },
  swan:   { n: 'Moona, the Silver Swan', r: 58, spd: 100, xp: 130, pearl: 48, boss: 1, at: 5, hard: 1.3, bite: 1.2, d: 'She’s a silver soup bowl who would much rather be a swan.' },
  brew:   { n: 'Towa, the Midnight Pot', r: 54, spd: 120, xp: 230, pearl: 80, boss: 1, at: 11, hard: 1.3, bite: 1.2, d: 'She runs the Roastery and has never liked boba.' },
  tallow: { n: 'Nerissa, the Last Candle', r: 52, spd: 70, xp: 330, pearl: 140, boss: 1, at: 17, hard: 1, bite: 1.45, deep: 7.5, d: 'He’s a very old candle who prefers to keep things dark.' },
  dregs:  { n: 'The Ancient Depths', r: 62, spd: 60, xp: 400, pearl: 220, boss: 1, at: 20, hard: 1.05, bite: 1.8, deep: 10, d: 'This is what was asleep under the plaza.' },
  mirror: { n: 'The Reflection', r: 20, spd: 185, xp: 300, pearl: 150, boss: 1, at: 5, hard: 1.7, secret: 1, d: 'It looks just like you, and it’s very good at being you.' },
  vesper: { n: 'Queen Vesper', r: 46, spd: 130, xp: 300, pearl: 150, boss: 1, at: 5, hard: 3.3, bite: 1.75, secret: 1, d: 'You broke all three of her hives, and she’s come to talk to you about it.' },
  first:  { n: 'The First Cup', r: 56, spd: 90, xp: 0, pearl: 500, boss: 1, at: 21, hard: 1.9, bite: 2, deep: 10, secret: 1, d: 'She was the first one to ever stand on this stage.' },
  dummy:  { n: 'Straw Knight', hp: 1e9, dmg: 0, r: 22, spd: 0, xp: 0, pearl: 0, hidden: 1, d: '' }
});
Object.assign(FOES.duke, { at: 2, hard: 1 }); Object.assign(FOES.jar, { at: 8, hard: 1 }); Object.assign(FOES.scald, { at: 14, hard: 1 });
/* boss health and damage by how deep the fight happens; every boss scales from the same line */
const BOSS_HP = [[2, 2300], [5, 6500], [8, 18000], [11, 40000], [14, 94000], [17, 178000], [20, 290000], [23, 400000], [30, 640000], [45, 1700000]], BOSS_DMG = [[2, 16], [5, 20], [8, 25], [11, 31], [14, 41], [17, 66], [20, 88], [23, 96], [30, 96], [45, 140]];
const along = (t, d) => { if (d <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (d <= t[i][0]) { const [a, x] = t[i - 1], [b, y] = t[i]; return x + (y - x) * (d - a) / (b - a) } const l = t[t.length - 1]; return l[1] * (d / l[0]) ** 2 };

/* ---- twists: shown on a gate before you commit ---- */
const TWISTS = {
  gold: { n: 'Golden hour', d: 'Coins are worth double, but your foes are faster.' }, mist: { n: 'Thick mist', d: 'It’s hard to see, but you’ll level up faster.' }, crowd: { n: 'Full house', d: 'There are more foes, but you’ll get an extra item.' },
  sugar: { n: 'Sugar rush', d: 'Everyone moves faster, and that includes you.' }, thin: { n: 'Glass cannons', d: 'Everyone deals 50% more damage, and that includes you.' }
};

/* ---- tools ---- */
const savedBy = m => Object.values(m.hero).filter(h => h.wins > 0).length;
const TOOLS = [
  { id: 'spoon', n: 'Teaspoon', d: 'The teaspoon is easy to use, with good range and speed.', cd: 1, mul: 1, heavy: 1.75, arc: 1, reach: 1, how: 'You start with Gura.', ok: () => true },
  { id: 'fork', n: 'Pastry Fork', d: 'The fork is long and narrow, and it lands critical hits more often. Every third jab lunges forward.', cd: .95, mul: 1.32, heavy: 2, arc: .5, reach: 1.4, crit: 10, how: 'Beat Bae.', ok: m => m.foes.jar > 0 },
  { id: 'pin', n: 'Rolling Pin', d: 'The rolling pin is slow and heavy, but it hits a wide area. Every third swing hits everything around you.', cd: 1.5, mul: 1.6, heavy: 1.75, arc: 1.4, reach: 1.1, kb: 1.6, full3: 1, how: 'Beat Fauna.', ok: m => m.foes.can > 0 },
  { id: 'knives', n: 'Butter Knives', d: 'The knives are very fast, but each hit does less damage.', cd: .56, mul: .8, heavy: 1.6, arc: .95, reach: .88, how: 'Win a run with two different characters.', ok: m => savedBy(m) >= 2, at: m => [savedBy(m), 2] },
  { id: 'straw', n: 'Pea Straw', d: 'The straw shoots dried peas from a distance. Every third shot fires three of them.', cd: 1.05, mul: .76, heavy: 1, arc: 0, reach: 1, shot: 1, how: 'Win a run with three different characters.', ok: m => savedBy(m) >= 3, at: m => [savedBy(m), 3] }
];

/* ---- keepsakes: carry one per run ---- */
const KEEPSAKES = [
  { id: 'button', n: 'Lucky Button', d: 'You get one extra reroll on each run.', how: 'You start with this one.', ok: () => true },
  { id: 'crown', n: 'Paper Crown', d: 'You deal 30% more damage to foes with crowns, and they drop twice as many coins.', how: 'Beat Haachama.', ok: m => m.foes.duke > 0 },
  { id: 'feather', n: 'Silver Feather', d: 'Honey, jam, ice, streams and whirlpools don’t affect you.', how: 'Beat Moona.', ok: m => m.foes.swan > 0 },
  { id: 'ribbon', n: 'Gingham Ribbon', d: 'You start every room with a shield that blocks one hit.', how: 'Beat Bae.', ok: m => m.foes.jar > 0 },
  { id: 'roast', n: 'Dark Roast', d: 'You swing 20% faster, but boba heals you for 40% less.', how: 'Beat Towa.', ok: m => m.foes.brew > 0 },
  { id: 'whistle', n: 'Old Whistle', d: 'It sets off a small free special every 9 seconds while you’re fighting.', how: 'Beat Suisei.', ok: m => m.foes.scald > 0 },
  { id: 'ember', n: 'Warm Ember', d: 'Nearby foes catch fire while you have less than 40% of your health.', how: 'Beat Nerissa.', ok: m => m.foes.tallow > 0 },
  { id: 'leafk', n: 'Quiet Leaf', d: 'You start each run with both perks of a random duet.', how: 'Beat the Ancient Tako.', ok: m => m.foes.dregs > 0 },
  { id: 'shard', n: 'Mirror Shard', d: 'One in four of your swings hits a second time.', how: 'Beat the secret boss at the Moonlit Pond.', ok: m => m.foes.mirror > 0 },
  { id: 'sting', n: 'Royal Stinger', d: 'Your critical hits fire a stinger at the closest foe.', how: 'Beat the secret boss on the Watamelon Terrace.', ok: m => m.foes.vesper > 0 },
  { id: 'thumb', n: 'Potter’s Thumbprint', d: 'Once per level, you get back up instead of losing.', how: 'Beat what’s behind the sealed door.', ok: m => m.foes.first > 0 },
  { id: 'ticket', n: 'Punched Ticket', d: 'Every gate has a twist, and you earn 25 extra coins each time you finish one.', how: 'Finish 8 bounties for Cecilia.', ok: m => m.bountyDone >= 8 }
];

/* ---- bounties ---- */
const BOUNTIES = [
  { id: 'b1', n: 'Beat 60 foes', k: 'kill', goal: 60, pay: 25 }, { id: 'b2', n: 'Beat 20 foes with steam', k: 'steam', goal: 20, pay: 30 }, { id: 'b3', n: 'Beat 2 bosses', k: 'boss', goal: 2, pay: 40 },
  { id: 'b4', n: 'Finish 8 rooms', k: 'stage', goal: 8, pay: 30 }, { id: 'b5', n: 'Finish a room without getting hit', k: 'flawless', goal: 1, pay: 30 }, { id: 'b6', n: 'Smash 40 eggs', k: 'crock', goal: 40, pay: 20 },
  { id: 'b7', n: 'Open 4 chests', k: 'chest', goal: 4, pay: 25 }, { id: 'b8', n: 'Pick up 150 coins', k: 'pearl', goal: 150, pay: 30 }, { id: 'b9', n: 'Survive 3 minutes in the Endurance Stream', k: 'surv', goal: 180, pay: 35, max: 1 },
  { id: 'b10', n: 'Hold 2 duets in one run', k: 'blend', goal: 2, pay: 35, max: 1 }, { id: 'b11', n: 'Reach level 12 in a run', k: 'lv', goal: 12, pay: 35, max: 1 }, { id: 'b12', n: 'Beat 5 crowned foes', k: 'elite', goal: 5, pay: 30 },
  { id: 'b13', n: 'Finish 2 rooms with a twist', k: 'twist', goal: 2, pay: 35 }, { id: 'b14', n: 'Take a boss road', k: 'road', goal: 1, pay: 30 }, { id: 'b15', n: 'Drink 12 boba', k: 'sip', goal: 12, pay: 20 }
];

/* ---- decorations for the hub ---- */
const PLOTS = [
  { id: 'lamps', n: 'String lanterns', cost: 25 }, { id: 'tulips', n: 'Tulip bed', cost: 30 }, { id: 'pond', n: 'Lily pond', cost: 45 }, { id: 'bench', n: 'Picnic blanket', cost: 40 },
  { id: 'arch', n: 'Rose arch', cost: 60 }, { id: 'topiary', n: 'Teapot topiary', cost: 75 }, { id: 'swing', n: 'Mushroom ring', cost: 55 }, { id: 'tree', n: 'Coin blossom tree', cost: 150 }
];

CUPS.push(
  { id: 'lily', n: 'Pond Lily', a: '#8fc7d6', b: '#5f9fb5', rim: '#f2d4ff', bonus: 'Your slides recover 15% faster.', how: 'Beat Moona.', ok: m => m.foes.swan > 0 },
  { id: 'demi', n: 'Demitasse', a: '#4a2d24', b: '#33201a', rim: '#e8c79b', bonus: 'You swing 12% faster.', how: 'Beat Towa.', ok: m => m.foes.brew > 0 },
  { id: 'wax', n: 'Candlelight', a: '#fff1d8', b: '#ecd3a4', rim: '#ffb43f', bonus: 'You have 10% guard, which lowers the damage you take.', how: 'Beat Nerissa.', ok: m => m.foes.tallow > 0 },
  { id: 'deepc', n: 'Bottomless', a: '#1c2f36', b: '#132227', rim: '#c5e36b', bonus: 'You choose a perk at the start of each run.', how: 'Survive 10 minutes in the Endurance Stream.', ok: m => m.surv >= 600, at: m => [Math.floor(m.surv / 60), 10] },
  { id: 'silver', n: 'Mirror Glaze', a: '#dfe8f2', b: '#a9b9cc', rim: '#ffffff', bonus: 'You start each run with the Close Call perk.', how: 'Beat the secret boss at the Moonlit Pond.', ok: m => m.foes.mirror > 0 },
  { id: 'royal', n: 'Hornet Queen', a: '#2b2230', b: '#1d1722', rim: '#ffc94d', bonus: 'Your critical hits deal 40% more damage.', how: 'Beat the secret boss on the Watamelon Terrace.', ok: m => m.foes.vesper > 0 },
  { id: 'firstc', n: 'The First Cup', a: '#c98d66', b: '#a56c49', rim: '#e6b48e', bonus: 'You have 15% more health and deal 15% more damage.', how: 'Beat what’s behind the sealed door.', ok: m => m.foes.first > 0 }
);
CARDS.push(
  ['Paper Boat', 'It has already been around the pond twice.'],
  ['Water Lily', 'These only open at night.'],
  ['Silver Soup Spoon', 'Moona says it isn’t hers, even though it has her name on it.'],
  ['Coffee Cherry', 'This is what coffee beans look like before they’re roasted.'],
  ['Sugar Tongs', 'Nobody in the Roastery takes sugar, so these are like new.'],
  ['Unread Newspaper', 'It’s from last year, but the crossword is still good.'],
  ['Spider’s Doily', 'It took her a whole week to make this.'],
  ['Cellar Mushroom', 'It gives off just enough light to read by.'],
  ['Spent Match', 'Nerissa keeps a whole drawer full of these.'],
  ['Tea Leaf Fortune', 'It says that you should try again tomorrow.'],
  ['Cracked Thimble', 'You can still use it as a very small vase.'],
  ['Pressed Star', 'It fell into the plaza one night, so we decided to keep it.']
);

/* ---- townsfolk: the first line whose test passes is said ---- */
const FOLK = {
  mole: { n: 'Korone', role: 'upgrades', lines: [[m => m.foes.dregs, 'I can’t believe you beat that thing! Please help yourself to whatever you need.'], [m => m.wins, 'Suisei says good morning to me every day now. I’m still getting used to it.'], [m => m.runs > 3, 'You’re getting further every time. Let’s see what we can find for your next trip.'], [m => m.runs, 'Welcome back! Did you bring any coins with you?'], [() => 1, 'Hello there! If you bring me coins, I can make you stronger for every run after this one.']] },
  heron: { n: 'Odile', role: 'the potter', lines: [[m => m.foes.first, 'You found the First Penlight?'], [m => m.foes.mirror, 'Where did you get that silver penlight? I’m sure I didn’t make it.'], [m => Object.keys(m.cups).length > 5, 'You’ve built up quite a collection of penlights.'], [() => 1, 'Would you like to try a different penlight? Most of them will help you a little.']] },
  quill: { n: 'Quill', role: 'the reading corner', lines: [[m => m.foes.vesper && !m.foes.mirror, 'I read something about the Moonlit Pond. They say a strange pool appears if you clear a room there without getting hit, but only at a 3D Showcase or bigger.'], [m => m.foes.mirror && !m.foes.vesper, 'There are paper hives hidden around the Watamelon Terrace. I’d leave them alone if I were you, especially the third one. They’re only there at a 3D Showcase or bigger.'], [m => m.foes.mirror && m.foes.vesper && m.foes.dregs && !m.foes.first, 'All three marks on that old door are glowing. I think there’s another door like it at the bottom of the Ancient Depths, but it only opens at a Solo Live or bigger.'], [m => m.foes.mirror && m.foes.vesper && !m.foes.first, 'Two of the marks on that old door are glowing now. I think you’ll find the last one at the very bottom of the Ancient Depths.'], [m => m.flags.cellar && !m.foes.dregs, 'The trapdoor came loose. There’s a way down under Comet Court, and it looks like it goes very deep.'], [m => m.runs > 2, 'Someone told me that the Moonlit Pond changes if you get through it without a scratch, as long as the show is a 3D Showcase or bigger.'], [() => 1, 'I’ve been keeping notes on everything you find. Would you like to see them?']] },
  pip: { n: 'Cecilia', role: 'the notice board', lines: [[m => m.bounty.some(b => b.done), 'You finished one! Hold on, I have your coins right here.'], [m => m.bountyDone > 7, 'You’ve done so many of these that I’m starting to run out of ideas.'], [() => 1, 'I have a few jobs that need doing, if you’d like to earn some extra coins.']] },
  toad: { n: 'Basalt', role: 'the Endurance Stream', lines: [[m => m.surv >= 600, 'You lasted ten whole minutes! I didn’t think anyone could do that.'], [m => m.surv >= 180, 'That was a good try. I bet you could last even longer next time.'], [() => 1, 'Nobody has ever found the end of this stream. Do you want to see how long you can last in there?']] },
  cinder: { n: 'Cinder', role: 'the characters', lines: [[m => Object.keys(m.tools).length > 4, 'Everyone made it! I made all of their cutlery myself, you know.'], [m => Object.keys(m.tools).length > 1, 'More people want to help you. I’m sure they’ll turn up if you keep going.'], [() => 1, 'You’re not the only one who wants to help. I think more people will join you soon.']] },
  dot: { n: 'Dot', role: 'the decorations', lines: [[m => Object.keys(m.plots).length === 8, 'We finally finished decorating the plaza, and it looks wonderful!'], [() => 1, 'These won’t help you in a fight, but they’ll make the plaza look a lot nicer.']] }
};
const FRIENDS = {
  duke: ['You hit pretty hard for someone your size.', 'I’m sorry about all of that. I was having a terrible year.', 'You don’t have to bow to me, but you can if you’d like to.'],
  swan: ['This pond is a little small for me, but I like it here.', 'I’m made of real silver, you know. Well, most of me is.', 'Please come and visit any time.'],
  jar: ['I’m sorry about all of those berries.', 'Would you like some jam? I have far more than I need.', 'It’s nice to have people around again.'],
  brew: ['I still think coffee is better, but I like it here.', 'I slept for a whole hour last night!', 'I see that you couldn’t sleep either.'],
  scald: ['I feel so much better now.', 'I’ve started playing my whistle again. Would you like to hear it?', 'If I ever start boiling over again, please come and find me.'],
  tallow: ['I like how many lights there are up here.', 'Please watch your step, because I tend to drip.', 'It got very lonely down in that opera house.']
};
