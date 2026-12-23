'use strict';
/* Mini game: drop and merge treats until one is golden. */

// 4) Ferrero & Raffaello: drop and merge
const MR = [0.056, 0.08, 0.108, 0.142, 0.182, 0.235];
MG.merge = {
  init(G) {
    G.score = 0;
    G.bl = [];
    G.sp = [];
    G.cd = 0;
    G.mx = G.w / 2;
    G.dn = false;
    G.cur = MG.merge.rnd();
    G.nxt = 0;
    G.win = 0;
    G.over = 0;
    G.msg = '';
    G.best = 1;
  },
  rnd() {
    const r = Math.random();
    return r < 0.42 ? 0 : r < 0.76 ? 1 : 2;
  },
  box(G) {
    const w = Math.min(G.w - 28, 390),
      b = G.h - 74,
      t = 206;
    return { x0: (G.w - w) / 2, x1: (G.w + w) / 2, t, b, u: Math.min(w, (b - t) * 0.98) };
  },
  r(G, t) {
    return MR[t] * MG.merge.box(G).u;
  },
  clampX(G, x) {
    const B = MG.merge.box(G),
      r = MG.merge.r(G, G.cur);
    return Math.max(B.x0 + r + 1, Math.min(B.x1 - r - 1, x));
  },
  down(G, x, y) {
    G.dn = true;
    G.mx = x;
  },
  move(G, x, y) {
    if (G.dn || matchMedia('(hover:hover)').matches) G.mx = x;
  },
  up(G) {
    if (!G.dn) return;
    G.dn = false;
    if (G.state !== 'run' || G.cd > 0 || G.win) return;
    const B = MG.merge.box(G),
      x = MG.merge.clampX(G, G.mx + (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random() * 2)),
      y = B.t - MG.merge.r(G, G.cur) - 4;
    G.bl.push({ x, y, px: x, py: y, t: G.cur, a: 0, age: 0, s: 1, hi: 0 });
    G.cur = G.nxt;
    G.nxt = MG.merge.rnd();
    G.cd = 0.5;
    sfx('drop');
  },
  draw(c, x, y, r, t, a) {
    drawArt(c, ['nut', 'almond', 'truffle', 'coconut', 'gold', 'golden'][t], x, y, r * 2.42, a);
  },
  step(G, h) {
    const B = MG.merge.box(G),
      L = G.bl;
    for (const b of L) {
      const vx = Math.max(-900, Math.min(900, (b.x - b.px) / G.ph)) * 0.999,
        vy = Math.max(-900, Math.min(900, (b.y - b.py) / G.ph)) * 0.999;
      b.px = b.x;
      b.py = b.y;
      b.x += vx * h;
      b.y += (vy + 1500 * h) * h;
    }
    G.ph = h;
    for (let it = 0; it < 6; it++) {
      for (let i = 0; i < L.length; i++) {
        const p = L[i],
          pr = p.rr;
        for (let j = i + 1; j < L.length; j++) {
          const q = L[j],
            R = pr + q.rr;
          let dx = q.x - p.x,
            dy = q.y - p.y,
            d = dx * dx + dy * dy;
          if (d >= R * R) continue;
          d = Math.sqrt(d) || 0.01;
          if (p.t === q.t && p.t < 5 && !p.dead && !q.dead) {
            p.dead = q.dead = 1;
            G.mg.push([p, q]);
            continue;
          }
          if (p.dead || q.dead) continue;
          const o = ((R - d) / d) * 0.5,
            mp = pr * pr,
            mq = q.rr * q.rr,
            s = 2 / (mp + mq);
          p.x -= dx * o * mq * s;
          p.y -= dy * o * mq * s;
          q.x += dx * o * mp * s;
          q.y += dy * o * mp * s;
        }
        if (p.x < B.x0 + pr) p.x = B.x0 + pr;
        if (p.x > B.x1 - pr) p.x = B.x1 - pr;
        if (p.y > B.b - pr) {
          p.y = B.b - pr;
          p.px += (p.x - p.px) * 0.06;
        }
      }
    }
    for (const b of L) {
      b.px = b.x - (b.x - b.px) * 0.994;
      b.a += ((b.x - b.px) / b.rr) * 0.9;
    }
  },
  frame(G, now, dt) {
    const c = gx,
      B = MG.merge.box(G),
      W = G.w,
      H = G.h,
      run = G.state === 'run';
    G.cd = Math.max(0, G.cd - dt);
    if (run && !G.over) {
      G.mg = [];
      for (const b of G.bl) {
        b.age += dt;
        b.s = Math.min(1, b.s + dt * 5);
        b.rr = MG.merge.r(G, b.t) * (0.55 + 0.45 * b.s);
      }
      G.ph = G.ph || 0.004;
      const n = Math.max(1, Math.round(dt / 0.004));
      for (let i = 0; i < n; i++) MG.merge.step(G, dt / n);
      for (const [p, q] of G.mg) {
        const t = p.t + 1,
          x = (p.x + q.x) / 2,
          y = (p.y + q.y) / 2;
        G.bl.push({
          x,
          y,
          px: x,
          py: y,
          t,
          a: (p.a + q.a) / 2,
          age: 0,
          s: 0,
          hi: 0,
          rr: MG.merge.r(G, t) * 0.55,
        });
        sfx('wood', t);
        for (let i = 0; i < 10 + t * 3; i++) {
          const a = Math.random() * 6.283,
            v = 60 + Math.random() * 180;
          G.sp.push({
            x,
            y,
            vx: Math.cos(a) * v,
            vy: Math.sin(a) * v,
            l: 0.7,
            c: ['#ffe9a8', '#e8b838', '#fff', '#c98b4e'][i % 4],
          });
        }
        if (t > G.best) {
          G.best = t;
          if (t > 2 && t < 5)
            MG.bake.say(G, t === 3 ? 'Raffaello! 🥥' : 'Ferrero! Now make one more ✨', 1.6);
        }
        if (t === 5 && !G.win) {
          G.win = 1.3;
          G.shake = 0.2;
          MG.bake.say(G, 'GOLDEN! 🏆', 2);
        }
      }
      if (G.mg.length) G.bl = G.bl.filter(b => !b.dead);
      let hi = 0;
      for (const b of G.bl) {
        b.hi = b.age > 1 && b.y - b.rr < B.t ? b.hi + dt : 0;
        hi = Math.max(hi, b.hi);
      }
      G.warn = hi;
      if (hi > 1.8 && !G.win) {
        G.over = 1;
        G.msg = 'The box is full!';
        endGame(false);
      }
      if (G.win) {
        G.win -= dt;
        if (G.win <= 0) {
          G.score = 5;
          const v = document.createElement('canvas');
          v.width = v.height = 400;
          MG.merge.draw(v.getContext('2d'), 200, 200, 185, 5, 0);
          G.art = v.toDataURL();
          endGame(true);
        }
      }
    }
    G.nt = Math.max(0, (G.nt || 0) - dt);
    // golden box
    c.fillStyle = '#ffffff12';
    c.fillRect(B.x0, B.t, B.x1 - B.x0, B.b - B.t);
    c.fillStyle = '#d9a62b';
    rrc(c, B.x0 - 10, B.t - 8, 10, B.b - B.t + 18, 5);
    c.fill();
    rrc(c, B.x1, B.t - 8, 10, B.b - B.t + 18, 5);
    c.fill();
    rrc(c, B.x0 - 10, B.b, B.x1 - B.x0 + 20, 11, 5);
    c.fill();
    c.strokeStyle = G.warn > 0.3 ? (Math.sin(now / 70) > 0 ? '#ff6b6b' : '#ff6b6b60') : '#ffffff45';
    c.lineWidth = 2;
    c.setLineDash([7, 7]);
    c.beginPath();
    c.moveTo(B.x0, B.t);
    c.lineTo(B.x1, B.t);
    c.stroke();
    c.setLineDash([]);
    for (const b of G.bl) MG.merge.draw(c, b.x, b.y, b.rr || MG.merge.r(G, b.t), b.t, b.a);
    for (const q of G.sp) {
      q.l -= dt;
      q.vy += 300 * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      c.globalAlpha = Math.max(0, q.l / 0.7);
      c.fillStyle = q.c;
      c.beginPath();
      c.arc(q.x, q.y, 3, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    G.sp = G.sp.filter(q => q.l > 0);
    if (run && !G.win) {
      const x = MG.merge.clampX(G, G.mx),
        r = MG.merge.r(G, G.cur),
        y = B.t - r - 4;
      c.strokeStyle = '#ffffff30';
      c.lineWidth = 2;
      c.setLineDash([3, 8]);
      c.beginPath();
      c.moveTo(x, y + r);
      c.lineTo(x, B.b);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = G.cd > 0 ? 0.45 : 1;
      MG.merge.draw(c, x, y, r, G.cur, 0);
      c.globalAlpha = 1;
    }
    // the order they grow in
    const s = Math.min(48, (W - 30) / 6);
    for (let i = 0; i < 6; i++) {
      const x = W / 2 + (i - 2.5) * s,
        r = 8 + i * 1.7;
      c.globalAlpha = i <= G.best ? 1 : 0.4;
      MG.merge.draw(c, x, H - 32, r, i, 0);
      c.globalAlpha = 1;
      if (i < 5) {
        c.fillStyle = '#ffffff80';
        c.font = '13px system-ui';
        c.textAlign = 'center';
        c.fillText('›', x + s / 2 + 1, H - 28);
      }
    }
    c.textAlign = 'center';
    c.fillStyle = '#ffe9a8';
    c.font = '600 16px system-ui,sans-serif';
    if (G.nt) c.fillText(G.note, W / 2, 132);
    kbar(G.best / 5);
    khud('🌰 Make it golden!', 'Next:');
    MG.merge.draw(c, W - 30, 128, 14, G.nxt, 0);
  },
};
