'use strict';
/* Every small drawing in one style: dark soft edge, flat color, a shine.
   PIECES are 40 x 40, centered on 0,0. ART (snack cards) is 80 x 80.
   The mini games draw them on canvas with drawArt(). */

/** A shape with a thick edge around it. */
const inked = (edge, fill, shape, w = 3) =>
  `<g fill="${edge}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round">${shape}</g><g fill="${fill}">${shape}</g>`;
/** Eyes, smile and pink cheeks. Only for characters (bunnies, snowman, moon, gingerbread man), not for objects. */
const cute = (x, y, k = 1, ink = '#2a1030', open = 0) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="-4.6" r="1.7" fill="${ink}"/><circle cx="4.6" r="1.7" fill="${ink}"/><circle cx="-5.1" cy="-.6" r=".6" fill="#fff"/><circle cx="4.1" cy="-.6" r=".6" fill="#fff"/>${open ? `<ellipse cy="3.6" rx="2" ry="2.5" fill="${ink}"/>` : `<path d="M-2.2 2q2.2 2.5 4.4 0" stroke="${ink}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`}<ellipse cx="-7.8" cy="2.6" rx="1.8" ry="1.1" fill="#ff6f86" opacity=".55"/><ellipse cx="7.8" cy="2.6" rx="1.8" ry="1.1" fill="#ff6f86" opacity=".55"/></g>`;
const shine = (x, y, rx, ry, a = 30, o = 0.6) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${a} ${x} ${y})"/>`;
const at = (x, y, k, s, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${s}</g>`;
const polar = (a, r) => (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1);

/** Pleated paper cup around the lower part of a sweet. */
function paperCup(edge, fill, line) {
  let top = 'M-16.500 5',
    pleats = '';
  for (let i = 1; i <= 10; i++) top += `L${(-16.5 + i * 3.3).toFixed(1)} ${i % 2 ? 2.5 : 5.5}`;
  for (let i = 1; i < 6; i++) pleats += `M${-16.5 + i * 5.5} 6L${((-16.5 + i * 5.5) * 0.72).toFixed(1)} 16`;
  return (
    inked(edge, fill, `<path d="${top}C15.500 12 12 17 9 17H-9C-12 17-15.500 12-16.500 5Z"/>`, 2) +
    `<path d="${pleats}" stroke="${line}" stroke-width="1.1" stroke-linecap="round"/>`
  );
}
function goldBall(crown) {
  let foil = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.283,
      b = a + 0.39,
      m = a + 0.12 + (i % 3) * 0.05;
    foil += `<path d="M${polar(m, 4)}L${polar(a, 15.6)}L${polar(b, 15.6)}Z" fill="${['#fff0a6', '#dc9f22', '#f9d565', '#c98a14'][i % 4]}" opacity=".7"/>`;
  }
  return (
    inked('#7d4e08', '#f0bf3c', '<circle r="15.800"/>') +
    foil +
    '<circle r="9.500" cy="-1" fill="#f7cf5a" opacity=".85"/>' +
    shine(-8, -9, 4, 2.2, -40, 0.75) +
    paperCup('#35190b', '#7d4726', '#4f2912') +
    '' +
    (crown
      ? inked(
          '#a3203a',
          '#ff5a72',
          '<path d="M-8-11L-9.500-18.500L-4-15L0-19.500L4-15L9.500-18.500L8-11Z"/>',
          1.6,
        ) +
        '<circle cy="-13" r="1.500" fill="#fff"/><circle cx="-5" cy="-13" r="1" fill="#ffe27a"/><circle cx="5" cy="-13" r="1" fill="#ffe27a"/>'
      : inked('#8a5a0a', '#fffaf0', '<ellipse cy="-12" rx="5" ry="2.300"/>', 1.2))
  );
}
function coconutBall() {
  let fuzz = '',
    flakes = '';
  for (let i = 0; i < 20; i++) {
    const [x, y] = polar(i * 0.314, 14).split(' ');
    fuzz += `<circle cx="${x}" cy="${y}" r="2.800"/>`;
  }
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4,
      r = 15 * Math.sqrt((i + 0.5) / 38),
      t = i * 1.7;
    flakes += `<path d="M${polar(a, r)}l${polar(t, 3)}" stroke="${i % 3 ? '#e2d3ae' : '#fff'}"/>`;
  }
  return (
    inked('#a8935f', '#fffaf0', '<circle r="14.500"/>' + fuzz, 2.4) +
    `<g stroke-width="1.300" stroke-linecap="round">${flakes}</g><ellipse cy="-1.500" rx="10" ry="6" fill="#fffaf0" opacity=".9"/>` +
    paperCup('#8f1f2b', '#ffffff', '#e8a0a8') +
    '<path d="M-13.500 11.500Q0 15.500 13.500 11.500" stroke="#d8323c" stroke-width="2" fill="none"/>' +
    ''
  );
}
function sodaCan(open) {
  const body = '<path d="M-14-17Q-14-20-11-22H11Q14-20 14-17V17Q14 20 11 22H-11Q-14 20-14 17Z"/>';
  return (
    inked('#6d0a12', '#e2323a', body, 3.4) +
    '<path d="M7-22H11Q14-20 14-17V17Q14 20 11 22H7Z" fill="#8f0f1a" opacity=".45"/>' +
    '<path d="M-14 9C-7 2 4 17 14 7V13C4 22-6 8-14 15Z" fill="#fff"/>' +
    inked('#5b6270', '#dfe4ee', '<rect x="-11.500" y="-24.500" width="23" height="4.500" rx="2"/>', 1.6) +
    inked('#5b6270', '#c3cad8', '<rect x="-11.500" y="20.500" width="23" height="4" rx="2"/>', 1.6) +
    '<ellipse cy="-24" rx="4" ry="1.200" fill="#8a92a2"/><rect x="-11.200" y="-16" width="3.400" height="20" rx="1.700" fill="#fff" opacity=".6"/>' +
    '<circle cx="10" cy="-14" r="1" fill="#fff" opacity=".7"/><circle cx="7.500" cy="17" r=".9" fill="#e2323a"/>' +
    ''
  );
}
const colaBottle = () =>
  inked(
    '#1d0a05',
    '#4b1d0e',
    '<path d="M-4.500-31V-20C-5-14-11-11-11-2C-11 3-9 6-9 10C-9 14-11 17-11 23Q-11 29-6 29H6Q11 29 11 23C11 17 9 14 9 10C9 6 11 3 11-2C11-11 5-14 4.500-20V-31Z"/>',
  ) +
  '<path d="M-3-20C-4-13-8.500-10-8.500-3" stroke="#fff" stroke-width="2.200" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-8 14Q-9 18-8.500 23" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>' +
  '<g fill="#c98a5a" opacity=".7"><circle cx="3" cy="22" r="1.200"/><circle cx="-2" cy="25" r=".9"/><circle cx="6" cy="17" r=".9"/><circle cx="2" cy="-17" r=".8"/></g>' +
  inked('#6d0a12', '#e2323a', '<path d="M-10.600-4Q0-1 10.600-4L9.200 9Q0 12-9.200 9Z"/>', 1.4) +
  '<path d="M-9.500 6Q-3 2 2 6T9.400 6L9.200 9Q0 12-9.200 9Z" fill="#fff"/>' +
  inked('#6d0a12', '#ff5a5f', '<rect x="-5.500" y="-35" width="11" height="5" rx="1.500"/>', 1.4) +
  '';

/** The chocolate bar in its purple wrapper. */
const chocoBar = () => {
  const sq = (x, y) =>
    `<rect x="${x}" y="${y}" width="11" height="11" rx="2" fill="#8a5230"/><rect x="${x + 1.5}" y="${y + 1.5}" width="8" height="7.500" rx="1.500" fill="#9f6640"/>`;
  return (
    inked('#2b1208', '#6b3a20', '<rect x="-18" y="-33" width="36" height="34" rx="4"/>') +
    [-17, -5.5, 6].map(x => sq(x, -32) + sq(x, -20)).join('') +
    at(-11.5, -26.5, 0.3, PIECES.nut0) +
    at(11.5, -27, 0.3, PIECES.nut0, 20) +
    at(0, -14.5, 0.3, PIECES.nut0, -15) +
    inked('#6d7488', '#e9edf6', '<path d="M-20-6L-16-11L-11-7L-6-12L0-7L6-12L11-7L16-11L20-6V2H-20Z"/>', 2) +
    inked('#2c0f4a', '#7a3fb5', '<rect x="-20" y="-5" width="40" height="38" rx="3.500"/>') +
    '<path d="M13-5H16.500Q20-5 20-1.500V29.500Q20 33 16.500 33H13Z" fill="#2c0f4a" opacity=".35"/><path d="M-20 21C-10 12 6 30 20 18V24C6 35-8 19-20 27Z" fill="#ffd24a"/>' +
    '<rect x="-16.500" y="-1" width="3.500" height="17" rx="1.700" fill="#fff" opacity=".4"/>' +
    ''
  );
};
const cakeCute = () =>
  inked('#7886a3', '#eef3fc', '<ellipse cy="27" rx="33" ry="5.500"/><path d="M-5 27H5L9 36H-9Z"/>', 2.4) +
  inked('#24458f', '#7fabff', '<path d="M-26 4V24Q0 33 26 24V4Z"/>') +
  '<path d="M17 5H26V24Q22 26.500 17 27.500Z" fill="#24458f" opacity=".28"/>' +
  inked(
    '#24458f',
    '#fff',
    '<path d="M-26 3Q0-7 26 3V9Q25 14 21.500 13T17 12Q14 19 10.500 17T5 15Q1 21-3 18T-9 15Q-12 20-15.500 16T-20 13Q-26 14-26 9Z"/>',
    2,
  ) +
  '' +
  inked('#24458f', '#7fabff', '<path d="M-16-14V-1Q0 5 16-1V-14Z"/>') +
  inked(
    '#24458f',
    '#fff',
    '<path d="M-16-15Q0-22 16-15V-9Q14-4 11-7T6-7Q3-1 0-5T-6-7Q-9-2-11-6T-16-9Z"/>',
    2,
  ) +
  at(-9, -18, 0.36, PIECES.strawberry, -12) +
  at(9, -18, 0.36, PIECES.strawberry, 12) +
  at(0, -21, 0.4, PIECES.cherry) +
  at(-21, 1, 0.24, PIECES.blueberry) +
  at(21, 1, 0.24, PIECES.blueberry);

const NUT = '<path d="M0-17C6-14 17-9 17 3C17 12 9 17.500 0 17.500S-17 12-17 3C-17-9-6-14 0-17Z"/>';
const PIECES = {
  nut0:
    inked('#5f3111', '#c98546', NUT, 4) +
    '<path d="M0-17C6-14 13-10 15.500-3Q10-7 6-3Q3-7 0-3.500Q-3-7-6-3Q-10-7-15.500-3C-13-10-6-14 0-17Z" fill="#f0cf9c"/>' +
    shine(-9, 5, 2.4, 5, 15, 0.5),
  almond:
    inked(
      '#6e3d15',
      '#e0a463',
      '<path d="M0-18C7-12 17-6 16 5C15 14 8 17.500 0 17.500S-15 14-16 5C-17-6-7-12 0-18Z"/>',
    ) +
    '<path d="M0-13V-9M-5-9Q-10-3-11 4M5-9Q10-3 11 4M-4 12V15M4 12V15" stroke="#b5763a" stroke-width="1.500" fill="none" stroke-linecap="round"/>' +
    shine(-10, 0, 1.8, 4.5, 25, 0.55) +
    '',
  truffle: (() => {
    let bumps = '',
      dust = '';
    for (let i = 0; i < 15; i++) {
      const [x, y] = polar(i * 0.419, 13.5).split(' ');
      bumps += `<circle cx="${x}" cy="${y}" r="3.600"/>`;
    }
    for (let i = 0; i < 20; i++) {
      const [x, y] = polar(i * 2.4, 15 * Math.sqrt((i + 1) / 21)).split(' ');
      dust += `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.4}" fill="${i % 2 ? '#a5683f' : '#542a14'}"/>`;
    }
    return (
      inked('#2b1208', '#7a4426', '<circle r="14"/>' + bumps, 2.4) +
      dust +
      '<ellipse rx="10" ry="6" fill="#7a4426" opacity=".9"/>' +
      shine(-8, -9, 3.6, 2, -40, 0.45) +
      ''
    );
  })(),
  coconut: coconutBall(),
  gold: goldBall(),
  golden: goldBall(1),
  strawberry:
    inked(
      '#7a0f1c',
      '#f2414f',
      '<path d="M0 17C-9 13-15 4-14-4C-13-11-5-12 0-9C5-12 13-11 14-4C15 4 9 13 0 17Z"/>',
    ) +
    '<g fill="#ffe08a"><ellipse cx="-9" cy="-2" rx="1" ry="1.500"/><ellipse cx="9" cy="-2" rx="1" ry="1.500"/><ellipse cx="-6" cy="8" rx="1" ry="1.500"/><ellipse cx="6" cy="8" rx="1" ry="1.500"/><ellipse cy="12" rx="1" ry="1.500"/><ellipse cy="-5" rx="1" ry="1.500"/></g>' +
    inked('#1a5a2a', '#58c45f', '<path d="M0-10L-9-8L-6-13L-10-16L-3-15L0-19L3-15L10-16L6-13L9-8Z"/>', 1.6) +
    shine(-10, -5, 1.5, 3, 20) +
    '',
  blueberry:
    inked('#1c2a66', '#5b7be0', '<circle r="15"/>') +
    '<path d="M0-12L2-8.500L6-9L4.500-5.500L7-2.500L2.500-3L0 0L-2.500-3L-7-2.500L-4.500-5.500L-6-9L-2-8.500Z" fill="#2a3b86"/>' +
    shine(-9, -6, 2.4, 4, 35) +
    '',
  cherry:
    '<path d="M-7 4Q-5-9 6-17M8 6Q9-7 6-17" stroke="#3c6b2a" stroke-width="2.200" fill="none" stroke-linecap="round"/>' +
    inked('#1a5a2a', '#58c45f', '<path d="M6-17Q14-21 18-14Q11-10 6-17Z"/>', 1.4) +
    inked(
      '#6d0a16',
      '#e5303f',
      '<circle cx="-7.500" cy="8" r="8"/><circle cx="8.500" cy="9.500" r="7.500"/>',
      2.6,
    ) +
    shine(-11, 5, 1.5, 2.6, 30) +
    shine(5, 6.5, 1.4, 2.3, 30) +
    '' +
    '',
  star:
    inked(
      '#96600a',
      '#ffd24a',
      '<path d="M0-16L4.800-5.600L16-4.600L7.600 3L10 14L0 8.400L-10 14L-7.600 3L-16-4.600L-4.800-5.600Z"/>',
      4,
    ) +
    shine(-4, -6, 1.4, 3.6, 25, 0.7) +
    '',
  candy:
    inked('#8c2456', '#ffa6cb', '<path d="M-9 0L-19-8L-16 0L-19 8ZM9 0L19-8L16 0L19 8Z"/>', 2.4) +
    inked('#8c2456', '#ff7fb2', '<circle r="10.500"/>', 2.6) +
    '<path d="M-6-8.500Q0-3 8.500-6M-10 1Q-2 6 2 10" stroke="#fff" stroke-width="2.600" fill="none" opacity=".75"/>' +
    '',
  candle:
    inked('#2c4fa8', '#9fc0ff', '<rect x="-5" y="-4" width="10" height="23" rx="2.500"/>', 2.4) +
    '<path d="M-5 3L5-2M-5 11L5 6M-5 18L5 13" stroke="#fff" stroke-width="2.600"/><path d="M0-4V-8" stroke="#3b2a14" stroke-width="1.600"/>' +
    inked('#c4500a', '#ffb02e', '<path d="M0-20C5-14 5.500-11 0-7C-5.500-11-5-14 0-20Z"/>', 1.6) +
    '<path d="M0-14.500Q2.500-10.500 0-8.500Q-2.500-10.500 0-14.500Z" fill="#fff3a8"/>',
  peanut:
    inked(
      '#80501a',
      '#e6b566',
      '<path d="M0-18C7-18 10-13 9-8C8-4 8-2 10 2C14 10 9 18 0 18S-14 10-10 2C-8-2-8-4-9-8C-10-13-7-18 0-18Z"/>',
    ) +
    '<path d="M-4-13V-9M4-13V-9M-6 14V11M6 14V11M0 15V13" stroke="#bd8436" stroke-width="1.700" stroke-linecap="round"/>' +
    shine(-7, 5, 1.6, 3.4, 15) +
    '',
  cookie:
    inked('#6b3b12', '#e0a357', '<circle r="15.500"/>') +
    '<g fill="#5a2d12"><circle cx="-9" cy="-7" r="2.500"/><circle cx="4" cy="-11" r="2.200"/><circle cx="11" cy="-3" r="2"/><circle cx="-11" cy="7" r="1.900"/><circle cx="7" cy="11" r="2.500"/><circle cx="-3" cy="12" r="2"/></g>' +
    shine(-3, -11, 3, 1.4, -15, 0.45) +
    '',
  flour:
    inked(
      '#8a6a3a',
      '#fdf4de',
      '<path d="M-12-12L-14 14Q-14 17-11 17H11Q14 17 14 14L12-12Z"/><path d="M-13-17H13L12-11H-12Z"/>',
    ) +
    '<path d="M-12-11H12" stroke="#d9c39a" stroke-width="1.600"/><path d="M0-9V-1M-4-7Q-3-3 0-3M4-7Q3-3 0-3" stroke="#d99a2b" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M-13.500 11L13.500 11" stroke="#7fabff" stroke-width="3.500"/>' +
    '',
  egg:
    inked(
      '#a8855a',
      '#fff3df',
      '<path d="M0-17C9-17 14-3 14 4C14 13 8 17.500 0 17.500S-14 13-14 4C-14-3-9-17 0-17Z"/>',
    ) +
    '<path d="M9-9C14 0 14 12 4 17Q14 16 14 4C14-1 12-6 9-9Z" fill="#e6c9a0" opacity=".7"/>' +
    shine(-7, -6, 2.4, 4.5, 25, 0.9) +
    '',
  butter:
    inked('#9a6f0c', '#ffdf6b', '<path d="M-17-3L-10-11H17V6L11 13H-17Z"/>') +
    '<path d="M-17-3L-10-11H17L11-3Z" fill="#fff2ae"/><path d="M11-3L17-11V6L11 13Z" fill="#e8b830"/><path d="M-17 4H-17V13H-6V-3H-11" fill="#fff" opacity=".0"/>' +
    '',
  milk:
    inked(
      '#2c4fa8',
      '#ffffff',
      '<path d="M-10-6L-6-14H6L10-6V17H-10Z"/><rect x="-6" y="-18" width="12" height="4.500" rx="1"/>',
    ) +
    '<path d="M-10-6H10V-1Q5 3 0-1T-10-1Z" fill="#7fabff"/><path d="M6-14L10-6V17H6V-6L3-14Z" fill="#2c4fa8" opacity=".15"/>' +
    '',
  sugar:
    inked('#6d7f9f', '#eaf4ff', '<path d="M-13-8H13L12 14Q12 17 9 17H-9Q-12 17-12 14Z"/>') +
    '<path d="M-12-1Q-6-5 0-1.500T12-1L11.400 14Q11 16.500 8.500 16.500H-8.500Q-11 16.500-11.400 14Z" fill="#fff"/>' +
    inked('#8c2456', '#ff9fc6', '<rect x="-14" y="-15" width="28" height="7" rx="2.500"/>', 2) +
    '<path d="M-9-5V6" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>' +
    '',
  cocoa:
    inked('#2b1208', '#8a4f2a', '<path d="M-12-10H12V14Q12 17 9 17H-9Q-12 17-12 14Z"/>') +
    '<path d="M7-10H12V14Q12 17 9 17H7Z" fill="#2b1208" opacity=".3"/><rect x="-12" y="-3" width="24" height="14" fill="#ffe9c9"/>' +
    inked('#2b1208', '#e8b45a', '<rect x="-13.500" y="-16" width="27" height="7" rx="2.500"/>', 2) +
    '<path d="M-9-13.500H3" stroke="#fff" stroke-width="1.600" opacity=".7" stroke-linecap="round"/>' +
    '',
  garlic:
    inked(
      '#8a7a90',
      '#fbf6fb',
      '<path d="M-2-18Q-1-11-6-7C-14-3-17 4-14 10C-11 17-4 17 0 15C4 17 11 17 14 10C17 4 14-3 6-7Q2-10 3-18Z"/>',
    ) +
    '<path d="M-4-7Q-11 3-6 14M4-7Q11 3 6 14" stroke="#cdb9d3" stroke-width="1.600" fill="none"/>' +
    '',
  fish:
    inked('#1f5a86', '#6fc3ef', '<path d="M-16 1C-12-9 2-12 9-2L18-9Q16 1 18 11L9 4C2 13-12 11-16 1Z"/>') +
    '<path d="M-1-6Q3 1-1 8M3-4Q6 1 3 6" stroke="#3f97c9" stroke-width="1.600" fill="none"/><path d="M-3-9Q2-15 6-7Z" fill="#3f97c9"/><circle cx="-9" cy="-1" r="2.200" fill="#fff"/><circle cx="-9.400" cy="-1" r="1.300" fill="#10283b"/><path d="M-13 4Q-11 6-9 4.500" stroke="#10283b" stroke-width="1.200" fill="none" stroke-linecap="round"/>',
  chili:
    inked(
      '#7a0f14',
      '#ee3a34',
      '<path d="M8-12C13-5 11 6 2 12C-4 16-12 17-18 14C-9 12-5 6-4-1C-3-8 3-14 8-12Z"/>',
    ) +
    inked('#1a5a2a', '#58c45f', '<path d="M1-9Q4-15 9-15Q14-13 12-7Q7-11 1-9Z"/>', 1.6) +
    '<path d="M9-14Q9-18 14-19" stroke="#1a5a2a" stroke-width="2.800" fill="none" stroke-linecap="round"/>' +
    shine(-0.5, -2, 1.2, 4, 15) +
    '',
  broccoli:
    inked('#3d6b1c', '#b8e07a', '<path d="M-5 2L-6 15Q0 19 6 15L5 2Z"/>', 2.6) +
    inked(
      '#174a1f',
      '#4caf50',
      '<circle cx="-9" cy="-2" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="-5" cy="-10" r="7"/><circle cx="6" cy="-10" r="7"/><circle cy="-3" r="8"/>',
      2.8,
    ) +
    '<g fill="#7fd67f"><circle cx="-10" cy="-5" r="1.800"/><circle cx="-4" cy="-13" r="2"/><circle cx="6" cy="-13" r="1.700"/><circle cx="12" cy="-4" r="1.400"/></g>' +
    '<circle cx="-4" cy="-2" r="1.600" fill="#10240f"/><circle cx="4" cy="-2" r="1.600" fill="#10240f"/><path d="M-7.500-6L-2.500-4M7.500-6L2.500-4" stroke="#10240f" stroke-width="1.600" stroke-linecap="round"/><path d="M-2.500 3.500Q0 1.500 2.500 3.500" stroke="#10240f" stroke-width="1.400" fill="none" stroke-linecap="round"/>',
};
PIECES.nut = PIECES.nut0 + '';

