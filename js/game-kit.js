'use strict';
/* Shared by all mini games. Each game is MG.<name> with init, frame and optional down, move, up, key. */

const MG = {};
function kp(t, e) {
  const r = gc.getBoundingClientRect(),
    h = MG[G.sn.kind][t];
  if (h && G.state === 'run' && !sideways()) h(G, e.clientX - r.left, e.clientY - r.top);
}
function kbg(now) {
  const g = gx.createLinearGradient(0, 0, 0, G.h);
  g.addColorStop(0, '#0b1633');
  g.addColorStop(1, '#2a4a86');
  gx.fillStyle = g;
  gx.fillRect(-10, 0, G.w + 20, G.h);
  gx.fillStyle = '#fff';
  gx.globalAlpha = 0.5;
  for (let i = 0; i < 36; i++)
    gx.fillRect(
      (i * 97.3 + now * 0.008 * (1 + (i % 3))) % G.w,
      (i * 53.7 + now * 0.02 * (1 + (i % 4))) % G.h,
      2,
      2,
    );
  gx.globalAlpha = 1;
}
function khud(l, r) {
  gx.fillStyle = '#fff';
  gx.font = '600 18px system-ui,sans-serif';
  gx.textAlign = 'left';
  gx.fillText(l, 16, 90);
  gx.textAlign = 'right';
  gx.fillText(r || '', G.w - 16, 90);
}
function kbar(f) {
  gx.fillStyle = '#ffffff2a';
  gx.fillRect(16, 98, G.w - 32, 10);
  gx.fillStyle = '#ffd24a';
  gx.fillRect(16, 98, (G.w - 32) * Math.max(0, Math.min(1, f)), 10);
}
function circ(c, x, y, r) {
  c.moveTo(x + r, y);
  c.arc(x, y, r, 0, 7);
}
/** Gummy bear number i (0 to 4). half: -1 or 1 draws only one side, for sliced bears. */
function bear(c, x, y, k, i, rot, half) {
  c.save();
  c.translate(x, y);
  c.rotate(rot || 0);
  if (half) {
    c.beginPath();
    c.rect(half < 0 ? -40 * k : 0, -40 * k, 40 * k, 80 * k);
    c.clip();
  }
  drawArt(c, 'bear' + i, 0, 0, 48 * k);
  c.restore();
}
function segd(ax, ay, bx, by, px, py) {
  const dx = bx - ax,
    dy = by - ay,
    l = dx * dx + dy * dy || 1,
    t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
function rrc(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
