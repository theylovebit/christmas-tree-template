'use strict';
/* Living sky over two places: sun, moon phase, clocks, night shadow, flight path. */

const SYN = 29.530588853,
  NEW0 = Date.UTC(2000, 0, 6, 18, 14);

/** Moon phase from 0 (new) to 1. 0.5 is full. */
function moonF(d) {
  return ((((d - NEW0) / 86400000 / SYN) % 1) + 1) % 1;
}
function moonName(f) {
  return f < 0.03 || f > 0.97
    ? 'New moon'
    : f < 0.22
      ? 'Waxing crescent'
      : f < 0.28
        ? 'First quarter'
        : f < 0.47
          ? 'Waxing gibbous'
          : f < 0.53
            ? 'Full moon'
            : f < 0.72
              ? 'Waning gibbous'
              : f < 0.78
                ? 'Last quarter'
                : 'Waning crescent';
}
function moonSvg(f) {
  const r = 44,
    k = Math.cos(2 * Math.PI * f),
    rx = Math.abs(k) * r,
    sw = k > 0 ? 0 : 1;
  const lit = `M0 -${r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(1)} ${r} 0 0 ${sw} 0 -${r}Z`;
  return `<defs><radialGradient id="mg"><stop offset="0" stop-color="#fff6d8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient><clipPath id="mc"><circle r="${r}"/></clipPath></defs><circle r="66" fill="url(#mg)"/><circle r="${r}" fill="#1c2748"/><g clip-path="url(#mc)"><path d="${lit}" fill="#fff3d0" transform="${f >= 0.5 ? 'scale(-1 1)' : ''}"/><g fill="#d9c99a" opacity=".5"><circle cx="-12" cy="-14" r="8"/><circle cx="14" cy="6" r="6"/><circle cx="-6" cy="18" r="9"/><circle cx="20" cy="-20" r="4"/></g></g><circle r="${r}" fill="none" stroke="#ffffff22"/>`;
}
const tzFmt = {};
function tzParts(tz, d) {
  const f = (tzFmt[tz] =
      tzFmt[tz] ||
      new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hourCycle: 'h23',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
      })),
    p = Object.fromEntries(
      f
        .formatToParts(d)
        .filter(x => x.type !== 'literal')
        .map(x => [x.type, +x.value]),
    );
  return p;
}
const tzOff = (tz, d) => {
  const p = tzParts(tz, d);
  return Math.round(
    (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) -
      (d.getTime() - (d.getTime() % 1000))) /
      60000,
  );
};
const GL = {
  lat0: 15,
  lon0: 2,
  roll: 38,
  pitch: 23,
  sq: 0.8,
  raf: 0,
  off: 0,
  play: 0,
  ovT: 0,
  ov: null,
  last: 0,
};
const D2R = Math.PI / 180;

/** Longitude and latitude to a point on the tilted planet. z below 0 means it is on the far side. */
function gProj(lon, lat, rad) {
  rad = rad || 1;
  const f = lat * D2R,
    l = (lon - GL.lon0) * D2R,
    f0 = GL.lat0 * D2R,
    x = Math.cos(f) * Math.sin(l),
    y = Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(l),
    z = Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(l),
    cr = Math.cos(GL.roll * D2R),
    sr = Math.sin(GL.roll * D2R),
    cp = Math.cos(GL.pitch * D2R),
    sp = Math.sin(GL.pitch * D2R),
    X = x * cr - y * sr,
    Y = x * sr + y * cr;
  return { x: rad * X, y: rad * (Y * cp + z * sp), z: rad * (z * cp - Y * sp) };
}
function vec(lat, lon) {
  const f = lat * D2R,
    l = lon * D2R;
  return [Math.cos(f) * Math.cos(l), Math.cos(f) * Math.sin(l), Math.sin(f)];
}

