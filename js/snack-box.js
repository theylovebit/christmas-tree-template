'use strict';
/* The snack box to pack after winning every snack. Also the shared "send a picture" helpers. */

const BXART =
  floorShade +
  inked('#14285e', '#4f82f0', '<rect x="13" y="38" width="54" height="34" rx="4"/>') +
  '<path d="M57 39H64Q67 39 67 42V68Q67 72 63 72H57Z" fill="#14285e" opacity=".25"/><g fill="#fff" opacity=".45"><circle cx="21" cy="50" r="2"/><circle cx="28" cy="62" r="2"/><circle cx="54" cy="52" r="2"/><circle cx="60" cy="63" r="2"/></g>' +
  inked('#96600a', '#ffd24a', '<rect x="35.500" y="38" width="9" height="34"/>', 1.6) +
  inked('#14285e', '#7aa4ff', '<rect x="9" y="26" width="62" height="13" rx="4"/>') +
  inked('#96600a', '#ffe08a', '<rect x="35.500" y="26" width="9" height="13"/>', 1.6) +
  '<path d="M14 29.500H31" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>' +
  at(40, 24, 1, bowSvg('#ffd24a', 0.95));
let bxNew = false;
function bxCard(n) {
  const ok = n === SNACKS.length;
  $('shop').insertAdjacentHTML(
    'beforeend',
    `<div class="sn ${ok ? 'bxn' : 'bxk'}"><div class="art"><svg viewBox="0 0 80 80" aria-hidden="true">${BXART}${ok ? '' : '<circle cx="40" cy="52" r="12" fill="#1f2d29"/><text x="40" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">?</text>'}</svg><i class="shelf"></i></div><b>${ok ? 'Your snack box' : 'A mystery box'}</b><small>${ok ? (S.box && S.box.sent ? 'Sent! You can still change it' : 'You won them all. Now pack your box!') : 'Win all ' + SNACKS.length + ' snacks to open it'}</small><button class="sb" type="button" ${ok ? 'data-box="1"' : 'disabled'}>${ok ? 'Pack my box' : n + ' / ' + SNACKS.length}</button></div>`,
  );
  if (ok && !S.boxSeen) {
    S.boxSeen = 1;
    save();
    bxNew = true;
  }
}
const BXS = () => SNACKS.filter(x => x.id !== 'cake'),
  BXM = 3;
function bx() {
  const b = (S.box = S.box || {});
  b.q = b.q || Object.fromEntries(BXS().map(x => [x.id, 1]));
  b.x = b.x || [];
  b.n = b.n || '';
  return b;
}
const bxImgs = {};
function bxImg(id) {
  const k = id === 'choc' && S.choc ? 'choc' + JSON.stringify(S.choc) : id;
  if (!bxImgs[k]) {
    const i = (bxImgs[k] = new Image());
    i.src =
      id === 'choc' && S.choc
        ? chocImg(S.choc)
        : 'data:image/svg+xml,' +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 80 80">' +
              ART[id] +
              '</svg>',
          );
  }
  return bxImgs[k];
}
const bxT = { u: 0, to: 0, pop: {} };
// draws in a 360 x 290 space, u = 0 open, 1 closed

