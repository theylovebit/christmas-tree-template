'use strict';
/* Starts everything: camera, snow, wind, Santa, ending, main loop. */

function buildAll() {
  buildCoupons();
  buildEnvs();
  buildWatch();
  buildShop();
}
buildEnvs();
buildWatch();
buildShop();
artReady.then(buildShop); // the saved cake and chocolate need the small drawings
// ---------- camera (drag to look around) ----------
let visW = 400, // width of the camera, never more than the scene
  seeW = 400, // what the screen really shows, more than visW on wide screens
  camC = 200,
  camT = 200,
  camV = 0,
  suppress = false;
const pan = { on: false, moved: false, x: 0, c: 0, lx: 0, lt: 0 };
const camLo = () => WX0 + visW / 2,
  camHi = () => WX1 - visW / 2;
const clampC = c => {
  const lo = camLo(),
    hi = camHi();
  return lo > hi ? (WX0 + WX1) / 2 : Math.max(lo, Math.min(hi, c));
};
function stops() {
  const lo = camLo(),
    hi = camHi();
  return lo > hi ? [(WX0 + WX1) / 2] : [lo, clampC(200), hi];
}
function layoutCam() {
  const r = scene.getBoundingClientRect();
  if (!r.width || !r.height) return;
  seeW = (r.width / r.height) * WH;
  visW = Math.min(WX1 - WX0, seeW);
  const aur = scene.querySelector('.aur');
  if (aur) aur.setAttribute('transform', `translate(230 0) scale(${Math.max(1, (seeW / 2 + 40) / 660).toFixed(3)} 1) translate(-230 0)`);
  camT = clampC(camT);
  camC = clampC(camC);
  pxU = r.height / WH;
  slide = visW < WX1 - WX0 - 1;
  scene.classList.toggle('slide', slide);
  $('wide').style.width = slide ? ((WX1 - WX0) * pxU).toFixed(2) + 'px' : '';
  const mid = `${(200 - visW / 2).toFixed(1)} ${WTOP} ${visW.toFixed(1)} ${WH}`;
  $('worldS').setAttribute('viewBox', slide ? `${WX0} ${WTOP} ${WX1 - WX0} ${WH}` : mid);
  $('skyS').setAttribute('viewBox', mid);
  applyCam(true);
}

let pxU = 1, // screen pixels for one unit of the scene
  slide = false, // true when the scene is wider than the screen
  camShown = NaN,
  movedAt = -1e9,
  calmTill = 0; // a page slides over the scene until then
/** Shows camC. Only scrolls the finished picture, nothing is drawn again. */
function applyCam(force) {
  if (!force && Math.abs(camC - camShown) < 0.05) return;
  camShown = camC;
  if (!force) movedAt = performance.now();
  if (slide) scene.scrollLeft = (camC - visW / 2 - WX0) * pxU;
  arrows();
}
function arrows() {
  const lo = camLo(),
    hi = camHi(),
    fit = lo > hi;
  $('arrL').classList.toggle('off', fit || camT <= lo + 8);
  $('arrR').classList.toggle('off', fit || camT >= hi - 8);
}
// a finger scrolls the scene by itself, this only keeps camC up to date
scene.addEventListener(
  'scroll',
  () => {
    if (!slide) return;
    const c = clampC(scene.scrollLeft / pxU + visW / 2 + WX0);
    if (Math.abs(c - camC) * pxU < 1.5) return; // our own scrolling, rounded to whole pixels
    camC = camT = camShown = c;
    movedAt = performance.now();
    camV = 0;
    arrows();
  },
  { passive: true },
);
scene.addEventListener('pointerdown', e => {
  camT = camC;
  camV = 0;
  if (e.pointerType === 'touch' && slide) return; // the browser does it
  pan.on = true;
  pan.moved = false;
  pan.x = pan.lx = e.clientX;
  pan.c = camT;
  pan.lt = performance.now();
  camV = 0;
});
addEventListener('pointermove', e => {
  if (!pan.on) return;
  const dx = e.clientX - pan.x;
  if (!pan.moved && Math.abs(dx) > 6) pan.moved = true;
  if (pan.moved) {
    const k = visW / scene.getBoundingClientRect().width,
      now = performance.now(),
      dtm = Math.max(0.008, (now - pan.lt) / 1000);
    camT = clampC(pan.c - dx * k);
    camV = Math.max(-900, Math.min(900, (-(e.clientX - pan.lx) * k) / dtm));
    pan.lx = e.clientX;
    pan.lt = now;
  }
});
addEventListener('pointerup', () => {
  if (pan.on && pan.moved) {
    suppress = true;
    setTimeout(() => (suppress = false), 60);
  }
  pan.on = false;
});
addEventListener('pointercancel', () => {
  pan.on = false;
});
scene.addEventListener(
  'wheel',
  e => {
    if (!slide) return;
    e.preventDefault();
    camT = clampC(camT + (e.deltaX || e.deltaY) * 0.5);
  },
  { passive: false },
);
addEventListener('keydown', e => {
  if (cur) return;
  if (e.key === 'ArrowLeft') camT = clampC(camT - 120);
  if (e.key === 'ArrowRight') camT = clampC(camT + 120);
});
function stepCam(d) {
  const st = stops();
  if (d < 0) {
    const c = st.filter(v => v < camT - 8);
    camT = c.length ? c[c.length - 1] : st[0];
  } else {
    const c = st.filter(v => v > camT + 8);
    camT = c.length ? c[0] : st[st.length - 1];
  }
}
$('arrL').addEventListener('click', () => stepCam(-1));
$('arrR').addEventListener('click', () => stepCam(1));
// ---------- snow, stars, confetti ----------
const fx = $('fx'),
  cx = fx.getContext('2d'),
  fx2 = $('fx2'),
  cx2 = fx2.getContext('2d');
