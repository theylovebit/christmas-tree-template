'use strict';
/* Watch list: progress, adding titles, sharing it as a picture. */

// colors of each category
const UNI = { Animation: ['#e0705c', '#6b1f3a'] };
const WCAT = [
  ['Animation', '🎨'],
  ['Anime', '🌸'],
  ['Fantasy', '🧙'],
  ['Sci-fi', '👽'],
  ['Romance', '🌹'],
  ['Comedy', '😂'],
  ['Drama', '🎭'],
  ['Mystery', '🔎'],
  ['Horror', '👻'],
  ['Other', '🎬'],
];
Object.assign(UNI, {
  Anime: ['#ffb0c8', '#a8447a'],
  Fantasy: ['#c3a2ff', '#5a3fa0'],
  'Sci-fi': ['#7fe0d0', '#1f6f7a'],
  Romance: ['#ff9a9a', '#a83a4a'],
  Comedy: ['#ffd76a', '#b8762a'],
  Drama: ['#b9c4d9', '#4a5878'],
  Mystery: ['#9ab0c8', '#33455f'],
  Horror: ['#b98ad0', '#3a1f4a'],
  Other: ['#9ab6ff', '#3a5fd0'],
});
const esc = t => String(t || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  WL = () => WATCHLIST.concat(S.wx || []);
let wf = 'All',
  wOpen = {},
  wSea = {};
const WF = {
  All: () => 1,
  'Watching now': x => x.d > 0 && x.d < x.n,
  'To watch': x => !x.d,
  Finished: x => x.d === x.n,
  Movies: x => x.w.type !== 'series',
  Series: x => x.w.type === 'series',
};
const hm = m => {
  m = Math.round(m);
  const h = Math.floor(m / 60),
    r = m % 60;
  return h >= 10 ? Math.round(m / 60) + 'h' : h ? h + 'h' + (r ? ' ' + r + 'm' : '') : r + 'm';
};
const epMin = (w, k, i) => {
  const l = w.seasons[k][2];
  return Array.isArray(l) ? l[i] : l || w.ep;
};

/** Saved state of one title, with the defaults from content.js until somebody changes it. */
function wst(w) {
  const o = (S.watch[w.id] = S.watch[w.id] || {});
  if (!o.t) {
    if (w.type === 'saga') {
      o.p = {};
      (w.done || []).forEach(i => (o.p[i] = 1));
    }
    if (w.type === 'series') {
      o.s = {};
      (w.done || []).forEach((n, k) => (o.s[k] = n));
    }
  }
  o.p = o.p || {};
  o.s = o.s || {};
  return o;
}
// n = how many things to watch, d = how many are done, left = minutes still to watch, next = what comes next

/** Counts what is watched, what is left and what comes next. */
function winfo(w) {
  const o = wst(w);
  let n = 0,
    d = 0,
    tot = 0,
    left = 0,
    next = '';
  const add = (done, m, nm) => {
    n++;
    tot += m;
    if (done) d++;
    else {
      left += m;
      if (!next) next = nm;
    }
  };
  if (w.type === 'movie') add(!!o.w, w.min || 0, '');
  else if (w.type === 'saga') w.parts.forEach((q, i) => add(!!o.p[i], q[1], q[0]));
  else
    w.seasons.forEach((q, k) => {
      for (let i = 0; i < q[1]; i++) add(i < (o.s[k] || 0), epMin(w, k, i), q[0] + ', episode ' + (i + 1));
    });
  return { w, o, n, d, tot, left, next };
}
function wMeta(x) {
  const w = x.w;
  if (w.type === 'movie') return 'Movie' + (w.min ? ' · ' + hm(w.min) : '');
  if (w.type === 'saga') return w.parts.length + ' films' + (x.tot ? ' · ' + hm(x.tot) : '');
  const k = w.seasons.length;
  return (
    (w.count ? w.count + ' · ' : k > 1 ? k + ' seasons · ' : '') + x.n + ' episodes · ~' + w.ep + 'm each'
  );
}
function wMore(x) {
  const w = x.w,
    o = x.o;
  if (w.type === 'saga')
    return w.parts
      .map(
        (q, i) =>
          `<button type="button" class="wrow${o.p[i] ? ' on' : ''}" data-part="${i}" aria-pressed="${!!o.p[i]}"><i>${o.p[i] ? '✔' : i + 1}</i><span>${q[0]}</span><small>${q[1] ? hm(q[1]) : ''}</small></button>`,
      )
      .join('');
  let k = wSea[w.id];
  if (k === undefined) {
    k = w.seasons.findIndex((q, j) => (o.s[j] || 0) < q[1]);
    if (k < 0) k = 0;
  }
  const q = w.seasons[k],
    c = o.s[k] || 0;
  return (
    (w.seasons.length > 1
      ? `<div class="wsea">${w.seasons
          .map((z, j) => {
            const v = o.s[j] || 0;
            return `<button type="button" class="${j === k ? 'on' : ''}" data-sea="${j}">${v >= z[1] ? '✔ ' : ''}${z[0].replace('Season ', 'S')}</button>`;
          })
          .join('')}</div>`
      : '') +
    `<div class="wsh"><b>${q[0]}</b><small>${c} / ${q[1]} episodes</small></div><div class="weps">${Array.from({ length: q[1] }, (_, i) => `<button type="button" class="${i < c ? 'on' : i === c ? 'nxe' : ''}" data-ep="${i}" data-k="${k}" aria-label="Episode ${i + 1}, ${epMin(w, k, i)} minutes" aria-pressed="${i < c}">${i + 1}</button>`).join('')}</div>
 <small class="wtip">Tap the last episode you watched. Tap it again to undo.</small><button type="button" class="wall" data-all="${k}">${c >= q[1] ? 'Clear this season' : 'Mark the whole season'}</button>`
  );
}

/** Redraws the watch list. */
function buildWatch() {
  const X = WL().map(winfo),
    n = X.filter(x => x.d === x.n).length;
  $('chips').innerHTML = Object.keys(WF)
    .map(u => `<button type="button" class="${u === wf ? 'on' : ''}" data-u="${u}">${u}</button>`)
    .join('');
  $('wbar').style.width = (X.reduce((a, x) => a + x.d / x.n, 0) / X.length) * 100 + '%';
  $('wcnt').textContent = n + ' of ' + X.length + ' finished';
  const V = X.filter(WF[wf]);
  $('wl').innerHTML =
    V.map(x => {
      const w = x.w,
        [a, b] = UNI[w.u] || ['#9ab6ff', '#5b8cff'],
        fin = x.d === x.n,
        r = x.o.r || 0,
        mv = w.type === 'movie',
        op = wOpen[w.id];
      return (
        `<div class="wc${fin ? ' seen' : ''}" data-id="${w.id}" style="--a:${a};--b:${b}"><div class="wtop"><div class="poster"><span>${w.e || '🎬'}</span><i class="chk">✔</i></div><div class="wbody"><div class="wt"><b>${esc(w.t)}</b><span class="chip">${w.u}</span>${w.mine ? '<span class="wnew">added by you ✨</span>' : ''}</div><small class="wmeta">${wMeta(x)}</small><p>${esc(w.note)}</p>` +
        (mv
          ? ''
          : `<div class="wpb"><div style="width:${(x.d / x.n) * 100}%"></div></div><small class="wnx">${fin ? 'All done 🎉' : (x.d ? 'Next: ' : 'Start with: ') + x.next + (x.left ? ' · ' + hm(x.left) + ' left' : '')}</small>`) +
        `<div class="wa"><button class="wbtn${mv && fin ? ' on' : ''}" type="button" ${mv ? 'data-mv="1"' : `data-op="1" aria-expanded="${!!op}"`}>${mv ? (fin ? '✔ Watched' : '☐ Mark as watched') : op ? 'Close ▴' : w.type === 'saga' ? 'Films ▾' : 'Episodes ▾'}</button><span class="stars${fin ? ' show' : ''}">${[1, 2, 3, 4, 5].map(k => `<i data-n="${k}" class="${k <= r ? 'on' : ''}">★</i>`).join('')}</span>${w.mine ? '<button class="wed" type="button" data-ed="1">Edit</button>' : ''}</div></div></div>${!mv && op ? `<div class="wmore">${wMore(x)}</div>` : ''}</div>`
      );
    }).join('') ||
    `<p class="soft">${wf === 'Finished' ? 'Nothing finished yet. No rush 🍿' : 'Nothing here yet. Pick one and press play 🍿'}</p>`;
}
$('chips').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  wf = b.dataset.u;
  buildWatch();
});
$('wl').addEventListener('click', e => {
  const t = e.target.closest('button,.stars i'),
    c = e.target.closest('.wc');
  if (!t || !c) return;
  const w = WL().find(z => z.id === c.dataset.id),
    o = wst(w),
    D = t.dataset,
    was = winfo(w),
    R = t.getBoundingClientRect();
  if (D.ed) return wAdd(w);
  if (D.mv || D.part || D.ep || D.all) o.t = 1;
  if (D.n) o.r = +D.n;
  else if (D.mv) o.w = o.w ? 0 : 1;
  else if (D.op) wOpen[w.id] = !wOpen[w.id];
  else if (D.part) o.p[D.part] = o.p[D.part] ? 0 : 1;
  else if (D.sea) wSea[w.id] = +D.sea;
  else if (D.ep) {
    const k = +D.k,
      i = +D.ep + 1;
    wSea[w.id] = k;
    o.s[k] = (o.s[k] || 0) === i ? i - 1 : i;
  } else if (D.all) {
    const k = +D.all,
      m = w.seasons[k][1];
    wSea[w.id] = k;
    o.s[k] = (o.s[k] || 0) >= m ? 0 : m;
  }
  const now = winfo(w);
  if (now.d > was.d) sfx('check');
  if (now.d > was.d) confetti(R.left + R.width / 2, R.top, now.d === now.n ? 40 : 8);
  save();
  buildWatch();
});
// adding new titles
let wF = null;

