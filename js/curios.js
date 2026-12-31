/* Penlight Knights: curios. Unlike gear these stack without limit, and they work through shared rules, so they combine:
   anything that makes a shot goes through myShot(), and every shot rule applies to every shot, whoever fired it. */
const CURIOS = [
  /* how your shots behave */
  { id: 'magnet', r: 1, t: 'storm', n: 'Ina’s Tentacle', d: 'Your shots curve towards foes.', a: () => { stroke('#e2483f', 9, 'M-11 12 L-11 -3 Q-11 -15 0 -15 Q11 -15 11 -3 L11 12'); box('#dfe8f2', -16, 9, 10, 7, 1); box('#dfe8f2', 6, 9, 10, 7, 1) } },
  { id: 'needle', r: 1, t: 'sew', n: 'Koyori’s Syringe', d: 'Your shots pass through foes and hit 20% harder.', a: () => { line('#dfe8f2', 3.4, -17, 17, 15, -15); ell(13, -13, 4, 2.4, '#12303a', -.8); stroke('#f0566a', 2, 'M13 -13 Q22 -2 10 4 Q0 9 10 18') } },
  { id: 'rubber', r: 0, t: 'toy', n: 'Ogey Orb', d: 'Your shots bounce off walls, and from one foe to the next.', a: () => { stroke('#f29ab5', 5, 'M-15 0 Q-17 -13 0 -12 Q18 -12 15 1 Q12 13 -1 11 Q-14 11 -15 0') } },
  { id: 'snips', r: 1, t: 'sew', n: 'Ceremonial Dagger', d: 'Your shots split in two when they hit something.', a: () => { line('#dfe8f2', 4, -4, 4, 13, -16); line('#b9c6d3', 4, 4, 4, -13, -16); for (const s of [-1, 1]) { g.strokeStyle = '#ff8263'; g.lineWidth = 4; g.beginPath(); g.arc(s * 8, 11, 6, 0, TAU); g.stroke() } } },
  { id: 'balloon', r: 0, t: 'party', n: 'Big Grem', d: 'Your shots are much bigger and hit 45% harder, but they fly a little slower.', a: () => { ell(0, -6, 12, 14, '#ff8263'); ell(-4, -11, 3, 5, '#ffffff99', .5); poly('#ff8263', 'M-3 9 L3 9 L0 5Z'); stroke('#fff6e4', 1.6, 'M0 9 Q6 13 0 20') } },
  { id: 'match', r: 0, t: 'fire', n: 'Laser Eyes', d: 'Your shots and your third swings burn foes.', a: () => { box('#e2483f', -15, -2, 30, 17, 2); box('#ffdc7e', -11, 2, 22, 8, 1); line('#d9b08a', 3, -3, -2, 5, -14); ell(6, -16, 4, 4.6, '#ff8a3c') } },
  { id: 'tray', r: 0, t: 'storm', n: 'Frozen Rat', d: 'Your shots and your third swings chill foes.', a: () => { box('#4f8fc9', -18, -9, 36, 20, 4); for (let i = 0; i < 6; i++) box('#c9f2ff', -15 + (i % 3) * 11, -6 + (i / 3 | 0) * 8, 8, 6, 1.5) } },
  { id: 'syrup', r: 0, t: 'sweet', n: 'Melted IRyS', d: 'Your shots and your third swings slow foes down.', a: () => { box('#3b8570', -11, -11, 22, 25, 4); box('#ffd257', -11, -4, 22, 10, 0); ell(0, -12, 11, 3.6, '#ffc94d'); ell(8, -4, 3, 7, '#ffc94d') } },
  { id: 'candy', r: 1, t: 'sweet', n: 'Bijou Boom', d: 'Your shots and your third swings make a small explosion when they land.', a: () => { box('#8b7bc0', -11, -13, 22, 27, 2); poly('#cdbcf5', 'M-11 -13 L11 -13 L8 -17 L-8 -17Z'); for (const [x, y, c] of [[-4, -4, '#ffdc7e'], [4, -1, '#ff8263'], [-2, 6, '#a9e6cd'], [6, 8, '#ffa2c0']]) ell(x, y, 3, 3, c) } },
  { id: 'yoyo', r: 1, t: 'toy', n: 'Bubba', d: 'Your shots come back to you and hit again on the way.', a: () => { ell(0, 4, 13, 13, '#e2483f'); ell(0, 4, 8, 8, '#ffdc7e'); ell(0, 4, 3, 3, '#e2483f'); stroke('#fff6e4', 1.8, 'M0 -9 L0 -20 a3 3 0 1 1 .1 0') } },
  { id: 'kaleido', r: 2, t: 'toy', n: 'Hypno Ina', d: 'Every fourth shot you fire is huge. It hits 75% harder and passes through foes.', a: () => { g.save(); g.rotate(-.6); box('#8a5a3c', -18, -7, 34, 14, 3); box('#ffd257', 12, -8, 6, 16, 1); g.restore(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; ell(-10 + Math.cos(a) * 5, 9 + Math.sin(a) * 5, 2.6, 2.6, ['#ff8263', '#8fd6ee', '#ffdc7e'][i % 3]) } } },
  { id: 'spring', r: 0, t: 'toy', n: 'Zooming Ame', d: 'Your shots fly faster and hit 30% harder.', a: () => { stroke('#b9c6d3', 3.4, 'M-9 15 L9 11 L-9 7 L9 3 L-9 -1 L9 -5 L-9 -9 L9 -13') } },
  { id: 'tape', r: 1, t: 'sew', n: 'Gura’s Glue', d: 'Your shots stick to foes and hit them again a second later.', a: () => { g.strokeStyle = '#ffe9a8'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.stroke(); box('#fff6e4', 8, 8, 13, 6, 1) } },
  /* things that fire */
  { id: 'pepper', r: 0, t: 'fire', n: 'Spicy Tako', d: 'Every swing also splashes some hot sauce.', a: () => { poly('#dfe8f2', 'M-9 15 L-7 -5 L7 -5 L9 15Z'); ell(0, -7, 8, 6, '#7d8794'); for (const x of [-3, 0, 3]) ell(x, -9, 1, 1, K); for (const [x, y] of [[-13, -14], [12, -16], [15, -8]]) ell(x, y, 1.6, 1.6, '#3a2a24') } },
  { id: 'sling', r: 0, t: 'toy', n: 'Bijou’s Moai', d: 'Every slide fires a heavy moai.', a: () => { stroke('#8a5a3c', 5, 'M0 17 L0 3 L-10 -9 M0 3 L10 -9'); stroke('#f0566a', 2.6, 'M-10 -10 Q0 3 10 -10'); ell(0, -3, 3.4, 3.4, '#b9c6d3') } },
  { id: 'picks', r: 0, t: 'party', n: 'Three Shrimp', d: 'Every third swing also throws three shrimp.', a: () => { box('#4f9a72', -11, -2, 22, 18, 2); for (let i = 0; i < 5; i++) line('#f0d3a8', 2.2, -8 + i * 4, -1, -12 + i * 6, -17) } },
  { id: 'wand', r: 0, t: 'party', n: 'Jorb', d: 'You blow a big, slow bubble every 2 seconds.', a: () => { line('#cdbcf5', 4, -13, 16, 2, 0); g.strokeStyle = '#cdbcf5'; g.lineWidth = 3.4; g.beginPath(); g.arc(6, -6, 7, 0, TAU); g.stroke(); g.globalAlpha *= .6; ell(13, 9, 5, 5, '#8fd6ee'); ell(-10, -11, 4, 4, '#8fd6ee'); g.globalAlpha /= .6 } },
  { id: 'popper', r: 1, t: 'party', n: '35P Party', d: 'Foes burst when you beat them, which hurts everyone around them.', a: () => { poly('#ffdc7e', 'M-16 16 L-5 -8 L8 5Z'); line('#ff8263', 3, -12, 6, -5, 13); for (const [x, y, c] of [[5, -13, '#ff8263'], [13, -6, '#8fd6ee'], [15, -16, '#a9e6cd'], [0, -18, '#ffa2c0'], [17, 3, '#ffdc7e']]) box(c, x - 2, y - 2, 5, 4, 1) } },
  { id: 'sprink', r: 1, t: 'storm', n: 'Gallon of Gura', d: 'Your special also sprays six heavy drops of water, up to once a second.', a: () => { box('#5f9a62', -13, 9, 26, 6, 2); box('#7d8794', -3, -4, 6, 14, 1); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ell(s * (6 + i * 5), -8 - Math.sin(i * 1.3) * 6, 2.2, 2.8, '#8fd6ee') } },
  { id: 'cuckoo', r: 1, t: 'toy', n: 'Kronie Alarm', d: 'Every 10 seconds, the alarm goes off and hits everything around you very hard.', a: () => { poly('#a5623a', 'M-13 -4 L0 -17 L13 -4Z'); box('#8a5a3c', -11, -4, 22, 19, 1); ell(0, 5, 6, 6, '#fff6e4'); line(K, 1.6, 0, 5, 0, 1); line(K, 1.6, 0, 5, 3, 6); ell(0, -7, 2.4, 2.4, '#ffd257') } },
  { id: 'dande', r: 1, t: 'storm', n: 'Tako Dandelion', d: 'When you get hit, five heavy seeds fly at your foes.', a: () => { line('#5f9a62', 3, 0, 18, 0, -4); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line('#fff6e4', 1.4, 0, -6, Math.cos(a) * 11, -6 + Math.sin(a) * 11); ell(Math.cos(a) * 12, -6 + Math.sin(a) * 12, 2, 2, '#fff') } } },
  { id: 'prism', r: 2, t: 'toy', n: 'Fauna Beam', d: 'Your critical hits send out a beam of light that hits everything in its path.', a: () => { poly('#dff6fb', 'M0 -15 L15 11 L-15 11Z'); poly('#ffffff', 'M0 -15 L4 -8 L-9 11 L-15 11Z'); line('#ff8263', 2.4, 9, 2, 20, -2); line('#ffdc7e', 2.4, 10, 5, 21, 4); line('#8fd6ee', 2.4, 11, 8, 20, 10) } },
  { id: 'boomer', r: 1, t: 'toy', n: 'Grem Boomerang', d: 'Your special also throws a grem who is shaped like a boomerang. It hits everything on the way out and on the way back, and you can throw one each second.', a: () => { stroke('#c98a4c', 8, 'M-14 12 Q-10 -12 14 -12'); stroke('#ffdc7e', 2.4, 'M-13 4 l5 1 M4 -12 l0 5') } },
  { id: 'chili', r: 1, t: 'fire', n: 'Angry Kiara', d: 'Your swings throw fire while you have less than half of your health.', a: () => { stroke('#e2483f', 9, 'M-9 -9 Q-7 12 13 13'); stroke('#5f9a62', 4, 'M-10 -12 q-1 -6 5 -7'); ell(-7, -3, 1.6, 4, '#ffb0a0', .2) } },
  /* friends that follow you */
  { id: 'duck', r: 1, t: 'toy', pal: 1, n: 'Watagoose', d: 'A tiny Watame goose follows you around and shoots at foes.', a: () => duckArt() },
  { id: 'toaster', r: 1, t: 'fire', pal: 1, n: 'Toastydachi', d: 'A Toastydachi follows you around and launches exploding toast.', a: () => toasterArt(0) },
  { id: 'cloud', r: 1, t: 'storm', pal: 1, n: 'Rain Cloud Gura', d: 'Gura and her rain cloud chase your foes and rain on them.', a: () => cloudArt('#8fd6ee') },
  { id: 'crane', r: 0, t: 'sew', pal: 1, n: 'Crowki', d: 'Crowki collects coins for you, and brings you a burger after each room.', a: () => craneArt() },
  { id: 'beejar', r: 1, t: 'sweet', n: 'Bee Ame', d: 'Three bees join you.', a: () => { g.globalAlpha *= .5; box('#dff6fb', -12, -10, 24, 26, 5); g.globalAlpha /= .5; box('#c08a35', -10, -15, 20, 6, 2); for (const [x, y] of [[-4, 0], [5, 7]]) { g.save(); g.translate(x, y); g.scale(.6, .6); bee(0, 0, .2, 1); g.restore() } } },
  { id: 'mirrorc', r: 2, t: 'toy', n: 'Clone Machine', d: 'You get two of everyone who follows you. After your first four followers, each one hits about half as hard.', a: () => { line('#e3ac3a', 6, 0, 8, 0, 19); ell(0, -4, 13, 14, '#e3ac3a'); ell(0, -4, 10, 11, '#c3d2e6'); line('#fff', 3, -4, -8, 3, 1) } },
  { id: 'brace', r: 1, t: 'sew', n: 'Huzzah!', d: 'Everyone who follows you attacks 25% faster.', a: () => { g.lineWidth = 6; ['#ff8263', '#ffdc7e', '#8fd6ee', '#a9e6cd', '#ffa2c0', '#cdbcf5'].forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.ellipse(0, 0, 14, 10, 0, i * 1.047, i * 1.047 + .95); g.stroke() }) } },
  /* rules about hitting */
  { id: 'marble', r: 0, t: 'toy', n: 'Bae’s Gamble', d: 'Your damage is random. A hit can do as little as 60% of its damage, or as much as twice.', a: () => { poly('#8b7bc0', 'M-12 -5 Q-17 14 0 16 Q17 14 12 -5Z'); line('#ffdc7e', 3, -11, -5, 11, -5); for (const [x, c] of [[-6, '#8fd6ee'], [2, '#ff8263'], [8, '#a9e6cd']]) { ell(x, -10, 5, 5, c); ell(x - 1.4, -11.6, 1.4, 1.4, '#fff') } } },
  { id: 'metro', r: 1, t: 'toy', n: 'Mori’s Recorder', d: 'Every fourth hit is always critical.', a: () => { poly('#8a5a3c', 'M-12 16 L-6 -15 L6 -15 L12 16Z'); poly('#c98a4c', 'M-8 12 L-4 -11 L4 -11 L8 12Z'); line('#dfe8f2', 2.4, 0, 10, 7, -13); ell(5, -5, 3, 3, '#ffd257') } },
  { id: 'lens', r: 0, t: 'fire', n: 'Ame’s Magnifying Glass', d: 'You deal more damage the further away a foe is, up to 60% more.', a: () => { line('#8a5a3c', 6, 6, 7, 16, 17); ell(-3, -3, 14, 14, '#e3ac3a'); ell(-3, -3, 10.5, 10.5, '#dff6fb'); ell(-6, -7, 3, 4, '#fff', .5) } },
  { id: 'thimble', r: 0, t: 'sew', n: 'Mio’s Bonk', d: 'You deal 35% more damage to foes who are right next to you.', a: () => { poly('#b9c6d3', 'M-9 -9 L9 -9 L13 14 L-13 14Z'); ell(0, -9, 9, 5, '#dfe8f2'); box('#8fa3c0', -14, 12, 28, 5, 2); for (let i = 0; i < 6; i++) ell(-5 + (i % 3) * 5, -2 + (i / 3 | 0) * 6, 1.3, 1.3, '#7f93a8') } },
  { id: 'sock', r: 0, t: 'storm', n: 'Gura the Wizard', d: 'Your hits have a 25% chance to zap the foes nearby.', a: () => { poly('#c9724f', 'M-7 -16 L6 -16 L6 2 L15 9 Q16 16 7 16 L-3 13 Q-8 9 -7 2Z'); box('#fff6e4', -9, -17, 17, 6, 2); poly('#ffe27a', 'M13 -13 L8 -5 L12 -5 L9 2 L17 -7 L13 -7Z') } },
  { id: 'battery', r: 0, t: 'storm', n: 'Roboco’s Battery', d: 'Your hits have a small chance to zap foes. Zaps reach two more foes and give you energy.', a: () => { box('#3a2a33', -8, -11, 16, 26, 3); box('#ffd257', -8, -11, 16, 9, 3); box('#b9c6d3', -3, -15, 6, 5, 1); line('#fff', 2, -3, 6, 3, 6); line('#fff', 2, 0, 3, 0, 9) } },
  { id: 'trumpet', r: 1, t: 'party', n: 'Chihaya’s Trombone', d: 'Every tenth hit sends out a shockwave around you.', a: () => { line('#ffd257', 5, -17, 5, 5, -4); poly('#ffd257', 'M3 -9 L17 -16 L17 6 L6 0Z'); for (const x of [-10, -5, 0]) line('#e2483f', 3, x, 1 - x * .1, x - 1, -6) } },
  { id: 'gluest', r: 1, t: 'sew', n: 'FuwaMoco Bond', d: 'Your critical hits stick foes together, and foes who are stuck share the damage they take.', a: () => { box('#e2483f', -7, -4, 14, 21, 2); box('#fff6e4', -6, -13, 12, 10, 3); box('#ffdc7e', -7, 2, 14, 6, 0) } },
  { id: 'thread', r: 2, t: 'sew', n: 'Tako Chain', d: 'When you burn, chill or slow a foe, the same thing happens to another foe nearby.', a: () => { box('#d9b08a', -10, -15, 20, 5, 1); box('#d9b08a', -10, 10, 20, 5, 1); box('#e2483f', -8, -10, 16, 20, 1); for (let i = 0; i < 4; i++) line('#ff9d84', 1.6, -8, -7 + i * 5, 8, -5 + i * 5) } },
  { id: 'jaw', r: 1, t: 'sweet', n: 'Bijou, Elden Lord', d: 'You deal 2% more damage for every room you finish while holding this, up to 40%.', a: () => { ell(0, 0, 16, 16, '#fff6e4'); for (const [r, c] of [[13, '#ff8263'], [10, '#ffdc7e'], [7, '#a9e6cd'], [4, '#8fd6ee']]) ell(0, 0, r, r, c) } },
  { id: 'kite', r: 0, t: 'storm', n: 'Flying Pekora', d: 'The faster you move, the harder you hit, up to 40%.', a: () => { poly('#ff8263', 'M0 -18 L12 -3 L0 12 L-12 -3Z'); poly('#ffdc7e', 'M0 -18 L12 -3 L0 -3Z M0 12 L-12 -3 L0 -3Z'); stroke('#fff6e4', 1.8, 'M0 12 q6 4 1 8') } },
  /* rules about staying alive */
  { id: 'umbrella', r: 0, t: 'storm', n: 'Shark Helmet', d: 'Your helmet blocks a shot every few seconds.', a: () => { poly('#ffa2c0', 'M-18 0 Q0 -26 18 0 Q12 -4 6 0 Q0 -4 -6 0 Q-12 -4 -18 0Z'); line('#d9b08a', 2.6, 0, -14, 0, 18); poly('#ffdc7e', 'M-6 0 Q-3 -13 0 -14 Q3 -13 6 0 Q0 -4 -6 0Z') } },
  { id: 'duster', r: 0, t: 'sew', n: 'Fauna’s Broom', d: 'Your slides sweep away any shots they touch, but only about once a second.', a: () => { line('#8a5a3c', 4, -3, 18, 2, 2); for (const [x, y, r] of [[-7, -5, -.5], [0, -10, 0], [8, -6, .5], [2, -3, .1]]) ell(x + 1, y, 6, 11, '#cdbcf5', r) } },
  { id: 'sponge', r: 0, t: 'sweet', n: 'Pancake Bee', d: 'You gain a barrier worth 14% of your max health after each room.', a: () => { poly('#ffe9a8', 'M-17 2 L10 -12 L17 -2 L17 9 L-17 13Z'); poly('#f0566a', 'M-17 6 L17 2 L17 5 L-17 9Z'); poly('#fff6e4', 'M-17 2 L10 -12 L17 -2Z') } },
  { id: 'onion', r: 0, t: 'fire', n: 'Raw Onion', d: 'Foes who are close to you deal 30% less damage.', a: () => { ell(0, 3, 14, 13, '#cdbcf5'); ell(0, 3, 9, 11, '#e6dcfb'); ell(0, 3, 4, 9, '#cdbcf5'); stroke('#8fc46a', 3, 'M-2 -9 q-3 -6 -6 -7 M2 -9 q2 -7 6 -8') } },
  { id: 'kit', r: 1, t: 'sweet', n: 'IRyS Burger', d: 'Foes drop more burgers, and any burger you don’t need becomes a barrier.', a: () => { box('#3f6fa3', -16, -6, 32, 21, 4); box('#6f9fce', -18, -11, 36, 8, 3); ell(0, 5, 6, 6, '#d9a15e'); for (const [x, y] of [[-2, 4], [2, 6], [1, 2]]) ell(x, y, 1.1, 1.1, '#4a2d24') } },
  { id: 'plaster', r: 0, t: 'sew', n: 'Box of Meds', d: 'Everything that heals you heals 50% more.', a: () => { g.save(); g.rotate(-.6); box('#f0c09a', -19, -7, 38, 14, 7); box('#fff1dc', -6, -6, 12, 12, 2); g.restore() } },
  { id: 'sand', r: 1, t: 'toy', n: 'Kronii’s Time Stop', d: 'The first time you drop below 35% health in a room, your foes slow down for 5 seconds.', a: () => { box('#8a5a3c', -11, -17, 22, 5, 1); box('#8a5a3c', -11, 12, 22, 5, 1); poly('#dff6fb', 'M-8 -12 L8 -12 L1 0 L8 12 L-8 12 L-1 0Z'); poly('#ffd257', 'M-5 -7 L5 -7 L0 0Z M-7 12 L7 12 L0 5Z') } },
  { id: 'piggy', r: 1, t: 'party', n: 'Rosebud', d: 'When you get hit, you drop 3 coins and set off a big blast.', a: () => { ell(0, 2, 16, 12, '#ffa2c0'); ell(15, 1, 5, 5, '#ff8fb0'); ell(9, -5, 1.8, 2.2, K); for (const x of [-8, 6]) box('#ff8fb0', x - 3, 10, 6, 6, 2); stroke(K, 1.8, 'M-7 -9 L-3 -3 L-7 1 L-2 6') } },
  /* rules about moving */
  { id: 'skate', r: 0, t: 'toy', n: 'Gura’s Surfboard', d: 'You run 30% faster for a moment after each slide.', a: () => { poly('#f0566a', 'M-9 -15 L2 -15 L3 -3 L14 1 L14 8 L-10 8Z'); box('#dfe8f2', -12, 7, 28, 4, 2); for (const x of [-7, 10]) ell(x, 14, 4, 4, '#ffdc7e') } },
  { id: 'soap', r: 0, t: 'party', n: 'Pool Floatie', d: 'Your slides leave big bubbles behind.', a: () => { box('#ffc4d6', -16, -4, 32, 17, 7); box('#ffe1ea', -10, 0, 20, 8, 4); g.globalAlpha *= .7; for (const [x, y, r] of [[-8, -10, 5], [3, -13, 6], [12, -9, 4]]) ell(x, y, r, r, '#dff6fb'); g.globalAlpha /= .7 } },
  { id: 'trap', r: 0, t: 'fire', n: 'Tako Jail', d: 'Up to once a second, your special leaves a trap behind that badly hurts the first foe to step on it.', a: () => trapArt() },
  { id: 'lantern', r: 0, t: 'fire', n: 'Mio’s Sun', d: 'Foes slowly catch fire when they stand near you.', a: () => { box('#8a5a3c', -7, -16, 14, 4, 1); ell(0, 0, 13, 13, '#ff8263'); ell(0, 0, 7, 13, '#ffb08a'); box('#8a5a3c', -7, 12, 14, 4, 1); line('#ffdc7e', 2, 0, 16, 0, 20) } },
  { id: 'pack', r: 0, t: 'storm', n: 'Lamy’s Cold Front', d: 'Foes slowly get chilled when they stand near you.', a: () => { box('#6f9fce', -15, -10, 30, 22, 7); box('#c9f2ff', -11, -6, 22, 14, 5); stroke('#4f8fc9', 2, 'M0 -4 v10 M-5 1 h10 M-4 -3 l8 8 M4 -3 l-8 8') } },
  { id: 'stopw', r: 0, t: 'toy', n: 'Speeding Gigi', d: 'You swing faster for 4 seconds each time you beat a foe. This stacks up to 6 times.', a: () => { box('#b9c6d3', -3, -19, 6, 6, 1); ell(0, 2, 14, 14, '#ff8263'); ell(0, 2, 10.5, 10.5, '#fff6e4'); line('#e2483f', 2.4, 0, 2, 5, -4) } },
  /* odd ones */
  { id: 'coupon', r: 0, t: 'party', n: 'KFP Promotion', d: 'One item at Cecilia’s stall is free every time you visit.', a: () => { g.save(); g.rotate(-.15); box('#ffdc7e', -18, -11, 36, 22, 2); g.setLineDash([3, 3]); g.strokeStyle = '#c08a35'; g.lineWidth = 1.6; g.strokeRect(-15, -8, 30, 16); g.setLineDash([]); ell(-5, -2, 3, 3, '#e2483f'); ell(5, 3, 3, 3, '#e2483f'); line('#e2483f', 2, 6, -5, -6, 6); g.restore() } },
  { id: 'receipt', r: 0, t: 'party', n: 'Polka’s Fortune', d: 'You deal 1% more damage for every 5 coins you’ve spent on this run, up to 60%.', a: () => { poly('#fff6e4', 'M-9 -18 L9 -18 L9 16 L6 13 L3 16 L0 13 L-3 16 L-6 13 L-9 16Z'); for (let i = 0; i < 5; i++) line('#9aa6ad', 1.6, -5, -12 + i * 5, 5 - (i % 2) * 4, -12 + i * 5) } },
  { id: 'stampc', r: 1, t: 'party', n: 'Fell for It Again Award', d: 'You get a free curio for every sixth room you finish.', a: () => { box('#fff1d8', -18, -12, 36, 25, 3); for (let i = 0; i < 4; i++) ell(-12 + i * 8, 0, 3.2, 3.2, i < 3 ? '#e2483f' : '#e2d8cc') } },
  { id: 'wish', r: 1, t: 'party', n: 'Valiant Effort Star', d: 'You see one more option whenever you’re offered gear or curios.', a: () => { stroke('#fff1d8', 5, 'M-12 15 Q-9 -8 0 -13 Q9 -8 12 15'); ell(0, -14, 4, 4, '#fff1d8') } },
  { id: 'die', r: 0, t: 'toy', n: 'Lucky Hamster', d: 'You get a different large bonus in every room.', a: () => { g.save(); g.rotate(.2); box('#e2483f', -14, -14, 28, 28, 5); for (const [x, y] of [[-6, -6], [6, -6], [0, 0], [-6, 6], [6, 6]]) ell(x, y, 2.6, 2.6, '#fff'); g.restore() } },
  { id: 'seedl', r: 0, t: 'sweet', n: 'Potted Fauna', d: 'If you look after her for seven rooms, she turns into two other curios.', a: () => { poly('#b0654a', 'M-10 4 L10 4 L7 17 L-7 17Z'); line('#5f9a62', 3, 0, 4, 0, -8); ell(-6, -9, 7, 4, '#7fd0a0', .4); ell(6, -12, 7, 4, '#7fd0a0', -.4) } },
  /* swings */
  { id: 'grater', r: 1, t: 'fire', n: 'Kiara’s Boxing Gloves', d: 'Each time you hit the same foe, you hit it 4% harder than before, up to 48%.', a: () => { poly('#dfe8f2', 'M-10 15 L-6 -13 L6 -13 L10 15Z'); stroke('#8a5a3c', 4, 'M-6 -13 Q0 -22 6 -13'); for (let i = 0; i < 9; i++) ell(-5 + (i % 3) * 5, -7 + (i / 3 | 0) * 7, 1.5, 1.9, '#7d8794') } },
  { id: 'ribn', r: 0, t: 'sew', n: 'Tall Ame', d: 'Your swings reach 30% further.', a: () => { ell(-4, 0, 13, 13, '#cdbcf5'); ell(-4, 0, 8, 8, '#a48fe0'); ell(-4, 0, 3, 3, '#fff6e4'); stroke('#cdbcf5', 5, 'M4 11 Q14 14 13 4 Q13 -4 20 -8') } },
  { id: 'gong', r: 2, t: 'party', n: 'Korone’s Hammer', d: 'Your third swing hits 50% harder and stuns foes for a moment.', a: () => { stroke('#8a5a3c', 4, 'M-16 17 V-14 H16 V17'); line('#fff6e4', 1.6, -6, -14, -5, -7); line('#fff6e4', 1.6, 6, -14, 5, -7); ell(0, 3, 12, 12, '#e3ac3a'); ell(0, 3, 9, 9, '#ffd257'); ell(0, 3, 3.6, 3.6, '#c08a35') } },
  { id: 'lump', r: 0, t: 'sweet', n: 'Ina’s Cookie', d: 'You swing 25% faster while you have more than 80% of your health.', a: () => { g.save(); g.rotate(.15); box('#ffffff', -12, -10, 24, 22, 3); box('#e2e8ee', -12, 6, 24, 6, 2); for (const [x, y] of [[-6, -4], [3, -6], [6, 2], [-3, 2]]) ell(x, y, 1.4, 1.4, '#cfdcec'); g.restore() } },
  { id: 'penny', r: 1, t: 'party', n: 'Polcoin', d: 'Your critical chance goes up by 12%, and critical hits deal 40% more damage.', a: () => { ell(0, 0, 15, 15, '#b9653a'); ell(0, 0, 12, 12, '#e08a55'); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .8; ell(Math.cos(a) * 4.4, Math.sin(a) * 4.4, 4, 4, '#b9653a') } } },
  { id: 'dustpan', r: 1, t: 'sew', n: 'Otomo with a Knife', d: 'You instantly beat ordinary foes who have less than 15% of their health left. Bosses who are that low can’t be beaten instantly, but you deal 35% more damage to them.', a: () => { line('#8a5a3c', 5, 0, -18, 0, -5); poly('#ff8263', 'M-14 -4 L14 -4 L17 13 L-17 13Z'); box('#e2684a', -17, 11, 34, 4, 1); ell(-5, 6, 2, 2, '#d9b08a'); ell(5, 8, 1.6, 1.6, '#d9b08a') } },
  { id: 'chipped', r: 2, t: 'fire', n: 'Evil Cecilia', d: 'You deal 50% more damage, but you lose a quarter of your max health.', a: () => { poly('#fbf6ee', 'M-2 -17 A17 17 0 0 0 -8 15 L-3 6 L-7 0 L0 -5Z'); poly('#fbf6ee', 'M5 -16 A17 17 0 0 1 1 17 L4 8 L0 2 L7 -4Z'); stroke('#4f7fc4', 2, 'M-12 -8 Q-14 2 -10 9 M14 -6 Q15 4 10 11') } },
  /* slides */
  { id: 'butterp', r: 1, t: 'sweet', n: 'Running Watame', d: 'You can slide one more time before you need to wait.', a: () => { ell(0, 9, 20, 7, '#e2e8ee'); box('#ffe27a', -13, -6, 26, 14, 3); box('#fff1b8', -13, -6, 26, 5, 3) } },
  { id: 'marma', r: 1, t: 'sweet', n: 'Shark Roomba', d: 'You hurt foes when you slide through them, and they get slowed down.', a: () => { box('#ff9d3c', -11, -7, 22, 23, 5); box('#fff6e4', -9, 0, 18, 9, 1); ell(0, 4, 3.4, 3.4, '#ff8a2c'); box('#e2483f', -12, -14, 24, 8, 2); for (const x of [-7, 0, 7]) line('#ffb0a0', 1.6, x, -13, x, -8) } },
  /* specials and tea */
  { id: 'teabag', r: 1, t: 'fire', n: 'Idol Gura', d: 'Your special is 35% stronger.', a: () => { for (const [x, c] of [[-6, '#d9b08a'], [6, '#f0d3a8']]) { stroke('#fff6e4', 1.6, `M${x} -4 Q${x * 1.4} -14 ${x * 2} -17`); box(c, x - 8, -5, 16, 20, 3); ell(x, 6, 4.4, 5, '#7a4a2e') } } },
  { id: 'gauge', r: 1, t: 'storm', n: 'Gura’s Popcorn', d: 'Your hits give you 60% more energy.', a: () => { g.globalAlpha *= .6; box('#dff6fb', -7, -16, 14, 32, 4); g.globalAlpha /= .6; box('#4f8fc9', -7, 0, 14, 16, 4); for (let i = 0; i < 4; i++) line('#12303a', 1.6, 2, -11 + i * 7, 7, -11 + i * 7) } },
  { id: 'cosy', r: 1, t: 'sew', n: 'Juice Box', d: 'Nothing can hurt you for 2 seconds after you drink boba, and you hit 30% harder for 8 seconds.', a: () => { poly('#f0566a', 'M-17 13 Q-17 -13 0 -13 Q17 -13 17 13Z'); for (const y of [-3, 6]) line('#fff6e4', 3, -14, y, 14, y); ell(0, -15, 5, 5, '#ffdc7e') } },
  { id: 'thermos', r: 1, t: 'fire', n: 'Suisei’s Drink', d: 'You can carry two more boba, and drinking one gives you full energy.', a: () => { box('#a3284d', -9, -9, 18, 26, 4); for (const x of [-4, 4]) line('#3b8570', 2.4, x, -8, x, 16); for (const y of [-2, 8]) line('#ffdc7e', 1.8, -9, y, 9, y); box('#dfe8f2', -8, -18, 16, 10, 3) } },
  /* staying put, and company */
  { id: 'weight', r: 1, t: 'storm', n: 'Gorilla Ina', d: 'Your max health is 30% higher, and some of it is added to your power.', a: () => { ell(0, 10, 17, 6, '#a5762a'); poly('#e3ac3a', 'M-15 9 Q-13 -10 0 -10 Q13 -10 15 9Z'); ell(0, -13, 5, 5, '#ffd257'); ell(-6, -1, 2.6, 5, '#fff1b8', .4) } },
  { id: 'quilt', r: 0, t: 'sew', n: 'Blanket Kronii', d: 'You take 35% less damage while you’re standing still.', a: () => { for (let i = 0; i < 9; i++) box(['#ffa2c0', '#a9e6cd', '#ffdc7e'][(i + (i / 3 | 0)) % 3], -15 + (i % 3) * 10, -15 + (i / 3 | 0) * 10, 10, 10, 1); g.strokeStyle = '#fff6e4'; g.lineWidth = 2; g.setLineDash([3, 3]); g.strokeRect(-15, -15, 30, 30); g.setLineDash([]) } },
  { id: 'spinp', r: 1, t: 'toy', n: 'Spinning Kiara', d: 'A little Kiara spins around you. She hurts foes and breaks one shot a second.', a: () => { line('#d9b08a', 3, 0, 18, 0, -4); ell(0, -7, 18, 7, '#4f7fc4'); ell(0, -8, 15, 5.4, '#f3f7fb'); ell(0, -8, 6, 2.2, '#cfdcec') } },
  { id: 'soldier', r: 1, t: 'toy', pal: 1, n: 'Tako Knight', d: 'A Tako Knight marches with you and fights up close.', a: () => soldierArt(0) },
  /* fire and ice */
  { id: 'bellows', r: 2, t: 'fire', n: 'Coco’s Fire Breath', d: 'Burning foes take 75% more damage from it.', a: () => { poly('#c9724f', 'M-2 -16 Q15 -13 12 2 L2 13 L-6 13 L-14 2 Q-18 -13 -2 -16Z'); poly('#8a4b3a', 'M2 13 L-6 13 L-4 21 L0 21Z'); ell(-1, -3, 4, 4, '#ffdc7e'); line('#8a4b3a', 2.4, -12, 2, 11, 2) } },
  { id: 'peas', r: 1, t: 'storm', n: 'Do Not Open', d: 'When you beat a frozen foe, it shatters. This hurts and chills everyone nearby.', a: () => { poly('#8fc9e6', 'M-14 -14 L14 -14 L12 16 L-12 16Z'); box('#dff6fb', -14, -17, 28, 5, 1); for (const [x, y] of [[-5, 0], [3, -3], [6, 5], [-3, 8], [1, 3]]) ell(x, y, 4, 4, '#7fbf6a') } }
];
const CUR_BY = Object.fromEntries(CURIOS.map(o => [o.id, o]));

