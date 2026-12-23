'use strict';
/* Draws the world as one SVG: presents, tree, ornaments, fire, snack bar, snowman, Santa. */

const GIFTS = [
  {
    id: 'songs',
    view: 'songs',
    x: 44,
    y: 664,
    w: 76,
    h: 62,
    c: '#1c1c24',
    r: '#e0405a',
    pat: 'rings',
    tag: '🎶',
  },
  {
    id: 'letter',
    view: 'letter',
    x: 270,
    y: 682,
    w: 78,
    h: 44,
    c: '#e8d3a6',
    r: '#c0392b',
    pat: 'kraft',
    tag: '✉️',
    seal: 1,
  },
  {
    id: 'coupons',
    view: 'coupons',
    x: 163,
    y: 678,
    w: 66,
    h: 48,
    c: '#2e8b57',
    r: '#ffd24a',
    pat: 'stripe',
    tag: '🎟️',
  },
  {
    id: 'real',
    view: 'open',
    x: 164,
    y: 594,
    w: 64,
    h: 52,
    c: '#e0578c',
    r: '#ffd24a',
    pat: 'dots',
    tag: '⭐',
  },
  {
    id: 's1',
    view: 'moon',
    x: 58,
    y: 586,
    w: 58,
    h: 50,
    c: '#7a4fc9',
    r: '#dfe6ff',
    pat: 'stars',
    tag: '🌙',
  },
  {
    id: 's2',
    view: 'watch',
    x: 278,
    y: 588,
    w: 56,
    h: 48,
    c: '#2aa7a0',
    r: '#ffffff',
    pat: 'plaid',
    tag: '🎬',
  },
].sort((a, b) => a.y + a.h - (b.y + b.h));
// what stands in the box after it was opened, 60 x 60, feet at y 58
const SPR = {
  songs:
    inked('#35190b', '#a8683a', '<rect x="5" y="34" width="50" height="22" rx="5"/>', 2.4) +
    '<rect x="9" y="37" width="30" height="3" rx="1.500" fill="#fff" opacity=".3"/>' +
    inked('#050509', '#24242c', '<circle cx="27" cy="27" r="19"/>', 2) +
    '<circle cx="27" cy="27" r="14.500" fill="none" stroke="#fff" opacity=".18"/><circle cx="27" cy="27" r="11" fill="none" stroke="#fff" opacity=".18"/><circle cx="27" cy="27" r="8" fill="#ff8fc0"/>' +
    '' +
    '<path d="M51 12V24L41 33" stroke="#5b6270" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M51 12V24L41 33" stroke="#e9edf6" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  letter:
    inked('#8a6a3a', '#ffffff', '<rect x="12" y="8" width="36" height="34" rx="2"/>', 2) +
    '<path d="M17 15H43M17 20H43M17 25H36" stroke="#9fb4d8" stroke-width="2" stroke-linecap="round"/>' +
    inked('#8a6a3a', '#f5e2b8', '<path d="M6 26L30 43L54 26V56H6Z"/>', 2.4) +
    '<path d="M7 55L25 40M53 55L35 40" stroke="#c9a66b" stroke-width="1.600"/>' +
    inked('#6d0a16', '#d8323c', '<circle cx="30" cy="44" r="6"/>', 1.6) +
    '<circle cx="28" cy="42" r="1.500" fill="#fff" opacity=".6"/>',
  coupons: [
    ['#ffd24a', '#96600a', -16],
    ['#ff9fc6', '#8c2456', 12],
    ['#8fb4ff', '#24458f', -2],
  ]
    .map(([c, e, a], i) =>
      at(
        30,
        36,
        1,
        inked(e, c, '<path d="M-22-10H22V-4Q17 0 22 4V10H-22V4Q-17 0-22-4Z"/>', 2.2) +
          '<path d="M10-8V8" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>' +
          '',
        a,
      ),
    )
    .join(''),
  s1:
    inked('#a8935f', '#fff3d0', '<circle cx="30" cy="34" r="21"/>', 2.6) +
    '<circle cx="42" cy="24" r="3.500" fill="#e8d9a8"/><circle cx="18" cy="46" r="3.500" fill="#e8d9a8"/><circle cx="41" cy="46" r="2.500" fill="#e8d9a8"/>' +
    shine(19, 24, 3, 6, 40, 0.8) +
    '',
  s2:
    at(
      10,
      25,
      1,
      inked('#10131f', '#f4f4f6', '<rect y="-9" width="42" height="9" rx="1.500"/>', 2) +
        '<path d="M5-9L10 0M16-9L21 0M27-9L32 0M37-9L41-2" stroke="#10131f" stroke-width="4"/>',
      -10,
    ) +
    inked('#10131f', '#4a5270', '<rect x="9" y="26" width="43" height="30" rx="3"/>', 2.4) +
    '<rect x="12" y="29" width="37" height="3" rx="1.500" fill="#fff" opacity=".25"/>' +
    '',
  real: at(30, 35, 1.45, PIECES.star),
};
const PAT = {
  snow: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><g stroke="${d}" stroke-width="1.1" stroke-linecap="round"><path d="M7 3v8M3.5 5l7 4M3.5 9l7-4"/></g>`,
  rings: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><circle cx="7" cy="7" r="5" fill="none" stroke="#ffffff" stroke-width=".6" opacity=".35"/><circle cx="7" cy="7" r="2.4" fill="none" stroke="#ffffff" stroke-width=".6" opacity=".35"/>`,
  kraft: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><circle cx="3" cy="4" r=".8" fill="#b08a55" opacity=".6"/><circle cx="10" cy="9" r=".8" fill="#b08a55" opacity=".6"/><circle cx="6" cy="12" r=".6" fill="#b08a55" opacity=".6"/>`,
  stripe: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><path d="M-3 3L3-3M-3 10L10-3M0 17L17 0M7 17L17 7" stroke="#ffffff" stroke-width="3" opacity=".8"/>`,
  dots: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><circle cx="3.5" cy="3.5" r="2" fill="#fff" opacity=".8"/><circle cx="10.5" cy="10.5" r="2" fill="#fff" opacity=".8"/>`,
  stars: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><path d="M7 2l1.2 3.2L11.5 6.4 8.2 7.6 7 11 5.8 7.6 2.5 6.4l3.3-1.2z" fill="${d}" opacity=".85"/>`,
  plaid: (c, d) =>
    `<rect width="14" height="14" fill="${c}"/><path d="M0 4h14M0 10h14" stroke="#fff" stroke-width="2" opacity=".35"/><path d="M4 0v14M10 0v14" stroke="#000" stroke-width="2" opacity=".2"/>`,
};
const patDef = g =>
  `<pattern id="pt-${g.id}" width="14" height="14" patternUnits="userSpaceOnUse">${PAT[g.pat](g.c, mix(g.c, '#ffffff', 0.6))}</pattern>`;