/** Opens the form. With a title it edits, without one it adds. */
function wAdd(w) {
  wF = w
    ? {
        id: w.id,
        type: w.type,
        u: w.u,
        min: w.min || 0,
        ep: w.ep || 45,
        eps: w.type === 'series' ? w.seasons.map(q => q[1]) : [10],
        films: w.type === 'saga' ? w.parts.length : 3,
      }
    : { type: 'movie', u: '', min: 0, ep: 45, eps: [10], films: 3 };
  $('waN').value = w ? w.t : '';
  $('waO').value = w ? w.note || '' : '';
  $('waT').textContent = w ? 'Change it' : 'Add something to watch';
  $('waS').textContent = w ? 'Save' : 'Add it to the list 🍿';
  $('waD').hidden = !w;
  wfUi();
  $('v-wadd').scrollTop = 0;
  openView('wadd');
}
function wfUi() {
  const F = wF,
    b = (on, k, v, t) =>
      `<button type="button" class="${on ? 'on' : ''}" aria-pressed="${on}" data-${k}="${v}">${t}</button>`,
    st = (l, k, v, lo, hi) =>
      `<div class="stp"><span>${l}</span><button type="button" data-st="${k}" data-d="-1" aria-label="Less" ${v <= lo ? 'disabled' : ''}>−</button><b>${v}</b><button type="button" data-st="${k}" data-d="1" aria-label="More" ${v >= hi ? 'disabled' : ''}>+</button></div>`;
  $('waK').innerHTML = [
    ['movie', '🎬 One movie'],
    ['saga', '🎞️ Several movies'],
    ['series', '📺 Series'],
  ]
    .map(q => b(F.type === q[0], 'k', q[0], q[1]))
    .join('');
  $('waU').innerHTML = WCAT.map(q => b(F.u === q[0], 'u', q[0], q[1] + ' ' + q[0])).join('');
  $('waX').innerHTML =
    F.type === 'movie'
      ? '<span class="lb">How long is it? (optional)</span><div class="pk">' +
        [
          [90, 'About 1h30'],
          [120, 'About 2h'],
          [150, 'About 2h30'],
          [180, '3h or more'],
        ]
          .map(q => b(F.min === q[0], 'min', q[0], q[1]))
          .join('') +
        '</div>'
      : F.type === 'saga'
        ? '<span class="lb">How many movies?</span>' + st('Movies', 'films', F.films, 2, 20)
        : '<span class="lb">How many seasons?</span>' +
          st('Seasons', 'sea', F.eps.length, 1, 25) +
          '<span class="lb">How many episodes in each one?</span>' +
          F.eps
            .map(
              (n, i) =>
                `<div class="stp"><span>Season ${i + 1}</span><input type="number" inputmode="numeric" min="1" max="300" value="${n}" data-epn="${i}" aria-label="Episodes in season ${i + 1}"></div>`,
            )
            .join('') +
          '<span class="lb">How long is an episode?</span><div class="pk">' +
          [
            [25, 'About 25 min'],
            [45, 'About 45 min'],
            [60, 'About 1h'],
          ]
            .map(q => b(F.ep === q[0], 'epl', q[0], q[1]))
            .join('') +
          '</div>';
}
$('v-wadd').addEventListener('input', e => {
  const i = e.target.dataset.epn;
  if (i !== undefined) wF.eps[+i] = Math.max(1, Math.min(300, Math.round(+e.target.value) || 1));
});
$('v-wadd').addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t || !wF) return;
  const D = t.dataset,
    F = wF;
  if (D.k) F.type = D.k;
  else if (D.u) F.u = F.u === D.u ? '' : D.u;
  else if (D.min) F.min = F.min === +D.min ? 0 : +D.min;
  else if (D.epl) F.ep = +D.epl;
  else if (D.st === 'films') F.films = Math.max(2, Math.min(20, F.films + +D.d));
  else if (D.st === 'sea') {
    if (+D.d > 0) F.eps.push(F.eps[F.eps.length - 1]);
    else if (F.eps.length > 1) F.eps.pop();
  } else return;
  wfUi();
});
$('waS').addEventListener('click', () => {
  const F = wF,
    t = $('waN').value.trim().replace(/\s+/g, ' ');
  if (!t) {
    toast('It needs a name first 🎬');
    $('waN').focus();
    return;
  }
  const L = (S.wx = S.wx || []),
    same = WL().some(q => q.id !== F.id && q.t.toLowerCase() === t.toLowerCase());
  if (same) {
    toast('That one is already on the list');
    return;
  }
  const u = F.u || 'Other',
    w = {
      id: F.id || 'x' + Date.now().toString(36),
      type: F.type,
      t,
      u,
      e: WCAT.find(q => q[0] === u)[1],
      note: $('waO').value.trim(),
      mine: 1,
    };
  if (F.type === 'movie') w.min = F.min;
  else if (F.type === 'saga') w.parts = Array.from({ length: F.films }, (_, i) => ['Movie ' + (i + 1), 0]);
  else {
    w.ep = F.ep;
    w.seasons = F.eps.map((n, i) => ['Season ' + (i + 1), n]);
  }
  const k = L.findIndex(q => q.id === F.id);
  if (k >= 0) {
    if (L[k].type !== w.type) delete S.watch[w.id];
    L[k] = w;
  } else L.unshift(w);
  save();
  wf = 'All';
  buildWatch();
  document.activeElement && document.activeElement.blur();
  goBack();
  setTimeout(() => {
    const c = document.querySelector('.wc[data-id="' + w.id + '"]');
    if (!c) return;
    c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (k < 0)
      setTimeout(() => {
        const r = c.getBoundingClientRect();
        confetti(r.left + r.width / 2, r.top + r.height / 2, 20);
      }, 450);
  }, 350);
});
$('waD').addEventListener('click', () => {
  const id = wF.id,
    b = $('waD');
  if (!b.dataset.sure) {
    b.dataset.sure = 1;
    b.textContent = 'Tap again to remove it';
    setTimeout(() => {
      delete b.dataset.sure;
      b.textContent = 'Remove it from the list';
    }, 3000);
    return;
  }
  S.wx = S.wx.filter(q => q.id !== id);
  delete S.watch[id];
  save();
  buildWatch();
  goBack();
});
$('wAddB').addEventListener('click', () => wAdd());
// sharing the list: a picture plus the same thing as text
function wGroups() {
  const X = WL().map(winfo);
  return [
    ['Watching now', X.filter(WF['Watching now'])],
    ['To watch', X.filter(WF['To watch'])],
    ['Finished', X.filter(WF.Finished)],
  ].filter(g => g[1].length);
}
const wLine = x =>
  x.d === x.n ? (x.o.r ? '★'.repeat(x.o.r) : 'Watched') : x.d ? 'Next: ' + x.next : wMeta(x);
