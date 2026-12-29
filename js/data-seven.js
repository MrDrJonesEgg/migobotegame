/* Penlight Knights: the seven-level garden. Seven stages to a level, and what lives in the new ones. */
const STG = 7;
[['clear', 'taps', 'clear', 'hunt', 'boss'], ['clear', 'survive', 'gather', 'hunt', 'boss'], ['taps', 'clear', 'gather', 'hunt', 'boss'], ['survive', 'clear', 'taps', 'hunt', 'boss'], ['taps', 'survive', 'clear', 'hunt', 'boss'], ['clear', 'gather', 'taps', 'survive', 'boss'], ['survive', 'gather', 'clear', 'hunt', 'boss'], ['taps', 'hunt', 'survive', 'clear', 'boss'], ['gather', 'survive', 'clear', 'hunt', 'boss']].forEach((s, i) => LEVELS[i].stages = s);
LEVELS[1].boss = 'juicer'; LEVELS[3].boss = 'icebox'; LEVELS[5].road = LEVELS[6].road = 'Harder, extra perk';
LEVELS.push(
  { name: 'The Glasshouse', base: '#3f7a4a', alt: '#4a8856', bush: '#1f4a30', top: '#7fbf6a', bloom: ['#ff9db8', '#ffdc7e', '#fff6e4'], ground: 'tile', patch: 'thorn', root: 311, kinds: ['snap', 'drip', 'berry', 'puff', 'whisk', 'bubble'], stages: ['clear', 'gather', 'survive', 'hunt', 'boss'], boss: 'can' },
  { name: 'Clockwork Attic', base: '#6d5238', alt: '#7a5d41', bush: '#38281c', top: '#c99a5a', bloom: ['#ffd257', '#e8c79b', '#8fd6ee'], ground: 'tile', patch: 'belt', root: 220, kinds: ['cog', 'jackbox', 'tin', 'cork', 'pepper', 'puff'], stages: ['taps', 'clear', 'survive', 'hunt', 'boss'], boss: 'clock', road: 'Harder, extra perk' },
  { name: 'Pirate Rooftops', base: '#5d6f9a', alt: '#687ba8', bush: '#2f3b5c', top: '#e08a6a', bloom: ['#fff6e4', '#ffdc7e', '#ffb3c7'], ground: 'tile', patch: null, wind: 1, root: 349, kinds: ['plane', 'gust', 'bag', 'skip', 'shade', 'mug'], stages: ['gather', 'survive', 'clear', 'hunt', 'boss'], boss: 'vane' }
);
Object.assign(FOES, {
  snap:    { n: 'Snapdragon', hp: 66, dmg: 13, r: 19, spd: 0, xp: 18, pearl: 2, d: 'It never moves, but it fires a slow spiral of shots.' },
  drip:    { n: 'Leaky Hose', hp: 58, dmg: 12, r: 18, spd: 85, xp: 18, pearl: 2, d: 'It sprays a stream of water from side to side.' },
  cog:     { n: 'Loose Cog', hp: 70, dmg: 15, r: 20, spd: 210, xp: 18, pearl: 2, d: 'It rolls around in straight lines and never slows down.' },
  jackbox: { n: 'Jack-in-the-box', hp: 62, dmg: 15, r: 20, spd: 60, xp: 21, pearl: 2, d: 'It disappears for a moment and then pops up right next to you.' },
  plane:   { n: 'Paper Plane', hp: 44, dmg: 13, r: 16, spd: 300, xp: 17, pearl: 1, d: 'It swoops past in long curves and drops shots along the way.' },
  gust:    { n: 'Grumpy Gust', hp: 60, dmg: 11, r: 21, spd: 90, xp: 20, pearl: 2, d: 'It blows you around, along with any shots in the air.' },
  juicer:  { n: 'Big Squeeze, the Lemon Press', r: 54, spd: 85, xp: 130, pearl: 40, boss: 1, at: 5, bite: .75, hard: .74, d: 'He has squeezed every lemon on the Terrace, and now he’d like to squeeze you.' },
  icebox:  { n: 'Sir Frostwell, the Ice Bucket', r: 54, spd: 75, xp: 230, pearl: 60, boss: 1, at: 11, hard: .95, d: 'He’s the most polite person in the Pantry, but he won’t let you through.' },
  can:     { n: 'Fauna, the Rusty Watering Can', r: 56, spd: 80, xp: 290, pearl: 90, boss: 1, at: 14, hard: .95, d: 'He waters everything far too much and gets upset when anyone mentions it.' },
  clock:   { n: 'Madam Cuckoo, the Attic Clock', r: 56, spd: 60, xp: 340, pearl: 120, boss: 1, at: 17, hard: 1.05, bite: 1.1, d: 'She’s always on time, and she can’t stand to be kept waiting.' },
  vane:    { n: 'Captain Weathervane', r: 54, spd: 130, xp: 340, pearl: 110, boss: 1, at: 17, hard: .9, d: 'He goes wherever the wind takes him, and today that’s straight at you.' }
});
Object.assign(FOES.jar, { at: 8 }); Object.assign(FOES.brew, { at: 11 }); Object.assign(FOES.scald, { at: 20, hard: 1.4, bite: 1.05, pearl: 200 }); Object.assign(FOES.tallow, { at: 23 }); Object.assign(FOES.dregs, { at: 26 }); FOES.first.at = 27;
const TOUR = ['duke', 'juicer', 'swan', 'jar', 'icebox', 'brew', 'can', 'clock', 'vane', 'scald', 'tallow', 'dregs'];
Object.assign(FRIENDS, {
  juicer: ['Would you like some lemonade? I made it this morning.', 'My handle is a little stiff today.', 'I’m trying to be less bitter about things.'],
  icebox: ['It’s a pleasure to see you. Please be careful of the frost.', 'I can keep something cold for you, if you’d like.', 'That was a very good fight. You should be proud.'],
  can: ['I promise I only watered it a little!', 'Dot lets me help out on Tuesdays now.', 'Is it raining, or is that me again?'],
  clock: ['You’re three minutes late, but I don’t mind.', 'I’ve started running a little slower, and I like it much better.', 'Cuckoo! I’m sorry, it’s just a habit.'],
  vane: ['The wind is coming from the east today.', 'You should come and see the view from the roof.', 'I used to get so dizzy up there.']
});
CARDS.push(['Seed Packet', 'The label fell off, so we won’t know what they are until they grow.'], ['Garden Gnome', 'He was here before any of us moved in.'], ['Rusty Trowel', 'It still digs just fine.'], ['Lost Screw', 'It probably came out of something important.'], ['Old Photograph', 'This is the Teahouse on the day it opened.'], ['Music Box', 'It stops halfway through the song every time.'], ['Weather Report', 'It has said “windy” every day since they started printing it.'], ['Bird’s Nest', 'Somebody lined it with tea towels.'], ['Star Chart', 'You can see all of these from the roof on a clear night.']);