let FW = 0,
  FH = 0,
  DPR = 1;
function fit() {
  DPR = Math.min(2, devicePixelRatio || 1);
  FW = innerWidth;
  FH = innerHeight;
  fx.width = FW * DPR;
  fx.height = FH * DPR;
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  fx2.width = FW * DPR;
  fx2.height = FH * DPR;
  cx2.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener('resize', () => {
  fit();
  layoutCam();
});
fit();
const snow = Array.from({ length: 70 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1 + Math.random() * 1.6,
  sp: 14 + Math.random() * 26,
  ph: Math.random() * 6.28,
}));
const stars = Array.from({ length: 55 }, () => ({
  x: Math.random(),
  y: Math.random() * 0.4,
  ph: Math.random() * 6.28,
  sp: 1 + Math.random() * 2,
}));
let conf = [];

/** Throws n pieces of confetti from a point. */
function confetti(x, y, n, cols) {
  n = n || 34;
  const C = cols || ['#ff6b6b', '#ffd24a', '#7fd0ff', '#ff9fd0', '#9be37a', '#ffffff'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283,
      s = 90 + Math.random() * 230;
    conf.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 170,
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 14,
      l: 1.6 + Math.random(),
      c: C[Math.floor(Math.random() * C.length)],
    });
  }
}
let rk = [],
  sk = [],
  show = false,
  nextR = 0;
const FWC = ['#ff6b6b', '#ffd24a', '#7fd0ff', '#ff9fd0', '#9be37a', '#c9a6ff', '#ffffff'];
function rocket(x, y) {
  x = x === undefined ? FW * (0.12 + Math.random() * 0.76) : x;
  const ty = y === undefined ? FH * (0.08 + Math.random() * 0.3) : y;
  rk.push({
    x,
    y: FH * 0.8,
    ty,
    vy: -Math.sqrt(2 * 520 * (FH * 0.8 - ty)),
    c: FWC[Math.floor(Math.random() * FWC.length)],
  });
}
function burst(r) {
  const n = innerWidth < 700 ? 46 : 70,
    ring = Math.random() < 0.35,
    m = 130 + Math.random() * 110,
    c2 = FWC[Math.floor(Math.random() * FWC.length)];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      v = ring ? m : m * Math.sqrt(Math.random());
    sk.push({
      x: r.x,
      y: r.y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      l: 1,
      k: 0.55 + Math.random() * 0.3,
      c: i % 3 ? r.c : c2,
    });
  }
}

/** Rockets and sparks for the ending. */
function fireworks(c, dt, t) {
  if (show && !cur && t > nextR) {
    rocket();
    if (Math.random() < 0.35) rocket();
    nextR = t + 450 + Math.random() * 650;
  }
  for (const r of rk) {
    r.vy += 520 * dt;
    r.y += r.vy * dt;
    c.strokeStyle = r.c;
    c.lineWidth = 2.5;
    c.globalAlpha = 0.9;
    c.beginPath();
    c.moveTo(r.x, r.y);
    c.lineTo(r.x, r.y + 16);
    c.stroke();
    if (r.vy >= -20) {
      r.done = 1;
      sfx('boom');
      burst(r);
    }
  }
  rk = rk.filter(r => !r.done);
  for (const q of sk) {
    q.l -= dt * q.k;
    const f = 1 - dt * 1.5;
    q.vx *= f;
    q.vy = q.vy * f + 70 * dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    c.globalAlpha = Math.max(0, q.l);
    c.strokeStyle = q.c;
    c.lineWidth = 2.4;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(q.x, q.y);
    c.lineTo(q.x - q.vx * 0.06, q.y - q.vy * 0.06);
    c.stroke();
  }
  sk = sk.filter(q => q.l > 0);
  c.globalAlpha = 1;
}