const wText = () =>
  '🍿 My watch list\n' +
  wGroups()
    .map(
      g =>
        '\n' +
        g[0] +
        '\n' +
        g[1]
          .map(
            x =>
              '• ' +
              x.w.t +
              ' (' +
              wLine(x) +
              ')' +
              (x.w.mine ? '\n   ✨ New · ' + x.w.u + (x.w.note ? ' · ' + x.w.note : '') : ''),
          )
          .join('\n'),
    )
    .join('\n');
let wFile = null;

/** Paints the list as a picture and opens the share page. */
function wShare() {
  wFile = null;
  const G = wGroups(),
    W = 1080,
    v = document.createElement('canvas'),
    c = v.getContext('2d'),
    fit = (t, f, m) => {
      c.font = f;
      if (c.measureText(t).width <= m) return t;
      while (t.length > 2 && c.measureText(t + '…').width > m) t = t.slice(0, -1);
      return t + '…';
    };
  const rh = x => (x.w.mine && x.w.note ? 166 : 130);
  v.width = W;
  v.height = 210 + G.reduce((a, g) => a + 94 + g[1].reduce((q, x) => q + rh(x) + 16, 0), 0) + 50;
  const g = c.createLinearGradient(0, 0, 0, v.height);
  g.addColorStop(0, '#0b1633');
  g.addColorStop(1, '#2a4a86');
  c.fillStyle = g;
  c.fillRect(0, 0, W, v.height);
  c.fillStyle = '#fff';
  for (let i = 0; i < 60; i++) {
    c.globalAlpha = 0.2 + (i % 5) * 0.1;
    c.beginPath();
    c.arc((i * 197) % W, (i * 331) % v.height, 2 + (i % 3), 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  c.textAlign = 'center';
  c.fillStyle = '#ffe9a8';
  c.font = '700 92px Caveat,cursive';
  c.fillText('My watch list 🍿', W / 2, 130);
  let y = 190;
  for (const [name, L] of G) {
    c.textAlign = 'left';
    c.fillStyle = '#ffe9a8';
    c.font = '700 58px Caveat,cursive';
    c.fillText(name, 70, y + 56);
    y += 94;
    for (const x of L) {
      const h = rh(x),
        [a] = UNI[x.w.u] || ['#9ab6ff'];
      c.fillStyle = '#ffffff17';
      rrc(c, 60, y, W - 120, h, 22);
      c.fill();
      c.fillStyle = a;
      rrc(c, 60, y, 14, h, 7);
      c.fill();
      c.font = '58px serif';
      c.textAlign = 'center';
      c.fillStyle = '#fff';
      c.fillText(x.w.e || '🎬', 132, y + 84);
      c.textAlign = 'left';
      const nw = x.w.mine ? 120 : 0;
      const f = '600 42px system-ui,sans-serif',
        t = fit(x.w.t, f, W - 330 - nw);
      c.fillText(t, 196, y + 58);
      if (nw) {
        const tx = 196 + c.measureText(t).width + 20;
        c.fillStyle = '#ffe9a8';
        rrc(c, tx, y + 24, 100, 42, 21);
        c.fill();
        c.fillStyle = '#3b2a14';
        c.font = '700 25px system-ui,sans-serif';
        c.textAlign = 'center';
        c.fillText('NEW', tx + 50, y + 54);
        c.textAlign = 'left';
      }
      c.fillStyle = '#cfdcf7';
      c.fillText(fit(x.w.u + ' · ' + wLine(x), '31px system-ui,sans-serif', W - 300), 196, y + 104);
      if (h > 130) {
        c.fillStyle = '#ffe9a8';
        c.fillText(fit('“' + x.w.note + '”', 'italic 30px system-ui,sans-serif', W - 300), 196, y + 146);
      }
      y += h + 16;
    }
  }
  $('wsI').src = v.toDataURL('image/png');
  try {
    v.toBlob(b => {
      if (b) wFile = new File([b], 'watch-list.png', { type: 'image/png' });
    }, 'image/png');
  } catch (e) {}
  openView('wshare');
}
$('wShB').addEventListener('click', wShare);
$('wsG').addEventListener('click', () => shareIt(wText(), wFile));
$('wsC').addEventListener('click', () => copyText(wText()));
