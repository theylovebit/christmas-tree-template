'use strict';
/* Small helpers and the saved progress (localStorage, on the visitor's device only). */

const KEY = 'christmasTree.v1';
const freshS = () => ({ opened: {}, coupons: {}, openwhen: {}, watch: {}, snacks: {} });
let S = freshS();
try {
  S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
if (/[?&]reset\b/.test(location.search)) {
  S = freshS();
  save();
}
const $ = id => document.getElementById(id),
  scene = $('scene');
document.querySelectorAll('.to-name').forEach(e => (e.textContent = TO_NAME));
document.querySelectorAll('.from-name').forEach(e => (e.textContent = FROM_NAME));
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const B = hexRgb(b);
  return (
    '#' +
    hexRgb(a)
      .map((v, j) =>
        Math.round(v + (B[j] - v) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
let sd = 7;
const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
