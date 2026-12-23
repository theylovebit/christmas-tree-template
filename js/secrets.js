'use strict';
/* The hidden things on the main page, and the counter for them.
   Every picture ornament counts too. Texts and hints are in content.js (SECRETS). */

const secretTotal = SECRETS.length + PICS.length;
const foundMap = () => (S.found = S.found || {});
const foundCount = () => {
  const f = foundMap();
  return SECRETS.filter(q => f[q[0]]).length + PICS.filter(q => f['pic-' + q[0]]).length;
};
function secretUi(pop) {
  $('scnt').textContent = foundCount();
  $('stot').textContent = secretTotal;
  scene.classList.toggle('allfound', foundCount() === secretTotal);
  if (pop) {
    $('secB').classList.remove('bump');
    void $('secB').offsetWidth;
    $('secB').classList.add('bump');
  }
}
/** Counts a secret the first time it is found. Returns true when it is new. */
function found(id) {
  const f = foundMap();
  if (f[id]) return false;
  f[id] = 1;
  save();
  secretUi(true);
  if (foundCount() === secretTotal && !S.secretEnd) setTimeout(secretEnd, 2600);
  return true;
}

// ---------- drawings ----------
const EGG_ART = {
  /** Moon with a sleeping face. It wakes up when tapped. */
  moon: () =>
    `<g id="moon" data-egg="moon" class="egg"><circle cx="62" cy="110" r="46" fill="url(#mn)"/><g transform="translate(62 110)"><g class="mb"><g transform="translate(-62 -110)"><circle cx="62" cy="110" r="19" fill="#fff6d8"/><circle cx="71" cy="99" r="3" fill="#efe0ae"/><circle cx="50" cy="121" r="2.600" fill="#efe0ae"/><circle cx="73" cy="121" r="2" fill="#efe0ae"/>
 <g class="slp" stroke="#6a5a34" stroke-width="1.500" fill="none" stroke-linecap="round"><path d="M52 109q3 2.500 6 0M66 109q3 2.500 6 0M60.500 115q1.500 1.200 3 0"/></g>
 <g class="wk">${cute(62, 108, 1.35, '#4a3c1c')}</g><g class="cap">${inked('#24408f', '#5b8cff', '<path d="M44 101C46 84 70 78 84 92C74 88 74 94 79 100Q62 92 44 101Z"/>', 1.6)}<path d="M43 102Q62 91 80 101" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="85" cy="93" r="3.200" fill="#fff"/></g></g></g></g>
 <g class="zz" font-family="Caveat,cursive" font-weight="700" fill="#fff6d8"><text x="80" y="96" font-size="11">z</text><text x="87" y="88" font-size="14">z</text></g></g>`,
  /** Stars that turn into a Christmas tree. */
  sky: () => {
    const P = [[354, 98], [370, 122], [362, 123], [379, 148], [359, 149], [359, 164], [349, 164], [349, 149], [329, 148], [346, 123], [338, 122]];
    return `<g id="sky1" data-egg="sky" class="egg"><rect x="322" y="90" width="64" height="94" fill="#0000"/><path class="ln" pathLength="1" d="M${P.map(p => p.join(' ')).join('L')}Z" fill="none" stroke="#bcd4ff" stroke-width="1.300"/>${P.map((p, i) => `<circle class="${i ? '' : 'odd'}" cx="${p[0]}" cy="${p[1]}" r="${i ? 1.5 : 2.4}" fill="${i ? '#fff' : '#8fc4ff'}"/>`).join('')}</g>`;
  },
  /** Stars that turn into a candy cane. */
  cane: () => {
    const P = [[66, 236], [62, 219], [58, 202], [53, 186], [43, 177], [31, 180], [26, 191], [30, 202]];
    return `<g id="sky2" data-egg="cane" class="egg"><rect x="12" y="166" width="82" height="78" fill="#0000"/><path class="ln" pathLength="1" d="M${P.map(p => p.join(' ')).join('L')}" fill="none" stroke="#ffe2a0" stroke-width="1.300"/>${P.map((p, i) => `<circle class="${i === 4 ? 'odd' : ''}" cx="${p[0]}" cy="${p[1]}" r="${i === 4 ? 2.4 : 1.5}" fill="${i === 4 ? '#ffd98a' : '#fff'}"/>`).join('')}</g>`;
  },
  aurora: () =>
    `<g class="aur" pointer-events="none">${[
      ['#5dffb0', 60, 0],
      ['#6fd0ff', 20, -3],
      ['#b58cff', 95, -6],
    ]
      .map(
        ([c, y, d], i) =>
          `<path style="animation-delay:${d}s" fill="url(#au${i})" d="M-500 ${y + 60}C-300 ${y - 50} -150 ${y + 90} 60 ${y + 10}S420 ${y + 70} 620 ${y}S880 ${y + 60} 960 ${y + 20}V${y + 230}C800 ${y + 250} 640 ${y + 190} 420 ${y + 240}S-200 ${y + 200} -500 ${y + 260}Z"/>`,
      )
      .join('')}</g>`,
  auroraDefs: () =>
    ['#5dffb0', '#6fd0ff', '#b58cff']
      .map(
        (c, i) =>
          `<linearGradient id="au${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".3" stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`,
      )
      .join(''),
  /** Who opens the door of the cabin: a gingerbread man. */
  door: () =>
    `<rect x="29" y="30" width="10" height="18" rx="1" fill="#ffe2a0"/><g class="gman"><g transform="translate(34 41) scale(.46)">${inked('#5b2d10', '#c9803f', '<circle cy="-9" r="8"/><path d="M-4-3L-13 1M4-3L13-8M-3 8L-6 15M3 8L6 15" stroke-width="8" stroke-linecap="round"/><rect x="-6" y="-4" width="12" height="14" rx="5"/>', 2.4)}<path d="M-4-3L-13 1M4-3L13-8M-3 8L-6 15M3 8L6 15" stroke="#c9803f" stroke-width="6" stroke-linecap="round"/><circle cy="1" r="1.300" fill="#fff"/><circle cy="5" r="1.300" fill="#fff"/>${cute(0, -10, 0.8)}</g></g><g class="dr"><rect x="29" y="30" width="10" height="18" rx="1" fill="#5b3720"/><circle cx="36.500" cy="40" r="1" fill="#ffd24a"/></g>`,
  /** Jumps out of the sleigh when Santa is tapped. */
  para: () =>
    `<g id="para" pointer-events="none"><g class="pfall"><g class="pswing"><g class="chute">${line('M-24-78L-7-34M24-78L7-34M-9-76L-3-40M9-76L3-40', '#fff', 1.3)}${inked('#4a2a8f', '#a57be8', '<path d="M-28-76C-28-106 28-106 28-76Q19-83 10-76Q0-83-10-76Q-19-83-28-76Z"/>', 2.4)}<path d="M-10-76C-12-92-5-98 0-98.500C5-98 12-92 10-76Q0-83-10-76Z" fill="#fff" opacity=".75"/></g>${bunnySit('rose')}</g></g></g>`,
  /** Logs that fly into the fire, one per tap. */
  logs: () =>
    [0, 1, 2]
      .map(
        i =>
          `<g class="log l${i}"><g transform="translate(${[-198, -181, -190][i]} ${[723, 722, 715][i]}) rotate(${[-12, 14, -4][i]})">${inked('#2b1208', '#8a5532', '<rect x="-20" y="-4.500" width="40" height="9" rx="4.500"/>', 1.6)}<ellipse cx="18" rx="3" ry="4" fill="#e6c79a"/><ellipse cx="18" rx="1.300" ry="1.900" fill="none" stroke="#a8683a" stroke-width=".8"/><path d="M-14-1H4M-10 2H9" stroke="#5b3720"/></g></g>`,
      )
      .join('') +
    `<g class="marsh"><path d="M-110 736L-166 694" stroke="#a8683a" stroke-width="2.600" stroke-linecap="round"/><g transform="translate(-168 692) rotate(-35)">${inked('#a8855a', '#fff6e6', '<rect x="-9" y="-7" width="18" height="14" rx="5"/>', 1.6)}<path d="M-9-3Q-9-7-4-7H4Q9-7 9-3Q0-1-9-3Z" fill="#d99a52"/></g></g>`,
};

