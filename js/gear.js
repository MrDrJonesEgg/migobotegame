/* Penlight Knights: gear. Every item is fixed: same look, same name, same effect, every time.
   r is rarity (0 common, 1 fine, 2 rare). fx are plain stats; anything cleverer is keyed on the id with uniq('id'). */
const plate = (base, rim, motif) => () => { ell(0, 1, 20, 18, '#00000033'); ell(0, 0, 20, 18, rim); ell(0, 0, 16.5, 14.6, base); ell(0, 0, 11, 9.6, '#00000012'); motif?.() };
const handle = (c, x = 4) => { line('#00000033', 6, -26, 1, x, 1); line(c, 5, -26, 0, x, 0) };
const bowl = (c, x = 16, w = 10, h = 7.5) => { ell(x, 0, w, h, c); ell(x + 1, -1, w * .6, h * .55, '#ffffff66') };
const tines = (c, n, len = 17) => { line(c, 5, 4, -((n - 1) * 3), 4, (n - 1) * 3); for (let i = 0; i < n; i++) { const y = (i - (n - 1) / 2) * 6; line(c, 3, 4, y, 4 + len, y) } };
const GEAR = [
  /* cutlery: how you hit */
  { id: 'bent', slot: 'spoon', r: 0, n: 'Bent Teaspoon', d: 'You deal 12% more damage.', fx: { dmgp: 12 }, c: '#dfeae6', a: () => { stroke('#b9c6cc', 5, 'M-26 6 Q-12 6 -6 -3 Q0 -8 8 -3'); bowl('#dfeae6', 17) } },
  { id: 'spread', slot: 'spoon', r: 0, n: 'Butter Spreader', d: 'You swing 12% faster.', fx: { haste: 12 }, c: '#f0e2b0', a: () => { handle('#8a5a3c'); poly('#e6ecef', 'M4 -5 L20 -7 Q28 0 20 6 L4 4Z'); ell(19, -4, 6, 3.6, '#ffe27a') } },
  { id: 'iced', slot: 'spoon', r: 0, n: 'Long Iced Tea Spoon', d: 'Your swings reach 15% further.', fx: { reachp: 15 }, c: '#c9e6f2', a: () => { line('#b9d3df', 3.4, -30, 0, 16, 0); bowl('#c9e6f2', 22, 7, 5) } },
  { id: 'pickle', slot: 'spoon', r: 0, n: 'Pickle Fork', d: 'Your critical chance goes up by 10%.', fx: { crit: 10 }, c: '#b9d98a', a: () => { handle('#5f9a62'); tines('#dfe8ec', 2); ell(-20, 0, 5, 5, '#8fc46a') } },
  { id: 'sugar', slot: 'spoon', r: 0, n: 'Sugar Spoon', d: 'Each hit gives you 2 more energy.', fx: { steam: 2 }, c: '#ffc4d6', a: () => { handle('#f29ab5'); bowl('#ffd9e4', 15, 11, 9); for (const [x, y] of [[12, -2], [17, 1], [15, -4], [19, -3]]) ell(x, y, 1.8, 1.8, '#fff') } },
  { id: 'grape', slot: 'spoon', r: 1, n: 'Grapefruit Spoon', d: 'Your critical hits burn foes.', c: '#ff9d6b', a: () => { handle('#ff7a5c'); poly('#ffb08a', 'M6 0 L9 -6 L12 -5 L14 -9 L17 -7 L20 -9 L22 -5 L26 -4 L25 0 L26 4 L22 5 L20 9 L17 7 L14 9 L12 5 L9 6Z'); ell(16, 0, 6, 4.4, '#ffd0b0') } },
  { id: 'demis', slot: 'spoon', r: 1, n: 'Demitasse Spoon', d: 'You swing 25% faster, but you deal 10% less damage.', fx: { haste: 25, dmgp: -10 }, c: '#c99a6a', a: () => { line('#7a4a2e', 4, -18, 0, 6, 0); bowl('#c99a6a', 12, 7.5, 6); ell(-19, 0, 4, 4, '#4a2d24') } },
  { id: 'cake', slot: 'spoon', r: 1, n: 'Cake Server', d: 'Your third swing hits 45% harder.', c: '#fff3d6', a: () => { handle('#f0566a', 2); poly('#e6ecef', 'M2 -4 L10 -9 L28 0 L10 9 L2 4Z'); poly('#fff3d6', 'M9 -5 L20 0 L9 5Z'); ell(11, 0, 2, 2, '#f0566a') } },
  { id: 'oyster', slot: 'spoon', r: 1, n: 'Oyster Fork', d: 'You deal 60% more damage to foes who haven’t been hurt yet.', c: '#cdbcf5', a: () => { handle('#8b7bc0'); tines('#cdbcf5', 3, 13); pearl(-22, 0, 1) } },
  { id: 'salt', slot: 'spoon', r: 1, n: 'Salt Spoon', d: 'Your hits chill foes. A foe that gets cold enough freezes solid.', c: '#bfe9f7', a: () => { line('#8fd6ee', 4, -20, 0, 6, 0); bowl('#e8f8ff', 13, 9, 8); for (const [x, y] of [[-20, -7], [-14, 7], [2, -8]]) ell(x, y, 1.8, 1.8, '#e8f8ff') } },
  { id: 'dipper', slot: 'spoon', r: 1, n: 'Honey Dipper', d: 'Your hits slow foes down.', c: '#ffc94d', a: () => { handle('#b98a4e', 6); for (let i = 0; i < 5; i++) ell(8 + i * 4, 0, 2.4, 9 - Math.abs(i - 2) * 1.6, i % 2 ? '#d9a15e' : '#b98a4e'); ell(22, 7, 4, 5, '#ffc94d') } },
  { id: 'ladle', slot: 'spoon', r: 2, n: 'Soup Ladle', d: 'Your swings hit everything around you, but they’re 15% slower.', c: '#ff8f73', no: 'straw', a: () => { stroke('#c9d3da', 5, 'M-26 -8 L6 -8 Q12 -8 12 -2'); poly('#ff8f73', 'M2 -2 L24 -2 Q23 13 13 13 Q3 13 2 -2Z'); ell(13, -2, 11, 3.4, '#ffd9a0') } },
  { id: 'fork', slot: 'spoon', r: 2, n: 'Twin Fork', d: 'Your hits have a 25% chance to land twice.', c: '#a9e6cd', a: () => { for (const y of [-6, 6]) { g.save(); g.translate(-2, y); g.rotate(y * .02); g.scale(.85, .7); handle('#4f9a72'); tines('#a9e6cd', 3, 15); g.restore() } } },
  { id: 'carve', slot: 'spoon', r: 2, n: 'Carving Knife', d: 'You deal 35% more damage, but you also take 15% more.', fx: { dmgp: 35 }, c: '#e8eef2', a: () => { handle('#3a2a33', 0); ell(-14, 0, 1.4, 1.4, '#dfe8ec'); ell(-7, 0, 1.4, 1.4, '#dfe8ec'); poly('#e8eef2', 'M0 -6 L22 -6 Q31 -2 27 5 L0 5Z'); poly('#e2483f', 'M20 5 L27 5 Q30 1 26 -4Z') } },
  { id: 'tongs', slot: 'spoon', r: 2, n: 'Ice Tongs', d: 'You deal 40% more damage to foes who are slowed, chilled or frozen.', c: '#8fd6ee', a: () => { stroke('#b9c6d3', 4.4, 'M-26 0 Q-6 -13 14 -8 M-26 0 Q-6 13 14 8'); g.save(); g.translate(19, 0); g.rotate(.3); box('#c9f2ff', -7, -7, 14, 14, 3); box('#ffffff', -4, -4, 5, 4, 1); g.restore() } },
  { id: 'gilded', slot: 'spoon', r: 2, n: 'Gilded Spoon', d: 'You deal 1% more damage for every 5 coins you’re holding, up to 40%.', c: '#ffd257', a: () => { handle('#e3ac3a'); bowl('#ffd257', 16, 11, 8.5); for (const x of [-22, -14, -6]) ell(x, 0, 2.6, 2.6, '#fff1f5') } },
  /* plates: how you hold up */
  { id: 'white', slot: 'saucer', r: 0, n: 'Big White Plate', d: 'Your max health is 18% higher.', fx: { hpp: 18 }, a: plate('#ffffff', '#e2e8ee') },
  { id: 'blue', slot: 'saucer', r: 0, n: 'Blue Rim Plate', d: 'You gain 10% guard, which lowers the damage you take.', fx: { guard: 10 }, a: plate('#f3f7fb', '#4f7fc4', () => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ell(Math.cos(a) * 13, Math.sin(a) * 11.5, 1.6, 1.6, '#4f7fc4') } }) },
  { id: 'bread', slot: 'saucer', r: 0, n: 'Bread Plate', d: 'You heal 2 health every time you beat a foe.', fx: { sip: 2 }, a: plate('#fff3d6', '#d9b583', () => { ell(0, 1, 9, 6.5, '#c98a4c'); ell(0, -1, 8, 5, '#e0aa66'); for (const x of [-4, 0, 4]) line('#fff1d0', 1.6, x - 1, -4, x + 1, 1) }) },
  { id: 'doily', slot: 'saucer', r: 0, n: 'Paper Doily', d: 'You move 12% faster.', fx: { spd: 12 }, a: () => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ell(Math.cos(a) * 16, Math.sin(a) * 14.5, 5, 5, '#fff6e4') } ell(0, 0, 16, 14.5, '#fff6e4'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ell(Math.cos(a) * 10, Math.sin(a) * 9, 1.8, 1.8, '#1b4450') } ell(0, 0, 2.4, 2.4, '#1b4450') } },
  { id: 'camp', slot: 'saucer', r: 0, n: 'Camping Plate', d: 'Your max health is 8% higher and you gain 5% guard.', fx: { hpp: 8, guard: 5 }, a: plate('#dfeaf0', '#33415c', () => { for (const [x, y] of [[-6, -4], [4, -6], [7, 3], [-3, 5], [0, -1]]) ell(x, y, 1.1, 1.1, '#33415c') }) },
  { id: 'cookie', slot: 'saucer', r: 1, n: 'Cookie Plate', d: 'Foes drop burgers twice as often, and each burger heals three times as much.', a: plate('#ffe3ec', '#f29ab5', () => { for (const [x, y] of [[-4, 2], [5, -2]]) { ell(x, y, 6, 5.5, '#c98a4c'); for (const q of [[-2, -1], [2, 1], [0, 2.6]]) ell(x + q[0], y + q[1], 1.2, 1.2, '#4a2d24') } }) },
  { id: 'chip', slot: 'saucer', r: 1, n: 'Chipped Plate', d: 'Foes take damage when they hit you.', a: () => { plate('#f3ead8', '#b0654a')(); poly('#1b4450', 'M12 -16 L22 -16 L22 -3 L15 -6 L16 -10 L10 -11Z'); stroke('#8a5638', 1.6, 'M10 -11 L3 -4 L6 1') } },
  { id: 'warmer', slot: 'saucer', r: 1, n: 'Plate Warmer', d: 'Boba heals you for 35% more.', fx: { brew: 35 }, a: plate('#ffe0c2', '#ff8263', () => { for (const x of [-6, 0, 6]) stroke('#ff8263', 2.4, `M${x} 7 q-4 -4 0 -7 q4 -3 0 -7`) }) },
  { id: 'butter', slot: 'saucer', r: 1, n: 'Butter Dish', d: 'You carry a shield that blocks one hit. It comes back after 15 seconds.', a: () => { ell(0, 9, 23, 7, '#e2e8ee'); box('#ffe27a', -13, -2, 26, 10, 3); g.globalAlpha *= .55; box('#cfe9f5', -17, -12, 34, 21, 8); g.globalAlpha /= .55; ell(0, -14, 4, 4, '#4f7fc4') } },
  { id: 'picnic', slot: 'saucer', r: 1, n: 'Picnic Plate', d: 'You heal another 12% of your health after each room.', a: plate('#fff6e4', '#e2483f', () => { for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) if ((i + j) % 2 && Math.hypot(i * 5, j * 4.6) < 11) box('#e2483f', i * 5 - 2.5, j * 4.6 - 2.3, 5, 4.6, 0) }) },
  { id: 'stand', slot: 'saucer', r: 1, n: 'Cake Stand', d: 'You start each room with a barrier worth 15% of your max health.', a: () => { ell(0, 15, 11, 4, '#7cc9ac'); box('#a9e6cd', -3, 0, 6, 15, 2); ell(0, 0, 22, 6.5, '#a9e6cd'); box('#fff3d6', -11, -13, 22, 12, 4); box('#f29ab5', -11, -14, 22, 5, 2.5); ell(0, -16, 3, 3, '#e2483f') } },
  { id: 'vent', slot: 'saucer', r: 2, n: 'Bamboo Steamer', d: 'Your special heals you by 3 for every foe it hits.', a: () => { ell(0, 7, 20, 8, '#b98a4e'); box('#d9b06a', -20, -5, 40, 12, 3); ell(0, -5, 20, 8, '#e8c98a'); for (let i = -2; i < 3; i++) line('#b98a4e', 2, i * 7, -11 + Math.abs(i), i * 7, 1 - Math.abs(i)); stroke('#ffffffaa', 2.4, 'M-5 -13 q4 -4 0 -8 M5 -13 q4 -4 0 -8') } },
  { id: 'crack', slot: 'saucer', r: 2, n: 'Cracked Heirloom', d: 'You deal 35% more damage, but your max health is 30% lower.', fx: { dmgp: 35, hpp: -30 }, a: plate('#fbf6ee', '#a3284d', () => { stroke('#3a2a33', 2, 'M-13 -8 L-4 -3 L-7 4 L2 6 L6 13 M-4 -3 L6 -8 L9 -13') }) },
  { id: 'platter', slot: 'saucer', r: 2, n: 'Silver Platter', d: 'When you slide past enemy shots, they fly back the other way. This works about once a second.', a: () => { ell(0, 1, 25, 15, '#8fa3c0'); ell(0, 0, 25, 14, '#dfe8f2'); ell(0, 0, 19, 9.5, '#f6fbff'); for (const s of [-1, 1]) ell(s * 25, 0, 4, 4, '#a9b9cc'); stroke('#c3d2e6', 2, 'M-10 -3 L4 -6 M-7 3 L11 -1') } },
  { id: 'gravy', slot: 'saucer', r: 2, n: 'Gravy Boat', d: 'You gain 35% guard while your health is below 35%.', a: () => { ell(0, 13, 21, 5, '#e2e8ee'); poly('#f3f7fb', 'M-15 -5 Q-14 12 0 12 Q14 12 17 -4 L28 -11 Q18 -13 10 -8 L-15 -8Z'); stroke('#cfdcec', 4, 'M-14 -5 Q-26 -10 -22 2 Q-19 8 -11 6'); ell(-1, -7, 13, 3.4, '#8a4b2a') } },
  { id: 'cloche', slot: 'saucer', r: 2, n: 'Dinner Bell', d: 'Once per room, a hit that would have beaten you leaves you with 1 health instead.', a: () => { ell(0, 11, 24, 6, '#a9b9cc'); poly('#dfe8f2', 'M-20 9 Q-20 -14 0 -14 Q20 -14 20 9Z'); poly('#f6fbff', 'M-14 5 Q-13 -9 -3 -10 Q-10 -4 -10 5Z'); ell(0, -16, 4, 4, '#ffd257') } },
  /* charms: everything else */
  { id: 'mintc', slot: 'charm', r: 0, n: 'Mint Sprig', d: 'You gain 2 more energy every second.', fx: { regen: 2 }, a: () => { line('#4f9a72', 3, 0, 17, 0, -12); for (const [x, y, r] of [[-9, 6, -.5], [9, 3, .5], [-8, -6, -.5], [8, -8, .5]]) { ell(x, y, 9, 5, '#7fd0a0', r) } ell(0, -15, 5, 7, '#a9e6cd') } },
  { id: 'clover', slot: 'charm', r: 0, n: 'Clover Pin', d: 'You find 20% more coins.', fx: { pearl: 20 }, a: () => { line('#3b8570', 3, 0, 3, 4, 18); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .8; ell(Math.cos(a) * 7.5, Math.sin(a) * 7.5 - 2, 7, 7, '#5fb381') } ell(0, -2, 2.6, 2.6, '#ffd257') } },
  { id: 'tag', slot: 'charm', r: 0, n: 'Tea Tag', d: 'You can carry one more boba.', fx: { tea: 1 }, a: () => { stroke('#fff6e4', 2, 'M3 -10 Q14 -20 18 -8'); box('#ff8263', -13, -10, 22, 26, 3); box('#fff6e4', -9, -5, 14, 16, 2); ell(-2, 3, 4, 4, '#7fb95e') } },
  { id: 'cinna', slot: 'charm', r: 0, n: 'Cinnamon Stick', d: 'Your slides recover 18% faster.', fx: { dash: 18 }, a: () => { for (const [y, r] of [[-5, .2], [5, -.1]]) { g.save(); g.translate(0, y); g.rotate(r); box('#a5623a', -20, -5, 40, 9, 4.5); ell(20, -.5, 4, 4.5, '#d9955f'); ell(20, -.5, 1.8, 2, '#7a4326'); g.restore() } box('#e2483f', -3, -11, 6, 22, 2) } },
  { id: 'bell', slot: 'charm', r: 0, n: 'Counter Bell', d: 'You move 8% faster and can pick things up from further away.', fx: { spd: 8, magnet: 70 }, a: () => { box('#8a5a3c', -17, 9, 34, 6, 3); poly('#ffd257', 'M-15 9 Q-14 -10 0 -10 Q14 -10 15 9Z'); ell(0, -13, 3.4, 3.4, '#c08a35'); ell(-6, -1, 3, 5, '#fff1b8', .4) } },
  { id: 'timer', slot: 'charm', r: 1, n: 'Egg Timer', d: 'You deal 45% more damage for the first 12 seconds of each room.', a: () => { ell(0, 2, 13, 16, '#ffe27a'); box('#e3ac3a', -14, 0, 28, 3, 1); ell(0, -4, 6, 6, '#fff6e4'); line(K, 1.8, 0, -4, 0, -8); line(K, 1.8, 0, -4, 3, -3) } },
  { id: 'lemon', slot: 'charm', r: 1, n: 'Lemon Wedge', d: 'Your special costs 8 less energy.', fx: { cost: 8 }, a: () => { poly('#ffd23f', 'M-19 -5 Q0 25 19 -5Z'); poly('#fff6c9', 'M-15 -5 Q0 18 15 -5Z'); for (const x of [-8, 0, 8]) line('#ffe066', 4, x, -2, x * .5, 7) } },
  { id: 'wheel', slot: 'charm', r: 1, n: 'Cart Wheel', d: 'You hurt any foe that you slide through.', a: () => { g.strokeStyle = '#8a5a3c'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 15, 0, TAU); g.stroke(); for (let i = 0; i < 4; i++) { const a = i * TAU / 8; line('#b98a4e', 3, Math.cos(a) * -14, Math.sin(a) * -14, Math.cos(a) * 14, Math.sin(a) * 14) } ell(0, 0, 4.4, 4.4, '#ffd257') } },
  { id: 'beepin', slot: 'charm', r: 1, n: 'Bee Brooch', d: 'A bee follows you around and stings your foes.', a: () => { ell(0, 0, 18, 17, '#fff3d6'); ell(0, 0, 15, 14, '#ffe9a8'); g.save(); g.scale(1.2, 1.2); bee(0, 1, .2, 1); g.restore() } },
  { id: 'leafpin', slot: 'charm', r: 1, n: 'Leaf Pin', d: 'Two small saplings circle around you.', a: () => { line('#dfe8f2', 2.4, -18, 12, 18, -12); leaf(-4, -3, .5); leaf(7, 5, -.8) } },
  { id: 'candle', slot: 'charm', r: 1, n: 'Birthday Candle', d: 'Bosses let you choose one extra perk.', a: () => { box('#fff6e4', -6, -5, 12, 22, 2); for (let i = 0; i < 3; i++) line('#f0566a', 3, -5, i * 7, 5, i * 7 - 4); poly('#ffb43f', 'M0 -22 Q7 -12 0 -7 Q-7 -12 0 -22Z') } },
  { id: 'corkc', slot: 'charm', r: 1, n: 'Bottle Cork', d: 'Your special is 30% stronger.', fx: { boil: 30 }, a: () => { poly('#c99a6a', 'M-9 -14 L9 -14 L7 15 L-7 15Z'); ell(0, -14, 9, 3.6, '#e0bd92'); for (const [x, y] of [[-3, -5], [4, 2], [-2, 8]]) ell(x, y, 1.8, 1.4, '#8a5f3c') } },
  { id: 'hum', slot: 'charm', r: 2, n: 'Hummingbird Pin', d: 'Beating a foe gives you back a slide.', a: () => { ell(-2, 2, 10, 7, '#3fae8f', -.4); poly('#2d7f6a', 'M-9 5 L-21 13 L-13 1Z'); poly('#a9e6cd', 'M-3 -2 L-14 -18 L5 -6Z'); ell(8, -5, 6, 6, '#3fae8f'); ell(6, -1, 4, 3, '#f0566a'); line(K, 2, 13, -6, 25, -9); ell(9, -6, 1.5, 1.7, K) } },
  { id: 'moth', slot: 'charm', r: 2, n: 'Moth Lantern', d: 'Foes drop twice as many coins.', a: () => { stroke('#8a5a3c', 3, 'M-7 -14 Q0 -22 7 -14'); box('#8a5a3c', -10, -14, 20, 5, 2); box('#ffe9a8', -9, -9, 18, 20, 3); box('#8a5a3c', -10, 11, 20, 5, 2); g.save(); g.scale(.3, .3); g.translate(0, 6); moth(0); g.restore() } },
  { id: 'dice', slot: 'charm', r: 2, n: 'Sugar Dice', d: 'You see one more option whenever you choose a perk.', a: () => { for (const [x, y, r, n] of [[-7, 4, -.2, 3], [9, -5, .3, 2]]) { g.save(); g.translate(x, y); g.rotate(r); box('#fff6e4', -9, -9, 18, 18, 4); for (let i = 0; i < n; i++) ell((i - (n - 1) / 2) * 5, (i - (n - 1) / 2) * 5, 2, 2, '#e2483f'); g.restore() } } },
  { id: 'watch', slot: 'charm', r: 2, n: 'Pocket Watch', d: 'Every fourth time you use your special, it’s free.', a: () => { ell(0, -16, 4, 4, '#c08a35'); ell(0, 2, 16, 16, '#e3ac3a'); ell(0, 2, 12.5, 12.5, '#fff6e4'); line(K, 2, 0, 2, 0, -6); line(K, 2, 0, 2, 6, 5); for (let i = 0; i < 4; i++) ell(Math.cos(i * TAU / 4) * 9.5, 2 + Math.sin(i * TAU / 4) * 9.5, 1.2, 1.2, K) } },
  { id: 'globe', slot: 'charm', r: 2, n: 'Snow Globe', d: 'Nearby foes freeze when you get hit.', a: () => { box('#a34a3c', -13, 8, 26, 9, 3); ell(0, -2, 15, 14, '#c9f2ff'); poly('#4f9a72', 'M0 -12 L7 6 L-7 6Z'); for (const [x, y] of [[-8, -6], [7, -8], [-6, 3], [9, 1]]) ell(x, y, 1.6, 1.6, '#fff'); ell(-6, -8, 3, 4, '#ffffff99', .5) } }
];
const GEAR_BY = Object.fromEntries(GEAR.map(o => [o.id, o])), SLOT_NAME = { spoon: 'Weapon', saucer: 'Outfit', charm: 'Charm' }, RARE = [['Common', '#dfeae6'], ['Fine', '#8fd6ee'], ['Rare', '#ffdc7e']];
const worn = slot => GEAR_BY[p.gear[slot]], uniq = id => p.gear.spoon === id || p.gear.saucer === id || p.gear.charm === id;