/** Draws the snack box. */
function drawBox(c, u, now) {
  const b = bx(),
    L = [];
  BXS().forEach(x => {
    for (let i = 0; i < (b.q[x.id] || 0); i++) L.push({ id: x.id, k: x.id + i });
  });
  b.x.forEach((t, i) => L.push({ t, k: 'x' + t }));
  // mix them so equal snacks do not all sit together
  L.sort((p, q) => +p.k.slice(-1) - +q.k.slice(-1) || 0);
  const x0 = 52,
    x1 = 308,
    top = 150,
    bot = 272;
  c.fillStyle = '#00000045';
  c.beginPath();
  c.ellipse(180, 276, 146, 10, 0, 0, 7);
  c.fill();
  c.fillStyle = '#24408f';
  c.beginPath();
  c.moveTo(x0 + 12, top - 26 * (1 - u));
  c.lineTo(x1 - 12, top - 26 * (1 - u));
  c.lineTo(x1, top + 8);
  c.lineTo(x0, top + 8);
  c.fill();
  const per = L.length <= 5 ? 5 : L.length <= 12 ? 6 : 8,
    rows = Math.max(1, Math.ceil(L.length / per)),
    z = per === 5 ? 84 : per === 6 ? 74 : 58;
  c.save();
  c.beginPath();
  c.rect(0, -200, 360, 470);
  c.clip();
  L.forEach((it, i) => {
    const r = Math.floor(i / per),
      inR = Math.min(per, L.length - r * per),
      j = i - r * per,
      sp = (x1 - x0 - z * 0.8) / Math.max(1, per - 1),
      X = 180 + (j - (inR - 1) / 2) * sp,
      Y = top + (rows === 1 ? -10 : 4) - (rows - 1 - r) * z * 0.42 + u * 80,
      a = (((i * 37) % 7) - 3) * 0.05,
      p0 = (bxT.pop[it.k] = bxT.pop[it.k] || now),
      g = Math.min(1, (now - p0) / 380),
      e = g < 1 ? 1 - Math.pow(1 - g, 3) * (1 - g * 1.4) : 1;
    c.save();
    c.translate(X, Y - (1 - e) * 60);
    c.rotate(a);
    c.scale(e || 0.01, e || 0.01);
    if (it.id) {
      const im = bxImg(it.id);
      if (im.complete && im.naturalWidth) c.drawImage(im, -z / 2, -z / 2, z, z);
    } else {
      const w = z * 0.72,
        h = z * 0.86;
      c.fillStyle = '#d9b27c';
      c.beginPath();
      c.moveTo(-w / 2, -h / 2 + 5);
      for (let k = 0; k <= 8; k++) c.lineTo(-w / 2 + (k * w) / 8, -h / 2 + (k % 2 ? 0 : 6));
      c.lineTo(w / 2, h / 2);
      c.lineTo(-w / 2, h / 2);
      c.fill();
      c.fillStyle = '#fff6e6';
      c.fillRect(-w / 2 + 4, -h / 2 + 14, w - 8, h * 0.4);
      c.fillStyle = '#3b2a14';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      let f = z * 0.24;
      do {
        c.font = '700 ' + f + 'px Caveat,cursive';
        f--;
      } while (f > 8 && c.measureText(it.t).width > w - 12);
      let t = it.t;
      while (t.length > 3 && c.measureText(t).width > w - 10) t = t.slice(0, -2) + '…';
      c.fillText(t, 0, -h / 2 + 14 + h * 0.2);
    }
    c.restore();
  });
  c.restore();
  let g = c.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, '#5b8cff');
  g.addColorStop(1, '#345fcf');
  c.fillStyle = g;
  rrc(c, x0 - 2, top + 8, x1 - x0 + 4, bot - top - 8, 7);
  c.fill();
  c.fillStyle = '#ffffff30';
  c.font = '20px system-ui,sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  for (let r = 0; r < 3; r++)
    for (let k = 0; k < 7; k++) c.fillText('❄\uFE0E', x0 + 22 + k * 36 + (r % 2) * 16, top + 30 + r * 36);
  c.fillStyle = '#ffd24a';
  c.fillRect(168, top + 8, 24, bot - top - 8);
  c.fillStyle = '#fff6e6';
  rrc(c, 102, top + 38, 156, 46, 9);
  c.fill();
  c.strokeStyle = '#e0a800';
  c.lineWidth = 2.5;
  rrc(c, 106, top + 42, 148, 38, 6);
  c.stroke();
  c.fillStyle = '#3b2a14';
  c.font = '700 25px Caveat,cursive';
  c.fillText(TO_NAME + "'s snacks", 180, top + 62, 140);
  if (u > 0.01) {
    const y = top - 14 - (1 - u) * 210;
    c.save();
    c.translate(180, y + 14);
    c.rotate((1 - u) * -0.22);
    c.translate(-180, -y - 14);
    c.globalAlpha = Math.min(1, u * 4);
    c.fillStyle = '#7aa4ff';
    rrc(c, x0 - 12, y, x1 - x0 + 24, 32, 7);
    c.fill();
    c.fillStyle = '#00000022';
    c.fillRect(x0 - 12, y + 25, x1 - x0 + 24, 7);
    c.fillStyle = '#ffe08a';
    c.fillRect(168, y, 24, 32);
    for (const d of [-1, 1]) {
      c.fillStyle = '#ffd24a';
      c.beginPath();
      c.moveTo(180, y + 2);
      c.bezierCurveTo(180 + d * 14, y - 44, 180 + d * 66, y - 40, 180 + d * 54, y - 12);
      c.bezierCurveTo(180 + d * 46, y + 4, 180 + d * 16, y + 4, 180, y + 2);
      c.fill();
      c.fillStyle = '#c99600';
      c.beginPath();
      c.ellipse(180 + d * 32, y - 15, 11, 6, d * 0.5, 0, 7);
      c.fill();
    }
    c.fillStyle = '#e0a800';
    c.beginPath();
    c.arc(180, y - 1, 9, 0, 7);
    c.fill();
    c.restore();
  }
}
function bxLoop(now) {
  if (cur !== 'box') {
    bxLoop.on = 0;
    return;
  }
  requestAnimationFrame(bxLoop);
  const v = $('bxc'),
    d = Math.min(2, devicePixelRatio || 1),
    w = Math.round(v.clientWidth * d);
  if (!w) return;
  const h = Math.round((w * 290) / 360);
  if (v.width !== w) {
    v.width = w;
    v.height = h;
  }
  bxT.u += Math.sign(bxT.to - bxT.u) * Math.min(Math.abs(bxT.to - bxT.u), 0.022);
  const c = v.getContext('2d');
  c.setTransform(w / 360, 0, 0, w / 360, 0, 0);
  c.clearRect(0, 0, 360, 290);
  const u = bxT.u;
  drawBox(c, u * u * (3 - 2 * u), now);
}
const bxCount = () => {
  const b = bx();
  return BXS().reduce((a, x) => a + (b.q[x.id] || 0), 0) + b.x.length;
};
function bxUi() {
  const b = bx(),
    n = bxCount();
  $('bxl').innerHTML = BXS()
    .map(x => {
      const q = b.q[x.id] || 0;
      return `<div class="bxi"><div class="im">${x.id === 'choc' && S.choc ? `<img src="${chocImg(S.choc)}" alt="">` : `<svg viewBox="0 0 80 80" aria-hidden="true">${ART[x.id]}</svg>`}</div><span>${x.name}</span><button type="button" data-q="${x.id}" data-d="-1" aria-label="Less ${x.name}" ${q ? '' : 'disabled'}>−</button><b>${q}</b><button type="button" data-q="${x.id}" data-d="1" aria-label="More ${x.name}" ${q >= BXM ? 'disabled' : ''}>+</button></div>`;
    })
    .join('');
  const t = $('bxt');
  t.textContent = '';
  b.x.forEach((v, i) => {
    const e = document.createElement('button');
    e.type = 'button';
    e.dataset.i = i;
    e.textContent = v + '  ✕';
    e.setAttribute('aria-label', 'Remove ' + v);
    t.appendChild(e);
  });
  $('bxClose').disabled = !n;
  $('bxClose').style.opacity = n ? 1 : 0.45;
  const shut = bxT.to === 1;
  $('bxEdit').hidden = shut;
  $('bxDone').hidden = !shut;
  $('bxSub').textContent = shut
    ? 'All packed. Send it to me and I will take care of it!'
    : 'Pick what goes in, then close it';
}
function openBox() {
  const b = bx();
  bxT.u = bxT.to = 0;
  bxT.pop = {};
  $('bxNote').value = b.n;
  bxUi();
  openView('box');
  if (!bxLoop.on) {
    bxLoop.on = 1;
    requestAnimationFrame(bxLoop);
  }
}
function bxEd() {
  bx().sent = 0;
  save();
  bxUi();
}
$('bxl').addEventListener('click', e => {
  const t = e.target.closest('[data-q]');
  if (!t) return;
  const b = bx(),
    k = t.dataset.q,
    o = b.q[k] || 0,
    v = Math.max(0, Math.min(BXM, o + +t.dataset.d));
  b.q[k] = v;
  if (v < o) delete bxT.pop[k + v];
  sfx('pack');
  bxEd();
});
function bxAddIt() {
  const i = $('bxAdd'),
    v = i.value.trim().replace(/\s+/g, ' '),
    b = bx();
  if (!v) return;
  if (b.x.length >= 8) {
    toast('The box is getting full 😅');
    return;
  }
  if (b.x.some(q => q.toLowerCase() === v.toLowerCase())) {
    toast('That one is already in');
    return;
  }
  b.x.push(v);
  i.value = '';
  sfx('pack');
  bxEd();
}
$('bxPlus').addEventListener('click', bxAddIt);
$('bxAdd').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    bxAddIt();
  }
});
$('bxt').addEventListener('click', e => {
  const t = e.target.closest('[data-i]');
  if (!t) return;
  const v = bx().x.splice(+t.dataset.i, 1)[0];
  delete bxT.pop['x' + v];
  bxEd();
});
$('bxNote').addEventListener('input', () => {
  const b = bx();
  b.n = $('bxNote').value;
  b.sent = 0;
  save();
});
function bxLines() {
  const b = bx(),
    q = S.choc,
    L = BXS()
      .filter(x => b.q[x.id])
      .map(
        x =>
          b.q[x.id] +
          ' × ' +
          x.name +
          (x.id === 'choc' && q
            ? ' (' + CHO[q.c][0].toLowerCase() + (q.f ? ' + ' + FIL[q.f][0].toLowerCase() : '') + ')'
            : ''),
      );
  b.x.forEach(v => L.push('1 × ' + v));
  return L;
}
const bxText = () =>
  '📦 My snack box\n\n' +
  bxLines()
    .map(l => '• ' + l)
    .join('\n') +
  (bx().n.trim() ? '\n\nChanges: ' + bx().n.trim() : '');
