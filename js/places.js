'use strict';
/* The places around the tree: cabin, living room, snack bar, snowman. Same style as art.js. */

const WOOD = ['#3b1f10', '#b0703c'],
  WOOD2 = ['#3b1f10', '#8a5230'];
const rect = (x, y, w, h, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const line = (d, c, w = 2, o = 1) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;

function cabin() {
  // log wall: every log is lit from above
  const logs = [0, 1, 2, 3, 4, 5]
    .map(
      i =>
        `<rect x="${i % 2 ? 2 : 3}" y="${19 + i * 5}" width="${i % 2 ? 64 : 62}" height="5.300" rx="2" fill="url(#cLog)"/>${[2, 66].map(x => `<circle cx="${x}" cy="${21.6 + i * 5}" r="2.500" fill="#b98a5e"/><circle cx="${x}" cy="${21.6 + i * 5}" r="1.200" fill="none" stroke="#6d4629" stroke-width=".5"/>`).join('')}`,
    )
    .join('');
  const glass = x =>
    `<rect x="${x - 1.6}" y="24" width="15.200" height="14" rx="1" fill="#4a2c1a"/><rect x="${x}" y="25.500" width="12" height="11" fill="url(#cWin)"/><path d="M${x + 6} 25.500V36.500M${x} 31H${x + 12}" stroke="#4a2c1a" stroke-width="1.100"/><path d="M${x - 2.4} 38.600Q${x + 6} 35.800 ${x + 14.4} 38.600V39.800H${x - 2.4}Z" fill="#f3f7fd"/>`;
  const stones = [
    [47, 0, 5],
    [52.4, 0, 4.6],
    [47, 3.6, 3.6],
    [51, 3.6, 6],
    [47, 7.2, 5.6],
    [53, 7.2, 4],
    [47, 10.8, 4],
    [51.4, 10.8, 5.6],
  ]
    .map(([x, y, w], i) => `<rect x="${x}" y="${y - 3}" width="${w}" height="3.200" rx=".8" fill="${['#8b8f9b', '#757a88', '#9a9ea8'][i % 3]}"/>`)
    .join('');
  return `<defs><linearGradient id="cLog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07c50"/><stop offset=".45" stop-color="#8a5a38"/><stop offset="1" stop-color="#4b2d1a"/></linearGradient><radialGradient id="cWin" cy=".65"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="#ffcf73"/><stop offset="1" stop-color="#e79a3c"/></radialGradient><linearGradient id="cRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6eefa"/><stop offset="1" stop-color="#a9bedf"/></linearGradient></defs>
 <g id="house" data-egg="house" class="egg" transform="translate(-345 533) scale(1.2)"><rect x="-8" y="-20" width="84" height="70" fill="#0000"/>
 <ellipse cx="34" cy="50" rx="46" ry="4" fill="#1d2b4a" opacity=".35"/>
 <rect x="46.400" y="-4" width="11.200" height="24" rx=".8" fill="#555a68"/>${stones}<path d="M45-3Q45-8 49-7Q52-9.500 55-7Q59-7.500 59-3Q52-1.500 45-3Z" fill="url(#cRoof)"/>
 <g class="smk"><circle cx="52" cy="-10" r="4" fill="#dfe8fa"/></g><g class="smk s2"><circle cx="55" cy="-10" r="5" fill="#dfe8fa"/></g><g class="smk s3"><circle cx="50" cy="-10" r="4" fill="#dfe8fa"/></g>
 <path d="M34 1L64 20H4Z" fill="#6f4529"/><path d="M12 15.500H56M19 11H49M26 6.500H42" stroke="#3f2615" stroke-width=".9" opacity=".6"/><circle cx="34" cy="12.500" r="3.400" fill="#4a2c1a"/><circle class="lt" cx="34" cy="12.500" r="2.400" fill="#ffd787"/>
 ${logs}<path d="M3 19H65V24Q34 19 3 24Z" fill="#1c0f08" opacity=".45"/>
 ${glass(10)}${glass(46)}<g class="lt" pointer-events="none"><circle cx="16" cy="31" r="19" fill="url(#fg)"/><circle cx="52" cy="31" r="19" fill="url(#fg)"/></g>
 <rect x="27.200" y="28" width="13.600" height="21.500" rx="1" fill="#3a2214"/>${EGG_ART.door()}<circle cx="34" cy="34.500" r="0" fill="none"/>
 <path d="M26 49.500H42L44 52H24Z" fill="#dfe8f6"/>
 <path d="M34-4L-6 21.500Q-7.500 25 -3.500 25.500Q0 27 3 23.500Q7 25.500 11 20.500Q16 21.500 19 15Q25 15 27.500 9.500Q31 9.500 34 6.500Q37 9.500 41 9.500Q43 15 49 15Q52 21.500 57 20.500Q61 25.500 65 23.500Q68 27 71.500 25.500Q75.500 25 74 21.500Z" fill="url(#cRoof)"/><path d="M34-2.500L2 18" stroke="#fff" stroke-width="1.600" stroke-linecap="round" opacity=".9"/></g>`;
}

/** Waits under the forest: a wolf that howls. Only the eyes show. */
const wolfSvg = () =>
  `<g id="wolf" data-egg="wolf" class="egg" transform="translate(-52 570) scale(1.15)"><rect x="-22" y="-44" width="44" height="60" fill="#0000"/><g class="ob">
 ${inked('#141a33', '#7d8fb8', '<path d="M12 12C22 10 22-2 15-6C18 0 14 4 10 6Z"/><path d="M-9 14C-12 4-10-6 0-6S12 4 9 14Z"/>', 2.2)}
 ${inked('#141a33', '#dfe7f7', '<path d="M-5 14C-7 4-4-3 0-3S7 4 5 14Z"/>', 1.2)}
 ${inked('#141a33', '#8fa2cc', '<path d="M-14-11L-12-29L-5-20Q0-22 5-20L12-29L14-11L18-7L12-4C9 1 4 3 0 3S-9 1-12-4L-18-7Z"/>', 2.2)}
 <path d="M-10.500-24L-10-18L-7-20ZM10.500-24L10-18L7-20Z" fill="#ffb3c6"/><path d="M-11-6C-6-10-3-7 0-9C3-7 6-10 11-6C8 1 4 2.500 0 2.500S-8 1-11-6Z" fill="#fff"/>
 <ellipse cy="-5.500" rx="2.200" ry="1.600" fill="#141a33"/><ellipse class="aw" cy="-.8" rx="2" ry="2.300" fill="#141a33"/><ellipse cx="-10" cy="-4.500" rx="1.800" ry="1" fill="#ff6f86" opacity=".6"/><ellipse cx="10" cy="-4.500" rx="1.800" ry="1" fill="#ff6f86" opacity=".6"/></g>
 <g class="oe"><circle cx="-5.500" cy="-11.500" r="2.500" fill="#ffd24a"/><circle cx="5.500" cy="-11.500" r="2.500" fill="#ffd24a"/><circle cx="-5.500" cy="-11.500" r="1.300" fill="#141a33"/><circle cx="5.500" cy="-11.500" r="1.300" fill="#141a33"/></g>
 <text class="awoo" x="14" y="-30" font-family="Caveat,cursive" font-weight="700" font-size="15" fill="#ffe9a8">awoooo</text></g>`;

function snowman() {
  const ball = (y, r) =>
    inked('#8fa9d6', '#fff', `<circle cy="${y}" r="${r}"/>`, 3) +
    `<path d="M${r * 0.5} ${y - r * 0.8}A${r} ${r} 0 0 1 ${-r * 0.35} ${y + r * 0.93}A${r * 1.2} ${r * 1.2} 0 0 0 ${r * 0.5} ${y - r * 0.8}Z" fill="#cfdff7"/>` +
    shine(-r * 0.5, y - r * 0.5, r * 0.13, r * 0.24, 35, 0.95);
  const twig = d => line(d, '#3b1f10', 5.4) + line(d, '#8a5230', 2.8);
  const btn = y =>
    `<circle cy="${y}" r="2.600" fill="#2a3358"/><circle cx="-.8" cy="${y - 0.8}" r=".8" fill="#fff" opacity=".8"/>`;
  return `<g id="snowman" data-egg="snowman" class="egg" transform="translate(430 790)"><ellipse cx="0" cy="2" rx="36" ry="7" fill="#5b739f" opacity=".4"/><g class="snb">
 ${twig('M-16-66L-34-84M-28-78l-8-6M-26-76l-10 3')}${twig('M16-66L45-80M34-74l8-10M31-73l10 4')}
 ${ball(-23, 26)}${ball(-61, 20)}${ball(-93, 16)}${btn(-60)}${btn(-51)}${btn(-32)}
 ${cute(0, -95, 1.55)}${inked('#a3480c', '#ff9a2e', '<path d="M-1-92.500L15-89.500L-1-87.500Q-2.500-90-1-92.500Z"/>', 1.6)}
 ${inked('#24458f', '#5b8cff', '<path d="M8-78L18-80L20-54L9-52Z"/><path d="M-17-82Q0-72 17-82V-73Q0-63-17-73Z"/>', 2.2)}${line('M-10-77V-69M0-75V-66M10-77V-69', '#fff', 2.6)}${line('M10-66L18.500-67.500M10-59L19-60.500', '#fff', 2.6)}
 <g class="pen">${at(0, -117, 0.82, bunnyHead('snow'))}</g>
 <g class="hat">${inked('#0d1226', '#2f3a63', '<path d="M-12-109L-13-134Q0-139 13-134L12-109Z"/>', 2.4)}<path d="M-12.300-115Q0-111 12.300-115L12-109Q0-105-12-109Z" fill="#e0434c"/>${inked('#0d1226', '#2f3a63', '<ellipse cy="-107" rx="21" ry="4.500"/>', 2.4)}${line('M-8-131V-119', '#fff', 2.4, 0.45)}${at(8, -112, 0.4, PIECES.star)}</g></g></g>`;
}

/* Shared shading for the living corner and the snack bar: light and shadow instead of outlines. */
const ROOM_DEFS = (() => {
  const grad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') =>
    `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
  const side = 'x1="0" y1="0" x2="1" y2="0"';
  return `<defs>
 ${grad('rWood', [[0, '#7b5136'], [0.5, '#66402a'], [1, '#4a2c1c']])}${grad('rWoodTop', [[0, '#a2714b'], [1, '#75492f']])}${grad('rWoodDk', [[0, '#1c110b'], [1, '#38241a']])}
 ${grad('rPost', [[0, '#4a2d1c'], [0.35, '#87593a'], [1, '#432818']], side)}
 ${grad('rBrass', [[0, '#6e5426'], [0.4, '#e3c787'], [1, '#6b5024']], side)}
 ${grad('rShade', [[0, '#e9cf9d'], [0.55, '#ffeec6'], [1, '#f6d490']])}${grad('rShadeOff', [[0, '#8d8371'], [1, '#6f6656']])}
 ${grad('rBack', [[0, '#4f6b5e'], [0.45, '#3a5449'], [1, '#22362e']])}${grad('rSeat', [[0, '#5f7d6f'], [1, '#33493f']])}${grad('rArm', [[0, '#2a3f36'], [0.4, '#557264'], [1, '#263a31']], side)}${grad('rFront', [[0, '#30463c'], [1, '#1c2d26']])}
 ${grad('rKnit', [[0, '#f0e6d4'], [1, '#bdae96']])}${grad('rThrow', [[0, '#8e3a3d'], [1, '#5c2024']])}
 ${grad('rBezel', [[0, '#3a3d44'], [0.06, '#16181c'], [1, '#0a0b0d']])}${grad('rGlass', [[0, '#fff', 0.1], [0.5, '#fff', 0.02], [1, '#fff', 0]], 'x1="0" y1="0" x2="1" y2="1"')}
 ${grad('rFlA', [[0, '#e8430a', 0], [0.35, '#f0560c', 0.75], [1, '#ff8a1e', 0.95]])}${grad('rFlB', [[0, '#ff9a1c', 0], [0.4, '#ffae2c', 0.85], [1, '#ffd05c', 1]])}${grad('rFlC', [[0, '#ffe08a', 0], [0.45, '#ffeaa6', 0.9], [1, '#fffbe6', 1]])}
 ${grad('rLog', [[0, '#6b4a34'], [0.45, '#3d281b'], [1, '#160d08']])}
 ${grad('rRed', [[0, '#6d1b22'], [0.25, '#a8323a'], [0.8, '#b23a41'], [1, '#7e222a']])}${grad('rCream', [[0, '#a89a84'], [0.25, '#e6dac4'], [0.8, '#efe5d2'], [1, '#bcae97']])}${grad('rSnow', [[0, '#ffffff'], [0.6, '#eef3fb'], [1, '#b9c8e2']])}
 <radialGradient id="rRug"><stop offset="0" stop-color="#8d3b3b"/><stop offset=".7" stop-color="#6f2529"/><stop offset="1" stop-color="#53191e"/></radialGradient>
 <radialGradient id="rSh"><stop offset="0" stop-color="#1d2b4a" stop-opacity=".55"/><stop offset=".6" stop-color="#1d2b4a" stop-opacity=".28"/><stop offset="1" stop-color="#1d2b4a" stop-opacity="0"/></radialGradient>
 <radialGradient id="rVig" cx=".5" cy=".78" r=".75"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".3"/><stop offset=".45" stop-color="#3a1608" stop-opacity=".12"/><stop offset="1" stop-color="#050202" stop-opacity=".82"/></radialGradient>
 <radialGradient id="rHot" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".75"/><stop offset=".5" stop-color="#7a2a0a" stop-opacity=".45"/><stop offset="1" stop-color="#120604" stop-opacity="0"/></radialGradient></defs>`;
})();
const softShadow = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#rSh)"/>`;
const fillRect = (x, y, w, h, fill, r = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
/** A few long, uneven lines of wood grain. */
function grain(x, y, w, h, n) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const Y = y + ((i + 0.5) / n) * h,
      a = x + ((i * 37) % 23),
      b = x + w - ((i * 53) % 31);
    d += `M${a} ${Y.toFixed(1)}C${(a + w * 0.3).toFixed(1)} ${(Y - 1.2).toFixed(1)} ${(a + w * 0.6).toFixed(1)} ${(Y + 1.3).toFixed(1)} ${b} ${Y.toFixed(1)}`;
  }
  return line(d, '#2a170c', 0.6, 0.38);
}
/** Fir garland: short needles in three greens along a line. */
const garland = (d, w) =>
  [
    ['#14281a', w, '1.6 .5'],
    ['#27472e', w * 0.78, '.9 1.3'],
    ['#4a6e48', w * 0.5, '.6 2.3'],
  ]
    .map(([c, k, dash]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${k}" stroke-dasharray="${dash}"/>`)
    .join('');

/** The cosy corner: flat TV with the fire, lamp, armchair, rug. */
function tvScene() {
  // brick wall of the fireplace, every brick a slightly different tone
  const tones = ['#6d4030', '#7d4a37', '#5f3629', '#874f3a', '#70453a', '#583126'];
  let bricks = '';
  for (let r = 0; r < 10; r++)
    for (let k = 0; k < 14; k++)
      bricks += fillRect(-296 + k * 15.6 - (r % 2) * 7.8, 672 + r * 7, 14.8, 6.2, tones[(r * 5 + k * 7 + ((r * k) % 3)) % 6], 0.6);
  const tongue = (cls, fill, x, w, h, lean, s) => {
    const y = 730;
    return `<path class="${cls}" style="animation-duration:${s}s;animation-delay:${(-s * 0.37 - w / 9).toFixed(2)}s" fill="url(#${fill})" d="M${x - w} ${y}C${x - w * 1.25} ${y - h * 0.38} ${x - w * 0.1 + lean} ${y - h * 0.5} ${x + lean} ${y - h}C${x + lean * 0.5 + w * 0.5} ${y - h * 0.62} ${x + w * 1.3} ${y - h * 0.36} ${x + w} ${y}Q${x} ${y + 4} ${x - w} ${y}Z"/>`;
  };
  const wood = (x, y, w, turn) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})">${fillRect(-w / 2, -4.2, w, 8.4, 'url(#rLog)', 4)}<path d="M${-w / 2 + 5}-1.500H${w / 2 - 9}M${-w / 2 + 9} 1H${w / 2 - 14}" stroke="#8a6248" stroke-width=".6" opacity=".6"/><path d="M${-w / 2 + 8} 3.500H${w / 2 - 8}" stroke="#ff7a22" stroke-width="1" opacity=".75" stroke-dasharray="5 3 2 4"/><ellipse cx="${w / 2 - 2}" rx="2.400" ry="4" fill="#a88560"/><ellipse cx="${w / 2 - 2}" rx="1.200" ry="2.200" fill="none" stroke="#6d4c33" stroke-width=".6"/></g>`;
  const sock = (x, c, dk) =>
    `<path d="M${x} 668V684Q${x - 5} 687 ${x - 5.5} 690Q${x - 4} 694 ${x + 1} 693Q${x + 8} 691 ${x + 8} 685V668Z" fill="${c}"/><path d="M${x + 5} 668H${x + 8}V685Q${x + 8} 691 ${x + 1} 693Q${x + 5} 689 ${x + 5} 684Z" fill="${dk}"/><path d="M${x - 1} 665.500H${x + 9}V670.500Q${x + 4} 671.500 ${x - 1} 670.500Z" fill="#d9cfbd"/>`;
  const book = (x, h, w, c) =>
    fillRect(x, 784 - h, w, h, c, 0.5) +
    fillRect(x, 784 - h, 0.8, h, '#ffffff30', 0) +
    fillRect(x + 1.2, 787 - h, w - 2.4, 0.7, '#d9c08a', 0);
  const back = 'M-69 764V716Q-70 690-47 690H-29Q-6 690-7 716V764Z';
  const shade = 'M-333.500 623H-310.500L-303 653Q-322 657-341 653Z';
  return `${ROOM_DEFS}<g id="tv" data-egg="fire" class="egg">
 <ellipse class="tvglow" cx="-190" cy="775" rx="184" ry="34" fill="url(#fg)"/>
 ${softShadow(-190, 779, 176, 27)}<ellipse cx="-190" cy="776.500" rx="155" ry="22" fill="#3f1216"/><ellipse cx="-190" cy="775" rx="155" ry="22" fill="url(#rRug)"/>
 <g fill="none"><ellipse cx="-190" cy="775" rx="150" ry="20.300" stroke="#c9ab7c" stroke-width=".9"/><ellipse cx="-190" cy="775" rx="143" ry="18" stroke="#1f2c44" stroke-width="3.600"/><ellipse cx="-190" cy="775" rx="143" ry="18" stroke="#c9ab7c" stroke-width="1.500" stroke-dasharray="1.500 4.500"/><ellipse cx="-190" cy="775" rx="136" ry="15.600" stroke="#c9ab7c" stroke-width=".7"/></g>

 ${softShadow(-190, 797, 124, 7)}
 <path d="M-286 786H-279L-283 799H-286.500ZM-101 786H-94L-93.500 799H-97Z" fill="#2e1b11"/>
 ${fillRect(-296, 758, 212, 30, 'url(#rWood)', 1.5)}${grain(-294, 760, 208, 27, 8)}
 ${fillRect(-291, 762, 84, 22.500, 'url(#rWoodDk)', 0.8)}
 ${book(-287, 17, 5, '#39506b')}${book(-281.6, 15, 4, '#7a3b34')}${book(-277.2, 18, 5.4, '#59634a')}${book(-271.4, 16, 4.4, '#a08a5e')}${book(-266.6, 17.500, 5, '#4a3a4e')}<g transform="rotate(12 -258 784)">${book(-261, 16.500, 4.6, '#8a5a3c')}</g>
 <path d="M-240 773H-216L-218.500 784H-237.500Z" fill="#a98a62"/><path d="M-240 773H-216L-216.500 775.500H-239.500Z" fill="#c4a67c"/><path d="M-238.500 777.500H-217.500M-238 780.500H-218" stroke="#7d6242" stroke-width=".7"/><path d="M-238 773Q-235 767-229 769Q-222 766-218 773Z" fill="#d8cdb9"/>
 ${[-203, -145].map(x => `${fillRect(x, 762, 55, 22.5, '#2a170d', 0.8)}${fillRect(x + 0.6, 762.6, 53.8, 21.3, 'url(#rWood)', 0.6)}${grain(x + 2, 763, 50, 20, 5)}${fillRect(x + 21, 766, 13, 1.6, 'url(#rBrass)', 0.8)}`).join('')}
 ${fillRect(-301, 751.500, 222, 7, 'url(#rWoodTop)', 1.2)}${grain(-299, 752.500, 216, 5, 2)}${fillRect(-300, 751.500, 220, 0.8, '#d3a57c', 0.4)}<path d="M-296 758.500H-84V761H-296Z" fill="#1a0e07" opacity=".45"/>

 ${softShadow(-190, 752.5, 60, 2.6)}<path d="M-222 750.500H-158L-162 748.500H-218Z" fill="#202329"/>${fillRect(-196, 741, 12, 8.500, '#14161a', 0)}
 ${fillRect(-293, 627, 206, 117.500, 'url(#rBezel)', 2.6)}
 <clipPath id="tvc2"><rect x="-290.500" y="629.500" width="201" height="111" rx="1"/></clipPath><clipPath id="hearth"><path d="M-240 733V694Q-240 678-222 678H-158Q-140 678-140 694V733Z"/></clipPath>
 <g clip-path="url(#tvc2)"><g class="tvfl2"><rect x="-292" y="628" width="204" height="114" fill="#2b211d"/>
  <g>${fillRect(-292, 670, 204, 74, '#2e1c16', 0)}${bricks}</g>
  <path d="M-248 736V692Q-248 670-224 670H-156Q-132 670-132 692V736Z" fill="#8c8074"/><path d="M-248 736V692Q-248 670-224 670H-156Q-132 670-132 692V736H-135V693Q-135 673-157 673H-223Q-245 673-245 693V736Z" fill="#b5a897"/>
  <path d="M-240 736V694Q-240 678-222 678H-158Q-140 678-140 694V736Z" fill="#0d0706"/><path d="M-240 736V694Q-240 678-222 678H-158Q-140 678-140 694V736Z" fill="url(#rHot)"/>
  <circle id="fireGlow" cx="-190" cy="714" r="62" fill="url(#fg)"/>
  ${fillRect(-292, 733, 204, 10, '#5d544c', 0)}${fillRect(-292, 733, 204, 1, '#a08f7c', 0)}
  <g clip-path="url(#hearth)"><g transform="translate(-190 732)"><g id="fireG"><g transform="translate(190 -732)">
   ${tongue('fl1', 'rFlA', -211, 8, 27, -2, 1.3)}${tongue('fl1', 'rFlA', -200, 10, 41, 3, 1.6)}${tongue('fl1', 'rFlA', -187, 12, 47, -3, 1.2)}${tongue('fl1', 'rFlA', -174, 9, 35, 3, 1.5)}${tongue('fl1', 'rFlA', -166, 7, 22, 1, 1.1)}
   ${tongue('fl2', 'rFlB', -205, 6, 22, 2, 1.0)}${tongue('fl2', 'rFlB', -194, 7, 32, -2, 1.25)}${tongue('fl2', 'rFlB', -183, 7, 29, 2, 0.95)}${tongue('fl2', 'rFlB', -173, 5.5, 20, -1, 1.15)}
   ${tongue('fl3', 'rFlC', -198, 4, 14, 1, 0.8)}${tongue('fl3', 'rFlC', -188, 5, 19, -1, 0.9)}${tongue('fl3', 'rFlC', -179, 3.6, 13, 1, 0.75)}</g></g></g></g>
  ${wood(-203, 729, 44, 5)}${wood(-177, 729.5, 46, -6)}${EGG_ART.logs()}
  ${[
    [-208, 0],
    [-198, 0.7],
    [-190, 1.5],
    [-182, 0.35],
    [-174, 1.1],
    [-194, 1.9],
  ]
    .map(([x, d]) => `<circle class="emb" cx="${x}" cy="712" r=".8" fill="#ffb454" style="animation-delay:${d}s"/>`)
    .join('')}
  <rect x="-292" y="628" width="204" height="114" fill="url(#rVig)" pointer-events="none"/>
  ${fillRect(-262, 658, 144, 8, 'url(#rWoodTop)', 0.8)}${fillRect(-258, 666, 136, 3, '#2a170d', 0)}${grain(-260, 659, 138, 6, 2)}
  ${garland('M-262 660Q-238 671-214 661Q-190 672-166 661Q-142 671-118 660', 7)}${'<g class="twk">' + [-250, -232, -214, -196, -178, -160, -142, -128].map((x, i) => `<circle class="lt" cx="${x}" cy="${665 - (i % 3)}" r="3.600" fill="url(#fg)"/><circle class="lt" cx="${x}" cy="${665 - (i % 3)}" r="1" fill="#ffe3a6"/>`).join('') + '</g>'}
  ${sock(-256, '#8e2f35', '#5f1b20')}${sock(-132, '#3f5a50', '#263a33')}
  ${[-226, -220].map((x, i) => `${fillRect(x, 645 + i * 4, 3.6, 13 - i * 4, '#e6dcc8', 0.6)}<circle class="lt" cx="${x + 1.8}" cy="${642 + i * 4}" r="7" fill="url(#fg)"/><path d="M${x + 1.8} ${639.5 + i * 4}q1.800 3 0 5q-1.800-2 0-5Z" fill="#ffe09a"/>`).join('')}
  </g><polygon points="-291,629 -196,629 -262,742 -291,742" fill="url(#rGlass)" pointer-events="none"/></g>
 <circle cx="-190" cy="742.700" r=".7" fill="#c33"/>
 <path d="M-108 742.500H-97.500V749Q-97.500 752-100.500 752H-105Q-108 752-108 749Z" fill="#e4dccd"/><path d="M-100.500 742.500H-97.500V749Q-97.500 752-100.500 752Z" fill="#b3a994"/><path d="M-97.500 744Q-94.300 744-94.600 746.500T-97.800 749" fill="none" stroke="#cfc5b2" stroke-width="1.200"/><ellipse cx="-102.750" cy="742.600" rx="5.200" ry="1" fill="#4a2f20"/>

 <g id="lamp" data-egg="lamp" class="egg"><rect x="-346" y="618" width="42" height="182" fill="#0000"/>${softShadow(-322, 796, 22, 4)}
 <ellipse cx="-322" cy="794" rx="13" ry="3" fill="#5b4520"/><ellipse cx="-322" cy="792.800" rx="13" ry="2.800" fill="url(#rBrass)"/>${fillRect(-323.2, 650, 2.4, 143, 'url(#rBrass)', 0)}<circle class="lt" cx="-322" cy="644" r="54" fill="url(#fg)"/>
 <path d="${shade}" fill="url(#rShade)"/><path class="shd" d="${shade}" fill="url(#rShadeOff)"/><path d="M-333.500 623H-329L-334 654L-341 653Z" fill="#7a5a28" opacity=".22"/><path d="M-315 623H-310.500L-303 653L-310 654.300Z" fill="#7a5a28" opacity=".28"/><path d="M-341 653Q-322 657-303 653M-333.500 623.500H-310.500" stroke="#a3824a" stroke-width="1" fill="none"/></g>

 <g id="chair" data-egg="chair" class="egg">${softShadow(-38, 796, 50, 7)}<g class="pop1">${at(-38, 716, 0.95, bunnyHead('grey'))}</g>
 <path d="M-66 784L-68 798H-64.500L-60 784ZM-10 784L-8 798H-11.500L-16 784Z" fill="#2e1b11"/>
 <path d="${back}" fill="url(#rBack)"/><path d="M-63 764V717Q-63 696-46 696H-30Q-13 696-13 717V764" fill="none" stroke="#1b2b24" stroke-width=".8" opacity=".6"/><path d="M-66 712Q-65 693-46 692.500H-30" fill="none" stroke="#86a294" stroke-width="1.200" opacity=".6" stroke-linecap="round"/>
 ${[
   [-50, 712],
   [-38, 712],
   [-26, 712],
   [-44, 723],
   [-32, 723],
 ]
   .map(([x, y]) => `<path d="M${x} ${y}L${x - 6} ${y - 8}M${x} ${y}L${x + 6} ${y - 8}M${x} ${y}L${x - 6} ${y + 8}M${x} ${y}L${x + 6} ${y + 8}" stroke="#1b2b24" stroke-width=".7" opacity=".45"/><circle cx="${x}" cy="${y}" r="1.300" fill="#1e3028"/><circle cx="${x - 0.3}" cy="${y - 0.4}" r=".5" fill="#8fab9d"/>`)
   .join('')}
 ${fillRect(-67, 764, 58, 23, 'url(#rFront)', 2)}<path d="M-62 750Q-38 745-14 750V761Q-14 766-19 766H-57Q-62 766-62 761Z" fill="url(#rSeat)"/><path d="M-61 763.500Q-38 766.500-15 763.500" stroke="#1b2b24" stroke-width=".9" fill="none" opacity=".7"/>
 <g transform="rotate(-9 -44 740)"><path d="M-57 729Q-44 725.500-31 729Q-28.500 740-31 752Q-44 755-57 752Q-59.500 740-57 729Z" fill="url(#rKnit)"/><path d="M-51 728.500V752.500M-44 727.500V753.500M-37 728.500V752.500" stroke="#a39379" stroke-width="1.800" stroke-dasharray="1.700 1" opacity=".65"/></g>
 <path d="M-78 744Q-78 734-69.500 734T-61 744V787H-78ZM-15 744Q-15 734-6.500 734T2 744V787H-15Z" fill="url(#rArm)"/><path d="M-74.500 743Q-74.500 737-69.500 736.500M-11.500 743Q-11.500 737-6.500 736.500" stroke="#9ab5a8" stroke-width="1" fill="none" opacity=".55" stroke-linecap="round"/>
 <path d="M-17 736Q-7 730 3.500 736L4.500 762Q-6 765-17.500 762Z" fill="url(#rThrow)"/><path d="M-17 742Q-7 737 4 742M-17.300 752Q-7 748 4.300 752M-12 734V763.500M-2.500 733.500V763.500" stroke="#d6b98c" stroke-width=".8" fill="none" opacity=".6"/><path d="${Array.from({ length: 12 }, (_, i) => `M${-17 + i * 1.9} 762.500v3.500`).join('')}" stroke="#8e3a3d" stroke-width=".8"/></g></g>`;
}

/** The snack bar stall. */
function snackScene() {
  const X0 = 468,
    X1 = 750,
    n = 9,
    sw = (X1 - X0) / n;
  let awning = '',
    lights = '',
    planks = '';
  for (let i = 0; i < n; i++) {
    const x = X0 + i * sw,
      e = x + sw;
    awning += `<path d="M${x.toFixed(1)} 586H${e.toFixed(1)}V614Q${e.toFixed(1)} 626 ${(x + sw / 2).toFixed(1)} 626T${x.toFixed(1)} 614Z" fill="url(#${i % 2 ? 'rCream' : 'rRed'})"/><path d="M${e.toFixed(1)} 588V614" stroke="#2b1210" stroke-width=".8" opacity=".35"/>`;
    if (i < n - 1) {
      const X = e.toFixed(1),
        Y = (634 + 8 * Math.sin(((i + 1) / n) * 3.14)).toFixed(1);
      lights += `<g class="lt" style="animation-delay:${(i * 0.25).toFixed(2)}s"><circle cx="${X}" cy="${Y}" r="13" fill="url(#fg)"/><circle cx="${X}" cy="${Y}" r="2.300" fill="#ffe6ad"/></g>`;
    }
  }
  for (let i = 0; i < 9; i++)
    planks +=
      fillRect(487 + i * 27.2, 740, 26.6, 54, 'url(#rWood)', 0.5) +
      `<path d="M${494 + i * 27.2} 742Q${497 + i * 27.2} 766 ${493 + i * 27.2} 793M${505 + i * 27.2} 742Q${502 + i * 27.2} 770 ${506 + i * 27.2} 793" stroke="#2a170c" stroke-width=".6" fill="none" opacity=".4"/>`;
  const snow = `M${X0 - 4} 588C${X0 - 8} 577 ${X0 + 14} 574 ${X0 + 34} 576C520 568 552 573 580 572C612 567 640 573 668 571C700 568 726 573 ${X1 - 8} 577C${X1 + 6} 578 ${X1 + 6} 586 ${X1 + 3} 589C730 597 716 591 700 594C676 600 662 592 640 593C616 600 596 592 570 594C546 600 530 592 508 594C490 598 480 592 ${X0 - 4} 588Z`;
  const fir = 'M488 741Q518 760 548 743Q578 760 609 743Q640 760 670 743Q700 760 730 741';
  return `<g id="roof" data-egg="roof" class="egg"><rect x="676" y="534" width="48" height="46" fill="#0000"/><g class="pop1">${at(700, 572, 0.95, bunnyHead('cocoa'))}</g></g>
 <g data-snack="1" style="cursor:pointer">${softShadow(609, 797, 160, 10)}
 ${fillRect(476, 600, 266, 194, '#24160f', 0)}<path d="M484 632H734M484 648H734M484 664H734M484 680H734M484 706H734" stroke="#120a06" stroke-width="1"/><rect x="476" y="626" width="266" height="100" fill="url(#rHot)" opacity=".45"/>
 ${fillRect(474, 596, 11, 200, 'url(#rPost)', 1)}${fillRect(733, 596, 11, 200, 'url(#rPost)', 1)}
 <path d="M485 634Q609 650 733 634" stroke="#120a06" stroke-width="1" fill="none"/>${lights}
 ${awning}<path d="M${X0} 586H${X1}V600H${X0}Z" fill="#1a1018" opacity=".16"/><path d="${snow}" fill="url(#rSnow)"/>
 <g transform="translate(609 640)"><path d="M-30-14V6M30-14V6" stroke="#8d7440" stroke-width="1"/>${fillRect(-41, 4, 82, 31, 'url(#rPost)', 1.5)}${fillRect(-38, 7, 76, 25, '#26302c', 0.8)}<text x="0" y="26" text-anchor="middle" font-family="Caveat,cursive" font-size="18" font-weight="700" fill="#efe6d0">SNACKS</text></g>
 ${fillRect(487, 690, 244, 5, 'url(#rWoodTop)', 0.5)}${fillRect(487, 695, 244, 3, '#120a06', 0)}
 ${at(531, 660.5, 0.95, colaBottle())}${at(556, 669, 0.78, sodaCan())}
 ${at(645, 682, 0.42, PIECES.gold)}${at(661, 682, 0.42, PIECES.coconut)}${at(677, 682, 0.42, PIECES.gold)}${at(653, 669, 0.42, PIECES.coconut)}${at(669, 669, 0.42, PIECES.gold)}${at(661, 656, 0.42, PIECES.gold)}
 ${fillRect(485, 738, 248, 57, '#2a170d', 0)}${planks}<path d="M485 735H733V744H485Z" fill="#120a06" opacity=".4"/>
 ${garland(fir, 8)}${[503, 533, 564, 594, 624, 654, 685, 715].map((x, i) => `<circle cx="${x}" cy="751" r="2.600" fill="${['#9c2f35', '#c4a05a', '#8b93a3'][i % 3]}"/><circle cx="${x - 0.8}" cy="750" r=".8" fill="#fff" opacity=".7"/>`).join('')}
 ${fillRect(472, 722, 274, 12, 'url(#rWoodTop)', 1.2)}${grain(476, 724, 264, 9, 3)}${fillRect(473, 722, 272, 1, '#d3a57c', 0.5)}
 ${at(508, 694, 0.8, chocoBar(), -6)}${at(563, 693, 0.74, cakeCute())}<g transform="translate(599 668) scale(.74)">${gummyBowl()}</g>
 ${at(676, 699, 0.5, PIECES.coconut, -6)}${at(712, 699, 0.5, PIECES.gold, 6)}${at(694, 684, 0.52, PIECES.coconut)}${at(694, 702, 0.52, PIECES.gold)}<path d="M662 707H726L721 721H667Z" fill="url(#rCream)"/><path d="M664.500 712H723.500L722.500 715.500H665.500Z" fill="#a8323a"/></g>`;
}
