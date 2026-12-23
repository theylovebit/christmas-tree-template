'use strict';
/* The coupons that hang and swing like key tags. */

const strip = $('strip');
let dragMoved = false,
  kcards = [],
  khangs = [];
const CP_PAL = [
  ['#ff9fc2', '#ffd1e3'],
  ['#ffd76a', '#ffe9a8'],
  ['#7fb0ff', '#c9dcff'],
  ['#8fe0b0', '#d4f5e1'],
  ['#c3a2ff', '#e6d9ff'],
  ['#ff9a8a', '#ffd0c8'],
  ['#7fdfe0', '#d0f6f4'],
];
const ks = $('kslide'),
  kcount = $('kcount');
let sdrag = false;

/** Creates the coupon tags. Safe to call again after a reset. */
function buildCoupons() {
  const T = 14,
    AM = 5,
    TY = 264,
    pts = [];
  for (let i = 0; i <= T; i++) pts.push([(i * 220) / T, TY + (i % 2 ? AM : -AM)]);
  const topClip =
    'polygon(0 0,220px 0,' +
    pts
      .slice()
      .reverse()
      .map(p => p[0].toFixed(1) + 'px ' + p[1] + 'px')
      .join(',') +
    ')';
  const stubClip =
    'polygon(' +
    pts.map(p => p[0].toFixed(1) + 'px ' + (p[1] - (TY - AM)) + 'px').join(',') +
    ',220px 71px,0 71px)';
  strip.innerHTML = COUPONS.map((c, i) => {
    const [a, b] = CP_PAL[i % CP_PAL.length],
      g = `linear-gradient(160deg,${a},${b})`,
      u = !!S.coupons[c[3]];
    return `<div class="kt" data-i="${i}"><div class="hang"><svg class="chain" viewBox="0 0 16 52" aria-hidden="true"><g fill="none" stroke="#c9ced9" stroke-width="3"><ellipse cx="8" cy="9" rx="5" ry="8"/><ellipse cx="8" cy="24" rx="2.6" ry="8" stroke="#9aa0b0"/><ellipse cx="8" cy="39" rx="5" ry="8"/></g></svg><div class="ring"></div>
  <div class="tag3d${u ? ' torn nt' : ''}"><div class="face front"><div class="piece top mk" style="--g:${g};clip-path:${topClip}"><span class="no">No. ${i + 1} / ${COUPONS.length}</span><div class="emo">${c[2] || '🎟️'}</div><b>${c[0]}</b><span class="subt">${c[1]}</span><div class="stamp">USED</div></div><div class="perf"></div><div class="piece stub" style="--g:${g};clip-path:${stubClip}">✂ TEAR HERE</div></div>
  <div class="face bk mk"><h3>${c[0]}</h3><ul>${c[4].map(d => `<li>${d}</li>`).join('')}</ul><button class="use" type="button">${u ? 'Tell ' + FROM_NAME + ' again 📨' : '✂ Use this coupon'}</button><small>valid anytime ✨</small></div></div></div></div>`;
  }).join('');
  ks.max = COUPONS.length - 1;
  kcards = [...strip.querySelectorAll('.kt')];
  khangs = [...strip.querySelectorAll('.hang')];
}
buildCoupons();
strip.addEventListener('click', e => {
  if (dragMoved) return;
  const t = e.target.closest('.tag3d');
  if (!t) return;
  const i = +t.closest('.kt').dataset.i;
  if (i !== Math.round(K.to)) {
    kGo(i);
    return;
  }
  if (e.target.closest('.use')) {
    if (S.coupons[COUPONS[i][3]]) {
      tellSender(i);
      return;
    }
    askTear(i);
    return;
  }
  sfx('flip');
  const was = t.classList.contains('flip');
  strip.querySelectorAll('.tag3d.flip').forEach(x => x.classList.remove('flip'));
  if (!was) t.classList.add('flip');
});
/** Tears coupon i and marks it as used. */
function tearCoupon(i) {
  const t = kcards[i].querySelector('.tag3d');
  if (S.coupons[COUPONS[i][3]] || t.classList.contains('tearing')) return;
    t.classList.remove('flip');
    setTimeout(() => {
      t.classList.add('tearing');
      setTimeout(() => {
        t.classList.remove('tearing');
        t.classList.add('torn');
        S.coupons[COUPONS[i][3]] = 1;
        save();
        sfx('tear');
        const r = t.getBoundingClientRect();
        confetti(r.left + r.width / 2, r.top + r.height * 0.8, 22);
        t.querySelector('.use').textContent = 'Tell ' + FROM_NAME + ' again 📨';
        setTimeout(() => cur === 'coupons' && tellSender(i), 1300);
      }, 350);
    }, 800);
}
document.body.insertAdjacentHTML(
  'beforeend',
  `<div class="dlg" id="ask" role="dialog" aria-modal="true" aria-labelledby="askT"><div class="endc"><h2 id="askT"></h2><p>Use it now? It only works once.</p><button class="play" id="askGo" type="button">Yes, tear it ✂</button><button class="bxs" id="askX" type="button">Keep it for later</button></div></div>`,
);
/** Asks first, so a coupon is never used up by accident. */
function askTear(i) {
  if ($('ask').classList.contains('on')) return;
  $('ask').dataset.i = i;
  $('askT').textContent = COUPONS[i][2] + ' ' + COUPONS[i][0];
  $('ask').classList.add('on');
  pushLayer(() => $('ask').classList.remove('on'));
}
$('askX').addEventListener('click', () => goBack());
$('askGo').addEventListener('click', () => {
  if (!$('ask').classList.contains('on')) return;
  goBack();
  tearCoupon(+$('ask').dataset.i);
});
/** Offers to send you a message about coupon i. This also works later from the back of the coupon. */
function tellSender(i) {
  if ($('tell').classList.contains('on')) return;
  $('tell').dataset.i = i;
  $('tellT').textContent = COUPONS[i][2] + ' ' + COUPONS[i][0];
  $('tell').classList.add('on');
  pushLayer(() => $('tell').classList.remove('on'));
}
$('tellX').addEventListener('click', () => goBack());
$('tellGo').addEventListener('click', async () => {
  const c = COUPONS[+$('tell').dataset.i];
  if (await shareIt('🎟️ I am using my coupon: ' + c[0] + ' ' + c[2])) goBack();
});
// Gliding: K.p is the position in cards (0 = first). A spring pulls it to K.to, so nothing ever jumps.
const K = { p: 0, v: 0, to: 0, drag: null, sw: 0, swv: 0, last: 0, wheel: 0 },
  KW = 236,
  kmax = () => COUPONS.length - 1,
  kcl = x => Math.max(0, Math.min(kmax(), x));