/** Where on Earth the sun is overhead at this moment. */
function sunPos(d) {
  const doy =
      (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) /
      864e5,
    dec = -23.44 * Math.cos(((2 * Math.PI) / 365) * (doy + 10)),
    h = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
  let lon = (12 - h) * 15;
  lon = ((lon + 540) % 360) - 180;
  return { lat: dec, lon };
}

/** Height of the sun above the horizon at a place, in degrees. */
function elev(c, sp) {
  const a = vec(c.lat, c.lon),
    b = vec(sp.lat, sp.lon);
  return Math.asin(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) / D2R;
}
function phase(c, d) {
  const a = elev(c, sunPos(d)),
    am = tzParts(c.tz, d).hour < 12;
  return a > 10
    ? { a, ic: '☀️', t: 'daytime' }
    : a > -1
      ? { a, ic: am ? '🌅' : '🌇', t: am ? 'sunrise' : 'sunset' }
      : a > -9
        ? { a, ic: am ? '🌅' : '🌆', t: am ? 'almost morning' : 'getting dark' }
        : { a, ic: '🌙', t: 'night' };
}
// shadow of the night, worked out small and stretched (it is soft anyway)
function gOverlay(sp) {
  const R = 80,
    n = 160,
    cv = GL.ov || (GL.ov = document.createElement('canvas'));
  cv.width = cv.height = n;
  const x = cv.getContext('2d'),
    im = x.createImageData(n, n),
    sv = gProj(sp.lon, sp.lat);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const nx = (i + 0.5 - R) / R,
        ny = -(j + 0.5 - R) / R,
        r2 = nx * nx + ny * ny,
        nz = Math.sqrt(Math.max(0, 1 - r2)),
        k = r2 > 1 ? 1 / Math.sqrt(r2) : 1,
        dot = nx * k * sv.x + ny * k * sv.y + nz * sv.z,
        a = Math.asin(Math.max(-1, Math.min(1, dot))) / D2R,
        o = (j * n + i) * 4,
        q = Math.max(0, Math.min(1, (4 - a) / 18)),
        nn = q * q * (3 - 2 * q),
        tw = Math.exp(-(a / 7) * (a / 7)) * (1 - nn),
        tot = nn + tw || 1;
      im.data[o] = (6 * nn + 255 * tw) / tot;
      im.data[o + 1] = (12 * nn + 120 * tw) / tot;
      im.data[o + 2] = (42 * nn + 80 * tw) / tot;
      im.data[o + 3] = Math.min(1, Math.max(0.74 * nn, 0.42 * tw)) * 255;
    }
  x.putImageData(im, 0, 0);
}
function drawHouse(c, x, y, sc, wall, roof, lit, bob) {
  c.save();
  c.translate(x, y + bob);
  c.scale(sc, sc);
  c.fillStyle = '#00000040';
  c.beginPath();
  c.ellipse(0, 1, 17, 4, 0, 0, 7);
  c.fill();
  c.fillStyle = wall;
  c.fillRect(-14, -21, 28, 21);
  c.fillStyle = '#00000018';
  c.fillRect(2, -21, 12, 21);
  c.fillStyle = '#8a5a3a';
  c.fillRect(6, -37, 6, 11);
  c.fillStyle = roof;
  c.beginPath();
  c.moveTo(-19, -20);
  c.lineTo(0, -38);
  c.lineTo(19, -20);
  c.closePath();
  c.fill();
  c.fillStyle = '#fff';
  c.globalAlpha = 0.85;
  c.beginPath();
  c.moveTo(-19, -20);
  c.lineTo(0, -38);
  c.lineTo(19, -20);
  c.lineTo(15, -20);
  c.lineTo(0, -33);
  c.lineTo(-15, -20);
  c.closePath();
  c.fill();
  c.globalAlpha = 1;
  if (lit) {
    c.shadowColor = '#ffd98a';
    c.shadowBlur = 10;
  }
  c.fillStyle = lit ? '#fff0b0' : '#bfe0ff';
  c.fillRect(-10, -15, 8, 8);
  c.shadowBlur = 0;
  c.strokeStyle = '#7a4a1a';
  c.lineWidth = 0.9;
  c.beginPath();
  c.moveTo(-6, -15);
  c.lineTo(-6, -7);
  c.moveTo(-10, -11);
  c.lineTo(-2, -11);
  c.stroke();
  c.fillStyle = '#6b3a1e';
  c.fillRect(3, -13, 7, 13);
  c.fillStyle = '#ffd24a';
  c.beginPath();
  c.arc(8.5, -6, 0.9, 0, 7);
  c.fill();
  c.restore();
}
const LIGHTS = [
  [40.4, -3.7],
  [51.5, -0.1],
  [41.9, 12.5],
  [52.5, 13.4],
  [33.6, -7.6],
  [36.8, 3],
  [36.8, 10.2],
  [30, 31.2],
  [14.7, -17.4],
  [6.5, 3.4],
  [5.3, -4],
  [9.1, 7.4],
  [-4.3, 15.3],
  [-1.3, 36.8],
  [-26.2, 28],
  [-33.9, 18.4],
  [15.5, 32.5],
  [38, 23.7],
  [41, 29],
  [9, 38.7],
  [12.6, -8],
  [13.5, 2.1],
  [4, 9.7],
  [45.5, 9.2],
  [43.3, 5.4],
  [50.1, 14.4],
  [0.4, 9.45],
  [-15.4, 28.3],
];
const SKY = [
  [-16, '060c22', '13255a'],
  [-8, '101a48', '4a3f86'],
  [-2, '2a3280', 'd0657a'],
  [4, '4468b8', 'ffae6e'],
  [13, '3f86dd', 'c4e2f7'],
  [30, '2c7be0', 'a6dbff'],
];
function skyCol(a) {
  let i = 0;
  while (i < SKY.length - 2 && a > SKY[i + 1][0]) i++;
  const p = SKY[i],
    q = SKY[i + 1],
    u = Math.max(0, Math.min(1, (a - p[0]) / (q[0] - p[0]))),
    h = (s, k) => parseInt(s.substr(k * 2, 2), 16),
    m = (s, t) => 'rgb(' + [0, 1, 2].map(k => Math.round(h(s, k) + (h(t, k) - h(s, k)) * u)).join() + ')';
  return [m(p[1], q[1]), m(p[2], q[2])];
}
const gStars = Array.from({ length: 90 }, (_, i) => [
    Math.abs(Math.sin(i * 127.1 + 3) * 43758.5) % 1,
    Math.abs(Math.sin(i * 311.7 + 9) * 24634.6) % 1,
    0.6 + (i % 4) * 0.35,
    i,
  ]),
  gClouds = [
    [0.1, 0.3, 1, 5],
    [0.62, 0.2, 0.8, 8],
    [0.36, 0.44, 0.65, 6.5],
  ];
