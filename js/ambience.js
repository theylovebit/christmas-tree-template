'use strict';
/* Background music and ambience. Everything is generated, there are no audio files.
   Every page has a scene in SCENES. ambTick() looks at what is open and fades to the right one.
   The carols are old public domain melodies. */

const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** 'F#5' -> frequency in Hz. */
const hz = n => {
  const m = /^([A-G])(#|b)?(\d)$/.exec(n);
  return 440 * 2 ** ((SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + 12 * (m[3] - 4) - 9) / 12);
};
/** Chord names -> notes from the bass up. */
const CHORD = {
  C: ['C3', 'G3', 'C4', 'E4'],
  Cj: ['C3', 'E3', 'B3', 'G4'],
  D: ['D3', 'A3', 'D4', 'F#4'],
  Dm: ['D3', 'A3', 'D4', 'F4'],
  Dm7: ['D3', 'A3', 'C4', 'F4'],
  E: ['E3', 'B3', 'E4', 'G#4'],
  Em: ['E3', 'B3', 'E4', 'G4'],
  F: ['F3', 'C4', 'F4', 'A4'],
  Fj: ['F3', 'C4', 'E4', 'A4'],
  G: ['G2', 'D3', 'B3', 'G4'],
  G7: ['G2', 'F3', 'B3', 'D4'],
  Am: ['A2', 'E3', 'C4', 'E4'],
  Am7: ['A2', 'G3', 'C4', 'E4'],
  Bb: ['A#2', 'F3', 'D4', 'F4'],
};
// A tune: beats in a bar, one chord per bar, and the melody as note/beats. up = beats before the first bar.
const TUNES = {
  silent: {
    beats: 3,
    chords: 'C C C C G G C C F F C C F F C C G G C C C G C C',
    notes:
      'G4/1.5 A4/.5 G4/1 E4/3 G4/1.5 A4/.5 G4/1 E4/3 D5/2 D5/1 B4/3 C5/2 C5/1 G4/3 ' +
      'A4/2 A4/1 C5/1.5 B4/.5 A4/1 G4/1.5 A4/.5 G4/1 E4/3 A4/2 A4/1 C5/1.5 B4/.5 A4/1 G4/1.5 A4/.5 G4/1 E4/3 ' +
      'D5/2 D5/1 F5/1.5 D5/.5 B4/1 C5/3 E5/3 C5/1 G4/1 E4/1 G4/1.5 F4/.5 D4/1 C4/6',
  },
  tree: {
    beats: 3,
    up: 0.5,
    chords: 'C C G C C C G C C Dm G C C C G C',
    notes:
      'G4/.5 C5/.75 C5/.25 C5/1.5 D5/.5 E5/.75 E5/.25 E5/1.5 E5/.5 D5/.5 E5/.5 F5/1 B4/1 D5/1 C5/1 -/.5 ' +
      'G4/.5 C5/.75 C5/.25 C5/1.5 D5/.5 E5/.75 E5/.25 E5/1.5 E5/.5 D5/.5 E5/.5 F5/1 B4/1 D5/1 C5/1 -/.5 ' +
      'G5/.5 G5/.5 E5/.5 A5/1.5 G5/.5 G5/.5 F5/.5 F5/1.5 F5/.5 F5/.5 D5/.5 G5/1.5 F5/.5 F5/.5 E5/.5 E5/1 -/.5 ' +
      'G4/.5 C5/.75 C5/.25 C5/1.5 D5/.5 E5/.75 E5/.25 E5/1.5 E5/.5 D5/.5 E5/.5 F5/1 B4/1 D5/1 C5/1.5',
  },
  noel: {
    beats: 3,
    up: 1,
    chords: 'C C F C F G C C C C F C F G C C',
    notes:
      'E5/.5 D5/.5 C5/1.5 D5/.5 E5/.5 F5/.5 G5/2 A5/.5 B5/.5 C6/1 B5/1 A5/1 G5/2 A5/.5 B5/.5 C6/1 B5/1 A5/1 G5/1 A5/1 B5/1 C6/1 G5/1 F5/1 E5/2 ' +
      'E5/.5 D5/.5 C5/1.5 D5/.5 E5/.5 F5/.5 G5/2 C6/.5 B5/.5 A5/2 A5/1 G5/3 C6/1 B5/1 A5/1 G5/1 A5/1 B5/1 C6/1 G5/1 F5/1 E5/2',
  },
  jingle: {
    beats: 4,
    chords: 'C C C C F C D G C C C C F C G C',
    notes:
      'E5/1 E5/1 E5/2 E5/1 E5/1 E5/2 E5/1 G5/1 C5/1.5 D5/.5 E5/4 F5/1 F5/1 F5/1.5 F5/.5 F5/1 E5/1 E5/1 E5/.5 E5/.5 E5/1 D5/1 D5/1 E5/1 D5/2 G5/2 ' +
      'E5/1 E5/1 E5/2 E5/1 E5/1 E5/2 E5/1 G5/1 C5/1.5 D5/.5 E5/4 F5/1 F5/1 F5/1.5 F5/.5 F5/1 E5/1 E5/1 E5/.5 E5/.5 G5/1 G5/1 F5/1 D5/1 C5/4',
  },
  deck: {
    beats: 4,
    chords: 'C C G C C C G C G C G G C C F C',
    notes:
      'G5/1.5 F5/.5 E5/1 D5/1 C5/1 D5/1 E5/1 C5/1 D5/.5 E5/.5 F5/.5 D5/.5 E5/1.5 D5/.5 C5/1 B4/1 C5/2 ' +
      'G5/1.5 F5/.5 E5/1 D5/1 C5/1 D5/1 E5/1 C5/1 D5/.5 E5/.5 F5/.5 D5/.5 E5/1.5 D5/.5 C5/1 B4/1 C5/2 ' +
      'D5/1.5 E5/.5 F5/1 D5/1 E5/1.5 F5/.5 G5/1 D5/1 E5/.5 F#5/.5 G5/1 A5/.5 B5/.5 C6/1 B5/1 A5/1 G5/2 ' +
      'G5/1.5 F5/.5 E5/1 D5/1 C5/1 D5/1 E5/1 C5/1 A5/.5 A5/.5 A5/.5 A5/.5 G5/1.5 F5/.5 E5/1 D5/1 C5/2',
  },
  wish: {
    beats: 3,
    up: 1,
    chords: 'C F D G E Am G C C G Am G C C G C',
    notes:
      'G4/1 C5/1 C5/.5 D5/.5 C5/.5 B4/.5 A4/1 A4/1 A4/1 D5/1 D5/.5 E5/.5 D5/.5 C5/.5 B4/1 G4/1 G4/1 E5/1 E5/.5 F5/.5 E5/.5 D5/.5 C5/1 A4/1 G4/.5 G4/.5 A4/1 D5/1 B4/1 C5/2 ' +
      'G4/1 C5/1 C5/1 C5/1 B4/2 B4/1 C5/1 B4/1 A4/1 G4/2 D5/1 E5/1 D5/1 C5/1 G5/1 G4/1 G4/.5 G4/.5 A4/1 D5/1 B4/1 C5/2',
  },
  king: {
    beats: 4,
    chords: 'C C F C C C F C G C F C C G C F C C',
    notes:
      'C5/1 C5/1 C5/1 D5/1 C5/1 C5/1 G4/2 A4/1 G4/1 A4/1 B4/1 C5/2 C5/2 C5/1 C5/1 C5/1 D5/1 C5/1 C5/1 G4/2 A4/1 G4/1 A4/1 B4/1 C5/2 C5/2 ' +
      'G5/1 F5/1 E5/1 D5/1 E5/1 D5/1 C5/2 A4/1 G4/1 A4/1 B4/1 C5/2 C5/2 G4/1 G4/1 A4/1 B4/1 C5/1 C5/1 D5/2 G5/1 F5/1 E5/1 D5/1 C5/2 F5/2 C5/8',
  },
  joy: {
    beats: 2,
    chords: 'C C G C F G C C C C C C C G G C C G C C',
    notes:
      'C6/1 B5/.75 A5/.25 G5/1.5 F5/.5 E5/1 D5/1 C5/1.5 G5/.5 A5/1.5 A5/.5 B5/1.5 B5/.5 C6/1.5 C6/.5 ' +
      'C6/.5 B5/.5 A5/.5 G5/.5 G5/.75 F5/.25 E5/.5 C6/.5 C6/.5 B5/.5 A5/.5 G5/.5 G5/.75 F5/.25 E5/.5 E5/.5 ' +
      'E5/.5 E5/.5 E5/.5 E5/.25 F5/.25 G5/1.5 F5/.25 E5/.25 D5/.5 D5/.5 D5/.5 D5/.25 E5/.25 F5/1.5 E5/.25 D5/.25 ' +
      'C5/.5 C6/1 A5/.5 G5/.75 F5/.25 E5/.5 F5/.5 E5/1 D5/1 C5/4',
  },
};
// Free pieces without a melody: chords, and soft notes picked from "top".
const PENTA = 'C5 D5 E5 G5 A5 C6'.split(' ');
/**
 * bpm, vol, lead (instrument), back: 'pad' long chords, 'arp' broken chords, 'oom' bass and chord.
 * tunes: played one after the other. free: [chords, chance of a note on each beat].
 * bed: noises that belong to the place.
 */
const SCENES = {
  tree: { bpm: 74, vol: 0.78, lead: 'box', back: 'pad', tunes: ['silent', 'tree', 'noel'], rest: 5, bed: ['wind', 'fire'] },
  letter: { bpm: 58, vol: 1.35, lead: 'keys', back: 'arp', free: ['Cj Am7 Fj G7 Em Am7 Dm7 G7', 0.3], bed: ['fire'] },
  coupons: { bpm: 96, vol: 1.25, lead: 'wood', back: 'arp', free: ['C Am F G C Em F G7', 0.42] },
  open: { bpm: 54, vol: 1.0, lead: 'keys', back: 'pad', free: ['Fj Cj Dm7 Am7 Fj G C C', 0.34], bed: ['rain'] },
  moon: { bpm: 48, vol: 1.0, lead: 'box', back: 'pad', free: ['Am7 Fj Cj G Am7 Dm7 Fj Em', 0.26], bed: ['night'] },
  watch: { bpm: 72, vol: 1.25, lead: 'keys', back: 'arp', free: ['Dm7 G7 Cj Am7', 0.32], bed: ['film'] },
  shop: { bpm: 112, vol: 1.1, lead: 'wood', back: 'oom', tunes: ['king', 'deck'], rest: 2 },
  slice: { bpm: 132, vol: 0.9, lead: 'wood', back: 'oom', tunes: ['deck'], rest: 1 },
  fly: { bpm: 138, vol: 0.74, lead: 'box', back: 'oom', tunes: ['jingle'], rest: 1, bells: 1 },
  bake: { bpm: 118, vol: 1.15, lead: 'pluck', back: 'oom', tunes: ['wish'], rest: 2 },
  choco: { bpm: 88, vol: 0.62, lead: 'keys', back: 'arp', tunes: ['tree'], rest: 2 },
  merge: { bpm: 84, vol: 0.7, lead: 'box', back: 'oom', tunes: ['joy'], rest: 2 },
};

// ---------- instruments ----------
let ambRoom = null; // shared volume, and what the echo sounds like
function ambOut(A) {
  if (ambRoom && ambRoom.A === A) return ambRoom;
  const out = A.createGain(),
    limit = A.createDynamicsCompressor(),
    n = Math.round(A.sampleRate * 2.2),
    b = A.createBuffer(2, n, A.sampleRate),
    z = A.createBuffer(1, A.sampleRate * 4, A.sampleRate),
    q = z.getChannelData(0);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2;
  }
  for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
  limit.threshold.value = -14;
  limit.ratio.value = 6;
  out.connect(limit);
  limit.connect(A.destination);
  return (ambRoom = { A, out, ring: b, noise: z, freeAt: 0 });
}
// [wave, louder part of the tone, seconds it rings, volume]
const VOICE = {
  box: [[1, 1], [3.01, 0.16], [5.4, 0.05], 'sine', 1.9, 0.1],
  wood: [[1, 1], [3.9, 0.14], [1, 0], 'sine', 0.5, 0.13],
  keys: [[1, 1], [2, 0.3], [3, 0.09], 'sine', 2.4, 0.1],
  pluck: [[1, 1], [2, 0.34], [1, 0], 'triangle', 0.95, 0.08],
};
/** One note into the bus of a scene. */
function ambNote(P, name, f, t, v, long) {
  if (t < P.A.currentTime - 0.03) return; // too late, the page was busy: leave the note out instead of playing it at the wrong time
  const [a, b, c, wave, ring, vol] = VOICE[name],
    A = P.A,
    g = A.createGain(),
    d = long || ring;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol * v, t + (name === 'keys' ? 0.02 : 0.006));
  g.gain.exponentialRampToValueAtTime(0.0004, t + d);
  g.connect(P.bus);
  for (const [k, u] of [a, b, c]) {
    if (!u) continue;
    const o = A.createOscillator(),
      h = A.createGain();
    o.type = wave;
    o.frequency.value = f * k;
    h.gain.value = u;
    o.connect(h);
    h.connect(g);
    o.start(t);
    o.stop(t + d + 0.05);
  }
}
/** A long soft chord. */
function ambPad(P, notes, t, d, v) {
  if (t < P.A.currentTime - 0.03) return;
  const A = P.A,
    g = A.createGain(),
    l = A.createBiquadFilter();
  l.type = 'lowpass';
  l.frequency.value = 900;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + d * 0.35);
  g.gain.setValueAtTime(v, t + d * 0.75);
  g.gain.linearRampToValueAtTime(0, t + d * 1.25);
  l.connect(g);
  g.connect(P.bus);
  notes.forEach((n, i) => {
    const o = A.createOscillator();
    o.type = 'triangle';
    o.frequency.value = hz(n);
    o.detune.value = i % 2 ? 5 : -5;
    o.connect(l);
    o.start(t);
    o.stop(t + d * 1.25 + 0.05);
  });
}
/** A short bit of filtered noise: crackles, sleigh bells, film clicks. */
function ambTick1(P, t, d, f, v, type) {
  if (t < P.A.currentTime - 0.03) return;
  const A = P.A,
    s = A.createBufferSource(),
    l = A.createBiquadFilter(),
    g = A.createGain();
  s.buffer = P.room.noise;
  l.type = type || 'bandpass';
  l.frequency.value = f;
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0003, t + d);
  s.connect(l);
  l.connect(g);
  g.connect(P.bed);
  s.start(t, Math.random() * 3);
  s.stop(t + d + 0.02);
}
/** Noise that never stops: wind, fire, rain. Returns its volume. */
function ambLoop(P, f, v, type) {
  const A = P.A,
    s = A.createBufferSource(),
    l = A.createBiquadFilter(),
    g = A.createGain();
  s.buffer = P.room.noise;
  s.loop = true;
  l.type = type || 'lowpass';
  l.frequency.value = f;
  g.gain.value = v;
  s.connect(l);
  l.connect(g);
  g.connect(P.bed);
  s.start();
  P.loops.push(s);
  return { g: g.gain, f: l.frequency };
}

