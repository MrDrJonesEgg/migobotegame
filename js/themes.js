/* Penlight Knights: each level looks like it belongs to the person who runs it. Names, foes and colours are here. The floors, walls and furniture are in sets.js, sets-one.js and sets-two.js. */
const LOOKS = {
  0: { name: 'Haachama’s Kitchen', base: '#3f6f86', alt: '#4b7e96', bush: '#1f3c4c', top: '#ffd257', bloom: ['#ff6b5c', '#ffd257', '#fff6e4'], ground: 'tile', kinds: ['ebi', 'ebi', 'ant', 'lemon'] },
  1: { name: 'The All-Night Forge', base: '#5c4440', alt: '#6a4f49', bush: '#241715', top: '#ff9d3c', bloom: ['#ff9d3c', '#ffcf5c', '#8fd6ee'], ground: 'tile', patch: 'belt', kinds: ['orep', 'pepper', 'bag', 'cube'] },
  2: { name: 'The Lucky Rat Casino', base: '#6b2a44', alt: '#7a3450', bush: '#2a0f1e', top: '#ffcf5c', bloom: ['#ffcf5c', '#ff8fb8', '#fff6e4'], ground: 'grass', kinds: ['berry', 'berry', 'hatter', 'bag', 'puff'] },
  6: { name: 'The Midnight Arcade', base: '#3b2a5e', alt: '#46336e', bush: '#150e28', top: '#ff5ccf', bloom: ['#ff5ccf', '#8fd6ee', '#ffe27a'], ground: 'tile', kinds: ['bean', 'wick', 'robo', 'mug'] },
  7: { name: 'The Sunken Opera House', base: '#3a3550', alt: '#443f5e', bush: '#17142a', top: '#c9a24a', bloom: ['#ffcf70', '#8fb0ff', '#cdbcf5'], ground: 'grass', patch: 'stream', kinds: ['jbird', 'wick', 'cork', 'tin', 'puff'] },
  11: { name: 'Marine’s Pirate Ship', base: '#7a5a3c', alt: '#886747', bush: '#1f4a66', top: '#ffcf5c', bloom: ['#fff6e4', '#8fd6ee', '#ff6b6b'], ground: 'grass' },
  12: { name: 'The Angel Stairs', base: '#7fa6d2', alt: '#93b6de', bush: '#4a72a6', top: '#ffffff', bloom: ['#ffffff', '#ffd257', '#c9e2ff'], road: 'Harder than the opera house' },
  13: { name: 'The Sakura Shrine', top: '#e0344f' }
};
for (const l in LOOKS) Object.assign(LEVELS[l], LOOKS[l]);
Object.assign(CROWDS, { 0: ['c_chat', 'c_team', 'c_theo'], 7: ['c_chat', 'c_bibi', 'c_pebble'] });
SIDE.vesper = { n: 'Watame’s Hive', lv: 9 };

/* ---------- foes that go with them ---------- */
Object.assign(FOES, {
  ebi: { n: 'Jumping Shrimp', hp: 36, dmg: 11, r: 19, spd: 105, xp: 11, pearl: 1, d: 'It crouches down before it jumps at you, so move as soon as you see it crouch. It would rather not be cooked.' },
  orep: { n: 'Cheering Pebble', hp: 40, dmg: 11, r: 20, spd: 95, xp: 12, pearl: 1, d: 'It hops after you while it waves its penlights. Bijou’s fans are very hard workers.' },
  jbird: { n: 'Singing Jailbird', hp: 46, dmg: 13, r: 20, spd: 95, xp: 16, pearl: 1, d: 'It keeps its distance and sings notes at you, three at a time.' }
});
AI.ebi = AI.orep = AI.cube; AI.jbird = AI.lemon; const jumpy = k => ['cube', 'duke', 'ebi', 'orep'].includes(k);
Object.assign(SPRITE, { ebi: foeArt('ebi', 50, (f, foot) => { if (f.st === 'wind') squash(1.25, .68, foot); else hop(f) }), orep: foeArt('c_pebble', 52, (f, foot) => { if (f.st === 'wind') squash(1.25, .68, foot); else hop(f) }), jbird: foeArt('jbird', 52, f => { g.translate(0, Math.sin(f.ph * 5) * 4) }) });

/* ---------- words ---------- */
FOES.brew.d = 'She never loses at any game in the arcade, and she’s not going to let you be the first.'; FOES.vane.n = 'Houshou Marine, the Pirate Captain'; FOES.vane.d = 'She’s been looking for her treasure for years, and she’s sure that you’ve got it.'; FOES.jar.d = 'She lets her dice make all of the decisions, and she doesn’t check them first.';
for (const [k, l] of Object.entries({ xbrew: 'brew', xvane: 'vane', xjar: 'jar' })) if (FOES[k]?.n) FOES[k].n = FOES[k].n.replace('Captain of the Rooftops', 'the Pirate Captain');
const LINES2 = { brew: ['Towa has started playing seriously!', 'She’s on her last life, and she’s furious!'], tallow: ['Nerissa hit a high note, and the lights are going out!', 'She’s singing as loud as she can!'], juicer: ['Kaela is grinding even harder!'], icebox: ['Lamy has opened all of the windows!', 'She isn’t being polite any more!'], first: ['Sora is starting her second song!', 'She’s been doing this longer than anybody!', 'This is her encore, so don’t let up!'], bell: ['Kanata is singing louder!', 'The whole choir is singing with her!'], migo: ['Miko is calling the whole shrine to help her!'] };
for (const k in LINES2) LINES2[k].forEach((s, i) => { if (SCORES[k]?.phases[i + 1]) SCORES[k].phases[i + 1][2] = s });
FRIENDS.tallow[2] = 'It got very lonely down in that opera house.';
for (const l of [KEEPSAKES, CUPS]) for (const o of l) if (typeof o.how === 'string') o.how = o.how.replace('on the Watamelon Terrace', 'in the Glasshouse');
for (const k in FOLK) for (const q of FOLK[k].lines) if (typeof q[1] === 'string') q[1] = q[1].replace(/around the Watamelon Terrace/, 'around the Glasshouse').replace('a staircase made of flowers', 'a staircase that goes up into the clouds');

const star5 = (q, x, y, r) => { q.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * .45 : r; q.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d) } q.fill() };

