/* Penlight Knights: the songs. Each one is its own file in the music folder and is only loaded when it's needed.
   If a file can't be loaded, the little music box from ui.js plays instead, so the game also works without that folder. */
/* file name: [title, artist, the second where the dance rooms start (always on a beat), beats per minute] */
const SONGS = {
  'red-heart': ['RED HEART', 'Akai Haato', 49.173, 138.0],
  'forge-my-soul': ['Forge My Soul', 'Kaela Kovalskia', 108.138, 147.98],
  'play-dice': ['Play Dice!', 'Hakos Baelz', 191.024, 145.02],
  'fleur': ['Fleur', 'Yukihana Lamy', 15.667, 177.98],
  'next-color-planet': ['NEXT COLOR PLANET', 'Hoshimachi Suisei', 151.645, 131.99],
  'high-tide': ['High Tide', 'Moona Hoshinova', 163.033, 166.02],
  'error': ['-ERROR', 'Tokoyami Towa', 137.828, 133.32],
  'say-my-name': ['Say My Name', 'Nerissa Ravencroft', 134.84, 110.0],
  'tako-takeover': ['TAKO∞TAKOVER', 'Ninomae Ina’nis', 61.139, 180.0],
  'let-me-stay-here': ['Let Me Stay Here', 'Ceres Fauna', 56.926, 129.36],
  'daydream': ['Daydream', 'Ouro Kronii', 45.914, 109.29],
  'ahoy': ['Ahoy!! Warera Houshou Kaizokudan', 'Houshou Marine', 64.039, 170.03],
  'special-survival-wanderer': ['Special Survival Wanderer', 'Amane Kanata', 180.571, 144.06],
  'dai-dai-dai': ['DAI DAI DAI Fantasista', 'Sakura Miko', 168.648, 145.02],
  'deep-dive': ['Deep Dive', 'Todoroki Hajime', 47.685, 142.0],
  'born-to-be-baudol': ['Born to be BAUDOL', 'FUWAMOCO', 51.968, 194.0],
  'excuse-bunny': ['Excuse Bunny', 'Usada Pekora', 168.723, 178.11],
  'po': ['Po', 'Omaru Polka', 110.289, 166.48],
  'lioness-pride': ['Lioness’ Pride', 'Shishiro Botan', 15.984, 152.01],
  'monsters-and-men': ['Monsters and Men', 'Shiori Novella', 165.502, 125.97],
  'docchi-docchi': ['Docchi Docchi', 'Nakiri Ayame', 4.379, 125.72],
  'reflect': ['REFLECT', 'Gawr Gura', 141.299, 124.97],
  'wataame-pop': ['WataAme Pop', 'Tsunomaki Watame', 35.461, 101.99],
  'shiny-smily-story': ['Shiny Smily Story', 'hololive IDOL PROJECT', 198.386, 168.01],
  'stellar-stellar': ['Stellar Stellar', 'Hoshimachi Suisei', 173.158, 177.94],
  'my-name-is-elite': ['My Name Is Elite', 'Sakura Miko', 91.974, 180.95]
};
/* which song belongs to which level (the number is its place in LEVELS), hidden stage or second phase.
   To give the Still Pool a different song for each character, add for example 'mirror-pin': 'some-song'. The ids are spoon (Gura), fork (Ame), pin (Mori), knives (Kiara) and straw (Ina) */
const SONG_OF = {
  0: 'red-heart', 1: 'forge-my-soul', 2: 'play-dice', 3: 'fleur', 4: 'next-color-planet', 5: 'high-tide', 6: 'error', 7: 'say-my-name', 8: 'tako-takeover', 9: 'let-me-stay-here', 10: 'daydream', 11: 'ahoy', 12: 'special-survival-wanderer', 13: 'dai-dai-dai', 14: 'excuse-bunny', 15: 'po', 16: 'lioness-pride', 17: 'monsters-and-men', 18: 'docchi-docchi', 19: 'deep-dive', 20: 'born-to-be-baudol',
  mirror: 'reflect', vesper: 'wataame-pop', first: 'shiny-smily-story', scald2: 'stellar-stellar', migo2: 'my-name-is-elite'
};
const SONG_GAIN = .5; let track = null, oldTracks = [], songBad = {}, songSaid = null, songT = 0;
/* a song that couldn't be loaded gets another try after a minute, in case it was only the connection */
const isBad = key => songBad[key] > performance.now() - 60000;

/* ---------- songs that a player loads from their own computer ----------
   They're kept in this browser only and are never sent anywhere. */