// ---------- playing a scene ----------
function ambStart(A, id) {
  const room = ambOut(A),
    q = SCENES[id],
    P = { A, id, q, room, loops: [], fire: 1, bus: A.createGain(), bed: A.createGain(), all: A.createGain() },
    t = Math.max(A.currentTime, room.freeAt), // the song before has to be silent first
    echo = A.createConvolver(),
    wet = A.createGain();
  P.all.gain.setValueAtTime(0, A.currentTime);
  P.all.gain.setValueAtTime(0, t);
  P.all.gain.linearRampToValueAtTime(1, t + 1.2);
  // every scene has its own echo, so the echo ends together with its song
  echo.buffer = room.ring;
  wet.gain.value = 0.5;
  P.bus.connect(echo);
  echo.connect(wet);
  wet.connect(P.all);
  P.bus.gain.value = q.vol;
  P.bus.connect(P.all);
  P.bed.connect(P.all);
  P.all.connect(room.out);
  P.at = t + 0.3; // when the next bar starts
  P.bedAt = t + 0.2;
  P.bar = 0;
  P.song = q.tunes ? Math.floor(Math.random() * q.tunes.length) : 0;
  P.next = []; // melody notes that still have to be played: [time, frequency]
  const bed = q.bed || [];
  if (bed.includes('wind')) P.wind = ambLoop(P, 420, 0.05);
  if (bed.includes('fire')) P.hum = ambLoop(P, 240, 0.05);
  if (bed.includes('rain')) ambLoop(P, 1500, 0.016, 'bandpass');
  if (bed.includes('night')) ambLoop(P, 300, 0.025);
  if (bed.includes('film')) ambLoop(P, 700, 0.012, 'bandpass');
  return P;
}
function ambStop(P) {
  const t = P.A.currentTime,
    g = P.all.gain;
  P.dead = true;
  const v = g.value;
  g.cancelScheduledValues(t);
  g.setValueAtTime(v, t);
  g.linearRampToValueAtTime(0, t + 0.45);
  P.room.freeAt = t + 0.5;
  setTimeout(() => {
    P.loops.forEach(s => s.stop());
    P.all.disconnect();
    P.bus.disconnect();
  }, 700);
}
function ambBack(P, name, t, beat, beats) {
  const c = CHORD[name],
    q = P.q;
  if (q.back === 'pad') ambPad(P, c, t, beat * beats, 0.034);
  else if (q.back === 'arp')
    for (let i = 0; i < beats * 2; i++)
      ambNote(P, 'keys', hz(c[[0, 1, 2, 3, 2, 1, 2, 3][i % 8]]), t + (i * beat) / 2, i ? 0.32 : 0.5);
  else
    for (let i = 0; i < beats; i++)
      if (i === 0 || (beats === 4 && i === 2)) ambNote(P, 'keys', hz(c[i ? 1 : 0]), t + i * beat, 0.6, 0.7);
      else [c[2], c[3]].forEach(n => ambNote(P, 'pluck', hz(n), t + i * beat, 0.26, 0.3));
  if (q.bells) for (let i = 0; i < beats * 2; i++) ambTick1(P, t + (i * beat) / 2, 0.09, 7800, i % 2 ? 0.012 : 0.024, 'highpass');
}
/** Writes the music and the small noises up to a moment in time. */
function ambFill(P, until) {
  const q = P.q,
    beat = 60 / q.bpm;
  while (P.at < until) {
    if (q.tunes) {
      const T = TUNES[q.tunes[P.song % q.tunes.length]],
        ch = T.chords.split(' ');
      if (P.bar === 0) {
        let t = P.at;
        P.at += (T.up || 0) * beat;
        for (const n of T.notes.split(' ')) {
          const [a, b] = n.split('/');
          if (a !== '-') P.next.push([t + Math.random() * 0.012, hz(a)]);
          t += b * beat;
        }
      }
      ambBack(P, ch[P.bar], P.at, beat, T.beats);
      P.at += T.beats * beat;
      if (++P.bar >= ch.length) {
        P.bar = 0;
        P.song++;
        P.at += q.rest * beat;
      }
    } else {
      const ch = q.free[0].split(' ');
      ambBack(P, ch[P.bar % ch.length], P.at, beat, 4);
      for (let i = 0; i < 4; i++)
        if (Math.random() < q.free[1]) {
          P.top = Math.max(0, Math.min(5, (P.top === undefined ? 2 : P.top) + Math.floor(Math.random() * 5) - 2));
          ambNote(P, q.lead, hz(PENTA[P.top]), P.at + (i + (Math.random() < 0.3 ? 0.5 : 0)) * beat, 0.6);
        }
      P.bar++;
      P.at += 4 * beat;
    }
  }
  while (P.next.length && P.next[0][0] < until)
    ambNote(P, q.lead, P.next[0][1], P.next.shift()[0], 0.85 + Math.random() * 0.15);
  const bed = q.bed || [];
  for (; P.bedAt < until; P.bedAt += 0.25) {
    const t = P.bedAt + Math.random() * 0.2;
    if (bed.includes('fire') && Math.random() < 0.55)
      for (let i = 0; i < 1 + Math.random() * 3; i++)
        ambTick1(P, t + i * 0.03, 0.02 + Math.random() * 0.03, 1200 + Math.random() * 2600, 0.12 * Math.random() * P.fire);
    if (bed.includes('rain') && Math.random() < 0.7) ambTick1(P, t, 0.03, 2600 + Math.random() * 2000, 0.02 * Math.random());
    if (bed.includes('film')) ambTick1(P, P.bedAt, 0.02, 1900, 0.011);
    if (bed.includes('night') && Math.random() < 0.05)
      for (let i = 0; i < 4; i++) ambTick1(P, t + i * 0.06, 0.04, 4300, 0.03);
  }
}

