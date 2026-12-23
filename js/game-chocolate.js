'use strict';
/* Mini game: make and wrap a chocolate bar. The bar is saved. */

// 3) Chocolate maker. A bar is {c:chocolate, f:filling, t:[[add-on,x,y],...], p:paper, m:pattern, n:name}
const CHO = [
    ['Milk', '#8a4f2a'],
    ['Dark', '#4a2616'],
    ['White', '#f3e3bd'],
  ],
  FIL = [
    ['None', null],
    ['Caramel', '#e59a2c'],
    ['Hazelnut', '#b07a4a'],
    ['Strawberry', '#ee5a78'],
    ['Mint', '#8fe0b0'],
    ['Peanut', '#d9a85a'],
    ['Doce de leite', '#c06f2e'],
  ],
  ADD = ['nut', '🥜', '🍓', '🍪', '🍬', '⭐'],
  PAP = ['#3f6fe0', '#6a3fb0', '#d8505f', '#2e8b57', '#2a2a3c', '#f2b8cf'],
  WPAT = ['snow', 'stars', 'stripes', 'dots', 'plain'];
if (S.choc && !CHO[S.choc.c]) S.choc.c = 0; // a bar saved with a chocolate that is gone
const BW = 150,
  BH = 204;
/** One add-on or topping. Saved bars and cakes store the emoji, ADD_ART says which drawing it is. */
const ADD_ART = {
  nut: 'nut',
  '🥜': 'peanut',
  '🍓': 'strawberry',
  '🍪': 'cookie',
  '🍬': 'candy',
  '⭐': 'star',
  '🫐': 'blueberry',
  '🍒': 'cherry',
  '🕯️': 'candle',
};
function putAdd(c, t, x, y, z) {
  drawArt(c, ADD_ART[t], x, y, z * 1.25);
}
function segm(c, x, y, w, h, col) {
  c.fillStyle = shade(col, -0.12);
  rrc(c, x, y, w, h, 5);
  c.fill();
  c.fillStyle = col;
  rrc(c, x + 2, y + 2, w - 4, h - 4, 5);
  c.fill();
  c.fillStyle = shade(col, 0.2);
  rrc(c, x + 6, y + 6, w - 12, h - 12, 5);
  c.fill();
  c.fillStyle = shade(col, 0.06);
  rrc(c, x + 8, y + 9, w - 14, h - 15, 5);
  c.fill();
  c.fillStyle = '#ffffff59';
  rrc(c, x + 9, y + 9, w * 0.34, 3.5, 1.7);
  c.fill();
}
// the bar: 3 x 4 pieces, the top right one snapped off so you can see the filling
/** snap: 1 = the loose piece lies next to the bar, 0 = it is back in its place. */
function drawBar(c, q, snap) {
  const col = CHO[q.c][1],
    w = BW / 3,
    h = BH / 4;
  c.fillStyle = shade(col, -0.5);
  rrc(c, -BW / 2 - 5, -BH / 2 - 5, BW + 10, BH + 10, 11);
  if (snap) {
    c.save();
    c.beginPath();
    c.rect(-200, -200, 200 + BW / 2 - w, 400);
    c.rect(-200, -BH / 2 + h, 400, 400);
    c.clip();
    rrc(c, -BW / 2 - 5, -BH / 2 - 5, BW + 10, BH + 10, 11);
    c.fill();
    c.restore();
  } else c.fill();
  for (let r = 0; r < 4; r++)
    for (let k = 0; k < 3; k++)
      if (!(snap && r === 0 && k === 2)) segm(c, -BW / 2 + k * w, -BH / 2 + r * h, w, h, col);
  if (snap) {
    const fc = FIL[q.f][1],
      ex = BW / 2 - w,
      ey = -BH / 2 + h;
    c.fillStyle = shade(col, -0.3);
    c.fillRect(ex, -BH / 2, 5, h);
    c.fillRect(ex, ey - 5, w, 5);
    if (fc) {
      c.fillStyle = fc;
      c.fillRect(ex + 1, -BH / 2 + 7, 4, h - 12);
      c.fillRect(ex + 6, ey - 5, w - 12, 4);
      c.beginPath();
      c.ellipse(ex + w * 0.4, ey + 1, 9, 6, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.ellipse(ex + w * 0.42, ey + 9, 4, 7, 0, 0, 7);
      c.fill();
    }
    c.save();
    c.translate(BW / 2 - w / 2 + (w / 2 + 8) * snap, -BH / 2 + h / 2 - (h / 2 + 2) * snap);
    c.rotate(0.28 * snap);
    c.fillStyle = shade(col, -0.5);
    rrc(c, -w / 2 - 4, -h / 2 - 4, w + 8, h + 13, 7);
    c.fill();
    if (fc) {
      c.fillStyle = fc;
      rrc(c, -w / 2 + 3, h / 2 - 2, w - 6, 6, 3);
      c.fill();
      c.beginPath();
      c.ellipse(-4, h / 2 + 6, 5, 7, 0, 0, 7);
      c.fill();
    }
    segm(c, -w / 2, -h / 2, w, h, col);
    c.restore();
  }
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  for (const t of q.t) putAdd(c, t[0], t[1], t[2], 24);
}
function drawPaper(c, q) {
  const col = PAP[q.p],
    W = BW + 16,
    H = BH + 20,
    x = -W / 2,
    y = -H / 2;
  c.save();
  rrc(c, x, y, W, H, 5);
  c.clip();
  c.fillStyle = col;
  c.fillRect(x, y, W, H);
  c.fillStyle = c.strokeStyle = '#ffffff';
  c.globalAlpha = 0.5;
  const m = WPAT[q.m];
  if (m === 'stripes') {
    c.lineWidth = 9;
    for (let i = -H; i < W + H; i += 26) {
      c.beginPath();
      c.moveTo(x + i, y);
      c.lineTo(x + i - H, y + H);
      c.stroke();
    }
  } else if (m !== 'plain')
    for (let r = 0; r < 10; r++)
      for (let k = 0; k < 7; k++) {
        const X = x + 10 + k * 28 + (r % 2) * 14,
          Y = y + 12 + r * 25;
        if (m === 'dots') {
          c.beginPath();
          c.arc(X, Y, 5, 0, 7);
          c.fill();
        } else {
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.font = '19px system-ui,sans-serif';
          c.fillText(m === 'snow' ? '❄\uFE0E' : '★', X, Y);
        }
      }
  c.globalAlpha = 1;
  const g = c.createLinearGradient(x, 0, x + W, 0);
  g.addColorStop(0, '#00000040');
  g.addColorStop(0.12, '#ffffff38');
  g.addColorStop(0.3, '#ffffff00');
  g.addColorStop(0.85, '#00000010');
  g.addColorStop(1, '#00000050');
  c.fillStyle = g;
  c.fillRect(x, y, W, H);
  c.fillStyle = '#fff6e6';
  rrc(c, x + 12, -34, W - 24, 74, 10);
  c.fill();
  c.strokeStyle = '#e0a800';
  c.lineWidth = 2.5;
  rrc(c, x + 16, -30, W - 32, 66, 7);
  c.stroke();
  c.fillStyle = '#3b2a14';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const n = (q.n || '').trim() || 'My chocolate';
  let z = 34;
  do {
    c.font = '700 ' + z + 'px Caveat,cursive';
    z -= 2;
  } while (c.measureText(n).width > W - 44 && z > 12);
  c.fillText(n, 0, -8);
  c.font = '600 10px system-ui,sans-serif';
  c.fillStyle = '#7a5a34';
  c.fillText((CHO[q.c][0] + (q.f ? ' + ' + FIL[q.f][0] : ' chocolate')).toUpperCase(), 0, 20);
  c.restore();
}
// u = how much of the bar the wrapper covers (0 to 1, from the bottom up)
function drawChoc(c, x, y, k, q, u, snap) {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  c.fillStyle = '#00000030';
  c.beginPath();
  c.ellipse(0, BH / 2 + 14, BW * 0.55, 8, 0, 0, 7);
  c.fill();
  if (u < 1) drawBar(c, q, snap);
  if (u > 0) {
    const H = BH + 20,
      ty = H / 2 - H * u;
    c.save();
    c.beginPath();
    c.rect(-120, ty, 240, H + 20);
    c.clip();
    drawPaper(c, q);
    c.restore();
    if (u < 1) {
      c.fillStyle = '#e8ecf5';
      c.beginPath();
      c.moveTo(-BW / 2 - 8, ty + 3);
      for (let i = 0; i <= 12; i++) c.lineTo(-BW / 2 - 8 + (i * (BW + 16)) / 12, ty - (i % 2 ? 13 : 7));
      c.lineTo(BW / 2 + 8, ty + 3);
      c.closePath();
      c.fill();
      c.fillStyle = '#aab3c8';
      c.fillRect(-BW / 2 - 8, ty, BW + 16, 3);
    }
  }
  c.restore();
}
function chocImg(q) {
  const v = document.createElement('canvas');
  v.width = v.height = 440;
  const c = v.getContext('2d');
  c.translate(220, 226);
  c.rotate(-0.1);
  drawChoc(c, 0, 0, 1.62, q, 0.7, true);
  return v.toDataURL();
}
const L4 = (W, n, y) => {
  const s = Math.min(84, (W - 28) / 4);
  return Array.from({ length: n }, (_, i) => ({ x: W / 2 + (i - (n - 1) / 2) * s, y }));
};
MG.choco = {
  init(G) {
    G.sg = 0;
    G.score = 0;
    G.note = '';
    G.nt = 0;
    G.lock = 0;
    G.then = null;
    G.fill = 0;
    G.hold = false;
    G.gl = 0;
    G.pick = 'nut';
    G.wrap = 0;
    G.nameY = 0;
    G.drip = [];
    G.q = S.choc ? { ...S.choc, t: [] } : { c: 0, f: 0, t: [], p: 0, m: 0, n: TO_NAME.slice(0, 12) };
    $('gname').value = G.q.n;
  },
  lay(G) {
    const W = G.w,
      H = G.h,
      ph = G.sg === 4 || G.sg === 2 ? 262 : G.sg === 1 ? 56 : 204,
      top = G.sg === 1 ? 204 : 152,
      k = Math.max(0.42, Math.min((H - ph - top - 22) / (BH + 34), (W - 30) / 250, 1.75));
    return {
      ph,
      k,
      x: W / 2,
      y: (top + H - ph) / 2 + 4,
      row: (n, y, m) => {
        const s = Math.min(m || 58, (W - 22) / n);
        return Array.from({ length: n }, (_, i) => ({ x: W / 2 + (i - (n - 1) / 2) * s, y }));
      },
      opts: n => (n === 2 ? [...L4(W, 4, H - 226), ...L4(W, 3, H - 142)] : null),
      b: [
        { x: W / 2 - 66, y: H - 46 },
        { x: W / 2 + 66, y: H - 46 },
      ],
    };
  },
  next(G, t) {
    G.lock = 0.9;
    MG.bake.say(G, t, 1);
    sfx('snap');
    G.then = () => {
      G.sg++;
      G.score = G.sg;
    };
  },
  key(G) {},
  down(G, x, y) {
    if (G.lock > 0 || G.wrap) return;
    const L = MG.choco.lay(G),
      H = G.h,
      q = G.q,
      at = (a, r) => a.findIndex(d => Math.hypot(x - d.x, y - d.y) < (r || 27)),
      bt = i => Math.abs(x - L.b[i].x) < 60 && Math.abs(y - L.b[i].y) < 25;
    let i;
    if ($('gname') === document.activeElement) $('gname').blur();
    if (G.sg === 0 || G.sg === 2) {
      const A = G.sg ? FIL : CHO;
      i = at(L.opts(G.sg) || L.row(A.length, H - 150, 66), 32);
      if (i >= 0) {
        q[G.sg ? 'f' : 'c'] = i;
        sfx('tap');
        return;
      }
      if (Math.abs(x - G.w / 2) < 70 && Math.abs(y - L.b[0].y) < 25)
        MG.choco.next(
          G,
          G.sg
            ? q.f
              ? FIL[q.f][0] + ' filling, yum! 😋'
              : 'Pure and classic 👌'
            : CHO[q.c][0] + ' chocolate it is!',
        );
    } else if (G.sg === 1) {
      G.hold = true;
    } else if (G.sg === 3) {
      i = at(L.row(6, H - 150, 56));
      if (i >= 0) {
        G.pick = ADD[i];
        sfx('tap');
        return;
      }
      if (bt(0)) {
        q.t.pop();
        return;
      }
      if (bt(1)) {
        MG.choco.next(G, q.t.length ? 'That looks delicious! 🤤' : 'Simple is beautiful ✨');
        return;
      }
      const dx = (x - L.x) / L.k,
        dy = (y - L.y) / L.k;
      if (Math.abs(dx) < BW / 2 && Math.abs(dy) < BH / 2 && !(dx > BW / 6 && dy < -BH / 4)) {
        if (q.t.length >= 30) MG.bake.say(G, 'Leave some room for chocolate 😅');
        else {
          q.t.push([G.pick, Math.round(dx), Math.round(dy)]);
          sfx('crunch');
        }
      }
    } else if (G.sg === 4) {
      i = at(L.row(6, H - 226, 54));
      if (i >= 0) {
        q.p = i;
        sfx('tap');
        return;
      }
      i = at(L.row(5, H - 170, 58));
      if (i >= 0) {
        q.m = i;
        sfx('tap');
        return;
      }
      if (Math.abs(x - G.w / 2) < 70 && Math.abs(y - L.b[0].y) < 25) {
        G.wrap = 0.001;
        G.nameY = 0;
        sfx('wrap');
      }
    }
  },
  up(G) {
    if (!G.hold) return;
    G.hold = false;
    if (G.sg !== 1 || G.lock > 0) return;
    if (G.fill >= 0.88) MG.choco.next(G, G.fill <= 1 ? 'Perfect pour! ✨' : 'Chocolate flood! 😂');
    else MG.bake.say(G, G.fill < 0.5 ? 'Keep pouring…' : 'Just a little more…');
  },
  frame(G, now, dt) {
    const c = gx,
      W = G.w,
      H = G.h,
      run = G.state === 'run',
      q = G.q,
      L = MG.choco.lay(G);
    if (run && G.lock > 0) {
      G.lock -= dt;
      if (G.lock <= 0) {
        G.lock = 0;
        G.then && G.then();
        G.then = null;
      }
    }
    G.nt = Math.max(0, G.nt - dt);
    q.n = $('gname').value;
    let g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3a2036');
    g.addColorStop(1, '#6b4038');
    c.fillStyle = g;
    c.fillRect(-10, 0, W + 20, H);
    c.fillStyle = '#ffffff0a';
    for (let y = 0, r = 0; y < H; y += 52, r++)
      for (let x = (r % 2) * 26 - 26; x < W + 30; x += 52) {
        c.beginPath();
        c.arc(x + 26, y + 26, 9, 0, 7);
        c.fill();
      }
    const n = G.sg;
    if (n === 1) {
      // mould + pouring
      const col = CHO[q.c][1],
        k = L.k,
        x = L.x,
        y = L.y + 26;
      c.save();
      c.translate(x, y);
      c.scale(k, k);
      c.fillStyle = '#aab6cf';
      rrc(c, -BW / 2 - 14, -BH / 2 - 14, BW + 28, BH + 28, 16);
      c.fill();
      c.fillStyle = '#7d89a6';
      rrc(c, -BW / 2 - 4, -BH / 2 - 4, BW + 8, BH + 8, 9);
      c.fill();
      c.strokeStyle = '#96a2bd';
      c.lineWidth = 2;
      for (let i = 1; i < 3; i++) {
        c.beginPath();
        c.moveTo(-BW / 2 + i * 50, -BH / 2);
        c.lineTo(-BW / 2 + i * 50, BH / 2);
        c.stroke();
      }
      for (let i = 1; i < 4; i++) {
        c.beginPath();
        c.moveTo(-BW / 2, -BH / 2 + i * 51);
        c.lineTo(BW / 2, -BH / 2 + i * 51);
        c.stroke();
      }
      const f = Math.min(1.06, G.fill),
        ty = BH / 2 + 4 - (BH + 8) * Math.min(1, f);
      c.save();
      rrc(c, -BW / 2 - 4, -BH / 2 - 4, BW + 8, BH + 8, 9);
      c.clip();
      if (f > 0) {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(-BW, BH);
        for (let i = -BW; i <= BW; i += 6)
          c.lineTo(i, ty + Math.sin(i * 0.07 + now / 160) * (G.hold ? 4 : 1.5));
        c.lineTo(BW, BH);
        c.fill();
        c.fillStyle = shade(col, 0.25);
        c.globalAlpha = 0.6;
        c.beginPath();
        for (let i = -BW; i <= BW; i += 6) {
          const Y = ty + Math.sin(i * 0.07 + now / 160) * (G.hold ? 4 : 1.5);
          i > -BW ? c.lineTo(i, Y) : c.moveTo(i, Y);
        }
        for (let i = BW; i >= -BW; i -= 6) c.lineTo(i, ty + 7 + Math.sin(i * 0.07 + now / 160) * 3);
        c.fill();
        c.globalAlpha = 1;
      }
      c.restore();
      if (G.fill > 1) {
        c.fillStyle = col;
        for (let i = 0; i < 5; i++) {
          const h = Math.min(1, (G.fill - 1) * 6) * (40 + ((i * 23) % 50));
          rrc(c, -66 + i * 30, -BH / 2 - 8, 14, h + 14, 7);
          c.fill();
        }
      }
      c.strokeStyle = '#5dff9a';
      c.lineWidth = 3;
      c.setLineDash([8, 6]);
      const gy = BH / 2 + 4 - (BH + 8) * 0.88;
      c.beginPath();
      c.moveTo(-BW / 2 - 12, gy);
      c.lineTo(BW / 2 + 12, gy);
      c.stroke();
      c.setLineDash([]);
      if (G.hold) {
        c.fillStyle = col;
        const e = Math.max(ty, -BH / 2);
        c.beginPath();
        c.moveTo(-9, -BH / 2 - 52);
        c.quadraticCurveTo(-5 + Math.sin(now / 90) * 2, e - 20, -10, e + 4);
        c.lineTo(10, e + 4);
        c.quadraticCurveTo(5 + Math.sin(now / 90) * 2, e - 20, 9, -BH / 2 - 52);
        c.fill();
      }
      c.restore();
      c.save();
      c.translate(x + 52 * k, y - (BH / 2 + 66) * k);
      c.scale(k, k);
      c.rotate(G.hold ? -0.55 : -0.12);
      c.fillStyle = '#c5cee0';
      c.beginPath();
      c.moveTo(-52, -18);
      c.lineTo(28, -18);
      c.lineTo(20, 24);
      c.lineTo(-34, 24);
      c.closePath();
      c.fill();
      c.fillStyle = col;
      c.beginPath();
      c.ellipse(-12, -18, 39, 7, 0, 0, 7);
      c.fill();
      c.strokeStyle = '#8f9ab5';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(32, 2, 14, -1.3, 1.6);
      c.stroke();
      c.restore();
      if (run && G.hold && !G.lock) {
        G.fill += dt * 0.34;
        G.gl -= dt;
        if (G.gl <= 0) {
          G.gl = 0.13;
          sfx('glug');
        }
        if (G.fill > 1.1) {
          G.hold = false;
          MG.choco.next(G, 'Chocolate flood! 😂');
        }
      }
    } else {
      let u = 0;
      if (n === 4) {
        if (G.wrap && run) {
          G.wrap += dt / 1.3;
          if (G.wrap >= 1.35) {
            G.wrap = 9;
            S.choc = { c: q.c, f: q.f, t: q.t, p: q.p, m: q.m, n: (q.n || '').trim() };
            G.art = chocImg(S.choc);
            G.score = 5;
            endGame(true);
          }
        }
        u = G.wrap ? Math.min(1, 0.62 + 0.38 * Math.min(1, G.wrap)) : 0.62;
      }
      drawChoc(
        c,
        L.x,
        L.y + (G.wrap && G.wrap < 2 ? -Math.sin(Math.min(1, G.wrap) * Math.PI) * 14 : 0),
        L.k,
        q,
        Math.min(u, 1),
        n >= 2 ? 1 - ez(G.wrap / 0.35) : 0,
      );
    }
    // panel
    if (n !== 1 && G.wrap === 0) {
      c.fillStyle = '#1b1230d9';
      rrc(c, 8, H - L.ph - 6, W - 16, L.ph - 2, 20);
      c.fill();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const ring = (d, on, r) => {
          c.strokeStyle = on ? '#ffe9a8' : '#ffffff50';
          c.lineWidth = on ? 4 : 2;
          c.beginPath();
          c.arc(d.x, d.y, on ? r + 2 : r, 0, 7);
          c.stroke();
        },
        btn = (x, t, gold) => {
          c.fillStyle = gold ? '#e0a800' : '#ffffff24';
          rrc(c, x - (gold === 2 ? 70 : 58), L.b[0].y - 22, gold === 2 ? 140 : 116, 44, 22);
          c.fill();
          c.fillStyle = gold ? '#3b2a14' : '#fff';
          c.font = '600 17px system-ui,sans-serif';
          c.fillText(t, x, L.b[0].y + 1);
        };
      if (n === 0 || n === 2) {
        const A = n ? FIL : CHO,
          s = n ? q.f : q.c;
        (L.opts(n) || L.row(A.length, H - 150, 66)).forEach((d, i) => {
          if (A[i][1]) {
            c.fillStyle = A[i][1];
            c.beginPath();
            c.arc(d.x, d.y, 20, 0, 7);
            c.fill();
            c.fillStyle = '#ffffff40';
            c.beginPath();
            c.ellipse(d.x - 7, d.y - 8, 6, 4, -0.6, 0, 7);
            c.fill();
          } else {
            c.strokeStyle = '#ffffff90';
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(d.x - 10, d.y + 10);
            c.lineTo(d.x + 10, d.y - 10);
            c.stroke();
          }
          ring(d, s === i, 20);
          c.fillStyle = s === i ? '#ffe9a8' : '#fff';
          c.font = '600 11px system-ui,sans-serif';
          c.fillText(A[i][0], d.x, d.y + 37);
        });
        btn(W / 2, 'Next ➜', 2);
      } else if (n === 3) {
        L.row(6, H - 150, 56).forEach((d, i) => {
          const on = G.pick === ADD[i];
          if (on) {
            c.fillStyle = '#ffe9a840';
            c.strokeStyle = '#ffe9a8';
            c.lineWidth = 2;
            rrc(c, d.x - 24, d.y - 24, 48, 48, 12);
            c.fill();
            c.stroke();
          }
          c.fillStyle = '#fff';
          putAdd(c, ADD[i], d.x, d.y + 1, 30);
        });
        btn(L.b[0].x, '↶ Undo', 0);
        btn(L.b[1].x, 'Next ➜', 1);
      } else {
        L.row(6, H - 226, 54).forEach((d, i) => {
          c.fillStyle = PAP[i];
          c.beginPath();
          c.arc(d.x, d.y, 18, 0, 7);
          c.fill();
          ring(d, q.p === i, 18);
        });
        L.row(5, H - 170, 58).forEach((d, i) => {
          c.fillStyle = PAP[q.p];
          c.beginPath();
          c.arc(d.x, d.y, 19, 0, 7);
          c.fill();
          c.fillStyle = c.strokeStyle = '#fff';
          const m = WPAT[i];
          if (m === 'dots') {
            for (const [a, b] of [
              [-6, -5],
              [6, -3],
              [-3, 7],
              [8, 9],
            ]) {
              c.beginPath();
              c.arc(d.x + a, d.y + b, 2.6, 0, 7);
              c.fill();
            }
          } else if (m === 'stripes') {
            c.lineWidth = 4;
            for (const a of [-9, 0, 9]) {
              c.beginPath();
              c.moveTo(d.x + a + 5, d.y - 11);
              c.lineTo(d.x + a - 5, d.y + 11);
              c.stroke();
            }
          } else if (m !== 'plain') {
            c.font = '20px system-ui,sans-serif';
            c.fillText(m === 'snow' ? '❄\uFE0E' : '★', d.x, d.y + 1);
          }
          ring(d, q.m === i, 19);
        });
        btn(W / 2, 'Wrap it 🎁', 2);
      }
    }
    G.nameY = n === 4 && !G.wrap ? H - 136 : 0;
    const T = [
      'Choose your chocolate',
      'Hold to pour, let go above the green line',
      'Pick a filling',
      'Pick an add-on, then tap the bar',
      'Design the wrapper and give it a name',
    ];
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillStyle = G.nt ? '#ffe9a8' : '#fff';
    c.font = '600 17px system-ui,sans-serif';
    c.fillText(G.wrap ? 'Wrapping it up…' : G.nt ? G.note : T[Math.min(4, n)], W / 2, 136);
    kbar((n + (n === 1 ? Math.min(1, G.fill) : 0) + (G.wrap ? 1 : 0)) / 5);
    khud(
      '🍫 ' + ['Chocolate', 'Pour', 'Filling', 'Add-ons', 'Wrapper'][Math.min(4, n)],
      'Step ' + (Math.min(4, n) + 1) + ' / 5',
    );
  },
};
