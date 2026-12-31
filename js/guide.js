/* Penlight Knights: the guide in the pause menu, and which parts of the game you've seen so far.
   GUIDE has one entry for each tab, and every tab is a list of [title, text, when, id]. Something with a `when` only shows up once that's true, and it's marked as new until you've read it. The id is what the save remembers.
   GUIDE_WHO has the details of each character. The numbers are what she starts with, so change them here when you change them in the game. */

/* ---------- what you've seen: META.n keeps rm_ for rooms, bm_ for bosses and gd_ for parts of the guide that you've read ---------- */
const guideSeen = k => !!META.n?.[k], guideMark = k => { (META.n ??= {})[k] = 1 };
const metBoss = k => guideSeen('bm_' + k) || !!META.foes[k] || !!META.foes['x' + k];
const loadUnseen = loadStage; loadStage = function (i) { loadUnseen(i); if (p.mode === 'main' && !p.prac && ROOM[stage.type] && !stage.side) guideMark('rm_' + stage.type) };
const summonUnseen = summonBoss; summonBoss = function (kind, ...a) { if (!p.prac) guideMark('bm_' + baseKind(kind)); summonUnseen(kind, ...a) };
/* the guide has the long version of what to do in a room, and the room itself only shows the short one. A room without a short one shows nothing but its name */
const ROOM_HELP = {}; for (const k in GOALS) ROOM_HELP[k] = GOALS[k]; ROOM_HELP.dance = 'Be on the green tile when the beat lands. The yellow tile is the one after it. Some stages have a much harder routine that gives you twice the experience';
const ROOM_SHORT = {
  survive: 'Hold out until the time runs out', hunt: 'Beat the foes with crowns', gather: 'Lead the lost saplings back to the garden', spot: 'Stay in the spotlight', ticks: 'Switch off every alarm clock before it rings', whack: 'Hit the takos, but not the angry ones', dodge: 'Dodge everything', eggs: 'Find the five golden eggs', guard: 'Protect the merch stand from the thieves',
  rain: 'Catch the coins', dance: 'Be on the green tile when the beat lands', fives: 'Give every fan a high five', shop: '', rest: '', cook: 'Knock the ingredients into the pot', grill: 'Pick up the food and stay off the burners', anvil: 'Hit the anvil when the ring reaches it', ore: 'Break as much ore as you can', roulette: 'Stand on the color that Bae calls out', slots: 'Hit the machines and try to match the pictures',
  skate: 'Pick up the sake', warm: 'Get all five fires burning at once', cometrun: 'Outrun the comet', blocks: 'Keep out from under the blocks', lily: 'Cross the pond and pick the flower', maze: 'Collect the lights', invade: 'Hit the saucer to turn off its shield, and stop the takos', echoes: 'Step on the lights in the same order', sleeper: 'Collect the bubbles, and stand still while the eye is open', water: 'Carry water from the pond to the plants',
  bigclock: 'Get to each hour that lights up', dig: 'Find the treasure under the deck', clouds: 'Cross the clouds before they fade away', bombs: 'Knock the carrot bombs into the rubble', juggler: 'Keep the balls in the air', sniper: 'Pick up the ramen, and hide from Botan’s shots', masks: 'Watch the glowing mask, and hit it once they stop', scoop: 'Catch the goldfish', split: 'Beat the giants', fuse: 'Foes blow up after you beat them', pass: 'Beat whoever is wearing the crown', guards: 'Beat the leader of each group first',
  stampede: 'Stay out of the red lanes', race: 'Beat each wave before the timer runs out', shrink: 'Stay in the light', trio: 'Beat all three members of the group', bowl: 'Knock the bowling balls into the foes', runaway: 'Catch the thieves', imposter: 'Find the impostor and hit it', notes: 'Catch the gold notes and stay away from the red ones', copycat: 'Copy the steps that Hajime shows you', floorbeat: 'Beat the foes and stay off the red tiles', herd: 'Chase the Ruffians into the pen with their color', colors: 'Match your color to the next wall'
};
for (const k in ROOM_SHORT) Object.defineProperty(GOALS, k, { value: ROOM_SHORT[k], writable: true, configurable: true, enumerable: true });