// ---------- what each one does ----------
const eggTimers = {};
/** Adds a class for a while. Tapping again starts the time over. */
function wake(el, cls, ms, after) {
  el.classList.add(cls);
  const k = (el.id || el.dataset.egg) + cls;
  clearTimeout(eggTimers[k]);
  eggTimers[k] = setTimeout(() => {
    el.classList.remove(cls);
    if (after) after();
  }, ms);
}
let fireLevel = 0;
function fireSize(n) {
  fireLevel = n;
  scene.querySelectorAll('.log').forEach((l, i) => l.classList.toggle('in', i < n));
  $('fireG').style.transform = `scale(${1 + n * 0.2}, ${1 + n * 0.16})`;
  $('fireGlow').style.transform = `scale(${1 + n * 0.45})`;
  scene.querySelector('.marsh').classList.toggle('in', n === 3);
}
const middle = el => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
const EGG_RUN = {
  moon: el => wake(el, 'on', 5200),
  sky: el => wake(el, 'on', 7000),
  cane: el => wake(el, 'on', 7000),
  house: el => wake(el, 'on', 4200),
  wolf: el => wake(el, 'on', 4800),
  trunk: () => wake(scene.querySelector('.treeg'), 'peek', 4200),
  bunnies() {
    if (!$('bunny').classList.contains('run')) wake($('bunny'), 'run', 6200);
  },
  chair: el => wake(el, 'on', 4500),
  roof: el => wake(el, 'on', 4500),
  lamp: el => el.classList.toggle('off'),
  snowman: el => wake(el, 'on', 4200),
  fire(el) {
    if (fireLevel < 3) fireSize(fireLevel + 1);
    const [x, y] = middle($('fireG'));
    confetti(x, y, 6 + fireLevel * 6, ['#ff7a1a', '#ffc83a', '#fff3a8']);
    clearTimeout(eggTimers.fire);
    // burns down again, one log at a time
    (function cool() {
      eggTimers.fire = setTimeout(() => {
        fireSize(Math.max(0, fireLevel - 1));
        if (fireLevel) cool();
      }, 9000);
    })();
  },
  star(el) {
    wake(scene, 'party', 4500);
    const [x, y] = middle(el);
    confetti(x, y, 18, ['#ffd24a', '#ffe9a8', '#fff']);
  },
  santa(el) {
    const r = el.getBoundingClientRect();
    san.fast = 1.4;
    confetti(r.left + r.width / 2, r.top + r.height / 2, 18);
    for (let i = 0; i < 3; i++)
      drops.push({
        x: r.left + r.width * (0.2 + i * 0.12),
        y: r.top + r.height * 0.6,
        v: 20 + i * 25,
        p: i * 2,
        e: ['🎁', '🍬', '🧦'][i],
      });
    const p = $('para');
    if (p.classList.contains('on')) return;
    const x = Math.max(camC - seeW / 2 + 44, Math.min(camC + seeW / 2 - 44, san.x));
    p.setAttribute('transform', `translate(${x.toFixed(0)} ${(san.y + 60).toFixed(0)})`);
    p.style.setProperty('--fall', (712 - san.y - 60).toFixed(0) + 'px');
    wake(p, 'on', 8800);
  },
  wish() {
    const [x, y] = [shoot.px, shoot.py];
    confetti(x, y, 26, ['#ffe9a8', '#fff', '#bcd4ff']);
    shoot = null;
    nextShoot = performance.now() / 1000 + 7;
  },
};
function runEgg(id, el) {
  EGG_RUN[id](el);
  const q = SECRETS.find(s => s[0] === id),
    msg = q[2][id === 'fire' ? Math.max(0, fireLevel - 1) : Math.floor(Math.random() * q[2].length)],
    fresh = found(id);
  sfx(id);
  if (fresh) sfx('secret');
  toast(msg + (fresh ? '  ·  ✨ ' + foundCount() + ' / ' + secretTotal : ''));
}
/** Is there a shooting star near this point of the screen? */
const nearWish = (x, y, r) => shoot && shoot.px !== undefined && Math.hypot(x - shoot.px, y - shoot.py) < r;