function bowSvg(r, sc) {
  const e = mix(r, '#1a0818', 0.55),
    d = mix(r, '#1a0818', 0.22),
    half =
      inked(e, d, '<path d="M1 1C-3 9-9 13-15 16L-8.500 16L-7 21C-2 16 2 9 3 3Z"/>', 1.8) +
      inked(e, r, '<path d="M0 1C-4-12-22-18-25-8C-28 3-12 8 0 1Z"/>', 1.8) +
      `<path d="M-5-1C-10-7-19-9-20-5C-21 0-12 3-5-1Z" fill="${d}"/><path d="M-21-9Q-16-13-10-9" stroke="#fff" stroke-width="1.700" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return `<g transform="scale(${sc})">${half}<g transform="scale(-1 1)">${half}</g>${inked(e, r, '<rect x="-5" y="-4.500" width="10" height="9.500" rx="4"/>', 1.8)}<path d="M-2-2.500H1.500" stroke="#fff" stroke-width="1.500" stroke-linecap="round" opacity=".7"/></g>`;
}
/** Sizes shared by the closed and the opened present. */
function boxParts(g) {
  const w = g.w * 1.12,
    lh = Math.max(12, g.h * 0.27),
    edge = mix(g.c, '#120a20', 0.6),
    redge = mix(g.r, '#1a0818', 0.55),
    rb = Math.max(8, g.w * 0.13),
    m = w / 2,
    strip = (y, h) =>
      `<rect x="${m - rb / 2}" y="${y}" width="${rb}" height="${h}" fill="${g.r}" stroke="${redge}" stroke-width="1.300"/><rect x="${m - rb / 2 + 1.6}" y="${y + 1}" width="1.800" height="${h - 2}" rx=".9" fill="#fff" opacity=".6"/>`;
  const body = `<rect x="2" y="${lh - 3}" width="${w - 4}" height="${g.h - lh + 3}" rx="4"`;
  const front =
    `${body} fill="url(#pt-${g.id})" stroke="${edge}" stroke-width="2.200"/>` +
    `<path d="M${w * 0.86} ${lh}H${w - 3}V${g.h - 5}Q${w - 3} ${g.h - 1} ${w - 7} ${g.h - 1}H${w * 0.86}Z" fill="#120a20" opacity=".2"/><rect x="3" y="${g.h - 7}" width="${w - 6}" height="6" rx="3" fill="#120a20" opacity=".16"/>` +
    `<rect x="6.500" y="${lh + 6}" width="3" height="${(g.h - lh) * 0.45}" rx="1.500" fill="#fff" opacity=".5"/>`;
  return { w, lh, edge, redge, rb, m, strip, front };
}
const sealSvg = (x, y) =>
  at(
    x,
    y,
    1,
    inked(
      '#6d0a16',
      '#d8323c',
      '<path d="M0-8.500Q4-10 6-6.500Q10-5 8.500 0Q10 5 6 6.500Q4 10 0 8.500Q-4 10-6 6.500Q-10 5-8.500 0Q-10-5-6-6.500Q-4-10 0-8.500Z"/>',
      1.6,
    ) +
      '<circle r="5" fill="none" stroke="#8f1220" stroke-width="1.200"/><path d="M0-3L1 -1L3 0L1 1L0 3L-1 1L-3 0L-1-1Z" fill="#ffb3a8"/><ellipse cx="-4" cy="-5" rx="2" ry="1.100" fill="#fff" opacity=".6" transform="rotate(-35 -4 -5)"/>',
  );

/** Makes the closed letter stand out from the presents, so it is opened first. */
function letterFirst(w, lh, h) {
  const m = w / 2,
    t = Object.keys(S.opened).length ? "don't forget me" : 'open me first';
  return `<g class="first" pointer-events="none"><rect class="fring" x="-2" y="${lh - 7}" width="${w + 4}" height="${h - lh + 11}" rx="7" fill="none" stroke="#ffc31f" stroke-width="3.500"/><path d="M${m - 38} ${h + 20}Q${m - 47} ${h + 14} ${m - 41} ${h + 7}M${m - 47} ${h + 9}L${m - 41} ${h + 7}L${m - 39} ${h + 13}" fill="none" stroke="#b3202c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="${m - 34}" y="${h + 25}" font-size="17" font-weight="700" font-family="Caveat,cursive" fill="#b3202c">${t}</text></g>`;
}