/* one per character. How you unlock them and what the ones for Myth do is in starters.js, and the others are next to the character they belong to */
const STARTERS = {};
const starred = id => !!bondOf(id).star;

/* hidden combos. Plain ids are curios, g: is gear, p: is a perk, h: is a character. */
const COMBOS = [
  { id: 'firework', need: ['candy', 'match'], n: 'Firework', d: 'Your small explosions are much bigger and burn foes.' },
  { id: 'snowball', need: ['candy', 'tray'], n: 'Snowball', d: 'Your small explosions chill everything they touch.' },
  { id: 'thunder', need: ['candy', 'sock'], n: 'Thunderclap', d: 'Your small explosions also zap foes.' },
  { id: 'waterb', need: ['balloon', 'candy'], n: 'Puddle Boom', d: 'Your small explosions leave puddles that slow foes down.' },
  { id: 'confetti', need: ['rubber', 'snips'], n: 'Dagger Storm', d: 'Your shots also split when they bounce.' },
  { id: 'loop', need: ['yoyo', 'needle'], n: 'Good Boy', d: 'When your shots come back to you, they go out a second time.' },
  { id: 'coil', need: ['magnet', 'spring'], n: 'Grabby Hands', d: 'Your shots curve much more sharply and hit 30% harder.' },
  { id: 'bath', need: ['wand', 'soap'], n: 'Bubble Bath', d: 'You blow three bubbles at a time.' },
  { id: 'tub', need: ['duck', 'wand'], n: 'Goose Bubbles', d: 'Your goose blows bubbles too.' },
  { id: 'carpet', need: ['sock', 'skate'], n: 'Surf’s Up', d: 'The first hit after each slide zaps everything around you.' },
  { id: 'snowc', need: ['cloud', 'tray'], n: 'Snow Day', d: 'Your rain cloud snows on foes, which chills them.' },
  { id: 'stormc', need: ['cloud', 'sock'], n: 'Storm Cloud', d: 'Your rain cloud throws lightning.' },
  { id: 'burnt', need: ['toaster', 'match'], n: 'Burnt Toastydachi', d: 'Your toast explodes twice as wide and leaves a fire behind.' },
  { id: 'buttered', need: ['toaster', 'g:butter'], n: 'Buttered Toastydachi', d: 'Your Toastydachi launches two slices at a time, and you heal a little when they land.' },
  { id: 'seeds', need: ['dande', 'popper'], n: 'Dandelion Party', d: 'Foes you beat release a seed that chases someone else.' },
  { id: 'intime', need: ['metro', 'p:rhythm'], n: 'Perfect Timing', d: 'Every second hit is critical instead of every fourth.' },
  { id: 'loaded', need: ['marble', 'die'], n: 'Loaded Dice', d: 'Your random damage is never lower than normal.' },
  { id: 'sunbeam', need: ['lens', 'match'], n: 'Sunbeam', d: 'A beam of light burns the furthest foe every 3 seconds.' },
  { id: 'tangle', need: ['thread', 'gluest'], n: 'Tangled', d: 'FuwaMoco stick more foes together at once, and they share more of the damage.' },
  { id: 'overw', need: ['cuckoo', 'spring'], n: 'Snooze Button', d: 'The alarm goes off twice as often.' },
  { id: 'sneeze', need: ['pepper', 'chili'], n: 'Extra Spicy', d: 'Your hot sauce comes out in a wide cone.' },
  { id: 'rainy', need: ['umbrella', 'cloud'], n: 'Rainy Day', d: 'You heal every time your helmet blocks a shot.' },
  { id: 'season', need: ['pepper', 'g:salt'], n: 'Well Seasoned', d: 'Your hot sauce chills foes and hits twice as hard.' },
  { id: 'keeper', need: ['beejar', 'g:dipper'], n: 'Beekeeper', d: 'Three more bees join you.' },
  { id: 'flame', need: ['lantern', 'g:moth'], n: 'Moth to a Flame', d: 'Mio’s sun reaches much further and burns twice as hot.' },
  { id: 'racer', need: ['skate', 'g:wheel'], n: 'Shark on Wheels', d: 'Your slides go further and hit much harder.' },
  { id: 'spender', need: ['receipt', 'g:gilded'], n: 'Big Spender', d: 'The coins you’ve spent still count as coins you’re holding.' },
  { id: 'brunch', need: ['cuckoo', 'g:timer'], n: 'Wake-up Call', d: 'You hit 30% harder for 4 seconds whenever the alarm goes off.' },
  { id: 'shaken', need: ['pack', 'g:globe'], n: 'White Out', d: 'Your special freezes everything near you.' },
  { id: 'pin', need: ['needle', 'p:tack'], n: 'Needle Rain', d: 'The needles you drop shoot out more needles when a foe steps on them.' },
  { id: 'choirb', need: ['trumpet', 'p:whistle'], n: 'Brass Section', d: 'Your shockwaves are bigger and stun foes.' },
  { id: 'jackpot', need: ['piggy', 'p:purse'], n: 'Jackpot', d: 'The blast from Rosebud throws out coins that you can pick up again.' },
  { id: 'charged', need: ['battery', 'stopw'], n: 'Fully Charged', d: 'Every foe you beat zaps another one.' },
  { id: 'rainbow', need: ['prism', 'kaleido'], n: 'Double Rainbow', d: 'Your beam of light splits into three, and your huge shots hit more than twice as hard.' },
  { id: 'gob', need: ['jaw', 'candy'], n: 'Lord of Frenzy', d: 'Bijou makes you stronger twice as quickly, up to 60%.' },
  { id: 'pinata', need: ['popper', 'piggy'], n: 'Piñata', d: 'Foes with crowns burst into coins and set off a huge blast.' },
  { id: 'baker', need: ['toaster', 'h:pin'], n: 'Midnight Snack', d: 'Mori’s barrier grows a little with every slice of toast.' },
  { id: 'swimc', need: ['duck', 'h:straw'], n: 'Best Friends', d: 'Each of Ina’s takos gets its own goose.' },
  { id: 'thread2', need: ['thimble', 'h:fork'], n: 'Bonk and Poke', d: 'Needle Dash hits 40% harder.' },
  { id: 'spinner', need: ['kaleido', 'h:knives'], n: 'Spinning Top', d: 'Phoenix Whirl throws out shots of light while you spin.' },
  { id: 'orch', need: ['gong', 'trumpet'], n: 'Hammer and Trombone', d: 'Your shockwaves come twice as often, and your third swing stuns foes for longer.' },
  { id: 'zest', need: ['grater', 'p:hot'], n: 'One-Two Punch', d: 'Every fourth hit on the same foe burns them badly.' },
  { id: 'march', need: ['soldier', 'brace'], n: 'Tako Army', d: 'Two more Tako Knights join you.' },
  { id: 'juggle', need: ['spinp', 'g:platter'], n: 'Kiara Trio', d: 'Three little Kiaras spin around you instead of one.' },
  { id: 'keepw', need: ['cosy', 'thermos'], n: 'Hydrated', d: 'Boba heals 50% more, and its warmth lasts almost twice as long.' },
  { id: 'immov', need: ['weight', 'quilt'], n: 'Immovable', d: 'Kronii’s blanket protects you while you’re moving too.' },
  { id: 'asnew', need: ['chipped', 'gluest'], n: 'Good Cecilia', d: 'Evil Cecilia no longer lowers your max health.' },
  { id: 'bonfire', need: ['bellows', 'match'], n: 'Bonfire', d: 'When you beat a burning foe, everyone nearby catches fire too.' },
  { id: 'coldc', need: ['peas', 'pack'], n: 'Cold Chain', d: 'Frozen foes shatter over a much wider area.' },
  { id: 'crumpet', need: ['butterp', 'marma'], n: 'Drive-by Roomba', d: 'Your slides hit 60% harder.' },
  { id: 'roller', need: ['penny', 'die'], n: 'High Roller', d: 'Your critical hits deal 90% more damage instead of 40%.' },
  { id: 'clean', need: ['dustpan', 'duster'], n: 'Clean Sweep', d: 'You finish off foes who have less than 30% of their health left, instead of 15%.' },
  { id: 'cuppa', need: ['teabag', 'gauge'], n: 'Encore', d: 'Your special is 60% stronger if you use it with full energy.' },
  { id: 'stream', need: ['ribn', 'kite'], n: 'Long Arms', d: 'Your swings reach 45% further instead of 30%, and you deal 15% more damage.' },
  { id: 'kettleb', need: ['sprink', 'h:spoon'], n: 'Splash Zone', d: 'Shark Geyser sprays more water, and the water burns foes.' }
];
/* four curios of one family change what you are */
const FAMILY = {
  toy: { n: 'Merch Box', d: 'Your shots are bigger and hit 60% harder, and everyone who follows you hits 40% harder.', c: '#ff8263' },
  storm: { n: 'Lightning Storm', d: 'Lightning strikes one of your foes every second or so and jumps to the others.', c: '#8fd6ee' },
  sweet: { n: 'Sugar High', d: 'You swing 25% faster and move 15% faster, and foes sometimes drop sweets that give you energy.', c: '#ffa2c0' },
  sew: { n: 'Costume Repairs', d: 'You gain 15% guard, and half of any damage you take is healed back over 6 seconds.', c: '#cdbcf5' },
  fire: { n: 'Stage Lights', d: 'Four flames circle around you and burn whatever they touch.', c: '#ffb43f' },
  party: { n: 'Life of the Party', d: 'Every room starts with a huge blast, and every foe you beat explodes.', c: '#ffdc7e' }
};

