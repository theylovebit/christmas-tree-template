'use strict';
/* The letter: a sealed envelope that opens, then the text writes itself. The words are in content.js. */

const letterWrite = { run: 0, chars: [], i: 0, next: 0 };

/** Splits text into letters that start hidden. Words stay together, so lines never jump while writing. */
function inkLine(text, cls) {
  const p = document.createElement('p');
  if (cls) p.className = cls;
  p.setAttribute('aria-label', text);
  text.split(' ').forEach((word, i) => {
    if (i) p.append(' ');
    const w = document.createElement('span');
    w.className = 'w';
    w.setAttribute('aria-hidden', 'true');
    for (const ch of word) {
      const s = document.createElement('i');
      s.textContent = ch;
      w.append(s);
    }
    p.append(w);
  });
  return p;
}
function buildLetter() {
  const t = $('lt');
  t.replaceChildren(inkLine(LETTER_TITLE, 'ttl'), ...LETTER.map(p => inkLine(p)), inkLine(SIGNED, 'sig'));
  if (LETTER_PHOTO) {
    const f = document.createElement('figure'),
      im = document.createElement('img'),
      c = document.createElement('figcaption');
    im.src = LETTER_PHOTO;
    im.alt = LETTER_CAPTION || 'A photo';
    c.textContent = LETTER_CAPTION;
    f.append(im, c);
    t.append(f);
  }
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'nx';
  b.textContent = 'Close the envelope';
  b.addEventListener('click', e => {
    e.stopPropagation();
    letterShow();
  });
  t.append(b);
  letterWrite.chars = [...t.querySelectorAll('i')];
}
/** Back to the sealed envelope. */
function letterShow() {
  letterWrite.run++;
  $('lbox').className = 'lbox';
  $('lt').classList.remove('done');
  letterWrite.chars.forEach(c => c.classList.remove('ink'));
  $('v-letter').scrollTop = 0;
}
function letterDone() {
  letterWrite.run++;
  letterWrite.chars.forEach(c => c.classList.add('ink'));
  $('lt').classList.add('done');
  S.read = 1;
  save();
}
function letterOpen() {
  const box = $('lbox');
  if (box.classList.contains('open')) return;
  const run = ++letterWrite.run,
    step = (ms, fn) => setTimeout(() => run === letterWrite.run && cur === 'letter' && fn(), ms);
  box.classList.add('open');
  sfx('tear');
  step(950, () => box.classList.add('out'));
  step(1900, () => box.classList.add('read'));
  step(2500, () => {
    letterWrite.i = 0;
    letterWrite.next = 0;
    requestAnimationFrame(function ink(now) {
      if (run !== letterWrite.run || cur !== 'letter') return;
      const L = letterWrite.chars;
      if (!letterWrite.next) letterWrite.next = now;
      while (letterWrite.i < L.length && now >= letterWrite.next) {
        const c = L[letterWrite.i++];
        c.classList.add('ink');
        if (letterWrite.i % 3 === 0) sfx('pen');
        // short stop after a comma, longer after a sentence and at the end of a paragraph
        const last = c.parentNode === c.closest('p').lastChild && !c.nextSibling;
        letterWrite.next += last
          ? 480
          : /[.!?…]/.test(c.textContent)
            ? 260
            : c.textContent === ','
              ? 130
              : 34;
        const v = $('v-letter'),
          low = c.getBoundingClientRect().bottom - innerHeight * 0.8;
        if (low > 0) v.scrollTop += low;
      }
      if (letterWrite.i >= L.length) letterDone();
      else requestAnimationFrame(ink);
    });
  });
}
$('lenv').addEventListener('click', letterOpen);
$('lt').addEventListener('click', () => {
  if ($('lbox').classList.contains('read') && !$('lt').classList.contains('done')) letterDone();
});
$('waxS').innerHTML = sealSvg(0, 0);
buildLetter();
