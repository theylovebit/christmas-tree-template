'use strict';
/* Sound effects, generated with the Web Audio API. No audio files. */

let AC = null;
function ac() {
  if (S.mute) return null;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    return AC;
  } catch (e) {
    return null;
  }
}
/** Soft air: fades in and out, no hard start. Used for paper. */
function hush(d, f, v, at, type) {
  const A = ac();
  if (!A) return;
  const n = Math.ceil(A.sampleRate * d),
    b = A.createBuffer(1, n, A.sampleRate),
    q = b.getChannelData(0);
  for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / n) ** 2;
  const s = A.createBufferSource(),
    l = A.createBiquadFilter(),
    g = A.createGain();
  s.buffer = b;
  l.type = type || 'lowpass';
  l.frequency.value = f;
  g.gain.value = v * (S.soft ? 0.35 : 1);
  s.connect(l);
  l.connect(g);
  g.connect(A.destination);
  s.start(A.currentTime + (at || 0));
}
/** One soft note. It fades in for a moment, so there is no click. */
function tone(f0, f1, d, v, w, at) {
  const A = ac();
  if (!A) return;
  const o = A.createOscillator(),
    g = A.createGain(),
    t = A.currentTime + (at || 0),
    top = v * (S.soft ? 0.35 : 1);
  o.type = w || 'sine';
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + d);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(top, t + Math.min(0.012, d / 4));
  g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  o.connect(g);
  g.connect(A.destination);
  o.start(t);
  o.stop(t + d + 0.02);
}
/** A small bell. */
const bell = (f, v, d, at) => {
  tone(f, f, d, v, 'sine', at);
  tone(f * 2.76, f * 2.76, d * 0.45, v * 0.22, 'sine', at);
};
/** A wooden bar, like a marimba. */
const wood = (f, v, at) => {
  tone(f, f, 0.34, v, 'sine', at);
  tone(f * 3.9, f * 3.9, 0.07, v * 0.35, 'sine', at);
};
const near = f => f * (0.94 + Math.random() * 0.12); // a little different every time
const NOTES = [523, 587, 659, 784, 880, 1047];
let dabN = 0;

