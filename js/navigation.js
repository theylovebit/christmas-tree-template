'use strict';
/* Opening and closing pages, the back button, and what happens when something in the scene is tapped. */

let cur = null,
  pending = null,
  hintGone = false;

/** Short message at the bottom of the screen. */
function toast(m) {
  const t = $('toast');
  t.textContent = m;
  t.classList.add('on');
  $('hint').classList.add('shh');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => {
    t.classList.remove('on');
    $('hint').classList.remove('shh');
  }, 2600);
}
const vstack = [];
/**
 * Everything that can be closed with "back" (pages, an open envelope, a big ornament) is a layer.
 * Each layer adds one browser history step, so the phone's back button closes the top one.
 * The step number lives in history.state, which keeps both in sync even after a double tap.
 */
const layers = [];
function pushLayer(close) {
  layers.push(close);
  if (!EMB)
    try {
      history.pushState({ depth: layers.length }, '');
    } catch (e) {}
}
let leaving = 0; // a second tap before the browser has gone back would leave the website
function goBack() {
  if (!layers.length || performance.now() - leaving < 400) return;
  if (!EMB && history.state && history.state.depth) {
    leaving = performance.now();
    history.back();
  } else layers.pop()();
}
const EMB = (() => {
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
})();
$('big').addEventListener('click', () => {
  if ($('big').classList.contains('on')) goBack();
});
/**
 * Netlify can add its own badge to the bottom right corner. On phones it would cover buttons,
 * so --nb holds the height that has to stay free. It is 0 when there is no badge.
 */
let badgeH = 0;
function badgeRoom() {
  const b = document.getElementById('nl-badge-frame'),
    q = b && b.getBoundingClientRect(),
    h = q && q.width && q.height && innerWidth < 760 ? 62 : 0;
  if (h === badgeH) return;
  badgeH = h;
  document.documentElement.style.setProperty('--nb', h + 'px');
  dispatchEvent(new Event('resize'));
}
new MutationObserver(badgeRoom).observe(document.body, { childList: true });
addEventListener('resize', badgeRoom);
addEventListener('load', () => [500, 2000, 5000].forEach(ms => setTimeout(badgeRoom, ms)));
let starTaps = 0,
  starT,
  armed = false,
  restT = 0,
  resting = false;
function rest(on) {
  resting = on;
  scene.style.visibility = $('fx').style.visibility = on ? 'hidden' : '';
} // saves battery while a page is open

/** Shows a page. Starts only the animations that page needs. */
function openView(v) {
  calmTill = performance.now() + 700;
  $('toast').classList.remove('on');
  $('hint').classList.remove('shh');
  vstack.push(v);
  cur = v;
  $('v-' + v).classList.add('on');
  clearTimeout(restT);
  restT = setTimeout(() => {
    if (cur) rest(true);
  }, 650);
  if (v === 'songs') {
    initSpotify();
    if (!ttOn) {
      ttOn = true;
      requestAnimationFrame(ttLoop);
    }
  }
  if (v === 'coupons' && !kcOn) {
    kcOn = true;
    requestAnimationFrame(kcLoop);
  }
  if (v === 'letter') letterShow();
  if (v === 'moon') renderMoon();
  pushLayer(closeView);
}