/** The ending, once after all presents are open: a few seconds of fireworks. */
function endShow() {
  S.ended = 1;
  save();
  shortShow();
}
let showT = 0;
/** Sends up rockets for 5 seconds. The last sparks are gone about 3 seconds later. */
function shortShow() {
  show = true;
  nextR = 0;
  camT = clampC(200);
  clearTimeout(showT);
  showT = setTimeout(() => (show = false), 5000);
}
// ---------- opening: dark until the star is tapped ----------

let odd = false;
let last = 0,
  shoot = null,
  nextShoot = 4;
// a light breeze all the time, and a proper gust every now and then
let wind = 0,
  gustAt = 9,
  windT = 0, // the wind has its own clock, because it waits while the view moves
  wasMoving = false,
  fx2Busy = true,
  gustL = 0,
  drops = [],
  trail = [];
const san = { on: 0, at: 0, x: 0, dir: 1, y: 100 };

/** Wind: bends the tree and pushes the snow. */
function breeze(T, dt) {
  if (T > gustAt) {
    gustL = 3.8;
    gustAt = T + 11 + Math.random() * 9;
  }
  if (gustL > 0) gustL -= dt;
  const g = gustL > 0 ? Math.sin(Math.PI * (1 - gustL / 3.8)) : 0;
  wind = 0.32 * Math.sin(T * 0.75) + 0.16 * Math.sin(T * 1.9 + 1) + g * g * (1.75 + 0.35 * Math.sin(T * 6));
  const tr = 'rotate(' + (wind * 0.62).toFixed(3) + ' 200 608)';
  $('wind1').setAttribute('transform', tr);
  $('wind2').setAttribute('transform', tr);
}

/** Flies Santa across the screen now and then. */
function santa(T, dt) {
  const e = $('santa');
  if (!san.on) {
    if (!san.at) san.at = T + 10;
    if (T < san.at || $('intro').classList.contains('on')) return;
    san.on = 1;
    san.dir = Math.random() < 0.5 ? 1 : -1;
    san.x = camC - san.dir * (seeW / 2 + 130);
    san.y = 96 + Math.random() * 34;
    e.style.display = '';
  }
  if (san.fast) san.fast = Math.max(0, san.fast - dt);
  san.x += san.dir * (san.fast ? 330 : 74) * dt;
  const y = san.y + Math.sin(T * 1.7) * 7,
    k = FW / seeW,
    sx = (san.x - san.dir * 50 - (camC - seeW / 2)) * k,
    sy = (y + 6 - WTOP) * k;
  e.setAttribute(
    'transform',
    'translate(' +
      san.x.toFixed(1) +
      ' ' +
      y.toFixed(1) +
      ') scale(' +
      san.dir +
      ' 1) rotate(' +
      (-4 + Math.cos(T * 1.7) * 4).toFixed(1) +
      ')',
  );
  if (trail.length < 90)
    for (let i = 0; i < 2; i++)
      trail.push({
        x: sx + (Math.random() - 0.5) * 14,
        y: sy + (Math.random() - 0.5) * 12,
        l: 1,
        r: 0.8 + Math.random() * 1.7,
      });
  if (san.dir > 0 ? san.x > camC + seeW / 2 + 130 : san.x < camC - seeW / 2 - 130) {
    san.on = 0;
    san.at = T + 32 + Math.random() * 28;
    e.style.display = 'none';
  }
}

