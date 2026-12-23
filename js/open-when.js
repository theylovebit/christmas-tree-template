'use strict';
/* The "Open when..." envelopes. */

function buildEnvs() {
  $('envs').innerHTML = OPEN_WHEN.map(
    (o, i) =>
      `<button class="env${S.openwhen[o[0]] ? ' op' : ''}" data-i="${i}" type="button"><span class="liner"></span><span class="fl"></span><span class="ei">${o[1]}</span><span class="seal"></span><span class="lab"><small>Open when you</small><b>${o[0]}</b></span></button>`,
  ).join('');
}
function showNote(i) {
  const o = OPEN_WHEN[i];
  $('npaper').innerHTML =
    `<h3>Open when you ${o[0]} ${o[1]}</h3>` +
    o[2]
      .split('\n')
      .map(p => `<p>${p}</p>`)
      .join('') +
    `<p class="sig">${SIGNED}</p><button class="nx" type="button">close</button>`;
  $('note').classList.add('on');
  pushLayer(() => $('note').classList.remove('on'));
}
$('envs').addEventListener('click', e => {
  const b = e.target.closest('.env');
  if (!b) return;
  const i = +b.dataset.i;
  sfx('paper');
  if (b.classList.contains('op')) {
    showNote(i);
    return;
  }
  b.classList.add('op');
  S.openwhen[OPEN_WHEN[i][0]] = 1;
  save();
  setTimeout(() => {
    if (cur === 'open' && !$('note').classList.contains('on')) showNote(i);
  }, 650);
});
$('note').addEventListener('click', e => {
  if (e.target.id === 'note' || e.target.closest('.nx')) goBack();
});