// ---------- choosing the scene ----------
let ambP = null,
  ambNext = null, // the scene that wants to start, and since when
  ambSince = 0,
  spLast = -1e9, // when the playlist was last heard
  ambOn = false; // browsers only allow sound after the first tap
const ambVol = () => (S.soft ? 0.35 : 1);
/** The scene that belongs to what is on the screen, or null for silence. */
function ambWant() {
  if (typeof spOn !== 'undefined' && spOn) spLast = performance.now();
  if (!ambOn || S.mute || document.hidden) return null;
  if (cur === 'songs' || performance.now() - spLast < 4000) return null; // the playlist is the music there
  if ($('intro').classList.contains('on') && !intro.lit) return null;
  if (cur === 'game') return G ? G.sn.kind : 'shop';
  if (cur) return { wadd: 'watch', wshare: 'watch', box: 'shop' }[cur] || cur;
  return 'tree';
}
function ambTick() {
  const id = ambWant(),
    b = $('snd');
  b.className = $('intro').classList.contains('on') || cur === 'game' || cur === 'songs' ? 'off' : cur ? 'in' : '';
  if (ambP && ambP.id !== id) {
    ambStop(ambP);
    ambP = null;
  }
  if (!id) return;
  const A = ac();
  if (!A || A.state !== 'running') return;
  if (!ambP) {
    // wait until the choice is steady, so quick taps through the pages do not start a song each
    if (ambNext !== id) {
      ambNext = id;
      ambSince = performance.now();
    }
    if (performance.now() - ambSince < 400) return;
    ambP = ambStart(A, id);
  }
  ambNext = null;
  const P = ambP,
    t = A.currentTime;
  P.room.out.gain.setTargetAtTime(ambVol(), t, 0.15);
  if (P.id === 'tree') {
    // the fire gets louder near the fireplace, and the wind follows the gusts that bend the tree
    const near = Math.max(0, Math.min(1, (200 - camC) / Math.max(60, 200 - camLo())));
    P.fire = 0.25 + near * 0.9 + fireLevel * 0.3;
    P.hum.g.setTargetAtTime(0.02 + 0.07 * near + 0.02 * fireLevel, t, 0.4);
    P.wind.g.setTargetAtTime(0.04 + 0.09 * Math.max(0, wind), t, 0.5);
    P.wind.f.setTargetAtTime(380 + 300 * Math.max(0, wind), t, 0.5);
  }
  // after a pause (locked phone) start again from now, instead of playing everything at once
  if (P.at < t - 0.5) {
    P.at = t + 0.2;
    P.bar = 0;
    P.next = [];
  }
  if (P.bedAt < t - 0.5) P.bedAt = t;
  ambFill(P, t + 2.2);
}
setInterval(ambTick, 250);
['click', 'touchend', 'keydown'].forEach(e =>
  addEventListener(
    e,
    () => {
      ambOn = true;
      if (!S.mute) ac();
    },
    { capture: true, passive: true },
  ),
);
document.addEventListener('visibilitychange', () => {
  if (!AC) return;
  if (document.hidden) AC.suspend();
  else if (!S.mute) AC.resume();
});
$('snd').addEventListener('click', () => $('gmute').click());

