'use strict';
/* Mini game: bake, stack and decorate a cake. The cake is saved. */

// 5) Cake: ingredients, mix, bake, stack, decorate. A cake is {o:[layer offsets], f:icing colour, t:[[emoji,x,y],...]}
const CW = [164, 132, 98],
  CH = 38,
  ICING = ['#6f9cf5', '#ff9fc2', '#fff1d6', '#8a5530', '#8fe0b0'],
  TOPS = ['🍓', '🫐', '🍒', '⭐', '🍬', '🕯️'];
function shade(h, k) {
  const n = parseInt(h.slice(1), 16),
    f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))));
  return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')';
}
function cakeLayer(c, x, y, w, f) {
  const r = w / 2,
    e = w * 0.085,
    base = f || '#7a4a2a';
  c.fillStyle = base;
  c.beginPath();
  c.moveTo(x - r, y - CH);
  c.lineTo(x - r, y);
  c.ellipse(x, y, r, e, 0, Math.PI, 0, true);
  c.lineTo(x + r, y - CH);
  c.closePath();
  c.strokeStyle = shade(base, -0.5);
  c.lineWidth = 5;
  c.lineJoin = 'round';
  c.stroke();
  c.fill();
  const g = c.createLinearGradient(x - r, 0, x + r, 0);
  g.addColorStop(0, '#ffffff30');
  g.addColorStop(0.45, '#ffffff00');
  g.addColorStop(1, '#00000038');
  c.fillStyle = g;
  c.fill();
  if (!f) {
    c.fillStyle = '#5c351c';
    for (let i = 0; i < 9; i++) {
      c.beginPath();
      c.arc(x - r + 12 + ((i * 37) % (w - 24)), y - 8 - ((i * 13) % 24), 1.6, 0, 7);
      c.fill();
    }
  }
  const top = f ? shade(f, 0.45) : '#96603a';
  if (f) {
    c.fillStyle = top;
    c.beginPath();
    c.moveTo(x - r, y - CH);
    const n = Math.round(w / 16),
      s = w / n;
    for (let i = 0; i < n; i++) {
      const dx = x - r + i * s,
        d = 7 + ((i * 7) % 4) * 4,
        b = Math.sqrt(Math.max(0, 1 - Math.pow((dx + s / 2 - x) / r, 2))) * e;
      c.lineTo(dx, y - CH + b * 0.6);
      c.bezierCurveTo(dx, y - CH + b + d * 1.4, dx + s, y - CH + b + d * 1.4, dx + s, y - CH + b * 0.6);
    }
    c.lineTo(x + r, y - CH);
    c.closePath();
    c.fill();
  }
  c.fillStyle = top;
  c.beginPath();
  c.strokeStyle = shade(base, -0.5);
  c.lineWidth = 2.5;
  c.beginPath();
  c.ellipse(x, y - CH, r + 1.2, e + 1.2, 0, Math.PI, 0);
  c.stroke();
  c.beginPath();
  c.ellipse(x, y - CH, r, e, 0, 0, 7);
  c.fill();
  c.fillStyle = '#ffffff73';
  c.beginPath();
  c.ellipse(x - r * 0.78, y - CH * 0.32, 3, 8, 0.05, 0, 7);
  c.fill();
  if (f) {
    c.fillStyle = shade(f, 0.65);
    for (let i = 0, n = Math.round(w / 11); i <= n; i++) {
      const a = (Math.PI * i) / n;
      c.beginPath();
      c.arc(x + Math.cos(a) * r, y + Math.sin(a) * e, 4.2, 0, 7);
      c.fill();
    }
  }
}
function drawCake(c, x, y, k, q) {
  c.save();
  c.translate(x, y);
  c.scale(k, k);
  c.fillStyle = '#dfe5f2';
  c.fillRect(-9, 14, 18, 20);
  c.fillStyle = '#c5cee0';
  c.beginPath();
  c.ellipse(0, 35, 42, 8, 0, 0, 7);
  c.fill();
  c.fillStyle = '#eef2fb';
  c.beginPath();
  c.ellipse(0, 8, 104, 16, 0, 0, 7);
  c.fill();
  c.strokeStyle = '#c5cee0';
  c.lineWidth = 2;
  c.stroke();
  q.o.forEach((o, i) => cakeLayer(c, o, -i * CH, CW[i], q.f));
  for (const t of q.t || []) putAdd(c, t[0], t[1], t[2], t[0] === '🕯️' ? 30 : 21);
  c.restore();
}
function cakeImg(q) {
  const v = document.createElement('canvas');
  v.width = 440;
  v.height = 440;
  drawCake(v.getContext('2d'), 220, 345, 1.9, q);
  return v.toDataURL();
}
const INGR = [
  ['flour', 'Flour', 1],
  ['egg', 'Eggs', 1],
  ['butter', 'Butter', 1],
  ['milk', 'Milk', 1],
  ['sugar', 'Sugar', 1],
  ['cocoa', 'Cocoa', 1],
  ['garlic', 'Garlic', 'Garlic? In a cake?! 😭'],
  ['fish', 'Fish', 'Hold on, this is a cake 🐟'],
  ['chili', 'Chili', 'A bit too spicy 🥵'],
];
MG.bake = {
  init(G) {
    G.sg = 0;
    G.score = 0;
    G.fly = [];
    G.got = {};
    G.note = '';
    G.nt = 0;
    G.lock = 0;
    const a = INGR.map((_, i) => i);
    for (let i = 8; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    G.ord = a;
    G.mix = 0;
    G.sa = 0;
    G.la = null;
    G.heat = 0;
    G.burn = 0;
    G.ck = { o: [], f: null, t: [] };
    G.drop = null;
    G.sl = 0;
    G.pick = '🍓';
  },
  say(G, t, s) {
    G.note = t;
    G.nt = s || 1.6;
  },
  next(G, t) {
    G.lock = 1.1;
    MG.bake.say(G, t, 1.2);
    sfx(G.sn.kind === 'bake' && G.sg === 2 ? 'oven' : 'chime');
    G.then = () => {
      G.sg++;
      G.score = G.sg;
      G.la = null;
    };
  },
  grid(G) {
    const t = Math.max(Math.min((G.w - 52) / 3, (G.h - 400) / 3, 112), Math.min(72, (G.h - 298) / 3));
    return { t, x: (G.w - t * 3 - 20) / 2, y: 158 };
  },
  cake(G) {
    const k = Math.min(G.w / 235, (G.h - 450) / 150, 1.9);
    return { k: Math.max(Math.min(0.9, (G.h - 412) / 134), k, 0.5), x: G.w / 2, y: G.h - 262 };
  },
  mixR(G) {
    return { x: G.w / 2, y: G.h * 0.54, r: Math.min(G.w * 0.38, G.h * 0.27, 170) };
  },
  pal(G) {
    const p = (n, y, s) => Array.from({ length: n }, (_, i) => ({ x: G.w / 2 + (i - (n - 1) / 2) * s, y }));
    return {
      f: p(5, G.h - 178, 54),
      t: p(6, G.h - 122, Math.min(56, (G.w - 20) / 6)),
      b: [
        { x: G.w / 2 - 66, y: G.h - 60 },
        { x: G.w / 2 + 66, y: G.h - 60 },
      ],
    };
  },
  key(G) {
    if (G.sg === 2 || G.sg === 3) MG.bake.down(G, G.w / 2, G.h / 2);
  },
  down(G, x, y) {
    if (G.lock > 0) return;
    const B = MG.bake;
    if (G.sg === 0) {
      const g = B.grid(G);
      G.ord.forEach((n, i) => {
        const X = g.x + (i % 3) * (g.t + 10),
          Y = g.y + Math.floor(i / 3) * (g.t + 10);
        if (x < X || y < Y || x > X + g.t || y > Y + g.t || G.got[n]) return;
        if (INGR[n][2] !== 1) {
          G.shake = 0.25;
          sfx('nope');
          B.say(G, INGR[n][2]);
          return;
        }
        G.got[n] = 1;
        sfx('plop');
        G.fly.push({ e: INGR[n][0], x: X + g.t / 2, y: Y + g.t / 2, x0: X + g.t / 2, y0: Y + g.t / 2, u: 0 });
        if (Object.keys(G.got).length === 6) B.next(G, 'That is everything! 👩‍🍳');
      });
    } else if (G.sg === 1) {
      const m = B.mixR(G);
      G.la = Math.atan2(y - m.y, x - m.x);
    } else if (G.sg === 2) {
      if (G.burn) return;
      const h = G.heat;
      if (h < 0.62) B.say(G, h < 0.35 ? 'Still liquid! Give it time 🫠' : 'Almost! A bit longer…');
      else if (h <= 0.83) {
        B.next(G, h > 0.68 && h < 0.77 ? 'Perfect golden bake! ✨' : 'Smells amazing! 😍');
        confetti(innerWidth / 2, innerHeight * 0.5, 18);
      } else G.burn = 1.8;
    } else if (G.sg === 3) {
      if (!G.drop) G.drop = { x: G.sl, y: 0, v: 0 };
    } else if (G.sg === 4) {
      const p = B.pal(G),
        c = B.cake(G),
        hit = (q, r) => Math.hypot(x - q.x, y - q.y) < r;
      let i = p.f.findIndex(q => hit(q, 26));
      if (i >= 0) {
        G.ck.f = ICING[i];
        return;
      }
      i = p.t.findIndex(q => hit(q, 27));
      if (i >= 0) {
        G.pick = TOPS[i];
        return;
      }
      if (Math.abs(y - p.b[0].y) < 24) {
        if (Math.abs(x - p.b[0].x) < 58) {
          G.ck.t.pop();
          return;
        }
        if (Math.abs(x - p.b[1].x) < 58) {
          if (G.ck.t.length < 3) {
            B.say(G, 'Add at least 3 toppings 🍓');
            return;
          }
          S.cake = { o: G.ck.o, f: G.ck.f, t: G.ck.t };
          G.art = cakeImg(S.cake);
          G.score = 5;
          endGame(true);
          return;
        }
      }
      const dx = (x - c.x) / c.k,
        dy = (y - c.y) / c.k,
        l = Math.max(0, Math.min(2, Math.floor(-dy / CH)));
      if (dy < 10 && dy > -CH * 3 - 40 && Math.abs(dx - G.ck.o[l]) < CW[l] / 2 + 8) {
        if (G.ck.t.length >= 10) B.say(G, 'That is a lot of cake 😅');
        else (sfx('dab'), G.ck.t.push([G.pick, Math.round(dx), Math.round(dy)]));
      }
    }
  },
  move(G, x, y) {
    if (G.sg !== 1 || G.la === null || G.lock > 0) return;
    const m = MG.bake.mixR(G);
    if (Math.hypot(x - m.x, y - m.y) < m.r * 0.12) return;
    const a = Math.atan2(y - m.y, x - m.x);
    let d = a - G.la;
    if (d > Math.PI) d -= 6.2832;
    if (d < -Math.PI) d += 6.2832;
    G.la = a;
    G.sa = a;
    G.turn = (G.turn || 0) + Math.abs(d);
    if (G.turn > 2.6) {
      G.turn = 0;
      sfx('stir');
    }
    G.mix = Math.min(1, G.mix + Math.min(0.5, Math.abs(d)) / (6.2832 * 7));
    if (G.mix >= 1) MG.bake.next(G, 'Smooth batter! 🥣');
  },
  up(G) {
    if (G.sg === 1) G.la = null;
  },
  frame(G, now, dt) {
    const c = gx,
      W = G.w,
      H = G.h,
      B = MG.bake,
      run = G.state === 'run',
      cy = H - 150;
    if (run && G.lock > 0) {
      G.lock -= dt;
      if (G.lock <= 0) {
        G.lock = 0;
        G.then && G.then();
        G.then = null;
      }
    }
    G.nt = Math.max(0, G.nt - dt);
    // kitchen
    let g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2c2350');
    g.addColorStop(1, '#5a3f63');
    c.fillStyle = g;
    c.fillRect(-10, 0, W + 20, H);
    c.fillStyle = '#ffffff08';
    for (let y = 0, r = 0; y < cy; y += 44, r++)
      for (let x = -44 + (r % 2) * 22; x < W + 44; x += 44) c.fillRect(x + 1, y + 1, 42, 42);
    c.fillStyle = '#a8683a';
    c.fillRect(-10, cy, W + 20, H - cy);
    c.fillStyle = '#e6c79a';
    c.fillRect(-10, cy, W + 20, 9);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (G.sg === 0) {
      const q = B.grid(G),
        bx = W / 2,
        by = H - 66;
      G.ord.forEach((n, i) => {
        const X = q.x + (i % 3) * (q.t + 10),
          Y = q.y + Math.floor(i / 3) * (q.t + 10),
          d = G.got[n];
        c.globalAlpha = d ? 0.25 : 1;
        c.fillStyle = '#fff6e6';
        rrc(c, X, Y, q.t, q.t, 16);
        c.fill();
        c.fillStyle = '#3b2a14';
        if (!d) drawArt(c, INGR[n][0], X + q.t / 2, Y + q.t * 0.41, q.t * 0.66);
        c.font = '600 13px system-ui,sans-serif';
        c.fillText(d ? '✔' : INGR[n][1], X + q.t / 2, Y + q.t * (d ? 0.5 : 0.83));
        c.globalAlpha = 1;
      });
      for (const f of G.fly) {
        f.u = Math.min(1, f.u + dt * 2);
        const u = f.u;
        f.x = f.x0 + (bx - f.x0) * u;
        f.y = f.y0 + (by - 30 - f.y0) * u - Math.sin(u * Math.PI) * 90;
        if (u < 1) {
          drawArt(c, f.e, f.x, f.y, 58, u * 2);
        }
      }
      c.fillStyle = '#dfe8fa';
      c.beginPath();
      c.moveTo(bx - 82, by - 32);
      c.bezierCurveTo(bx - 76, by + 44, bx + 76, by + 44, bx + 82, by - 32);
      c.closePath();
      c.fill();
      c.fillStyle = '#7fb0ff';
      c.fillRect(bx - 80, by - 22, 160, 7);
      c.fillStyle = '#b9c8e6';
      c.beginPath();
      c.ellipse(bx, by - 32, 82, 13, 0, 0, 7);
      c.fill();
      const k = G.fly.filter(f => f.u >= 1).length;
      if (k) {
        c.fillStyle = '#e9cfa0';
        c.beginPath();
        c.ellipse(bx, by - 30, 30 + k * 7, 4 + k, 0, 0, 7);
        c.fill();
      }
    } else if (G.sg === 1) {
      const m = B.mixR(G),
        r = m.r,
        t = G.mix;
      c.fillStyle = '#00000040';
      c.beginPath();
      c.ellipse(m.x, m.y + 14, r * 1.08, r * 1.06, 0, 0, 7);
      c.fill();
      c.fillStyle = '#dfe8fa';
      c.beginPath();
      c.arc(m.x, m.y, r * 1.06, 0, 7);
      c.fill();
      c.fillStyle = '#b9c8e6';
      c.beginPath();
      c.arc(m.x, m.y, r * 0.97, 0, 7);
      c.fill();
      c.save();
      c.beginPath();
      c.arc(m.x, m.y, r * 0.9, 0, 7);
      c.clip();
      c.fillStyle = '#7a4a2a';
      c.fillRect(m.x - r, m.y - r, 2 * r, 2 * r);
      ['#fff6e6', '#ffd76a', '#fdf0d0', '#4a2a18', '#ffffff', '#f2c879'].forEach((col, i) => {
        c.globalAlpha = (1 - t) * 0.95;
        c.strokeStyle = col;
        c.lineWidth = r * 0.26 * (1 - t * 0.6);
        c.lineCap = 'round';
        c.beginPath();
        for (let j = 0; j <= 24; j++) {
          const a = i * 1.047 + G.sa * 0.6 + (j / 24) * (0.7 + t * 7),
            R = r * (0.2 + 0.62 * (j / 24));
          const X = m.x + Math.cos(a) * R,
            Y = m.y + Math.sin(a) * R;
          j ? c.lineTo(X, Y) : c.moveTo(X, Y);
        }
        c.stroke();
      });
      c.globalAlpha = 0.25;
      c.strokeStyle = '#c08a5a';
      c.lineWidth = 5;
      for (let i = 1; i < 4; i++) {
        c.beginPath();
        c.arc(m.x, m.y, r * 0.22 * i, G.sa + i, G.sa + i + 4);
        c.stroke();
      }
      c.globalAlpha = 1;
      c.restore();
      const sx = m.x + Math.cos(G.sa) * r * 0.55,
        sy = m.y + Math.sin(G.sa) * r * 0.55;
      c.strokeStyle = '#c8894f';
      c.lineWidth = 13;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(sx + r * 0.55, sy - r * 0.75);
      c.stroke();
      c.fillStyle = '#b5763f';
      c.beginPath();
      c.ellipse(sx, sy, 19, 14, -0.9, 0, 7);
      c.fill();
    } else if (G.sg === 2) {
      if (run && !G.lock && !G.burn) {
        G.heat += dt * (0.1 + G.heat * 0.05);
        if (G.heat >= 0.97) G.burn = 1.8;
      }
      if (G.burn > 0 && run) {
        if (!G.bs) {
          G.bs = 1;
          G.shake = 0.3;
          sfx('burnt');
          B.say(G, 'Burnt! 🔥 Let us try a new one', 1.8);
        }
        G.burn -= dt;
        if (G.burn <= 0) {
          G.burn = 0;
          G.bs = 0;
          G.heat = 0;
        }
      }
      const ow = Math.min(W - 48, 330),
        oh = Math.min(H - 390, 300),
        ox = (W - ow) / 2,
        oy = 172,
        h = G.burn ? 1 : G.heat;
      c.fillStyle = '#e8ecf5';
      rrc(c, ox, oy, ow, oh + 16, 20);
      c.fill();
      c.fillStyle = '#c5cee0';
      c.fillRect(ox + 16, oy + 40, ow - 32, 3);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#4a5270';
        c.beginPath();
        c.arc(ox + 36 + i * 34, oy + 21, 9, 0, 7);
        c.fill();
      }
      c.fillStyle = '#ff8c1a';
      c.beginPath();
      c.arc(ox + ow - 32, oy + 21, 6, 0, 7);
      c.fill();
      const ix = ox + 22,
        iy = oy + 58,
        iw = ow - 44,
        ih = oh - 60;
      g = c.createRadialGradient(W / 2, iy + ih, 10, W / 2, iy + ih, iw * 0.8);
      g.addColorStop(0, '#ff9a3a');
      g.addColorStop(1, '#4a1a10');
      c.fillStyle = g;
      rrc(c, ix, iy, iw, ih, 14);
      c.fill();
      const sy = iy + ih * 0.8;
      c.strokeStyle = '#00000070';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(ix, sy + 4);
      c.lineTo(ix + iw, sy + 4);
      c.stroke();
      const tw = iw * 0.56,
        th = Math.min(48, ih * 0.28),
        rise = th * 0.95 * Math.min(1, h / 0.65),
        mixc = (a, b, u) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * u)).join() + ')',
        col =
          h < 0.7
            ? mixc([246, 226, 178], [205, 133, 63], h / 0.7)
            : mixc([205, 133, 63], [38, 24, 18], Math.min(1, (h - 0.7) / 0.27));
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(W / 2 - tw / 2, sy - th * 0.7);
      c.bezierCurveTo(
        W / 2 - tw / 2,
        sy - th - rise,
        W / 2 + tw / 2,
        sy - th - rise,
        W / 2 + tw / 2,
        sy - th * 0.7,
      );
      c.closePath();
      c.fill();
      c.fillStyle = '#7d88a6';
      c.beginPath();
      c.moveTo(W / 2 - tw / 2 - 6, sy - th * 0.8);
      c.lineTo(W / 2 + tw / 2 + 6, sy - th * 0.8);
      c.lineTo(W / 2 + tw / 2 - 6, sy);
      c.lineTo(W / 2 - tw / 2 + 6, sy);
      c.closePath();
      c.fill();
      c.strokeStyle = '#ffffff' + (h > 0.83 ? '90' : '45');
      c.lineWidth = 4;
      for (let i = -1; i < 2; i++) {
        c.beginPath();
        for (let j = 0; j < 8; j++) {
          const Y = sy - th - rise * 0.8 - 6 - j * 7,
            X = W / 2 + i * 34 + Math.sin(j * 0.9 + now / 260 + i) * 5;
          j ? c.lineTo(X, Y) : c.moveTo(X, Y);
        }
        c.stroke();
      }
      const mw = Math.min(W - 60, 320),
        mx = (W - mw) / 2,
        my = oy + oh + 48;
      g = c.createLinearGradient(mx, 0, mx + mw, 0);
      g.addColorStop(0, '#f6e2b2');
      g.addColorStop(0.6, '#e8b45a');
      g.addColorStop(0.83, '#a8622a');
      g.addColorStop(1, '#1f1512');
      c.fillStyle = g;
      rrc(c, mx, my, mw, 20, 10);
      c.fill();
      c.strokeStyle = '#5dff9a';
      c.lineWidth = 4;
      rrc(c, mx + mw * 0.62, my - 4, mw * 0.21, 28, 8);
      c.stroke();
      const nx = mx + mw * Math.min(1, h);
      c.fillStyle = '#fff';
      c.beginPath();
      c.moveTo(nx, my - 3);
      c.lineTo(nx - 9, my - 18);
      c.lineTo(nx + 9, my - 18);
      c.fill();
      c.fillRect(nx - 2, my - 3, 4, 26);
    } else if (G.sg === 3) {
      const q = B.cake(G),
        i = G.ck.o.length;
      drawCake(c, q.x, q.y, q.k, G.ck);
      if (i < 3) {
        const amp = Math.min(W / 2 - CW[i] * q.k * 0.3, 150) / q.k;
        if (run && !G.drop && !G.lock) G.sl = Math.sin(now / (640 - i * 90)) * amp;
        const start = Math.max(-(CH * 3 + 62), (162 - q.y) / q.k + CH),
          land = -i * CH;
        let X = G.sl,
          Y = start;
        if (G.drop && run) {
          const d = G.drop;
          d.v += 900 * dt;
          d.y += d.v * dt;
          X = d.x;
          Y = start + d.y;
          const prev = i ? G.ck.o[i - 1] : 0,
            off = d.x - prev;
          if (Math.abs(off) <= 30 && !d.miss) {
            if (Y >= land) {
              Y = land;
              const pf = Math.abs(off) < 6;
              G.ck.o.push(pf ? prev : Math.round(off + prev));
              G.drop = null;
              sfx('thud');
              if (G.ck.o.length === 3) {
                B.next(G, 'What a cake! 🎂');
              } else B.say(G, pf ? 'Perfect! ✨' : 'Nice! Next layer', 1);
            }
          } else {
            d.miss = 1;
            if (Y * q.k + q.y > H + 60) {
              G.drop = null;
              B.say(G, 'Oops, the floor got that one 😅');
            }
          }
        }
        if (G.ck.o.length === i) {
          c.save();
          c.translate(q.x, q.y);
          c.scale(q.k, q.k);
          cakeLayer(c, X, Y, CW[i], null);
          c.restore();
        }
      }
    } else {
      if (!G.ck.f) G.ck.f = ICING[0];
      const q = B.cake(G),
        p = B.pal(G);
      drawCake(c, q.x, q.y, q.k, G.ck);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#1b1230d9';
      rrc(c, 8, H - 212, W - 16, 204, 20);
      c.fill();
      p.f.forEach((d, i) => {
        const on = G.ck.f === ICING[i];
        c.fillStyle = ICING[i];
        c.beginPath();
        c.arc(d.x, d.y, on ? 20 : 17, 0, 7);
        c.fill();
        c.strokeStyle = on ? '#ffe9a8' : '#ffffff50';
        c.lineWidth = on ? 4 : 2;
        c.stroke();
      });
      p.t.forEach((d, i) => {
        const on = G.pick === TOPS[i];
        if (on) {
          c.fillStyle = '#ffe9a840';
          c.strokeStyle = '#ffe9a8';
          c.lineWidth = 2;
          rrc(c, d.x - 24, d.y - 24, 48, 48, 12);
          c.fill();
          c.stroke();
        }
        putAdd(c, TOPS[i], d.x, d.y, 30);
      });
      [
        ['↶ Undo', '#ffffff24', '#fff'],
        ['Done ✔', '#e0a800', '#3b2a14'],
      ].forEach((b, i) => {
        const d = p.b[i];
        c.globalAlpha = i && G.ck.t.length < 3 ? 0.5 : 1;
        c.fillStyle = b[1];
        rrc(c, d.x - 58, d.y - 22, 116, 44, 22);
        c.fill();
        c.fillStyle = b[2];
        c.font = '600 17px system-ui,sans-serif';
        c.fillText(b[0], d.x, d.y + 1);
        c.globalAlpha = 1;
      });
    }
    const T = [
      'Find the 6 cake ingredients',
      'Stir round and round',
      'Tap when it is in the green zone',
      'Tap to drop the layer',
      'Pick icing and toppings, then tap the cake',
    ];
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillStyle = G.nt ? '#ffe9a8' : '#fff';
    c.font = '600 17px system-ui,sans-serif';
    c.fillText(G.nt ? G.note : T[Math.min(4, G.sg)], W / 2, 138);
    kbar(
      (G.sg +
        (G.sg === 0
          ? Object.keys(G.got).length / 6
          : G.sg === 1
            ? G.mix
            : G.sg === 3
              ? G.ck.o.length / 3
              : 0)) /
        5,
    );
    khud(
      '🎂 ' + ['Ingredients', 'Mix', 'Bake', 'Stack', 'Decorate'][Math.min(4, G.sg)],
      'Step ' + (Math.min(4, G.sg) + 1) + ' / 5',
    );
  },
};
