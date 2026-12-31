/* Penlight Knights: how a chat message looks, which emotes people use, and the history of the last five minutes.
   Emotes are in EMOTE_SHEET (sprites-six.js), sorted by who's in them and by mood. Loaded after chat.js. */
{ const im = new Image(); picsLeft++; for (const k in EMOTE_SHEET.at) { const [w, h, x, y] = EMOTE_SHEET.at[k]; PICS[k] = { w, h, n: 1, s: .1, im: null, hot: null, ox: x, oy: y } } im.onload = () => { for (const k in EMOTE_SHEET.at) PICS[k].im = im; picReady() }; im.onerror = picReady; im.src = EMOTE_SHEET.src }
/* everybody can use every emote, except that nobody can show Sana before you've met her */
for (const [who, moods] of Object.entries(EMOTE_SHEET.who)) if (who !== 'sana') for (const [m, l] of [['h', HAPPY], ['s', SAD], ['w', WOW]]) l.push(...(moods[m] || []).map(n => 'e_' + n));

/* ---------- what's going on right now ---------- */
const BOSS_WHO = { duke: 'haa', juicer: 'kaela', jar: 'bae', icebox: 'lamy', scald: 'sui', swan: 'moona', brew: 'towa', tallow: 'neri', dregs: 'tako', can: 'fauna', clock: 'kronii', vane: 'marine', bell: 'kanata', migo: 'miko', peko: 'peko', polka: 'polka', botan: 'botan', shiori: 'shiori', ayame: 'ayame', hajime: 'hajime', fuwamoco: 'fuwamoco', vesper: 'watame', first: 'sora', sun: 'mio' };
const HERO_WHO = { spoon: 'gura', fork: 'ame', pin: 'mori', knives: 'kiara', straw: 'ina', irys: 'irys', kronii: 'kronii', fauna: 'fauna', mumei: 'mumei', bae: 'bae', sana: 'sana' };
/* the boss you're fighting, or the one who runs this place, and who you're playing as (a costume is still the same person) */
const topicNow = () => { const k = baseKind(boss && !boss.dead ? boss.kind : p?.side || (levOf(A) === SUN ? 'sun' : A?.boss) || ''); return { scald2: 'scald', migo2: 'migo' }[k] || k }, meNow = () => HERO_WHO[hero(p?.tool).base || p?.tool];
const onScreen = (o, m = 20) => Math.abs(o.x - cam.x) < W / Z / 2 + m && Math.abs(o.y - cam.y) < H / Z / 2 + m;
/* somebody's emotes, or anything that fits the mood. About half of the time it's about the boss, the stage or you */
function pickEmote(list) {
  const mood = list === SAD ? 's' : list === WOW ? 'w' : 'h'; if (Math.random() < .5) { const who = Math.random() < .62 ? BOSS_WHO[topicNow()] || meNow() : meNow(), l = EMOTE_SHEET.who[who]?.[mood] || EMOTE_SHEET.who[who]?.h; if (l) return 'e_' + pick(l) }
  const n = pick(list); return E[n] || n
}
const emoteRow = list => { const a = pickEmote(list), n = 1 + (Math.random() * 3 | 0); return Math.random() < .6 ? Array(n).fill(a) : [a, ...Array.from({ length: Math.max(1, n - 1) }, () => pickEmote(list))] };

/* ---------- a message ----------
   { name, c: color, icon, parts: a list of texts and { e: emote }, reg: one of the regulars, gone: banned }. A message with nothing but emotes in it shows them larger. */
const LOG_FOR = 300; let chatLog = [], chatAge = 0;
function emotePic(k, px) { const c = document.createElement('canvas'), was = g; c.width = c.height = px * 2; c.style.width = c.style.height = px + 'px'; g = c.getContext('2d'); try { const q = PICS[k]; if (q?.im) { const m = px * 2 - 2, h = m * Math.min(1, q.h / q.w); g.translate(px, 0); pic(k, h, px + h / 2, { still: q.n > 1 ? Math.random() * q.n | 0 : 0 }) } } finally { g = was } return c }
const allEmotes = m => m.parts.every(q => typeof q !== 'string' || !q.trim());
function chatRow(m) {
  const d = document.createElement('div'), n = document.createElement('b'), w = document.createElement('span'), big = allEmotes(m); if (m.reg) d.className = 'reg'; if (big) d.classList.add('big'); if (m.icon) d.append(emotePic(m.icon, 24)); n.textContent = m.name; n.style.color = m.c; w.className = 'w';
  for (const q of m.parts) w.append(typeof q === 'string' ? q : emotePic(q.e, big ? 42 : 24)); d.append(n, w); if (m.gone) markGone(d); return d
}
const markGone = d => { d.classList.add('gone'); const s = document.createElement('small'); s.textContent = 'Banned by CEOofBandaids'; d.append(s) };
function addChat(m) {
  const el = $('chat'), d = chatRow(m); m.at = chatAge; d.m = m; chatLog.push(m); while (chatLog.length && chatLog[0].at < chatAge - LOG_FOR) chatLog.shift(); el.append(d);
  /* the newest message is always at the bottom, and whatever doesn't fit any more leaves at the top */ while (el.children.length > 1 && (el.children.length > 9 || el.firstChild.offsetTop < 0)) el.firstChild.remove(); return d
}
/* `{takocheer}` in a text is an emote, and {n} is Ninovalt's favorite one */
const chatParts = t => t.split(/(\{[a-z0-9]+\})/).filter(Boolean).map(q => q[0] === '{' && q.length > 2 ? { e: q === '{n}' ? 'u_nino' : 'e_' + q.slice(1, -1) } : q);

/* ---------- the history ----------
   It goes by time spent playing, so nothing disappears from it while the game is paused. */
const agoText = s => s < 5 ? 'now' : s < 60 ? `${Math.floor(s / 5) * 5} s ago` : `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')} ago`;
function chatHistory(back) {
  if (!back) { if (mode !== 'play') return; mode = 'bag' } const l = chatLog.filter(m => m.at >= chatAge - LOG_FOR), id = back ? 'back' : 'shutBag';
  dialog(`<div class="head"><h2>Chat history</h2><button id="${id}">Close</button></div><p style="margin-top:8px">${l.length ? 'This is everything that chat has said in the last 5 minutes of playing. The newest messages are at the bottom.' : 'Nobody has said anything yet.'}</p><div class="chat log" id="log" tabindex="0" role="log" aria-label="Chat history"></div>`, { [id]: back || shut }, true);
  const el = $('log'); for (const m of l) { const r = document.createElement('p'), t = document.createElement('time'); t.textContent = agoText(chatAge - m.at); r.append(t, chatRow(m)); el.append(r) } if (!l.length) el.hidden = true; el.scrollTop = el.scrollHeight; $(id).focus({ preventScroll: true })
}
const logTick = chatTick; chatTick = function (dt) { logTick(dt); if (mode === 'play' || mode === 'dying') chatAge += dt; const hide = !SET.chat || !chatLog.length || mode === 'hub' || mode === 'title' || !!intro; if ($('chatOld').hidden !== hide) $('chatOld').hidden = hide };