/* picks an item you have not been shown yet this run */
function rollGear(min = 0, not = []) {
  const d = Math.min(depth(), 24), x = Math.random() - S.luck * .04, r = Math.max(min, x < .05 + d * .013 ? 2 : x < .4 + d * .02 ? 1 : 0), fits = o => o.r === r && !o.no?.includes(p.tool) && !not.includes(o.id) && !uniq(o.id);
  let pool = GEAR.filter(o => fits(o) && !p.seen.includes(o.id)); if (!pool.length) pool = GEAR.filter(fits); const o = pick(pool); p.seen.push(o.id); return o.id;
}
const drop = (x, y, min = 0) => drops.push({ ...laySpot(1, x, y), item: rollGear(min), t: 0 });
/* a choice: taking one clears the others away */
function offerGear(x, y, n, min = 0) { if (C.wish) n++; const set = {}, got = []; ({ x, y } = laySpot(n, x, y)); for (let i = 0; i < n; i++) { const id = rollGear(min, got); got.push(id); drops.push({ x: x + (i - (n - 1) / 2) * 116, y, item: id, set, min, t: 0 }) } }
let nearItem = null;
function takeGear(d) {
  if (!d || d.got) return; const o = GEAR_BY[d.item], old = p.gear[o.slot]; d.got = true; p.gear[o.slot] = o.id; META.gear[o.id] = 1; if (d.set) for (const q of drops) if (q.set === d.set) q.got = true; const cushion = o.id === 'stand'; recalc(); if (cushion) p.cream = Math.max(p.cream, S.hp * .15); if (o.id === 'butter') p.lid = true; while (p.bees.length < S.bees) p.bees.push({ x: p.x, y: p.y, cd: .5 }); p.bees.length = Math.min(p.bees.length, S.bees);
  if (old) drops.push({ x: d.x, y: d.y, item: old, t: 0, left: 1 }); as('gear').tune(587, 784); puff(d.x, d.y, RARE[o.r][1], 12); num(p.x, p.y, o.n, RARE[o.r][1], 1); nearItem = null; drops = drops.filter(q => !q.got);
}
/* anything left behind when you walk through a gate is sold for a few pearls */
function sellLeft() { let n = 0; for (const d of drops) if (!d.set && !d.left) n += d.item ? 3 + GEAR_BY[d.item].r * 3 : d.cur ? 4 + CUR_BY[d.cur].r * 4 : 0; n = Math.round(n * loopPay()); if (n) { p.pearls += n; p.earned += n; say(`You sold what you left behind for ${n} coins.`, 1.6) } }
function gearArt(id, s = 1) { g.save(); g.scale(s, s); if (GEAR_BY[id].slot === 'spoon') g.rotate(-.5); GEAR_BY[id].a(); g.restore() }
const gearCard = (id, extra = '', cls = '') => { const o = GEAR_BY[id]; return `<div class="card ${cls}"><canvas data-draw="gear:${id}"></canvas><b style="color:${RARE[o.r][1]}">${o.n}</b><small>${RARE[o.r][0]} ${SLOT_NAME[o.slot].toLowerCase()}</small><small>${o.d}</small>${extra}</div>` };
function peek() {
  const d = mode === 'play' && nearItem, el = $('peek'); el.hidden = !d; if (!d) { el.dataset.k = ''; return } if (d.cur) { const o = CUR_BY[d.cur]; const ck = 'c' + d.cur + p.cur.length + Object.values(p.gear); if (el.dataset.k === ck) return; el.dataset.k = ck; el.innerHTML = `<div style="grid-column:1/-1"><b style="color:${RARE[o.r][1]}">${o.n}</b><small>${RARE[o.r][0]} curio. You’re holding ${p.cur.length} of ${CUR_CAP}.</small><span>${o.d}</span>${hintTag('cur', d.cur)}</div>`; return } const o = GEAR_BY[d.item], w = worn(o.slot), k = d.item + (w?.id || '') + p.cur.length; if (el.dataset.k === k) return; el.dataset.k = k;
  el.innerHTML = `<div><b style="color:${RARE[o.r][1]}">${o.n}</b><small>${RARE[o.r][0]} ${SLOT_NAME[o.slot].toLowerCase()}</small><span>${o.d}</span>${hintTag('gear', d.item)}</div><div class="now">${w ? `<small>You have</small><b>${w.n}</b><span>${w.d}</span>` : `<small>You have no ${SLOT_NAME[o.slot].toLowerCase()} yet</small>`}</div>`;
}