/* ---------- characters ---------- */
const GUIDE_WHO = {
  spoon: ['Shark Geyser deals 220% of your power to everyone close to you and pushes them away.', 'It happens as soon as you press the button.'],
  fork: ['Ame has 10% more critical chance than the others.', 'Her attack only reaches about half as far to the sides, so you have to face what you’re hitting.', 'Needle Dash deals 374% of your power along its path. You stay safe for a short moment after it ends.', 'Her third jab moves you forward, so watch where it takes you.'],
  pin: ['Grave Slam deals 440% of your power and stuns foes for a moment. Nothing can hurt you while you’re in the air.', 'The barrier from it is worth 8% of your max health. It wears off until 12% of your max health is left, and that part stays.', 'You can use it again to build the barrier up.'],
  knives: ['Phoenix Whirl lasts 1.5 seconds and hits everyone around you about seven times a second, for 154% of your power each time.', 'You take 30% less damage while you spin.', 'If you use it again while you’re spinning, it lasts longer.'],
  straw: ['Each tako stays for 6.5 seconds and shoots twice a second, for 35% of your power.', 'Takos don’t follow you, so place them where the foes are going to be.', 'If you call a fourth one, it replaces the oldest.', 'Ina has the least health of anybody.'],
  dino: ['Rampage costs 55 energy, which is more than any other special. It starts with a stomp for 253% of your power.', 'If you use it again while you’re huge, it lasts longer, up to 9 seconds.', 'Her normal reach is short.'],
  witch: ['Her pumpkins burst on the first foe they touch, or at the end of their flight.', 'Each pumpkin from Pumpkin Patch deals 163% of your power and waits for up to 14 seconds.', 'Pumpkin Patch also clears away shots around you.'],
  nurse: ['Bleeding hurts a foe twice a second. Every point of it deals 6% of your power each time, and hitting the foe again keeps it going.', 'Operation deals 187% of your power, and 34% more for each point of bleeding that it uses up.', 'It can heal up to 12% of your max health if enough foes are bleeding. If nobody is, it costs more than it gives back.'],
  mad: ['Her rod finds a target by itself in front of you. Each jump of the lightning deals 56% of the one before.', 'The flasks always come in the same order: fire, ice, gas. The box next to your energy shows which one is next.', 'A flask deals 246% of your power. A reaction adds another 165% if the foe was hit by a different flask in the last 8 seconds.'],
  vamp: ['You can’t swing while the parasol is open, and you walk 25% slower.', 'Foes who touch it take damage and are stunned for half a second.', 'You get one bat for each hit that you block on top of the three that always come, up to 12. Each one deals 114% of your power.', 'If you use the special while the parasol is resting, you send out five bats instead.'],
  kronii: ['The echo of a hit comes 0.9 seconds later, even if you’ve already moved on to somebody else.', 'Time Stop deals 231% of your power. Bosses don’t stop, but they move at 22% of their speed.', 'If you use it again before 5 seconds have passed, it still does its damage, but time doesn’t stop.', 'Her hits are strong, but her swings are slower than most.'],
  fauna: ['A flower lives for 18 seconds and can grow to size 3. Six of them can grow at once.', 'Flowers hit everyone near them about once a second, and bigger ones hit harder and further.', 'You only heal while you’re standing close to your flowers.', 'Overgrowth deals 253% of your power and clears away nearby shots.'],
  mumei: ['Come Back only costs 30 energy, and every feather deals 37% of your power to everyone on its way.', 'If there aren’t any feathers on the floor, four of them fly in from the direction you’re facing.', 'Feathers disappear after 9 seconds, so don’t wait too long.'],
  bae: ['Her six results are worth 55%, 75%, 95%, 120%, 155% and 210% of a normal swing. A six also gives you 4 energy.', 'With Roll the Dice, a one gives back 26 of the 38 energy that it costs, and a three heals 9% of your max health.', 'A six deals 506% of your power in a huge area. It also drops 4 coins, but only once every 20 seconds.'],
  irys: ['Two Sides costs 26 energy, so you can switch often.', 'The burst deals 286% of your power when you turn dark and 187% when you turn light. It also clears away nearby shots.', 'In the light form you also walk 5% faster.'],
  medusa: ['An ordinary foe turns to stone after 11 bites, a foe with a crown after 18, and a boss after 34.', 'The snakes choose their own targets, so which way you face only matters for Stone Gaze.', 'Stone Gaze deals 286% of your power. A boss who is stone only slows down.'],
  cat: ['She has 4% more critical chance than the others.', 'Being curious wears off after 5 seconds without a new foe. A foe that you’ve scratched in the last 3 seconds doesn’t count again.', 'Hitting a boss makes you twice as curious.', 'Pounce deals 330% of your power to the foe that you land on, and less to everyone around it.'],
  hood: ['The wolf always goes for whoever you hit last.', 'The wolf is a follower, so everything that makes followers stronger also works for it.', 'Good Wolf deals 308% of your power around that foe, even if you’re not standing next to it.'],
  spider: ['Venom hurts a foe twice a second. Each of its 8 points deals 6% of your power every time.', 'Web deals 220% of your power and holds foes in place for 1.3 seconds.', 'Foes in a web also keep getting more venom.', 'The legs find their own targets, so you don’t need to aim.'],
  nun: ['A full beam takes 1.15 seconds to charge, and swinging faster makes that shorter. You walk 18% slower while you charge.', 'A full beam hits three times for 162% of your power each time, and it goes through everybody.', 'Sanctuary deals 44% of your power every half second and heals you by 0.8% of your max health each second.'],
  sana: ['Each planet deals 50% of your power when it bumps into somebody.', 'The black hole pulls for 1.5 seconds and then explodes for 341% of your power. It also swallows shots.', 'Bosses are too heavy for it and only move a little.', 'She has more health than anybody else.']
};