/** Glide to coupon number i. */
function kGo(i) {
  K.to = kcl(i);
  strip.querySelectorAll('.tag3d.flip').forEach(x => {
    if (+x.closest('.kt').dataset.i !== K.to) x.classList.remove('flip');
  });
}
strip.addEventListener('pointerdown', e => {
  if (e.button) return;
  dragMoved = false;
  K.drag = { id: e.pointerId, x: e.clientX, p: K.p, on: false, h: [[e.timeStamp, e.clientX]] };
});
strip.addEventListener('pointermove', e => {
  const d = K.drag;
  if (!d || e.pointerId !== d.id) return;
  if (!d.on) {
    if (Math.abs(e.clientX - d.x) < 7) return;
    d.on = true;
    d.x = e.clientX;
    d.p = K.p;
    dragMoved = true;
    strip.classList.add('drag');
    try {
      strip.setPointerCapture(d.id);
    } catch (_) {}
  }
  let p = d.p - (e.clientX - d.x) / KW;
  const c = kcl(p);
  d.want = c + (p - c) * 0.35;
  d.h.push([e.timeStamp, e.clientX]);
  while (d.h.length > 2 && e.timeStamp - d.h[0][0] > 90) d.h.shift();
});
function kEnd(e) {
  const d = K.drag;
  if (!d || e.pointerId !== d.id) return;
  K.drag = null;
  strip.classList.remove('drag');
  if (!d.on) return;
  setTimeout(() => (dragMoved = false), 60);
  const a = d.h[0],
    b = d.h[d.h.length - 1],
    dt = (b[0] - a[0]) / 1000,
    v = e.type === 'pointercancel' || dt <= 0 || e.timeStamp - b[0] > 80 ? 0 : -(b[1] - a[1]) / KW / dt;
  K.v = Math.max(-9, Math.min(9, v));
  let t = Math.round(K.p + K.v * 0.2);
  if (Math.abs(v) > 0.7 && t === Math.round(d.p)) t += Math.sign(v);
  kGo(t);
}
strip.addEventListener('pointerup', kEnd);
strip.addEventListener('pointercancel', kEnd);
strip.addEventListener(
  'wheel',
  e => {
    const q = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (!q) return;
    e.preventDefault();
    if (Math.abs(q) < 8 || e.timeStamp - K.wheel < 260) return;
    K.wheel = e.timeStamp;
    kGo(Math.round(K.to) + Math.sign(q));
  },
  { passive: false },
);
ks.addEventListener('pointerdown', () => {
  sdrag = true;
});
ks.addEventListener('input', () => {
  sdrag = true;
  K.to = kcl(+ks.value);
});
strip.addEventListener('scroll', () => {
  strip.scrollLeft = 0;
}); // focusing a button must never shift the row
const endS = () => {
  if (!sdrag) return;
  sdrag = false;
  kGo(Math.round(K.to));
};
addEventListener('pointerup', endS);
addEventListener('pointercancel', endS);
ks.addEventListener('change', endS);
ks.addEventListener('keydown', e => {
  const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!k) return;
  e.preventDefault();
  kGo(Math.round(K.to) + k);
});
let kcOn = false;