let C = {}, X = {}, bolts = [], traps = [];
const curTags = () => { const n = {}; for (const id of p.cur) { const o = CUR_BY[id]; if (o) n[o.t] = (n[o.t] || 0) + 1 } return n };
function curioCalc(s) {
  C = {}; for (const id of p.cur) C[id] = 1; X = {};
  const hold = q => q[1] !== ':' ? C[q] : q[0] === 'g' ? uniq(q.slice(2)) : q[0] === 'p' ? pk(q.slice(2)) : p.tool === q.slice(2);
  for (const c of COMBOS) if (c.need.every(hold)) { X[c.id] = 1; if (!p.combos[c.id]) { p.combos[c.id] = 1; const isNew = !META.combos[c.id]; META.combos[c.id] = 1; say(`${isNew ? 'New combo' : 'Combo'}: ${c.n}! ${c.d}`, 4.5); as('combo').tune(659, 880, 1109, 1319); deed('combo') } }
  const n = curTags(); for (const k in FAMILY) if (n[k] >= 4) { X[k] = 1; if (!p.combos[k]) { p.combos[k] = 1; META.combos[k] = 1; say(`You’ve transformed: ${FAMILY[k].n}! ${FAMILY[k].d}`, 5); as('family').tune(523, 659, 784, 1047, 1319, 1568); if (p.x) puff(p.x, p.y, FAMILY[k].c, 40, 300, 8) } }
  s.friend += p.lv * .02; if (X.toy) s.friend += .4; s.friend += gearFriend(); if (X.orch) s.haste += 10;
  if (C.ribn) s.reach *= X.stream ? 1.45 : 1.3; if (C.penny) { s.crit += 12; s.critx += X.roller ? .9 : .4 } if (C.butterp) s.dashes++; if (C.marma) { s.trail += 1.5; if (X.crumpet) s.slide += .6 } if (C.teabag) s.boil *= 1.35; if (C.gauge) s.steam *= 1.6; if (C.thermos) s.tea += 2;
  if (C.weight) { s.hp = Math.round(s.hp * 1.3); s.dmg += s.hp / 24 } if (C.chipped) { if (!X.asnew) s.hp = Math.round(s.hp * .75) } if (X.sew) s.guard = Math.min(70, s.guard + 15);
  const m = C.mirrorc ? 2 : 1, m2 = NS.kSchool ? (m + 1) / m : 1; s.bees = (s.bees + (C.beejar ? 3 : 0) + (X.keeper ? 3 : 0)) * m; s.leaves *= m; s.pals = CURIOS.filter(o => o.pal && C[o.id]).flatMap(o => Array(m * (X.march && o.id === 'soldier' ? 3 : 1)).fill(o.id)); for (let i = 0; i < nodeSum('fish'); i++) s.pals.push('fish'); if (NS.kSchool) { /* with the mirror as well, three of each rather than four */ s.bees *= m2; s.leaves *= m2; const all = s.pals, seen = {}; s.pals = m === 1 ? all.flatMap(k => [k, k]) : all.flatMap(k => k !== 'fish' && (seen[k] = (seen[k] || 0) + 1) % 2 ? [k, k] : k === 'fish' ? [k, k] : [k]) } s.rate = 1 + (C.brace ? .25 : 0) + nodeSum('palRate') / 100;
  if (X.sweet) { s.haste += 25; s.spd += 15 } if (p.die === 'haste') s.haste += 40; if (p.die === 'spd') s.spd += 40; if (p.die === 'crit') s.crit += 30; if (p.die === 'guard') s.guard = Math.min(72, s.guard + 30); curioFx(s);
  /* after the first four, each follower adds about half as much */ const crew = s.bees + s.leaves / 2 + s.pals.length; if (crew > 4) s.friend *= (4 + (crew - 4) * .5) / crew;
  if (C.lantern && !s.heat) s.heat = 1; if (C.tray || C.pack) s.chill = 1; if (X.racer) { s.dashT *= 1.25; s.slide += .7 }
}
/* curios grow with you, so one found early still matters at the end */
const curK = () => (.9 + p.lv * .006) * (1 + pan('polish') * .08);