let songFiles = {};
const songBox = (way, f) => new Promise((ok, no) => { const q = indexedDB.open('penlight-songs', 1); q.onupgradeneeded = () => q.result.createObjectStore('songs'); q.onerror = () => no(q.error); q.onsuccess = () => { const db = q.result, t = db.transaction('songs', way), r = f(t.objectStore('songs')); t.oncomplete = () => { db.close(); ok(r?.result) }; t.onerror = t.onabort = () => { db.close(); no(t.error) } } });
function useSongs(list) { for (const [k, b] of list) { if (songFiles[k]) URL.revokeObjectURL(songFiles[k]); songFiles[k] = URL.createObjectURL(b); delete songBad[k] } }
const SONG_TYPE = { ogg: 'audio/ogg', mp3: 'audio/mpeg', m4a: 'audio/mp4' }, songName = n => { const m = /([^/\\]+)\.(ogg|mp3|m4a)$/i.exec(n); return m && SONGS[m[1]] ? [m[1], SONG_TYPE[m[2].toLowerCase()]] : null };
/* reads the list at the end of a zip file, then takes out the songs */
async function unzipSongs(file) {
  const tail = Math.max(0, file.size - 66000), end = new DataView(await file.slice(tail).arrayBuffer()); let e = end.byteLength - 22; while (e >= 0 && end.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) return [];
  const n = end.getUint16(e + 10, true), size = end.getUint32(e + 12, true), at = end.getUint32(e + 16, true), d = new DataView(await file.slice(at, at + size).arrayBuffer()), out = [];
  for (let i = 0, o = 0; i < n && o + 46 <= d.byteLength && d.getUint32(o, true) === 0x02014b50; i++) {
    const how = d.getUint16(o + 10, true), len = d.getUint32(o + 20, true), nl = d.getUint16(o + 28, true), name = songName(new TextDecoder().decode(new Uint8Array(d.buffer, o + 46, nl))), from = d.getUint32(o + 42, true); o += 46 + nl + d.getUint16(o + 30, true) + d.getUint16(o + 32, true); if (!name || how !== 0 && how !== 8) continue;
    const h = new DataView(await file.slice(from, from + 30).arrayBuffer()), start = from + 30 + h.getUint16(26, true) + h.getUint16(28, true), raw = file.slice(start, start + len);
    out.push([name[0], new Blob([how ? await new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() : await raw.arrayBuffer()], { type: name[1] })])
  } return out
}
async function addSongs(files) {
  const got = [], bad = []; /* a file that can't be read doesn't stop the others */ for (const f of files) try { const n = songName(f.name), q = n ? [[n[0], new Blob([await f.arrayBuffer()], { type: n[1] })]] : /\.zip$/i.test(f.name) ? await unzipSongs(f) : []; if (q.length) got.push(...q); else bad.push(f.name) } catch { bad.push(f.name) }
  if (!got.length) return files.length > 1 ? 'There weren’t any songs for this game in those files.' : 'There weren’t any songs for this game in that file.'; useSongs(got); if (track) dropSong(.3);
  try { await songBox('readwrite', b => { for (const [k, v] of got) b.put(v, k) }) } catch { return 'The songs are loaded, but this browser couldn’t save them. You’ll need to load them again next time.' } return bad.length ? `These files didn’t have any songs for this game: ${bad.join(', ')}. The other songs were loaded.` : ''
}
try { songBox('readonly', b => { const c = b.openCursor(); c.onsuccess = () => { const q = c.result; if (q) { if (SONGS[q.key]) useSongs([[q.key, q.value]]); q.continue() } } }).catch(() => { }) } catch { }
const settingsNoSongs = settings; settings = function (back) {
  settingsNoSongs(back); const set = $('box').querySelector('.sets'); if (!set) return; const all = Object.keys(SONGS).filter(k => songFiles[k] || ![...HIDDEN_FIGHTS].some(f => SONG_OF[f] === k)).length;
  set.insertAdjacentHTML('beforeend', '<span>Songs<small id="songSay"></small></span><div class="pickone"><button id="songAdd" class="quiet">Load songs</button><button id="songDrop" class="quiet">Remove</button></div><input type="file" id="songPick" accept=".zip,.ogg,.mp3,.m4a" multiple hidden>');
  const tell = m => { if (!$('songSay')) return; const n = Object.keys(songFiles).length; $('songSay').textContent = m || (n ? `${n} of ${all} songs are saved in this browser.${n < all ? ' You can load more files to add the rest.' : ''}` : 'If you have the zip files with the songs, you can load them here. You can choose several files at once, or add them one at a time.'); $('songDrop').hidden = !n }; tell();
  $('songAdd').onclick = () => { wakeAudio(); $('songPick').click() }; $('songPick').onchange = async () => { const f = [...$('songPick').files]; $('songPick').value = ''; if (!f.length) return; tell('Loading the songs…'); let m; try { m = await addSongs(f) } catch { m = 'That file couldn’t be read.' } tell(m) };
  $('songDrop').onclick = async () => { if (track) dropSong(.3); for (const k in songFiles) URL.revokeObjectURL(songFiles[k]); songFiles = {}; songBad = {}; try { await songBox('readwrite', b => b.clear()) } catch { } tell('The songs were removed from this browser.') }
};