/* ---- deeper perk trees ---- */
PERKS.push(
  { id: 'finish', w: 's', n: 'Clean plate', d: 'You deal 20% more damage to foes who have less than a quarter of their health left.', max: 3 },
  { id: 'cleave', w: 's', n: 'Big helping', d: 'When you hit several foes in one swing, it hits 8% harder for each extra one.', max: 3 },
  { id: 'spark', w: 's', req: ['crit'], n: 'Lucky bounce', d: 'Your critical hits have a 15% chance to give you 8 energy and part of a slide.', max: 2 },
  { id: 'glow', w: 'b', n: 'Warmed up', d: 'You hit 10% harder for 4 seconds after you use {S}.', max: 3 },
  { id: 'left', w: 'b', n: 'Leftovers', d: 'You get 10 energy back when {S} hits at least three foes.', max: 2 },
  { id: 'dust', w: 'dp', n: 'Dust yourself off', d: 'You take 15% less damage for a moment after each slide.', max: 2 },
  { id: 'chain', w: 'd', req: ['trail', 'wake'], n: 'Keep sliding', d: 'If you slide again within a second, that slide hits 25% harder.', max: 2 },
  { id: 'huddle', w: 'p', n: 'Brace yourself', d: 'You take 12% less damage while at least three foes are close to you.', max: 2 },
  { id: 'recoil', w: 'ps', n: 'Hit back', d: 'After you get hit, your next swing hits 60% harder.', max: 2 },
  { id: 'mend', w: 'p', n: 'Slow and steady', d: 'You heal 1% of your max health every 3 seconds during a fight.', max: 2 },
  { id: 'second', w: 't', n: 'Second steep', d: 'You have a 20% chance to keep your boba when you drink it.', max: 2 },
  { id: 'strong', w: 'tb', n: 'Builder’s brew', d: 'Boba heals 15% more and gives you 20 energy.', max: 2 },
  { id: 'crowd', w: 'f', req: ['pals'], n: 'Strength in numbers', d: 'You deal 3% more damage for everyone who is following you, up to 25%.', max: 2 },
  { id: 'front', w: 'i', n: 'Cold front', d: 'Foes slowly get chilled when they stand near you.', max: 2 },
  { id: 'tax', w: 'g', n: 'Finder’s fee', d: 'Bosses and foes with crowns drop 50% more coins.', max: 2 }
);
BLENDS.push(
  { id: 'spotless', need: ['finish', 'crit'], n: 'Clean Finish', d: 'Your critical hits instantly beat ordinary foes who have less than a quarter of their health left.', h: 'A critical hit is a good way to finish the job.' },
  { id: 'rage', need: ['recoil', 'thorn'], n: 'Short Fuse', d: 'When you get hit, your next three swings are critical.', h: 'Let them hit you, and then hit back.' },
  { id: 'kettle2', need: ['glow', 'surge'], n: 'Long Encore', d: 'You stay warmed up for twice as long after using your special.', h: 'Your special could keep you warm for longer.' },
  { id: 'icerink', need: ['front', 'spd'], n: 'Skating Rink', d: 'You run 25% faster when there are chilled or frozen foes nearby.', h: 'You could move quickly if everything around you were cold.' },
  { id: 'bottom2', need: ['second', 'strong'], n: 'Extra Boba', d: 'Drinking boba also protects you from the next hit you take.', h: 'A strong boba goes a long way.' }
);
CARDS.length;