const finishes = o => COMBOS.some(c => !X[c.id] && c.need.includes(o.id) && c.need.every(q => q === o.id || (q[1] !== ':' ? C[q] : q[0] === 'g' ? uniq(q.slice(2)) : q[0] === 'p' ? pk(q.slice(2)) : p.tool === q.slice(2))));
function rollCurio(min = 0, not = []) {
  const x = Math.random() - S.luck * .04, d = Math.min(20, depth()), r = Math.max(min, x < .07 + d * .005 ? 2 : x < .42 + d * .01 ? 1 : 0), ok = o => openCur(o.id) && !p.cur.includes(o.id) && !not.includes(o.id);
  let pool = CURIOS.filter(o => o.r === r && ok(o) && !p.seenC.includes(o.id)); if (!pool.length) pool = CURIOS.filter(o => ok(o) && !p.seenC.includes(o.id)); if (!pool.length) pool = CURIOS.filter(ok); if (!pool.length) return null;
  const ws = pool.map(o => (finishes(o) ? 1.2 : 1) * (o.pal || o.id === 'beejar' ? .7 : 1)); let k = Math.random() * ws.reduce((a, b) => a + b, 0), i = 0; while ((k -= ws[i]) > 0 && i < pool.length - 1) i++; const o = pool[i]; p.seenC.push(o.id); return o.id;
}
/* ---------- fixed places for rewards ----------
   What a room gives you always appears in the same rows right in front of the portals: row 0 is level with the middle of the room, row 1 is below it and row -1 above it.
   What comes out of a chest, a statue or the fountain always appears right below it. The room keeps those places free when it's built (see freeOf and roomySpot).
   offerCurio, offerGear, dropCurio and drop take one of these functions instead of a position. Anything else looks for an open spot near where it was dropped. */