// ---------- the list and the surprise ----------
function secretList() {
  const f = foundMap(),
    pics = PICS.filter(q => f['pic-' + q[0]]).length;
  $('secL').innerHTML =
    `<li class="${pics === PICS.length ? 'ok' : ''}"><b>${pics} / ${PICS.length}</b><span>ornaments on the tree</span></li>` +
    SECRETS.map(
      q =>
        `<li class="${f[q[0]] ? 'ok' : ''}"><b>${f[q[0]] ? '✔' : '?'}</b><span>${f[q[0]] ? q[3] : q[1]}</span></li>`,
    ).join('');
  const all = foundCount() === secretTotal;
  $('secT').textContent = 'Secrets ' + foundCount() + ' / ' + secretTotal;
  $('secS').textContent = all
    ? 'You found every single one!'
    : 'Tap around the tree. Find them all for a surprise.';
  $('secAgain').hidden = !all;
  $('sec').classList.add('on');
  pushLayer(() => $('sec').classList.remove('on'));
}
function secretEnd() {
  if (cur || layers.length) return setTimeout(secretEnd, 1200);
  S.secretEnd = 1;
  save();
  shortShow();
}
$('secB').addEventListener('click', secretList);
$('secX').addEventListener('click', goBack);
$('secAgain').addEventListener('click', () => {
  goBack();
  setTimeout(secretEnd, 700);
});
if (S.found && foundCount() === secretTotal && !S.secretEnd) setTimeout(secretEnd, 4000);