/** Every sound by name. Each game has its own set. */
const SFX = {
  // shared
  tear() {
    hush(0.16, 1500, 0.045);
    hush(0.2, 1200, 0.05, 0.11);
    hush(0.26, 900, 0.035, 0.24);
  },
  lights() {
    [392, 523, 659, 784, 1047, 1319].forEach((f, i) => bell(f, 0.05, 1.1, i * 0.13));
  },
  tap() {
    wood(near(620), 0.06);
  },
  // gummy bears
  squish() {
    tone(near(300), 120, 0.11, 0.13);
    hush(0.09, 1400, 0.09);
    tone(near(520), 760, 0.06, 0.04, 'sine', 0.06);
  },
  bonk() {
    tone(170, 90, 0.2, 0.2, 'triangle');
    wood(230, 0.08);
  },
  // Coca-Cola
  bubble() {
    const f = near(300);
    tone(f, f * 1.9, 0.075, 0.07);
    tone(f * 1.5, f * 2.6, 0.05, 0.03, 'sine', 0.05);
  },
  coin() {
    bell(1047, 0.045, 0.16);
    bell(1397, 0.05, 0.34, 0.07);
  },
  spill() {
    tone(260, 90, 0.32, 0.12);
    hush(0.8, 1800, 0.07);
    [0.18, 0.3, 0.39, 0.52].forEach(t => tone(near(420), 700, 0.05, 0.035, 'sine', t));
  },
  // cake
  plop() {
    tone(near(560), 190, 0.1, 0.12);
    tone(260, 420, 0.07, 0.06, 'sine', 0.09);
  },
  nope() {
    tone(247, 233, 0.13, 0.09, 'triangle');
    tone(196, 175, 0.22, 0.09, 'triangle', 0.14);
  },
  stir() {
    hush(0.3, 650, 0.13);
  },
  oven() {
    bell(1568, 0.08, 1.2);
  },
  burnt() {
    hush(0.9, 3000, 0.05, 0, 'highpass');
    tone(150, 80, 0.4, 0.1, 'triangle');
  },
  thud() {
    tone(150, 62, 0.16, 0.24);
    hush(0.12, 500, 0.12);
  },
  dab() {
    tone(NOTES[dabN], NOTES[dabN], 0.16, 0.06, 'triangle');
    dabN = (dabN + 1) % NOTES.length;
  },
  chime() {
    [659, 880, 1109].forEach((f, i) => bell(f, 0.05, 0.5, i * 0.08));
  },
  // chocolate
  glug() {
    const f = 130 + Math.random() * 60;
    tone(f, f * 1.9, 0.11, 0.08);
  },
  crunch() {
    for (let i = 0; i < 4; i++) hush(0.035, 2600 + Math.random() * 1500, 0.11, i * 0.032);
  },
  snap() {
    hush(0.03, 5000, 0.16);
    tone(330, 140, 0.05, 0.12, 'triangle');
    wood(440, 0.05, 0.1);
    wood(554, 0.05, 0.19);
  },
  wrap() {
    for (let i = 0; i < 6; i++) hush(0.13, 1800 + Math.random() * 1600, 0.045, i * 0.085);
  },
  // Ferrero and Raffaello
  drop() {
    tone(near(240), 170, 0.09, 0.1);
  },
  wood(k) {
    wood([294, 349, 440, 523, 659][k - 1] || 294, 0.13);
    wood([440, 523, 659, 784, 988][k - 1] || 440, 0.08, 0.07);
    if (k === 5) [1175, 1319, 1568, 1976].forEach((f, i) => bell(f, 0.05, 0.7, 0.2 + i * 0.09));
  },
  // snack box
  pack() {
    hush(0.1, 1500, 0.06);
    tone(near(210), 130, 0.08, 0.1, 'sine', 0.05);
  },
  lid() {
    tone(130, 70, 0.18, 0.22);
    hush(0.25, 1200, 0.05, 0.16);
    [523, 784].forEach((f, i) => bell(f, 0.05, 0.5, 0.4 + i * 0.12));
  },
  // endings: every game has its own little tune
  win(kind) {
    const T = {
      slice: ['wood', [523, 523, 784, 659, 1047], 0.09],
      fly: ['bell', [784, 988, 1175, 1568], 0.08],
      bake: ['bell', [523, 659, 784, 659, 1047], 0.15],
      choco: ['wood', [392, 494, 587, 784, 740, 784], 0.12],
      merge: ['bell', [659, 784, 1047, 1319, 1568, 2093], 0.09],
    }[kind] || ['bell', NOTES, 0.1];
    T[1].forEach((f, i) => (T[0] === 'wood' ? wood(f, 0.12, i * T[2]) : bell(f, 0.07, 0.5, i * T[2])));
  },
  lose(kind) {
    const k = { slice: 1, fly: 0.84, merge: 0.75 }[kind] || 1;
    [440, 370, 294].forEach((f, i) => tone(f * k, f * k * 0.97, 0.28, 0.08, 'triangle', i * 0.17));
  },
};
function sfx(n, k) {
  if (SFX[n]) SFX[n](k);
}
const muteUi = () => {
  for (const id of ['gmute', 'snd']) {
    $(id).textContent = S.mute ? '🔇' : S.soft ? '🔉' : '🔊';
    $(id).setAttribute('aria-pressed', !!S.mute);
  }
};
$('gmute').addEventListener('click', () => {
  if (S.mute) {
    S.mute = 0;
    S.soft = 0;
  } else if (S.soft) S.mute = 1;
  else S.soft = 1;
  save();
  muteUi();
  sfx('tap');
});
muteUi();