const ROW_GAP = 116, ROW_H = 140, tellSpot = (x, y, n) => typeof x === 'function' ? x(n) : laySpot(n, x, y);
/* moves everything out of the way of a row of items that's about to appear */
const clearRow = (x, y, n) => { const half = (n - 1) * ROW_GAP / 2 + 34, inRow = (o, r) => Math.abs(o.x - x) < half + r && o.y - y > -44 - r && o.y - y < 40 + r; const was = rocks.length; rocks = rocks.filter(o => { if (!inRow(o, o.r * .8)) return true; puff(o.x, o.y, '#fff6e4', 6, 120); return false }); if (rocks.length < was) tidyRocks(); for (const o of pots) if (!o.gone && !o.ball && inRow(o, 16)) { o.gone = true; puff(o.x, o.y, '#fff6e4', 5, 100) } return { x, y } };
const byPortal = row => n => clearRow(mapW - 230 - (n - 1) * ROW_GAP / 2, mapH / 2 + row * ROW_H, n);
const under = o => n => clearRow(o.x, o.y + (o === chest ? 66 : 112), n);
/* the round arena has no portals, so its rewards appear around the middle */
const inArena = n => { const rows = [130, -120, 250, -240], y = rows.find(v => !drops.some(d => (d.cur || d.item) && !d.got && Math.abs(d.y - mapH / 2 - v) < 90 && Math.abs(d.x - mapW / 2) < 420)); if (y === undefined) return laySpot(n, mapW / 2, mapH / 2); return clearRow(mapW / 2, mapH / 2 + y, n) };
/* true when something with this radius would be in a place that's kept free */
function freeOf(x, y, r = 0) {
  if (p.mode === 'main' && !p.side || stage.type === 'boss') { const up = stage.type === 'boss' ? 1 : 0, wide = stage.type === 'boss' ? 400 : 290; if (x > mapW - 230 - wide - r && y > mapH / 2 - 60 - up * ROW_H - r && y < mapH / 2 + 56 + ROW_H + r) return false }
  return [[chest, 64, 118], [poi, 176, 164]].every(([o, w, h]) => !o || Math.abs(o.x - x) > w + r || y < o.y - 46 - r || y > o.y + h + r)
}
/* a place for a chest, a statue or a fountain, with enough room below it for what it gives you */
function roomySpot(w, h, from) {
  let best = null; for (let i = 0; i < 240; i++) {
    const x = rnd(w + 40, mapW - w - 130), y = rnd(120, mapH - h - 60); best ??= { x, y }; if (Math.hypot(x - p.x, y - p.y) < from) continue; let ok = true; for (let dx = -w; dx <= w && ok; dx += w / 2) for (let dy = -30; dy <= h && ok; dy += 40) ok = freeOf(x + dx, y + dy, 8); if (!ok) continue; best = { x, y };
    if (rocks.every(o => Math.abs(o.x - x) > w + o.r * .8 || o.y < y - 40 - o.r || o.y > y + h + o.r) && (i > 150 || !tucked(x, y + h - 30))) return best
  }
  /* there's no gap that's big enough, so some of the furniture goes */
  rocks = rocks.filter(o => Math.abs(o.x - best.x) > w + o.r * .8 || o.y < best.y - 40 - o.r || o.y > best.y + h + o.r); tidyRocks(); return best
}
/* finds room for a row of items: clear of other items, the chest, the stall, bushes and gates */
function laySpot(n, x, y) {
  const half = (n - 1) * 58, taken = [...drops.filter(d => (d.cur || d.item) && !d.got), ...[chest, poi].filter(Boolean)], ok = (X0, Y0) => X0 - half > 60 && X0 + half < mapW - 60 && Y0 > 100 && Y0 < mapH - 90 && [X0 - half, X0, X0 + half].every(v => freeOf(v, Y0, 30)) && !taken.some(d => Math.abs(d.y - Y0) < 112 && Math.abs(d.x - X0) < half + 112) && !gates.some(q => Math.abs(q.y - Y0) < 100 && Math.abs(q.x - X0) < half + 110) && !rocks.some(k => Math.abs(k.y - Y0) < k.r + 26 && Math.abs(k.x - X0) < half + k.r + 26);
  x = clamp(x, 70 + half, mapW - (stage.type === 'boss' || stage.done ? 190 : 70) - half); y = clamp(y, 110, mapH - 100);
  for (const strict of [1, 0]) for (let R = 0; R < 900; R += 45) for (let i = 0; i < (R ? 14 : 1); i++) { const a = i / 14 * TAU + R, X0 = x + Math.cos(a) * R, Y0 = y + Math.sin(a) * R * .8; if (ok(X0, Y0) && (!strict || X0 + half < mapW - 180)) return { x: X0, y: Y0 } }
  return { x, y };
}
/* 35 curios is the most anyone can carry; after that they turn into coins */
const full35 = () => p.cur.length >= CUR_CAP, cashCurio = (x, y, r = 0) => { if (typeof x === 'function') ({ x, y } = p); spill(x, y, 6 + r * 4); if (!p.capSaid) { p.capSaid = 1; say('You can’t carry any more curios, so you’ll find coins instead.', 2.6) } };
const dropCurio = (x, y, min = 0) => { if (full35()) return cashCurio(x, y, min); const id = rollCurio(min); if (id) drops.push({ ...tellSpot(x, y, 1), cur: id, t: 0 }) };
function offerCurio(x, y, n, min = 0) { if (full35()) return cashCurio(x, y, min + 1); if (C.wish) n++; const set = {}, got = []; ({ x, y } = tellSpot(x, y, n)); for (let i = 0; i < n; i++) { const id = rollCurio(min, got); if (!id) continue; got.push(id); drops.push({ x: x + (i - (n - 1) / 2) * 116, y, cur: id, set, min, t: 0 }) } }
function gainCurio(id) { if (!id || p.cur.includes(id)) return; if (full35()) return cashCurio(p.x, p.y, CUR_BY[id].r); p.cur.push(id); META.cur[id] = 1; if (id === 'jaw') p.jaw = 0; if (id === 'seedl') p.grow = 0; if (id === 'die') rollDie(); recalc(); curioRow() }
function takeCurio(d) { if (!d || d.got) return; d.got = true; if (d.set) for (const q of drops) if (q.set === d.set) q.got = true; const o = CUR_BY[d.cur]; num(p.x, p.y, o.n, RARE[o.r][1], 1); as('curio').tune(587, 740, 880); puff(d.x, d.y, RARE[o.r][1], 14); gainCurio(d.cur); nearItem = null; drops = drops.filter(q => !q.got) }
const rollDie = () => { const o = ['dmg', 'haste', 'spd', 'crit', 'guard'].filter(k => k !== p.die); p.die = pick(o); say({ dmg: 'You deal 40% more damage in this room.', haste: 'You swing 40% faster in this room.', spd: 'You move 40% faster in this room.', crit: 'Your critical chance is 30% higher in this room.', guard: 'You have 30% more guard in this room.' }[p.die], 1.8) };