/** One wrapped present as SVG. */
function box(g) {
  const { x, y, h } = g,
    q = boxParts(g),
    { w, lh, edge, m } = q;
  const tag = `<g transform="translate(${w * 0.78} ${lh + (h - lh) * 0.36}) rotate(10)"><path d="M0-10Q-5-5-1 0" stroke="#d9c27a" fill="none" stroke-width="1.200"/><path d="M-6 0H6L9 4V14Q9 15 8 15H-8Q-9 15-9 14V4Z" fill="#fff6e0" stroke="#8a6a3a" stroke-width="1.300" stroke-linejoin="round"/><circle cy="2.600" r="1.100" fill="#8a6a3a"/><text x="0" y="12.500" text-anchor="middle" font-size="8.500" font-family="Caveat,cursive" fill="#5b3720">${g.tag}</text></g>`;
  const sparkle = `<path class="gl" style="animation-delay:${(rn() * 2).toFixed(1)}s" d="M${w - 9} ${lh + 5}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffffff"/>`;
  const shape = g.seal
    ? `${q.front}<g class="lid"><path d="M2 ${lh - 1}Q2 ${lh - 4} 6 ${lh - 4}H${w - 6}Q${w - 2} ${lh - 4} ${w - 2} ${lh - 1}L${m + 5} ${lh + (h - lh) * 0.56}Q${m} ${lh + (h - lh) * 0.66} ${m - 5} ${lh + (h - lh) * 0.56}Z" fill="${mix(g.c, '#ffffff', 0.35)}" stroke="${edge}" stroke-width="2" stroke-linejoin="round"/><path d="M8 ${lh}H${w - 14}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>${sealSvg(m, lh + (h - lh) * 0.52)}<g transform="translate(${m} ${lh - 6})"><g class="bow">${bowSvg(g.r, 0.62)}</g></g></g>`
    : `${q.front}${q.strip(lh - 2, h - lh + 1)}<rect x="3" y="${lh}" width="${w - 6}" height="4" fill="#120a20" opacity=".28"/>
 <g class="lid"><rect x="-1.500" y="0" width="${w + 3}" height="${lh}" rx="4" fill="url(#pt-${g.id})"/><rect x="-1.500" y="0" width="${w + 3}" height="${lh}" rx="4" fill="#fff" fill-opacity=".22" stroke="${edge}" stroke-width="2.200"/>${q.strip(0, lh)}<path d="M4 3.600H${w * 0.34}" stroke="#fff" stroke-width="2.200" stroke-linecap="round" opacity=".75"/><g transform="translate(${m} -1)"><g class="bow">${bowSvg(g.r, Math.min(1, g.w / 74))}</g></g></g>`;
  return `<g data-id="${g.id}" transform="translate(${x} ${y})" style="cursor:pointer"><g class="pr"><ellipse cx="${m}" cy="${h}" rx="${w * 0.58}" ry="5.500" fill="#0b1633" opacity=".35"/>${shape}${tag}${sparkle}</g>${g.id === 'letter' ? letterFirst(q.w, lh, h) : ''}</g>`;
}