/* ---------- playing a file ---------- */
/* a page opened straight from a folder may not send files through the mixer, so there the volume is set on the player itself */
const mixes = () => ac && /^http/.test(location.protocol);
/* three players are enough for one song and two that are fading out. They're kept, because phones only let a page play through a player that was first started by a tap */
const PLAYERS = [], players = () => { while (PLAYERS.length < 3) { const el = new Audio(); el.preload = 'auto'; PLAYERS.push({ el, busy: 0, node: null }) } return PLAYERS };
function freeSong(k) { if (!k || k.gone) return; k.gone = 1; k.el.onerror = null; k.el.pause(); k.el.removeAttribute('src'); k.el.load(); k.c.busy = 0 }
const SILENCE = 'data:audio/wav;base64,UklGRiUAAABXQVZFZm10IBAAAAABAAEARKwAAESsAAABAAgAZGF0YQEAAACA';
function openPlayers() { for (const c of players()) if (!c.busy && !c.open && (c.tries = (c.tries || 0) + 1) < 5) { c.open = 1; c.el.src = SILENCE; c.el.play()?.then(() => { if (!c.busy) c.el.pause() }).catch(() => { c.open = 0 }) } }
for (const t of ['pointerup', 'touchend', 'keydown']) addEventListener(t, () => { openPlayers(); /* phones stop the sound after a call or when you switch apps */ if (ac && ac.state !== 'running') ac.resume?.()?.catch?.(() => { }) }, { passive: true });
function startSong(key, at = 0, fade = 1.2) {
  let c = players().find(c => !c.busy); if (!c) { freeSong(oldTracks.shift()); c = PLAYERS.find(c => !c.busy) } c.busy = 1;
  const el = c.el, k = { key, el, c, vol: 0, to: 1, rate: 1 / Math.max(.05, fade), at, est: null }; el.pause(); el.loop = true; el.src = songFiles[key] || `music/${key}.ogg`;
  el.onerror = () => { songBad[key] = performance.now(); if (track === k) { track = null; freeSong(k) } };
  if (mixes() && !c.node) try { c.node = ac.createGain(); ac.createMediaElementSource(el).connect(c.node).connect(ac.destination) } catch { c.node = null }
  k.node = c.node; if (k.node) k.node.gain.value = 0; else el.volume = 0;
  const go = () => { if (at && !k.gone) try { el.currentTime = at } catch { } }; if (el.readyState > 0) go(); else el.addEventListener('loadedmetadata', go, { once: true });
  dropSong(Math.min(fade, 1.2)); track = k; k.wait = 0; playSong(k); return k;
}
const playSong = k => { k.el.play()?.catch(e => { if (e.name === 'NotSupportedError' && !k.gone) { songBad[k.key] = performance.now(); if (track === k) { track = null; freeSong(k) } } }) };
function dropSong(fade = 1.5) { if (!track) return; track.to = 0; track.rate = 1 / Math.max(.05, fade); oldTracks.push(track); track = null }
function mixSong(k, dt, duck) { const d = k.rate * dt; k.vol = k.vol < k.to ? Math.min(k.to, k.vol + d) : Math.max(k.to, k.vol - d); k.duck = (k.duck ?? 1) + (duck - (k.duck ?? 1)) * Math.min(1, dt * 6); const v = clamp(k.vol * k.vol * k.duck * SET.music * SONG_GAIN, 0, 1); if (k.node) k.node.gain.value = v; else k.el.volume = v }