function gCloud(c, x, y, k) {
  for (const [a, b, r] of [
    [-34, 4, 17],
    [-14, -7, 23],
    [12, -3, 20],
    [33, 5, 15],
    [0, 8, 20],
  ]) {
    c.beginPath();
    c.arc(x + a * k, y + b * k, r * k, 0, 7);
    c.fill();
  }
}
function gPlane(c, x, y, a, k) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(k, k);
  c.fillStyle = '#fff';
  c.shadowColor = '#0008';
  c.shadowBlur = 5;
  c.beginPath();
  c.moveTo(13, 0);
  c.quadraticCurveTo(11, -2.6, 5, -2.4);
  c.lineTo(-2, -11);
  c.lineTo(-5, -11);
  c.lineTo(-1.5, -2.2);
  c.lineTo(-8, -2);
  c.lineTo(-11, -5.5);
  c.lineTo(-13, -5.5);
  c.lineTo(-11.5, 0);
  c.lineTo(-13, 5.5);
  c.lineTo(-11, 5.5);
  c.lineTo(-8, 2);
  c.lineTo(-1.5, 2.2);
  c.lineTo(-5, 11);
  c.lineTo(-2, 11);
  c.lineTo(5, 2.4);
  c.quadraticCurveTo(11, 2.6, 13, 0);
  c.fill();
  c.restore();
}