/* ---------- bosses: the trick that each of them has ---------- */
const GUIDE_TRICKS = {
  duke: 'She puts three plates on the floor, and only one of them is safe to eat. The right one heals you and stuns her. If you don’t eat any of them, they all explode.',
  juicer: 'She starts forging a stronger hammer. Hit the anvil 8 times before she’s finished to stun her.', swan: 'Half of the room floods, and the water slows you down. The moonlight on it takes that away and gives you energy.',
  jar: 'She rolls a die, and the number decides what happens. You can hit it up to three times to change the number.', icebox: 'You get colder until the blizzard is over. Standing next to a fire keeps you warm.',
  scald: 'Five stars appear around the room. If you pick up all of them in time, the comet hits her instead of you.', brew: 'She opens two portals and shoots through them. You can walk through them as well.',
  can: 'She plants four saplings. Beat all of them in time to stun her, because each one that’s left heals her.', clock: 'A clock appears where you’re standing, and a few seconds later you’re pulled back to it. You also get back some of the health that you lost.',
  vane: 'The ship tips to one side and pushes you along with it. Barrels roll down, and you can break them with a hit.', peko: 'She throws carrot bombs. Hit them back at her before they go off.',
  polka: 'She gives you an order, like not to stop moving or to stay in a circle. If you follow it until the time is up, she’s stunned.', botan: 'She lines up a shot from far away, and crates fall down. Get a crate between the two of you.',
  shiori: 'The room is split into pages, and some of them turn blank, always including yours. Blank pages hurt you, so move to one with writing on it.', ayame: 'She makes copies of herself. The real one is holding a lit lantern, and hitting her stuns her. The copies burst into shots.',
  hajime: 'Four numbered circles appear around you. Stand on each one when its ring closes, in the right order.', fuwamoco: 'There are two of them, and each has her own health. They throw a bone back and forth, and catching it twice stuns both of them.',
  tallow: 'Four speakers play at you. Break all of them to stun her.', dregs: 'Arms come up through the floor, or eyes open on the walls. You can hit either of them until they go away.', bell: 'Golden lights appear one after another. Stand in one when it goes off to heal a little, and four of them stun her.',
  mirror: 'It copies the path that you walked a moment ago, so don’t turn back into it.', vesper: 'Her hive changes the fight every few seconds. Beat whatever comes out of it first.', first: 'She takes turns between her own tricks and ones that she borrows from the others.'
};