/* ---------- shots: one door in, one set of rules ---------- */
const SHOT_CAP = 46;
function myShot(s) {
  s.mine = true; s.hit ??= new Set(); s.gen ??= 0; s.r ??= 8; s.t ??= .8;
  if (!s.kid || s.fresh) { const v = (C.spring ? 1.3 : 1) * (C.balloon ? .8 : 1); s.vx *= v; s.vy *= v; if (C.balloon) { s.r *= 1.6; s.t *= 1.2 } /* past double damage, more bonuses only count for a third */ const up = S.shot + (C.balloon ? .45 : 0) + (C.spring ? .3 : 0) + (C.needle ? .2 : 0) + (X.coil ? .3 : 0) + (X.toy ? .6 : 0) + (uniq('twinsl') ? .3 : 0); s.m *= 1 + (up > 1 ? 1 + (up - 1) / 3 : up); if (X.toy) s.r *= 1.35; if (C.kaleido && (p.kal = (p.kal || 0) + 1) % 4 === 0) { s.m *= X.rainbow ? 2.2 : 1.75; s.r *= 1.7; s.pierce = 1 } }
  /* a full screen folds new shots into old ones: the damage stays, the clutter doesn't */
  const mine = shots.filter(q => q.mine && q.m); if (mine.length >= SHOT_CAP) { /* a piece of a split shot only ever joins another piece: if it joined a whole one, that would split again and the damage would grow forever */ const q = pick(mine.filter(q => (q.gen || 0) >= s.gen && !!q.kid === !!s.kid)); if (!q) return; q.m += s.m; q.r = Math.min(26, q.r + .8); q.t = Math.max(q.t, .35); return }
  if (C.magnet) s.seek = Math.max(s.seek || 0, X.coil ? 9 : 4.5); if (C.needle) s.pierce = 1; if (C.rubber && s.bounce === undefined) s.bounce = 2; if (C.yoyo && s.back === undefined) s.back = X.loop ? 2 : 1; shots.push(s);
}
const shotAt = (x, y, a, v, o) => myShot({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 8, t: .85, src: 'toss', ...o });
/* a beam of light: everything in the line is hit at once, and nothing is left on the screen */
function ray(x, y, a, len, m, o = {}) { bolts.push({ x, y, x2: x + Math.cos(a) * len, y2: y + Math.sin(a) * len, t: .18, sun: 1, thin: 1 }); for (const f of foes) { if (f.dead) continue; const dx = f.x - x, dy = f.y - y, u = clamp(dx * Math.cos(a) + dy * Math.sin(a), 0, len); if (Math.hypot(dx - Math.cos(a) * u, dy - Math.sin(a) * u) < f.r + 9) hurt(f, m, { src: 'pop', quiet: 1, ...o }) } }
function shotStatus(f, k = 1) { if (C.match) addScald(f, .5 * k); if (C.tray) addChill(f, 1); if (C.syrup) f.slow = Math.max(f.slow, 1.4) }
function pop(x, y, R, m, o = {}) {
  R *= (X.firework ? 1.55 : 1) * (X.waterb ? 1.3 : 1); ring(x, y, R, X.firework ? '#ffb43f' : X.snowball ? '#c9f2ff' : '#ffdc7e'); if (fx.length < 200) puff(x, y, pick(['#ff8263', '#ffdc7e', '#a9e6cd', '#ffa2c0']), 7, 190, 5); as('pop').snd(700 + rnd(0, 300), .06, 'square', .03, 240);
  for (const f of around(x, y, R)) { hurt(f, m, { src: 'pop', ang: Math.atan2(f.y - y, f.x - x), kb: 110, quiet: 1, ...o }); if (X.firework) addScald(f, .4); if (X.snowball) addChill(f, 1) } if (X.waterb && clouds.length < 40) clouds.push({ x, y, r: 40, t: 2, m: 2, tick: 0, k: .3, look: 'puddle', slow: 1 }); if (X.thunder) zap(x, y, 1, 2);
}
function zap(x, y, m, n = 2, not) {
  if (C.battery) n += 2; const seen = new Set(not ? [not] : []); let cx = x, cy = y;
  for (let i = 0; i < n; i++) { let b = null, bd = 210; for (const f of foes) { if (f.dead || seen.has(f) || f.kind === 'dummy' && n > 9) continue; const d = Math.hypot(f.x - cx, f.y - cy); if (d < bd) { bd = d; b = f } } if (!b) break; seen.add(b); if (bolts.length < 60) bolts.push({ x: cx, y: cy, x2: b.x, y2: b.y, t: .16 }); cx = b.x; cy = b.y; hurt(b, m, { src: 'zap', quiet: 1 }); if (C.battery) p.steam = Math.min(100, p.steam + 1.5) } if (seen.size) as('zap').snd(1500, .06, 'sawtooth', .025, 300);
}
const bubbleShot = (x, y) => { for (let i = 0; i < (X.bath ? 3 : 1); i++) { const f = near(420, { x, y }), a = f ? Math.atan2(f.y - y, f.x - x) + rnd(-.5, .5) : rnd(0, TAU); shotAt(x, y, a, rnd(70, 120), { r: 14, t: 3.6, m: 1.8, seek: 1.4, dart: '#bfe9f7', bub: 1 }) } };
/* called when a shot of yours lands on a foe; returns true if the shot should carry on */
function shotLands(s, f) {
  shotStatus(f); const dead = f.dead; if (s.boomR) { s.done = 1; bombLands(s, f) } if (s.bat) batBite(); if (s.shell) { pop(s.x, s.y, 120, s.m); bump(4) } if (C.candy || s.bub) pop(s.x, s.y, s.bub ? 50 : 58, s.m * .35); if (C.tape && !s.stuck) { const m = s.m * .4; after(1, () => { if (!f.dead && live()) { hurt(f, m, { src: 'pop', quiet: 1 }); puff(f.x, f.y, '#ffe9a8', 4) } }) }
  if (C.snips && s.gen < 1) for (const o of [-.6, .6]) { const a = Math.atan2(s.vy, s.vx) + o, v = Math.hypot(s.vx, s.vy); myShot({ ...s, vx: Math.cos(a) * v, vy: Math.sin(a) * v, m: s.m * .45, r: Math.max(6, s.r * .8), t: .5, gen: s.gen + 1, kid: 1, hit: new Set([f]), same: new Map(s.same) }) }
  if (s.up) s.m *= 1 + s.up; if (s.pierce) return true; if (s.thru > 0) { s.thru--; return true } if (s.bounce > 0) { s.bounce--; let b = null, bd = 300; for (const q of foes) if (!q.dead && !s.hit.has(q)) { const d = dist(q, s); if (d < bd) { bd = d; b = q } } if (b) { const a = Math.atan2(b.y - s.y, b.x - s.x), v = Math.hypot(s.vx, s.vy); s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v; s.t = Math.max(s.t, .5); if (X.confetti && s.gen < 2) { s.gen++; shotAt(s.x, s.y, a + .8, v, { ...s, vx: Math.cos(a + .8) * v, vy: Math.sin(a + .8) * v, m: s.m * .8, kid: 1, hit: new Set(s.hit), same: new Map(s.same) }) } return true } } return false;
}
function shotWalls(s) { /* returns true if it bounced */
  if (!(s.bounce > 0)) return false; let b = false; if (s.x < 20 || s.x > mapW - 20) { s.vx *= -1; b = true } if (s.y < 34 || s.y > mapH - 20) { s.vy *= -1; b = true } if (b) { if (s.up) s.m *= 1 + s.up; s.x = clamp(s.x, 21, mapW - 21); s.y = clamp(s.y, 35, mapH - 21); s.bounce--; s.t = Math.max(s.t, .45); s.hit.clear(); if (X.confetti && s.gen < 2) { s.gen++; const a = Math.atan2(s.vy, s.vx) + .5, v = Math.hypot(s.vx, s.vy); myShot({ ...s, vx: Math.cos(a) * v, vy: Math.sin(a) * v, m: s.m * .8, kid: 1, hit: new Set(), same: new Map(s.same) }) } } return b;
}