/* ---- two more ways to build: cold, and money ---- */
PERKS.push(
  { id: 'frost', w: 'i', n: 'Iced boba', d: 'Your swings chill foes, and chilled foes take 8% more damage. A foe that gets cold enough freezes solid.', max: 3 },
  { id: 'snap', w: 'ib', n: 'Cold snap', d: '{S} chills everything it hits.', max: 2 },
  { id: 'sleet', w: 'id', n: 'Icy trail', d: 'Your slides leave a trail of frost that chills foes who step in it.', max: 2 },
  { id: 'shatter', w: 'i', req: ['chill'], n: 'Cracked ice', d: 'Frozen foes take 30% more damage, and chilled foes take 10% more.', max: 3 },
  { id: 'deep', w: 'i', req: ['chill'], n: 'Deep freeze', d: 'Foes freeze more easily, and they stay frozen for half a second longer.', max: 2 },
  { id: 'numb', w: 'ip', req: ['chill'], n: 'Numb fingers', d: 'Chilled foes deal 15% less damage to you.', max: 2 },
  { id: 'purse', w: 'g', n: 'Deep pockets', d: 'You deal 1% more damage for every 10 coins you’re holding, up to 15% per rank.', max: 3 },
  { id: 'toss', w: 'gs', n: 'Loose change', d: 'Every third swing also throws a coin. Don’t worry, it doesn’t cost you any.', max: 3 },
  { id: 'save', w: 'g', n: 'Piggy bank', d: 'After each room you earn 10% of the coins you’re holding, up to 12 per rank.', max: 2 },
  { id: 'shine', w: 'gt', n: 'Finders keepers', d: 'Each coin you pick up heals 1 health and gives you 2 energy.', max: 2 }
);
BLENDS.push(
  { id: 'shock', need: ['frost', 'hot'], n: 'Hot and Cold', d: 'When you freeze a foe who is burning, it sets off a big blast.', h: 'Try using hot and cold on the same foe.' },
  { id: 'brittle', need: ['frost', 'crit'], n: 'Brittle', d: 'Critical hits on frozen foes send shards of ice flying.', h: 'Frozen foes break if you hit them in the right spot.' },
  { id: 'black', need: ['sleet', 'glide'], n: 'Black Ice', d: 'You deal a huge amount of damage when you slide through a frozen foe.', h: 'Frost makes a long slide a lot more dangerous.' },
  { id: 'fall', need: ['toss', 'luck'], n: 'Windfall', d: 'The coins you throw chase foes and pass right through them.', h: 'You’d have to be pretty lucky to make throwing money pay off.' },
  { id: 'vault', need: ['purse', 'guard'], n: 'Strongbox', d: 'The coins you’re holding also protect you, for up to 15% more guard.', h: 'Being rich can keep you safe.' }
);
/* perks that only make sense once you have something for them to work on */
for (const [id, req] of Object.entries({ critd: ['crit'], jelly: ['bee', 'leaf'], honey: ['bee', 'leaf', 'wave'], skid: ['trail'], tempo: ['trail', 'wake'] })) PERKS.find(k => k.id === id).req = req;
const met = q => ({ pals: S.bees + S.leaves + S.pals.length, chill: S.chill, bee: S.bees, leaf: S.leaves, trail: S.trail, crit: S.crit >= 14 || C.metro }[q] ?? pk(q)) > 0 || (q === 'chill' && !!S.chill) || (q === 'crit' && S.crit >= 14);
const available = k => pk(k.id) < k.max && !p.gone?.includes(k.id) && !k.no?.includes(p.tool) && (!k.only || k.only.includes(p.tool)) && (!k.ok || k.ok()) && (!k.hero || k.hero === p.tool) && (!k.req || k.req.some(met));
/* how often a rare perk turns up, next to an ordinary one */
const RARE_RATE = .24;
/* a small lean towards what you already have, and a slightly bigger one towards finishing a blend */
function perkWeight(k, have) { const lean = Math.min(.35, [...k.w].reduce((a, w) => a + (have[w] || 0) * .05, 0)), blend = !pk(k.id) && BLENDS.some(b => (!b.hero || b.hero === p.tool) && b.need.includes(k.id) && b.need.every(n => n === k.id || pk(n) || (n === 'bee' && S.bees))); return (k.rare ? RARE_RATE * (1 + pan('rarep') * .25) : 1) * ((k.hero ? 1.4 : 1) + (k.w === 'f' ? lean / 2 : lean) + (blend ? .4 : 0) + (pk(k.id) ? .1 : 0)) * (k.w === 'f' ? .75 : 1) }

function addChill(f, n) {
  if (!f.dead) spread(f, q => addChill(q, n));
  if (f.dead || f.ice > 0 || f.kind === 'tap' || f.kind === 'dummy' || (f.iceCd || 0) > T) return; const B = isBoss(f), cap = (B ? 11 : f.elite ? 8 : 5) - pk('deep'); f.ch = (f.ch || 0) + n; f.chT = 3.5; if (f.ch < cap) return;
  f.ch = 0; f.iceCd = T + (B ? 6 : 2.5); const t = 1.2 + pk('deep') * .5; f.ice = B ? 3 : t; if (!B) f.stun = Math.max(f.stun, t); num(f.x, f.y - f.r - 12, 'Frozen', '#c9f2ff', 1); puff(f.x, f.y, '#c9f2ff', 12, 160); as('freeze').snd(1300, .18, 'triangle', .06, 700);
  if (S.b.shock && f.sc > 0) { const s = f.sc; f.sc = 0; ring(f.x, f.y, 110, '#ffb08a'); for (const q of foes) if (!q.dead && dist(q, f) < 110 + q.r) hurt(q, 1.6, { src: 'cold', flat: s, ang: Math.atan2(q.y - f.y, q.x - f.x), kb: 200 }) }
}
