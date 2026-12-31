/* Penlight Knights: the music on the Sun. It isn't a file: the browser plays it note by note, so it works without the music zips too.
   A slow, warm melody on something like a thumb piano, long soft chords under it, and a little wind. `plain` leaves the melody out, for when Mio is crying. */
const SUN_BEAT = 60 / 66, SUN_BARS = 16;
/* one chord for each bar: the bass first, and then the soft notes above it (0 is the D below middle C) */
const SUN_CHORDS = [[-12, 7, 14, 16], [-15, 9, 12, 16], [-7, 5, 9, 16], [-5, 7, 9, 14], [-12, 7, 12, 16], [-8, 7, 11, 16], [-7, 5, 9, 14], [-5, 7, 11, 14], [-7, 5, 9, 14], [-8, 7, 12, 14], [-10, 5, 9, 14], [-5, 7, 11, 16], [-15, 9, 12, 14], [-7, 5, 9, 14], [-5, 5, 9, 14], [-12, 7, 14, 16]];
/* the melody: bar, beat, note, how loud */
const SUN_NOTES = [
  [0, 0, 16, 1], [0, 1.5, 19, .7], [0, 2, 21, .8], [1, 0, 21, .9], [1, 1, 19, .7], [1, 2, 16, .8], [2, 0, 12, .8], [2, 1, 14, .7], [2, 1.5, 16, .8], [2, 3, 14, .6], [3, 0, 14, .8], [3, 2, 9, .5],
  [4, 0, 16, 1], [4, 1.5, 19, .7], [4, 2, 24, .9], [5, 0, 23, .8], [5, 1.5, 19, .7], [6, 0, 21, .9], [6, 1, 19, .7], [6, 1.5, 16, .7], [6, 3, 12, .6], [7, 0, 14, .8], [7, 2.5, 16, .5], [7, 3, 19, .6],
  [8, 0, 21, .9], [8, 2, 24, .8], [8, 3, 21, .6], [9, 0, 19, .9], [9, 1.5, 16, .7], [10, 0, 17, .8], [10, 1, 21, .7], [10, 2.5, 19, .6], [11, 0, 19, .8], [11, 2, 14, .6],
  [12, 0, 16, .9], [12, 1, 12, .7], [12, 2, 9, .7], [13, 0, 9, .7], [13, 1, 12, .7], [13, 2, 17, .8], [13, 3, 21, .7], [14, 0, 16, .9], [14, 1.5, 14, .7], [15, 0, 12, 1], [15, 2, 24, .35], [15, 2.5, 28, .3]
];
const sunHz = n => 146.83 * 2 ** (n / 12);
/* everything the tune needs, for one audio context. It has its own volume, and nothing is made before it's needed */
function sunBand(ctx, out) {
  const main = ctx.createGain(), wet = ctx.createGain(), dry = ctx.createGain(), room = ctx.createConvolver(), soft = ctx.createBiquadFilter(), len = ctx.sampleRate * 2.6 | 0, echo = ctx.createBuffer(2, len, ctx.sampleRate); main.gain.value = 0; dry.gain.value = .8; wet.gain.value = .5; soft.type = 'lowpass'; soft.frequency.value = 4200;
  for (let c = 0; c < 2; c++) { const d = echo.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.8 } room.buffer = echo; soft.connect(dry).connect(main); soft.connect(room).connect(wet).connect(main); main.connect(out);
  const n = ctx.sampleRate * 4 | 0, noise = ctx.createBuffer(1, n, ctx.sampleRate), q = noise.getChannelData(0); let b = 0; for (let i = 0; i < n; i++) { b = b * .97 + (Math.random() * 2 - 1) * .03; q[i] = b * 4 } for (let i = 0; i < 4000; i++) { const u = i / 4000; q[i] = q[i] * u + q[n - 4000 + i] * (1 - u) }
  const wind = ctx.createBufferSource(), wf = ctx.createBiquadFilter(), wg = ctx.createGain(), slow = ctx.createOscillator(), sway = ctx.createGain(); wind.buffer = noise; wind.loop = true; wind.loopEnd = (n - 4000) / ctx.sampleRate; wf.type = 'bandpass'; wf.frequency.value = 420; wf.Q.value = .5; wg.gain.value = .03; slow.frequency.value = .07; sway.gain.value = .016; slow.connect(sway).connect(wg.gain); wind.connect(wf).connect(wg).connect(main); wind.start(); slow.start();
  const voice = (type, f, t, v, up, down) => { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + up); a.gain.setTargetAtTime(0, t + up, down); o.connect(a).connect(soft); o.start(t); o.stop(t + up + down * 6) };
  return {
    main, stop() { wind.stop(); slow.stop(); main.disconnect() },
    pluck(n, t, v) { const f = sunHz(n + 12); voice('sine', f, t, .13 * v, .006, .55); voice('sine', f * 2, t, .035 * v, .004, .22); voice('triangle', f * 3, t, .008 * v, .003, .07) },
    /* the chord swells up and fades into the next one */
    chord(c, t, L) { c.forEach((n, i) => { const f = sunHz(n); for (const d of i ? [-1.4, 1.4] : [0]) { const o = ctx.createOscillator(), a = ctx.createGain(), v = i ? .021 : .045; o.type = i ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = d * 3; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + L * .38); a.gain.setValueAtTime(v, t + L * .7); a.gain.linearRampToValueAtTime(0, t + L * 1.3); o.connect(a).connect(soft); o.start(t); o.stop(t + L * 1.32) } }) }
  }
}
/* plays every beat between two times. `from` is when the tune started */
function sunPlay(band, from, a, b, plain) {
  const bar = SUN_BEAT * 4, all = bar * SUN_BARS; for (let k = Math.max(0, Math.floor((a - from) / all)); from + k * all < b; k++) { const t0 = from + k * all; SUN_CHORDS.forEach((c, i) => { const t = t0 + i * bar; if (t >= a && t < b) band.chord(c, t, bar) }); if (!plain) for (const [m, q, n, v] of SUN_NOTES) { const t = t0 + (m * 4 + q) * SUN_BEAT; if (t >= a && t < b) band.pluck(n, t, v * (k % 2 && m > 7 && m < 12 ? .8 : 1)) } }
}
const SUN_VOL = 1.15; let sunNow = null;
/* called all the time by music(). It starts the tune when it's wanted, keeps a moment ahead, and fades it out when it isn't */
function sunTune(on, plain) {
  const s = sunNow; if (!on || !ac) { if (s) { sunNow = null; s.band.main.gain.setTargetAtTime(0, ac.currentTime, .45); setTimeout(() => s.band.stop(), 2600) } return }
  const now = ac.currentTime; if (!s) { sunNow = { band: sunBand(ac, ac.destination), from: now + .6, at: now, vol: -1 }; return }
  const v = SET.music * SUN_VOL; if (s.vol !== v) { s.band.main.gain.setTargetAtTime(v, now, s.vol < 0 ? 1.2 : .1); s.vol = v }
  /* after the page was in the background, it goes on from here and doesn't play everything that it missed */ if (now > s.at + .3) { s.from += now + .1 - s.at; s.at = now + .1 } if (s.at < now + .7) { const to = now + 1; sunPlay(s.band, s.from, s.at, to, plain); s.at = to }
}