/* ---------- the tabs ---------- */
const gP = (...l) => l.map(s => `<p>${s}</p>`).join(''), gList = l => `<ul>${l.map(s => `<li>${s}</li>`).join('')}</ul>`, gCard = (n, d, art = '') => `<div class="card">${art}<b>${n}</b><small>${d}</small></div>`;
const roomCards = own => { const l = Object.keys(ROOM).filter(k => ROOM[k].w || ROOM[k].lv !== undefined).filter(k => own ? ROOM[k].lv !== undefined && (guideSeen('rm_' + k) || metBoss(LEVELS[ROOM[k].lv].boss)) : ROOM[k].lv === undefined); return l.length ? `<div class="cards tight">${l.map(k => gCard(ROOM[k].n, `${ROOM_HELP[k].replace(/\.$/, '')}.`)).join('')}</div>` : gP('The rooms of a stage show up here once you’ve been in them.') };
const GUIDE = {
  basics: ['Basics', () => [
    ['Attacking', gP('Every third swing in a row is a stronger one. Your hits also give you energy, up to three foes for each swing.', 'Your power is the number called Damage in the Build menu. Everything that you do goes by it.')],
    ['Your special attack', gP(`It costs energy, and you can use it as often as you have enough. If you wait for ${REST} seconds between uses, it hits a lot harder. The energy bar turns white when it’s ready for that.`)],
    ['What can hurt you', gP('Anything red with a white edge is dangerous. Shots and beams only hurt you if they hit your face, and they pass through the rest of your body. Touching a foe or standing on a red part of the floor always counts.', 'After you’ve been hurt, nothing can hurt you again for a moment.')],
    ['Sliding', gP('Nothing can hurt you while you’re sliding. A slide comes back after a little less than a second.')],
    ['Boba', gP('A cup heals 40% of your health. You get one back after most rooms, and all of them after a boss.')],
    ['Guard, shields and barriers', gList(['<b>Guard</b> lowers all damage by its percentage.', 'A <b>shield</b> blocks one whole hit, however big it is, and then it’s gone.', 'A <b>barrier</b> is extra health on top of your own. It’s used up first.'])],
    ['What you can do to foes', gList(['<b>Burning</b> foes take damage over time, and more burns add up.', '<b>Cold</b> foes get slower, and enough cold freezes them. A frozen foe stops and takes more damage. Bosses don’t stop, but they do take more damage.', '<b>Stunned</b> foes can’t do anything. Bosses shake it off quickly.', '<b>Critical hits</b> deal double damage. Only swings and slides can be critical unless something says otherwise.', '<b>Followers</b> fight on their own next to you, like bees and saplings.'])],
    ['Foes with crowns', gP('They have a lot more health, hit harder and drop more coins. Fast ones charge along a line, tough ones slam the ground, and explosive ones send out rings of shots.')]
  ]],
  perks: ['Perks', () => [
    ['How you get them', gP('You choose a perk whenever you go up a level, and in rooms with a star on their portal. Bosses give you one as well. Perks only last until the end of the run.')],
    ['Ranks', gP('The small bars on a perk show how many ranks it has. If you choose it again, it goes up by one, and the card shows the old and the new number. Rare perks only have one rank, and they usually change how something works.')],
    ['Rerolling and banishing', gP('A reroll gives you new cards. If you banish a perk, it’s gone for the rest of the run and you get another card in its place. Korone sells more of both.')],
    ['Duets', gP('Some pairs of perks work together and give you something extra when you have both. That’s called a duet. Mumei keeps a list of the ones you’ve found, with hints for the others.')],
    ['Learning everything', gP('If you’ve learned every perk, you can choose from a few smaller bonuses as often as you like.')]
  ]],
  items: ['Items', () => [
    ['Gear', gP('You can use one weapon, one outfit and one charm at a time. If you take a new one, it replaces what you had. You can also sell gear for coins where it’s lying.', 'Common gear is white, fine gear is blue and rare gear is gold.')],
    ['Curios', gP(`Curios are under a glass dome. You can carry ${CUR_CAP} different ones at once, and there’s nothing to swap. The row in the corner of the screen shows the ones that you have.`, 'Some of them have to be unlocked first. Mumei’s list says how.')],
    ['Combos and transformations', gP('Some curios do something new together, and some of them need a certain perk, piece of gear or character. Once you’ve found a combo, a label shows you when an item would complete it.', 'Four curios from the same family change you into something else.')],
    ['Leaving things behind', gP('Anything that you leave on the floor is sold for a few coins when you walk through a portal. If you had to choose one of several items, the others don’t count.')],
    ['Cecilia’s stall', gP('She sells a perk, curios, gear and a hot meal. Her prices go up with every stage.', 'The coins that you still have at the end of a run come home with you, and the ones that you’ve spent don’t.')],
    ['Chests, statues and fountains', gList(['A <b>chest</b> has a few coins in it and a piece of gear, or sometimes a curio.', 'At a <b>mossy statue</b> you can fight two foes with crowns for a rare piece of gear, or give up some max health for a perk.', 'A <b>wishing fountain</b> takes your coins and gives you something random. Most of it is good.'])]
  ]],
  rooms: ['Rooms', () => [
    ['Finding your way', gP('Every stage has seven rooms, and the last one is the boss. After each room you can go straight ahead, up a lane or down a lane on the map.', 'The picture in a portal shows what you’ll get in that room. The map also shows a crown if there’s a foe with a crown in it, and an orange dot if the room has a twist.')],
    ['Portals on fire', gP('After a boss you choose the next stage. A portal that’s on fire leads to a harder stage, and its boss gives you one more perk.')],
    ['Twists', gList(Object.values(TWISTS).map(t => `<b>${t.n}:</b> ${t.d}`))],
    ['Ordinary rooms', roomCards(false)],
    ['Rooms that belong to a stage', roomCards(true)]
  ]],
  bosses: ['Bosses', () => { const l = Object.keys(GUIDE_TRICKS).filter(metBoss); return [
    ['How a boss fight works', gP('A boss gets faster and learns new attacks at certain points in the fight. They always rest for a moment after they attack, and that’s the best time to get close.', 'If you deal a huge amount of damage at once, a boss takes less from the hits after it for a few seconds.')],
    ['Tricks', gP('Every boss has a trick of their own that they repeat every few seconds. If you beat the trick, the boss is stunned and takes 40% more damage for a moment.')],
    ['What you get', gP('A boss gives you a perk, a curio, all of your boba and some of your health back.')],
    ['Bosses you’ve met', l.length ? `<div class="cards">${l.map(k => gCard(FOES[k].n.split(',')[0], GUIDE_TRICKS[k], `<canvas data-draw="foe:${k}" data-w="130" data-h="118"></canvas>`)).join('')}</div>` : gP('Once you’ve met a boss, you can read about their trick here.')]
  ] }],
  who: ['Characters', () => null],
  plaza: ['Plaza', () => [
    ['Coins and upgrades', gP('Korone sells upgrades that last forever. Some of them only open once you have the one before.')],
    ['Character levels', gP(`A character gets experience when you beat foes and finish rooms as her. Each of her ${TOP} levels gives you a point for her skill tree, and you can move the points whenever you like.`, `Some characters unlock somebody new at level ${UNLOCK_LV}, and anyone can be your collab partner from level ${COLLAB_LV}.`)],
    ['Collab partners', gP('Your attacks charge your partner up while you fight. When she’s ready and there’s somebody to hit, she comes in, does her own move and leaves again. It’s strong against every kind of foe.'), () => TOOLS.some(t => canCollab(t.id)), 'collab'],
    ['Penlights and photos', gP('You bring one penlight and one photo on each run, and both give you a bonus. You unlock more of them by doing what’s written on them.')],
    ['Jobs', gP('Cecilia’s board has three jobs at a time, and they pay you in coins. You can swap one that you don’t like for 5 coins.')],
    ['Trading cards', gP('Cards are hidden in sparkling eggs. Every stage has a set of its own, and a full set gives you a bonus for good.')],
    ['Capsule toys', gP('Aqua’s toys come in sets as well. The bonuses are very small, so it’s better to buy your upgrades first.')],
    ['The Endurance Stream', gP('Foes keep coming until you lose, and a boss joins in every minute and a half or so. You keep the coins that you find.')],
    ['The Rematch', gP('You fight every main boss that you’ve beaten, one after another. You start with twelve perks and choose three more after each fight.'), () => tourList().length >= 3, 'rematch'],
    ['Practice', gP('You can fight any boss that you’ve beaten, and nothing that happens there counts.'), () => TOUR.some(k => META.foes[k]), 'practice']
  ]],
  night: ['Nightmares', () => [
    ['Nightmare stages', gP(`From the ${show(NIGHT_STEEP)} on, one of the portals after a boss leads to a nightmare. That portal is dark red and has smoke around it. A nightmare that’s also a harder stage has fire around it as well.`, 'There are more foes in a nightmare, and they’re tougher. The boss has different attacks and a harder trick.'), () => META.steepMax >= NIGHT_STEEP, 'night'],
    ['What a nightmare gives you', gP('The boss gives you everything twice, and a choice of two better pieces of gear on top.'), () => META.steepMax >= NIGHT_STEEP, 'nightpay'],
    ['The Nightmare Haze', gP('Every nightmare boss is surrounded by a red haze that also shoots at you. Openings show up in it before it fires, so keep an eye on the edges of the room.', `Whenever a nightmare boss changes to a new phase, the haze protects them for ${GUARD} seconds.`), () => NIGHT_OF.some(k => META.foes['x' + k] || guideSeen('bm_' + k) && META.steepMax >= NIGHT_STEEP), 'haze']
  ]],
  after: ['After Suisei', () => [
    ['Bigger shows', gP('When you beat Suisei at the biggest show that you’ve opened, the next one opens. You choose it at the main gate. Bigger shows have tougher foes and pay more coins.') + gList(SHOWS.slice(0, META.steepMax + 1).map((s, i) => `<b>${s}:</b> ${SHOW_TEXT[i]}`)), () => META.wins > 0, 'shows'],
    ['Loops', gP('After Suisei you can go home, or loop back to the first stage with everything that you have. Foes keep getting stronger from there without an end.', 'You get another perk in most rooms of a loop. You only find about a quarter of the usual coins, and even fewer in later loops. Foes only give a tenth of the usual character experience.'), () => META.wins > 0, 'loops'],
    ['Final skills', gP(`At the bottom of every path in a skill tree is a final skill. A character’s final skills unlock when you beat Suisei with her at the ${show(CAP_STEEP)} or bigger.`), () => META.wins > 0, 'final'],
    ['The trapdoor', gP(`At the ${show(CELLAR_STEEP)} or bigger, there’s another portal after Suisei. It leads down to two more stages.`), () => !!META.flags.cellar, 'cellar'],
    ['The staircase', gP(`At the ${show(SKY_STEEP)} or bigger, there’s a way up after Suisei as well. It’s even harder than the way down.`), () => !!META.flags.sky, 'sky']
  ]]
};
const guideParts = k => k === 'who' ? [] : GUIDE[k][1]().filter(q => !q[2] || q[2]()), guideNew = k => guideParts(k).some(q => q[3] && !guideSeen('gd_' + q[3])), guideTabs = () => Object.keys(GUIDE).filter(k => k === 'who' || guideParts(k).length), anyNew = () => guideTabs().some(guideNew);