let bxFile = null;
// the picture to send: the open box, so the snacks are visible, with the list under it

/** Prepares the picture before Send is tapped, because phones only allow sharing right after a tap. */
function bxPicture() {
  bxFile = null;
  const L = bxLines(),
    n = bx().n.trim(),
    v = document.createElement('canvas'),
    c = v.getContext('2d'),
    W = 1080;
  const wrap = (t, f) => {
    c.font = f;
    const o = [];
    let l = '';
    for (let w of t.split(/\s+/)) {
      while (c.measureText(w).width > W - 200) {
        let k = w.length;
        while (c.measureText(w.slice(0, k)).width > W - 200) k--;
        if (l) {
          o.push(l);
          l = '';
        }
        o.push(w.slice(0, k));
        w = w.slice(k);
      }
      if (c.measureText(l + ' ' + w).width > W - 200) {
        o.push(l);
        l = w;
      } else l = l ? l + ' ' + w : w;
    }
    if (l) o.push(l);
    return o;
  };
  const fl = '600 40px system-ui,sans-serif',
    fn = '34px system-ui,sans-serif',
    A = L.flatMap(l => wrap(l, fl)),
    N = n ? wrap('Changes: ' + n, fn) : [];
  v.width = W;
  v.height = 1080 + A.length * 60 + (N.length ? N.length * 48 + 50 : 0);
  const g = c.createLinearGradient(0, 0, 0, v.height);
  g.addColorStop(0, '#0b1633');
  g.addColorStop(1, '#2a4a86');
  c.fillStyle = g;
  c.fillRect(0, 0, W, v.height);
  c.fillStyle = '#ffffff';
  for (let i = 0; i < 70; i++) {
    c.globalAlpha = 0.25 + (i % 5) * 0.12;
    c.beginPath();
    c.arc((i * 197) % W, (i * 331) % v.height, 2 + (i % 3), 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  c.textAlign = 'center';
  c.fillStyle = '#ffe9a8';
  c.font = '700 92px Caveat,cursive';
  c.fillText('My snack box', W / 2, 130);
  c.save();
  c.translate(0, 150);
  c.scale(3, 3);
  drawBox(c, 0, 1e12);
  c.restore();
  let y = 1040;
  c.textBaseline = 'alphabetic';
  c.textAlign = 'center';
  c.fillStyle = '#fff';
  c.font = fl;
  for (const l of A) {
    c.fillText(l, W / 2, y);
    y += 60;
  }
  if (N.length) {
    y += 20;
    c.fillStyle = '#ffe9a8';
    c.font = fn;
    for (const l of N) {
      c.fillText(l, W / 2, y);
      y += 48;
    }
  }
  try {
    v.toBlob(bl => {
      if (bl) bxFile = new File([bl], 'snack-box.png', { type: 'image/png' });
    }, 'image/png');
  } catch (e) {}
}
$('bxClose').addEventListener('click', () => {
  if (!bxCount()) return;
  bxAddIt();
  bxPicture();
  bxT.to = 1;
  bxUi();
  $('v-box').scrollTo({ top: 0, behavior: 'smooth' });
  sfx('lid');
  setTimeout(() => {
    if (cur === 'box' && bxT.to === 1) confetti(innerWidth / 2, innerHeight * 0.35, 50);
  }, 900);
});
$('bxOpen').addEventListener('click', () => {
  bxT.to = 0;
  bxUi();
});
const bxSent = () => {
  bx().sent = 1;
  save();
};

/** Copies text, with a fallback for older browsers. */
async function copyText(t) {
  try {
    await navigator.clipboard.writeText(t);
    toast('Copied! Paste it in our chat 😉');
    return true;
  } catch (e) {
    const a = document.createElement('textarea');
    a.value = t;
    a.style.cssText = 'position:fixed;opacity:0;user-select:text;-webkit-user-select:text';
    document.body.appendChild(a);
    a.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {}
    a.remove();
    toast(ok ? 'Copied! Paste it in our chat 😉' : 'Could not copy. Take a screenshot instead 📸');
    return ok;
  }
}
const bxCopy = () => copyText(bxText());

/** Phone share menu if there is one, copy to clipboard if not. */
async function shareIt(t, f) {
  let d = { text: t };
  if (f && navigator.canShare && navigator.canShare({ files: [f], text: t })) d = { files: [f], text: t };
  if (!navigator.share) return copyText(t);
  try {
    await navigator.share(d);
    toast('Sent! 🎉');
    return true;
  } catch (e) {
    if (e && e.name === 'AbortError') return false;
    return copyText(t);
  }
}
$('bxSend').addEventListener('click', async () => {
  if (await shareIt(bxText(), bxFile)) bxSent();
});
$('bxCopy').addEventListener('click', bxCopy);
const gc = $('gc'),
  gx = gc.getContext('2d'),
  govr = $('govr');
let G = null,
  graf = 0;
function gsize() {
  const r = gc.getBoundingClientRect(),
    d = Math.min(2, devicePixelRatio || 1);
  gc.width = Math.max(1, r.width * d);
  gc.height = Math.max(1, r.height * d);
  gx.setTransform(d, 0, 0, d, 0, 0);
  G.w = r.width;
  G.h = r.height;
  G.bx = G.w / 2;
}
function overlay(h) {
  govr.innerHTML = h;
  govr.classList.remove('off');
}

/** Opens a mini game with its start screen. */
function openGame(id) {
  const sn = SNACKS.find(x => x.id === id);
  openView('game');
  G = {
    sn,
    state: 'ready',
    score: 0,
    t: sn.time,
    items: [],
    spawn: 0,
    last: performance.now(),
    shake: 0,
    w: 360,
    h: 640,
    bx: 180,
  };
  requestAnimationFrame(() => {
    if (!G) return;
    gsize();
    if (sn.kind) MG[sn.kind].init(G);
    overlay(
      `<div style="font-size:4rem">${sn.emoji}</div><div>${sn.name}</div><small>${sn.how}. ${sn.hint || ''}</small><button class="play" id="gGo" type="button">▶ Start</button>`,
    );
    $('gGo').onclick = () => {
      G.state = 'run';
      G.last = performance.now();
      govr.classList.add('off');
    };
    cancelAnimationFrame(graf);
    graf = requestAnimationFrame(gloop);
  });
}

/** Win or lose screen. Winning saves the snack. */
function endGame(win) {
  const sn = G.sn;
  G.state = 'end';
  sfx(win ? 'win' : 'lose', sn.kind);
  if (win) {
    S.snacks[sn.id] = 1;
    save();
    confetti(innerWidth / 2, innerHeight * 0.4, 60);
    overlay(
      `${G.art ? `<img src="${G.art}" alt="What you made" style="width:min(60vw,240px)">` : `<div style="font-size:4rem">${sn.emoji}</div>`}<div>Snack earned! 🎉</div><small>${sn.name} ${/&|bears/.test(sn.name) ? 'are' : 'is'} yours.</small><button class="play" id="gBk" type="button">Back to the shop</button>`,
    );
    $('gBk').onclick = () => goBack();
  } else {
    overlay(
      `<div style="font-size:3rem">😅</div><div>So close!</div><small>${G.msg || 'You got ' + G.score + ' / ' + sn.goal + '.'} Try again?</small><button class="play" id="gRe" type="button">↻ Try again</button><button class="nx" id="gBk" type="button" style="color:#fff;border-color:#ffffff66">Back to the shop</button>`,
    );
    $('gBk').onclick = () => goBack();
    $('gRe').onclick = () => {
      G.state = 'run';
      G.score = 0;
      G.t = sn.time;
      G.items = [];
      G.msg = '';
      G.last = performance.now();
      if (sn.kind) MG[sn.kind].init(G);
      govr.classList.add('off');
    };
  }
}

/** Cake, chocolate and Ferrero do not fit on a phone held sideways. */
const sideways = () => G.w > G.h && G.h < 470 && ['bake', 'choco', 'merge'].includes(G.sn.kind);

/** Runs the current mini game. */
function gloop(now) {
  graf = requestAnimationFrame(gloop);
  if (!G) return;
  const dt = Math.min(0.05, (now - G.last) / 1000 || 0);
  G.last = now;
  gx.save();
  if (G.shake > 0) gx.translate((Math.random() - 0.5) * 8, 0);
  G.shake = Math.max(0, (G.shake || 0) - dt);
  kbg(now);
  const turn = sideways() && G.state === 'run';
  if (turn) {
    gx.fillStyle = '#fff';
    gx.textAlign = 'center';
    gx.font = '600 20px system-ui,sans-serif';
    gx.fillText('Turn your phone upright to play 📱', G.w / 2, G.h / 2);
  } else MG[G.sn.kind].frame(G, now, dt);
  gx.restore();
  const ni = $('gname'),
    on = !!(G && G.nameY && G.state === 'run' && !turn);
  if (on) {
    ni.style.top = G.nameY + 'px';
  }
  if ((ni.style.display === 'block') !== on) ni.style.display = on ? 'block' : 'none';
}
gc.addEventListener('pointermove', e => {
  if (G) kp('move', e);
});
gc.addEventListener('pointerdown', e => {
  if (G) kp('down', e);
});
addEventListener('keydown', e => {
  if (cur !== 'game' || !G || G.state !== 'run' || e.repeat) return;
  if ((e.key === ' ' || e.key === 'ArrowUp') && MG[G.sn.kind].key) {
    e.preventDefault();
    MG[G.sn.kind].key(G);
  }
});
addEventListener('resize', () => {
  if (G) {
    gsize();
    if (G.sn.kind && MG[G.sn.kind].size) MG[G.sn.kind].size(G);
  }
});
addEventListener('pointerup', () => {
  if (G && G.sn.kind && MG[G.sn.kind].up) MG[G.sn.kind].up(G);
});