/** Main loop. Skips the scene while a page covers it. */
function loop(t) {
  const dt = Math.min(0.05, (t - last) / 1000 || 0);
  last = t;
  if (!resting) {
    cx.clearRect(0, 0, FW, FH);
    if (!pan.on) {
      camT = clampC(camT + camV * dt);
      camV *= Math.pow(0.02, dt);
    }
    camC = pan.on && pan.moved ? camT : camC + (camT - camC) * Math.min(1, dt * 6); // stays under the mouse
    applyCam();
    const moving = (slide && performance.now() - movedAt < 160) || performance.now() < calmTill;
    if (moving !== wasMoving) scene.classList.toggle('moving', (wasMoving = moving));
    if (!moving && (!lite || (odd = !odd))) breeze((windT += lite ? dt * 2 : dt), lite ? dt * 2 : dt);
    santa(t / 1000, dt);
    for (const s of stars) {
      cx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin((t / 1000) * s.sp + s.ph));
      cx.fillStyle = '#fff';
      cx.fillRect(s.x * FW, s.y * FH, 1.6, 1.6);
    }
    if (!shoot && t / 1000 > nextShoot) {
      shoot = { x: Math.random() * FW * 0.6 + FW * 0.2, y: Math.random() * FH * 0.18, l: 0 };
    }
    if (shoot) {
      shoot.l += dt;
      const k = shoot.l / 2,
        x = shoot.x + k * 260,
        y = shoot.y + k * 130,
        g = cx.createLinearGradient(x, y, x - 90, y - 45);
      shoot.px = x;
      shoot.py = y;
      g.addColorStop(0, '#ffffffcc');
      g.addColorStop(1, '#ffffff00');
      cx.globalAlpha = Math.max(0, 1 - k);
      cx.strokeStyle = g;
      cx.lineWidth = 2;
      cx.beginPath();
      cx.moveTo(x, y);
      cx.lineTo(x - 90, y - 45);
      cx.stroke();
      if (k >= 1) {
        shoot = null;
        nextShoot = t / 1000 + 9 + Math.random() * 8;
      }
    }
    cx.globalAlpha = 0.85;
    cx.fillStyle = '#fff';
    for (const q of trail) {
      q.l -= dt * 0.75;
      q.y += 16 * dt;
      cx.globalAlpha = Math.max(0, q.l);
      cx.fillStyle = '#ffe9a8';
      cx.beginPath();
      cx.arc(q.x, q.y, q.r, 0, 6.283);
      cx.fill();
    }
    trail = trail.filter(q => q.l > 0);
    for (const q of drops) {
      q.v = Math.min(130, q.v + 90 * dt);
      q.y += q.v * dt;
      q.x += Math.sin(t / 350 + q.p) * 24 * dt;
      cx.globalAlpha = 1;
      cx.font = '22px serif';
      cx.fillText(q.e, q.x, q.y);
    }
    drops = drops.filter(q => q.y < FH + 30);
    cx.globalAlpha = 0.85;
    cx.fillStyle = '#fff';
    for (const f of snow) {
      f.x += Math.max(0, wind - 0.3) * 0.085 * dt * (f.r - 0.2);
      if (f.x > 1.03) f.x -= 1.06;
      f.y += (f.sp * dt) / FH;
      if (f.y > 1.02) {
        f.y = -0.02;
        f.x = Math.random();
      }
      cx.beginPath();
      cx.arc(f.x * FW + Math.sin(t / 1000 + f.ph) * 14, f.y * FH, f.r, 0, 6.283);
      cx.fill();
    }
  }
  const busy = conf.length || show || rk.length || sk.length;
  if (busy || fx2Busy) cx2.clearRect(0, 0, FW, FH);
  if (!!busy !== fx2Busy) fx2.style.display = (fx2Busy = !!busy) ? '' : 'none'; // an empty layer costs time too
  for (const p of conf) {
    p.vy += 520 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.r += p.vr * dt;
    p.l -= dt;
    cx2.globalAlpha = Math.max(0, Math.min(1, p.l));
    cx2.save();
    cx2.translate(p.x, p.y);
    cx2.rotate(p.r);
    cx2.fillStyle = p.c;
    cx2.fillRect(-4, -2, 8, 4);
    cx2.restore();
  }
  cx2.globalAlpha = 1;
  conf = conf.filter(p => p.l > 0);
  if (show || rk.length || sk.length) fireworks(cx2, dt, t);
  cx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

treeSvg();
renderGifts();
secretUi();
layoutCam();
if (!S.lit && !Object.keys(S.opened).length) introShow();
if (Object.keys(S.opened).length) {
  hintGone = true;
  $('hint').classList.add('off');
} else $('hint').textContent = 'start with the letter 💌 · drag to look around';

/**
 * Light mode for slow phones: if the tree runs below 32 frames per second, the small extras stop moving
 * (branches, plain baubles, snow sparkles), there is less snow, and the wind moves every second frame.
 */
let lite = false,
  checking = true;
function checkSpeed(tries) {
  checking = true;
  let n = 0;
  const from = performance.now();
  (function count() {
    if (cur || document.hidden || $('intro').classList.contains('on'))
      return setTimeout(checkSpeed, 4000, tries);
    n++;
    const t = performance.now() - from;
    if (t < 3000) return requestAnimationFrame(count);
    if (n / (t / 1000) >= 32) return (checking = false);
    if (tries > 1) return setTimeout(checkSpeed, 1500, tries - 1); // check twice, a phone can be busy right after opening
    lite = true;
    scene.classList.add('lite');
    snow.length = Math.min(snow.length, 28);
  })();
}
setTimeout(checkSpeed, 2500, 2);
/** Coming back to the main page is a good moment to look again. */
function recheckSpeed() {
  if (lite || checking) return;
  checking = true;
  setTimeout(checkSpeed, 2500, 2);
}

// offline copy, only on the real website
if ('serviceWorker' in navigator && location.protocol === 'https:' && !EMB)
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