/* ---------- one character ---------- */
let guideAt = 'basics', guideHero = null;
const gBar = (n, v, all, say) => { const lo = Math.min(...all), hi = Math.max(...all); return `<span>${n}</span><i><b style="width:${Math.round(12 + (hi > lo ? (v - lo) / (hi - lo) : .5) * 88)}%"></b></i><span>${say}</span>` };
function guideWho(on) {
  const ids = rosterIds(); if (!ids.includes(guideHero)) guideHero = ids.includes(p?.tool) ? p.tool : META.tool; for (const id of ids) on['gw-' + id] = () => { guideHero = id; guide(null, 'gw-' + id) };
  const H = hero(guideHero), all = TOOLS.filter(t => META.tools[t.id]), col = (n, f, s) => gBar(n, f(H), all.map(f), s), lv = bondOfSafe(H.id), b = META.hero[H.id];
  return `<div class="gwho" role="group" aria-label="Characters">${ids.map(id => `<button id="gw-${id}" class="quiet${id === guideHero ? ' sel' : ''}" aria-pressed="${id === guideHero}" aria-label="${hero(id).who}"><canvas data-draw="hero:${id}" data-w="60" data-h="54"></canvas></button>`).join('')}</div>
  <div class="gtop"><canvas data-draw="hero:${H.id}" data-w="150" data-h="130"></canvas><div><h2>${H.who}</h2><p class="rplay">${PLAYS[H.id]}</p><p>${H.bio}</p></div></div>
  <div class="gcols"><section><h3>${H.tool}</h3><p>${H.d}</p><h3>${H.special}</h3><p>${H.sd}</p><h3>In detail</h3>${gList(GUIDE_WHO[H.id] || [])}</section>
  <section><h3>Compared with the others</h3><div class="dealt">${col('Health', t => t.hp, H.hp)}${col('Walking speed', t => t.spd, `${H.spd >= 0 ? '+' : '−'}${Math.abs(H.spd)}%`)}${col('Damage of a hit', t => t.mul, Math.round(H.mul * 100) + '%')}${col('Attack speed', t => 1 / t.cd, Math.round(100 / H.cd) + '%')}${col('Reach', t => t.shot ? 5 : t.reach, H.shot ? 'Far' : Math.round(H.reach * 100) + '%')}</div><p class="gnote">Her special costs ${H.cost} energy.${H.guard ? ` She starts with ${H.guard}% guard.` : ''}</p>
  <h3>Starter item</h3>${b?.star ? `<p><b>${STARTERS[H.id].n}:</b> ${tx(STARTERS[H.id].d, H)}</p>` : `<p>${H.who} has an item of her own that you haven’t earned yet.</p>${starterHow(H.id)}`}${lv >= COLLAB_LV ? `<h3>As a collab partner</h3><p>${COLLAB[H.id].d}</p>` : ''}</section></div>`
}