// ---------- more sound effects ----------
const PEN = [523, 587, 659, 784, 880, 1047, 1175, 1319];
Object.assign(SFX, {
  page() {
    hush(0.32, 1100, 0.045);
  },
  back() {
    hush(0.24, 650, 0.045);
  },
  present() {
    for (let i = 0; i < 4; i++) hush(0.14, 1700 + Math.random() * 1500, 0.05, i * 0.1);
    [659, 784, 988, 1319].forEach((f, i) => bell(f, 0.05, 0.8, 0.42 + i * 0.09));
  },
  orn(i) {
    const f = PEN[(i || 0) % 8];
    bell(f, 0.06, 0.9);
    bell(f * 1.5, 0.03, 0.8, 0.09);
  },
  tick() {
    wood(near(820), 0.03);
  },
  flip() {
    hush(0.16, 1900, 0.05);
    wood(near(500), 0.04, 0.1);
  },
  paper() {
    hush(0.2, 1500, 0.05);
    hush(0.22, 1000, 0.04, 0.16);
  },
  pen() {
    hush(0.07, 2300 + Math.random() * 1200, 0.018, 0, 'bandpass');
  },
  check() {
    bell(784, 0.05, 0.3);
    bell(1175, 0.05, 0.5, 0.09);
  },
  needle() {
    tone(90, 60, 0.12, 0.1);
    for (let i = 0; i < 9; i++) hush(0.025, 3000, 0.05, 0.2 + Math.random() * 1.3);
  },
  boom() {
    tone(near(120), 45, 0.4, 0.07);
    hush(0.7, 1500, 0.045, 0.05);
  },
  secret() {
    [784, 988, 1175, 1568].forEach((f, i) => bell(f, 0.035, 0.7, 0.5 + i * 0.08));
  },
  // one for every secret in the scene
  star() {
    PEN.forEach((f, i) => bell(f, 0.045, 0.7, i * 0.06));
  },
  moon() {
    tone(330, 440, 0.5, 0.06);
    tone(440, 262, 0.8, 0.06, 'sine', 0.5);
  },
  sky() {
    [1047, 1319, 1568, 1976, 2093].forEach((f, i) => bell(f, 0.03, 1, i * 0.14));
  },
  cane() {
    [784, 1047].forEach((f, i) => bell(f, 0.06, 0.6, i * 0.28));
    [784, 1047, 1319].forEach((f, i) => bell(f, 0.04, 0.9, 0.7 + i * 0.1));
  },
  wish() {
    for (let i = 0; i < 10; i++) bell(2200 - i * 120, 0.022, 0.4, i * 0.05);
  },
  santa() {
    for (let i = 0; i < 8; i++) hush(0.09, 6500, 0.07, i * 0.15, 'highpass');
    [659, 659, 659].forEach((f, i) => bell(f, 0.05, 0.4, i * 0.3));
  },
  fire() {
    hush(0.7, 700, 0.16);
    for (let i = 0; i < 9; i++) hush(0.03, 2500, 0.12, 0.15 + Math.random() * 0.8);
  },
  lamp() {
    hush(0.02, 4000, 0.18);
    tone(900, 500, 0.03, 0.08, 'triangle');
  },
  house() {
    [0, 0.16, 0.32].forEach(t => {
      tone(210, 130, 0.08, 0.16, 'triangle', t);
      hush(0.05, 700, 0.12, t);
    });
    tone(300, 420, 0.3, 0.025, 'triangle', 0.6);
  },
  wolf() {
    tone(300, 560, 0.55, 0.05);
    tone(560, 590, 0.9, 0.05, 'sine', 0.52);
    tone(590, 330, 0.8, 0.045, 'sine', 1.38);
  },
  bunnies() {
    for (let i = 0; i < 8; i++) tone(near(260 + (i % 3) * 60), 520, 0.09, 0.06, 'sine', i * 0.17);
  },
  hop() {
    tone(260, 620, 0.12, 0.09);
    wood(784, 0.05, 0.12);
  },
});
Object.assign(SFX, { chair: SFX.hop, trunk: SFX.hop, roof: SFX.hop, snowman: SFX.hop });
// plain buttons share one soft tap
addEventListener('click', e => {
  if (e.target.closest('#arrL,#arrR,#dayB,#nowB,#chips button,#v-wadd button,#wl button,#envs .bxs,.bxs,.play,#secB,#v-box .bxl button'))
    sfx('tap');
});
