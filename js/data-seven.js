/* Penlight Knights: the seven-level garden. Seven stages to a level, and what lives in the new ones. */
const STG = 7;
[['clear', 'taps', 'clear', 'hunt', 'boss'], ['clear', 'survive', 'gather', 'hunt', 'boss'], ['taps', 'clear', 'gather', 'hunt', 'boss'], ['survive', 'clear', 'taps', 'hunt', 'boss'], ['taps', 'survive', 'clear', 'hunt', 'boss'], ['clear', 'gather', 'taps', 'survive', 'boss'], ['survive', 'gather', 'clear', 'hunt', 'boss'], ['taps', 'hunt', 'survive', 'clear', 'boss'], ['gather', 'survive', 'clear', 'hunt', 'boss']].forEach((s, i) => LEVELS[i].stages = s);
LEVELS[1].boss = 'juicer'; LEVELS[3].boss = 'icebox'; LEVELS[5].road = LEVELS[6].road = 'Harder, extra perk';
LEVELS.push(
  { name: 'The Glasshouse', base: '#3f7a4a', alt: '#4a8856', bush: '#1f4a30', top: '#7fbf6a', bloom: ['#ff9db8', '#ffdc7e', '#fff6e4'], ground: 'tile', patch: 'thorn', root: 311, kinds: ['snap', 'drip', 'berry', 'puff', 'whisk', 'bubble'], stages: ['clear', 'gather', 'survive', 'hunt', 'boss'], boss: 'can' },
  { name: 'Clockwork Attic', base: '#6d5238', alt: '#7a5d41', bush: '#38281c', top: '#c99a5a', bloom: ['#ffd257', '#e8c79b', '#8fd6ee'], ground: 'tile', patch: 'belt', root: 220, kinds: ['cog', 'jackbox', 'tin', 'cork', 'pepper', 'puff'], stages: ['taps', 'clear', 'survive', 'hunt', 'boss'], boss: 'clock', road: 'Harder, extra perk' },
  { name: 'Marine’s Pirate Ship', base: '#5d6f9a', alt: '#687ba8', bush: '#2f3b5c', top: '#e08a6a', bloom: ['#fff6e4', '#ffdc7e', '#ffb3c7'], ground: 'tile', patch: null, wind: 1, root: 349, kinds: ['plane', 'gust', 'bag', 'skip', 'shade', 'mug'], stages: ['gather', 'survive', 'clear', 'hunt', 'boss'], boss: 'vane' }
);
Object.assign(FOES, {
  snap:    { n: 'Nekko King', hp: 66, dmg: 13, r: 19, spd: 0, xp: 18, coin: 2, d: 'It never moves, but it fires a slow spiral of shots.' },
  drip:    { n: 'Spray Bottle', hp: 58, dmg: 12, r: 18, spd: 85, xp: 18, coin: 2, d: 'It sprays a stream of water from side to side.' },
  cog:     { n: 'Cube Kronie', hp: 70, dmg: 15, r: 20, spd: 210, xp: 18, coin: 2, d: 'It rolls around in straight lines and never slows down.' },
  jackbox: { n: 'Just a Box', hp: 62, dmg: 15, r: 20, spd: 60, xp: 21, coin: 2, d: 'It disappears for a moment and then pops up right next to you.' },
  plane:   { n: 'SUFO', hp: 44, dmg: 13, r: 16, spd: 300, xp: 17, coin: 1, d: 'It swoops past in long curves and drops shots along the way.' },
  gust:    { n: 'Breezy Tako', hp: 60, dmg: 11, r: 21, spd: 90, xp: 20, coin: 2, d: 'It blows you around, along with any shots in the air.' },
  juicer:  { n: 'Kaela Kovalskia, the Endless Grinder', r: 54, spd: 85, xp: 130, coin: 40, boss: 1, at: 5, bite: .75, hard: .74, d: 'She has been awake for sixty hours, and you’re standing between her and the next level.' },
  icebox:  { n: 'Yukihana Lamy, the Snow Lady', r: 54, spd: 75, xp: 230, coin: 60, boss: 1, at: 11, hard: .95, d: 'She’s the most polite person at the inn, but she won’t let you through.' },
  can:     { n: 'Ceres Fauna, Keeper of the Glasshouse', r: 56, spd: 80, xp: 290, coin: 90, boss: 1, at: 14, hard: .95, d: 'She waters everything far too much and gets upset when anyone mentions it.' },
  clock:   { n: 'Ouro Kronii, the Warden of Time', r: 56, spd: 60, xp: 340, coin: 120, boss: 1, at: 17, hard: 1.05, bite: 1.1, d: 'She’s always on time, and she can’t stand to be kept waiting.' },
  vane:    { n: 'Houshou Marine, the Pirate Captain', r: 54, spd: 130, xp: 340, coin: 110, boss: 1, at: 17, hard: .9, d: 'She’s been looking for her treasure for years, and she’s sure that you’ve got it.' }
});
Object.assign(FOES.jar, { at: 8 }); Object.assign(FOES.brew, { at: 11 }); Object.assign(FOES.scald, { at: 20, hard: 1.4, bite: 1.05, coin: 200 }); Object.assign(FOES.tallow, { at: 23 }); Object.assign(FOES.dregs, { at: 26 }); FOES.first.at = 27;
const TOUR = ['duke', 'juicer', 'swan', 'jar', 'icebox', 'brew', 'can', 'clock', 'vane', 'scald', 'tallow', 'dregs'];
Object.assign(FRIENDS, {
  juicer: ['I’ve only been playing for sixty hours, so I’m just getting started.', 'I can fix your trident if you ever break it.', 'I might go to bed soon. I might not.'],
  icebox: ['Please have a drink with me before you go.', 'I hope that you didn’t catch a cold.', 'I’m trying to keep the snow on my side of the plaza.'],
  can: ['I promise that I’ve stopped watering everything twice.', 'The saplings really like you.', 'You can sit down and listen to the rain with me, if you’d like.'],
  clock: ['You’re three minutes late, but I’ll let it go.', 'I could stop time for you, but I don’t feel like it today.', 'It’s nice to have nowhere to be.'],
  vane: ['Ahoy! Have you come to join my crew?', 'I still get seasick sometimes, but don’t tell my crew.', 'I’ll be seventeen forever, you know.']
});
CARDS.push(['Cool Fauna', 'She put the glasses on so nobody could see her cry.'], ['Pumpkin Kirin', 'This is the most dangerous animal in the forest.'], ['Four-legged Fauna', 'We think that this is how she gets around at home.'], ['Smugger Kronii', 'She’s admiring somebody, and it’s herself.'], ['Saluting Kronii', 'She arrived exactly on time.'], ['Banana Mumei', 'She says that she was always like this.'], ['Peeking Marine', 'She’s only checking the weather.'], ['Marine’s Half of a Heart', 'She’s still looking for the other half.'], ['Ahoy', 'You can hear her from two harbors away.']);