/** Distance between the two places, for the label on the flight path. */
const kmApart = (() => {
  const a = vec(PLACE_A.lat, PLACE_A.lon),
    b = vec(PLACE_B.lat, PLACE_B.lon),
    dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  return (Math.round((Math.acos(Math.max(-1, Math.min(1, dot))) * 6371) / 10) * 10).toLocaleString('en') + ' km';
})();

/** Draws one frame of the moon page. */
function gDraw(now) {
  const cv = $('globe'),
    W = cv.clientWidth,
    H = cv.clientHeight;
  if (!W || !H) return;
  const dpr = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const c = cv.getContext('2d'),
    d = new Date(Date.now() + GL.off),
    R = Math.min(W * 0.86, H * 1.05, 680),
    sq = (GL.sq = Math.min(0.8, (H * 0.43) / R)),
    cx = W / 2,
    cy = H - 36,
    top = cy - R * sq,
    sp = sunPos(d),
    mid = { lat: 15, lon: 2 },
    a = (elev(PLACE_A, sp) + elev(PLACE_B, sp)) / 2,
    P = (lon, lat, r) => {
      const q = gProj(lon, lat, r);
      return { x: cx + q.x * R, y: cy - q.y * R * sq, z: q.z };
    };
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  // sky
  const sk = skyCol(a);
  let g = c.createLinearGradient(0, 0, 0, top + R * 0.25);
  g.addColorStop(0, sk[0]);
  g.addColorStop(1, sk[1]);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  const night = Math.max(0, Math.min(1, (-a - 1) / 9)),
    day = Math.max(0, Math.min(1, (a + 2) / 10));
  if (night > 0) {
    c.fillStyle = '#fff';
    for (const [x, y, r, i] of gStars) {
      c.globalAlpha = night * (0.35 + 0.5 * Math.abs(Math.sin(now / 900 + i)));
      c.beginPath();
      c.arc(x * W, y * (top + 30), r, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  // sun and moon take turns on the same arc
  const sh =
      (((d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600 + mid.lon / 15) % 24) + 24) % 24,
    y0 = Math.max(178, Math.min(P(PLACE_A.lon, PLACE_A.lat).y - 46, top + R * 0.02) - 152),
    hh = Math.max(22, y0 - 196),
    at = f => ({ x: W * (0.12 + 0.76 * f), y: y0 - Math.sin(Math.PI * f) * hh }),
    fs = (sh - 6) / 12,
    fm = ((sh + 6) % 24) / 12;
  c.strokeStyle = '#ffffff';
  c.globalAlpha = 0.16;
  c.lineWidth = 1.5;
  c.setLineDash([2, 8]);
  c.beginPath();
  for (let i = 0; i <= 40; i++) {
    const q = at(i / 40);
    i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y);
  }
  c.stroke();
  c.setLineDash([]);
  c.globalAlpha = 1;
  if (fs > -0.08 && fs < 1.08) {
    const q = at(fs),
      al = Math.min(1, Math.max(0, (a + 7) / 6)),
      low = Math.max(0, Math.min(1, (18 - a) / 18));
    c.globalAlpha = al;
    g = c.createRadialGradient(q.x, q.y, 10, q.x, q.y, 95);
    g.addColorStop(0, low > 0.5 ? '#ffb35acc' : '#fff2b0cc');
    g.addColorStop(1, '#ffd98a00');
    c.fillStyle = g;
    c.beginPath();
    c.arc(q.x, q.y, 95, 0, 7);
    c.fill();
    c.save();
    c.translate(q.x, q.y);
    c.rotate(now / 9000);
    c.strokeStyle = '#ffe27a';
    c.lineWidth = 4;
    c.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      c.rotate(Math.PI / 6);
      c.beginPath();
      c.moveTo(38, 0);
      c.lineTo(i % 2 ? 46 : 51, 0);
      c.stroke();
    }
    c.restore();
    c.fillStyle = 'rgb(255,' + Math.round(222 - 70 * low) + ',' + Math.round(92 - 30 * low) + ')';
    c.beginPath();
    c.arc(q.x, q.y, 29, 0, 7);
    c.fill();
    c.fillStyle = '#ffffff50';
    c.beginPath();
    c.arc(q.x - 8, q.y - 9, 9, 0, 7);
    c.fill();
    c.globalAlpha = 1;
  }
  const mo = $('moonSvg'),
    mq = at(Math.min(1.08, fm)),
    ma = fm < 1.08 ? Math.max(0, Math.min(1, (-a - 1) / 7)) : 0;
  mo.style.opacity = ma.toFixed(2);
  mo.style.transform = 'translate(' + mq.x.toFixed(1) + 'px,' + mq.y.toFixed(1) + 'px)';
  if (day > 0) {
    c.fillStyle = '#fff';
    for (const [x, y, k, v] of gClouds) {
      c.globalAlpha = 0.7 * day;
      gCloud(c, ((x * W + (now / 1000) * v) % (W + 160)) - 80, 90 + y * (top - 60), k);
    }
    c.globalAlpha = 1;
  }
  // planet: a big flattened curve along the bottom
  c.save();
  c.translate(cx, cy);
  c.scale(1, sq);
  g = c.createRadialGradient(0, 0, R * 0.97, 0, 0, R * 1.13);
  g.addColorStop(0, day > 0.5 ? '#ffffffb0' : '#8fc2ffb0');
  g.addColorStop(1, '#8fc2ff00');
  c.fillStyle = g;
  c.beginPath();
  c.arc(0, 0, R * 1.13, 0, 7);
  c.fill();
  g = c.createRadialGradient(-R * 0.25, -R * 0.55, R * 0.1, 0, 0, R);
  g.addColorStop(0, '#4f97f5');
  g.addColorStop(0.7, '#2559c0');
  g.addColorStop(1, '#1c449c');
  c.fillStyle = g;
  c.beginPath();
  c.arc(0, 0, R, 0, 7);
  c.fill();
  c.beginPath();
  c.arc(0, 0, R, 0, 7);
  c.clip();
  const land = landPath();
  c.save();
  c.scale(R, R);
  c.translate(0, 3.5 / R);
  c.fillStyle = '#2f7a48';
  c.fill(land);
  c.translate(0, -3.5 / R);
  c.fillStyle = '#66c47c';
  c.fill(land);
  c.strokeStyle = '#b4eebb';
  c.lineWidth = 1 / R;
  c.stroke(land);
  c.restore();
  // a sandy Sahara, just a hint
  {
    const q = gProj(10, 23);
    c.save();
    c.translate(q.x * R, -q.y * R);
    c.rotate(-GL.roll * D2R);
    g = c.createRadialGradient(0, 0, 0, 0, 0, R * 0.36);
    g.addColorStop(0, '#f0cf86cc');
    g.addColorStop(0.6, '#f0cf8677');
    g.addColorStop(1, '#f0cf8600');
    c.scale(1, 0.42);
    c.fillStyle = g;
    c.globalCompositeOperation = 'source-atop';
    c.beginPath();
    c.arc(0, 0, R * 0.36, 0, 7);
    c.fill();
    c.restore();
  }
  if (!GL.ovT || Math.abs(d - GL.ovT) > 60000) {
    gOverlay(sp);
    GL.ovT = +d;
  }
  c.drawImage(GL.ov, -R, -R, 2 * R, 2 * R);
  g = c.createRadialGradient(0, 0, R * 0.72, 0, 0, R);
  g.addColorStop(0, '#00000000');
  g.addColorStop(1, '#00103055');
  c.fillStyle = g;
  c.fillRect(-R, -R, 2 * R, 2 * R);
  c.restore();
  for (const [la, lo] of LIGHTS) {
    const e = elev({ lat: la, lon: lo }, sp);
    if (e > 0) continue;
    const q = P(lo, la);
    if (q.z < 0.05) continue;
    c.globalAlpha = Math.min(1, -e / 7) * 0.9;
    c.fillStyle = '#ffd98a';
    c.beginPath();
    c.arc(q.x, q.y, 1.5, 0, 7);
    c.fill();
    c.globalAlpha *= 0.25;
    c.beginPath();
    c.arc(q.x, q.y, 4.5, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  // flight path
  const A = P(PLACE_A.lon, PLACE_A.lat),
    B = P(PLACE_B.lon, PLACE_B.lat),
    C = { x: (A.x + B.x) / 2 + R * 0.05, y: Math.min(A.y, B.y) - R * 0.2 },
    bz = u => ({
      x: (1 - u) * (1 - u) * A.x + 2 * u * (1 - u) * C.x + u * u * B.x,
      y: (1 - u) * (1 - u) * (A.y - 14) + 2 * u * (1 - u) * C.y + u * u * (B.y - 14),
    }),
    ph = [phase(PLACE_A, d), phase(PLACE_B, d)];
  c.lineCap = 'round';
  c.lineWidth = 2;
  c.strokeStyle = '#ffffff';
  c.globalAlpha = 0.75;
  c.setLineDash([7, 8]);
  c.beginPath();
  for (let i = 0; i <= 30; i++) {
    const q = bz(i / 30);
    i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y);
  }
  c.stroke();
  c.setLineDash([]);
  c.globalAlpha = 1;
  const T = (now / 7000) % 2,
    bk = T > 1,
    raw = bk ? 2 - T : T,
    u = raw * raw * (3 - 2 * raw),
    q = bz(u),
    q2 = bz(Math.min(1, u + 0.01)),
    q1 = bz(Math.max(0, u - 0.01)),
    ang = Math.atan2(q2.y - q1.y, q2.x - q1.x) + (bk ? Math.PI : 0);
  drawHouse(c, A.x, A.y, 1.05, '#ffd24a', '#e09a1a', ph[0].a < 2, 0);
  drawHouse(c, B.x, B.y, 1.05, '#5b8cff', '#2c4fb0', ph[1].a < 2, 0);
  gPlane(c, q.x, q.y, ang, 0.95);
  const m = bz(0.5);
  c.textAlign = 'center';
  c.font = '700 19px Caveat,cursive';
  c.fillStyle = '#fff0c2';
  c.shadowColor = '#000c';
  c.shadowBlur = 6;
  c.fillText(kmApart, m.x - 14, m.y + 30);
  c.shadowBlur = 0;
  // clocks over each house, in the sky
  const cw = Math.min(78, W / 4 - 6),
    yb = Math.min(A.y - 46, top + R * 0.02);
  [
    [A, 'gbA'],
    [B, 'gbB'],
  ].forEach(([o, id], i) => {
    const e = $(id),
      x = Math.max(cw + 4, Math.min(W - cw - 4, i ? Math.max(o.x, cx + cw + 8) : Math.min(o.x, cx - cw - 8)));
    e.style.left = x + 'px';
    e.style.top = yb + 'px';
    c.strokeStyle = '#ffffff70';
    c.lineWidth = 1.3;
    c.setLineDash([2, 5]);
    c.beginPath();
    c.moveTo(x, yb + 5);
    c.lineTo(o.x, o.y - 42);
    c.stroke();
    c.setLineDash([]);
  });
  return { d, ph, a };
}
// the coastlines never move on screen, so they are projected once and kept as a path with radius 1
let landP = null;
function landPath() {
  if (landP) return landP;
  landP = new Path2D();
  for (const r of LAND) {
    const pts = [];
    let seen = false;
    for (let i = 0; i < r.length; i += 2) {
      const q = gProj(r[i] / 20, r[i + 1] / 20);
      let X = q.x,
        Y = q.y;
      if (q.z < 0) {
        const l = Math.hypot(X, Y) || 1;
        X /= l;
        Y /= l;
      } else seen = true;
      pts.push(X, -Y);
    }
    if (!seen) continue;
    landP.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) landP.lineTo(pts[i], pts[i + 1]);
    landP.closePath();
  }
  return landP;
}
let gSec = '';

/** Updates the clocks and texts, once per minute. */
function gText(r) {
  const pad = n => String(n).padStart(2, '0'),
    k = Math.floor(r.d / 60000) + '|' + (GL.off ? 1 : 0) + GL.play;
  if (k === gSec) return;
  gSec = k;
  const df = (tzOff(PLACE_B.tz, r.d) - tzOff(PLACE_A.tz, r.d)) / 60;
  [
    [PLACE_A, 'gbA'],
    [PLACE_B, 'gbB'],
  ].forEach(([c, id], i) => {
    const p = tzParts(c.tz, r.d);
    $(id).innerHTML =
      `<b>${c.name}</b><div class="tm">${pad(p.hour)}:${pad(p.minute)}</div><small>${r.ph[i].ic} ${r.ph[i].t}</small>${i && df ? `<small>${Math.abs(df)}h ${df > 0 ? 'ahead' : 'behind'}</small>` : `<small>${new Intl.DateTimeFormat('en-GB', { timeZone: c.tz, weekday: 'long' }).format(r.d)}</small>`}`;
  });
  const f = moonF(r.d.getTime()),
    ill = Math.round(((1 - Math.cos(2 * Math.PI * f)) / 2) * 100),
    nf = Math.round(((0.5 - f + 1) % 1) * SYN);
  $('moonSvg').innerHTML = moonSvg(f);
  $('moonTxt').textContent =
    r.a < -3
      ? moonName(f) +
        ' · ' +
        ill +
        '% lit' +
        (nf < 1 || nf > 28 ? ' · full moon tonight' : ' · full moon in ' + nf + (nf === 1 ? ' day' : ' days'))
      : r.a < 8
        ? 'The sun and the moon are swapping places'
        : 'Same sun for now. The moon is back tonight';
  $('dayB').textContent = GL.play ? '❚❚ Pause' : '▶\uFE0E See a whole day';
  $('nowB').disabled = !GL.off && !GL.play;
}
function gLoop(now) {
  if (cur !== 'moon') {
    GL.raf = 0;
    return;
  }
  GL.raf = requestAnimationFrame(gLoop);
  const dt = Math.min(0.05, (now - GL.last) / 1000);
  GL.last = now;
  if (GL.play) {
    GL.off += (dt * 86400000) / 20;
    if (GL.off >= GL.end) {
      GL.off = GL.end - 86400000;
      GL.play = 0;
    }
  }
  const r = gDraw(now);
  if (r) gText(r);
}
function renderMoon() {
  GL.off = GL.play = 0;
  gSec = '';
  if (!GL.raf) {
    GL.last = performance.now();
    GL.raf = requestAnimationFrame(gLoop);
  }
}
$('dayB').addEventListener('click', () => {
  GL.play = GL.play ? 0 : 1;
  GL.end = GL.off > 0 ? GL.off + 86400000 : 86400000;
});
$('nowB').addEventListener('click', () => {
  GL.play = GL.off = 0;
});
// drag the sky sideways to move through the day
let gd = null;
$('globe').addEventListener('pointerdown', e => {
  gd = { x: e.clientX, o: GL.off, on: 0 };
  try {
    $('globe').setPointerCapture(e.pointerId);
  } catch (_) {}
});
$('globe').addEventListener('pointermove', e => {
  if (!gd) return;
  const dx = e.clientX - gd.x;
  if (!gd.on && Math.abs(dx) < 6) return;
  gd.on = 1;
  GL.play = 0;
  let o = gd.o + (dx / $('globe').clientWidth) * 43200000;
  GL.off = Math.max(-86400000, Math.min(86400000, o)) || 1;
});
for (const t of ['pointerup', 'pointercancel'])
  $('globe').addEventListener(t, () => {
    gd = null;
  });