/* ---------- the window ---------- */
let guideBack = null;
function guide(back, at) {
  if (back) { const was = mode; guideBack = () => { mode = was; redraw = null; back() } } redraw = null; const on = { back: () => guideBack() }, l = guideTabs(); if (!l.includes(guideAt)) guideAt = l[0]; const fresh = new Set(l.filter(guideNew)), parts = guideParts(guideAt);
  for (const k of l) on['tab-' + k] = () => { guideAt = k; guide(null, 'tab-' + k); $('box').scrollTop = 0 };
  const body = guideAt === 'who' ? guideWho(on) : `<div class="gbody">${parts.map(q => `<section><h3>${q[0]}${q[3] && !guideSeen('gd_' + q[3]) ? ' <span class="gnew">New</span>' : ''}</h3>${q[1]}</section>`).join('')}</div>`;
  let read = 0; for (const q of parts) if (q[3] && !guideSeen('gd_' + q[3])) { guideMark('gd_' + q[3]); read = 1 } if (read) save();
  dialog(`<div class="head"><h2>Guide</h2><button id="back">Back</button></div><div class="gtabs">${tabs(guideAt, l.map(k => [k, GUIDE[k][0] + (fresh.has(k) && k !== guideAt ? '<i class="gdot" title="Something new"></i>' : '')]))}</div>${body}`, on, true); if (at) $(at)?.focus({ preventScroll: true }); else { $('box').scrollTop = 0; if (via !== 'pad') $('tab-' + guideAt)?.focus({ preventScroll: true }) }
}
/* the button in both pause menus */
const pauseNoGuide = pause; pause = function () {
  const hub = mode === 'hub'; pauseNoGuide(); if (mode !== 'pause' && !(hub && mode === 'menu')) return; const b = document.createElement('button'); b.id = 'guideBtn'; b.className = 'quiet'; b.innerHTML = 'Guide' + (anyNew() ? '<i class="gdot" title="Something new"></i>' : ''); b.onclick = () => { if (!waiting()) guide(() => { mode = hub ? 'hub' : 'play'; pause() }) }; $('ctl')?.before(b)
};