/* ---------- moments ---------- */
function onHit(f, d, crit, o) { /* swings, peas and specials */
  if (f.dead) return; p.hits = (p.hits || 0) + 1; if (!((clearAt.zap || 0) > T) && ((C.sock && Math.random() < .25) || (C.battery && Math.random() < .1)) && (clearAt.zap = T + .35)) zap(f.x, f.y, .9, 2, f); if (p.shock) { p.shock = false; ring(p.x, p.y, 120, '#ffe27a'); zap(p.x, p.y, 2.5, 6) }
  if (C.trumpet && p.hits % (X.orch ? 5 : 10) === 0) { const R = X.choirb ? 200 : 145; ring(p.x, p.y, R, '#ffd257'); bump(4); as('trombone').snd(392, .2, 'square', .05, 588); for (const q of around(p.x, p.y, R)) { hurt(q, 2, { src: 'pop', kb: 320 }); if (X.choirb) stun(q, .7) } }
  if (crit) {
    if (C.prism && !((p.rayT || 0) > T)) { p.rayT = T + .22; const a = Math.atan2(f.y - p.y, f.x - p.x); for (const b of X.rainbow ? [-.35, 0, .35] : [0]) ray(p.x, p.y - 6, a + b, 520, 1.1) }
    if (C.gluest) { const q = foes.filter(e => !e.dead && e !== f && dist(e, f) < 200).sort((a, b) => dist(a, f) - dist(b, f)).slice(0, X.tangle ? 5 : 2); if (q.length) { const st = { t: T + 4, all: [f, ...q] }; for (const e of st.all) e.stitch = st } }
  }
}
function onSwing(a, heavy) {
  if (C.pepper) { const n = X.sneeze ? 3 : 1; for (let i = 0; i < n; i++) shotAt(p.x, p.y, a + (i - (n - 1) / 2) * .28, 520, { m: X.season ? 1.2 : .6, r: 7, t: .55, dart: '#b8a08c', pep: 1 }) } if (C.picks && heavy) for (const o of [-.18, 0, .18]) shotAt(p.x, p.y, a + o, 640, { m: 1.1, r: 6, t: .6, dart: '#f0d3a8' }); if (C.chili && p.hp < S.hp * .5) shotAt(p.x, p.y, a, 420, { m: 1.5, r: 13, t: .7, dart: '#ffc46b', hotS: 1 });
}
/* what a third swing adds when it lands: the things you put on shots go on here too */
function onHeavy(f, first) { shotStatus(f, 1.6); if (C.gong) stun(f, X.orch ? .9 : .55); if (first && C.candy) pop(f.x, f.y, 70, .9) }
function onSlide() { const a = Math.atan2(p.dy, p.dx); if (C.sling) shotAt(p.x, p.y, a, 600, { m: 2.4, r: 12, t: .8, dart: '#b9c6d3' }); if (C.soap) for (const t of [.05, .15]) after(t, () => bubbleShot(p.x, p.y)) }
const onSlideEnd = () => { if (C.skate) p.zip = Math.max(p.zip, 1.1); if (C.ride) grace(.32); if (X.carpet) p.shock = true };
function onSpecial() {
  /* free specials can go off several times a second, but these only come along once a second */ const again = (clearAt.extra || 0) > T; if (!again) clearAt.extra = T + 1;
  if (C.sprink && !again) { const n = X.kettleb ? 10 : 6; for (let i = 0; i < n; i++) shotAt(p.x, p.y, i / n * TAU, 430, { m: 1.3, r: 10, dart: '#8fd6ee', hotS: X.kettleb, kid: 1, fresh: 1 }) } if (C.boomer && !again) { aimNow(aimMouse); shotAt(p.x, p.y, Math.atan2(aim.y, aim.x), 520, { m: 3.4, r: 18, t: .6, pierce: 1, back: 1, boom: 1, dart: '#c98a4c' }) } if (C.trap && !again && traps.length < 6) traps.push({ x: p.x, y: p.y, t: 20 }); if (X.shaken) for (const f of around(p.x, p.y, 170)) addChill(f, 99);
}
function onKill(f) {
  if (C.popper && (!f.called || Math.random() < .5)) pop(f.x, f.y, 95, 1.1); if (X.party) pop(f.x, f.y, 120, 1.6); if (X.seeds) shotAt(f.x, f.y, rnd(0, TAU), 260, { m: 1.4, r: 7, t: 1.6, seek: 6, dart: '#fff6e4' }); if (C.stopw) { p.rush2 = Math.min(6, (p.rush2 || 0) + 1); p.rush2T = 4 } if (X.charged) zap(f.x, f.y, 1.4, 1, f); if (X.pinata && f.elite) { spill(f.x, f.y, 10); pop(f.x, f.y, 190, 3) } if (X.sweet && Math.random() < .2) drops.push({ x: f.x, y: f.y, sweet: 1, t: 0 });
  if (C.peas && f.ice > 0) { const R = X.coldc ? 210 : 125; ring(f.x, f.y, R, '#c9f2ff'); as('freeze').snd(1200, .12, 'triangle', .05, 500); for (const q of around(f.x, f.y, R)) if (q !== f) { hurt(q, 2.2, { src: 'pop', quiet: 1, kb: 120 }); addChill(q, 2) } } if (X.bonfire && f.sc > 0) for (const q of around(f.x, f.y, 150)) if (q !== f) addScald(q, 1.2);
}
function onHurt(d) {
  if (C.dande) for (let i = 0; i < 5; i++) shotAt(p.x, p.y, i / 5 * TAU, 300, { m: 2, r: 8, t: 1.6, seek: 6, dart: '#fff6e4', kid: 1, fresh: 1 }); if (C.piggy && p.coins >= 3) { p.coins -= 3; ring(p.x, p.y, 170, '#ffa2c0'); bump(9); as('piggy').snd(90, .4, 'sawtooth', .1, 40); for (const f of around(p.x, p.y, 170)) hurt(f, 5, { src: 'pop', kb: 420 }); if (X.jackpot) spill(p.x, p.y, 5) } if (X.sew) { p.sewn = (p.sewn || 0) + d / 2; p.sewT = 6 }
  if (C.sand && !p.sandy && p.hp < S.hp * .35 && p.hp > 0) { p.sandy = true; p.slowmo = 5; ring(p.x, p.y, 420, '#ffd257'); say('Everything around you slows down!', 1.4) }
}
function onStageStart() {
  p.sandy = false; p.slowmo = 0; traps = []; bolts = []; p.umb = 0; p.cuck = 5; if (C.die) { rollDie(); recalc() } if (X.party) after(.8, () => pop(p.x, p.y, 420, 4)); if (pan('spare') && stage.type === 'boss') p.lid = true; if (pan('ready') && stage.type === 'boss') p.steam = 100;
}
const newLevel = () => { levelGift(); newLevelMore() };
function onStageClear() {
  if (C.jaw) p.jaw++; if (C.sponge) p.cream = Math.max(p.cream, 0) + S.hp * .14; if (C.crane) drops.push({ x: p.x + 40, y: p.y - 30, heal: 1, t: 0 }); if (C.stampc && ++p.stamps % 8 === 0) { dropCurio(p.x - 80, p.y, 0); say('Your stamp card is full, so here’s a free curio!', 1.6) }
  if (C.seedl && ++p.grow >= 7) { p.cur = p.cur.filter(q => q !== 'seedl'); const a = rollCurio(1), b = rollCurio(1, [a]); gainCurio(a); gainCurio(b); say(`Your seedling grew into ${[a, b].filter(Boolean).map(q => CUR_BY[q].n).join(' and ')}!`, 3) }
  trickOrTreat();
}
function beatRival(f) { const r = pick(['coins', 'tea', 'cookie', 'charge']); ring(f.x, f.y, 80, '#ffdc7e'); as('gear').tune(784, 988, 1175); if (r === 'coins') spill(f.x, f.y, 10 + stage.lv * 3); else if (r === 'tea') { moreTea(1); num(p.x, p.y, '+1 boba', '#ffcf9d', 1) } else if (r === 'cookie') for (let i = 0; i < 2; i++) drops.push({ x: f.x + i * 30, y: f.y, heal: 1, t: 0 }); else { p.steam = 100; num(p.x, p.y, 'Full energy', '#c9f2ff', 1) } }

