'use strict';
/* Snack shop cards. The drawings are in art.js. */

/** Redraws the snack cards. */
function buildShop() {
  const n = SNACKS.filter(x => S.snacks[x.id]).length;
  $('shop').innerHTML = SNACKS.map(
    sn =>
      `<div class="sn${S.snacks[sn.id] ? ' got' : ''}"><span class="rib">★ EARNED</span><div class="art">${(sn.id === 'cake' && S.cake) || (sn.id === 'choc' && S.choc) ? `<img src="${sn.id === 'cake' ? cakeImg(S.cake) : chocImg(S.choc)}" alt="The one you made" style="width:100%;height:100%;object-fit:contain">` : `<svg viewBox="0 0 80 80" aria-hidden="true">${ART[sn.id] || ''}</svg>`}<i class="shelf"></i></div><b>${sn.name}</b><small>${sn.how}</small><button class="sb" data-id="${sn.id}" type="button">${S.snacks[sn.id] ? 'Play again' : 'Play to earn'}</button></div>`,
  ).join('');
  $('sbar').style.width = (n / SNACKS.length) * 100 + '%';
  $('shopSub').textContent = n + ' / ' + SNACKS.length + ' snacks earned · win a mini game to get each one';
  bxCard(n);
}
$('shop').addEventListener('click', e => {
  if (e.target.closest('[data-box]')) {
    openBox();
    return;
  }
});
$('shop').addEventListener('click', e => {
  const b = e.target.closest('.sb[data-id]');
  if (b) openGame(b.dataset.id);
});