/** The same present after it was opened, with its small gift on top. */
function opened(g, pop) {
  const { x, y, h, r } = g,
    q = boxParts(g),
    { w, lh, edge, m } = q,
    s = Math.min(0.92, g.w / 86),
    tis = mix(g.c, '#ffffff', 0.78),
    tisE = mix(g.c, '#ffffff', 0.35);
  let back = `M5 ${lh + 2}`,
    n = 7;
  for (let i = 0; i <= n; i++) back += `L${(5 + ((w - 10) * i) / n).toFixed(1)} ${i % 2 ? lh - 8 : lh - 2}`;
  let frontT = `M4 ${lh + 5}`;
  for (let i = 0; i <= 6; i++) frontT += `L${(4 + ((w - 8) * i) / 6).toFixed(1)} ${i % 2 ? lh - 4 : lh + 1}`;
  return `<g data-id="${g.id}" transform="translate(${x} ${y})" style="cursor:pointer"><ellipse cx="${m}" cy="${h}" rx="${w * 0.66}" ry="5.500" fill="#0b1633" opacity=".35"/>
 <path d="${back}L${w - 5} ${lh + 6}H5Z" fill="${tisE}" stroke="${edge}" stroke-width="1.300" stroke-linejoin="round"/>
 <g class="sp${pop ? ' pop' : ''}"><g transform="translate(${m - 30 * s} ${lh + 3 - 58 * s}) scale(${s})">${SPR[g.id] || ''}</g></g>
 <path d="${frontT}L${w - 4} ${lh + 6}H4Z" fill="${tis}" stroke="${edge}" stroke-width="1.300" stroke-linejoin="round"/>
 ${q.front}${g.seal ? '' : q.strip(lh - 2, h - lh + 1)}<path d="M5 ${lh - 0.5}H${w - 5}" stroke="#fff" stroke-width="1.600" opacity=".5" stroke-linecap="round"/>
 ${at(-9, h - 6, 0.9, inked(edge, `url(#pt-${g.id})`, '<path d="M-9 2L-7-6L-1-9L6-7L9 0L6 7L-3 8Z"/>', 1.6) + '<path d="M-5-4L0 0L-3 5M0 0L6-3" stroke="#120a20" stroke-opacity=".35" stroke-width="1.200" fill="none"/>')}
 <g transform="translate(${w * 0.88} ${h + 2}) rotate(-8) scale(.62 .52)">${bowSvg(r, 1)}</g></g>`;
}

// ---------- tree ----------
// tiers of the tree: top, lower edge, half width
const TIERS = [[74, 172, 50], [120, 226, 74], [166, 286, 98], [218, 348, 122], [274, 413, 145], [330, 476, 167], [388, 531, 187]];
const ROWS = [100, 142, 186, 232, 280, 330, 382, 436, 492];
const lenAt = y => 28 + ((y - 100) / 392) * 158;
const rr = (a, b) => a + rn() * (b - a);
function starPath(cx, cy, R, r) {
  let p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r : R;
    p.push((cx + Math.cos(a) * q).toFixed(1) + ',' + (cy + Math.sin(a) * q).toFixed(1));
  }
  return p.join(' ');
}
function bGeom(side, y, len, drop, th) {
  return {
    side,
    y,
    len,
    drop,
    th,
    x0: 200 - side * 12,
    x1: 200 + side * len,
    y1: y + drop,
    cxT: 200 + side * len * 0.55,
    cyT: y - th * 0.45,
  };
}
function bPath(g) {
  let d = `M${g.x0} ${g.y}Q${g.cxT.toFixed(1)} ${g.cyT.toFixed(1)} ${g.x1} ${g.y1}`;
  const bx = g.x1,
    by = g.y1 + 5,
    cx = 200 + g.side * g.len * 0.5,
    cy = g.y + g.th * 0.9 + g.drop * 0.3,
    ex = g.x0,
    ey = g.y + g.th;
  for (let i = 1; i <= 10; i++) {
    const t = i / 10,
      u = 1 - t,
      px = u * u * bx + 2 * u * t * cx + t * t * ex,
      py = u * u * by + 2 * u * t * cy + t * t * ey;
    d += `L${px.toFixed(1)} ${(py + (i % 2 ? rr(5, 9) : rr(-1, 2))).toFixed(1)}`;
  }
  return d + 'Z';
}
const topPt = (g, t) => {
  const u = 1 - t;
  return [u * u * g.x0 + 2 * u * t * g.cxT + t * t * g.x1, u * u * g.y + 2 * u * t * g.cyT + t * t * g.y1];
};
const topAng = (g, t) => {
  const u = 1 - t;
  return Math.atan2(
    2 * u * (g.cyT - g.y) + 2 * t * (g.y1 - g.cyT),
    2 * u * (g.cxT - g.x0) + 2 * t * (g.x1 - g.cxT),
  );
};
const thickAt = (g, t) => g.th * (1.05 - 0.75 * t) * 0.9;
// ---------- world decorations ----------
const WX0 = -360,
  WX1 = 760,
  WTOP = -24,
  WH = 838;
function pines() {
  let s = '';
  for (let L = 0; L < 2; L++) {
    for (let x = WX0 - 30 + L * 13; x < WX1 + 40; x += 26) {
      const h = rr(28, L ? 44 : 62),
        w = h * 0.36,
        y = 598;
      s += `<path d="M${x} ${y - h}l${w} ${h * 0.42}h-${w * 0.55}l${w * 0.8} ${h * 0.36}h-${w * 0.6}l${w * 0.9} ${h * 0.22}H${x - w * 1.35}l${w * 0.9}-${h * 0.22}h-${w * 0.6}l${w * 0.8}-${h * 0.36}h-${w * 0.55}z" fill="${L ? '#0b1a3a' : '#12264f'}" opacity="${L ? 0.95 : 0.8}"/>`;
    }
  }
  return s;
}

/** Wide screens show more than WX0..WX1. This continues the forest there and adds a few big pines. */
function wideSides() {
  const rnd = i => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1,
    ground = x => {
      const t = (x + 1500) / 3400;
      return 612 - 92 * t * (1 - t);
    };
  let s = '';
  for (let L = 0; L < 2; L++) {
    let d = '';
    for (let x = -1500 + L * 13, i = L * 500; x < 1900; x += 26, i++) {
      if (x > WX0 - 34 && x < WX1 + 40) continue;
      const h = 28 + rnd(i) * (L ? 16 : 34),
        w = h * 0.36,
        y = ground(x) + 5;
      d += `M${x} ${(y - h).toFixed(1)}L${(x + w * 1.3).toFixed(1)} ${y.toFixed(1)}H${(x - w * 1.3).toFixed(1)}Z`;
    }
    s += `<path d="${d}" fill="${L ? '#0b1a3a' : '#12264f'}" opacity="${L ? 0.95 : 0.8}"/>`;
  }
  return s;
}
/** Big snowy pines on both sides, only in view on wide screens. */
function sidePines() {
  const pine = (x, y, k) =>
    `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="2" rx="62" ry="8" fill="#5b739f" opacity=".35"/>` +
    inked('#2b1408', '#8a5532', '<path d="M-9-34H9V2H-9Z"/>', 3) +
    [[0, 66], [-46, 54], [-90, 40]]
      .map(
        ([b, w]) =>
          inked('#0f3d25', '#1f7a43', `<path d="M0 ${b - 104}L${w} ${b - 28}Q${w * 0.75} ${b - 16} ${w * 0.5} ${b - 24}Q${w * 0.25} ${b - 12} 0 ${b - 22}Q${-w * 0.25} ${b - 12} ${-w * 0.5} ${b - 24}Q${-w * 0.75} ${b - 16} ${-w} ${b - 28}Z"/>`, 3) +
          `<path d="M0 ${b - 101}L${w * 0.95} ${b - 29}Q${w * 0.72} ${b - 20} ${w * 0.5} ${b - 27}Z" fill="#0b2f1c" opacity=".28"/>` +
          `<path d="M${-w} ${b - 28}L${-w * 0.62} ${b - 58}Q${-w * 0.42} ${b - 44} ${-w * 0.5} ${b - 34}Q${-w * 0.74} ${b - 22} ${-w} ${b - 28}ZM${w} ${b - 28}L${w * 0.62} ${b - 58}Q${w * 0.42} ${b - 44} ${w * 0.5} ${b - 34}Q${w * 0.74} ${b - 22} ${w} ${b - 28}Z" fill="#fff"/>`,
      )
      .join('') +
    `<path d="M0-196L16-168Q7-172 0-164Q-7-172-16-168Z" fill="#fff"/></g>`;
  return `<g pointer-events="none">${[
    [-452, 634, 0.8], [850, 636, 0.85], [-592, 656, 1.1], [985, 660, 1.15], [-500, 716, 1.35], [905, 726, 1.4],
    [-735, 690, 1.4], [1130, 694, 1.45], [-890, 660, 1.1], [1290, 662, 1.15],
  ].map(p => pine(...p)).join('')}</g>`;
}

/** Santa and the reindeer. santa() in main.js moves them. */
function santaSvg() {
  const deer = (x, n) =>
    `<g transform="translate(${x} ${n ? -1.5 : 0})"><g stroke="#7a4a28" stroke-width="2" stroke-linecap="round"><path class="lgA" d="M-6 4l-4 9M7 4l5 8"/><path class="lgB" d="M-5 4l3 9M6 4l-2 9"/></g><ellipse rx="10" ry="5" fill="#9a6236"/><path d="M8-2L14-11" stroke="#9a6236" stroke-width="5" stroke-linecap="round"/><ellipse cx="17" cy="-12" rx="5" ry="3.2" fill="#9a6236" transform="rotate(14 17 -12)"/><path d="M13-14q-3-6 0-10M12-19l-4-2M15-15q1-6 5-8M17-20l-1-4" stroke="#5b3720" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="16" cy="-13" r=".9" fill="#1d1d24"/><circle cx="22" cy="-11" r="${n ? 2.3 : 1.4}" fill="${n ? '#ff3b3b' : '#2a1810'}"/>${n ? '<circle cx="22" cy="-11" r="5" fill="#ff5a5a" opacity=".22"/>' : ''}<path d="M-10-2l-3-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M3-5v9" stroke="#d63a3a" stroke-width="2"/></g>`;
  return `<g id="santa" data-egg="santa" style="cursor:pointer;display:none"><rect x="-62" y="-44" width="176" height="74" fill="#0000"/><path d="M-6 0Q20-8 38-1T72-2T104-10" stroke="#e7c15a" stroke-width="1" fill="none"/>${deer(44, 0)}${deer(74, 0)}${deer(92, 1)}
 <path d="M-50 15h46q9 0 10-7" stroke="#e7c15a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-40 14v-5M-14 14v-5" stroke="#e7c15a" stroke-width="2"/>
 <path d="M-50-2q-4-10-2-14q7-1 7 6l28 1q4-8 12-7q3 14-8 22q-20 5-34 1z" fill="#c42a30"/><path d="M-51-3q22 6 45-1" stroke="#ffd98a" stroke-width="1.6" fill="none"/>
 <path d="M-46-10q-8-14 5-20q14-3 13 11q0 8-6 9z" fill="#7a4a28"/><rect x="-40" y="-34" width="8" height="8" fill="#3f6fe0" transform="rotate(-12 -36 -30)"/><path d="M-36-35v9" stroke="#fff" stroke-width="1.5" transform="rotate(-12 -36 -30)"/>
 <path d="M-26-7q-1-15 8-16q9 1 9 16z" fill="#e03a3a"/><path d="M-26-9h17" stroke="#2a1810" stroke-width="2.4"/><path d="M-13-16L-3-11" stroke="#e03a3a" stroke-width="4.5" stroke-linecap="round"/><circle cx="-2" cy="-10.500" r="2.500" fill="#fff"/><circle cx="-16" cy="-27" r="5" fill="#f3c9a6"/><path d="M-20-26q1 10 7 8q5-2 3-8q-5 2-10 0z" fill="#fff"/><circle cx="-13.500" cy="-28" r=".8" fill="#1d1d24"/><path d="M-21-30q3-9 10-6q-8 0-9 9z" fill="#e03a3a"/><path d="M-21-30q0-10 -7-7q-2 3 0 5" stroke="#e03a3a" stroke-width="3" fill="none"/><path d="M-21.500-30.500q5-2 11 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="-28" cy="-32" r="2.300" fill="#fff"/></g>`;
}
const nearPic = (x, y, r) => PICS.some(q => Math.hypot(200 + q[2] - x, q[3] - y) < q[4] / 2 + r);

/** Builds the whole scene once. After this only small parts are updated. */
function treeSvg() {
  let s = `<defs><linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf2ff"/><stop offset="1" stop-color="#a9bddf"/></linearGradient>
 <linearGradient id="tr" x1="0" x2="1"><stop offset="0" stop-color="#7a4d2e"/><stop offset=".6" stop-color="#5b3720"/><stop offset="1" stop-color="#3d2414"/></linearGradient>
 <radialGradient id="mn"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#fff6d800"/></radialGradient>
 <radialGradient id="sg"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#ffe9a000"/></radialGradient>
 <radialGradient id="wg"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".32"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
 <radialGradient id="bb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".35"/></radialGradient>
 <radialGradient id="bg" cx=".33" cy=".26" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".28" stop-color="#fff" stop-opacity=".06"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
 <linearGradient id="tvg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#3d63d6"/></linearGradient>
 <pattern id="scan" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".2"/></pattern><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="fg"><stop offset="0" stop-color="#ffb04a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>${GIFTS.map(patDef).join('')}${EGG_ART.auroraDefs()}</defs>
 <g id="skyg">${EGG_ART.aurora()}${EGG_ART.sky()}${EGG_ART.cane()}${EGG_ART.moon()}</g>${santaSvg()}${wideSides()}${pines()}${wolfSvg()}${cabin()}
 <ellipse cx="200" cy="330" rx="230" ry="300" fill="url(#wg)" pointer-events="none"/>
 <path d="M-1500 612Q200 566 1900 612V1400H-1500Z" fill="url(#sn)"/><ellipse cx="200" cy="606" rx="176" ry="13" fill="#5b739f" opacity=".45"/>
 ${sidePines()}<g id="wind1"><g class="treeg"><g class="sqr">${at(243, 588, 0.92, bunnySit('honey'))}</g><g data-egg="trunk" class="egg">${inked('#2b1408', '#8a5532', '<path d="M178 500V594Q174 605 164 610H236Q226 605 222 594V500Z"/>', 3)}<path d="M178 500H190V600Q186 608 178 610H164Q174 605 178 594Z" fill="#fff" opacity=".12"/><path d="M178 530H222V558Q200 570 178 558Z" fill="#2b1408" opacity=".35"/><path d="M200 574v16M211 568v24" stroke="#5b3218" stroke-width="2.600" stroke-linecap="round"/></g>`;
  // seven tiers with an outline, one for each row of picture ornaments, painted from the bottom up
  const TREE_EDGE = '#0c3a20',
    LIGHTS = ['#ffd24a', '#ff6b6b', '#8fc4ff', '#ffffff'];
  const bulbs = []; // two groups for each layer of the tree that twinkle in turn: few animations, and small areas to draw
  for (let i = TIERS.length - 1; i >= 0; i--) {
    const [top, bot, w] = TIERS[i],
      n = 4 + i,
      h = bot - top,
      foot = u => bot + 9 * (1 - u * u), // the lower edge hangs a little in the middle
      X = u => (200 + u * w).toFixed(1);
    // bumps of the lower edge, from the right tip to the left tip
    let edge = '';
    for (let k = 0; k < n; k++) {
      const u1 = 1 - (2 * (k + 1)) / n,
        um = 1 - (2 * k + 1) / n;
      edge += `Q${X(um + 0.62 / n)} ${(foot(um) + 15).toFixed(1)} ${X(um)} ${(foot(um) + 13).toFixed(1)}T${X(u1)} ${foot(u1).toFixed(1)}`;
      if (k < n - 1) {
        const c = LIGHTS[(k + i) % 4],
          y = foot(u1) + 4;
        bulbs[i * 2 + (k % 2)] = (bulbs[i * 2 + (k % 2)] || '') + `<g class="lt" style="animation-delay:${(rn() * 2).toFixed(2)}s"><circle cx="${X(u1)}" cy="${(y + 3).toFixed(1)}" r="9" fill="${c}" opacity=".28"/><rect x="${(200 + u1 * w - 1.7).toFixed(1)}" y="${(y - 3).toFixed(1)}" width="3.400" height="3.600" rx=".8" fill="${TREE_EDGE}"/><ellipse cx="${X(u1)}" cy="${(y + 3.4).toFixed(1)}" rx="3" ry="3.900" fill="${c}" stroke="${TREE_EDGE}" stroke-width="1.300"/><circle cx="${(200 + u1 * w - 1).toFixed(1)}" cy="${(y + 2).toFixed(1)}" r=".9" fill="#fff" opacity=".9"/></g>`;
      }
    }
    const side = s => `${X(s * 0.4)} ${(top + h * 0.62).toFixed(1)}`,
      shape = `<path d="M200 ${top}Q${side(1)} ${X(1)} ${bot}${edge}Q${side(-1)} 200 ${top}Z"/>`,
      id = 'tier' + i;
    s += `<clipPath id="${id}">${shape}</clipPath>${inked(TREE_EDGE, i % 2 ? '#2f9150' : '#2a8548', shape, 3.4)}<g clip-path="url(#${id})">`;
    // shade on the right, light on the left, and the shadow of the tier above
    s += `<path d="M206 ${top}Q${X(0.3)} ${bot - h * 0.3} ${X(0.52)} ${bot + 26}H${X(1.1)}V${top}Z" fill="${TREE_EDGE}" opacity=".24"/>`;
    s += line(`M${X(-0.13)} ${(top + h * 0.5).toFixed(1)}Q${X(-0.36)} ${(bot - h * 0.2).toFixed(1)} ${X(-0.76)} ${bot - 5}`, '#8fdc97', 3.4, 0.5);
    if (i) {
      const [, pb, pw] = TIERS[i - 1];
      s += `<path d="M${200 - pw - 6} ${pb - 30}H${200 + pw + 6}V${pb + 7}Q200 ${pb + 38} ${200 - pw - 6} ${pb + 7}Z" fill="${TREE_EDGE}" opacity=".34"/>`;
    }
    // little needle marks
    for (let k = 0; k < n - 1; k++) {
      const u = -0.78 + (1.56 * (k + 0.5)) / (n - 1),
        y = foot(u) - 9 - (k % 2) * 5;
      s += line(`M${(200 + u * w - 4).toFixed(1)} ${(y - 3).toFixed(1)}l4 5l4-5`, u < 0.35 ? '#5fbf74' : '#1d6637', 1.8, 0.75);
    }
    s += '</g>';
    // snow on both tips, like on the roofs
    for (const d of [-1, 1]) {
      const k = 0.62 + i * 0.09,
        turn = d * (33 - i * 1.5);
      s += `<g transform="translate(${(200 + d * w * 0.86).toFixed(1)} ${(bot - h * 0.13).toFixed(1)}) rotate(${turn}) scale(${(d * k).toFixed(2)} ${k.toFixed(2)})">${inked('#8fa9d6', '#fff', '<path d="M-20-1Q-19-8-10-7Q-3-11 4-8Q12-10 17-5Q24-3 21 3Q17 8 12 4Q8 11 3 5Q-2 10-7 4Q-12 8-15 3Q-20 4-20-1Z"/>', 2.2)}<path d="M-14 1Q-4 4 6 1.500T18 2" stroke="#cfdff7" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`;
    }
  }
  s += at(200, TIERS[0][0] + 10, 0.55, inked('#8fa9d6', '#fff', '<path d="M0-16Q8-12 13 2Q14 10 8 7Q5 15 0 8Q-5 15-8 7Q-14 10-13 2Q-8-12 0-16Z"/>', 2.6));
  s += bulbs.map((b, i) => `<g class="twk" style="animation-delay:${-i * 0.65}s">${b}</g>`).join('');
  // baubles where the picture ornaments leave room
  const COL = [
      ['#e0434c', '#6d0a16'],
      ['#f2c14e', '#7d4e08'],
      ['#5b8cff', '#24458f'],
      ['#a57be8', '#4a2a8f'],
    ],
    spots = [];
  TIERS.forEach(([top, bot, w], i) => {
    for (let k = -4; k <= 4; k++) {
      const x = 200 + (k / 4) * w * 0.7,
        y = bot - 5 - (Math.abs(k) % 2) * 9,
        r = 6 + (Math.abs(k * 3 + i) % 3) * 0.9;
      if (nearPic(x, y, r + 2.5) || spots.some(q => Math.hypot(q[0] - x, q[1] - y) < 26)) continue;
      spots.push([x, y, r]);
    }
  });
  spots.forEach(([x, y, r], i) => {
    const [c, e] = COL[i % 4];
    s +=
      `<g class="orn" data-orn="1" style="animation-delay:${(rn() * 3).toFixed(1)}s;cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 6).toFixed(1)}" fill="#0000"/>` +
      inked(e, '#ffe27a', rect(x - 2.2, y - r - 3.4, 4.4, 4, 1), 1.4) +
      inked(e, c, `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`, 2.6) +
      (i % 3 === 1 ? line(`M${(x - r * 0.9).toFixed(1)} ${y.toFixed(1)}Q${x.toFixed(1)} ${(y + r * 0.6).toFixed(1)} ${(x + r * 0.9).toFixed(1)} ${y.toFixed(1)}`, '#fff', 2, 0.9) : '') +
      shine(x - r * 0.42, y - r * 0.42, r * 0.18, r * 0.32, 35, 0.85) +
      '</g>';
  });
  s += '</g>';
  // picture ornaments
  PICS.forEach(([id, k, dx, y, z, msg], i) => {
    const x = 200 + dx,
      h = z / 2,
      D = (3.2 + ((i * 7) % 5) * 0.45).toFixed(2),
      dl = (-(i * 1.3) % 4).toFixed(2),
      im = `<image href="${ornSrc(id)}" x="${x - h}" y="${y - h}" width="${z}" height="${z}" preserveAspectRatio="xMidYM${k === 'o' ? 'id' : 'in'} meet"/>`;
    s +=
      `<g class="pic" data-pic="${i}" style="cursor:pointer;animation-duration:${D}s;animation-delay:${dl}s;transform-origin:${x}px ${y - h - 9}px"><path d="M${x} ${y - h - 10}V${y - h + 2}" stroke="#f6e3a8" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${h + 3}" fill="#0000"/>` +
      (k === 'o'
        ? `<circle cx="${x}" cy="${y + 1.5}" r="${h}" fill="#00000050"/>${im}<circle cx="${x}" cy="${y}" r="${h}" fill="url(#bg)"/><circle cx="${x}" cy="${y}" r="${h - 0.6}" fill="none" stroke="#e7c15a" stroke-width="1.6"/><rect x="${x - 3.2}" y="${y - h - 3.6}" width="6.4" height="4.6" rx="1.2" fill="#d9a62b"/>`
        : im + (k === 's' ? `<circle cx="${x}" cy="${y - h}" r="1.8" fill="#e7c15a"/>` : '')) +
      '</g>';
  });
  s += '</g>';
  // tree skirt and decorations on the snow
  let skirt = 'M44 620';
  for (let i = 0; i < 12; i++) {
    const a = Math.PI - ((i + 1) / 12) * Math.PI,
      m = Math.PI - ((i + 0.5) / 12) * Math.PI;
    skirt += `Q${(200 + Math.cos(m) * 166).toFixed(1)} ${(620 + Math.sin(m) * 38).toFixed(1)} ${(200 + Math.cos(a) * 156).toFixed(1)} ${(620 + Math.sin(a) * 27).toFixed(1)}`;
  }
  s +=
    inked('#8fa9d6', '#fff', `<path d="${skirt}Q356 594 200 594T44 620Z"/>`, 2.6) +
    inked('#6d0a16', '#d8434c', '<ellipse cx="200" cy="616" rx="142" ry="23"/>', 2.2) +
    line('M80 614Q110 599 160 596', '#fff', 2.4, 0.35) +
    `<g fill="#fff" opacity=".8">${[-112, -78, -40, 0, 40, 78, 112].map((x, i) => `<path d="M${200 + x} ${(i % 2 ? 624 : 616) - 3}l1.300 2.600 2.700.4-2 1.900.5 2.700-2.500-1.300-2.500 1.300.5-2.700-2-1.900 2.700-.4z"/>`).join('')}</g>`;
 const gleam = ['', '', '', ''];
  for (let i = 0; i < 16; i++) {
    const x = rr(-340, 740),
      y = rr(640, 796);
    gleam[Math.floor((x + 340) / 270.1)] += `<path class="gl" style="animation-delay:${(rn() * 3).toFixed(1)}s" d="M${x.toFixed(0)} ${(y - 3).toFixed(0)}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#ffffff" opacity=".8"/>`;
  }
  s += gleam.map((b, i) => `<g class="twk slow" style="animation-delay:${(-i * 0.55).toFixed(2)}s">${b}</g>`).join('');
  s += '<g data-egg="bunnies" class="egg"><rect x="176" y="722" width="34" height="84" fill="#0000"/>';
  for (let i = 0; i < 9; i++) {
    const y = 798 - i * 9,
      x = 192 + (i % 2 ? 7 : -7) + Math.sin(i * 0.6) * 5;
    s += `<g opacity="${(0.8 - i * 0.05).toFixed(2)}" transform="translate(${x.toFixed(1)} ${y}) rotate(${i % 2 ? 8 : -8})"><ellipse rx="2.8" ry="4.2" fill="#b4c6e6"/><ellipse cy="-6" rx="1.6" ry="1" fill="#b4c6e6"/></g>`;
  }
  s += '</g>' + tvScene() + snackScene() + snowman();
  // star topper
  const SP = starPath(200, 62, 26, 11)
      .split(' ')
      .map(p => p.split(',').map(Number)),
    C = [200, 62];
  let facets = '';
  for (let k = 0; k < 5; k++) {
    const o = SP[2 * k],
      a = SP[2 * k + 1],
      b = SP[(2 * k + 9) % 10];
    facets += `<polygon points="${C} ${o} ${a}" fill="#ffe27a"/><polygon points="${C} ${o} ${b}" fill="#f2b705"/>`;
  }
  s += `<g id="wind2"><g id="star" data-egg="star" style="cursor:pointer"><circle cx="200" cy="62" r="46" fill="url(#sg)" class="pls"/><g class="rays"><path d="M156 62h88M200 18v88M169 31l62 62M231 31l-62 62" stroke="#ffe9a0" stroke-width="1.6" opacity=".6" stroke-linecap="round"/></g><g class="sf"><polygon points="${SP.map(p => p.join(',')).join(' ')}" fill="#f2b705" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/>${facets}</g></g></g><g id="gifts"></g><g id="bunny" pointer-events="none"><g class="lane">${bunnyRow()}</g></g>${EGG_ART.para()}`;
  $('worldS').innerHTML = s;
  $('skyS').append($('skyg')); // the sky does not move with the rest
}

/** Redraws the six presents. popId is the one that was just opened. */
function renderGifts(popId) {
  $('gifts').innerHTML = GIFTS.map(g => (S.opened[g.id] ? opened(g, g.id === popId) : box(g))).join('');
  $('cnt').textContent = GIFTS.filter(g => S.opened[g.id]).length;
}