/* ---- deeper perk trees ---- */
PERKS.push(
  { id: 'finish', w: 's', n: 'Strong finish', d: 'You deal 20% more damage to foes who have less than a quarter of their health left.', max: 3 },
  { id: 'cleave', w: 's', n: 'Crowd work', d: 'When you hit several foes in one swing, it hits 8% harder for each extra one.', max: 3 },
  { id: 'spark', w: 's', req: ['crit'], n: 'Lucky bounce', d: 'Your critical hits have a 15% chance to give you 8 energy and part of a slide.', max: 2 },
  { id: 'glow', w: 'b', n: 'Warmed up', d: 'You hit 10% harder for 4 seconds after you use {S}.', max: 3 },
  { id: 'left', w: 'b', n: 'Leftovers', d: 'You get 10 energy back when {S} hits at least three foes.', max: 2 },
  { id: 'dust', w: 'dp', n: 'Dust yourself off', d: 'You take 15% less damage for a moment after each slide.', max: 2 },
  { id: 'chain', w: 'd', req: ['trail', 'wake'], n: 'Keep sliding', d: 'If you slide again within a second, that slide hits 25% harder.', max: 2 },
  { id: 'huddle', w: 'p', n: 'Brace yourself', d: 'You take 12% less damage while at least three foes are close to you.', max: 2 },
  { id: 'recoil', w: 'ps', n: 'Hit back', d: 'After you get hit, your next swing hits 60% harder.', max: 2 },
  { id: 'mend', w: 'p', n: 'Slow and steady', d: 'You heal 1% of your max health every 3 seconds during a fight.', max: 2 },
  { id: 'second', w: 't', n: 'Second cup', d: 'You have a 20% chance to keep your boba when you drink it.', max: 2 },
  { id: 'strong', w: 'tb', n: 'Extra large boba', d: 'Boba heals 15% more and gives you 20 energy.', max: 2 },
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
