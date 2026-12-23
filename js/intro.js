'use strict';
/* Opening: everything is dark except the star and the outline of the tree.
   Tapping sends light out of the star, and the world appears as the light reaches it. */

const intro = { on: false, from: 0, lit: 0, lamps: [] };

/** Points of the tree outline in scene coordinates: down the left side, or mirrored for the right side. */
function treeOutline(side) {
  const pts = [[200, 74]];
  TIERS.forEach(([, bot, w], i) => {
    pts.push([200 + side * w, bot]);
    if (i < TIERS.length - 1) pts.push([200 + side * w * 0.78, bot + 7]);
  });
  pts.push([200 + side * 22, 554], [200 + side * 22, 604]);
  return pts;
}

/** Shows the dark screen. Used on the first visit and after a reset. */
function introShow() {
  const el = $('intro');
  el.classList.remove('go');
  el.classList.add('on');
  scene.classList.add('unlit');
  scene.querySelectorAll('.lit').forEach(e => e.classList.remove('lit'));
  camT = camC = clampC(200);
  intro.lit = 0;
  intro.from = performance.now();
  if (!intro.on) {
    intro.on = true;
    requestAnimationFrame(introLoop);
  }
}

/** The star was tapped: start the light. */
function introGo() {
  const el = $('intro');
  if (!el.classList.contains('on') || intro.lit) return;
  el.classList.add('go');
  intro.lit = performance.now();
  S.lit = 1;
  save();
  sfx('lights');
  // every bulb switches on when the light gets to it
  const s = $('star').getBoundingClientRect(),
    sx = s.left + s.width / 2,
    sy = s.top + s.height / 2;
  intro.lamps = [...scene.querySelectorAll('.lt')]
    .map(e => {
      const r = e.getBoundingClientRect();
      return { e, d: Math.hypot(r.left - sx, r.top - sy) };
    })
    .sort((a, b) => a.d - b.d);
  confetti(sx, sy, 40, ['#ffd24a', '#ffe9a8', '#fff']);
}

function introLoop(now) {
  const el = $('intro');
  if (!el.classList.contains('on')) {
    intro.on = false;
    return;
  }
  requestAnimationFrame(introLoop);
  const cv = $('introC'),
    dpr = Math.min(2, devicePixelRatio || 1),
    W = innerWidth,
    H = innerHeight,
    box = scene.getBoundingClientRect(),
    u = box.height / WH,
    m = { a: u, d: u, e: box.width / 2 - camC * u, f: -WTOP * u };
  if (!u) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const c = cv.getContext('2d'),
    X = x => m.a * x + m.e,
    Y = y => m.d * y + m.f,
    k = m.a,
    sx = X(200),
    sy = Y(62),
    age = (now - intro.from) / 1000,
    t = intro.lit ? (now - intro.lit) / 1000 : 0,
    pulse = 0.5 + 0.5 * Math.sin(now / 520);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, W, H);
  c.fillStyle = '#03060f';
  c.fillRect(0, 0, W, H);

  // faint light around the star, enough to guess the tree
  let g = c.createRadialGradient(sx, sy, 0, sx, sy, (150 + pulse * 26) * k);
  g.addColorStop(0, 'rgba(255,214,120,.42)');
  g.addColorStop(0.4, 'rgba(255,190,90,.12)');
  g.addColorStop(1, 'rgba(255,190,90,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);

  // the outline draws itself from the top down, brighter near the star
  const drawn = Math.min(1, Math.max(0, (age - 0.35) / 2.2)),
    fade = 1 - Math.min(1, t / 0.9);
  g = c.createLinearGradient(0, sy, 0, Y(612));
  g.addColorStop(0, 'rgba(255,226,160,.95)');
  g.addColorStop(0.3, 'rgba(170,200,255,.55)');
  g.addColorStop(1, 'rgba(120,150,220,.2)');
  c.strokeStyle = g;
  c.lineWidth = 1.8;
  c.lineJoin = c.lineCap = 'round';
  c.globalAlpha = fade;
  for (const side of [-1, 1]) {
    const pts = treeOutline(side).map(p => [X(p[0]), Y(p[1])]);
    let left = pts.reduce(
      (a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0),
      0,
    );
    left *= drawn;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length && left > 0; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]),
        u = Math.min(1, left / d);
      c.lineTo(
        pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u,
        pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u,
      );
      left -= d;
    }
    c.stroke();
  }
  c.globalAlpha = 1;

  // the star
  const flare = intro.lit ? Math.max(0, 1 - t / 0.8) : 0,
    r = (24 + pulse * 1.5 + flare * 16) * k;
  c.save();
  c.translate(sx, sy);
  c.shadowColor = '#ffd24a';
  c.shadowBlur = 22 + pulse * 16 + flare * 40;
  c.fillStyle = '#ffd95e';
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.44 : r;
    c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  c.fill();
  c.restore();
  if (!intro.lit) {
    // a ring that keeps growing says "tap here"
    const q = (now / 1700) % 1;
    c.strokeStyle = 'rgba(255,233,168,' + (1 - q) * 0.75 + ')';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(sx, sy, (26 + q * 34) * k, 0, 7);
    c.stroke();
  }
  $('introT').style.transform = 'translate(' + (sx + 54 * k) + 'px,' + sy + 'px) translateY(-50%)';

  // light spreading out: cut a soft, growing hole in the dark
  if (intro.lit) {
    const far = Math.hypot(Math.max(sx, W - sx), H) + 160,
      u = Math.min(1, Math.max(0, (t - 0.25) / 2.7)),
      R = far * u * u * (3 - 2 * u) * 1.12;
    if (R > 1) {
      c.globalCompositeOperation = 'destination-out';
      g = c.createRadialGradient(sx, sy, Math.max(0, R - 150), sx, sy, R);
      g.addColorStop(0, '#000');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(sx, sy, R, 0, 7);
      c.fill();
      // golden edge
      c.globalCompositeOperation = 'source-over';
      g = c.createRadialGradient(sx, sy, Math.max(0, R - 110), sx, sy, R + 20);
      g.addColorStop(0, 'rgba(255,214,120,0)');
      g.addColorStop(0.65, 'rgba(255,214,120,' + 0.3 * (1 - u) + ')');
      g.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
    }
    while (intro.lamps.length && intro.lamps[0].d < R - 60) intro.lamps.shift().e.classList.add('lit');
    if (u >= 1) {
      scene.classList.remove('unlit');
      el.classList.remove('on', 'go');
    }
  }
}

$('intro').addEventListener('click', introGo);
$('intro').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    introGo();
  }
});