/** Coupon animation: spring for the position, second spring for the swing. */
function kcLoop(t) {
  if (cur !== 'coupons') {
    kcOn = false;
    return;
  }
  requestAnimationFrame(kcLoop);
  let dt = Math.min(0.05, (t - K.last) / 1000);
  K.last = t;
  if (!(dt > 0)) return;
  const p0 = K.p,
    d = K.drag;
  if (d && d.on && d.want !== undefined) {
    K.p += (d.want - K.p) * (1 - Math.exp(-dt * 45));
  } else
    for (let n = Math.ceil(dt / 0.005), h = dt / n; n > 0; n--) {
      const f = sdrag ? 400 : 110;
      K.v += ((K.to - K.p) * f - K.v * 2 * Math.sqrt(f) * 0.92) * h;
      K.p += K.v * h;
    }
  const v = (K.p - p0) / dt,
    aim = Math.max(-15, Math.min(15, v * 5));
  for (let n = Math.ceil(dt / 0.005), h = dt / n; n > 0; n--) {
    K.swv += ((aim - K.sw) * 60 - K.swv * 5) * h;
    K.sw += K.swv * h;
  }
  for (let i = 0; i < kcards.length; i++) {
    const o = i - K.p,
      far = Math.min(1, Math.abs(o));
    kcards[i].style.transform = 'translate3d(' + (o * KW).toFixed(2) + 'px,0,0)';
    kcards[i].style.opacity = (1 - far * 0.2).toFixed(3);
    kcards[i].style.visibility = Math.abs(o) > 3.2 ? 'hidden' : 'visible';
    khangs[i].style.setProperty(
      '--sw',
      (K.sw * (1 + ((i % 3) - 1) * 0.1) + Math.sin(t / 900 + i) * 1.1).toFixed(2) + 'deg',
    );
  }
  if (!sdrag) ks.value = K.p;
  const c = Math.round(kcl(K.p)) + 1 + ' / ' + COUPONS.length;
  if (kcount.textContent !== c) {
    if (kcount.dataset.on) sfx('tick');
    kcount.dataset.on = 1;
    kcount.textContent = c;
    ks.setAttribute('aria-valuetext', 'Coupon ' + c);
  }
}
const SP_IFR = `<iframe style="border:0;border-radius:14px;width:100%;max-width:560px;display:block;margin:0 auto" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" src="https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0" title="Playlist"></iframe>`;
$('sp').innerHTML = SPOTIFY_PLAYLIST_ID
  ? '<div id="spBox"><div id="spEl"></div></div><a class="spl" target="_blank" rel="noopener" href="https://open.spotify.com/playlist/' +
    SPOTIFY_PLAYLIST_ID +
    '">Open in Spotify ↗</a><p class="vtip">Too loud? 🔉 Use the volume buttons on your phone or computer</p>'
  : '<p class="soft">The playlist is being made… 🎶</p>';
$('album').innerHTML = ALBUM_COVER
  ? `<img src="${ALBUM_COVER}" alt="Album cover">`
  : '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="ac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16256b"/><stop offset="1" stop-color="#4a7bff"/></linearGradient></defs><rect width="200" height="200" fill="url(#ac)"/><circle cx="130" cy="74" r="38" fill="#fff6d8"/><circle cx="144" cy="66" r="34" fill="#3358d6" opacity=".55"/><g fill="#fff"><circle cx="30" cy="34" r="2"/><circle cx="62" cy="62" r="1.5"/><circle cx="46" cy="100" r="2.2"/><circle cx="170" cy="140" r="1.8"/><circle cx="24" cy="150" r="1.5"/><circle cx="92" cy="30" r="1.6"/></g><path d="M0 160q50-30 100-8t100-14V200H0z" fill="#0d1a52"/><text x="100" y="150" text-anchor="middle" font-family="Caveat,cursive" font-size="30" fill="#ffe9a8" font-weight="700">Songs for you</text><text x="100" y="178" text-anchor="middle" font-family="Caveat,cursive" font-size="18" fill="#cfe0ff">side A</text></svg>';