/* ---------- which song should be playing ---------- */
function songNow() {
  if (mode === 'title' || mode === 'hub' || !stage?.type || stage.type === 'hub' || !p) return null;
  if (mode === 'encore' && encore) return !encore.miko || encore.m - encore.t > LOOK_AT.dark - .5 ? 'quiet' : songOf(stage);
  if (mode === 'dying' || mode === 'menu' && p.hp <= 0) return 'quiet'; return songOf(stage);
}
function songOf(s) {
  if (SONG_OF[boss?.kind]) s.song = SONG_OF[boss.kind]; /* a second phase keeps its song after the fight, until you leave the room */
  if (s.song && s.type === 'boss') return s.song; if (boss && SONG_OF[boss.kind]) return SONG_OF[boss.kind];
  if (p.side && SONG_OF[p.side]) return SONG_OF[`${p.side}-${p.tool}`] || SONG_OF[p.side]; return SONG_OF[levOf(A)];
}
const musicBox = music; music = function (dt) {
  for (const k of oldTracks) { mixSong(k, dt, 1); if (k.vol <= 0) freeSong(k) } oldTracks = oldTracks.filter(k => !k.gone);
  if (!ac || SET.music <= 0) { if (track) dropSong(.3); return }
  const want = songNow(); if (want === null || isBad(want)) { if (track) dropSong(1.5); return musicBox(dt) }
  if (want === 'quiet') { if (track) dropSong(mode === 'encore' ? .9 : 3.5); return }
  if (track?.key !== want) { startSong(want, 0, track || oldTracks.length ? 1.6 : .8); if (songSaid !== want) { songSaid = want; songT = 5 } }
  if (!track) return; const inDance = stage.R?.sync === 1 && !stage.done;
  /* the dance waits while the game is paused, so the song has to wait as well */
  if (inDance && (mode !== 'play' || ready > 0)) { if (!track.el.paused) track.el.pause() } else if (track.el.paused && !document.hidden && (track.wait = (track.wait || 0) - dt) <= 0) { track.wait = .5; playSong(track) }
  if (!track) return; mixSong(track, dt, mode === 'play' || mode === 'encore' ? 1 : .45); if (mode === 'play') songT = Math.max(0, songT - dt);
};
document.addEventListener('visibilitychange', () => { if (document.hidden) { track?.el.pause(); for (const k of oldTracks) k.vol = 0 } else if (track) track.wait = 0 });

/* the second of the song that you're hearing right now, or null while it's still loading. The player only updates its clock now and then, so the time in between is filled in */
function heard() {
  const k = track; if (!k || k.el.paused || k.el.seeking || k.el.readyState < 3 || k.el.currentTime <= k.at + .02) return null; const now = performance.now() / 1000, ct = k.el.currentTime;
  if (k.est === null || Math.abs(ct - k.est - (now - k.was)) > .09) k.est = ct; else { k.est += now - k.was; k.est += (ct - k.est) * .08 } k.was = now; return k.est - (k.node ? Math.min(.25, ac.outputLatency || 0) : 0);
}

/* ---------- dance practice, on the beat ---------- */
const danceOld = { ...RULES.dance };
Object.assign(RULES.dance, {
  init(R) { danceOld.init.call(this, R); R.sync = 0; R.wait = 0 },
  /* a step lasts one, two or four beats: the one closest to how quick the room should be, as long as you have time to get there */
  beats(R) { const need = this.walk(R, R.now) + .12, want = R.m * .86; return [1, 2, 4].find(n => n * R.p >= want && n * R.p >= need) || 4 },
  tick(R, dt) {
    if (R.sync === 0) { const key = ac && SET.music > 0 ? songNow() : null, s = !isBad(key) && SONGS[key]; if (!s) R.sync = -1; else { R.sync = 1; R.p = 60 / s[3]; R.due = s[2]; startSong(key, Math.max(0, s[2] - R.p * 4 - .1), .25); R.m = R.p * 4; const n = Math.max(1, [1, 2, 4].find(n => n * R.p >= .8) || 4); R.all = clamp(Math.round(20 / (n * R.p)), 15, 26) } }
    if (R.sync !== 1) return danceOld.tick.call(this, R, dt); const now = heard(); R.boom = Math.max(0, (R.boom || 0) - dt);
    if (now === null) { R.t = R.m; if ((R.wait += dt) > 3) { R.sync = -1; R.t = R.m = 1.5 } return } R.wait = 0;
    R.t = R.due - now; if (R.t > R.m + 1.5 || R.t < -1.5) { /* the song was changed or started over */ R.sync = -1; R.t = R.m = 1.5; return } if (R.t > 0) return;
    danceOld.tick.call(this, R, 0); if (stage.done || mode !== 'play' || R.t <= 0) return; R.due += this.beats(R) * R.p; R.m = R.t = Math.max(.05, R.due - now)
  }
});

/* ---------- the name of the song ---------- */
const introNoSong = introArt; introArt = function () {
  introNoSong(); if (!(songT > 0) || !SONGS[track?.key] || W < 700 || mode !== 'play') return; const s = SONGS[track.key]; g.save(); g.globalAlpha = Math.min(1, songT, (5 - songT) * 2); g.textAlign = 'right'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#12182f'; g.font = '800 15px Grandstander,sans-serif'; const t = `Now playing: ${s[0]} by ${s[1]}`; g.strokeText(t, W - 18, H - 18); g.fillStyle = '#fff'; g.fillText(t, W - 18, H - 18); g.restore()
};
const pauseNoSong = pause; pause = function () { pauseNoSong(); const s = mode === 'pause' && track && SONGS[track.key], h = s && $('box').querySelector('h2'); if (h) h.insertAdjacentHTML('afterend', `<p style="margin-top:8px;opacity:.8">Now playing: ${s[0]} by ${s[1]}</p>`) };