/* ---------- every frame ---------- */
function curioTick(dt) {
  for (const b of bolts) b.t -= dt; bolts = bolts.filter(b => b.t > 0); p.boost = Math.max(0, (p.boost || 0) - dt); if (p.slowmo > 0) p.slowmo -= dt; if (p.rush2 && (p.rush2T -= dt) <= 0) p.rush2 = 0; if (p.sewn > 0) { const h = Math.min(p.sewn, p.sewn / Math.max(.4, p.sewT) * dt); p.sewT -= dt; p.sewn -= h; p.hp = Math.min(S.hp, p.hp + h) } p.umb = Math.max(0, (p.umb || 0) - dt);
  const busy = foes.length && (mode === 'play' || near(330));
  if (C.cuckoo && busy && (p.cuck = (p.cuck ?? 5) - dt) <= 0) { p.cuck = X.overw ? 5 : 10; ring(p.x, p.y, 250, '#ffd257'); bump(5); for (const f of around(p.x, p.y, 250)) hurt(f, 4, { src: 'pop', kb: 260 }); as('alarm').tune(784, 622); if (X.brunch) p.boost = 4 }
  if (C.wand && busy && (p.wandT = (p.wandT || 2) - dt) <= 0) { p.wandT = 2; bubbleShot(p.x, p.y - 10) } if (X.storm && busy && (p.stormT = (p.stormT || 2) - dt) <= 0) { p.stormT = 1.3; const f = pick(foes.filter(q => !q.dead && dist(q, p) < 520)); if (f) { bolts.push({ x: f.x + rnd(-40, 40), y: f.y - 420, x2: f.x, y2: f.y, t: .22, big: 1 }); hurt(f, 3.4, { src: 'zap' }); zap(f.x, f.y, 1.2, 2, f); bump(3) } }
  if (X.sunbeam && busy && (p.sunT = (p.sunT || 3) - dt) <= 0) { p.sunT = 3; const f = foes.filter(q => !q.dead && dist(q, p) < 620).sort((a, b) => dist(b, p) - dist(a, p))[0]; if (f) { bolts.push({ x: p.x, y: p.y - 10, x2: f.x, y2: f.y, t: .3, sun: 1 }); hurt(f, 4, { src: 'pop', scald: 2 }) } }
  if ((C.lantern || C.pack || pk('front')) && (p.auraT = (p.auraT || 0) - dt) <= 0) { p.auraT = .7; const R = X.flame ? 260 : 150; for (const f of foes) if (!f.dead && f.kind !== 'dummy') { const d = dist(f, p) - f.r; if (C.lantern && d < R) addScald(f, X.flame ? .8 : .38); if ((C.pack || pk('front')) && d < 150) addChill(f, (C.pack ? 1 : 0) + pk('front') * .8) } }
  if (X.fire) { p.pilot = (p.pilot || 0) + dt * 3.2; for (let i = 0; i < 4; i++) { const a = p.pilot + i * TAU / 4, q = { x: p.x + Math.cos(a) * 92, y: p.y + Math.sin(a) * 80 }; for (const f of foes) if (!f.dead && (f.pilCd || 0) < T && dist(f, q) < f.r + 15) { f.pilCd = T + .4; hurt(f, 1, { src: 'pop', quiet: 1, scald: .6 }) } } }
  for (const q of traps) { q.t -= dt; const f = foes.find(e => !e.dead && dist(e, q) < e.r + 18); if (f) { q.t = 0; hurt(f, 6, { src: 'pop' }); stun(f, 1.5); as('trap').snd(300, .1, 'square', .08, 90); puff(q.x, q.y, '#d9b08a', 10); shotStatus(f, 2); if (C.candy) pop(q.x, q.y, 80, 1) } } traps = traps.filter(q => q.t > 0);
  p.still = p.walk || p.dash > 0 ? 0 : (p.still || 0) + dt;
  if (C.spinp) { p.plA = (p.plA || 0) + dt * 3; const n = X.juggle ? 3 : 1; for (let i = 0; i < n; i++) { const q = plateAt(i, n); for (const f of foes) if (!f.dead && (f.plCd || 0) < T && dist(f, q) < f.r + 20) { f.plCd = T + .5; hurt(f, 1.1, { src: 'pop', quiet: 1, kb: 90 }) } const rest = clearAt.plate ??= []; if (!(rest[i] > T)) for (const s of shots) if (!s.mine && dist(s, q) < s.r + 20) { s.t = 0; puff(s.x, s.y, '#f3f7fb', 3); rest[i] = T + 1; break } } }
  palsTick(dt);
}
const plateAt = (i, n) => ({ x: p.x + Math.cos(p.plA + i * TAU / n) * 76, y: p.y - 4 + Math.sin(p.plA + i * TAU / n) * 64 });
function palsTick(dt) {
  if (p.pals.length !== S.pals.length || p.pals.some((q, i) => q.k !== S.pals[i])) p.pals = S.pals.map((k, i) => p.pals.find(q => q.k === k && !q.used && (q.used = 1)) || { k, x: p.x - 40, y: p.y + 20, cd: rnd(.3, 1.2) }); for (const q of p.pals) q.used = 0;
  p.pals.forEach((q, i) => {
    q.cd -= dt * S.rate; const n = p.pals.length, a = T * .7 + i * TAU / n; let tx = p.x + Math.cos(a) * 62, ty = p.y + Math.sin(a) * 44 - 4, v = 3.4; const f = near(q.k === 'cloud' ? 560 : 400, q);
    if (q.k === 'cloud' && f) { tx = f.x; ty = f.y - 6; v = 1.8 * S.rate } if (q.k === 'soldier' && f) { const b = Math.atan2(q.y - f.y, q.x - f.x); tx = f.x + Math.cos(b) * (f.r + 16); ty = f.y + Math.sin(b) * (f.r + 16); v = 3 * S.rate } if (q.k === 'crane') { const d = drops.find(e => e.coin && e.t > .3); if (d) { tx = d.x; ty = d.y; v = 6; if (Math.hypot(d.x - q.x, d.y - q.y) < 34) d.pull = true } }
    q.f = tx > q.x ? 1 : -1; q.x += (tx - q.x) * Math.min(1, v * dt); q.y += (ty - q.y) * Math.min(1, v * dt);
    if (q.k === 'duck' && f && q.cd <= 0) { q.cd = 1.1; const b = Math.atan2(f.y - q.y, f.x - q.x); shotAt(q.x, q.y - 6, b, 480, { m: 1.1 * S.friend, src: 'friend', r: 9, dart: '#ffe27a' }); if (X.tub && Math.random() < .5) bubbleShot(q.x, q.y); q.f = f.x > q.x ? 1 : -1; as('friend').snd(620, .07, 'square', .025, 420) }
    if (q.k === 'fish' && f && q.cd <= 0) { q.cd = .9; const b = Math.atan2(f.y - q.y, f.x - q.x); shotAt(q.x, q.y, b, 460, { m: .6 * S.friend, r: 7, src: 'friend', dart: '#7d69a8' }); as('friend').snd(760, .05, 'triangle', .02, 500) }
    if (q.k === 'soldier' && f && q.cd <= 0 && Math.hypot(f.x - q.x, f.y - q.y) < f.r + 34) { q.cd = .8; q.poke = .16; q.f = f.x > q.x ? 1 : -1; hurt(f, 1.15 * S.friend, { src: 'friend', kb: 130, ang: Math.atan2(f.y - q.y, f.x - q.x) }); as('friend').snd(500, .06, 'square', .03, 800) } q.poke = Math.max(0, (q.poke || 0) - dt);
    if (q.k === 'toaster' && f && q.cd <= 0) { q.cd = 2.6; for (let j = 0; j < (X.buttered ? 2 : 1); j++) { const x = f.x + (j ? rnd(-70, 70) : 0), y = f.y + (j ? rnd(-60, 60) : 0); toasts2.push({ x: q.x, y: q.y, x0: q.x, y0: q.y, x1: x, y1: y, t: 0 }) } as('friend').snd(520, .1, 'triangle', .06, 900) }
    if (q.k === 'cloud' && f && q.cd <= 0) { q.cd = .5; for (const e of around(q.x, q.y + 10, 58)) { hurt(e, .4 * S.friend, { src: 'friend', quiet: 1 }); e.slow = Math.max(e.slow, .6); shotStatus(e, .4); if (X.snowc) addChill(e, 1); if (X.stormc && Math.random() < .35) zap(q.x, q.y - 30, 1.1, 2) } }
  });
  for (const t of toasts2) { t.t += dt / .55; const u = Math.min(1, t.t); t.x = t.x0 + (t.x1 - t.x0) * u; t.y = t.y0 + (t.y1 - t.y0) * u; if (u >= 1) { t.done = true; const R = X.burnt ? 130 : 72; ring(t.x, t.y, R, '#ffb43f'); puff(t.x, t.y, '#d9a15e', 12, 220); as('pop').snd(140, .2, 'sawtooth', .05, 60); for (const f of around(t.x, t.y, R)) { hurt(f, 2.4 * S.friend, { src: 'friend', kb: 160, ang: Math.atan2(f.y - t.y, f.x - t.x) }); shotStatus(f); if (X.buttered) f.slow = Math.max(f.slow, 1.5) } if (X.burnt) clouds.push({ x: t.x, y: t.y, r: 70, t: 2.4, m: 2.4, tick: 0, k: 1 }); if (X.buttered) heal(1.5); if (X.baker) cushion(S.hp * .008); if (C.candy) pop(t.x, t.y, 60, .5) } } toasts2 = toasts2.filter(t => !t.done);
}
let toasts2 = [];

/* ---------- drawings ---------- */
const duckArt = () => { ell(-2, 6, 14, 9, '#ffd23f'); ell(7, -5, 8.5, 8, '#ffd23f'); poly('#ff8a3c', 'M14 -6 L23 -3 L14 0Z'); ell(9, -7, 1.7, 2.1, K); poly('#ffb92e', 'M-9 3 Q-2 -2 3 5 Q-3 11 -9 3Z'); poly('#ffd23f', 'M-14 5 L-20 -3 L-9 1Z') };
const toasterArt = k => { box('#c94f4f', -15, -6, 30, 20, 6); box('#e98a7a', -12, -3, 9, 12, 3); box('#3a2a33', -10, -8, 20, 3, 1); poly('#d9a15e', `M-7 ${-8 - k} L-7 ${-15 - k} Q0 ${-20 - k} 7 ${-15 - k} L7 ${-8 - k}Z`); line('#dfe8f2', 3, 15, -1, 19, -1); ell(5, 3, 1.8, 2.2, K); ell(11, 3, 1.8, 2.2, K) };
const cloudArt = c => { for (const [x, y, r] of [[-10, 0, 9], [0, -5, 11], [11, 0, 9], [0, 3, 11]]) ell(x, y, r, r * .85, '#f3f7fb'); ell(-3, 0, 1.8, 2.2, K); ell(5, 0, 1.8, 2.2, K); for (let i = 0; i < 3; i++) ell(-8 + i * 8, 13 + (T * 30 + i * 5) % 8, 1.6, 2.6, c) };
const craneArt = () => { poly('#fff6e4', 'M-3 6 L-20 -10 L4 -2Z'); poly('#e2e8ee', 'M-3 6 L14 -14 L6 4Z'); poly('#fff6e4', 'M4 5 L22 -5 L18 0 L6 9Z'); poly('#ffa2c0', 'M-3 6 L-16 10 L4 10Z') };
const trapArt = () => { box('#d9b08a', -17, -5, 34, 18, 2); stroke('#7d8794', 3, 'M-11 -2 h22 v11 h-22 Z'); poly('#ffd23f', 'M-5 6 L6 6 L6 0Z') };
const soldierArt = k => { line('#8a5a3c', 3, 6, 6, 18 + k, -2); poly('#dfe8f2', `M${17 + k} -5 L${25 + k} -5 L${19 + k} 1Z`); box('#3f6fa3', -6, 4, 5, 13, 2); box('#3f6fa3', 1, 4, 5, 13, 2); box('#e2483f', -8, -6, 16, 14, 3); line('#ffdc7e', 2, -7, -4, 7, 6); ell(0, -11, 6, 6, '#f0c09a'); box('#2b2230', -6, -24, 12, 11, 2); ell(2.6, -11, 1.2, 1.5, K) };
const PAL_ART = { fish: () => { g.translate(0, Math.sin(T * 5) * 3 - 8); fishArt() }, soldier: q => soldierArt(q.poke > 0 ? 9 : 0), duck: () => duckArt(), toaster: q => toasterArt(q.cd > 2.3 ? 8 : 0), cloud: () => { g.translate(0, -34); cloudArt(X.snowc ? '#fff' : X.stormc ? '#ffe27a' : '#8fd6ee') }, crane: () => { g.translate(0, Math.sin(T * 7) * 3); craneArt() } };
const curioArt = (id, s = 1) => { g.save(); g.scale(s, s); (CUR_BY[id] || Object.values(STARTERS).find(o => o.id === id)).a(); g.restore() };
function drawCurios() {
  for (const q of traps) { g.save(); g.translate(q.x, q.y); trapArt(); g.restore() } for (const q of p.pals) { shadow(q.x, q.y + 12, 14); g.save(); g.translate(q.x, q.y); g.scale((q.f || 1) * .92, .92); PAL_ART[q.k](q); g.restore() }
  if (C.spinp && p.plA) { const n = X.juggle ? 3 : 1; for (let i = 0; i < n; i++) { const q = plateAt(i, n); g.save(); g.translate(q.x, q.y); g.rotate(Math.sin(T * 9 + i) * .3); pic('q_spinp', 42, 21); g.restore() } }
  for (const t of toasts2) { const h = Math.sin(Math.min(1, t.t) * Math.PI) * 90; shadow(t.x, t.y, 9); g.save(); g.translate(t.x, t.y - h); g.rotate(t.t * 9); pic('toastp', 26, 13); g.restore() }
  if (X.fire) for (let i = 0; i < 4; i++) { const a = p.pilot + i * TAU / 4, x = p.x + Math.cos(a) * 92, y = p.y + Math.sin(a) * 80, u = Math.sin(T * 14 + i) * 3; pic('q_lantern', 30, y + 15 + u, { x }) }
  for (const b of bolts) { g.globalAlpha = Math.min(1, b.t * 8); if (b.sun) { const w = b.thin ? .55 : 1; g.globalAlpha *= .7; line('#fff1b8', 13 * w, b.x, b.y, b.x2, b.y2); line('#fff', 5 * w, b.x, b.y, b.x2, b.y2) } else { const n = 6; g.beginPath(); g.moveTo(b.x, b.y); for (let i = 1; i < n; i++) { const u = i / n; g.lineTo(b.x + (b.x2 - b.x) * u + rnd(-9, 9), b.y + (b.y2 - b.y) * u + rnd(-9, 9)) } g.lineTo(b.x2, b.y2); g.lineJoin = 'round'; g.strokeStyle = b.rod ? '#6fc4ff' : '#ffe27a'; g.lineWidth = b.big ? 9 : b.rod ? 5 : 4; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = b.big ? 3 : 1.6; g.stroke() } g.globalAlpha = 1 }
}
/* the little row of everything you are holding */
function curioRow() { const el = $('curios'), ids = [...(p.star ? [STARTERS[p.tool].id] : []), ...p.cur], k = ids.join(); if (el.dataset.k === k) return; el.dataset.k = k; el.innerHTML = ids.map(id => `<canvas width="60" height="60" data-c="${id}"></canvas>`).join(''); for (const c of el.children) { g = c.getContext('2d'); g.scale(2, 2); g.translate(15, 15); curioArt(c.dataset.c, .62) } g = main }
const curioCard = (o, extra = '', cls = '') => `<div class="card ${cls}"><canvas data-draw="cur:${o.id}"></canvas><b style="color:${o.r === undefined ? '#ffa2c0' : RARE[o.r][1]}">${o.n}</b><small>${o.r === undefined ? 'Starter item' : RARE[o.r][0] + ' curio'}</small><small>${tx(o.d)}</small>${extra}</div>`;