/** Hides the current page and stops its work. Use goBack() from buttons. */
function closeView() {
  if (!cur) return;
  sfx('back');
  const v = cur;
  $('v-' + v).classList.remove('on');
  vstack.pop();
  cur = vstack[vstack.length - 1] || null;
  if (v === 'game') {
    cancelAnimationFrame(graf);
    G = null;
    buildShop();
    if (bxNew) {
      bxNew = false;
      setTimeout(() => {
        const k = document.querySelector('.bxn');
        if (!k || cur !== 'shop') return;
        k.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          const r = k.getBoundingClientRect();
          confetti(r.left + r.width / 2, r.top + r.height / 2, 50);
        }, 650);
      }, 500);
    }
  } else if (v === 'box') buildShop();
  if (!cur) {
    clearTimeout(restT);
    calmTill = performance.now() + 750;
    scene.classList.add('moving'); // everything stands still until the page is gone, then it starts again
    wasMoving = true;
    rest(false);
    recheckSpeed();
    renderGifts(pending);
    pending = null;
    if (!S.ended && GIFTS.every(g => S.opened[g.id]))
      setTimeout(() => {
        if (!cur) endShow();
      }, 1100);
  }
}
document.querySelectorAll('.back').forEach(b => b.addEventListener('click', () => goBack()));
addEventListener('popstate', () => {
  leaving = 0;
  const depth = (history.state && history.state.depth) || 0;
  while (layers.length > depth) layers.pop()();
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') goBack();
});
try {
  history.replaceState(null, '');
} catch (e) {}
let opening = false;

/** A present was tapped: unwrap it the first time, open its page after that. */
function onGift(id) {
  if (opening) return;
  const g = GIFTS.find(q => q.id === id),
    el = scene.querySelector(`[data-id="${id}"]`);
  if (!hintGone) {
    hintGone = true;
    $('hint').classList.add('off');
  }
  if (S.opened[id]) {
    sfx('page');
    openView(g.view);
    return;
  }
  sfx('present');
  el.querySelector('.pr').classList.add('opening');
  const r = el.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + r.height / 3);
  S.opened[id] = 1;
  save();
  pending = id;
  opening = true;
  setTimeout(() => {
    opening = false;
    openView(g.view);
  }, 950);
}
scene.addEventListener('click', e => {
  if (suppress) {
    suppress = false;
    return;
  }

  if (nearWish(e.clientX, e.clientY, 60)) return runEgg('wish');
  const g = e.target.closest('[data-id]');
  if (g) return onGift(g.dataset.id);
  const pc = e.target.closest('[data-pic]');
  if (pc) {
    const q = PICS[+pc.dataset.pic];
    sfx('orn', +pc.dataset.pic);
    $('bigI').src = ornSrc(q[0]);
    $('bigW').className = q[1] === 'o' ? 'o' : '';
    $('bigP').textContent = q[5];
    const fresh = found('pic-' + q[0]);
    $('bigN').textContent = (fresh ? '✨ New! ' : '') + foundCount() + ' / ' + secretTotal + ' secrets found';
    $('big').classList.add('on');
    pushLayer(() => $('big').classList.remove('on'));
    return;
  }
  const snE = e.target.closest('[data-snack]');
  if (snE) {
    if (!hintGone) {
      hintGone = true;
      $('hint').classList.add('off');
    }
    sfx('page');
    return openView('shop');
  }
  const o = e.target.closest('[data-orn]');
  if (o) {
    const r = o.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2, 12);
    sfx('orn', Math.floor(Math.random() * 8));
    toast(o.dataset.msg || ORNAMENT_MSGS[Math.floor(Math.random() * ORNAMENT_MSGS.length)]);
    return;
  }
  const egg = e.target.closest('[data-egg]');
  if (!egg) {
    if (nearWish(e.clientX, e.clientY, 130)) runEgg('wish');
    return;
  }
  runEgg(egg.dataset.egg, egg);
  if (egg.id === 'star') {
    const r = egg.getBoundingClientRect();
    starTaps++;
    clearTimeout(starT);
    starT = setTimeout(() => (starTaps = 0), 2500);
    if (starTaps >= 5) {
      starTaps = 0;
      if (!armed) {
        armed = true;
        toast('Tap the star 5 more times to reset everything');
        setTimeout(() => (armed = false), 6000);
      } else {
        armed = false;
        S = freshS();
        save();
        buildAll();
        muteUi();
        renderGifts();
        secretUi();
        toast('Reset ✔');
        setTimeout(introShow, 900);
      }
    } else if (S.ended) rocket(r.left + r.width / 2, r.top + 10);
  }
});
