'use strict';
/* The five bunnies. Each one has its own fur color and sweater, and they all wear a Santa hat. */

const BUNNIES = {
  snow: { fur: '#ffffff', edge: '#5b6b8c', deep: '#d8434c', ear: '#ffc4d2' },
  grey: { fur: '#d3d9e6', edge: '#3d4762', deep: '#3f7be8', ear: '#ffb8c8' },
  honey: { fur: '#ffe3b0', edge: '#80551a', deep: '#3fae52', ear: '#ffc08a' },
  cocoa: { fur: '#c99a72', edge: '#4f2d16', deep: '#f7b91c', ear: '#f0bfa0' },
  rose: { fur: '#ffd9dc', edge: '#8a3f4e', deep: '#8f5be0', ear: '#ff9fb2' },
};
/** A small Santa hat, drawn for a head at 0,0 that is 13 wide on each side. */
const BUNNY_HAT = at(
  0,
  -9.5,
  1,
  inked('#7a1019', '#e23b44', '<path d="M-8 0C-7-9-1-14 6-12C11-11 14-7 14-3C10-6 8-5 8 0Z"/>', 1.8) +
    inked('#8fa9d6', '#fff', '<rect x="-9.500" y="-2.500" width="19" height="5" rx="2.500"/>', 1.6) +
    inked('#8fa9d6', '#fff', '<circle cx="14" cy="-2" r="2.800"/>', 1.6),
);
/** Head only, center of the face at 0,0. */
function bunnyHead(who) {
  const b = BUNNIES[who];
  return (
    inked(
      b.edge,
      b.fur,
      '<ellipse cx="-6" cy="-19" rx="4.200" ry="11.500" transform="rotate(-9 -6 -10)"/><ellipse cx="6" cy="-19" rx="4.200" ry="11.500" transform="rotate(9 6 -10)"/><path d="M0-11C9-11 14-6 14 1C14 8 8 11 0 11S-14 8-14 1C-14-6-9-11 0-11Z"/>',
      2.2,
    ) +
    `<g fill="${b.ear}"><ellipse cx="-6" cy="-19" rx="2" ry="8" transform="rotate(-9 -6 -10)"/><ellipse cx="6" cy="-19" rx="2" ry="8" transform="rotate(9 6 -10)"/></g>` +
    shine(-8.5, -5, 2.2, 1.2, -35, 0.8) +
    BUNNY_HAT +
    cute(0, 0.5, 1.12) +
    '<ellipse cy="1.800" rx="1.300" ry=".9" fill="#ff6f86"/>'
  );
}
/** Sitting bunny, feet at 0,0, about 50 tall. */
function bunnySit(who) {
  const b = BUNNIES[who];
  return (
    inked(
      b.edge,
      b.fur,
      '<ellipse cx="-6" cy="-1.500" rx="5" ry="3"/><ellipse cx="6" cy="-1.500" rx="5" ry="3"/>',
      2.2,
    ) +
    inked(b.edge, b.deep, '<path d="M-7-15C-10-10-11-6-10-3Q0 1 10-3C11-6 10-10 7-15Z"/>', 2.2) +
    '<path d="M-9.500-7Q0-3.500 9.500-7" stroke="#fff" stroke-width="2.200" fill="none"/>' +
    inked(
      b.edge,
      b.fur,
      '<ellipse cx="-9.500" cy="-10" rx="2.800" ry="4.200" transform="rotate(32 -9.500 -10)"/><ellipse cx="9.500" cy="-10" rx="2.800" ry="4.200" transform="rotate(-32 9.500 -10)"/>',
      1.8,
    ) +
    at(0, -23, 1, bunnyHead(who))
  );
}
/** Running bunny seen from the side, feet at 0,0. */
function bunnyRun(who) {
  const b = BUNNIES[who];
  return (
    inked(b.edge, '#ffffff', '<circle cx="-17" cy="-9" r="4"/>', 2.2) +
    `<g class="leg">${inked(b.edge, b.fur, '<ellipse cx="-9" cy="-1.500" rx="6" ry="2.600"/>', 2.2)}</g><g class="leg l2">${inked(b.edge, b.fur, '<ellipse cx="6" cy="-1.500" rx="4.200" ry="2.300"/>', 2.2)}</g>` +
    inked(
      b.edge,
      b.deep,
      '<path d="M-16-9C-16-16-8-19 0-18C8-17 11-11 9-6C6-2-10-1-14-4C-16-5-16-7-16-9Z"/>',
      2.2,
    ) +
    '<path d="M-6-18C-9-13-9-7-7-2.500" stroke="#fff" stroke-width="2.200" fill="none"/>' +
    at(8, -22, 0.92, bunnyHead(who), 6)
  );
}
/** All five in a row, for the footprints. */
const bunnyRow = () =>
  ['rose', 'cocoa', 'honey', 'grey', 'snow']
    .map(
      (w, i) =>
        `<g transform="translate(${i * 41} 0)"><g class="hop" style="animation-delay:${(-i * 0.11).toFixed(2)}s">${bunnyRun(w)}</g></g>`,
    )
    .join('');