/** One gummy bear: dark edge so bears do not melt into each other, a face and a shine. */
function gummyBear(x, y, turn, size, color, edge) {
  const shape =
    '<circle cx="-7.5" cy="-14" r="4.6"/><circle cx="7.5" cy="-14" r="4.6"/><circle cx="0" cy="-7" r="9.5"/><ellipse cx="0" cy="8" rx="9.5" ry="10.500"/><ellipse cx="-10" cy="4" rx="3.800" ry="5" transform="rotate(28 -10 4)"/><ellipse cx="10" cy="4" rx="3.800" ry="5" transform="rotate(-28 10 4)"/><circle cx="-5.500" cy="17" r="4.800"/><circle cx="5.500" cy="17" r="4.800"/>';
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><g fill="${edge}" stroke="${edge}" stroke-width="3.6">${shape}</g><g fill="${color}">${shape}</g><ellipse cx="0" cy="9" rx="5.500" ry="6.500" fill="#fff" opacity=".2"/><ellipse cx="-4" cy="-11" rx="2" ry="3" fill="#fff" opacity=".65" transform="rotate(30 -4 -11)"/><circle cx="-3.300" cy="-7" r="1.300" fill="#2a1030"/><circle cx="3.300" cy="-7" r="1.300" fill="#2a1030"/></g>`;
}
// red, orange, yellow, green, blue: color and edge
const BEARS = [
  ['#ff5555', '#a81d2a'],
  ['#ffa733', '#b8620c'],
  ['#ffe45c', '#b8930c'],
  ['#62d468', '#1f7a35'],
  ['#5aa5ff', '#1d4fa8'],
];
/** A glass bowl of gummy bears in an 80 x 80 box. */
function gummyBowl() {
  const [R, O, Y, G, B] = BEARS;
  return (
    '<ellipse cx="40" cy="72" rx="24" ry="4" fill="#00000040"/><path d="M8 34q0 38 32 38t32-38z" fill="#9cc6ee" fill-opacity=".35"/>' +
    gummyBear(24, 28, -14, 0.86, ...G) +
    gummyBear(56, 28, 14, 0.86, ...O) +
    gummyBear(40, 24, 0, 0.94, ...R) +
    gummyBear(24, 50, -10, 0.78, ...Y) +
    gummyBear(56, 50, 10, 0.78, ...B) +
    gummyBear(40, 52, 0, 0.82, ...G) +
    '<path d="M8 34q0 38 32 38t32-38q-32 9-64 0z" fill="#dcefff" fill-opacity=".3"/><path d="M8 34q0 38 32 38t32-38" fill="none" stroke="#eef7ff" stroke-width="2.4"/><path d="M8 34q32 9 64 0" fill="none" stroke="#eef7ff" stroke-width="2.4"/><path d="M14 42q2 14 12 21" stroke="#fff" stroke-width="2.600" opacity=".7" fill="none" stroke-linecap="round"/>'
  );
}
const floorShade = '<ellipse cx="40" cy="73" rx="27" ry="4" fill="#00000040"/>';
/** A pile of Ferrero and Raffaello on a golden tray. */
const treatPile = () =>
  floorShade +
  at(28, 38, 0.6, PIECES.gold, -6) +
  at(52, 38, 0.6, PIECES.coconut, 6) +
  at(40, 20, 0.62, PIECES.gold) +
  at(16, 57, 0.6, PIECES.coconut, -8) +
  at(40, 57, 0.62, PIECES.gold) +
  at(64, 57, 0.6, PIECES.coconut, 8) +
  inked('#7d4e08', '#f2c14e', '<path d="M4 65H76L70 74H10Z"/>', 2.4) +
  '<path d="M9 68H60" stroke="#fff3bd" stroke-width="2" stroke-linecap="round"/>';
const ART = {
  bears: gummyBowl(),
  cola: floorShade + at(23, 41, 1.02, colaBottle(), -5) + at(54, 47, 0.98, sodaCan(), 6),
  cake: '<ellipse cx="40" cy="76" rx="20" ry="3" fill="#00000040"/>' + at(40, 41, 0.98, cakeCute()),
  choc: floorShade + at(40, 39.5, 1.02, chocoBar(), -7),
  ferrero: treatPile(),
};

// ---------- the same drawings for canvas ----------
const SPRITES = {};
const SPRITE_SRC = Object.fromEntries(Object.entries(PIECES).map(([k, s]) => [k, [s, '-21 -21 42 42']]));
BEARS.forEach((b, i) => (SPRITE_SRC['bear' + i] = [gummyBear(0, -2, 0, 1, ...b), '-24 -24 48 48']));
SPRITE_SRC.can = [sodaCan(), '-28 -28 56 56'];
SPRITE_SRC.canO = [sodaCan(1), '-28 -28 56 56'];
/** Turns every drawing into a small picture once, so the games do not redraw the SVG on every frame. */
const artReady = Promise.all(
  Object.entries(SPRITE_SRC).map(
    ([k, [s, vb]]) =>
      new Promise(done => {
        const z = k === 'golden' || k === 'gold' || k === 'coconut' ? 400 : 224,
          i = new Image();
        i.onload = () => {
          const v = document.createElement('canvas');
          v.width = v.height = z;
          v.getContext('2d').drawImage(i, 0, 0, z, z);
          SPRITES[k] = v;
          done();
        };
        i.onerror = done;
        i.src =
          'data:image/svg+xml,' +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="${z}" height="${z}" viewBox="${vb}">${s}</svg>`,
          );
      }),
  ),
);
/** Draws a piece on canvas. size is the width of its whole box. */
function drawArt(c, name, x, y, size, turn) {
  const v = SPRITES[name];
  if (!v) return;
  c.save();
  c.translate(x, y);
  if (turn) c.rotate(turn);
  c.drawImage(v, -size / 2, -size / 2, size, size);
  c.restore();
}
